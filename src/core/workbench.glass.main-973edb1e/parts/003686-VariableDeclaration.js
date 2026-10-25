var uix = class {
  keys = new Map();
  untrusted = new Set();
  awaitingSend = new Set();
  awaitingAnswer = new Set();
  lastUpdateId = 0;
  removed(t) {
    for (const e of t) {
      const n = d0(e);
      this.awaitingSend.delete(n), this.awaitingAnswer.delete(n);
      const i = this.keys.get(n);
      if (i !== void 0) {
        for (const r of i.unansweredAdds) r.superseded = !0;
        this.release(n);
      }
    }
  }
  queuedAddDropped(t) {
    this.awaitingSend.delete(d0(t));
  }
  awaitSend(t) {
    this.awaitingSend.add(d0(t));
  }
  sentOnWatch(t) {
    this.record(t, void 0);
  }
  sentOnUpdate(t) {
    this.lastUpdateId += 1;
    const e = String(this.lastUpdateId);
    return {
      updateId: e,
      awaited: this.record(t, e)
    };
  }
  rejected(t) {
    const e = [];
    for (const n of t) {
      const i = d0(n),
        r = this.keys.get(i)?.unansweredAdds;
      r?.pop(), this.awaitingAnswer.has(i) && !r?.some(s => !s.superseded) && (this.awaitingAnswer.delete(i), e.push(n));
    }
    return e;
  }
  lostTrack(t) {
    for (const e of t) this.untrusted.add(d0(e));
  }
  matchStaleLimitNack(t) {
    switch (t.kind) {
      case "snapshot":
      case "target-snapshot":
      case "resumed":
        {
          const e = d0(t.key);
          this.awaitingAnswer.delete(e), this.answer(e), this.adds(e).held = !0;
          return;
        }
      case "removed":
        this.awaitingAnswer.delete(d0(t.key)), this.release(d0(t.key));
        return;
      case "malformed":
        this.untrusted.add(d0(t.key));
        return;
      case "nack":
        {
          const e = d0(t.key);
          this.awaitingAnswer.delete(e);
          const n = t.updateId !== void 0,
            i = this.adds(e);
          if (!n && t.reason !== "limit_exceeded" && i.held) {
            i.unansweredAdds.length > 0 && this.untrusted.add(e), this.release(e);
            return;
          }
          const r = this.answer(e, t.updateId);
          return this.release(e), t.reason !== "limit_exceeded" || r?.superseded !== !0 || !n && this.untrusted.has(e) ? void 0 : r.newerAddSent ? (this.awaitingAnswer.add(e), "newerAddSent") : (this.awaitingSend.add(e), "newerAddQueued");
        }
      default:
        return;
    }
  }
  record(t, e) {
    const n = [];
    for (const i of t) {
      const r = d0(i);
      this.adds(r).unansweredAdds.push({
        superseded: !1,
        updateId: e
      }), this.awaitingSend.delete(r) && (this.awaitingAnswer.add(r), n.push(i));
    }
    return n;
  }
  answer(t, e) {
    const n = this.keys.get(t)?.unansweredAdds ?? [],
      i = e === void 0 ? 0 : n.findIndex(s => s.updateId === e),
      [r] = i === -1 ? [] : n.splice(i, 1);
    if (!((r === void 0 || i > 0) && (this.untrusted.add(t), r === void 0))) return {
      superseded: r.superseded,
      newerAddSent: n.slice(i).some(s => !s.superseded)
    };
  }
  release(t) {
    const e = this.keys.get(t);
    e !== void 0 && (e.held = !1, e.unansweredAdds.length === 0 && this.keys.delete(t));
  }
  adds(t) {
    let e = this.keys.get(t);
    return e === void 0 && (e = {
      unansweredAdds: [],
      held: !1
    }, this.keys.set(t, e)), e;
  }
};
E();
var dix = class {
  constructor(t, e, n, i, r, s, o, a = {}) {
    this.api = t, this.clock = e, this.timeoutMs = n, this.connectionId = i, this.stream = r, this.subscriptionOf = s, this.onFailure = o, this.hooks = a;
  }
  aloneRemove = new Map();
  pendingRemove = new Map();
  pendingReAdd = new Map();
  aloneReAdd = new Map();
  aloneAdd = new Map();
  pendingAdd = new Map();
  reAddsInFlight = new Set();
  sending = !1;
  update(t) {
    const e = new Set(),
      n = [];
    for (const i of t.remove) {
      const r = d0(i);
      (!(this.pendingAdd.has(r) || this.aloneAdd.has(r)) || this.pendingRemove.has(r) || this.aloneRemove.has(r)) && e.add(r), this.dropPendingAdd(r) || (this.pendingRemove.set(r, i), n.push(i));
    }
    n.length > 0 && this.hooks.onRemoveQueued?.(n);
    for (const i of t.add) {
      const r = d0(i);
      (e.has(r) ? this.pendingReAdd : this.pendingAdd).set(r, i);
    }
    this.drain();
  }
  removeEachAlone(t) {
    for (const e of t) {
      const n = d0(e);
      this.aloneRemove.set(n, e);
      const i = this.pendingAdd.get(n);
      i !== void 0 && (this.pendingAdd.delete(n), this.pendingReAdd.set(n, i));
    }
    this.drain();
  }
  dropPendingRemoves(t) {
    for (const e of t) this.pendingRemove.delete(d0(e));
  }
  addEachAlone(t) {
    for (const e of t) {
      const n = d0(e);
      this.forgetPendingAdd(n), (this.reAddsInFlight.has(n) ? this.aloneReAdd : this.aloneAdd).set(n, e);
    }
    this.drain();
  }
  dropPendingAdd(t) {
    const e = this.pendingReAdd.get(t) ?? this.aloneReAdd.get(t) ?? this.aloneAdd.get(t) ?? this.pendingAdd.get(t);
    return e === void 0 ? !1 : (this.forgetPendingAdd(t), this.hooks.onQueuedAddDropped?.(e), !0);
  }
  forgetPendingAdd(t) {
    this.pendingReAdd.delete(t), this.aloneReAdd.delete(t), this.aloneAdd.delete(t), this.pendingAdd.delete(t);
  }
  async drain() {
    if (!this.sending) {
      this.sending = !0;
      try {
        for (let t = this.take(); t !== void 0; t = this.take()) await this.send(t);
      } finally {
        this.sending = !1;
      }
    }
  }
  take() {
    if (this.stream.signal.aborted) return;
    const t = this.aloneRemove.entries().next();
    if (t.done !== !0) {
      const [n, i] = t.value;
      return this.aloneRemove.delete(n), {
        add: [],
        remove: [i]
      };
    }
    if (this.pendingRemove.size > 0) return {
      add: [],
      remove: pGb(this.pendingRemove, YZi)
    };
    if (this.reAddsGoAlone()) return {
      add: this.takeReAdds(),
      remove: []
    };
    const e = mGb(this.aloneReAdd) ?? mGb(this.aloneAdd);
    if (e !== void 0) return {
      add: [e],
      remove: []
    };
    if (this.pendingReAdd.size > 0 || this.pendingAdd.size > 0) {
      const n = this.takeReAdds();
      return {
        add: [...n, ...pGb(this.pendingAdd, YZi - n.length)],
        remove: []
      };
    }
  }
  takeReAdds() {
    const t = [...this.pendingReAdd].reverse().slice(0, YZi);
    for (const [e] of t) this.pendingReAdd.delete(e);
    return this.reAddsInFlight = new Set(t.map(([e]) => e)), t.map(([, e]) => e);
  }
  reAddsGoAlone() {
    return this.pendingReAdd.size > 0 && (this.aloneReAdd.size > 0 || this.aloneAdd.size > 0 || [...this.pendingReAdd.values()].some(zNt) && [...this.pendingAdd.values()].some(t => !zNt(t)));
  }
  async send(t) {
    const e = Ssu(this.clock, this.timeoutMs, this.stream),
      n = t.add.length > 0 ? this.hooks.recordAdds?.(t.add) : void 0;
    try {
      await this.api.updateWatchChangeSyncSubscriptions(this.connectionId, {
        add: t.add.map(this.subscriptionOf),
        remove: t.remove,
        ...(n === void 0 ? {} : {
          updateId: n
        })
      }, this.stream.signal);
    } catch (i) {
      this.onFailure(t, i);
    } finally {
      e.abort(), this.reAddsInFlight = new Set();
    }
  }
};
function pGb(t, e) {
  const n = [];
  for (const [i, r] of t) {
    if (n.length >= e) break;
    t.delete(i), n.push(r);
  }
  return n;
}
function mGb(t) {
  const e = t.entries().next();
  if (e.done === !0) return;
  const [n, i] = e.value;
  return t.delete(n), i;
}
var hix = 2,
  fGb = 6,
  pix = 6e5,
  mix = 3e4,
  fix = 3e5,
  gix = 3e4,
  vix = new Map([["not_found", 5], ["limit_exceeded", 7]]),
  _ix = 3,
  bix = 9e4,
  yix = class {
    constructor(t, e, n, i, r, s, o, a, l) {
      this.api = t, this.clock = e, this.tuning = n, this.capped = i, this.forgetRefused = r, this.failures = s, this.hardening = o, this.afterEverySlotFailed = a, this.host = l;
    }
    slots = new Map();
    desired = new Map();
    openedOnStream = new Map();
    abort = new AbortController();
    updates;
    streamAbort;
    started = !1;
    failingEverySlot = !1;
    snapshotDeadlines = new Map();
    backoffRetries = new Map();
    retriesSent = new Set();
    refusalRetries = new Map();
    resumesSent = new Set();
    snapshotsDue = new Set();
    floorWait = new zeo();
    sessionlessError;
    sessionlessWait = new zeo();
    sessionlessWakePending = !1;
    offlineWait = new zeo();
    onlineJitterWait = new zeo();
    get subscriptionCount() {
      return this.desired.size;
    }
    attach(t) {
      const e = d0(t.key);
      this.slots.set(e, t), this.desired.set(e, t.key), !this.started && !this.failingEverySlot && this.startRun(), this.updates !== void 0 && this.hardening.snapshotDeadlineOnAttach && this.armSnapshotDeadline(e), this.updates?.update({
        add: [t.key],
        remove: []
      }), this.sessionlessError !== void 0 && (t.failPendingRetry(this.sessionlessError), this.wakeFromSessionlessFloor());
    }
    get reconnectFloorPending() {
      return this.floorWait.waiting || this.offlineWait.waiting || this.onlineJitterWait.waiting;
    }
    detach(t) {
      const e = this.desired.get(t);
      this.forget(t), e !== void 0 && this.updates?.update({
        add: [],
        remove: [e]
      }), this.stopIfEmpty();
    }
    dropRefused(t) {
      this.forget(t), this.updates?.dropPendingAdd(t), this.openedOnStream.delete(t), this.stopIfEmpty();
    }
    refuseAdd(t, e) {
      const n = d0(t),
        i = this.slots.get(n);
      this.dropRefused(n), i !== void 0 && (this.failures.fatal(e, t), this.forgetRefused === void 0 ? i.fail(e) : this.forgetRefused(i, e));
    }
    forget(t) {
      this.slots.delete(t), this.desired.delete(t), this.clearSnapshotDeadline(t), this.clearBackoffRetry(t), this.resumesSent.delete(t), this.snapshotsDue.delete(t), this.refusalRetries.delete(t);
    }
    stopIfEmpty() {
      this.desired.size === 0 && this.stopRun();
    }
    stopAndFailEverySlot(t) {
      this.failures.fatal(t);
      const e = [...this.slots.values()].filter(n => !this.hardening.rebalanceAfterFatal || !n.isParked());
      this.stopRun(), this.failingEverySlot = !0;
      for (const n of e) n.fail(t);
      this.failingEverySlot = !1, this.subscribable().length > 0 && this.startRun(), this.hardening.rebalanceAfterFatal && this.afterEverySlotFailed();
    }
    resubscribe(t) {
      this.retriesSent.delete(d0(t)), this.sendResubscribe(t);
    }
    sendResubscribe(t) {
      const e = d0(t);
      this.desired.has(e) && (this.armSnapshotDeadline(e), this.updates?.update({
        add: [t],
        remove: [t]
      }));
    }
    stop() {
      this.stopRun();
      for (const t of this.slots.values()) t.stop();
      this.slots.clear(), this.desired.clear();
    }
    startRun() {
      if (this.started || this.desired.size === 0) return;
      const t = this.abort;
      this.started = !0, this.run(t).then(() => {
        this.abort === t && (this.started = !1);
      });
    }
    stopRun() {
      const t = this.abort;
      this.abort = new AbortController(), this.started = !1, this.endSessionlessHold(), t.abort(), this.streamAbort?.abort(), this.streamAbort = void 0, this.updates = void 0, this.forgetInFlightSubscriptions();
    }
    onUpdateFailure(t, e, n, i) {
      if (this.updates !== t) return;
      if (i instanceof sGb) {
        const o = e?.rejected(n.add) ?? [];
        t.dropPendingRemoves(n.add), n.remove.length > 1 ? t.removeEachAlone(n.remove) : n.remove.length === 1 && t.stream.abort();
        const a = n.add.filter(l => this.desired.has(d0(l)));
        if (n.add.length > 1) {
          const l = a.filter(u => this.isParked(d0(u))),
            c = a.filter(u => !l.includes(u));
          for (const u of o.filter(d => c.includes(d))) this.clearSnapshotDeadline(d0(u)), e?.awaitSend(u);
          t.addEachAlone(c);
          for (const u of l) this.dropRefused(d0(u));
        } else for (const l of a) this.refuseAdd(l, i);
        return;
      }
      if (e?.lostTrack(n.add), i instanceof RHn) {
        this.stopAndFailEverySlot(i);
        return;
      }
      const r = [...n.add, ...n.remove],
        s = o => this.retriesSent.has(d0(o));
      if (r.every(s)) {
        for (const o of r) t.dropPendingAdd(d0(o));
        for (const o of r) s(o) && this.resubscribeAfterBackoff(o);
        return;
      }
      r.some(o => this.desired.has(d0(o))) && t.stream.abort();
    }
    armSnapshotDeadline(t) {
      this.clearSnapshotDeadline(t), this.streamAbort !== void 0 && this.snapshotDeadlines.set(t, Ssu(this.clock, this.tuning.watchdogMs, this.streamAbort));
    }
    clearSnapshotDeadline(t) {
      this.snapshotDeadlines.get(t)?.abort(), this.snapshotDeadlines.delete(t);
    }
    resubscribeAfterBackoff(t) {
      this.resubscribeAfter(t, this.nextBackoffDelayMs(d0(t)));
    }
    nextBackoffDelayMs(t) {
      return IWb(this.tuning, this.nextBackoffStreak(t));
    }
    nextBackoffStreak(t) {
      return (this.backoffRetries.get(t)?.streak ?? 0) + 1;
    }
    resubscribeAfter(t, e, n) {
      const i = d0(t);
      this.clearSnapshotDeadline(i);
      const r = this.nextBackoffStreak(i);
      this.backoffRetries.get(i)?.timer.abort(), this.backoffRetries.set(i, {
        streak: r,
        timer: PHn(this.clock, e, () => {
          this.retriesSent.add(i), this.sendResubscribe(t);
        })
      });
      const s = this.slots.get(i);
      n === void 0 ? s?.markConnecting() : s?.failPendingRetry(n);
    }
    settleBackoffRetry(t) {
      const e = this.backoffRetries.get(t);
      e !== void 0 && (e.timer.abort(), e.timer = PHn(this.clock, this.tuning.backoffCapMs, () => {
        this.backoffRetries.delete(t);
      }));
    }
    clearBackoffRetry(t) {
      this.backoffRetries.get(t)?.timer.abort(), this.backoffRetries.delete(t), this.retriesSent.delete(t);
    }
    takeNackRetry(t, e) {
      if (e === "unavailable") return {
        delayMs: this.nextBackoffDelayMs(t),
        polled: !1
      };
      const n = this.refusalRetries.get(t) ?? 0;
      if (this.isCappedLimit(e)) return n >= _ix ? void 0 : (this.refusalRetries.set(t, n + 1), {
        delayMs: bix * 2 ** n + this.tuning.random() * VZi,
        polled: !0
      });
      const i = this.hardening.retryRefusedSubscriptions ? vix.get(e) : void 0;
      if (!(i === void 0 || n >= i)) return this.refusalRetries.set(t, n + 1), {
        delayMs: this.nextBackoffDelayMs(t),
        polled: !1
      };
    }
    isCappedLimit(t) {
      return t === "limit_exceeded" && this.capped;
    }
    forgetInFlightSubscriptions() {
      for (const t of this.snapshotDeadlines.values()) t.abort();
      this.snapshotDeadlines.clear();
      for (const t of this.backoffRetries.values()) t.timer.abort();
      this.backoffRetries.clear(), this.retriesSent.clear(), this.resumesSent.clear();
    }
    async run(t) {
      const e = t.signal;
      let n = 0,
        i = 0,
        r = 0,
        s = {
          attempt: 0,
          afterOffline: !1
        };
      for (; !e.aborted && this.desired.size > 0;) {
        const {
          sessionAt: o,
          endedByServer: a
        } = await this.runOneStream(t, s);
        if (e.aborted) break;
        const l = o === void 0 && !a;
        o !== void 0 ? r = 0 : l && (r += 1);
        const c = l ? this.afterSessionlessStream(r) : 0;
        if (e.aborted) break;
        const u = o !== void 0 && this.clock.now() - o >= this.tuning.backoffCapMs;
        this.forgetInFlightSubscriptions(), n = u ? 1 : n + 1;
        const d = o !== void 0 && !a;
        u && a ? i = 0 : d && (i += 1);
        for (const f of this.slots.values()) f.markConnecting();
        const h = this.hardening.escalateReconnects && d ? xWb(this.tuning, i) : 0;
        await this.clock.delay(IWb(this.tuning, n, this.tuning.reconnectBackoffBaseMs), e), c > 0 ? await this.waitOutSessionlessFloor(c, e) : h > 0 && !e.aborted && !this.host.watchedFromVisiblePage() && (await this.waitOutFloor(h, e));
        const p = this.hardening.pauseReconnectsWhileOffline && !e.aborted && this.offlineHoldApplies();
        p && (await this.waitOutOfflinePause(e)), s = {
          attempt: n,
          afterOffline: p
        };
      }
    }
    networkOnline() {
      this.wakeFromSessionlessFloor(), this.offlineWait.wake();
    }
    wakeFromOfflinePause() {
      this.offlineWait.wake(), this.onlineJitterWait.wake();
    }
    offlineHoldApplies() {
      return this.host.isOffline() && !this.host.watchedFromVisiblePage();
    }
    async waitOutOfflinePause(t) {
      const e = this.clock.now() + fix;
      try {
        await this.offlineWait.wait(t, async n => {
          for (this.setReconnectFloorPending(!0); !n.aborted && this.offlineHoldApplies() && this.clock.now() < e;) await this.clock.delay(Math.min(gix, e - this.clock.now()), n);
        }), !t.aborted && !this.host.watchedFromVisiblePage() && (await this.onlineJitterWait.wait(t, n => this.clock.delay(this.tuning.random() * VZi, n)));
      } finally {
        this.setReconnectFloorPending(!1);
      }
    }
    afterSessionlessStream(t) {
      if (this.failures.noSession(t), !this.hardening.parkSessionlessStreams || t < hix) return 0;
      const e = new RHn(`no frame arrived on ${t} streams since the last session`, {
        code: "no_session"
      });
      this.sessionlessError = e, t === fGb && this.failures.fatal(e);
      for (const n of [...this.slots.values()]) n.isParked() || n.failPendingRetry(e);
      return t >= fGb ? pix + this.tuning.random() * VZi : xWb(this.tuning, t);
    }
    wakeFromFloor() {
      this.floorWait.wake();
    }
    wakeFromSessionlessFloor() {
      !this.sessionlessWait.wake() && this.sessionlessError !== void 0 && (this.sessionlessWakePending = !0);
    }
    endSessionlessHold() {
      this.sessionlessError = void 0, this.sessionlessWakePending = !1;
    }
    async waitOutSessionlessFloor(t, e) {
      const n = this.sessionlessWakePending;
      this.sessionlessWakePending = !1, await this.sessionlessWait.wait(e, async i => {
        const r = Math.min(t, mix);
        await this.clock.delay(r, e), n || (await this.clock.delay(t - r, i));
      });
    }
    async waitOutFloor(t, e) {
      try {
        await this.floorWait.wait(e, n => (this.setReconnectFloorPending(!0), this.clock.delay(t, n)));
      } finally {
        this.setReconnectFloorPending(!1);
      }
    }
    setReconnectFloorPending(t) {
      for (const e of [...this.slots.values()]) e.setReconnectFloorPending(t);
    }
    async runOneStream(t, e) {
      const n = t.signal,
        i = new AbortController();
      this.streamAbort = i;
      const r = () => i.abort();
      n.addEventListener("abort", r, {
        once: !0
      });
      let s,
        o = !1;
      try {
        const a = this.subscribable();
        this.openedOnStream = new Map(a.map(d => [d0(d), d]));
        const l = this.hardening.retireStaleLimitNacks && !this.capped ? new uix() : void 0;
        l?.sentOnWatch(a);
        const u = this.api.watchChangeSyncEventsV2(a.map(d => this.subscriptionOf(d)), i.signal, e)[Symbol.asyncIterator]();
        try {
          for (; !n.aborted;) {
            const d = Ssu(this.clock, this.tuning.watchdogMs, i);
            let h;
            try {
              h = await u.next();
            } catch (p) {
              throw o = !i.signal.aborted, p;
            } finally {
              d.abort();
            }
            if (h.done === !0) {
              o = !i.signal.aborted;
              break;
            }
            if (n.aborted || this.abort !== t) break;
            this.dispatch(h.value, i, l), h.value.kind === "session" && (s = this.clock.now());
          }
        } finally {
          i.abort(), u.return?.().catch(() => {});
        }
      } catch (a) {
        !n.aborted && a instanceof RHn && this.stopAndFailEverySlot(a);
      } finally {
        n.removeEventListener("abort", r), i.abort(), this.streamAbort === i && (this.streamAbort = void 0);
      }
      return {
        sessionAt: s,
        endedByServer: o
      };
    }
    dispatch(t, e, n) {
      const i = n?.matchStaleLimitNack(t);
      switch (t.kind) {
        case "session":
          {
            const r = new dix(this.api, this.clock, this.tuning.watchdogMs, t.connectionId, e, s => this.subscriptionOf(s), (s, o) => this.onUpdateFailure(r, n, s, o), {
              onRemoveQueued: s => n?.removed(s),
              onQueuedAddDropped: s => n?.queuedAddDropped(s),
              recordAdds: s => {
                const o = n?.sentOnUpdate(s);
                for (const a of o?.awaited ?? []) this.holdForNewerAdd(d0(a));
                return o?.updateId;
              }
            });
            this.updates = r, this.endSessionlessHold(), this.catchUpDesiredSubscriptions(r);
            return;
          }
        case "heartbeat":
          for (const r of this.slots.values()) r.handle(t);
          return;
        case "snapshot":
        case "target-snapshot":
          {
            const r = d0(t.key);
            this.resumesSent.delete(r) && this.failures.resumeFailed("answered_with_snapshot", t.key), this.snapshotsDue.delete(r), this.refusalRetries.delete(r), this.clearSnapshotDeadline(r), this.settleBackoffRetry(r), this.slots.get(r)?.handle({
              kind: "snapshot",
              snapshot: t.snapshot
            });
            return;
          }
        case "resumed":
          {
            const r = d0(t.key);
            if (this.resumesSent.delete(r), this.snapshotsDue.has(r)) return;
            this.refusalRetries.delete(r), this.clearSnapshotDeadline(r), this.settleBackoffRetry(r), this.slots.get(r)?.handleResumed();
            return;
          }
        case "event":
          this.slots.get(d0(t.key))?.handle({
            kind: "event",
            envelope: t.envelope
          });
          return;
        case "nack":
          {
            const r = d0(t.key);
            if (this.isCappedLimit(t.reason) && !this.hardening.refuseCappedLimitExceeded && this.desired.has(r)) {
              this.failures.retriedNack(t.reason, t.key), e.abort();
              return;
            }
            if (i !== void 0) {
              i === "newerAddSent" ? this.holdForNewerAdd(r) : (!this.desired.has(r) || this.isParked(r)) && n?.queuedAddDropped(t.key);
              return;
            }
            const s = this.slots.get(r),
              o = new RHn(`${t.reason}: ${t.message}`, {
                nackReason: t.reason
              }),
              a = this.desired.has(r) && !this.isParked(r) ? this.takeNackRetry(r, t.reason) : void 0;
            if (a !== void 0) {
              this.failures.retriedNack(t.reason, t.key), this.resubscribeAfter(t.key, a.delayMs, a.polled ? o : void 0);
              return;
            }
            if (this.forgetRefused === void 0) {
              this.clearSnapshotDeadline(r), this.clearBackoffRetry(r), this.updates?.dropPendingAdd(r), s !== void 0 && (this.failures.fatal(o, t.key), s.fail(o));
              return;
            }
            this.refuseAdd(t.key, o);
            return;
          }
        case "malformed":
          {
            if (this.failures.parseFailure(t.frame, t.key), !this.hardening.isolateMalformedFrames) throw new vue(t.frame);
            const r = d0(t.key);
            this.desired.has(r) && !this.isParked(r) && (this.snapshotsDue.add(r), this.resubscribeAfterBackoff(t.key));
            return;
          }
        case "removed":
          {
            const r = d0(t.key);
            this.slots.get(r)?.markConnecting(), this.desired.has(r) && this.armSnapshotDeadline(r);
            return;
          }
      }
    }
    catchUpDesiredSubscriptions(t) {
      const e = this.openedOnStream,
        n = this.subscribable().filter(i => !e.has(d0(i)));
      if (this.hardening.snapshotDeadlineOnAttach) for (const i of n) this.armSnapshotDeadline(d0(i));
      t.update({
        add: n,
        remove: [...e.values()].filter(i => !this.desired.has(d0(i)))
      });
    }
    holdForNewerAdd(t) {
      this.desired.has(t) && !this.isParked(t) && this.armSnapshotDeadline(t);
    }
    subscribable() {
      return [...this.desired].filter(([t]) => !this.isParked(t)).map(([, t]) => t);
    }
    isParked(t) {
      return this.slots.get(t)?.isParked() === !0;
    }
    subscriptionOf(t) {
      if (zNt(t)) return t;
      const e = d0(t),
        n = this.snapshotsDue.has(e) ? void 0 : this.slots.get(e)?.resumeCursor();
      return n === void 0 ? (this.resumesSent.delete(e), t) : (this.resumesSent.add(e), {
        ...t,
        resume: n
      });
    }
  };
E();