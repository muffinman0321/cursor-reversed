var NJa,
  _be,
  mPe,
  Jns,
  pX,
  FQm,
  BQm,
  cat,
  eis,
  fPe,
  hJ,
  LJa,
  UQm,
  Kg = L({
    "async.cursor.js"() {
      "use strict";

      E(), Xn(), bi(), Ve(), NJa = 12, _be = class {
        constructor(t = NJa, e = {}) {
          this._maxSyncMs = t, this._now = e.now ?? Date.now, this._scheduleResume = e.scheduleResume ?? (n => setTimeout(n, 0)), this._sliceStartMs = this._now();
        }
        shouldYield() {
          return this._now() - this._sliceStartMs >= this._maxSyncMs;
        }
        async yieldNow() {
          await new Promise(t => this._scheduleResume(t)), this._sliceStartMs = this._now();
        }
        async yieldIfExhausted() {
          return this.shouldYield() ? (await this.yieldNow(), !0) : !1;
        }
      }, mPe = class {
        constructor(t, e) {
          this.timeoutMs = t, this.queue = [], this.waiter = void 0, this.wakeWaiter = void 0, this._end = !1, this._overflowed = !1, this.e = void 0, this._maxQueueSize = e?.maxQueueSize, this._onOverflow = e?.onOverflow;
        }
        get size() {
          return this.queue.length;
        }
        push(t) {
          if (this._maxQueueSize !== void 0 && this.queue.length >= this._maxQueueSize) {
            if (!this._overflowed) {
              this._overflowed = !0;
              const e = this._onOverflow ? this._onOverflow(this.queue.length, this._maxQueueSize) : new Error(`AsyncIterPushable: queue overflow (size=${this.queue.length}, max=${this._maxQueueSize})`);
              this.error(e);
            }
            return;
          }
          this.queue.push(t), this.wake();
        }
        end() {
          this._end = !0, this.wake();
        }
        error(t) {
          this.e ??= t, this.wake();
        }
        wake() {
          const t = this.wakeWaiter;
          t !== void 0 && (this.waiter = void 0, this.wakeWaiter = void 0, t());
        }
        [Symbol.asyncIterator]() {
          return {
            next: () => this.e !== void 0 ? Promise.reject(this.e) : this.queue.length > 0 ? Promise.resolve({
              done: !1,
              value: this.queue.shift()
            }) : this._end ? Promise.resolve({
              done: !0,
              value: void 0
            }) : this.waitForNext()
          };
        }
        async waitForNext() {
          this.waiter === void 0 && (this.waiter = new Promise(n => {
            this.wakeWaiter = n;
          }));
          const t = this.waiter;
          let e = !1;
          if (this.timeoutMs === void 0 ? await t : e = await xxk(t, this.timeoutMs), this.e !== void 0) throw this.e;
          if (this.queue.length > 0) return {
            done: !1,
            value: this.queue.shift()
          };
          if (e || this._end) return this.waiter === t && (this.waiter = void 0, this.wakeWaiter = void 0), {
            done: !0,
            value: void 0
          };
          throw new Error("AsyncIterPushable: should not be here");
        }
      }, Jns = class extends at {
        constructor(t, e) {
          super(), this._tick = t, this._options = e, this._pendingTick = this._register(new ei()), this._disposeAbortController = new AbortController(), this._tickInFlight = !1, this._runImmediatelyAfterCurrentTick = !1, this._consecutiveFailures = 0, this._register(On(() => this._disposeAbortController.abort()));
        }
        get isTickInFlight() {
          return this._tickInFlight;
        }
        get consecutiveFailures() {
          return this._consecutiveFailures;
        }
        get lastError() {
          return this._lastError;
        }
        get lastTickCompletedAtMs() {
          return this._lastTickCompletedAtMs;
        }
        start(t) {
          if (t?.immediate === !1) {
            this._lastTickCompletedAtMs = (this._options._testing?.now ?? Date.now)(), this.reschedule();
            return;
          }
          this._runTick();
        }
        reschedule(t) {
          this._tickInFlight || this._store.isDisposed || this._schedule(t ?? this._computeNextDelayMs());
        }
        runNow() {
          if (!this._store.isDisposed) {
            if (this._tickInFlight) {
              this._runImmediatelyAfterCurrentTick = !0;
              return;
            }
            this._runTick();
          }
        }
        resetBackoff() {
          this._consecutiveFailures = 0, this._lastError = void 0, this.reschedule();
        }
        notifyExternalTickCompleted() {
          this._lastTickCompletedAtMs = (this._options._testing?.now ?? Date.now)();
        }
        async _runTick() {
          if (!(this._tickInFlight || this._store.isDisposed)) {
            this._pendingTick.clear(), this._tickInFlight = !0;
            try {
              await this._tick(this._disposeAbortController.signal), this._consecutiveFailures = 0, this._lastError = void 0;
            } catch (t) {
              this._disposeAbortController.signal.aborted || this._options.isCancellation?.(t) === !0 ? (this._consecutiveFailures = 0, this._lastError = void 0) : (this._consecutiveFailures++, this._lastError = t, this._options.onTickError?.(t));
            } finally {
              this._tickInFlight = !1, this._lastTickCompletedAtMs = (this._options._testing?.now ?? Date.now)();
            }
            if (!this._store.isDisposed) {
              if (this._runImmediatelyAfterCurrentTick) {
                this._runImmediatelyAfterCurrentTick = !1, this._runTick();
                return;
              }
              this._schedule(this._computeNextDelayMs());
            }
          }
        }
        _computeNextDelayMs() {
          return this._options.computeNextDelayMs({
            consecutiveFailures: this._consecutiveFailures,
            lastError: this._lastError
          });
        }
        _schedule(t) {
          const e = () => void this._runTick(),
            n = this._options.context;
          if (n) {
            const i = n.setTimeout(e, t);
            this._pendingTick.value = On(() => n.clearTimeout(i));
          } else {
            const i = setTimeout(e, t);
            this._pendingTick.value = On(() => clearTimeout(i));
          }
        }
      }, pX = class extends at {
        constructor(t, e) {
          super(), this._options = e, this._poller = this._register(new Jns(t, {
            computeNextDelayMs: ({
              consecutiveFailures: n,
              lastError: i
            }) => this._computeNextDelayMs({
              consecutiveFailures: n,
              lastError: i
            }),
            onTickError: e.onTickError,
            isCancellation: e.isCancellation,
            context: e.context,
            _testing: {
              now: e._testing?.now
            }
          })), this._register(e.focus.onDidChangeFocus(n => this._onDidChangeFocus(n)));
        }
        start(t) {
          this._poller.start(t);
        }
        runNow() {
          this._poller.runNow();
        }
        resetBackoff() {
          this._poller.resetBackoff();
        }
        notifyExternalTickCompleted() {
          this._poller.notifyExternalTickCompleted();
        }
        _backoffComponentsMs({
          baseIntervalMs: t,
          consecutiveFailures: e,
          lastError: n
        }) {
          const i = Math.min(t * Math.pow(2, e), this._options.maxIntervalMs),
            r = e > 0 ? this._options.getErrorBackoffMs?.(n) : void 0,
            s = r !== void 0 && Number.isFinite(r) ? Math.max(0, r) : 0;
          return {
            exponentialBackoffMs: i,
            requestedBackoffMs: s
          };
        }
        _backoffMs(t) {
          const {
            exponentialBackoffMs: e,
            requestedBackoffMs: n
          } = this._backoffComponentsMs(t);
          return Math.max(e, n);
        }
        _computeNextDelayMs({
          consecutiveFailures: t,
          lastError: e
        }) {
          const n = this._options.focus.hasFocus ? this._options.focusedIntervalMs : this._options.unfocusedIntervalMs,
            i = this._backoffMs({
              baseIntervalMs: n,
              consecutiveFailures: t,
              lastError: e
            }),
            r = (this._options._testing?.randomFn ?? Math.random)() * .3 * i;
          return i + r;
        }
        _onDidChangeFocus(t) {
          if (!t) return;
          const {
              exponentialBackoffMs: e,
              requestedBackoffMs: n
            } = this._backoffComponentsMs({
              baseIntervalMs: this._options.focusedIntervalMs,
              consecutiveFailures: this._poller.consecutiveFailures,
              lastError: this._poller.lastError
            }),
            i = this._poller.lastTickCompletedAtMs,
            r = (this._options._testing?.now ?? Date.now)(),
            s = i === void 0 ? 0 : Math.max(0, i + e - r),
            o = Math.max(s, n);
          this._poller.reschedule(o);
        }
      }, FQm = class {
        constructor(t, e, n) {
          this._bufferedBytes = 0, this._options = e, this._queue = new mPe(t, n);
        }
        async push(t) {
          const e = this._queue.size;
          this._queue.push(t), this._queue.size > e && (this._bufferedBytes += t.byteLength), (this._backpressurePromise !== void 0 || this._bufferedBytes > this._options.queueHighWatermarkBytes) && (this._backpressurePromise ??= this._waitForLowWatermark().finally(() => {
            this._backpressurePromise = void 0;
          }), await this._backpressurePromise);
        }
        end() {
          this._queue.end();
        }
        error(t) {
          this._queue.error(t);
        }
        async _waitForLowWatermark() {
          for (;;) {
            if (this._options.shouldContinueWaiting && !this._options.shouldContinueWaiting() || this._bufferedBytes <= this._options.queueLowWatermarkBytes) return;
            await new Promise(t => {
              setTimeout(t, this._options.pollMs);
            });
          }
        }
        [Symbol.asyncIterator]() {
          const t = this._queue[Symbol.asyncIterator]();
          return {
            next: async () => {
              const e = await t.next();
              return e.done || (this._bufferedBytes = Math.max(0, this._bufferedBytes - e.value.byteLength)), e;
            }
          };
        }
      }, BQm = class {
        constructor(t, e) {
          if (this.isDisposed = !1, e.debounceDelayMs < 0) throw new Error("debounceDelayMs must be >= 0.");
          if (e.maxFlushDelayMs <= e.debounceDelayMs) throw new Error("maxFlushDelayMs must be greater than debounceDelayMs.");
          this.runner = t, this.debounceDelayMs = e.debounceDelayMs, this.maxFlushDelayMs = e.maxFlushDelayMs, this.debounceScheduler = new Wu(() => this.doRunTask(), this.debounceDelayMs), this.maxFlushScheduler = new Wu(() => this.doRunTask(), this.maxFlushDelayMs);
        }
        trigger() {
          this.isDisposed || (this.debounceScheduler.schedule(this.debounceDelayMs), this.maxFlushScheduler.isScheduled() || this.maxFlushScheduler.schedule(this.maxFlushDelayMs));
        }
        cancel() {
          this.debounceScheduler.cancel(), this.maxFlushScheduler.cancel();
        }
        flush() {
          this.isDisposed || !this.debounceScheduler.isScheduled() && !this.maxFlushScheduler.isScheduled() || (this.cancel(), this.doRunTask());
        }
        dispose() {
          this.isDisposed || (this.isDisposed = !0, this.debounceScheduler.dispose(), this.maxFlushScheduler.dispose());
        }
        doRunTask() {
          if (!this.isDisposed) {
            this.cancel();
            try {
              this.runner();
            } catch {}
          }
        }
      }, cat = class {
        constructor(t, e) {
          this.max = t, this.counter = 0, this.waiting = [], this.abortSignal = e ?? new AbortController().signal;
        }
        getCount() {
          return this.counter;
        }
        async withSemaphore(t, e) {
          await this.acquire();
          const n = Date.now();
          try {
            return this.abortSignal.aborted ? Promise.reject("Aborted") : await t();
          } finally {
            this.release(), e && e(Date.now() - n);
          }
        }
        async withRetrySemaphore(t, e, n = 3) {
          if (this.abortSignal.aborted) return Promise.reject("Aborted");
          for (let i = 1; i < n; i++) try {
            return await this.withSemaphore(t, e);
          } catch {
            await new Promise(s => setTimeout(s, 200 * i));
          }
          return await this.withSemaphore(t);
        }
        take() {
          if (this.waiting.length > 0 && this.counter < this.max) {
            this.counter++;
            const t = this.waiting.shift();
            t && t.resolve();
          }
        }
        acquire() {
          return this.counter < this.max ? (this.counter++, new Promise(t => {
            t();
          })) : new Promise((t, e) => {
            this.waiting.push({
              resolve: t,
              err: e
            });
          });
        }
        release() {
          this.counter--, this.take();
        }
        purge() {
          const t = this.waiting.length;
          for (let e = 0; e < t; e++) this.waiting[e].err("Task has been purged.");
          return this.counter = 0, this.waiting = [], t;
        }
      }, eis = class extends cat {
        constructor() {
          super(1);
        }
      }, fPe = class {
        constructor() {
          this._cells = new Map();
        }
        get size() {
          return this._cells.size;
        }
        capture(t) {
          return MJa(this._cell(t));
        }
        bump(t) {
          return this._cell(t).generation++, this.capture(t);
        }
        delete(t) {
          const e = this._cells.get(t);
          e !== void 0 && (e.generation++, this._cells.delete(t));
        }
        clear() {
          for (const t of this._cells.values()) t.generation++;
          this._cells.clear();
        }
        _cell(t) {
          let e = this._cells.get(t);
          return e === void 0 && (e = {
            generation: 0
          }, this._cells.set(t, e)), e;
        }
      }, hJ = class {
        constructor() {
          this._cell = {
            generation: 0
          };
        }
        get isInFlight() {
          return this._inFlight !== void 0;
        }
        run(t) {
          const e = this._inFlight;
          if (e !== void 0) return e;
          const n = MJa(this._cell);
          this._ownerToken = n;
          const i = this._runFenced(t, n).finally(() => {
            this._ownerToken === n && (this._ownerToken = void 0, this._inFlight = void 0);
          });
          return this._inFlight = i, i;
        }
        invalidate() {
          this._cell.generation++, this._ownerToken = void 0, this._inFlight = void 0;
        }
        dispose() {
          this.invalidate();
        }
        async _runFenced(t, e) {
          const n = await t(e);
          return e.throwIfStale(), n;
        }
      }, LJa = class extends Error {
        constructor(t, e) {
          super(e ?? `Request did not settle within ${t}ms`), this.name = "RequestDeadlineError", this.timeoutMs = t, this.cause = new DOMException(this.message, "TimeoutError");
        }
      }, UQm = class {
        constructor() {
          this._cell = {
            generation: 0
          }, this._hasUserWrite = !1;
        }
        get value() {
          return this._value;
        }
        get hasUserWrite() {
          return this._hasUserWrite;
        }
        userWrite(t) {
          this._cell.generation++, this._value = t, this._hasUserWrite = !0;
        }
        beginSystemDecision() {
          return MJa(this._cell);
        }
        commitSystemDecision(t, e) {
          if (!t.isCurrent()) return !1;
          const n = e(this._value);
          return n === void 0 ? !1 : (this._value = n, !0);
        }
        systemApply(t) {
          return this.commitSystemDecision(this.beginSystemDecision(), t);
        }
      };
    }
  }),
  Ec,
  bd = L({
    "host.js"() {
      "use strict";

      E(), kt(), Ec = Qn("hostService");
    }
  });
function OJa(t, e) {
  if (t.modelAllowlist !== void 0) return !1;
  const n = r => r.toLowerCase().replace(/-/g, "."),
    i = n(e);
  return !!(t.blockedModels && t.blockedModels.length > 0 && t.blockedModels.some(r => i.includes(n(r))) || t.allowedModels && t.allowedModels.length > 0 && !t.allowedModels.some(r => i.includes(n(r))));
}
function Rxk(t) {
  return t.teamId === void 0 || t.cacheMatchesIdentity === !1 ? !0 : t.enabled !== !1;
}
function Pxk(t) {
  return {
    ...t,
    remoteControlV2Policy: void 0,
    browserFeatures: !1,
    permissionsFileOverridesAutoRun: !1,
    enforceHooksReadiness: !1,
    allowSkillsCliInstalls: !1,
    projectsSettings: {
      enabled: !0
    },
    autoReview: {
      allowInstructions: [],
      blockInstructions: []
    }
  };
}
function Mxk(t) {
  if (!(t == null || typeof t != "object")) try {
    return qqt.fromJson(t, {
      ignoreUnknownFields: !0
    });
  } catch {
    return;
  }
}
var fb,
  mxn,
  Cpe,
  Jy = L({
    "adminSettingsService.js"() {
      "use strict";

      E(), Mu(), Ns(), qt(), Un(), kt(), Ve(), Rs(), er(), Kg(), bd(), fb = gl("adminSettingsService"), mxn = {
        allowedModels: [],
        blockedModels: [],
        sandGroupAccessMode: vZr.ALL,
        dotCursorProtection: !1,
        browserFeatures: !1,
        browserOriginAllowlist: [],
        allowedMcpConfiguration: void 0,
        byokDisabled: !1,
        marketplaceLeaderboardDisabled: !1,
        enforceHooksReadiness: !1,
        networkDenylist: [],
        networkAllowlist: [],
        cloudAgentEgressAllowlist: [],
        remotePermissionsFilePath: void 0,
        remotePermissionsFilePaths: [],
        localPermissionsFilePath: [],
        permissionsFileOverridesAutoRun: !1,
        autoReview: {
          allowInstructions: [],
          blockInstructions: []
        },
        sharedConversationSettings: {
          enabled: !1,
          allowedVisibilities: [],
          allowPublicIndexing: !1
        },
        sharedCanvasSettings: {
          enabled: !1
        },
        cursorBlameSettings: {
          enabled: !0
        },
        projectsSettings: {
          enabled: !0
        },
        attributionControls: {
          disableAttribution: !1
        },
        pullRequestPreferences: {
          prReviewOpenDestination: rN.UNSPECIFIED
        }
      }, Cpe = class extends at {
        constructor(t, e, n) {
          super(), this.cursorAuthenticationService = t, this.storageService = e, this.hostService = n, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.cached = mxn, this.scopeEpoch = 0, this.refreshSequence = 0, this.loadFromStorage(), this.cursorAuthenticationService.addLoginChangedListener(() => this.handleTeamScopeChange()), this._register(this.cursorAuthenticationService.onDidChangeTeamIds(() => this.handleTeamScopeChange())), this._register(this.cursorAuthenticationService.onDidChangeActiveTeamId(() => this.handleTeamScopeChange())), this._register(new pX(async r => {
            await this.refresh(r);
          }, {
            focusedIntervalMs: 300 * 1e3,
            unfocusedIntervalMs: 1800 * 1e3,
            maxIntervalMs: 3600 * 1e3,
            focus: this.hostService,
            context: Ut
          })).start();
        }
        isCacheForCurrentIdentity() {
          const t = this.storageService.getNumber(Cpe.CACHED_TEAM_ID_KEY, -1),
            e = this.storageService.get(Cpe.CACHED_AUTH_ID_KEY, -1),
            n = this.cursorAuthenticationService.getTeamId(),
            i = this.cursorAuthenticationService.getCurrentAuthId();
          return t !== void 0 && t === n && e !== void 0 && e === i;
        }
        failClosedPreservingCurrentIdentityBrowser(t) {
          const e = Pxk(t);
          return this.isCacheForCurrentIdentity() ? {
            ...e,
            browserFeatures: t.browserFeatures,
            allowSkillsCliInstalls: t.allowSkillsCliInstalls,
            projectsSettings: t.projectsSettings
          } : e;
        }
        handleTeamScopeChange() {
          this.scopeEpoch++;
          const t = JSON.stringify(this.cached);
          this.loadFromStorage(), JSON.stringify(this.cached) !== t && this._onDidChange.fire(this.cached), this.refresh();
        }
        loadFromStorage() {
          const t = Mxk(this.storageService.getObject(Cpe.STORAGE_KEY, -1)) ?? mxn;
          this.cached = this.failClosedPreservingCurrentIdentityBrowser(t);
        }
        saveToStorage(t, e) {
          this.storageService.store(Cpe.STORAGE_KEY, JSON.stringify(this.cached), -1, 0), t === void 0 ? this.storageService.remove(Cpe.CACHED_TEAM_ID_KEY, -1) : this.storageService.store(Cpe.CACHED_TEAM_ID_KEY, t, -1, 0), e === void 0 ? this.storageService.remove(Cpe.CACHED_AUTH_ID_KEY, -1) : this.storageService.store(Cpe.CACHED_AUTH_ID_KEY, e, -1, 0);
        }
        failClosedCachedTeamScopedSettingsAndNotify(t) {
          const e = JSON.stringify(this.cached);
          this.cached = this.failClosedPreservingCurrentIdentityBrowser(t), JSON.stringify(this.cached) !== e && this._onDidChange.fire(this.cached);
        }
        async refresh(t) {
          const e = JSON.stringify(this.cached),
            n = this.cursorAuthenticationService.getTeamId(),
            i = this.cursorAuthenticationService.getCurrentAuthId(),
            r = this.scopeEpoch,
            s = ++this.refreshSequence;
          if (!i) return this.cached = mxn, this.saveToStorage(void 0, i), JSON.stringify(this.cached) !== e && this._onDidChange.fire(this.cached), this.cached;
          try {
            const o = await this.cursorAuthenticationService.dashboardClient(),
              a = n === void 0 ? {
                ...mxn,
                remoteControlV2Policy: (await o.getTeamAdminSettingsOrEmptyIfNotInTeam({}, {
                  signal: t
                })).remoteControlV2Policy
              } : await o.getTeamAdminSettings({
                teamId: n
              }, {
                signal: t
              });
            if (this.scopeEpoch !== r || this.refreshSequence !== s || this.cursorAuthenticationService.getTeamId() !== n || this.cursorAuthenticationService.getCurrentAuthId() !== i) return this.cached;
            this.cached = a, this.saveToStorage(n, i);
          } catch (o) {
            return this.scopeEpoch !== r || this.refreshSequence !== s ? this.cached : (this.failClosedCachedTeamScopedSettingsAndNotify(n === void 0 ? mxn : this.cached), console.warn("[AdminSettingsService] Failed to refresh admin settings, keeping cached settings:", o), this.cached);
          }
          return JSON.stringify(this.cached) !== e && this._onDidChange.fire(this.cached), this.cached;
        }
        getCached() {
          return this.cached;
        }
        getBrowserFeaturesForCurrentIdentity() {
          return this.isCacheForCurrentIdentity() ? this.cached.browserFeatures : void 0;
        }
        getAllowSkillsCliInstallsForCurrentIdentity() {
          return this.isCacheForCurrentIdentity() ? this.cached.allowSkillsCliInstalls : void 0;
        }
        getAutoReviewRunModeResetIssuedAtMsForCurrentIdentity() {
          if (!this.isCacheForCurrentIdentity()) return;
          const t = this.cached.autoReviewRunModeReset;
          return t === void 0 ? void 0 : Number(t.issuedAtMs);
        }
        async getLatest() {
          return await this.refresh();
        }
        async forceRefresh() {
          return await this.refresh();
        }
        isModelBlocked(t) {
          return OJa(this.getCached(), t);
        }
        isCursorBlameEnabledForTeam() {
          return this.getCached().cursorBlameSettings?.enabled ?? !1;
        }
        isProjectsEnabledForTeam() {
          return Rxk({
            teamId: this.cursorAuthenticationService.getTeamId(),
            enabled: this.getCached().projectsSettings?.enabled,
            cacheMatchesIdentity: this.isCacheForCurrentIdentity()
          });
        }
        isOriginDisabledForTeam() {
          return this.cursorAuthenticationService.getTeamId() !== void 0 && this.isCacheForCurrentIdentity() && this.getCached().originDisabled === !0;
        }
        isAttributionDisabledByAdmin() {
          return this.getCached().attributionControls?.disableAttribution ?? !1;
        }
      }, Cpe.STORAGE_KEY = "adminSettings.cached", Cpe.CACHED_TEAM_ID_KEY = "adminSettings.cachedTeamId", Cpe.CACHED_AUTH_ID_KEY = "adminSettings.cachedAuthId", Cpe = Ae([F(0, ts), F(1, yi), F(2, Ec)], Cpe), Cn(fb, Cpe, 0, 1);
    }
  });
function jQm(t) {
  return t !== null && typeof t == "object" && Symbol.asyncIterator in t;
}
function Dxk(t) {
  return t !== null && typeof t == "object" && "then" in t && typeof t.then == "function";
}
function $Qm(t, e, n) {
  return {
    [Symbol.asyncIterator]() {
      const i = t[Symbol.asyncIterator]();
      let r = !1;
      const s = o => {
        r || (r = !0, o ? (e?.recordException(o instanceof Error ? o : new Error(String(o))), e?.setStatus({
          code: yTt.SpanStatusCode.ERROR,
          message: o instanceof Error ? o.message : "Stream failed"
        })) : e?.setStatus({
          code: yTt.SpanStatusCode.OK
        }), e?.end(), n?.());
      };
      return {
        async next() {
          try {
            const o = await i.next();
            return o.done && s(), o;
          } catch (o) {
            throw s(o), o;
          }
        },
        async return(o) {
          return s(), i.return ? i.return(o) : {
            done: !0,
            value: void 0
          };
        },
        async throw(o) {
          if (s(o), i.throw) return i.throw(o);
          throw o;
        }
      };
    }
  };
}
function Nxk(t) {
  const e = new Headers();
  try {
    const i = Wae(t)?.spanContext?.();
    if (i?.traceId && i.spanId) {
      const r = i.traceFlags ?? 0,
        s = `00-${i.traceId}-${i.spanId}-${r.toString(16).padStart(2, "0")}`;
      if (e.set("traceparent", s), e.set("backend-traceparent", s), i.traceState) {
        const o = typeof i.traceState.serialize == "function" ? i.traceState.serialize() : String(i.traceState);
        e.set("tracestate", o);
      }
    }
  } catch {}
  return e;
}
function HQm(...t) {
  const e = new Headers();
  for (const n of t) n && (n instanceof Headers ? n.forEach((i, r) => {
    e.set(r, i);
  }) : Object.entries(n).forEach(([i, r]) => {
    e.set(i, r);
  }));
  return e;
}
function zFe(t, e) {
  const {
    injectTraceHeaders: n = !0,
    extractHeaders: i
  } = e;
  return new Proxy(t, {
    get(r, s) {
      const o = r[s];
      return typeof o != "function" ? o : (a, l, c = {}) => {
        const u = lTi(a.withName(`rpc.${String(s)}`), {
            kind: yTt.SpanKind.CLIENT,
            attributes: {
              "rpc.method": String(s),
              "rpc.system": "connect"
            }
          }),
          d = Wae(u);
        let h;
        try {
          let p;
          if (n && (p = Nxk(u)), i) {
            const k = i(u);
            k && (p = HQm(p, k));
          }
          const f = HQm(c.headers, p),
            {
              signal: g,
              cleanup: _
            } = e.enableAbortSignal === !0 ? Lxk(u.signal, c.signal) : {
              signal: c.signal,
              cleanup: void 0
            };
          h = _;
          const b = (c.contextValues ?? cJa()).set(tis, u),
            y = {
              ...c,
              headers: f,
              signal: g,
              contextValues: b
            },
            S = o.call(r, l, y);
          return jQm(S) ? $Qm(S, d, h) : Dxk(S) ? S.then(k => jQm(k) ? $Qm(k, d, h) : (d?.setStatus({
            code: yTt.SpanStatusCode.OK
          }), d?.end(), h?.(), k)).catch(k => {
            throw d?.recordException(k instanceof Error ? k : new Error(String(k))), d?.setStatus({
              code: yTt.SpanStatusCode.ERROR,
              message: k instanceof Error ? k.message : "RPC call failed"
            }), d?.end(), h?.(), k;
          }) : (d?.setStatus({
            code: yTt.SpanStatusCode.OK
          }), d?.end(), h?.(), S);
        } catch (p) {
          throw d?.recordException(p instanceof Error ? p : new Error(String(p))), d?.setStatus({
            code: yTt.SpanStatusCode.ERROR,
            message: p instanceof Error ? p.message : "RPC call failed"
          }), d?.end(), h?.(), p;
        }
      };
    }
  });
}
function Lxk(t, e) {
  if (e === void 0 || e === t) return {
    signal: t
  };
  const n = new AbortController(),
    i = () => {
      n.abort(t.reason);
    },
    r = () => {
      n.abort(e.reason);
    };
  t.addEventListener("abort", i, {
    once: !0
  }), e.addEventListener("abort", r, {
    once: !0
  }), t.aborted ? i() : e.aborted && r();
  const s = () => {
    t.removeEventListener("abort", i), e.removeEventListener("abort", r);
  };
  return {
    signal: n.signal,
    cleanup: s
  };
}
var yTt,
  tis,
  FJa = L({
    "index.ts"() {
      E(), Ef(), Gd(), yTt = Jxo(nZa()), tis = VIk(void 0, {
        description: "anysphere.callerContext"
      });
    }
  });
async function b_(t, e) {
  return await new Promise((i, r) => {
    if (e?.aborted) {
      r(e.reason ?? new Error("Aborted"));
      return;
    }
    let s = !1;
    const o = () => {
        s || (s = !0, l.dispose(), e && e.removeEventListener("abort", a));
      },
      a = () => {
        o(), r(e.reason ?? new Error("Aborted"));
      };
    e && e.addEventListener("abort", a);
    const l = t.onChange(u => {
        u.state === "fulfilled" ? (o(), i(u.value)) : u.state === "rejected" && (o(), r(u.error));
      }),
      c = t.getState();
    c.state === "fulfilled" ? (o(), i(c.value)) : c.state === "rejected" && (o(), r(c.error));
  });
}
var lV,
  kCe = L({
    "observableValue.js"() {
      "use strict";

      E(), lV = class {
        constructor() {
          this.listeners = new Set(), this.state = {
            state: "pending"
          }, this.writeVersion = 0;
        }
        onChange(t) {
          return this.listeners.add(t), {
            dispose: () => {
              this.listeners.delete(t);
            }
          };
        }
        notifyListeners() {
          for (const t of this.listeners) t(this.state);
        }
        getState() {
          return this.state;
        }
        peekWriteVersion() {
          return this.writeVersion;
        }
        set(t) {
          const e = ++this.writeVersion;
          return this.state = {
            state: "fulfilled",
            value: t
          }, this.notifyListeners(), {
            dispose: () => {
              this.writeVersion === e && this.clear();
            }
          };
        }
        error(t) {
          this.writeVersion++, this.state = {
            state: "rejected",
            error: t
          }, this.notifyListeners();
        }
        clear() {
          this.writeVersion++, this.state = {
            state: "pending"
          }, this.notifyListeners();
        }
      };
    }
  });
function XI(t) {
  if (t === null) return "None";
  switch (t) {
    case 1:
      return "LocalProcess";
    case 2:
      return "LocalWebWorker";
    case 3:
      return "Remote";
  }
}
function Oxk(t) {
  switch (t) {
    case 0:
      return "None";
    case 1:
      return "Local";
    case 2:
      return "Remote";
  }
}
function Fxk(t, e, n, i) {
  const r = WQm(t, n),
    s = WQm(e, n),
    o = new Map(),
    a = c => {
      if (o.has(c.key)) return;
      const u = r.get(c.key) || null,
        d = s.get(c.key) || null,
        h = new zQm(u, d);
      o.set(h.key, h);
    };
  r.forEach(c => a(c)), s.forEach(c => a(c));
  const l = new Map();
  return o.forEach(c => {
    const u = !!c.local,
      d = !!c.remote,
      h = !!(c.local && c.local.isUnderDevelopment),
      p = !!(c.remote && c.remote.isUnderDevelopment);
    let f = 0;
    h && !p ? f = 1 : p && !h && (f = 2), l.set(c.key, i(c.identifier, c.kind, u, d, f));
  }), l;
}
function WQm(t, e) {
  const n = new Map();
  return t.forEach(i => {
    const r = new qQm(i, e(i));
    n.set(r.key, r);
  }), n;
}
function J6(t) {
  switch (t) {
    case 1:
      return "retrieval";
    case 2:
      return "agent-exec";
    case 3:
      return "user";
    case 4:
      return "always-local";
    case 5:
      return "local-agent-runtime";
  }
}
function GQm(t) {
  return t === void 0 ? "none" : J6(t);
}
function Bxk(t) {
  return t === 1 || t === 2 || t === 4 || t === 5;
}
function BJa(t, e, n) {
  let i = `${XI(t)}`;
  return e && (i += ` [role: ${J6(e)}]`), n && (i += ` pid: ${n}`), i;
}
var qQm,
  zQm,
  cV = L({
    "extensionHostKind.js"() {
      "use strict";

      E(), M0(), qQm = class {
        constructor(t, e) {
          this.desc = t, this.kind = e;
        }
        get key() {
          return am.toKey(this.desc.identifier);
        }
        get isUnderDevelopment() {
          return this.desc.isUnderDevelopment;
        }
      }, zQm = class {
        constructor(t, e) {
          this.local = t, this.remote = e;
        }
        get key() {
          return this.local ? this.local.key : this.remote.key;
        }
        get identifier() {
          return this.local ? this.local.desc.identifier : this.remote.desc.identifier;
        }
        get kind() {
          return this.local ? this.local.kind : this.remote.kind;
        }
      };
    }
  });
function VQm(t) {
  return t.contextMatchesRules(iis);
}
function KQm(t, e) {
  return t.length <= QQm && e.test(t) ? t : nis;
}
function YQm() {
  return {
    total: 0,
    count: 0,
    byCommand: new Map(),
    pendingRequests: new Map(),
    latencies: new ris()
  };
}