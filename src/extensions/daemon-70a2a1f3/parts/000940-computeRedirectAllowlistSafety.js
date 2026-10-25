async computeRedirectAllowlistSafety(parsingResult, workingDirectory, allowTmpRedirects) {
        const hasRedirects = parsingResult.hasRedirects;
        const parsingFailed = parsingResult.parsingFailed;
        const allRedirectsAreAllowlistSafe = parsingResult.allRedirectsAreDevNull === true;
        const allRedirectsAreWorkspaceFileSafe = hasRedirects && !allRedirectsAreAllowlistSafe && !parsingFailed ? await areShellRedirectsAllowlistSafeForWorkspace({
          parsingResult,
          workingDirectory,
          rootDirectories: this.rootDirectories,
          allowTmpRedirects
        }) : false;
        const redirectsAllowlistSafe = !hasUnsafeWriteRedirect({
          parsingResult,
          hasRedirects,
          parsingFailed,
          allRedirectsAreAllowlistSafe,
          allRedirectsAreWorkspaceFileSafe
        });
        return {
          allRedirectsAreAllowlistSafe,
          allRedirectsAreWorkspaceFileSafe,
          redirectsAllowlistSafe
        };
      }
      async cmdIsAllowedByAllowlist(command, allowlist) {
        if (!allowlist.redirectsAllowlistSafe) {
          return false;
        }
        if (await this.isInShellAllowlist(command)) {
          return true;
        }
        return allowlist.applyTeamAllowlist && allowlist.autoRunControls !== void 0 && this.isInTeamAllowlist(allowlist.autoRunControls, command);
      }
      buildShellApprovalDecisionFacts({
        commands,
        softDenylistedCommands,
        autoRunControls,
        shouldApplyTeamShellAllowlist,
        deleteProtectionEnabled
      }) {
        const deniedCommands = commands.filter(cmd => cmd.state === "denied");
        const unapprovedCommands = commands.filter(cmd => cmd.state === "approvable");
        const notInTeamAllowlist = shouldApplyTeamShellAllowlist && autoRunControls?.enabled ? commands.filter(cmd => !this.isInTeamAllowlist(autoRunControls, cmd)) : [];
        const teamBlocklistedCommands = deniedCommands.filter(cmd => autoRunControls !== void 0 && this.isInTeamBlocklist(autoRunControls, cmd));
        const rmDeniedByDeleteProtection = deleteProtectionEnabled ? deniedCommands.filter(cmd => cmd.command.name === "rm") : [];
        return {
          hasSecurityDenies: deniedCommands.length > 0,
          hasSoftDenies: softDenylistedCommands.length > 0,
          hasTeamAllowlistMisses: notInTeamAllowlist.length > 0,
          allCommandsRunnable: commands.every(cmd => cmd.isRunnable()),
          allCommandsAllowlisted: commands.every(cmd => cmd.state === "allowlisted"),
          allCommandsPreapproved: commands.every(cmd => cmd.state === "preapproved"),
          canAllowlistInPrompt: deniedCommands.length === 0 && notInTeamAllowlist.length === 0,
          unapprovedCommands,
          deniedCommands,
          notInTeamAllowlist,
          teamBlocklistedCommands,
          rmDeniedByDeleteProtection
        };
      }
      getShellAutoApprovalPolicy({
        approvalMode,
        isUnrestricted,
        requestedPolicy,
        facts,
        preserveRequestedPolicyForAllowlistedCommands
      }) {
        if (facts.hasSecurityDenies || facts.hasSoftDenies || !facts.allCommandsRunnable) {
          return void 0;
        }
        if (isUnrestricted) {
          return requestedPolicy.type === "workspace_readonly" ? requestedPolicy : {
            type: "insecure_none"
          };
        }
        if (approvalMode !== "allowlist") {
          return void 0;
        }
        if (facts.allCommandsAllowlisted && !preserveRequestedPolicyForAllowlistedCommands) {
          return {
            type: "insecure_none",
            allowlistEscalated: true
          };
        }
        return requestedPolicy;
      }
      async getPermissions() {
        return await this.permissionsProvider.getPermissions();
      }
      hasLocalShellControls(perms) {
        return perms.allow.some(entry => this.isShellEntry(entry)) || perms.deny.some(entry => this.isShellEntry(entry)) || (perms.smartAllowlistDenylist?.length ?? 0) > 0;
      }
      hasTeamShellControls(autoRunControls, shouldApplyTeamShellAllowlist = true) {
        return autoRunControls !== void 0 && (shouldApplyTeamShellAllowlist && (autoRunControls.enabled || autoRunControls.allowed.length > 0) || autoRunControls.blocked.length > 0);
      }
      async shouldPromptForEmptyPlainShellAllowlist(command, perms) {
        if (perms.approvalMode !== "allowlist" || perms.userConfiguredPolicy.type !== "insecure_none" || command.trim().length === 0 || this.hasLocalShellControls(perms)) {
          return false;
        }
        const [autoRunControls, deleteProtectionEnabled] = await Promise.all([this.teamSettingsService.getAutoRunControls(), this.teamSettingsService.getDeleteFileProtection()]);
        return !this.hasTeamShellControls(autoRunControls, !perms.dashboardTerminalAllowlistOverriddenByPermissionsFile) && !deleteProtectionEnabled;
      }
      async requestApprovalForEmptyShellAllowlist(command, options2, policyToRequest) {
        const allowlistCandidates = this.getEmptyShellAllowlistCandidates(options2);
        const approvalResult = await this.pendingDecisionStore.requestApproval({
          type: OperationType.Shell,
          toolCallId: options2.toolCallId,
          details: {
            command,
            workingDirectory: options2.workingDirectory,
            timeout: options2.timeout,
            reason: options2.smartModeApprovalReason ?? "Shell allowlist is empty",
            isSandboxAvailable: false,
            isSandboxEnabled: false,
            canAllowlist: allowlistCandidates.length > 0,
            notAllowedCommands: allowlistCandidates,
            smartModeApprovalReason: options2.smartModeApprovalReason,
            smartModeApprovalRequestId: options2.smartModeApprovalRequestId
          }
        });
        if (!approvalResult.approved) {
          return {
            kind: "block",
            reason: {
              type: "userRejected",
              reason: approvalResult.reason
            }
          };
        }
        const mergedPolicy = await this.applyServerAndAdminPolicies(policyToRequest);
        return {
          kind: "allow",
          policy: mergedPolicy
        };
      }
      getEmptyShellAllowlistCandidates(options2) {
        const parsingResult = options2.parsingResult;
        if (parsingResult.parsingFailed || parsingResult.executableCommands.length === 0 || parsingResult.hasRedirects && parsingResult.allRedirectsAreDevNull !== true) {
          return [];
        }
        return this.generateAllowlistPatterns(parsingResult.executableCommands);
      }
      async getAdminCommandDenylistBlock(ctx, args) {
        const blockedCommands = (await this.teamSettingsService.getAdminCommandDenylist()).rules;
        if (blockedCommands.length === 0) {
          return void 0;
        }
        const matchForms = args.parsingResult ? deriveAdminCommandDenylistMatchForms({
          command: args.command,
          parsingResult: args.parsingResult
        }) : [args.command];
        const matchedPattern = findMatchingAdminCommandDenylistPattern({
          matchForms,
          blockedCommands
        });
        if (matchedPattern === void 0) {
          return void 0;
        }
        logger52.info(ctx, "Admin command denylist hard-blocked shell at execution time", {
          toolCallId: args.toolCallId,
          parsingFailed: args.parsingResult?.parsingFailed ?? true,
          parserCommandCount: args.parsingResult?.executableCommands.length ?? 0
        });
        return {
          type: "adminCommandDenylist",
          pattern: matchedPattern
        };
      }
      async hasHardDeny(_ctx, commands) {
        const perms = await this.getPermissions();
        return commands.some(cmd => perms.deny.some(entry => this.isShellEntry(entry) && cmd.matchForms.some(form => this.matchesShell(entry, form))));
      }
      isShellEntry(entry) {
        return parseShellEntry(entry) !== null;
      }
      isPathEntry(kind, entry) {
        const re3 = new RegExp(`^\\s*${kind}\\s*\\(`);
        return re3.test(entry);
      }
      matchesShell(entry, cmd) {
        const parsed = parseShellEntry(entry);
        if (!parsed) return false;
        const command = cmd.trim();
        const base = this.extractBaseCommand(command);
        if (parsed.argsPattern !== null) {
          const argsText = command.includes(" ") ? command.slice(command.indexOf(" ") + 1).trim() : "";
          const baseOk = this.matchGlob(parsed.commandPattern, base) || this.matchGlob(parsed.commandPattern, command);
          const argsOk = this.matchGlob(parsed.argsPattern, argsText);
          if (baseOk && argsOk) return true;
        }
        if (this.matchGlob(parsed.fullPattern, command)) return true;
        if (command.startsWith(`${parsed.fullPattern} `)) return true;
        if (this.matchGlob(parsed.fullPattern, base)) return true;
        if (base === parsed.fullPattern) return true;
        return false;
      }
      async checkCursorFileProtection(pathComponents) {
        const dotCursorProtection = await this.teamSettingsService.getDotCursorProtection();
        const isCursorFile = pathComponents.some(component => component.toLowerCase() === ".cursor" || component.toLowerCase() === ".vscode");
        if (isCursorFile && dotCursorProtection) {
          const lastPathSegment = pathComponents[pathComponents.length - 1]?.toLowerCase() ?? "";
          const hasAllowedExtension = lastPathSegment.endsWith(".md") || lastPathSegment.endsWith(".mdc") || lastPathSegment === ".cursorrules";
          if (hasAllowedExtension) {
            return null;
          }
          return {
            type: "permissionsConfig"
          };
        }
        return null;
      }
      extractBaseCommand(command) {
        const trimmed = command.trim();
        const spaceIndex = trimmed.indexOf(" ");
        return spaceIndex === -1 ? trimmed : trimmed.substring(0, spaceIndex);
      }
      generateAllowlistPatterns(commands) {
        const result = [];
        const compositeShellCommands = ["git", "npm", "yarn", "pnpm", "docker", "pip", "systemctl", "uv", "cargo", "bun", "npx"];
        for (const cmd of commands) {
          if (isTerminalShellInterpreterAllowlistCandidate(cmd.name)) {
            continue;
          }
          if (compositeShellCommands.includes(cmd.name) && cmd.args.length > 0 && cmd.args[0].type === "word") {
            result.push(`${cmd.name} ${cmd.args[0].value}`);
          } else {
            result.push(cmd.name);
          }
        }
        return [...new Set(result)];
      }
      matchesPathEntry(kind, entry, absPath) {
        const re3 = new RegExp(`^\\s*${kind}\\s*\\((.*)\\)\\s*$`);
        const m2 = entry.match(re3);
        if (!m2) return false;
        const rawPattern = (m2[1] ?? "").trim();
        return this.matchGlob(untildify(rawPattern), absPath);
      }
      async isPathExplicitlyDenied(kind, absPath) {
        const perms = await this.getPermissions();
        return perms.deny.some(e => this.isPathEntry(kind, e) && this.matchesPathEntry(kind, e, absPath));
      }
      async isPathExplicitlyAllowed(kind, absPath) {
        const perms = await this.getPermissions();
        return perms.allow.some(e => this.isPathEntry(kind, e) && this.matchesPathEntry(kind, e, absPath));
      }
      matchGlob(pattern, value) {
        return matchesCommandGlob(pattern, value);
      }
      async addToAllowList(_ctx, kind, value) {
        const entry = `${kind}(${value})`;
        await this.permissionsProvider.updatePermissions(perms => {
          const allow = perms.allow.includes(entry) ? perms.allow : [...perms.allow, entry];
          return {
            ...perms,
            allow
          };
        });
      }
      async addToDenyList(_ctx, kind, value) {
        const entry = `${kind}(${value})`;
        await this.permissionsProvider.updatePermissions(perms => {
          const deny = perms.deny.includes(entry) ? perms.deny : [...perms.deny, entry];
          return {
            ...perms,
            deny
          };
        });
      }
      async shouldBlockMcp(ctx, args, annotations) {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource49(env_2, createSpan(ctx.withName("InteractivePermissionsService.shouldBlockMcp")), false);
          const {
            name: name17,
            toolName,
            providerIdentifier,
            args: argsMap
          } = args;
          const toolAnnotations = resolveMcpCallAnnotations(args, annotations);
          const log5 = msg => {
            this.mcpAllowlistLog?.(msg);
          };
          log5(`[permissions-service] shouldBlockMcp: toolName="${toolName}", providerIdentifier="${providerIdentifier}"`);
          const perms = await this.getPermissions();
          const mcpToolControls = await this.teamSettingsService.getMcpToolControls();
          const adminMcpAllowlistEnabled = mcpToolControls?.enabled === true;
          const explicitlyDenied = await this.isMcpExplicitlyDenied(ctx, providerIdentifier, toolName);
          if (explicitlyDenied) {
            log5(`[permissions-service] shouldBlockMcp: BLOCKED (explicitly denied) toolName="${toolName}", providerIdentifier="${providerIdentifier}"`);
            return {
              type: "permissionsConfig"
            };
          }
          const smartModeApprovalReason = args.smartModeApproval?.reason;
          if (smartModeApprovalReason !== void 0) {
            if (perms.userConfiguredPolicy.type === "workspace_readonly" && perms.approvalMode !== "unrestricted") {
              log5(`[permissions-service] shouldBlockMcp: BLOCKED (readonly mode, Smart Mode forced approval) toolName="${toolName}", providerIdentifier="${providerIdentifier}"`);
              return {
                type: "permissionsConfig",
                isReadonly: true
              };
            }
            log5(`[permissions-service] shouldBlockMcp: needsApproval (Smart Mode) toolName="${toolName}", providerIdentifier="${providerIdentifier}"`);
            const smartModeMcpAllowlisted = adminMcpAllowlistEnabled ? this.isMcpInTeamAllowlist(mcpToolControls, {
              providerIdentifier,
              toolName,
              annotations: toolAnnotations
            }) : await this.isMcpExplicitlyAllowed(ctx, providerIdentifier, toolName);
            if (smartModeMcpAllowlisted) {
              return false;
            }
            if (perms.approvalMode === "unrestricted" && !(await this.teamSettingsService.getShouldBlockMcp())) {
              return false;
            }
            return {
              type: "needsApproval",
              approvalReason: smartModeApprovalReason,
              approvalDetails: {
                type: "mcp",
                name: name17,
                toolName,
                providerIdentifier,
                args: argsMap,
                reason: "smartMode",
                canAllowlist: false,
                smartModeApprovalReason,
                smartModeApprovalRequestId: args.smartModeApproval?.requestId
              }
            };
          }
          if (adminMcpAllowlistEnabled) {
            const inTeamAllowlist = this.isMcpInTeamAllowlist(mcpToolControls, {
              providerIdentifier,
              toolName,
              annotations: toolAnnotations
            });
            this.recordMcpAllowlistCheckResult(ctx, {
              allowlistScope: "team",
              outcome: inTeamAllowlist ? "pass" : "fail"
            });
            if (inTeamAllowlist) {
              log5(`[permissions-service] shouldBlockMcp: ALLOWED (in admin MCP allowlist) toolName="${toolName}", providerIdentifier="${providerIdentifier}"`);
              return false;
            }
          } else {
            const explicitlyAllowed = await this.isMcpExplicitlyAllowed(ctx, providerIdentifier, toolName);
            this.recordMcpAllowlistCheckResult(ctx, {
              allowlistScope: "user",
              outcome: explicitlyAllowed ? "pass" : "fail"
            });
            if (explicitlyAllowed) {
              log5(`[permissions-service] shouldBlockMcp: ALLOWED (explicitly in allowlist) toolName="${toolName}", providerIdentifier="${providerIdentifier}"`);
              return false;
            }
          }
          if (perms.userConfiguredPolicy.type === "workspace_readonly" && perms.approvalMode !== "unrestricted") {
            log5(`[permissions-service] shouldBlockMcp: BLOCKED (readonly mode) toolName="${toolName}", providerIdentifier="${providerIdentifier}"`);
            return {
              type: "permissionsConfig",
              isReadonly: true
            };
          }
          const isAutoRun = perms.approvalMode === "unrestricted";
          if (isAutoRun) {
            const teamBlocksMcp = await this.teamSettingsService.getShouldBlockMcp();
            if (teamBlocksMcp) {
              log5(`[permissions-service] shouldBlockMcp: needsApproval (auto-run but team blocks MCP) toolName="${toolName}", providerIdentifier="${providerIdentifier}"`);
            } else {
              log5(`[permissions-service] shouldBlockMcp: ALLOWED (auto-run, no team block) toolName="${toolName}", providerIdentifier="${providerIdentifier}"`);
              return false;
            }
          }
          log5(`[permissions-service] shouldBlockMcp: needsApproval (not in allowlist) toolName="${toolName}", providerIdentifier="${providerIdentifier}", approvalMode="${perms.approvalMode}"`);
          return {
            type: "needsApproval",
            approvalReason: `MCP tool: ${toolName}`,
            approvalDetails: {
              type: "mcp",
              name: name17,
              toolName,
              providerIdentifier,
              args: argsMap,
              canAllowlist: true
            }
          };
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources49(env_2);
        }
      }
      async isMcpFullyAllowlisted(parentCtx, options2) {
        const ctx = parentCtx.withName("InteractivePermissionsService.isMcpFullyAllowlisted");
        const {
          providerIdentifier,
          toolName
        } = options2;
        const toolAnnotations = options2.annotations ?? parseMcpToolAnnotations(options2.annotationsJson);
        if (await this.isMcpExplicitlyDenied(ctx, providerIdentifier, toolName)) {
          return false;
        }
        const mcpToolControls = await this.teamSettingsService.getMcpToolControls();
        if (mcpToolControls?.enabled === true) {
          if (this.isMcpInTeamAllowlist(mcpToolControls, {
            providerIdentifier,
            toolName,
            annotations: toolAnnotations
          })) {
            return true;
          }
          return false;
        }
        return await this.isMcpExplicitlyAllowed(ctx, providerIdentifier, toolName);
      }
      async isWebFetchFullyAllowlisted(_parentCtx, options2) {
        const perms = await this.getPermissions();
        if (perms.approvalMode !== "allowlist") {
          return false;
        }
        let parsed;
        try {
          parsed = new URL(options2.url);
        } catch {
          return false;
        }
        const hostname2 = parsed.hostname;
        if (perms.deny.some(entry => this.matchesWebFetchEntry(entry, hostname2))) {
          return false;
        }
        return perms.allow.some(entry => this.matchesWebFetchEntry(entry, hostname2));
      }
      matchesAutoRunCommand(command, patternToMatch) {
        const escapedPattern = patternToMatch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp(`^${escapedPattern}(\\s|$)`).test(command.trim());
      }
      matchesMcpPattern({
        pattern,
        providerIdentifier,
        toolName,
        logLabel
      }) {
        const colonIdx = pattern.indexOf(":");
        if (colonIdx === -1) return false;
        const serverPattern = pattern.slice(0, colonIdx).trim().toLowerCase();
        const toolPattern = pattern.slice(colonIdx + 1).trim().toLowerCase();
        const scopeMarker = "::mcpScope:";
        const scopeMarkerIndex = providerIdentifier.lastIndexOf(scopeMarker);
        const unscopedProviderIdentifier = scopeMarkerIndex === -1 ? providerIdentifier : providerIdentifier.slice(0, scopeMarkerIndex);
        const normalizedProviderIdentifier = unscopedProviderIdentifier.toLowerCase().trim();
        const normalizedToolName = toolName.toLowerCase().trim();
        const serverMatches = serverPattern === "*" || this.matchGlob(serverPattern, normalizedProviderIdentifier);
        const toolMatches = toolPattern === "*" || this.matchGlob(toolPattern, normalizedToolName);
        const result = serverMatches && toolMatches;
        const msg = `[permissions-service] ${logLabel}: serverPattern="${serverPattern}", toolPattern="${toolPattern}", normalizedProviderIdentifier="${normalizedProviderIdentifier}", normalizedToolName="${normalizedToolName}", serverMatches=${serverMatches}, toolMatches=${toolMatches}, result=${result}`;
        this.mcpAllowlistLog?.(msg);
        return result;
      }
      recordMcpAllowlistCheckResult(ctx, {
        allowlistScope,
        outcome
      }) {
        mcpAllowlistCheckResult.increment(ctx, 1, {
          allowlist_scope: allowlistScope,
          outcome
        });
      }
      matchesMcpEntry(entry, providerIdentifier, toolName) {
        const m2 = entry.match(/^\s*Mcp\s*\((.*)\)\s*$/);
        if (!m2) return false;
        const pattern = m2[1]?.trim() ?? "";
        return this.matchesMcpPattern({
          pattern,
          providerIdentifier,
          toolName,
          logLabel: "matchesMcpEntry"
        });
      }
      matchesWebFetchEntry(entry, hostname2) {
        const match2 = entry.match(/^\s*WebFetch\s*\((.*)\)\s*$/);
        if (!match2) {
          return false;
        }
        const pattern = match2[1]?.trim() ?? "";
        return matchesDomainPattern(hostname2, pattern);
      }
      matchesMcpEntryBare({
        pattern,
        providerIdentifier,
        toolName
      }) {
        return this.matchesMcpPattern({
          pattern,
          providerIdentifier,
          toolName,
          logLabel: "matchesMcpEntryBare"
        });
      }
      isMcpInTeamAllowlist(mcpToolControls, {
        providerIdentifier,
        toolName,
        annotations
      }) {
        if (mcpToolControls.mcpToolAllowlist.some(entry => this.matchesMcpEntryBare({
          pattern: entry,
          providerIdentifier,
          toolName
        }))) {
          return true;
        }
        const serverPolicy = this.findTeamMcpServerPolicy(mcpToolControls, providerIdentifier);
        if (serverPolicy === void 0 || serverPolicy.mode !== "reads") {
          return false;
        }
        return isMcpToolAllowedByAdminToolPolicy(serverPolicy, {
          name: toolName,
          annotations
        });
      }
      findTeamMcpServerPolicy(mcpToolControls, providerIdentifier) {
        for (const entry of mcpToolControls.serverPolicies ?? []) {
          if (this.matchesMcpEntryBare({
            pattern: `${entry.name}:*`,
            providerIdentifier,
            toolName: ""
          })) {
            return entry.policy;
          }
        }
        return void 0;
      }
      async isMcpExplicitlyDenied(_ctx, providerIdentifier, toolName) {
        const perms = await this.getPermissions();
        return perms.deny.some(e => this.matchesMcpEntry(e, providerIdentifier, toolName));
      }
      async isMcpExplicitlyAllowed(_ctx, providerIdentifier, toolName) {
        const perms = await this.getPermissions();
        return perms.allow.some(e => this.matchesMcpEntry(e, providerIdentifier, toolName));
      }