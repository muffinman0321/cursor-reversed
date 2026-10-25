const VX = e => {
        if ("cursor" === e.modelInfo.vendor && jX(e.modelInfo.promptVersion)) throw new Error("Tools for dsv3-1018 are handled in dsv31018ToolsGenerator");
        if (function (e) {
          return !0 === e.featureFlags?.glassMetaParentAgent && !0 === e.featureFlags?.useClientSideSubagent;
        }(e)) return UX(e);
        const {
            resourceAccessor: t,
            fileOperationLockManager: r,
            stateHandler: n,
            formattingOptions: s,
            mcpTools: o,
            repositoryInfos: i,
            searchImplementation: a,
            mode: c,
            webSearch: u,
            generateImage: p
          } = e,
          m = e.promptVersion ?? e.modelInfo.promptVersion,
          h = !0 === e.featureFlags?.sharedTerminalEnvSetup && _p(e.backgroundAgentSource),
          f = wD(e.requestContext),
          g = vD(e.requestContext),
          y = function (e) {
            return !0 === e.isCloudMetaAgentParent;
          }(e),
          w = y,
          v = e.subagentConfig?.permissionMode === ns.b$.READONLY,
          _ = void 0 !== e.subagentConfig ? mi : void 0;
        if (!0 === e.featureFlags?.useMinimalHarness) {
          const r = [DV(t, {
            createReviewGate: vN({
              smartModeClassifierMode: e.smartModeClassifierMode,
              smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
              devSmartModeClassifierBlockState: f,
              devSmartModeClassifierDelayState: g
            }),
            fileOutputThresholdBytes: e.fileOutputThresholdBytes,
            enableTerminalFiles: e.enableTerminalFiles,
            sandboxEnabled: e.requestContext?.env?.sandboxEnabled ?? !1,
            terminalsFolder: e.requestContext?.env?.terminalsFolder,
            osVersion: e.requestContext?.env?.osVersion,
            enableCloseStdin: e.featureFlags?.closeStdin,
            disableTerminalOutputUiStreaming: zX(e),
            enableBlockUntilMs: !0,
            defaultBlockUntilMs: e.defaultShellBlockUntilMs,
            parametersSchema: QK({
              version: m,
              sandboxEnabled: e.requestContext?.env?.sandboxEnabled ?? !1,
              enableBlockUntilMs: !0,
              defaultBlockUntilMs: e.defaultShellBlockUntilMs,
              strictArgParsing: e.strictArgParsing ?? !1,
              useMinimalHarness: !0,
              enableJobProgressNotifications: Ec(e.featureFlags, e.agentType)
            }),
            configTimeoutMs: e.terminalTimeoutMs,
            enableGithubTools: e.agentType !== yi.BACKGROUND,
            enablePrCreationForgeGuidance: !0 === e.featureFlags?.prCreationForgeGuidance,
            shellType: e.requestContext?.env?.shell,
            agentType: e.agentType,
            enableSandboxSharedBuildCache: e.featureFlags?.enableSandboxSharedBuildCache,
            sandboxNetworkInfo: xK(e.requestContext?.env),
            commandClassifierService: e.commandClassifierService,
            requestContext: e.requestContext,
            useMinimalHarness: !0,
            enableTmuxGuidance: e.agentType === yi.BACKGROUND && (e.featureFlags?.cloudAgentTmuxShellGuidance || h),
            tmuxSharedSessionName: h ? Up.c9 : void 0,
            tmuxSelfHostedMachine: !0 === e.featureFlags?.cloudAgentSelfHostedMachine,
            enableJobCompletionNotifications: xc(e.featureFlags),
            enableJobProgressNotifications: Ec(e.featureFlags, e.agentType),
            includeCommandSubstitutionWarning: !0 === e.modelInfo.isGpt56,
            outputNotificationLimit: e.featureFlags?.outputNotificationLimit
          }, m), SW(t, s, m, {
            enableLineNumbersArg: e.enableReadFileLineNumbersArg,
            enableNegativeOffset: e.featureFlags?.enableReadToolNegativeOffset,
            useExplicitOffsetLimitDescription: !0 === e.featureFlags?.enableReadFileExplicitOffsetLimitDescription,
            preferRedactedRead: Cc(e.requestContext),
            useMinimalHarness: !0
          })];
          r.push(DY(u, m, {
            resourceAccessor: t,
            enableExecuteHookExec: e.enableExecuteHookExec,
            model: e.modelInfo.modelName,
            configuredSteps: e.requestContext?.hooksConfig?.configuredSteps,
            projectFolder: e.requestContext?.env?.projectFolder,
            osPlatform: e.requestContext?.env?.osVersion?.split(" ")[0],
            useMinimalHarness: !0,
            variant: e.webSearchToolVariant
          })), e.webFetchService && r.push(_Y(e.webFetchService, m, {
            createReviewGate: EN({
              smartModeClassifierMode: e.smartModeClassifierMode,
              smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
              devSmartModeClassifierBlockState: f,
              devSmartModeClassifierDelayState: g
            }),
            resourceAccessor: t,
            agentType: e.agentType,
            requestContext: e.requestContext,
            enableExecuteHookExec: e.enableExecuteHookExec,
            model: e.modelInfo.modelName,
            configuredSteps: e.requestContext?.hooksConfig?.configuredSteps,
            projectFolder: e.requestContext?.env?.projectFolder,
            osPlatform: e.requestContext?.env?.osVersion?.split(" ")[0],
            useMinimalHarness: !0,
            stripCredentialedUrls: !0 === e.featureFlags?.stripCredentialedUrls
          })), GX(e) && r.push(sU(e.featureFlags?.cliReflectGeneralConfig)), !0 === e.featureFlags?.enablePiTools && function (e, t) {
            e.push(sX(t), oX(t), iX(t), aX(t), cX(t), lX(t), uX(t));
          }(r, t), !0 === e.includeMiniSweAgentBashTool && r.push(IH(t));
          const n = $d({
            mcpMetaToolOptions: e.requestContext?.mcpMetaToolOptions,
            mcpTools: e.mcpTools,
            mcpDirectMode: e.mcpDirectMode,
            mcpMetaToolFallback: e.featureFlags?.mcpMetaToolFallback,
            enableMcp: e.enableMcp,
            mcpFileSystemModeActive: !0 === e.requestContext?.mcpFileSystemOptions?.enabled
          });
          let o;
          if (!0 === n?.enabled) {
            const s = Sc(e);
            o = WX(r, {
              mcpMetaToolOptions: n,
              resourceAccessor: t,
              projectDir: e.requestContext?.mcpFileSystemOptions?.workspaceProjectDir,
              allowInteractiveMcpAuth: s,
              agentType: e.agentType,
              requestContext: e.requestContext,
              smartModeClassifierMode: e.smartModeClassifierMode,
              smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
              devSmartModeClassifierBlockState: f,
              devSmartModeClassifierDelayState: g,
              useDynamicToolNamespaces: sh(e.featureFlags?.dynamicToolProfile),
              omitBuiltinToolNamesFromDescription: !0 === e.featureFlags?.deferUserInfoCatalogRerender,
              directToolRecoveryEnabled: !0 === e.featureFlags?.dynamicToolsDirectToolRecovery,
              steerReleaseReadOnlyTools: !0 === e.featureFlags?.mcpSteerReleaseReadOnlyTools,
              isMcpToolBlocked: _,
              ...HX(e)
            });
          }
          const i = MX(e, r, o);
          return w ? i.transformToolsInPlace(e => NX(e)) : i;
        }
        const b = e.enableAiAttribution && e.aiAttribution ? e.aiAttribution : void 0,
          S = void 0 !== b,
          k = e.enableComputerUse && "anthropic" === e.modelInfo.vendor,
          I = (x = (e => !0 === e.enableCloudTesting && e.agentType === yi.BACKGROUND)(e), E = e.featureFlags, x && !0 === E?.codexCloudToolFiltering);
        var x, E;
        const C = e.agentType !== yi.BACKGROUND,
          T = e.agentType === yi.BACKGROUND && e.backgroundAgentSource === qo._bo.GRAPHITE_CHAT_WEB,
          P = Boolean(e.requestContext?.env?.sandboxSupported) && (c === ts.xyI.ASK || v);
        let A;
        const J = [DV(t, {
          createReviewGate: vN({
            smartModeClassifierMode: e.smartModeClassifierMode,
            smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
            devSmartModeClassifierBlockState: f,
            devSmartModeClassifierDelayState: g
          }),
          fileOutputThresholdBytes: e.fileOutputThresholdBytes,
          enableTerminalFiles: e.enableTerminalFiles,
          sandboxEnabled: !!P || (e.requestContext?.env?.sandboxEnabled ?? !1),
          terminalsFolder: e.requestContext?.env?.terminalsFolder,
          osVersion: e.requestContext?.env?.osVersion,
          isReadonly: (c === ts.xyI.ASK || v || T) && (e.featureFlags?.enableReadonlyShell ?? !1),
          enableCloseStdin: e.featureFlags?.closeStdin,
          disableTerminalOutputUiStreaming: zX(e),
          enableBlockUntilMs: !0,
          defaultBlockUntilMs: e.defaultShellBlockUntilMs,
          compactShellDescription: !0 === e.featureFlags?.compactShellDescription || "computerUse" === e.subagentConfig?.subagent_type?.type.case,
          parametersSchema: QK({
            version: m,
            sandboxEnabled: !!P || (e.requestContext?.env?.sandboxEnabled ?? !1),
            isReadonly: (c === ts.xyI.ASK || v) && (e.featureFlags?.enableReadonlyShell ?? !1),
            enableBlockUntilMs: !0,
            defaultBlockUntilMs: e.defaultShellBlockUntilMs,
            strictArgParsing: e.strictArgParsing ?? !1,
            enableJobProgressNotifications: Ec(e.featureFlags, e.agentType)
          }),
          configTimeoutMs: e.terminalTimeoutMs,
          enableGithubTools: C,
          enablePrCreationForgeGuidance: !0 === e.featureFlags?.prCreationForgeGuidance,
          enableCoAuthoredByTrailer: (() => {
            const t = !0 === e.featureFlags?.enableCoAuthoredByTrailer,
              r = e.agentType === yi.CLI || e.agentType === yi.IDE,
              n = !!e.requestContext?.commitAttributionMessage;
            return t && r && n;
          })(),
          enablePRGeneratedByFooter: (() => {
            const t = !0 === e.featureFlags?.enableCoAuthoredByTrailer,
              r = e.agentType === yi.CLI || e.agentType === yi.IDE,
              n = !!e.requestContext?.prAttributionMessage;
            return t && r && n;
          })(),
          shellType: e.requestContext?.env?.shell,
          agentType: e.agentType,
          enableSandboxSharedBuildCache: e.featureFlags?.enableSandboxSharedBuildCache,
          subagentConfig: e.subagentConfig,
          sandboxNetworkInfo: xK(e.requestContext?.env),
          commandClassifierService: e.commandClassifierService,
          requestContext: e.requestContext,
          enableTmuxGuidance: e.agentType === yi.BACKGROUND && (e.featureFlags?.cloudAgentTmuxShellGuidance || h),
          tmuxSharedSessionName: h ? Up.c9 : void 0,
          tmuxSelfHostedMachine: !0 === e.featureFlags?.cloudAgentSelfHostedMachine,
          enableJobCompletionNotifications: xc(e.featureFlags),
          enableJobProgressNotifications: Ec(e.featureFlags, e.agentType),
          includeCommandSubstitutionWarning: !0 === e.modelInfo.isGpt56,
          outputNotificationLimit: e.featureFlags?.outputNotificationLimit
        }, m), xz(t, m)];
        if (!0 === e.includeMiniSweAgentBashTool && J.push(IH(t)), GX(e) && J.push(sU(e.featureFlags?.cliReflectGeneralConfig)), !0 === e.featureFlags?.enableSetActiveBranch && (e.requestContext?.env?.workspacePaths.length ?? 0) <= 1 && J.push(BX(0, n)), !0 === e.featureFlags?.cloudCoordinatorConnectScmEnabled ? J.push(TX({
          projectCoordinator: !0
        })) : function (e) {
          return e.agentType === yi.IDE && !0 === e.featureFlags?.enableConnectScm && !0 !== e.featureFlags?.scmAlreadyConnected;
        }(e) && J.push(TX()), vc(e) && J.push(KW(t)), _c(n, e) && J.push(yQ({
          replyTo: !0 === e.featureFlags?.projectSendMessageReplyTo,
          workerFileLinks: !0 === e.featureFlags?.projectCoordinatorWorkerFileLinks && !1 !== e.featureFlags.enableAgentChatLinks
        })), !0 === e.featureFlags?.interactivePrCodeTour && void 0 !== e.prCodeTourUpdateService && e.agentType === yi.BACKGROUND && void 0 === e.subagentConfig && (J.push(dz(e.prCodeTourUpdateService)), !0 === e.featureFlags.prCodeTourAgentWrites && J.push(tz(e.prCodeTourUpdateService))), !0 === e.featureFlags?.enableGoalTools && void 0 === e.subagentConfig && !T) {
          const {
            createGoalTool: t,
            updateGoalTool: r
          } = qz(n, {
            agentSessionId: e.agentSessionId
          });
          J.push(t, r);
        }
        e.featureFlags?.enableCiInvestigatorSubagent && (e.agentType === yi.BACKGROUND || e.agentType === yi.IDE) && function (e) {
          return void 0 !== e.subagentConfig && Jy(e.subagentConfig.subagent_type) === Zg;
        }(e) && J.push(UW()), !1 !== e.enableGrepTool && J.push(aH(t, m, {
          boostSemanticSearch: e.featureFlags?.boostSemanticSearch,
          semanticSearchReminderMinPatterns: e.featureFlags?.semanticSearchReminderMinPatterns,
          enableBroadGlobGuard: e.featureFlags?.enableGrepBroadGlobGuard
        }));
        const R = !0 === e.featureFlags?.longRunningJobs,
          B = !0 === e.featureFlags?.useClientSideSubagent && !0 !== e.taskToolProps?.requireServerSideSubagent,
          M = !1 !== e.featureFlags?.enableAwaitForSubagents,
          q = J.some(e => "SHELL" === e.toolIdentifier || "TASK" === e.toolIdentifier);
        R && !jX(m) && q && J.push(nF(t, {
          terminalsFolder: e.requestContext?.env?.terminalsFolder,
          agentTranscriptsFolder: e.agentType === yi.BACKGROUND ? void 0 : e.requestContext?.env?.agentTranscriptsFolder,
          defaultModelId: e.modelInfo.modelName,
          enableAwaitTerminalPathCompat: "cursor-0226" === e.modelInfo.promptVersion,
          enableSubagentAwaiting: B,
          enableAwaitForSubagents: M,
          fixClaudeSubagentAwait: !0 === e.featureFlags?.fixClaudeSubagentAwait,
          enableBoundedSubagentAwait: B && !0 === e.featureFlags?.enableBoundedSubagentAwait,
          promptCacheTTLMs: e.estimatedCacheTTLMs,
          enableJobCompletionNotifications: xc(e.featureFlags)
        }, m)), J.push(SW(t, s, m, {
          enableLineNumbersArg: e.enableReadFileLineNumbersArg,
          enableNegativeOffset: e.featureFlags?.enableReadToolNegativeOffset,
          useExplicitOffsetLimitDescription: !0 === e.featureFlags?.enableReadFileExplicitOffsetLimitDescription,
          preferRedactedRead: Cc(e.requestContext),
          fileOperationLockManager: r
        })), T || (J.push(cL(t, r, n, m)), J.push(...KX({
          ...e,
          promptVersion: m
        })));
        const D = (e.featureFlags?.enableGrindSwarmSubagent ?? !1) && LX(e.modelInfo),
          N = e.featureFlags?.enableBrowserSubagentGating ?? !1;
        D && "custom" === e.subagentConfig?.subagent_type?.type.case && ("coordinator-agent" === e.subagentConfig.subagent_type.type.value.name || "worker-agent" === e.subagentConfig.subagent_type.type.value.name) || J.push(sY(t, n, m));
        if (e.agentType === yi.BACKGROUND && e.backgroundAgentSource === qo._bo.BUGBOT_AUTOFIX && J.push($N(0, m)), Ic(e.enableReadLints, e.requestContext) && J.push(AW(t, m)), !0 === e.enableSendToUser && J.push(Ar("SEND_TO_USER", {
          name: "SendToUser",
          descriptionGenerator: () => "Display a message directly to the user. Use this for progress updates, partial results, or content the user must see exactly as written before the task finishes.",
          parameters: SQ,
          execute: $r(SQ, async (e, t, r, n) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const o = _Q(s, (0, d.VI)(e.withName("SendToUserExecute")), !1),
                i = new vQ.qI({
                  message: r.message
                }),
                a = new vQ.fC({
                  args: i,
                  result: void 0
                });
              return t.executeToolCall(o.ctx, kQ(a), n.toolCallId, async e => new vQ.Gg({
                result: {
                  case: "success",
                  value: new vQ.__()
                }
              }), e => kQ(new vQ.fC({
                ...a,
                result: e
              })));
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              bQ(s);
            }
          }, kQ(new vQ.fC())),
          render: async (e, t, r) => {
            switch (t.result.case) {
              case "error":
                return (0, l.hU)(`Error: ${t.result.value.error}`);
              case "success":
              case void 0:
                return (0, l.hU)("ok");
              default:
                {
                  const e = t.result;
                  throw new Error(`Unhandled result case: ${String(e)}`);
                }
            }
          },
          serializeError: e => kQ(new vQ.fC({
            result: new vQ.Gg({
              result: {
                case: "error",
                value: new vQ.zB({
                  error: e instanceof Error ? e.message : "Unknown error"
                })
              }
            })
          }))
        })), e.enableSemanticSearch && i.length > 0) {
          const r = "anthropic" === e.modelInfo.vendor ? {
            enabled: !0,
            required: !1,
            topK: e.semanticSearchTopK ?? 15
          } : void 0;
          J.push(vK(t, a, m, void 0, r, {
            preferRedactedRead: Cc(e.requestContext)
          }));
        }
        if (wc(e.enableWebSearch, e.requestContext)) {
          const r = Tc(e.stateHandler, e.requestContext);
          J.push(DY(u, m, {
            resourceAccessor: t,
            enableExecuteHookExec: e.enableExecuteHookExec,
            model: e.modelInfo.modelName,
            configuredSteps: e.requestContext?.hooksConfig?.configuredSteps,
            projectFolder: e.requestContext?.env?.projectFolder,
            osPlatform: e.requestContext?.env?.osVersion?.split(" ")[0],
            conversationStartedDate: r,
            variant: e.webSearchToolVariant
          }));
        }
        if (kc({
          webFetchAvailable: e.webFetchAvailable,
          webFetchEnabledByUser: e.requestContext?.webFetchEnabled ?? !0
        }) && e.webFetchService && J.push(_Y(e.webFetchService, m, {
          createReviewGate: EN({
            smartModeClassifierMode: e.smartModeClassifierMode,
            smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
            devSmartModeClassifierBlockState: f,
            devSmartModeClassifierDelayState: g
          }),
          resourceAccessor: t,
          agentType: e.agentType,
          requestContext: e.requestContext,
          enableExecuteHookExec: e.enableExecuteHookExec,
          model: e.modelInfo.modelName,
          configuredSteps: e.requestContext?.hooksConfig?.configuredSteps,
          projectFolder: e.requestContext?.env?.projectFolder,
          osPlatform: e.requestContext?.env?.osVersion?.split(" ")[0],
          stripCredentialedUrls: !0 === e.featureFlags?.stripCredentialedUrls
        })), e.enableGenerateImage) {
          const r = e.imageGenerationConcurrencyLimiter ?? yj(2);
          J.push(Lj(t, p, m, e.requestContext, r, c === ts.xyI.ASK || v, e.generateImageSuspiciousKeywords, e.isGenerateImageModelRestricted));
        }
        if (void 0 !== e.generateVideo && J.push(dG({
          ...e.generateVideo,
          resourceAccessor: t,
          promptVersion: m,
          requestContext: e.requestContext,
          isReadonly: c === ts.xyI.ASK || v
        })), void 0 !== e.xSearch && (e.requestContext?.webSearchEnabled ?? 1) && J.push(QY(e.xSearch, m, {
          resourceAccessor: t,
          enableExecuteHookExec: e.enableExecuteHookExec,
          model: e.modelInfo.modelName,
          configuredSteps: e.requestContext?.hooksConfig?.configuredSteps
        })), S) {
          const r = {
            projectFolder: e.requestContext?.env?.projectFolder,
            osPlatform: e.requestContext?.env?.osVersion?.split(" ")[0],
            resourceAccessor: t
          };
          J.push(((e, t, r) => dF(e, t ?? "latest", r))(b, m, r));
        }
        e.enableRecordScreen && J.push(QN(t, m)), e.enableReplaceEnv && J.push(pU(0, m)), e.enableSetupVmEnvironment && J.push(yU(0, m, {
          enableDockerfileContents: e.enableReplaceEnv
        })), e.enableAskQuestionTool && J.push(ZT(0, {
          name: e.askQuestionToolName,
          modelInfo: e.modelInfo,
          useAntiAskQuestionDescription: !0 === e.featureFlags?.enableAntiAskQuestionToolDescription,
          autoRejectFirstAskQuestion: e.autoRejectFirstAskQuestion,
          getDynamicTools: () => A?.getDynamicTools() ?? []
        })), c === ts.xyI.PLAN && J.push(X$(t, n, m, e.enableAskQuestionTool, {
          planModePromptCitation: e.featureFlags?.planModePromptCitation,
          enableCodeLineage: S,
          useNewPlanModePrompts: e.featureFlags?.useNewPlanModePrompts,
          requestContext: e.requestContext,
          askQuestionToolName: e.askQuestionToolName
        }));
        const U = e.featureFlags?.enableExploreSubagent ?? !1,
          F = e.featureFlags?.enablePastConversationExplorerSubagent ?? !1,
          $ = S,
          L = e.featureFlags?.enableDebugSubagent ?? !1;
        let j = !1;
        const G = e.taskToolProps,
          z = e.requestContext?.customSubagents ?? [],
          H = G ? G.normalizeCustomSubagents(z) : z;
        if (G) {
          const r = YB(G.subagentModelForcePolicy, G.forceModelId, G.isModelBlocked),
            n = KB(G.subagentModelForcePolicy, G.forceModelId);
          if (!r && !n && function (e, t) {
            return !(!0 === e.featureFlags?.cloudCoordinatorToolsEnabled && !0 !== e.featureFlags?.cloudCoordinatorTaskEnabled || e.featureFlags?.enableSubagentTaskDepthLimit && void 0 !== e.loggingContext && !(0, O.HY)(e.loggingContext) && (qX.info(e.loggingContext, "xcxc Task tool omitted for nested subagent depth limit", {
              toolset: t,
              requestId: (0, O.RE)(e.loggingContext),
              parentRequestId: (0, O.B2)(e.loggingContext),
              rootParentRequestId: (0, O.nH)(e.loggingContext)
            }), 1));
          }(e, "default")) {
            const r = e.featureFlags?.enableCiInvestigatorSubagent ?? !1,
              n = e.featureFlags?.enableBugbotSubagent ?? !1,
              s = e.featureFlags?.enableReviewAgentNaturalLanguageDescription ?? !1,
              o = e.featureFlags?.enableProactiveBugbotReviewSubagent ?? !1,
              i = e.featureFlags?.enableSecurityReviewSubagent ?? !1,
              a = e.featureFlags?.enableFsdSubagent ?? !1,
              c = (G.enableGrindSwarmSubagent ?? !1) && LX(e.modelInfo),
              l = G.enableBrowserSubagent ?? !1,
              u = Oy({
                customSubagents: H,
                enableNestedSubagents: $X(e.featureFlags, G.requireServerSideSubagent),
                includeComputerUseSubagent: e.enableComputerUseSubagent ?? !1,
                includeWatchVideoSubagent: qy({
                  agentType: e.agentType,
                  backgroundAgentSource: e.backgroundAgentSource,
                  featureFlags: e.featureFlags
                }),
                includeExploreSubagent: U,
                includeShellSubagent: G.enableShellSubagent,
                includeDebugSubagent: L,
                includeBrowserUseSubagent: FX(e, {
                  enableBrowserSubagentGating: N,
                  includeBrowserUseSubagent: l
                }),
                includeVmSetupHelperSubagent: e.enableSetupVmEnvironment ?? !1,
                includePastConversationExplorerSubagent: F,
                includeCursorBlameLearningSubagent: $,
                computerUseSubagentOverrides: e.computerUseSubagentOverrides,
                includeGrindSwarmSubagent: c,
                includeCursorGuideSubagent: !0,
                includeCiInvestigatorSubagent: r,
                includeBugbotSubagent: n,
                bugbotSupportsNaturalLanguage: s,
                bugbotEnableProactiveReview: o,
                bugbotModelOverride: G.bugbotModelOverride,
                includeSecurityReviewSubagent: i,
                includeFsdSubagent: a,
                restrictToCoordinatorKeepList: !0 === e.featureFlags?.cloudCoordinatorToolsEnabled,
                subagentModelOverrides: G.subagentModelOverrides
              });
            j = u.some(e => "computerUse" === e.subagent_type.type.case);
            const d = e.requestContext?.env?.sandboxEnabled ?? !1;
            J.push(dq(t, G.getTaskToolConfig, e.modelInfo, e.stateHandler, u, {
              parentRequestedModelName: G.parentRequestedModelName,
              parentModelParameters: G.parentModelParameters,
              parentMaxMode: G.parentMaxMode,
              isModelBlocked: G.isModelBlocked,
              isModelValid: G.isModelValid,
              requiresMaxMode: G.requiresMaxMode,
              forceModelId: G.forceModelId,
              compareModelCosts: G.compareModelCosts,
              subagentModelForcePolicy: G.subagentModelForcePolicy,
              requireServerSideSubagent: G.requireServerSideSubagent,
              readonlyShellEnabled: d,
              allowCustomModelId: void 0 !== e.synthesis,
              includeExploreSubagent: U,
              enableExecuteHookExec: e.enableExecuteHookExec,
              subagentModels: G.subagentModels,
              subagentModelsInUserInfo: !0 === G.subagentModelsInUserInfo,
              subagentInheritGuidance: G.subagentInheritGuidance ?? !0 === G.subagentModelsInUserInfo,
              compactSubagentModelCatalog: !0 === G.compactSubagentModelCatalog,
              catalogUpdatesOnUserTurns: !0 === e.featureFlags?.deferUserInfoCatalogRerender,
              subagentCredentials: G.subagentCredentials,
              attachedMediaUrlProvider: G.attachedMediaUrlProvider,
              geminiVideoAttachedMediaUrlProvider: G.geminiVideoAttachedMediaUrlProvider,
              inlineVideoMaxBytes: xs({
                featureFlags: e.featureFlags
              }),
              signedUrlVideoMaxBytes: Es({
                featureFlags: e.featureFlags
              }),
              configuredSteps: e.requestContext?.hooksConfig?.configuredSteps,
              useClientSideSubagent: e.featureFlags?.useClientSideSubagent,
              enableCloudAsyncSubagents: e.featureFlags?.enableCloudAsyncSubagents,
              defaultSubagentsRunInBackground: e.featureFlags?.defaultSubagentsRunInBackground,
              enableSubagentInterrupt: e.featureFlags?.subagentSupportInterrupt,
              allowResumeSelfFork: (e.agentType === yi.IDE || e.agentType === yi.BACKGROUND) && !0 === e.featureFlags?.allowResumeSelfFork,
              environmentParamForSubagent: !0 === e.featureFlags?.environmentParamForSubagent,
              requestedEnvironmentBuildParamForSubagent: !0 === e.featureFlags?.requestedEnvironmentBuildParamForSubagent,
              cloudSubagentTargeting: !0 === e.featureFlags?.cloudSubagentTargeting,
              enableMultitaskMode: e.featureFlags?.enableMultitaskMode,
              enableJobCompletionNotifications: xc(e.featureFlags),
              enableAgentChatLinks: !1 !== e.featureFlags?.enableAgentChatLinks && e.agentType === yi.IDE,
              enableExploreParentModelInheritance: e.featureFlags?.enableExploreParentModelInheritance,
              cloudCoordinatorTaskVariant: !0 === e.featureFlags?.cloudCoordinatorToolsEnabled && !0 === e.featureFlags?.cloudCoordinatorTaskEnabled,
              subagentExperimentGroup: G.subagentExperimentGroup
            }));
          }
        }
        const W = j && !k,
          K = k,
          V = pp(e, e.modelInfo.modelName);
        let Y = e.requestContext?.mcpFileSystemOptions;
        if (void 0 !== Y && (W || K)) {
          const e = W ? Y.mcpDescriptors.filter(e => !gt.rFE.has(e.serverIdentifier)) : Y.mcpDescriptors.filter(e => e.serverIdentifier !== gt.acw);
          Y = new Uc.Is({
            enabled: Y.enabled,
            workspaceProjectDir: Y.workspaceProjectDir,
            mcpDescriptors: e
          });
        }
        const Z = W ? o.filter(e => !gt.rFE.has(e.providerIdentifier)) : K ? o.filter(e => e.providerIdentifier !== gt.acw) : o,
          Q = $d({
            mcpMetaToolOptions: e.requestContext?.mcpMetaToolOptions,
            mcpTools: Z,
            mcpDirectMode: e.mcpDirectMode,
            mcpMetaToolFallback: e.featureFlags?.mcpMetaToolFallback,
            enableMcp: e.enableMcp,
            mcpFileSystemModeActive: !0 === Y?.enabled
          }),
          X = Sc(e),
          ee = !0 === e.featureFlags?.dropCustomPromptContext;
        let te;
        if (ee || !0 !== Q?.enabled) {
          if (!ee && Y?.enabled) Y.mcpDescriptors.length > 0 && (J.push(cp({
            createReviewGate: YD({
              smartModeClassifierMode: e.smartModeClassifierMode,
              smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
              devSmartModeClassifierBlockState: f,
              devSmartModeClassifierDelayState: g
            }),
            resourceAccessor: t,
            mcpFileSystemOptions: Y,
            allowInteractiveMcpAuth: X,
            agentType: e.agentType,
            requestContext: e.requestContext,
            isMcpToolBlocked: _,
            steerReleaseReadOnlyTools: !0 === e.featureFlags?.mcpSteerReleaseReadOnlyTools,
            ...HX(e)
          })), J.push(yZ(t, {
            createReviewGate: TD({
              smartModeClassifierMode: e.smartModeClassifierMode,
              smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
              devSmartModeClassifierBlockState: f,
              devSmartModeClassifierDelayState: g
            }),
            name: "FetchMcpResource",
            mcpMode: "file_system",
            agentType: e.agentType,
            requestContext: e.requestContext
          })));else if (!ee && e.enableMcp) {
            const r = Z.filter(e => !0 !== _?.({
                serverIdentifier: e.providerIdentifier,
                toolName: e.toolName
              })),
              {
                tools: n
              } = uZ(r, e.maxDirectMcpTools, e.loggingContext);
            for (const r of n) J.push(Yd(t, r, {
              convertTupleSchemaToDraft2020_12: V,
              ...HX(e),
              configuredSteps: e.requestContext?.hooksConfig?.configuredSteps
            }));
            J.push(bZ(t)), J.push(yZ(t, {
              createReviewGate: TD({
                smartModeClassifierMode: e.smartModeClassifierMode,
                smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
                devSmartModeClassifierBlockState: f,
                devSmartModeClassifierDelayState: g
              }),
              agentType: e.agentType,
              requestContext: e.requestContext
            }));
          }
        } else te = WX(J, {
          mcpMetaToolOptions: Q,
          resourceAccessor: t,
          projectDir: Y?.workspaceProjectDir,
          allowInteractiveMcpAuth: X,
          agentType: e.agentType,
          requestContext: e.requestContext,
          smartModeClassifierMode: e.smartModeClassifierMode,
          smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
          devSmartModeClassifierBlockState: f,
          devSmartModeClassifierDelayState: g,
          useDynamicToolNamespaces: sh(e.featureFlags?.dynamicToolProfile),
          omitBuiltinToolNamesFromDescription: !0 === e.featureFlags?.deferUserInfoCatalogRerender,
          directToolRecoveryEnabled: !0 === e.featureFlags?.dynamicToolsDirectToolRecovery,
          steerReleaseReadOnlyTools: !0 === e.featureFlags?.mcpSteerReleaseReadOnlyTools,
          isMcpToolBlocked: _,
          ...HX(e)
        });
        if (e.switchModeToolConfig?.enabled && J.push(WV({
          targetModes: bc(e.stateHandler, e.switchModeToolConfig.targetModes)
        })), k) {
          const r = e.computerUseApiCanvas ?? {
            width: 1280,
            height: 800
          };
          J.push(Qi({
            displayWidthPx: r.width,
            displayHeightPx: r.height,
            resourceAccessor: t,
            modelId: e.modelInfo.modelName
          }));
        }
        const re = MX(e, J, te);
        A = re;
        const ne = w ? re.transformToolsInPlace(e => NX(e)) : re;
        return I ? (e => e.transformToolsInPlace(mg))(ne) : ne;
      };