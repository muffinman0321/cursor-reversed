var ConnectionLostEvent = class {
    constructor(e, a) {
      this.reconnectionToken = e, this.millisSinceLastIncomingData = a, this.type = 0;
    }
  },
  ReconnectionWaitEvent = class {
    constructor(e, a, n, t) {
      this.reconnectionToken = e, this.millisSinceLastIncomingData = a, this.durationSeconds = n, this.cancellableTimer = t, this.type = 1;
    }
    skipWait() {
      this.cancellableTimer.cancel();
    }
  },
  ReconnectionRunningEvent = class {
    constructor(e, a, n) {
      this.reconnectionToken = e, this.millisSinceLastIncomingData = a, this.attempt = n, this.type = 2;
    }
  },
  ConnectionGainEvent = class {
    constructor(e, a, n) {
      this.reconnectionToken = e, this.millisSinceLastIncomingData = a, this.attempt = n, this.type = 4;
    }
  },
  ReconnectionPermanentFailureEvent = class {
    constructor(e, a, n, t, s) {
      this.reconnectionToken = e, this.millisSinceLastIncomingData = a, this.attempt = n, this.handled = t, this.reason = s, this.type = 3;
    }
  },
  _PersistentConnection = class re extends Disposable {
    constructor(a, n, t, s, r, o) {
      if (super(), this._remoteAuthority = a, this._connectionType = n, this._options = t, this.reconnectionToken = s, this.protocol = r, this._onDidStateChange = this._register(new Emitter()), this.onDidStateChange = this._onDidStateChange.event, this._permanentFailure = !1, this._isReconnecting = !1, this._reconnectGainPublished = !1, this._reconnectAfterCurrent = !1, this._reconnectPaused = !1, this._isDormant = !1, this._dormancyResumeInFlight = !1, this._dormancyResumeSocketClosed = !1, this._isDisposed = !1, this._reconnectionFailureIsFatal = o.reconnectionFailureIsFatal, this._onDidStateChange.fire(new ConnectionGainEvent(this.reconnectionToken, 0, 0)), this._register(r.onSocketClose(i => {
        if (this._isDormant) {
          this._dormancyResumeInFlight && (this._dormancyResumeSocketClosed = !0);
          return;
        }
        const l = commonLogPrefix(this._connectionType, this.reconnectionToken, !0);
        i ? i.type === 0 ? (this._lastSocketCloseError = i.error, this._options.logService.info(`${l} received socket close event (hadError: ${i.hadError}).`), i.error && this._options.logService.error(i.error)) : (this._lastSocketCloseError = void 0, this._options.logService.info(`${l} received socket close event (wasClean: ${i.wasClean}, code: ${i.code}, reason: ${i.reason}).`), i.event && this._options.logService.error(i.event)) : (this._lastSocketCloseError = void 0, this._options.logService.info(`${l} received socket close event.`)), this._requestReconnect();
      })), this._register(r.onSocketTimeout(i => {
        if (this._isDormant) return;
        const l = commonLogPrefix(this._connectionType, this.reconnectionToken, !0);
        this._options.logService.info(`${l} received socket timeout event (unacknowledgedMsgCount: ${i.unacknowledgedMsgCount}, timeSinceOldestUnacknowledgedMsg: ${i.timeSinceOldestUnacknowledgedMsg}, timeSinceLastReceivedSomeData: ${i.timeSinceLastReceivedSomeData}).`), this._requestReconnect();
      })), re._instances.push(this), this._register(toDisposable(() => {
        const i = re._instances.indexOf(this);
        i >= 0 && re._instances.splice(i, 1), !re._instances.some(l => l._remoteAuthority === this._remoteAuthority) && !re._dormancyOperationByAuthority.has(this._remoteAuthority) && (re._openDormancyAdmission(this._remoteAuthority), re._authoritiesDesiredDormant.delete(this._remoteAuthority), re._authorityDormancyGeneration.delete(this._remoteAuthority));
      })), re._dormantAuthorities.has(this._remoteAuthority) && (this._isDormant = !0, this._reconnectPaused = !0, this.protocol.suspend()), o.inheritAuthorityPermanentFailure !== !1) {
        const i = re._getPermanentFailureState(this._remoteAuthority);
        i && this._gotoPermanentFailure(i.millisSinceLastIncomingData, i.attempt, i.handled, i.reason);
      } else re.clearPermanentFailure(this._remoteAuthority);
    }
    static triggerPermanentFailure(a, n, t, s, r) {
      const o = {
        millisSinceLastIncomingData: n,
        attempt: t,
        handled: s,
        reason: getRemoteConnectionFailureReason(r),
        kind: getRemoteConnectionPermanentFailureKind(r)
      };
      this._permanentFailureByKey.set(a, o), this._instances.forEach(i => {
        i.getRemoteAuthority() === a && i._gotoPermanentFailure(o.millisSinceLastIncomingData, o.attempt, o.handled, o.reason);
      });
    }
    static debugTriggerReconnection() {
      this._instances.forEach(a => a._beginReconnecting());
    }
    static clearPermanentFailure(a) {
      this._permanentFailureByKey.delete(a), this._debugReconnectPermanentFailureAuthorities.delete(a), this._instances.forEach(n => {
        n.getRemoteAuthority() === a && (n._permanentFailure = !1);
      });
    }
    static debugPauseSocketWriting() {
      this._instances.forEach(a => a._pauseSocketWriting());
    }
    static debugTriggerPermanentDisconnect(a) {
      this._debugReconnectPermanentFailureAuthorities.add(a), this._instances.forEach(n => {
        n.getRemoteAuthority() === a && n._disposeSocketForDebugDisconnect();
      });
    }
    static debugTriggerConnectionDrop(a) {
      this._instances.forEach(n => {
        n.getRemoteAuthority() === a && n._disposeSocketForDebugDisconnect();
      });
    }
    static _closeDormancyAdmission(a) {
      this._dormantAuthorities.has(a) || (this._dormantAuthorities.add(a), this._authorityWakeWaiters.set(a, promiseWithResolvers()));
    }
    static _openDormancyAdmission(a) {
      this._dormantAuthorities.delete(a), this._authorityWakeWaiters.get(a)?.resolve(), this._authorityWakeWaiters.delete(a);
    }
    static _recordDormancyIntent(a, n) {
      n ? this._authoritiesDesiredDormant.add(a) : this._authoritiesDesiredDormant.delete(a);
      const t = (this._authorityDormancyGeneration.get(a) ?? 0) + 1;
      return this._authorityDormancyGeneration.set(a, t), t;
    }
    static _queueDormancyOperation(a, n) {
      const s = (this._dormancyOperationByAuthority.get(a) ?? Promise.resolve()).catch(() => {}).then(n),
        r = s.then(() => {}, () => {});
      return this._dormancyOperationByAuthority.set(a, r), r.finally(() => {
        this._dormancyOperationByAuthority.get(a) === r && (this._dormancyOperationByAuthority.delete(a), this._instances.some(o => o._remoteAuthority === a) || (this._openDormancyAdmission(a), this._authoritiesDesiredDormant.delete(a), this._authorityDormancyGeneration.delete(a)));
      }), s;
    }
    static whenAuthorityLeavesDormancy(a) {
      if (this._dormantAuthorities.has(a)) return (async () => {
        for (; this._dormantAuthorities.has(a);) {
          const n = this._authorityWakeWaiters.get(a);
          if (!n) throw new Error(`Dormant authority ${a} has no wake waiter`);
          await n.promise;
        }
      })();
    }
    static async suspendAllForDormancy(a) {
      this._closeDormancyAdmission(a);
      const n = this._recordDormancyIntent(a, !0);
      return this._queueDormancyOperation(a, async () => {
        let t = 0;
        const s = new Set();
        for (;;) {
          const r = this._instances.filter(i => i.getRemoteAuthority() === a && !i._isDisposed && !i._isDormant && !s.has(i));
          if (r.length === 0) return !this._instances.some(l => l.getRemoteAuthority() === a && !l._isDisposed) && this._authorityDormancyGeneration.get(a) === n && (this._openDormancyAdmission(a), this._authoritiesDesiredDormant.delete(a), this._authorityDormancyGeneration.delete(a)), t;
          r.forEach(i => s.add(i));
          const o = await Promise.all(r.map(i => i._suspendForDormancy()));
          if (t += o.filter(Boolean).length, o.some(i => !i)) {
            const i = new Set();
            let l = !0;
            for (;;) {
              const m = this._instances.filter(c => c.getRemoteAuthority() === a && !c._isDisposed && c._isDormant && !i.has(c));
              if (m.length === 0) break;
              if (m.forEach(c => i.add(c)), (await Promise.all(m.map(c => c._resumeFromDormancy()))).some(c => !c)) {
                l = !1;
                break;
              }
            }
            return l && this._authorityDormancyGeneration.get(a) === n ? (this._authoritiesDesiredDormant.delete(a), this._authorityDormancyGeneration.delete(a), this._openDormancyAdmission(a), 0) : this._authorityDormancyGeneration.get(a) === n ? -1 : 0;
          }
        }
      });
    }
    static async resumeAllFromDormancy(a) {
      const n = this._recordDormancyIntent(a, !1);
      return this._queueDormancyOperation(a, async () => {
        this.clearPermanentFailure(a);
        const t = new Set();
        let s = !1,
          r = !0;
        for (;;) {
          const i = this._instances.filter(m => m.getRemoteAuthority() === a && !m._isDisposed && m._isDormant && !t.has(m));
          if (i.length === 0) break;
          if (s = !0, i.forEach(m => t.add(m)), (await Promise.all(i.map(m => m._resumeFromDormancy()))).some(m => !m)) {
            r = !1;
            break;
          }
        }
        if (!s) {
          const i = this._instances.some(l => l.getRemoteAuthority() === a && !l._isDisposed && !l._isPermanentFailure && !l.protocol.isSuspended);
          return this._authorityDormancyGeneration.get(a) === n && !this._authoritiesDesiredDormant.has(a) ? (this._openDormancyAdmission(a), this._authorityDormancyGeneration.delete(a), i) : !1;
        }
        if (r && this._authorityDormancyGeneration.get(a) === n && !this._authoritiesDesiredDormant.has(a)) return this._openDormancyAdmission(a), this._authorityDormancyGeneration.delete(a), !0;
        this._closeDormancyAdmission(a);
        const o = this._instances.filter(i => i.getRemoteAuthority() === a && !i._isDisposed);
        return await Promise.all(o.map(i => i._suspendForDormancy())), this._authorityDormancyGeneration.get(a) === n && this._authoritiesDesiredDormant.add(a), !1;
      });
    }
    static isDormant(a) {
      return this._instances.some(n => n.getRemoteAuthority() === a && n._isDormant);
    }
    static getPermanentFailureKind(a) {
      return this._getPermanentFailureState(a)?.kind;
    }
    static _abandonDormancyAfterServerStateLoss(a) {
      const n = this._recordDormancyIntent(a, !1);
      return this._queueDormancyOperation(a, async () => {
        if (this._authorityDormancyGeneration.get(a) === n) {
          for (const t of this._instances) t.getRemoteAuthority() === a && !t._isDisposed && (t._isDormant = !1);
          this._openDormancyAdmission(a), this._authoritiesDesiredDormant.delete(a), this._authorityDormancyGeneration.delete(a);
        }
      });
    }
    static getDormantQueueStats(a) {
      let n = 0,
        t = 0,
        s = 0;
      for (const r of this._instances) {
        if (r.getRemoteAuthority() !== a || r._isDisposed || !r._isDormant) continue;
        n++;
        const o = r.protocol.getOutgoingQueueStats();
        t += o.messageCount, s += o.byteSize;
      }
      return {
        connections: n,
        queuedMessages: t,
        queuedBytes: s
      };
    }
    getRemoteAuthority() {
      return this._remoteAuthority;
    }
    static notifySystemSuspended() {
      this._systemSuspended = !0, this._systemPowerGeneration++;
      for (const a of this._instances) a._isBackgroundComposerConnection() && a._reconnectWait?.cancel();
      this._onDidChangeSystemPower.fire();
    }
    static notifySystemResumed() {
      this._systemSuspended = !1, this._systemPowerGeneration++, this._onDidChangeSystemPower.fire();
    }
    static isSystemSuspended() {
      return this._systemSuspended;
    }
    get _isPermanentFailure() {
      return this._permanentFailure || re._getPermanentFailureState(this.getRemoteAuthority()) !== void 0;
    }
    dispose() {
      this._isDisposed = !0, this._cancelActiveReconnectWork(), super.dispose();
    }
    cancelReconnect() {
      return this._reconnectPaused = !0, this._cancelActiveReconnectWork(), this._reconnectingPromise ?? Promise.resolve();
    }
    async retryNow() {
      if (this._isDormant || re._dormantAuthorities.has(this._remoteAuthority)) {
        if (this._permanentFailure = !1, re.clearPermanentFailure(this._remoteAuthority), !(await re.resumeAllFromDormancy(this._remoteAuthority))) {
          if (re.getPermanentFailureKind(this._remoteAuthority) === "serverStateLost") {
            await re._abandonDormancyAfterServerStateLoss(this._remoteAuthority);
            return;
          }
          throw new Error(`Failed to resume all dormant connections for ${this._remoteAuthority}`);
        }
        return;
      }
      this._reconnectPaused && (await this._reconnectingPromise, this._reconnectPaused = !1), this._permanentFailure = !1, re.clearPermanentFailure(this.getRemoteAuthority()), await this._beginReconnecting();
    }
    async _suspendForDormancy() {
      if (this._isDisposed || this._isDormant || (this._isDormant = !0, this._reconnectPaused = !0, this._cancelActiveReconnectWork(), await this._reconnectingPromise, this._isDisposed || !this._isDormant)) return !1;
      this._reconnectPaused = !0;
      try {
        this.protocol.suspend();
      } catch (a) {
        return this._options.logService.error(`${commonLogPrefix(this._connectionType, this.reconnectionToken, !0)} failed to suspend for dormancy. Error: ${errorToString(a)}`), !1;
      }
      return this._options.logService.info(`${commonLogPrefix(this._connectionType, this.reconnectionToken, !0)} suspended for dormancy; the pod lease for this connection is released until it resumes.`), !0;
    }
    async _resumeFromDormancy() {
      if (!this._isDormant) return !0;
      if (this._isDisposed || (this._reconnectPaused = !1, await this._reconnectingPromise, this._isDisposed)) return !1;
      let a = !1;
      this._dormancyResumeInFlight = !0, this._dormancyResumeSocketClosed = !1;
      const n = this.onDidStateChange(r => {
        r.type === 4 && (a = !0, this._isDormant = !1);
      });
      let t = !1;
      const s = setTimeout(() => {
        t = !0, this._reconnectPaused = !0, this._cancelActiveReconnectWork();
      }, DORMANCY_RESUME_TIMEOUT_MS);
      try {
        await this._beginReconnecting();
      } finally {
        clearTimeout(s), this._dormancyResumeInFlight = !1, n.dispose();
      }
      return a && !t;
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
      const a = this._reconnectingPromise;
      if (a) return a;
      this._isReconnecting = !0, this._reconnectGainPublished = !1;
      const n = new CancellationTokenSource();
      this._reconnectCancellation = n;
      const t = this._runReconnectingLoop(n.token).finally(() => {
        this._reconnectCancellation === n && (this._reconnectCancellation = void 0), n.dispose(), this._reconnectingPromise === t && (this._reconnectingPromise = void 0, this._isReconnecting = !1);
        const s = this._reconnectAfterCurrent;
        this._reconnectAfterCurrent = !1, this._reconnectGainPublished = !1, s && !this._isDisposed && !this._isDormant && !this._reconnectPaused && this._beginReconnecting();
      });
      return this._reconnectingPromise = t, t;
    }
    _isBackgroundComposerConnection() {
      const a = this.getRemoteAuthority();
      return !!(a && bcOrPodIdFromAuthority(a) !== void 0);
    }
    async _runReconnectingLoop(a) {
      if (this._isPermanentFailure || this._isDisposed || this._reconnectPaused) return;
      const n = commonLogPrefix(this._connectionType, this.reconnectionToken, !0);
      this._options.logService.info(`${n} starting reconnecting loop. You can get more information with the trace log level.`), this._onDidStateChange.fire(new ConnectionLostEvent(this.reconnectionToken, this.protocol.getMillisSinceLastIncomingData()));
      const t = [0, 5, 5, 10, 10, 10, 10, 10, 30, 30, 30, 30, 60, 60, 60, 60, 120],
        s = Date.now();
      let r = s,
        o = -1,
        i = 0;
      const l = this._isBackgroundComposerConnection();
      let m,
        d = re._systemPowerGeneration;
      const c = async u => {
        if (!l || isPermanentConnectionError(u)) return "giveUp";
        const _ = this._options.systemResumeGraceMs ?? SYSTEM_RESUME_GRACE_MS;
        return (await this._waitForSystemPowerChange(d, _, a)) ? (this._options.logService.info(`${n} The system resumed as this reconnect was giving up; retrying instead.`), m = Date.now(), o = -1, "retry") : this._shouldStopReconnect(a) ? "stop" : "giveUp";
      };
      do {
        o++;
        const u = m !== void 0 ? o === 0 ? 0 : SYSTEM_RESUME_VERIFY_RETRY_SECONDS : o < t.length ? t[o] : t[t.length - 1];
        try {
          if (u > 0) {
            const g = sleep(u);
            this._reconnectWait = g, this._onDidStateChange.fire(new ReconnectionWaitEvent(this.reconnectionToken, this.protocol.getMillisSinceLastIncomingData(), u, g)), this._options.logService.info(`${n} waiting for ${u} seconds before reconnecting...`);
            try {
              await g;
            } catch (h) {
              if (!isCancellationError(h)) throw h;
            } finally {
              this._reconnectWait === g && (this._reconnectWait = void 0);
            }
          }
          if (l && re._systemSuspended && (this._options.logService.info(`${n} the system is suspended; reconnecting pauses until it resumes.`), await this._waitWhileSystemSuspended(n, a), this._options.logService.info(`${n} the system resumed; failures until the network answers do not count.`), m = Date.now(), o = 0), this._isDisposed || this._reconnectPaused) break;
          if (this._isPermanentFailure) {
            this._options.logService.error(`${n} permanent failure occurred while running the reconnecting loop.`);
            break;
          }
          d = re._systemPowerGeneration, this._onDidStateChange.fire(new ReconnectionRunningEvent(this.reconnectionToken, this.protocol.getMillisSinceLastIncomingData(), o + 1)), this._options.logService.info(`${n} resolving connection...`);
          const _ = await resolveConnectionOptions(this._options, this.reconnectionToken, this.protocol, a);
          if (this._shouldStopReconnect(a)) break;
          this._options.logService.info(`${n} connecting to ${_.connectTo}...`);
          const T = new CancellationTokenSource(a),
            v = setTimeout(() => T.cancel(), this._options.reconnectTimeoutMs ?? DEFAULT_RECONNECT_TIMEOUT_MS);
          try {
            if (this._connectionType === 1 && re._debugReconnectPermanentFailureAuthorities.delete(this.getRemoteAuthority())) throw new RemoteAuthorityResolverError("Simulated permanent reconnect failure (developer)", RemoteAuthorityResolverErrorCode.NotAvailable);
            this._dormancyResumeInFlight && (this._dormancyResumeSocketClosed = !1), await this._reconnect(_, T.token);
          } finally {
            clearTimeout(v), T.dispose();
          }
          if (this._shouldStopReconnect(a)) {
            this._suspendProtocolAfterSupersededReconnect(n);
            break;
          }
          if (this._isDormant && this._dormancyResumeSocketClosed) {
            this._suspendProtocolAfterSupersededReconnect(n);
            continue;
          }
          this._reconnectPaused = !1, this._options.logService.info(`${n} reconnected!`), this._reconnectGainPublished = !0, this._onDidStateChange.fire(new ConnectionGainEvent(this.reconnectionToken, this.protocol.getMillisSinceLastIncomingData(), o + 1));
          break;
        } catch (_) {
          if (this._isDormant && this._suspendProtocolAfterSupersededReconnect(n), this._shouldStopReconnect(a)) {
            this._options.logService.info(`${n} reconnecting was canceled.`);
            break;
          }
          if (_.code === "VSCODE_CONNECTION_ERROR") {
            if (l && i < MAX_BC_AUTH_REFRESH_ATTEMPTS && isRetryableBcAuthRejection(this._connectionType, _)) {
              i++, this._options.logService.info(`${n} The server rejected the handshake auth (${i}/${MAX_BC_AUTH_REFRESH_ATTEMPTS}); the next attempt re-resolves the authority for a fresh connection token. Error: ${errorToString(_)}`);
              continue;
            }
            this._options.logService.error(`${n} A permanent error occurred in the reconnecting loop! Will give up now! Error: ${errorToString(_)}`), this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), o + 1, !1, _);
            break;
          }
          if (l && !isPermanentConnectionError(_)) {
            if (re._systemSuspended || d !== re._systemPowerGeneration) {
              this._options.logService.info(`${n} This attempt spanned a system sleep, so it does not count; reconnecting resumes once the system is awake. Error: ${errorToString(_)}`), m = Date.now(), o = -1;
              continue;
            }
            if (m !== void 0) {
              if (isNetworkReconnectError(_) && Date.now() - m < SYSTEM_RESUME_VERIFY_WINDOW_MS) {
                this._options.logService.info(`${n} The network is not answering yet after a system sleep; retrying without counting it. Error: ${errorToString(_)}`);
                continue;
              }
              m = void 0, r = Date.now(), o = 0;
            }
          }
          if (Date.now() - s > 108e5 && !l) {
            this._options.logService.error(`${n} An error occurred while reconnecting, but it will be treated as a permanent error because the reconnection grace time has expired! Will give up now! Error: ${errorToString(_)}`), this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), o + 1, !1, _);
            break;
          }
          if (RemoteAuthorityResolverError.isTemporarilyNotAvailable(_) || isSerializedInternalOrUnknownConnectError(_)) {
            if (l && shouldStopBackgroundComposerTransientReconnect({
              attempts: o + 1,
              elapsedMs: Date.now() - r
            })) {
              const v = await c(_);
              if (v === "retry") continue;
              if (v === "stop") break;
              this._options.logService.info(`${n} Cloud-agent transient reconnect budget exhausted; stopping automatic retries. Error: ${errorToString(_)}`), this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), o + 1, !1, _);
              break;
            }
            this._options.logService.info(`${n} A temporarily not available error occurred while trying to reconnect, will try again...`), this._options.logService.trace(_);
            continue;
          }
          if (_.code === REMOTE_SOCKET_FACTORY_MISSING_ERROR_CODE) {
            this._options.logService.info(`${n} No socket factory is registered right now, will try again...`), this._options.logService.trace(_);
            continue;
          }
          if ((_.code === "ETIMEDOUT" || _.code === "ENETUNREACH" || _.code === "ECONNREFUSED" || _.code === "ECONNRESET") && _.syscall === "connect") {
            this._options.logService.info(`${n} A network error occurred while trying to reconnect, will try again...`), this._options.logService.trace(_);
            continue;
          }
          if (isCancellationError(_)) {
            this._options.logService.info(`${n} A promise cancelation error occurred while trying to reconnect, will try again...`), this._options.logService.trace(_);
            continue;
          }
          if (_ instanceof RemoteAuthorityResolverError) {
            const v = await c(_);
            if (v === "retry") continue;
            if (v === "stop") break;
            this._options.logService.error(`${n} A RemoteAuthorityResolverError occurred while trying to reconnect. Will give up now! Error: ${errorToString(_)}`), l && this._options.logService.info(`${n} A RemoteAuthorityResolverError occurred while trying to reconnect. For background composer, we should ideally try to reconnect, but we're not doing that for now...`), this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), o + 1, RemoteAuthorityResolverError.isHandled(_), _);
            break;
          }
          if (this._options.logService.error(`${n} An unknown error occurred while trying to reconnect, since this is an unknown case, it will be treated as a permanent error! Will give up now! Error: ${errorToString(_)}`), l) {
            if (this._lastSocketCloseError && this._lastSocketCloseError.code === CURSOR_SOCKET_CLOSE_ERROR_CODE_TRANSIENT) {
              this._options.logService.info(`${n} A transient cursor-socket close error occurred before reconnect, will try again...`), this._options.logService.trace(errorToString(this._lastSocketCloseError));
              continue;
            }
            if ("_code" in _ && _._code === "TemporarilyNotAvailable" || "code" in _ && _.code === "TemporarilyNotAvailable") {
              if (shouldStopBackgroundComposerTransientReconnect({
                attempts: o + 1,
                elapsedMs: Date.now() - r
              })) {
                const g = await c(_);
                if (g === "retry") continue;
                if (g === "stop") break;
                this._options.logService.info(`${n} Cloud-agent transient reconnect budget exhausted; stopping automatic retries. Error: ${errorToString(_)}`), this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), o + 1, !1, _);
                break;
              }
              this._options.logService.info(`${n} Temporarily not available error in background composer, will try again...`);
              continue;
            }
            this._options.logService.info(`${n} An unknown error occurred while trying to reconnect. For background composer, we should ideally try to reconnect, but we're not doing that for now...`);
            const v = await c(_);
            if (v === "retry") continue;
            if (v === "stop") break;
          }
          this._onReconnectionPermanentFailure(this.protocol.getMillisSinceLastIncomingData(), o + 1, !1, _);
          break;
        }
      } while (!this._isPermanentFailure && !this._isDisposed && !this._reconnectPaused);
    }
    async _waitForSystemPowerChange(a, n, t) {
      if (re._systemPowerGeneration !== a) return !0;
      const s = new DisposableStore();
      try {
        const r = promiseWithResolvers();
        return s.add(re._onDidChangeSystemPower.event(() => r.resolve(!0))), s.add(t.onCancellationRequested(() => r.resolve(!1))), s.add(disposableTimeout(() => r.resolve(!1), n)), await r.promise;
      } finally {
        s.dispose();
      }
    }
    async _waitWhileSystemSuspended(a, n) {
      for (; re._systemSuspended && !n.isCancellationRequested;) !(await this._waitForSystemPowerChange(re._systemPowerGeneration, SYSTEM_RESUME_WAIT_CAP_MS, n)) && !n.isCancellationRequested && (this._options.logService.info(`${a} no system resume arrived; treating the system as awake.`), re.notifySystemResumed());
    }
    _shouldStopReconnect(a) {
      return a.isCancellationRequested || this._isDisposed || this._reconnectPaused || this._isPermanentFailure;
    }
    _suspendProtocolAfterSupersededReconnect(a) {
      try {
        this.protocol.suspend();
      } catch (n) {
        this._options.logService.error(`${a} failed to detach a superseded reconnect socket. Error: ${errorToString(n)}`);
      }
    }
    _onReconnectionPermanentFailure(a, n, t, s) {
      this._reconnectionFailureIsFatal ? re.triggerPermanentFailure(this.getRemoteAuthority(), a, n, t, s) : this._gotoPermanentFailure(a, n, t, getRemoteConnectionFailureReason(s));
    }
    _gotoPermanentFailure(a, n, t, s) {
      this._permanentFailure = !0, this._cancelActiveReconnectWork(), this._onDidStateChange.fire(new ReconnectionPermanentFailureEvent(this.reconnectionToken, a, n, t, s)), this._options.keepSocketOnPermanentFailure !== !0 && safeDisposeProtocolAndSocket(this.protocol);
    }
    static _getPermanentFailureState(a) {
      return this._permanentFailureByKey.get(a);
    }
    _pauseSocketWriting() {
      this.protocol.pauseSocketWriting();
    }
    _disposeSocketForDebugDisconnect() {
      this.protocol.getSocket().dispose();
    }
  };
_PersistentConnection._debugReconnectPermanentFailureAuthorities = new Set(), _PersistentConnection._dormancyOperationByAuthority = new Map(), _PersistentConnection._dormantAuthorities = new Set(), _PersistentConnection._authoritiesDesiredDormant = new Set(), _PersistentConnection._authorityDormancyGeneration = new Map(), _PersistentConnection._authorityWakeWaiters = new Map(), _PersistentConnection._systemSuspended = !1, _PersistentConnection._systemPowerGeneration = 0, _PersistentConnection._onDidChangeSystemPower = new Emitter(), _PersistentConnection._permanentFailureByKey = new Map(), _PersistentConnection._instances = [];
function safeDisposeProtocolAndSocket(e) {
  try {
    e.acceptDisconnect();
    const a = e.getSocket();
    e.dispose(), a.dispose();
  } catch (a) {
    onUnexpectedError(a);
  }
}
function getErrorFromMessage(e) {
  if (e && e.type === "error") {
    const a = new Error(`Connection error: ${e.reason}`);
    return a.code = "VSCODE_CONNECTION_ERROR", a.remoteConnectionErrorReason = e.reason, a;
  }
  return null;
}
function getRemoteConnectionErrorReason(e) {
  const a = e?.remoteConnectionErrorReason;
  return typeof a == "string" ? a : void 0;
}
function stringRightPad(e, a) {
  for (; e.length < a;) e += " ";
  return e;
}
function _commonLogPrefix(e, a) {
  return `[remote-connection][${stringRightPad(connectionTypeToString(e), 13)}][${a.substr(0, 5)}\u2026]`;
}
function commonLogPrefix(e, a, n) {
  return `${_commonLogPrefix(e, a)}[${n ? "reconnect" : "initial"}]`;
}
function connectLogPrefix(e, a) {
  return `${commonLogPrefix(a, e.reconnectionToken, !!e.reconnectionProtocol)}[${e.connectTo}]`;
}
function logElapsed(e) {
  return `${Date.now() - e} ms`;
}
var IRemoteAgentService = createDecorator("remoteAgentService"),
  remoteConnectionLatencyMeasurer = new class {
    constructor() {
      this.maxSampleCount = 5, this.sampleDelay = 2e3, this.initial = [], this.maxInitialCount = 3, this.average = [], this.maxAverageCount = 100, this.highLatencyMultiple = 2, this.highLatencyMinThreshold = 500, this.highLatencyMaxThreshold = 1500, this.lastMeasurement = void 0;
    }
    get latency() {
      return this.lastMeasurement;
    }
    async measure(e) {
      let a = 1 / 0;
      for (let t = 0; t < this.maxSampleCount; t++) {
        const s = await e.getRoundTripTime();
        if (s === void 0) return;
        a = Math.min(a, s / 2), await timeout(this.sampleDelay);
      }
      this.average.push(a), this.average.length > this.maxAverageCount && this.average.shift();
      let n;
      return this.initial.length < this.maxInitialCount ? this.initial.push(a) : n = this.initial.reduce((t, s) => t + s, 0) / this.initial.length, this.lastMeasurement = {
        initial: n,
        current: a,
        average: this.average.reduce((t, s) => t + s, 0) / this.average.length,
        high: typeof n > "u" ? !1 : a > this.highLatencyMaxThreshold || a > this.highLatencyMinThreshold && a > n * this.highLatencyMultiple
      }, this.lastMeasurement;
    }
  }(),
  IPathService = createDecorator("pathService"),
  AbstractPathService = class {
    constructor(e, a, n, t) {
      this.localUserHome = e, this.remoteAgentService = a, this.environmentService = n, this.contextService = t, this.resolveOS = (async () => (await this.remoteAgentService.getEnvironment())?.os || OS)(), this.resolveUserHome = (async () => {
        const s = await this.remoteAgentService.getEnvironment();
        return this.maybeUnresolvedUserHome = s?.userHome ?? e;
      })();
    }
    hasValidBasename(e, a, n) {
      return typeof a == "string" || typeof a > "u" ? this.resolveOS.then(t => this.doHasValidBasename(e, t, a)) : this.doHasValidBasename(e, a, n);
    }
    doHasValidBasename(e, a, n) {
      return e.scheme === Schemas.file || e.scheme === Schemas.vscodeRemote ? isValidBasename(n ?? basename2(e), a === OperatingSystem.Windows) : !0;
    }
    get defaultUriScheme() {
      return AbstractPathService.findDefaultUriScheme(this.environmentService, this.contextService);
    }
    static findDefaultUriScheme(e, a) {
      if (e.remoteAuthority) return Schemas.vscodeRemote;
      const n = getVirtualWorkspaceScheme(a.getWorkspace());
      if (n) return n;
      const t = a.getWorkspace().folders[0];
      if (t) return t.uri.scheme;
      const s = a.getWorkspace().configuration;
      return s ? s.scheme : Schemas.file;
    }
    userHome(e) {
      return e?.preferLocal ? this.localUserHome : this.resolveUserHome;
    }
    get resolvedUserHome() {
      return this.maybeUnresolvedUserHome;
    }
    get path() {
      return this.resolveOS.then(e => e === OperatingSystem.Windows ? win32 : posix);
    }
    async fileURI(e) {
      let a = "";
      if ((await this.resolveOS) === OperatingSystem.Windows && (e = e.replace(/\\/g, "/")), e[0] === "/" && e[1] === "/") {
        const t = e.indexOf("/", 2);
        t === -1 ? (a = e.substring(2), e = "/") : (a = e.substring(2, t), e = e.substring(t) || "/");
      }
      return URI.from({
        scheme: Schemas.file,
        authority: a,
        path: e,
        query: "",
        fragment: ""
      });
    }
  };
AbstractPathService = __decorate([__param(1, IRemoteAgentService), __param(2, IWorkbenchEnvironmentService), __param(3, IWorkspaceContextService)], AbstractPathService);
function isISearchPatternBuilder(e) {
  return typeof e == "object" && "uri" in e && "pattern" in e;
}