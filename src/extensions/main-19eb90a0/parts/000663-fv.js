function fv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "replace":
            return {
              case: "replace",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            };
          case "append":
            return {
              case: "append",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      var gv = r(89396);
      function yv(e, t) {
        return {
          _privacyMode: t,
          notesSessionId: e.notesSessionId,
          workspaceId: e.workspaceId,
          readOnlyPinnedTreeSha: e.readOnlyPinnedTreeSha,
          readOnlyPluginCacheRoot: void 0 !== e.readOnlyPluginCacheRoot ? (0, n.cZ)(e.readOnlyPluginCacheRoot, n.po.PATH, "read_only_plugin_cache_root", t) : void 0,
          useCached: e.useCached,
          waitForWorkspaceCache: e.waitForWorkspaceCache
        };
      }
      function wv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new gv._K({
          notesSessionId: e.notesSessionId,
          workspaceId: e.workspaceId,
          readOnlyPinnedTreeSha: e.readOnlyPinnedTreeSha,
          readOnlyPluginCacheRoot: e.readOnlyPluginCacheRoot?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          useCached: e.useCached,
          waitForWorkspaceCache: e.waitForWorkspaceCache
        });
      }
      function vv(e, t) {
        return {
          _privacyMode: t,
          result: _v(e.result, t)
        };
      }
      function _v(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: kv(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: xv(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Cv(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function bv(e, t, r) {
        return new gv._G({
          result: Sv(e.result, t, r)
        });
      }
      function Sv(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Iv(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Ev(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Tv(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function kv(e, t) {
        return {
          _privacyMode: t,
          requestContext: void 0 !== e.requestContext ? jv(e.requestContext, t) : void 0,
          servedFromDiskCache: e.servedFromDiskCache
        };
      }
      function Iv(e, t, r) {
        return new gv.yW({
          requestContext: void 0 !== e.requestContext ? Gv(e.requestContext, t, r) : void 0,
          servedFromDiskCache: e.servedFromDiskCache
        });
      }
      function xv(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Ev(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new gv.nf({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Cv(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function Tv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new gv.nq({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Pv(e, t) {
        return {
          _privacyMode: t,
          osVersion: e.osVersion,
          workspacePaths: e.workspacePaths.map(e => (0, n.cZ)(e, n.po.PATH, "workspace_paths", t)),
          shell: e.shell,
          sandboxEnabled: e.sandboxEnabled,
          terminalsFolder: (0, n.cZ)(e.terminalsFolder, n.po.PATH, "terminals_folder", t),
          agentSharedNotesFolder: (0, n.cZ)(e.agentSharedNotesFolder, n.po.PATH, "agent_shared_notes_folder", t),
          agentConversationNotesFolder: (0, n.cZ)(e.agentConversationNotesFolder, n.po.PATH, "agent_conversation_notes_folder", t),
          timeZone: e.timeZone,
          projectFolder: (0, n.cZ)(e.projectFolder, n.po.PATH, "project_folder", t),
          agentTranscriptsFolder: (0, n.cZ)(e.agentTranscriptsFolder, n.po.PATH, "agent_transcripts_folder", t),
          artifactsFolder: void 0 !== e.artifactsFolder ? (0, n.cZ)(e.artifactsFolder, n.po.PATH, "artifacts_folder", t) : void 0,
          sandboxSupported: e.sandboxSupported,
          sandboxNetworkHasDefaults: e.sandboxNetworkHasDefaults,
          sandboxNetworkExplicitAllowlist: e.sandboxNetworkExplicitAllowlist,
          secretRedactionEnabled: e.secretRedactionEnabled,
          computerUseSupported: e.computerUseSupported,
          isWorkingDirHomeDir: e.isWorkingDirHomeDir,
          processWorkingDirectory: void 0 !== e.processWorkingDirectory ? (0, n.cZ)(e.processWorkingDirectory, n.po.PATH, "process_working_directory", t) : void 0,
          smartModeClassifierAutoModeEnabled: e.smartModeClassifierAutoModeEnabled,
          devForceNextSmartModeClassifierBlockToken: void 0 !== e.devForceNextSmartModeClassifierBlockToken ? (0, n.cZ)(e.devForceNextSmartModeClassifierBlockToken, n.po.CREDENTIALS, "dev_force_next_smart_mode_classifier_block_token", t) : void 0,
          devDelayNextSmartModeClassifierToken: void 0 !== e.devDelayNextSmartModeClassifierToken ? (0, n.cZ)(e.devDelayNextSmartModeClassifierToken, n.po.CREDENTIALS, "dev_delay_next_smart_mode_classifier_token", t) : void 0,
          mountedAgentStores: e.mountedAgentStores.map(e => function (e, t) {
            return {
              _privacyMode: t,
              path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
              kind: e.kind,
              alias: void 0 !== e.alias ? (0, n.cZ)(e.alias, n.po.PATH, "alias", t) : void 0,
              readOnly: e.readOnly,
              inheritedFromPath: void 0 !== e.inheritedFromPath ? (0, n.cZ)(e.inheritedFromPath, n.po.PATH, "inherited_from_path", t) : void 0
            };
          }(e, t)),
          userAgentStoreWebContext: void 0 !== e.userAgentStoreWebContext ? Jv(e.userAgentStoreWebContext, t) : void 0,
          devMockPromptTime: void 0 !== e.devMockPromptTime ? e.devMockPromptTime.toDate() : void 0,
          agentStoreDynamicMountEnabled: e.agentStoreDynamicMountEnabled
        };
      }
      function Av(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new gv.GE({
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
            return new gv.Lz({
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
          userAgentStoreWebContext: void 0 !== e.userAgentStoreWebContext ? Rv(e.userAgentStoreWebContext, t, r) : void 0,
          devMockPromptTime: void 0 !== e.devMockPromptTime ? Qu.Timestamp.fromDate(e.devMockPromptTime) : void 0,
          agentStoreDynamicMountEnabled: e.agentStoreDynamicMountEnabled
        });
      }
      function Jv(e, t) {
        return {
          _privacyMode: t,
          storeId: e.storeId,
          portalBaseUrl: e.portalBaseUrl
        };
      }
      function Rv(e, t, r) {
        return new gv.X7({
          storeId: e.storeId,
          portalBaseUrl: e.portalBaseUrl
        });
      }
      function Bv(e, t) {
        return {
          _privacyMode: t,
          logPath: (0, n.cZ)(e.logPath, n.po.PATH, "log_path", t),
          serverEndpoint: e.serverEndpoint,
          sessionId: e.sessionId
        };
      }
      function Mv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new gv.TT({
          logPath: e.logPath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          serverEndpoint: e.serverEndpoint,
          sessionId: e.sessionId
        });
      }
      function qv(e, t) {
        return {
          _privacyMode: t,
          skillDescriptors: e.skillDescriptors.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: e.name,
              description: (0, n.cZ)(e.description, n.po.CODE, "description", t),
              folderPath: (0, n.cZ)(e.folderPath, n.po.PATH, "folder_path", t),
              enabled: e.enabled,
              parseError: void 0 !== e.parseError ? (0, n.cZ)(e.parseError, n.po.CODE, "parse_error", t) : void 0,
              readmeFilePath: (0, n.cZ)(e.readmeFilePath, n.po.PATH, "readme_file_path", t),
              packageType: e.packageType
            };
          }(e, t))
        };
      }
      function Ov(e, t, r) {
        return new gv.uw({
          skillDescriptors: e.skillDescriptors.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new gv.ng({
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
      function Dv(e, t) {
        return {
          _privacyMode: t,
          configuredSteps: e.configuredSteps
        };
      }
      function Nv(e, t, r) {
        return new gv.Jy({
          configuredSteps: e.configuredSteps
        });
      }
      function Uv(e, t) {
        return {
          _privacyMode: t,
          allowInstructions: e.allowInstructions.map(e => (0, n.cZ)(e, n.po.CODE, "allow_instructions", t)),
          blockInstructions: e.blockInstructions.map(e => (0, n.cZ)(e, n.po.CODE, "block_instructions", t))
        };
      }
      function Fv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new gv.ag({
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
      function $v(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          renderedDiffs: e.renderedDiffs.map(e => function (e, t) {
            return {
              _privacyMode: t,
              startLineNumber: e.startLineNumber,
              endLineNumberExclusive: e.endLineNumberExclusive,
              beforeContextLines: e.beforeContextLines.map(e => (0, n.cZ)(e, n.po.CODE, "before_context_lines", t)),
              removedLines: e.removedLines.map(e => (0, n.cZ)(e, n.po.CODE, "removed_lines", t)),
              addedLines: e.addedLines.map(e => (0, n.cZ)(e, n.po.CODE, "added_lines", t)),
              afterContextLines: e.afterContextLines.map(e => (0, n.cZ)(e, n.po.CODE, "after_context_lines", t))
            };
          }(e, t)),
          isNewFile: e.isNewFile,
          isDeletedFile: e.isDeletedFile
        };
      }
      function Lv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new gv.ip({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          renderedDiffs: e.renderedDiffs.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new gv.q8({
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
      function jv(e, t) {
        return {
          _privacyMode: t,
          rules: e.rules.map(e => Jg(e, t)),
          env: void 0 !== e.env ? Pv(e.env, t) : void 0,
          repositoryInfo: e.repositoryInfo.map(e => function (e, t) {
            return {
              _privacyMode: t,
              relativeWorkspacePath: (0, n.cZ)(e.relativeWorkspacePath, n.po.PATH, "relative_workspace_path", t),
              remoteUrls: e.remoteUrls.map(e => (0, n.cZ)(e, n.po.PATH, "remote_urls", t)),
              remoteNames: e.remoteNames.map(e => (0, n.cZ)(e, n.po.PATH, "remote_names", t)),
              repoName: (0, n.cZ)(e.repoName, n.po.PATH, "repo_name", t),
              repoOwner: (0, n.cZ)(e.repoOwner, n.po.PATH, "repo_owner", t),
              isTracked: e.isTracked,
              isLocal: e.isLocal,
              orthogonalTransformSeed: e.orthogonalTransformSeed,
              workspaceUri: (0, n.cZ)(e.workspaceUri, n.po.PATH, "workspace_uri", t),
              pathEncryptionKey: (0, n.cZ)(e.pathEncryptionKey, n.po.CREDENTIALS, "path_encryption_key", t)
            };
          }(e, t)),
          tools: e.tools.map(e => ed(e, t)),
          conversationNotesListing: void 0 !== e.conversationNotesListing ? (0, n.cZ)(e.conversationNotesListing, n.po.CODE, "conversation_notes_listing", t) : void 0,
          sharedNotesListing: void 0 !== e.sharedNotesListing ? (0, n.cZ)(e.sharedNotesListing, n.po.CODE, "shared_notes_listing", t) : void 0,
          gitRepos: e.gitRepos.map(e => function (e, t) {
            return {
              _privacyMode: t,
              path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
              status: (0, n.cZ)(e.status, n.po.CODE, "status", t),
              branchName: (0, n.cZ)(e.branchName, n.po.PATH, "branch_name", t),
              remoteUrl: void 0 !== e.remoteUrl ? (0, n.cZ)(e.remoteUrl, n.po.PATH, "remote_url", t) : void 0,
              previousBranchIsAncestor: e.previousBranchIsAncestor,
              isOriginBacked: e.isOriginBacked
            };
          }(e, t)),
          projectLayouts: e.projectLayouts.map(e => Du(e, t)),
          mcpInstructions: e.mcpInstructions.map(e => rd(e, t)),
          debugModeConfig: void 0 !== e.debugModeConfig ? Bv(e.debugModeConfig, t) : void 0,
          cloudRule: void 0 !== e.cloudRule ? (0, n.cZ)(e.cloudRule, n.po.CODE, "cloud_rule", t) : void 0,
          webSearchEnabled: e.webSearchEnabled,
          skillOptions: void 0 !== e.skillOptions ? qv(e.skillOptions, t) : void 0,
          repositoryInfoShouldQueryProd: e.repositoryInfoShouldQueryProd,
          fileContents: new Map(Object.entries(e.fileContents).map(([e, r]) => [(0, n.cZ)(e, n.po.PATH, "file_contents", t), (0, n.cZ)(r, n.po.CODE, "file_contents", t)])),
          userIntentSummary: void 0 !== e.userIntentSummary ? (0, n.cZ)(e.userIntentSummary, n.po.CODE, "user_intent_summary", t) : void 0,
          customSubagents: e.customSubagents.map(e => function (e, t) {
            return {
              _privacyMode: t,
              fullPath: (0, n.cZ)(e.fullPath, n.po.PATH, "full_path", t),
              name: e.name,
              description: (0, n.cZ)(e.description, n.po.CODE, "description", t),
              tools: e.tools,
              model: e.model,
              prompt: (0, n.cZ)(e.prompt, n.po.CODE, "prompt", t),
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
          mcpFileSystemOptions: void 0 !== e.mcpFileSystemOptions ? id(e.mcpFileSystemOptions, t) : void 0,
          webFetchEnabled: e.webFetchEnabled,
          hooksAdditionalContext: void 0 !== e.hooksAdditionalContext ? (0, n.cZ)(e.hooksAdditionalContext, n.po.CODE, "hooks_additional_context", t) : void 0,
          commitAttributionMessage: void 0 !== e.commitAttributionMessage ? (0, n.cZ)(e.commitAttributionMessage, n.po.CODE, "commit_attribution_message", t) : void 0,
          prAttributionMessage: void 0 !== e.prAttributionMessage ? (0, n.cZ)(e.prAttributionMessage, n.po.CODE, "pr_attribution_message", t) : void 0,
          hooksConfig: void 0 !== e.hooksConfig ? Dv(e.hooksConfig, t) : void 0,
          agentSkills: e.agentSkills.map(e => Bw(e, t)),
          precomputedHumanChanges: e.precomputedHumanChanges.map(e => $v(e, t)),
          recentlyAddedPlugin: void 0 !== e.recentlyAddedPlugin ? Hv(e.recentlyAddedPlugin, t) : void 0,
          supportsMcpAuth: e.supportsMcpAuth,
          gitRepoInfoComplete: e.gitRepoInfoComplete,
          mcpMetaToolOptions: void 0 !== e.mcpMetaToolOptions ? cd(e.mcpMetaToolOptions, t) : void 0,
          readLintsEnabled: e.readLintsEnabled,
          mcpInfoComplete: e.mcpInfoComplete,
          nonFileRules: e.nonFileRules.map(e => Jg(e, t)),
          matchedInstalledPlugin: void 0 !== e.matchedInstalledPlugin ? Yv(e.matchedInstalledPlugin, t) : void 0,
          rulesInfoComplete: e.rulesInfoComplete,
          envInfoComplete: e.envInfoComplete,
          repositoryInfoComplete: e.repositoryInfoComplete,
          customSubagentsInfoComplete: e.customSubagentsInfoComplete,
          agentSkillsInfoComplete: e.agentSkillsInfoComplete,
          mcpFileSystemInfoComplete: e.mcpFileSystemInfoComplete,
          gitStatusInfoComplete: e.gitStatusInfoComplete,
          userPermissionsAutoRun: void 0 !== e.userPermissionsAutoRun ? Uv(e.userPermissionsAutoRun, t) : void 0,
          projectPermissionsAutoRun: void 0 !== e.projectPermissionsAutoRun ? Uv(e.projectPermissionsAutoRun, t) : void 0,
          adminPermissionsAutoRun: void 0 !== e.adminPermissionsAutoRun ? Uv(e.adminPermissionsAutoRun, t) : void 0,
          disabledTeamRules: e.disabledTeamRules.map(e => (0, n.cZ)(e, n.po.PATH, "disabled_team_rules", t)),
          searchConversationsEnabled: e.searchConversationsEnabled,
          sendMessageEnabled: e.sendMessageEnabled,
          adminCommandDenylist: e.adminCommandDenylist.map(e => (0, n.cZ)(e, n.po.CODE, "admin_command_denylist", t)),
          systemPromptOverride: void 0 !== e.systemPromptOverride ? pv(e.systemPromptOverride, t) : void 0
        };
      }
      function Gv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new gv.bb({
          rules: e.rules.map(e => Rg(e, t, r)),
          env: void 0 !== e.env ? Av(e.env, t, r) : void 0,
          repositoryInfo: e.repositoryInfo.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new qw.D({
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
          tools: e.tools.map(e => td(e, t, r)),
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
            return new gv.DS({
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
          projectLayouts: e.projectLayouts.map(e => Nu(e, t, r)),
          mcpInstructions: e.mcpInstructions.map(e => nd(e, t, r)),
          debugModeConfig: void 0 !== e.debugModeConfig ? Mv(e.debugModeConfig, t, r) : void 0,
          cloudRule: e.cloudRule?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          webSearchEnabled: e.webSearchEnabled,
          skillOptions: void 0 !== e.skillOptions ? Ov(e.skillOptions, t, r) : void 0,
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
            return new Ow.zz({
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
          mcpFileSystemOptions: void 0 !== e.mcpFileSystemOptions ? ad(e.mcpFileSystemOptions, t, r) : void 0,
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
          hooksConfig: void 0 !== e.hooksConfig ? Nv(e.hooksConfig) : void 0,
          agentSkills: e.agentSkills.map(e => Mw(e, t, r)),
          precomputedHumanChanges: e.precomputedHumanChanges.map(e => Lv(e, t, r)),
          recentlyAddedPlugin: void 0 !== e.recentlyAddedPlugin ? Wv(e.recentlyAddedPlugin, t, r) : void 0,
          supportsMcpAuth: e.supportsMcpAuth,
          gitRepoInfoComplete: e.gitRepoInfoComplete,
          mcpMetaToolOptions: void 0 !== e.mcpMetaToolOptions ? ld(e.mcpMetaToolOptions, t, r) : void 0,
          readLintsEnabled: e.readLintsEnabled,
          mcpInfoComplete: e.mcpInfoComplete,
          nonFileRules: e.nonFileRules.map(e => Rg(e, t, r)),
          matchedInstalledPlugin: void 0 !== e.matchedInstalledPlugin ? Zv(e.matchedInstalledPlugin, t, r) : void 0,
          rulesInfoComplete: e.rulesInfoComplete,
          envInfoComplete: e.envInfoComplete,
          repositoryInfoComplete: e.repositoryInfoComplete,
          customSubagentsInfoComplete: e.customSubagentsInfoComplete,
          agentSkillsInfoComplete: e.agentSkillsInfoComplete,
          mcpFileSystemInfoComplete: e.mcpFileSystemInfoComplete,
          gitStatusInfoComplete: e.gitStatusInfoComplete,
          userPermissionsAutoRun: void 0 !== e.userPermissionsAutoRun ? Fv(e.userPermissionsAutoRun, t, r) : void 0,
          projectPermissionsAutoRun: void 0 !== e.projectPermissionsAutoRun ? Fv(e.projectPermissionsAutoRun, t, r) : void 0,
          adminPermissionsAutoRun: void 0 !== e.adminPermissionsAutoRun ? Fv(e.adminPermissionsAutoRun, t, r) : void 0,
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
          systemPromptOverride: void 0 !== e.systemPromptOverride ? hv(e.systemPromptOverride, t, r) : void 0
        });
      }
      function zv(e, t) {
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
          dynamicContext: void 0 !== e.dynamicContext ? jv(e.dynamicContext, t) : void 0
        };
      }
      function Hv(e, t) {
        return {
          _privacyMode: t,
          displayName: e.displayName,
          description: (0, n.cZ)(e.description, n.po.CODE, "description", t),
          skills: e.skills.map(e => Kv(e, t)),
          subagents: e.subagents.map(e => Kv(e, t)),
          hooks: e.hooks.map(e => Kv(e, t)),
          rules: e.rules.map(e => Kv(e, t)),
          commands: e.commands.map(e => Kv(e, t)),
          mcpServers: e.mcpServers
        };
      }
      function Wv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new gv.iT({
          displayName: e.displayName,
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          skills: e.skills.map(e => Vv(e, t, r)),
          subagents: e.subagents.map(e => Vv(e, t, r)),
          hooks: e.hooks.map(e => Vv(e, t, r)),
          rules: e.rules.map(e => Vv(e, t, r)),
          commands: e.commands.map(e => Vv(e, t, r)),
          mcpServers: e.mcpServers
        });
      }
      function Kv(e, t) {
        return {
          _privacyMode: t,
          name: e.name,
          description: (0, n.cZ)(e.description, n.po.CODE, "description", t)
        };
      }
      function Vv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new gv.Ww({
          name: e.name,
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Yv(e, t) {
        return {
          _privacyMode: t,
          displayName: e.displayName,
          description: (0, n.cZ)(e.description, n.po.CODE, "description", t),
          matchedKeyword: e.matchedKeyword,
          skills: e.skills.map(e => Kv(e, t)),
          subagents: e.subagents.map(e => Kv(e, t)),
          hooks: e.hooks.map(e => Kv(e, t)),
          rules: e.rules.map(e => Kv(e, t)),
          commands: e.commands.map(e => Kv(e, t)),
          mcpServers: e.mcpServers
        };
      }
      function Zv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new gv.SW({
          displayName: e.displayName,
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          matchedKeyword: e.matchedKeyword,
          skills: e.skills.map(e => Vv(e, t, r)),
          subagents: e.subagents.map(e => Vv(e, t, r)),
          hooks: e.hooks.map(e => Vv(e, t, r)),
          rules: e.rules.map(e => Vv(e, t, r)),
          commands: e.commands.map(e => Vv(e, t, r)),
          mcpServers: e.mcpServers
        });
      }
      var Qv = r(86209);
      function Xv(e, t) {
        return {
          _privacyMode: t,
          apiKey: (0, n.cZ)(e.apiKey, n.po.CREDENTIALS, "api_key", t),
          baseUrl: e.baseUrl
        };
      }
      function e_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Qv.G0({
          apiKey: e.apiKey.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          baseUrl: e.baseUrl
        });
      }
      function t_(e, t) {
        return {
          _privacyMode: t,
          apiKey: (0, n.cZ)(e.apiKey, n.po.CREDENTIALS, "api_key", t),
          baseUrl: e.baseUrl,
          deployment: e.deployment
        };
      }
      function r_(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Qv.ih({
          apiKey: e.apiKey.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          baseUrl: e.baseUrl,
          deployment: e.deployment
        });
      }