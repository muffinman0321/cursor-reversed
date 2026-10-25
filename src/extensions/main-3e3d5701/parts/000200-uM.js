function uM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new cM.GE({
          osVersion: e.osVersion,
          workspacePaths: e.workspacePaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          shell: e.shell,
          sandboxEnabled: e.sandboxEnabled,
          terminalsFolder: e.terminalsFolder.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          agentSharedNotesFolder: e.agentSharedNotesFolder.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          agentConversationNotesFolder: e.agentConversationNotesFolder.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          timeZone: e.timeZone,
          projectFolder: e.projectFolder.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          agentTranscriptsFolder: e.agentTranscriptsFolder.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          artifactsFolder: e.artifactsFolder?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          sandboxSupported: e.sandboxSupported,
          sandboxNetworkHasDefaults: e.sandboxNetworkHasDefaults,
          sandboxNetworkExplicitAllowlist: e.sandboxNetworkExplicitAllowlist,
          secretRedactionEnabled: e.secretRedactionEnabled,
          computerUseSupported: e.computerUseSupported,
          isWorkingDirHomeDir: e.isWorkingDirHomeDir,
          processWorkingDirectory: e.processWorkingDirectory?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          smartModeClassifierAutoModeEnabled: e.smartModeClassifierAutoModeEnabled,
          devForceNextSmartModeClassifierBlockToken: e.devForceNextSmartModeClassifierBlockToken?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          devDelayNextSmartModeClassifierToken: e.devDelayNextSmartModeClassifierToken?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          mountedAgentStores: e.mountedAgentStores.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new cM.Lz({
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              kind: e.kind,
              alias: e.alias?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              readOnly: e.readOnly,
              inheritedFromPath: e.inheritedFromPath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r)),
          userAgentStoreWebContext: void 0 !== e.userAgentStoreWebContext ? pM(e.userAgentStoreWebContext, t, r) : void 0,
          devMockPromptTime: void 0 !== e.devMockPromptTime ? Ux.Timestamp.fromDate(e.devMockPromptTime) : void 0,
          agentStoreDynamicMountEnabled: e.agentStoreDynamicMountEnabled
        });
      }
      function dM(e, t) {
        return {
          _privacyMode: t,
          storeId: e.storeId,
          portalBaseUrl: e.portalBaseUrl
        };
      }
      function pM(e, t, r) {
        return new cM.X7({
          storeId: e.storeId,
          portalBaseUrl: e.portalBaseUrl
        });
      }
      function mM(e, t) {
        return {
          _privacyMode: t,
          logPath: bt(e.logPath, Ye.PATH, "log_path", t),
          serverEndpoint: e.serverEndpoint,
          sessionId: e.sessionId
        };
      }
      function hM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new cM.TT({
          logPath: e.logPath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          serverEndpoint: e.serverEndpoint,
          sessionId: e.sessionId
        });
      }
      function fM(e, t) {
        return {
          _privacyMode: t,
          skillDescriptors: e.skillDescriptors.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: e.name,
              description: bt(e.description, Ye.CODE, "description", t),
              folderPath: bt(e.folderPath, Ye.PATH, "folder_path", t),
              enabled: e.enabled,
              parseError: void 0 !== e.parseError ? bt(e.parseError, Ye.CODE, "parse_error", t) : void 0,
              readmeFilePath: bt(e.readmeFilePath, Ye.PATH, "readme_file_path", t),
              packageType: e.packageType
            };
          }(e, t))
        };
      }
      function gM(e, t, r) {
        return new cM.uw({
          skillDescriptors: e.skillDescriptors.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new cM.ng({
              name: e.name,
              description: e.description.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              folderPath: e.folderPath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              enabled: e.enabled,
              parseError: e.parseError?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              readmeFilePath: e.readmeFilePath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              packageType: e.packageType
            });
          }(e, t, r))
        });
      }
      function yM(e, t) {
        return {
          _privacyMode: t,
          configuredSteps: e.configuredSteps
        };
      }
      function wM(e, t, r) {
        return new cM.Jy({
          configuredSteps: e.configuredSteps
        });
      }
      function vM(e, t) {
        return {
          _privacyMode: t,
          allowInstructions: e.allowInstructions.map(e => bt(e, Ye.CODE, "allow_instructions", t)),
          blockInstructions: e.blockInstructions.map(e => bt(e, Ye.CODE, "block_instructions", t))
        };
      }
      function _M(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new cM.ag({
          allowInstructions: e.allowInstructions.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          blockInstructions: e.blockInstructions.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }))
        });
      }
      function bM(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          renderedDiffs: e.renderedDiffs.map(e => function (e, t) {
            return {
              _privacyMode: t,
              startLineNumber: e.startLineNumber,
              endLineNumberExclusive: e.endLineNumberExclusive,
              beforeContextLines: e.beforeContextLines.map(e => bt(e, Ye.CODE, "before_context_lines", t)),
              removedLines: e.removedLines.map(e => bt(e, Ye.CODE, "removed_lines", t)),
              addedLines: e.addedLines.map(e => bt(e, Ye.CODE, "added_lines", t)),
              afterContextLines: e.afterContextLines.map(e => bt(e, Ye.CODE, "after_context_lines", t))
            };
          }(e, t)),
          isNewFile: e.isNewFile,
          isDeletedFile: e.isDeletedFile
        };
      }
      function SM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new cM.ip({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          renderedDiffs: e.renderedDiffs.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new cM.q8({
              startLineNumber: e.startLineNumber,
              endLineNumberExclusive: e.endLineNumberExclusive,
              beforeContextLines: e.beforeContextLines.map(e => e.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })),
              removedLines: e.removedLines.map(e => e.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })),
              addedLines: e.addedLines.map(e => e.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })),
              afterContextLines: e.afterContextLines.map(e => e.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }))
            });
          }(e, t, r)),
          isNewFile: e.isNewFile,
          isDeletedFile: e.isDeletedFile
        });
      }
      function kM(e, t) {
        return {
          _privacyMode: t,
          rules: e.rules.map(e => kP(e, t)),
          env: void 0 !== e.env ? lM(e.env, t) : void 0,
          repositoryInfo: e.repositoryInfo.map(e => function (e, t) {
            return {
              _privacyMode: t,
              relativeWorkspacePath: bt(e.relativeWorkspacePath, Ye.PATH, "relative_workspace_path", t),
              remoteUrls: e.remoteUrls.map(e => bt(e, Ye.PATH, "remote_urls", t)),
              remoteNames: e.remoteNames.map(e => bt(e, Ye.PATH, "remote_names", t)),
              repoName: bt(e.repoName, Ye.PATH, "repo_name", t),
              repoOwner: bt(e.repoOwner, Ye.PATH, "repo_owner", t),
              isTracked: e.isTracked,
              isLocal: e.isLocal,
              orthogonalTransformSeed: e.orthogonalTransformSeed,
              workspaceUri: bt(e.workspaceUri, Ye.PATH, "workspace_uri", t),
              pathEncryptionKey: bt(e.pathEncryptionKey, Ye.CREDENTIALS, "path_encryption_key", t)
            };
          }(e, t)),
          tools: e.tools.map(e => $x(e, t)),
          conversationNotesListing: void 0 !== e.conversationNotesListing ? bt(e.conversationNotesListing, Ye.CODE, "conversation_notes_listing", t) : void 0,
          sharedNotesListing: void 0 !== e.sharedNotesListing ? bt(e.sharedNotesListing, Ye.CODE, "shared_notes_listing", t) : void 0,
          gitRepos: e.gitRepos.map(e => function (e, t) {
            return {
              _privacyMode: t,
              path: bt(e.path, Ye.PATH, "path", t),
              status: bt(e.status, Ye.CODE, "status", t),
              branchName: bt(e.branchName, Ye.PATH, "branch_name", t),
              remoteUrl: void 0 !== e.remoteUrl ? bt(e.remoteUrl, Ye.PATH, "remote_url", t) : void 0,
              previousBranchIsAncestor: e.previousBranchIsAncestor,
              isOriginBacked: e.isOriginBacked
            };
          }(e, t)),
          projectLayouts: e.projectLayouts.map(e => Ex(e, t)),
          mcpInstructions: e.mcpInstructions.map(e => function (e, t) {
            return {
              _privacyMode: t,
              serverName: e.serverName,
              instructions: bt(e.instructions, Ye.CODE, "instructions", t),
              serverIdentifier: e.serverIdentifier
            };
          }(e, t)),
          debugModeConfig: void 0 !== e.debugModeConfig ? mM(e.debugModeConfig, t) : void 0,
          cloudRule: void 0 !== e.cloudRule ? bt(e.cloudRule, Ye.CODE, "cloud_rule", t) : void 0,
          webSearchEnabled: e.webSearchEnabled,
          skillOptions: void 0 !== e.skillOptions ? fM(e.skillOptions, t) : void 0,
          repositoryInfoShouldQueryProd: e.repositoryInfoShouldQueryProd,
          fileContents: new Map(Object.entries(e.fileContents).map(([e, r]) => [bt(e, Ye.PATH, "file_contents", t), bt(r, Ye.CODE, "file_contents", t)])),
          userIntentSummary: void 0 !== e.userIntentSummary ? bt(e.userIntentSummary, Ye.CODE, "user_intent_summary", t) : void 0,
          customSubagents: e.customSubagents.map(e => function (e, t) {
            return {
              _privacyMode: t,
              fullPath: bt(e.fullPath, Ye.PATH, "full_path", t),
              name: e.name,
              description: bt(e.description, Ye.CODE, "description", t),
              tools: e.tools,
              model: e.model,
              prompt: bt(e.prompt, Ye.CODE, "prompt", t),
              permissionMode: e.permissionMode,
              isBackground: e.isBackground,
              plugin: e.plugin,
              marketplace: e.marketplace,
              pluginId: e.pluginId,
              marketplaceId: e.marketplaceId,
              forceDefaultModel: e.forceDefaultModel,
              source: e.source
            };
          }(e, t)),
          mcpFileSystemOptions: void 0 !== e.mcpFileSystemOptions ? Wx(e.mcpFileSystemOptions, t) : void 0,
          webFetchEnabled: e.webFetchEnabled,
          hooksAdditionalContext: void 0 !== e.hooksAdditionalContext ? bt(e.hooksAdditionalContext, Ye.CODE, "hooks_additional_context", t) : void 0,
          commitAttributionMessage: void 0 !== e.commitAttributionMessage ? bt(e.commitAttributionMessage, Ye.CODE, "commit_attribution_message", t) : void 0,
          prAttributionMessage: void 0 !== e.prAttributionMessage ? bt(e.prAttributionMessage, Ye.CODE, "pr_attribution_message", t) : void 0,
          hooksConfig: void 0 !== e.hooksConfig ? yM(e.hooksConfig, t) : void 0,
          agentSkills: e.agentSkills.map(e => ER(e, t)),
          precomputedHumanChanges: e.precomputedHumanChanges.map(e => bM(e, t)),
          recentlyAddedPlugin: void 0 !== e.recentlyAddedPlugin ? IM(e.recentlyAddedPlugin, t) : void 0,
          supportsMcpAuth: e.supportsMcpAuth,
          gitRepoInfoComplete: e.gitRepoInfoComplete,
          mcpMetaToolOptions: void 0 !== e.mcpMetaToolOptions ? Kx(e.mcpMetaToolOptions, t) : void 0,
          readLintsEnabled: e.readLintsEnabled,
          mcpInfoComplete: e.mcpInfoComplete,
          nonFileRules: e.nonFileRules.map(e => kP(e, t)),
          matchedInstalledPlugin: void 0 !== e.matchedInstalledPlugin ? AM(e.matchedInstalledPlugin, t) : void 0,
          rulesInfoComplete: e.rulesInfoComplete,
          envInfoComplete: e.envInfoComplete,
          repositoryInfoComplete: e.repositoryInfoComplete,
          customSubagentsInfoComplete: e.customSubagentsInfoComplete,
          agentSkillsInfoComplete: e.agentSkillsInfoComplete,
          mcpFileSystemInfoComplete: e.mcpFileSystemInfoComplete,
          gitStatusInfoComplete: e.gitStatusInfoComplete,
          userPermissionsAutoRun: void 0 !== e.userPermissionsAutoRun ? vM(e.userPermissionsAutoRun, t) : void 0,
          projectPermissionsAutoRun: void 0 !== e.projectPermissionsAutoRun ? vM(e.projectPermissionsAutoRun, t) : void 0,
          adminPermissionsAutoRun: void 0 !== e.adminPermissionsAutoRun ? vM(e.adminPermissionsAutoRun, t) : void 0,
          disabledTeamRules: e.disabledTeamRules.map(e => bt(e, Ye.PATH, "disabled_team_rules", t)),
          searchConversationsEnabled: e.searchConversationsEnabled,
          sendMessageEnabled: e.sendMessageEnabled,
          adminCommandDenylist: e.adminCommandDenylist.map(e => bt(e, Ye.CODE, "admin_command_denylist", t)),
          systemPromptOverride: void 0 !== e.systemPromptOverride ? sM(e.systemPromptOverride, t) : void 0
        };
      }
      function xM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new cM.bb({
          rules: e.rules.map(e => xP(e, t, r)),
          env: void 0 !== e.env ? uM(e.env, t, r) : void 0,
          repositoryInfo: e.repositoryInfo.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new TR.D({
              relativeWorkspacePath: e.relativeWorkspacePath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              remoteUrls: e.remoteUrls.map(e => e.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })),
              remoteNames: e.remoteNames.map(e => e.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })),
              repoName: e.repoName.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              repoOwner: e.repoOwner.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              isTracked: e.isTracked,
              isLocal: e.isLocal,
              orthogonalTransformSeed: e.orthogonalTransformSeed,
              workspaceUri: e.workspaceUri.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              pathEncryptionKey: e.pathEncryptionKey.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r)),
          tools: e.tools.map(e => jx(e, t, r)),
          conversationNotesListing: e.conversationNotesListing?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          sharedNotesListing: e.sharedNotesListing?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          gitRepos: e.gitRepos.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new cM.DS({
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              status: e.status.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              branchName: e.branchName.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              remoteUrl: e.remoteUrl?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              previousBranchIsAncestor: e.previousBranchIsAncestor,
              isOriginBacked: e.isOriginBacked
            });
          }(e, t, r)),
          projectLayouts: e.projectLayouts.map(e => Ix(e, t, r)),
          mcpInstructions: e.mcpInstructions.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Lx.I0({
              serverName: e.serverName,
              instructions: e.instructions.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              serverIdentifier: e.serverIdentifier
            });
          }(e, t, r)),
          debugModeConfig: void 0 !== e.debugModeConfig ? hM(e.debugModeConfig, t, r) : void 0,
          cloudRule: e.cloudRule?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          webSearchEnabled: e.webSearchEnabled,
          skillOptions: void 0 !== e.skillOptions ? gM(e.skillOptions, t, r) : void 0,
          repositoryInfoShouldQueryProd: e.repositoryInfoShouldQueryProd,
          fileContents: Object.fromEntries(Array.from(e.fileContents.entries()).map(([e, r]) => [e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }), r.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })])),
          userIntentSummary: e.userIntentSummary?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          customSubagents: e.customSubagents.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new CR.zz({
              fullPath: e.fullPath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              name: e.name,
              description: e.description.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              tools: e.tools,
              model: e.model,
              prompt: e.prompt.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              permissionMode: e.permissionMode,
              isBackground: e.isBackground,
              plugin: e.plugin,
              marketplace: e.marketplace,
              pluginId: e.pluginId,
              marketplaceId: e.marketplaceId,
              forceDefaultModel: e.forceDefaultModel,
              source: e.source
            });
          }(e, t, r)),
          mcpFileSystemOptions: void 0 !== e.mcpFileSystemOptions ? Hx(e.mcpFileSystemOptions, t, r) : void 0,
          webFetchEnabled: e.webFetchEnabled,
          hooksAdditionalContext: e.hooksAdditionalContext?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          commitAttributionMessage: e.commitAttributionMessage?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          prAttributionMessage: e.prAttributionMessage?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          hooksConfig: void 0 !== e.hooksConfig ? wM(e.hooksConfig) : void 0,
          agentSkills: e.agentSkills.map(e => IR(e, t, r)),
          precomputedHumanChanges: e.precomputedHumanChanges.map(e => SM(e, t, r)),
          recentlyAddedPlugin: void 0 !== e.recentlyAddedPlugin ? TM(e.recentlyAddedPlugin, t, r) : void 0,
          supportsMcpAuth: e.supportsMcpAuth,
          gitRepoInfoComplete: e.gitRepoInfoComplete,
          mcpMetaToolOptions: void 0 !== e.mcpMetaToolOptions ? Vx(e.mcpMetaToolOptions, t, r) : void 0,
          readLintsEnabled: e.readLintsEnabled,
          mcpInfoComplete: e.mcpInfoComplete,
          nonFileRules: e.nonFileRules.map(e => xP(e, t, r)),
          matchedInstalledPlugin: void 0 !== e.matchedInstalledPlugin ? RM(e.matchedInstalledPlugin, t, r) : void 0,
          rulesInfoComplete: e.rulesInfoComplete,
          envInfoComplete: e.envInfoComplete,
          repositoryInfoComplete: e.repositoryInfoComplete,
          customSubagentsInfoComplete: e.customSubagentsInfoComplete,
          agentSkillsInfoComplete: e.agentSkillsInfoComplete,
          mcpFileSystemInfoComplete: e.mcpFileSystemInfoComplete,
          gitStatusInfoComplete: e.gitStatusInfoComplete,
          userPermissionsAutoRun: void 0 !== e.userPermissionsAutoRun ? _M(e.userPermissionsAutoRun, t, r) : void 0,
          projectPermissionsAutoRun: void 0 !== e.projectPermissionsAutoRun ? _M(e.projectPermissionsAutoRun, t, r) : void 0,
          adminPermissionsAutoRun: void 0 !== e.adminPermissionsAutoRun ? _M(e.adminPermissionsAutoRun, t, r) : void 0,
          disabledTeamRules: e.disabledTeamRules.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          searchConversationsEnabled: e.searchConversationsEnabled,
          sendMessageEnabled: e.sendMessageEnabled,
          adminCommandDenylist: e.adminCommandDenylist.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          systemPromptOverride: void 0 !== e.systemPromptOverride ? iM(e.systemPromptOverride, t, r) : void 0
        });
      }
      function EM(e, t) {
        return {
          _privacyMode: t,
          rulesBlobId: e.rulesBlobId,
          rulesByteLength: e.rulesByteLength,
          skillsBlobId: e.skillsBlobId,
          skillsByteLength: e.skillsByteLength,
          subagentsBlobId: e.subagentsBlobId,
          subagentsByteLength: e.subagentsByteLength,
          mcpsBlobId: e.mcpsBlobId,
          mcpsByteLength: e.mcpsByteLength,
          dynamicContext: void 0 !== e.dynamicContext ? kM(e.dynamicContext, t) : void 0
        };
      }
      function IM(e, t) {
        return {
          _privacyMode: t,
          displayName: e.displayName,
          description: bt(e.description, Ye.CODE, "description", t),
          skills: e.skills.map(e => CM(e, t)),
          subagents: e.subagents.map(e => CM(e, t)),
          hooks: e.hooks.map(e => CM(e, t)),
          rules: e.rules.map(e => CM(e, t)),
          commands: e.commands.map(e => CM(e, t)),
          mcpServers: e.mcpServers
        };
      }
      function TM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new cM.iT({
          displayName: e.displayName,
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          skills: e.skills.map(e => PM(e, t, r)),
          subagents: e.subagents.map(e => PM(e, t, r)),
          hooks: e.hooks.map(e => PM(e, t, r)),
          rules: e.rules.map(e => PM(e, t, r)),
          commands: e.commands.map(e => PM(e, t, r)),
          mcpServers: e.mcpServers
        });
      }
      function CM(e, t) {
        return {
          _privacyMode: t,
          name: e.name,
          description: bt(e.description, Ye.CODE, "description", t)
        };
      }
      function PM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new cM.Ww({
          name: e.name,
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function AM(e, t) {
        return {
          _privacyMode: t,
          displayName: e.displayName,
          description: bt(e.description, Ye.CODE, "description", t),
          matchedKeyword: e.matchedKeyword,
          skills: e.skills.map(e => CM(e, t)),
          subagents: e.subagents.map(e => CM(e, t)),
          hooks: e.hooks.map(e => CM(e, t)),
          rules: e.rules.map(e => CM(e, t)),
          commands: e.commands.map(e => CM(e, t)),
          mcpServers: e.mcpServers
        };
      }
      function RM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new cM.SW({
          displayName: e.displayName,
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          matchedKeyword: e.matchedKeyword,
          skills: e.skills.map(e => PM(e, t, r)),
          subagents: e.subagents.map(e => PM(e, t, r)),
          hooks: e.hooks.map(e => PM(e, t, r)),
          rules: e.rules.map(e => PM(e, t, r)),
          commands: e.commands.map(e => PM(e, t, r)),
          mcpServers: e.mcpServers
        });
      }
      var MM = r(43081);
      function JM(e, t) {
        return {
          _privacyMode: t,
          query: bt(e.query, Ye.CODE, "query", t),
          toolCallId: e.toolCallId,
          limit: e.limit
        };
      }
      function OM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new MM.$m({
          query: e.query.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId,
          limit: e.limit
        });
      }
      function BM(e, t) {
        return {
          _privacyMode: t,
          result: DM(e.result, t)
        };
      }
      function DM(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: FM(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: LM(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function qM(e, t, r) {
        return new MM.pT({
          result: NM(e.result, t, r)
        });
      }
      function NM(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: UM(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: $M(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function FM(e, t) {
        return {
          _privacyMode: t,
          hits: e.hits.map(e => function (e, t) {
            return {
              _privacyMode: t,
              conversationId: e.conversationId,
              title: bt(e.title, Ye.CODE, "title", t),
              source: e.source,
              updatedAtMs: e.updatedAtMs,
              snippet: void 0 !== e.snippet ? bt(e.snippet, Ye.CODE, "snippet", t) : void 0
            };
          }(e, t)),
          truncated: e.truncated,
          partial: e.partial,
          rebuilding: e.rebuilding
        };
      }
      function UM(e, t, r) {
        return new MM.H7({
          hits: e.hits.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new MM.B$({
              conversationId: e.conversationId,
              title: e.title.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              source: e.source,
              updatedAtMs: e.updatedAtMs,
              snippet: e.snippet?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r)),
          truncated: e.truncated,
          partial: e.partial,
          rebuilding: e.rebuilding
        });
      }
      function LM(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function $M(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new MM.w$({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var jM = r(35133);
      function GM(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? JM(e.args, t) : void 0,
          result: void 0 !== e.result ? BM(e.result, t) : void 0
        };
      }
      function zM(e, t, r) {
        return new jM.b({
          args: void 0 !== e.args ? OM(e.args, t, r) : void 0,
          result: void 0 !== e.result ? qM(e.result, t, r) : void 0
        });
      }
      var WM = r(89582);
      function HM(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "blobId":
            return {
              case: "blobId",
              value: e.value
            };
          case "data":
            return {
              case: "data",
              value: St(e.value, Ye.CODE, "data", t)
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: VM(e.value, t)
            };
          case "promptUploadRef":
            return {
              case: "promptUploadRef",
              value: ZM(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function KM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "blobId":
            return {
              case: "blobId",
              value: e.value
            };
          case "data":
            return {
              case: "data",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: YM(e.value, t, r)
            };
          case "promptUploadRef":
            return {
              case: "promptUploadRef",
              value: eJ(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function VM(e, t) {
        return {
          _privacyMode: t,
          blobId: e.blobId,
          data: St(e.data, Ye.CODE, "data", t)
        };
      }
      function YM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new WM.q6({
          blobId: e.blobId,
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function QM(e, t) {
        return {
          _privacyMode: t,
          width: e.width,
          height: e.height
        };
      }
      function XM(e, t, r) {
        return new WM.AI({
          width: e.width,
          height: e.height
        });
      }
      function ZM(e, t) {
        return {
          _privacyMode: t,
          uploadId: e.uploadId
        };
      }
      function eJ(e, t, r) {
        return new WM.tp({
          uploadId: e.uploadId
        });
      }
      function tJ(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "blobId":
            return {
              case: "blobId",
              value: e.value
            };
          case "data":
            return {
              case: "data",
              value: St(e.value, Ye.CODE, "data", t)
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: nJ(e.value, t)
            };
          case "promptUploadRef":
            return {
              case: "promptUploadRef",
              value: ZM(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function rJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "blobId":
            return {
              case: "blobId",
              value: e.value
            };
          case "data":
            return {
              case: "data",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: sJ(e.value, t, r)
            };
          case "promptUploadRef":
            return {
              case: "promptUploadRef",
              value: eJ(e.value)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }