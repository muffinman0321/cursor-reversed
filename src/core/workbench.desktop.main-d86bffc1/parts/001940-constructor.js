constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O) {
          super(), this.storageService = t, this.cursorRulesService = n, this.workspaceContextService = i, this.aiService = r, this.knowledgeBaseService = s, this.modelConfigService = o, this.agentClientService = a, this.instantiationService = c, this.composerDataService = l, this.pathService = u, this.remoteAgentService = h, this.experimentService = p, this.mcpService = g, this.fileService = f, this.conversationClassificationService = v, this.logService = b, this.configurationService = y, this.environmentService = w, this.cursorAuthenticationService = E, this.reactiveStorageService = x, this.fileAppendService = A, this.cloudEnvironmentTemplateService = M, this.workspaceMetadataService = D, this.commandService = L, this.backgroundWorkService = O, this._sessionIdToCancelFn = this._register(new fo()), this._activeCheckpointHandlers = new Map(), this._executionStrategy = e?.executionStrategy ?? new KHh(this.agentClientService), this._register(en(() => this._executionStrategy.dispose?.()));
        }
        logSessionReplacement(e, t, n, i) {
          const r = {
            conversationId: t,
            requestId: n,
            abortSource: "session_replaced",
            abortSourceLocation: i
          };
          qHh.error(e, "AgentCompat replacing active session", new Error("session_replaced"), r);
        }
        stampIdeClientCapabilities(e) {
          const t = this.readLocalLoopGate();
          return b$h(e, {
            isRunningInTest: e.isRunningInTest ?? this.environmentService.enableSmokeTestDriver === !0,
            localLoopGateEnabled: t
          });
        }
        canCreateCloudSubagents(e) {
          const t = fS(this.workspaceContextService.getWorkspace());
          return $Hh([uB_(e), kzt(this.workspaceMetadataService.getMetadata(t))], xsr(this.cloudEnvironmentTemplateService.data.value), this.cloudEnvironmentTemplateService);
        }
        readLocalLoopGate() {
          return this.experimentService.checkFeatureGate("agent_host_local_loop", {
            disableExposureLog: !0
          });
        }
        async resolveProjectSubagentDetails(e) {
          const t = zit({
            composer: e.composer,
            getComposer: r => this.composerDataService.getHandleIfLoaded(r)?.data
          });
          if (!GHh({
            owningProjectAgentId: t,
            simulatedMsgReason: e.simulatedMsgReason,
            bestOfNGroupId: e.bestOfNGroupId
          }) || t === void 0) return;
          const n = await this.resolveAgentStoreFilesDir(t);
          if (n === void 0) return;
          const i = e.composer?.subagentInfo?.subagentTypeName === XXe;
          return new Fwt({
            ...(i ? {
              name: this.resolveProjectDisplayName(t)
            } : {}),
            subagent: new Seo({
              storeDir: n
            })
          });
        }
        async resolveProjectSideChatDetails(e) {
          if (e.composer?.subagentInfo?.subagentTypeName !== gN || e.simulatedMsgReason !== void 0 || e.bestOfNGroupId !== void 0) return;
          const t = e.composer.subagentInfo.sideChatSeedTurnCount;
          if (t === void 0 || e.conversationStateTurnCount !== t) return;
          const n = zit({
            composer: e.composer,
            getComposer: r => this.composerDataService.getHandleIfLoaded(r)?.data,
            includeSideChats: !0
          });
          if (n === void 0) return;
          const i = await this.resolveAgentStoreFilesDir(n);
          if (i !== void 0) return new Fwt({
            name: this.resolveProjectDisplayName(n),
            sideChat: new keo({
              storeDir: i
            })
          });
        }
        async resolveAgentStoreFilesDir(e) {
          return Uer(this.commandService, e);
        }
        resolveProjectDisplayName(e) {
          const t = this.composerDataService.getHandleIfLoaded(e)?.data.name?.trim();
          return t || void 0;
        }
        getRequestContextBlobTransportConfig() {
          const e = this.cursorAuthenticationService.granularPrivacyModeRawEnum();
          if (e === bl.UNSPECIFIED || e === bl.NO_STORAGE) return oOo({
            privacyMode: e,
            mode: "legacy",
            maxBlobBytes: g0t,
            maxInlineDynamicBytes: O3n
          });
          const t = this.experimentService.getDynamicConfig("nal_request_context_blob_transport_config", {
            disableExposureLog: !1
          });
          return oOo({
            privacyMode: e,
            mode: t.mode,
            maxBlobBytes: t.max_blob_bytes,
            maxInlineDynamicBytes: t.max_inline_dynamic_bytes
          });
        }
        async runAgentLoop(e, t) {
          var n = [];
          try {
            e = lOo(n, qv(e.withName("AgentCompatService.runAgentLoop"))).ctx;
            const {
                userText: o,
                richText: a,
                mode: c,
                selectedContext: l,
                requestContext: u,
                modelDetails: h,
                generationUUID: p,
                conversationId: g,
                messageId: f,
                abortController: v,
                onCheckpoint: b,
                resourceAccessor: y,
                bestOfNGroupId: w,
                headers: E,
                parentRequestId: x,
                rootParentRequestId: A,
                parentAgentToolCallId: M,
                conversationState: D,
                historyRewrite: L,
                onHeader: O,
                composerHandle: F
              } = t,
              H = F.composerId,
              B = M || F.data.subagentInfo?.toolCallId;
            e = e.with(ort, {
              conversationId: g,
              composerId: H,
              requestId: p,
              modelName: h.modelName ?? "",
              ...(B ? {
                parentToolCallId: B
              } : {}),
              ...(F.data.createdFromBackgroundAgent?.shouldStreamMessages === !1 ? {
                resumeAgentStore: !0
              } : {})
            }), e = sTt(e, {
              requestId: p,
              composerId: H
            });
            const G = e,
              [j, q] = G.withCancel(),
              z = en(q);
            this._sessionIdToCancelFn.has(g) && this.logSessionReplacement(e, g, p, "runAgentLoop"), this._sessionIdToCancelFn.set(g, z);
            const Z = this.composerDataService.getComposerData(F);
            let X = Z?.conversationActionManager;
            X || (X = new GNe(g, v, this.instantiationService, p), this.composerDataService.updateComposerDataSetStore(F, me => me("conversationActionManager", X)));
            const K = DFn(e.withName("client.network_ttft")),
              Q = mZ(K);
            let te = !1,
              ee = !1;
            const ne = me => {
                try {
                  const Ce = !ee && me.firstContentMs !== void 0;
                  Ce && (ee = !0), OHh(Ce ? K : e, me);
                } catch (Ce) {
                  this.logService.warn("[AgentCompatService] Failed to record gateway request spans", Ce);
                }
                t.onGatewayRequest?.(me);
              },
              oe = me => {
                te || (te = !0, me && Q && Q.setStatus({
                  code: 2,
                  message: me instanceof Error ? me.message : String(me)
                }), Q?.end());
              },
              ce = {
                ...t.hooks,
                onFirstToken: () => {
                  oe(), t.hooks?.onFirstToken?.();
                }
              };
            let le, ue, de, pe, fe;
            try {
              de = qv(e.withName("AgentCompatService.agentClientService.run")), le = new crt(this.instantiationService, F, X, p, ce);
              const me = this.modelConfigService.getSelectedModelsForComposer(F),
                Ce = rOo({
                  selectedModels: me,
                  subagentTypeName: t.subagentTypeName
                }),
                ye = Ce ? void 0 : new vhe({
                  modelId: h.modelName,
                  maxMode: h.maxMode,
                  credentials: this.convertModelDetailsToCredentials(h)
                }),
                ke = (await this.resolveProjectSubagentDetails({
                  composer: Z,
                  simulatedMsgReason: t.simulatedMsgReason,
                  bestOfNGroupId: w
                })) ?? (await this.resolveProjectSideChatDetails({
                  composer: Z,
                  conversationStateTurnCount: D.turns.length,
                  simulatedMsgReason: t.simulatedMsgReason,
                  bestOfNGroupId: w
                })),
                Re = (t.prependUserMessages ?? []).map(({
                  bubble: mt,
                  selectedContext: at
                }) => HHh({
                  bubble: mt,
                  selectedContext: at,
                  mode: c
                })),
                Ne = WHh({
                  userText: o,
                  richText: a,
                  messageId: f,
                  conversationId: g,
                  selectedContext: l,
                  mode: c,
                  bestOfNGroupId: w,
                  simulatedMsgReason: t.simulatedMsgReason,
                  simulatedMessageMetadata: t.simulatedMessageMetadata,
                  sentByVoiceCall: t.sentByVoiceCall,
                  systemReminder: t.systemReminder,
                  beforeSubmitPromptHookAdditionalContexts: t.beforeSubmitPromptHookAdditionalContexts,
                  projectDetails: ke,
                  customModeIntent: t.customModeIntent
                }),
                Ke = t.conversationActionOverride ?? new T1({
                  action: {
                    case: "userMessageAction",
                    value: new CLe({
                      userMessage: Ne,
                      requestContext: u,
                      prependUserMessages: Re,
                      interruptedPendingToolCallResolutions: t.interruptedPendingToolCallResolutions
                    })
                  }
                }),
                qe = new AN(this.storageService, g),
                je = !!t.subagentTypeName,
                it = je ? Z?.subagentInfo?.parentComposerId : void 0;
              pe = it, ue = this.createCheckpointHandler(g, b, D, {
                isSubagent: je,
                parentConversationId: it
              });
              const Ge = Ce ? this.buildRequestedModel(h, F) : void 0,
                Xe = this.getSmokeTestEndlessRetries(),
                Be = this.getSmokeTestRetryDelayMs(),
                dt = this.experimentService.checkFeatureGate("nal_agent_retries", {
                  disableExposureLog: !1
                }),
                {
                  selectedSubagentModels: et
                } = this.getSelectedSubagentModelSelections(h),
                Qe = this.getSubagentModelOverrides(),
                lt = FHh(this.modelConfigService),
                xe = this.getRequestContextBlobTransportConfig(),
                rt = {
                  conversationId: g,
                  conversationGroupId: t.conversationGroupId,
                  agentSessionId: Z?.agentSessionId?.trim() || void 0,
                  generationUUID: p,
                  canCreateCloudSubagents: this.canCreateCloudSubagents(u),
                  parentRequestId: x,
                  rootParentRequestId: A,
                  parentAgentToolCallId: M,
                  headers: Ysr(Z?.blobEncryptionKey, E),
                  onHeader: O,
                  requestedModel: Ge,
                  selectedSubagentModels: et,
                  subagentModelOverrides: Qe,
                  privateInferenceTurnedOffModelIds: lt,
                  onConnectionStateChange: t.onConnectionStateChange,
                  onRetryStarting: async (mt, at) => {
                    await t.onRetryStarting?.(mt, at);
                  },
                  onRetryResuming: t.onRetryResuming,
                  stallDetectorConfig: this.getStallDetectorTimeoutConfig(),
                  enableAgentRetries: dt,
                  requestContextBlobTransportMode: xe.mode,
                  requestContextBlobMaxBytes: xe.maxBlobBytes,
                  requestContextDynamicInlineMaxBytes: xe.maxInlineDynamicBytes,
                  endlessRetries: Xe,
                  fixedRetryDelayMs: Be,
                  startedAsNewProject: Z?.startedAsNewProject === !0 ? !0 : void 0,
                  firstProjectOnboarding: Z?.firstProjectOnboarding === !0 ? !0 : void 0,
                  subagentTypeName: t.subagentTypeName,
                  suppressSubagentProgressUpdateTool: t.suppressSubagentProgressUpdateTool,
                  harness: t.harness,
                  onStall: this._createStallCallback(g),
                  onNetworkPhaseStart: t.onNetworkPhaseStart,
                  onPreSendTimings: t.onPreSendTimings,
                  onRequestContextBytes: t.onRequestContextBytes,
                  onFirstMessage: t.onFirstMessage,
                  onFirstMessageNetwork: t.onFirstMessageNetwork,
                  onFirstNonHeartbeatResponse: t.onFirstNonHeartbeatResponse,
                  onTtftBreakdown: t.onTtftBreakdown,
                  onGatewayRequest: ne,
                  onTurnRuntimeSelected: t.onTurnRuntimeSelected
                };
              t.onTurnDispatch?.(), await this._executionStrategy.executeTurn({
                ctx: j,
                conversationId: g,
                composerHandle: F,
                conversationState: D,
                historyRewrite: L,
                action: Ke,
                requestContextDecoration: t.requestContextDecoration,
                subagentSmartModeAutoRun: t.subagentSmartModeAutoRun,
                modelDetails: ye,
                interactionListener: le,
                resourceAccessor: y,
                blobStore: qe,
                conversationActionManager: X,
                checkpointHandler: ue,
                mcpTools: [],
                runOptions: this.stampIdeClientCapabilities(rt),
                abortController: v,
                onInteractionHistorySuperseded: t.onInteractionHistorySuperseded
              }), fe = oor(v.signal);
            } catch (me) {
              throw fe = oor(v.signal, me), oe(me), me instanceof HM && me.displayInfo?.title, me;
            } finally {
              oe(), de?.[Symbol.dispose](), Mk(le, X), F.data.conversationActionManager === X && this.composerDataService.updateComposerDataSetStore(F, Ce => Ce("conversationActionManager", void 0)), ue && (await this.unregisterCheckpointHandler(g, ue));
              const me = this._sessionIdToCancelFn.get(g) === z;
              fe && me && (await this.writeTerminalRunArtifactsBestEffort(e, {
                conversationId: g,
                parentConversationId: pe,
                state: ue?.getLatestCheckpoint() ?? D,
                turnEnded: fe,
                composerHandle: F,
                runId: p,
                isSimulatedTurn: t.simulatedMsgReason !== void 0,
                isBestOfNTurn: w !== void 0
              })), me && M4h(this._sessionIdToCancelFn, g, z);
            }
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            uOo(n, i, r);
          }
        }
        async resume(e, t) {
          var n = [];
          try {
            e = lOo(n, qv(e.withName("AgentCompatService.resume"))).ctx;
            const {
                requestContext: o,
                modelDetails: a,
                generationUUID: c,
                conversationId: l,
                abortController: u,
                onCheckpoint: h,
                resourceAccessor: p,
                headers: g,
                parentRequestId: f,
                rootParentRequestId: v,
                parentAgentToolCallId: b,
                conversationState: y,
                onHeader: w,
                composerHandle: E
              } = t,
              x = E.composerId,
              A = b || E.data.subagentInfo?.toolCallId;
            e = e.with(ort, {
              conversationId: l,
              composerId: x,
              requestId: c,
              modelName: a.modelName ?? "",
              ...(A ? {
                parentToolCallId: A
              } : {}),
              ...(E.data.createdFromBackgroundAgent?.shouldStreamMessages === !1 ? {
                resumeAgentStore: !0
              } : {})
            }), e = sTt(e, {
              requestId: c,
              composerId: x
            });
            const M = e,
              [D, L] = M.withCancel(),
              O = en(L);
            this._sessionIdToCancelFn.has(l) && this.logSessionReplacement(e, l, c, "resume"), this._sessionIdToCancelFn.set(l, O);
            let H = E.data.conversationActionManager;
            H || (H = new GNe(l, u, this.instantiationService, c), this.composerDataService.updateComposerDataSetStore(E, ye => ye("conversationActionManager", H)));
            const B = new crt(this.instantiationService, E, H, c, t.hooks),
              G = !!t.subagentTypeName,
              j = this.modelConfigService.getSelectedModelsForComposer(E),
              q = rOo({
                selectedModels: j,
                subagentTypeName: t.subagentTypeName
              }),
              z = q ? void 0 : new vhe({
                modelId: a.modelName,
                maxMode: a.maxMode,
                credentials: this.convertModelDetailsToCredentials(a)
              }),
              Y = new T1({
                action: {
                  case: "resumeAction",
                  value: new NGt({
                    requestContext: o
                  })
                }
              }),
              Z = new AN(this.storageService, l),
              X = this.composerDataService.getComposerData(E),
              K = G ? X?.subagentInfo?.parentComposerId : void 0,
              Q = this.createCheckpointHandler(l, h, y, {
                isSubagent: G,
                parentConversationId: K
              }),
              te = this.experimentService.checkFeatureGate("nal_agent_retries", {
                disableExposureLog: !1
              }),
              ee = q ? this.buildRequestedModel(a, E) : void 0,
              ne = this.getSmokeTestEndlessRetries(),
              oe = this.getSmokeTestRetryDelayMs(),
              {
                selectedSubagentModels: ce
              } = this.getSelectedSubagentModelSelections(a),
              le = this.getSubagentModelOverrides(),
              ue = FHh(this.modelConfigService),
              de = this.getRequestContextBlobTransportConfig(),
              pe = {
                conversationId: l,
                agentSessionId: X?.agentSessionId?.trim() || void 0,
                generationUUID: c,
                canCreateCloudSubagents: this.canCreateCloudSubagents(o),
                parentRequestId: f,
                rootParentRequestId: v,
                parentAgentToolCallId: b,
                headers: Ysr(X?.blobEncryptionKey, g),
                onHeader: w,
                requestedModel: ee,
                selectedSubagentModels: ce,
                subagentModelOverrides: le,
                privateInferenceTurnedOffModelIds: ue,
                onRetryStarting: async (ye, ke) => {
                  await t.onRetryStarting?.(ye, ke);
                },
                onRetryResuming: t.onRetryResuming,
                stallDetectorConfig: this.getStallDetectorTimeoutConfig(),
                enableAgentRetries: te,
                requestContextBlobTransportMode: de.mode,
                requestContextBlobMaxBytes: de.maxBlobBytes,
                requestContextDynamicInlineMaxBytes: de.maxInlineDynamicBytes,
                endlessRetries: ne,
                fixedRetryDelayMs: oe,
                startedAsNewProject: X?.startedAsNewProject === !0 ? !0 : void 0,
                firstProjectOnboarding: X?.firstProjectOnboarding === !0 ? !0 : void 0,
                subagentTypeName: t.subagentTypeName,
                suppressSubagentProgressUpdateTool: t.suppressSubagentProgressUpdateTool,
                harness: t.harness,
                onStall: this._createStallCallback(l),
                onNetworkPhaseStart: t.onNetworkPhaseStart,
                onRequestContextBytes: t.onRequestContextBytes,
                onFirstMessage: t.onFirstMessage,
                onFirstMessageNetwork: t.onFirstMessageNetwork,
                onFirstNonHeartbeatResponse: t.onFirstNonHeartbeatResponse,
                onTtftBreakdown: t.onTtftBreakdown,
                onGatewayRequest: ye => {
                  try {
                    OHh(e, ye);
                  } catch (ke) {
                    this.logService.warn("[AgentCompatService] Failed to record gateway request spans", ke);
                  }
                  t.onGatewayRequest?.(ye);
                },
                onTurnRuntimeSelected: t.onTurnRuntimeSelected
              },
              fe = qv(e.withName("AgentCompatService.agentClientService.resume")),
              me = this._executionStrategy.executeTurn({
                ctx: D,
                conversationId: l,
                composerHandle: E,
                conversationState: y,
                action: Y,
                requestContextDecoration: t.requestContextDecoration,
                subagentSmartModeAutoRun: t.subagentSmartModeAutoRun,
                modelDetails: z,
                interactionListener: B,
                resourceAccessor: p,
                blobStore: Z,
                conversationActionManager: H,
                checkpointHandler: Q,
                mcpTools: [],
                runOptions: this.stampIdeClientCapabilities(pe),
                abortController: u,
                onInteractionHistorySuperseded: t.onInteractionHistorySuperseded
              });
            let Ce;
            try {
              await me, Ce = oor(u.signal);
            } catch (ye) {
              throw Ce = oor(u.signal, ye), ye instanceof HM && ye.displayInfo?.title, ye;
            } finally {
              fe[Symbol.dispose](), Mk(B, H), E.data.conversationActionManager === H && this.composerDataService.updateComposerDataSetStore(E, ke => ke("conversationActionManager", void 0)), await this.unregisterCheckpointHandler(l, Q);
              const ye = this._sessionIdToCancelFn.get(l) === O;
              Ce && ye && (await this.writeTerminalRunArtifactsBestEffort(e, {
                conversationId: l,
                parentConversationId: K,
                state: Q.getLatestCheckpoint() ?? y,
                turnEnded: Ce,
                composerHandle: E,
                runId: c
              })), ye && M4h(this._sessionIdToCancelFn, l, O);
            }
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            uOo(n, i, r);
          }
        }
        _flattenHandlerStates(e, t) {
          if (!e) return {};
          const n = {};
          for (const [i, r] of Object.entries(e)) n[`handler_${i}_state`] = r.state, n[`handler_${i}_duration_ms`] = r.durationMs, r.error && !t && (n[`handler_${i}_error`] = r.error);
          return n;
        }
        _createStallCallback(e) {
          const t = gpe.STALL_LOG_TOKEN;
          return n => {
            const i = n.type === "heartbeat_only" ? "stream_stall_heartbeat_only" : "stream_stall",
              r = n.type === "heartbeat_only" ? n.lastMeaningfulActivityAgoMs : n.lastActivityAgoMs;
            f5(s => {
              s.setFingerprint(["vscode-stall", i, "any_stream_activity"]), s.setLevel("warning"), s.setTag("hang.category", i), s.setTag("hang.waiting_for", "any_stream_activity"), n.modelName && s.setTag("hang.model_name", n.modelName), n.type === "heartbeat_only" && s.setTag("hang.heartbeats_only", "true");
              const o = this.cursorAuthenticationService.privacyMode();
              s.setContext("hang_details", {
                category: i,
                waiting_for: "any_stream_activity",
                last_activity_ago_ms: r,
                last_activity_type: n.lastActivityType,
                request_id: n.requestId,
                conversation_id: e,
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
                c = new Error(a);
              c.name = "VSCodeStallDetected", u2(c);
            });
          };
        }
        getStallDetectorTimeoutConfig() {
          const e = this.environmentService.smokeTestNalStreamTimeoutMs;
          if (e !== void 0) return {
            advisoryTimeoutMs: void 0,
            failTimeoutMs: e
          };
          const t = this.experimentService.getDynamicConfig("nal_stall_detector_timeout_config", {
            disableExposureLog: !1
          });
          return {
            advisoryTimeoutMs: t.advisoryTimeoutMs,
            failTimeoutMs: t.failTimeoutMs
          };
        }
        getSmokeTestEndlessRetries() {
          if (this.environmentService.smokeTestNalEndlessRetries) return () => !0;
        }
        getSmokeTestRetryDelayMs() {
          return this.environmentService.smokeTestNalRetryDelayMs;
        }
        getSelectedSubagentModelSelections(e) {
          return rB_({
            modelDetails: e,
            flagEnabled: this.experimentService.checkFeatureGate("explicit_subagent_models", {
              disableExposureLog: !1
            }),
            availableModels: this.modelConfigService.getAvailableDefaultModels(),
            storage: this.reactiveStorageService.applicationUserPersistentStorage,
            resolveModelParametersForSubmission: (t, n) => this.modelConfigService.resolveModelParametersForSubmission(t, void 0, n)
          });
        }
        getSubagentModelOverrides() {
          const e = ph(this.storageService, "subagentModelOverrides");
          return tB_({
            overrides: e,
            resolveModelParametersForSubmission: (t, n, i) => this.modelConfigService.resolveModelParametersForSubmission(t, n, i)
          });
        }
        buildRequestedModel(e, t) {
          return LDo({
            composerDataService: this.composerDataService,
            modelConfigService: this.modelConfigService,
            logService: this.logService
          }, e, t);
        }
        convertModelDetailsToCredentials(e) {
          return g3h(e);
        }
        async summarize(e, t) {
          const {
              composerId: n,
              resourceAccessor: i,
              abortController: r,
              onCheckpoint: s
            } = t,
            o = await this.composerDataService.getComposerHandleById(n);
          if (!o) throw new Error(`No composer data handle found for composer: ${n}`);
          const a = this.composerDataService.getComposerData(o);
          if (!a) throw new Error(`No composer found for ID: ${n}`);
          const c = new AN(this.storageService, n),
            l = a.conversationState;
          if (!l) throw new Error(`No conversation state found for composer: ${n}`);
          const u = this.createCheckpointHandler(n, s, l),
            h = new T1({
              action: {
                case: "summarizeAction",
                value: new OGi({})
              }
            }),
            p = new Cf({
              modelName: a.modelConfig?.modelName,
              maxMode: !1
            }),
            g = this.modelConfigService.getSelectedModelsForComposer(o),
            f = rOo({
              selectedModels: g,
              subagentTypeName: void 0
            }),
            v = f ? void 0 : new vhe({
              modelId: a.modelConfig?.modelName,
              maxMode: !1,
              credentials: this.convertModelDetailsToCredentials(p)
            }),
            b = f ? this.buildRequestedModel(p, o) : void 0,
            y = zn(),
            w = new GNe(n, r, this.instantiationService, y);
          this.composerDataService.updateComposerDataSetStore(o, A => {
            A("conversationActionManager", w), A("chatGenerationUUID", y);
          });
          const E = new crt(this.instantiationService, o, w, y),
            x = this._executionStrategy.executeTurn({
              ctx: e,
              conversationId: n,
              composerHandle: o,
              conversationState: l,
              action: h,
              modelDetails: v,
              interactionListener: E,
              resourceAccessor: i,
              blobStore: c,
              conversationActionManager: w,
              checkpointHandler: u,
              mcpTools: [],
              runOptions: this.stampIdeClientCapabilities({
                conversationId: n,
                agentSessionId: a.agentSessionId?.trim() || void 0,
                generationUUID: y,
                headers: Ysr(a.blobEncryptionKey),
                stallDetectorConfig: this.getStallDetectorTimeoutConfig(),
                requestedModel: b,
                subagentModelOverrides: [],
                onStall: this._createStallCallback(n),
                onTurnRuntimeSelected: t.onTurnRuntimeSelected
              }),
              abortController: r
            });
          try {
            await x;
          } catch (A) {
            throw A instanceof HM && A.displayInfo?.title, A;
          } finally {
            Mk(E, w), o.data.conversationActionManager === w && this.composerDataService.updateComposerDataSetStore(o, A => A("conversationActionManager", void 0)), o.data.chatGenerationUUID === y && this.composerDataService.updateComposerDataSetStore(o, A => A("chatGenerationUUID", void 0)), await this.unregisterCheckpointHandler(n, u);
          }
        }
        async createTranscriptStore(e, t) {
          const n = this.workspaceContextService.getWorkspace(),
            i = await mH(n, this.pathService),
            r = i.fsPath,
            s = t?.isSubagent === !0,
            o = t?.parentConversationId,
            a = async (p, g) => {
              const f = this.getProjectRelativeFileUris(i, p);
              if (f) {
                try {
                  await this.fileService.createFolder(f.parentDir);
                } catch {}
                await this.fileService.writeFile(f.uri, Ai.fromString(g));
              }
            },
            c = new AN(this.storageService, e),
            l = s ? "subagent" : "primary",
            u = (p, g) => Rnr({
              conversationId: p,
              ext: g,
              kind: l,
              parentConversationId: o
            }),
            h = async (p, g) => {
              const f = this.getProjectRelativeFileUris(i, p);
              if (!f) return;
              const v = !(await oB_(f.uri, this.fileService));
              await aB_(f.uri, v ? `
${g}` : g, this.fileAppendService, this.fileService);
            };
          return new EPh(r, c, a, {
            writeText: !1,
            writeJsonl: !0,
            pathResolver: u,
            appendFile: h,
            streamFullJsonlWrites: i.scheme === ft.file
          });
        }
        getProjectRelativeFileUris(e, t) {
          const n = t.split("/").filter(Boolean);
          if (n.length !== 0) return {
            uri: Ae.joinPath(e, ...n),
            parentDir: n.length > 1 ? Ae.joinPath(e, ...n.slice(0, -1)) : e
          };
        }
        createTranscriptWriter(e, t) {
          return async (n, i, r) => {
            const o = r?.isFinalWrite === !0 && this.experimentService.checkFeatureGate("x-chat-context", {
                disableExposureLog: !0
              }),
              a = await this.createTranscriptStore(e, {
                ...t
              }),
              c = o ? {
                overviewFactory: l => this.agentClientService.createTranscriptOverview(n, l)
              } : void 0;
            return a.writeFromStateIncremental(n, i, e, r?.previousRootPromptCount ?? 0, c);
          };
        }
        createCheckpointHandler(e, t, n, i) {
          const r = i?.skipTranscript ? void 0 : this.createTranscriptWriter(e, {
              isSubagent: i?.isSubagent,
              parentConversationId: i?.parentConversationId
            }),
            s = new YHh(e, n, t, r, o => {
              this.conversationClassificationService.classifyConversationsByIds([o]);
            });
          return this._activeCheckpointHandlers.set(e, s), s;
        }
        async unregisterCheckpointHandler(e, t) {
          await J3_(this._activeCheckpointHandlers, e, t);
        }
        async writeTurnEndedTranscriptBestEffort(e, t) {
          try {
            await (await this.createTranscriptStore(t.conversationId, {
              isSubagent: !!t.parentConversationId,
              parentConversationId: t.parentConversationId
            })).writeFromStateIncremental(e, t.state, t.conversationId, t.state.rootPromptMessagesJson.length, {
              turnEnded: t.turnEnded
            });
          } catch (n) {
            this.logService.warn("[AgentCompatService] Failed to write turn-ended transcript", {
              conversationId: t.conversationId,
              error: n
            });
          }
        }
        async writeTerminalRunArtifactsBestEffort(e, t) {
          await this.writeTurnEndedTranscriptBestEffort(e, {
            conversationId: t.conversationId,
            parentConversationId: t.parentConversationId,
            state: t.state,
            turnEnded: t.turnEnded
          }), await this.deliverInteractiveChildCompletionBestEffort({
            composerHandle: t.composerHandle,
            childComposerId: t.conversationId,
            runId: t.runId,
            turnEnded: t.turnEnded,
            isSimulatedTurn: t.isSimulatedTurn,
            isBestOfNTurn: t.isBestOfNTurn
          });
        }