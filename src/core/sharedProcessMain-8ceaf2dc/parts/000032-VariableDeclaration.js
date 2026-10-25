var a9 = class {
    constructor(e, t) {
      this.reconnectionToken = e, this.millisSinceLastIncomingData = t, this.type = 0;
    }
  },
  c9 = class {
    constructor(e, t, i, r) {
      this.reconnectionToken = e, this.millisSinceLastIncomingData = t, this.durationSeconds = i, this.cancellableTimer = r, this.type = 1;
    }
    skipWait() {
      this.cancellableTimer.cancel();
    }
  },
  l9 = class {
    constructor(e, t, i) {
      this.reconnectionToken = e, this.millisSinceLastIncomingData = t, this.attempt = i, this.type = 2;
    }
  },
  rm = class {
    constructor(e, t, i) {
      this.reconnectionToken = e, this.millisSinceLastIncomingData = t, this.attempt = i, this.type = 4;
    }
  },
  u9 = class {
    constructor(e, t, i, r, s) {
      this.reconnectionToken = e, this.millisSinceLastIncomingData = t, this.attempt = i, this.handled = r, this.reason = s, this.type = 3;
    }
  },
  ei = class ye extends $ {
    constructor(t, i, r, s, n, o) {
      if (super(), this._remoteAuthority = t, this._connectionType = i, this._options = r, this.reconnectionToken = s, this.protocol = n, this._onDidStateChange = this._register(new D()), this.onDidStateChange = this._onDidStateChange.event, this._permanentFailure = !1, this._isReconnecting = !1, this._reconnectGainPublished = !1, this._reconnectAfterCurrent = !1, this._reconnectPaused = !1, this._isDormant = !1, this._dormancyResumeInFlight = !1, this._dormancyResumeSocketClosed = !1, this._isDisposed = !1, this._reconnectionFailureIsFatal = o.reconnectionFailureIsFatal, this._onDidStateChange.fire(new rm(this.reconnectionToken, 0, 0)), this._register(n.onSocketClose(a => {
        if (this._isDormant) {
          this._dormancyResumeInFlight && (this._dormancyResumeSocketClosed = !0);
          return;
        }
        const c = rs(this._connectionType, this.reconnectionToken, !0);
        a ? a.type === 0 ? (this._lastSocketCloseError = a.error, this._options.logService.info(`${c} received socket close event (hadError: ${a.hadError}).`), a.error && this._options.logService.error(a.error)) : (this._lastSocketCloseError = void 0, this._options.logService.info(`${c} received socket close event (wasClean: ${a.wasClean}, code: ${a.code}, reason: ${a.reason}).`), a.event && this._options.logService.error(a.event)) : (this._lastSocketCloseError = void 0, this._options.logService.info(`${c} received socket close event.`)), this._requestReconnect();
      })), this._register(n.onSocketTimeout(a => {
        if (this._isDormant) return;
        const c = rs(this._connectionType, this.reconnectionToken, !0);
        this._options.logService.info(`${c} received socket timeout event (unacknowledgedMsgCount: ${a.unacknowledgedMsgCount}, timeSinceOldestUnacknowledgedMsg: ${a.timeSinceOldestUnacknowledgedMsg}, timeSinceLastReceivedSomeData: ${a.timeSinceLastReceivedSomeData}).`), this._requestReconnect();
      })), ye._instances.push(this), this._register(pe(() => {
        const a = ye._instances.indexOf(this);
        a >= 0 && ye._instances.splice(a, 1), !ye._instances.some(c => c._remoteAuthority === this._remoteAuthority) && !ye._dormancyOperationByAuthority.has(this._remoteAuthority) && (ye._openDormancyAdmission(this._remoteAuthority), ye._authoritiesDesiredDormant.delete(this._remoteAuthority), ye._authorityDormancyGeneration.delete(this._remoteAuthority));
      })), ye._dormantAuthorities.has(this._remoteAuthority) && (this._isDormant = !0, this._reconnectPaused = !0, this.protocol.suspend()), o.inheritAuthorityPermanentFailure !== !1) {
        const a = ye._getPermanentFailureState(this._remoteAuthority);
        a && this._gotoPermanentFailure(a.millisSinceLastIncomingData, a.attempt, a.handled, a.reason);
      } else ye.clearPermanentFailure(this._remoteAuthority);
    }
    static triggerPermanentFailure(t, i, r, s, n) {
      const o = {
        millisSinceLastIncomingData: i,
        attempt: r,
        handled: s,
        reason: Z1(n),
        kind: e9(n)
      };
      this._permanentFailureByKey.set(t, o), this._instances.forEach(a => {
        a.getRemoteAuthority() === t && a._gotoPermanentFailure(o.millisSinceLastIncomingData, o.attempt, o.handled, o.reason);
      });
    }
    static debugTriggerReconnection() {
      this._instances.forEach(t => t._beginReconnecting());
    }
    static clearPermanentFailure(t) {
      this._permanentFailureByKey.delete(t), this._debugReconnectPermanentFailureAuthorities.delete(t), this._instances.forEach(i => {
        i.getRemoteAuthority() === t && (i._permanentFailure = !1);
      });
    }
    static debugPauseSocketWriting() {
      this._instances.forEach(t => t._pauseSocketWriting());
    }
    static debugTriggerPermanentDisconnect(t) {
      this._debugReconnectPermanentFailureAuthorities.add(t), this._instances.forEach(i => {
        i.getRemoteAuthority() === t && i._disposeSocketForDebugDisconnect();
      });
    }
    static debugTriggerConnectionDrop(t) {
      this._instances.forEach(i => {
        i.getRemoteAuthority() === t && i._disposeSocketForDebugDisconnect();
      });
    }
    static _closeDormancyAdmission(t) {
      this._dormantAuthorities.has(t) || (this._dormantAuthorities.add(t), this._authorityWakeWaiters.set(t, _c()));
    }
    static _openDormancyAdmission(t) {
      this._dormantAuthorities.delete(t), this._authorityWakeWaiters.get(t)?.resolve(), this._authorityWakeWaiters.delete(t);
    }
    static _recordDormancyIntent(t, i) {
      i ? this._authoritiesDesiredDormant.add(t) : this._authoritiesDesiredDormant.delete(t);
      const r = (this._authorityDormancyGeneration.get(t) ?? 0) + 1;
      return this._authorityDormancyGeneration.set(t, r), r;
    }
    static _queueDormancyOperation(t, i) {
      const s = (this._dormancyOperationByAuthority.get(t) ?? Promise.resolve()).catch(() => {}).then(i),
        n = s.then(() => {}, () => {});
      return this._dormancyOperationByAuthority.set(t, n), n.finally(() => {
        this._dormancyOperationByAuthority.get(t) === n && (this._dormancyOperationByAuthority.delete(t), this._instances.some(o => o._remoteAuthority === t) || (this._openDormancyAdmission(t), this._authoritiesDesiredDormant.delete(t), this._authorityDormancyGeneration.delete(t)));
      }), s;
    }
    static whenAuthorityLeavesDormancy(t) {
      if (this._dormantAuthorities.has(t)) return (async () => {
        for (; this._dormantAuthorities.has(t);) {
          const i = this._authorityWakeWaiters.get(t);
          if (!i) throw new Error(`Dormant authority ${t} has no wake waiter`);
          await i.promise;
        }
      })();
    }
    static async suspendAllForDormancy(t) {
      this._closeDormancyAdmission(t);
      const i = this._recordDormancyIntent(t, !0);
      return this._queueDormancyOperation(t, async () => {
        let r = 0;
        const s = new Set();
        for (;;) {
          const n = this._instances.filter(a => a.getRemoteAuthority() === t && !a._isDisposed && !a._isDormant && !s.has(a));
          if (n.length === 0) return !this._instances.some(c => c.getRemoteAuthority() === t && !c._isDisposed) && this._authorityDormancyGeneration.get(t) === i && (this._openDormancyAdmission(t), this._authoritiesDesiredDormant.delete(t), this._authorityDormancyGeneration.delete(t)), r;
          n.forEach(a => s.add(a));
          const o = await Promise.all(n.map(a => a._suspendForDormancy()));
          if (r += o.filter(Boolean).length, o.some(a => !a)) {
            const a = new Set();
            let c = !0;
            for (;;) {
              const l = this._instances.filter(d => d.getRemoteAuthority() === t && !d._isDisposed && d._isDormant && !a.has(d));
              if (l.length === 0) break;
              if (l.forEach(d => a.add(d)), (await Promise.all(l.map(d => d._resumeFromDormancy()))).some(d => !d)) {
                c = !1;
                break;
              }
            }
            return c && this._authorityDormancyGeneration.get(t) === i ? (this._authoritiesDesiredDormant.delete(t), this._authorityDormancyGeneration.delete(t), this._openDormancyAdmission(t), 0) : this._authorityDormancyGeneration.get(t) === i ? -1 : 0;
          }
        }
      });
    }
    static async resumeAllFromDormancy(t) {
      const i = this._recordDormancyIntent(t, !1);
      return this._queueDormancyOperation(t, async () => {
        this.clearPermanentFailure(t);
        const r = new Set();
        let s = !1,
          n = !0;
        for (;;) {
          const a = this._instances.filter(l => l.getRemoteAuthority() === t && !l._isDisposed && l._isDormant && !r.has(l));
          if (a.length === 0) break;
          if (s = !0, a.forEach(l => r.add(l)), (await Promise.all(a.map(l => l._resumeFromDormancy()))).some(l => !l)) {
            n = !1;
            break;
          }
        }
        if (!s) {
          const a = this._instances.some(c => c.getRemoteAuthority() === t && !c._isDisposed && !c._isPermanentFailure && !c.protocol.isSuspended);
          return this._authorityDormancyGeneration.get(t) === i && !this._authoritiesDesiredDormant.has(t) ? (this._openDormancyAdmission(t), this._authorityDormancyGeneration.delete(t), a) : !1;
        }
        if (n && this._authorityDormancyGeneration.get(t) === i && !this._authoritiesDesiredDormant.has(t)) return this._openDormancyAdmission(t), this._authorityDormancyGeneration.delete(t), !0;
        this._closeDormancyAdmission(t);
        const o = this._instances.filter(a => a.getRemoteAuthority() === t && !a._isDisposed);
        return await Promise.all(o.map(a => a._suspendForDormancy())), this._authorityDormancyGeneration.get(t) === i && this._authoritiesDesiredDormant.add(t), !1;
      });
    }
    static isDormant(t) {
      return this._instances.some(i => i.getRemoteAuthority() === t && i._isDormant);
    }
    static getPermanentFailureKind(t) {
      return this._getPermanentFailureState(t)?.kind;
    }
    static _abandonDormancyAfterServerStateLoss(t) {
      const i = this._recordDormancyIntent(t, !1);
      return this._queueDormancyOperation(t, async () => {
        if (this._authorityDormancyGeneration.get(t) === i) {
          for (const r of this._instances) r.getRemoteAuthority() === t && !r._isDisposed && (r._isDormant = !1);
          this._openDormancyAdmission(t), this._authoritiesDesiredDormant.delete(t), this._authorityDormancyGeneration.delete(t);
        }
      });
    }
    static getDormantQueueStats(t) {
      let i = 0,
        r = 0,
        s = 0;
      for (const n of this._instances) {
        if (n.getRemoteAuthority() !== t || n._isDisposed || !n._isDormant) continue;
        i++;
        const o = n.protocol.getOutgoingQueueStats();
        r += o.messageCount, s += o.byteSize;
      }
      return {
        connections: i,
        queuedMessages: r,
        queuedBytes: s
      };
    }
    getRemoteAuthority() {
      return this._remoteAuthority;
    }
    static notifySystemSuspended() {
      this._systemSuspended = !0, this._systemPowerGeneration++;
      for (const t of this._instances) t._isBackgroundComposerConnection() && t._reconnectWait?.cancel();
      this._onDidChangeSystemPower.fire();
    }
    static notifySystemResumed() {
      this._systemSuspended = !1, this._systemPowerGeneration++, this._onDidChangeSystemPower.fire();
    }
    static isSystemSuspended() {
      return this._systemSuspended;
    }
    get _isPermanentFailure() {
      return this._permanentFailure || ye._getPermanentFailureState(this.getRemoteAuthority()) !== void 0;
    }
    dispose() {
      this._isDisposed = !0, this._cancelActiveReconnectWork(), super.dispose();
    }
    cancelReconnect() {
      return this._reconnectPaused = !0, this._cancelActiveReconnectWork(), this._reconnectingPromise ?? Promise.resolve();
    }
    async retryNow() {
      if (this._isDormant || ye._dormantAuthorities.has(this._remoteAuthority)) {
        if (this._permanentFailure = !1, ye.clearPermanentFailure(this._remoteAuthority), !(await ye.resumeAllFromDormancy(this._remoteAuthority))) {
          if (ye.getPermanentFailureKind(this._remoteAuthority) === "serverStateLost") {
            await ye._abandonDormancyAfterServerStateLoss(this._remoteAuthority);
            return;
          }
          throw new Error(`Failed to resume all dormant connections for ${this._remoteAuthority}`);
        }
        return;
      }
      this._reconnectPaused && (await this._reconnectingPromise, this._reconnectPaused = !1), this._permanentFailure = !1, ye.clearPermanentFailure(this.getRemoteAuthority()), await this._beginReconnecting();
    }
    async _suspendForDormancy() {
      if (this._isDisposed || this._isDormant || (this._isDormant = !0, this._reconnectPaused = !0, this._cancelActiveReconnectWork(), await this._reconnectingPromise, this._isDisposed || !this._isDormant)) return !1;
      this._reconnectPaused = !0;
      try {
        this.protocol.suspend();
      } catch (t) {
        return this._options.logService.error(`${rs(this._connectionType, this.reconnectionToken, !0)} failed to suspend for dormancy. Error: ${At(t)}`), !1;
      }
      return this._options.logService.info(`${rs(this._connectionType, this.reconnectionToken, !0)} suspended for dormancy; the pod lease for this connection is released until it resumes.`), !0;
    }
    async _resumeFromDormancy() {
      if (!this._isDormant) return !0;
      if (this._isDisposed || (this._reconnectPaused = !1, await this._reconnectingPromise, this._isDisposed)) return !1;
      let t = !1;
      this._dormancyResumeInFlight = !0, this._dormancyResumeSocketClosed = !1;
      const i = this.onDidStateChange(n => {
        n.type === 4 && (t = !0, this._isDormant = !1);
      });
      let r = !1;
      const s = setTimeout(() => {
        r = !0, this._reconnectPaused = !0, this._cancelActiveReconnectWork();
      }, $b);
      try {
        await this._beginReconnecting();
      } finally {
        clearTimeout(s), this._dormancyResumeInFlight = !1, i.dispose();
      }
      return t && !r;
    }
    _cancelActiveReconnectWork() {
      this._reconnectWait?.cancel(), this._reconnectCancellation?.cancel();
    }
    _requestReconnect() {
      if (this._isReconnecting && this._reconnectGainPublished) {
        this._reconnectAfterCurrent = !0;
        return;
      }
      this._beginReconnecting();
    }
    _beginReconnecting() {
      const t = this._reconnectingPromise;
      if (t) return t;
      this._isReconnecting = !0, this._reconnectGainPublished = !1;
      const i = new Mt();
      this._reconnectCancellation = i;
      const r = this._runReconnectingLoop(i.token).finally(() => {
        this._reconnectCancellation === i && (this._reconnectCancellation = void 0), i.dispose(), this._reconnectingPromise === r && (this._reconnectingPromise = void 0, this._isReconnecting = !1);
        const s = this._reconnectAfterCurrent;
        this._reconnectAfterCurrent = !1, this._reconnectGainPublished = !1, s && !this._isDisposed && !this._isDormant && !this._reconnectPaused && this._beginReconnecting();
      });
      return this._reconnectingPromise = r, r;
    }
    _isBackgroundComposerConnection() {
      const t = this.getRemoteAuthority();
      return !!(t && Mb(t) !== void 0);
    }
    async _runReconnectingLoop(t) {
      if (this._isPermanentFailure || this._isDisposed || this._reconnectPaused) return;
      const i = rs(this._connectionType, this.reconnectionToken, !0);
      this._options.logService.info(`${i} starting reconnecting loop. You can get more information with the trace log level.`), this._onDidStateChange.fire(new a9(this.reconnectionToken, this.protocol.getMillisSinceLastIncomingData()));
      const r = [0, 5, 5, 10, 10, 10, 10, 10, 30, 30, 30, 30, 60, 60, 60, 60, 120],
        s = Date.now();
      let n = s,
        o = -1,
        a = 0;
      const c = this._isBackgroundComposerConnection();
      let l,
        h = ye._systemPowerGeneration;
      const d = async f => {
        if (!c || Ou(f)) return "giveUp";
        const p = this._options.systemResumeGraceMs ?? Wb;
        return (await this._waitForSystemPowerChange(h, p, t)) ? (this._options.logService.info(`${i} The system resumed as this reconnect was giving up; retrying instead.`), l = Date.now(), o = -1, "retry") : this._shouldStopReconnect(t) ? "stop" : "giveUp";
      };
      do {
        o++;
        const f = l !== void 0 ? o === 0 ? 0 : Vb : o < r.length ? r[o] : r[r.length - 1];
        try {
          if (f > 0) {
            const w = o9(f);
            this._reconnectWait = w, this._onDidStateChange.fire(new c9(this.reconnectionToken, this.protocol.getMillisSinceLastIncomingData(), f, w)), this._options.logService.info(`${i} waiting for ${f} seconds before reconnecting...`);
            try {
              await w;
            } catch (S) {
              if (!ii(S)) throw S;
            } finally {
              this._reconnectWait === w && (this._reconnectWait = void 0);
            }
          }
          if (c && ye._systemSuspended && (this._options.logService.info(`${i} the system is suspended; reconnecting pauses until it resumes.`), await this._waitWhileSystemSuspended(i, t), this._options.logService.info(`${i} the system resumed; failures until the network answers do not count.`), l = Date.now(), o = 0), this._isDisposed || this._reconnectPaused) break;
          if (this._isPermanentFailure) {
            this._options.logService.error(`${i} permanent failure occurred while running the reconnecting loop.`);
            break;
          }
          h = ye._systemPowerGeneration, this._onDidStateChange.fire(new l9(this.reconnectionToken, this.protocol.getMillisSinceLastIncomingData(), o + 1)), this._options.logService.info(`${i} resolving connection...`);
          const p = await em(this._options, this.reconnectionToken, this.protocol, t);
          if (this._shouldStopReconnect(t)) break;
          this._options.logService.info(`${i} connecting to ${p.connectTo}...`);
          const m = new Mt(t),
            v = setTimeout(() => m.cancel(), this._options.reconnectTimeoutMs ?? Ub);
          try {
            if (this._connectionType === 1 && ye._debugReconnectPermanentFailureAuthorities.delete(this.getRemoteAuthority())) throw new gi("Simulated permanent reconnect failure (developer)", aa.NotAvailable);
            this._dormancyResumeInFlight && (this._dormancyResumeSocketClosed = !1), await this._reconnect(p, m.token);
          } finally {
            clearTimeout(v), m.dispose();
          }
          if (this._shouldStopReconnect(t)) {
            this._suspendProtocolAfterSupersededReconnect(i);
            break;
          }
          if (this._isDormant && this._dormancyResumeSocketClosed) {
            this._suspendProtocolAfterSupersededReconnect(i);
            continue;
          }
          this._reconnectPaused = !1, this._options.logService.info(`${i} reconnected!`), this._reconnectGainPublished = !0, this._onDidStateChange.fire(new rm(this.reconnectionToken, this.protocol.getMillisSinceLastIncomingData(), o + 1));
          break;
        } catch (p) {
          if (this._isDormant && this._suspendProtocolAfterSupersededReconnect(i), this._shouldStopReconnect(t)) {
            this._options.logService.info(`${i} reconnecting was canceled.`);
            break;
          }
          if (p.code === "VSCODE_CONNECTION_ERROR") {
            if (c && a < im && s9(this._connectionType, p)) {
              a++, this._options.logService.info(`${i} The server rejected the handshake auth (${a}/${im}); the next attempt re-resolves the authority for a fresh connection token. Error: ${At(p)}`);
              continue;
            }
            this._options.logService.error(`${i} A permanent error occurred in the reconnecting loop! Will give up now! Error: ${At(p)}`), this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), o + 1, !1, p);
            break;
          }
          if (c && !Ou(p)) {
            if (ye._systemSuspended || h !== ye._systemPowerGeneration) {
              this._options.logService.info(`${i} This attempt spanned a system sleep, so it does not count; reconnecting resumes once the system is awake. Error: ${At(p)}`), l = Date.now(), o = -1;
              continue;
            }
            if (l !== void 0) {
              if (Kb(p) && Date.now() - l < Bb) {
                this._options.logService.info(`${i} The network is not answering yet after a system sleep; retrying without counting it. Error: ${At(p)}`);
                continue;
              }
              l = void 0, n = Date.now(), o = 0;
            }
          }
          if (Date.now() - s > 108e5 && !c) {
            this._options.logService.error(`${i} An error occurred while reconnecting, but it will be treated as a permanent error because the reconnection grace time has expired! Will give up now! Error: ${At(p)}`), this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), o + 1, !1, p);
            break;
          }
          if (gi.isTemporarilyNotAvailable(p) || Cu(p)) {
            if (c && tm({
              attempts: o + 1,
              elapsedMs: Date.now() - n
            })) {
              const v = await d(p);
              if (v === "retry") continue;
              if (v === "stop") break;
              this._options.logService.info(`${i} Cloud-agent transient reconnect budget exhausted; stopping automatic retries. Error: ${At(p)}`), this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), o + 1, !1, p);
              break;
            }
            this._options.logService.info(`${i} A temporarily not available error occurred while trying to reconnect, will try again...`), this._options.logService.trace(p);
            continue;
          }
          if (p.code === Au) {
            this._options.logService.info(`${i} No socket factory is registered right now, will try again...`), this._options.logService.trace(p);
            continue;
          }
          if ((p.code === "ETIMEDOUT" || p.code === "ENETUNREACH" || p.code === "ECONNREFUSED" || p.code === "ECONNRESET") && p.syscall === "connect") {
            this._options.logService.info(`${i} A network error occurred while trying to reconnect, will try again...`), this._options.logService.trace(p);
            continue;
          }
          if (ii(p)) {
            this._options.logService.info(`${i} A promise cancelation error occurred while trying to reconnect, will try again...`), this._options.logService.trace(p);
            continue;
          }
          if (p instanceof gi) {
            const v = await d(p);
            if (v === "retry") continue;
            if (v === "stop") break;
            this._options.logService.error(`${i} A RemoteAuthorityResolverError occurred while trying to reconnect. Will give up now! Error: ${At(p)}`), c && this._options.logService.info(`${i} A RemoteAuthorityResolverError occurred while trying to reconnect. For background composer, we should ideally try to reconnect, but we're not doing that for now...`), this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), o + 1, gi.isHandled(p), p);
            break;
          }
          if (this._options.logService.error(`${i} An unknown error occurred while trying to reconnect, since this is an unknown case, it will be treated as a permanent error! Will give up now! Error: ${At(p)}`), c) {
            if (this._lastSocketCloseError && this._lastSocketCloseError.code === Q1) {
              this._options.logService.info(`${i} A transient cursor-socket close error occurred before reconnect, will try again...`), this._options.logService.trace(At(this._lastSocketCloseError));
              continue;
            }
            if ("_code" in p && p._code === "TemporarilyNotAvailable" || "code" in p && p.code === "TemporarilyNotAvailable") {
              if (tm({
                attempts: o + 1,
                elapsedMs: Date.now() - n
              })) {
                const w = await d(p);
                if (w === "retry") continue;
                if (w === "stop") break;
                this._options.logService.info(`${i} Cloud-agent transient reconnect budget exhausted; stopping automatic retries. Error: ${At(p)}`), this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), o + 1, !1, p);
                break;
              }
              this._options.logService.info(`${i} Temporarily not available error in background composer, will try again...`);
              continue;
            }
            this._options.logService.info(`${i} An unknown error occurred while trying to reconnect. For background composer, we should ideally try to reconnect, but we're not doing that for now...`);
            const v = await d(p);
            if (v === "retry") continue;
            if (v === "stop") break;
          }
          this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), o + 1, !1, p);
          break;
        }
      } while (!this._isPermanentFailure && !this._isDisposed && !this._reconnectPaused);
    }
    async _waitForSystemPowerChange(t, i, r) {
      if (ye._systemPowerGeneration !== t) return !0;
      const s = new ge();
      try {
        const n = _c();
        return s.add(ye._onDidChangeSystemPower.event(() => n.resolve(!0))), s.add(r.onCancellationRequested(() => n.resolve(!1))), s.add(Lr(() => n.resolve(!1), i)), await n.promise;
      } finally {
        s.dispose();
      }
    }
    async _waitWhileSystemSuspended(t, i) {
      for (; ye._systemSuspended && !i.isCancellationRequested;) !(await this._waitForSystemPowerChange(ye._systemPowerGeneration, Gb, i)) && !i.isCancellationRequested && (this._options.logService.info(`${t} no system resume arrived; treating the system as awake.`), ye.notifySystemResumed());
    }
    _shouldStopReconnect(t) {
      return t.isCancellationRequested || this._isDisposed || this._reconnectPaused || this._isPermanentFailure;
    }
    _suspendProtocolAfterSupersededReconnect(t) {
      try {
        this.protocol.suspend();
      } catch (i) {
        this._options.logService.error(`${t} failed to detach a superseded reconnect socket. Error: ${At(i)}`);
      }
    }
    _onReconnectionPermanentFailure(t, i, r, s) {
      this._reconnectionFailureIsFatal ? ye.triggerPermanentFailure(this.getRemoteAuthority(), t, i, r, s) : this._gotoPermanentFailure(t, i, r, Z1(s));
    }
    _gotoPermanentFailure(t, i, r, s) {
      this._permanentFailure = !0, this._cancelActiveReconnectWork(), this._onDidStateChange.fire(new u9(this.reconnectionToken, t, i, r, s)), this._options.keepSocketOnPermanentFailure !== !0 && sm(this.protocol);
    }
    static _getPermanentFailureState(t) {
      return this._permanentFailureByKey.get(t);
    }
    _pauseSocketWriting() {
      this.protocol.pauseSocketWriting();
    }
    _disposeSocketForDebugDisconnect() {
      this.protocol.getSocket().dispose();
    }
  };
ei._debugReconnectPermanentFailureAuthorities = new Set(), ei._dormancyOperationByAuthority = new Map(), ei._dormantAuthorities = new Set(), ei._authoritiesDesiredDormant = new Set(), ei._authorityDormancyGeneration = new Map(), ei._authorityWakeWaiters = new Map(), ei._systemSuspended = !1, ei._systemPowerGeneration = 0, ei._onDidChangeSystemPower = new D(), ei._permanentFailureByKey = new Map(), ei._instances = [];
function sm(e) {
  try {
    e.acceptDisconnect();
    const t = e.getSocket();
    e.dispose(), t.dispose();
  } catch (t) {
    $e(t);
  }
}
function h9(e) {
  if (e && e.type === "error") {
    const t = new Error(`Connection error: ${e.reason}`);
    return t.code = "VSCODE_CONNECTION_ERROR", t.remoteConnectionErrorReason = e.reason, t;
  }
  return null;
}
function Nu(e) {
  const t = e?.remoteConnectionErrorReason;
  return typeof t == "string" ? t : void 0;
}
function d9(e, t) {
  for (; e.length < t;) e += " ";
  return e;
}
function f9(e, t) {
  return `[remote-connection][${d9(Du(e), 13)}][${t.substr(0, 5)}\u2026]`;
}
function rs(e, t, i) {
  return `${f9(e, t)}[${i ? "reconnect" : "initial"}]`;
}
function nm(e, t) {
  return `${rs(t, e.reconnectionToken, !!e.reconnectionProtocol)}[${e.connectTo}]`;
}
function p9(e) {
  return `${Date.now() - e} ms`;
}
async function g9(e, t, i, r, s) {
  let n;
  for (let o = 3; o && (n?.dispose(), n = await new m9(e, t, i, r, s).waitForReady(), !(s && j1[s] || !j1[n.tunnelLocalPort])); o--);
  return n;
}
var m9 = class extends $ {
    constructor(e, t, i, r, s) {
      super(), this.defaultTunnelHost = t, this.suggestedLocalPort = s, this.privacy = K1.Private, this._socketsDispose = new Map(), this._options = e, this._server = Pb.createServer(), this._barrier = new co(), this._listeningListener = () => this._barrier.open(), this._server.on("listening", this._listeningListener), this._connectionListener = n => this._onConnection(n), this._server.on("connection", this._connectionListener), this._errorListener = () => {}, this._server.on("error", this._errorListener), this.tunnelRemotePort = r, this.tunnelRemoteHost = i;
    }
    async dispose() {
      super.dispose(), this._server.removeListener("listening", this._listeningListener), this._server.removeListener("connection", this._connectionListener), this._server.removeListener("error", this._errorListener), this._server.close(), Array.from(this._socketsDispose.values()).forEach(t => {
        t();
      });
    }
    async waitForReady() {
      const e = this.suggestedLocalPort ?? this.tunnelRemotePort,
        t = mn(this.defaultTunnelHost) ? "0.0.0.0" : "127.0.0.1";
      let i = await Tb(e, 2, 1e3, t),
        r = null;
      return this._server.listen(i, this.defaultTunnelHost), await this._barrier.wait(), r = this._server.address(), r || (i = 0, this._server.listen(i, this.defaultTunnelHost), await this._barrier.wait(), r = this._server.address()), this.tunnelLocalPort = r.port, this.localAddress = `${this.tunnelRemoteHost === "127.0.0.1" ? "127.0.0.1" : "localhost"}:${r.port}`, this;
    }
    async _onConnection(e) {
      e.pause();
      const t = bu(this.tunnelRemoteHost) || mn(this.tunnelRemoteHost) ? "localhost" : this.tunnelRemoteHost;
      let i;
      try {
        i = await n9(this._options, t, this.tunnelRemotePort);
      } catch {
        e.destroy();
        return;
      }
      const r = i.getSocket(),
        s = i.readEntireBuffer();
      i.dispose(), s.byteLength > 0 && e.write(s.buffer), e.on("end", () => {
        e.localAddress && this._socketsDispose.delete(e.localAddress), r.end();
      }), e.on("close", () => r.end()), e.on("error", () => {
        e.localAddress && this._socketsDispose.delete(e.localAddress), r instanceof Tu ? r.socket.destroy() : r.end();
      }), r instanceof Tu ? this._mirrorNodeSocket(e, r) : this._mirrorGenericSocket(e, r), e.localAddress && this._socketsDispose.set(e.localAddress, () => {
        e.end(), r.end();
      });
    }
    _mirrorGenericSocket(e, t) {
      t.onClose(() => {
        e.destroy();
      }), t.onEnd(() => {
        e.end();
      }), t.onData(i => {
        e.write(i.buffer);
      }), e.on("data", i => {
        t.write(F.wrap(i));
      }), e.on("error", () => {}), e.on("close", () => {}), e.resume();
    }
    _mirrorNodeSocket(e, t) {
      const i = t.socket;
      i.on("end", () => e.end()), i.on("close", () => e.end()), i.on("error", () => {
        e.destroy();
      }), i.pipe(e), e.pipe(i);
    }
  },
  Fu = class extends xu {
    constructor(e, t, i, r, s) {
      super(t, s), this.remoteSocketFactoryService = e, this.signService = i, this.productService = r;
    }
    isPortPrivileged(e) {
      return xb(e, this.defaultTunnelHost, Jn, Rb.release());
    }
    retainOrCreateTunnel(e, t, i, r, s, n, o, a) {
      const c = this.getTunnelFromMap(t, i);
      if (c) return ++c.refcount, c.value;
      if (bb(e)) return this.createWithProvider(e, t, i, s, n, o, a);
      {
        this.logService.trace(`ForwardedPorts: (TunnelService) Creating tunnel without provider ${t}:${i} on local port ${s}.`);
        const l = {
            commit: this.productService.commit,
            quality: this.productService.quality,
            addressProvider: e,
            remoteSocketFactoryService: this.remoteSocketFactoryService,
            signService: this.signService,
            logService: this.logService,
            ipcLogger: null
          },
          h = g9(l, r, t, i, s);
        return this.logService.trace("ForwardedPorts: (TunnelService) Tunnel created without provider."), this.addTunnelToMap(t, i, h), h;
      }
    }
  };
Fu = C([E(0, ca), E(1, se), E(2, oa), E(3, be), E(4, ut)], Fu);
var Mu = class extends Fu {
  constructor(e, t, i, r, s) {
    super(e, t, i, r, s);
  }
};
Mu = C([E(0, ca), E(1, se), E(2, oa), E(3, be), E(4, ut)], Mu);
var Uu = class extends $ {
  constructor(e, t, i, r, s) {
    super(), this.remoteSocketFactoryService = e, this.logService = t, this.productService = i, this.signService = r, this.configurationService = s, this._tunnelServices = new Map();
  }
  async openTunnel(e, t, i, r, s, n, o, a, c) {
    if (this.logService.trace(`ForwardedPorts: (SharedTunnelService) openTunnel request for ${i}:${r} on local port ${n}.`), !this._tunnelServices.has(e)) {
      const l = new Mu(this.remoteSocketFactoryService, this.logService, this.signService, this.productService, this.configurationService);
      this._register(l), this._tunnelServices.set(e, l), l.onTunnelClosed(async () => {
        (await l.tunnels).length === 0 && (l.dispose(), this._tunnelServices.delete(e));
      });
    }
    return this._tunnelServices.get(e).openTunnel(t, i, r, s, n, o, a, c);
  }
};
Uu = C([E(0, ca), E(1, se), E(2, be), E(3, oa), E(4, ut)], Uu), g();
var om = K("sharedProcessTunnelService"),
  v9 = "sharedProcessTunnel";
g();
var _9 = class extends $ {
    constructor() {
      super(), this._address = null, this._addressPromise = null;
    }
    async getAddress() {
      return this._address ? this._address : (this._addressPromise || (this._addressPromise = new uo()), this._addressPromise.p);
    }
    setAddress(e) {
      this._address = e, this._addressPromise && (this._addressPromise.complete(e), this._addressPromise = null);
    }
    setTunnel(e) {
      this._register(e);
    }
  },
  _n = class extends $ {
    constructor(e, t) {
      super(), this._tunnelService = e, this._logService = t, this._tunnels = new Map(), this._disposedTunnels = new Set();
    }
    dispose() {
      super.dispose(), this._tunnels.forEach(e => e.dispose());
    }
    async createTunnel() {
      return {
        id: String(++_n._lastId)
      };
    }
    async startTunnel(e, t, i, r, s, n, o) {
      const a = new _9(),
        c = await Promise.resolve(this._tunnelService.openTunnel(e, a, i, r, s, n, o));
      if (!c || typeof c == "string") throw this._logService.info(`[SharedProcessTunnelService] Could not create a tunnel to ${i}:${r} (remote).`), a.dispose(), new Error("Could not create tunnel");
      if (this._disposedTunnels.has(t)) throw this._disposedTunnels.delete(t), a.dispose(), await c.dispose(), Bn();
      return a.setTunnel(c), this._tunnels.set(t, a), this._logService.info(`[SharedProcessTunnelService] Created tunnel ${t}: ${c.localAddress} (local) to ${i}:${r} (remote).`), {
        tunnelLocalPort: c.tunnelLocalPort,
        localAddress: c.localAddress
      };
    }
    async setAddress(e, t) {
      const i = this._tunnels.get(e);
      i && i.setAddress(t);
    }
    async destroyTunnel(e) {
      const t = this._tunnels.get(e);
      if (t) {
        this._logService.info(`[SharedProcessTunnelService] Disposing tunnel ${e}.`), this._tunnels.delete(e), await t.dispose();
        return;
      }
      this._disposedTunnels.add(e);
    }
  };
_n._lastId = 0, _n = C([E(0, z1), E(1, se)], _n), g(), g();
var y9 = [],
  w9 = new Set();
function S9(e, t, i, r) {
  t instanceof Ie || (t = new Ie(t, [], !!i, i === 2)), y9.push([e, t]), r === 1 && w9.add(e);
}
g();