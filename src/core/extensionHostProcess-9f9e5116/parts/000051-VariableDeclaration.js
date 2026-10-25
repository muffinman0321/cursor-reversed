var YGe = class {
    constructor(e, n) {
      this.reconnectionToken = e, this.millisSinceLastIncomingData = n, this.type = 0;
    }
  },
  jGe = class {
    constructor(e, n, a, r) {
      this.reconnectionToken = e, this.millisSinceLastIncomingData = n, this.durationSeconds = a, this.cancellableTimer = r, this.type = 1;
    }
    skipWait() {
      this.cancellableTimer.cancel();
    }
  },
  XGe = class {
    constructor(e, n, a) {
      this.reconnectionToken = e, this.millisSinceLastIncomingData = n, this.attempt = a, this.type = 2;
    }
  },
  GV = class {
    constructor(e, n, a) {
      this.reconnectionToken = e, this.millisSinceLastIncomingData = n, this.attempt = a, this.type = 4;
    }
  },
  JGe = class {
    constructor(e, n, a, r, s) {
      this.reconnectionToken = e, this.millisSinceLastIncomingData = n, this.attempt = a, this.handled = r, this.reason = s, this.type = 3;
    }
  },
  ds = class Ln extends pe {
    constructor(n, a, r, s, o, i) {
      if (super(), this._remoteAuthority = n, this._connectionType = a, this._options = r, this.reconnectionToken = s, this.protocol = o, this._onDidStateChange = this._register(new w()), this.onDidStateChange = this._onDidStateChange.event, this._permanentFailure = !1, this._isReconnecting = !1, this._reconnectGainPublished = !1, this._reconnectAfterCurrent = !1, this._reconnectPaused = !1, this._isDormant = !1, this._dormancyResumeInFlight = !1, this._dormancyResumeSocketClosed = !1, this._isDisposed = !1, this._reconnectionFailureIsFatal = i.reconnectionFailureIsFatal, this._onDidStateChange.fire(new GV(this.reconnectionToken, 0, 0)), this._register(o.onSocketClose(l => {
        if (this._isDormant) {
          this._dormancyResumeInFlight && (this._dormancyResumeSocketClosed = !0);
          return;
        }
        const m = tu(this._connectionType, this.reconnectionToken, !0);
        l ? l.type === 0 ? (this._lastSocketCloseError = l.error, this._options.logService.info(`${m} received socket close event (hadError: ${l.hadError}).`), l.error && this._options.logService.error(l.error)) : (this._lastSocketCloseError = void 0, this._options.logService.info(`${m} received socket close event (wasClean: ${l.wasClean}, code: ${l.code}, reason: ${l.reason}).`), l.event && this._options.logService.error(l.event)) : (this._lastSocketCloseError = void 0, this._options.logService.info(`${m} received socket close event.`)), this._requestReconnect();
      })), this._register(o.onSocketTimeout(l => {
        if (this._isDormant) return;
        const m = tu(this._connectionType, this.reconnectionToken, !0);
        this._options.logService.info(`${m} received socket timeout event (unacknowledgedMsgCount: ${l.unacknowledgedMsgCount}, timeSinceOldestUnacknowledgedMsg: ${l.timeSinceOldestUnacknowledgedMsg}, timeSinceLastReceivedSomeData: ${l.timeSinceLastReceivedSomeData}).`), this._requestReconnect();
      })), Ln._instances.push(this), this._register(de(() => {
        const l = Ln._instances.indexOf(this);
        l >= 0 && Ln._instances.splice(l, 1), !Ln._instances.some(m => m._remoteAuthority === this._remoteAuthority) && !Ln._dormancyOperationByAuthority.has(this._remoteAuthority) && (Ln._openDormancyAdmission(this._remoteAuthority), Ln._authoritiesDesiredDormant.delete(this._remoteAuthority), Ln._authorityDormancyGeneration.delete(this._remoteAuthority));
      })), Ln._dormantAuthorities.has(this._remoteAuthority) && (this._isDormant = !0, this._reconnectPaused = !0, this.protocol.suspend()), i.inheritAuthorityPermanentFailure !== !1) {
        const l = Ln._getPermanentFailureState(this._remoteAuthority);
        l && this._gotoPermanentFailure(l.millisSinceLastIncomingData, l.attempt, l.handled, l.reason);
      } else Ln.clearPermanentFailure(this._remoteAuthority);
    }
    static triggerPermanentFailure(n, a, r, s, o) {
      const i = {
        millisSinceLastIncomingData: a,
        attempt: r,
        handled: s,
        reason: bV(o),
        kind: HGe(o)
      };
      this._permanentFailureByKey.set(n, i), this._instances.forEach(l => {
        l.getRemoteAuthority() === n && l._gotoPermanentFailure(i.millisSinceLastIncomingData, i.attempt, i.handled, i.reason);
      });
    }
    static debugTriggerReconnection() {
      this._instances.forEach(n => n._beginReconnecting());
    }
    static clearPermanentFailure(n) {
      this._permanentFailureByKey.delete(n), this._debugReconnectPermanentFailureAuthorities.delete(n), this._instances.forEach(a => {
        a.getRemoteAuthority() === n && (a._permanentFailure = !1);
      });
    }
    static debugPauseSocketWriting() {
      this._instances.forEach(n => n._pauseSocketWriting());
    }
    static debugTriggerPermanentDisconnect(n) {
      this._debugReconnectPermanentFailureAuthorities.add(n), this._instances.forEach(a => {
        a.getRemoteAuthority() === n && a._disposeSocketForDebugDisconnect();
      });
    }
    static debugTriggerConnectionDrop(n) {
      this._instances.forEach(a => {
        a.getRemoteAuthority() === n && a._disposeSocketForDebugDisconnect();
      });
    }
    static _closeDormancyAdmission(n) {
      this._dormantAuthorities.has(n) || (this._dormantAuthorities.add(n), this._authorityWakeWaiters.set(n, Dh()));
    }
    static _openDormancyAdmission(n) {
      this._dormantAuthorities.delete(n), this._authorityWakeWaiters.get(n)?.resolve(), this._authorityWakeWaiters.delete(n);
    }
    static _recordDormancyIntent(n, a) {
      a ? this._authoritiesDesiredDormant.add(n) : this._authoritiesDesiredDormant.delete(n);
      const r = (this._authorityDormancyGeneration.get(n) ?? 0) + 1;
      return this._authorityDormancyGeneration.set(n, r), r;
    }
    static _queueDormancyOperation(n, a) {
      const s = (this._dormancyOperationByAuthority.get(n) ?? Promise.resolve()).catch(() => {}).then(a),
        o = s.then(() => {}, () => {});
      return this._dormancyOperationByAuthority.set(n, o), o.finally(() => {
        this._dormancyOperationByAuthority.get(n) === o && (this._dormancyOperationByAuthority.delete(n), this._instances.some(i => i._remoteAuthority === n) || (this._openDormancyAdmission(n), this._authoritiesDesiredDormant.delete(n), this._authorityDormancyGeneration.delete(n)));
      }), s;
    }
    static whenAuthorityLeavesDormancy(n) {
      if (this._dormantAuthorities.has(n)) return (async () => {
        for (; this._dormantAuthorities.has(n);) {
          const a = this._authorityWakeWaiters.get(n);
          if (!a) throw new Error(`Dormant authority ${n} has no wake waiter`);
          await a.promise;
        }
      })();
    }
    static async suspendAllForDormancy(n) {
      this._closeDormancyAdmission(n);
      const a = this._recordDormancyIntent(n, !0);
      return this._queueDormancyOperation(n, async () => {
        let r = 0;
        const s = new Set();
        for (;;) {
          const o = this._instances.filter(l => l.getRemoteAuthority() === n && !l._isDisposed && !l._isDormant && !s.has(l));
          if (o.length === 0) return !this._instances.some(m => m.getRemoteAuthority() === n && !m._isDisposed) && this._authorityDormancyGeneration.get(n) === a && (this._openDormancyAdmission(n), this._authoritiesDesiredDormant.delete(n), this._authorityDormancyGeneration.delete(n)), r;
          o.forEach(l => s.add(l));
          const i = await Promise.all(o.map(l => l._suspendForDormancy()));
          if (r += i.filter(Boolean).length, i.some(l => !l)) {
            const l = new Set();
            let m = !0;
            for (;;) {
              const d = this._instances.filter(p => p.getRemoteAuthority() === n && !p._isDisposed && p._isDormant && !l.has(p));
              if (d.length === 0) break;
              if (d.forEach(p => l.add(p)), (await Promise.all(d.map(p => p._resumeFromDormancy()))).some(p => !p)) {
                m = !1;
                break;
              }
            }
            return m && this._authorityDormancyGeneration.get(n) === a ? (this._authoritiesDesiredDormant.delete(n), this._authorityDormancyGeneration.delete(n), this._openDormancyAdmission(n), 0) : this._authorityDormancyGeneration.get(n) === a ? -1 : 0;
          }
        }
      });
    }
    static async resumeAllFromDormancy(n) {
      const a = this._recordDormancyIntent(n, !1);
      return this._queueDormancyOperation(n, async () => {
        this.clearPermanentFailure(n);
        const r = new Set();
        let s = !1,
          o = !0;
        for (;;) {
          const l = this._instances.filter(d => d.getRemoteAuthority() === n && !d._isDisposed && d._isDormant && !r.has(d));
          if (l.length === 0) break;
          if (s = !0, l.forEach(d => r.add(d)), (await Promise.all(l.map(d => d._resumeFromDormancy()))).some(d => !d)) {
            o = !1;
            break;
          }
        }
        if (!s) {
          const l = this._instances.some(m => m.getRemoteAuthority() === n && !m._isDisposed && !m._isPermanentFailure && !m.protocol.isSuspended);
          return this._authorityDormancyGeneration.get(n) === a && !this._authoritiesDesiredDormant.has(n) ? (this._openDormancyAdmission(n), this._authorityDormancyGeneration.delete(n), l) : !1;
        }
        if (o && this._authorityDormancyGeneration.get(n) === a && !this._authoritiesDesiredDormant.has(n)) return this._openDormancyAdmission(n), this._authorityDormancyGeneration.delete(n), !0;
        this._closeDormancyAdmission(n);
        const i = this._instances.filter(l => l.getRemoteAuthority() === n && !l._isDisposed);
        return await Promise.all(i.map(l => l._suspendForDormancy())), this._authorityDormancyGeneration.get(n) === a && this._authoritiesDesiredDormant.add(n), !1;
      });
    }
    static isDormant(n) {
      return this._instances.some(a => a.getRemoteAuthority() === n && a._isDormant);
    }
    static getPermanentFailureKind(n) {
      return this._getPermanentFailureState(n)?.kind;
    }
    static _abandonDormancyAfterServerStateLoss(n) {
      const a = this._recordDormancyIntent(n, !1);
      return this._queueDormancyOperation(n, async () => {
        if (this._authorityDormancyGeneration.get(n) === a) {
          for (const r of this._instances) r.getRemoteAuthority() === n && !r._isDisposed && (r._isDormant = !1);
          this._openDormancyAdmission(n), this._authoritiesDesiredDormant.delete(n), this._authorityDormancyGeneration.delete(n);
        }
      });
    }
    static getDormantQueueStats(n) {
      let a = 0,
        r = 0,
        s = 0;
      for (const o of this._instances) {
        if (o.getRemoteAuthority() !== n || o._isDisposed || !o._isDormant) continue;
        a++;
        const i = o.protocol.getOutgoingQueueStats();
        r += i.messageCount, s += i.byteSize;
      }
      return {
        connections: a,
        queuedMessages: r,
        queuedBytes: s
      };
    }
    getRemoteAuthority() {
      return this._remoteAuthority;
    }
    static notifySystemSuspended() {
      this._systemSuspended = !0, this._systemPowerGeneration++;
      for (const n of this._instances) n._isBackgroundComposerConnection() && n._reconnectWait?.cancel();
      this._onDidChangeSystemPower.fire();
    }
    static notifySystemResumed() {
      this._systemSuspended = !1, this._systemPowerGeneration++, this._onDidChangeSystemPower.fire();
    }
    static isSystemSuspended() {
      return this._systemSuspended;
    }
    get _isPermanentFailure() {
      return this._permanentFailure || Ln._getPermanentFailureState(this.getRemoteAuthority()) !== void 0;
    }
    dispose() {
      this._isDisposed = !0, this._cancelActiveReconnectWork(), super.dispose();
    }
    cancelReconnect() {
      return this._reconnectPaused = !0, this._cancelActiveReconnectWork(), this._reconnectingPromise ?? Promise.resolve();
    }
    async retryNow() {
      if (this._isDormant || Ln._dormantAuthorities.has(this._remoteAuthority)) {
        if (this._permanentFailure = !1, Ln.clearPermanentFailure(this._remoteAuthority), !(await Ln.resumeAllFromDormancy(this._remoteAuthority))) {
          if (Ln.getPermanentFailureKind(this._remoteAuthority) === "serverStateLost") {
            await Ln._abandonDormancyAfterServerStateLoss(this._remoteAuthority);
            return;
          }
          throw new Error(`Failed to resume all dormant connections for ${this._remoteAuthority}`);
        }
        return;
      }
      this._reconnectPaused && (await this._reconnectingPromise, this._reconnectPaused = !1), this._permanentFailure = !1, Ln.clearPermanentFailure(this.getRemoteAuthority()), await this._beginReconnecting();
    }
    async _suspendForDormancy() {
      if (this._isDisposed || this._isDormant || (this._isDormant = !0, this._reconnectPaused = !0, this._cancelActiveReconnectWork(), await this._reconnectingPromise, this._isDisposed || !this._isDormant)) return !1;
      this._reconnectPaused = !0;
      try {
        this.protocol.suspend();
      } catch (n) {
        return this._options.logService.error(`${tu(this._connectionType, this.reconnectionToken, !0)} failed to suspend for dormancy. Error: ${ar(n)}`), !1;
      }
      return this._options.logService.info(`${tu(this._connectionType, this.reconnectionToken, !0)} suspended for dormancy; the pod lease for this connection is released until it resumes.`), !0;
    }
    async _resumeFromDormancy() {
      if (!this._isDormant) return !0;
      if (this._isDisposed || (this._reconnectPaused = !1, await this._reconnectingPromise, this._isDisposed)) return !1;
      let n = !1;
      this._dormancyResumeInFlight = !0, this._dormancyResumeSocketClosed = !1;
      const a = this.onDidStateChange(o => {
        o.type === 4 && (n = !0, this._isDormant = !1);
      });
      let r = !1;
      const s = setTimeout(() => {
        r = !0, this._reconnectPaused = !0, this._cancelActiveReconnectWork();
      }, AGe);
      try {
        await this._beginReconnecting();
      } finally {
        clearTimeout(s), this._dormancyResumeInFlight = !1, a.dispose();
      }
      return n && !r;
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
      const n = this._reconnectingPromise;
      if (n) return n;
      this._isReconnecting = !0, this._reconnectGainPublished = !1;
      const a = new on();
      this._reconnectCancellation = a;
      const r = this._runReconnectingLoop(a.token).finally(() => {
        this._reconnectCancellation === a && (this._reconnectCancellation = void 0), a.dispose(), this._reconnectingPromise === r && (this._reconnectingPromise = void 0, this._isReconnecting = !1);
        const s = this._reconnectAfterCurrent;
        this._reconnectAfterCurrent = !1, this._reconnectGainPublished = !1, s && !this._isDisposed && !this._isDormant && !this._reconnectPaused && this._beginReconnecting();
      });
      return this._reconnectingPromise = r, r;
    }
    _isBackgroundComposerConnection() {
      const n = this.getRemoteAuthority();
      return !!(n && OV(n) !== void 0);
    }
    async _runReconnectingLoop(n) {
      if (this._isPermanentFailure || this._isDisposed || this._reconnectPaused) return;
      const a = tu(this._connectionType, this.reconnectionToken, !0);
      this._options.logService.info(`${a} starting reconnecting loop. You can get more information with the trace log level.`), this._onDidStateChange.fire(new YGe(this.reconnectionToken, this.protocol.getMillisSinceLastIncomingData()));
      const r = [0, 5, 5, 10, 10, 10, 10, 10, 30, 30, 30, 30, 60, 60, 60, 60, 120],
        s = Date.now();
      let o = s,
        i = -1,
        l = 0;
      const m = this._isBackgroundComposerConnection();
      let d,
        u = Ln._systemPowerGeneration;
      const p = async _ => {
        if (!m || hD(_)) return "giveUp";
        const g = this._options.systemResumeGraceMs ?? NGe;
        return (await this._waitForSystemPowerChange(u, g, n)) ? (this._options.logService.info(`${a} The system resumed as this reconnect was giving up; retrying instead.`), d = Date.now(), i = -1, "retry") : this._shouldStopReconnect(n) ? "stop" : "giveUp";
      };
      do {
        i++;
        const _ = d !== void 0 ? i === 0 ? 0 : MGe : i < r.length ? r[i] : r[r.length - 1];
        try {
          if (_ > 0) {
            const E = zGe(_);
            this._reconnectWait = E, this._onDidStateChange.fire(new jGe(this.reconnectionToken, this.protocol.getMillisSinceLastIncomingData(), _, E)), this._options.logService.info(`${a} waiting for ${_} seconds before reconnecting...`);
            try {
              await E;
            } catch (S) {
              if (!qt(S)) throw S;
            } finally {
              this._reconnectWait === E && (this._reconnectWait = void 0);
            }
          }
          if (m && Ln._systemSuspended && (this._options.logService.info(`${a} the system is suspended; reconnecting pauses until it resumes.`), await this._waitWhileSystemSuspended(a, n), this._options.logService.info(`${a} the system resumed; failures until the network answers do not count.`), d = Date.now(), i = 0), this._isDisposed || this._reconnectPaused) break;
          if (this._isPermanentFailure) {
            this._options.logService.error(`${a} permanent failure occurred while running the reconnecting loop.`);
            break;
          }
          u = Ln._systemPowerGeneration, this._onDidStateChange.fire(new XGe(this.reconnectionToken, this.protocol.getMillisSinceLastIncomingData(), i + 1)), this._options.logService.info(`${a} resolving connection...`);
          const g = await DV(this._options, this.reconnectionToken, this.protocol, n);
          if (this._shouldStopReconnect(n)) break;
          this._options.logService.info(`${a} connecting to ${g.connectTo}...`);
          const v = new on(n),
            R = setTimeout(() => v.cancel(), this._options.reconnectTimeoutMs ?? IGe);
          try {
            if (this._connectionType === 1 && Ln._debugReconnectPermanentFailureAuthorities.delete(this.getRemoteAuthority())) throw new ws("Simulated permanent reconnect failure (developer)", ts.NotAvailable);
            this._dormancyResumeInFlight && (this._dormancyResumeSocketClosed = !1), await this._reconnect(g, v.token);
          } finally {
            clearTimeout(R), v.dispose();
          }
          if (this._shouldStopReconnect(n)) {
            this._suspendProtocolAfterSupersededReconnect(a);
            break;
          }
          if (this._isDormant && this._dormancyResumeSocketClosed) {
            this._suspendProtocolAfterSupersededReconnect(a);
            continue;
          }
          this._reconnectPaused = !1, this._options.logService.info(`${a} reconnected!`), this._reconnectGainPublished = !0, this._onDidStateChange.fire(new GV(this.reconnectionToken, this.protocol.getMillisSinceLastIncomingData(), i + 1));
          break;
        } catch (g) {
          if (this._isDormant && this._suspendProtocolAfterSupersededReconnect(a), this._shouldStopReconnect(n)) {
            this._options.logService.info(`${a} reconnecting was canceled.`);
            break;
          }
          if (g.code === "VSCODE_CONNECTION_ERROR") {
            if (m && l < wV && $Ge(this._connectionType, g)) {
              l++, this._options.logService.info(`${a} The server rejected the handshake auth (${l}/${wV}); the next attempt re-resolves the authority for a fresh connection token. Error: ${ar(g)}`);
              continue;
            }
            this._options.logService.error(`${a} A permanent error occurred in the reconnecting loop! Will give up now! Error: ${ar(g)}`), this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), i + 1, !1, g);
            break;
          }
          if (m && !hD(g)) {
            if (Ln._systemSuspended || u !== Ln._systemPowerGeneration) {
              this._options.logService.info(`${a} This attempt spanned a system sleep, so it does not count; reconnecting resumes once the system is awake. Error: ${ar(g)}`), d = Date.now(), i = -1;
              continue;
            }
            if (d !== void 0) {
              if (wGe(g) && Date.now() - d < OGe) {
                this._options.logService.info(`${a} The network is not answering yet after a system sleep; retrying without counting it. Error: ${ar(g)}`);
                continue;
              }
              d = void 0, o = Date.now(), i = 0;
            }
          }
          if (Date.now() - s > 108e5 && !m) {
            this._options.logService.error(`${a} An error occurred while reconnecting, but it will be treated as a permanent error because the reconnection grace time has expired! Will give up now! Error: ${ar(g)}`), this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), i + 1, !1, g);
            break;
          }
          if (ws.isTemporarilyNotAvailable(g) || kD(g)) {
            if (m && UV({
              attempts: i + 1,
              elapsedMs: Date.now() - o
            })) {
              const R = await p(g);
              if (R === "retry") continue;
              if (R === "stop") break;
              this._options.logService.info(`${a} Cloud-agent transient reconnect budget exhausted; stopping automatic retries. Error: ${ar(g)}`), this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), i + 1, !1, g);
              break;
            }
            this._options.logService.info(`${a} A temporarily not available error occurred while trying to reconnect, will try again...`), this._options.logService.trace(g);
            continue;
          }
          if (g.code === MV) {
            this._options.logService.info(`${a} No socket factory is registered right now, will try again...`), this._options.logService.trace(g);
            continue;
          }
          if ((g.code === "ETIMEDOUT" || g.code === "ENETUNREACH" || g.code === "ECONNREFUSED" || g.code === "ECONNRESET") && g.syscall === "connect") {
            this._options.logService.info(`${a} A network error occurred while trying to reconnect, will try again...`), this._options.logService.trace(g);
            continue;
          }
          if (qt(g)) {
            this._options.logService.info(`${a} A promise cancelation error occurred while trying to reconnect, will try again...`), this._options.logService.trace(g);
            continue;
          }
          if (g instanceof ws) {
            const R = await p(g);
            if (R === "retry") continue;
            if (R === "stop") break;
            this._options.logService.error(`${a} A RemoteAuthorityResolverError occurred while trying to reconnect. Will give up now! Error: ${ar(g)}`), m && this._options.logService.info(`${a} A RemoteAuthorityResolverError occurred while trying to reconnect. For background composer, we should ideally try to reconnect, but we're not doing that for now...`), this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), i + 1, ws.isHandled(g), g);
            break;
          }
          if (this._options.logService.error(`${a} An unknown error occurred while trying to reconnect, since this is an unknown case, it will be treated as a permanent error! Will give up now! Error: ${ar(g)}`), m) {
            if (this._lastSocketCloseError && this._lastSocketCloseError.code === PV) {
              this._options.logService.info(`${a} A transient cursor-socket close error occurred before reconnect, will try again...`), this._options.logService.trace(ar(this._lastSocketCloseError));
              continue;
            }
            if ("_code" in g && g._code === "TemporarilyNotAvailable" || "code" in g && g.code === "TemporarilyNotAvailable") {
              if (UV({
                attempts: i + 1,
                elapsedMs: Date.now() - o
              })) {
                const E = await p(g);
                if (E === "retry") continue;
                if (E === "stop") break;
                this._options.logService.info(`${a} Cloud-agent transient reconnect budget exhausted; stopping automatic retries. Error: ${ar(g)}`), this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), i + 1, !1, g);
                break;
              }
              this._options.logService.info(`${a} Temporarily not available error in background composer, will try again...`);
              continue;
            }
            this._options.logService.info(`${a} An unknown error occurred while trying to reconnect. For background composer, we should ideally try to reconnect, but we're not doing that for now...`);
            const R = await p(g);
            if (R === "retry") continue;
            if (R === "stop") break;
          }
          this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), i + 1, !1, g);
          break;
        }
      } while (!this._isPermanentFailure && !this._isDisposed && !this._reconnectPaused);
    }
    async _waitForSystemPowerChange(n, a, r) {
      if (Ln._systemPowerGeneration !== n) return !0;
      const s = new ke();
      try {
        const o = Dh();
        return s.add(Ln._onDidChangeSystemPower.event(() => o.resolve(!0))), s.add(r.onCancellationRequested(() => o.resolve(!1))), s.add(So(() => o.resolve(!1), a)), await o.promise;
      } finally {
        s.dispose();
      }
    }
    async _waitWhileSystemSuspended(n, a) {
      for (; Ln._systemSuspended && !a.isCancellationRequested;) !(await this._waitForSystemPowerChange(Ln._systemPowerGeneration, PGe, a)) && !a.isCancellationRequested && (this._options.logService.info(`${n} no system resume arrived; treating the system as awake.`), Ln.notifySystemResumed());
    }
    _shouldStopReconnect(n) {
      return n.isCancellationRequested || this._isDisposed || this._reconnectPaused || this._isPermanentFailure;
    }
    _suspendProtocolAfterSupersededReconnect(n) {
      try {
        this.protocol.suspend();
      } catch (a) {
        this._options.logService.error(`${n} failed to detach a superseded reconnect socket. Error: ${ar(a)}`);
      }
    }
    _onReconnectionPermanentFailure(n, a, r, s) {
      this._reconnectionFailureIsFatal ? Ln.triggerPermanentFailure(this.getRemoteAuthority(), n, a, r, s) : this._gotoPermanentFailure(n, a, r, bV(s));
    }
    _gotoPermanentFailure(n, a, r, s) {
      this._permanentFailure = !0, this._cancelActiveReconnectWork(), this._onDidStateChange.fire(new JGe(this.reconnectionToken, n, a, r, s)), this._options.keepSocketOnPermanentFailure !== !0 && xV(this.protocol);
    }
    static _getPermanentFailureState(n) {
      return this._permanentFailureByKey.get(n);
    }
    _pauseSocketWriting() {
      this.protocol.pauseSocketWriting();
    }
    _disposeSocketForDebugDisconnect() {
      this.protocol.getSocket().dispose();
    }
  };
ds._debugReconnectPermanentFailureAuthorities = new Set(), ds._dormancyOperationByAuthority = new Map(), ds._dormantAuthorities = new Set(), ds._authoritiesDesiredDormant = new Set(), ds._authorityDormancyGeneration = new Map(), ds._authorityWakeWaiters = new Map(), ds._systemSuspended = !1, ds._systemPowerGeneration = 0, ds._onDidChangeSystemPower = new w(), ds._permanentFailureByKey = new Map(), ds._instances = [];
function xV(e) {
  try {
    e.acceptDisconnect();
    const n = e.getSocket();
    e.dispose(), n.dispose();
  } catch (n) {
    On(n);
  }
}
function QGe(e) {
  if (e && e.type === "error") {
    const n = new Error(`Connection error: ${e.reason}`);
    return n.code = "VSCODE_CONNECTION_ERROR", n.remoteConnectionErrorReason = e.reason, n;
  }
  return null;
}
function fD(e) {
  const n = e?.remoteConnectionErrorReason;
  return typeof n == "string" ? n : void 0;
}
function ZGe(e, n) {
  for (; e.length < n;) e += " ";
  return e;
}
function exe(e, n) {
  return `[remote-connection][${ZGe(gD(e), 13)}][${n.substr(0, 5)}\u2026]`;
}
function tu(e, n, a) {
  return `${exe(e, n)}[${a ? "reconnect" : "initial"}]`;
}
function BV(e, n) {
  return `${tu(n, e.reconnectionToken, !!e.reconnectionProtocol)}[${e.connectTo}]`;
}
function nxe(e) {
  return `${Date.now() - e} ms`;
}
var FV = _e("remoteAgentService"),
  xkt = new class {
    constructor() {
      this.maxSampleCount = 5, this.sampleDelay = 2e3, this.initial = [], this.maxInitialCount = 3, this.average = [], this.maxAverageCount = 100, this.highLatencyMultiple = 2, this.highLatencyMinThreshold = 500, this.highLatencyMaxThreshold = 1500, this.lastMeasurement = void 0;
    }
    get latency() {
      return this.lastMeasurement;
    }
    async measure(e) {
      let n = 1 / 0;
      for (let r = 0; r < this.maxSampleCount; r++) {
        const s = await e.getRoundTripTime();
        if (s === void 0) return;
        n = Math.min(n, s / 2), await qa(this.sampleDelay);
      }
      this.average.push(n), this.average.length > this.maxAverageCount && this.average.shift();
      let a;
      return this.initial.length < this.maxInitialCount ? this.initial.push(n) : a = this.initial.reduce((r, s) => r + s, 0) / this.initial.length, this.lastMeasurement = {
        initial: a,
        current: n,
        average: this.average.reduce((r, s) => r + s, 0) / this.average.length,
        high: typeof a > "u" ? !1 : n > this.highLatencyMaxThreshold || n > this.highLatencyMinThreshold && n > a * this.highLatencyMultiple
      }, this.lastMeasurement;
    }
  }(),
  axe = _e("pathService"),
  ED = class {
    constructor(e, n, a, r) {
      this.localUserHome = e, this.remoteAgentService = n, this.environmentService = a, this.contextService = r, this.resolveOS = (async () => (await this.remoteAgentService.getEnvironment())?.os || yA)(), this.resolveUserHome = (async () => {
        const s = await this.remoteAgentService.getEnvironment();
        return this.maybeUnresolvedUserHome = s?.userHome ?? e;
      })();
    }
    hasValidBasename(e, n, a) {
      return typeof n == "string" || typeof n > "u" ? this.resolveOS.then(r => this.doHasValidBasename(e, r, n)) : this.doHasValidBasename(e, n, a);
    }
    doHasValidBasename(e, n, a) {
      return e.scheme === ue.file || e.scheme === ue.vscodeRemote ? hhe(a ?? fo(e), n === Is.Windows) : !0;
    }
    get defaultUriScheme() {
      return ED.findDefaultUriScheme(this.environmentService, this.contextService);
    }
    static findDefaultUriScheme(e, n) {
      if (e.remoteAuthority) return ue.vscodeRemote;
      const a = yGe(n.getWorkspace());
      if (a) return a;
      const r = n.getWorkspace().folders[0];
      if (r) return r.uri.scheme;
      const s = n.getWorkspace().configuration;
      return s ? s.scheme : ue.file;
    }
    userHome(e) {
      return e?.preferLocal ? this.localUserHome : this.resolveUserHome;
    }
    get resolvedUserHome() {
      return this.maybeUnresolvedUserHome;
    }
    get path() {
      return this.resolveOS.then(e => e === Is.Windows ? fa : ln);
    }
    async fileURI(e) {
      let n = "";
      if ((await this.resolveOS) === Is.Windows && (e = e.replace(/\\/g, "/")), e[0] === "/" && e[1] === "/") {
        const r = e.indexOf("/", 2);
        r === -1 ? (n = e.substring(2), e = "/") : (n = e.substring(2, r), e = e.substring(r) || "/");
      }
      return A.from({
        scheme: ue.file,
        authority: n,
        path: e,
        query: "",
        fragment: ""
      });
    }
  };
ED = J([L(1, FV), L(2, NV), L(3, gR)], ED);
function txe(e) {
  return typeof e == "object" && "uri" in e && "pattern" in e;
}