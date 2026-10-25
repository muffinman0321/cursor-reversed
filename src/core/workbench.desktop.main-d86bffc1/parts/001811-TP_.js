function TP_(e) {
  if (!e.gitTelemetryAllowed) return {};
  const t = e.trackedGitRepos.filter(l => l.repoUrl || l.originRepoUrl);
  if (t.length === 0) return {};
  const n = t[0],
    i = n.repoUrl ?? n.originRepoUrl,
    r = Ipo(i),
    s = n.originRepoUrl !== i ? n.originRepoUrl : void 0;
  let o = !1;
  const a = [],
    c = new Set();
  for (const l of t) for (const u of [l.repoUrl, l.originRepoUrl]) {
    if (!u) continue;
    Ipo(u) === "origin" && (o = !0);
    const h = BM(u);
    c.has(h) || (c.add(h), a.push(u));
  }
  return {
    repoUrl: i,
    codeForge: r,
    originRepoUrl: s,
    hasOriginRepo: o,
    repoUrls: t.length > 1 ? a : void 0
  };
}
function APo(e) {
  const t = e.workspaceContextService.getWorkspace(),
    n = e.workspaceMetadataService.getMetadata(fS(t));
  return TP_({
    trackedGitRepos: n?.trackedGitRepos ?? [],
    gitTelemetryAllowed: e.analyticsService.gitTelemetryAllowedInAnalytics()
  });
}
function EP_(e) {
  const t = e.commandNames?.filter(n => n.length > 0) ?? [];
  return {
    mode: e.modeName,
    composerId: e.composerId,
    entry: e.entry,
    isAgentic: e.modeId === "agent",
    isEditing: e.modeId === "edit",
    isGenerating: e.isGenerating,
    queueMessageBehavior: e.isGenerating ? e.queueMessageBehavior : void 0,
    composerType: e.composerType,
    model: e.model,
    thinkingLevel: e.thinkingLevel,
    concurrentRunning: e.concurrentRunning,
    promptLengthChars: e.promptLengthChars,
    typedPromptLengthChars: e.typedPromptLengthChars,
    isWorktree: e.isWorktree,
    isSideChat: e.isSideChat,
    commandNames: t.length > 0 ? [...t] : void 0,
    invocationID: e.invocationID,
    ignoreQueuing: e.ignoreQueuing,
    ...(e.submitSource !== void 0 ? {
      submitSource: e.submitSource
    } : {}),
    activeWorkspaceId: e.activeWorkspaceId,
    ...e.repoContext
  };
}
var RPo = W({
  "composerSubmitAnalytics.js"() {
    "use strict";

    I(), Il(), di();
  }
});
function QBh(e) {
  const {
    composerWorkspaceIdentifier: t,
    workspaceMetadataService: n,
    workbenchEnvironmentService: i
  } = e;
  return t === void 0 ? i.remoteAuthority : Jte(n, t);
}
var JBh = W({
  "composerRemoteAuthority.js"() {
    "use strict";

    I(), d0();
  }
});
function MPo({
  composerEventService: e,
  isGlass: t,
  generationUUID: n,
  workspaceIdentifier: i,
  origin: r
}) {
  let s = !1,
    o = !1;
  return {
    markSent: () => {
      s || o || (s = !0, t ? e.fireDidSendRequestForWorkspace({
        generationUUID: n,
        origin: r,
        workspaceIdentifier: i
      }) : e.fireDidSendRequest({
        generationUUID: n,
        origin: r
      }));
    },
    finish: a => {
      if (o) return;
      o = !0;
      const c = {
        ...a,
        requestSent: s
      };
      t ? e.fireDidFinishStreamChatForWorkspace({
        ...c,
        workspaceIdentifier: i
      }) : e.fireDidFinishStreamChat(c);
    }
  };
}
var DPo = W({
  "composerRequestLifecycle.js"() {
    "use strict";

    I();
  }
});
function e5h(e, t, n, i) {
  return typeof e != "number" || !Number.isFinite(e) ? t : Math.min(i, Math.max(n, Math.floor(e)));
}
function IP_(e) {
  try {
    const t = e.getDynamicConfig("composer_request_context_deadline", {
      disableExposureLog: !0
    });
    return {
      deadlineMs: e5h(t?.deadline_ms, frr.deadlineMs, 250, 3e4),
      maxStaleAgeMs: e5h(t?.max_stale_age_ms, frr.maxStaleAgeMs, 0, 60 * 6e4)
    };
  } catch {
    return frr;
  }
}
function xP_(e, t, n) {
  return JSON.stringify([e.getComposerUnifiedMode(n), e.getComposerAutoRun(n), e.getComposerFullAutoRun(n), e.getComposerSmartModeAutoRun(n), t.shouldPermissionsFileConstrainUnrestrictedMode()]);
}
function t5h(e) {
  return e.get(LPo)?.superseded === !0;
}
function AP_(e) {
  return new DG({
    ...e,
    fileContents: {},
    precomputedHumanChanges: [],
    recentlyAddedPlugin: void 0,
    matchedInstalledPlugin: void 0,
    env: e.env === void 0 ? void 0 : new x8e({
      ...e.env,
      devForceNextSmartModeClassifierBlockToken: void 0,
      devDelayNextSmartModeClassifierToken: void 0
    })
  });
}
async function RP_(e, t, n) {
  if (t() === void 0) return {
    requestContext: await e,
    stale: !1
  };
  const i = await op(e, n);
  if (i !== void 0) return {
    requestContext: i,
    stale: !1
  };
  const r = t();
  return r === void 0 ? {
    requestContext: await e,
    stale: !1
  } : {
    requestContext: r.requestContext.clone(),
    stale: !0,
    staleAgeMs: Math.max(0, Date.now() - r.startedAt)
  };
}
var PPo,
  frr,
  LPo,
  n5h,
  vrr = W({
    "composerStreamSetup.js"() {
      "use strict";

      I(), Np(), gn(), Ov(), Mq(), PPo = "composer_parallel_stream_setup", frr = {
        deadlineMs: 1500,
        maxStaleAgeMs: 10 * 6e4
      }, LPo = b8(Symbol("requestContextGatherLease"), void 0), n5h = class {
        constructor(e = 16) {
          this._maxEntries = e, this._entries = new Map(), this._generations = new RTe();
        }
        beginGather(e) {
          return this._generations.capture(e);
        }
        record(e, t, n, i, r) {
          if (!t.isCurrent()) return;
          const s = this._entries.get(e);
          if (!(s !== void 0 && s.startedAt > i)) {
            this._entries.delete(e), this._entries.set(e, {
              requestContext: AP_(n),
              startedAt: i,
              settingsKey: r
            });
            for (const o of this._entries.keys()) {
              if (this._entries.size <= this._maxEntries) break;
              this._entries.delete(o);
            }
          }
        }
        lookup(e, t, n, i = Date.now()) {
          const r = this._entries.get(e);
          if (r !== void 0) {
            if (i - r.startedAt > n) {
              this._entries.delete(e);
              return;
            }
            return r.settingsKey === t ? r : void 0;
          }
        }
        delete(e) {
          this._entries.delete(e), this._generations.delete(e);
        }
        invalidateAll() {
          this._entries.clear(), this._generations.clear();
        }
      };
    }
  });
function MP_() {
  Z6n += 1;
  let e = !1;
  return en(() => {
    e || (e = !0, Z6n -= 1, Z6n === 0 && DP_());
  });
}
function _rr(e) {
  if (Z6n > 0) {
    brr.add(e);
    return;
  }
  e();
}
function DP_() {
  const e = [...brr];
  brr.clear();
  for (const t of e) try {
    t();
  } catch (n) {
    Vr(n);
  }
}
var Z6n,
  brr,
  NPo = W({
    "composerTranscriptRenderDeferral.js"() {
      "use strict";

      I(), ii(), we(), Z6n = 0, brr = new Set();
    }
  });
function PP_(e, t, n, i = {}) {
  let r = 0,
    s = 0;
  for (const o of Object.values(e.conversationMap)) o !== void 0 && (r++, s += (o.text?.length ?? 0) + (o.richText?.length ?? 0));
  for (const o of Object.values(e.originalFileStates ?? {})) s += o?.content?.length ?? 0;
  return {
    composerId: e.composerId,
    residentBubbleCount: r,
    residentTextLength: s,
    headerCount: e.fullConversationHeadersOnly.length,
    isGenerating: e.status === "generating" || (e.generatingBubbleIds?.length ?? 0) > 0,
    handleState: t.state,
    loadedAgeMs: t.loadedAtMs === void 0 ? void 0 : Math.max(0, n - t.loadedAtMs),
    isSubagent: e.subagentInfo?.parentComposerId !== void 0,
    isSelected: i.selectedComposerId !== void 0 && i.selectedComposerId === e.composerId,
    unifiedMode: e.unifiedMode,
    subagentCount: e.subagentComposerIds?.length ?? 0
  };
}
function LP_(e) {
  return e.handleState === "collected-pending-finalization" || e.handleState === "untracked";
}
function NP_(e, t) {
  return e?.loadedAgeMs === void 0 ? !0 : e.loadedAgeMs >= t;
}
function i5h(e) {
  let t = 0,
    n = 0,
    i = 0,
    r = 0,
    s = 0,
    o = 0,
    a = 0,
    c = 0,
    l = 0;
  const u = [];
  for (const h of e) t += h.residentBubbleCount, n = Math.max(n, h.residentBubbleCount), i += h.residentTextLength, h.isGenerating && r++, h.isSubagent && (a++, c += h.residentBubbleCount), h.isSelected || (l += h.residentBubbleCount), LP_(h) && (u.push(h.composerId), s += h.residentBubbleCount), h.loadedAgeMs !== void 0 && (o = Math.max(o, h.loadedAgeMs));
  return {
    loadedComposerCount: e.length,
    generatingComposerCount: r,
    residentBubbleTotal: t,
    maxResidentBubbles: n,
    residentTextLengthTotal: i,
    subagentComposerCount: a,
    subagentBubbleTotal: c,
    backgroundBubbleTotal: l,
    zombieComposerCount: u.length,
    zombieBubbleTotal: s,
    zombieComposerIds: u,
    oldestLoadedAgeMs: o
  };
}
function OP_(e, t) {
  return t <= 0 || e.length === 0 ? [] : e.map((n, i) => ({
    entry: n,
    index: i
  })).sort((n, i) => {
    const r = i.entry.residentBubbleCount - n.entry.residentBubbleCount;
    if (r !== 0) return r;
    const s = i.entry.headerCount - n.entry.headerCount;
    return s !== 0 ? s : n.index - i.index;
  }).slice(0, t).map(({
    entry: n
  }) => n);
}
function FP_(e, t = r5h) {
  const n = OP_(e, t),
    i = i5h(e),
    r = {
      loadedComposerCount: e.length,
      reportedComposerCount: n.length,
      residentBubbleTotal: i.residentBubbleTotal,
      subagentComposerCount: i.subagentComposerCount,
      subagentBubbleTotal: i.subagentBubbleTotal,
      backgroundBubbleTotal: i.backgroundBubbleTotal,
      selectedComposerId: e.find(s => s.isSelected)?.composerId ?? ""
    };
  for (let s = 0; s < n.length; s++) {
    const o = n[s],
      a = s + 1;
    r[`top${a}ComposerId`] = o.composerId, r[`top${a}ResidentBubbles`] = o.residentBubbleCount, r[`top${a}ResidentTextLength`] = o.residentTextLength, r[`top${a}HeaderCount`] = o.headerCount, r[`top${a}Generating`] = o.isGenerating, r[`top${a}HandleState`] = o.handleState, r[`top${a}IsSubagent`] = o.isSubagent, r[`top${a}IsSelected`] = o.isSelected, r[`top${a}UnifiedMode`] = o.unifiedMode ?? "", r[`top${a}SubagentCount`] = o.subagentCount;
  }
  return r;
}
function BP_(e, t, n) {
  const i = [t, ...e.filter(s => s !== t)],
    r = Math.max(0, n);
  return {
    nextRecent: i.slice(0, r),
    evict: i.slice(r)
  };
}
var r5h,
  s5h = W({
    "composerRetentionSnapshot.js"() {
      "use strict";

      I(), r5h = 3;
    }
  });
function o5h(e) {
  const t = e?.toolFormerData;
  return t?.tool === ct.ASK_QUESTION ? t : void 0;
}
function OPo(e, t) {
  const n = [];
  for (let i = e.length - 1; i >= 0; i--) {
    const r = e[i];
    if (!r || r.type === kr.HUMAN) break;
    const s = t[r.bubbleId],
      o = o5h(s);
    s && o && n.push({
      header: r,
      message: s,
      data: o
    });
  }
  return n.reverse();
}
function UP_(e, t) {
  const n = e.params ?? t.params,
    i = t.result ?? e.result,
    r = t.additionalData === void 0 ? e.additionalData : {
      ...e.additionalData,
      ...t.additionalData
    },
    s = t.status === "loading" ? e.status : t.status;
  return {
    ...t,
    ...e,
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
function $P_(e) {
  const t = e.completedToolCallIds ?? new Set(),
    n = [...e.base.headers],
    i = {
      ...e.base.conversationMap
    },
    r = OPo(n, i),
    s = new Map();
  for (const {
    header: a,
    data: c
  } of r) c.toolCallId && s.set(c.toolCallId, a.bubbleId);
  const o = new Set(n.map(a => a.bubbleId));
  if (e.local) for (const {
    header: a,
    message: c,
    data: l
  } of OPo(e.local.headers, e.local.map)) {
    if (!l.toolCallId) continue;
    const u = s.get(l.toolCallId) ?? (o.has(a.bubbleId) ? a.bubbleId : void 0);
    if (u) {
      const h = i[u],
        p = o5h(h);
      h && p && (i[u] = {
        ...h,
        toolFormerData: UP_(p, l)
      });
      continue;
    }
    t.has(l.toolCallId) || (n.push(a), i[a.bubbleId] = c, o.add(a.bubbleId), s.set(l.toolCallId, a.bubbleId));
  }
  for (const {
    header: a,
    message: c,
    data: l
  } of OPo(n, i)) {
    const u = l.additionalData?.status;
    !l.toolCallId || !t.has(l.toolCallId) || u !== void 0 && u !== "pending" || (i[a.bubbleId] = {
      ...c,
      toolFormerData: {
        ...l,
        additionalData: {
          ...l.additionalData,
          status: l.additionalData?.skipReason === void 0 && l.result !== void 0 && uae(l.result) ? "submitted" : "cancelled"
        }
      }
    });
  }
  return {
    ...e.base,
    headers: n,
    conversationMap: i
  };
}
function a5h(e) {
  const t = e?.toolFormerData;
  return t?.tool === ct.TASK_V2 ? t : void 0;
}
function HP_(e) {
  const t = new Map();
  for (const i of e.local.headers) {
    const r = a5h(e.local.map[i.bubbleId]);
    r?.toolCallId && r.additionalData !== void 0 && t.set(r.toolCallId, r);
  }
  if (t.size === 0) return e.base;
  let n;
  for (const i of e.base.headers) {
    const r = e.base.conversationMap[i.bubbleId],
      s = a5h(r);
    if (!r || !s?.toolCallId) continue;
    const o = t.get(s.toolCallId)?.additionalData;
    if (o === void 0) continue;
    const a = s.additionalData,
      c = {};
    a?.subagentComposerId === void 0 && o.subagentComposerId !== void 0 && (c.subagentComposerId = o.subagentComposerId), a?.supersededSubagentComposerIds === void 0 && o.supersededSubagentComposerIds !== void 0 && (c.supersededSubagentComposerIds = o.supersededSubagentComposerIds), a?.composerData === void 0 && o.composerData !== void 0 && (c.composerData = o.composerData), Object.keys(c).length !== 0 && (n ??= {
      ...e.base.conversationMap
    }, n[i.bubbleId] = {
      ...r,
      toolFormerData: {
        ...s,
        additionalData: {
          status: o.status,
          ...a,
          ...c
        }
      }
    });
  }
  return n === void 0 ? e.base : {
    ...e.base,
    conversationMap: n
  };
}
function WP_(e) {
  if (!("completedAskQuestionToolCallIds" in e)) return [];
  const t = e.completedAskQuestionToolCallIds;
  if (!Array.isArray(t)) return [];
  const n = [];
  for (const i of t) typeof i == "string" && n.push(i);
  return n;
}
function GP_(e, t) {
  const n = e[0];
  if (n?.type !== kr.HUMAN || !n.serverBubbleId) return;
  const i = t[n.bubbleId];
  if (!(i?.type !== kr.HUMAN || i.serverBubbleId !== n.serverBubbleId)) return {
    header: n,
    message: i
  };
}
function jP_(e) {
  let t = e.rebuiltHeaders.length - 1;
  for (; t >= 0 && e.rebuiltHeaders[t].type !== kr.HUMAN;) t--;
  const n = e.rebuiltHeaders[t]?.bubbleId,
    i = e.existingHeaders.findIndex(o => o.bubbleId === n);
  if (i < 0) return;
  const r = e.rebuiltHeaders.slice(t),
    s = {
      ...e.existingMap
    };
  for (const o of e.existingHeaders.slice(i)) delete s[o.bubbleId];
  for (const o of r) {
    const a = e.rebuiltMap[o.bubbleId];
    a !== void 0 && (s[o.bubbleId] = a);
  }
  return {
    headers: [...e.existingHeaders.slice(0, i), ...r],
    conversationMap: s,
    preservedExistingConversation: !1,
    resumedTurnSpliced: !0
  };
}
function VP_(e) {
  const t = h => h.type === kr.HUMAN,
    n = new Set(e.reconciled.headers.map(h => h.bubbleId)),
    i = new Set(e.rebuiltHeaders.filter(t).map(h => h.bubbleId));
  let r = 0,
    s = 0,
    o = 0,
    a = !0,
    c = !1,
    l = !1;
  for (const h of e.existingHeaders) t(h) && (a = n.has(h.bubbleId), i.has(h.bubbleId) ? c && (l = !0) : c = !0), n.has(h.bubbleId) ? r++ : a && !t(h) ? s++ : o++;
  return {
    path: e.reconciled.preservedExistingConversation ? "preserved" : e.reconciled.resumedTurnSpliced ? "spliced" : "wholesale",
    kept: r,
    replaced: s,
    dropped: o,
    olderMissingFromCheckpoint: l
  };
}
function yrr(e) {
  const n = (e.checkpointState.summaryArchives.length > 0 || e.checkpointState.summaryArchive !== void 0 && e.checkpointState.summaryArchive.length > 0) && e.checkpointState.turns.length === 0 && e.existingHeaders.length > 0 && e.rebuiltHeaders.length < e.existingHeaders.length,
    i = e.resumingLastTurn && !n ? jP_(e) : void 0;
  let r;
  if (n) r = {
    headers: e.existingHeaders,
    conversationMap: e.existingMap,
    preservedExistingConversation: !0
  };else if (i !== void 0) r = i;else {
    const a = e.checkpointState.turns.length > 0 && e.rebuiltHeaders.length > 0 && e.rebuiltHeaders.every(c => c.type === kr.AI) ? GP_(e.existingHeaders, e.existingMap) : void 0;
    r = a === void 0 ? {
      headers: e.rebuiltHeaders,
      conversationMap: e.rebuiltMap,
      preservedExistingConversation: !1
    } : {
      headers: [a.header, ...e.rebuiltHeaders],
      conversationMap: {
        [a.message.bubbleId]: a.message,
        ...e.rebuiltMap
      },
      preservedExistingConversation: !1
    };
  }
  const s = $P_({
    base: r,
    local: e.preserveLocalQuestionnaires ? {
      headers: e.existingHeaders,
      map: e.existingMap
    } : void 0,
    completedToolCallIds: new Set(WP_(e.checkpointState))
  });
  return e.preserveLocalTaskChildLinks ? HP_({
    base: s,
    local: {
      headers: e.existingHeaders,
      map: e.existingMap
    }
  }) : s;
}
var c5h = W({
    "composerConversationRecovery.js"() {
      "use strict";

      I(), Nu(), uu(), lKt();
    }
  }),
  l5h,
  qP_ = W({
    "composerWakelockManager.js"() {
      "use strict";

      I(), ti(), l5h = class {
        constructor(e, t, n, i) {
          this._composerHandle = e, this._powerMainService = t, this._logService = n, this._options = i, this._disposed = !1, this._pendingOp = Promise.resolve(), this._composerHandle.data.hasBlockingPendingActions || this._acquire("agent-loop"), this._setupReactiveWatch();
        }
        _acquire(e) {
          this._pendingOp = this._pendingOp.then(async () => {
            if (this._disposed || this._wakelockId !== void 0 || this._backgroundThrottlingDisableId !== void 0) return;
            let t, n;
            try {
              t = await this._powerMainService.startWakelock(e);
            } catch (i) {
              this._logService.warn(`[ComposerWakelockManager] Failed to acquire wakelock: ${i}`);
            }
            if (!this._options.backgroundThrottlingDisableRemoteOnlyEnabled || this._options.isRemoteWorkspace) try {
              n = await this._powerMainService.startBackgroundThrottlingDisable(e);
            } catch (i) {
              this._logService.warn(`[ComposerWakelockManager] Failed to disable background throttling: ${i}`);
            }
            if (this._disposed) {
              if (t !== void 0) try {
                await this._powerMainService.stopWakelock(t);
              } catch (i) {
                this._logService.warn(`[ComposerWakelockManager] Failed to release wakelock id=${t}: ${i}`);
              }
              if (n !== void 0) try {
                await this._powerMainService.stopBackgroundThrottlingDisable(n);
              } catch (i) {
                this._logService.warn(`[ComposerWakelockManager] Failed to restore background throttling id=${n}: ${i}`);
              }
              return;
            }
            this._wakelockId = t, this._backgroundThrottlingDisableId = n, t !== void 0 && this._logService.info(`[ComposerWakelockManager] Acquired wakelock id=${t} reason="${e}" composerId=${this._composerHandle.composerId}`), n !== void 0 && this._logService.info(`[ComposerWakelockManager] Disabled background throttling id=${n} reason="${e}" composerId=${this._composerHandle.composerId}`);
          });
        }
        _release(e) {
          this._pendingOp = this._pendingOp.then(async () => {
            const t = this._wakelockId,
              n = this._backgroundThrottlingDisableId;
            if (!(t === void 0 && n === void 0)) {
              if (this._wakelockId = void 0, this._backgroundThrottlingDisableId = void 0, t !== void 0) try {
                await this._powerMainService.stopWakelock(t), this._logService.info(`[ComposerWakelockManager] Released wakelock id=${t} reason="${e}" composerId=${this._composerHandle.composerId}`);
              } catch (i) {
                this._logService.warn(`[ComposerWakelockManager] Failed to release wakelock id=${t}: ${i}`);
              }
              if (n !== void 0) try {
                await this._powerMainService.stopBackgroundThrottlingDisable(n), this._logService.info(`[ComposerWakelockManager] Restored background throttling id=${n} reason="${e}" composerId=${this._composerHandle.composerId}`);
              } catch (i) {
                this._logService.warn(`[ComposerWakelockManager] Failed to restore background throttling id=${n}: ${i}`);
              }
            }
          });
        }
        _setupReactiveWatch() {
          this._disposeReactive = kD(e => (sn(xv(() => this._composerHandle.data.hasBlockingPendingActions, (t, n) => {
            this._disposed || (t && !n ? this._release("user-approval-requested") : !t && n && this._acquire("agent-loop-resumed"));
          }, {
            defer: !0
          })), e));
        }
        async whenIdleForTests() {
          let e;
          do e = this._pendingOp, await e; while (e !== this._pendingOp);
        }
        dispose() {
          this._disposed || (this._disposed = !0, this._disposeReactive?.(), this._disposeReactive = void 0, this._release("generation-ended"));
        }
      };
    }
  }),
  u5h,
  zP_ = W({
    "mockComposerStreamController.js"() {
      "use strict";

      I(), Ov(), ii(), eo(), Nu(), uu(), fm(), Su(), u5h = class {
        constructor(e) {
          this.pendingMocks = new Map(), this.activeStreams = new Map(), this.logService = e;
        }
        createMock(e) {
          const t = zn(),
            n = {
              mockId: t,
              composerId: e,
              events: new ATe(void 0)
            };
          return this.pendingMocks.set(t, n), this.logService.info(`[mock composer] created mock ${t} (composer=${e})`), t;
        }
        pushEvent(e, t) {
          const n = this.pendingMocks.get(e);
          if (n === void 0) throw new Error(`Mock composer stream ${e} not found`);
          const i = this.createMockEvent(n, t);
          n.events.push(i), this.logService.info(`[mock composer] pushed event for mock ${e} (kind=${t.kind})`);
        }
        completeMock(e) {
          const t = this.pendingMocks.get(e);
          if (t === void 0) {
            this.logService.warn(`[mock composer] completeMock called for unknown mock ${e}`);
            return;
          }
          t.events.end(), this.logService.info(`[mock composer] completed mock ${e}`);
        }
        disposeMock(e) {
          const t = this.pendingMocks.get(e);
          if (t === void 0) {
            this.logService.warn(`[mock composer] disposeMock called for unknown mock ${e}`);
            return;
          }
          const n = t.generationUuid;
          n !== void 0 ? (this.logService.info(`[mock composer] disposing active mock ${e} (generation=${n})`), this.cleanupGeneration(n, new Ml())) : (this.logService.info(`[mock composer] disposing pending mock ${e}`), this.pendingMocks.delete(e), t.events.error(new Ml()));
        }
        abortMock(e) {
          this.disposeMock(e);
        }
        getMockStream(e, t, n, i) {
          const r = this.pickPendingMock(e);
          if (r === void 0) return;
          r.generationUuid = t;
          const s = () => {
            this.logService.info(`[mock composer] abort signaled for mock ${r.mockId} (generation=${t})`), this.disposeMock(r.mockId);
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
          return this.activeStreams.set(t, o), this.logService.info(`[mock composer] attached mock ${r.mockId} to generation ${t}`), {
            stream: this.createStreamFromEvents(r, t)
          };
        }
        getActiveStream(e) {
          const t = this.activeStreams.get(e);
          if (t !== void 0) return {
            mockId: t.mock.mockId
          };
        }
        pickPendingMock(e) {
          for (const t of this.pendingMocks.values()) if (t.generationUuid === void 0 && t.composerId === e) return t;
          for (const t of this.pendingMocks.values()) if (t.generationUuid === void 0) return t;
        }
        createStreamFromEvents(e, t) {
          const n = this;
          return (async function* () {
            try {
              for await (const i of e.events) yield n.createChunkForEvent(i, t);
              yield n.createFinalChunk(t);
            } catch (i) {
              const r = i instanceof Error ? i : new Error(String(i));
              throw n.logService.error(`[mock composer] stream error for generation ${t}`, r), n.cleanupGeneration(t, r), r;
            } finally {
              n.cleanupGeneration(t, void 0);
            }
          })();
        }
        createMockEvent(e, t) {
          if (t.kind !== "tool-call") return {
            step: t
          };
          try {
            const n = ohe.fromJsonString(JSON.stringify(t.toolCall));
            return {
              step: t,
              parsedToolCall: n
            };
          } catch (n) {
            throw new Error(`Failed to parse tool call event: ${n instanceof Error ? n.message : String(n)}`);
          }
        }
        createChunkForEvent(e, t) {
          if (e.step.kind === "tool-call") {
            const i = e.parsedToolCall ?? ohe.fromJsonString(JSON.stringify(e.step.toolCall));
            return new TLe({
              response: {
                case: "clientSideToolV2Call",
                value: i
              },
              eventId: t
            });
          }
          if (e.step.kind === "agent-tool") throw new Error("agent-tool steps should not be processed by MockComposerStreamController");
          if (e.step.kind === "error") throw this.createConnectErrorFromStep(e.step);
          const n = new HGt();
          return e.step.kind === "text" ? n.text = e.step.value : (e.step.kind === "thinking" || e.step.kind === "thinking-complete") && (n.thinking = new ftt({
            text: e.step.value,
            isLastThinkingChunk: e.step.kind === "thinking-complete"
          })), e.step.metadata?.serverBubbleId !== void 0 && (n.serverBubbleId = e.step.metadata.serverBubbleId), e.step.metadata?.usageUuid !== void 0 && (n.usageUuid = e.step.metadata.usageUuid), new TLe({
            response: {
              case: "streamUnifiedChatResponse",
              value: n
            },
            eventId: t
          });
        }
        mapErrorCode(e) {
          switch (e) {
            case "RATE_LIMITED_CHANGEABLE":
              return uo.RATE_LIMITED_CHANGEABLE;
            case "FREE_USER_RATE_LIMIT_EXCEEDED":
              return uo.FREE_USER_RATE_LIMIT_EXCEEDED;
            case "PRO_USER_RATE_LIMIT_EXCEEDED":
              return uo.PRO_USER_RATE_LIMIT_EXCEEDED;
            case "RESOURCE_EXHAUSTED":
              return uo.RESOURCE_EXHAUSTED;
            case "TIMEOUT":
              return uo.TIMEOUT;
            case "CUSTOM":
              return uo.CUSTOM;
            default:
              {
                const t = e;
                throw new Error(`Unknown error code: ${t}`);
              }
          }
        }
        createConnectErrorFromStep(e) {
          const t = this.mapErrorCode(e.errorCode),
            n = new Mb({
              error: t,
              details: {
                title: e.title ?? "Error",
                detail: e.detail ?? "An error occurred",
                isRetryable: e.isRetryable ?? !0
              }
            }),
            i = new Wo(e.detail ?? "Mock error", ps.ResourceExhausted);
          return i.details.push({
            type: Mb.typeName,
            value: n.toBinary(),
            debug: n.toJson()
          }), this.logService.info(`[mock composer] throwing mock error (code=${e.errorCode})`), i;
        }
        createFinalChunk(e) {
          return new TLe({
            response: {
              case: "streamUnifiedChatResponse",
              value: new HGt({
                text: ""
              })
            },
            eventId: e
          });
        }
        cleanupGeneration(e, t) {
          const n = this.activeStreams.get(e);
          if (n === void 0) return;
          this.activeStreams.delete(e), n.abortController.signal.removeEventListener("abort", n.abortListener), t !== void 0 && !(t instanceof Ml) ? (n.pushable.error(t), n.mock.events.error(t)) : (n.pushable.end(), n.mock.events.end());
          const i = n.mock;
          i.generationUuid = void 0, this.pendingMocks.delete(i.mockId), this.logService.info(`[mock composer] cleaned up mock ${i.mockId} (generation=${e})`);
        }
      };
    }
  });
function KP_(e, t = "Chat") {
  const n = e?.trim();
  if (!n) return t;
  const i = n.match(FPo);
  return i ? i[2] : n;
}
function d5h(e, t) {
  return `(${e}) ${t}`;
}
function YP_(e, t = "Chat") {
  const n = e.trim().match(FPo);
  return n !== null && n[2] === t;
}
function XP_(e, t, n = "Chat") {
  const i = KP_(e, n);
  let r = 1;
  for (; t.has(d5h(r, i));) r++;
  return d5h(r, i);
}
var FPo,
  h5h = W({
    "composerForkNameUtils.js"() {
      "use strict";

      I(), FPo = /^\((\d+)\)\s+(.+)$/;
    }
  });
function BPo(e) {
  return e.name ? $Mo(e) ? e.name === SYs : YP_(e.name) : !0;
}
var ZP_ = W({
  "shouldReplaceComposerNameOnFirstBubble.js"() {
    "use strict";

    I(), Tg(), h5h(), uir();
  }
});
async function QP_(e, t) {
  const n = e.getWorkspace().folders;
  if (n.length === 0 || n.length > 1) return !1;
  const i = n[0].uri,
    r = i.scheme === "vscode-remote" ? i.path : i.fsPath;
  t.hasGitContextProvider() || (await t.waitForGitContextProvider());
  try {
    return (await t.getGitRoot(r)) !== void 0;
  } catch {
    return !1;
  }
}
async function JP_(e, t) {
  const n = e.getWorkspace().folders;
  if (n.length > 1) {
    const s = n.map(o => o.uri.scheme === "vscode-remote" ? o.uri.path : o.uri.fsPath);
    return UPo + " Current folders: " + s.join(", ");
  }
  if (n.length === 0) return "Open a folder with a Git repository to use worktrees.";
  const i = n[0].uri,
    r = i.scheme === "vscode-remote" ? i.path : i.fsPath;
  t.hasGitContextProvider() || (await t.waitForGitContextProvider());
  try {
    if (!(await t.getGitRoot(r))) return "Worktree chats require a Git repository. The workspace folder is not inside a Git repository: " + r;
  } catch {
    return "Worktree chats require a Git repository. Unable to check Git status for: " + r;
  }
}
async function eL_(e, t) {
  return QP_(e, t);
}
async function tL_(e, t) {
  return JP_(e, t);
}
var UPo,
  nL_ = W({
    "worktreeGate.js"() {
      "use strict";

      I(), UPo = "Worktree chats require a single-root workspace. Remove additional workspace folders or open a single-folder workspace.";
    }
  });
function iL_(e) {
  return oEe(e);
}
function rL_(e) {
  return e.hasByokCredentials ? "byok" : e.modelId === void 0 || e.modelId.length === 0 ? "unknown" : e.modelId === "default" ? "auto" : e.isKnownCatalogModel ? e.modelId : "user-provided";
}
function p5h(e) {
  const {
    composer: t,
    parentComposer: n
  } = e;
  return t.isProject === !0 || t.subagentInfo?.subagentTypeName === XXe || n?.isProject === !0 ? "project" : "agent";
}
function sL_(e, t) {
  t && (Srr.length >= 100 && Srr.shift(), Srr.push(e));
}
function m5h(e) {
  return Array.from(e).join("");
}
function oL_(e, t, n) {
  return e !== void 0 ? e : t instanceof GNe ? t.getGenerationUUID() : n;
}
function aL_(e) {
  const t = e.accumulatedTurnDurationMs === void 0 ? void 0 : Number(e.accumulatedTurnDurationMs),
    n = t !== void 0 && t > 0 ? t : e.bubbleTurnDurationMs;
  return n !== void 0 && n > 0 ? n : void 0;
}
function cL_(e) {
  return e.shouldFinalizeTurn && !e.errored && !e.isAborted && e.activeGenerationUUID === e.turnGenerationUUID && e.status === "generating";
}
function g5h(e, t) {
  return new ig({
    ...e,
    goalState: t.goalState
  });
}
function f5h(e) {
  return e.isPlanExecution !== !0 && e.isSimulatedMsg !== !0;
}
function lL_(e) {
  if (e === void 0) return;
  let t = 0;
  for (const n of e) n.type === kr.HUMAN && t++;
  return t;
}
function uL_(e) {
  if (typeof e.mode.body == "string") return e;
}
async function v5h(e, t) {
  if (e == null) return;
  const n = uL_(e);
  if (n !== void 0) return n;
  const i = e.mode.skillFilename;
  if (i === void 0) return;
  await t.getRootLevelRules({});
  const r = t.getRule(i);
  if (!(r === void 0 || A1_(e.mode, r) === void 0)) return e;
}
function jit(e) {
  e?.catch(() => {});
}
function dL_(e, t) {
  if (!t.customModesEnabled || t.activeCustomMode?.lifecycle !== "entered") return e;
  const n = t.activeCustomMode.mode.skillFilename;
  if (n === void 0) return e;
  const i = e.cursorRules ?? [];
  return i.some(r => r.filename === n) ? e : {
    ...e,
    cursorRules: [{
      filename: n,
      addedWithoutMention: !1
    }, ...i]
  };
}
function hL_(e) {
  const t = e.get(vcl);
  switch (t) {
    case "http2":
    case "http1_sse":
    case "http1_poll":
    case "websocket":
      return t;
    default:
      return;
  }
}
function pL_(e) {
  const t = e.get(_cl);
  switch (t) {
    case "opened":
    case "preconnected":
    case "reused":
      return t;
    default:
      return;
  }
}
function $Po(e) {
  return !(!e.createdFromBackgroundAgent?.shouldStreamMessages || !e.createdFromBackgroundAgent?.bcId || e.createdFromBackgroundAgent?.bcId === Hbe);
}
function HPo(e) {
  return Date.now() - e < 1e3 * 10;
}