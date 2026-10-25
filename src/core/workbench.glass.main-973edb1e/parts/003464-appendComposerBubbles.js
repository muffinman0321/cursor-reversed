async appendComposerBubbles(t, e, n) {
    var i = [];
    try {
      const o = $ee(i, Rre(n, "ComposerDataService.appendComposerBubbles")),
        a = ws(() => this.getComposerData(t));
      if (!a) return;
      const l = (() => {
          const p = Jc(a.fullConversationHeadersOnly);
          if (e.length === 1) {
            const [g] = e;
            return p.at(-1)?.bubbleId === g.bubbleId || p.some(b => b.bubbleId === g.bubbleId) ? [] : e;
          }
          const f = new Set(p.map(g => g.bubbleId));
          return e.filter(g => !f.has(g.bubbleId));
        })(),
        c = l.some(p => p.type === qr.HUMAN),
        u = c ? a.fullConversationHeadersOnly.length : (() => {
          const p = Jc(a.fullConversationHeadersOnly),
            f = hel(a.queueItems ?? []);
          for (let g = p.length - 1; g >= 0; g--) {
            const _ = p[g];
            if (_.type !== qr.HUMAN) break;
            if (Jc(a.conversationMap[_.bubbleId])?.isOptimistic === !0) f.add(_.bubbleId);else if (!f.has(_.bubbleId)) break;
          }
          return _ef({
            headers: p.map(g => ({
              bubbleId: g.bubbleId,
              isHuman: g.type === qr.HUMAN
            })),
            unconfirmedSteerMessageIds: f
          });
        })();
      this.updateComposerDataSetStore(t, p => {
        Am(() => {
          for (const f of e) p("conversationMap", f.bubbleId, f);
          if (l.length > 0 && u < a.fullConversationHeadersOnly.length) p("fullConversationHeadersOnly", f => [...f.slice(0, u), ...l.map(g => _R(g)), ...f.slice(u)]);else {
            let f = a.fullConversationHeadersOnly.length;
            for (const g of l) p("fullConversationHeadersOnly", f, _R(g)), f++;
          }
          c && a.hasPendingPlan === !0 && p("hasPendingPlan", !1);
        });
      });
      const d = t.composerId;
      let h = e;
      if (a.createdFromBackgroundAgent?.shouldStreamMessages) if (a.createdFromBackgroundAgent.bcId === xPe) h = [];else {
        const p = a.agentSessionId !== void 0 ? a.createdFromBackgroundAgent.kickoffMessageId : void 0;
        p !== void 0 ? h = e.filter(f => f.serverBubbleId !== void 0 && f.serverBubbleId.length > 0 ? !0 : f.bubbleId === p) : h = e.filter(f => f.serverBubbleId !== void 0 && f.serverBubbleId.length > 0 || eTi(f));
      }
      h.length > 0 && (await Promise.all(h.map(p => this._composerMessageStorageService.storeMessage(d, p, n, {
        suppressPersistEvent: !0
      }))), await this.composerDataHandleManager.persistLoadedComposer(t.data, new Set(), void 0, {
        trigger: "bubble_commit"
      }));
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      Hee(i, r, s);
    }
  }
  async insertComposerBubblesAtIndex(t, e, n, i) {
    var r = [];
    try {
      const a = $ee(r, Rre(i, "ComposerDataService.insertComposerBubblesAtIndex"));
      this.updateComposerDataSetStore(t, l => l("fullConversationHeadersOnly", c => {
        const u = Math.max(0, Math.min(n, c.length)),
          d = c.slice(0, u),
          h = c.slice(u);
        return [...d, ...e.map(p => _R(p)), ...h];
      })), this.updateComposerDataSetStore(t, l => {
        for (const c of e) l("conversationMap", c.bubbleId, c);
      }), await Promise.all(e.map(l => this._composerMessageStorageService.storeMessage(t.composerId, l, i, {
        suppressPersistEvent: !0
      }))), e.length > 0 && (await this.composerDataHandleManager.persistLoadedComposer(t.data, new Set(), void 0, {
        trigger: "bubble_commit"
      }));
    } catch (a) {
      var s = a,
        o = !0;
    } finally {
      Hee(r, s, o);
    }
  }
  getComposerBubbleIndex(t, e) {
    const n = this.getComposerData(t);
    return n ? ws(() => {
      const i = n.fullConversationHeadersOnly,
        r = t.composerId;
      let s = this._bubbleIndexCacheByComposerId.get(r);
      const o = s?.get(e);
      if (o !== void 0 && i[o]?.bubbleId === e) return o;
      s = new Map();
      for (let l = 0; l < i.length; l++) {
        const c = i[l].bubbleId;
        s.has(c) || s.set(c, l);
      }
      this._bubbleIndexCacheByComposerId.set(r, s);
      const a = s.get(e);
      return a === void 0 ? -1 : a;
    }) : -1;
  }
  getComposerBubble(t, e) {
    const n = this.getComposerData(t);
    return n ? ws(() => n.conversationMap)[e] : void 0;
  }
  getLoadedBubbleCount(t) {
    const e = this.getComposerData(t);
    return e ? this.loadedComposers.getDataVersion(t.composerId) !== void 0 ? this.loadedComposers.getLoadedBubbleCount(t.composerId) : Reflect.ownKeys(e.conversationMap).filter(n => typeof n == "string").length : 0;
  }
  _reportComposerRetentionMetrics() {
    const t = this.getComposerRetentionSnapshot(),
      e = RDf(t);
    this._reportComposerRetentionMetric("composer.loaded_composers", e.loadedComposerCount), this._reportComposerRetentionMetric("composer.retention.generating_composers", e.generatingComposerCount), this._reportComposerRetentionMetric("composer.loaded_bubbles_total", e.residentBubbleTotal), this._reportComposerRetentionMetric("composer.retention.max_resident_bubbles", e.maxResidentBubbles), this._reportComposerRetentionMetric("composer.retention.resident_text_length_total", e.residentTextLengthTotal), this._reportComposerRetentionMetric("composer.retention.zombie_composers", e.zombieComposerCount), this._reportComposerRetentionMetric("composer.retention.zombie_bubbles_total", e.zombieBubbleTotal), this._reportComposerRetentionMetric("composer.retention.oldest_loaded_age_ms", e.oldestLoadedAgeMs), this._reportComposerRetentionMetric("composer.retention.subagent_composers", e.subagentComposerCount), this._reportComposerRetentionMetric("composer.retention.subagent_bubbles_total", e.subagentBubbleTotal), this._reportComposerRetentionMetric("composer.retention.background_bubbles_total", e.backgroundBubbleTotal);
    const n = e.zombieComposerIds.filter(i => this._previousTickZombieComposerIds.has(i));
    this._previousTickZombieComposerIds = new Set(e.zombieComposerIds);
    for (const i of n) {
      if (this._sentryReportedZombieComposerIds.has(i)) continue;
      const r = t.find(o => o.composerId === i);
      if (!ts0(r, $Ab)) continue;
      this._sentryReportedZombieComposerIds.add(i);
      const s = new Error(`[composer] Retention invariant violation: composer ${i} has no live handle (state=${r?.handleState}) but stayed in loadedComposers across two retention ticks (residentBubbleCount=${r?.residentBubbleCount}, loadedAgeMs=${r?.loadedAgeMs})`);
      mv(s, {
        tags: {
          client_error_type: "composer_retention_zombie",
          handle_state: r?.handleState ?? "unknown"
        }
      });
    }
  }
  _reportComposerRetentionMetric(t, e) {
    this._clientNumericMetricsService.report(t, e), this._metricsService.distribution({
      stat: t,
      value: e
    });
  }
  _isComposerRetained(t) {
    return this._transcriptVisibilityService.isTranscriptVisible(t) || this.selectedComposerIds.includes(t) || this._isComposerBusy(t);
  }
  _composerDataIsBusy(t) {
    return t === void 0 ? !1 : t.status === "generating" || (t.generatingBubbleIds?.length ?? 0) > 0 ? !0 : Object.values(t.codeBlockData ?? {}).some(e => Object.values(e ?? {}).some(n => n.status === "applying" && !n.isNotApplied));
  }
  _isComposerBusy(t) {
    return ws(() => this._composerDataIsBusy(Jc(this.loadedComposers.byId)[t]));
  }
  _resolveHiddenBubbleEviction() {
    const t = this._experimentService.getDynamicConfigParam(HAb, "enabled", {
        disableExposureLog: !0
      }),
      e = this._experimentService.getDynamicConfigParam(HAb, "keep_recent_hidden", {
        disableExposureLog: !0
      });
    return {
      enabled: t === !0,
      keepRecent: typeof e == "number" && Number.isFinite(e) ? Math.max(0, Math.round(e)) : 1
    };
  }
  _onTranscriptHidden(t) {
    const {
      enabled: e,
      keepRecent: n
    } = this._resolveHiddenBubbleEviction();
    if (!e || this._isComposerRetained(t)) return;
    const i = rs0(this._recentlyHiddenComposerIds, t, n);
    this._recentlyHiddenComposerIds = i.nextRecent;
    for (const r of i.evict) this._evictComposerBubbles(r);
  }
  _evictComposerBubbles(t) {
    if (this._store.isDisposed || this._isComposerRetained(t)) return;
    const e = this.composerDataHandleManager.getHandleIfLoaded(t);
    if (e === void 0) return;
    const n = ws(() => Object.keys(Jc(this.loadedComposers.byId)[t]?.conversationMap ?? {}));
    n.length !== 0 && (this.unloadBubblesByIds(e, n), this.releaseHeaderGroupingPreviewStrings(e));
  }
  _onComposerPersisted(t) {
    this._resolveHiddenBubbleEviction().enabled && (this._recentlyHiddenComposerIds.includes(t) || this._pendingPersistEvictions.set(t, $l(() => {
      this._pendingPersistEvictions.deleteAndDispose(t), this._evictComposerBubbles(t);
    })));
  }
  getComposerBubbleUntracked(t, e) {
    return ws(() => {
      const n = this.getComposerData(t);
      if (n) return n.conversationMap[e];
    });
  }
  _refreshHeaderGroupingForBubble(t, e, n, i) {
    const r = this.getComposerData(t);
    if (!r) return;
    const s = r.conversationMap[e];
    if (!s) return;
    const o = r.fullConversationHeadersOnly;
    let a = i ?? -1;
    if (i === void 0) {
      for (let l = o.length - 1; l >= 0; l--) if (o[l].bubbleId === e) {
        a = l;
        break;
      }
    }
    a !== -1 && this._refreshHeaderMetadataFromBubble(t, e, s, n, a);
  }
  _refreshHeaderMetadataFromBubble(t, e, n, i, r) {
    const s = this.getComposerData(t);
    if (!s) return;
    const o = s.fullConversationHeadersOnly[r];
    if (o?.bubbleId !== e) return;
    const a = o.grouping,
      l = s.generatingBubbleIds?.includes(e) === !0,
      c = (n.text ?? "").length,
      u = Nts(n);
    l && a?.isRenderable === !0 && u.isRenderable === !1 && (u.isRenderable = !0), !(l && a !== void 0 && o.type !== qr.HUMAN && BrI(Jc(a), u)) && !ZCi(a, u) && i(r, {
      kind: "replace-header",
      header: {
        ...Jc(o),
        grouping: u
      }
    });
    const h = this._hintRecomputeLenByBubble.get(e),
      p = h !== void 0,
      f = n.toolFormerData?.tool === St.TODO_WRITE,
      _ = Math.max(400, (h ?? 0) >> 1);
    if (f || !p || !l || c - h >= _) {
      const y = DQa(n);
      y > 0 && y !== o.contentHeightHint && i(r, {
        kind: "content-height-hint",
        value: y
      }), l ? this._hintRecomputeLenByBubble.set(e, c) : this._hintRecomputeLenByBubble.delete(e);
    }
  }
  _refreshHeaderScalarFieldsForBubble(t, e, n, i, r) {
    const s = this.getComposerData(t);
    if (!s) return;
    const o = s.fullConversationHeadersOnly;
    let a = r ?? -1;
    if (r === void 0) {
      for (let u = o.length - 1; u >= 0; u--) if (o[u].bubbleId === e) {
        a = u;
        break;
      }
    }
    if (a === -1) return;
    const l = o[a],
      c = Jc(n.timingInfo);
    n.serverBubbleId === l.serverBubbleId && n.isDisplayOnly === l.isDisplayOnly && n.createdAt === l.createdAt && c === Jc(l.timingInfo) && n.startedAtMs === l.startedAtMs && n.completedAtMs === l.completedAtMs || i(a, {
      ...Jc(l),
      serverBubbleId: n.serverBubbleId,
      isDisplayOnly: n.isDisplayOnly,
      createdAt: n.createdAt,
      timingInfo: c,
      startedAtMs: n.startedAtMs,
      completedAtMs: n.completedAtMs
    });
  }
  updateComposerBubbleSetStore(t, e, n) {
    const i = this.getComposerBubble(t, e);
    if (i === void 0 || i.isPlaceholder === !0) return;
    const r = this.getComposerBubbleIndex(t, e);
    this.updateComposerDataSetStore(t, s => {
      const o = (...a) => s("conversationMap", e, ...a);
      Am(() => {
        n(o);
        const a = t.data.conversationMap[e];
        a !== void 0 && (this._refreshHeaderGroupingForBubble(t, e, (l, c) => {
          if (c.kind === "replace-header") {
            s("fullConversationHeadersOnly", uJ(l, c.header));
            return;
          }
          s("fullConversationHeadersOnly", l, "contentHeightHint", c.value);
        }, r), this._refreshHeaderScalarFieldsForBubble(t, e, a, (l, c) => {
          s("fullConversationHeadersOnly", uJ(l, c));
        }, r));
      });
    });
  }
  async updateComposerBubbleCheckpoint(t, e, n, i, r) {
    var s = [];
    try {
      const l = $ee(s, Rre(r, "ComposerDataService.updateComposerBubbleCheckpoint"));
      if (!n) return;
      if (i.shouldCommit?.() === !1) throw new Mc();
      const c = t.composerId;
      await this.ensureBubbleBodies(t, [e], r);
      const u = this.getComposerBubble(t, e);
      if (u === void 0 || u.isPlaceholder === !0) return;
      if (i.shouldCommit?.() === !1) throw new Mc();
      const d = await this._composerCheckpointStorageService.storeCheckpoint(c, n),
        h = this.getComposerBubble(t, e);
      if (h === void 0 || h.isPlaceholder === !0) return;
      if (i.shouldCommit?.() === !1) throw new Mc();
      this.updateComposerDataSetStore(t, p => p("conversationMap", e, f => i.isAfterCheckpoint ? {
        ...f,
        afterCheckpointId: d
      } : {
        ...f,
        checkpointId: d
      })), await this.composerDataHandleManager.persistLoadedComposer(t.data, new Set([e]), l.spanContext(), {
        rootUnchanged: !0,
        trigger: "bubble_commit"
      });
    } catch (l) {
      var o = l,
        a = !0;
    } finally {
      Hee(s, o, a);
    }
  }
  updateComposerBubble(t, e, n, i) {
    var r = [];
    try {
      const a = $ee(r, Rre(i, "ComposerDataService.updateComposerBubble")),
        l = this.getComposerBubble(t, e);
      if (l === void 0 || l.isPlaceholder === !0) return;
      const c = this.getComposerBubbleIndex(t, e);
      this.updateComposerDataSetStore(t, u => {
        let d;
        if (u("conversationMap", e, p => (d = {
          ...p,
          ...n
        }, d)), !d) return;
        const h = d;
        Am(() => {
          if (c !== -1) this._refreshHeaderGroupingForBubble(t, e, (p, f) => {
            if (f.kind === "replace-header") {
              u("fullConversationHeadersOnly", uJ(p, f.header));
              return;
            }
            u("fullConversationHeadersOnly", p, "contentHeightHint", f.value);
          }, c), this._refreshHeaderScalarFieldsForBubble(t, e, h, (p, f) => {
            u("fullConversationHeadersOnly", uJ(p, f));
          }, c);else {
            const p = this.getComposerData(t)?.fullConversationHeadersOnly.findIndex(f => f.bubbleId === e) ?? -1;
            p !== -1 && u("fullConversationHeadersOnly", uJ(p, _R(h)));
          }
        });
      });
    } catch (a) {
      var s = a,
        o = !0;
    } finally {
      Hee(r, s, o);
    }
  }
  getLastHumanBubble(t, e) {
    const n = this.getComposerData(t);
    if (!n) return;
    const i = n.fullConversationHeadersOnly.length,
      r = ws(() => {
        const s = e?.skipUnconfirmedSteers === !0 ? hel(n.queueItems ?? []) : void 0;
        for (let o = n.fullConversationHeadersOnly.length - 1; o >= 0; o--) {
          const a = n.fullConversationHeadersOnly[o];
          if (a.type !== qr.HUMAN || N9t(a.bubbleId) || N9t(a.serverBubbleId) || s?.has(a.bubbleId) === !0) continue;
          const l = n.conversationMap[a.bubbleId];
          if (!(l !== void 0 && (N9t(l.bubbleId) || N9t(l.serverBubbleId)))) return a.bubbleId;
        }
      });
    if (r) return n.conversationMap[r];
  }
  getLastAiBubble(t, e) {
    const n = this.getComposerData(t);
    if (!n) return;
    const i = n.fullConversationHeadersOnly.length,
      r = ws(() => {
        for (let s = n.fullConversationHeadersOnly.length - 1; s >= 0; s--) if (n.fullConversationHeadersOnly[s].type === qr.AI) {
          if (e?.skipSummarization && n.conversationMap[n.fullConversationHeadersOnly[s].bubbleId]?.capabilityType === lo.SUMMARIZATION) continue;
          return n.fullConversationHeadersOnly[s].bubbleId;
        }
      });
    if (r) return n.conversationMap[r];
  }
  getLastHumanBubbleId(t, e) {
    if (this.getComposerData(t)) return this.getLastHumanBubble(t, e)?.bubbleId;
  }
  getLastAiBubbleId(t) {
    if (this.getComposerData(t)) return this.getLastAiBubble(t)?.bubbleId;
  }
  getLastBubble(t) {
    const e = this.getComposerData(t);
    if (!e) return;
    const n = this.getLastBubbleId(t);
    if (n) return e.conversationMap[n];
  }
  getLastBubbleId(t) {
    const e = this.getComposerData(t);
    if (e && e.fullConversationHeadersOnly.length !== 0) return e.fullConversationHeadersOnly[e.fullConversationHeadersOnly.length - 1].bubbleId;
  }
  getLastBubbleWhere(t, e) {
    const n = this.getComposerData(t);
    if (!n) return;
    const i = n.fullConversationHeadersOnly.length,
      r = ws(() => [...this.getLoadedConversation(t)].reverse().find(a => e(a))?.bubbleId);
    if (r) return n.conversationMap[r];
  }
  getLastAiBubbles(t, e) {
    const n = this.getComposerData(t);
    if (!n) return [];
    if (e?.humanBubbleId) {
      const i = this.getComposerBubbleIndex(t, e.humanBubbleId);
      if (i === -1) return [];
      let r = i;
      for (; r > 0 && n.fullConversationHeadersOnly[r - 1].type === qr.HUMAN;) r--;
      let s = r - 1;
      for (; s >= 0 && n.fullConversationHeadersOnly[s].type === qr.AI;) s--;
      const o = s < 0 ? 0 : s + 1;
      return n.fullConversationHeadersOnly.slice(o, r).map(a => n.conversationMap[a.bubbleId]).filter(Ym);
    } else {
      const i = this.getLastHumanBubbleId(t);
      if (!i) return [];
      const r = n.fullConversationHeadersOnly.findIndex(s => s.bubbleId === i);
      return n.fullConversationHeadersOnly.slice(r + 1).map(s => n.conversationMap[s.bubbleId]).filter(Ym);
    }
  }
  getNextAiBubbles(t, e) {
    const n = this.getComposerData(t);
    if (!n) return [];
    const i = this.getComposerBubbleIndex(t, e.humanBubbleId);
    if (i === -1) return [];
    let r = i;
    for (; r + 1 < n.fullConversationHeadersOnly.length && n.fullConversationHeadersOnly[r + 1].type === qr.HUMAN;) r++;
    const s = r + 1;
    if (s >= n.fullConversationHeadersOnly.length) return [];
    let o = s;
    for (; o < n.fullConversationHeadersOnly.length && n.fullConversationHeadersOnly[o].type === qr.AI;) o++;
    return n.fullConversationHeadersOnly.slice(s, o).map(a => n.conversationMap[a.bubbleId]).filter(Ym);
  }
  selectLastHumanBubbleAboveInput(t) {
    const e = this.getComposerData(t);
    if (!e) return !1;
    for (let n = e.fullConversationHeadersOnly.length - 1; n >= 0; n--) {
      const i = e.fullConversationHeadersOnly[n];
      if (i.type === qr.HUMAN) return this.updateComposerData(t, {
        selectedBubbleId: i.bubbleId
      }), sxn({
        composerId: e.composerId,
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
    return Jc(this.loadedComposers.ids);
  }
  getLastFocusedComposerIds() {
    return [...this.allComposersData.lastFocusedComposerIds];
  }
  async getConversationFromBubble(t, e, n) {
    const i = this.getComposerData(t);
    if (!i) return [];
    const r = t.composerId,
      s = this.getComposerBubbleIndex(t, e);
    if (s === -1) return [];
    const o = i.fullConversationHeadersOnly.slice(s),
      a = new Map();
    for (const u of o) {
      const d = i.conversationMap[u.bubbleId];
      d && a.set(u.bubbleId, d);
    }
    const l = o.filter(u => !a.has(u.bubbleId)).map(u => u.bubbleId);
    if (l.length > 0) {
      const u = await this._composerMessageStorageService.retrieveMessagesBatch(r, l, n);
      for (const d of u.values()) d && a.set(d.bubbleId, d);
    }
    const c = [];
    for (const u of o) {
      const d = a.get(u.bubbleId);
      d && c.push(d);
    }
    return c;
  }
  async loadConversationFromBubble(t, e, n) {
    var i = [];
    try {
      const o = $ee(i, Rre(n, "ComposerDataService.loadConversationFromBubble")),
        a = await this.getConversationFromBubble(t, e, n),
        l = a.filter(c => !this.getComposerBubble(t, c.bubbleId));
      return l.length > 0 && this._loadPersistedMessagesIntoConversationMap(t, l.map(c => [c.bubbleId, c])), a;
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      Hee(i, r, s);
    }
  }
  _loadPersistedMessagesIntoConversationMap(t, e) {
    const n = e.filter(([s]) => this.getComposerBubbleIndex(t, s) !== -1);
    if (n.length === 0) return;
    const i = this.getComposerData(t);
    Am(() => {
      this.composerDataHandleManager.updateWithoutMarkingDirty(t.composerId, "conversationMap", N_n(s => {
        for (const [o, a] of n) s[o] = a;
      }));
      for (const [s, o] of n) {
        const a = this.getComposerBubbleIndex(t, s);
        this._refreshHeaderGroupingForBubble(t, s, (c, u) => {
          if (u.kind === "replace-header") {
            this.composerDataHandleManager.updateWithoutMarkingDirty(t.composerId, "fullConversationHeadersOnly", uJ(c, u.header));
            return;
          }
          this.composerDataHandleManager.updateWithoutMarkingDirty(t.composerId, "fullConversationHeadersOnly", c, "contentHeightHint", u.value);
        }, a);
        const l = a !== -1 ? i?.fullConversationHeadersOnly[a] : void 0;
        if (l !== void 0 && a !== -1) {
          const c = l.createdAt ?? o.createdAt,
            u = l.timingInfo ?? o.timingInfo;
          (l.createdAt !== c || l.timingInfo !== u || l.startedAtMs !== o.startedAtMs || l.completedAtMs !== o.completedAtMs) && this.composerDataHandleManager.updateWithoutMarkingDirty(t.composerId, "fullConversationHeadersOnly", uJ(a, {
            ...Jc(l),
            createdAt: c,
            timingInfo: u,
            startedAtMs: o.startedAtMs,
            completedAtMs: o.completedAtMs
          }));
        }
      }
    });
    const r = e.filter(([, s]) => this._isUnmigratedLegacyTaskV2Message(s)).map(([s]) => s);
    r.length > 0 && this.migrateLegacyInlineTaskV2Subagents(t, r).catch(s => {
      this._logService.error("[composer] legacy TASK_V2 subagent migration failed", s);
    });
  }
  async loadBubblesByIds(t, e, n) {
    var i = [];
    try {
      const o = $ee(i, Rre(n, "ComposerDataService.loadBubblesByIds")),
        a = this.getComposerData(t);
      if (!a || e.length === 0) return;
      const l = e.filter(u => {
        const d = a.conversationMap[u];
        return d === void 0 || d.isPlaceholder === !0;
      });
      if (l.length === 0) return;
      const c = await this._composerMessageStorageService.retrieveMessagesBatch(t.composerId, l, n);
      c.size > 0 && this._loadPersistedMessagesIntoConversationMap(t, Array.from(c.entries()));
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      Hee(i, r, s);
    }
  }
  async ensureBubbleBodies(t, e, n) {
    const i = [...new Set(e)];
    if (i.length === 0) return;
    let r = this._ensureBubbleBodiesQueueByComposerId.get(t.composerId);
    r || (r = new Rke(), this._ensureBubbleBodiesQueueByComposerId.set(t.composerId, r));
    const s = r;
    return s.queue(() => this._ensureBubbleBodiesNow(t, i, n)).finally(() => {
      s.size === 0 && this._ensureBubbleBodiesQueueByComposerId.get(t.composerId) === s && (this._ensureBubbleBodiesQueueByComposerId.delete(t.composerId), s.dispose());
    });
  }
  async _ensureBubbleBodiesNow(t, e, n) {
    var i = [];
    try {
      const o = $ee(i, Rre(n, "ComposerDataService.ensureBubbleBodies"));
      if (!this.getComposerData(t)) return;
      await this.loadBubblesByIds(t, [...e], n);
      const l = this.getComposerData(t),
        c = l?.onPlaceholderDisplayed;
      if (!l || !c) return;
      const u = e.filter(f => {
        const g = l.conversationMap[f];
        return g === void 0 || g.isPlaceholder === !0;
      });
      if (u.length === 0) return;
      const d = async f => {
          await Promise.all(f.map(g => {
            const _ = this.getComposerData(t);
            if (!_) return;
            const b = _.conversationMap[g];
            if (!(b !== void 0 && b.isPlaceholder !== !0)) return c(g);
          }));
        },
        h = [u.slice(0, BAb)];
      for (let f = BAb; f < u.length; f += UAb) h.push(u.slice(f, f + UAb));
      let p;
      for (const f of h) try {
        await d(f);
      } catch (g) {
        p ??= g;
      }
      if (p !== void 0) throw p;
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      Hee(i, r, s);
    }
  }
  async peekBubblesByIds(t, e) {
    const n = this.getComposerData(t);
    return n ? WAb(this._composerMessageStorageService, t.composerId, n.conversationMap, e) : new Map();
  }
  releaseHeaderGroupingPreviewStrings(t) {
    if (this._store.isDisposed) return;
    const e = this.getComposerData(t);
    if (!e) {
      this._cancelDeferredHeaderGroupingPreviewRelease(t.composerId);
      return;
    }
    if ((e.generatingBubbleIds?.length ?? 0) > 0) {
      this._scheduleDeferredHeaderGroupingPreviewRelease(t);
      return;
    }
    this._cancelDeferredHeaderGroupingPreviewRelease(t.composerId);
    const n = e.fullConversationHeadersOnly;
    let i = !1;
    const r = n.map(o => {
      if (!MQa(o.grouping)) return o;
      i = !0;
      const a = o.grouping;
      return {
        ...Jc(o),
        grouping: a === void 0 ? void 0 : tVm(a)
      };
    });
    if (!i) return;
    const s = t.composerId;
    this._headerPreviewReleaseEpochByComposerId.set(s, (this._headerPreviewReleaseEpochByComposerId.get(s) ?? 0) + 1), this.composerDataHandleManager.updateWithoutMarkingDirty(s, "fullConversationHeadersOnly", r);
  }
  _scheduleDeferredHeaderGroupingPreviewRelease(t) {
    if (this._store.isDisposed) return;
    const e = t.composerId;
    this._deferredHeaderPreviewReleaseDisposables.has(e) || Mx(n => {
      this._deferredHeaderPreviewReleaseDisposables.set(e, On(n)), jn(() => {
        const i = this.getComposerDataIfLoadedReactive(e);
        if (!i) {
          ws(() => this._cancelDeferredHeaderGroupingPreviewRelease(e));
          return;
        }
        (i.generatingBubbleIds?.length ?? 0) > 0 || ws(() => {
          this._cancelDeferredHeaderGroupingPreviewRelease(e);
          const r = this.getHandleIfLoaded(e);
          r && this.releaseHeaderGroupingPreviewStrings(r);
        });
      });
    });
  }
  _cancelDeferredHeaderGroupingPreviewRelease(t) {
    this._deferredHeaderPreviewReleaseDisposables.has(t) && this._deferredHeaderPreviewReleaseDisposables.deleteAndDispose(t);
  }
  async backfillHeaderMetadataFromStorage(t, e) {
    if (!this.getComposerData(t)) throw new Mc();
    if (e.length === 0) return;
    const n = t.composerId,
      i = this._headerPreviewReleaseEpochByComposerId.get(n) ?? 0,
      r = () => (this._headerPreviewReleaseEpochByComposerId.get(n) ?? 0) !== i,
      s = [];
    for (let a = 0; a < e.length; a += jAb) {
      const l = e.slice(a, a + jAb),
        c = await this.peekBubblesByIds(t, l);
      if (r() || !this.getComposerData(t)) throw new Mc();
      for (const [u, d] of c) s.push({
        bubbleId: u,
        persistedMessage: d
      });
    }
    const o = this.getComposerData(t);
    if (!o || r()) throw new Mc();
    Am(() => {
      for (const {
        bubbleId: a,
        persistedMessage: l
      } of s) {
        const c = this.getComposerBubbleIndex(t, a);
        if (c === -1) continue;
        const u = o.conversationMap[a],
          d = u !== void 0 && u.isPlaceholder !== !0 ? u : l;
        this._refreshHeaderMetadataFromBubble(t, a, d, (h, p) => {
          if (p.kind === "replace-header") {
            t.setData("fullConversationHeadersOnly", uJ(h, p.header));
            return;
          }
          t.setData("fullConversationHeadersOnly", h, "contentHeightHint", p.value);
        }, c);
      }
    });
  }
  updateCodeBlockLastAppliedAt(t, e, n) {
    if (!this.getComposerData(t)) return;
    const r = e.toString();
    this.updateComposerDataSetStore(t, s => s("codeBlockData", r, n, "lastAppliedAt", Date.now()));
  }
  getRootComposerId(t) {
    return this._getRootComposerIdRecursive(t, new Set(), 0);
  }
  _getRootComposerIdRecursive(t, e, n) {
    if (n > 10) return this._composerLogService.warn("[ComposerDataService] Maximum subagent hierarchy depth exceeded, returning current composer ID"), t;
    if (e.has(t)) return this._composerLogService.warn("[ComposerDataService] Circular reference detected in subagent hierarchy, returning current composer ID"), t;
    e.add(t);
    const i = this.getHandleIfLoaded(t),
      r = i ? this.getComposerData(i) : void 0;
    return r?.subagentInfo?.parentComposerId ? this._getRootComposerIdRecursive(r.subagentInfo.parentComposerId, e, n + 1) : t;
  }
  anyComposerHasMessages() {
    return this.allComposersData.allComposers.some(t => t.lastUpdatedAt !== void 0 && t.lastUpdatedAt > t.createdAt);
  }
  isCompatibleScheme(t) {
    return [Mt.file, Mt.vscodeRemote, Mt.vscodeNotebook, Mt.vscodeTerminal, Mt.git].includes(t);
  }
  async manuallyPersistComposer(t, e) {
    var n = [];
    try {
      const s = $ee(n, Rre(e, "ComposerDataService.manuallyPersistComposer"));
      try {
        const o = this.getHandleIfLoaded(t);
        if (o) {
          const a = this.composerDataHandleManager.getTrackedDirtyMessageIds(t);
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
      Hee(n, i, r);
    }
  }
  async manuallyPersistComposerOrThrow(t, e) {
    var n = [];
    try {
      const s = $ee(n, Rre(e, "ComposerDataService.manuallyPersistComposerOrThrow"));
      try {
        const o = this.getHandleIfLoaded(t);
        if (!o) throw new Error(`[composer] No loaded composer found to persist: ${t}`);
        const a = this.composerDataHandleManager.getTrackedDirtyMessageIds(t);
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
      Hee(n, i, r);
    }
  }
  _rebuildPlanReferencesIndexFromHeaders() {
    this._planReferencesIndex.clear();
    for (const t of this.allComposersData.allComposers) t.referencedPlans && this._updatePlanReferencesIndex(t.composerId, t.referencedPlans);
  }
  _updatePlanReferencesIndex(t, e) {
    for (const [n, i] of this._planReferencesIndex.entries()) i.delete(t), i.size === 0 && this._planReferencesIndex.delete(n);
    for (const n of e) if (n.type === "composer") {
      const i = n.composerId;
      this._planReferencesIndex.has(i) || this._planReferencesIndex.set(i, new Set()), this._planReferencesIndex.get(i).add(t);
    } else if (n.type === "file" && n.composerId) {
      const i = n.composerId;
      this._planReferencesIndex.has(i) || this._planReferencesIndex.set(i, new Set()), this._planReferencesIndex.get(i).add(t);
    }
  }
  async _deleteLegacyRowHeights() {
    try {
      const t = await this._storageService.cursorDiskKVGetPrefixKeys(Wsn._LEGACY_ROW_HEIGHT_KV_PREFIX);
      t.length > 0 && (await this._storageService.cursorDiskKVSetBatch(t.map(e => [e, void 0])));
    } catch {}
  }
  isWorktreeComposer(t) {
    if (!t) return !1;
    const e = this.getHandleIfLoaded(t);
    return !!(e ? this.getComposerData(e) : void 0)?.gitWorktree?.worktreePath;
  }