_Xe = e => {
          if (t = e.featureFlags, !0 === t?.glassMetaParentAgent && !0 === t?.useClientSideSubagent) return void 0 === e.taskToolProps || void 0 === e.modelInfo ? XZe(e, []) : XZe(e, nXe({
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
              mcpTools: o,
              searchImplementation: s,
              repositoryInfos: i,
              mode: a,
              fileOperationLockManager: l,
              webSearch: c,
              generateImage: u,
              promptVersion: d
            } = e,
            p = !0 === e.featureFlags?.sharedTerminalEnvSetup && B5(e.backgroundAgentSource),
            h = "cursor-0226" === d && Y0(e.featureFlags, e.agentType),
            m = VFe(e.requestContext),
            f = KFe(e.requestContext),
            g = {
              shouldUseFormatCodeblock: !0,
              gpt5StyleLineNumbers: !1,
              gpt5CodexCatN: !1,
              enableLineNumbers: e.enableLineNumbers,
              sparseLineNumbers: e.sparseLineNumbers
            },
            y = V0(e.requestContext),
            v = !0 === e.modelInfo?.isComposerMatterhorn && !0 === e.modelInfo?.isRawTrainingSlug,
            w = a === X.xyI.ASK,
            b = e.enableFilterEditToolsInAskMode ?? !0,
            _ = w && b,
            S = e.agentType === $X.BACKGROUND && e.backgroundAgentSource === zZ.GRAPHITE_CHAT_WEB;
          let x;
          const k = [];
          (function (e) {
            return e.agentType === $X.CLI && !0 === e.featureFlags?.enableCliReflectGeneralTool;
          })(e) && k.push(CUe(e.featureFlags?.cliReflectGeneralConfig)), e.enableSemanticSearch && i.length > 0 && k.push(dGe(r, s, d, g, e.enableSemanticSearchNumResults ? {
            enabled: !0,
            required: e.requireSemanticSearchNumResults ?? !1,
            topK: 25
          } : void 0, {
            preferRedactedRead: y
          }));
          const T = e.sandboxSupported && (e.requestContext?.env?.sandboxEnabled ?? !1),
            E = (e.sandboxPromptEnabled ?? e.sandboxSupported) && (e.requestContext?.env?.sandboxEnabled ?? !1),
            C = e.sandboxSupported && _;
          if (!_ || C) {
            const t = (() => {
                const t = !0 === e.featureFlags?.enableCoAuthoredByTrailer,
                  r = e.agentType === $X.CLI || e.agentType === $X.IDE,
                  n = !!e.requestContext?.commitAttributionMessage;
                return t && r && n;
              })(),
              n = (() => {
                const t = !0 === e.featureFlags?.enableCoAuthoredByTrailer,
                  r = e.agentType === $X.CLI || e.agentType === $X.IDE,
                  n = !!e.requestContext?.prAttributionMessage;
                return t && r && n;
              })();
            k.push(kYe(r, {
              createReviewGate: WLe({
                smartModeClassifierMode: e.smartModeClassifierMode,
                smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
                devSmartModeClassifierBlockState: m,
                devSmartModeClassifierDelayState: f
              }),
              enableTerminalFiles: e.enableTerminalFiles,
              fileOperationLockManager: "dsv3-1018" === d ? l : void 0,
              fileOutputThresholdBytes: e.enableTerminalFiles ? BigInt(4e4) : BigInt(0),
              terminalsFolder: e.requestContext?.env?.terminalsFolder,
              osVersion: e.requestContext?.env?.osVersion,
              disableTerminalOutputUiStreaming: bXe(e),
              sandboxEnabled: T || C,
              sandboxPromptEnabled: E || (e.sandboxPromptEnabled ?? e.sandboxSupported ?? !1) && C,
              isReadonly: (w || S) && (e.enableReadonlyShell ?? e.featureFlags?.enableReadonlyShell ?? !1),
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
              sandboxNetworkInfo: gGe(e.requestContext?.env),
              requestContext: e.requestContext,
              enableTmuxGuidance: e.agentType === $X.BACKGROUND && (e.featureFlags?.cloudAgentTmuxShellGuidance || p),
              tmuxSharedSessionName: p ? s6 : void 0,
              tmuxSelfHostedMachine: !0 === e.featureFlags?.cloudAgentSelfHostedMachine,
              enableJobCompletionNotifications: G0(e.featureFlags),
              enableJobProgressNotifications: h,
              outputNotificationLimit: e.featureFlags?.outputNotificationLimit
            }, d));
          }
          if (!0 === e.featureFlags?.enableSetActiveBranch && !v && (e.requestContext?.env?.workspacePaths.length ?? 0) <= 1 && k.push(ZZe(0, n)), !0 === e.featureFlags?.cloudCoordinatorConnectScmEnabled ? k.push(WZe({
            projectCoordinator: !0
          })) : !v && function (e) {
            return e.agentType === $X.IDE && !0 === e.featureFlags?.enableConnectScm && !0 !== e.featureFlags?.scmAlreadyConnected;
          }(e) && k.push(WZe()), !0 === e.featureFlags?.interactivePrCodeTour && void 0 !== e.prCodeTourUpdateService && e.agentType === $X.BACKGROUND && void 0 === e.subagentConfig && (k.push(gze(e.prCodeTourUpdateService)), !0 === e.featureFlags.prCodeTourAgentWrites && k.push(ize(e.prCodeTourUpdateService))), !0 === e.featureFlags?.enableGoalTools && void 0 === e.subagentConfig && !S) {
            const {
              createGoalTool: t,
              updateGoalTool: r
            } = Uze(n, {
              agentSessionId: e.agentSessionId
            });
            k.push(t, r);
          }
          e.featureFlags?.enableCiInvestigatorSubagent && (e.agentType === $X.BACKGROUND || e.agentType === $X.IDE) && function (e) {
            return void 0 !== e.subagentConfig && Qye(e.subagentConfig.subagent_type) === _ye;
          }(e) && k.push(NWe()), !1 !== e.enableGrepTool && k.push(function (e, t, r) {
            return cHe(e, t, {
              enableBroadGlobGuard: r?.enableGrepBroadGlobGuard
            });
          }(r, d, e.featureFlags)), _ || S || k.push(wqe(r, l, n, d)), $0(e.enableWebSearch, e.requestContext) && k.push(bVe(c, d, {
            resourceAccessor: r,
            projectFolder: e.requestContext?.env?.projectFolder,
            osPlatform: e.requestContext?.env?.osVersion?.split(" ")[0],
            conversationStartedDate: K0(e.stateHandler, e.requestContext),
            variant: e.webSearchToolVariant
          })), q0(e) && k.push(jWe(r)), j0(n, e) && k.push(ZKe({
            replyTo: !0 === e.featureFlags?.projectSendMessageReplyTo,
            workerFileLinks: !0 === e.featureFlags?.projectCoordinatorWorkerFileLinks && !1 !== e.featureFlags.enableAgentChatLinks
          }));
          const I = "cursor-0226" === d ? !1 !== e.webFetchAvailable : e.webFetchAvailable,
            A = e.requestContext?.webFetchEnabled ?? !0;
          if (e.webFetchService && H0({
            webFetchAvailable: I,
            webFetchEnabledByUser: A
          }) && k.push(oVe(e.webFetchService, d, {
            createReviewGate: QLe({
              smartModeClassifierMode: e.smartModeClassifierMode,
              smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
              devSmartModeClassifierBlockState: m,
              devSmartModeClassifierDelayState: f
            }),
            resourceAccessor: r,
            agentType: e.agentType,
            requestContext: e.requestContext,
            projectFolder: e.requestContext?.env?.projectFolder,
            osPlatform: e.requestContext?.env?.osVersion?.split(" ")[0],
            stripCredentialedUrls: !0 === e.featureFlags?.stripCredentialedUrls
          })), e.enableGenerateImage && !v) {
            const t = e.imageGenerationConcurrencyLimiter ?? Cje(2);
            k.push(Xje(r, u, d, e.requestContext, t, w || e.subagentConfig?.permissionMode === q.b$.READONLY, e.generateImageSuspiciousKeywords, e.isGenerateImageModelRestricted));
          }
          void 0 === e.generateVideo || v || k.push(vJe({
            ...e.generateVideo,
            resourceAccessor: r,
            promptVersion: d,
            requestContext: e.requestContext,
            isReadonly: w || e.subagentConfig?.permissionMode === q.b$.READONLY
          })), void 0 !== e.xSearch && !v && (e.requestContext?.webSearchEnabled ?? 1) && k.push(DVe(e.xSearch, d)), e.enableRecordScreen && k.push(SUe(r, d)), e.enableSetupVmEnvironment && k.push(UUe(0, d, {
            enableDockerfileContents: e.enableReplaceEnv
          })), e.enableReplaceEnv && k.push(DUe(0, d)), _ || (W0(e.enableReadLints, e.requestContext) ? k.push(CWe(r, d)) : k.push(IHe(0, d)), S || k.push(Gqe(r, g, l, n, d, e.modelInfo, e.featureFlags)), k.push(zYe(r, n, d)), S || (k.push(sje(r, g, l, n, d, e.modelInfo, e.featureFlags)), k.push(pje(r, l, n, d, e.modelInfo, e.featureFlags)))), k.push(wWe(r, g, d, {
            preferRedactedRead: y,
            fileOperationLockManager: l
          })), k.push(Ize(r, d)), e.enableDeprecatedLsTool && k.push(fHe(r, d)), !e.enableAskQuestionTool || v && a !== X.xyI.PLAN || k.push(iAe(0, {
            name: e.askQuestionToolName,
            modelInfo: e.modelInfo,
            useAntiAskQuestionDescription: !0 === e.featureFlags?.enableAntiAskQuestionToolDescription,
            autoRejectFirstAskQuestion: e.autoRejectFirstAskQuestion,
            getDynamicTools: () => x?.getDynamicTools() ?? []
          })), a === X.xyI.PLAN && k.push(pqe(r, n, d, e.enableAskQuestionTool, {
            modelInfo: e.modelInfo,
            useNewPlanModePrompts: e.featureFlags?.useNewPlanModePrompts,
            requestContext: e.requestContext,
            askQuestionToolName: e.askQuestionToolName
          }));
          const P = e.taskToolProps;
          if (P && !v) {
            const t = rDe(P.subagentModelForcePolicy, P.forceModelId, P.isModelBlocked),
              o = eDe(P.subagentModelForcePolicy, P.forceModelId);
            if (!t && !o && function (e, t) {
              return !(!0 === e.featureFlags?.cloudCoordinatorToolsEnabled && !0 !== e.featureFlags?.cloudCoordinatorTaskEnabled || e.featureFlags?.enableSubagentTaskDepthLimit && void 0 !== e.loggingContext && !Fm(e.loggingContext) && (gXe.info(e.loggingContext, "xcxc Task tool omitted for nested subagent depth limit", {
                toolset: t,
                requestId: Kh(e.loggingContext),
                parentRequestId: Zh(e.loggingContext),
                rootParentRequestId: Xh(e.loggingContext)
              }), 1));
            }(e, "dsv31018")) {
              const t = e.requestContext?.customSubagents ?? [],
                o = P.normalizeCustomSubagents(t),
                s = P.enableExploreSubagent ?? !1,
                i = P.enableShellSubagent ?? !1,
                a = P.enableDebugSubagent ?? !1,
                l = e.featureFlags?.enablePastConversationExplorerSubagent ?? !1,
                c = e.featureFlags?.enableCiInvestigatorSubagent ?? !1,
                u = e.featureFlags?.enableBugbotSubagent ?? !1,
                d = e.featureFlags?.enableReviewAgentNaturalLanguageDescription ?? !1,
                p = e.featureFlags?.enableProactiveBugbotReviewSubagent ?? !1,
                h = e.featureFlags?.enableSecurityReviewSubagent ?? !1,
                m = e.featureFlags?.enableFsdSubagent ?? !1,
                f = ove({
                  customSubagents: o,
                  enableNestedSubagents: vXe(e.featureFlags, P.requireServerSideSubagent),
                  includeComputerUseSubagent: e.enableComputerUseSubagent ?? !1,
                  includeWatchVideoSubagent: nve({
                    agentType: e.agentType,
                    backgroundAgentSource: e.backgroundAgentSource,
                    featureFlags: e.featureFlags
                  }),
                  includeExploreSubagent: s,
                  includeShellSubagent: i,
                  includeDebugSubagent: a,
                  includeBrowserUseSubagent: !1,
                  includeVmSetupHelperSubagent: e.enableSetupVmEnvironment ?? !1,
                  includePastConversationExplorerSubagent: l,
                  computerUseSubagentOverrides: e.computerUseSubagentOverrides,
                  includeCursorGuideSubagent: !0,
                  includeCiInvestigatorSubagent: c,
                  includeBugbotSubagent: u,
                  bugbotSupportsNaturalLanguage: d,
                  bugbotEnableProactiveReview: p,
                  bugbotModelOverride: P.bugbotModelOverride,
                  includeSecurityReviewSubagent: h,
                  includeFsdSubagent: m,
                  restrictToCoordinatorKeepList: !0 === e.featureFlags?.cloudCoordinatorToolsEnabled,
                  subagentModelOverrides: P.subagentModelOverrides
                }),
                g = (e.enableReadonlyShell ?? e.featureFlags?.enableReadonlyShell ?? !1) && (e.requestContext?.env?.sandboxEnabled ?? !1);
              k.push(vNe(r, P.getTaskToolConfig, P.modelInfo, n, f, {
                parentRequestedModelName: P.parentRequestedModelName,
                parentModelParameters: P.parentModelParameters,
                parentMaxMode: P.parentMaxMode,
                forceModelId: P.forceModelId,
                compareModelCosts: P.compareModelCosts,
                requiresMaxMode: P.requiresMaxMode,
                subagentModelForcePolicy: P.subagentModelForcePolicy,
                requireServerSideSubagent: P.requireServerSideSubagent,
                readonlyShellEnabled: g,
                allowCustomModelId: !1,
                includeExploreSubagent: s,
                enableExecuteHookExec: P.enableExecuteHookExec,
                subagentModels: P.subagentModels,
                subagentModelsInUserInfo: !0 === P.subagentModelsInUserInfo,
                subagentInheritGuidance: P.subagentInheritGuidance ?? !0 === P.subagentModelsInUserInfo,
                compactSubagentModelCatalog: !0 === P.compactSubagentModelCatalog,
                catalogUpdatesOnUserTurns: !0 === e.featureFlags?.deferUserInfoCatalogRerender,
                subagentCredentials: P.subagentCredentials,
                attachedMediaUrlProvider: P.attachedMediaUrlProvider,
                geminiVideoAttachedMediaUrlProvider: P.geminiVideoAttachedMediaUrlProvider,
                inlineVideoMaxBytes: SK({
                  featureFlags: e.featureFlags
                }),
                signedUrlVideoMaxBytes: xK({
                  featureFlags: e.featureFlags
                }),
                isModelBlocked: P.isModelBlocked,
                isModelValid: P.isModelValid,
                configuredSteps: e.requestContext?.hooksConfig?.configuredSteps,
                useClientSideSubagent: e.featureFlags?.useClientSideSubagent,
                enableCloudAsyncSubagents: e.featureFlags?.enableCloudAsyncSubagents,
                defaultSubagentsRunInBackground: e.featureFlags?.defaultSubagentsRunInBackground,
                enableSubagentInterrupt: e.featureFlags?.subagentSupportInterrupt,
                allowResumeSelfFork: (e.agentType === $X.IDE || e.agentType === $X.BACKGROUND) && !0 === e.featureFlags?.allowResumeSelfFork,
                environmentParamForSubagent: !0 === e.featureFlags?.environmentParamForSubagent,
                requestedEnvironmentBuildParamForSubagent: !0 === e.featureFlags?.requestedEnvironmentBuildParamForSubagent,
                cloudSubagentTargeting: !0 === e.featureFlags?.cloudSubagentTargeting,
                enableMultitaskMode: e.featureFlags?.enableMultitaskMode,
                enableJobCompletionNotifications: G0(e.featureFlags),
                enableAgentChatLinks: !1 !== e.featureFlags?.enableAgentChatLinks && e.agentType === $X.IDE,
                enableExploreParentModelInheritance: e.featureFlags?.enableExploreParentModelInheritance,
                cloudCoordinatorTaskVariant: !0 === e.featureFlags?.cloudCoordinatorToolsEnabled && !0 === e.featureFlags?.cloudCoordinatorTaskEnabled,
                subagentExperimentGroup: P.subagentExperimentGroup
              }));
            }
          }
          if (!0 === e.enableAwaitTool) {
            const t = e.enableSubagentAwaiting ?? (!0 === e.featureFlags?.useClientSideSubagent && !0 !== e.taskToolProps?.requireServerSideSubagent),
              n = e.enableAwaitForSubagents ?? !1 !== e.featureFlags?.enableAwaitForSubagents,
              o = k.some(e => "SHELL" === e.toolIdentifier || "TASK" === e.toolIdentifier);
            o && k.push(SBe(r, {
              terminalsFolder: e.requestContext?.env?.terminalsFolder,
              agentTranscriptsFolder: e.agentType === $X.BACKGROUND ? void 0 : e.requestContext?.env?.agentTranscriptsFolder,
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
              enableJobCompletionNotifications: G0(e.featureFlags),
              useTrainingShellOnlyPrompt: !0 === e.useRlHarness || !1 === e.enableSubagentAwaiting
            }, d));
          }
          const M = !0 === e.featureFlags?.dropCustomPromptContext;
          let R;
          if (!_ && !M) {
            const t = e.requestContext?.mcpFileSystemOptions ?? e.mcpFileSystemOptions,
              n = Pme(e.featureFlags?.dynamicToolProfile),
              s = n ? "GetDynamicTools" : "GetMcpTools",
              i = n ? "CallDynamicTool" : "CallMcpTool",
              a = i5({
                mcpMetaToolOptions: e.requestContext?.mcpMetaToolOptions,
                mcpTools: o,
                mcpDirectMode: e.mcpDirectMode,
                mcpMetaToolFallback: e.featureFlags?.mcpMetaToolFallback,
                enableMcp: e.enableMcp,
                mcpFileSystemModeActive: !0 === t?.enabled && !0 === e.featureFlags?.enableMCPFileSystem,
                instructionToolNames: {
                  discoveryToolName: s,
                  invocationToolName: i,
                  useDynamicToolNamespaces: n
                }
              }),
              l = z0(e),
              c = Pwe(e.modelInfo),
              u = void 0 !== e.subagentConfig ? FX : void 0;
            if (!0 !== a?.enabled || v) {
              if (t?.enabled && e.featureFlags?.enableMCPFileSystem && !v) t.mcpDescriptors.length > 0 && (k.push(C5({
                createReviewGate: TLe({
                  smartModeClassifierMode: e.smartModeClassifierMode,
                  smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
                  devSmartModeClassifierBlockState: m,
                  devSmartModeClassifierDelayState: f
                }),
                resourceAccessor: r,
                name: c.callMcpTool,
                mcpFileSystemOptions: t,
                allowInteractiveMcpAuth: l,
                agentType: e.agentType,
                requestContext: e.requestContext,
                isMcpToolBlocked: u,
                steerReleaseReadOnlyTools: !0 === e.featureFlags?.mcpSteerReleaseReadOnlyTools,
                ...uXe(e)
              })), k.push(XVe(r, {
                createReviewGate: sLe({
                  smartModeClassifierMode: e.smartModeClassifierMode,
                  smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
                  devSmartModeClassifierBlockState: m,
                  devSmartModeClassifierDelayState: f
                }),
                name: c.fetchMcpResource,
                mcpMode: "file_system",
                agentType: e.agentType,
                requestContext: e.requestContext
              })));else if (e.enableMcp && !v) {
                "cursor-0226" === d && e.isEvalContext || (k.push(rKe(r, c.listMcpResources)), k.push(XVe(r, {
                  createReviewGate: sLe({
                    smartModeClassifierMode: e.smartModeClassifierMode,
                    smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
                    devSmartModeClassifierBlockState: m,
                    devSmartModeClassifierDelayState: f
                  }),
                  name: c.fetchMcpResource,
                  agentType: e.agentType,
                  requestContext: e.requestContext
                })));
                const {
                  tools: t
                } = WVe(o.filter(e => !0 !== u?.({
                  serverIdentifier: e.providerIdentifier,
                  toolName: e.toolName
                })), e.maxDirectMcpTools, e.loggingContext);
                for (const n of t) k.push(f5(r, n, {
                  name: wXe(`mcp_${yXe(n.providerIdentifier)}_${yXe(n.toolName)}`),
                  ...uXe(e),
                  configuredSteps: e.requestContext?.hooksConfig?.configuredSteps
                }));
              }
            } else R = n ? new l1({
              directToolRecoveryEnabled: !0 === e.featureFlags?.dynamicToolsDirectToolRecovery
            }) : void 0, k.push(e3(a, {
              resourceAccessor: r,
              projectDir: t?.workspaceProjectDir,
              toolName: s,
              callMcpToolName: i,
              allowInteractiveMcpAuth: l,
              dynamicToolRegistry: R,
              omitBuiltinToolNamesFromDescription: !0 === e.featureFlags?.deferUserInfoCatalogRerender,
              isMcpToolBlocked: u
            })), k.push(C5({
              createReviewGate: TLe({
                smartModeClassifierMode: e.smartModeClassifierMode,
                smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
                devSmartModeClassifierBlockState: m,
                devSmartModeClassifierDelayState: f
              }),
              resourceAccessor: r,
              name: i,
              mcpMetaToolOptions: a,
              validateMcpToolDescriptors: e.validateMcpToolDescriptors,
              getMcpToolsToolName: s,
              allowInteractiveMcpAuth: l,
              agentType: e.agentType,
              requestContext: e.requestContext,
              dynamicToolRegistry: R,
              isMcpToolBlocked: u,
              steerReleaseReadOnlyTools: !0 === e.featureFlags?.mcpSteerReleaseReadOnlyTools,
              ...uXe(e)
            })), k.push(XVe(r, {
              createReviewGate: sLe({
                smartModeClassifierMode: e.smartModeClassifierMode,
                smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
                devSmartModeClassifierBlockState: m,
                devSmartModeClassifierDelayState: f
              }),
              name: "FetchMcpResource",
              mcpMode: "meta_tool",
              agentType: e.agentType,
              requestContext: e.requestContext
            }));
          }
          e.switchModeToolConfig?.enabled && !v && k.push(OYe({
            targetModes: J0(e.stateHandler, e.switchModeToolConfig.targetModes)
          }));
          if (e.agentType === $X.BACKGROUND && e.backgroundAgentSource === zZ.BUGBOT_AUTOFIX && k.push(hUe(0, d)), e.enableComputerUse) {
            const t = e.computerUseApiCanvas ?? {
              width: 1280,
              height: 800
            };
            k.push(vQ({
              displayWidthPx: t.width,
              displayHeightPx: t.height,
              resourceAccessor: r,
              modelId: e.modelInfo?.modelName
            }));
          }
          return x = XZe(e, k, R), x;
        },
        SXe = e => {
          const t = e.getStaticTool("GET_MCP_TOOLS")?.name,
            r = e.getStaticTool("MCP")?.name;
          return void 0 !== t && void 0 !== r ? {
            getMcpTools: t,
            callMcpTool: r
          } : void 0;
        }