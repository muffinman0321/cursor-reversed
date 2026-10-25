async appendComposerBubbles(e, t, n) {
    var i = [];
    try {
      const o = kj(i, Zz(n, "ComposerDataService.appendComposerBubbles")),
        a = yr(() => this.getComposerData(e));
      if (!a) return;
      const c = (() => {
          const g = xl(a.fullConversationHeadersOnly);
          if (t.length === 1) {
            const [v] = t;
            return g.at(-1)?.bubbleId === v.bubbleId || g.some(y => y.bubbleId === v.bubbleId) ? [] : t;
          }
          const f = new Set(g.map(v => v.bubbleId));
          return t.filter(v => !f.has(v.bubbleId));
        })(),
        l = c.some(g => g.type === kr.HUMAN),
        u = l ? a.fullConversationHeadersOnly.length : (() => {
          const g = xl(a.fullConversationHeadersOnly),
            f = D_o(a.queueItems ?? []);
          for (let v = g.length - 1; v >= 0; v--) {
            const b = g[v];
            if (b.type !== kr.HUMAN) break;
            if (xl(a.conversationMap[b.bubbleId])?.isOptimistic === !0) f.add(b.bubbleId);else if (!f.has(b.bubbleId)) break;
          }
          return gah({
            headers: g.map(v => ({
              bubbleId: v.bubbleId,
              isHuman: v.type === kr.HUMAN
            })),
            unconfirmedSteerMessageIds: f
          });
        })();
      this.updateComposerDataSetStore(e, g => {
        bh(() => {
          for (const f of t) g("conversationMap", f.bubbleId, f);
          if (c.length > 0 && u < a.fullConversationHeadersOnly.length) g("fullConversationHeadersOnly", f => [...f.slice(0, u), ...c.map(v => jE(v)), ...f.slice(u)]);else {
            let f = a.fullConversationHeadersOnly.length;
            for (const v of c) g("fullConversationHeadersOnly", f, jE(v)), f++;
          }
          l && a.hasPendingPlan === !0 && g("hasPendingPlan", !1);
        });
      });
      const h = e.composerId;
      let p = t;
      if (a.createdFromBackgroundAgent?.shouldStreamMessages) if (a.createdFromBackgroundAgent.bcId === Hbe) p = [];else {
        const g = a.agentSessionId !== void 0 ? a.createdFromBackgroundAgent.kickoffMessageId : void 0;
        g !== void 0 ? p = t.filter(f => f.serverBubbleId !== void 0 && f.serverBubbleId.length > 0 ? !0 : f.bubbleId === g) : p = t.filter(f => f.serverBubbleId !== void 0 && f.serverBubbleId.length > 0 || TFn(f));
      }
      p.length > 0 && (await Promise.all(p.map(g => this._composerMessageStorageService.storeMessage(h, g, n, {
        suppressPersistEvent: !0
      }))), await this.composerDataHandleManager.persistLoadedComposer(e.data, new Set(), void 0, {
        trigger: "bubble_commit"
      }));
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      wj(i, r, s);
    }
  }
  async insertComposerBubblesAtIndex(e, t, n, i) {
    var r = [];
    try {
      const a = kj(r, Zz(i, "ComposerDataService.insertComposerBubblesAtIndex"));
      this.updateComposerDataSetStore(e, c => c("fullConversationHeadersOnly", l => {
        const u = Math.max(0, Math.min(n, l.length)),
          h = l.slice(0, u),
          p = l.slice(u);
        return [...h, ...t.map(g => jE(g)), ...p];
      })), this.updateComposerDataSetStore(e, c => {
        for (const l of t) c("conversationMap", l.bubbleId, l);
      }), await Promise.all(t.map(c => this._composerMessageStorageService.storeMessage(e.composerId, c, i, {
        suppressPersistEvent: !0
      }))), t.length > 0 && (await this.composerDataHandleManager.persistLoadedComposer(e.data, new Set(), void 0, {
        trigger: "bubble_commit"
      }));
    } catch (a) {
      var s = a,
        o = !0;
    } finally {
      wj(r, s, o);
    }
  }
  getComposerBubbleIndex(e, t) {
    const n = this.getComposerData(e);
    return n ? yr(() => {
      const i = n.fullConversationHeadersOnly,
        r = e.composerId;
      let s = this._bubbleIndexCacheByComposerId.get(r);
      const o = s?.get(t);
      if (o !== void 0 && i[o]?.bubbleId === t) return o;
      s = new Map();
      for (let c = 0; c < i.length; c++) {
        const l = i[c].bubbleId;
        s.has(l) || s.set(l, c);
      }
      this._bubbleIndexCacheByComposerId.set(r, s);
      const a = s.get(t);
      return a === void 0 ? -1 : a;
    }) : -1;
  }
  getComposerBubble(e, t) {
    const n = this.getComposerData(e);
    return n ? yr(() => n.conversationMap)[t] : void 0;
  }
  getLoadedBubbleCount(e) {
    const t = this.getComposerData(e);
    return t ? this.loadedComposers.getDataVersion(e.composerId) !== void 0 ? this.loadedComposers.getLoadedBubbleCount(e.composerId) : Reflect.ownKeys(t.conversationMap).filter(n => typeof n == "string").length : 0;
  }
  _reportComposerRetentionMetrics() {
    const e = this.getComposerRetentionSnapshot(),
      t = i5h(e);
    this._reportComposerRetentionMetric("composer.loaded_composers", t.loadedComposerCount), this._reportComposerRetentionMetric("composer.retention.generating_composers", t.generatingComposerCount), this._reportComposerRetentionMetric("composer.loaded_bubbles_total", t.residentBubbleTotal), this._reportComposerRetentionMetric("composer.retention.max_resident_bubbles", t.maxResidentBubbles), this._reportComposerRetentionMetric("composer.retention.resident_text_length_total", t.residentTextLengthTotal), this._reportComposerRetentionMetric("composer.retention.zombie_composers", t.zombieComposerCount), this._reportComposerRetentionMetric("composer.retention.zombie_bubbles_total", t.zombieBubbleTotal), this._reportComposerRetentionMetric("composer.retention.oldest_loaded_age_ms", t.oldestLoadedAgeMs), this._reportComposerRetentionMetric("composer.retention.subagent_composers", t.subagentComposerCount), this._reportComposerRetentionMetric("composer.retention.subagent_bubbles_total", t.subagentBubbleTotal), this._reportComposerRetentionMetric("composer.retention.background_bubbles_total", t.backgroundBubbleTotal);
    const n = t.zombieComposerIds.filter(i => this._previousTickZombieComposerIds.has(i));
    this._previousTickZombieComposerIds = new Set(t.zombieComposerIds);
    for (const i of n) {
      if (this._sentryReportedZombieComposerIds.has(i)) continue;
      const r = e.find(o => o.composerId === i);
      if (!NP_(r, lSm)) continue;
      this._sentryReportedZombieComposerIds.add(i);
      const s = new Error(`[composer] Retention invariant violation: composer ${i} has no live handle (state=${r?.handleState}) but stayed in loadedComposers across two retention ticks (residentBubbleCount=${r?.residentBubbleCount}, loadedAgeMs=${r?.loadedAgeMs})`);
      Jm(s, {
        tags: {
          client_error_type: "composer_retention_zombie",
          handle_state: r?.handleState ?? "unknown"
        }
      });
    }
  }
  _reportComposerRetentionMetric(e, t) {
    this._clientNumericMetricsService.report(e, t), this._metricsService.distribution({
      stat: e,
      value: t
    });
  }
  _isComposerRetained(e) {
    return this._transcriptVisibilityService.isTranscriptVisible(e) || this.selectedComposerIds.includes(e) || this._isComposerBusy(e);
  }
  _composerDataIsBusy(e) {
    return e === void 0 ? !1 : e.status === "generating" || (e.generatingBubbleIds?.length ?? 0) > 0 ? !0 : Object.values(e.codeBlockData ?? {}).some(t => Object.values(t ?? {}).some(n => n.status === "applying" && !n.isNotApplied));
  }
  _isComposerBusy(e) {
    return yr(() => this._composerDataIsBusy(xl(this.loadedComposers.byId)[e]));
  }
  _resolveHiddenBubbleEviction() {
    const e = this._experimentService.getDynamicConfigParam(uSm, "enabled", {
        disableExposureLog: !0
      }),
      t = this._experimentService.getDynamicConfigParam(uSm, "keep_recent_hidden", {
        disableExposureLog: !0
      });
    return {
      enabled: e === !0,
      keepRecent: typeof t == "number" && Number.isFinite(t) ? Math.max(0, Math.round(t)) : 1
    };
  }
  _onTranscriptHidden(e) {
    const {
      enabled: t,
      keepRecent: n
    } = this._resolveHiddenBubbleEviction();
    if (!t || this._isComposerRetained(e)) return;
    const i = BP_(this._recentlyHiddenComposerIds, e, n);
    this._recentlyHiddenComposerIds = i.nextRecent;
    for (const r of i.evict) this._evictComposerBubbles(r);
  }
  _evictComposerBubbles(e) {
    if (this._store.isDisposed || this._isComposerRetained(e)) return;
    const t = this.composerDataHandleManager.getHandleIfLoaded(e);
    if (t === void 0) return;
    const n = yr(() => Object.keys(xl(this.loadedComposers.byId)[e]?.conversationMap ?? {}));
    n.length !== 0 && (this.unloadBubblesByIds(t, n), this.releaseHeaderGroupingPreviewStrings(t));
  }
  _onComposerPersisted(e) {
    this._resolveHiddenBubbleEviction().enabled && (this._recentlyHiddenComposerIds.includes(e) || this._pendingPersistEvictions.set(e, nl(() => {
      this._pendingPersistEvictions.deleteAndDispose(e), this._evictComposerBubbles(e);
    })));
  }
  getComposerBubbleUntracked(e, t) {
    return yr(() => {
      const n = this.getComposerData(e);
      if (n) return n.conversationMap[t];
    });
  }
  _refreshHeaderGroupingForBubble(e, t, n, i) {
    const r = this.getComposerData(e);
    if (!r) return;
    const s = r.conversationMap[t];
    if (!s) return;
    const o = r.fullConversationHeadersOnly;
    let a = i ?? -1;
    if (i === void 0) {
      for (let c = o.length - 1; c >= 0; c--) if (o[c].bubbleId === t) {
        a = c;
        break;
      }
    }
    a !== -1 && this._refreshHeaderMetadataFromBubble(e, t, s, n, a);
  }
  _refreshHeaderMetadataFromBubble(e, t, n, i, r) {
    const s = this.getComposerData(e);
    if (!s) return;
    const o = s.fullConversationHeadersOnly[r];
    if (o?.bubbleId !== t) return;
    const a = o.grouping,
      c = s.generatingBubbleIds?.includes(t) === !0,
      l = (n.text ?? "").length,
      u = Jzi(n);
    c && a?.isRenderable === !0 && u.isRenderable === !1 && (u.isRenderable = !0), !(c && a !== void 0 && o.type !== kr.HUMAN && c7S(xl(a), u)) && !wFn(a, u) && i(r, {
      kind: "replace-header",
      header: {
        ...xl(o),
        grouping: u
      }
    });
    const p = this._hintRecomputeLenByBubble.get(t),
      g = p !== void 0,
      f = n.toolFormerData?.tool === ct.TODO_WRITE,
      b = Math.max(400, (p ?? 0) >> 1);
    if (f || !g || !c || l - p >= b) {
      const w = Tmo(n);
      w > 0 && w !== o.contentHeightHint && i(r, {
        kind: "content-height-hint",
        value: w
      }), c ? this._hintRecomputeLenByBubble.set(t, l) : this._hintRecomputeLenByBubble.delete(t);
    }
  }
  _refreshHeaderScalarFieldsForBubble(e, t, n, i, r) {
    const s = this.getComposerData(e);
    if (!s) return;
    const o = s.fullConversationHeadersOnly;
    let a = r ?? -1;
    if (r === void 0) {
      for (let u = o.length - 1; u >= 0; u--) if (o[u].bubbleId === t) {
        a = u;
        break;
      }
    }
    if (a === -1) return;
    const c = o[a],
      l = xl(n.timingInfo);
    n.serverBubbleId === c.serverBubbleId && n.isDisplayOnly === c.isDisplayOnly && n.createdAt === c.createdAt && l === xl(c.timingInfo) && n.startedAtMs === c.startedAtMs && n.completedAtMs === c.completedAtMs || i(a, {
      ...xl(c),
      serverBubbleId: n.serverBubbleId,
      isDisplayOnly: n.isDisplayOnly,
      createdAt: n.createdAt,
      timingInfo: l,
      startedAtMs: n.startedAtMs,
      completedAtMs: n.completedAtMs
    });
  }
  updateComposerBubbleSetStore(e, t, n) {
    const i = this.getComposerBubble(e, t);
    if (i === void 0 || i.isPlaceholder === !0) return;
    const r = this.getComposerBubbleIndex(e, t);
    this.updateComposerDataSetStore(e, s => {
      const o = (...a) => s("conversationMap", t, ...a);
      bh(() => {
        n(o);
        const a = e.data.conversationMap[t];
        a !== void 0 && (this._refreshHeaderGroupingForBubble(e, t, (c, l) => {
          if (l.kind === "replace-header") {
            s("fullConversationHeadersOnly", OG(c, l.header));
            return;
          }
          s("fullConversationHeadersOnly", c, "contentHeightHint", l.value);
        }, r), this._refreshHeaderScalarFieldsForBubble(e, t, a, (c, l) => {
          s("fullConversationHeadersOnly", OG(c, l));
        }, r));
      });
    });
  }
  async updateComposerBubbleCheckpoint(e, t, n, i, r) {
    var s = [];
    try {
      const c = kj(s, Zz(r, "ComposerDataService.updateComposerBubbleCheckpoint"));
      if (!n) return;
      if (i.shouldCommit?.() === !1) throw new Ml();
      const l = e.composerId;
      await this.ensureBubbleBodies(e, [t], r);
      const u = this.getComposerBubble(e, t);
      if (u === void 0 || u.isPlaceholder === !0) return;
      if (i.shouldCommit?.() === !1) throw new Ml();
      const h = await this._composerCheckpointStorageService.storeCheckpoint(l, n),
        p = this.getComposerBubble(e, t);
      if (p === void 0 || p.isPlaceholder === !0) return;
      if (i.shouldCommit?.() === !1) throw new Ml();
      this.updateComposerDataSetStore(e, g => g("conversationMap", t, f => i.isAfterCheckpoint ? {
        ...f,
        afterCheckpointId: h
      } : {
        ...f,
        checkpointId: h
      })), await this.composerDataHandleManager.persistLoadedComposer(e.data, new Set([t]), c.spanContext(), {
        rootUnchanged: !0,
        trigger: "bubble_commit"
      });
    } catch (c) {
      var o = c,
        a = !0;
    } finally {
      wj(s, o, a);
    }
  }
  updateComposerBubble(e, t, n, i) {
    var r = [];
    try {
      const a = kj(r, Zz(i, "ComposerDataService.updateComposerBubble")),
        c = this.getComposerBubble(e, t);
      if (c === void 0 || c.isPlaceholder === !0) return;
      const l = this.getComposerBubbleIndex(e, t);
      this.updateComposerDataSetStore(e, u => {
        let h;
        if (u("conversationMap", t, g => (h = {
          ...g,
          ...n
        }, h)), !h) return;
        const p = h;
        bh(() => {
          if (l !== -1) this._refreshHeaderGroupingForBubble(e, t, (g, f) => {
            if (f.kind === "replace-header") {
              u("fullConversationHeadersOnly", OG(g, f.header));
              return;
            }
            u("fullConversationHeadersOnly", g, "contentHeightHint", f.value);
          }, l), this._refreshHeaderScalarFieldsForBubble(e, t, p, (g, f) => {
            u("fullConversationHeadersOnly", OG(g, f));
          }, l);else {
            const g = this.getComposerData(e)?.fullConversationHeadersOnly.findIndex(f => f.bubbleId === t) ?? -1;
            g !== -1 && u("fullConversationHeadersOnly", OG(g, jE(p)));
          }
        });
      });
    } catch (a) {
      var s = a,
        o = !0;
    } finally {
      wj(r, s, o);
    }
  }
  getLastHumanBubble(e, t) {
    const n = this.getComposerData(e);
    if (!n) return;
    const i = n.fullConversationHeadersOnly.length,
      r = yr(() => {
        const s = t?.skipUnconfirmedSteers === !0 ? D_o(n.queueItems ?? []) : void 0;
        for (let o = n.fullConversationHeadersOnly.length - 1; o >= 0; o--) {
          const a = n.fullConversationHeadersOnly[o];
          if (a.type !== kr.HUMAN || Avt(a.bubbleId) || Avt(a.serverBubbleId) || s?.has(a.bubbleId) === !0) continue;
          const c = n.conversationMap[a.bubbleId];
          if (!(c !== void 0 && (Avt(c.bubbleId) || Avt(c.serverBubbleId)))) return a.bubbleId;
        }
      });
    if (r) return n.conversationMap[r];
  }
  getLastAiBubble(e, t) {
    const n = this.getComposerData(e);
    if (!n) return;
    const i = n.fullConversationHeadersOnly.length,
      r = yr(() => {
        for (let s = n.fullConversationHeadersOnly.length - 1; s >= 0; s--) if (n.fullConversationHeadersOnly[s].type === kr.AI) {
          if (t?.skipSummarization && n.conversationMap[n.fullConversationHeadersOnly[s].bubbleId]?.capabilityType === fs.SUMMARIZATION) continue;
          return n.fullConversationHeadersOnly[s].bubbleId;
        }
      });
    if (r) return n.conversationMap[r];
  }
  getLastHumanBubbleId(e, t) {
    if (this.getComposerData(e)) return this.getLastHumanBubble(e, t)?.bubbleId;
  }
  getLastAiBubbleId(e) {
    if (this.getComposerData(e)) return this.getLastAiBubble(e)?.bubbleId;
  }
  getLastBubble(e) {
    const t = this.getComposerData(e);
    if (!t) return;
    const n = this.getLastBubbleId(e);
    if (n) return t.conversationMap[n];
  }
  getLastBubbleId(e) {
    const t = this.getComposerData(e);
    if (t && t.fullConversationHeadersOnly.length !== 0) return t.fullConversationHeadersOnly[t.fullConversationHeadersOnly.length - 1].bubbleId;
  }
  getLastBubbleWhere(e, t) {
    const n = this.getComposerData(e);
    if (!n) return;
    const i = n.fullConversationHeadersOnly.length,
      r = yr(() => [...this.getLoadedConversation(e)].reverse().find(a => t(a))?.bubbleId);
    if (r) return n.conversationMap[r];
  }
  getLastAiBubbles(e, t) {
    const n = this.getComposerData(e);
    if (!n) return [];
    if (t?.humanBubbleId) {
      const i = this.getComposerBubbleIndex(e, t.humanBubbleId);
      if (i === -1) return [];
      let r = i;
      for (; r > 0 && n.fullConversationHeadersOnly[r - 1].type === kr.HUMAN;) r--;
      let s = r - 1;
      for (; s >= 0 && n.fullConversationHeadersOnly[s].type === kr.AI;) s--;
      const o = s < 0 ? 0 : s + 1;
      return n.fullConversationHeadersOnly.slice(o, r).map(a => n.conversationMap[a.bubbleId]).filter(Pl);
    } else {
      const i = this.getLastHumanBubbleId(e);
      if (!i) return [];
      const r = n.fullConversationHeadersOnly.findIndex(s => s.bubbleId === i);
      return n.fullConversationHeadersOnly.slice(r + 1).map(s => n.conversationMap[s.bubbleId]).filter(Pl);
    }
  }
  getNextAiBubbles(e, t) {
    const n = this.getComposerData(e);
    if (!n) return [];
    const i = this.getComposerBubbleIndex(e, t.humanBubbleId);
    if (i === -1) return [];
    let r = i;
    for (; r + 1 < n.fullConversationHeadersOnly.length && n.fullConversationHeadersOnly[r + 1].type === kr.HUMAN;) r++;
    const s = r + 1;
    if (s >= n.fullConversationHeadersOnly.length) return [];
    let o = s;
    for (; o < n.fullConversationHeadersOnly.length && n.fullConversationHeadersOnly[o].type === kr.AI;) o++;
    return n.fullConversationHeadersOnly.slice(s, o).map(a => n.conversationMap[a.bubbleId]).filter(Pl);
  }
  selectLastHumanBubbleAboveInput(e) {
    const t = this.getComposerData(e);
    if (!t) return !1;
    for (let n = t.fullConversationHeadersOnly.length - 1; n >= 0; n--) {
      const i = t.fullConversationHeadersOnly[n];
      if (i.type === kr.HUMAN) return this.updateComposerData(e, {
        selectedBubbleId: i.bubbleId
      }), iVt({
        composerId: t.composerId,
        bubbleId: i.bubbleId
      }), !0;
    }
    return !1;
  }
  getDebugInfo() {
    return {
      allComposersData: this.allComposersData,
      selectedComposerId: this.selectedComposerId,
      selectedComposerIds: this.selectedComposerIds,
      lastFocusedComposerIds: this.getLastFocusedComposerIds()
    };
  }
  getLoadedComposers() {
    return xl(this.loadedComposers.ids);
  }
  getLastFocusedComposerIds() {
    return [...this.allComposersData.lastFocusedComposerIds];
  }
  async getConversationFromBubble(e, t, n) {
    const i = this.getComposerData(e);
    if (!i) return [];
    const r = e.composerId,
      s = this.getComposerBubbleIndex(e, t);
    if (s === -1) return [];
    const o = i.fullConversationHeadersOnly.slice(s),
      a = new Map();
    for (const u of o) {
      const h = i.conversationMap[u.bubbleId];
      h && a.set(u.bubbleId, h);
    }
    const c = o.filter(u => !a.has(u.bubbleId)).map(u => u.bubbleId);
    if (c.length > 0) {
      const u = await this._composerMessageStorageService.retrieveMessagesBatch(r, c, n);
      for (const h of u.values()) h && a.set(h.bubbleId, h);
    }
    const l = [];
    for (const u of o) {
      const h = a.get(u.bubbleId);
      h && l.push(h);
    }
    return l;
  }
  async loadConversationFromBubble(e, t, n) {
    var i = [];
    try {
      const o = kj(i, Zz(n, "ComposerDataService.loadConversationFromBubble")),
        a = await this.getConversationFromBubble(e, t, n),
        c = a.filter(l => !this.getComposerBubble(e, l.bubbleId));
      return c.length > 0 && this._loadPersistedMessagesIntoConversationMap(e, c.map(l => [l.bubbleId, l])), a;
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      wj(i, r, s);
    }
  }
  _loadPersistedMessagesIntoConversationMap(e, t) {
    const n = t.filter(([s]) => this.getComposerBubbleIndex(e, s) !== -1);
    if (n.length === 0) return;
    const i = this.getComposerData(e);
    bh(() => {
      this.composerDataHandleManager.updateWithoutMarkingDirty(e.composerId, "conversationMap", VBt(s => {
        for (const [o, a] of n) s[o] = a;
      }));
      for (const [s, o] of n) {
        const a = this.getComposerBubbleIndex(e, s);
        this._refreshHeaderGroupingForBubble(e, s, (l, u) => {
          if (u.kind === "replace-header") {
            this.composerDataHandleManager.updateWithoutMarkingDirty(e.composerId, "fullConversationHeadersOnly", OG(l, u.header));
            return;
          }
          this.composerDataHandleManager.updateWithoutMarkingDirty(e.composerId, "fullConversationHeadersOnly", l, "contentHeightHint", u.value);
        }, a);
        const c = a !== -1 ? i?.fullConversationHeadersOnly[a] : void 0;
        if (c !== void 0 && a !== -1) {
          const l = c.createdAt ?? o.createdAt,
            u = c.timingInfo ?? o.timingInfo;
          (c.createdAt !== l || c.timingInfo !== u || c.startedAtMs !== o.startedAtMs || c.completedAtMs !== o.completedAtMs) && this.composerDataHandleManager.updateWithoutMarkingDirty(e.composerId, "fullConversationHeadersOnly", OG(a, {
            ...xl(c),
            createdAt: l,
            timingInfo: u,
            startedAtMs: o.startedAtMs,
            completedAtMs: o.completedAtMs
          }));
        }
      }
    });
    const r = t.filter(([, s]) => this._isUnmigratedLegacyTaskV2Message(s)).map(([s]) => s);
    r.length > 0 && this.migrateLegacyInlineTaskV2Subagents(e, r).catch(s => {
      this._logService.error("[composer] legacy TASK_V2 subagent migration failed", s);
    });
  }
  async loadBubblesByIds(e, t, n) {
    var i = [];
    try {
      const o = kj(i, Zz(n, "ComposerDataService.loadBubblesByIds")),
        a = this.getComposerData(e);
      if (!a || t.length === 0) return;
      const c = t.filter(u => {
        const h = a.conversationMap[u];
        return h === void 0 || h.isPlaceholder === !0;
      });
      if (c.length === 0) return;
      const l = await this._composerMessageStorageService.retrieveMessagesBatch(e.composerId, c, n);
      l.size > 0 && this._loadPersistedMessagesIntoConversationMap(e, Array.from(l.entries()));
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      wj(i, r, s);
    }
  }
  async ensureBubbleBodies(e, t, n) {
    const i = [...new Set(t)];
    if (i.length === 0) return;
    let r = this._ensureBubbleBodiesQueueByComposerId.get(e.composerId);
    r || (r = new qre(), this._ensureBubbleBodiesQueueByComposerId.set(e.composerId, r));
    const s = r;
    return s.queue(() => this._ensureBubbleBodiesNow(e, i, n)).finally(() => {
      s.size === 0 && this._ensureBubbleBodiesQueueByComposerId.get(e.composerId) === s && (this._ensureBubbleBodiesQueueByComposerId.delete(e.composerId), s.dispose());
    });
  }
  async _ensureBubbleBodiesNow(e, t, n) {
    var i = [];
    try {
      const o = kj(i, Zz(n, "ComposerDataService.ensureBubbleBodies"));
      if (!this.getComposerData(e)) return;
      await this.loadBubblesByIds(e, [...t], n);
      const c = this.getComposerData(e),
        l = c?.onPlaceholderDisplayed;
      if (!c || !l) return;
      const u = t.filter(f => {
        const v = c.conversationMap[f];
        return v === void 0 || v.isPlaceholder === !0;
      });
      if (u.length === 0) return;
      const h = async f => {
          await Promise.all(f.map(v => {
            const b = this.getComposerData(e);
            if (!b) return;
            const y = b.conversationMap[v];
            if (!(y !== void 0 && y.isPlaceholder !== !0)) return l(v);
          }));
        },
        p = [u.slice(0, oSm)];
      for (let f = oSm; f < u.length; f += aSm) p.push(u.slice(f, f + aSm));
      let g;
      for (const f of p) try {
        await h(f);
      } catch (v) {
        g ??= v;
      }
      if (g !== void 0) throw g;
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      wj(i, r, s);
    }
  }
  async peekBubblesByIds(e, t) {
    const n = this.getComposerData(e);
    return n ? dSm(this._composerMessageStorageService, e.composerId, n.conversationMap, t) : new Map();
  }
  releaseHeaderGroupingPreviewStrings(e) {
    if (this._store.isDisposed) return;
    const t = this.getComposerData(e);
    if (!t) {
      this._cancelDeferredHeaderGroupingPreviewRelease(e.composerId);
      return;
    }
    if ((t.generatingBubbleIds?.length ?? 0) > 0) {
      this._scheduleDeferredHeaderGroupingPreviewRelease(e);
      return;
    }
    this._cancelDeferredHeaderGroupingPreviewRelease(e.composerId);
    const n = t.fullConversationHeadersOnly;
    let i = !1;
    const r = n.map(o => {
      if (!Cmo(o.grouping)) return o;
      i = !0;
      const a = o.grouping;
      return {
        ...xl(o),
        grouping: a === void 0 ? void 0 : kXd(a)
      };
    });
    if (!i) return;
    const s = e.composerId;
    this._headerPreviewReleaseEpochByComposerId.set(s, (this._headerPreviewReleaseEpochByComposerId.get(s) ?? 0) + 1), this.composerDataHandleManager.updateWithoutMarkingDirty(s, "fullConversationHeadersOnly", r);
  }
  _scheduleDeferredHeaderGroupingPreviewRelease(e) {
    if (this._store.isDisposed) return;
    const t = e.composerId;
    this._deferredHeaderPreviewReleaseDisposables.has(t) || kD(n => {
      this._deferredHeaderPreviewReleaseDisposables.set(t, en(n)), sn(() => {
        const i = this.getComposerDataIfLoadedReactive(t);
        if (!i) {
          yr(() => this._cancelDeferredHeaderGroupingPreviewRelease(t));
          return;
        }
        (i.generatingBubbleIds?.length ?? 0) > 0 || yr(() => {
          this._cancelDeferredHeaderGroupingPreviewRelease(t);
          const r = this.getHandleIfLoaded(t);
          r && this.releaseHeaderGroupingPreviewStrings(r);
        });
      });
    });
  }
  _cancelDeferredHeaderGroupingPreviewRelease(e) {
    this._deferredHeaderPreviewReleaseDisposables.has(e) && this._deferredHeaderPreviewReleaseDisposables.deleteAndDispose(e);
  }
  async backfillHeaderMetadataFromStorage(e, t) {
    if (!this.getComposerData(e)) throw new Ml();
    if (t.length === 0) return;
    const n = e.composerId,
      i = this._headerPreviewReleaseEpochByComposerId.get(n) ?? 0,
      r = () => (this._headerPreviewReleaseEpochByComposerId.get(n) ?? 0) !== i,
      s = [];
    for (let a = 0; a < t.length; a += cSm) {
      const c = t.slice(a, a + cSm),
        l = await this.peekBubblesByIds(e, c);
      if (r() || !this.getComposerData(e)) throw new Ml();
      for (const [u, h] of l) s.push({
        bubbleId: u,
        persistedMessage: h
      });
    }
    const o = this.getComposerData(e);
    if (!o || r()) throw new Ml();
    bh(() => {
      for (const {
        bubbleId: a,
        persistedMessage: c
      } of s) {
        const l = this.getComposerBubbleIndex(e, a);
        if (l === -1) continue;
        const u = o.conversationMap[a],
          h = u !== void 0 && u.isPlaceholder !== !0 ? u : c;
        this._refreshHeaderMetadataFromBubble(e, a, h, (p, g) => {
          if (g.kind === "replace-header") {
            e.setData("fullConversationHeadersOnly", OG(p, g.header));
            return;
          }
          e.setData("fullConversationHeadersOnly", p, "contentHeightHint", g.value);
        }, l);
      }
    });
  }
  updateCodeBlockLastAppliedAt(e, t, n) {
    if (!this.getComposerData(e)) return;
    const r = t.toString();
    this.updateComposerDataSetStore(e, s => s("codeBlockData", r, n, "lastAppliedAt", Date.now()));
  }
  getRootComposerId(e) {
    return this._getRootComposerIdRecursive(e, new Set(), 0);
  }
  _getRootComposerIdRecursive(e, t, n) {
    if (n > 10) return this._composerLogService.warn("[ComposerDataService] Maximum subagent hierarchy depth exceeded, returning current composer ID"), e;
    if (t.has(e)) return this._composerLogService.warn("[ComposerDataService] Circular reference detected in subagent hierarchy, returning current composer ID"), e;
    t.add(e);
    const i = this.getHandleIfLoaded(e),
      r = i ? this.getComposerData(i) : void 0;
    return r?.subagentInfo?.parentComposerId ? this._getRootComposerIdRecursive(r.subagentInfo.parentComposerId, t, n + 1) : e;
  }
  anyComposerHasMessages() {
    return this.allComposersData.allComposers.some(e => e.lastUpdatedAt !== void 0 && e.lastUpdatedAt > e.createdAt);
  }
  isCompatibleScheme(e) {
    return [ft.file, ft.vscodeRemote, ft.vscodeNotebook, ft.vscodeTerminal, ft.git].includes(e);
  }
  async manuallyPersistComposer(e, t) {
    var n = [];
    try {
      const s = kj(n, Zz(t, "ComposerDataService.manuallyPersistComposer"));
      try {
        const o = this.getHandleIfLoaded(e);
        if (o) {
          const a = this.composerDataHandleManager.getTrackedDirtyMessageIds(e);
          await this.composerDataHandleManager.persistLoadedComposer(o.data, a, s.spanContext(), {
            trigger: "manual"
          });
        }
      } catch (o) {
        s.setError(o instanceof Error ? o : String(o)), this._composerLogService.error("[composer] error manually persisting composer data", o);
      }
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      wj(n, i, r);
    }
  }
  async manuallyPersistComposerOrThrow(e, t) {
    var n = [];
    try {
      const s = kj(n, Zz(t, "ComposerDataService.manuallyPersistComposerOrThrow"));
      try {
        const o = this.getHandleIfLoaded(e);
        if (!o) throw new Error(`[composer] No loaded composer found to persist: ${e}`);
        const a = this.composerDataHandleManager.getTrackedDirtyMessageIds(e);
        await this.composerDataHandleManager.persistLoadedComposer(o.data, a, s.spanContext(), {
          throwOnRootFailure: !0,
          trigger: "manual"
        });
      } catch (o) {
        throw s.setError(o instanceof Error ? o : String(o)), o;
      }
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      wj(n, i, r);
    }
  }
  _rebuildPlanReferencesIndexFromHeaders() {
    this._planReferencesIndex.clear();
    for (const e of this.allComposersData.allComposers) e.referencedPlans && this._updatePlanReferencesIndex(e.composerId, e.referencedPlans);
  }
  _updatePlanReferencesIndex(e, t) {
    for (const [n, i] of this._planReferencesIndex.entries()) i.delete(e), i.size === 0 && this._planReferencesIndex.delete(n);
    for (const n of t) if (n.type === "composer") {
      const i = n.composerId;
      this._planReferencesIndex.has(i) || this._planReferencesIndex.set(i, new Set()), this._planReferencesIndex.get(i).add(e);
    } else if (n.type === "file" && n.composerId) {
      const i = n.composerId;
      this._planReferencesIndex.has(i) || this._planReferencesIndex.set(i, new Set()), this._planReferencesIndex.get(i).add(e);
    }
  }
  async _deleteLegacyRowHeights() {
    try {
      const e = await this._storageService.cursorDiskKVGetPrefixKeys(vRt._LEGACY_ROW_HEIGHT_KV_PREFIX);
      e.length > 0 && (await this._storageService.cursorDiskKVSetBatch(e.map(t => [t, void 0])));
    } catch {}
  }
  isWorktreeComposer(e) {
    if (!e) return !1;
    const t = this.getHandleIfLoaded(e);
    return !!(t ? this.getComposerData(t) : void 0)?.gitWorktree?.worktreePath;
  }