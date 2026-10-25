async shouldBlockShellCommand(ctx, command, options2, requestedPolicy) {
        const explicitlyRequestedInsecureNone = requestedPolicy?.type === "insecure_none";
        const invariantBlock = await this.shouldEnforceShellInvariantBlocks(ctx, {
          workingDirectory: options2.workingDirectory,
          command,
          parsingResult: options2.parsingResult,
          toolCallId: options2.toolCallId
        }, requestedPolicy);
        if (invariantBlock.kind === "block") {
          return invariantBlock;
        }
        const perms = await this.getPermissions();
        const approvalMode = perms.approvalMode;
        const isUnrestricted = approvalMode === "unrestricted";
        const userConfiguredPolicy = perms.userConfiguredPolicy;
        const shouldApplyTeamShellAllowlist = !perms.dashboardTerminalAllowlistOverriddenByPermissionsFile;
        logger52.info(ctx, "Shell permissions: evaluating shell command", {
          toolCallId: options2.toolCallId,
          approvalMode,
          userConfiguredPolicyType: sandboxPolicyTypeForLogging(userConfiguredPolicy),
          requestedPolicyType: sandboxPolicyTypeForLogging(requestedPolicy),
          effectiveRequestedPolicyType: sandboxPolicyTypeForLogging(requestedPolicy ?? userConfiguredPolicy),
          smartAllowlistEnabled: perms.smartAllowlistEnabled === true,
          hasSmartModeApprovalReason: options2.smartModeApprovalReason !== void 0,
          hasSmartModeApprovalRequestId: options2.smartModeApprovalRequestId !== void 0,
          hookForcesPrompt: isForcePromptHookApprovalRequirement(options2.hookApprovalRequirement),
          classifierClassificationFailed: options2.classifierResult?.classificationFailed === true,
          classifierCommandCount: options2.classifierResult?.commands.length ?? 0,
          parserCommandCount: options2.parsingResult.executableCommands.length,
          parsingFailed: options2.parsingResult.parsingFailed,
          hasRedirects: options2.parsingResult.hasRedirects,
          commandLength: command.length
        });
        if (await this.shouldPromptForEmptyPlainShellAllowlist(command, perms)) {
          logger52.info(ctx, "Shell permissions: prompting for empty allowlist", {
            toolCallId: options2.toolCallId,
            approvalMode,
            userConfiguredPolicyType: sandboxPolicyTypeForLogging(userConfiguredPolicy),
            requestedPolicyType: sandboxPolicyTypeForLogging(requestedPolicy),
            hasSmartModeApprovalReason: options2.smartModeApprovalReason !== void 0,
            hasSmartModeApprovalRequestId: options2.smartModeApprovalRequestId !== void 0
          });
          return await this.requestApprovalForEmptyShellAllowlist(command, options2, requestedPolicy ?? userConfiguredPolicy);
        }
        const executableCommands = options2.parsingResult.executableCommands;
        const hasRedirects = options2.parsingResult.hasRedirects;
        const allRedirectsAreAllowlistSafe = options2.parsingResult.allRedirectsAreDevNull === true;
        const parsingFailed = options2.parsingResult.parsingFailed;
        const classifierResult = options2.classifierResult;
        const smartModeApprovalReason = options2.smartModeApprovalReason;
        const smartModeApprovalRequestId = options2.smartModeApprovalRequestId;
        const usableClassifierResult = classifierResult !== void 0 && !classifierResult.classificationFailed && classifierResult.commands.length > 0 ? classifierResult : void 0;
        const smartAllowlistClassifierCommands = approvalMode === "allowlist" && (perms.smartAllowlistEnabled ?? false) ? usableClassifierResult?.commands : void 0;
        const isSmartAllowlistActive = smartAllowlistClassifierCommands !== void 0;
        const commandsForPermissionChecks = smartAllowlistClassifierCommands ? smartAllowlistClassifierCommands.map(classifierCommandToExecutableCommand) : executableCommands;
        const commandMatchFormsPerCommand = smartAllowlistClassifierCommands !== void 0 ? smartAllowlistClassifierCommands.map(classifierCommandMatchForms) : commandsForPermissionChecks.map(cmd => [cmd.fullText.trim()].filter(Boolean));
        const commandBlocklistMatchFormsPerCommand = usableClassifierResult !== void 0 ? usableClassifierResult.commands.map(classifierCommandMatchForms) : commandMatchFormsPerCommand;
        if (!requestedPolicy) {
          requestedPolicy = perms.userConfiguredPolicy;
        }
        if (requestedPolicy.type !== "insecure_none" && requestedPolicy.skipStatsigDefaults === void 0 && userConfiguredPolicy.type !== "insecure_none") {
          requestedPolicy = {
            ...requestedPolicy,
            skipStatsigDefaults: userConfiguredPolicy.skipStatsigDefaults ?? true
          };
        }
        if (userConfiguredPolicy.type !== "insecure_none" && isNetworkEnabledByPolicy(userConfiguredPolicy.networkPolicy) && requestedPolicy.type !== "insecure_none" && !isAllowAllNetworkByPolicy(requestedPolicy.networkPolicy)) {
          const userPolicy = userConfiguredPolicy.networkPolicy;
          const modelAllow = requestedPolicy.networkPolicy?.allow;
          if (modelAllow !== void 0 && modelAllow.length > 0 && userPolicy) {
            const mergedAllow = [...new Set([...(userPolicy.allow ?? []), ...modelAllow])];
            requestedPolicy = {
              ...requestedPolicy,
              networkPolicy: {
                ...userPolicy,
                allow: mergedAllow
              }
            };
          } else {
            requestedPolicy = {
              ...requestedPolicy,
              networkPolicy: userPolicy
            };
          }
        }
        requestedPolicy = applyUserReadBoundaryFloor({
          requestedPolicy,
          userConfiguredPolicy
        });
        if (classifierResult) {
          logger52.info(ctx, "Smart allowlist: classifier result received", {
            classificationFailed: classifierResult.classificationFailed,
            suggestedSandboxMode: classifierResult.suggestedSandboxMode,
            commandCount: classifierResult.commands.length,
            suggestedAllowlistEntryCount: classifierResult.commands.filter(c => c.suggestedAllowlistEntry).length
          });
        }
        let smartAllowlistWantsAutoApprove = false;
        const commandBlocklistPromptReasons = [];
        const smartAllowlistPromptReasons = [];
        let smartAllowlistNotInAllowlist = [];
        let commandBlocklistedCommands = [];
        let smartAllowlistSuggestedEntries = [];
        const userCommandBlocklist = normalizeAllowlistCandidates(perms.smartAllowlistDenylist ?? []);
        if (userCommandBlocklist.length > 0) {
          commandBlocklistedCommands = [];
          const commandNames = commandBlocklistMatchFormsPerCommand.map(forms => forms[0] ?? "");
          for (let i = 0; i < commandBlocklistMatchFormsPerCommand.length; i++) {
            const forms = commandBlocklistMatchFormsPerCommand[i];
            if (!forms || forms.length === 0) continue;
            const isBlocklisted = userCommandBlocklist.some(entry => commandMatchesBlocklistEntry(forms, entry));
            if (isBlocklisted) {
              const commandName = commandNames[i];
              if (commandName) commandBlocklistedCommands.push(commandName);
            }
          }
          if (commandBlocklistedCommands.length > 0) {
            logger52.info(ctx, "Command blocklist: commands require approval", {
              count: commandBlocklistedCommands.length
            });
            commandBlocklistPromptReasons.push(`In blocklist: ${commandBlocklistedCommands.join(", ")}`);
          }
        }
        if (isSmartAllowlistActive && classifierResult) {
          const classifiedCommandNames = commandMatchFormsPerCommand.map(forms => forms[0] ?? "");
          const userAllowlistEntries = perms.allow.filter(entry => this.isShellEntry(entry));
          logger52.info(ctx, "Smart allowlist: checking commands against lists", {
            commandCount: classifiedCommandNames.length,
            allowlistCount: userAllowlistEntries.length,
            commandBlocklistCount: userCommandBlocklist.length
          });
          const commandIsAllowlisted = commandMatchFormsPerCommand.map(forms => userAllowlistEntries.some(entry => forms.some(form => this.matchesShell(entry, form))));
          const allInAllowlist = commandIsAllowlisted.every(Boolean);
          const notAllowlistedClassifierCommands = [];
          for (let i = 0; i < classifierResult.commands.length; i++) {
            if (commandIsAllowlisted[i]) continue;
            const command2 = classifierResult.commands[i];
            if (!command2) continue;
            notAllowlistedClassifierCommands.push(command2);
          }
          smartAllowlistNotInAllowlist = normalizeAllowlistCandidates(notAllowlistedClassifierCommands.flatMap(command2 => generateAllowlistCandidatesFromCommandText(command2)));
          smartAllowlistSuggestedEntries = notAllowlistedClassifierCommands.map(command2 => command2.suggestedAllowlistEntry).filter(entry => typeof entry === "string").filter(entry => smartAllowlistNotInAllowlist.includes(entry));
          if (smartAllowlistNotInAllowlist.length > 0) {
            const displayCommands = resolveDefaultAllowlistOptionIds(smartAllowlistNotInAllowlist, smartAllowlistSuggestedEntries);
            const notInAllowlistReasonText = displayCommands.length > 0 ? displayCommands.join(", ") : smartAllowlistNotInAllowlist.join(", ");
            smartAllowlistPromptReasons.push(`Not in allowlist: ${notInAllowlistReasonText}`);
          }
          smartAllowlistWantsAutoApprove = allInAllowlist && commandBlocklistedCommands.length === 0;
          if (smartAllowlistWantsAutoApprove) {
            logger52.info(ctx, "Smart allowlist: all commands in allowlist, will check security", {
              commandCount: classifiedCommandNames.length
            });
          }
        }
        const isAskEveryTimeMode = approvalMode === "ask-every-time";
        const preapprovedPolicy = isAskEveryTimeMode || requestedPolicy.type === "insecure_none" && approvalMode === "allowlist" ? void 0 : userConfiguredPolicy;
        const commands = commandsForPermissionChecks.map((cmd, i) => new ApprovableCommand(cmd, requestedPolicy, preapprovedPolicy, commandMatchFormsPerCommand[i]));
        if ((commandsForPermissionChecks.length === 0 || parsingFailed && !isSmartAllowlistActive) && !isUnrestricted) {
          logger52.info(ctx, "Shell permissions: prompting after parser miss", {
            toolCallId: options2.toolCallId,
            approvalMode,
            requestedPolicyType: sandboxPolicyTypeForLogging(requestedPolicy),
            userConfiguredPolicyType: sandboxPolicyTypeForLogging(userConfiguredPolicy),
            isSmartAllowlistActive,
            parsingFailed,
            parserCommandCount: commandsForPermissionChecks.length,
            hasSmartModeApprovalReason: smartModeApprovalReason !== void 0,
            hasSmartModeApprovalRequestId: smartModeApprovalRequestId !== void 0
          });
          const approval2 = {
            type: OperationType.Shell,
            toolCallId: options2.toolCallId,
            details: {
              command,
              workingDirectory: options2.workingDirectory,
              timeout: options2.timeout,
              reason: smartModeApprovalReason ?? (parsingFailed ? "Parser failed to parse command (possible bypass)" : "Parser found no commands (possible bypass)"),
              isSandboxAvailable: false,
              isSandboxEnabled: false,
              canAllowlist: false,
              notAllowedCommands: [],
              smartModeApprovalReason,
              smartModeApprovalRequestId
            }
          };
          const sandboxResult2 = await this.pendingDecisionStore.requestApproval(approval2);
          if (!sandboxResult2.approved) {
            return {
              kind: "block",
              reason: {
                type: "userRejected",
                reason: sandboxResult2.reason
              }
            };
          } else {
            const mergedPolicy = await this.applyServerAndAdminPolicies(requestedPolicy);
            return {
              kind: "allow",
              policy: mergedPolicy
            };
          }
        }
        const hasHardDeny = await this.hasHardDeny(ctx, commands);
        if (hasHardDeny) {
          return {
            kind: "block",
            reason: {
              type: "permissionsConfig",
              ...(userConfiguredPolicy.type === "workspace_readonly" ? {
                isReadonly: true
              } : {})
            }
          };
        }
        const {
          allRedirectsAreWorkspaceFileSafe,
          redirectsAllowlistSafe
        } = await this.computeRedirectAllowlistSafety(options2.parsingResult, options2.workingDirectory, userConfiguredPolicy.type === "insecure_none" || userConfiguredPolicy.readBoundary !== "workspace");
        const autoRunControls = await this.teamSettingsService.getAutoRunControls();
        const unsandboxedPolicy = {
          type: "insecure_none"
        };
        for (const cmd of commands) {
          const allowed = await this.cmdIsAllowedByAllowlist(cmd, {
            redirectsAllowlistSafe,
            autoRunControls,
            applyTeamAllowlist: shouldApplyTeamShellAllowlist
          });
          if (allowed) {
            cmd.approveWithPolicy(unsandboxedPolicy);
          }
        }
        for (const cmd of commands) {
          if (autoRunControls && this.isInTeamBlocklist(autoRunControls, cmd)) {
            cmd.deny();
          }
        }
        const deleteProtectionEnabled = await this.teamSettingsService.getDeleteFileProtection();
        if (deleteProtectionEnabled) {
          for (const cmd of commands) {
            if (cmd.command.name === "rm") {
              cmd.deny();
            }
          }
        }
        const approvalDecisionFacts = this.buildShellApprovalDecisionFacts({
          commands,
          autoRunControls,
          shouldApplyTeamShellAllowlist,
          deleteProtectionEnabled,
          softDenylistedCommands: commandBlocklistedCommands
        });
        if (userConfiguredPolicy.type === "workspace_readonly" && requestedPolicy.type !== "workspace_readonly") {
          logger52.info(ctx, "Shell permissions: blocked by readonly mode");
          return {
            kind: "block",
            reason: {
              type: "permissionsConfig",
              isReadonly: true
            }
          };
        }
        const hookForcesPrompt = isForcePromptHookApprovalRequirement(options2.hookApprovalRequirement);
        const hookPromptReason = options2.hookApprovalRequirement?.reason;
        let autoApprovalPolicy = hookForcesPrompt ? void 0 : this.getShellAutoApprovalPolicy({
          approvalMode,
          isUnrestricted,
          requestedPolicy,
          facts: approvalDecisionFacts,
          preserveRequestedPolicyForAllowlistedCommands: isSmartAllowlistActive
        });
        const allowlistEscalatedToInsecureNone = autoApprovalPolicy !== void 0 && approvalDecisionFacts.allCommandsAllowlisted && autoApprovalPolicy.type === "insecure_none" && "allowlistEscalated" in autoApprovalPolicy && autoApprovalPolicy.allowlistEscalated === true;
        if (autoApprovalPolicy?.type === "insecure_none") {
          const {
            readBoundary: adminReadBoundary
          } = await this.getAdminReadSandboxing();
          if (adminReadBoundary === "workspace") {
            if (explicitlyRequestedInsecureNone) {
              autoApprovalPolicy = void 0;
            } else if (requestedPolicy.type !== "insecure_none") {
              autoApprovalPolicy = requestedPolicy;
            }
          }
        }
        const smartModeApprovalBypassedByAllowlist = autoApprovalPolicy !== void 0 && allowlistEscalatedToInsecureNone;
        if (autoApprovalPolicy && (isUnrestricted || smartModeApprovalReason === void 0 || smartModeApprovalBypassedByAllowlist)) {
          if (isSmartAllowlistActive && approvalDecisionFacts.allCommandsPreapproved && !approvalDecisionFacts.allCommandsAllowlisted) {
            logger52.info(ctx, "Shell permissions: all commands allowed by sandbox policy");
          }
          const mergedPolicy = await this.applyServerAndAdminPolicies(autoApprovalPolicy);
          logger52.info(ctx, "Shell permissions: auto-approved shell command", {
            toolCallId: options2.toolCallId,
            approvalMode,
            requestedPolicyType: sandboxPolicyTypeForLogging(requestedPolicy),
            userConfiguredPolicyType: sandboxPolicyTypeForLogging(userConfiguredPolicy),
            autoApprovalPolicyType: sandboxPolicyTypeForLogging(autoApprovalPolicy),
            mergedPolicyType: sandboxPolicyTypeForLogging(mergedPolicy),
            isSmartAllowlistActive,
            smartModeApprovalBypassedByAllowlist,
            allCommandsRunnable: approvalDecisionFacts.allCommandsRunnable,
            allCommandsAllowlisted: approvalDecisionFacts.allCommandsAllowlisted,
            allCommandsPreapproved: approvalDecisionFacts.allCommandsPreapproved,
            hasSmartModeApprovalReason: smartModeApprovalReason !== void 0,
            commandCount: commands.length
          });
          return {
            kind: "allow",
            policy: mergedPolicy
          };
        }
        let canAllowlist = (isSmartAllowlistActive || (!hasRedirects || allRedirectsAreAllowlistSafe || allRedirectsAreWorkspaceFileSafe) && !parsingFailed) && (approvalMode === "allowlist" || approvalMode === "ask-every-time") && approvalDecisionFacts.canAllowlistInPrompt;
        const approvalReasons = [];
        const suppressSecondaryApprovalReasons = smartModeApprovalReason !== void 0;
        const shouldAddTeamAllowlistPromptReason = approvalDecisionFacts.notInTeamAllowlist.length > 0 && (approvalDecisionFacts.hasSecurityDenies || approvalDecisionFacts.hasSoftDenies || !approvalDecisionFacts.allCommandsRunnable);
        if (smartModeApprovalReason !== void 0) {
          approvalReasons.push(smartModeApprovalReason);
        }
        if (hookForcesPrompt) {
          if (!suppressSecondaryApprovalReasons) {
            approvalReasons.push(hookPromptReason ? `Hook requested approval: ${hookPromptReason}` : "Hook requested approval");
          }
          canAllowlist = false;
        }
        if (commandBlocklistPromptReasons.length > 0) {
          if (!suppressSecondaryApprovalReasons) {
            approvalReasons.push(...commandBlocklistPromptReasons);
          }
          canAllowlist = false;
        }
        if (!suppressSecondaryApprovalReasons) {
          if (isSmartAllowlistActive && smartAllowlistPromptReasons.length > 0) {
            approvalReasons.push(...smartAllowlistPromptReasons);
          } else {
            if (approvalDecisionFacts.unapprovedCommands.length > 0) {
              const allowlistCandidatePatterns = this.generateAllowlistPatterns(approvalDecisionFacts.unapprovedCommands.map(cmd => cmd.command));
              const notInAllowlistReasonCommands = resolveDefaultAllowlistOptionIds(allowlistCandidatePatterns);
              const notInAllowlistReasonText = notInAllowlistReasonCommands.length > 0 ? notInAllowlistReasonCommands.join(", ") : approvalDecisionFacts.unapprovedCommands.map(cmd => cmd.command.fullText).join(", ");
              approvalReasons.push(`Not in allowlist: ${notInAllowlistReasonText}`);
            }
          }
        }
        if (approvalDecisionFacts.hasSecurityDenies) {
          if (!suppressSecondaryApprovalReasons) {
            if (approvalDecisionFacts.rmDeniedByDeleteProtection.length > 0) {
              approvalReasons.push("Delete protection is enabled");
            }
            if (approvalDecisionFacts.teamBlocklistedCommands.length > 0) {
              approvalReasons.push(`In team blocklist: ${approvalDecisionFacts.teamBlocklistedCommands.map(cmd => cmd.command.name).join(", ")}`);
            }
          }
          canAllowlist = false;
        }
        if (shouldAddTeamAllowlistPromptReason) {
          const notInTeamAllowlistText = approvalDecisionFacts.notInTeamAllowlist.map(cmd => cmd.command.fullText).join(", ");
          logger52.info(ctx, "Shell permissions: commands not in team allowlist", {
            commandCount: approvalDecisionFacts.notInTeamAllowlist.length
          });
          if (!suppressSecondaryApprovalReasons) {
            approvalReasons.push(`Not in team allowlist: ${notInTeamAllowlistText}`);
          }
          canAllowlist = false;
        }
        const reason = approvalReasons.join(" \u2022 ");
        const allowlistCandidates = [];
        if (canAllowlist) {
          const allowlistCandidateCommands = smartModeApprovalReason !== void 0 ? commands.filter(cmd => cmd.state !== "allowlisted") : approvalDecisionFacts.unapprovedCommands;
          allowlistCandidates.push(...this.generateAllowlistPatterns(allowlistCandidateCommands.map(cmd => cmd.command)));
        }
        const useSmartAllowlistPromptContext = isSmartAllowlistActive && smartAllowlistPromptReasons.length > 0;
        const notAllowedCommands = useSmartAllowlistPromptContext ? smartAllowlistNotInAllowlist : allowlistCandidates;
        const suggestedAllowlistEntries = useSmartAllowlistPromptContext && smartAllowlistSuggestedEntries.length > 0 ? smartAllowlistSuggestedEntries : void 0;
        const isSandboxAvailable = requestedPolicy.type !== "insecure_none" && userConfiguredPolicy.type !== "insecure_none";
        const isSandboxEnabled = requestedPolicy.type !== "insecure_none";
        const approvalReasonTypes = [smartModeApprovalReason !== void 0 ? "smart_mode_approval" : void 0, hookForcesPrompt ? "hook_forces_prompt" : void 0, commandBlocklistPromptReasons.length > 0 ? "command_blocklist" : void 0, isSmartAllowlistActive && smartAllowlistPromptReasons.length > 0 ? "smart_allowlist_miss" : void 0, approvalDecisionFacts.unapprovedCommands.length > 0 ? "unapproved_commands" : void 0, approvalDecisionFacts.hasSecurityDenies ? "security_denies" : void 0, shouldAddTeamAllowlistPromptReason ? "team_allowlist_miss" : void 0].filter(reasonType => reasonType !== void 0);
        logger52.info(ctx, "Shell permissions: requesting shell approval", {
          toolCallId: options2.toolCallId,
          approvalMode,
          requestedPolicyType: sandboxPolicyTypeForLogging(requestedPolicy),
          userConfiguredPolicyType: sandboxPolicyTypeForLogging(userConfiguredPolicy),
          isSandboxAvailable,
          isSandboxEnabled,
          canAllowlist,
          isSmartAllowlistActive,
          hasSmartModeApprovalReason: smartModeApprovalReason !== void 0,
          hasSmartModeApprovalRequestId: smartModeApprovalRequestId !== void 0,
          hookForcesPrompt,
          approvalReasonTypes,
          commandCount: commands.length,
          unapprovedCommandCount: approvalDecisionFacts.unapprovedCommands.length,
          deniedCommandCount: approvalDecisionFacts.deniedCommands.length,
          notInTeamAllowlistCount: approvalDecisionFacts.notInTeamAllowlist.length,
          notAllowedCommandCount: notAllowedCommands.length,
          suggestedAllowlistEntryCount: suggestedAllowlistEntries?.length ?? 0,
          allCommandsRunnable: approvalDecisionFacts.allCommandsRunnable,
          allCommandsAllowlisted: approvalDecisionFacts.allCommandsAllowlisted,
          allCommandsPreapproved: approvalDecisionFacts.allCommandsPreapproved,
          hasSecurityDenies: approvalDecisionFacts.hasSecurityDenies,
          hasSoftDenies: approvalDecisionFacts.hasSoftDenies
        });
        const approval = {
          type: OperationType.Shell,
          toolCallId: options2.toolCallId,
          details: {
            command,
            workingDirectory: options2.workingDirectory,
            timeout: options2.timeout,
            reason,
            isSandboxAvailable: approvalMode === "allowlist" ? isSandboxAvailable : false,
            isSandboxEnabled: approvalMode === "allowlist" ? isSandboxEnabled : false,
            canAllowlist,
            notAllowedCommands,
            suggestedAllowlistEntries,
            smartModeApprovalReason,
            smartModeApprovalRequestId
          }
        };
        const sandboxResult = await this.pendingDecisionStore.requestApproval(approval);
        if (!sandboxResult.approved) {
          return {
            kind: "block",
            reason: {
              type: "userRejected",
              reason: sandboxResult.reason
            }
          };
        } else {
          const policyToUse = approvalMode === "unrestricted" ? {
            type: "insecure_none"
          } : requestedPolicy;
          const mergedPolicy = await this.applyServerAndAdminPolicies(policyToUse);
          return {
            kind: "allow",
            policy: mergedPolicy
          };
        }
      }
      async isShellCommandFullyAllowlisted(parentCtx, _command, options2) {
        const ctx = parentCtx.withName("InteractivePermissionsService.isShellCommandFullyAllowlisted");
        const perms = await this.getPermissions();
        const shouldApplyTeamShellAllowlist = !perms.dashboardTerminalAllowlistOverriddenByPermissionsFile;
        if (perms.approvalMode !== "allowlist") {
          return false;
        }
        if (perms.userConfiguredPolicy.type === "workspace_readonly") {
          return false;
        }
        const {
          redirectsAllowlistSafe
        } = await this.computeRedirectAllowlistSafety(options2.parsingResult, options2.workingDirectory, perms.userConfiguredPolicy.type === "insecure_none" || perms.userConfiguredPolicy.readBoundary !== "workspace");
        if (!redirectsAllowlistSafe) {
          return false;
        }
        const classifierResult = options2.classifierResult;
        const usableClassifierResult = classifierResult !== void 0 && !classifierResult.classificationFailed && classifierResult.commands.length > 0 ? classifierResult : void 0;
        const isSmartAllowlistActive = (perms.smartAllowlistEnabled ?? false) && usableClassifierResult !== void 0;
        if (options2.parsingResult.parsingFailed && !isSmartAllowlistActive) {
          return false;
        }
        const executableCommands = options2.parsingResult.executableCommands;
        const commandsForPermissionChecks = isSmartAllowlistActive ? usableClassifierResult.commands.map(classifierCommandToExecutableCommand) : executableCommands;
        if (commandsForPermissionChecks.length === 0) {
          return false;
        }
        const commandMatchFormsPerCommand = isSmartAllowlistActive ? usableClassifierResult.commands.map(classifierCommandMatchForms) : commandsForPermissionChecks.map(cmd => [cmd.fullText.trim()].filter(Boolean));
        const commandBlocklistMatchFormsPerCommand = usableClassifierResult !== void 0 ? usableClassifierResult.commands.map(classifierCommandMatchForms) : commandMatchFormsPerCommand;
        const placeholderPolicy = {
          type: "insecure_none"
        };
        const commands = commandsForPermissionChecks.map((cmd, i) => new ApprovableCommand(cmd, placeholderPolicy, void 0, commandMatchFormsPerCommand[i]));
        if (await this.hasHardDeny(ctx, commands)) {
          return false;
        }
        const userCommandBlocklist = normalizeAllowlistCandidates(perms.smartAllowlistDenylist ?? []);
        if (userCommandBlocklist.length > 0) {
          for (const forms of commandBlocklistMatchFormsPerCommand) {
            if (!forms || forms.length === 0) continue;
            if (userCommandBlocklist.some(entry => commandMatchesBlocklistEntry(forms, entry))) {
              return false;
            }
          }
        }
        const deleteProtectionEnabled = await this.teamSettingsService.getDeleteFileProtection();
        if (deleteProtectionEnabled && commands.some(cmd => cmd.command.name === "rm")) {
          return false;
        }
        const autoRunControls = await this.teamSettingsService.getAutoRunControls();
        if (autoRunControls !== void 0 && commands.some(cmd => this.isInTeamBlocklist(autoRunControls, cmd))) {
          return false;
        }
        for (const cmd of commands) {
          const allowed = await this.cmdIsAllowedByAllowlist(cmd, {
            redirectsAllowlistSafe,
            autoRunControls,
            applyTeamAllowlist: shouldApplyTeamShellAllowlist
          });
          if (!allowed) {
            return false;
          }
        }
        return true;
      }
      async applyServerAndAdminPolicies(policy) {
        if (policy.type === "insecure_none") return policy;
        const {
          userSandboxDataFolderName
        } = await this.getPermissions();
        const userSandboxConfigPath = userSandboxDataFolderName !== void 0 && userSandboxDataFolderName.length > 0 ? (0, import_node_path67.join)((0, import_node_os21.homedir)(), userSandboxDataFolderName, "sandbox.json") : this.perUserSandboxConfigPath;
        const withFileOverlay = await this.foldPerUserFilePolicy(policy, userSandboxConfigPath);
        const perUser = withFileOverlay.skipStatsigDefaults ? withFileOverlay : await this.applyStatsigDefaults(withFileOverlay);
        const perRepo = await this.loadPerRepoFilePolicy(perUser.type);
        const teamAdmin = await this.buildTeamAdminPolicy(perUser.type);
        const shouldPreserveAllowAllNetwork = isAllowAllNetworkByPolicy(policy.networkPolicy);
        const {
          policy: merged
        } = await resolveSandboxPolicyForWorkspace(this.rootDirectories[0], {
          perUser,
          perRepo,
          teamAdmin
        });
        if (shouldPreserveAllowAllNetwork) {
          return {
            ...merged,
            networkPolicy: networkAllowAllPolicy()
          };
        }
        return merged;
      }
      async foldPerUserFilePolicy(uiPolicy, configPath = this.perUserSandboxConfigPath) {
        const filePolicy = await loadSandboxPolicyFromFileOrUndefined(configPath, (0, import_node_os21.homedir)());
        if (!filePolicy || filePolicy.type === "insecure_none") return uiPolicy;
        let mergedNetworkPolicy = mergeNetworkPolicies(filePolicy.networkPolicy, uiPolicy.networkPolicy);
        if (mergedNetworkPolicy && uiPolicy.networkPolicy?.default !== void 0) {
          mergedNetworkPolicy = {
            ...mergedNetworkPolicy,
            default: uiPolicy.networkPolicy.default
          };
        }
        const mergedReadonlyPaths = mergePathsUnion(filePolicy.additionalReadonlyPaths, uiPolicy.additionalReadonlyPaths);
        const base = {
          ...uiPolicy,
          networkPolicy: mergedNetworkPolicy,
          additionalReadonlyPaths: mergedReadonlyPaths.length > 0 ? mergedReadonlyPaths : void 0,
          readBoundary: filePolicy.readBoundary ?? uiPolicy.readBoundary,
          additionalReadPaths: filePolicy.additionalReadPaths !== void 0 ? filePolicy.additionalReadPaths : uiPolicy.additionalReadPaths
        };
        if (uiPolicy.type === "workspace_readwrite" && filePolicy.type === "workspace_readwrite") {
          const mergedReadwritePaths = mergePathsUnion(filePolicy.additionalReadwritePaths, uiPolicy.additionalReadwritePaths);
          return {
            ...base,
            additionalReadwritePaths: mergedReadwritePaths.length > 0 ? mergedReadwritePaths : void 0
          };
        }
        return base;
      }
      async applyStatsigDefaults(policy) {
        const defaults2 = await this.teamSettingsService.getDefaultNetworkAllowlist();
        if (!defaults2.available || defaults2.allowlist.length === 0) return policy;
        if (isAllowAllNetworkByPolicy(policy.networkPolicy)) {
          return policy;
        }
        const statsigNetworkPolicy = {
          default: "deny",
          allow: deduplicateStrings2(defaults2.allowlist)
        };
        return {
          ...policy,
          networkPolicy: mergeNetworkPolicies(policy.networkPolicy, statsigNetworkPolicy)
        };
      }
      async loadPerRepoFilePolicy(baseType) {
        const rootDir = this.rootDirectories[0];
        if (!rootDir) return void 0;
        const filePolicy = await loadSandboxPolicyFromFileOrUndefined((0, import_node_path67.join)(rootDir, ".cursor", "sandbox.json"), rootDir);
        if (!filePolicy || filePolicy.type === "insecure_none") return void 0;
        if (filePolicy.type !== baseType) {
          return makeSandboxedPolicy(baseType, {
            networkPolicy: filePolicy.networkPolicy,
            additionalReadonlyPaths: filePolicy.additionalReadonlyPaths,
            ...("additionalReadwritePaths" in filePolicy ? {
              additionalReadwritePaths: filePolicy.additionalReadwritePaths
            } : {}),
            disableTmpWrite: filePolicy.disableTmpWrite,
            networkPolicyStrict: filePolicy.networkPolicyStrict,
            readBoundary: filePolicy.readBoundary,
            additionalReadPaths: filePolicy.additionalReadPaths
          });
        }
        return filePolicy;
      }
      async buildTeamAdminPolicy(baseType) {
        const networkPolicy = await this.buildTeamAdminNetworkPolicy(baseType);
        const {
          readBoundary,
          readAllowlistPaths,
          allowUserOverrideReadAllowlist
        } = await this.getAdminReadSandboxing();
        if (readBoundary === void 0) {
          return networkPolicy;
        }
        return {
          ...(networkPolicy ?? makeSandboxedPolicy(baseType)),
          readBoundary,
          additionalReadPaths: readAllowlistPaths,
          allowUserOverrideReadPaths: allowUserOverrideReadAllowlist
        };
      }
      async getAdminReadSandboxing() {
        const [enabled, sandboxing] = await Promise.all([this.teamSettingsService.isReadControlEnabled?.() ?? true, this.teamSettingsService.getSandboxingControls()]);
        if (!enabled) {
          return {
            readBoundary: void 0,
            readAllowlistPaths: []
          };
        }
        return {
          readBoundary: sandboxing.readBoundary === "workspace" ? "workspace" : void 0,
          readAllowlistPaths: sandboxing.readAllowlistPaths ?? [],
          allowUserOverrideReadAllowlist: sandboxing.allowUserOverrideReadAllowlist
        };
      }
      async buildTeamAdminNetworkPolicy(baseType) {
        if (!this.adminNetworkControlsEnabled) return void 0;
        const controls = await this.teamSettingsService.getNetworkAccessControls();
        if (!controls.available) {
          return makeSandboxedPolicy(baseType, {
            networkPolicy: networkDisabledPolicy()
          });
        }
        if (controls.allowlist.length === 0 && controls.denylist.length === 0) {
          return void 0;
        }
        const adminNetworkPolicy = {};
        if (controls.allowlist.length > 0) {
          adminNetworkPolicy.default = "deny";
          adminNetworkPolicy.allow = deduplicateStrings2(controls.allowlist);
        }
        if (controls.denylist.length > 0) {
          adminNetworkPolicy.deny = deduplicateStrings2(controls.denylist);
        }
        return makeSandboxedPolicy(baseType, {
          networkPolicy: adminNetworkPolicy
        });
      }
      async isInShellAllowlist(command) {
        const perms = await this.getPermissions();
        return perms.allow.some(entry => this.isShellEntry(entry) && command.matchForms.some(form => this.matchesShell(entry, form)));
      }
      isInTeamBlocklist(autoRunControls, command) {
        return autoRunControls.blocked.some(blockedCmd => this.matchesAutoRunCommand(command.command.fullText, blockedCmd));
      }
      isInTeamAllowlist(autoRunControls, command) {
        return autoRunControls.allowed.some(allowedCmd => this.matchesAutoRunCommand(command.command.fullText, allowedCmd));
      }