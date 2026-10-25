s0 = e => {
          if (t = e.featureFlags, !0 === t?.glassMetaParentAgent && !0 === t?.useClientSideSubagent) return void 0 === e.taskToolProps || void 0 === e.modelInfo ? MX(e, []) : MX(e, UX({
            resourceAccessor: e.resourceAccessor,
            stateHandler: e.stateHandler,
            featureFlags: e.featureFlags,
            modelInfo: e.modelInfo,
            taskToolProps: e.taskToolProps
          }).getStaticTools());
          var t;
          const {
              resourceAccessor: r,
              stateHandler: n,
              mcpTools: s,
              searchImplementation: o,
              repositoryInfos: i,
              mode: a,
              fileOperationLockManager: c,
              webSearch: l,
              generateImage: u,
              promptVersion: d
            } = e,
            p = !0 === e.featureFlags?.sharedTerminalEnvSetup && _p(e.backgroundAgentSource),
            m = "cursor-0226" === d && Ec(e.featureFlags, e.agentType),
            h = wD(e.requestContext),
            f = vD(e.requestContext),
            g = {
              shouldUseFormatCodeblock: !0,
              gpt5StyleLineNumbers: !1,
              gpt5CodexCatN: !1,
              enableLineNumbers: e.enableLineNumbers,
              sparseLineNumbers: e.sparseLineNumbers
            },
            y = Cc(e.requestContext),
            w = !0 === e.modelInfo?.isComposerMatterhorn && !0 === e.modelInfo?.isRawTrainingSlug,
            v = a === ts.xyI.ASK,
            _ = e.enableFilterEditToolsInAskMode ?? !0,
            b = v && _,
            S = e.agentType === yi.BACKGROUND && e.backgroundAgentSource === qo._bo.GRAPHITE_CHAT_WEB;
          let k;
          const I = [];
          (function (e) {
            return e.agentType === yi.CLI && !0 === e.featureFlags?.enableCliReflectGeneralTool;
          })(e) && I.push(sU(e.featureFlags?.cliReflectGeneralConfig)), e.enableSemanticSearch && i.length > 0 && I.push(vK(r, o, d, g, e.enableSemanticSearchNumResults ? {
            enabled: !0,
            required: e.requireSemanticSearchNumResults ?? !1,
            topK: 25
          } : void 0, {
            preferRedactedRead: y
          }));
          const x = e.sandboxSupported && (e.requestContext?.env?.sandboxEnabled ?? !1),
            E = (e.sandboxPromptEnabled ?? e.sandboxSupported) && (e.requestContext?.env?.sandboxEnabled ?? !1),
            C = e.sandboxSupported && b;
          if (!b || C) {
            const t = (() => {
                const t = !0 === e.featureFlags?.enableCoAuthoredByTrailer,
                  r = e.agentType === yi.CLI || e.agentType === yi.IDE,
                  n = !!e.requestContext?.commitAttributionMessage;
                return t && r && n;
              })(),
              n = (() => {
                const t = !0 === e.featureFlags?.enableCoAuthoredByTrailer,
                  r = e.agentType === yi.CLI || e.agentType === yi.IDE,
                  n = !!e.requestContext?.prAttributionMessage;
                return t && r && n;
              })();
            I.push(DV(r, {
              createReviewGate: vN({
                smartModeClassifierMode: e.smartModeClassifierMode,
                smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
                devSmartModeClassifierBlockState: h,
                devSmartModeClassifierDelayState: f
              }),
              enableTerminalFiles: e.enableTerminalFiles,
              fileOperationLockManager: "dsv3-1018" === d ? c : void 0,
              fileOutputThresholdBytes: e.enableTerminalFiles ? BigInt(4e4) : BigInt(0),
              terminalsFolder: e.requestContext?.env?.terminalsFolder,
              osVersion: e.requestContext?.env?.osVersion,
              disableTerminalOutputUiStreaming: n0(e),
              sandboxEnabled: x || C,
              sandboxPromptEnabled: E || (e.sandboxPromptEnabled ?? e.sandboxSupported ?? !1) && C,
              isReadonly: (v || S) && (e.enableReadonlyShell ?? e.featureFlags?.enableReadonlyShell ?? !1),
              enableGithubTools: e.enableGithubTools,
              configTimeoutMs: e.terminalTimeoutMs,
              enableBlockUntilMs: void 0 !== e.enableShellBlockUntilMs ? e.enableShellBlockUntilMs : "cursor-0226" === d || "dsv3-1205" === d && !0 === e.featureFlags?.enableShellBlockUntilMsComposer,
              requireBlockUntilMs: e.requireShellBlockUntilMs,
              defaultBlockUntilMs: e.defaultShellBlockUntilMs,
              enableCloseStdin: e.featureFlags?.closeStdin,
              enableCoAuthoredByTrailer: t,
              enablePRGeneratedByFooter: n,
              shellType: e.requestContext?.env?.shell,
              agentType: e.agentType,
              enableSandboxSharedBuildCache: e.featureFlags?.enableSandboxSharedBuildCache,
              sandboxNetworkInfo: xK(e.requestContext?.env),
              requestContext: e.requestContext,
              enableTmuxGuidance: e.agentType === yi.BACKGROUND && (e.featureFlags?.cloudAgentTmuxShellGuidance || p),
              tmuxSharedSessionName: p ? Up.c9 : void 0,
              tmuxSelfHostedMachine: !0 === e.featureFlags?.cloudAgentSelfHostedMachine,
              enableJobCompletionNotifications: xc(e.featureFlags),
              enableJobProgressNotifications: m,
              outputNotificationLimit: e.featureFlags?.outputNotificationLimit
            }, d));
          }
          if (!0 === e.featureFlags?.enableSetActiveBranch && !w && (e.requestContext?.env?.workspacePaths.length ?? 0) <= 1 && I.push(BX(0, n)), !0 === e.featureFlags?.cloudCoordinatorConnectScmEnabled ? I.push(TX({
            projectCoordinator: !0
          })) : !w && function (e) {
            return e.agentType === yi.IDE && !0 === e.featureFlags?.enableConnectScm && !0 !== e.featureFlags?.scmAlreadyConnected;
          }(e) && I.push(TX()), !0 === e.featureFlags?.interactivePrCodeTour && void 0 !== e.prCodeTourUpdateService && e.agentType === yi.BACKGROUND && void 0 === e.subagentConfig && (I.push(dz(e.prCodeTourUpdateService)), !0 === e.featureFlags.prCodeTourAgentWrites && I.push(tz(e.prCodeTourUpdateService))), !0 === e.featureFlags?.enableGoalTools && void 0 === e.subagentConfig && !S) {
            const {
              createGoalTool: t,
              updateGoalTool: r
            } = qz(n, {
              agentSessionId: e.agentSessionId
            });
            I.push(t, r);
          }
          e.featureFlags?.enableCiInvestigatorSubagent && (e.agentType === yi.BACKGROUND || e.agentType === yi.IDE) && function (e) {
            return void 0 !== e.subagentConfig && Jy(e.subagentConfig.subagent_type) === Zg;
          }(e) && I.push(UW()), !1 !== e.enableGrepTool && I.push(function (e, t, r) {
            return aH(e, t, {
              enableBroadGlobGuard: r?.enableGrepBroadGlobGuard
            });
          }(r, d, e.featureFlags)), b || S || I.push(cL(r, c, n, d)), wc(e.enableWebSearch, e.requestContext) && I.push(DY(l, d, {
            resourceAccessor: r,
            projectFolder: e.requestContext?.env?.projectFolder,
            osPlatform: e.requestContext?.env?.osVersion?.split(" ")[0],
            conversationStartedDate: Tc(e.stateHandler, e.requestContext),
            variant: e.webSearchToolVariant
          })), vc(e) && I.push(KW(r)), _c(n, e) && I.push(yQ({
            replyTo: !0 === e.featureFlags?.projectSendMessageReplyTo,
            workerFileLinks: !0 === e.featureFlags?.projectCoordinatorWorkerFileLinks && !1 !== e.featureFlags.enableAgentChatLinks
          }));
          const T = "cursor-0226" === d ? !1 !== e.webFetchAvailable : e.webFetchAvailable,
            P = e.requestContext?.webFetchEnabled ?? !0;
          if (e.webFetchService && kc({
            webFetchAvailable: T,
            webFetchEnabledByUser: P
          }) && I.push(_Y(e.webFetchService, d, {
            createReviewGate: EN({
              smartModeClassifierMode: e.smartModeClassifierMode,
              smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
              devSmartModeClassifierBlockState: h,
              devSmartModeClassifierDelayState: f
            }),
            resourceAccessor: r,
            agentType: e.agentType,
            requestContext: e.requestContext,
            projectFolder: e.requestContext?.env?.projectFolder,
            osPlatform: e.requestContext?.env?.osVersion?.split(" ")[0],
            stripCredentialedUrls: !0 === e.featureFlags?.stripCredentialedUrls
          })), e.enableGenerateImage && !w) {
            const t = e.imageGenerationConcurrencyLimiter ?? yj(2);
            I.push(Lj(r, u, d, e.requestContext, t, v || e.subagentConfig?.permissionMode === ns.b$.READONLY, e.generateImageSuspiciousKeywords, e.isGenerateImageModelRestricted));
          }
          void 0 === e.generateVideo || w || I.push(dG({
            ...e.generateVideo,
            resourceAccessor: r,
            promptVersion: d,
            requestContext: e.requestContext,
            isReadonly: v || e.subagentConfig?.permissionMode === ns.b$.READONLY
          })), void 0 !== e.xSearch && !w && (e.requestContext?.webSearchEnabled ?? 1) && I.push(QY(e.xSearch, d)), e.enableRecordScreen && I.push(QN(r, d)), e.enableSetupVmEnvironment && I.push(yU(0, d, {
            enableDockerfileContents: e.enableReplaceEnv
          })), e.enableReplaceEnv && I.push(pU(0, d)), b || (Ic(e.enableReadLints, e.requestContext) ? I.push(AW(r, d)) : I.push(AH(0, d)), S || I.push(OL(r, g, c, n, d, e.modelInfo, e.featureFlags)), I.push(sY(r, n, d)), S || (I.push(KL(r, g, c, n, d, e.modelInfo, e.featureFlags)), I.push(tj(r, c, n, d, e.modelInfo, e.featureFlags)))), I.push(SW(r, g, d, {
            preferRedactedRead: y,
            fileOperationLockManager: c
          })), I.push(xz(r, d)), e.enableDeprecatedLsTool && I.push(hH(r, d)), !e.enableAskQuestionTool || w && a !== ts.xyI.PLAN || I.push(ZT(0, {
            name: e.askQuestionToolName,
            modelInfo: e.modelInfo,
            useAntiAskQuestionDescription: !0 === e.featureFlags?.enableAntiAskQuestionToolDescription,
            autoRejectFirstAskQuestion: e.autoRejectFirstAskQuestion,
            getDynamicTools: () => k?.getDynamicTools() ?? []
          })), a === ts.xyI.PLAN && I.push(X$(r, n, d, e.enableAskQuestionTool, {
            modelInfo: e.modelInfo,
            useNewPlanModePrompts: e.featureFlags?.useNewPlanModePrompts,
            requestContext: e.requestContext,
            askQuestionToolName: e.askQuestionToolName
          }));
          const A = e.taskToolProps;
          if (A && !w) {
            const t = YB(A.subagentModelForcePolicy, A.forceModelId, A.isModelBlocked),
              s = KB(A.subagentModelForcePolicy, A.forceModelId);
            if (!t && !s && function (e, t) {
              return !(!0 === e.featureFlags?.cloudCoordinatorToolsEnabled && !0 !== e.featureFlags?.cloudCoordinatorTaskEnabled || e.featureFlags?.enableSubagentTaskDepthLimit && void 0 !== e.loggingContext && !(0, O.HY)(e.loggingContext) && (XX.info(e.loggingContext, "xcxc Task tool omitted for nested subagent depth limit", {
                toolset: t,
                requestId: (0, O.RE)(e.loggingContext),
                parentRequestId: (0, O.B2)(e.loggingContext),
                rootParentRequestId: (0, O.nH)(e.loggingContext)
              }), 1));
            }(e, "dsv31018")) {
              const t = e.requestContext?.customSubagents ?? [],
                s = A.normalizeCustomSubagents(t),
                o = A.enableExploreSubagent ?? !1,
                i = A.enableShellSubagent ?? !1,
                a = A.enableDebugSubagent ?? !1,
                c = e.featureFlags?.enablePastConversationExplorerSubagent ?? !1,
                l = e.featureFlags?.enableCiInvestigatorSubagent ?? !1,
                u = e.featureFlags?.enableBugbotSubagent ?? !1,
                d = e.featureFlags?.enableReviewAgentNaturalLanguageDescription ?? !1,
                p = e.featureFlags?.enableProactiveBugbotReviewSubagent ?? !1,
                m = e.featureFlags?.enableSecurityReviewSubagent ?? !1,
                h = e.featureFlags?.enableFsdSubagent ?? !1,
                f = Oy({
                  customSubagents: s,
                  enableNestedSubagents: t0(e.featureFlags, A.requireServerSideSubagent),
                  includeComputerUseSubagent: e.enableComputerUseSubagent ?? !1,
                  includeWatchVideoSubagent: qy({
                    agentType: e.agentType,
                    backgroundAgentSource: e.backgroundAgentSource,
                    featureFlags: e.featureFlags
                  }),
                  includeExploreSubagent: o,
                  includeShellSubagent: i,
                  includeDebugSubagent: a,
                  includeBrowserUseSubagent: !1,
                  includeVmSetupHelperSubagent: e.enableSetupVmEnvironment ?? !1,
                  includePastConversationExplorerSubagent: c,
                  computerUseSubagentOverrides: e.computerUseSubagentOverrides,
                  includeCursorGuideSubagent: !0,
                  includeCiInvestigatorSubagent: l,
                  includeBugbotSubagent: u,
                  bugbotSupportsNaturalLanguage: d,
                  bugbotEnableProactiveReview: p,
                  bugbotModelOverride: A.bugbotModelOverride,
                  includeSecurityReviewSubagent: m,
                  includeFsdSubagent: h,
                  restrictToCoordinatorKeepList: !0 === e.featureFlags?.cloudCoordinatorToolsEnabled,
                  subagentModelOverrides: A.subagentModelOverrides
                }),
                g = (e.enableReadonlyShell ?? e.featureFlags?.enableReadonlyShell ?? !1) && (e.requestContext?.env?.sandboxEnabled ?? !1);
              I.push(dq(r, A.getTaskToolConfig, A.modelInfo, n, f, {
                parentRequestedModelName: A.parentRequestedModelName,
                parentModelParameters: A.parentModelParameters,
                parentMaxMode: A.parentMaxMode,
                forceModelId: A.forceModelId,
                compareModelCosts: A.compareModelCosts,
                requiresMaxMode: A.requiresMaxMode,
                subagentModelForcePolicy: A.subagentModelForcePolicy,
                requireServerSideSubagent: A.requireServerSideSubagent,
                readonlyShellEnabled: g,
                allowCustomModelId: !1,
                includeExploreSubagent: o,
                enableExecuteHookExec: A.enableExecuteHookExec,
                subagentModels: A.subagentModels,
                subagentModelsInUserInfo: !0 === A.subagentModelsInUserInfo,
                subagentInheritGuidance: A.subagentInheritGuidance ?? !0 === A.subagentModelsInUserInfo,
                compactSubagentModelCatalog: !0 === A.compactSubagentModelCatalog,
                catalogUpdatesOnUserTurns: !0 === e.featureFlags?.deferUserInfoCatalogRerender,
                subagentCredentials: A.subagentCredentials,
                attachedMediaUrlProvider: A.attachedMediaUrlProvider,
                geminiVideoAttachedMediaUrlProvider: A.geminiVideoAttachedMediaUrlProvider,
                inlineVideoMaxBytes: xs({
                  featureFlags: e.featureFlags
                }),
                signedUrlVideoMaxBytes: Es({
                  featureFlags: e.featureFlags
                }),
                isModelBlocked: A.isModelBlocked,
                isModelValid: A.isModelValid,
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
                subagentExperimentGroup: A.subagentExperimentGroup
              }));
            }
          }
          if (!0 === e.enableAwaitTool) {
            const t = e.enableSubagentAwaiting ?? (!0 === e.featureFlags?.useClientSideSubagent && !0 !== e.taskToolProps?.requireServerSideSubagent),
              n = e.enableAwaitForSubagents ?? !1 !== e.featureFlags?.enableAwaitForSubagents;
            I.some(e => "SHELL" === e.toolIdentifier || "TASK" === e.toolIdentifier) && I.push(nF(r, {
              terminalsFolder: e.requestContext?.env?.terminalsFolder,
              agentTranscriptsFolder: e.agentType === yi.BACKGROUND ? void 0 : e.requestContext?.env?.agentTranscriptsFolder,
              defaultModelId: e.modelInfo?.modelName,
              defaultBlockUntilMs: e.defaultAwaitBlockUntilMs,
              requireBlockUntilMs: e.requireAwaitBlockUntilMs,
              maxBlockUntilMs: e.maxAwaitBlockUntilMs,
              enableAwaitTerminalPathCompat: "cursor-0226" === d,
              enableSubagentAwaiting: t,
              enableAwaitForSubagents: n,
              fixClaudeSubagentAwait: !0 === e.featureFlags?.fixClaudeSubagentAwait,
              enableBoundedSubagentAwait: t && !0 === e.featureFlags?.enableBoundedSubagentAwait,
              promptCacheTTLMs: e.estimatedCacheTTLMs,
              enableJobCompletionNotifications: xc(e.featureFlags),
              useTrainingShellOnlyPrompt: !0 === e.useRlHarness || !1 === e.enableSubagentAwaiting
            }, d));
          }
          const J = !0 === e.featureFlags?.dropCustomPromptContext;
          let R;
          if (!b && !J) {
            const t = e.requestContext?.mcpFileSystemOptions ?? e.mcpFileSystemOptions,
              n = sh(e.featureFlags?.dynamicToolProfile),
              o = n ? "GetDynamicTools" : "GetMcpTools",
              i = n ? "CallDynamicTool" : "CallMcpTool",
              a = $d({
                mcpMetaToolOptions: e.requestContext?.mcpMetaToolOptions,
                mcpTools: s,
                mcpDirectMode: e.mcpDirectMode,
                mcpMetaToolFallback: e.featureFlags?.mcpMetaToolFallback,
                enableMcp: e.enableMcp,
                mcpFileSystemModeActive: !0 === t?.enabled && !0 === e.featureFlags?.enableMCPFileSystem,
                instructionToolNames: {
                  discoveryToolName: o,
                  invocationToolName: i,
                  useDynamicToolNamespaces: n
                }
              }),
              c = Sc(e),
              l = hv(e.modelInfo),
              u = void 0 !== e.subagentConfig ? mi : void 0;
            if (!0 !== a?.enabled || w) {
              if (t?.enabled && e.featureFlags?.enableMCPFileSystem && !w) t.mcpDescriptors.length > 0 && (I.push(cp({
                createReviewGate: YD({
                  smartModeClassifierMode: e.smartModeClassifierMode,
                  smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
                  devSmartModeClassifierBlockState: h,
                  devSmartModeClassifierDelayState: f
                }),
                resourceAccessor: r,
                name: l.callMcpTool,
                mcpFileSystemOptions: t,
                allowInteractiveMcpAuth: c,
                agentType: e.agentType,
                requestContext: e.requestContext,
                isMcpToolBlocked: u,
                steerReleaseReadOnlyTools: !0 === e.featureFlags?.mcpSteerReleaseReadOnlyTools,
                ...HX(e)
              })), I.push(yZ(r, {
                createReviewGate: TD({
                  smartModeClassifierMode: e.smartModeClassifierMode,
                  smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
                  devSmartModeClassifierBlockState: h,
                  devSmartModeClassifierDelayState: f
                }),
                name: l.fetchMcpResource,
                mcpMode: "file_system",
                agentType: e.agentType,
                requestContext: e.requestContext
              })));else if (e.enableMcp && !w) {
                "cursor-0226" === d && e.isEvalContext || (I.push(bZ(r, l.listMcpResources)), I.push(yZ(r, {
                  createReviewGate: TD({
                    smartModeClassifierMode: e.smartModeClassifierMode,
                    smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
                    devSmartModeClassifierBlockState: h,
                    devSmartModeClassifierDelayState: f
                  }),
                  name: l.fetchMcpResource,
                  agentType: e.agentType,
                  requestContext: e.requestContext
                })));
                const {
                  tools: t
                } = uZ(s.filter(e => !0 !== u?.({
                  serverIdentifier: e.providerIdentifier,
                  toolName: e.toolName
                })), e.maxDirectMcpTools, e.loggingContext);
                for (const n of t) I.push(Yd(r, n, {
                  name: r0(`mcp_${e0(n.providerIdentifier)}_${e0(n.toolName)}`),
                  ...HX(e),
                  configuredSteps: e.requestContext?.hooksConfig?.configuredSteps
                }));
              }
            } else R = n ? new jc({
              directToolRecoveryEnabled: !0 === e.featureFlags?.dynamicToolsDirectToolRecovery
            }) : void 0, I.push(Ml(a, {
              resourceAccessor: r,
              projectDir: t?.workspaceProjectDir,
              toolName: o,
              callMcpToolName: i,
              allowInteractiveMcpAuth: c,
              dynamicToolRegistry: R,
              omitBuiltinToolNamesFromDescription: !0 === e.featureFlags?.deferUserInfoCatalogRerender,
              isMcpToolBlocked: u
            })), I.push(cp({
              createReviewGate: YD({
                smartModeClassifierMode: e.smartModeClassifierMode,
                smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
                devSmartModeClassifierBlockState: h,
                devSmartModeClassifierDelayState: f
              }),
              resourceAccessor: r,
              name: i,
              mcpMetaToolOptions: a,
              validateMcpToolDescriptors: e.validateMcpToolDescriptors,
              getMcpToolsToolName: o,
              allowInteractiveMcpAuth: c,
              agentType: e.agentType,
              requestContext: e.requestContext,
              dynamicToolRegistry: R,
              isMcpToolBlocked: u,
              steerReleaseReadOnlyTools: !0 === e.featureFlags?.mcpSteerReleaseReadOnlyTools,
              ...HX(e)
            })), I.push(yZ(r, {
              createReviewGate: TD({
                smartModeClassifierMode: e.smartModeClassifierMode,
                smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
                devSmartModeClassifierBlockState: h,
                devSmartModeClassifierDelayState: f
              }),
              name: "FetchMcpResource",
              mcpMode: "meta_tool",
              agentType: e.agentType,
              requestContext: e.requestContext
            }));
          }
          e.switchModeToolConfig?.enabled && !w && I.push(WV({
            targetModes: bc(e.stateHandler, e.switchModeToolConfig.targetModes)
          }));
          if (e.agentType === yi.BACKGROUND && e.backgroundAgentSource === qo._bo.BUGBOT_AUTOFIX && I.push($N(0, d)), e.enableComputerUse) {
            const t = e.computerUseApiCanvas ?? {
              width: 1280,
              height: 800
            };
            I.push(Qi({
              displayWidthPx: t.width,
              displayHeightPx: t.height,
              resourceAccessor: r,
              modelId: e.modelInfo?.modelName
            }));
          }
          return k = MX(e, I, R), k;
        },
        o0 = e => {
          const t = e.getStaticTool("GET_MCP_TOOLS")?.name,
            r = e.getStaticTool("MCP")?.name;
          return void 0 !== t && void 0 !== r ? {
            getMcpTools: t,
            callMcpTool: r
          } : void 0;
        }