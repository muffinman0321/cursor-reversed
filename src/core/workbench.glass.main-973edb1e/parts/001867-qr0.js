function qr0(t) {
  if (!t.gitTelemetryAllowed) return {};
  const e = t.trackedGitRepos.filter(c => c.repoUrl || c.originRepoUrl);
  if (e.length === 0) return {};
  const n = e[0],
    i = n.repoUrl ?? n.originRepoUrl,
    r = lXa(i),
    s = n.originRepoUrl !== i ? n.originRepoUrl : void 0;
  let o = !1;
  const a = [],
    l = new Set();
  for (const c of e) for (const u of [c.repoUrl, c.originRepoUrl]) {
    if (!u) continue;
    lXa(u) === "origin" && (o = !0);
    const d = tf(u);
    l.has(d) || (l.add(d), a.push(u));
  }
  return {
    repoUrl: i,
    codeForge: r,
    originRepoUrl: s,
    hasOriginRepo: o,
    repoUrls: e.length > 1 ? a : void 0
  };
}
function $_l(t) {
  const e = t.workspaceContextService.getWorkspace(),
    n = t.workspaceMetadataService.getMetadata(_w(e));
  return qr0({
    trackedGitRepos: n?.trackedGitRepos ?? [],
    gitTelemetryAllowed: t.analyticsService.gitTelemetryAllowedInAnalytics()
  });
}
function zr0(t) {
  const e = t.commandNames?.filter(n => n.length > 0) ?? [];
  return {
    mode: t.modeName,
    composerId: t.composerId,
    entry: t.entry,
    isAgentic: t.modeId === "agent",
    isEditing: t.modeId === "edit",
    isGenerating: t.isGenerating,
    queueMessageBehavior: t.isGenerating ? t.queueMessageBehavior : void 0,
    composerType: t.composerType,
    model: t.model,
    thinkingLevel: t.thinkingLevel,
    concurrentRunning: t.concurrentRunning,
    promptLengthChars: t.promptLengthChars,
    typedPromptLengthChars: t.typedPromptLengthChars,
    isWorktree: t.isWorktree,
    isSideChat: t.isSideChat,
    commandNames: e.length > 0 ? [...e] : void 0,
    invocationID: t.invocationID,
    ignoreQueuing: t.ignoreQueuing,
    ...(t.submitSource !== void 0 ? {
      submitSource: t.submitSource
    } : {}),
    activeWorkspaceId: t.activeWorkspaceId,
    ...t.repoContext
  };
}
var H_l = L({
  "composerSubmitAnalytics.js"() {
    "use strict";

    E(), zo(), wr();
  }
});
function TDf(t) {
  const {
    composerWorkspaceIdentifier: e,
    workspaceMetadataService: n,
    workbenchEnvironmentService: i
  } = t;
  return e === void 0 ? i.remoteAuthority : N0(n, e);
}
var EDf = L({
  "composerRemoteAuthority.js"() {
    "use strict";

    E(), Bh();
  }
});
function W_l({
  composerEventService: t,
  isGlass: e,
  generationUUID: n,
  workspaceIdentifier: i,
  origin: r
}) {
  let s = !1,
    o = !1;
  return {
    markSent: () => {
      s || o || (s = !0, e ? t.fireDidSendRequestForWorkspace({
        generationUUID: n,
        origin: r,
        workspaceIdentifier: i
      }) : t.fireDidSendRequest({
        generationUUID: n,
        origin: r
      }));
    },
    finish: a => {
      if (o) return;
      o = !0;
      const l = {
        ...a,
        requestSent: s
      };
      e ? t.fireDidFinishStreamChatForWorkspace({
        ...l,
        workspaceIdentifier: i
      }) : t.fireDidFinishStreamChat(l);
    }
  };
}
var G_l = L({
  "composerRequestLifecycle.js"() {
    "use strict";

    E();
  }
});
function IDf(t, e, n, i) {
  return typeof t != "number" || !Number.isFinite(t) ? e : Math.min(i, Math.max(n, Math.floor(t)));
}
function Vr0(t) {
  try {
    const e = t.getDynamicConfig("composer_request_context_deadline", {
      disableExposureLog: !0
    });
    return {
      deadlineMs: IDf(e?.deadline_ms, dhs.deadlineMs, 250, 3e4),
      maxStaleAgeMs: IDf(e?.max_stale_age_ms, dhs.maxStaleAgeMs, 0, 60 * 6e4)
    };
  } catch {
    return dhs;
  }
}
function Kr0(t, e, n) {
  return JSON.stringify([t.getComposerUnifiedMode(n), t.getComposerAutoRun(n), t.getComposerFullAutoRun(n), t.getComposerSmartModeAutoRun(n), e.shouldPermissionsFileConstrainUnrestrictedMode()]);
}
function xDf(t) {
  return t.get(z_l)?.superseded === !0;
}
function Yr0(t) {
  return new hZ({
    ...t,
    fileContents: {},
    precomputedHumanChanges: [],
    recentlyAddedPlugin: void 0,
    matchedInstalledPlugin: void 0,
    env: t.env === void 0 ? void 0 : new jtt({
      ...t.env,
      devForceNextSmartModeClassifierBlockToken: void 0,
      devDelayNextSmartModeClassifierToken: void 0
    })
  });
}
async function Xr0(t, e, n) {
  if (e() === void 0) return {
    requestContext: await t,
    stale: !1
  };
  const i = await Xd(t, n);
  if (i !== void 0) return {
    requestContext: i,
    stale: !1
  };
  const r = e();
  return r === void 0 ? {
    requestContext: await t,
    stale: !1
  } : {
    requestContext: r.requestContext.clone(),
    stale: !0,
    staleAgeMs: Math.max(0, Date.now() - r.startedAt)
  };
}
var q_l,
  dhs,
  z_l,
  ADf,
  hhs = L({
    "composerStreamSetup.js"() {
      "use strict";

      E(), Ef(), Xn(), Kg(), Ote(), q_l = "composer_parallel_stream_setup", dhs = {
        deadlineMs: 1500,
        maxStaleAgeMs: 10 * 6e4
      }, z_l = oV(Symbol("requestContextGatherLease"), void 0), ADf = class {
        constructor(t = 16) {
          this._maxEntries = t, this._entries = new Map(), this._generations = new fPe();
        }
        beginGather(t) {
          return this._generations.capture(t);
        }
        record(t, e, n, i, r) {
          if (!e.isCurrent()) return;
          const s = this._entries.get(t);
          if (!(s !== void 0 && s.startedAt > i)) {
            this._entries.delete(t), this._entries.set(t, {
              requestContext: Yr0(n),
              startedAt: i,
              settingsKey: r
            });
            for (const o of this._entries.keys()) {
              if (this._entries.size <= this._maxEntries) break;
              this._entries.delete(o);
            }
          }
        }
        lookup(t, e, n, i = Date.now()) {
          const r = this._entries.get(t);
          if (r !== void 0) {
            if (i - r.startedAt > n) {
              this._entries.delete(t);
              return;
            }
            return r.settingsKey === e ? r : void 0;
          }
        }
        delete(t) {
          this._entries.delete(t), this._generations.delete(t);
        }
        invalidateAll() {
          this._entries.clear(), this._generations.clear();
        }
      };
    }
  });
function Qr0() {
  WRi += 1;
  let t = !1;
  return On(() => {
    t || (t = !0, WRi -= 1, WRi === 0 && Zr0());
  });
}
function phs(t) {
  if (WRi > 0) {
    mhs.add(t);
    return;
  }
  t();
}
function Zr0() {
  const t = [...mhs];
  mhs.clear();
  for (const e of t) try {
    e();
  } catch (n) {
    Sr(n);
  }
}
var WRi,
  mhs,
  V_l = L({
    "composerTranscriptRenderDeferral.js"() {
      "use strict";

      E(), bi(), Ve(), WRi = 0, mhs = new Set();
    }
  });
function Jr0(t, e, n, i = {}) {
  let r = 0,
    s = 0;
  for (const o of Object.values(t.conversationMap)) o !== void 0 && (r++, s += (o.text?.length ?? 0) + (o.richText?.length ?? 0));
  for (const o of Object.values(t.originalFileStates ?? {})) s += o?.content?.length ?? 0;
  return {
    composerId: t.composerId,
    residentBubbleCount: r,
    residentTextLength: s,
    headerCount: t.fullConversationHeadersOnly.length,
    isGenerating: t.status === "generating" || (t.generatingBubbleIds?.length ?? 0) > 0,
    handleState: e.state,
    loadedAgeMs: e.loadedAtMs === void 0 ? void 0 : Math.max(0, n - e.loadedAtMs),
    isSubagent: t.subagentInfo?.parentComposerId !== void 0,
    isSelected: i.selectedComposerId !== void 0 && i.selectedComposerId === t.composerId,
    unifiedMode: t.unifiedMode,
    subagentCount: t.subagentComposerIds?.length ?? 0
  };
}
function es0(t) {
  return t.handleState === "collected-pending-finalization" || t.handleState === "untracked";
}
function ts0(t, e) {
  return t?.loadedAgeMs === void 0 ? !0 : t.loadedAgeMs >= e;
}
function RDf(t) {
  let e = 0,
    n = 0,
    i = 0,
    r = 0,
    s = 0,
    o = 0,
    a = 0,
    l = 0,
    c = 0;
  const u = [];
  for (const d of t) e += d.residentBubbleCount, n = Math.max(n, d.residentBubbleCount), i += d.residentTextLength, d.isGenerating && r++, d.isSubagent && (a++, l += d.residentBubbleCount), d.isSelected || (c += d.residentBubbleCount), es0(d) && (u.push(d.composerId), s += d.residentBubbleCount), d.loadedAgeMs !== void 0 && (o = Math.max(o, d.loadedAgeMs));
  return {
    loadedComposerCount: t.length,
    generatingComposerCount: r,
    residentBubbleTotal: e,
    maxResidentBubbles: n,
    residentTextLengthTotal: i,
    subagentComposerCount: a,
    subagentBubbleTotal: l,
    backgroundBubbleTotal: c,
    zombieComposerCount: u.length,
    zombieBubbleTotal: s,
    zombieComposerIds: u,
    oldestLoadedAgeMs: o
  };
}
function ns0(t, e) {
  return e <= 0 || t.length === 0 ? [] : t.map((n, i) => ({
    entry: n,
    index: i
  })).sort((n, i) => {
    const r = i.entry.residentBubbleCount - n.entry.residentBubbleCount;
    if (r !== 0) return r;
    const s = i.entry.headerCount - n.entry.headerCount;
    return s !== 0 ? s : n.index - i.index;
  }).slice(0, e).map(({
    entry: n
  }) => n);
}
function is0(t, e = PDf) {
  const n = ns0(t, e),
    i = RDf(t),
    r = {
      loadedComposerCount: t.length,
      reportedComposerCount: n.length,
      residentBubbleTotal: i.residentBubbleTotal,
      subagentComposerCount: i.subagentComposerCount,
      subagentBubbleTotal: i.subagentBubbleTotal,
      backgroundBubbleTotal: i.backgroundBubbleTotal,
      selectedComposerId: t.find(s => s.isSelected)?.composerId ?? ""
    };
  for (let s = 0; s < n.length; s++) {
    const o = n[s],
      a = s + 1;
    r[`top${a}ComposerId`] = o.composerId, r[`top${a}ResidentBubbles`] = o.residentBubbleCount, r[`top${a}ResidentTextLength`] = o.residentTextLength, r[`top${a}HeaderCount`] = o.headerCount, r[`top${a}Generating`] = o.isGenerating, r[`top${a}HandleState`] = o.handleState, r[`top${a}IsSubagent`] = o.isSubagent, r[`top${a}IsSelected`] = o.isSelected, r[`top${a}UnifiedMode`] = o.unifiedMode ?? "", r[`top${a}SubagentCount`] = o.subagentCount;
  }
  return r;
}
function rs0(t, e, n) {
  const i = [e, ...t.filter(s => s !== e)],
    r = Math.max(0, n);
  return {
    nextRecent: i.slice(0, r),
    evict: i.slice(r)
  };
}
var PDf,
  MDf = L({
    "composerRetentionSnapshot.js"() {
      "use strict";

      E(), PDf = 3;
    }
  });
function DDf(t) {
  const e = t?.toolFormerData;
  return e?.tool === St.ASK_QUESTION ? e : void 0;
}
function K_l(t, e) {
  const n = [];
  for (let i = t.length - 1; i >= 0; i--) {
    const r = t[i];
    if (!r || r.type === qr.HUMAN) break;
    const s = e[r.bubbleId],
      o = DDf(s);
    s && o && n.push({
      header: r,
      message: s,
      data: o
    });
  }
  return n.reverse();
}
function ss0(t, e) {
  const n = t.params ?? e.params,
    i = e.result ?? t.result,
    r = e.additionalData === void 0 ? t.additionalData : {
      ...t.additionalData,
      ...e.additionalData
    },
    s = e.status === "loading" ? t.status : e.status;
  return {
    ...e,
    ...t,
    status: s,
    ...(n === void 0 ? {} : {
      params: n
    }),
    ...(i === void 0 ? {} : {
      result: i
    }),
    ...(r === void 0 ? {} : {
      additionalData: r
    })
  };
}
function os0(t) {
  const e = t.completedToolCallIds ?? new Set(),
    n = [...t.base.headers],
    i = {
      ...t.base.conversationMap
    },
    r = K_l(n, i),
    s = new Map();
  for (const {
    header: a,
    data: l
  } of r) l.toolCallId && s.set(l.toolCallId, a.bubbleId);
  const o = new Set(n.map(a => a.bubbleId));
  if (t.local) for (const {
    header: a,
    message: l,
    data: c
  } of K_l(t.local.headers, t.local.map)) {
    if (!c.toolCallId) continue;
    const u = s.get(c.toolCallId) ?? (o.has(a.bubbleId) ? a.bubbleId : void 0);
    if (u) {
      const d = i[u],
        h = DDf(d);
      d && h && (i[u] = {
        ...d,
        toolFormerData: ss0(h, c)
      });
      continue;
    }
    e.has(c.toolCallId) || (n.push(a), i[a.bubbleId] = l, o.add(a.bubbleId), s.set(c.toolCallId, a.bubbleId));
  }
  for (const {
    header: a,
    message: l,
    data: c
  } of K_l(n, i)) {
    const u = c.additionalData?.status;
    !c.toolCallId || !e.has(c.toolCallId) || u !== void 0 && u !== "pending" || (i[a.bubbleId] = {
      ...l,
      toolFormerData: {
        ...c,
        additionalData: {
          ...c.additionalData,
          status: c.additionalData?.skipReason === void 0 && c.result !== void 0 && qbe(c.result) ? "submitted" : "cancelled"
        }
      }
    });
  }
  return {
    ...t.base,
    headers: n,
    conversationMap: i
  };
}
function NDf(t) {
  const e = t?.toolFormerData;
  return e?.tool === St.TASK_V2 ? e : void 0;
}
function as0(t) {
  const e = new Map();
  for (const i of t.local.headers) {
    const r = NDf(t.local.map[i.bubbleId]);
    r?.toolCallId && r.additionalData !== void 0 && e.set(r.toolCallId, r);
  }
  if (e.size === 0) return t.base;
  let n;
  for (const i of t.base.headers) {
    const r = t.base.conversationMap[i.bubbleId],
      s = NDf(r);
    if (!r || !s?.toolCallId) continue;
    const o = e.get(s.toolCallId)?.additionalData;
    if (o === void 0) continue;
    const a = s.additionalData,
      l = {};
    a?.subagentComposerId === void 0 && o.subagentComposerId !== void 0 && (l.subagentComposerId = o.subagentComposerId), a?.supersededSubagentComposerIds === void 0 && o.supersededSubagentComposerIds !== void 0 && (l.supersededSubagentComposerIds = o.supersededSubagentComposerIds), a?.composerData === void 0 && o.composerData !== void 0 && (l.composerData = o.composerData), Object.keys(l).length !== 0 && (n ??= {
      ...t.base.conversationMap
    }, n[i.bubbleId] = {
      ...r,
      toolFormerData: {
        ...s,
        additionalData: {
          status: o.status,
          ...a,
          ...l
        }
      }
    });
  }
  return n === void 0 ? t.base : {
    ...t.base,
    conversationMap: n
  };
}
function ls0(t) {
  if (!("completedAskQuestionToolCallIds" in t)) return [];
  const e = t.completedAskQuestionToolCallIds;
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const i of e) typeof i == "string" && n.push(i);
  return n;
}
function cs0(t, e) {
  const n = t[0];
  if (n?.type !== qr.HUMAN || !n.serverBubbleId) return;
  const i = e[n.bubbleId];
  if (!(i?.type !== qr.HUMAN || i.serverBubbleId !== n.serverBubbleId)) return {
    header: n,
    message: i
  };
}
function us0(t) {
  let e = t.rebuiltHeaders.length - 1;
  for (; e >= 0 && t.rebuiltHeaders[e].type !== qr.HUMAN;) e--;
  const n = t.rebuiltHeaders[e]?.bubbleId,
    i = t.existingHeaders.findIndex(o => o.bubbleId === n);
  if (i < 0) return;
  const r = t.rebuiltHeaders.slice(e),
    s = {
      ...t.existingMap
    };
  for (const o of t.existingHeaders.slice(i)) delete s[o.bubbleId];
  for (const o of r) {
    const a = t.rebuiltMap[o.bubbleId];
    a !== void 0 && (s[o.bubbleId] = a);
  }
  return {
    headers: [...t.existingHeaders.slice(0, i), ...r],
    conversationMap: s,
    preservedExistingConversation: !1,
    resumedTurnSpliced: !0
  };
}
function ds0(t) {
  const e = d => d.type === qr.HUMAN,
    n = new Set(t.reconciled.headers.map(d => d.bubbleId)),
    i = new Set(t.rebuiltHeaders.filter(e).map(d => d.bubbleId));
  let r = 0,
    s = 0,
    o = 0,
    a = !0,
    l = !1,
    c = !1;
  for (const d of t.existingHeaders) e(d) && (a = n.has(d.bubbleId), i.has(d.bubbleId) ? l && (c = !0) : l = !0), n.has(d.bubbleId) ? r++ : a && !e(d) ? s++ : o++;
  return {
    path: t.reconciled.preservedExistingConversation ? "preserved" : t.reconciled.resumedTurnSpliced ? "spliced" : "wholesale",
    kept: r,
    replaced: s,
    dropped: o,
    olderMissingFromCheckpoint: c
  };
}
function fhs(t) {
  const n = (t.checkpointState.summaryArchives.length > 0 || t.checkpointState.summaryArchive !== void 0 && t.checkpointState.summaryArchive.length > 0) && t.checkpointState.turns.length === 0 && t.existingHeaders.length > 0 && t.rebuiltHeaders.length < t.existingHeaders.length,
    i = t.resumingLastTurn && !n ? us0(t) : void 0;
  let r;
  if (n) r = {
    headers: t.existingHeaders,
    conversationMap: t.existingMap,
    preservedExistingConversation: !0
  };else if (i !== void 0) r = i;else {
    const a = t.checkpointState.turns.length > 0 && t.rebuiltHeaders.length > 0 && t.rebuiltHeaders.every(l => l.type === qr.AI) ? cs0(t.existingHeaders, t.existingMap) : void 0;
    r = a === void 0 ? {
      headers: t.rebuiltHeaders,
      conversationMap: t.rebuiltMap,
      preservedExistingConversation: !1
    } : {
      headers: [a.header, ...t.rebuiltHeaders],
      conversationMap: {
        [a.message.bubbleId]: a.message,
        ...t.rebuiltMap
      },
      preservedExistingConversation: !1
    };
  }
  const s = os0({
    base: r,
    local: t.preserveLocalQuestionnaires ? {
      headers: t.existingHeaders,
      map: t.existingMap
    } : void 0,
    completedToolCallIds: new Set(ls0(t.checkpointState))
  });
  return t.preserveLocalTaskChildLinks ? as0({
    base: s,
    local: {
      headers: t.existingHeaders,
      map: t.existingMap
    }
  }) : s;
}
var LDf = L({
    "composerConversationRecovery.js"() {
      "use strict";

      E(), ju(), Lu(), m2n();
    }
  }),
  ODf,
  hs0 = L({
    "composerWakelockManager.js"() {
      "use strict";

      E(), _i(), ODf = class {
        constructor(t, e, n, i) {
          this._composerHandle = t, this._powerMainService = e, this._logService = n, this._options = i, this._disposed = !1, this._pendingOp = Promise.resolve(), this._composerHandle.data.hasBlockingPendingActions || this._acquire("agent-loop"), this._setupReactiveWatch();
        }
        _acquire(t) {
          this._pendingOp = this._pendingOp.then(async () => {
            if (this._disposed || this._wakelockId !== void 0 || this._backgroundThrottlingDisableId !== void 0) return;
            let e, n;
            try {
              e = await this._powerMainService.startWakelock(t);
            } catch (i) {
              this._logService.warn(`[ComposerWakelockManager] Failed to acquire wakelock: ${i}`);
            }
            if (!this._options.backgroundThrottlingDisableRemoteOnlyEnabled || this._options.isRemoteWorkspace) try {
              n = await this._powerMainService.startBackgroundThrottlingDisable(t);
            } catch (i) {
              this._logService.warn(`[ComposerWakelockManager] Failed to disable background throttling: ${i}`);
            }
            if (this._disposed) {
              if (e !== void 0) try {
                await this._powerMainService.stopWakelock(e);
              } catch (i) {
                this._logService.warn(`[ComposerWakelockManager] Failed to release wakelock id=${e}: ${i}`);
              }
              if (n !== void 0) try {
                await this._powerMainService.stopBackgroundThrottlingDisable(n);
              } catch (i) {
                this._logService.warn(`[ComposerWakelockManager] Failed to restore background throttling id=${n}: ${i}`);
              }
              return;
            }
            this._wakelockId = e, this._backgroundThrottlingDisableId = n, e !== void 0 && this._logService.info(`[ComposerWakelockManager] Acquired wakelock id=${e} reason="${t}" composerId=${this._composerHandle.composerId}`), n !== void 0 && this._logService.info(`[ComposerWakelockManager] Disabled background throttling id=${n} reason="${t}" composerId=${this._composerHandle.composerId}`);
          });
        }
        _release(t) {
          this._pendingOp = this._pendingOp.then(async () => {
            const e = this._wakelockId,
              n = this._backgroundThrottlingDisableId;
            if (!(e === void 0 && n === void 0)) {
              if (this._wakelockId = void 0, this._backgroundThrottlingDisableId = void 0, e !== void 0) try {
                await this._powerMainService.stopWakelock(e), this._logService.info(`[ComposerWakelockManager] Released wakelock id=${e} reason="${t}" composerId=${this._composerHandle.composerId}`);
              } catch (i) {
                this._logService.warn(`[ComposerWakelockManager] Failed to release wakelock id=${e}: ${i}`);
              }
              if (n !== void 0) try {
                await this._powerMainService.stopBackgroundThrottlingDisable(n), this._logService.info(`[ComposerWakelockManager] Restored background throttling id=${n} reason="${t}" composerId=${this._composerHandle.composerId}`);
              } catch (i) {
                this._logService.warn(`[ComposerWakelockManager] Failed to restore background throttling id=${n}: ${i}`);
              }
            }
          });
        }
        _setupReactiveWatch() {
          this._disposeReactive = Mx(t => (jn(q_(() => this._composerHandle.data.hasBlockingPendingActions, (e, n) => {
            this._disposed || (e && !n ? this._release("user-approval-requested") : !e && n && this._acquire("agent-loop-resumed"));
          }, {
            defer: !0
          })), t));
        }
        async whenIdleForTests() {
          let t;
          do t = this._pendingOp, await t; while (t !== this._pendingOp);
        }
        dispose() {
          this._disposed || (this._disposed = !0, this._disposeReactive?.(), this._disposeReactive = void 0, this._release("generation-ended"));
        }
      };
    }
  }),
  FDf,
  ps0 = L({
    "mockComposerStreamController.js"() {
      "use strict";

      E(), Kg(), bi(), ta(), ju(), Lu(), Gd(), qu(), FDf = class {
        constructor(t) {
          this.pendingMocks = new Map(), this.activeStreams = new Map(), this.logService = t;
        }
        createMock(t) {
          const e = xi(),
            n = {
              mockId: e,
              composerId: t,
              events: new mPe(void 0)
            };
          return this.pendingMocks.set(e, n), this.logService.info(`[mock composer] created mock ${e} (composer=${t})`), e;
        }
        pushEvent(t, e) {
          const n = this.pendingMocks.get(t);
          if (n === void 0) throw new Error(`Mock composer stream ${t} not found`);
          const i = this.createMockEvent(n, e);
          n.events.push(i), this.logService.info(`[mock composer] pushed event for mock ${t} (kind=${e.kind})`);
        }
        completeMock(t) {
          const e = this.pendingMocks.get(t);
          if (e === void 0) {
            this.logService.warn(`[mock composer] completeMock called for unknown mock ${t}`);
            return;
          }
          e.events.end(), this.logService.info(`[mock composer] completed mock ${t}`);
        }
        disposeMock(t) {
          const e = this.pendingMocks.get(t);
          if (e === void 0) {
            this.logService.warn(`[mock composer] disposeMock called for unknown mock ${t}`);
            return;
          }
          const n = e.generationUuid;
          n !== void 0 ? (this.logService.info(`[mock composer] disposing active mock ${t} (generation=${n})`), this.cleanupGeneration(n, new Mc())) : (this.logService.info(`[mock composer] disposing pending mock ${t}`), this.pendingMocks.delete(t), e.events.error(new Mc()));
        }
        abortMock(t) {
          this.disposeMock(t);
        }
        getMockStream(t, e, n, i) {
          const r = this.pickPendingMock(t);
          if (r === void 0) return;
          r.generationUuid = e;
          const s = () => {
            this.logService.info(`[mock composer] abort signaled for mock ${r.mockId} (generation=${e})`), this.disposeMock(r.mockId);
          };
          i.signal.addEventListener("abort", s, {
            once: !0
          });
          const o = {
            mock: r,
            pushable: n,
            abortController: i,
            abortListener: s
          };
          return this.activeStreams.set(e, o), this.logService.info(`[mock composer] attached mock ${r.mockId} to generation ${e}`), {
            stream: this.createStreamFromEvents(r, e)
          };
        }
        getActiveStream(t) {
          const e = this.activeStreams.get(t);
          if (e !== void 0) return {
            mockId: e.mock.mockId
          };
        }
        pickPendingMock(t) {
          for (const e of this.pendingMocks.values()) if (e.generationUuid === void 0 && e.composerId === t) return e;
          for (const e of this.pendingMocks.values()) if (e.generationUuid === void 0) return e;
        }
        createStreamFromEvents(t, e) {
          const n = this;
          return (async function* () {
            try {
              for await (const i of t.events) yield n.createChunkForEvent(i, e);
              yield n.createFinalChunk(e);
            } catch (i) {
              const r = i instanceof Error ? i : new Error(String(i));
              throw n.logService.error(`[mock composer] stream error for generation ${e}`, r), n.cleanupGeneration(e, r), r;
            } finally {
              n.cleanupGeneration(e, void 0);
            }
          })();
        }
        createMockEvent(t, e) {
          if (e.kind !== "tool-call") return {
            step: e
          };
          try {
            const n = Gke.fromJsonString(JSON.stringify(e.toolCall));
            return {
              step: e,
              parsedToolCall: n
            };
          } catch (n) {
            throw new Error(`Failed to parse tool call event: ${n instanceof Error ? n.message : String(n)}`);
          }
        }
        createChunkForEvent(t, e) {
          if (t.step.kind === "tool-call") {
            const i = t.parsedToolCall ?? Gke.fromJsonString(JSON.stringify(t.step.toolCall));
            return new K$e({
              response: {
                case: "clientSideToolV2Call",
                value: i
              },
              eventId: e
            });
          }
          if (t.step.kind === "agent-tool") throw new Error("agent-tool steps should not be processed by MockComposerStreamController");
          if (t.step.kind === "error") throw this.createConnectErrorFromStep(t.step);
          const n = new ovn();
          return t.step.kind === "text" ? n.text = t.step.value : (t.step.kind === "thinking" || t.step.kind === "thinking-complete") && (n.thinking = new myt({
            text: t.step.value,
            isLastThinkingChunk: t.step.kind === "thinking-complete"
          })), t.step.metadata?.serverBubbleId !== void 0 && (n.serverBubbleId = t.step.metadata.serverBubbleId), t.step.metadata?.usageUuid !== void 0 && (n.usageUuid = t.step.metadata.usageUuid), new K$e({
            response: {
              case: "streamUnifiedChatResponse",
              value: n
            },
            eventId: e
          });
        }
        mapErrorCode(t) {
          switch (t) {
            case "RATE_LIMITED_CHANGEABLE":
              return ko.RATE_LIMITED_CHANGEABLE;
            case "FREE_USER_RATE_LIMIT_EXCEEDED":
              return ko.FREE_USER_RATE_LIMIT_EXCEEDED;
            case "PRO_USER_RATE_LIMIT_EXCEEDED":
              return ko.PRO_USER_RATE_LIMIT_EXCEEDED;
            case "RESOURCE_EXHAUSTED":
              return ko.RESOURCE_EXHAUSTED;
            case "TIMEOUT":
              return ko.TIMEOUT;
            case "CUSTOM":
              return ko.CUSTOM;
            default:
              {
                const e = t;
                throw new Error(`Unknown error code: ${e}`);
              }
          }
        }
        createConnectErrorFromStep(t) {
          const e = this.mapErrorCode(t.errorCode),
            n = new Mb({
              error: e,
              details: {
                title: t.title ?? "Error",
                detail: t.detail ?? "An error occurred",
                isRetryable: t.isRetryable ?? !0
              }
            }),
            i = new Ts(t.detail ?? "Mock error", tr.ResourceExhausted);
          return i.details.push({
            type: Mb.typeName,
            value: n.toBinary(),
            debug: n.toJson()
          }), this.logService.info(`[mock composer] throwing mock error (code=${t.errorCode})`), i;
        }
        createFinalChunk(t) {
          return new K$e({
            response: {
              case: "streamUnifiedChatResponse",
              value: new ovn({
                text: ""
              })
            },
            eventId: t
          });
        }
        cleanupGeneration(t, e) {
          const n = this.activeStreams.get(t);
          if (n === void 0) return;
          this.activeStreams.delete(t), n.abortController.signal.removeEventListener("abort", n.abortListener), e !== void 0 && !(e instanceof Mc) ? (n.pushable.error(e), n.mock.events.error(e)) : (n.pushable.end(), n.mock.events.end());
          const i = n.mock;
          i.generationUuid = void 0, this.pendingMocks.delete(i.mockId), this.logService.info(`[mock composer] cleaned up mock ${i.mockId} (generation=${t})`);
        }
      };
    }
  });
function ms0(t, e = "Chat") {
  const n = t?.trim();
  if (!n) return e;
  const i = n.match(Y_l);
  return i ? i[2] : n;
}
function BDf(t, e) {
  return `(${t}) ${e}`;
}
function fs0(t, e = "Chat") {
  const n = t.trim().match(Y_l);
  return n !== null && n[2] === e;
}
function gs0(t, e, n = "Chat") {
  const i = ms0(t, n);
  let r = 1;
  for (; e.has(BDf(r, i));) r++;
  return BDf(r, i);
}
var Y_l,
  UDf = L({
    "composerForkNameUtils.js"() {
      "use strict";

      E(), Y_l = /^\((\d+)\)\s+(.+)$/;
    }
  });
function X_l(t) {
  return t.name ? Lgl(t) ? t.name === Hki : fs0(t.name) : !0;
}
var vs0 = L({
  "shouldReplaceComposerNameOnFirstBubble.js"() {
    "use strict";

    E(), Bg(), UDf(), sRi();
  }
});
async function _s0(t, e) {
  const n = t.getWorkspace().folders;
  if (n.length === 0 || n.length > 1) return !1;
  const i = n[0].uri,
    r = i.scheme === "vscode-remote" ? i.path : i.fsPath;
  e.hasGitContextProvider() || (await e.waitForGitContextProvider());
  try {
    return (await e.getGitRoot(r)) !== void 0;
  } catch {
    return !1;
  }
}
async function bs0(t, e) {
  const n = t.getWorkspace().folders;
  if (n.length > 1) {
    const s = n.map(o => o.uri.scheme === "vscode-remote" ? o.uri.path : o.uri.fsPath);
    return Q_l + " Current folders: " + s.join(", ");
  }
  if (n.length === 0) return "Open a folder with a Git repository to use worktrees.";
  const i = n[0].uri,
    r = i.scheme === "vscode-remote" ? i.path : i.fsPath;
  e.hasGitContextProvider() || (await e.waitForGitContextProvider());
  try {
    if (!(await e.getGitRoot(r))) return "Worktree chats require a Git repository. The workspace folder is not inside a Git repository: " + r;
  } catch {
    return "Worktree chats require a Git repository. Unable to check Git status for: " + r;
  }
}
async function ys0(t, e) {
  return _s0(t, e);
}
async function Ss0(t, e) {
  return bs0(t, e);
}
var Q_l,
  ks0 = L({
    "worktreeGate.js"() {
      "use strict";

      E(), Q_l = "Worktree chats require a single-root workspace. Remove additional workspace folders or open a single-folder workspace.";
    }
  });
function ws0(t) {
  return x4e(t);
}
function Cs0(t) {
  return t.hasByokCredentials ? "byok" : t.modelId === void 0 || t.modelId.length === 0 ? "unknown" : t.modelId === "default" ? "auto" : t.isKnownCatalogModel ? t.modelId : "user-provided";
}
function jDf(t) {
  const {
    composer: e,
    parentComposer: n
  } = t;
  return e.isProject === !0 || e.subagentInfo?.subagentTypeName === Oke || n?.isProject === !0 ? "project" : "agent";
}
function Ts0(t, e) {
  e && (ghs.length >= 100 && ghs.shift(), ghs.push(t));
}
function $Df(t) {
  return Array.from(t).join("");
}
function Es0(t, e, n) {
  return t !== void 0 ? t : e instanceof Gze ? e.getGenerationUUID() : n;
}
function Is0(t) {
  const e = t.accumulatedTurnDurationMs === void 0 ? void 0 : Number(t.accumulatedTurnDurationMs),
    n = e !== void 0 && e > 0 ? e : t.bubbleTurnDurationMs;
  return n !== void 0 && n > 0 ? n : void 0;
}
function xs0(t) {
  return t.shouldFinalizeTurn && !t.errored && !t.isAborted && t.activeGenerationUUID === t.turnGenerationUUID && t.status === "generating";
}
function HDf(t, e) {
  return new mg({
    ...t,
    goalState: e.goalState
  });
}
function WDf(t) {
  return t.isPlanExecution !== !0 && t.isSimulatedMsg !== !0;
}
function As0(t) {
  if (t === void 0) return;
  let e = 0;
  for (const n of t) n.type === qr.HUMAN && e++;
  return e;
}
function Rs0(t) {
  if (typeof t.mode.body == "string") return t;
}
async function GDf(t, e) {
  if (t == null) return;
  const n = Rs0(t);
  if (n !== void 0) return n;
  const i = t.mode.skillFilename;
  if (i === void 0) return;
  await e.getRootLevelRules({});
  const r = e.getRule(i);
  if (!(r === void 0 || ZYk(t.mode, r) === void 0)) return t;
}
function eIt(t) {
  t?.catch(() => {});
}
function Ps0(t, e) {
  if (!e.customModesEnabled || e.activeCustomMode?.lifecycle !== "entered") return t;
  const n = e.activeCustomMode.mode.skillFilename;
  if (n === void 0) return t;
  const i = t.cursorRules ?? [];
  return i.some(r => r.filename === n) ? t : {
    ...t,
    cursorRules: [{
      filename: n,
      addedWithoutMention: !1
    }, ...i]
  };
}
function Ms0(t) {
  const e = t.get(gbd);
  switch (e) {
    case "http2":
    case "http1_sse":
    case "http1_poll":
    case "websocket":
      return e;
    default:
      return;
  }
}
function Ds0(t) {
  const e = t.get(vbd);
  switch (e) {
    case "opened":
    case "preconnected":
    case "reused":
      return e;
    default:
      return;
  }
}
function Z_l(t) {
  return !(!t.createdFromBackgroundAgent?.shouldStreamMessages || !t.createdFromBackgroundAgent?.bcId || t.createdFromBackgroundAgent?.bcId === xPe);
}
function J_l(t) {
  return Date.now() - t < 1e3 * 10;
}