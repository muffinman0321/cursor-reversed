ARe = e => {
          if (t = e.featureFlags, !0 === t?.glassMetaParentAgent && !0 === t?.useClientSideSubagent) return void 0 === e.taskToolProps || void 0 === e.modelInfo ? aRe(e, []) : aRe(e, pRe({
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
            p = !0 === e.featureFlags?.sharedTerminalEnvSetup && k1(e.backgroundAgentSource),
            m = "cursor-0226" === d && JQ(e.featureFlags, e.agentType),
            h = Gfe(e.requestContext),
            f = zfe(e.requestContext),
            g = {
              shouldUseFormatCodeblock: !0,
              gpt5StyleLineNumbers: !1,
              gpt5CodexCatN: !1,
              enableLineNumbers: e.enableLineNumbers,
              sparseLineNumbers: e.sparseLineNumbers
            },
            y = OQ(e.requestContext),
            w = !0 === e.modelInfo?.isComposerMatterhorn && !0 === e.modelInfo?.isRawTrainingSlug,
            v = a === L.xyI.ASK,
            _ = e.enableFilterEditToolsInAskMode ?? !0,
            b = v && _,
            S = e.agentType === TV.BACKGROUND && e.backgroundAgentSource === WK._bo.GRAPHITE_CHAT_WEB;
          let k;
          const x = [];
          (function (e) {
            return e.agentType === TV.CLI && !0 === e.featureFlags?.enableCliReflectGeneralTool;
          })(e) && x.push(Sye(e.featureFlags?.cliReflectGeneralConfig)), e.enableSemanticSearch && i.length > 0 && x.push(uIe(r, o, d, g, e.enableSemanticSearchNumResults ? {
            enabled: !0,
            required: e.requireSemanticSearchNumResults ?? !1,
            topK: 25
          } : void 0, {
            preferRedactedRead: y
          }));
          const E = e.sandboxSupported && (e.requestContext?.env?.sandboxEnabled ?? !1),
            I = (e.sandboxPromptEnabled ?? e.sandboxSupported) && (e.requestContext?.env?.sandboxEnabled ?? !1),
            T = e.sandboxSupported && b;
          if (!b || T) {
            const t = (() => {
                const t = !0 === e.featureFlags?.enableCoAuthoredByTrailer,
                  r = e.agentType === TV.CLI || e.agentType === TV.IDE,
                  n = !!e.requestContext?.commitAttributionMessage;
                return t && r && n;
              })(),
              n = (() => {
                const t = !0 === e.featureFlags?.enableCoAuthoredByTrailer,
                  r = e.agentType === TV.CLI || e.agentType === TV.IDE,
                  n = !!e.requestContext?.prAttributionMessage;
                return t && r && n;
              })();
            x.push(ETe(r, {
              createReviewGate: Lge({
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
              disableTerminalOutputUiStreaming: PRe(e),
              sandboxEnabled: E || T,
              sandboxPromptEnabled: I || (e.sandboxPromptEnabled ?? e.sandboxSupported ?? !1) && T,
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
              sandboxNetworkInfo: fIe(e.requestContext?.env),
              requestContext: e.requestContext,
              enableTmuxGuidance: e.agentType === TV.BACKGROUND && (e.featureFlags?.cloudAgentTmuxShellGuidance || p),
              tmuxSharedSessionName: p ? j1 : void 0,
              tmuxSelfHostedMachine: !0 === e.featureFlags?.cloudAgentSelfHostedMachine,
              enableJobCompletionNotifications: MQ(e.featureFlags),
              enableJobProgressNotifications: m,
              outputNotificationLimit: e.featureFlags?.outputNotificationLimit
            }, d));
          }
          if (!0 === e.featureFlags?.enableSetActiveBranch && !w && (e.requestContext?.env?.workspacePaths.length ?? 0) <= 1 && x.push(iRe(0, n)), !0 === e.featureFlags?.cloudCoordinatorConnectScmEnabled ? x.push(tRe({
            projectCoordinator: !0
          })) : !w && function (e) {
            return e.agentType === TV.IDE && !0 === e.featureFlags?.enableConnectScm && !0 !== e.featureFlags?.scmAlreadyConnected;
          }(e) && x.push(tRe()), !0 === e.featureFlags?.interactivePrCodeTour && void 0 !== e.prCodeTourUpdateService && e.agentType === TV.BACKGROUND && void 0 === e.subagentConfig && (x.push(fke(e.prCodeTourUpdateService)), !0 === e.featureFlags.prCodeTourAgentWrites && x.push(oke(e.prCodeTourUpdateService))), !0 === e.featureFlags?.enableGoalTools && void 0 === e.subagentConfig && !S) {
            const {
              createGoalTool: t,
              updateGoalTool: r
            } = qke(n, {
              agentSessionId: e.agentSessionId
            });
            x.push(t, r);
          }
          e.featureFlags?.enableCiInvestigatorSubagent && (e.agentType === TV.BACKGROUND || e.agentType === TV.IDE) && function (e) {
            return void 0 !== e.subagentConfig && B6(e.subagentConfig.subagent_type) === n6;
          }(e) && x.push(OEe()), !1 !== e.enableGrepTool && x.push(function (e, t, r) {
            return cxe(e, t, {
              enableBroadGlobGuard: r?.enableGrepBroadGlobGuard
            });
          }(r, d, e.featureFlags)), b || S || x.push(w_e(r, c, n, d)), EQ(e.enableWebSearch, e.requestContext) && x.push(SCe(l, d, {
            resourceAccessor: r,
            projectFolder: e.requestContext?.env?.projectFolder,
            osPlatform: e.requestContext?.env?.osVersion?.split(" ")[0],
            conversationStartedDate: BQ(e.stateHandler, e.requestContext),
            variant: e.webSearchToolVariant
          })), IQ(e) && x.push(LEe(r)), TQ(n, e) && x.push(ZPe({
            replyTo: !0 === e.featureFlags?.projectSendMessageReplyTo,
            workerFileLinks: !0 === e.featureFlags?.projectCoordinatorWorkerFileLinks && !1 !== e.featureFlags.enableAgentChatLinks
          }));
          const C = "cursor-0226" === d ? !1 !== e.webFetchAvailable : e.webFetchAvailable,
            P = e.requestContext?.webFetchEnabled ?? !0;
          if (e.webFetchService && AQ({
            webFetchAvailable: C,
            webFetchEnabledByUser: P
          }) && x.push(iCe(e.webFetchService, d, {
            createReviewGate: Kge({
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
            const t = e.imageGenerationConcurrencyLimiter ?? Ibe(2);
            x.push(Qbe(r, u, d, e.requestContext, t, v || e.subagentConfig?.permissionMode === CR.b$.READONLY, e.generateImageSuspiciousKeywords, e.isGenerateImageModelRestricted));
          }
          void 0 === e.generateVideo || w || x.push(ySe({
            ...e.generateVideo,
            resourceAccessor: r,
            promptVersion: d,
            requestContext: e.requestContext,
            isReadonly: v || e.subagentConfig?.permissionMode === CR.b$.READONLY
          })), void 0 !== e.xSearch && !w && (e.requestContext?.webSearchEnabled ?? 1) && x.push(DCe(e.xSearch, d)), e.enableRecordScreen && x.push(yye(r, d)), e.enableSetupVmEnvironment && x.push(Jye(0, d, {
            enableDockerfileContents: e.enableReplaceEnv
          })), e.enableReplaceEnv && x.push(Pye(0, d)), b || (RQ(e.enableReadLints, e.requestContext) ? x.push(IEe(r, d)) : x.push(Cxe(0, d)), S || x.push(W_e(r, g, c, n, d, e.modelInfo, e.featureFlags)), x.push(zTe(r, n, d)), S || (x.push(sbe(r, g, c, n, d, e.modelInfo, e.featureFlags)), x.push(dbe(r, c, n, d, e.modelInfo, e.featureFlags)))), x.push(wEe(r, g, d, {
            preferRedactedRead: y,
            fileOperationLockManager: c
          })), x.push(Tke(r, d)), e.enableDeprecatedLsTool && x.push(hxe(r, d)), !e.enableAskQuestionTool || w && a !== L.xyI.PLAN || x.push(Qae(0, {
            name: e.askQuestionToolName,
            modelInfo: e.modelInfo,
            useAntiAskQuestionDescription: !0 === e.featureFlags?.enableAntiAskQuestionToolDescription,
            autoRejectFirstAskQuestion: e.autoRejectFirstAskQuestion,
            getDynamicTools: () => k?.getDynamicTools() ?? []
          })), a === L.xyI.PLAN && x.push(d_e(r, n, d, e.enableAskQuestionTool, {
            modelInfo: e.modelInfo,
            useNewPlanModePrompts: e.featureFlags?.useNewPlanModePrompts,
            requestContext: e.requestContext,
            askQuestionToolName: e.askQuestionToolName
          }));
          const A = e.taskToolProps;
          if (A && !w) {
            const t = Ype(A.subagentModelForcePolicy, A.forceModelId, A.isModelBlocked),
              s = Kpe(A.subagentModelForcePolicy, A.forceModelId);
            if (!t && !s && function (e, t) {
              return !(!0 === e.featureFlags?.cloudCoordinatorToolsEnabled && !0 !== e.featureFlags?.cloudCoordinatorTaskEnabled || e.featureFlags?.enableSubagentTaskDepthLimit && void 0 !== e.loggingContext && !np(e.loggingContext) && (ERe.info(e.loggingContext, "xcxc Task tool omitted for nested subagent depth limit", {
                toolset: t,
                requestId: yd(e.loggingContext),
                parentRequestId: wd(e.loggingContext),
                rootParentRequestId: vd(e.loggingContext)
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
                f = U6({
                  customSubagents: s,
                  enableNestedSubagents: TRe(e.featureFlags, A.requireServerSideSubagent),
                  includeComputerUseSubagent: e.enableComputerUseSubagent ?? !1,
                  includeWatchVideoSubagent: F6({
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
              x.push(phe(r, A.getTaskToolConfig, A.modelInfo, n, f, {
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
                inlineVideoMaxBytes: FH({
                  featureFlags: e.featureFlags
                }),
                signedUrlVideoMaxBytes: UH({
                  featureFlags: e.featureFlags
                }),
                isModelBlocked: A.isModelBlocked,
                isModelValid: A.isModelValid,
                configuredSteps: e.requestContext?.hooksConfig?.configuredSteps,
                useClientSideSubagent: e.featureFlags?.useClientSideSubagent,
                enableCloudAsyncSubagents: e.featureFlags?.enableCloudAsyncSubagents,
                defaultSubagentsRunInBackground: e.featureFlags?.defaultSubagentsRunInBackground,
                enableSubagentInterrupt: e.featureFlags?.subagentSupportInterrupt,
                allowResumeSelfFork: (e.agentType === TV.IDE || e.agentType === TV.BACKGROUND) && !0 === e.featureFlags?.allowResumeSelfFork,
                environmentParamForSubagent: !0 === e.featureFlags?.environmentParamForSubagent,
                requestedEnvironmentBuildParamForSubagent: !0 === e.featureFlags?.requestedEnvironmentBuildParamForSubagent,
                cloudSubagentTargeting: !0 === e.featureFlags?.cloudSubagentTargeting,
                enableMultitaskMode: e.featureFlags?.enableMultitaskMode,
                enableJobCompletionNotifications: MQ(e.featureFlags),
                enableAgentChatLinks: !1 !== e.featureFlags?.enableAgentChatLinks && e.agentType === TV.IDE,
                enableExploreParentModelInheritance: e.featureFlags?.enableExploreParentModelInheritance,
                cloudCoordinatorTaskVariant: !0 === e.featureFlags?.cloudCoordinatorToolsEnabled && !0 === e.featureFlags?.cloudCoordinatorTaskEnabled,
                subagentExperimentGroup: A.subagentExperimentGroup
              }));
            }
          }
          if (!0 === e.enableAwaitTool) {
            const t = e.enableSubagentAwaiting ?? (!0 === e.featureFlags?.useClientSideSubagent && !0 !== e.taskToolProps?.requireServerSideSubagent),
              n = e.enableAwaitForSubagents ?? !1 !== e.featureFlags?.enableAwaitForSubagents,
              s = x.some(e => "SHELL" === e.toolIdentifier || "TASK" === e.toolIdentifier);
            s && x.push(wwe(r, {
              terminalsFolder: e.requestContext?.env?.terminalsFolder,
              agentTranscriptsFolder: e.agentType === TV.BACKGROUND ? void 0 : e.requestContext?.env?.agentTranscriptsFolder,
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
              enableJobCompletionNotifications: MQ(e.featureFlags),
              useTrainingShellOnlyPrompt: !0 === e.useRlHarness || !1 === e.enableSubagentAwaiting
            }, d));
          }
          const R = !0 === e.featureFlags?.dropCustomPromptContext;
          let M;
          if (!b && !R) {
            const t = e.requestContext?.mcpFileSystemOptions ?? e.mcpFileSystemOptions,
              n = p2(e.featureFlags?.dynamicToolProfile),
              o = n ? "GetDynamicTools" : "GetMcpTools",
              i = n ? "CallDynamicTool" : "CallMcpTool",
              a = G0({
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
              c = PQ(e),
              l = f8(e.modelInfo),
              u = void 0 !== e.subagentConfig ? kV : void 0;
            if (!0 !== a?.enabled || w) {
              if (t?.enabled && e.featureFlags?.enableMCPFileSystem && !w) t.mcpDescriptors.length > 0 && (x.push(d1({
                createReviewGate: _ge({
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
                ...vRe(e)
              })), x.push(ePe(r, {
                createReviewGate: ege({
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
                "cursor-0226" === d && e.isEvalContext || (x.push(sPe(r, l.listMcpResources)), x.push(ePe(r, {
                  createReviewGate: ege({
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
                } = KCe(s.filter(e => !0 !== u?.({
                  serverIdentifier: e.providerIdentifier,
                  toolName: e.toolName
                })), e.maxDirectMcpTools, e.loggingContext);
                for (const n of t) x.push(Z0(r, n, {
                  name: CRe(`mcp_${IRe(n.providerIdentifier)}_${IRe(n.toolName)}`),
                  ...vRe(e),
                  configuredSteps: e.requestContext?.hooksConfig?.configuredSteps
                }));
              }
            } else M = n ? new HQ({
              directToolRecoveryEnabled: !0 === e.featureFlags?.dynamicToolsDirectToolRecovery
            }) : void 0, x.push(qX(a, {
              resourceAccessor: r,
              projectDir: t?.workspaceProjectDir,
              toolName: o,
              callMcpToolName: i,
              allowInteractiveMcpAuth: c,
              dynamicToolRegistry: M,
              omitBuiltinToolNamesFromDescription: !0 === e.featureFlags?.deferUserInfoCatalogRerender,
              isMcpToolBlocked: u
            })), x.push(d1({
              createReviewGate: _ge({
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
              dynamicToolRegistry: M,
              isMcpToolBlocked: u,
              steerReleaseReadOnlyTools: !0 === e.featureFlags?.mcpSteerReleaseReadOnlyTools,
              ...vRe(e)
            })), x.push(ePe(r, {
              createReviewGate: ege({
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
          e.switchModeToolConfig?.enabled && !w && x.push(OTe({
            targetModes: CQ(e.stateHandler, e.switchModeToolConfig.targetModes)
          }));
          if (e.agentType === TV.BACKGROUND && e.backgroundAgentSource === WK._bo.BUGBOT_AUTOFIX && x.push(cye(0, d)), e.enableComputerUse) {
            const t = e.computerUseApiCanvas ?? {
              width: 1280,
              height: 800
            };
            x.push(iY({
              displayWidthPx: t.width,
              displayHeightPx: t.height,
              resourceAccessor: r,
              modelId: e.modelInfo?.modelName
            }));
          }
          return k = aRe(e, x, M), k;
        },
        RRe = e => {
          const t = e.getStaticTool("GET_MCP_TOOLS")?.name,
            r = e.getStaticTool("MCP")?.name;
          return void 0 !== t && void 0 !== r ? {
            getMcpTools: t,
            callMcpTool: r
          } : void 0;
        }