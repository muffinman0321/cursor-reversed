var XkS = {
    currentBubbleIds: [],
    editingBubbleIds: [],
    selectedBubbleIds: [],
    findBubbleIds: []
  },
  ZkS = 2,
  QkS = class extends Ee {
    constructor(e, t = {}) {
      super(), this.transcriptSource = e, this.rowsListeners = new Set(), this.contentListeners = new Map(), this.pendingContentNotificationRowIds = new Set(), this.revisionByRowId = new Map(), this.committedHeightByRowId = new Map(), this.committedHeightBandsByEpochId = new Map(), this.computedHeightSeedByRowId = new Map(), this.expansionOverrides = new Map(), this.restoredFolds = new Map(), this.defaultOpenWorkGroupRowIds = new Set(), this.trackedRows = new Map(), this.mountedBubbleSubscriptions = new Map(), this.mountedBubbleIds = [], this.pendingLoadByBubbleId = new Map(), this.lastMountedBubbleIsGenerating = !1, this.lastHeaderIsGenerating = !1, this.hasPublishedSettleForGenerationCycle = !1, this.headerStructurePublishSuppressions = 0, this.lastStructureGeneratingBubbleIds = [], this.contentCacheByRowId = new Map(), this.deferredStructureBubbleIds = new Set(), this.lastMarkdownRowById = new Map(), this.structureRows = [], this.structureRowsById = new Map(), this.structureRowIndexById = new Map(), this.workGroupRowIdsBySourceId = new Map(), this.rederiveRowIds = new Set(), this.descriptorCache = new WeakMap(), this.sawLiveWork = !1, this.retentionPins = XkS, this.hostCards = Bkr, this.latchedRestoreSawGenerating = !1, this.hostRowSignatureByRowId = new Map(), this.heightTailRecorded = new Map(), this.subscribeRows = r => (this.rowsListeners.add(r), () => {
        this.rowsListeners.delete(r);
      }), this.getRowsSnapshot = () => this.snapshot, this.subscribeRowContent = (r, s) => {
        let o = this.contentListeners.get(r);
        return o === void 0 && (o = new Set(), this.contentListeners.set(r, o)), o.add(s), zKy(r), () => {
          const a = this.contentListeners.get(r);
          a !== void 0 && (a.delete(s), a.size === 0 && this.contentListeners.delete(r));
        };
      }, this.getRowContent = r => {
        const s = this.structureRowsById.get(r);
        if (s === void 0 || s.content.kind !== "transcript") return;
        const o = this.revisionByRowId.get(r) ?? 1,
          a = this.contentCacheByRowId.get(r);
        if (a !== void 0 && a.revision === o && (a.bubblesReady || !this.areBubblesReady(s.bubbleIds))) return a.row;
        const c = this.areBubblesReady(s.bubbleIds),
          l = s.content.row.kind === "workGroup" ? this.transcriptSource.getActiveToolBubbleIds().filter(g => s.content.kind === "transcript" && s.content.row.sourceIds.includes(g)) : [],
          h = [...new Set([...s.bubbleIds, ...l])].map(g => this.transcriptSource.getBubbleSnapshot(g));
        let p = t5i(Ukr(s.content.row, Taa(h)));
        if (p.kind === "assistantMarkdown") if (p.entry.markdown.trim().length > 0) this.lastMarkdownRowById.set(r, p);else {
          const g = this.lastMarkdownRowById.get(r);
          g !== void 0 && (p = g);
        }
        return this.contentCacheByRowId.set(r, {
          revision: o,
          row: p,
          bubblesReady: c
        }), p;
      }, this.trackRow = r => {
        const s = this.trackedRows.get(r);
        if (s !== void 0) return s.refCount += 1, this.createUntrackDisposable(r);
        const o = this.structureRowsById.get(r)?.bubbleIds ?? [];
        return this.trackedRows.set(r, {
          refCount: 1,
          bubbleIds: o
        }), this.publishRevisionBatch(new Set([r]), "hydration", void 0, "always", "carry-computed-seed"), this.renewMountedBubbleSubscription(), this.createUntrackDisposable(r);
      }, this.handleMountedBubblesChanged = r => {
        if (this.deferredStructureBubbleIds.has(r)) {
          this.publishStructure("hydration", this.getAffectedRowIdsForBubble(r), {
            reviseContentChanges: !0
          });
          return;
        }
        const s = this.transcriptSource.getHeadersSnapshot().isGenerating,
          o = this.lastMountedBubbleIsGenerating;
        this.lastMountedBubbleIsGenerating = s;
        const a = this.resolveGenerationPublicationCause(o, s, "stream-delta"),
          c = this.getAffectedRowIdsForBubble(r);
        if (a === void 0) {
          this.publishRevisionBatch(c, "hydration", s, "unless-streaming-content");
          return;
        }
        if (a === "stream-settle") {
          this.publishStructure(a, c, {
            reviseContentChanges: !0
          });
          return;
        }
        this.publishRevisionBatch(c, a, s, "unless-streaming-content");
      }, this.flushContentListeners = () => {
        const r = [...this.pendingContentNotificationRowIds];
        this.pendingContentNotificationRowIds.clear();
        for (const s of r) {
          const o = this.contentListeners.get(s);
          if (o !== void 0) for (const a of [...o]) a();
        }
      }, this.flushRowsListeners = () => {
        for (const r of [...this.rowsListeners]) r();
      }, this.sourceId = e.sourceId, this.heightTail = t.heightTail, this.heightTailIdentities = t.heightTail === void 0 ? void 0 : new onS(e), this.presentationInputs = {
        conversationDensity: t.conversationDensity ?? U8t,
        showWorkInProgressHeader: t.showWorkInProgressHeader ?? !1,
        includeEndOfTurnSummary: t.includeEndOfTurnSummary ?? !1,
        showRoutedModelInWorkHeader: t.showRoutedModelInWorkHeader ?? !0,
        hideHumanMessages: t.hideHumanMessages ?? !1,
        useProjectWorkGrouping: t.useProjectWorkGrouping ?? !1,
        useProjectTranscriptPresentation: t.useProjectTranscriptPresentation ?? !1,
        floatSteers: t.floatSteers ?? !1,
        filledHumanBubbles: t.filledHumanBubbles ?? !1
      }, this.planeInputs = t.planeInputs ?? lYy, this.tailStateController = this._register(new KkS(e, () => this.publishStructure("tool-status-change", new Set())));
      const n = this.heightTail,
        i = n?.store.open(n.storage, n.conversationId);
      this.snapshot = yr(() => this.buildStructureSnapshot("hydration", new Set(), !1).snapshot), this.lastMountedBubbleIsGenerating = this.snapshot.isGenerating, this.lastHeaderIsGenerating = this.snapshot.isGenerating, this._register(e.subscribeHeaders(() => {
        this.publishHeaderStructure();
      })), this._register(en(() => {
        for (const r of this.mountedBubbleSubscriptions.values()) r.dispose();
        this.mountedBubbleSubscriptions.clear(), this.trackedRows.clear();
      })), i?.then(() => {
        this._store.isDisposed || n === void 0 || (n.store.hasFolds(n.conversationId) && this.publishStructure("hydration"), this.seedSavedHeights());
      });
    }
    get composerId() {
      return this.transcriptSource.composerId;
    }
    setPresentationInputs(e) {
      if (ewS(this.presentationInputs, e)) return;
      this.presentationInputs = e;
      const t = this.updateHeightTailLayoutKey();
      this.publishStructure("hydration"), t && this.seedSavedHeights();
    }
    get hasHeightTail() {
      return this.heightTail !== void 0;
    }
    setHeightTailLayout(e) {
      this.heightTail !== void 0 && (this.heightTailLayout = e, this.updateHeightTailLayoutKey() && this.seedSavedHeights());
    }
    updateHeightTailLayoutKey() {
      const e = this.heightTailLayout,
        t = this.presentationInputs,
        n = e === void 0 || this.heightTail === void 0 ? void 0 : [e.key, t.conversationDensity, this.heightTail.surface, t.useProjectTranscriptPresentation ? "project" : "", t.hideHumanMessages ? "nohuman" : ""].join("|");
      return n === this.heightTailLayoutKey ? !1 : (this.heightTailLayoutKey = n, !0);
    }
    savedHeightFor(e) {
      const t = this.heightTail,
        n = this.heightTailLayoutKey;
      if (t === void 0 || n === void 0) return;
      const i = t.store.get({
        conversationId: t.conversationId,
        rowId: e.rowId
      });
      if (i === void 0 || i.layout !== n || i.open !== this.isRowExpanded(e.rowId)) return;
      const r = this.heightTailIdentities?.of(e);
      if (!(r === void 0 || r.kind === "keyed" && r.revision !== i.revision)) return i.heightPx;
    }
    seedSavedHeights() {
      if (this.heightTailLayoutKey === void 0) return;
      let e = !1;
      for (const t of this.structureRows) {
        if (this.committedHeightByRowId.has(t.rowId)) continue;
        const n = this.savedHeightFor(t);
        n !== void 0 && (this.committedHeightByRowId.set(t.rowId, n), this.revisionByRowId.set(t.rowId, (this.revisionByRowId.get(t.rowId) ?? 1) + 1), this.rederiveRowIds.add(t.rowId), e = !0);
      }
      e && this.publishDescriptorEstimates();
    }
    recordHeightTail(e, t) {
      const n = this.heightTail,
        i = this.heightTailLayoutKey;
      if (n === void 0 || i === void 0 || (n.store.noteWindow({
        conversationId: n.conversationId,
        rows: e,
        layout: i
      }), this.heightTailLayout?.isWritable() !== !0)) return;
      const r = new Set(this.retentionPins.editingBubbleIds);
      for (const {
        rowId: s,
        heightPx: o
      } of e) {
        const a = this.revisionByRowId.get(s),
          c = this.heightTailRecorded.get(s);
        if (!t.has(s) || a === void 0 || c?.revision === a && c.heightPx === o && c.layoutKey === i && n.store.get({
          conversationId: n.conversationId,
          rowId: s
        }) !== void 0) continue;
        const l = this.structureRowsById.get(s);
        if (l === void 0 || l.bubbleIds.some(p => r.has(p))) continue;
        const u = this.heightTailIdentities?.of(l);
        if (u?.kind !== "keyed") continue;
        this.heightTailRecorded.set(s, {
          revision: a,
          heightPx: o,
          layoutKey: i
        }), n.store.record({
          conversationId: n.conversationId,
          rowId: s,
          height: {
            revision: u.revision,
            layout: i,
            open: this.isRowExpanded(s),
            heightPx: o
          }
        });
        const h = this.expansionOverrides.get(s) ?? this.restoredFolds.get(s);
        h !== void 0 && n.store.fold({
          conversationId: n.conversationId,
          rowId: s
        }) !== h && n.store.setFold({
          conversationId: n.conversationId,
          rowId: s,
          open: h
        });
      }
    }
    setRetentionPins(e) {
      const t = twS(e);
      if (nwS(this.retentionPins, t)) return;
      const n = WOe(this.retentionPins.editingBubbleIds, t.editingBubbleIds) ? void 0 : new Set([...this.retentionPins.editingBubbleIds, ...t.editingBubbleIds]);
      if (this.retentionPins = t, n === void 0) return;
      const i = new Set();
      for (const r of this.structureRows) r.bubbleIds.some(s => n.has(s)) && i.add(r.rowId);
      this.publishRevisionBatch(i, "hydration");
    }
    setComputedHeightEpoch(e) {
      this.setComputedHeightEpochAndSeeds(e, []);
    }
    setComputedHeightSeed(e) {
      return this.setComputedHeightSeeds([e]);
    }
    setComputedHeightEpochAndSeeds(e, t) {
      let n = !1;
      if (this.computedHeightEpochId !== e) {
        const i = this.computedHeightEpochId;
        if (this.computedHeightEpochId = e, this.computedHeightSeedByRowId.size > 0) {
          for (const r of this.computedHeightSeedByRowId.keys()) this.rederiveRowIds.add(r);
          this.computedHeightSeedByRowId.clear(), n = !0;
        }
        n = this.rotateCommittedHeightBand(i, e) || n;
      }
      return n = this.applyComputedHeightSeeds(t) || n, n && this.publishDescriptorEstimates(), n;
    }
    setComputedHeightSeeds(e) {
      const t = this.applyComputedHeightSeeds(e);
      return t && this.publishDescriptorEstimates(), t;
    }
    applyComputedHeightSeeds(e) {
      let t = !1;
      const n = e.length > 1;
      let i;
      const r = s => n ? (i ??= new Map(this.snapshot.rows.map(o => [o.rowId, o.estimatedHeightPx])), i.get(s)) : this.snapshot.rows.find(o => o.rowId === s)?.estimatedHeightPx;
      for (const s of e) {
        const o = this.structureRowsById.get(s.rowId),
          a = this.revisionByRowId.get(s.rowId);
        if (o === void 0 || a !== s.sourceRevision || this.computedHeightEpochId !== s.epochId || !Number.isFinite(s.heightPx) || s.heightPx <= 0) continue;
        const c = {
            ...s,
            heightPx: Math.max(1, Math.round(s.heightPx))
          },
          l = this.computedHeightSeedByRowId.get(s.rowId);
        if (l !== void 0 && iwS(l, c)) continue;
        const u = r(s.rowId),
          h = ktm({
            row: o,
            revision: a,
            committedHeightPx: this.committedHeightByRowId.get(s.rowId),
            computedHeightPx: c.heightPx
          }).estimatedHeightPx,
          p = u === h ? c : {
            ...c,
            sourceRevision: a + 1
          };
        p.sourceRevision !== a && this.revisionByRowId.set(s.rowId, p.sourceRevision), this.rederiveRowIds.add(s.rowId), this.computedHeightSeedByRowId.set(s.rowId, p), t = !0;
      }
      return t;
    }
    resolveRestoredFromBubbleId(e) {
      const t = this.planeInputs.restoredFromBubbleId;
      if (t !== void 0) return this.latchedRestoredFromBubbleId = t, this.latchedRestoreSawGenerating = e, t;
      if (this.latchedRestoredFromBubbleId === void 0) return;
      if (e) return this.latchedRestoreSawGenerating = !0, this.latchedRestoredFromBubbleId;
      const n = this.latchedRestoreSawGenerating,
        i = this.planeInputs.hasUndoableCheckout === !0;
      if (n || i) {
        this.latchedRestoredFromBubbleId = void 0, this.latchedRestoreSawGenerating = !1;
        return;
      }
      return this.latchedRestoredFromBubbleId;
    }
    setPlaneInputs(e) {
      if (waa(this.planeInputs, e)) return;
      const t = this.planeInputs.hasRunningSubagentsInLastTurn !== e.hasRunningSubagentsInLastTurn || this.planeInputs.restoredFromBubbleId !== e.restoredFromBubbleId || this.planeInputs.hasUndoableCheckout !== e.hasUndoableCheckout || this.planeInputs.omitStartAnchoredCloudStatus !== e.omitStartAnchoredCloudStatus || !pYy(this.planeInputs.runningTaskByBubbleId, e.runningTaskByBubbleId) || !Caa(this.planeInputs.taskCompletedAtMsByBubbleId, e.taskCompletedAtMsByBubbleId),
        n = !t && waa({
          ...this.planeInputs,
          terminalSpacerHeightPx: e.terminalSpacerHeightPx
        }, e),
        i = !t && !n && waa({
          ...this.planeInputs,
          runningTaskByBubbleId: e.runningTaskByBubbleId
        }, e);
      this.planeInputs = e, !(n && this.applyTerminalSpacerHeight(e.terminalSpacerHeightPx)) && (i && this.applyRunningTaskStatus(e.runningTaskByBubbleId) || this.publishStructure("hydration", t ? void 0 : new Set(), {
        preserveStreamSettleWhenTranscriptUnchanged: !0
      }));
    }
    setHostCards(e) {
      hYy(this.hostCards, e) || (this.hostCards = e, this.publishStructure("hydration", new Set(), {
        preserveStreamSettleWhenTranscriptUnchanged: !0
      }));
    }
    resolveLiveTurnCause(e) {
      if (e !== "hydration") return e;
      const t = this.transcriptSource.getHeadersSnapshot(),
        n = t.headers[t.headers.length - 1];
      return t.isGenerating && n !== void 0 && n.type !== kr.HUMAN ? "stream-delta" : "hydration";
    }
    applyTerminalSpacerHeight(e) {
      if (e === void 0) return !1;
      const t = this.structureRows[this.structureRows.length - 1];
      if (t === void 0 || t.content.kind !== "fixed-geometry") return !1;
      const n = Math.max(0, Math.round(e));
      if (t.content.heightPx === n) return !0;
      const i = {
        ...t,
        estimatedHeightPx: n,
        content: {
          kind: "fixed-geometry",
          heightPx: n
        }
      };
      return yr(() => {
        this.structureRows = [...this.structureRows.slice(0, -1), i], this.structureRowsById.set(i.rowId, i);
        const r = gtm(i);
        r !== void 0 && this.hostRowSignatureByRowId.set(i.rowId, r), this.publishRevisionBatch(new Set([i.rowId]), this.snapshot.revisionCause === "stream-settle" ? "stream-settle" : "hydration");
      }), !0;
    }
    applyRunningTaskStatus(e) {
      const t = new Set(),
        n = [];
      for (const i of this.structureRows) {
        if (i.content.kind !== "transcript" || i.content.row.kind !== "workGroup") {
          n.push(i);
          continue;
        }
        const r = i.content.row,
          s = cwS(r.sourceIds, e);
        if (r.runningTaskCount !== s.runningTaskCount) return !1;
        if (r.runningTaskStatus === s.runningTaskStatus) {
          n.push(i);
          continue;
        }
        const o = {
          ...i,
          content: {
            ...i.content,
            row: {
              ...r,
              runningTaskStatus: s.runningTaskStatus
            }
          }
        };
        n.push(o), t.add(i.rowId);
      }
      return t.size === 0 || yr(() => {
        this.structureRows = n;
        for (const i of n) t.has(i.rowId) && this.structureRowsById.set(i.rowId, i);
        this.publishRevisionBatch(t, this.snapshot.revisionCause === "stream-settle" ? "stream-settle" : "hydration");
      }), !0;
    }
    omitsStartAnchoredCloudStatus() {
      return this.planeInputs.omitStartAnchoredCloudStatus === !0;
    }
    getStructureRows() {
      return this.structureRows;
    }
    getStructureRowIndex(e) {
      return this.structureRowIndexById.get(e);
    }
    areBubblesReady(e) {
      return e.every(t => this.isBubbleReady(t));
    }
    isRowExpanded(e) {
      return this.expansionOverride(e) ?? this.defaultOpenWorkGroupRowIds.has(e);
    }
    expansionOverride(e) {
      const t = this.expansionOverrides.get(e) ?? this.restoredFolds.get(e),
        n = this.heightTail;
      if (t !== void 0 || n === void 0) return t;
      const i = n.store.fold({
        conversationId: n.conversationId,
        rowId: e
      });
      return i !== void 0 && this.restoredFolds.set(e, i), i;
    }
    invalidateRowGeometry(e, t) {
      return this.revisionByRowId.has(e) ? (this.publishRevisionBatch(new Set([e]), t), !0) : !1;
    }
    invalidateRowsForBubble(e, t) {
      const n = new Set();
      for (const i of this.structureRows) i.bubbleIds.includes(e) && n.add(i.rowId);
      return n.size === 0 ? !1 : (this.publishRevisionBatch(n, t), !0);
    }
    setRowExpanded(e, t) {
      this.isRowExpanded(e) !== t && (this.expansionOverrides.set(e, t), this.structureRowsById.get(e)?.content.kind === "transcript" && this.heightTail?.store.setFold({
        conversationId: this.heightTail.conversationId,
        rowId: e,
        open: t
      }), this.publishStructure("disclosure-toggle", new Set([e])));
    }
    collectHeaderIdsNeedingStructureBackfill(e) {
      return vYy(this.transcriptSource.getHeadersSnapshot().headers, e);
    }
    async backfillHeaderStructure(e) {
      if (e.length !== 0) {
        this.headerStructurePublishSuppressions += 1;
        try {
          await this.transcriptSource.backfillHeaderMetadata(e);
        } finally {
          this.headerStructurePublishSuppressions -= 1, this.headerStructurePublishSuppressions === 0 && this.lastHeaderIsGenerating !== this.transcriptSource.getHeadersSnapshot().isGenerating && this.publishHeaderStructure();
        }
      }
    }
    loadBubbles(e) {
      const t = [...new Set(e)],
        n = new Set(),
        i = [];
      for (const r of t) {
        const s = this.pendingLoadByBubbleId.get(r);
        s === void 0 ? i.push(r) : n.add(s);
      }
      if (i.length > 0) {
        let r;
        try {
          r = this.transcriptSource.loadBubbles(i);
        } catch (s) {
          r = Promise.reject(s);
        }
        for (const s of i) this.pendingLoadByBubbleId.set(s, r);
        r.then(() => {
          this.finishBubbleLoad(i, r);
          for (const s of i) this.handleMountedBubblesChanged(s);
        }, () => this.finishBubbleLoad(i, r)), n.add(r);
      }
      return Promise.all(n).then(() => {});
    }
    getRowRequiredBubbleIds(e) {
      return this.structureRowsById.get(e)?.requiredBubbleIds ?? [];
    }
    getBubblePrefetchState(e) {
      const t = this.transcriptSource.getBubbleLoadState(e);
      switch (t.status) {
        case "loaded":
          return t.composerMessage?.isPlaceholder === !0 ? {
            kind: "placeholder",
            bubbleId: e
          } : {
            kind: "loaded",
            bubbleId: e
          };
        case "loading":
        case "unloaded":
          return {
            kind: "unloaded",
            bubbleId: e
          };
        case "missing":
          return {
            kind: "missing",
            bubbleId: e
          };
        case "error":
          return {
            kind: "error",
            bubbleId: e
          };
      }
    }
    isBubbleReady(e) {
      return this.getBubblePrefetchState(e).kind === "loaded";
    }
    getLoadedNonHumanBubbleIds() {
      const e = [];
      for (const t of this.transcriptSource.getHeadersSnapshot().headers) t.type !== kr.HUMAN && this.isBubbleReady(t.bubbleId) && e.push(t.bubbleId);
      return e;
    }
    getAlwaysRetainedBubbleIds() {
      const e = new Set(this.transcriptSource.getHeadersSnapshot().generatingBubbleIds);
      for (const t of this.transcriptSource.getActiveToolBubbleIds()) e.add(t);
      for (const t of this.tailStateController.getState().approval?.row.sourceIds ?? []) e.add(t);
      for (const t of this.retentionPins.editingBubbleIds) e.add(t);
      for (const t of this.retentionPins.currentBubbleIds) e.add(t);
      for (const t of this.retentionPins.selectedBubbleIds) e.add(t);
      for (const t of this.retentionPins.findBubbleIds) e.add(t);
      return [...e];
    }
    evictBubbles(e) {
      this.transcriptSource.evictBubbles(e);
    }
    noteCommittedRowHeights(e, t) {
      for (const n of e) this.committedHeightByRowId.get(n.rowId) !== n.heightPx && (this.committedHeightByRowId.set(n.rowId, n.heightPx), this.rederiveRowIds.add(n.rowId));
      t !== void 0 && this.recordHeightTail(e, t);
    }
    rotateCommittedHeightBand(e, t) {
      const n = this.committedHeightByRowId;
      this.committedHeightBandsByEpochId.delete(e), this.committedHeightBandsByEpochId.set(e, n);
      const i = this.committedHeightBandsByEpochId.get(t),
        r = new Map(n);
      if (i !== void 0) {
        this.committedHeightBandsByEpochId.delete(t);
        for (const [o, a] of i) r.set(o, a);
      }
      for (; this.committedHeightBandsByEpochId.size > ZkS;) {
        const o = this.committedHeightBandsByEpochId.keys().next().value;
        this.committedHeightBandsByEpochId.delete(o);
      }
      this.committedHeightByRowId = r;
      let s = !1;
      for (const [o, a] of this.structureRowsById) {
        if (a.content.kind === "fixed-geometry") continue;
        const c = n.get(o),
          l = r.get(o);
        if (l !== void 0 && l !== c) {
          const u = this.revisionByRowId.get(o) ?? 1;
          this.revisionByRowId.set(o, u + 1), this.rederiveRowIds.add(o), s = !0;
        }
      }
      return s;
    }
    createUntrackDisposable(e) {
      return en(() => {
        const t = this.trackedRows.get(e);
        t !== void 0 && (t.refCount -= 1, !(t.refCount > 0) && (this.trackedRows.delete(e), this.renewMountedBubbleSubscription()));
      });
    }
    advanceRevision(e, t = "drop-computed-seed") {
      const n = this.revisionByRowId.get(e) ?? 1,
        i = n + 1;
      this.revisionByRowId.set(e, i);
      const r = this.computedHeightSeedByRowId.get(e);
      t === "carry-computed-seed" && r !== void 0 && r.sourceRevision === n ? this.computedHeightSeedByRowId.set(e, {
        ...r,
        sourceRevision: i
      }) : this.computedHeightSeedByRowId.delete(e), this.contentCacheByRowId.delete(e);
    }
    publishRevisionBatch(e, t, n = this.snapshot.isGenerating, i = "always", r = "drop-computed-seed") {
      if (e.size === 0) return;
      for (const l of e) this.advanceRevision(l, r);
      const s = this.snapshot,
        o = s.rows.slice(),
        a = new Set(e),
        c = this.patchDescriptors(o, new Set([...e, ...this.rederiveRowIds]), a);
      this.rederiveRowIds.clear(), this.snapshot = {
        status: s.status,
        rows: o,
        isGenerating: n,
        revisionCause: this.resolveLiveTurnCause(t)
      }, (i === "always" || n !== s.isGenerating || c || !this.revisedRowsAreMonotonicStreaming(a)) && this.notifyRowsListeners(), this.notifyContentListeners(e);
    }
    patchDescriptors(e, t, n) {
      let i = !1;
      for (const r of t) {
        const s = this.structureRowIndexById.get(r);
        if (s === void 0) continue;
        const o = this.descriptorFor(this.structureRows[s]);
        o.estimatedHeightPx !== e[s]?.estimatedHeightPx && (i = !0), o.revision !== e[s]?.revision && n.add(r), e[s] = o;
      }
      return i;
    }
    revisedRowsAreMonotonicStreaming(e) {
      for (const t of e) {
        const n = this.structureRowsById.get(t);
        if (n === void 0 || n.content.kind !== "transcript" || ldu(n.content.row).kind !== "monotonic-streaming") return !1;
      }
      return !0;
    }
    publishStructure(e, t, {
      preserveStreamSettleWhenTranscriptUnchanged: n = !1,
      reviseContentChanges: i = t === void 0
    } = {}) {
      yr(() => {
        const r = this.snapshot.revisionCause,
          s = this.buildStructureSnapshot(e, t, i);
        this.rederiveRowIds.clear(), this.snapshot = n && r === "stream-settle" && !s.hasTranscriptChanges ? {
          ...s.snapshot,
          revisionCause: "stream-settle"
        } : s.snapshot, this.renewMountedBubbleSubscription(), this.notifyRowsListeners(), this.notifyContentListeners(s.changedRowIds);
      });
    }
    publishHeaderStructure() {
      if (this.headerStructurePublishSuppressions > 0) return;
      const e = this.transcriptSource.getHeadersSnapshot().isGenerating,
        t = this.lastHeaderIsGenerating;
      this.lastHeaderIsGenerating = e;
      const n = this.resolveGenerationPublicationCause(t, e, "hydration");
      n !== void 0 && this.publishStructure(n, e ? new Set() : void 0);
    }
    getAffectedRowIdsForBubble(e) {
      const t = new Set();
      for (const [n, i] of this.trackedRows) i.bubbleIds.includes(e) && t.add(n);
      for (const n of this.workGroupRowIdsBySourceId.get(e) ?? []) t.add(n);
      return t;
    }
    renewMountedBubbleSubscription() {
      const e = [...new Set([...this.trackedRows.values()].flatMap(t => [...t.bubbleIds]))].sort();
      if (!WOe(this.mountedBubbleIds, e)) {
        const t = new Set(e);
        for (const [n, i] of this.mountedBubbleSubscriptions) t.has(n) || (i.dispose(), this.mountedBubbleSubscriptions.delete(n));
        this.mountedBubbleIds = e, this.synchronizeMountedGenerationLatch();
        for (const n of e) this.mountedBubbleSubscriptions.has(n) || this.mountedBubbleSubscriptions.set(n, this.transcriptSource.subscribeBubble(n, () => this.handleMountedBubblesChanged(n)));
      }
    }
    resolveGenerationPublicationCause(e, t, n) {
      if (t) return this.hasPublishedSettleForGenerationCycle = !1, n;
      if (!e) return "hydration";
      if (!this.hasPublishedSettleForGenerationCycle) return this.hasPublishedSettleForGenerationCycle = !0, "stream-settle";
    }
    synchronizeMountedGenerationLatch() {
      const e = this.transcriptSource.getHeadersSnapshot().isGenerating;
      this.lastMountedBubbleIsGenerating = e, e && (this.hasPublishedSettleForGenerationCycle = !1);
    }
    finishBubbleLoad(e, t) {
      for (const n of e) this.pendingLoadByBubbleId.get(n) === t && this.pendingLoadByBubbleId.delete(n);
    }
    notifyContentListeners(e) {
      if (e.size !== 0) {
        for (const t of e) this.pendingContentNotificationRowIds.add(t);
        _rr(this.flushContentListeners);
      }
    }
    notifyRowsListeners() {
      _rr(this.flushRowsListeners);
    }
    publishDescriptorEstimates() {
      const e = this.deriveDescriptors();
      awS(this.snapshot.rows, e) || (this.rederiveRowIds.clear(), this.snapshot = {
        ...this.snapshot,
        rows: e,
        revisionCause: "hydration"
      }, this.notifyRowsListeners());
    }
    deriveDescriptors() {
      return this.structureRows.map(e => this.descriptorFor(e));
    }
    descriptorFor(e) {
      VWe.planeDescriptorRowsVisited += 1;
      const t = this.revisionByRowId.get(e.rowId) ?? 1,
        n = this.committedHeightByRowId.get(e.rowId),
        i = this.computedHeightSeedByRowId.get(e.rowId),
        r = i?.sourceRevision === t && i.epochId === this.computedHeightEpochId ? i.heightPx : void 0,
        s = this.descriptorCache.get(e);
      if (s !== void 0 && s.revision === t && s.committedHeightPx === n && s.computedHeightPx === r) return s.descriptor;
      const o = ktm({
        row: e,
        revision: t,
        committedHeightPx: n,
        computedHeightPx: r
      });
      return this.descriptorCache.set(e, {
        revision: t,
        committedHeightPx: n,
        computedHeightPx: r,
        descriptor: o
      }), o;
    }
    buildStructureSnapshot(e, t, n) {
      VWe.planeStructureBuilds += 1;
      const i = this.transcriptSource.getHeadersSnapshot();
      (i.isGenerating || this.planeInputs.hasRunningSubagentsInLastTurn) && (this.sawLiveWork = !0);
      const r = this.transcriptSource.getHeaderEntries(i.headers, i.generatingBubbleIds, i.isGenerating),
        s = TYy({
          headers: i,
          entries: r,
          conversationDensity: this.presentationInputs.conversationDensity,
          showWorkInProgressHeader: this.presentationInputs.showWorkInProgressHeader,
          includeEndOfTurnSummary: this.presentationInputs.includeEndOfTurnSummary,
          showRoutedModelInWorkHeader: this.presentationInputs.showRoutedModelInWorkHeader,
          hasRunningSubagentsInLastTurn: this.planeInputs.hasRunningSubagentsInLastTurn,
          runningTaskByBubbleId: this.planeInputs.runningTaskByBubbleId,
          taskCompletedAtMsByBubbleId: this.planeInputs.taskCompletedAtMsByBubbleId,
          unfoldLatestTurn: this.sawLiveWork,
          useProjectWorkGrouping: this.presentationInputs.useProjectWorkGrouping,
          useProjectTranscriptPresentation: this.presentationInputs.useProjectTranscriptPresentation,
          floatSteers: this.presentationInputs.floatSteers,
          getWorkGroupExpansionOverride: E => this.expansionOverride(E),
          firstUnreadBubbleId: this.planeInputs.firstUnreadBubbleId,
          restoredFromBubbleId: this.resolveRestoredFromBubbleId(i.isGenerating),
          transcriptContinuesAbove: this.omitsStartAnchoredCloudStatus()
        }),
        o = this.tailStateController.update({
          rows: s,
          headers: i.headers,
          generatingBubbleIds: i.generatingBubbleIds,
          isConversationGenerating: i.isGenerating,
          isCloudAgent: this.planeInputs.resolvedBcId !== void 0 && !this.planeInputs.isSideChat,
          hasActiveWorktreeSetup: this.planeInputs.hasActiveWorktreeSetup,
          isActivityGroupExpanded: E => this.isRowExpanded(E),
          planningSnapshot: this.planeInputs.planningSnapshot,
          showsCloudOptimisticPlanningRow: uYy(s, this.planeInputs, E => {
            const x = this.transcriptSource.getBubbleLoadState(E);
            return x.status === "loaded" && x.composerMessage?.isOptimistic === !0;
          })
        }),
        a = EYy({
          skeleton: s,
          tailState: o.state,
          headers: i,
          planeInputs: this.planeInputs,
          hostCards: this.hostCards,
          transcriptSource: this.transcriptSource,
          getExpansionOverride: E => this.expansionOverride(E),
          hideHumanMessages: this.presentationInputs.hideHumanMessages,
          showAutoRoutingResultDisplay: !this.presentationInputs.showRoutedModelInWorkHeader,
          filledHumanBubbles: this.presentationInputs.filledHumanBubbles
        });
      this.deferredStructureBubbleIds = a.deferredBubbleIds;
      const c = a.rows,
        l = this.structureRows.filter(E => E.content.kind === "transcript").map(E => E.rowId),
        u = c.filter(E => E.content.kind === "transcript").map(E => E.rowId);
      let h = !WOe(l, u);
      this.defaultOpenWorkGroupRowIds = a.defaultOpenWorkGroupRowIds;
      for (const E of a.workGroupRowIdsToLatchOpen) this.expansionOverrides.set(E, !0);
      const p = mYy({
          previousSignatures: this.hostRowSignatureByRowId,
          rows: c
        }),
        g = new Set(this.structureRows.map(E => E.rowId)),
        f = new Set([...i.generatingBubbleIds, ...this.lastStructureGeneratingBubbleIds]),
        v = new Map(),
        b = new Set(),
        y = [];
      for (const E of c) {
        if (!g.has(E.rowId)) {
          if (this.revisionByRowId.has(E.rowId) ? (this.advanceRevision(E.rowId), b.add(E.rowId)) : (this.revisionByRowId.set(E.rowId, 1), this.contentCacheByRowId.delete(E.rowId)), !this.committedHeightByRowId.has(E.rowId)) {
            const D = this.savedHeightFor(E);
            D !== void 0 && this.committedHeightByRowId.set(E.rowId, D);
          }
          y.push(E), v.set(E.rowId, E);
          continue;
        }
        const x = this.structureRowsById.get(E.rowId);
        let A = !1;
        E.content.kind !== "transcript" ? p.changedRowIds.has(E.rowId) && (this.advanceRevision(E.rowId), b.add(E.rowId), A = !0) : (o.changedRowIds.has(E.rowId) || t?.has(E.rowId) === !0 || !WOe(x?.bubbleIds ?? [], E.bubbleIds) || DYy(x, E) || JkS(x, E.content.row) || FYy(x, E) || BYy(x, E) || E.bubbleIds.some(D => f.has(D)) || n && !rwS(x, E) || PYy(x, E)) && (this.advanceRevision(E.rowId), b.add(E.rowId), h = !0, A = !0);
        const M = !A && x !== void 0 && swS(x, E) ? x : E;
        y.push(M), v.set(E.rowId, M);
      }
      this.hostRowSignatureByRowId = new Map(p.signatures), this.structureRows = y, this.structureRowsById = v, this.structureRowIndexById = new Map(y.map((E, x) => [E.rowId, x])), this.workGroupRowIdsBySourceId = owS(y), this.lastStructureGeneratingBubbleIds = i.generatingBubbleIds;
      for (const E of this.computedHeightSeedByRowId.keys()) v.has(E) || this.computedHeightSeedByRowId.delete(E);
      for (const [E, x] of this.trackedRows) {
        const A = v.get(E)?.bubbleIds ?? [];
        x.bubbleIds = A;
      }
      return {
        snapshot: {
          status: i.status,
          rows: this.deriveDescriptors(),
          isGenerating: i.isGenerating,
          revisionCause: this.resolveLiveTurnCause(e)
        },
        changedRowIds: b,
        hasTranscriptChanges: h
      };
    }
  };
function JkS(e, t) {
  const n = e?.content.kind === "transcript" ? e.content.row : void 0;
  return n?.kind === "workGroup" && t.kind === "workGroup" && (n.state.kind !== t.state.kind || n.runningTaskCount !== t.runningTaskCount || n.runningTaskStatus !== t.runningTaskStatus || n.progressStatus !== t.progressStatus || n.projectInitialization !== t.projectInitialization || n.state.durationMs !== t.state.durationMs);
}
function ewS(e, t) {
  const {
    conversationDensity: n,
    showWorkInProgressHeader: i,
    includeEndOfTurnSummary: r,
    showRoutedModelInWorkHeader: s,
    hideHumanMessages: o,
    useProjectWorkGrouping: a,
    useProjectTranscriptPresentation: c,
    floatSteers: l,
    filledHumanBubbles: u,
    ...h
  } = e;
  return n === t.conversationDensity && i === t.showWorkInProgressHeader && r === t.includeEndOfTurnSummary && s === t.showRoutedModelInWorkHeader && o === t.hideHumanMessages && a === t.useProjectWorkGrouping && c === t.useProjectTranscriptPresentation && l === t.floatSteers && u === t.filledHumanBubbles;
}
function twS(e) {
  const {
    currentBubbleIds: t,
    editingBubbleIds: n,
    selectedBubbleIds: i,
    findBubbleIds: r,
    ...s
  } = e;
  return {
    currentBubbleIds: [...new Set(t)].sort(),
    editingBubbleIds: [...new Set(n)].sort(),
    selectedBubbleIds: [...new Set(i)].sort(),
    findBubbleIds: [...new Set(r)].sort()
  };
}
function nwS(e, t) {
  const {
    currentBubbleIds: n,
    editingBubbleIds: i,
    selectedBubbleIds: r,
    findBubbleIds: s,
    ...o
  } = e;
  return WOe(n, t.currentBubbleIds) && WOe(i, t.editingBubbleIds) && WOe(r, t.selectedBubbleIds) && WOe(s, t.findBubbleIds);
}
function iwS(e, t) {
  const {
    rowId: n,
    sourceRevision: i,
    epochId: r,
    heightPx: s,
    ...o
  } = e;
  return n === t.rowId && i === t.sourceRevision && r === t.epochId && s === t.heightPx;
}
function rwS(e, t) {
  return e !== void 0 && Wd(e.content, t.content);
}