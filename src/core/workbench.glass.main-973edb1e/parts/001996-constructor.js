constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P) {
          super(), this.storageService = e, this.cursorRulesService = n, this.workspaceContextService = i, this.aiService = r, this.knowledgeBaseService = s, this.modelConfigService = o, this.agentClientService = a, this.instantiationService = l, this.composerDataService = c, this.pathService = u, this.remoteAgentService = d, this.experimentService = h, this.mcpService = p, this.fileService = f, this.conversationClassificationService = g, this.logService = _, this.configurationService = b, this.environmentService = y, this.cursorAuthenticationService = S, this.reactiveStorageService = k, this.fileAppendService = w, this.cloudEnvironmentTemplateService = T, this.workspaceMetadataService = I, this.commandService = A, this.backgroundWorkService = P, this._sessionIdToCancelFn = this._register(new ua()), this._activeCheckpointHandlers = new Map(), this._executionStrategy = t?.executionStrategy ?? new C9f(this.agentClientService), this._register(On(() => this._executionStrategy.dispose?.()));
        }
        logSessionReplacement(t, e, n, i) {
          const r = {
            conversationId: e,
            requestId: n,
            abortSource: "session_replaced",
            abortSourceLocation: i
          };
          k9f.error(t, "AgentCompat replacing active session", new Error("session_replaced"), r);
        }
        stampIdeClientCapabilities(t) {
          const e = this.readLocalLoopGate();
          return VFf(t, {
            isRunningInTest: t.isRunningInTest ?? this.environmentService.enableSmokeTestDriver === !0,
            localLoopGateEnabled: e
          });
        }
        canCreateCloudSubagents(t) {
          const e = _w(this.workspaceContextService.getWorkspace());
          return g9f([fd0(t), lle(this.workspaceMetadataService.getMetadata(e))], pMe(this.cloudEnvironmentTemplateService.data.value), this.cloudEnvironmentTemplateService);
        }
        readLocalLoopGate() {
          return this.experimentService.checkFeatureGate("agent_host_local_loop", {
            disableExposureLog: !0
          });
        }
        async resolveProjectSubagentDetails(t) {
          const e = iIt({
            composer: t.composer,
            getComposer: r => this.composerDataService.getHandleIfLoaded(r)?.data
          });
          if (!b9f({
            owningProjectAgentId: e,
            simulatedMsgReason: t.simulatedMsgReason,
            bestOfNGroupId: t.bestOfNGroupId
          }) || e === void 0) return;
          const n = await this.resolveAgentStoreFilesDir(e);
          if (n === void 0) return;
          const i = t.composer?.subagentInfo?.subagentTypeName === Oke;
          return new qBt({
            ...(i ? {
              name: this.resolveProjectDisplayName(e)
            } : {}),
            subagent: new q$o({
              storeDir: n
            })
          });
        }
        async resolveProjectSideChatDetails(t) {
          if (t.composer?.subagentInfo?.subagentTypeName !== tI || t.simulatedMsgReason !== void 0 || t.bestOfNGroupId !== void 0) return;
          const e = t.composer.subagentInfo.sideChatSeedTurnCount;
          if (e === void 0 || t.conversationStateTurnCount !== e) return;
          const n = iIt({
            composer: t.composer,
            getComposer: r => this.composerDataService.getHandleIfLoaded(r)?.data,
            includeSideChats: !0
          });
          if (n === void 0) return;
          const i = await this.resolveAgentStoreFilesDir(n);
          if (i !== void 0) return new qBt({
            name: this.resolveProjectDisplayName(n),
            sideChat: new z$o({
              storeDir: i
            })
          });
        }
        async resolveAgentStoreFilesDir(t) {
          return Sxi(this.commandService, t);
        }
        resolveProjectDisplayName(t) {
          const e = this.composerDataService.getHandleIfLoaded(t)?.data.name?.trim();
          return e || void 0;
        }
        getRequestContextBlobTransportConfig() {
          const t = this.cursorAuthenticationService.granularPrivacyModeRawEnum();
          if (t === uu.UNSPECIFIED || t === uu.NO_STORAGE) return fSl({
            privacyMode: t,
            mode: "legacy",
            maxBlobBytes: Hzt,
            maxInlineDynamicBytes: rEi
          });
          const e = this.experimentService.getDynamicConfig("nal_request_context_blob_transport_config", {
            disableExposureLog: !1
          });
          return fSl({
            privacyMode: t,
            mode: e.mode,
            maxBlobBytes: e.max_blob_bytes,
            maxInlineDynamicBytes: e.max_inline_dynamic_bytes
          });
        }
        async runAgentLoop(t, e) {
          var n = [];
          try {
            t = _Sl(n, Oy(t.withName("AgentCompatService.runAgentLoop"))).ctx;
            const {
                userText: o,
                richText: a,
                mode: l,
                selectedContext: c,
                requestContext: u,
                modelDetails: d,
                generationUUID: h,
                conversationId: p,
                messageId: f,
                abortController: g,
                onCheckpoint: _,
                resourceAccessor: b,
                bestOfNGroupId: y,
                headers: S,
                parentRequestId: k,
                rootParentRequestId: w,
                parentAgentToolCallId: T,
                conversationState: I,
                historyRewrite: A,
                onHeader: P,
                composerHandle: M
              } = e,
              N = M.composerId,
              O = T || M.data.subagentInfo?.toolCallId;
            t = t.with(mIt, {
              conversationId: p,
              composerId: N,
              requestId: h,
              modelName: d.modelName ?? "",
              ...(O ? {
                parentToolCallId: O
              } : {}),
              ...(M.data.createdFromBackgroundAgent?.shouldStreamMessages === !1 ? {
                resumeAgentStore: !0
              } : {})
            }), t = QKt(t, {
              requestId: h,
              composerId: N
            });
            const U = t,
              [j, $] = U.withCancel(),
              H = On($);
            this._sessionIdToCancelFn.has(p) && this.logSessionReplacement(t, p, h, "runAgentLoop"), this._sessionIdToCancelFn.set(p, H);
            const z = this.composerDataService.getComposerData(M);
            let K = z?.conversationActionManager;
            K || (K = new Gze(p, g, this.instantiationService, h), this.composerDataService.updateComposerDataSetStore(M, ae => ae("conversationActionManager", K)));
            const G = lTi(t.withName("client.network_ttft")),
              Y = Wae(G);
            let Q = !1,
              X = !1;
            const ee = ae => {
                try {
                  const de = !X && ae.firstContentMs !== void 0;
                  de && (X = !0), h9f(de ? G : t, ae);
                } catch (de) {
                  this.logService.warn("[AgentCompatService] Failed to record gateway request spans", de);
                }
                e.onGatewayRequest?.(ae);
              },
              te = ae => {
                Q || (Q = !0, ae && Y && Y.setStatus({
                  code: 2,
                  message: ae instanceof Error ? ae.message : String(ae)
                }), Y?.end());
              },
              ie = {
                ...e.hooks,
                onFirstToken: () => {
                  te(), e.hooks?.onFirstToken?.();
                }
              };
            let re, se, oe, le, ce;
            try {
              oe = Oy(t.withName("AgentCompatService.agentClientService.run")), re = new _It(this.instantiationService, M, K, h, ie);
              const ae = this.modelConfigService.getSelectedModelsForComposer(M),
                de = pSl({
                  selectedModels: ae,
                  subagentTypeName: e.subagentTypeName
                }),
                ue = de ? void 0 : new Cve({
                  modelId: d.modelName,
                  maxMode: d.maxMode,
                  credentials: this.convertModelDetailsToCredentials(d)
                }),
                pe = (await this.resolveProjectSubagentDetails({
                  composer: z,
                  simulatedMsgReason: e.simulatedMsgReason,
                  bestOfNGroupId: y
                })) ?? (await this.resolveProjectSideChatDetails({
                  composer: z,
                  conversationStateTurnCount: I.turns.length,
                  simulatedMsgReason: e.simulatedMsgReason,
                  bestOfNGroupId: y
                })),
                me = (e.prependUserMessages ?? []).map(({
                  bubble: qe,
                  selectedContext: Ue
                }) => v9f({
                  bubble: qe,
                  selectedContext: Ue,
                  mode: l
                })),
                fe = _9f({
                  userText: o,
                  richText: a,
                  messageId: f,
                  conversationId: p,
                  selectedContext: c,
                  mode: l,
                  bestOfNGroupId: y,
                  simulatedMsgReason: e.simulatedMsgReason,
                  simulatedMessageMetadata: e.simulatedMessageMetadata,
                  sentByVoiceCall: e.sentByVoiceCall,
                  systemReminder: e.systemReminder,
                  beforeSubmitPromptHookAdditionalContexts: e.beforeSubmitPromptHookAdditionalContexts,
                  projectDetails: pe,
                  customModeIntent: e.customModeIntent
                }),
                be = e.conversationActionOverride ?? new FI({
                  action: {
                    case: "userMessageAction",
                    value: new h6e({
                      userMessage: fe,
                      requestContext: u,
                      prependUserMessages: me,
                      interruptedPendingToolCallResolutions: e.interruptedPendingToolCallResolutions
                    })
                  }
                }),
                ge = new UD(this.storageService, p),
                _e = !!e.subagentTypeName,
                Ee = _e ? z?.subagentInfo?.parentComposerId : void 0;
              le = Ee, se = this.createCheckpointHandler(p, _, I, {
                isSubagent: _e,
                parentConversationId: Ee
              });
              const ye = de ? this.buildRequestedModel(d, M) : void 0,
                Te = this.getSmokeTestEndlessRetries(),
                Ce = this.getSmokeTestRetryDelayMs(),
                De = this.experimentService.checkFeatureGate("nal_agent_retries", {
                  disableExposureLog: !1
                }),
                {
                  selectedSubagentModels: Re
                } = this.getSelectedSubagentModelSelections(d),
                Me = this.getSubagentModelOverrides(),
                Fe = p9f(this.modelConfigService),
                we = this.getRequestContextBlobTransportConfig(),
                $e = {
                  conversationId: p,
                  conversationGroupId: e.conversationGroupId,
                  agentSessionId: z?.agentSessionId?.trim() || void 0,
                  generationUUID: h,
                  canCreateCloudSubagents: this.canCreateCloudSubagents(u),
                  parentRequestId: k,
                  rootParentRequestId: w,
                  parentAgentToolCallId: T,
                  headers: ems(z?.blobEncryptionKey, S),
                  onHeader: P,
                  requestedModel: ye,
                  selectedSubagentModels: Re,
                  subagentModelOverrides: Me,
                  privateInferenceTurnedOffModelIds: Fe,
                  onConnectionStateChange: e.onConnectionStateChange,
                  onRetryStarting: async (qe, Ue) => {
                    await e.onRetryStarting?.(qe, Ue);
                  },
                  onRetryResuming: e.onRetryResuming,
                  stallDetectorConfig: this.getStallDetectorTimeoutConfig(),
                  enableAgentRetries: De,
                  requestContextBlobTransportMode: we.mode,
                  requestContextBlobMaxBytes: we.maxBlobBytes,
                  requestContextDynamicInlineMaxBytes: we.maxInlineDynamicBytes,
                  endlessRetries: Te,
                  fixedRetryDelayMs: Ce,
                  startedAsNewProject: z?.startedAsNewProject === !0 ? !0 : void 0,
                  firstProjectOnboarding: z?.firstProjectOnboarding === !0 ? !0 : void 0,
                  subagentTypeName: e.subagentTypeName,
                  suppressSubagentProgressUpdateTool: e.suppressSubagentProgressUpdateTool,
                  harness: e.harness,
                  onStall: this._createStallCallback(p),
                  onNetworkPhaseStart: e.onNetworkPhaseStart,
                  onPreSendTimings: e.onPreSendTimings,
                  onRequestContextBytes: e.onRequestContextBytes,
                  onFirstMessage: e.onFirstMessage,
                  onFirstMessageNetwork: e.onFirstMessageNetwork,
                  onFirstNonHeartbeatResponse: e.onFirstNonHeartbeatResponse,
                  onTtftBreakdown: e.onTtftBreakdown,
                  onGatewayRequest: ee,
                  onTurnRuntimeSelected: e.onTurnRuntimeSelected
                };
              e.onTurnDispatch?.(), await this._executionStrategy.executeTurn({
                ctx: j,
                conversationId: p,
                composerHandle: M,
                conversationState: I,
                historyRewrite: A,
                action: be,
                requestContextDecoration: e.requestContextDecoration,
                subagentSmartModeAutoRun: e.subagentSmartModeAutoRun,
                modelDetails: ue,
                interactionListener: re,
                resourceAccessor: b,
                blobStore: ge,
                conversationActionManager: K,
                checkpointHandler: se,
                mcpTools: [],
                runOptions: this.stampIdeClientCapabilities($e),
                abortController: g,
                onInteractionHistorySuperseded: e.onInteractionHistorySuperseded
              }), ce = dms(g.signal);
            } catch (ae) {
              throw ce = dms(g.signal, ae), te(ae), ae instanceof uL && ae.displayInfo?.title, ae;
            } finally {
              te(), oe?.[Symbol.dispose](), x1(re, K), M.data.conversationActionManager === K && this.composerDataService.updateComposerDataSetStore(M, de => de("conversationActionManager", void 0)), se && (await this.unregisterCheckpointHandler(p, se));
              const ae = this._sessionIdToCancelFn.get(p) === H;
              ce && ae && (await this.writeTerminalRunArtifactsBestEffort(t, {
                conversationId: p,
                parentConversationId: le,
                state: se?.getLatestCheckpoint() ?? I,
                turnEnded: ce,
                composerHandle: M,
                runId: h,
                isSimulatedTurn: e.simulatedMsgReason !== void 0,
                isBestOfNTurn: y !== void 0
              })), ae && rOf(this._sessionIdToCancelFn, p, H);
            }
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            bSl(n, i, r);
          }
        }
        async resume(t, e) {
          var n = [];
          try {
            t = _Sl(n, Oy(t.withName("AgentCompatService.resume"))).ctx;
            const {
                requestContext: o,
                modelDetails: a,
                generationUUID: l,
                conversationId: c,
                abortController: u,
                onCheckpoint: d,
                resourceAccessor: h,
                headers: p,
                parentRequestId: f,
                rootParentRequestId: g,
                parentAgentToolCallId: _,
                conversationState: b,
                onHeader: y,
                composerHandle: S
              } = e,
              k = S.composerId,
              w = _ || S.data.subagentInfo?.toolCallId;
            t = t.with(mIt, {
              conversationId: c,
              composerId: k,
              requestId: l,
              modelName: a.modelName ?? "",
              ...(w ? {
                parentToolCallId: w
              } : {}),
              ...(S.data.createdFromBackgroundAgent?.shouldStreamMessages === !1 ? {
                resumeAgentStore: !0
              } : {})
            }), t = QKt(t, {
              requestId: l,
              composerId: k
            });
            const T = t,
              [I, A] = T.withCancel(),
              P = On(A);
            this._sessionIdToCancelFn.has(c) && this.logSessionReplacement(t, c, l, "resume"), this._sessionIdToCancelFn.set(c, P);
            let N = S.data.conversationActionManager;
            N || (N = new Gze(c, u, this.instantiationService, l), this.composerDataService.updateComposerDataSetStore(S, ue => ue("conversationActionManager", N)));
            const O = new _It(this.instantiationService, S, N, l, e.hooks),
              U = !!e.subagentTypeName,
              j = this.modelConfigService.getSelectedModelsForComposer(S),
              $ = pSl({
                selectedModels: j,
                subagentTypeName: e.subagentTypeName
              }),
              H = $ ? void 0 : new Cve({
                modelId: a.modelName,
                maxMode: a.maxMode,
                credentials: this.convertModelDetailsToCredentials(a)
              }),
              W = new FI({
                action: {
                  case: "resumeAction",
                  value: new nvn({
                    requestContext: o
                  })
                }
              }),
              z = new UD(this.storageService, c),
              K = this.composerDataService.getComposerData(S),
              G = U ? K?.subagentInfo?.parentComposerId : void 0,
              Y = this.createCheckpointHandler(c, d, b, {
                isSubagent: U,
                parentConversationId: G
              }),
              Q = this.experimentService.checkFeatureGate("nal_agent_retries", {
                disableExposureLog: !1
              }),
              X = $ ? this.buildRequestedModel(a, S) : void 0,
              ee = this.getSmokeTestEndlessRetries(),
              te = this.getSmokeTestRetryDelayMs(),
              {
                selectedSubagentModels: ie
              } = this.getSelectedSubagentModelSelections(a),
              re = this.getSubagentModelOverrides(),
              se = p9f(this.modelConfigService),
              oe = this.getRequestContextBlobTransportConfig(),
              le = {
                conversationId: c,
                agentSessionId: K?.agentSessionId?.trim() || void 0,
                generationUUID: l,
                canCreateCloudSubagents: this.canCreateCloudSubagents(o),
                parentRequestId: f,
                rootParentRequestId: g,
                parentAgentToolCallId: _,
                headers: ems(K?.blobEncryptionKey, p),
                onHeader: y,
                requestedModel: X,
                selectedSubagentModels: ie,
                subagentModelOverrides: re,
                privateInferenceTurnedOffModelIds: se,
                onRetryStarting: async (ue, pe) => {
                  await e.onRetryStarting?.(ue, pe);
                },
                onRetryResuming: e.onRetryResuming,
                stallDetectorConfig: this.getStallDetectorTimeoutConfig(),
                enableAgentRetries: Q,
                requestContextBlobTransportMode: oe.mode,
                requestContextBlobMaxBytes: oe.maxBlobBytes,
                requestContextDynamicInlineMaxBytes: oe.maxInlineDynamicBytes,
                endlessRetries: ee,
                fixedRetryDelayMs: te,
                startedAsNewProject: K?.startedAsNewProject === !0 ? !0 : void 0,
                firstProjectOnboarding: K?.firstProjectOnboarding === !0 ? !0 : void 0,
                subagentTypeName: e.subagentTypeName,
                suppressSubagentProgressUpdateTool: e.suppressSubagentProgressUpdateTool,
                harness: e.harness,
                onStall: this._createStallCallback(c),
                onNetworkPhaseStart: e.onNetworkPhaseStart,
                onRequestContextBytes: e.onRequestContextBytes,
                onFirstMessage: e.onFirstMessage,
                onFirstMessageNetwork: e.onFirstMessageNetwork,
                onFirstNonHeartbeatResponse: e.onFirstNonHeartbeatResponse,
                onTtftBreakdown: e.onTtftBreakdown,
                onGatewayRequest: ue => {
                  try {
                    h9f(t, ue);
                  } catch (pe) {
                    this.logService.warn("[AgentCompatService] Failed to record gateway request spans", pe);
                  }
                  e.onGatewayRequest?.(ue);
                },
                onTurnRuntimeSelected: e.onTurnRuntimeSelected
              },
              ce = Oy(t.withName("AgentCompatService.agentClientService.resume")),
              ae = this._executionStrategy.executeTurn({
                ctx: I,
                conversationId: c,
                composerHandle: S,
                conversationState: b,
                action: W,
                requestContextDecoration: e.requestContextDecoration,
                subagentSmartModeAutoRun: e.subagentSmartModeAutoRun,
                modelDetails: H,
                interactionListener: O,
                resourceAccessor: h,
                blobStore: z,
                conversationActionManager: N,
                checkpointHandler: Y,
                mcpTools: [],
                runOptions: this.stampIdeClientCapabilities(le),
                abortController: u,
                onInteractionHistorySuperseded: e.onInteractionHistorySuperseded
              });
            let de;
            try {
              await ae, de = dms(u.signal);
            } catch (ue) {
              throw de = dms(u.signal, ue), ue instanceof uL && ue.displayInfo?.title, ue;
            } finally {
              ce[Symbol.dispose](), x1(O, N), S.data.conversationActionManager === N && this.composerDataService.updateComposerDataSetStore(S, pe => pe("conversationActionManager", void 0)), await this.unregisterCheckpointHandler(c, Y);
              const ue = this._sessionIdToCancelFn.get(c) === P;
              de && ue && (await this.writeTerminalRunArtifactsBestEffort(t, {
                conversationId: c,
                parentConversationId: G,
                state: Y.getLatestCheckpoint() ?? b,
                turnEnded: de,
                composerHandle: S,
                runId: l
              })), ue && rOf(this._sessionIdToCancelFn, c, P);
            }
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            bSl(n, i, r);
          }
        }
        _flattenHandlerStates(t, e) {
          if (!t) return {};
          const n = {};
          for (const [i, r] of Object.entries(t)) n[`handler_${i}_state`] = r.state, n[`handler_${i}_duration_ms`] = r.durationMs, r.error && !e && (n[`handler_${i}_error`] = r.error);
          return n;
        }
        _createStallCallback(t) {
          const e = Kbe.STALL_LOG_TOKEN;
          return n => {
            const i = n.type === "heartbeat_only" ? "stream_stall_heartbeat_only" : "stream_stall",
              r = n.type === "heartbeat_only" ? n.lastMeaningfulActivityAgoMs : n.lastActivityAgoMs;
            f8(s => {
              s.setFingerprint(["vscode-stall", i, "any_stream_activity"]), s.setLevel("warning"), s.setTag("hang.category", i), s.setTag("hang.waiting_for", "any_stream_activity"), n.modelName && s.setTag("hang.model_name", n.modelName), n.type === "heartbeat_only" && s.setTag("hang.heartbeats_only", "true");
              const o = this.cursorAuthenticationService.privacyMode();
              s.setContext("hang_details", {
                category: i,
                waiting_for: "any_stream_activity",
                last_activity_ago_ms: r,
                last_activity_type: n.lastActivityType,
                request_id: n.requestId,
                conversation_id: t,
                model_name: n.modelName,
                heartbeats_only: n.type === "heartbeat_only",
                last_heartbeat_ago_ms: n.lastServerHeartbeatAgoMs,
                stream_open: !n.streamEnded,
                lastMeaningfulActivityAgoMs: n.lastMeaningfulActivityAgoMs,
                lastInboundMessageType: n.lastInboundMessageType,
                lastOutboundMessageType: n.lastOutboundMessageType,
                aborted: n.aborted,
                lastClientHeartbeatAgoMs: n.lastClientHeartbeatAgoMs,
                thresholdMs: n.thresholdMs,
                ...this._flattenHandlerStates(n.handlers, o)
              });
              const a = i === "stream_stall_heartbeat_only" ? `VSCode stall: heartbeats only, no meaningful data for ${Math.round(r / 1e3)}s` : `VSCode stall: no activity for ${Math.round(r / 1e3)}s`,
                l = new Error(a);
              l.name = "VSCodeStallDetected", M3(l);
            });
          };
        }
        getStallDetectorTimeoutConfig() {
          const t = this.environmentService.smokeTestNalStreamTimeoutMs;
          if (t !== void 0) return {
            advisoryTimeoutMs: void 0,
            failTimeoutMs: t
          };
          const e = this.experimentService.getDynamicConfig("nal_stall_detector_timeout_config", {
            disableExposureLog: !1
          });
          return {
            advisoryTimeoutMs: e.advisoryTimeoutMs,
            failTimeoutMs: e.failTimeoutMs
          };
        }
        getSmokeTestEndlessRetries() {
          if (this.environmentService.smokeTestNalEndlessRetries) return () => !0;
        }
        getSmokeTestRetryDelayMs() {
          return this.environmentService.smokeTestNalRetryDelayMs;
        }
        getSelectedSubagentModelSelections(t) {
          return cd0({
            modelDetails: t,
            flagEnabled: this.experimentService.checkFeatureGate("explicit_subagent_models", {
              disableExposureLog: !1
            }),
            availableModels: this.modelConfigService.getAvailableDefaultModels(),
            storage: this.reactiveStorageService.applicationUserPersistentStorage,
            resolveModelParametersForSubmission: (e, n) => this.modelConfigService.resolveModelParametersForSubmission(e, void 0, n)
          });
        }
        getSubagentModelOverrides() {
          const t = Lh(this.storageService, "subagentModelOverrides");
          return od0({
            overrides: t,
            resolveModelParametersForSubmission: (e, n, i) => this.modelConfigService.resolveModelParametersForSubmission(e, n, i)
          });
        }
        buildRequestedModel(t, e) {
          return Bvl({
            composerDataService: this.composerDataService,
            modelConfigService: this.modelConfigService,
            logService: this.logService
          }, t, e);
        }
        convertModelDetailsToCredentials(t) {
          return iMf(t);
        }
        async summarize(t, e) {
          const {
              composerId: n,
              resourceAccessor: i,
              abortController: r,
              onCheckpoint: s
            } = e,
            o = await this.composerDataService.getComposerHandleById(n);
          if (!o) throw new Error(`No composer data handle found for composer: ${n}`);
          const a = this.composerDataService.getComposerData(o);
          if (!a) throw new Error(`No composer found for ID: ${n}`);
          const l = new UD(this.storageService, n),
            c = a.conversationState;
          if (!c) throw new Error(`No conversation state found for composer: ${n}`);
          const u = this.createCheckpointHandler(n, s, c),
            d = new FI({
              action: {
                case: "summarizeAction",
                value: new BTr({})
              }
            }),
            h = new Ff({
              modelName: a.modelConfig?.modelName,
              maxMode: !1
            }),
            p = this.modelConfigService.getSelectedModelsForComposer(o),
            f = pSl({
              selectedModels: p,
              subagentTypeName: void 0
            }),
            g = f ? void 0 : new Cve({
              modelId: a.modelConfig?.modelName,
              maxMode: !1,
              credentials: this.convertModelDetailsToCredentials(h)
            }),
            _ = f ? this.buildRequestedModel(h, o) : void 0,
            b = xi(),
            y = new Gze(n, r, this.instantiationService, b);
          this.composerDataService.updateComposerDataSetStore(o, w => {
            w("conversationActionManager", y), w("chatGenerationUUID", b);
          });
          const S = new _It(this.instantiationService, o, y, b),
            k = this._executionStrategy.executeTurn({
              ctx: t,
              conversationId: n,
              composerHandle: o,
              conversationState: c,
              action: d,
              modelDetails: g,
              interactionListener: S,
              resourceAccessor: i,
              blobStore: l,
              conversationActionManager: y,
              checkpointHandler: u,
              mcpTools: [],
              runOptions: this.stampIdeClientCapabilities({
                conversationId: n,
                agentSessionId: a.agentSessionId?.trim() || void 0,
                generationUUID: b,
                headers: ems(a.blobEncryptionKey),
                stallDetectorConfig: this.getStallDetectorTimeoutConfig(),
                requestedModel: _,
                subagentModelOverrides: [],
                onStall: this._createStallCallback(n),
                onTurnRuntimeSelected: e.onTurnRuntimeSelected
              }),
              abortController: r
            });
          try {
            await k;
          } catch (w) {
            throw w instanceof uL && w.displayInfo?.title, w;
          } finally {
            x1(S, y), o.data.conversationActionManager === y && this.composerDataService.updateComposerDataSetStore(o, w => w("conversationActionManager", void 0)), o.data.chatGenerationUUID === b && this.composerDataService.updateComposerDataSetStore(o, w => w("chatGenerationUUID", void 0)), await this.unregisterCheckpointHandler(n, u);
          }
        }
        async createTranscriptStore(t, e) {
          const n = this.workspaceContextService.getWorkspace(),
            i = await SX(n, this.pathService),
            r = i.fsPath,
            s = e?.isSubagent === !0,
            o = e?.parentConversationId,
            a = async (h, p) => {
              const f = this.getProjectRelativeFileUris(i, h);
              if (f) {
                try {
                  await this.fileService.createFolder(f.parentDir);
                } catch {}
                await this.fileService.writeFile(f.uri, Ar.fromString(p));
              }
            },
            l = new UD(this.storageService, t),
            c = s ? "subagent" : "primary",
            u = (h, p) => dus({
              conversationId: h,
              ext: p,
              kind: c,
              parentConversationId: o
            }),
            d = async (h, p) => {
              const f = this.getProjectRelativeFileUris(i, h);
              if (!f) return;
              const g = !(await dd0(f.uri, this.fileService));
              await hd0(f.uri, g ? `
${p}` : p, this.fileAppendService, this.fileService);
            };
          return new kIf(r, l, a, {
            writeText: !1,
            writeJsonl: !0,
            pathResolver: u,
            appendFile: d,
            streamFullJsonlWrites: i.scheme === Mt.file
          });
        }
        getProjectRelativeFileUris(t, e) {
          const n = e.split("/").filter(Boolean);
          if (n.length !== 0) return {
            uri: st.joinPath(t, ...n),
            parentDir: n.length > 1 ? st.joinPath(t, ...n.slice(0, -1)) : t
          };
        }
        createTranscriptWriter(t, e) {
          return async (n, i, r) => {
            const o = r?.isFinalWrite === !0 && this.experimentService.checkFeatureGate("x-chat-context", {
                disableExposureLog: !0
              }),
              a = await this.createTranscriptStore(t, {
                ...e
              }),
              l = o ? {
                overviewFactory: c => this.agentClientService.createTranscriptOverview(n, c)
              } : void 0;
            return a.writeFromStateIncremental(n, i, t, r?.previousRootPromptCount ?? 0, l);
          };
        }
        createCheckpointHandler(t, e, n, i) {
          const r = i?.skipTranscript ? void 0 : this.createTranscriptWriter(t, {
              isSubagent: i?.isSubagent,
              parentConversationId: i?.parentConversationId
            }),
            s = new T9f(t, n, e, r, o => {
              this.conversationClassificationService.classifyConversationsByIds([o]);
            });
          return this._activeCheckpointHandlers.set(t, s), s;
        }
        async unregisterCheckpointHandler(t, e) {
          await rd0(this._activeCheckpointHandlers, t, e);
        }
        async writeTurnEndedTranscriptBestEffort(t, e) {
          try {
            await (await this.createTranscriptStore(e.conversationId, {
              isSubagent: !!e.parentConversationId,
              parentConversationId: e.parentConversationId
            })).writeFromStateIncremental(t, e.state, e.conversationId, e.state.rootPromptMessagesJson.length, {
              turnEnded: e.turnEnded
            });
          } catch (n) {
            this.logService.warn("[AgentCompatService] Failed to write turn-ended transcript", {
              conversationId: e.conversationId,
              error: n
            });
          }
        }
        async writeTerminalRunArtifactsBestEffort(t, e) {
          await this.writeTurnEndedTranscriptBestEffort(t, {
            conversationId: e.conversationId,
            parentConversationId: e.parentConversationId,
            state: e.state,
            turnEnded: e.turnEnded
          }), await this.deliverInteractiveChildCompletionBestEffort({
            composerHandle: e.composerHandle,
            childComposerId: e.conversationId,
            runId: e.runId,
            turnEnded: e.turnEnded,
            isSimulatedTurn: e.isSimulatedTurn,
            isBestOfNTurn: e.isBestOfNTurn
          });
        }