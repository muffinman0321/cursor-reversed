var Dfo,
  wbe,
  ATe,
  nth,
  qq,
  ith,
  rth,
  l7e,
  pYi,
  RTe,
  MTe,
  Pfo,
  sth,
  Ov = W({
    "async.cursor.js"() {
      "use strict";

      I(), gn(), ii(), we(), Dfo = 12, wbe = class {
        constructor(e = Dfo, t = {}) {
          this._maxSyncMs = e, this._now = t.now ?? Date.now, this._scheduleResume = t.scheduleResume ?? (n => setTimeout(n, 0)), this._sliceStartMs = this._now();
        }
        shouldYield() {
          return this._now() - this._sliceStartMs >= this._maxSyncMs;
        }
        async yieldNow() {
          await new Promise(e => this._scheduleResume(e)), this._sliceStartMs = this._now();
        }
        async yieldIfExhausted() {
          return this.shouldYield() ? (await this.yieldNow(), !0) : !1;
        }
      }, ATe = class {
        constructor(e, t) {
          this.timeoutMs = e, this.queue = [], this.waiter = void 0, this.wakeWaiter = void 0, this._end = !1, this._overflowed = !1, this.e = void 0, this._maxQueueSize = t?.maxQueueSize, this._onOverflow = t?.onOverflow;
        }
        get size() {
          return this.queue.length;
        }
        push(e) {
          if (this._maxQueueSize !== void 0 && this.queue.length >= this._maxQueueSize) {
            if (!this._overflowed) {
              this._overflowed = !0;
              const t = this._onOverflow ? this._onOverflow(this.queue.length, this._maxQueueSize) : new Error(`AsyncIterPushable: queue overflow (size=${this.queue.length}, max=${this._maxQueueSize})`);
              this.error(t);
            }
            return;
          }
          this.queue.push(e), this.wake();
        }
        end() {
          this._end = !0, this.wake();
        }
        error(e) {
          this.e ??= e, this.wake();
        }
        wake() {
          const e = this.wakeWaiter;
          e !== void 0 && (this.waiter = void 0, this.wakeWaiter = void 0, e());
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
          const e = this.waiter;
          let t = !1;
          if (this.timeoutMs === void 0 ? await e : t = await CZv(e, this.timeoutMs), this.e !== void 0) throw this.e;
          if (this.queue.length > 0) return {
            done: !1,
            value: this.queue.shift()
          };
          if (t || this._end) return this.waiter === e && (this.waiter = void 0, this.wakeWaiter = void 0), {
            done: !0,
            value: void 0
          };
          throw new Error("AsyncIterPushable: should not be here");
        }
      }, nth = class extends Ee {
        constructor(e, t) {
          super(), this._tick = e, this._options = t, this._pendingTick = this._register(new on()), this._disposeAbortController = new AbortController(), this._tickInFlight = !1, this._runImmediatelyAfterCurrentTick = !1, this._consecutiveFailures = 0, this._register(en(() => this._disposeAbortController.abort()));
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
        start(e) {
          if (e?.immediate === !1) {
            this._lastTickCompletedAtMs = (this._options._testing?.now ?? Date.now)(), this.reschedule();
            return;
          }
          this._runTick();
        }
        reschedule(e) {
          this._tickInFlight || this._store.isDisposed || this._schedule(e ?? this._computeNextDelayMs());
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
            } catch (e) {
              this._disposeAbortController.signal.aborted || this._options.isCancellation?.(e) === !0 ? (this._consecutiveFailures = 0, this._lastError = void 0) : (this._consecutiveFailures++, this._lastError = e, this._options.onTickError?.(e));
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
        _schedule(e) {
          const t = () => void this._runTick(),
            n = this._options.context;
          if (n) {
            const i = n.setTimeout(t, e);
            this._pendingTick.value = en(() => n.clearTimeout(i));
          } else {
            const i = setTimeout(t, e);
            this._pendingTick.value = en(() => clearTimeout(i));
          }
        }
      }, qq = class extends Ee {
        constructor(e, t) {
          super(), this._options = t, this._poller = this._register(new nth(e, {
            computeNextDelayMs: ({
              consecutiveFailures: n,
              lastError: i
            }) => this._computeNextDelayMs({
              consecutiveFailures: n,
              lastError: i
            }),
            onTickError: t.onTickError,
            isCancellation: t.isCancellation,
            context: t.context,
            _testing: {
              now: t._testing?.now
            }
          })), this._register(t.focus.onDidChangeFocus(n => this._onDidChangeFocus(n)));
        }
        start(e) {
          this._poller.start(e);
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
          baseIntervalMs: e,
          consecutiveFailures: t,
          lastError: n
        }) {
          const i = Math.min(e * Math.pow(2, t), this._options.maxIntervalMs),
            r = t > 0 ? this._options.getErrorBackoffMs?.(n) : void 0,
            s = r !== void 0 && Number.isFinite(r) ? Math.max(0, r) : 0;
          return {
            exponentialBackoffMs: i,
            requestedBackoffMs: s
          };
        }
        _backoffMs(e) {
          const {
            exponentialBackoffMs: t,
            requestedBackoffMs: n
          } = this._backoffComponentsMs(e);
          return Math.max(t, n);
        }
        _computeNextDelayMs({
          consecutiveFailures: e,
          lastError: t
        }) {
          const n = this._options.focus.hasFocus ? this._options.focusedIntervalMs : this._options.unfocusedIntervalMs,
            i = this._backoffMs({
              baseIntervalMs: n,
              consecutiveFailures: e,
              lastError: t
            }),
            r = (this._options._testing?.randomFn ?? Math.random)() * .3 * i;
          return i + r;
        }
        _onDidChangeFocus(e) {
          if (!e) return;
          const {
              exponentialBackoffMs: t,
              requestedBackoffMs: n
            } = this._backoffComponentsMs({
              baseIntervalMs: this._options.focusedIntervalMs,
              consecutiveFailures: this._poller.consecutiveFailures,
              lastError: this._poller.lastError
            }),
            i = this._poller.lastTickCompletedAtMs,
            r = (this._options._testing?.now ?? Date.now)(),
            s = i === void 0 ? 0 : Math.max(0, i + t - r),
            o = Math.max(s, n);
          this._poller.reschedule(o);
        }
      }, ith = class {
        constructor(e, t, n) {
          this._bufferedBytes = 0, this._options = t, this._queue = new ATe(e, n);
        }
        async push(e) {
          const t = this._queue.size;
          this._queue.push(e), this._queue.size > t && (this._bufferedBytes += e.byteLength), (this._backpressurePromise !== void 0 || this._bufferedBytes > this._options.queueHighWatermarkBytes) && (this._backpressurePromise ??= this._waitForLowWatermark().finally(() => {
            this._backpressurePromise = void 0;
          }), await this._backpressurePromise);
        }
        end() {
          this._queue.end();
        }
        error(e) {
          this._queue.error(e);
        }
        async _waitForLowWatermark() {
          for (;;) {
            if (this._options.shouldContinueWaiting && !this._options.shouldContinueWaiting() || this._bufferedBytes <= this._options.queueLowWatermarkBytes) return;
            await new Promise(e => {
              setTimeout(e, this._options.pollMs);
            });
          }
        }
        [Symbol.asyncIterator]() {
          const e = this._queue[Symbol.asyncIterator]();
          return {
            next: async () => {
              const t = await e.next();
              return t.done || (this._bufferedBytes = Math.max(0, this._bufferedBytes - t.value.byteLength)), t;
            }
          };
        }
      }, rth = class {
        constructor(e, t) {
          if (this.isDisposed = !1, t.debounceDelayMs < 0) throw new Error("debounceDelayMs must be >= 0.");
          if (t.maxFlushDelayMs <= t.debounceDelayMs) throw new Error("maxFlushDelayMs must be greater than debounceDelayMs.");
          this.runner = e, this.debounceDelayMs = t.debounceDelayMs, this.maxFlushDelayMs = t.maxFlushDelayMs, this.debounceScheduler = new sc(() => this.doRunTask(), this.debounceDelayMs), this.maxFlushScheduler = new sc(() => this.doRunTask(), this.maxFlushDelayMs);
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
      }, l7e = class {
        constructor(e, t) {
          this.max = e, this.counter = 0, this.waiting = [], this.abortSignal = t ?? new AbortController().signal;
        }
        getCount() {
          return this.counter;
        }
        async withSemaphore(e, t) {
          await this.acquire();
          const n = Date.now();
          try {
            return this.abortSignal.aborted ? Promise.reject("Aborted") : await e();
          } finally {
            this.release(), t && t(Date.now() - n);
          }
        }
        async withRetrySemaphore(e, t, n = 3) {
          if (this.abortSignal.aborted) return Promise.reject("Aborted");
          for (let i = 1; i < n; i++) try {
            return await this.withSemaphore(e, t);
          } catch {
            await new Promise(s => setTimeout(s, 200 * i));
          }
          return await this.withSemaphore(e);
        }
        take() {
          if (this.waiting.length > 0 && this.counter < this.max) {
            this.counter++;
            const e = this.waiting.shift();
            e && e.resolve();
          }
        }
        acquire() {
          return this.counter < this.max ? (this.counter++, new Promise(e => {
            e();
          })) : new Promise((e, t) => {
            this.waiting.push({
              resolve: e,
              err: t
            });
          });
        }
        release() {
          this.counter--, this.take();
        }
        purge() {
          const e = this.waiting.length;
          for (let t = 0; t < e; t++) this.waiting[t].err("Task has been purged.");
          return this.counter = 0, this.waiting = [], e;
        }
      }, pYi = class extends l7e {
        constructor() {
          super(1);
        }
      }, RTe = class {
        constructor() {
          this._cells = new Map();
        }
        get size() {
          return this._cells.size;
        }
        capture(e) {
          return Rfo(this._cell(e));
        }
        bump(e) {
          return this._cell(e).generation++, this.capture(e);
        }
        delete(e) {
          const t = this._cells.get(e);
          t !== void 0 && (t.generation++, this._cells.delete(e));
        }
        clear() {
          for (const e of this._cells.values()) e.generation++;
          this._cells.clear();
        }
        _cell(e) {
          let t = this._cells.get(e);
          return t === void 0 && (t = {
            generation: 0
          }, this._cells.set(e, t)), t;
        }
      }, MTe = class {
        constructor() {
          this._cell = {
            generation: 0
          };
        }
        get isInFlight() {
          return this._inFlight !== void 0;
        }
        run(e) {
          const t = this._inFlight;
          if (t !== void 0) return t;
          const n = Rfo(this._cell);
          this._ownerToken = n;
          const i = this._runFenced(e, n).finally(() => {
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
        async _runFenced(e, t) {
          const n = await e(t);
          return t.throwIfStale(), n;
        }
      }, Pfo = class extends Error {
        constructor(e, t) {
          super(t ?? `Request did not settle within ${e}ms`), this.name = "RequestDeadlineError", this.timeoutMs = e, this.cause = new DOMException(this.message, "TimeoutError");
        }
      }, sth = class {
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
        userWrite(e) {
          this._cell.generation++, this._value = e, this._hasUserWrite = !0;
        }
        beginSystemDecision() {
          return Rfo(this._cell);
        }
        commitSystemDecision(e, t) {
          if (!e.isCurrent()) return !1;
          const n = t(this._value);
          return n === void 0 ? !1 : (this._value = n, !0);
        }
        systemApply(e) {
          return this.commitSystemDecision(this.beginSystemDecision(), e);
        }
      };
    }
  }),
  ec,
  Ul = W({
    "host.js"() {
      "use strict";

      I(), nt(), ec = vn("hostService");
    }
  });
function Lfo(e, t) {
  if (e.modelAllowlist !== void 0) return !1;
  const n = r => r.toLowerCase().replace(/-/g, "."),
    i = n(t);
  return !!(e.blockedModels && e.blockedModels.length > 0 && e.blockedModels.some(r => i.includes(n(r))) || e.allowedModels && e.allowedModels.length > 0 && !e.allowedModels.some(r => i.includes(n(r))));
}
function EZv(e) {
  return e.teamId === void 0 || e.cacheMatchesIdentity === !1 ? !0 : e.enabled !== !1;
}
function IZv(e) {
  return {
    ...e,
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
function xZv(e) {
  if (!(e == null || typeof e != "object")) try {
    return hCt.fromJson(e, {
      ignoreUnknownFields: !0
    });
  } catch {
    return;
  }
}
var kw,
  hVt,
  Ate,
  I1 = W({
    "adminSettingsService.js"() {
      "use strict";

      I(), $u(), ro(), Ct(), Mn(), nt(), we(), wo(), Vn(), Ov(), Ul(), kw = Zu("adminSettingsService"), hVt = {
        allowedModels: [],
        blockedModels: [],
        sandGroupAccessMode: _Vi.ALL,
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
          prReviewOpenDestination: zD.UNSPECIFIED
        }
      }, Ate = class extends Ee {
        constructor(e, t, n) {
          super(), this.cursorAuthenticationService = e, this.storageService = t, this.hostService = n, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.cached = hVt, this.scopeEpoch = 0, this.refreshSequence = 0, this.loadFromStorage(), this.cursorAuthenticationService.addLoginChangedListener(() => this.handleTeamScopeChange()), this._register(this.cursorAuthenticationService.onDidChangeTeamIds(() => this.handleTeamScopeChange())), this._register(this.cursorAuthenticationService.onDidChangeActiveTeamId(() => this.handleTeamScopeChange())), this._register(new qq(async r => {
            await this.refresh(r);
          }, {
            focusedIntervalMs: 300 * 1e3,
            unfocusedIntervalMs: 1800 * 1e3,
            maxIntervalMs: 3600 * 1e3,
            focus: this.hostService,
            context: rn
          })).start();
        }
        isCacheForCurrentIdentity() {
          const e = this.storageService.getNumber(Ate.CACHED_TEAM_ID_KEY, -1),
            t = this.storageService.get(Ate.CACHED_AUTH_ID_KEY, -1),
            n = this.cursorAuthenticationService.getTeamId(),
            i = this.cursorAuthenticationService.getCurrentAuthId();
          return e !== void 0 && e === n && t !== void 0 && t === i;
        }
        failClosedPreservingCurrentIdentityBrowser(e) {
          const t = IZv(e);
          return this.isCacheForCurrentIdentity() ? {
            ...t,
            browserFeatures: e.browserFeatures,
            allowSkillsCliInstalls: e.allowSkillsCliInstalls,
            projectsSettings: e.projectsSettings
          } : t;
        }
        handleTeamScopeChange() {
          this.scopeEpoch++;
          const e = JSON.stringify(this.cached);
          this.loadFromStorage(), JSON.stringify(this.cached) !== e && this._onDidChange.fire(this.cached), this.refresh();
        }
        loadFromStorage() {
          const e = xZv(this.storageService.getObject(Ate.STORAGE_KEY, -1)) ?? hVt;
          this.cached = this.failClosedPreservingCurrentIdentityBrowser(e);
        }
        saveToStorage(e, t) {
          this.storageService.store(Ate.STORAGE_KEY, JSON.stringify(this.cached), -1, 0), e === void 0 ? this.storageService.remove(Ate.CACHED_TEAM_ID_KEY, -1) : this.storageService.store(Ate.CACHED_TEAM_ID_KEY, e, -1, 0), t === void 0 ? this.storageService.remove(Ate.CACHED_AUTH_ID_KEY, -1) : this.storageService.store(Ate.CACHED_AUTH_ID_KEY, t, -1, 0);
        }
        failClosedCachedTeamScopedSettingsAndNotify(e) {
          const t = JSON.stringify(this.cached);
          this.cached = this.failClosedPreservingCurrentIdentityBrowser(e), JSON.stringify(this.cached) !== t && this._onDidChange.fire(this.cached);
        }
        async refresh(e) {
          const t = JSON.stringify(this.cached),
            n = this.cursorAuthenticationService.getTeamId(),
            i = this.cursorAuthenticationService.getCurrentAuthId(),
            r = this.scopeEpoch,
            s = ++this.refreshSequence;
          if (!i) return this.cached = hVt, this.saveToStorage(void 0, i), JSON.stringify(this.cached) !== t && this._onDidChange.fire(this.cached), this.cached;
          try {
            const o = await this.cursorAuthenticationService.dashboardClient(),
              a = n === void 0 ? {
                ...hVt,
                remoteControlV2Policy: (await o.getTeamAdminSettingsOrEmptyIfNotInTeam({}, {
                  signal: e
                })).remoteControlV2Policy
              } : await o.getTeamAdminSettings({
                teamId: n
              }, {
                signal: e
              });
            if (this.scopeEpoch !== r || this.refreshSequence !== s || this.cursorAuthenticationService.getTeamId() !== n || this.cursorAuthenticationService.getCurrentAuthId() !== i) return this.cached;
            this.cached = a, this.saveToStorage(n, i);
          } catch (o) {
            return this.scopeEpoch !== r || this.refreshSequence !== s ? this.cached : (this.failClosedCachedTeamScopedSettingsAndNotify(n === void 0 ? hVt : this.cached), console.warn("[AdminSettingsService] Failed to refresh admin settings, keeping cached settings:", o), this.cached);
          }
          return JSON.stringify(this.cached) !== t && this._onDidChange.fire(this.cached), this.cached;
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
          const e = this.cached.autoReviewRunModeReset;
          return e === void 0 ? void 0 : Number(e.issuedAtMs);
        }
        async getLatest() {
          return await this.refresh();
        }
        async forceRefresh() {
          return await this.refresh();
        }
        isModelBlocked(e) {
          return Lfo(this.getCached(), e);
        }
        isCursorBlameEnabledForTeam() {
          return this.getCached().cursorBlameSettings?.enabled ?? !1;
        }
        isProjectsEnabledForTeam() {
          return EZv({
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
      }, Ate.STORAGE_KEY = "adminSettings.cached", Ate.CACHED_TEAM_ID_KEY = "adminSettings.cachedTeamId", Ate.CACHED_AUTH_ID_KEY = "adminSettings.cachedAuthId", Ate = re([C(0, Xs), C(1, _n), C(2, ec)], Ate), un(kw, Ate, 0, 1);
    }
  });
function mYi(e) {
  return e.unshift("[Statsig]"), e;
}
var oth,
  ath,
  cth,
  lth,
  pVt,
  Nfo,
  VE,
  Rte = W({
    "Log.js"() {
      "use strict";

      I(), oth = " DEBUG ", ath = "  INFO ", cth = "  WARN ", lth = " ERROR ", pVt = {
        None: 0,
        Error: 1,
        Warn: 2,
        Info: 3,
        Debug: 4
      }, Nfo = class _ri {
        static info(...t) {
          _ri.level >= pVt.Info && console.info(ath, ...mYi(t));
        }
        static debug(...t) {
          _ri.level >= pVt.Debug && console.debug(oth, ...mYi(t));
        }
        static warn(...t) {
          _ri.level >= pVt.Warn && console.warn(cth, ...mYi(t));
        }
        static error(...t) {
          _ri.level >= pVt.Error && console.error(lth, ...mYi(t));
        }
      }, Nfo.level = pVt.Warn, VE = Nfo;
    }
  }),
  ant,
  Ofo,
  uth,
  ZCt,
  Ffo,
  Bfo,
  Ufo,
  mVt,
  cnt = W({
    "$_StatsigGlobal.js"() {
      "use strict";

      I(), Rte(), ant = () => {
        try {
          return typeof __STATSIG__ < "u" ? __STATSIG__ : mVt;
        } catch {
          return mVt;
        }
      }, Ofo = e => ant()[e], uth = e => {
        const t = ant();
        return e ? t.instances && t.instances[e] : (t.instances && Object.keys(t.instances).length > 1 && VE.warn("Call made to Statsig global instance without an SDK key but there is more than one client instance. If you are using mulitple clients, please specify the SDK key."), t.firstInstance);
      }, ZCt = "__STATSIG__", Ffo = typeof window < "u" ? window : {}, Bfo = typeof global < "u" ? global : {}, Ufo = typeof globalThis < "u" ? globalThis : {}, mVt = Ffo[ZCt] ?? Bfo[ZCt] ?? Ufo[ZCt] ?? {
        instance: uth
      }, Ffo[ZCt] = mVt, Bfo[ZCt] = mVt, Ufo[ZCt] = mVt;
    }
  });
function gVt(e, t, n, i) {
  return {
    key: n,
    action: t,
    step: i,
    timestamp: Date.now(),
    ...e
  };
}
function AZv(e, t) {
  return {
    eventName: dth,
    user: e,
    value: null,
    metadata: t,
    time: Date.now()
  };
}
function fVt(e, t) {
  const n = r3n.get(e) ?? [];
  n.push(t), r3n.set(e, n);
}
function $fo(e, t) {
  if (t in e) return e[t];
}
var r3n,
  gYi,
  fYi,
  dth,
  Cbe,
  Hfo = W({
    "Diagnostics.js"() {
      "use strict";

      I(), r3n = new Map(), gYi = "start", fYi = "end", dth = "statsig::diagnostics", Cbe = {
        _getMarkers: e => r3n.get(e),
        _markInitOverallStart: e => {
          fVt(e, gVt({}, gYi, "overall"));
        },
        _markInitOverallEnd: (e, t, n) => {
          fVt(e, gVt({
            success: t,
            error: t ? void 0 : {
              name: "InitializeError",
              message: "Failed to initialize"
            },
            evaluationDetails: n
          }, fYi, "overall"));
        },
        _markInitNetworkReqStart: (e, t) => {
          fVt(e, gVt(t, gYi, "initialize", "network_request"));
        },
        _markInitNetworkReqEnd: (e, t) => {
          fVt(e, gVt(t, fYi, "initialize", "network_request"));
        },
        _markInitProcessStart: e => {
          fVt(e, gVt({}, gYi, "initialize", "process"));
        },
        _markInitProcessEnd: (e, t) => {
          fVt(e, gVt(t, fYi, "initialize", "process"));
        },
        _clearMarkers: e => {
          r3n.delete(e);
        },
        _formatError(e) {
          if (e && typeof e == "object") return {
            code: $fo(e, "code"),
            name: $fo(e, "name"),
            message: $fo(e, "message")
          };
        },
        _getDiagnosticsData(e, t, n, i) {
          return {
            success: e?.ok === !0,
            statusCode: e?.status,
            sdkRegion: e?.headers?.get("x-statsig-region"),
            isDelta: n.includes('"is_delta":true') === !0 ? !0 : void 0,
            attempt: t,
            error: Cbe._formatError(i)
          };
        },
        _enqueueDiagnosticsEvent(e, t, n, i) {
          const r = Cbe._getMarkers(n);
          if (r == null || r.length <= 0) return -1;
          const s = r[r.length - 1].timestamp - r[0].timestamp;
          Cbe._clearMarkers(n);
          const o = AZv(e, {
            context: "initialize",
            markers: r.slice(),
            statsigOptions: i
          });
          return t.enqueue(o), s;
        }
      };
    }
  });
function hth(e) {
  return Array.isArray(e) ? "array" : typeof e;
}
function pth(e, t) {
  const n = i => Array.isArray(i) ? "array" : i === null ? "null" : typeof i;
  return n(e) === n(t);
}
var Wfo = W({
    "TypingUtils.js"() {
      "use strict";

      I();
    }
  }),
  lnt,
  Gfo,
  jfo,
  vVt = W({
    "Hashing.js"() {
      "use strict";

      I(), Wfo(), lnt = e => {
        let t = 0;
        for (let n = 0; n < e.length; n++) {
          const i = e.charCodeAt(n);
          t = (t << 5) - t + i, t = t & t;
        }
        return String(t >>> 0);
      }, Gfo = (e, t) => lnt(JSON.stringify(jfo(e, t))), jfo = (e, t) => {
        if (e == null) return null;
        const n = Object.keys(e).sort(),
          i = {};
        return n.forEach(r => {
          const s = e[r];
          if (t === 0 || hth(s) !== "object") {
            i[r] = s;
            return;
          }
          i[r] = jfo(s, t != null ? t - 1 : t);
        }), i;
      };
    }
  });
function mth(e, t, n) {
  if (n) return n(e, t);
  const i = t && t.customIDs ? t.customIDs : {},
    r = [`uid:${t?.userID ?? ""}`, `cids:${Object.keys(i).sort((s, o) => s.localeCompare(o)).map(s => `${s}-${i[s]}`).join(",")}`, `k:${e}`];
  return lnt(r.join("|"));
}
function vYi(e, t, n) {
  return t ? mth(e, t, n) : lnt(`k:${e}`);
}
var _Yi = W({
    "CacheKey.js"() {
      "use strict";

      I(), vVt();
    }
  }),
  Phe,
  gth,
  u7e,
  bYi = W({
    "NetworkConfig.js"() {
      "use strict";

      I(), Phe = {
        _initialize: "initialize",
        _rgstr: "rgstr",
        _download_config_specs: "download_config_specs"
      }, gth = {
        [Phe._rgstr]: "https://prodregistryv2.org/v1",
        [Phe._initialize]: "https://featureassets.org/v1",
        [Phe._download_config_specs]: "https://api.statsigcdn.com/v1"
      }, u7e = {
        EventCount: "ec",
        SdkKey: "k",
        SdkType: "st",
        SdkVersion: "sv",
        Time: "t",
        SessionID: "sid",
        StatsigEncoded: "se",
        IsGzipped: "gz"
      };
    }
  }),
  QCt,
  yYi,
  s3n,
  SYi,
  fth,
  vth,
  _th,
  JCt = W({
    "SafeJs.js"() {
      "use strict";

      I(), QCt = () => typeof window < "u" ? window : null, yYi = () => QCt()?.document ?? null, s3n = () => {
        if (yYi() !== null) return !1;
        const e = typeof process < "u" && process.versions != null && process.versions.node != null;
        return typeof EdgeRuntime == "string" || e;
      }, SYi = (e, t) => {
        const n = QCt();
        typeof n?.addEventListener == "function" && n.addEventListener(e, t);
      }, fth = (e, t) => {
        const n = yYi();
        typeof n?.addEventListener == "function" && n.addEventListener(e, t);
      }, vth = () => {
        try {
          return QCt()?.location.href.split(/[?#]/)[0];
        } catch {
          return;
        }
      }, _th = () => {
        const e = QCt();
        return e && "onpagehide" in e ? "pagehide" : "beforeunload";
      };
    }
  });
function kYi(e, t) {
  return e.map(n => typeof n == "string" ? (t ?? {})[n] : n).filter(n => n != null);
}
var Vfo,
  qfo,
  zfo,
  wYi,
  bth,
  yth,
  Kfo,
  Sth,
  kth,
  wth = W({
    "StatsigEvent.js"() {
      "use strict";

      I(), Vfo = "statsig::config_exposure", qfo = "statsig::gate_exposure", zfo = "statsig::layer_exposure", wYi = (e, t, n, i, r) => (n.bootstrapMetadata && (i.bootstrapMetadata = n.bootstrapMetadata), {
        eventName: e,
        user: t,
        value: null,
        metadata: kth(n, i),
        secondaryExposures: r,
        time: Date.now()
      }), bth = ({
        eventName: e
      }) => e === qfo || e === Vfo || e === zfo, yth = (e, t, n) => {
        const i = {
          gate: t.name,
          gateValue: String(t.value),
          ruleID: t.ruleID
        };
        return t.__evaluation?.version != null && (i.configVersion = t.__evaluation.version), wYi(qfo, e, t.details, i, kYi(t.__evaluation?.secondary_exposures ?? [], n));
      }, Kfo = (e, t, n) => {
        const i = {
          config: t.name,
          ruleID: t.ruleID
        };
        return t.__evaluation?.version != null && (i.configVersion = t.__evaluation.version), t.__evaluation?.passed != null && (i.rulePassed = String(t.__evaluation.passed)), wYi(Vfo, e, t.details, i, kYi(t.__evaluation?.secondary_exposures ?? [], n));
      }, Sth = (e, t, n, i) => {
        const r = t.__evaluation,
          s = r?.explicit_parameters?.includes(n) === !0;
        let o = "",
          a = r?.undelegated_secondary_exposures ?? [];
        s && (o = r.allocated_experiment_name ?? "", a = r.secondary_exposures ?? []);
        const c = t.__evaluation?.parameter_rule_ids,
          l = {
            config: t.name,
            parameterName: n,
            ruleID: c?.[n] ?? t.ruleID,
            allocatedExperiment: o,
            isExplicitParameter: String(s)
          };
        return t.__evaluation?.version != null && (l.configVersion = t.__evaluation.version), wYi(zfo, e, t.details, l, kYi(a, i));
      }, kth = (e, t) => (t.reason = e.reason, e.lcut && (t.lcut = String(e.lcut)), e.receivedAt && (t.receivedAt = String(e.receivedAt)), t);
    }
  }),
  unt,
  Yfo,
  o3n = W({
    "StatsigOptionsCommon.js"() {
      "use strict";

      I(), unt = {
        Disabled: "d",
        Enabled: "e",
        Forced: "f"
      }, Yfo = {
        disabled: "disabled",
        browserOnly: "browser-only",
        always: "always"
      };
    }
  });
function Cth(e) {
  try {
    return e();
  } catch (t) {
    if (t instanceof Error && t.name === "SecurityError") return lB._setProvider(TYi), null;
    if (t instanceof Error && t.name === "QuotaExceededError") {
      const i = lB.getAllKeys().filter(r => r.startsWith("statsig."));
      t.message = `${t.message}. Statsig Keys: ${i.length}`;
    }
    throw t;
  }
}
function a3n(e) {
  const t = lB.getItem(e);
  return JSON.parse(t ?? "null");
}
function CYi(e, t) {
  lB.setItem(e, JSON.stringify(t));
}