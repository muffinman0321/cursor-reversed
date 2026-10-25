const hXe = e => {
        if ("cursor" === e.modelInfo.vendor && aXe(e.modelInfo.promptVersion)) throw new Error("Tools for dsv3-1018 are handled in dsv31018ToolsGenerator");
        if (function (e) {
          return !0 === e.featureFlags?.glassMetaParentAgent && !0 === e.featureFlags?.useClientSideSubagent;
        }(e)) return nXe(e);
        const {
            resourceAccessor: t,
            fileOperationLockManager: r,
            stateHandler: n,
            formattingOptions: o,
            mcpTools: s,
            repositoryInfos: i,
            searchImplementation: a,
            mode: l,
            webSearch: c,
            generateImage: u
          } = e,
          d = e.promptVersion ?? e.modelInfo.promptVersion,
          p = !0 === e.featureFlags?.sharedTerminalEnvSetup && B5(e.backgroundAgentSource),
          h = VFe(e.requestContext),
          m = KFe(e.requestContext),
          f = function (e) {
            return !0 === e.isCloudMetaAgentParent;
          }(e),
          g = f,
          y = e.subagentConfig?.permissionMode === q.b$.READONLY,
          v = void 0 !== e.subagentConfig ? FX : void 0;
        if (!0 === e.featureFlags?.useMinimalHarness) {
          const r = [kYe(t, {
            createReviewGate: WLe({
              smartModeClassifierMode: e.smartModeClassifierMode,
              smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
              devSmartModeClassifierBlockState: h,
              devSmartModeClassifierDelayState: m
            }),
            fileOutputThresholdBytes: e.fileOutputThresholdBytes,
            enableTerminalFiles: e.enableTerminalFiles,
            sandboxEnabled: e.requestContext?.env?.sandboxEnabled ?? !1,
            terminalsFolder: e.requestContext?.env?.terminalsFolder,
            osVersion: e.requestContext?.env?.osVersion,
            enableCloseStdin: e.featureFlags?.closeStdin,
            disableTerminalOutputUiStreaming: cXe(e),
            enableBlockUntilMs: !0,
            defaultBlockUntilMs: e.defaultShellBlockUntilMs,
            parametersSchema: JGe({
              version: d,
              sandboxEnabled: e.requestContext?.env?.sandboxEnabled ?? !1,
              enableBlockUntilMs: !0,
              defaultBlockUntilMs: e.defaultShellBlockUntilMs,
              strictArgParsing: e.strictArgParsing ?? !1,
              useMinimalHarness: !0,
              enableJobProgressNotifications: Y0(e.featureFlags, e.agentType)
            }),
            configTimeoutMs: e.terminalTimeoutMs,
            enableGithubTools: e.agentType !== $X.BACKGROUND,
            enablePrCreationForgeGuidance: !0 === e.featureFlags?.prCreationForgeGuidance,
            shellType: e.requestContext?.env?.shell,
            agentType: e.agentType,
            enableSandboxSharedBuildCache: e.featureFlags?.enableSandboxSharedBuildCache,
            sandboxNetworkInfo: gGe(e.requestContext?.env),
            commandClassifierService: e.commandClassifierService,
            requestContext: e.requestContext,
            useMinimalHarness: !0,
            enableTmuxGuidance: e.agentType === $X.BACKGROUND && (e.featureFlags?.cloudAgentTmuxShellGuidance || p),
            tmuxSharedSessionName: p ? s6 : void 0,
            tmuxSelfHostedMachine: !0 === e.featureFlags?.cloudAgentSelfHostedMachine,
            enableJobCompletionNotifications: G0(e.featureFlags),
            enableJobProgressNotifications: Y0(e.featureFlags, e.agentType),
            includeCommandSubstitutionWarning: !0 === e.modelInfo.isGpt56,
            outputNotificationLimit: e.featureFlags?.outputNotificationLimit
          }, d), wWe(t, o, d, {
            enableLineNumbersArg: e.enableReadFileLineNumbersArg,
            enableNegativeOffset: e.featureFlags?.enableReadToolNegativeOffset,
            useExplicitOffsetLimitDescription: !0 === e.featureFlags?.enableReadFileExplicitOffsetLimitDescription,
            preferRedactedRead: V0(e.requestContext),
            useMinimalHarness: !0
          })];
          r.push(bVe(c, d, {
            resourceAccessor: t,
            enableExecuteHookExec: e.enableExecuteHookExec,
            model: e.modelInfo.modelName,
            configuredSteps: e.requestContext?.hooksConfig?.configuredSteps,
            projectFolder: e.requestContext?.env?.projectFolder,
            osPlatform: e.requestContext?.env?.osVersion?.split(" ")[0],
            useMinimalHarness: !0,
            variant: e.webSearchToolVariant
          })), e.webFetchService && r.push(oVe(e.webFetchService, d, {
            createReviewGate: QLe({
              smartModeClassifierMode: e.smartModeClassifierMode,
              smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
              devSmartModeClassifierBlockState: h,
              devSmartModeClassifierDelayState: m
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
          })), lXe(e) && r.push(CUe(e.featureFlags?.cliReflectGeneralConfig)), !0 === e.featureFlags?.enablePiTools && function (e, t) {
            e.push(xZe(t), kZe(t), TZe(t), EZe(t), CZe(t), IZe(t), AZe(t));
          }(r, t), !0 === e.includeMiniSweAgentBashTool && r.push(xHe(t));
          const n = i5({
            mcpMetaToolOptions: e.requestContext?.mcpMetaToolOptions,
            mcpTools: e.mcpTools,
            mcpDirectMode: e.mcpDirectMode,
            mcpMetaToolFallback: e.featureFlags?.mcpMetaToolFallback,
            enableMcp: e.enableMcp,
            mcpFileSystemModeActive: !0 === e.requestContext?.mcpFileSystemOptions?.enabled
          });
          let s;
          if (!0 === n?.enabled) {
            const o = z0(e);
            s = dXe(r, {
              mcpMetaToolOptions: n,
              resourceAccessor: t,
              projectDir: e.requestContext?.mcpFileSystemOptions?.workspaceProjectDir,
              allowInteractiveMcpAuth: o,
              agentType: e.agentType,
              requestContext: e.requestContext,
              smartModeClassifierMode: e.smartModeClassifierMode,
              smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
              devSmartModeClassifierBlockState: h,
              devSmartModeClassifierDelayState: m,
              useDynamicToolNamespaces: Pme(e.featureFlags?.dynamicToolProfile),
              omitBuiltinToolNamesFromDescription: !0 === e.featureFlags?.deferUserInfoCatalogRerender,
              directToolRecoveryEnabled: !0 === e.featureFlags?.dynamicToolsDirectToolRecovery,
              steerReleaseReadOnlyTools: !0 === e.featureFlags?.mcpSteerReleaseReadOnlyTools,
              isMcpToolBlocked: v,
              ...uXe(e)
            });
          }
          const i = XZe(e, r, s);
          return g ? i.transformToolsInPlace(e => rXe(e)) : i;
        }
        const w = e.enableAiAttribution && e.aiAttribution ? e.aiAttribution : void 0,
          b = void 0 !== w,
          _ = e.enableComputerUse && "anthropic" === e.modelInfo.vendor,
          S = (x = (e => !0 === e.enableCloudTesting && e.agentType === $X.BACKGROUND)(e), k = e.featureFlags, x && !0 === k?.codexCloudToolFiltering);
        var x, k;
        const T = e.agentType !== $X.BACKGROUND,
          E = e.agentType === $X.BACKGROUND && e.backgroundAgentSource === zZ.GRAPHITE_CHAT_WEB,
          C = Boolean(e.requestContext?.env?.sandboxSupported) && (l === X.xyI.ASK || y);
        let I;
        const A = [kYe(t, {
          createReviewGate: WLe({
            smartModeClassifierMode: e.smartModeClassifierMode,
            smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
            devSmartModeClassifierBlockState: h,
            devSmartModeClassifierDelayState: m
          }),
          fileOutputThresholdBytes: e.fileOutputThresholdBytes,
          enableTerminalFiles: e.enableTerminalFiles,
          sandboxEnabled: !!C || (e.requestContext?.env?.sandboxEnabled ?? !1),
          terminalsFolder: e.requestContext?.env?.terminalsFolder,
          osVersion: e.requestContext?.env?.osVersion,
          isReadonly: (l === X.xyI.ASK || y || E) && (e.featureFlags?.enableReadonlyShell ?? !1),
          enableCloseStdin: e.featureFlags?.closeStdin,
          disableTerminalOutputUiStreaming: cXe(e),
          enableBlockUntilMs: !0,
          defaultBlockUntilMs: e.defaultShellBlockUntilMs,
          compactShellDescription: !0 === e.featureFlags?.compactShellDescription || "computerUse" === e.subagentConfig?.subagent_type?.type.case,
          parametersSchema: JGe({
            version: d,
            sandboxEnabled: !!C || (e.requestContext?.env?.sandboxEnabled ?? !1),
            isReadonly: (l === X.xyI.ASK || y) && (e.featureFlags?.enableReadonlyShell ?? !1),
            enableBlockUntilMs: !0,
            defaultBlockUntilMs: e.defaultShellBlockUntilMs,
            strictArgParsing: e.strictArgParsing ?? !1,
            enableJobProgressNotifications: Y0(e.featureFlags, e.agentType)
          }),
          configTimeoutMs: e.terminalTimeoutMs,
          enableGithubTools: T,
          enablePrCreationForgeGuidance: !0 === e.featureFlags?.prCreationForgeGuidance,
          enableCoAuthoredByTrailer: (() => {
            const t = !0 === e.featureFlags?.enableCoAuthoredByTrailer,
              r = e.agentType === $X.CLI || e.agentType === $X.IDE,
              n = !!e.requestContext?.commitAttributionMessage;
            return t && r && n;
          })(),
          enablePRGeneratedByFooter: (() => {
            const t = !0 === e.featureFlags?.enableCoAuthoredByTrailer,
              r = e.agentType === $X.CLI || e.agentType === $X.IDE,
              n = !!e.requestContext?.prAttributionMessage;
            return t && r && n;
          })(),
          shellType: e.requestContext?.env?.shell,
          agentType: e.agentType,
          enableSandboxSharedBuildCache: e.featureFlags?.enableSandboxSharedBuildCache,
          subagentConfig: e.subagentConfig,
          sandboxNetworkInfo: gGe(e.requestContext?.env),
          commandClassifierService: e.commandClassifierService,
          requestContext: e.requestContext,
          enableTmuxGuidance: e.agentType === $X.BACKGROUND && (e.featureFlags?.cloudAgentTmuxShellGuidance || p),
          tmuxSharedSessionName: p ? s6 : void 0,
          tmuxSelfHostedMachine: !0 === e.featureFlags?.cloudAgentSelfHostedMachine,
          enableJobCompletionNotifications: G0(e.featureFlags),
          enableJobProgressNotifications: Y0(e.featureFlags, e.agentType),
          includeCommandSubstitutionWarning: !0 === e.modelInfo.isGpt56,
          outputNotificationLimit: e.featureFlags?.outputNotificationLimit
        }, d), Ize(t, d)];
        if (!0 === e.includeMiniSweAgentBashTool && A.push(xHe(t)), lXe(e) && A.push(CUe(e.featureFlags?.cliReflectGeneralConfig)), !0 === e.featureFlags?.enableSetActiveBranch && (e.requestContext?.env?.workspacePaths.length ?? 0) <= 1 && A.push(ZZe(0, n)), !0 === e.featureFlags?.cloudCoordinatorConnectScmEnabled ? A.push(WZe({
          projectCoordinator: !0
        })) : function (e) {
          return e.agentType === $X.IDE && !0 === e.featureFlags?.enableConnectScm && !0 !== e.featureFlags?.scmAlreadyConnected;
        }(e) && A.push(WZe()), q0(e) && A.push(jWe(t)), j0(n, e) && A.push(ZKe({
          replyTo: !0 === e.featureFlags?.projectSendMessageReplyTo,
          workerFileLinks: !0 === e.featureFlags?.projectCoordinatorWorkerFileLinks && !1 !== e.featureFlags.enableAgentChatLinks
        })), !0 === e.featureFlags?.interactivePrCodeTour && void 0 !== e.prCodeTourUpdateService && e.agentType === $X.BACKGROUND && void 0 === e.subagentConfig && (A.push(gze(e.prCodeTourUpdateService)), !0 === e.featureFlags.prCodeTourAgentWrites && A.push(ize(e.prCodeTourUpdateService))), !0 === e.featureFlags?.enableGoalTools && void 0 === e.subagentConfig && !E) {
          const {
            createGoalTool: t,
            updateGoalTool: r
          } = Uze(n, {
            agentSessionId: e.agentSessionId
          });
          A.push(t, r);
        }
        e.featureFlags?.enableCiInvestigatorSubagent && (e.agentType === $X.BACKGROUND || e.agentType === $X.IDE) && function (e) {
          return void 0 !== e.subagentConfig && Qye(e.subagentConfig.subagent_type) === _ye;
        }(e) && A.push(NWe()), !1 !== e.enableGrepTool && A.push(cHe(t, d, {
          boostSemanticSearch: e.featureFlags?.boostSemanticSearch,
          semanticSearchReminderMinPatterns: e.featureFlags?.semanticSearchReminderMinPatterns,
          enableBroadGlobGuard: e.featureFlags?.enableGrepBroadGlobGuard
        }));
        const P = !0 === e.featureFlags?.longRunningJobs,
          M = !0 === e.featureFlags?.useClientSideSubagent && !0 !== e.taskToolProps?.requireServerSideSubagent,
          R = !1 !== e.featureFlags?.enableAwaitForSubagents,
          O = A.some(e => "SHELL" === e.toolIdentifier || "TASK" === e.toolIdentifier);
        P && !aXe(d) && O && A.push(SBe(t, {
          terminalsFolder: e.requestContext?.env?.terminalsFolder,
          agentTranscriptsFolder: e.agentType === $X.BACKGROUND ? void 0 : e.requestContext?.env?.agentTranscriptsFolder,
          defaultModelId: e.modelInfo.modelName,
          enableAwaitTerminalPathCompat: "cursor-0226" === e.modelInfo.promptVersion,
          enableSubagentAwaiting: M,
          enableAwaitForSubagents: R,
          fixClaudeSubagentAwait: !0 === e.featureFlags?.fixClaudeSubagentAwait,
          enableBoundedSubagentAwait: M && !0 === e.featureFlags?.enableBoundedSubagentAwait,
          promptCacheTTLMs: e.estimatedCacheTTLMs,
          enableJobCompletionNotifications: G0(e.featureFlags)
        }, d)), A.push(wWe(t, o, d, {
          enableLineNumbersArg: e.enableReadFileLineNumbersArg,
          enableNegativeOffset: e.featureFlags?.enableReadToolNegativeOffset,
          useExplicitOffsetLimitDescription: !0 === e.featureFlags?.enableReadFileExplicitOffsetLimitDescription,
          preferRedactedRead: V0(e.requestContext),
          fileOperationLockManager: r
        })), E || (A.push(wqe(t, r, n, d)), A.push(...pXe({
          ...e,
          promptVersion: d
        })));
        const D = (e.featureFlags?.enableGrindSwarmSubagent ?? !1) && iXe(e.modelInfo),
          N = e.featureFlags?.enableBrowserSubagentGating ?? !1;
        D && "custom" === e.subagentConfig?.subagent_type?.type.case && ("coordinator-agent" === e.subagentConfig.subagent_type.type.value.name || "worker-agent" === e.subagentConfig.subagent_type.type.value.name) || A.push(zYe(t, n, d));
        if (e.agentType === $X.BACKGROUND && e.backgroundAgentSource === zZ.BUGBOT_AUTOFIX && A.push(hUe(0, d)), W0(e.enableReadLints, e.requestContext) && A.push(CWe(t, d)), !0 === e.enableSendToUser && A.push(OY("SEND_TO_USER", {
          name: "SendToUser",
          descriptionGenerator: () => "Display a message directly to the user. Use this for progress updates, partial results, or content the user must see exactly as written before the task finishes.",
          parameters: tZe,
          execute: zY(tZe, async (e, t, r, n) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const s = QKe(o, (0, ph.VI)(e.withName("SendToUserExecute")), !1),
                i = new FL.qI({
                  message: r.message
                }),
                a = new FL.fC({
                  args: i,
                  result: void 0
                });
              return t.executeToolCall(s.ctx, rZe(a), n.toolCallId, async e => new FL.Gg({
                result: {
                  case: "success",
                  value: new FL.__()
                }
              }), e => rZe(new FL.fC({
                ...a,
                result: e
              })));
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              eZe(o);
            }
          }, rZe(new FL.fC())),
          render: async (e, t, r) => {
            switch (t.result.case) {
              case "error":
                return $c(`Error: ${t.result.value.error}`);
              case "success":
              case void 0:
                return $c("ok");
              default:
                {
                  const e = t.result;
                  throw new Error(`Unhandled result case: ${String(e)}`);
                }
            }
          },
          serializeError: e => rZe(new FL.fC({
            result: new FL.Gg({
              result: {
                case: "error",
                value: new FL.zB({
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
          A.push(dGe(t, a, d, void 0, r, {
            preferRedactedRead: V0(e.requestContext)
          }));
        }
        if ($0(e.enableWebSearch, e.requestContext)) {
          const r = K0(e.stateHandler, e.requestContext);
          A.push(bVe(c, d, {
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
        if (H0({
          webFetchAvailable: e.webFetchAvailable,
          webFetchEnabledByUser: e.requestContext?.webFetchEnabled ?? !0
        }) && e.webFetchService && A.push(oVe(e.webFetchService, d, {
          createReviewGate: QLe({
            smartModeClassifierMode: e.smartModeClassifierMode,
            smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
            devSmartModeClassifierBlockState: h,
            devSmartModeClassifierDelayState: m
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
          const r = e.imageGenerationConcurrencyLimiter ?? Cje(2);
          A.push(Xje(t, u, d, e.requestContext, r, l === X.xyI.ASK || y, e.generateImageSuspiciousKeywords, e.isGenerateImageModelRestricted));
        }
        if (void 0 !== e.generateVideo && A.push(vJe({
          ...e.generateVideo,
          resourceAccessor: t,
          promptVersion: d,
          requestContext: e.requestContext,
          isReadonly: l === X.xyI.ASK || y
        })), void 0 !== e.xSearch && (e.requestContext?.webSearchEnabled ?? 1) && A.push(DVe(e.xSearch, d, {
          resourceAccessor: t,
          enableExecuteHookExec: e.enableExecuteHookExec,
          model: e.modelInfo.modelName,
          configuredSteps: e.requestContext?.hooksConfig?.configuredSteps
        })), b) {
          const r = {
            projectFolder: e.requestContext?.env?.projectFolder,
            osPlatform: e.requestContext?.env?.osVersion?.split(" ")[0],
            resourceAccessor: t
          };
          A.push(((e, t, r) => ABe(e, t ?? "latest", r))(w, d, r));
        }
        e.enableRecordScreen && A.push(SUe(t, d)), e.enableReplaceEnv && A.push(DUe(0, d)), e.enableSetupVmEnvironment && A.push(UUe(0, d, {
          enableDockerfileContents: e.enableReplaceEnv
        })), e.enableAskQuestionTool && A.push(iAe(0, {
          name: e.askQuestionToolName,
          modelInfo: e.modelInfo,
          useAntiAskQuestionDescription: !0 === e.featureFlags?.enableAntiAskQuestionToolDescription,
          autoRejectFirstAskQuestion: e.autoRejectFirstAskQuestion,
          getDynamicTools: () => I?.getDynamicTools() ?? []
        })), l === X.xyI.PLAN && A.push(pqe(t, n, d, e.enableAskQuestionTool, {
          planModePromptCitation: e.featureFlags?.planModePromptCitation,
          enableCodeLineage: b,
          useNewPlanModePrompts: e.featureFlags?.useNewPlanModePrompts,
          requestContext: e.requestContext,
          askQuestionToolName: e.askQuestionToolName
        }));
        const F = e.featureFlags?.enableExploreSubagent ?? !1,
          L = e.featureFlags?.enablePastConversationExplorerSubagent ?? !1,
          U = b,
          B = e.featureFlags?.enableDebugSubagent ?? !1;
        let $ = !1;
        const j = e.taskToolProps,
          J = e.requestContext?.customSubagents ?? [],
          z = j ? j.normalizeCustomSubagents(J) : J;
        if (j) {
          const r = rDe(j.subagentModelForcePolicy, j.forceModelId, j.isModelBlocked),
            n = eDe(j.subagentModelForcePolicy, j.forceModelId);
          if (!r && !n && function (e, t) {
            return !(!0 === e.featureFlags?.cloudCoordinatorToolsEnabled && !0 !== e.featureFlags?.cloudCoordinatorTaskEnabled || e.featureFlags?.enableSubagentTaskDepthLimit && void 0 !== e.loggingContext && !Fm(e.loggingContext) && (QZe.info(e.loggingContext, "xcxc Task tool omitted for nested subagent depth limit", {
              toolset: t,
              requestId: Kh(e.loggingContext),
              parentRequestId: Zh(e.loggingContext),
              rootParentRequestId: Xh(e.loggingContext)
            }), 1));
          }(e, "default")) {
            const r = e.featureFlags?.enableCiInvestigatorSubagent ?? !1,
              n = e.featureFlags?.enableBugbotSubagent ?? !1,
              o = e.featureFlags?.enableReviewAgentNaturalLanguageDescription ?? !1,
              s = e.featureFlags?.enableProactiveBugbotReviewSubagent ?? !1,
              i = e.featureFlags?.enableSecurityReviewSubagent ?? !1,
              a = e.featureFlags?.enableFsdSubagent ?? !1,
              l = (j.enableGrindSwarmSubagent ?? !1) && iXe(e.modelInfo),
              c = j.enableBrowserSubagent ?? !1,
              u = ove({
                customSubagents: z,
                enableNestedSubagents: sXe(e.featureFlags, j.requireServerSideSubagent),
                includeComputerUseSubagent: e.enableComputerUseSubagent ?? !1,
                includeWatchVideoSubagent: nve({
                  agentType: e.agentType,
                  backgroundAgentSource: e.backgroundAgentSource,
                  featureFlags: e.featureFlags
                }),
                includeExploreSubagent: F,
                includeShellSubagent: j.enableShellSubagent,
                includeDebugSubagent: B,
                includeBrowserUseSubagent: oXe(e, {
                  enableBrowserSubagentGating: N,
                  includeBrowserUseSubagent: c
                }),
                includeVmSetupHelperSubagent: e.enableSetupVmEnvironment ?? !1,
                includePastConversationExplorerSubagent: L,
                includeCursorBlameLearningSubagent: U,
                computerUseSubagentOverrides: e.computerUseSubagentOverrides,
                includeGrindSwarmSubagent: l,
                includeCursorGuideSubagent: !0,
                includeCiInvestigatorSubagent: r,
                includeBugbotSubagent: n,
                bugbotSupportsNaturalLanguage: o,
                bugbotEnableProactiveReview: s,
                bugbotModelOverride: j.bugbotModelOverride,
                includeSecurityReviewSubagent: i,
                includeFsdSubagent: a,
                restrictToCoordinatorKeepList: !0 === e.featureFlags?.cloudCoordinatorToolsEnabled,
                subagentModelOverrides: j.subagentModelOverrides
              });
            $ = u.some(e => "computerUse" === e.subagent_type.type.case);
            const d = e.requestContext?.env?.sandboxEnabled ?? !1;
            A.push(vNe(t, j.getTaskToolConfig, e.modelInfo, e.stateHandler, u, {
              parentRequestedModelName: j.parentRequestedModelName,
              parentModelParameters: j.parentModelParameters,
              parentMaxMode: j.parentMaxMode,
              isModelBlocked: j.isModelBlocked,
              isModelValid: j.isModelValid,
              requiresMaxMode: j.requiresMaxMode,
              forceModelId: j.forceModelId,
              compareModelCosts: j.compareModelCosts,
              subagentModelForcePolicy: j.subagentModelForcePolicy,
              requireServerSideSubagent: j.requireServerSideSubagent,
              readonlyShellEnabled: d,
              allowCustomModelId: void 0 !== e.synthesis,
              includeExploreSubagent: F,
              enableExecuteHookExec: e.enableExecuteHookExec,
              subagentModels: j.subagentModels,
              subagentModelsInUserInfo: !0 === j.subagentModelsInUserInfo,
              subagentInheritGuidance: j.subagentInheritGuidance ?? !0 === j.subagentModelsInUserInfo,
              compactSubagentModelCatalog: !0 === j.compactSubagentModelCatalog,
              catalogUpdatesOnUserTurns: !0 === e.featureFlags?.deferUserInfoCatalogRerender,
              subagentCredentials: j.subagentCredentials,
              attachedMediaUrlProvider: j.attachedMediaUrlProvider,
              geminiVideoAttachedMediaUrlProvider: j.geminiVideoAttachedMediaUrlProvider,
              inlineVideoMaxBytes: SK({
                featureFlags: e.featureFlags
              }),
              signedUrlVideoMaxBytes: xK({
                featureFlags: e.featureFlags
              }),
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
              subagentExperimentGroup: j.subagentExperimentGroup
            }));
          }
        }
        const H = $ && !_,
          W = _,
          G = M5(e, e.modelInfo.modelName);
        let Y = e.requestContext?.mcpFileSystemOptions;
        if (void 0 !== Y && (H || W)) {
          const e = H ? Y.mcpDescriptors.filter(e => !GW.rFE.has(e.serverIdentifier)) : Y.mcpDescriptors.filter(e => e.serverIdentifier !== GW.acw);
          Y = new yC.Is({
            enabled: Y.enabled,
            workspaceProjectDir: Y.workspaceProjectDir,
            mcpDescriptors: e
          });
        }
        const V = H ? s.filter(e => !GW.rFE.has(e.providerIdentifier)) : W ? s.filter(e => e.providerIdentifier !== GW.acw) : s,
          K = i5({
            mcpMetaToolOptions: e.requestContext?.mcpMetaToolOptions,
            mcpTools: V,
            mcpDirectMode: e.mcpDirectMode,
            mcpMetaToolFallback: e.featureFlags?.mcpMetaToolFallback,
            enableMcp: e.enableMcp,
            mcpFileSystemModeActive: !0 === Y?.enabled
          }),
          Z = z0(e),
          Q = !0 === e.featureFlags?.dropCustomPromptContext;
        let ee;
        if (Q || !0 !== K?.enabled) {
          if (!Q && Y?.enabled) Y.mcpDescriptors.length > 0 && (A.push(C5({
            createReviewGate: TLe({
              smartModeClassifierMode: e.smartModeClassifierMode,
              smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
              devSmartModeClassifierBlockState: h,
              devSmartModeClassifierDelayState: m
            }),
            resourceAccessor: t,
            mcpFileSystemOptions: Y,
            allowInteractiveMcpAuth: Z,
            agentType: e.agentType,
            requestContext: e.requestContext,
            isMcpToolBlocked: v,
            steerReleaseReadOnlyTools: !0 === e.featureFlags?.mcpSteerReleaseReadOnlyTools,
            ...uXe(e)
          })), A.push(XVe(t, {
            createReviewGate: sLe({
              smartModeClassifierMode: e.smartModeClassifierMode,
              smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
              devSmartModeClassifierBlockState: h,
              devSmartModeClassifierDelayState: m
            }),
            name: "FetchMcpResource",
            mcpMode: "file_system",
            agentType: e.agentType,
            requestContext: e.requestContext
          })));else if (!Q && e.enableMcp) {
            const r = V.filter(e => !0 !== v?.({
                serverIdentifier: e.providerIdentifier,
                toolName: e.toolName
              })),
              {
                tools: n
              } = WVe(r, e.maxDirectMcpTools, e.loggingContext);
            for (const r of n) A.push(f5(t, r, {
              convertTupleSchemaToDraft2020_12: G,
              ...uXe(e),
              configuredSteps: e.requestContext?.hooksConfig?.configuredSteps
            }));
            A.push(rKe(t)), A.push(XVe(t, {
              createReviewGate: sLe({
                smartModeClassifierMode: e.smartModeClassifierMode,
                smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
                devSmartModeClassifierBlockState: h,
                devSmartModeClassifierDelayState: m
              }),
              agentType: e.agentType,
              requestContext: e.requestContext
            }));
          }
        } else ee = dXe(A, {
          mcpMetaToolOptions: K,
          resourceAccessor: t,
          projectDir: Y?.workspaceProjectDir,
          allowInteractiveMcpAuth: Z,
          agentType: e.agentType,
          requestContext: e.requestContext,
          smartModeClassifierMode: e.smartModeClassifierMode,
          smartModeClassifierShadowMode: e.smartModeClassifierShadowMode,
          devSmartModeClassifierBlockState: h,
          devSmartModeClassifierDelayState: m,
          useDynamicToolNamespaces: Pme(e.featureFlags?.dynamicToolProfile),
          omitBuiltinToolNamesFromDescription: !0 === e.featureFlags?.deferUserInfoCatalogRerender,
          directToolRecoveryEnabled: !0 === e.featureFlags?.dynamicToolsDirectToolRecovery,
          steerReleaseReadOnlyTools: !0 === e.featureFlags?.mcpSteerReleaseReadOnlyTools,
          isMcpToolBlocked: v,
          ...uXe(e)
        });
        if (e.switchModeToolConfig?.enabled && A.push(OYe({
          targetModes: J0(e.stateHandler, e.switchModeToolConfig.targetModes)
        })), _) {
          const r = e.computerUseApiCanvas ?? {
            width: 1280,
            height: 800
          };
          A.push(vQ({
            displayWidthPx: r.width,
            displayHeightPx: r.height,
            resourceAccessor: t,
            modelId: e.modelInfo.modelName
          }));
        }
        const te = XZe(e, A, ee);
        I = te;
        const re = g ? te.transformToolsInPlace(e => rXe(e)) : te;
        return S ? (e => e.transformToolsInPlace(Lge))(re) : re;
      };
      const mXe = {
        anonymous: "Composer",
        auto: "Composer",
        composer: "Composer",
        grok: "Grok",
        "grok-4.5": "Cursor Grok 4.5",
        "grok-4.6": "Cursor Grok 4.6",
        "grok-4.7": "Grok 4.7"
      };