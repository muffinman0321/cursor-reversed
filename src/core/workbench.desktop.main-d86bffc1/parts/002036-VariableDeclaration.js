var vFo,
  xVh = W({
    "cloudAgentKickoffHydration.js"() {
      "use strict";

      I(), Np(), Md(), Nu(), uu(), If(), lpe(), lL(), dH(), pNe(), SF(), zTo(), vFo = "cloud-subagent-kickoff:";
    }
  }),
  AVh,
  _Fo,
  RVh,
  MVh,
  q6_ = W({
    "cloudAgentLoader.js"() {
      "use strict";

      I(), YD(), Sc(), ii(), Rp(), dH(), W4n(), c4n(), xVh(), cB(), If(), fEe(), PVt(), Qzt(), b1t(), MKt(), AVh = w4h, _Fo = 4096, RVh = 64, MVh = class {
        constructor(e) {
          this.options = e, this._appliedWorkflowStatusOffsetKeys = new Map();
        }
        _workflowStatusHistory(e) {
          return {
            appliedOffsetKey: () => this._appliedWorkflowStatusOffsetKeys.get(e),
            rowUpdatedAtMs: () => this.options.getAgentRowUpdatedAtMs?.(e),
            recordApplied: t => {
              const n = this._appliedWorkflowStatusOffsetKeys.get(e);
              (n === void 0 || MZ(t, n) > 0) && this._appliedWorkflowStatusOffsetKeys.set(e, t);
            }
          };
        }
        async _loadPendingKickoffPromptFromDetailedComposer(e, t) {
          try {
            const r = (await (await this.options.aiService.backgroundComposerClient()).getBackgroundComposerInfo(new Y8e({
              bcId: e
            }))).composer;
            if (!r) return;
            const s = await W6_(r, this.options.selectedContextService, this.options.structuredLogService, t);
            return s && this.options.cloudAgentCacheService.savePendingKickoffPrompt(e, s), s;
          } catch (n) {
            this.options.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to seed kickoff prompt from detailed composer", {
              bcId: e,
              error: n instanceof Error ? n : void 0
            });
            return;
          }
        }
        async load(e, t = !1) {
          if (t) {
            await this._startStream(e, Fqi.HEADER_ONLY);
            return;
          }
          const n = this.options.cloudAgentCacheService.loadState(e).catch(() => {}),
            i = this.options.cloudAgentCacheService.loadPendingKickoffPrompt(e).catch(() => {}),
            {
              cloudStream: r,
              initialState: s,
              turnWindowSize: o,
              turnWindowLimit: a
            } = await this._startStream(e, Fqi.FULL, n, this.options.getChatBlobStore(e));
          return this._hydrateComposer({
            bcId: e,
            cloudStream: r,
            initialState: s,
            turnWindowSize: o,
            turnWindowLimit: a,
            cachedStatePromise: n,
            pendingKickoffPromptPromise: i
          });
        }
        async _startStream(e, t, n, i) {
          const r = new Set(),
            s = new Set(),
            o = new Set();
          let a = Promise.resolve(),
            c = !1;
          const l = (F, H) => {
              a = a.then(async () => {
                if (!c) {
                  try {
                    this.options.onWorkflowStatus?.(e, F, H);
                  } catch (B) {
                    this.options.structuredLogService.error("background_composer", "CloudAgentRepository: Error in workflow status callback", B instanceof Error ? B : void 0, {
                      bcId: e,
                      status: F
                    });
                  }
                  for (const B of o) {
                    if (c) return;
                    try {
                      await B(F);
                    } catch (G) {
                      this.options.structuredLogService.error("background_composer", "CloudAgentRepository: Error in workflow status listener", G instanceof Error ? G : void 0, {
                        bcId: e,
                        status: F
                      });
                    }
                  }
                }
              }).catch(B => {
                this.options.structuredLogService.error("background_composer", "CloudAgentRepository: Unexpected workflow status dispatch failure", B instanceof Error ? B : void 0, {
                  bcId: e,
                  status: F
                });
              });
            },
            u = [],
            h = [];
          let p = !1;
          const g = (F, H) => {
              if (this.options.onInteractionUpdateFanout?.(e, F, r.size), r.size === 0) {
                u.push({
                  update: F,
                  offsetKey: H
                }), u.length > _Fo && (u.shift(), p || (p = !0, this.options.structuredLogService.debug("background_composer", "CloudAgentRepository: pre-attach interaction update buffer overflow; oldest updates dropped", {
                  bcId: e,
                  cap: _Fo
                })));
                return;
              }
              for (const B of r) B(F);
            },
            f = new Set();
          this.options.streams.get(e)?.abort(), this.options.onStreamOpen?.(e);
          const v = this.options.getHydrationTurnWindowSize?.(e),
            b = this.options.getHydrationTurnWindowLimit?.(e) ?? v,
            y = new VLo(e, g, this.options.aiService, this.options.cloudAgentCacheService, this.options.structuredLogService, (F, H) => {
              l(F, H);
            }, (F, H) => {
              for (const B of s) B(F, H);
            }, this.options.experimentService, this.options.onAgentName === void 0 ? void 0 : F => this.options.onAgentName(e, F), this.options.metricsService, n, v, i, this._workflowStatusHistory(e), t);
          this.options.streams.set(e, y), y.interactionQueryListeners.add(F => {
            if (f.size === 0) {
              h.push({
                query: F,
                offsetKey: y.getLatestOffsetKey()
              }), h.length > RVh && h.shift();
              return;
            }
            for (const H of f) H(F);
          });
          const w = () => {
            const F = y.getConversationStateOffsetKey();
            if (F === void 0 || F.length === 0) return;
            const H = G => G !== void 0 && MZ(G, F) <= 0,
              B = G => {
                for (let j = G.length - 1; j >= 0; j--) H(G[j].offsetKey) && G.splice(j, 1);
              };
            B(u), B(h);
          };
          y.conversationStateListeners.add(w);
          let E;
          const x = new Promise((F, H) => {
            E = setTimeout(() => H(new Error("Timed out waiting for initial conversation state")), AVh);
          });
          let A;
          try {
            A = await Promise.race([y.ready, x]);
          } catch (F) {
            throw y.abort(), this.options.streams.get(e) === y && this.options.streams.delete(e), F;
          } finally {
            E && clearTimeout(E);
          }
          const M = this.options.streams.get(e);
          if (y.isAborted || M !== y) throw y.abort(), M === y && this.options.streams.delete(e), new Ml();
          const D = this.options.onPinnedWorkerOffline,
            L = D === void 0 ? void 0 : y.pinnedWorkerOffline.onChange(F => {
              this.options.activeStreams.get(e) === O && D(e, F);
            }),
            O = {
              bcId: e,
              abortController: y.abortController,
              connected: y.connected,
              conversationState: y.conversationState,
              getLatestOffsetKey: () => y.getLatestOffsetKey(),
              getLatestAdmittedCustomModeStateBlobId: () => y.getLatestAdmittedCustomModeStateBlobId(),
              getLatestVideoAnnotationsBlobIdState: () => y.getLatestVideoAnnotationsBlobIdState(),
              getLatestVoiceCallsBlobIdState: () => y.getLatestVoiceCallsBlobIdState(),
              getConversationStateOffsetKey: () => y.getConversationStateOffsetKey(),
              getCurrentSubagentRunsByParentToolCallId: y.getCurrentSubagentRunsByParentToolCallId,
              getLatestNumCompletedTurns: () => y.getLatestNumCompletedTurns(),
              getLatestSuggestedRepoNames: () => y.getLatestSuggestedRepoNames(),
              getLatestUserFacingErrorDetails: () => y.getLatestUserFacingErrorDetails(),
              getLatestResubmitSkippedOffsetKey: () => y.getLatestResubmitSkippedOffsetKey(),
              clearUserFacingErrorDetails: () => y.clearUserFacingErrorDetails(),
              clearUserFacingErrorDetailsWithRestore: () => y.clearUserFacingErrorDetailsWithRestore(),
              streamError: y.streamError,
              clearStreamError: () => y.clearStreamError(),
              pinnedWorkerOffline: y.pinnedWorkerOffline,
              debugInjectStreamMessage: F => y.debugInjectStreamMessage(F),
              interactionUpdateListeners: r,
              interactionQueryListeners: f,
              conversationStateListeners: y.conversationStateListeners,
              admittedCustomModeStateListeners: y.admittedCustomModeStateListeners,
              videoAnnotationsBlobIdListeners: y.videoAnnotationsBlobIdListeners,
              voiceCallsBlobIdListeners: y.voiceCallsBlobIdListeners,
              suggestedRepoNamesListeners: y.suggestedRepoNamesListeners,
              newInitialStateListeners: s,
              workflowStatusListeners: o,
              blobStore: y.blobStore,
              get participantsByUserId() {
                return y.participantsByUserId;
              },
              requestReconnect: () => y.requestReconnect(),
              isStreamLoopExited: () => y.streamLoopExited,
              isTerminalParked: () => y.terminalParked,
              waitForNetworkInitialState: () => y.waitForNetworkInitialState(),
              getLastStreamActivityAtMs: () => y.getLastStreamActivityAtMs(),
              takePendingInteractionUpdates: () => (w(), u.splice(0)),
              takePendingInteractionQueries: () => (w(), h.splice(0).map(F => F.query)),
              abort: () => {
                c = !0, L?.dispose(), this.options.activeStreams.get(e) === O && D?.(e, !1), (u.length > 0 || h.length > 0) && this.options.structuredLogService.info("background_composer", "CloudAgentRepository: stream aborted with undelivered pre-attach interaction updates", {
                  bcId: e,
                  droppedUpdateCount: u.length,
                  droppedQueryCount: h.length,
                  hadInteractionListeners: r.size > 0,
                  latestOffsetKey: y.getLatestOffsetKey(),
                  newestDroppedOffsetKey: u[u.length - 1]?.offsetKey
                }), r.clear(), f.clear(), y.interactionQueryListeners.clear(), y.conversationStateListeners.clear(), y.admittedCustomModeStateListeners.clear(), y.videoAnnotationsBlobIdListeners.clear(), y.voiceCallsBlobIdListeners.clear(), y.suggestedRepoNamesListeners.clear(), s.clear(), o.clear(), u.length = 0, h.length = 0, y.abort();
              }
            };
          return this.options.activeStreams.set(e, O), D?.(e, y.pinnedWorkerOffline.value), this.options.notifyActiveStreamAttached(e, O), {
            cloudStream: y,
            initialState: A,
            turnWindowSize: v,
            turnWindowLimit: b
          };
        }
        async _hydrateComposer(e) {
          const {
              bcId: t,
              cloudStream: n,
              initialState: i,
              turnWindowLimit: r,
              cachedStatePromise: s,
              pendingKickoffPromptPromise: o
            } = e,
            a = Q5(this.options.modelConfigService.getModelConfig("background-composer"), t);
          a.createdFromBackgroundAgent = {
            bcId: t,
            shouldStreamMessages: !0,
            kickoffMessageId: void 0
          };
          const c = new h0t();
          a.conversationActionManager = c;
          const l = FXi(a),
            u = kTe(this.options.instantiationService, t, {
              savedCapabilityData: [],
              providedHandle: l
            });
          a.capabilities = u;
          let h = i.tokenDetails;
          try {
            const p = await s;
            this.options.structuredLogService.info("background_composer", "CloudAgentRepository: cache bootstrap result", {
              bcId: t,
              cacheHit: !!p?.state
            });
            const g = n.conversationState.value ?? i;
            h = g.tokenDetails, a.conversationState = g;
            const f = g === p?.state ? "cache" : "initialState",
              v = Date.now();
            let b = await o;
            !b && g.turns.length === 0 && (b = await this._loadPendingKickoffPromptFromDetailedComposer(t, n.blobStore));
            const y = V6_(g, b);
            y.kickoffMessageId && (a.createdFromBackgroundAgent = {
              ...a.createdFromBackgroundAgent,
              kickoffMessageId: y.kickoffMessageId
            }), y.shouldClearPendingKickoffPrompt && this.options.cloudAgentCacheService.deletePendingKickoffPrompt(t);
            const w = this.options.getHydrationBackgroundComposerStatus?.(t),
              E = w === yo.RUNNING || w === yo.CREATING,
              x = K9t(this.options.getHydrationSideChatSeedTurnCount?.(t), g.turns.length),
              A = async (D, L) => {
                const O = eEe({
                    conversationState: g,
                    blobStore: n.blobStore,
                    instantiationService: this.options.instantiationService,
                    selectedContextService: this.options.selectedContextService,
                    structuredLogService: this.options.structuredLogService,
                    kickoffMessageId: y.kickoffMessageId,
                    maxTurns: D,
                    existingConversationMap: L?.conversationMap ?? y.existingConversationMap,
                    existingConversationHeaders: L?.conversationHeaders ?? y.existingConversationHeaders,
                    enableLazyStepLoading: !0,
                    onlyLastStepForCompletedTurns: !0,
                    lastTurnPending: E,
                    skipLeadingTurns: x,
                    backgroundComposerSource: this.options.getHydrationBackgroundComposerSource?.(t),
                    conversationParentAgentId: this.options.getHydrationParentAgentId?.(t),
                    resolveMessageSenderLabel: v4h({
                      viewerAuthId: this.options.getViewerAuthId?.(),
                      participantsByUserId: n.participantsByUserId
                    }),
                    latestSubagentRunsByParentToolCallId: n.getCurrentSubagentRunsByParentToolCallId
                  }),
                  F = this.options.clientRowKeyHints?.(t);
                return F === void 0 ? O : O.then(H => H4n(H, F.hints, F.turnKeys));
              };
            let M = await A(r);
            if (r !== void 0) {
              const D = Math.max(0, g.turns.length - x),
                L = await n4h({
                  currentLimit: r,
                  pageSize: r,
                  availableTurns: D,
                  hydrated: M,
                  populate: (O, F) => A(O, F)
                });
              M = L.hydrated, L.limit !== r && this.options.onHydrationTurnWindowLimitGrown?.(t, L.limit);
            }
            a.unifiedMode = g6n(g.mode), a.conversationMap = M.conversationMap, a.fullConversationHeadersOnly = M.conversationHeaders, a.todos = M.todos, a.latestCloudAgentTurnRequestId = M.latestAgentTurnRequestId, this.options.placeholderResolvers.set(t, M.resolvePlaceholder), this.options.structuredLogService.info("background_composer", `CloudAgentRepository: ${f} hydration applied`, {
              bcId: t,
              headers: M.conversationHeaders.length,
              elapsedMs: Date.now() - v
            }), this.options.onInitialStateHydrated?.(t, g, y.kickoffMessageId, E);
          } catch (p) {
            this.options.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to populate conversation from state", p instanceof Error ? p : void 0, {
              bcId: t
            }), a.conversationLoadError = p instanceof Error && p.message.length > 0 ? p.message : String(p);
          }
          return Object.assign(a, UMo(h, !0)), a;
        }
      };
    }
  });
function DVh(e, t) {
  let n = !1;
  return i => {
    n || (n = !0, Vr(new Error(`AgentReference used after dispose (stableId=${e}, access=${i}, via=${t})`)));
  };
}
function r2e() {
  return fYt;
}
function z6_(e) {
  const t = Promise.reject(new Yor({
    stableId: e.stableId,
    agentId: e.agentId,
    operation: "workspaceFactory.load"
  }));
  return t.catch(() => {}), t;
}
function K6_(e) {
  const {
    agentId: t,
    stableId: n
  } = e;
  return Object.freeze({
    load: () => z6_({
      agentId: t,
      stableId: n
    }),
    workspace: OVh
  });
}
function Y6_(e) {
  const t = Object.freeze({
    composerId: e,
    hasLoaded: !1,
    text: "",
    richText: "",
    status: "none",
    context: zS(),
    fullConversationHeadersOnly: r2e(),
    conversationMap: Object.freeze({}),
    generatingBubbleIds: r2e(),
    codeBlockData: Object.freeze({}),
    originalFileStates: Object.freeze({}),
    newlyCreatedFiles: r2e(),
    newlyCreatedFolders: r2e(),
    capabilities: r2e(),
    capabilityContexts: r2e(),
    subComposerIds: r2e(),
    todos: r2e(),
    allAttachedFileCodeChunksUris: new Set(),
    modelConfig: {
      modelName: "",
      maxMode: !1
    }
  });
  return Object.freeze({
    composerId: e,
    data: t,
    setData: () => {},
    restore: async () => {}
  });
}
function X6_(e) {
  return new FVh(e.header, e.composerId, e.agentId, e.stableId);
}
function Z6_(e, t = DVh(e, "tombstone")) {
  const n = new Proxy(function () {}, {
    get(i, r) {
      if (r !== "then") return r === "isDisposed" ? !0 : r === Symbol.iterator ? function* () {} : r === Symbol.toPrimitive || r === "toString" || r === "valueOf" ? () => "" : (t(String(r)), n);
    },
    apply() {
      return t("call"), n;
    }
  });
  return n;
}
var Yor,
  fYt,
  PVh,
  bFo,
  LVh,
  NVh,
  OVh,
  FVh,
  Q6_ = W({
    "disposedAgentReferenceTombstone.js"() {
      "use strict";

      I(), ii(), lL(), L1(), Yor = class extends Error {
        constructor(e) {
          super(`Cannot ${e.operation}: agent reference is disposed and agent is no longer loaded (agentId=${e.agentId}, stableId=${e.stableId})`), this.name = "AgentReferenceDisposedError";
        }
      }, fYt = Object.freeze([]), PVh = new v4(void 0), bFo = fYt, LVh = new v4(bFo), NVh = Object.freeze({
        slashMenuItems: new v4(r2e()),
        mcpServers: new v4(fYt),
        defaultBranches: new v4(fYt),
        branchOptionsByRepo: new v4(fYt),
        notifyBranchPickerOpened: () => {},
        applySelectionSideEffects: () => {},
        applySkillSelectionSideEffects: () => {},
        toggleMcpServer: () => {},
        getMentionItems: async () => [],
        resolvePastChatFirstPrompt: async () => {},
        dispose: () => {}
      }), OVh = new v4(void 0), FVh = class {
        constructor(e, t, n, i) {
          this.header = e, this._composerId = t, this._agentId = n, this._stableId = i;
        }
        get composerDataHandle() {
          return this._composerDataHandle ??= Y6_(this._composerId);
        }
        get workspaceFactory() {
          return this._workspaceFactory ??= K6_({
            agentId: this._agentId,
            stableId: this._stableId
          });
        }
        get report() {
          return this._report ??= DVh(this._stableId, "stand-in");
        }
      };
    }
  });
function J6_(e) {
  return Ia(e) ? !0 : gko(e) && !yqt(e);
}
async function BVh(e) {
  let t,
    n = 0;
  for (let i = 0; i < UVh; i++) {
    if (i > 0 && (await $l(ZXe(i - 1, $Vh, HVh, e.randomFn))), e.isDisposed?.()) throw new Ml();
    n++;
    try {
      await e.getClient().pauseBackgroundComposer({
        bcId: e.bcId
      });
      return;
    } catch (r) {
      if (yQi(r)) return;
      if (t = r, !J6_(r)) break;
    }
  }
  throw e.structuredLogService.warn("background_composer", "Failed to signal cloud agent abort", {
    bcId: e.bcId,
    attempts: String(n),
    error: t instanceof Error ? t : void 0
  }), t;
}
var UVh,
  $Vh,
  HVh,
  WVh = W({
    "cloudAgentAbort.js"() {
      "use strict";

      I(), Sc(), gn(), ii(), Bv(), UVh = 4, $Vh = 250, HVh = 2e3;
    }
  });
function Xor(e, t) {
  if (Object.is(e, t)) return !0;
  if (typeof e == "string" || typeof t == "string" || e === null || t === null || typeof e != "object" || typeof t != "object") return !1;
  const n = Array.isArray(e),
    i = Array.isArray(t);
  if (n !== i) return !1;
  if (n && i) {
    if (e.length !== t.length) return !1;
    for (let c = 0; c < e.length; c++) if (!Xor(e[c], t[c])) return !1;
    return !0;
  }
  const r = e,
    s = t,
    o = Object.keys(r),
    a = new Set();
  for (const c of o) if (a.add(c), !Xor(r[c], s[c])) return !1;
  for (const c of Object.keys(s)) if (!a.has(c) && !Xor(void 0, s[c])) return !1;
  return !0;
}
function yFo(e, t) {
  return Xor(e, t);
}
var SFo = W({
  "pullRequestStateEquivalence.js"() {
    "use strict";

    I();
  }
});
function e4_(e, t, n) {
  if (e.rowUpdatedAtMs === void 0 || e.isArchived === !0 || e.isKilled === !0 || e.workflowStatus !== void 0 && $Lo(e.workflowStatus) || e.status === void 0 || e.status === yo.UNSPECIFIED || e.status === yo.ERROR || e.status === yo.EXPIRED) return !1;
  const i = t === void 0 ? 0 : gtr(t) ?? 0;
  return e.rowUpdatedAtMs > Math.max(i, n ?? 0);
}