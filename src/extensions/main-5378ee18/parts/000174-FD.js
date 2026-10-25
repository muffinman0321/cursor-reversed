function FD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Q.GE({
          osVersion: e.osVersion,
          workspacePaths: e.workspacePaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          shell: e.shell,
          sandboxEnabled: e.sandboxEnabled,
          terminalsFolder: e.terminalsFolder.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          agentSharedNotesFolder: e.agentSharedNotesFolder.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          agentConversationNotesFolder: e.agentConversationNotesFolder.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          timeZone: e.timeZone,
          projectFolder: e.projectFolder.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          agentTranscriptsFolder: e.agentTranscriptsFolder.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          artifactsFolder: e.artifactsFolder?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          sandboxSupported: e.sandboxSupported,
          sandboxNetworkHasDefaults: e.sandboxNetworkHasDefaults,
          sandboxNetworkExplicitAllowlist: e.sandboxNetworkExplicitAllowlist,
          secretRedactionEnabled: e.secretRedactionEnabled,
          computerUseSupported: e.computerUseSupported,
          isWorkingDirHomeDir: e.isWorkingDirHomeDir,
          processWorkingDirectory: e.processWorkingDirectory?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          smartModeClassifierAutoModeEnabled: e.smartModeClassifierAutoModeEnabled,
          devForceNextSmartModeClassifierBlockToken: e.devForceNextSmartModeClassifierBlockToken?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          devDelayNextSmartModeClassifierToken: e.devDelayNextSmartModeClassifierToken?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          mountedAgentStores: e.mountedAgentStores.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new Q.Lz({
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              kind: e.kind,
              alias: e.alias?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              readOnly: e.readOnly,
              inheritedFromPath: e.inheritedFromPath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r)),
          userAgentStoreWebContext: void 0 !== e.userAgentStoreWebContext ? UD(e.userAgentStoreWebContext, t, r) : void 0,
          devMockPromptTime: void 0 !== e.devMockPromptTime ? M.Timestamp.fromDate(e.devMockPromptTime) : void 0,
          agentStoreDynamicMountEnabled: e.agentStoreDynamicMountEnabled
        });
      }
      function LD(e, t) {
        return {
          _privacyMode: t,
          storeId: e.storeId,
          portalBaseUrl: e.portalBaseUrl
        };
      }
      function UD(e, t, r) {
        return new Q.X7({
          storeId: e.storeId,
          portalBaseUrl: e.portalBaseUrl
        });
      }
      function BD(e, t) {
        return {
          _privacyMode: t,
          logPath: br(e.logPath, Vt.PATH, "log_path", t),
          serverEndpoint: e.serverEndpoint,
          sessionId: e.sessionId
        };
      }
      function $D(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Q.TT({
          logPath: e.logPath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          serverEndpoint: e.serverEndpoint,
          sessionId: e.sessionId
        });
      }
      function qD(e, t) {
        return {
          _privacyMode: t,
          skillDescriptors: e.skillDescriptors.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: e.name,
              description: br(e.description, Vt.CODE, "description", t),
              folderPath: br(e.folderPath, Vt.PATH, "folder_path", t),
              enabled: e.enabled,
              parseError: void 0 !== e.parseError ? br(e.parseError, Vt.CODE, "parse_error", t) : void 0,
              readmeFilePath: br(e.readmeFilePath, Vt.PATH, "readme_file_path", t),
              packageType: e.packageType
            };
          }(e, t))
        };
      }
      function jD(e, t, r) {
        return new Q.uw({
          skillDescriptors: e.skillDescriptors.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new Q.ng({
              name: e.name,
              description: e.description.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              folderPath: e.folderPath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              enabled: e.enabled,
              parseError: e.parseError?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              readmeFilePath: e.readmeFilePath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              packageType: e.packageType
            });
          }(e, t, r))
        });
      }
      function JD(e, t) {
        return {
          _privacyMode: t,
          configuredSteps: e.configuredSteps
        };
      }
      function zD(e, t, r) {
        return new Q.Jy({
          configuredSteps: e.configuredSteps
        });
      }
      function HD(e, t) {
        return {
          _privacyMode: t,
          allowInstructions: e.allowInstructions.map(e => br(e, Vt.CODE, "allow_instructions", t)),
          blockInstructions: e.blockInstructions.map(e => br(e, Vt.CODE, "block_instructions", t))
        };
      }
      function WD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Q.ag({
          allowInstructions: e.allowInstructions.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          blockInstructions: e.blockInstructions.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }))
        });
      }
      function GD(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          renderedDiffs: e.renderedDiffs.map(e => function (e, t) {
            return {
              _privacyMode: t,
              startLineNumber: e.startLineNumber,
              endLineNumberExclusive: e.endLineNumberExclusive,
              beforeContextLines: e.beforeContextLines.map(e => br(e, Vt.CODE, "before_context_lines", t)),
              removedLines: e.removedLines.map(e => br(e, Vt.CODE, "removed_lines", t)),
              addedLines: e.addedLines.map(e => br(e, Vt.CODE, "added_lines", t)),
              afterContextLines: e.afterContextLines.map(e => br(e, Vt.CODE, "after_context_lines", t))
            };
          }(e, t)),
          isNewFile: e.isNewFile,
          isDeletedFile: e.isDeletedFile
        };
      }
      function YD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Q.ip({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          renderedDiffs: e.renderedDiffs.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new Q.q8({
              startLineNumber: e.startLineNumber,
              endLineNumberExclusive: e.endLineNumberExclusive,
              beforeContextLines: e.beforeContextLines.map(e => e.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })),
              removedLines: e.removedLines.map(e => e.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })),
              addedLines: e.addedLines.map(e => e.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })),
              afterContextLines: e.afterContextLines.map(e => e.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }))
            });
          }(e, t, r)),
          isNewFile: e.isNewFile,
          isDeletedFile: e.isDeletedFile
        });
      }
      function VD(e, t) {
        return {
          _privacyMode: t,
          rules: e.rules.map(e => QM(e, t)),
          env: void 0 !== e.env ? ND(e.env, t) : void 0,
          repositoryInfo: e.repositoryInfo.map(e => function (e, t) {
            return {
              _privacyMode: t,
              relativeWorkspacePath: br(e.relativeWorkspacePath, Vt.PATH, "relative_workspace_path", t),
              remoteUrls: e.remoteUrls.map(e => br(e, Vt.PATH, "remote_urls", t)),
              remoteNames: e.remoteNames.map(e => br(e, Vt.PATH, "remote_names", t)),
              repoName: br(e.repoName, Vt.PATH, "repo_name", t),
              repoOwner: br(e.repoOwner, Vt.PATH, "repo_owner", t),
              isTracked: e.isTracked,
              isLocal: e.isLocal,
              orthogonalTransformSeed: e.orthogonalTransformSeed,
              workspaceUri: br(e.workspaceUri, Vt.PATH, "workspace_uri", t),
              pathEncryptionKey: br(e.pathEncryptionKey, Vt.CREDENTIALS, "path_encryption_key", t)
            };
          }(e, t)),
          tools: e.tools.map(e => vC(e, t)),
          conversationNotesListing: void 0 !== e.conversationNotesListing ? br(e.conversationNotesListing, Vt.CODE, "conversation_notes_listing", t) : void 0,
          sharedNotesListing: void 0 !== e.sharedNotesListing ? br(e.sharedNotesListing, Vt.CODE, "shared_notes_listing", t) : void 0,
          gitRepos: e.gitRepos.map(e => function (e, t) {
            return {
              _privacyMode: t,
              path: br(e.path, Vt.PATH, "path", t),
              status: br(e.status, Vt.CODE, "status", t),
              branchName: br(e.branchName, Vt.PATH, "branch_name", t),
              remoteUrl: void 0 !== e.remoteUrl ? br(e.remoteUrl, Vt.PATH, "remote_url", t) : void 0,
              previousBranchIsAncestor: e.previousBranchIsAncestor,
              isOriginBacked: e.isOriginBacked
            };
          }(e, t)),
          projectLayouts: e.projectLayouts.map(e => rC(e, t)),
          mcpInstructions: e.mcpInstructions.map(e => function (e, t) {
            return {
              _privacyMode: t,
              serverName: e.serverName,
              instructions: br(e.instructions, Vt.CODE, "instructions", t),
              serverIdentifier: e.serverIdentifier
            };
          }(e, t)),
          debugModeConfig: void 0 !== e.debugModeConfig ? BD(e.debugModeConfig, t) : void 0,
          cloudRule: void 0 !== e.cloudRule ? br(e.cloudRule, Vt.CODE, "cloud_rule", t) : void 0,
          webSearchEnabled: e.webSearchEnabled,
          skillOptions: void 0 !== e.skillOptions ? qD(e.skillOptions, t) : void 0,
          repositoryInfoShouldQueryProd: e.repositoryInfoShouldQueryProd,
          fileContents: new Map(Object.entries(e.fileContents).map(([e, r]) => [br(e, Vt.PATH, "file_contents", t), br(r, Vt.CODE, "file_contents", t)])),
          userIntentSummary: void 0 !== e.userIntentSummary ? br(e.userIntentSummary, Vt.CODE, "user_intent_summary", t) : void 0,
          customSubagents: e.customSubagents.map(e => function (e, t) {
            return {
              _privacyMode: t,
              fullPath: br(e.fullPath, Vt.PATH, "full_path", t),
              name: e.name,
              description: br(e.description, Vt.CODE, "description", t),
              tools: e.tools,
              model: e.model,
              prompt: br(e.prompt, Vt.CODE, "prompt", t),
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
          mcpFileSystemOptions: void 0 !== e.mcpFileSystemOptions ? SC(e.mcpFileSystemOptions, t) : void 0,
          webFetchEnabled: e.webFetchEnabled,
          hooksAdditionalContext: void 0 !== e.hooksAdditionalContext ? br(e.hooksAdditionalContext, Vt.CODE, "hooks_additional_context", t) : void 0,
          commitAttributionMessage: void 0 !== e.commitAttributionMessage ? br(e.commitAttributionMessage, Vt.CODE, "commit_attribution_message", t) : void 0,
          prAttributionMessage: void 0 !== e.prAttributionMessage ? br(e.prAttributionMessage, Vt.CODE, "pr_attribution_message", t) : void 0,
          hooksConfig: void 0 !== e.hooksConfig ? JD(e.hooksConfig, t) : void 0,
          agentSkills: e.agentSkills.map(e => QO(e, t)),
          precomputedHumanChanges: e.precomputedHumanChanges.map(e => GD(e, t)),
          recentlyAddedPlugin: void 0 !== e.recentlyAddedPlugin ? XD(e.recentlyAddedPlugin, t) : void 0,
          supportsMcpAuth: e.supportsMcpAuth,
          gitRepoInfoComplete: e.gitRepoInfoComplete,
          mcpMetaToolOptions: void 0 !== e.mcpMetaToolOptions ? kC(e.mcpMetaToolOptions, t) : void 0,
          readLintsEnabled: e.readLintsEnabled,
          mcpInfoComplete: e.mcpInfoComplete,
          nonFileRules: e.nonFileRules.map(e => QM(e, t)),
          matchedInstalledPlugin: void 0 !== e.matchedInstalledPlugin ? rN(e.matchedInstalledPlugin, t) : void 0,
          rulesInfoComplete: e.rulesInfoComplete,
          envInfoComplete: e.envInfoComplete,
          repositoryInfoComplete: e.repositoryInfoComplete,
          customSubagentsInfoComplete: e.customSubagentsInfoComplete,
          agentSkillsInfoComplete: e.agentSkillsInfoComplete,
          mcpFileSystemInfoComplete: e.mcpFileSystemInfoComplete,
          gitStatusInfoComplete: e.gitStatusInfoComplete,
          userPermissionsAutoRun: void 0 !== e.userPermissionsAutoRun ? HD(e.userPermissionsAutoRun, t) : void 0,
          projectPermissionsAutoRun: void 0 !== e.projectPermissionsAutoRun ? HD(e.projectPermissionsAutoRun, t) : void 0,
          adminPermissionsAutoRun: void 0 !== e.adminPermissionsAutoRun ? HD(e.adminPermissionsAutoRun, t) : void 0,
          disabledTeamRules: e.disabledTeamRules.map(e => br(e, Vt.PATH, "disabled_team_rules", t)),
          searchConversationsEnabled: e.searchConversationsEnabled,
          sendMessageEnabled: e.sendMessageEnabled,
          adminCommandDenylist: e.adminCommandDenylist.map(e => br(e, Vt.CODE, "admin_command_denylist", t)),
          systemPromptOverride: void 0 !== e.systemPromptOverride ? MD(e.systemPromptOverride, t) : void 0
        };
      }
      function KD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Q.bb({
          rules: e.rules.map(e => eR(e, t, r)),
          env: void 0 !== e.env ? FD(e.env, t, r) : void 0,
          repositoryInfo: e.repositoryInfo.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new tD.D({
              relativeWorkspacePath: e.relativeWorkspacePath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              remoteUrls: e.remoteUrls.map(e => e.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })),
              remoteNames: e.remoteNames.map(e => e.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })),
              repoName: e.repoName.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              repoOwner: e.repoOwner.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              isTracked: e.isTracked,
              isLocal: e.isLocal,
              orthogonalTransformSeed: e.orthogonalTransformSeed,
              workspaceUri: e.workspaceUri.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              pathEncryptionKey: e.pathEncryptionKey.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r)),
          tools: e.tools.map(e => wC(e, t, r)),
          conversationNotesListing: e.conversationNotesListing?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          sharedNotesListing: e.sharedNotesListing?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          gitRepos: e.gitRepos.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new Q.DS({
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              status: e.status.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              branchName: e.branchName.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              remoteUrl: e.remoteUrl?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              previousBranchIsAncestor: e.previousBranchIsAncestor,
              isOriginBacked: e.isOriginBacked
            });
          }(e, t, r)),
          projectLayouts: e.projectLayouts.map(e => nC(e, t, r)),
          mcpInstructions: e.mcpInstructions.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new yC.I0({
              serverName: e.serverName,
              instructions: e.instructions.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              serverIdentifier: e.serverIdentifier
            });
          }(e, t, r)),
          debugModeConfig: void 0 !== e.debugModeConfig ? $D(e.debugModeConfig, t, r) : void 0,
          cloudRule: e.cloudRule?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          webSearchEnabled: e.webSearchEnabled,
          skillOptions: void 0 !== e.skillOptions ? jD(e.skillOptions, t, r) : void 0,
          repositoryInfoShouldQueryProd: e.repositoryInfoShouldQueryProd,
          fileContents: Object.fromEntries(Array.from(e.fileContents.entries()).map(([e, r]) => [e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }), r.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })])),
          userIntentSummary: e.userIntentSummary?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          customSubagents: e.customSubagents.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new q.zz({
              fullPath: e.fullPath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              name: e.name,
              description: e.description.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              tools: e.tools,
              model: e.model,
              prompt: e.prompt.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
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
          mcpFileSystemOptions: void 0 !== e.mcpFileSystemOptions ? xC(e.mcpFileSystemOptions, t, r) : void 0,
          webFetchEnabled: e.webFetchEnabled,
          hooksAdditionalContext: e.hooksAdditionalContext?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          commitAttributionMessage: e.commitAttributionMessage?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          prAttributionMessage: e.prAttributionMessage?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          hooksConfig: void 0 !== e.hooksConfig ? zD(e.hooksConfig) : void 0,
          agentSkills: e.agentSkills.map(e => eD(e, t, r)),
          precomputedHumanChanges: e.precomputedHumanChanges.map(e => YD(e, t, r)),
          recentlyAddedPlugin: void 0 !== e.recentlyAddedPlugin ? QD(e.recentlyAddedPlugin, t, r) : void 0,
          supportsMcpAuth: e.supportsMcpAuth,
          gitRepoInfoComplete: e.gitRepoInfoComplete,
          mcpMetaToolOptions: void 0 !== e.mcpMetaToolOptions ? TC(e.mcpMetaToolOptions, t, r) : void 0,
          readLintsEnabled: e.readLintsEnabled,
          mcpInfoComplete: e.mcpInfoComplete,
          nonFileRules: e.nonFileRules.map(e => eR(e, t, r)),
          matchedInstalledPlugin: void 0 !== e.matchedInstalledPlugin ? nN(e.matchedInstalledPlugin, t, r) : void 0,
          rulesInfoComplete: e.rulesInfoComplete,
          envInfoComplete: e.envInfoComplete,
          repositoryInfoComplete: e.repositoryInfoComplete,
          customSubagentsInfoComplete: e.customSubagentsInfoComplete,
          agentSkillsInfoComplete: e.agentSkillsInfoComplete,
          mcpFileSystemInfoComplete: e.mcpFileSystemInfoComplete,
          gitStatusInfoComplete: e.gitStatusInfoComplete,
          userPermissionsAutoRun: void 0 !== e.userPermissionsAutoRun ? WD(e.userPermissionsAutoRun, t, r) : void 0,
          projectPermissionsAutoRun: void 0 !== e.projectPermissionsAutoRun ? WD(e.projectPermissionsAutoRun, t, r) : void 0,
          adminPermissionsAutoRun: void 0 !== e.adminPermissionsAutoRun ? WD(e.adminPermissionsAutoRun, t, r) : void 0,
          disabledTeamRules: e.disabledTeamRules.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          searchConversationsEnabled: e.searchConversationsEnabled,
          sendMessageEnabled: e.sendMessageEnabled,
          adminCommandDenylist: e.adminCommandDenylist.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          systemPromptOverride: void 0 !== e.systemPromptOverride ? OD(e.systemPromptOverride, t, r) : void 0
        });
      }
      function ZD(e, t) {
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
          dynamicContext: void 0 !== e.dynamicContext ? VD(e.dynamicContext, t) : void 0
        };
      }
      function XD(e, t) {
        return {
          _privacyMode: t,
          displayName: e.displayName,
          description: br(e.description, Vt.CODE, "description", t),
          skills: e.skills.map(e => eN(e, t)),
          subagents: e.subagents.map(e => eN(e, t)),
          hooks: e.hooks.map(e => eN(e, t)),
          rules: e.rules.map(e => eN(e, t)),
          commands: e.commands.map(e => eN(e, t)),
          mcpServers: e.mcpServers
        };
      }
      function QD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Q.iT({
          displayName: e.displayName,
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          skills: e.skills.map(e => tN(e, t, r)),
          subagents: e.subagents.map(e => tN(e, t, r)),
          hooks: e.hooks.map(e => tN(e, t, r)),
          rules: e.rules.map(e => tN(e, t, r)),
          commands: e.commands.map(e => tN(e, t, r)),
          mcpServers: e.mcpServers
        });
      }
      function eN(e, t) {
        return {
          _privacyMode: t,
          name: e.name,
          description: br(e.description, Vt.CODE, "description", t)
        };
      }
      function tN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Q.Ww({
          name: e.name,
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function rN(e, t) {
        return {
          _privacyMode: t,
          displayName: e.displayName,
          description: br(e.description, Vt.CODE, "description", t),
          matchedKeyword: e.matchedKeyword,
          skills: e.skills.map(e => eN(e, t)),
          subagents: e.subagents.map(e => eN(e, t)),
          hooks: e.hooks.map(e => eN(e, t)),
          rules: e.rules.map(e => eN(e, t)),
          commands: e.commands.map(e => eN(e, t)),
          mcpServers: e.mcpServers
        };
      }
      function nN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Q.SW({
          displayName: e.displayName,
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          matchedKeyword: e.matchedKeyword,
          skills: e.skills.map(e => tN(e, t, r)),
          subagents: e.subagents.map(e => tN(e, t, r)),
          hooks: e.hooks.map(e => tN(e, t, r)),
          rules: e.rules.map(e => tN(e, t, r)),
          commands: e.commands.map(e => tN(e, t, r)),
          mcpServers: e.mcpServers
        });
      }
      var oN = r(43081);
      function sN(e, t) {
        return {
          _privacyMode: t,
          query: br(e.query, Vt.CODE, "query", t),
          toolCallId: e.toolCallId,
          limit: e.limit
        };
      }
      function iN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new oN.$m({
          query: e.query.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          toolCallId: e.toolCallId,
          limit: e.limit
        });
      }
      function aN(e, t) {
        return {
          _privacyMode: t,
          result: lN(e.result, t)
        };
      }
      function lN(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: dN(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: hN(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cN(e, t, r) {
        return new oN.pT({
          result: uN(e.result, t, r)
        });
      }
      function uN(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: pN(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: mN(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function dN(e, t) {
        return {
          _privacyMode: t,
          hits: e.hits.map(e => function (e, t) {
            return {
              _privacyMode: t,
              conversationId: e.conversationId,
              title: br(e.title, Vt.CODE, "title", t),
              source: e.source,
              updatedAtMs: e.updatedAtMs,
              snippet: void 0 !== e.snippet ? br(e.snippet, Vt.CODE, "snippet", t) : void 0
            };
          }(e, t)),
          truncated: e.truncated,
          partial: e.partial,
          rebuilding: e.rebuilding
        };
      }
      function pN(e, t, r) {
        return new oN.H7({
          hits: e.hits.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new oN.B$({
              conversationId: e.conversationId,
              title: e.title.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              source: e.source,
              updatedAtMs: e.updatedAtMs,
              snippet: e.snippet?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r)),
          truncated: e.truncated,
          partial: e.partial,
          rebuilding: e.rebuilding
        });
      }
      function hN(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function mN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new oN.w$({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var fN = r(35133);
      function gN(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? sN(e.args, t) : void 0,
          result: void 0 !== e.result ? aN(e.result, t) : void 0
        };
      }
      function yN(e, t, r) {
        return new fN.b({
          args: void 0 !== e.args ? iN(e.args, t, r) : void 0,
          result: void 0 !== e.result ? cN(e.result, t, r) : void 0
        });
      }
      function vN(e, t) {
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
              value: _r(e.value, Vt.CODE, "data", t)
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: bN(e.value, t)
            };
          case "promptUploadRef":
            return {
              case: "promptUploadRef",
              value: kN(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function wN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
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
                enforcing: o
              })
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: _N(e.value, t, r)
            };
          case "promptUploadRef":
            return {
              case: "promptUploadRef",
              value: TN(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function bN(e, t) {
        return {
          _privacyMode: t,
          blobId: e.blobId,
          data: _r(e.data, Vt.CODE, "data", t)
        };
      }
      function _N(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ee.q6({
          blobId: e.blobId,
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function SN(e, t) {
        return {
          _privacyMode: t,
          width: e.width,
          height: e.height
        };
      }
      function xN(e, t, r) {
        return new ee.AI({
          width: e.width,
          height: e.height
        });
      }
      function kN(e, t) {
        return {
          _privacyMode: t,
          uploadId: e.uploadId
        };
      }
      function TN(e, t, r) {
        return new ee.tp({
          uploadId: e.uploadId
        });
      }
      function EN(e, t) {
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
              value: _r(e.value, Vt.CODE, "data", t)
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: IN(e.value, t)
            };
          case "promptUploadRef":
            return {
              case: "promptUploadRef",
              value: kN(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function CN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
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
                enforcing: o
              })
            };
          case "blobIdWithData":
            return {
              case: "blobIdWithData",
              value: AN(e.value, t, r)
            };
          case "promptUploadRef":
            return {
              case: "promptUploadRef",
              value: TN(e.value)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }