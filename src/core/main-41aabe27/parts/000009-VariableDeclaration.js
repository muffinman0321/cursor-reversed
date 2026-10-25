var y0,
  B3,
  CT,
  G3,
  V3,
  IT,
  va,
  ed,
  Qa,
  td,
  $3,
  w0,
  dc,
  AT,
  Br,
  j3,
  E0,
  b0,
  MT,
  H3,
  q3,
  K3,
  br,
  Zn,
  R0,
  le = g({
    "async.js"() {
      "use strict";

      p(), Nt(), Ge(), re(), j(), Ft(), oe(), T6e(), rc(), y0 = class {
        constructor() {
          this.isDisposed = !1, this.activePromise = null, this.queuedPromise = null, this.queuedPromiseFactory = null;
        }
        queue(e) {
          if (this.isDisposed) return Promise.reject(new Error("Throttler is disposed"));
          if (this.activePromise) {
            if (this.queuedPromiseFactory = e, !this.queuedPromise) {
              const t = () => {
                if (this.queuedPromise = null, this.isDisposed) return;
                const n = this.queue(this.queuedPromiseFactory);
                return this.queuedPromiseFactory = null, n;
              };
              this.queuedPromise = new Promise(n => {
                this.activePromise.then(t, t).then(n);
              });
            }
            return new Promise((t, n) => {
              this.queuedPromise.then(t, n);
            });
          }
          return this.activePromise = e(), new Promise((t, n) => {
            this.activePromise.then(r => {
              this.activePromise = null, t(r);
            }, r => {
              this.activePromise = null, n(r);
            });
          });
        }
        dispose() {
          this.isDisposed = !0;
        }
      }, B3 = class {
        constructor() {
          this.current = Promise.resolve(null);
        }
        queue(e) {
          return this.current = this.current.then(() => e(), () => e());
        }
      }, CT = class {
        constructor() {
          this.promiseMap = new Map();
        }
        queue(e, t) {
          const r = (this.promiseMap.get(e) ?? Promise.resolve()).catch(() => {}).then(t).finally(() => {
            this.promiseMap.get(e) === r && this.promiseMap.delete(e);
          });
          return this.promiseMap.set(e, r), r;
        }
        keys() {
          return this.promiseMap.keys();
        }
      }, G3 = (e, t) => {
        let n = !0;
        const r = setTimeout(() => {
          n = !1, t();
        }, e);
        return {
          isTriggered: () => n,
          dispose: () => {
            clearTimeout(r), n = !1;
          }
        };
      }, V3 = e => {
        let t = !0;
        return queueMicrotask(() => {
          t && (t = !1, e());
        }), {
          isTriggered: () => t,
          dispose: () => {
            t = !1;
          }
        };
      }, IT = class {
        constructor(e) {
          this.defaultDelay = e, this._isDisposed = !1, this.deferred = null, this.completionPromise = null, this.doResolve = null, this.doReject = null, this.task = null;
        }
        trigger(e, t = this.defaultDelay) {
          if (this._isDisposed) return Promise.reject(new ct());
          this.task = e, this.cancelTimeout(), this.completionPromise || (this.completionPromise = new Promise((r, s) => {
            this.doResolve = r, this.doReject = s;
          }).then(() => {
            if (this.completionPromise = null, this.doResolve = null, this.task) {
              const r = this.task;
              return this.task = null, r();
            }
          }));
          const n = () => {
            this.deferred = null, this.doResolve?.(null);
          };
          return this.deferred = t === x3 ? V3(n) : G3(t, n), this.completionPromise;
        }
        isTriggered() {
          return !!this.deferred?.isTriggered();
        }
        cancel() {
          this.cancelTimeout(), this.completionPromise && (this.doReject?.(new ct()), this.completionPromise = null);
        }
        cancelTimeout() {
          this.deferred?.dispose(), this.deferred = null;
        }
        dispose() {
          this._isDisposed = !0, this.cancel();
        }
      }, va = class {
        constructor(e) {
          this.delayer = new IT(e), this.throttler = new y0();
        }
        trigger(e, t) {
          return this.delayer.trigger(() => this.throttler.queue(e), t);
        }
        isTriggered() {
          return this.delayer.isTriggered();
        }
        cancel() {
          this.delayer.cancel();
        }
        dispose() {
          this.delayer.dispose(), this.throttler.dispose();
        }
      }, ed = class {
        constructor() {
          this._isOpen = !1, this._promise = new Promise((e, t) => {
            this._completePromise = e;
          });
        }
        isOpen() {
          return this._isOpen;
        }
        open() {
          this._isOpen = !0, this._completePromise(!0);
        }
        wait() {
          return this._promise;
        }
      }, Qa = class {
        constructor(e) {
          this._size = 0, this._isDisposed = !1, this.maxDegreeOfParalellism = e, this.outstandingPromises = [], this.runningPromises = 0, this._onDrained = new N();
        }
        whenIdle() {
          return this.size > 0 ? O.toPromise(this.onDrained) : Promise.resolve();
        }
        get onDrained() {
          return this._onDrained.event;
        }
        get size() {
          return this._size;
        }
        queue(e) {
          if (this._isDisposed) throw new Error("Object has been disposed");
          return this._size++, new Promise((t, n) => {
            this.outstandingPromises.push({
              factory: e,
              c: t,
              e: n
            }), this.consume();
          });
        }
        consume() {
          for (; this.outstandingPromises.length && this.runningPromises < this.maxDegreeOfParalellism;) {
            const e = this.outstandingPromises.shift();
            this.runningPromises++;
            const t = e.factory();
            t.then(e.c, e.e), t.then(() => this.consumed(), () => this.consumed());
          }
        }
        consumed() {
          this._isDisposed || (this.runningPromises--, --this._size === 0 && this._onDrained.fire(), this.outstandingPromises.length > 0 && this.consume());
        }
        clear() {
          if (this._isDisposed) throw new Error("Object has been disposed");
          this.outstandingPromises.length = 0, this._size = this.runningPromises;
        }
        dispose() {
          this._isDisposed = !0, this.outstandingPromises.length = 0, this._size = 0, this._onDrained.dispose();
        }
      }, td = class extends Qa {
        constructor() {
          super(1);
        }
      }, $3 = class {
        constructor() {
          this.sequentializer = new K3(), this.tasks = 0;
        }
        queue(e) {
          return this.sequentializer.isRunning() ? this.sequentializer.queue(() => this.sequentializer.run(this.tasks++, e())) : this.sequentializer.run(this.tasks++, e());
        }
      }, w0 = class {
        constructor() {
          this.queues = new Map(), this.drainers = new Set(), this.drainListeners = void 0, this.drainListenerCount = 0, this._isDisposed = !1;
        }
        async whenDrained() {
          if (this.isDrained()) return;
          const e = new br();
          return this.drainers.add(e), e.p;
        }
        isDrained() {
          for (const [, e] of this.queues) if (e.size > 0) return !1;
          return !0;
        }
        queueSize(e, t = rt) {
          const n = t.getComparisonKey(e);
          return this.queues.get(n)?.size ?? 0;
        }
        queueFor(e, t, n = rt) {
          if (this._isDisposed) return t();
          const r = n.getComparisonKey(e);
          let s = this.queues.get(r);
          if (!s) {
            s = new td();
            const i = this.drainListenerCount++,
              a = O.once(s.onDrained)(() => {
                s?.dispose(), this.queues.delete(r), this.onDidQueueDrain(), this.drainListeners?.deleteAndDispose(i), this.drainListeners?.size === 0 && (this.drainListeners.dispose(), this.drainListeners = void 0);
              });
            this.drainListeners || (this.drainListeners = new ii()), this.drainListeners.set(i, a), this.queues.set(r, s);
          }
          return s.queue(t);
        }
        onDidQueueDrain() {
          this.isDrained() && this.releaseDrainers();
        }
        releaseDrainers() {
          for (const e of this.drainers) e.complete();
          this.drainers.clear();
        }
        dispose() {
          this._isDisposed = !0;
          for (const [, e] of this.queues) e.dispose();
          this.queues.clear(), this.releaseDrainers(), this.drainListeners?.dispose(), this.drainListeners = void 0;
        }
      }, dc = class {
        constructor(e, t) {
          this._isDisposed = !1, this._token = -1, typeof e == "function" && typeof t == "number" && this.setIfNotSet(e, t);
        }
        dispose() {
          this.cancel(), this._isDisposed = !0;
        }
        cancel() {
          this._token !== -1 && (clearTimeout(this._token), this._token = -1);
        }
        cancelAndSet(e, t) {
          if (this._isDisposed) throw new $m("Calling 'cancelAndSet' on a disposed TimeoutTimer");
          this.cancel(), this._token = setTimeout(() => {
            this._token = -1, e();
          }, t);
        }
        setIfNotSet(e, t) {
          if (this._isDisposed) throw new $m("Calling 'setIfNotSet' on a disposed TimeoutTimer");
          this._token === -1 && (this._token = setTimeout(() => {
            this._token = -1, e();
          }, t));
        }
      }, AT = class {
        constructor() {
          this.isDisposed = !1;
        }
        cancel() {
          this.disposable?.dispose(), this.disposable = void 0;
        }
        cancelAndSet(e, t, n = globalThis) {
          if (this.isDisposed) throw new $m("Calling 'cancelAndSet' on a disposed IntervalTimer");
          this.cancel();
          const r = n.setInterval(() => {
            e();
          }, t);
          this.disposable = new Ot(), this.disposable.value = ge(() => {
            n.clearInterval(r);
          });
        }
        dispose() {
          this.cancel(), this.isDisposed = !0;
        }
      }, Br = class {
        constructor(e, t) {
          this.timeoutToken = -1, this.runner = e, this.timeout = t, this.timeoutHandler = this.onTimeout.bind(this);
        }
        dispose() {
          this.cancel(), this.runner = null;
        }
        cancel() {
          this.isScheduled() && (clearTimeout(this.timeoutToken), this.timeoutToken = -1);
        }
        schedule(e = this.timeout) {
          this.cancel(), this.timeoutToken = setTimeout(this.timeoutHandler, e);
        }
        get delay() {
          return this.timeout;
        }
        set delay(e) {
          this.timeout = e;
        }
        isScheduled() {
          return this.timeoutToken !== -1;
        }
        flush() {
          this.isScheduled() && (this.cancel(), this.doRun());
        }
        onTimeout() {
          this.timeoutToken = -1, this.runner && this.doRun();
        }
        doRun() {
          this.runner?.();
        }
      }, j3 = class extends Br {
        constructor(e, t) {
          super(e, t), this.units = [];
        }
        work(e) {
          this.units.push(e), this.isScheduled() || this.schedule();
        }
        doRun() {
          const e = this.units;
          this.units = [], this.runner?.(e);
        }
        dispose() {
          this.units = [], super.dispose();
        }
      }, E0 = class extends Y {
        constructor(e, t) {
          super(), this.options = e, this.handler = t, this.pendingWork = [], this.throttler = this._register(new Ot()), this.disposed = !1, this.lastExecutionTime = 0;
        }
        get pending() {
          return this.pendingWork.length;
        }
        work(e) {
          if (this.disposed) return !1;
          if (typeof this.options.maxBufferedWork == "number") {
            if (this.throttler.value) {
              if (this.pending + e.length > this.options.maxBufferedWork) return !1;
            } else if (this.pending + e.length - this.options.maxWorkChunkSize > this.options.maxBufferedWork) return !1;
          }
          for (const n of e) this.pendingWork.push(n);
          const t = Date.now() - this.lastExecutionTime;
          return !this.throttler.value && (!this.options.waitThrottleDelayBetweenWorkUnits || t >= this.options.throttleDelay) ? this.doWork() : !this.throttler.value && this.options.waitThrottleDelayBetweenWorkUnits && this.scheduleThrottler(Math.max(this.options.throttleDelay - t, 0)), !0;
        }
        doWork() {
          this.lastExecutionTime = Date.now(), this.handler(this.pendingWork.splice(0, this.options.maxWorkChunkSize)), this.pendingWork.length > 0 && this.scheduleThrottler();
        }
        scheduleThrottler(e = this.options.throttleDelay) {
          this.throttler.value = new Br(() => {
            this.throttler.clear(), this.doWork();
          }, e), this.throttler.value.schedule();
        }
        dispose() {
          super.dispose(), this.pendingWork.length = 0, this.disposed = !0;
        }
      }, (function () {
        typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? MT = (e, t, n) => {
          N5(() => {
            if (r) return;
            const s = Date.now() + 15;
            t(Object.freeze({
              didTimeout: !0,
              timeRemaining() {
                return Math.max(0, s - Date.now());
              }
            }));
          });
          let r = !1;
          return {
            dispose() {
              r || (r = !0);
            }
          };
        } : MT = (e, t, n) => {
          const r = e.requestIdleCallback(t, typeof n == "number" ? {
            timeout: n
          } : void 0);
          let s = !1;
          return {
            dispose() {
              s || (s = !0, e.cancelIdleCallback(r));
            }
          };
        }, b0 = (e, t) => MT(globalThis, e, t);
      })(), H3 = class {
        constructor(e, t) {
          this._didRun = !1, this._executor = () => {
            try {
              this._value = t();
            } catch (n) {
              this._error = n;
            } finally {
              this._didRun = !0;
            }
          }, this._handle = MT(e, () => this._executor());
        }
        dispose() {
          this._handle.dispose();
        }
        get value() {
          if (this._didRun || (this._handle.dispose(), this._executor()), this._error) throw this._error;
          return this._value;
        }
        get isInitialized() {
          return this._didRun;
        }
      }, q3 = class extends H3 {
        constructor(e) {
          super(globalThis, e);
        }
      }, K3 = class {
        isRunning(e) {
          return typeof e == "number" ? this._running?.taskId === e : !!this._running;
        }
        get running() {
          return this._running?.promise;
        }
        cancelRunning() {
          this._running?.cancel();
        }
        run(e, t, n) {
          return this._running = {
            taskId: e,
            cancel: () => n?.(),
            promise: t
          }, t.then(() => this.doneRunning(e), () => this.doneRunning(e)), t;
        }
        doneRunning(e) {
          this._running && e === this._running.taskId && (this._running = void 0, this.runQueued());
        }
        runQueued() {
          if (this._queued) {
            const e = this._queued;
            this._queued = void 0, e.run().then(e.promiseResolve, e.promiseReject);
          }
        }
        queue(e) {
          if (this._queued) this._queued.run = e;else {
            const {
              promise: t,
              resolve: n,
              reject: r
            } = RT();
            this._queued = {
              run: e,
              promise: t,
              promiseResolve: n,
              promiseReject: r
            };
          }
          return this._queued.promise;
        }
        hasQueued() {
          return !!this._queued;
        }
        async join() {
          return this._queued?.promise ?? this._running?.promise;
        }
      }, br = class R5e {
        static fromPromise(t) {
          const n = new R5e();
          return n.settleWith(t), n;
        }
        get isRejected() {
          return this.outcome?.outcome === 1;
        }
        get isResolved() {
          return this.outcome?.outcome === 0;
        }
        get isSettled() {
          return !!this.outcome;
        }
        get value() {
          return this.outcome?.outcome === 0 ? this.outcome?.value : void 0;
        }
        constructor() {
          this.p = new Promise((t, n) => {
            this.completeCallback = t, this.errorCallback = n;
          });
        }
        complete(t) {
          return new Promise(n => {
            this.completeCallback(t), this.outcome = {
              outcome: 0,
              value: t
            }, n();
          });
        }
        error(t) {
          return new Promise(n => {
            this.errorCallback(t), this.outcome = {
              outcome: 1,
              value: t
            }, n();
          });
        }
        settleWith(t) {
          return t.then(n => this.complete(n), n => this.error(n));
        }
        cancel() {
          return this.error(new ct());
        }
      }, (e => {
        async function t(r) {
          let s;
          const i = await Promise.all(r.map(a => a.then(o => o, o => {
            s || (s = o);
          })));
          if (typeof s < "u") throw s;
          return i;
        }
        e.settled = t;
        function n(r) {
          return new Promise(async (s, i) => {
            try {
              await r(s, i);
            } catch (a) {
              i(a);
            }
          });
        }
        e.withAsyncBody = n;
      })(Zn || (Zn = {})), R0 = class Zs {
        static fromArray(t) {
          return new Zs(n => {
            n.emitMany(t);
          });
        }
        static fromPromise(t) {
          return new Zs(async n => {
            n.emitMany(await t);
          });
        }
        static fromPromisesResolveOrder(t) {
          return new Zs(async n => {
            await Promise.all(t.map(async r => n.emitOne(await r)));
          });
        }
        static merge(t) {
          return new Zs(async n => {
            await Promise.all(t.map(async r => {
              for await (const s of r) n.emitOne(s);
            }));
          });
        }
        constructor(t, n) {
          this._state = 0, this._results = [], this._error = null, this._onReturn = n, this._onStateChanged = new N(), queueMicrotask(async () => {
            const r = {
              emitOne: s => this.emitOne(s),
              emitMany: s => this.emitMany(s),
              reject: s => this.reject(s)
            };
            try {
              await Promise.resolve(t(r)), this.resolve();
            } catch (s) {
              this.reject(s);
            } finally {
              r.emitOne = void 0, r.emitMany = void 0, r.reject = void 0;
            }
          });
        }
        [Symbol.asyncIterator]() {
          let t = 0;
          return {
            next: async () => {
              do {
                if (this._state === 2) throw this._error;
                if (t < this._results.length) return {
                  done: !1,
                  value: this._results[t++]
                };
                if (this._state === 1) return {
                  done: !0,
                  value: void 0
                };
                await O.toPromise(this._onStateChanged.event);
              } while (!0);
            },
            return: async () => (this._onReturn?.(), {
              done: !0,
              value: void 0
            })
          };
        }
        static map(t, n) {
          return new Zs(async r => {
            for await (const s of t) r.emitOne(n(s));
          });
        }
        map(t) {
          return Zs.map(this, t);
        }
        static filter(t, n) {
          return new Zs(async r => {
            for await (const s of t) n(s) && r.emitOne(s);
          });
        }
        filter(t) {
          return Zs.filter(this, t);
        }
        static coalesce(t) {
          return Zs.filter(t, n => !!n);
        }
        coalesce() {
          return Zs.coalesce(this);
        }
        static async toPromise(t) {
          const n = [];
          for await (const r of t) n.push(r);
          return n;
        }
        toPromise() {
          return Zs.toPromise(this);
        }
        emitOne(t) {
          this._state === 0 && (this._results.push(t), this._onStateChanged.fire());
        }
        emitMany(t) {
          this._state === 0 && (this._results = this._results.concat(t), this._onStateChanged.fire());
        }
        resolve() {
          this._state === 0 && (this._state = 1, this._onStateChanged.fire());
        }
        reject(t) {
          this._state === 0 && (this._state = 2, this._error = t, this._onStateChanged.fire());
        }
      }, R0.EMPTY = R0.fromArray([]);
    }
  });
function C0(e, t) {
  return t && (e.stack || e.stacktrace) ? E(108, null, Y3(e), z3(e.stack) || z3(e.stacktrace)) : Y3(e);
}
function z3(e) {
  return Array.isArray(e) ? e.join(`
`) : e;
}
function Y3(e) {
  return e.code === "ERR_UNC_HOST_NOT_ALLOWED" ? `${e.message}. Please update the 'security.allowedUNCHosts' setting if you want to allow this host.` : typeof e.code == "string" && typeof e.errno == "number" && typeof e.syscall == "string" ? E(109, null, e.message) : e.message || E(110, null);
}
function Rt(e = null, t = !1) {
  if (!e) return E(111, null);
  if (Array.isArray(e)) {
    const n = bn(e),
      r = Rt(n[0], t);
    return n.length > 1 ? E(112, null, r, n.length) : r;
  }
  if (Ln(e)) return e;
  if (e.detail) {
    const n = e.detail;
    if (n.error) return C0(n.error, t);
    if (n.exception) return C0(n.exception, t);
  }
  return e.stack ? C0(e, t) : e.message ? e.message : E(113, null);
}
var Za = g({
  "errorMessage.js"() {
    "use strict";

    p(), $n(), tt(), Le();
  }
});
function nd(e, t) {
  const {
    os: n,
    tildify: r,
    relative: s
  } = t;
  if (s) {
    const o = y6e(e, s, n);
    if (typeof o == "string") return o;
  }
  let i = e.fsPath;
  if (n === 1 && !ee ? i = i.replace(/\//g, "\\") : n !== 1 && ee && (i = i.replace(/\\/g, "/")), n !== 1 && r?.userHome) {
    const o = r.userHome.fsPath;
    let l;
    e.scheme !== r.userHome.scheme && e.path[0] === Ue.sep && e.path[1] !== Ue.sep ? l = r.userHome.with({
      path: e.path
    }).fsPath : l = i, i = w6e(l, o, n);
  }
  return (n === 1 ? zt : Ue).normalize(I0(i, n === 1));
}
function y6e(e, t, n) {
  const r = n === 1 ? zt : Ue,
    s = n === 3 ? rt : f0,
    i = t.getWorkspace(),
    a = i.folders.at(0);
  if (!a) return;
  e.scheme !== a.uri.scheme && e.path[0] === Ue.sep && e.path[1] !== Ue.sep && (e = a.uri.with({
    path: e.path
  }));
  const o = t.getWorkspaceFolder(e);
  if (!o) return;
  let l;
  if (s.isEqual(o.uri, e) ? l = "" : l = s.relativePath(o.uri, e) ?? "", l && (l = r.normalize(l)), i.folders.length > 1 && !t.noPrefix) {
    const d = o.name ? o.name : s.basenameOrAuthority(o.uri);
    l = l ? `${d} \u2022 ${l}` : d;
  }
  return l;
}
function I0(e, t = ee) {
  return R3(e, t) ? e.charAt(0).toUpperCase() + e.slice(1) : e;
}
function w6e(e, t, n = ds) {
  if (n === 1 || !e || !t) return e;
  let r = PT.original === t ? PT.normalized : void 0;
  r || (r = t, ee && (r = Ql(r)), r = `${ic(r, Ue.sep)}${Ue.sep}`, PT = {
    original: t,
    normalized: r
  });
  let s = e;
  return ee && (s = Ql(s)), (n === 3 ? s.startsWith(r) : JR(s, r)) ? `~/${s.substr(r.length)}` : e;
}
function J3(e, t) {
  return q || t ? e.replace(/\(&&\w\)|&&/g, "").replace(/&/g, q ? "&" : "&&") : e.replace(/&&|&/g, n => n === "&" ? "&&" : "&");
}
function X3(e, t) {
  const n = e.replace(/\(&&\w\)|&&/g, "");
  if (t) return n;
  if (q) return {
    withMnemonic: n,
    withoutMnemonic: n
  };
  let r;
  return ee ? r = e.replace(/&&|&/g, s => s === "&" ? "&&" : "&") : r = e.replace(/&&/g, "_"), {
    withMnemonic: r,
    withoutMnemonic: n
  };
}
function E6e(e) {
  if (e.endsWith("]")) {
    const t = e.lastIndexOf(" [", e.length - 2);
    if (t !== -1) {
      const n = Q3(e.substring(0, t)),
        r = e.substring(t);
      return {
        name: n.name + r,
        parentPath: n.parentPath
      };
    }
  }
  return Q3(e);
}
function Q3(e) {
  const t = e.indexOf("/") !== -1 ? Ue : zt,
    n = t.basename(e),
    r = t.dirname(e);
  return n.length ? {
    name: n,
    parentPath: r
  } : {
    name: r,
    parentPath: ""
  };
}
var PT,
  Ta = g({
    "labels.js"() {
      "use strict";

      p(), Er(), be(), oe(), Ft(), Hn(), PT = Object.create(null);
    }
  });
function rd(e) {
  return b6e(e, "NFC", Z3);
}
function b6e(e, t, n) {
  if (!e) return e;
  const r = n.get(e);
  if (r) return r;
  let s;
  return e6.test(e) ? s = e.normalize(t) : s = e, n.set(e, s), s;
}
var Z3,
  R6e,
  e6,
  NT = g({
    "normalization.js"() {
      "use strict";

      p(), mr(), Z3 = new jl(1e4), R6e = new jl(1e4), e6 = /[^\u0000-\u0080]/;
    }
  });
import * as Ct from "fs";
import { tmpdir as C6e } from "os";
import { promisify as _p } from "util";
async function t6(e, t = 0, n) {
  if (p6e(e)) throw new Error("rimraf - will refuse to recursively delete root");
  return t === 0 ? A0(e) : I6e(e, n);
}
async function I6e(e, t = lc(C6e())) {
  try {
    try {
      await Ct.promises.rename(e, t);
    } catch (n) {
      return n.code === "ENOENT" ? void 0 : A0(e);
    }
    A0(t).catch(n => {});
  } catch (n) {
    if (n.code !== "ENOENT") throw n;
  }
}
async function A0(e) {
  return Ct.promises.rm(e, {
    recursive: !0,
    force: !0,
    maxRetries: 3
  });
}
async function DT(e, t) {
  return M6e(await (t ? A6e(e) : Ct.promises.readdir(e)));
}
async function A6e(e) {
  try {
    return await Ct.promises.readdir(e, {
      withFileTypes: !0
    });
  } catch (r) {
    console.warn("[node.js fs] readdir with filetypes failed with error: ", r);
  }
  const t = [],
    n = await DT(e);
  for (const r of n) {
    let s = !1,
      i = !1,
      a = !1;
    try {
      const o = await Ct.promises.lstat(L(e, r));
      s = o.isFile(), i = o.isDirectory(), a = o.isSymbolicLink();
    } catch (o) {
      console.warn("[node.js fs] unexpected error from lstat after readdir: ", o);
    }
    t.push({
      name: r,
      isFile: () => s,
      isDirectory: () => i,
      isSymbolicLink: () => a
    });
  }
  return t;
}
function M6e(e) {
  return e.map(t => typeof t == "string" ? q ? rd(t) : t : (t.name = q ? rd(t.name) : t.name, t));
}
async function P6e(e) {
  const t = await DT(e),
    n = [];
  for (const r of t) (await er.existsDirectory(L(e, r))) && n.push(r);
  return n;
}
function N6e(e, t = 1e3) {
  return new Promise(n => {
    let r = !1;
    const s = setInterval(() => {
      r || (r = !0, Ct.access(e, i => {
        r = !1, i && (clearInterval(s), n(void 0));
      }));
    }, t);
  });
}
function D6e(e, t, n) {
  return i6.queueFor(F.file(e), () => {
    const r = U6e(n);
    return new Promise((s, i) => L6e(e, t, r, a => a ? i(a) : s()));
  }, yt);
}
function O6e(e) {
  M0 = e;
}
function L6e(e, t, n, r) {
  if (!M0) return Ct.writeFile(e, t, {
    mode: n.mode,
    flag: n.flag
  }, r);
  Ct.open(e, n.flag, n.mode, (s, i) => {
    if (s) return r(s);
    Ct.writeFile(i, t, a => {
      if (a) return Ct.close(i, () => r(a));
      Ct.fdatasync(i, o => (o && (console.warn("[node.js fs] fdatasync is now disabled for this session because it failed: ", o), O6e(!1)), Ct.close(i, l => r(l))));
    });
  });
}
function U6e(e) {
  return e ? {
    mode: typeof e.mode == "number" ? e.mode : 438,
    flag: typeof e.flag == "string" ? e.flag : "w"
  } : {
    mode: 438,
    flag: "w"
  };
}
async function x6e(e, t, n = 6e4) {
  if (e !== t) try {
    ee && typeof n == "number" ? await n6(e, t, Date.now(), n) : await Ct.promises.rename(e, t);
  } catch (r) {
    if (e.toLowerCase() !== t.toLowerCase() && r.code === "EXDEV" || e.endsWith(".")) await r6(e, t, {
      preserveSymlinks: !1
    }), await t6(e, 1);else throw r;
  }
}
async function n6(e, t, n, r, s = 0) {
  try {
    return await Ct.promises.rename(e, t);
  } catch (i) {
    if (i.code !== "EACCES" && i.code !== "EPERM" && i.code !== "EBUSY") throw i;
    if (Date.now() - n >= r) throw console.error(`[node.js fs] rename failed after ${s} retries with error: ${i}`), i;
    if (s === 0) {
      let a = !1;
      try {
        const {
          stat: o
        } = await er.stat(t);
        o.isFile() || (a = !0);
      } catch {}
      if (a) throw i;
    }
    return await Rn(Math.min(100, s * 10)), n6(e, t, n, r, s + 1);
  }
}
async function r6(e, t, n) {
  return s6(e, t, {
    root: {
      source: e,
      target: t
    },
    options: n,
    handledSourcePaths: new Set()
  });
}
async function s6(e, t, n) {
  if (n.handledSourcePaths.has(e)) return;
  n.handledSourcePaths.add(e);
  const {
    stat: r,
    symbolicLink: s
  } = await er.stat(e);
  if (s) {
    if (n.options.preserveSymlinks) try {
      return await B6e(e, t, n);
    } catch {}
    if (s.dangling) return;
  }
  return r.isDirectory() ? F6e(e, t, r.mode & P0, n) : W6e(e, t, r.mode & P0);
}
async function F6e(e, t, n, r) {
  await Ct.promises.mkdir(t, {
    recursive: !0,
    mode: n
  });
  const s = await DT(e);
  for (const i of s) await s6(L(e, i), L(t, i), r);
}
async function W6e(e, t, n) {
  await Ct.promises.copyFile(e, t), await Ct.promises.chmod(t, n);
}
async function B6e(e, t, n) {
  let r = await Ct.promises.readlink(e);
  Di(r, n.root.source, !Be) && (r = L(n.root.target, r.substr(n.root.source.length + 1))), await Ct.promises.symlink(r, t);
}
var OT,
  er,
  i6,
  M0,
  P0,
  ae,
  fn = g({
    "pfs.js"() {
      "use strict";

      p(), le(), Er(), NT(), be(), oe(), Ft(), Se(), OT = (e => (e[e.UNLINK = 0] = "UNLINK", e[e.MOVE = 1] = "MOVE", e))(OT || {}), (e => {
        async function t(s) {
          let i;
          try {
            if (i = await Ct.promises.lstat(s), !i.isSymbolicLink()) return {
              stat: i
            };
          } catch {}
          try {
            return {
              stat: await Ct.promises.stat(s),
              symbolicLink: i?.isSymbolicLink() ? {
                dangling: !1
              } : void 0
            };
          } catch (a) {
            if (a.code === "ENOENT" && i) return {
              stat: i,
              symbolicLink: {
                dangling: !0
              }
            };
            if (ee && a.code === "EACCES") try {
              return {
                stat: await Ct.promises.stat(await Ct.promises.readlink(s)),
                symbolicLink: {
                  dangling: !1
                }
              };
            } catch (o) {
              if (o.code === "ENOENT" && i) return {
                stat: i,
                symbolicLink: {
                  dangling: !0
                }
              };
              throw o;
            }
            throw a;
          }
        }
        e.stat = t;
        async function n(s) {
          try {
            const {
              stat: i,
              symbolicLink: a
            } = await e.stat(s);
            return i.isFile() && a?.dangling !== !0;
          } catch {}
          return !1;
        }
        e.existsFile = n;
        async function r(s) {
          try {
            const {
              stat: i,
              symbolicLink: a
            } = await e.stat(s);
            return i.isDirectory() && a?.dangling !== !0;
          } catch {}
          return !1;
        }
        e.existsDirectory = r;
      })(er || (er = {})), i6 = new w0(), M0 = !0, P0 = 511, ae = new class {
        get read() {
          return (e, t, n, r, s) => new Promise((i, a) => {
            Ct.read(e, t, n, r, s, (o, l, d) => o ? a(o) : i({
              bytesRead: l,
              buffer: d
            }));
          });
        }
        get write() {
          return (e, t, n, r, s) => new Promise((i, a) => {
            Ct.write(e, t, n, r, s, (o, l, d) => o ? a(o) : i({
              bytesWritten: l,
              buffer: d
            }));
          });
        }
        get fdatasync() {
          return _p(Ct.fdatasync);
        }
        get open() {
          return _p(Ct.open);
        }
        get close() {
          return _p(Ct.close);
        }
        get realpath() {
          return _p(Ct.realpath);
        }
        get ftruncate() {
          return _p(Ct.ftruncate);
        }
        async exists(e) {
          try {
            return await Ct.promises.access(e), !0;
          } catch {
            return !1;
          }
        }
        get readdir() {
          return DT;
        }
        get readDirsInDir() {
          return P6e;
        }
        get writeFile() {
          return D6e;
        }
        get rm() {
          return t6;
        }
        get rename() {
          return x6e;
        }
        get copy() {
          return r6;
        }
      }();
    }
  }),
  G6e = g({
    "cancelPreviousCalls.js"() {
      "use strict";

      p(), tt(), j(), Nt();
    }
  });
function Fe(e, t, n) {
  let r = null,
    s = null;
  if (typeof n.value == "function" ? (r = "value", s = n.value, s.length !== 0 && console.warn("Memoize should only be used in functions with zero parameters")) : typeof n.get == "function" && (r = "get", s = n.get), !s) throw new Error("not supported");
  const i = `$memoize$${t}`;
  n[r] = function (...a) {
    return this.hasOwnProperty(i) || Object.defineProperty(this, i, {
      configurable: !1,
      enumerable: !1,
      writable: !1,
      value: s.apply(this, a)
    }), this[i];
  };
}
var uc = g({
  "decorators.js"() {
    "use strict";

    p(), G6e();
  }
});
function V6e(e) {
  return JSON.stringify(e, j6e);
}
function $6e(e) {
  let t = JSON.parse(e);
  return t = eo(t), t;
}
function j6e(e, t) {
  return t instanceof RegExp ? {
    $mid: 2,
    source: t.source,
    flags: t.flags
  } : t;
}
function eo(e, t = 0) {
  if (typeof e != "object" || e === null || t > 200) return e;
  switch (e.$mid) {
    case 1:
      return F.revive(e);
    case 2:
      return new RegExp(e.source, e.flags);
    case 17:
      return new Date(e.source);
  }
  if (Array.isArray(e)) for (let n = 0; n < e.length; ++n) {
    const r = e[n];
    if (r !== null && typeof r == "object") {
      const s = eo(r, t + 1);
      s !== r && (e[n] = s);
    }
  } else {
    if (e instanceof ie || e instanceof Uint8Array) return e;
    for (const n in e) if (a6.call(e, n)) {
      const r = e[n];
      if (r !== null && typeof r == "object") {
        const s = eo(r, t + 1);
        s !== r && (e[n] = s);
      }
    }
  }
  return e;
}
var a6,
  LT = g({
    "marshalling.js"() {
      "use strict";

      p(), at(), Se(), a6 = Object.prototype.hasOwnProperty;
    }
  });
function mc(e) {
  switch (e) {
    case 100:
      return "req";
    case 101:
      return "cancel";
    case 102:
      return "subscribe";
    case 103:
      return "unsubscribe";
  }
}
function vp(e) {
  switch (e) {
    case 200:
      return "init";
    case 201:
      return "reply:";
    case 202:
    case 203:
      return "replyErr:";
    case 204:
      return "event:";
  }
}
function pc(e) {
  let t = 0;
  for (let n = 0;; n += 7) {
    const r = e.readUInt8();
    if (t |= (r & 127) << n, !(r & 128)) return t;
  }
}
function hc(e, t) {
  if (t === 0) {
    e.writeUInt8(0);
    return;
  }
  do {
    let n = t & 127;
    t = t >>> 7, t > 0 && (n |= 128), e.writeUInt8(n);
  } while (t !== 0);
}
function H6e(e) {
  return !(e === null || typeof e != "object" || Array.isArray(e) || e instanceof ie || e instanceof Uint8Array || x0 && Buffer.isBuffer(e));
}
function q6e(e) {
  if (e.length < u6) return !1;
  for (let t = 0; t < e.length; t++) if (!H6e(e[t])) return !1;
  return !0;
}
function N0(e, t) {
  if (t.length >= d6) {
    const n = ie.fromString(t);
    hc(e, n.byteLength), e.writeReference(n);
    return;
  }
  ie.withPooledString(t, n => {
    hc(e, n.byteLength), e.write(n);
  });
}