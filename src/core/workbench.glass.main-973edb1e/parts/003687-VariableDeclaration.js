var Six = class {
    constructor(t, e, n, i, r, s, o) {
      this.key = t, this.spec = e, this.clock = n, this.tuning = i, this.onChange = r, this.resubscribe = s, this.failures = o, this.fold = e.fold;
    }
    fold;
    state = {
      connection: "connecting"
    };
    retryPending = !1;
    stopped = !1;
    pendingByStream = new Map();
    gapTimers = new Map();
    lastTypedRepair;
    getState() {
      return this.state;
    }
    stop() {
      this.stopped = !0, this.resetReorderState();
    }
    markConnecting() {
      this.stopped || this.state.connection === "failed" || (this.state.data !== void 0 ? this.setConnection("reconnecting") : this.setConnection("connecting"), this.resetReorderState());
    }
    setReconnectFloorPending(t) {
      if (this.stopped || this.state.connection === "failed" || t === (this.state.reconnectFloorPending === !0)) return;
      const {
        reconnectFloorPending: e,
        ...n
      } = this.state;
      this.state = t ? {
        ...n,
        reconnectFloorPending: !0
      } : n, this.onChange();
    }
    resumeCursor() {
      if (!this.ignoresFrames()) return this.fold.resumeCursor?.();
    }
    handleResumed() {
      if (!this.ignoresFrames()) {
        if (this.fold.resumeCursor?.() === void 0) {
          this.failures.resumeFailed("resumed_without_cursor", this.key), this.repair();
          return;
        }
        this.goLive();
      }
    }
    handle(t) {
      if (this.ignoresFrames() || (this.observe(t), this.state.connection !== "live" && t.kind !== "snapshot")) return;
      let e;
      try {
        e = this.applyFrame(t);
      } catch (n) {
        this.repairAfterBackoff();
        try {
          console.error(`[origin-sync-client] fold threw for ${d0(this.key)}`, n);
        } catch {}
        return;
      }
      e !== void 0 && this.repairOrBackOffWhenEnvelopeRepeats(e);
    }
    repairOrBackOffWhenEnvelopeRepeats(t) {
      const e = this.lastTypedRepair?.streamKey === t.streamKey && this.lastTypedRepair.seq === t.seq;
      this.lastTypedRepair = {
        streamKey: t.streamKey,
        seq: t.seq
      }, e ? this.repairAfterBackoff() : this.repair();
    }
    repairAfterBackoff() {
      this.fold.invalidateResumePosition?.(), this.stopped || (this.failures.repaired(), this.resubscribe.afterBackoff());
    }
    isParked() {
      return this.state.connection === "failed" && !this.retryPending;
    }
    ignoresFrames() {
      return this.stopped || this.isParked();
    }
    failPendingRetry(t) {
      this.enterFailed(t, !0);
    }
    fail(t) {
      this.enterFailed(t, !1);
    }
    enterFailed(t, e) {
      if (this.stopped) return;
      this.retryPending = e;
      const {
        reconnectFloorPending: n,
        ...i
      } = this.state;
      this.state = {
        ...i,
        connection: "failed",
        error: t
      }, this.onChange(), this.resetReorderState();
    }
    setConnection(t) {
      this.state.connection !== t && (this.state = {
        ...this.state,
        connection: t
      }, this.onChange());
    }
    goLive() {
      this.retryPending = !1, this.state = {
        connection: "live",
        data: this.fold.data(),
        lastEventAt: this.clock.now(),
        streamSeqs: this.fold.streamSeqs?.()
      }, this.onChange();
    }
    publishData() {
      this.state = {
        ...this.state,
        data: this.fold.data(),
        lastEventAt: this.clock.now(),
        streamSeqs: this.fold.streamSeqs?.()
      }, this.onChange();
    }
    observe(t) {
      try {
        this.spec.onFrame?.(t);
      } catch {}
    }
    applyFrame(t) {
      switch (t.kind) {
        case "snapshot":
          this.resetReorderState(), this.fold.applySnapshot(t.snapshot), this.goLive();
          return;
        case "event":
          return this.applyEventWithGapGrace(t.envelope);
        case "heartbeat":
          return;
      }
    }
    applyEventWithGapGrace(t) {
      const e = this.fold.apply(t);
      if (e.repair) return t;
      if (e.gap) {
        this.holdGappedEnvelope(t);
        return;
      }
      const n = this.drainStream(t.streamKey);
      return (e.changed || n.changed) && this.publishData(), n.repairing;
    }
    holdGappedEnvelope(t) {
      const e = this.pendingByStream.get(t.streamKey) ?? [];
      e.some(n => n.seq === t.seq) || (e.push(t), e.sort((n, i) => n.seq - i.seq)), this.pendingByStream.set(t.streamKey, e), this.gapTimers.has(t.streamKey) || this.armGapTimer(t.streamKey);
    }
    drainStream(t) {
      const e = this.pendingByStream.get(t);
      if (e === void 0) return {
        repairing: void 0,
        changed: !1
      };
      const n = e.length;
      let i = 0,
        r = !1,
        s;
      for (; i < e.length; i += 1) {
        const o = e[i],
          a = this.fold.apply(o);
        if (a.repair) {
          s = o;
          break;
        }
        if (a.gap) break;
        r ||= a.changed;
      }
      return e.splice(0, i), s !== void 0 ? {
        repairing: s,
        changed: r
      } : (e.length === 0 ? (this.pendingByStream.delete(t), this.clearGapTimer(t)) : e.length < n && (this.clearGapTimer(t), this.armGapTimer(t)), {
        repairing: void 0,
        changed: r
      });
    }
    armGapTimer(t) {
      this.gapTimers.set(t, PHn(this.clock, this.tuning.gapGraceMs, () => {
        this.gapTimers.delete(t), this.repair();
      }));
    }
    clearGapTimer(t) {
      const e = this.gapTimers.get(t);
      e !== void 0 && (e.abort(), this.gapTimers.delete(t));
    }
    repair() {
      this.fold.invalidateResumePosition?.(), this.markConnecting(), this.stopped || (this.failures.repaired(), this.resubscribe.now());
    }
    resetReorderState() {
      for (const t of this.gapTimers.values()) t.abort();
      this.gapTimers.clear(), this.pendingByStream.clear();
    }
  },
  kix = 0,
  wsu = 1,
  gGb = 2,
  wix = 3,
  Cix = class {
    constructor(t) {
      this.options = t, this.clock = t.clock ?? stx, this.failures = new cix(this.clock, t.onSyncFailure, t.failureTags), this.hardening = {
        isolateMalformedFrames: t.isolateMalformedFrames ?? !1,
        snapshotDeadlineOnAttach: t.snapshotDeadlineOnAttach ?? !1,
        retryRefusedSubscriptions: t.retryRefusedSubscriptions ?? !1,
        retireStaleLimitNacks: t.retireStaleLimitNacks ?? !1,
        refuseCappedLimitExceeded: t.refuseCappedLimitExceeded ?? !1,
        rebalanceAfterFatal: t.rebalanceAfterFatal ?? !1,
        escalateReconnects: t.escalateReconnects ?? !1,
        parkSessionlessStreams: t.parkSessionlessStreams ?? !1,
        pauseReconnectsWhileOffline: t.pauseReconnectsWhileOffline ?? !1
      }, this.lingerMs = t.lingerMs ?? 5e3, this.maxSubscriptionsPerStream = t.maxSubscriptionsPerStream === void 0 ? 1 / 0 : Math.min(t.maxSubscriptionsPerStream, YZi), this.maxStreams = t.maxStreams ?? 1 / 0;
      const e = t.backoffBaseMs ?? 500;
      this.tuning = {
        watchdogMs: t.watchdogMs ?? EWb,
        backoffBaseMs: e,
        reconnectBackoffBaseMs: t.reconnectBackoffBaseMs ?? e,
        backoffCapMs: t.backoffCapMs ?? 3e4,
        random: t.random ?? Math.random,
        gapGraceMs: t.gapGraceMs ?? ftx
      };
    }
    entries = new Map();
    listeners = new oix((t, e) => this.reportListenerError(e, t));
    clock;
    failures;
    lingerMs;
    maxSubscriptionsPerStream;
    maxStreams;
    muxes = [];
    hardening;
    shown = {
      hiddenSince: void 0,
      onGaveWay: void 0
    };
    placementHolds = 0;
    pageHidden = !1;
    rebalanceDue = !1;
    tuning;
    watch(t) {
      return this.watchPr(t, this.shown);
    }
    watchTarget(t) {
      return this.watchAs(t, this.shown, this.targetSlotEntry(t));
    }
    audience({
      hiddenSince: t,
      onGaveWay: e
    } = {}) {
      const n = {
        hiddenSince: t,
        onGaveWay: e
      };
      return {
        watch: i => this.watchPr(i, n),
        getState: i => this.getState(i),
        subscribe: (i, r) => this.subscribe(i, r),
        watchTarget: i => this.watchAs(i, n, this.targetSlotEntry(i)),
        getTargetState: i => this.getTargetState(i),
        subscribeTarget: (i, r) => this.subscribeTarget(i, r),
        setHiddenSince: i => {
          n.hiddenSince === void 0 != (i === void 0) && (n.hiddenSince = i, this.rebalance(), this.wakeIfWatchedFromVisiblePage(), i === void 0 && this.wakeSessionlessFloorsIfWatchedFromVisiblePage());
        },
        batch: i => this.batch(i)
      };
    }
    setPageHidden(t) {
      const e = this.pageHidden && !t;
      this.pageHidden = t, this.wakeIfWatchedFromVisiblePage(), e && this.wakeSessionlessFloorsIfWatchedFromVisiblePage();
    }
    watchedFromVisiblePage() {
      for (const t of this.entries.values()) for (const e of t.watchers.keys()) if (e === this.shown ? !this.pageHidden : e.hiddenSince === void 0) return !0;
      return !1;
    }
    wakeIfWatchedFromVisiblePage() {
      const {
        escalateReconnects: t,
        pauseReconnectsWhileOffline: e
      } = this.hardening;
      if (!(!(t || e) || !this.watchedFromVisiblePage())) for (const n of this.muxes) t && n.wakeFromFloor(), e && n.wakeFromOfflinePause();
    }
    wakeSessionlessFloorsIfWatchedFromVisiblePage() {
      this.watchedFromVisiblePage() && this.wakeSessionlessFloors();
    }
    networkOnline() {
      for (const t of this.muxes) t.networkOnline();
    }
    wakeSessionlessFloors() {
      for (const t of this.muxes) t.wakeFromSessionlessFloor();
    }
    batch(t) {
      this.placementHolds += 1;
      try {
        return t();
      } finally {
        this.endHold();
      }
    }
    endHold() {
      this.placementHolds -= 1, this.placementHolds === 0 && this.rebalanceDue && (this.rebalanceDue = !1, this.rebalance());
    }
    getState(t) {
      const e = this.entries.get(EHn(t));
      return e?.kind === "pr" ? e.slot.getState() : void 0;
    }
    getTargetState(t) {
      const e = this.entries.get(bsu(t));
      if (e?.kind === "target") return e.slot.getState();
    }
    async *changes(t, e) {
      const n = e?.signal,
        i = this.watch(t);
      let r;
      const s = this.subscribe(t, () => {
          const a = r;
          r = void 0, a?.();
        }),
        o = () => {
          const a = r;
          r = void 0, a?.();
        };
      n?.addEventListener("abort", o, {
        once: !0
      });
      try {
        let a;
        for (; n?.aborted !== !0;) {
          const l = this.getState(t);
          if (l === void 0) return;
          if (l !== a) {
            const c = a;
            a = l, yield {
              state: l,
              previous: c,
              delta: Dtx(c?.data, l.data)
            };
            continue;
          }
          await new Promise(c => {
            r = c;
          });
        }
      } finally {
        n?.removeEventListener("abort", o), s(), i();
      }
    }
    subscribe(t, e) {
      return this.listeners.add(EHn(t), e);
    }
    subscribeTarget(t, e) {
      return this.listeners.add(bsu(t), e);
    }
    dispose() {
      for (const [t, e] of this.entries) e.lingerAbort?.abort(), e.slot.stop(), this.entries.delete(t), this.listeners.notify(t);
      for (const t of this.muxes.splice(0)) t.stop();
      this.failures.stop();
    }
    watchAs(t, e, n) {
      const i = d0(t);
      let r = this.entries.get(i);
      r === void 0 && (r = this.createEntry(t, n), this.entries.set(i, r)), r.watchers.set(e, (r.watchers.get(e) ?? 0) + 1), r.lingerAbort?.abort(), r.lingerAbort = void 0, this.rebalance(), this.wakeIfWatchedFromVisiblePage();
      let s = !1;
      return () => {
        s || (s = !0, this.release(i, r, e));
      };
    }
    createEntry(t, e) {
      const n = {
        ...e({
          now: () => n.mux?.resubscribe(t),
          afterBackoff: () => n.mux?.resubscribeAfterBackoff(t)
        }),
        key: t,
        mux: void 0,
        watchers: new Map(),
        lingerAbort: void 0
      };
      return n;
    }
    watchPr(t, e) {
      return this.options.skipUnwatchablePrKeys === !0 && !btx(t) ? (console.debug(`[origin-sync-client] not watching ${EHn(t)}: not a valid PR watch target`), () => {}) : this.watchAs(t, e, this.prSlotEntry(t));
    }
    prSlotEntry(t) {
      const e = this.options.onFrame;
      return n => ({
        kind: "pr",
        slot: this.createSlot(t, {
          fold: new tGb(),
          onFrame: e === void 0 ? void 0 : i => e(t, i)
        }, n)
      });
    }
    targetSlotEntry(t) {
      return e => ({
        kind: "target",
        slot: this.createSlot(t, {
          fold: Pnx(t)
        }, e)
      });
    }
    createSlot(t, e, n) {
      const i = d0(t);
      return new Six(t, e, this.clock, this.tuning, () => this.listeners.notify(i), n, this.failures);
    }
    isLingering(t) {
      return t.watchers.size === 0;
    }
    ranked(t) {
      if (t.slot.isParked()) return {
        entry: t,
        rank: kix,
        hiddenAt: 0
      };
      if (this.isLingering(t)) return {
        entry: t,
        rank: wsu,
        hiddenAt: 0
      };
      let e = -1 / 0;
      for (const n of t.watchers.keys()) {
        if (n.hiddenSince === void 0) return {
          entry: t,
          rank: wix,
          hiddenAt: 0
        };
        e = Math.max(e, n.hiddenSince);
      }
      return {
        entry: t,
        rank: gGb,
        hiddenAt: e
      };
    }
    rebalance() {
      if (this.placementHolds > 0) {
        this.rebalanceDue = !0;
        return;
      }
      const t = [],
        e = [];
      for (const a of this.entries.values()) {
        const l = this.ranked(a);
        a.mux !== void 0 ? e.push(l) : l.rank > wsu && t.push(l);
      }
      if (t.length === 0) return;
      t.sort((a, l) => l.rank - a.rank || l.hiddenAt - a.hiddenAt), e.sort((a, l) => a.rank - l.rank || a.hiddenAt - l.hiddenAt);
      const n = [],
        i = [],
        r = [],
        s = [];
      let o = 0;
      for (const {
        entry: a,
        rank: l
      } of t) {
        if (!this.hasRoom()) {
          const c = e[o];
          if (c === void 0 || c.rank >= l) break;
          if (o += 1, c.rank === wsu) {
            const u = d0(c.entry.key);
            this.remove(u, c.entry), n.push(u);
          } else {
            const {
              mux: u
            } = c.entry;
            c.rank === gGb && u !== void 0 && s.push({
              entry: c.entry,
              stream: this.muxes.indexOf(u)
            }), this.detachFromMux(c.entry), i.push(c.entry);
          }
        }
        this.attach(a, this.muxWithRoom()), r.push(a);
      }
      for (const a of n) this.listeners.notify(a);
      for (const a of [...i, ...r]) a.slot.setReconnectFloorPending(a.mux?.reconnectFloorPending ?? !1);
      for (const a of i) a.slot.markConnecting();
      for (const {
        entry: a,
        stream: l
      } of s) this.reportGaveWay(a, l);
    }
    reportGaveWay(t, e) {
      const {
        key: n
      } = t;
      for (const i of t.watchers.keys()) try {
        i.onGaveWay?.(n, e);
      } catch (r) {
        this.reportListenerError(d0(n), r);
      }
    }
    openMuxWithRoom() {
      return this.muxes.find(t => t.subscriptionCount < this.maxSubscriptionsPerStream);
    }
    hasRoom() {
      return this.muxes.length < this.maxStreams || this.openMuxWithRoom() !== void 0;
    }
    muxWithRoom() {
      const t = this.openMuxWithRoom();
      if (t !== void 0) return t;
      const e = new yix(this.options.api, this.clock, this.tuning, Number.isFinite(this.maxSubscriptionsPerStream), Number.isFinite(this.maxStreams) ? (n, i) => this.refuse(n, i) : void 0, this.failures, this.hardening, () => this.rebalance(), {
        watchedFromVisiblePage: () => this.watchedFromVisiblePage(),
        isOffline: () => this.options.isNetworkOffline?.() ?? !1
      });
      return this.muxes.push(e), e;
    }
    refuse(t, e) {
      const n = this.entries.get(d0(t.key));
      n?.slot === t && this.unlinkFromMux(n), t.fail(e), this.rebalance();
    }
    attach(t, e) {
      t.mux = e, e.attach(t.slot);
    }
    detachFromMux(t) {
      const e = t.mux;
      e !== void 0 && (e.detach(d0(t.key)), this.unlinkFromMux(t));
    }
    unlinkFromMux(t) {
      const e = t.mux;
      e !== void 0 && (t.mux = void 0, this.dropIfEmpty(e));
    }
    dropIfEmpty(t) {
      const e = this.muxes.indexOf(t);
      t.subscriptionCount === 0 && e !== -1 && this.muxes.splice(e, 1);
    }
    release(t, e, n) {
      const i = this.entries.get(t);
      if (i !== e) return;
      const r = this.ranked(i).rank,
        s = (i.watchers.get(n) ?? 0) - 1;
      if (s > 0 ? i.watchers.set(n, s) : i.watchers.delete(n), this.isLingering(i) && this.linger(t, i), Number.isFinite(this.maxStreams) && this.placementHolds === 0 && this.entries.get(t) === i && this.ranked(i).rank < r) {
        this.placementHolds += 1, this.rebalanceDue = !0, queueMicrotask(() => this.endHold());
        return;
      }
      this.rebalance();
    }
    linger(t, e) {
      if (this.lingerMs <= 0) {
        this.tearDown(t, e);
        return;
      }
      e.lingerAbort = PHn(this.clock, this.lingerMs, () => {
        const n = this.entries.get(t);
        n !== e || !this.isLingering(n) || (this.tearDown(t, n), this.rebalance());
      });
    }
    tearDown(t, e) {
      this.remove(t, e), this.listeners.notify(t);
    }
    remove(t, e) {
      e.lingerAbort?.abort(), this.entries.delete(t), e.slot.stop(), this.detachFromMux(e);
    }
    reportListenerError(t, e) {
      try {
        const n = this.options.onListenerError;
        if (n !== void 0) {
          n(e, {
            id: t
          });
          return;
        }
        console.error(`[origin-sync-client] listener threw for ${t}`, e);
      } catch {}
    }
  };
function Tix(t) {
  return new Cix(t);
}
E(), zo(), Ve(), Un(), kt(), jc(), rp(), Rs(), bs();
var Eix = {
    ...Ftx,
    rebalanceAfterFatal: !0,
    refuseCappedLimitExceeded: !0
  },
  Yon = {
    state: "idle"
  },
  vGb = {
    state: "unavailable"
  };
function Iix(t, e) {
  return t.authId === e.authId && t.teamId === e.teamId;
}
function xix(t, e) {
  return t.state !== e.state ? !1 : t.state !== "subscribed" || e.state !== "subscribed" ? !0 : t.liveState === e.liveState;
}
function _Gb(t) {
  return t === void 0 ? Yon : {
    state: "subscribed",
    liveState: t
  };
}
function Csu(t) {
  if (t === void 0) return;
  const e = lI(t.trim());
  if (e?.provider !== "origin") return;
  const n = Number(e.prNumber);
  if (!(!Number.isSafeInteger(n) || n <= 0)) return {
    org: e.owner,
    name: e.repo,
    changeNumber: n
  };
}
var Tsu = "glass.origin_sync.failure";
function Aix(t, e) {
  switch (e.kind) {
    case "fatal_stream_error":
      t.increment({
        stat: Tsu,
        tags: {
          kind: e.kind,
          code: e.code ?? "none",
          nack_reason: e.nackReason ?? "none"
        }
      });
      return;
    case "repair_loop":
      t.increment({
        stat: Tsu,
        tags: {
          kind: e.kind
        }
      }), t.distribution({
        stat: "glass.origin_sync.repairs_per_window",
        value: e.repairs
      });
      return;
    case "resume_failure":
      t.increment({
        stat: Tsu,
        tags: {
          kind: e.kind,
          reason: e.reason
        }
      });
      return;
  }
}
var Rix = class {
    constructor(t, e) {
      this.key = t, this._onEmpty = e, this._listeners = new Set(), this._snapshot = Yon;
    }
    getSnapshot() {
      return this._snapshot;
    }
    subscribe(t) {
      return this._listeners.add(t), On(() => {
        this._listeners.delete(t), this._listeners.size === 0 && this._onEmpty();
      });
    }
    bind(t) {
      this.unbind(Yon), this._releaseWatch = t.watch(this.key), this._unsubscribeState = t.subscribe(this.key, () => {
        this.setSnapshot(_Gb(t.getState(this.key)));
      }), this.setSnapshot(_Gb(t.getState(this.key)));
    }
    unbind(t) {
      this._unsubscribeState?.(), this._unsubscribeState = void 0, this._releaseWatch?.(), this._releaseWatch = void 0, this.setSnapshot(t);
    }
    setSnapshot(t) {
      if (!xix(this._snapshot, t)) {
        this._snapshot = t;
        for (const e of [...this._listeners]) e();
      }
    }
    dispose() {
      this._listeners.clear(), this._unsubscribeState?.(), this._unsubscribeState = void 0, this._releaseWatch?.(), this._releaseWatch = void 0;
    }
  },
  bGb = gl("glassOriginSyncService"),
  Esu = class extends at {
    constructor(t, e, n, i) {
      super(), this._aiService = t, this._authenticationService = e, this._metricsService = n, this._experimentService = i, this._entries = this._register(new ua()), this._authContext = this._readAuthContext(), this._register(this._authenticationService.onDidChangeAccessToken(() => {
        this._refreshAuthContext(!0);
      })), this._register(this._authenticationService.onDidChangeActiveTeamId(() => {
        this._refreshAuthContext();
      }));
    }
    getSnapshot(t) {
      const e = Csu(t);
      return e === void 0 ? Yon : this._entries.get(EHn(e))?.getSnapshot() ?? Yon;
    }
    subscribe(t, e) {
      const n = Csu(t);
      if (n === void 0) return at.None;
      const i = EHn(n);
      let r = this._entries.get(i);
      if (r === void 0) {
        r = new Rix(n, () => {
          this._entries.deleteAndDispose(i);
        }), this._entries.set(i, r);
        const s = r.subscribe(e),
          o = this._ensureSyncClient();
        return o === void 0 ? r.setSnapshot(vGb) : r.bind(o), s;
      }
      return r.subscribe(e);
    }
    dispose() {
      this._entries.clearAndDisposeAll(), this._syncClient?.dispose(), this._syncClient = void 0, super.dispose();
    }
    _createSyncClient(t) {
      return Tix({
        ...t,
        protocol: "v2",
        api: six({
          getClient: () => this._aiService.originClient()
        })
      });
    }
    _readAuthContext() {
      const t = this._authenticationService.isAuthenticated() ? this._authenticationService.getCurrentAuthId() : void 0;
      return {
        authId: t,
        teamId: t === void 0 ? void 0 : this._authenticationService.getTeamId()
      };
    }
    _refreshAuthContext(t = !1) {
      const e = this._readAuthContext();
      if (!t && Iix(this._authContext, e)) return;
      this._authContext = e;
      for (const i of this._entries.values()) i.unbind(e.authId === void 0 ? vGb : Yon);
      this._syncClient?.dispose(), this._syncClient = void 0;
      const n = this._ensureSyncClient();
      if (n !== void 0) for (const i of this._entries.values()) i.bind(n);
    }
    _ensureSyncClient() {
      if (this._authContext.authId !== void 0) {
        if (this._syncClient === void 0) {
          const t = this._experimentService.checkFeatureGate("glass_origin_sync_in_window_parity", {
              disableExposureLog: !0
            }),
            e = this._experimentService.checkFeatureGate("glass_origin_sync_retire_stale_limit_nacks", {
              disableExposureLog: !0
            });
          this._syncClient = this._createSyncClient({
            ...(t ? Eix : {}),
            ...(e ? {
              retireStaleLimitNacks: !0
            } : {}),
            onSyncFailure: n => Aix(this._metricsService, n)
          });
        }
        return this._syncClient;
      }
    }
  };
Esu = Ae([F(0, Ql), F(1, ts), F(2, Mh), F(3, Pr)], Esu), Cn(bGb, Esu, 1, 1), Yn();
function Pix(t) {
  const e = itx(8),
    n = Qe(bGb);
  let i;
  e[0] !== t ? (i = t?.trim() || void 0, e[0] = t, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== r || e[3] !== n ? (s = c => {
    if (r === void 0) return Mix;
    const u = n.subscribe(r, c);
    return () => u.dispose();
  }, e[2] = r, e[3] = n, e[4] = s) : s = e[4];
  const o = s;
  let a;
  e[5] !== r || e[6] !== n ? (a = () => r === void 0 ? Yon : n.getSnapshot(r), e[5] = r, e[6] = n, e[7] = a) : a = e[7];
  const l = a;
  return rtx(o, l, l);
}
function Mix() {}
function Dix(t) {
  const e = Zex(2),
    n = Pix(t);
  let i;
  return e[0] !== n ? (i = ntx(n), e[0] = n, e[1] = i) : i = e[1], i;
}
ARc(), ENn(), E(), i7(), wKe();
function Nix({
  prLifecycle: t,
  originCiSnapshot: e
}) {
  const n = sme(t),
    i = eZt(t);
  return Z2i(n) ? i === null ? null : {
    kind: "lifecycle",
    iconConfig: i
  } : e.state === "ready" && e.checkStatus.totalCount > 0 ? {
    kind: "ci",
    checkStatus: e.checkStatus
  } : i === null ? null : {
    kind: "lifecycle",
    iconConfig: i
  };
}
E();
import { c as Lix } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Oix } from "./react-runtime/react/esm-jsx-runtime-production.js";
function yGb(t) {
  const e = Lix(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = Oix("span", {
    className: "glass-6s0dn4 glass-3nfvp2 glass-2lah0s glass-rar8zy glass-l56j7k glass-14ju556 glass-1f0ij18",
    "data-sidebar-agent-trailing-status": "",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
import { jsx as Keo } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Fix({
  prUrl: t,
  prLifecycle: e
}) {
  const n = sme(e);
  if (!(n !== "open" && n !== "draft")) return t?.trim() || void 0;
}
function SGb(t) {
  const e = Qex(11),
    {
      prUrl: n,
      prLifecycle: i
    } = t;
  let r, s;
  e[0] !== i || e[1] !== n ? (r = Fix({
    prUrl: n,
    prLifecycle: i
  }), s = Csu(r), e[0] = i, e[1] = n, e[2] = r, e[3] = s) : (r = e[2], s = e[3]);
  const a = yb("glass_cloud_agent_sidebar_ci_status", s !== void 0),
    l = Dix(a ? r : void 0);
  let c;
  e[4] !== l || e[5] !== i ? (c = Nix({
    prLifecycle: i,
    originCiSnapshot: l
  }), e[4] = l, e[5] = i, e[6] = c) : c = e[6];
  const u = c;
  if (u?.kind === "ci") {
    let d;
    return e[7] !== u.checkStatus ? (d = Keo(yGb, {
      children: Keo(xRc, {
        checkStatus: u.checkStatus
      })
    }), e[7] = u.checkStatus, e[8] = d) : d = e[8], d;
  }
  if (u?.kind === "lifecycle") {
    let d;
    return e[9] !== u.iconConfig ? (d = Keo(yGb, {
      children: Keo(nOi, {
        iconConfig: u.iconConfig
      })
    }), e[9] = u.iconConfig, e[10] = d) : d = e[10], d;
  }
  return null;
}
_Fn(), Pen(), Kie(), d1e();
import { jsx as KNt, Fragment as kGb, jsxs as wGb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Bix = {
    statusAffordanceRow: {
      "--glass-sidebar-status-affordance-opacity": "glass-1l2pgl3 glass-5c9m95 glass-w8sktj glass-bp9z7n",
      $$css: !0
    }
  },
  Uix = {
    root: Bix.statusAffordanceRow,
    label: xac
  };
function jix(t) {
  const e = Xex(53),
    {
      header: n,
      onSelect: i,
      onMarkRead: r,
      onArchive: s,
      onClose: o,
      hasRunningSubagentWork: a,
      showUnreadDot: l,
      showTrailingPr: c
    } = t,
    u = Qe(tg),
    d = UHb(n),
    h = bjb(n);
  let p;
  e[0] !== n.environment.value || e[1] !== u ? (p = N0(u, n.environment.value), e[0] = n.environment.value, e[1] = u, e[2] = p) : p = e[2];
  const f = !!p,
    g = _l("cloud_team_projects"),
    _ = Gm(n.sharedProjectRootId);
  let b;
  e[3] !== n.id || e[4] !== n.isOwnedByDifferentTeamMember || e[5] !== n.source || e[6] !== _ || e[7] !== g ? (b = u2c({
    id: n.id,
    source: n.source,
    sharedProjectRootId: _,
    isOwnedByDifferentTeamMember: n.isOwnedByDifferentTeamMember
  }, g), e[3] = n.id, e[4] = n.isOwnedByDifferentTeamMember, e[5] = n.source, e[6] = _, e[7] = g, e[8] = b) : b = e[8];
  const {
    label: y,
    icon: S
  } = b;
  let k;
  e[9] !== n || e[10] !== f || e[11] !== u ? (k = gKe({
    header: n,
    isRemote: f,
    workspaceMetadataService: u
  }), e[9] = n, e[10] = f, e[11] = u, e[12] = k) : k = e[12];
  const {
      icon: w
    } = k,
    T = !!l,
    I = vFn(n);
  let A;
  e[13] !== n || e[14] !== o || e[15] !== r || e[16] !== i ? (A = () => {
    r?.(n), i?.(n), o?.();
  }, e[13] = n, e[14] = o, e[15] = r, e[16] = i, e[17] = A) : A = e[17];
  const P = A;
  let M;
  e[18] !== n || e[19] !== s ? (M = X => {
    X.stopPropagation(), s?.(n);
  }, e[18] = n, e[19] = s, e[20] = M) : M = e[20];
  const N = M;
  let O;
  e[21] !== d.prLifecycle || e[22] !== d.prUrl || e[23] !== c ? (O = c === !0 && Cjg({
    prUrl: d.prUrl,
    prLifecycle: d.prLifecycle
  }) ? KNt(SGb, {
    prUrl: d.prUrl,
    prLifecycle: d.prLifecycle
  }) : null, e[21] = d.prLifecycle, e[22] = d.prUrl, e[23] = c, e[24] = O) : O = e[24];
  const U = O;
  let j;
  e[25] !== w || e[26] !== U ? (j = U || w ? wGb(kGb, {
    children: [U, w ? KNt(TB.EnvironmentIndicator, {
      envIcon: w,
      variant: "trailing"
    }) : null]
  }) : null, e[25] = w, e[26] = U, e[27] = j) : j = e[27];
  const $ = j;
  let H;
  e[28] !== h ? (H = KNt(Jt, {
    color: "quaternary",
    size: "sm",
    children: h
  }), e[28] = h, e[29] = H) : H = e[29];
  let W;
  e[30] !== S || e[31] !== y || e[32] !== N ? (W = KNt(co, {
    "aria-label": y,
    tone: "tertiary",
    icon: S,
    onClick: N,
    size: "sm"
  }), e[30] = S, e[31] = y, e[32] = N, e[33] = W) : W = e[33];
  let z;
  e[34] !== H || e[35] !== W ? (z = wGb(kGb, {
    children: [H, W]
  }), e[34] = H, e[35] = W, e[36] = z) : z = e[36];
  const K = $ ?? void 0;
  let G;
  e[37] !== d.isArchived || e[38] !== d.status || e[39] !== I || e[40] !== a || e[41] !== T || e[42] !== n ? (G = KNt(ppc, {
    appearance: I,
    hasRunningSubagentWork: a,
    hasUnreadMessages: T,
    header: n,
    isArchived: d.isArchived,
    status: d.status
  }), e[37] = d.isArchived, e[38] = d.status, e[39] = I, e[40] = a, e[41] = T, e[42] = n, e[43] = G) : G = e[43];
  let Y;
  e[44] !== n || e[45] !== f ? (Y = KNt(H7v, {
    header: n,
    isRemote: f,
    showInlineEnvironment: !1
  }), e[44] = n, e[45] = f, e[46] = Y) : Y = e[46];
  let Q;
  return e[47] !== P || e[48] !== z || e[49] !== K || e[50] !== G || e[51] !== Y ? (Q = KNt(Brt, {
    children: KNt(cwe, {
      actions: z,
      beforeEndIcon: K,
      onClick: P,
      stylexStyles: Uix,
      statusIcon: G,
      children: Y
    })
  }), e[47] = P, e[48] = z, e[49] = K, e[50] = G, e[51] = Y, e[52] = Q) : Q = e[52], Q;
}
E();
var $ix = 4320 * 60 * 1e3;
function Isu({
  header: t,
  selectedAgentId: e,
  now: n = Date.now()
}) {
  if (t.id === e) return !1;
  const i = t.status.value,
    r = t.hasUnreadMessages.value;
  if (i === "in_progress" && r) return !0;
  const s = n - $ix;
  return !!(i === "done" && r && t.lastUpdatedAt.value >= s);
}
import { jsx as YNt, Fragment as Hix, jsxs as CGb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Wix = 10;
function Gix(t) {
  const e = usu(19),
    {
      agentFieldsTick: n,
      allAgentHeaders: i,
      rows: r,
      onSelectAgent: s,
      onMarkAgentRead: o,
      onArchiveAgent: a,
      onClose: l,
      showTrailingPr: c
    } = t;
  let u;
  e[0] !== r ? (u = r.map(zix).filter(jf).map(qix), e[0] = r, e[1] = u) : u = e[1];
  const d = uDe(u);
  let h;
  e[2] !== d ? (h = new Set(d), e[2] = d, e[3] = h) : h = e[3];
  const f = vWb(h, i, n);
  let g;
  if (e[4] !== a || e[5] !== l || e[6] !== o || e[7] !== s || e[8] !== f || e[9] !== r || e[10] !== c) {
    let _;
    e[12] !== a || e[13] !== l || e[14] !== o || e[15] !== s || e[16] !== f || e[17] !== c ? (_ = b => {
      const {
        header: y,
        showUnreadDot: S
      } = b;
      return YNt(jix, {
        hasRunningSubagentWork: f.has(y.id),
        header: y,
        onArchive: a,
        onClose: l,
        onMarkRead: o,
        onSelect: s,
        showTrailingPr: c,
        showUnreadDot: S
      }, y.id);
    }, e[12] = a, e[13] = l, e[14] = o, e[15] = s, e[16] = f, e[17] = c, e[18] = _) : _ = e[18], g = r.map(_), e[4] = a, e[5] = l, e[6] = o, e[7] = s, e[8] = f, e[9] = r, e[10] = c, e[11] = g;
  } else g = e[11];
  return g;
}
function qix(t) {
  return t.id;
}
function zix(t) {
  return t.header;
}
function xsu(t) {
  const e = usu(16);
  let n, i, r;
  if (e[0] !== t ? ({
    title: r,
    rows: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]), i.length === 0) return null;
  let s;
  e[4] !== r ? (s = YNt("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-1to6kjf glass-17v7654 glass-1rgtt3y glass-1lfpczk",
    children: YNt(Jt, {
      color: "tertiary",
      size: "sm",
      weight: "regular",
      children: r
    })
  }), e[4] = r, e[5] = s) : s = e[5];
  let o;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    className: "glass-1vnbkiq glass-zboxd6"
  }, e[6] = o) : o = e[6];
  let a;
  e[7] !== n || e[8] !== i ? (a = u => YNt(Gix, {
    ...n,
    rows: i.slice(0, u.effectiveVisible)
  }), e[7] = n, e[8] = i, e[9] = a) : a = e[9];
  let l;
  e[10] !== i.length || e[11] !== a ? (l = YNt(Tvi, {
    className: o.className,
    maxVisible: Wix,
    moreLabel: NCs,
    totalCount: i.length,
    children: a
  }), e[10] = i.length, e[11] = a, e[12] = l) : l = e[12];
  let c;
  return e[13] !== s || e[14] !== l ? (c = CGb(Hix, {
    children: [s, l]
  }), e[13] = s, e[14] = l, e[15] = c) : c = e[15], c;
}
function Vix(t) {
  const e = usu(40),
    {
      allAgentHeaders: n,
      agentFieldsTick: i,
      pinnedAgents: r,
      unreadDoneAgents: s,
      inProgressAgents: o,
      selectedAgentId: a,
      onSelectAgent: l,
      onMarkAgentRead: c,
      onArchiveAgent: u,
      onClose: d,
      showTrailingPr: h
    } = t;
  let p;
  if (e[0] !== r || e[1] !== a) {
    let k;
    e[3] !== a ? (k = w => ({
      header: w,
      showUnreadDot: Isu({
        header: w,
        selectedAgentId: a
      })
    }), e[3] = a, e[4] = k) : k = e[4], p = r.map(k), e[0] = r, e[1] = a, e[2] = p;
  } else p = e[2];
  let f;
  e[5] !== i || e[6] !== n || e[7] !== u || e[8] !== d || e[9] !== c || e[10] !== l || e[11] !== h || e[12] !== p ? (f = YNt(xsu, {
    agentFieldsTick: i,
    allAgentHeaders: n,
    onArchiveAgent: u,
    onClose: d,
    onMarkAgentRead: c,
    onSelectAgent: l,
    rows: p,
    showTrailingPr: h,
    title: "Pinned"
  }), e[5] = i, e[6] = n, e[7] = u, e[8] = d, e[9] = c, e[10] = l, e[11] = h, e[12] = p, e[13] = f) : f = e[13];
  let g;
  e[14] !== o ? (g = o.map(Yix), e[14] = o, e[15] = g) : g = e[15];
  let _;
  e[16] !== i || e[17] !== n || e[18] !== u || e[19] !== d || e[20] !== c || e[21] !== l || e[22] !== h || e[23] !== g ? (_ = YNt(xsu, {
    agentFieldsTick: i,
    allAgentHeaders: n,
    onArchiveAgent: u,
    onClose: d,
    onMarkAgentRead: c,
    onSelectAgent: l,
    rows: g,
    showTrailingPr: h,
    title: "Working"
  }), e[16] = i, e[17] = n, e[18] = u, e[19] = d, e[20] = c, e[21] = l, e[22] = h, e[23] = g, e[24] = _) : _ = e[24];
  let b;
  e[25] !== s ? (b = s.map(Kix), e[25] = s, e[26] = b) : b = e[26];
  let y;
  e[27] !== i || e[28] !== n || e[29] !== u || e[30] !== d || e[31] !== c || e[32] !== l || e[33] !== h || e[34] !== b ? (y = YNt(xsu, {
    agentFieldsTick: i,
    allAgentHeaders: n,
    onArchiveAgent: u,
    onClose: d,
    onMarkAgentRead: c,
    onSelectAgent: l,
    rows: b,
    showTrailingPr: h,
    title: "Unread"
  }), e[27] = i, e[28] = n, e[29] = u, e[30] = d, e[31] = c, e[32] = l, e[33] = h, e[34] = b, e[35] = y) : y = e[35];
  let S;
  return e[36] !== f || e[37] !== _ || e[38] !== y ? (S = CGb($wa, {
    children: [f, _, y]
  }), e[36] = f, e[37] = _, e[38] = y, e[39] = S) : S = e[39], S;
}
function Kix(t) {
  return {
    header: t,
    showUnreadDot: !0
  };
}
function Yix(t) {
  return {
    header: t
  };
}
E(), MP(), Bh(), CL();
import { c as Xix } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useDeferredValue as Qix } from "./react-runtime/react/esm-index-production.js";
E(), F_(), HF();
import { c as Zix } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Asu() {
  const t = Zix(3);
  let e;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = {
    key: Uh.SHOW_TILE_DRAFTS,
    defaultValue: !1,
    decode: Jix
  }, t[0] = e) : e = t[0];
  const [n] = bN(e);
  let i;
  return t[1] !== n ? (i = {
    showTileDrafts: n
  }, t[1] = n, t[2] = i) : i = t[2], i;
}
function Jix(t) {
  return t === "true" ? !0 : t === "false" ? !1 : void 0;
}
pu(), Tce(), QDe(), KV(), kd(), Yn(), HX(), E(), Ns(), Bh();
import { c as erx } from "./react-runtime/react/esm-compiler-runtime-production.js";
QDe(), KV(), Yn(), E(), vb(), oS();
var TGb = {
  showTileDrafts: !1
};
function trx(t) {
  if (t.source !== "draft") return !1;
  const e = t.name?.value?.trim(),
    n = (t.subtitle?.value?.trim().length ?? 0) > 0,
    i = t.conversationState?.value !== void 0;
  return (e === wG || e === "Draft") && !n && !i;
}