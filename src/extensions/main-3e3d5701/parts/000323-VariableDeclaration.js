const SRe = e => {
        if ("cursor" === e.modelInfo.vendor && gRe(e.modelInfo.promptVersion)) throw new Error("Tools for dsv3-1018 are handled in dsv31018ToolsGenerator");
        if (function (e) {
          return !0 === e.featureFlags?.glassMetaParentAgent && !0 === e.featureFlags?.useClientSideSubagent;
        }(e)) return pRe(e);
        const {
            resourceAccessor: t,
            fileOperationLockManager: r,
            stateHandler: n,
            formattingOptions: s,
            mcpTools: o,
            repositoryInfos: i,
            searchImplementation: a,
            mode: c,
            webSearch: l,
            generateImage: u
          } = e,
          d = e.promptVersion ?? e.modelInfo.promptVersion,
          p = !0 === e.featureFlags?.sharedTerminalEnvSetup && k1(e.backgroundAgentSource),
          m = Gfe(e.requestContext),
          h = zfe(e.requestContext),
          f = function (e) {
            return !0 === e.isCloudMetaAgentParent;
          }(e),
          g = f,
          y = e.subagentConfig?.permissionMode === CR.b$.READONLY,
          w = void 0 !== e.subagentConfig ? kV : void 0;
        if (!0 === e.featureFlags?.useMinimalHarness) {
          const r = [ETe(t, {
            createReviewGate: Lge({
              smartModeClassifierMode: e.smartModeClassifierMode,
              smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
              devSmartModeClassifierBlockState: m,
              devSmartModeClassifierDelayState: h
            }),
            fileOutputThresholdBytes: e.fileOutputThresholdBytes,
            enableTerminalFiles: e.enableTerminalFiles,
            sandboxEnabled: e.requestContext?.env?.sandboxEnabled ?? !1,
            terminalsFolder: e.requestContext?.env?.terminalsFolder,
            osVersion: e.requestContext?.env?.osVersion,
            enableCloseStdin: e.featureFlags?.closeStdin,
            disableTerminalOutputUiStreaming: wRe(e),
            enableBlockUntilMs: !0,
            defaultBlockUntilMs: e.defaultShellBlockUntilMs,
            parametersSchema: $Ie({
              version: d,
              sandboxEnabled: e.requestContext?.env?.sandboxEnabled ?? !1,
              enableBlockUntilMs: !0,
              defaultBlockUntilMs: e.defaultShellBlockUntilMs,
              strictArgParsing: e.strictArgParsing ?? !1,
              useMinimalHarness: !0,
              enableJobProgressNotifications: JQ(e.featureFlags, e.agentType)
            }),
            configTimeoutMs: e.terminalTimeoutMs,
            enableGithubTools: e.agentType !== TV.BACKGROUND,
            enablePrCreationForgeGuidance: !0 === e.featureFlags?.prCreationForgeGuidance,
            shellType: e.requestContext?.env?.shell,
            agentType: e.agentType,
            enableSandboxSharedBuildCache: e.featureFlags?.enableSandboxSharedBuildCache,
            sandboxNetworkInfo: fIe(e.requestContext?.env),
            commandClassifierService: e.commandClassifierService,
            requestContext: e.requestContext,
            useMinimalHarness: !0,
            enableTmuxGuidance: e.agentType === TV.BACKGROUND && (e.featureFlags?.cloudAgentTmuxShellGuidance || p),
            tmuxSharedSessionName: p ? j1 : void 0,
            tmuxSelfHostedMachine: !0 === e.featureFlags?.cloudAgentSelfHostedMachine,
            enableJobCompletionNotifications: MQ(e.featureFlags),
            enableJobProgressNotifications: JQ(e.featureFlags, e.agentType),
            includeCommandSubstitutionWarning: !0 === e.modelInfo.isGpt56,
            outputNotificationLimit: e.featureFlags?.outputNotificationLimit
          }, d), wEe(t, s, d, {
            enableLineNumbersArg: e.enableReadFileLineNumbersArg,
            enableNegativeOffset: e.featureFlags?.enableReadToolNegativeOffset,
            useExplicitOffsetLimitDescription: !0 === e.featureFlags?.enableReadFileExplicitOffsetLimitDescription,
            preferRedactedRead: OQ(e.requestContext),
            useMinimalHarness: !0
          })];
          r.push(SCe(l, d, {
            resourceAccessor: t,
            enableExecuteHookExec: e.enableExecuteHookExec,
            model: e.modelInfo.modelName,
            configuredSteps: e.requestContext?.hooksConfig?.configuredSteps,
            projectFolder: e.requestContext?.env?.projectFolder,
            osPlatform: e.requestContext?.env?.osVersion?.split(" ")[0],
            useMinimalHarness: !0,
            variant: e.webSearchToolVariant
          })), e.webFetchService && r.push(iCe(e.webFetchService, d, {
            createReviewGate: Kge({
              smartModeClassifierMode: e.smartModeClassifierMode,
              smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
              devSmartModeClassifierBlockState: m,
              devSmartModeClassifierDelayState: h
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
          })), yRe(e) && r.push(Sye(e.featureFlags?.cliReflectGeneralConfig)), !0 === e.featureFlags?.enablePiTools && function (e, t) {
            e.push(MAe(t), JAe(t), OAe(t), BAe(t), DAe(t), qAe(t), NAe(t));
          }(r, t), !0 === e.includeMiniSweAgentBashTool && r.push(kxe(t));
          const n = G0({
            mcpMetaToolOptions: e.requestContext?.mcpMetaToolOptions,
            mcpTools: e.mcpTools,
            mcpDirectMode: e.mcpDirectMode,
            mcpMetaToolFallback: e.featureFlags?.mcpMetaToolFallback,
            enableMcp: e.enableMcp,
            mcpFileSystemModeActive: !0 === e.requestContext?.mcpFileSystemOptions?.enabled
          });
          let o;
          if (!0 === n?.enabled) {
            const s = PQ(e);
            o = _Re(r, {
              mcpMetaToolOptions: n,
              resourceAccessor: t,
              projectDir: e.requestContext?.mcpFileSystemOptions?.workspaceProjectDir,
              allowInteractiveMcpAuth: s,
              agentType: e.agentType,
              requestContext: e.requestContext,
              smartModeClassifierMode: e.smartModeClassifierMode,
              smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
              devSmartModeClassifierBlockState: m,
              devSmartModeClassifierDelayState: h,
              useDynamicToolNamespaces: p2(e.featureFlags?.dynamicToolProfile),
              omitBuiltinToolNamesFromDescription: !0 === e.featureFlags?.deferUserInfoCatalogRerender,
              directToolRecoveryEnabled: !0 === e.featureFlags?.dynamicToolsDirectToolRecovery,
              steerReleaseReadOnlyTools: !0 === e.featureFlags?.mcpSteerReleaseReadOnlyTools,
              isMcpToolBlocked: w,
              ...vRe(e)
            });
          }
          const i = aRe(e, r, o);
          return g ? i.transformToolsInPlace(e => dRe(e)) : i;
        }
        const v = e.enableAiAttribution && e.aiAttribution ? e.aiAttribution : void 0,
          _ = void 0 !== v,
          b = e.enableComputerUse && "anthropic" === e.modelInfo.vendor,
          S = (k = (e => !0 === e.enableCloudTesting && e.agentType === TV.BACKGROUND)(e), x = e.featureFlags, k && !0 === x?.codexCloudToolFiltering);
        var k, x;
        const E = e.agentType !== TV.BACKGROUND,
          I = e.agentType === TV.BACKGROUND && e.backgroundAgentSource === WK._bo.GRAPHITE_CHAT_WEB,
          T = Boolean(e.requestContext?.env?.sandboxSupported) && (c === L.xyI.ASK || y);
        let C;
        const P = [ETe(t, {
          createReviewGate: Lge({
            smartModeClassifierMode: e.smartModeClassifierMode,
            smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
            devSmartModeClassifierBlockState: m,
            devSmartModeClassifierDelayState: h
          }),
          fileOutputThresholdBytes: e.fileOutputThresholdBytes,
          enableTerminalFiles: e.enableTerminalFiles,
          sandboxEnabled: !!T || (e.requestContext?.env?.sandboxEnabled ?? !1),
          terminalsFolder: e.requestContext?.env?.terminalsFolder,
          osVersion: e.requestContext?.env?.osVersion,
          isReadonly: (c === L.xyI.ASK || y || I) && (e.featureFlags?.enableReadonlyShell ?? !1),
          enableCloseStdin: e.featureFlags?.closeStdin,
          disableTerminalOutputUiStreaming: wRe(e),
          enableBlockUntilMs: !0,
          defaultBlockUntilMs: e.defaultShellBlockUntilMs,
          compactShellDescription: !0 === e.featureFlags?.compactShellDescription || "computerUse" === e.subagentConfig?.subagent_type?.type.case,
          parametersSchema: $Ie({
            version: d,
            sandboxEnabled: !!T || (e.requestContext?.env?.sandboxEnabled ?? !1),
            isReadonly: (c === L.xyI.ASK || y) && (e.featureFlags?.enableReadonlyShell ?? !1),
            enableBlockUntilMs: !0,
            defaultBlockUntilMs: e.defaultShellBlockUntilMs,
            strictArgParsing: e.strictArgParsing ?? !1,
            enableJobProgressNotifications: JQ(e.featureFlags, e.agentType)
          }),
          configTimeoutMs: e.terminalTimeoutMs,
          enableGithubTools: E,
          enablePrCreationForgeGuidance: !0 === e.featureFlags?.prCreationForgeGuidance,
          enableCoAuthoredByTrailer: (() => {
            const t = !0 === e.featureFlags?.enableCoAuthoredByTrailer,
              r = e.agentType === TV.CLI || e.agentType === TV.IDE,
              n = !!e.requestContext?.commitAttributionMessage;
            return t && r && n;
          })(),
          enablePRGeneratedByFooter: (() => {
            const t = !0 === e.featureFlags?.enableCoAuthoredByTrailer,
              r = e.agentType === TV.CLI || e.agentType === TV.IDE,
              n = !!e.requestContext?.prAttributionMessage;
            return t && r && n;
          })(),
          shellType: e.requestContext?.env?.shell,
          agentType: e.agentType,
          enableSandboxSharedBuildCache: e.featureFlags?.enableSandboxSharedBuildCache,
          subagentConfig: e.subagentConfig,
          sandboxNetworkInfo: fIe(e.requestContext?.env),
          commandClassifierService: e.commandClassifierService,
          requestContext: e.requestContext,
          enableTmuxGuidance: e.agentType === TV.BACKGROUND && (e.featureFlags?.cloudAgentTmuxShellGuidance || p),
          tmuxSharedSessionName: p ? j1 : void 0,
          tmuxSelfHostedMachine: !0 === e.featureFlags?.cloudAgentSelfHostedMachine,
          enableJobCompletionNotifications: MQ(e.featureFlags),
          enableJobProgressNotifications: JQ(e.featureFlags, e.agentType),
          includeCommandSubstitutionWarning: !0 === e.modelInfo.isGpt56,
          outputNotificationLimit: e.featureFlags?.outputNotificationLimit
        }, d), Tke(t, d)];
        if (!0 === e.includeMiniSweAgentBashTool && P.push(kxe(t)), yRe(e) && P.push(Sye(e.featureFlags?.cliReflectGeneralConfig)), !0 === e.featureFlags?.enableSetActiveBranch && (e.requestContext?.env?.workspacePaths.length ?? 0) <= 1 && P.push(iRe(0, n)), !0 === e.featureFlags?.cloudCoordinatorConnectScmEnabled ? P.push(tRe({
          projectCoordinator: !0
        })) : function (e) {
          return e.agentType === TV.IDE && !0 === e.featureFlags?.enableConnectScm && !0 !== e.featureFlags?.scmAlreadyConnected;
        }(e) && P.push(tRe()), IQ(e) && P.push(LEe(t)), TQ(n, e) && P.push(ZPe({
          replyTo: !0 === e.featureFlags?.projectSendMessageReplyTo,
          workerFileLinks: !0 === e.featureFlags?.projectCoordinatorWorkerFileLinks && !1 !== e.featureFlags.enableAgentChatLinks
        })), !0 === e.featureFlags?.interactivePrCodeTour && void 0 !== e.prCodeTourUpdateService && e.agentType === TV.BACKGROUND && void 0 === e.subagentConfig && (P.push(fke(e.prCodeTourUpdateService)), !0 === e.featureFlags.prCodeTourAgentWrites && P.push(oke(e.prCodeTourUpdateService))), !0 === e.featureFlags?.enableGoalTools && void 0 === e.subagentConfig && !I) {
          const {
            createGoalTool: t,
            updateGoalTool: r
          } = qke(n, {
            agentSessionId: e.agentSessionId
          });
          P.push(t, r);
        }
        e.featureFlags?.enableCiInvestigatorSubagent && (e.agentType === TV.BACKGROUND || e.agentType === TV.IDE) && function (e) {
          return void 0 !== e.subagentConfig && B6(e.subagentConfig.subagent_type) === n6;
        }(e) && P.push(OEe()), !1 !== e.enableGrepTool && P.push(cxe(t, d, {
          boostSemanticSearch: e.featureFlags?.boostSemanticSearch,
          semanticSearchReminderMinPatterns: e.featureFlags?.semanticSearchReminderMinPatterns,
          enableBroadGlobGuard: e.featureFlags?.enableGrepBroadGlobGuard
        }));
        const A = !0 === e.featureFlags?.longRunningJobs,
          R = !0 === e.featureFlags?.useClientSideSubagent && !0 !== e.taskToolProps?.requireServerSideSubagent,
          M = !1 !== e.featureFlags?.enableAwaitForSubagents,
          J = P.some(e => "SHELL" === e.toolIdentifier || "TASK" === e.toolIdentifier);
        A && !gRe(d) && J && P.push(wwe(t, {
          terminalsFolder: e.requestContext?.env?.terminalsFolder,
          agentTranscriptsFolder: e.agentType === TV.BACKGROUND ? void 0 : e.requestContext?.env?.agentTranscriptsFolder,
          defaultModelId: e.modelInfo.modelName,
          enableAwaitTerminalPathCompat: "cursor-0226" === e.modelInfo.promptVersion,
          enableSubagentAwaiting: R,
          enableAwaitForSubagents: M,
          fixClaudeSubagentAwait: !0 === e.featureFlags?.fixClaudeSubagentAwait,
          enableBoundedSubagentAwait: R && !0 === e.featureFlags?.enableBoundedSubagentAwait,
          promptCacheTTLMs: e.estimatedCacheTTLMs,
          enableJobCompletionNotifications: MQ(e.featureFlags)
        }, d)), P.push(wEe(t, s, d, {
          enableLineNumbersArg: e.enableReadFileLineNumbersArg,
          enableNegativeOffset: e.featureFlags?.enableReadToolNegativeOffset,
          useExplicitOffsetLimitDescription: !0 === e.featureFlags?.enableReadFileExplicitOffsetLimitDescription,
          preferRedactedRead: OQ(e.requestContext),
          fileOperationLockManager: r
        })), I || (P.push(w_e(t, r, n, d)), P.push(...bRe({
          ...e,
          promptVersion: d
        })));
        const O = (e.featureFlags?.enableGrindSwarmSubagent ?? !1) && fRe(e.modelInfo),
          B = e.featureFlags?.enableBrowserSubagentGating ?? !1;
        O && "custom" === e.subagentConfig?.subagent_type?.type.case && ("coordinator-agent" === e.subagentConfig.subagent_type.type.value.name || "worker-agent" === e.subagentConfig.subagent_type.type.value.name) || P.push(zTe(t, n, d));
        if (e.agentType === TV.BACKGROUND && e.backgroundAgentSource === WK._bo.BUGBOT_AUTOFIX && P.push(cye(0, d)), RQ(e.enableReadLints, e.requestContext) && P.push(IEe(t, d)), !0 === e.enableSendToUser && P.push(Vz("SEND_TO_USER", {
          name: "SendToUser",
          descriptionGenerator: () => "Display a message directly to the user. Use this for progress updates, partial results, or content the user must see exactly as written before the task finishes.",
          parameters: nAe,
          execute: iW(nAe, async (e, t, r, n) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const o = tAe(s, (0, Ju.VI)(e.withName("SendToUserExecute")), !1),
                i = new pB.qI({
                  message: r.message
                }),
                a = new pB.fC({
                  args: i,
                  result: void 0
                });
              return t.executeToolCall(o.ctx, sAe(a), n.toolCallId, async e => new pB.Gg({
                result: {
                  case: "success",
                  value: new pB.__()
                }
              }), e => sAe(new pB.fC({
                ...a,
                result: e
              })));
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              rAe(s);
            }
          }, sAe(new pB.fC())),
          render: async (e, t, r) => {
            switch (t.result.case) {
              case "error":
                return sc(`Error: ${t.result.value.error}`);
              case "success":
              case void 0:
                return sc("ok");
              default:
                {
                  const e = t.result;
                  throw new Error(`Unhandled result case: ${String(e)}`);
                }
            }
          },
          serializeError: e => sAe(new pB.fC({
            result: new pB.Gg({
              result: {
                case: "error",
                value: new pB.zB({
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
          P.push(uIe(t, a, d, void 0, r, {
            preferRedactedRead: OQ(e.requestContext)
          }));
        }
        if (EQ(e.enableWebSearch, e.requestContext)) {
          const r = BQ(e.stateHandler, e.requestContext);
          P.push(SCe(l, d, {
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
        if (AQ({
          webFetchAvailable: e.webFetchAvailable,
          webFetchEnabledByUser: e.requestContext?.webFetchEnabled ?? !0
        }) && e.webFetchService && P.push(iCe(e.webFetchService, d, {
          createReviewGate: Kge({
            smartModeClassifierMode: e.smartModeClassifierMode,
            smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
            devSmartModeClassifierBlockState: m,
            devSmartModeClassifierDelayState: h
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
          const r = e.imageGenerationConcurrencyLimiter ?? Ibe(2);
          P.push(Qbe(t, u, d, e.requestContext, r, c === L.xyI.ASK || y, e.generateImageSuspiciousKeywords, e.isGenerateImageModelRestricted));
        }
        if (void 0 !== e.generateVideo && P.push(ySe({
          ...e.generateVideo,
          resourceAccessor: t,
          promptVersion: d,
          requestContext: e.requestContext,
          isReadonly: c === L.xyI.ASK || y
        })), void 0 !== e.xSearch && (e.requestContext?.webSearchEnabled ?? 1) && P.push(DCe(e.xSearch, d, {
          resourceAccessor: t,
          enableExecuteHookExec: e.enableExecuteHookExec,
          model: e.modelInfo.modelName,
          configuredSteps: e.requestContext?.hooksConfig?.configuredSteps
        })), _) {
          const r = {
            projectFolder: e.requestContext?.env?.projectFolder,
            osPlatform: e.requestContext?.env?.osVersion?.split(" ")[0],
            resourceAccessor: t
          };
          P.push(((e, t, r) => Ewe(e, t ?? "latest", r))(v, d, r));
        }
        e.enableRecordScreen && P.push(yye(t, d)), e.enableReplaceEnv && P.push(Pye(0, d)), e.enableSetupVmEnvironment && P.push(Jye(0, d, {
          enableDockerfileContents: e.enableReplaceEnv
        })), e.enableAskQuestionTool && P.push(Qae(0, {
          name: e.askQuestionToolName,
          modelInfo: e.modelInfo,
          useAntiAskQuestionDescription: !0 === e.featureFlags?.enableAntiAskQuestionToolDescription,
          autoRejectFirstAskQuestion: e.autoRejectFirstAskQuestion,
          getDynamicTools: () => C?.getDynamicTools() ?? []
        })), c === L.xyI.PLAN && P.push(d_e(t, n, d, e.enableAskQuestionTool, {
          planModePromptCitation: e.featureFlags?.planModePromptCitation,
          enableCodeLineage: _,
          useNewPlanModePrompts: e.featureFlags?.useNewPlanModePrompts,
          requestContext: e.requestContext,
          askQuestionToolName: e.askQuestionToolName
        }));
        const D = e.featureFlags?.enableExploreSubagent ?? !1,
          q = e.featureFlags?.enablePastConversationExplorerSubagent ?? !1,
          N = _,
          F = e.featureFlags?.enableDebugSubagent ?? !1;
        let U = !1;
        const $ = e.taskToolProps,
          j = e.requestContext?.customSubagents ?? [],
          G = $ ? $.normalizeCustomSubagents(j) : j;
        if ($) {
          const r = Ype($.subagentModelForcePolicy, $.forceModelId, $.isModelBlocked),
            n = Kpe($.subagentModelForcePolicy, $.forceModelId);
          if (!r && !n && function (e, t) {
            return !(!0 === e.featureFlags?.cloudCoordinatorToolsEnabled && !0 !== e.featureFlags?.cloudCoordinatorTaskEnabled || e.featureFlags?.enableSubagentTaskDepthLimit && void 0 !== e.loggingContext && !np(e.loggingContext) && (cRe.info(e.loggingContext, "xcxc Task tool omitted for nested subagent depth limit", {
              toolset: t,
              requestId: yd(e.loggingContext),
              parentRequestId: wd(e.loggingContext),
              rootParentRequestId: vd(e.loggingContext)
            }), 1));
          }(e, "default")) {
            const r = e.featureFlags?.enableCiInvestigatorSubagent ?? !1,
              n = e.featureFlags?.enableBugbotSubagent ?? !1,
              s = e.featureFlags?.enableReviewAgentNaturalLanguageDescription ?? !1,
              o = e.featureFlags?.enableProactiveBugbotReviewSubagent ?? !1,
              i = e.featureFlags?.enableSecurityReviewSubagent ?? !1,
              a = e.featureFlags?.enableFsdSubagent ?? !1,
              c = ($.enableGrindSwarmSubagent ?? !1) && fRe(e.modelInfo),
              l = $.enableBrowserSubagent ?? !1,
              u = U6({
                customSubagents: G,
                enableNestedSubagents: hRe(e.featureFlags, $.requireServerSideSubagent),
                includeComputerUseSubagent: e.enableComputerUseSubagent ?? !1,
                includeWatchVideoSubagent: F6({
                  agentType: e.agentType,
                  backgroundAgentSource: e.backgroundAgentSource,
                  featureFlags: e.featureFlags
                }),
                includeExploreSubagent: D,
                includeShellSubagent: $.enableShellSubagent,
                includeDebugSubagent: F,
                includeBrowserUseSubagent: mRe(e, {
                  enableBrowserSubagentGating: B,
                  includeBrowserUseSubagent: l
                }),
                includeVmSetupHelperSubagent: e.enableSetupVmEnvironment ?? !1,
                includePastConversationExplorerSubagent: q,
                includeCursorBlameLearningSubagent: N,
                computerUseSubagentOverrides: e.computerUseSubagentOverrides,
                includeGrindSwarmSubagent: c,
                includeCursorGuideSubagent: !0,
                includeCiInvestigatorSubagent: r,
                includeBugbotSubagent: n,
                bugbotSupportsNaturalLanguage: s,
                bugbotEnableProactiveReview: o,
                bugbotModelOverride: $.bugbotModelOverride,
                includeSecurityReviewSubagent: i,
                includeFsdSubagent: a,
                restrictToCoordinatorKeepList: !0 === e.featureFlags?.cloudCoordinatorToolsEnabled,
                subagentModelOverrides: $.subagentModelOverrides
              });
            U = u.some(e => "computerUse" === e.subagent_type.type.case);
            const d = e.requestContext?.env?.sandboxEnabled ?? !1;
            P.push(phe(t, $.getTaskToolConfig, e.modelInfo, e.stateHandler, u, {
              parentRequestedModelName: $.parentRequestedModelName,
              parentModelParameters: $.parentModelParameters,
              parentMaxMode: $.parentMaxMode,
              isModelBlocked: $.isModelBlocked,
              isModelValid: $.isModelValid,
              requiresMaxMode: $.requiresMaxMode,
              forceModelId: $.forceModelId,
              compareModelCosts: $.compareModelCosts,
              subagentModelForcePolicy: $.subagentModelForcePolicy,
              requireServerSideSubagent: $.requireServerSideSubagent,
              readonlyShellEnabled: d,
              allowCustomModelId: void 0 !== e.synthesis,
              includeExploreSubagent: D,
              enableExecuteHookExec: e.enableExecuteHookExec,
              subagentModels: $.subagentModels,
              subagentModelsInUserInfo: !0 === $.subagentModelsInUserInfo,
              subagentInheritGuidance: $.subagentInheritGuidance ?? !0 === $.subagentModelsInUserInfo,
              compactSubagentModelCatalog: !0 === $.compactSubagentModelCatalog,
              catalogUpdatesOnUserTurns: !0 === e.featureFlags?.deferUserInfoCatalogRerender,
              subagentCredentials: $.subagentCredentials,
              attachedMediaUrlProvider: $.attachedMediaUrlProvider,
              geminiVideoAttachedMediaUrlProvider: $.geminiVideoAttachedMediaUrlProvider,
              inlineVideoMaxBytes: FH({
                featureFlags: e.featureFlags
              }),
              signedUrlVideoMaxBytes: UH({
                featureFlags: e.featureFlags
              }),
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
              subagentExperimentGroup: $.subagentExperimentGroup
            }));
          }
        }
        const z = U && !b,
          W = b,
          H = f1(e, e.modelInfo.modelName);
        let K = e.requestContext?.mcpFileSystemOptions;
        if (void 0 !== K && (z || W)) {
          const e = z ? K.mcpDescriptors.filter(e => !DG.rFE.has(e.serverIdentifier)) : K.mcpDescriptors.filter(e => e.serverIdentifier !== DG.acw);
          K = new Lx.Is({
            enabled: K.enabled,
            workspaceProjectDir: K.workspaceProjectDir,
            mcpDescriptors: e
          });
        }
        const V = z ? o.filter(e => !DG.rFE.has(e.providerIdentifier)) : W ? o.filter(e => e.providerIdentifier !== DG.acw) : o,
          Y = G0({
            mcpMetaToolOptions: e.requestContext?.mcpMetaToolOptions,
            mcpTools: V,
            mcpDirectMode: e.mcpDirectMode,
            mcpMetaToolFallback: e.featureFlags?.mcpMetaToolFallback,
            enableMcp: e.enableMcp,
            mcpFileSystemModeActive: !0 === K?.enabled
          }),
          Q = PQ(e),
          X = !0 === e.featureFlags?.dropCustomPromptContext;
        let Z;
        if (X || !0 !== Y?.enabled) {
          if (!X && K?.enabled) K.mcpDescriptors.length > 0 && (P.push(d1({
            createReviewGate: _ge({
              smartModeClassifierMode: e.smartModeClassifierMode,
              smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
              devSmartModeClassifierBlockState: m,
              devSmartModeClassifierDelayState: h
            }),
            resourceAccessor: t,
            mcpFileSystemOptions: K,
            allowInteractiveMcpAuth: Q,
            agentType: e.agentType,
            requestContext: e.requestContext,
            isMcpToolBlocked: w,
            steerReleaseReadOnlyTools: !0 === e.featureFlags?.mcpSteerReleaseReadOnlyTools,
            ...vRe(e)
          })), P.push(ePe(t, {
            createReviewGate: ege({
              smartModeClassifierMode: e.smartModeClassifierMode,
              smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
              devSmartModeClassifierBlockState: m,
              devSmartModeClassifierDelayState: h
            }),
            name: "FetchMcpResource",
            mcpMode: "file_system",
            agentType: e.agentType,
            requestContext: e.requestContext
          })));else if (!X && e.enableMcp) {
            const r = V.filter(e => !0 !== w?.({
                serverIdentifier: e.providerIdentifier,
                toolName: e.toolName
              })),
              {
                tools: n
              } = KCe(r, e.maxDirectMcpTools, e.loggingContext);
            for (const r of n) P.push(Z0(t, r, {
              convertTupleSchemaToDraft2020_12: H,
              ...vRe(e),
              configuredSteps: e.requestContext?.hooksConfig?.configuredSteps
            }));
            P.push(sPe(t)), P.push(ePe(t, {
              createReviewGate: ege({
                smartModeClassifierMode: e.smartModeClassifierMode,
                smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
                devSmartModeClassifierBlockState: m,
                devSmartModeClassifierDelayState: h
              }),
              agentType: e.agentType,
              requestContext: e.requestContext
            }));
          }
        } else Z = _Re(P, {
          mcpMetaToolOptions: Y,
          resourceAccessor: t,
          projectDir: K?.workspaceProjectDir,
          allowInteractiveMcpAuth: Q,
          agentType: e.agentType,
          requestContext: e.requestContext,
          smartModeClassifierMode: e.smartModeClassifierMode,
          smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
          devSmartModeClassifierBlockState: m,
          devSmartModeClassifierDelayState: h,
          useDynamicToolNamespaces: p2(e.featureFlags?.dynamicToolProfile),
          omitBuiltinToolNamesFromDescription: !0 === e.featureFlags?.deferUserInfoCatalogRerender,
          directToolRecoveryEnabled: !0 === e.featureFlags?.dynamicToolsDirectToolRecovery,
          steerReleaseReadOnlyTools: !0 === e.featureFlags?.mcpSteerReleaseReadOnlyTools,
          isMcpToolBlocked: w,
          ...vRe(e)
        });
        if (e.switchModeToolConfig?.enabled && P.push(OTe({
          targetModes: CQ(e.stateHandler, e.switchModeToolConfig.targetModes)
        })), b) {
          const r = e.computerUseApiCanvas ?? {
            width: 1280,
            height: 800
          };
          P.push(iY({
            displayWidthPx: r.width,
            displayHeightPx: r.height,
            resourceAccessor: t,
            modelId: e.modelInfo.modelName
          }));
        }
        const ee = aRe(e, P, Z);
        C = ee;
        const te = g ? ee.transformToolsInPlace(e => dRe(e)) : ee;
        return S ? (e => e.transformToolsInPlace(v5))(te) : te;
      };
      const kRe = {
        anonymous: "Composer",
        auto: "Composer",
        composer: "Composer",
        grok: "Grok",
        "grok-4.5": "Cursor Grok 4.5",
        "grok-4.6": "Cursor Grok 4.6",
        "grok-4.7": "Grok 4.7"
      };