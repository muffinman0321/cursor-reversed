function aUf(t) {
  const {
      legacyStatus: e,
      workflowStatus: n,
      isKilled: i,
      isProject: r
    } = t,
    s = i !== !0 && n === Oh.WAITING_FOR_BACKGROUND_WORK,
    o = e === void 0 ? void 0 : s && r && e !== Io.ERROR ? "done" : X2f({
      status: e,
      isKilled: i
    });
  return Hm0({
    composerDerivedStatus: t.composerDerivedStatus,
    cloudMappedStatus: o,
    isCloudStatusFromLoadedRun: t.isCloudStatusFromLoadedRun,
    isCloudTurnActive: i !== !0 && HKt({
      legacyStatus: e,
      workflowStatus: n
    }),
    projectHasBlockedWorker: t.projectHasBlockedWorker,
    holdParkedAsWorking: s && !r
  });
}
function lUf(t) {
  return aUf({
    legacyStatus: t.run.status,
    workflowStatus: t.run.workflowStatus,
    isKilled: t.run.isKilled,
    isProject: !1,
    composerDerivedStatus: t.composerDerivedStatus,
    isCloudStatusFromLoadedRun: !0,
    projectHasBlockedWorker: !1
  });
}
function Wm0(t) {
  const {
    composerDerivedStatus: e,
    cloudMappedStatus: n,
    isCloudTurnActive: i,
    isCloudStatusFromLoadedRun: r,
    holdParkedAsWorking: s
  } = t;
  return e === void 0 ? n ?? "done" : e === "needs_attention" || n === "needs_attention" ? "needs_attention" : e === "error" || n === "error" ? "error" : n === void 0 ? e : i ? r ? "in_progress" : e : s ? "in_progress" : "done";
}
var Zms = L({
  "agentStatusMapper.js"() {
    "use strict";

    E(), Xk(), sds(), Hu(), Qpe();
  }
});
function Jms(t) {
  const e = new Set(),
    n = [];
  for (const i of t) {
    if (e.has(i.id)) continue;
    e.add(i.id);
    const {
      delivery: r,
      ...s
    } = i;
    n.push(s);
  }
  return n;
}
function cUf(t) {
  return (t?.toLowerCase() ?? "").includes("not found") ? "not_found" : "unknown";
}
function efs(t) {
  return t.kind === "mcp_tool" ? "Run MCP tool" : t.headline.trim() || "Repository write";
}
function uUf(t) {
  const e = t.pullRequest;
  return e?.title ? e.title : e?.repository !== void 0 && e.number !== void 0 ? `${e.repository}#${e.number}` : t.target;
}
function dUf(t, e) {
  return Ts.from(t).code === tr.PermissionDenied ? {
    severity: "info",
    message: tfs
  } : {
    severity: "warning",
    message: `Couldn't ${e === "approved" ? "approve" : "deny"} the request: ${t instanceof Error ? t.message : String(t)}`
  };
}
var tfs,
  iPi,
  cVe = L({
    "agentLifecycleTypes.js"() {
      "use strict";

      E(), Gd(), tfs = "This request was already decided on another device or has expired.", iPi = Object.freeze([]);
    }
  });
function Bkl(t) {
  if (t instanceof Ukl || t instanceof Error && t.name === "CloudAgentForkedButNotLoadableError" && "forkedBcId" in t && typeof t.forkedBcId == "string") return t.forkedBcId;
}
async function Gm0({
  agentReference: t,
  modeId: e,
  message: n,
  options: i
}) {
  const r = t.composerDataHandle,
    s = r.data.unifiedMode,
    o = s !== e;
  o && r.setData("unifiedMode", e);
  try {
    await t.submitMessage(n, i);
  } catch (a) {
    throw o && r.setData("unifiedMode", s), a;
  }
}
var nfs,
  Ukl,
  OYt = L({
    "agentRepositoryService.js"() {
      "use strict";

      E(), cVe(), nfs = class extends Error {
        constructor(t) {
          const e = t.backendMessage || "unknown error";
          super(`Agent queue mutation failed (${t.operation}) for ${t.agentId}: ${e}`), this.name = "AgentQueueMutationError", this.operation = t.operation, this.reason = cUf(t.backendMessage), this.agentId = t.agentId, this.backendMessage = e;
        }
      }, Ukl = class extends Error {
        constructor(t, e) {
          super(`Cloud agent forked as ${t} but could not be loaded yet`, e?.cause !== void 0 ? {
            cause: e.cause
          } : void 0), this.name = "CloudAgentForkedButNotLoadableError", this.forkedBcId = t;
        }
      };
    }
  }),
  hUf,
  pUf,
  qm0 = L({
    "cloudAgentChatBlobStore.js"() {
      "use strict";

      E(), Hu(), Kg(), ta(), fT(), nKt(), O2n(), hUf = 16, pUf = class {
        constructor(t, e, n) {
          this.cachedBlobKeys = new Set(), this._abortController = new AbortController(), this._remoteSemaphore = new cat(hUf), this._cacheReads = 0, this._networkReads = 0;
          const i = this._abortController.signal;
          this._store = _Et({
            getBlobFromCache: r => e.getBlob(t, r),
            getBlobFromRemote: r => this._remoteSemaphore.withSemaphore(async () => (i.throwIfAborted(), (await (await n.backgroundComposerClient()).getBlobForAgentKV(new Tqe({
              bcId: t,
              blobId: r
            }), {
              signal: i,
              headers: bh(xi())
            })).blobData)),
            setBlobInCache: (r, s) => {
              i.aborted || e.setBlob(t, r, s);
            },
            onBlobResolved: (r, s, o) => {
              this.cachedBlobKeys.add(RG(r)), o === "cache" ? this._cacheReads++ : this._networkReads++;
            }
          });
        }
        async getBlob(t, e) {
          const n = this._abortController.signal;
          n.throwIfAborted();
          const i = await this._store.getBlob(e);
          return n.throwIfAborted(), i;
        }
        hasBlobCached(t) {
          return this.cachedBlobKeys.has(RG(t));
        }
        get readCounts() {
          return {
            cache: this._cacheReads,
            network: this._networkReads
          };
        }
        dispose() {
          this._abortController.abort(), this._store.clear();
        }
      };
    }
  });
function mUf(t) {
  const {
    diffStats: e,
    composerLines: n
  } = t;
  return e ? {
    files: e.totalFiles,
    added: e.totalAdded,
    removed: e.totalRemoved
  } : {
    files: 0,
    added: n.totalLinesAdded ?? 0,
    removed: n.totalLinesRemoved ?? 0
  };
}
var fUf = L({
  "cloudCommittedDiffCounts.js"() {
    "use strict";

    E();
  }
});
function gUf(t) {
  return t?.startsWith(jkl) === !0;
}
function vUf(t) {
  if (t?.action) switch (t.action.case) {
    case "userMessageAction":
      return t.action.value.userMessage;
    case "subscriptionNotificationAction":
      return t.action.value.notifications.at(-1);
    case "startPlanAction":
      return t.action.value.userMessage;
    case void 0:
      return;
    default:
      return;
  }
}
async function _Uf(t, e, n) {
  const i = t.selectedContext ? await ZAn(Yp(), t.selectedContext, n, e) : {},
    r = t.simulatedMsgReason,
    s = r !== void 0 && r !== Ou.UNSPECIFIED,
    o = exi(t.simulatedMessageMetadata);
  return new ky({
    type: qr.HUMAN,
    text: t.text ?? "",
    richText: t.richText,
    isSimulatedMsg: t.isSimulatedMsg,
    ...(s && {
      simulatedMsgReason: r,
      ...(o !== void 0 && {
        simulatedMessageMetadata: o
      })
    }),
    ...i
  });
}
async function zm0(t, e, n, i) {
  const r = vUf(t.originalConversationAction);
  if (!r) return;
  const s = await _Uf(r, n, i),
    o = await e.getContextObjectFromPopulatedConversationMessage(s, r.selectedContext),
    a = r.simulatedMsgReason,
    l = a !== void 0 && a !== Ou.UNSPECIFIED,
    c = exi(r.simulatedMessageMetadata),
    u = s.text ?? "",
    d = s.richText && mzt(s.richText);
  if (u.trim().length > 0 || (d?.trim().length ?? 0) > 0 || XCi(o)) return {
    text: u,
    richText: d && d.length > 0 ? d : void 0,
    messageId: r.messageId,
    context: o,
    isSimulatedMsg: r.isSimulatedMsg,
    ...(l && {
      simulatedMsgReason: a
    }),
    ...(l && c !== void 0 && {
      simulatedMessageMetadata: c
    })
  };
}
async function Vm0(t, e) {
  let n;
  const i = [];
  for (const r of t) {
    const s = Z2f(r),
      o = vUf(r.conversationAction);
    if (o === void 0 || (o.selectedContext?.selectedImages.length ?? 0) === 0) {
      i.push(s);
      continue;
    }
    try {
      n ??= e.getBlobStore();
      const a = await _Uf(o, e.structuredLogService, await n),
        {
          selectedImages: l
        } = await e.selectedContextService.getContextObjectFromPopulatedConversationMessage(a, void 0);
      i.push(l !== void 0 && l.length > 0 ? {
        ...s,
        contextOverride: {
          ...Ly(),
          selectedImages: l
        }
      } : s);
    } catch (a) {
      e.structuredLogService.warn("background_composer", "CloudAgentRepository: failed to hydrate queued follow-up images", {
        followupId: r.followupId,
        error: a instanceof Error ? a : void 0
      }), i.push(s);
    }
  }
  return i;
}
function X4e(t) {
  const e = t?.trim();
  return e && e.length > 0 ? e : void 0;
}
function Km0(t) {
  const e = X4e(t.subagentComposerId);
  if (e === void 0) return;
  const n = X4e(t.parentToolCallId);
  for (const i of Object.values(t.parentHandle?.data.conversationMap ?? {})) {
    const r = i?.toolFormerData;
    if (r?.tool !== St.TASK_V2) continue;
    const s = r.toolCall?.tool.case === "taskToolCall" ? r.toolCall.tool.value.args : void 0,
      o = r.toolCall?.tool.case === "taskToolCall" ? r.toolCall.tool.value.result : void 0,
      a = o?.result.case === "success" ? X4e(o.result.value.agentId) : void 0,
      l = [X4e(r.additionalData?.subagentComposerId), X4e(s?.agentId), X4e(s?.resume), a],
      c = X4e(r.toolCallId),
      u = n !== void 0 && (c === n || i.bubbleId === n);
    if (n !== void 0 && !u || n === void 0 && !l.includes(e)) continue;
    const d = X4e(r.params?.prompt) ?? X4e(s?.prompt) ?? X4e(s?.description) ?? X4e(r.params?.description);
    if (d === void 0) continue;
    const h = n ?? c ?? i.bubbleId;
    return {
      text: d,
      richText: d,
      messageId: `${jkl}${h}`,
      subagentSpawnTaskToolCallId: h
    };
  }
}
function bUf(t) {
  if (!t) return {
    existingConversationMap: {},
    existingConversationHeaders: [],
    kickoffMessageId: void 0,
    shouldClearPendingKickoffPrompt: !1
  };
  const e = t.text,
    n = t.richText;
  if (!(e.trim().length > 0 || (n?.trim().length ?? 0) > 0 || XCi(t.context))) return {
    existingConversationMap: {},
    existingConversationHeaders: [],
    kickoffMessageId: void 0,
    shouldClearPendingKickoffPrompt: !0
  };
  const r = t.messageId,
    s = t.simulatedMsgReason === Ou.SUBSCRIPTION ? Iyf({
      text: e,
      metadata: {
        title: t.simulatedMessageMetadata?.title,
        url: t.simulatedMessageMetadata?.url
      }
    }) : void 0,
    o = {
      ...Q_(),
      type: qr.HUMAN,
      text: e,
      richText: n ?? e,
      isSimulatedMsg: t.isSimulatedMsg,
      simulatedMsgReason: t.simulatedMsgReason,
      simulatedMessageMetadata: t.simulatedMessageMetadata,
      ...(s !== void 0 ? {
        eventNotification: s
      } : {}),
      subagentSpawnTaskToolCallId: t.subagentSpawnTaskToolCallId,
      context: t.context ? JSON.parse(JSON.stringify(t.context)) : void 0,
      bubbleId: r
    };
  return {
    existingConversationMap: {
      [o.bubbleId]: o
    },
    existingConversationHeaders: [_R(o)],
    kickoffMessageId: r,
    shouldClearPendingKickoffPrompt: !1
  };
}
function Ym0(t, e) {
  return e ? t.turns.length > 0 ? {
    existingConversationMap: {},
    existingConversationHeaders: [],
    kickoffMessageId: void 0,
    shouldClearPendingKickoffPrompt: !0
  } : bUf(e) : {
    existingConversationMap: {},
    existingConversationHeaders: [],
    kickoffMessageId: void 0,
    shouldClearPendingKickoffPrompt: !1
  };
}
var jkl,
  yUf = L({
    "cloudAgentKickoffHydration.js"() {
      "use strict";

      E(), Ef(), Su(), ju(), Lu(), Vg(), Qpe(), IM(), S$(), v4e(), KI(), ful(), jkl = "cloud-subagent-kickoff:";
    }
  }),
  SUf,
  $kl,
  kUf,
  wUf,
  Xm0 = L({
    "cloudAgentLoader.js"() {
      "use strict";

      E(), TP(), _a(), bi(), Hu(), S$(), W2i(), s2i(), yUf(), FB(), Vg(), ZPe(), ATt(), LKt(), iKt(), O2n(), SUf = XLf, $kl = 4096, kUf = 64, wUf = class {
        constructor(t) {
          this.options = t, this._appliedWorkflowStatusOffsetKeys = new Map();
        }
        _workflowStatusHistory(t) {
          return {
            appliedOffsetKey: () => this._appliedWorkflowStatusOffsetKeys.get(t),
            rowUpdatedAtMs: () => this.options.getAgentRowUpdatedAtMs?.(t),
            recordApplied: e => {
              const n = this._appliedWorkflowStatusOffsetKeys.get(t);
              (n === void 0 || ole(e, n) > 0) && this._appliedWorkflowStatusOffsetKeys.set(t, e);
            }
          };
        }
        async _loadPendingKickoffPromptFromDetailedComposer(t, e) {
          try {
            const r = (await (await this.options.aiService.backgroundComposerClient()).getBackgroundComposerInfo(new xqe({
              bcId: t
            }))).composer;
            if (!r) return;
            const s = await zm0(r, this.options.selectedContextService, this.options.structuredLogService, e);
            return s && this.options.cloudAgentCacheService.savePendingKickoffPrompt(t, s), s;
          } catch (n) {
            this.options.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to seed kickoff prompt from detailed composer", {
              bcId: t,
              error: n instanceof Error ? n : void 0
            });
            return;
          }
        }
        async load(t, e = !1) {
          if (e) {
            await this._startStream(t, $Jr.HEADER_ONLY);
            return;
          }
          const n = this.options.cloudAgentCacheService.loadState(t).catch(() => {}),
            i = this.options.cloudAgentCacheService.loadPendingKickoffPrompt(t).catch(() => {}),
            {
              cloudStream: r,
              initialState: s,
              turnWindowSize: o,
              turnWindowLimit: a
            } = await this._startStream(t, $Jr.FULL, n, this.options.getChatBlobStore(t));
          return this._hydrateComposer({
            bcId: t,
            cloudStream: r,
            initialState: s,
            turnWindowSize: o,
            turnWindowLimit: a,
            cachedStatePromise: n,
            pendingKickoffPromptPromise: i
          });
        }
        async _startStream(t, e, n, i) {
          const r = new Set(),
            s = new Set(),
            o = new Set();
          let a = Promise.resolve(),
            l = !1;
          const c = (M, N) => {
              a = a.then(async () => {
                if (!l) {
                  try {
                    this.options.onWorkflowStatus?.(t, M, N);
                  } catch (O) {
                    this.options.structuredLogService.error("background_composer", "CloudAgentRepository: Error in workflow status callback", O instanceof Error ? O : void 0, {
                      bcId: t,
                      status: M
                    });
                  }
                  for (const O of o) {
                    if (l) return;
                    try {
                      await O(M);
                    } catch (U) {
                      this.options.structuredLogService.error("background_composer", "CloudAgentRepository: Error in workflow status listener", U instanceof Error ? U : void 0, {
                        bcId: t,
                        status: M
                      });
                    }
                  }
                }
              }).catch(O => {
                this.options.structuredLogService.error("background_composer", "CloudAgentRepository: Unexpected workflow status dispatch failure", O instanceof Error ? O : void 0, {
                  bcId: t,
                  status: M
                });
              });
            },
            u = [],
            d = [];
          let h = !1;
          const p = (M, N) => {
              if (this.options.onInteractionUpdateFanout?.(t, M, r.size), r.size === 0) {
                u.push({
                  update: M,
                  offsetKey: N
                }), u.length > $kl && (u.shift(), h || (h = !0, this.options.structuredLogService.debug("background_composer", "CloudAgentRepository: pre-attach interaction update buffer overflow; oldest updates dropped", {
                  bcId: t,
                  cap: $kl
                })));
                return;
              }
              for (const O of r) O(M);
            },
            f = new Set();
          this.options.streams.get(t)?.abort(), this.options.onStreamOpen?.(t);
          const g = this.options.getHydrationTurnWindowSize?.(t),
            _ = this.options.getHydrationTurnWindowLimit?.(t) ?? g,
            b = new Kbl(t, p, this.options.aiService, this.options.cloudAgentCacheService, this.options.structuredLogService, (M, N) => {
              c(M, N);
            }, (M, N) => {
              for (const O of s) O(M, N);
            }, this.options.experimentService, this.options.onAgentName === void 0 ? void 0 : M => this.options.onAgentName(t, M), this.options.metricsService, n, g, i, this._workflowStatusHistory(t), e);
          this.options.streams.set(t, b), b.interactionQueryListeners.add(M => {
            if (f.size === 0) {
              d.push({
                query: M,
                offsetKey: b.getLatestOffsetKey()
              }), d.length > kUf && d.shift();
              return;
            }
            for (const N of f) N(M);
          });
          const y = () => {
            const M = b.getConversationStateOffsetKey();
            if (M === void 0 || M.length === 0) return;
            const N = U => U !== void 0 && ole(U, M) <= 0,
              O = U => {
                for (let j = U.length - 1; j >= 0; j--) N(U[j].offsetKey) && U.splice(j, 1);
              };
            O(u), O(d);
          };
          b.conversationStateListeners.add(y);
          let S;
          const k = new Promise((M, N) => {
            S = setTimeout(() => N(new Error("Timed out waiting for initial conversation state")), SUf);
          });
          let w;
          try {
            w = await Promise.race([b.ready, k]);
          } catch (M) {
            throw b.abort(), this.options.streams.get(t) === b && this.options.streams.delete(t), M;
          } finally {
            S && clearTimeout(S);
          }
          const T = this.options.streams.get(t);
          if (b.isAborted || T !== b) throw b.abort(), T === b && this.options.streams.delete(t), new Mc();
          const I = this.options.onPinnedWorkerOffline,
            A = I === void 0 ? void 0 : b.pinnedWorkerOffline.onChange(M => {
              this.options.activeStreams.get(t) === P && I(t, M);
            }),
            P = {
              bcId: t,
              abortController: b.abortController,
              connected: b.connected,
              conversationState: b.conversationState,
              getLatestOffsetKey: () => b.getLatestOffsetKey(),
              getLatestAdmittedCustomModeStateBlobId: () => b.getLatestAdmittedCustomModeStateBlobId(),
              getLatestVideoAnnotationsBlobIdState: () => b.getLatestVideoAnnotationsBlobIdState(),
              getLatestVoiceCallsBlobIdState: () => b.getLatestVoiceCallsBlobIdState(),
              getConversationStateOffsetKey: () => b.getConversationStateOffsetKey(),
              getCurrentSubagentRunsByParentToolCallId: b.getCurrentSubagentRunsByParentToolCallId,
              getLatestNumCompletedTurns: () => b.getLatestNumCompletedTurns(),
              getLatestSuggestedRepoNames: () => b.getLatestSuggestedRepoNames(),
              getLatestUserFacingErrorDetails: () => b.getLatestUserFacingErrorDetails(),
              getLatestResubmitSkippedOffsetKey: () => b.getLatestResubmitSkippedOffsetKey(),
              clearUserFacingErrorDetails: () => b.clearUserFacingErrorDetails(),
              clearUserFacingErrorDetailsWithRestore: () => b.clearUserFacingErrorDetailsWithRestore(),
              streamError: b.streamError,
              clearStreamError: () => b.clearStreamError(),
              pinnedWorkerOffline: b.pinnedWorkerOffline,
              debugInjectStreamMessage: M => b.debugInjectStreamMessage(M),
              interactionUpdateListeners: r,
              interactionQueryListeners: f,
              conversationStateListeners: b.conversationStateListeners,
              admittedCustomModeStateListeners: b.admittedCustomModeStateListeners,
              videoAnnotationsBlobIdListeners: b.videoAnnotationsBlobIdListeners,
              voiceCallsBlobIdListeners: b.voiceCallsBlobIdListeners,
              suggestedRepoNamesListeners: b.suggestedRepoNamesListeners,
              newInitialStateListeners: s,
              workflowStatusListeners: o,
              blobStore: b.blobStore,
              get participantsByUserId() {
                return b.participantsByUserId;
              },
              requestReconnect: () => b.requestReconnect(),
              isStreamLoopExited: () => b.streamLoopExited,
              isTerminalParked: () => b.terminalParked,
              waitForNetworkInitialState: () => b.waitForNetworkInitialState(),
              getLastStreamActivityAtMs: () => b.getLastStreamActivityAtMs(),
              takePendingInteractionUpdates: () => (y(), u.splice(0)),
              takePendingInteractionQueries: () => (y(), d.splice(0).map(M => M.query)),
              abort: () => {
                l = !0, A?.dispose(), this.options.activeStreams.get(t) === P && I?.(t, !1), (u.length > 0 || d.length > 0) && this.options.structuredLogService.info("background_composer", "CloudAgentRepository: stream aborted with undelivered pre-attach interaction updates", {
                  bcId: t,
                  droppedUpdateCount: u.length,
                  droppedQueryCount: d.length,
                  hadInteractionListeners: r.size > 0,
                  latestOffsetKey: b.getLatestOffsetKey(),
                  newestDroppedOffsetKey: u[u.length - 1]?.offsetKey
                }), r.clear(), f.clear(), b.interactionQueryListeners.clear(), b.conversationStateListeners.clear(), b.admittedCustomModeStateListeners.clear(), b.videoAnnotationsBlobIdListeners.clear(), b.voiceCallsBlobIdListeners.clear(), b.suggestedRepoNamesListeners.clear(), s.clear(), o.clear(), u.length = 0, d.length = 0, b.abort();
              }
            };
          return this.options.activeStreams.set(t, P), I?.(t, b.pinnedWorkerOffline.value), this.options.notifyActiveStreamAttached(t, P), {
            cloudStream: b,
            initialState: w,
            turnWindowSize: g,
            turnWindowLimit: _
          };
        }
        async _hydrateComposer(t) {
          const {
              bcId: e,
              cloudStream: n,
              initialState: i,
              turnWindowLimit: r,
              cachedStatePromise: s,
              pendingKickoffPromptPromise: o
            } = t,
            a = wF(this.options.modelConfigService.getModelConfig("background-composer"), e);
          a.createdFromBackgroundAgent = {
            bcId: e,
            shouldStreamMessages: !0,
            kickoffMessageId: void 0
          };
          const l = new jzt();
          a.conversationActionManager = l;
          const c = Gzt(a),
            u = mbe(this.options.instantiationService, e, {
              savedCapabilityData: [],
              providedHandle: c
            });
          a.capabilities = u;
          let d = i.tokenDetails;
          try {
            const h = await s;
            this.options.structuredLogService.info("background_composer", "CloudAgentRepository: cache bootstrap result", {
              bcId: e,
              cacheHit: !!h?.state
            });
            const p = n.conversationState.value ?? i;
            d = p.tokenDetails, a.conversationState = p;
            const f = p === h?.state ? "cache" : "initialState",
              g = Date.now();
            let _ = await o;
            !_ && p.turns.length === 0 && (_ = await this._loadPendingKickoffPromptFromDetailedComposer(e, n.blobStore));
            const b = Ym0(p, _);
            b.kickoffMessageId && (a.createdFromBackgroundAgent = {
              ...a.createdFromBackgroundAgent,
              kickoffMessageId: b.kickoffMessageId
            }), b.shouldClearPendingKickoffPrompt && this.options.cloudAgentCacheService.deletePendingKickoffPrompt(e);
            const y = this.options.getHydrationBackgroundComposerStatus?.(e),
              S = y === Io.RUNNING || y === Io.CREATING,
              k = utt(this.options.getHydrationSideChatSeedTurnCount?.(e), p.turns.length),
              w = async (I, A) => {
                const P = Hpe({
                    conversationState: p,
                    blobStore: n.blobStore,
                    instantiationService: this.options.instantiationService,
                    selectedContextService: this.options.selectedContextService,
                    structuredLogService: this.options.structuredLogService,
                    kickoffMessageId: b.kickoffMessageId,
                    maxTurns: I,
                    existingConversationMap: A?.conversationMap ?? b.existingConversationMap,
                    existingConversationHeaders: A?.conversationHeaders ?? b.existingConversationHeaders,
                    enableLazyStepLoading: !0,
                    onlyLastStepForCompletedTurns: !0,
                    lastTurnPending: S,
                    skipLeadingTurns: k,
                    backgroundComposerSource: this.options.getHydrationBackgroundComposerSource?.(e),
                    conversationParentAgentId: this.options.getHydrationParentAgentId?.(e),
                    resolveMessageSenderLabel: GLf({
                      viewerAuthId: this.options.getViewerAuthId?.(),
                      participantsByUserId: n.participantsByUserId
                    }),
                    latestSubagentRunsByParentToolCallId: n.getCurrentSubagentRunsByParentToolCallId
                  }),
                  M = this.options.clientRowKeyHints?.(e);
                return M === void 0 ? P : P.then(N => H2i(N, M.hints, M.turnKeys));
              };
            let T = await w(r);
            if (r !== void 0) {
              const I = Math.max(0, p.turns.length - k),
                A = await ALf({
                  currentLimit: r,
                  pageSize: r,
                  availableTurns: I,
                  hydrated: T,
                  populate: (P, M) => w(P, M)
                });
              T = A.hydrated, A.limit !== r && this.options.onHydrationTurnWindowLimitGrown?.(e, A.limit);
            }
            a.unifiedMode = MKt(p.mode), a.conversationMap = T.conversationMap, a.fullConversationHeadersOnly = T.conversationHeaders, a.todos = T.todos, a.latestCloudAgentTurnRequestId = T.latestAgentTurnRequestId, this.options.placeholderResolvers.set(e, T.resolvePlaceholder), this.options.structuredLogService.info("background_composer", `CloudAgentRepository: ${f} hydration applied`, {
              bcId: e,
              headers: T.conversationHeaders.length,
              elapsedMs: Date.now() - g
            }), this.options.onInitialStateHydrated?.(e, p, b.kickoffMessageId, S);
          } catch (h) {
            this.options.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to populate conversation from state", h instanceof Error ? h : void 0, {
              bcId: e
            }), a.conversationLoadError = h instanceof Error && h.message.length > 0 ? h.message : String(h);
          }
          return Object.assign(a, Jus(d, !0)), a;
        }
      };
    }
  });
function CUf(t, e) {
  let n = !1;
  return i => {
    n || (n = !0, Sr(new Error(`AgentReference used after dispose (stableId=${t}, access=${i}, via=${e})`)));
  };
}
function uVe() {
  return yPn;
}
function Qm0(t) {
  const e = Promise.reject(new ifs({
    stableId: t.stableId,
    agentId: t.agentId,
    operation: "workspaceFactory.load"
  }));
  return e.catch(() => {}), e;
}
function Zm0(t) {
  const {
    agentId: e,
    stableId: n
  } = t;
  return Object.freeze({
    load: () => Qm0({
      agentId: e,
      stableId: n
    }),
    workspace: IUf
  });
}
function Jm0(t) {
  const e = Object.freeze({
    composerId: t,
    hasLoaded: !1,
    text: "",
    richText: "",
    status: "none",
    context: Ly(),
    fullConversationHeadersOnly: uVe(),
    conversationMap: Object.freeze({}),
    generatingBubbleIds: uVe(),
    codeBlockData: Object.freeze({}),
    originalFileStates: Object.freeze({}),
    newlyCreatedFiles: uVe(),
    newlyCreatedFolders: uVe(),
    capabilities: uVe(),
    capabilityContexts: uVe(),
    subComposerIds: uVe(),
    todos: uVe(),
    allAttachedFileCodeChunksUris: new Set(),
    modelConfig: {
      modelName: "",
      maxMode: !1
    }
  });
  return Object.freeze({
    composerId: t,
    data: e,
    setData: () => {},
    restore: async () => {}
  });
}
function TUf(t) {
  return new xUf(t.header, t.composerId, t.agentId, t.stableId);
}
function EUf(t, e = CUf(t, "tombstone")) {
  const n = new Proxy(function () {}, {
    get(i, r) {
      if (r !== "then") return r === "isDisposed" ? !0 : r === Symbol.iterator ? function* () {} : r === Symbol.toPrimitive || r === "toString" || r === "valueOf" ? () => "" : (e(String(r)), n);
    },
    apply() {
      return e("call"), n;
    }
  });
  return n;
}
var ifs,
  yPn,
  Hkl,
  rfs,
  Wkl,
  Gkl,
  IUf,
  xUf,
  AUf = L({
    "disposedAgentReferenceTombstone.js"() {
      "use strict";

      E(), bi(), IM(), Ug(), ifs = class extends Error {
        constructor(t) {
          super(`Cannot ${t.operation}: agent reference is disposed and agent is no longer loaded (agentId=${t.agentId}, stableId=${t.stableId})`), this.name = "AgentReferenceDisposedError";
        }
      }, yPn = Object.freeze([]), Hkl = new W4(void 0), rfs = yPn, Wkl = new W4(rfs), Gkl = Object.freeze({
        slashMenuItems: new W4(uVe()),
        mcpServers: new W4(yPn),
        defaultBranches: new W4(yPn),
        branchOptionsByRepo: new W4(yPn),
        notifyBranchPickerOpened: () => {},
        applySelectionSideEffects: () => {},
        applySkillSelectionSideEffects: () => {},
        toggleMcpServer: () => {},
        getMentionItems: async () => [],
        resolvePastChatFirstPrompt: async () => {},
        dispose: () => {}
      }), IUf = new W4(void 0), xUf = class {
        constructor(t, e, n, i) {
          this.header = t, this._composerId = e, this._agentId = n, this._stableId = i;
        }
        get composerDataHandle() {
          return this._composerDataHandle ??= Jm0(this._composerId);
        }
        get workspaceFactory() {
          return this._workspaceFactory ??= Zm0({
            agentId: this._agentId,
            stableId: this._stableId
          });
        }
        get report() {
          return this._report ??= CUf(this._stableId, "stand-in");
        }
      };
    }
  });
function ef0(t) {
  return Ra(t) ? !0 : lrl(t) && !Cat(t);
}
async function RUf(t) {
  let e,
    n = 0;
  for (let i = 0; i < PUf; i++) {
    if (i > 0 && (await pd(g$e(i - 1, MUf, DUf, t.randomFn))), t.isDisposed?.()) throw new Mc();
    n++;
    try {
      await t.getClient().pauseBackgroundComposer({
        bcId: t.bcId
      });
      return;
    } catch (r) {
      if (gVt(r)) return;
      if (e = r, !ef0(r)) break;
    }
  }
  throw t.structuredLogService.warn("background_composer", "Failed to signal cloud agent abort", {
    bcId: t.bcId,
    attempts: String(n),
    error: e instanceof Error ? e : void 0
  }), e;
}
var PUf,
  MUf,
  DUf,
  NUf = L({
    "cloudAgentAbort.js"() {
      "use strict";

      E(), _a(), Xn(), bi(), pf(), PUf = 4, MUf = 250, DUf = 2e3;
    }
  });
function rPi(t, e) {
  if (Object.is(t, e)) return !0;
  if (typeof t == "string" || typeof e == "string" || t === null || e === null || typeof t != "object" || typeof e != "object") return !1;
  const n = Array.isArray(t),
    i = Array.isArray(e);
  if (n !== i) return !1;
  if (n && i) {
    if (t.length !== e.length) return !1;
    for (let l = 0; l < t.length; l++) if (!rPi(t[l], e[l])) return !1;
    return !0;
  }
  const r = t,
    s = e,
    o = Object.keys(r),
    a = new Set();
  for (const l of o) if (a.add(l), !rPi(r[l], s[l])) return !1;
  for (const l of Object.keys(s)) if (!a.has(l) && !rPi(void 0, s[l])) return !1;
  return !0;
}
function sfs(t, e) {
  return rPi(t, e);
}
function tf0(t, e) {
  return rPi(t, e);
}
var ofs = L({
  "pullRequestStateEquivalence.js"() {
    "use strict";

    E();
  }
});
function nf0(t, e, n) {
  if (t.rowUpdatedAtMs === void 0 || t.isArchived === !0 || t.isKilled === !0 || t.workflowStatus !== void 0 && Wbl(t.workflowStatus) || t.status === void 0 || t.status === Io.UNSPECIFIED || t.status === Io.ERROR || t.status === Io.EXPIRED) return !1;
  const i = e === void 0 ? 0 : Yls(e) ?? 0;
  return t.rowUpdatedAtMs > Math.max(i, n ?? 0);
}