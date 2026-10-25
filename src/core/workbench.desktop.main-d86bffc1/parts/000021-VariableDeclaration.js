var p3t,
  $_n = W({
    "autorun.js"() {
      "use strict";

      I(), d9e(), l3t(), Egt(), p3t = class {
        constructor(e, t, n, i) {
          this._debugNameData = e, this._runFn = t, this.createChangeSummary = n, this._handleChange = i, this._state = 2, this._updateCount = 0, this._disposed = !1, this._dependencies = new Set(), this._dependenciesToBeRemoved = new Set(), this._isRunning = !1, this._changeSummary = this.createChangeSummary?.(), y6()?.handleAutorunCreated(this), this._run(), q5e(this);
        }
        get debugName() {
          return this._debugNameData.getDebugName(this) ?? "(anonymous)";
        }
        dispose() {
          if (!this._disposed) {
            this._disposed = !0;
            for (const e of this._dependencies) e.removeObserver(this);
            this._dependencies.clear(), y6()?.handleAutorunDisposed(this), DCe(this);
          }
        }
        _run() {
          const e = this._dependenciesToBeRemoved;
          this._dependenciesToBeRemoved = this._dependencies, this._dependencies = e, this._state = 3;
          try {
            if (!this._disposed) {
              y6()?.handleAutorunStarted(this);
              const t = this._changeSummary;
              try {
                this._changeSummary = this.createChangeSummary?.(), this._isRunning = !0, this._runFn(this, t);
              } catch (n) {
                Mvn(n);
              } finally {
                this._isRunning = !1;
              }
            }
          } finally {
            this._disposed || y6()?.handleAutorunFinished(this);
            for (const t of this._dependenciesToBeRemoved) t.removeObserver(this);
            this._dependenciesToBeRemoved.clear();
          }
        }
        toString() {
          return `Autorun<${this.debugName}>`;
        }
        beginUpdate(e) {
          this._state === 3 && (this._state = 1), this._updateCount++;
        }
        endUpdate(e) {
          try {
            if (this._updateCount === 1) do {
              if (this._state === 1) {
                this._state = 3;
                for (const t of this._dependencies) if (t.reportChanges(), this._state === 2) break;
              }
              this._state !== 3 && this._run();
            } while (this._state !== 3);
          } finally {
            this._updateCount--;
          }
          nee(() => this._updateCount >= 0);
        }
        handlePossibleChange(e) {
          this._state === 3 && this._isDependency(e) && (this._state = 1);
        }
        handleChange(e, t) {
          if (this._isDependency(e)) {
            y6()?.handleAutorunDependencyChanged(this, e, t);
            try {
              (this._handleChange ? this._handleChange({
                changedObservable: e,
                change: t,
                didChange: i => i === e
              }, this._changeSummary) : !0) && (this._state = 2);
            } catch (n) {
              Mvn(n);
            }
          }
        }
        _isDependency(e) {
          return this._dependencies.has(e) && !this._dependenciesToBeRemoved.has(e);
        }
        readObservable(e) {
          if (!this._isRunning) throw new ld("The reader object cannot be used outside its compute function!");
          if (this._disposed) return e.get();
          e.addObserver(this);
          const t = e.get();
          return this._dependencies.add(e), this._dependenciesToBeRemoved.delete(e), t;
        }
        debugGetState() {
          return {
            isRunning: this._isRunning,
            updateCount: this._updateCount,
            dependencies: this._dependencies,
            state: this._state
          };
        }
        debugRerun() {
          this._isRunning ? this._state = 2 : this._run();
        }
      }, (e => {
        e.Observer = p3t;
      })(Kc || (Kc = {}));
    }
  });
function Os(e, t) {
  return t !== void 0 ? new _Y(new zO(e, void 0, t), t, void 0, void 0, void 0, kV) : new _Y(new zO(void 0, void 0, e), e, void 0, void 0, void 0, kV);
}
function Qis(e, t, n) {
  return new v7c(new zO(e, void 0, t), t, void 0, void 0, void 0, kV, n);
}
function O3(e, t) {
  return new _Y(new zO(e.owner, e.debugName, e.debugReferenceFn), t, void 0, void 0, e.onLastObserverRemoved, e.equalsFn ?? kV);
}
function Jis(e, t) {
  return new _Y(new zO(e.owner, e.debugName, void 0), t, e.createEmptyChangeSummary, e.handleChange, void 0, e.equalityComparer ?? kV);
}
function lee(e, t) {
  let n, i;
  t === void 0 ? (n = e, i = void 0) : (i = e, n = t);
  let r = new We();
  return new _Y(new zO(i, void 0, n), s => (r.isDisposed ? r = new We() : r.clear(), n(s, r)), void 0, void 0, () => r.dispose(), kV);
}
function lue(e, t) {
  let n, i;
  t === void 0 ? (n = e, i = void 0) : (i = e, n = t);
  let r;
  return new _Y(new zO(i, void 0, n), s => {
    r ? r.clear() : r = new We();
    const o = n(s);
    return o && r.add(o), o;
  }, void 0, void 0, () => {
    r && (r.dispose(), r = void 0);
  }, kV);
}
var _Y,
  v7c,
  m3t = W({
    "derived.js"() {
      "use strict";

      I(), p9e(), d9e(), l3t(), Egt(), x8g(O3), _Y = class extends Igt {
        constructor(e, t, n, i, r = void 0, s) {
          super(), this._debugNameData = e, this._computeFn = t, this.createChangeSummary = n, this._handleChange = i, this._handleLastObserverRemoved = r, this._equalityComparator = s, this._state = 0, this._value = void 0, this._updateCount = 0, this._dependencies = new Set(), this._dependenciesToBeRemoved = new Set(), this._changeSummary = void 0, this._isUpdating = !1, this._isComputing = !1, this._removedObserverToCallEndUpdateOn = null, this._isReaderValid = !1, this._changeSummary = this.createChangeSummary?.();
        }
        get debugName() {
          return this._debugNameData.getDebugName(this) ?? "(anonymous)";
        }
        onLastObserverRemoved() {
          this._state = 0, this._value = void 0, y6()?.handleDerivedCleared(this);
          for (const e of this._dependencies) e.removeObserver(this);
          this._dependencies.clear(), this._handleLastObserverRemoved?.();
        }
        get() {
          if (this._isComputing, this._observers.size === 0) {
            let t;
            try {
              this._isReaderValid = !0, t = this._computeFn(this, this.createChangeSummary?.());
            } finally {
              this._isReaderValid = !1;
            }
            return this.onLastObserverRemoved(), t;
          } else {
            do {
              if (this._state === 1) {
                for (const t of this._dependencies) if (t.reportChanges(), this._state === 2) break;
              }
              this._state === 1 && (this._state = 3), this._state !== 3 && this._recompute();
            } while (this._state !== 3);
            return this._value;
          }
        }
        _recompute() {
          const e = this._dependenciesToBeRemoved;
          this._dependenciesToBeRemoved = this._dependencies, this._dependencies = e;
          const t = this._state !== 0,
            n = this._value;
          this._state = 3;
          let i = !1;
          this._isComputing = !0;
          try {
            const r = this._changeSummary;
            this._changeSummary = this.createChangeSummary?.();
            try {
              this._isReaderValid = !0, this._value = this._computeFn(this, r);
            } finally {
              this._isReaderValid = !1;
              for (const s of this._dependenciesToBeRemoved) s.removeObserver(this);
              this._dependenciesToBeRemoved.clear();
            }
            i = t && !this._equalityComparator(n, this._value), y6()?.handleObservableUpdated(this, {
              oldValue: n,
              newValue: this._value,
              change: void 0,
              didChange: i,
              hadValue: t
            });
          } catch (r) {
            Mvn(r);
          }
          if (this._isComputing = !1, i) for (const r of this._observers) r.handleChange(this, void 0);
        }
        toString() {
          return `LazyDerived<${this.debugName}>`;
        }
        beginUpdate(e) {
          if (this._isUpdating) throw new ld("Cyclic deriveds are not supported yet!");
          this._updateCount++, this._isUpdating = !0;
          try {
            const t = this._updateCount === 1;
            if (this._state === 3 && (this._state = 1, !t)) for (const n of this._observers) n.handlePossibleChange(this);
            if (t) for (const n of this._observers) n.beginUpdate(this);
          } finally {
            this._isUpdating = !1;
          }
        }
        endUpdate(e) {
          if (this._updateCount--, this._updateCount === 0) {
            const t = [...this._observers];
            for (const n of t) n.endUpdate(this);
            if (this._removedObserverToCallEndUpdateOn) {
              const n = [...this._removedObserverToCallEndUpdateOn];
              this._removedObserverToCallEndUpdateOn = null;
              for (const i of n) i.endUpdate(this);
            }
          }
          nee(() => this._updateCount >= 0);
        }
        handlePossibleChange(e) {
          if (this._state === 3 && this._dependencies.has(e) && !this._dependenciesToBeRemoved.has(e)) {
            this._state = 1;
            for (const t of this._observers) t.handlePossibleChange(this);
          }
        }
        handleChange(e, t) {
          if (this._dependencies.has(e) && !this._dependenciesToBeRemoved.has(e)) {
            y6()?.handleDerivedDependencyChanged(this, e, t);
            let n = !1;
            try {
              n = this._handleChange ? this._handleChange({
                changedObservable: e,
                change: t,
                didChange: r => r === e
              }, this._changeSummary) : !0;
            } catch (r) {
              Mvn(r);
            }
            const i = this._state === 3;
            if (n && (this._state === 1 || i) && (this._state = 2, i)) for (const r of this._observers) r.handlePossibleChange(this);
          }
        }
        readObservable(e) {
          if (!this._isReaderValid) throw new ld("The reader object cannot be used outside its compute function!");
          e.addObserver(this);
          const t = e.get();
          return this._dependencies.add(e), this._dependenciesToBeRemoved.delete(e), t;
        }
        addObserver(e) {
          const t = !this._observers.has(e) && this._updateCount > 0;
          super.addObserver(e), t && (this._removedObserverToCallEndUpdateOn && this._removedObserverToCallEndUpdateOn.has(e) ? this._removedObserverToCallEndUpdateOn.delete(e) : e.beginUpdate(this));
        }
        removeObserver(e) {
          this._observers.has(e) && this._updateCount > 0 && (this._removedObserverToCallEndUpdateOn || (this._removedObserverToCallEndUpdateOn = new Set()), this._removedObserverToCallEndUpdateOn.add(e)), super.removeObserver(e);
        }
        debugGetState() {
          return {
            state: this._state,
            updateCount: this._updateCount,
            isComputing: this._isComputing,
            dependencies: this._dependencies,
            value: this._value
          };
        }
        debugSetValue(e) {
          this._value = e;
        }
      }, v7c = class extends _Y {
        constructor(e, t, n, i, r = void 0, s, o) {
          super(e, t, n, i, r, s), this.set = o;
        }
      };
    }
  }),
  _7c,
  ers,
  H_n,
  b7c,
  N8g = W({
    "promise.js"() {
      "use strict";

      I(), p9e(), m3t(), _7c = class {
        constructor(e) {
          this._computeValue = e, this._value = Qo(this, void 0);
        }
        get cachedValue() {
          return this._value;
        }
        getValue() {
          let e = this._value.get();
          return e || (e = this._computeValue(), this._value.set(e, void 0)), e;
        }
      }, ers = class lKm {
        constructor(t) {
          this._value = Qo(this, void 0), this.promiseResult = this._value, this.promise = t.then(n => (Gh(i => {
            this._value.set(new H_n(n, void 0), i);
          }), n), n => {
            throw Gh(i => {
              this._value.set(new H_n(void 0, n), i);
            }), n;
          });
        }
        static fromFn(t) {
          return new lKm(t());
        }
      }, H_n = class {
        constructor(e, t) {
          this.data = e, this.error = t;
        }
        getDataOrThrow() {
          if (this.error) throw this.error;
          return this.data;
        }
      }, b7c = class {
        constructor(e) {
          this._computePromise = e, this._lazyValue = new _7c(() => new ers(this._computePromise())), this.cachedPromiseResult = Os(this, t => this._lazyValue.cachedValue.read(t)?.promiseResult.read(t));
        }
        getPromise() {
          return this._lazyValue.getValue().promise;
        }
      };
    }
  }),
  O8g = W({
    "cancellation.js"() {
      "use strict";

      I(), ii(), Lr();
    }
  });
function g9e(e, t, n, i) {
  return t || (t = r => r != null), new Promise((r, s) => {
    let o = !0,
      a = !1;
    const c = e.map(u => ({
        isFinished: t(u),
        error: n ? n(u) : !1,
        state: u
      })),
      l = Kc(u => {
        const {
          isFinished: h,
          error: p,
          state: g
        } = c.read(u);
        (h || p) && (o ? a = !0 : l.dispose(), p ? s(p === !0 ? g : p) : r(g));
      });
    if (i) {
      const u = i.onCancellationRequested(() => {
        l.dispose(), u.dispose(), s(new Ml());
      });
      if (i.isCancellationRequested) {
        l.dispose(), u.dispose(), s(new Ml());
        return;
      }
    }
    o = !1, a && l.dispose();
  });
}
var F8g = W({
  "utilsCancellation.js"() {
    "use strict";

    I(), d9e(), O8g(), m3t(), l3t(), $_n();
  }
});
function y7c() {
  const e = new on();
  return DCe(e), e;
}
function Nw(e) {
  return new w7c(e);
}
function B8g(e) {
  const t = Qo("promiseValue", {});
  return e.then(n => {
    t.set({
      value: n
    }, void 0);
  }), t;
}
function Yp(...e) {
  let t, n, i;
  return e.length === 3 ? [t, n, i] = e : [n, i] = e, new hMe(new zO(t, void 0, i), n, i, () => hMe.globalTransaction, kV);
}
function Kfe(e, t, n) {
  return new hMe(new zO(e.owner, e.debugName, e.debugReferenceFn ?? n), t, n, () => e.getTransaction?.() ?? hMe.globalTransaction, e.equalsFn ?? kV);
}
function S6(e, t) {
  return new C7c(typeof e == "string" ? e : new zO(e, void 0, void 0), t);
}
function bY(e) {
  return typeof e == "string" ? new irs(e) : new irs(void 0, e);
}
function trs(e, t) {
  let n = !1,
    i,
    r;
  return Yp(s => {
    const o = Kc(a => {
      const c = e.read(a);
      n ? (r && clearTimeout(r), r = setTimeout(() => {
        i = c, s();
      }, t)) : (n = !0, i = c);
    });
    return {
      dispose() {
        o.dispose(), n = !1, i = void 0;
      }
    };
  }, () => n ? i : e.get());
}
function U8g(e, t, n) {
  const i = Qo("triggeredRecently", !1);
  let r;
  return n.add(e(() => {
    i.set(!0, void 0), r && clearTimeout(r), r = setTimeout(() => {
      i.set(!1, void 0);
    }, t);
  })), i;
}
function g3t(e) {
  const t = new rrs(!1, void 0);
  return e.addObserver(t), en(() => {
    e.removeObserver(t);
  });
}
function f9e(e, t) {
  const n = new rrs(!0, t);
  e.addObserver(n);
  try {
    n.beginUpdate(e);
  } finally {
    n.endUpdate(e);
  }
  return en(() => {
    e.removeObserver(n);
  });
}
function v9e(e, t) {
  let n;
  return O3({
    owner: e,
    debugReferenceFn: t
  }, r => (n = t(r, n), n));
}
function S7c(e, t) {
  let n;
  const i = bY("derivedObservableWithWritableCache"),
    r = Os(e, s => (i.read(s), n = t(s, n), n));
  return Object.assign(r, {
    clearCache: s => {
      n = void 0, i.trigger(s);
    },
    setCache: (s, o) => {
      n = s, i.trigger(o);
    }
  });
}
function W_n(e, t, n, i) {
  let r = new srs(n, i);
  return O3({
    debugReferenceFn: n,
    owner: e,
    onLastObserverRemoved: () => {
      r.dispose(), r = new srs(n);
    }
  }, o => (r.setItems(t.read(o)), r.getItems()));
}
function nrs(e, t) {
  return t instanceof f3t ? t.observable : Yp(e, t.onDidChange, () => t.value);
}
function k7c(e, t) {
  if (t.length === 0) throw new ld();
  let n = !1,
    i;
  const r = Yp(e, s => {
    const o = new We();
    for (const a of t) o.add(m9e({
      debugName: () => l7c(r, new zO(e, void 0, void 0)) + ".updateLastChangedValue"
    }, c => {
      n = !0, i = a.read(c), s();
    }));
    return o.add({
      dispose() {
        n = !1, i = void 0;
      }
    }), o;
  }, () => n ? i : t[t.length - 1].get());
  return r;
}
function $8g(e, t) {
  return v9e(e, (n, i) => i ?? t(n));
}
function KO(e, t) {
  let n;
  return D8g({
    createEmptyChangeSummary: () => ({
      deltas: [],
      didChange: !1
    }),
    handleChange: (i, r) => {
      if (i.didChange(e)) {
        const s = i.change;
        s !== void 0 && r.deltas.push(s), r.didChange = !0;
      }
      return !0;
    }
  }, (i, r) => {
    const s = e.read(i),
      o = n;
    r.didChange && (n = s, t(s, o, r.deltas));
  });
}
function H8g(e, t) {
  const n = new We(),
    i = KO(e, (r, s, o) => {
      n.clear(), t(r, s, o, n);
    });
  return {
    dispose() {
      i.dispose(), n.dispose();
    }
  };
}
var w7c,
  hMe,
  C7c,
  irs,
  rrs,
  srs,
  f3t,
  Yfe = W({
    "utils.js"() {
      "use strict";

      I(), we(), $_n(), p9e(), d9e(), l3t(), m3t(), Egt(), w7c = class extends Zis {
        constructor(e) {
          super(), this.value = e;
        }
        get debugName() {
          return this.toString();
        }
        get() {
          return this.value;
        }
        addObserver(e) {}
        removeObserver(e) {}
        log() {
          return this;
        }
        toString() {
          return `Const: ${this.value}`;
        }
      }, hMe = class extends Igt {
        constructor(e, t, n, i, r) {
          super(), this._debugNameData = e, this.event = t, this._getValue = n, this._getTransaction = i, this._equalityComparator = r, this._hasValue = !1, this._subscription = y7c(), this.handleEvent = s => {
            const o = this._getValue(s),
              a = this._value,
              c = this._hasValue,
              l = !c || !this._equalityComparator(a, o);
            let u = !1;
            l && (this._value = o, this._hasValue = !0, c && (u = !0, u3t(this._getTransaction(), h => {
              y6()?.handleObservableUpdated(this, {
                oldValue: a,
                newValue: o,
                change: void 0,
                didChange: l,
                hadValue: c
              });
              for (const p of this._observers) h.updateObserver(p, this), p.handleChange(this, void 0);
            }, () => {
              const h = this.getDebugName();
              return "Event fired" + (h ? `: ${h}` : "");
            }))), u || y6()?.handleObservableUpdated(this, {
              oldValue: a,
              newValue: o,
              change: void 0,
              didChange: l,
              hadValue: c
            });
          };
        }
        getDebugName() {
          return this._debugNameData.getDebugName(this);
        }
        get debugName() {
          const e = this.getDebugName();
          return "From Event" + (e ? `: ${e}` : "");
        }
        onFirstObserverAdded() {
          this._subscription.value = this.event(this.handleEvent);
        }
        onLastObserverRemoved() {
          this._subscription.clear(), this._hasValue = !1, this._value = void 0;
        }
        get() {
          return this._subscription.value ? (this._hasValue || this.handleEvent(void 0), this._value) : this._getValue(void 0);
        }
        debugSetValue(e) {
          this._value = e;
        }
      }, (e => {
        e.Observer = hMe;
        function t(n, i) {
          let r = !1;
          hMe.globalTransaction === void 0 && (hMe.globalTransaction = n, r = !0);
          try {
            i();
          } finally {
            r && (hMe.globalTransaction = void 0);
          }
        }
        e.batchEventsGlobally = t;
      })(Yp || (Yp = {})), C7c = class extends Igt {
        constructor(e, t) {
          super(), this.event = t, this.subscription = y7c(), this.handleEvent = () => {
            Gh(n => {
              for (const i of this._observers) n.updateObserver(i, this), i.handleChange(this, void 0);
            }, () => this.debugName);
          }, this.debugName = typeof e == "string" ? e : e.getDebugName(this) ?? "Observable Signal From Event";
        }
        onFirstObserverAdded() {
          this.subscription.value = this.event(this.handleEvent);
        }
        onLastObserverRemoved() {
          this.subscription.clear();
        }
        get() {}
      }, irs = class extends Igt {
        constructor(e, t) {
          super(), this._debugName = e, this._owner = t;
        }
        get debugName() {
          return new zO(this._owner, this._debugName, void 0).getDebugName(this) ?? "Observable Signal";
        }
        toString() {
          return this.debugName;
        }
        trigger(e, t) {
          if (!e) {
            Gh(n => {
              this.trigger(n, t);
            }, () => `Trigger signal ${this.debugName}`);
            return;
          }
          for (const n of this._observers) e.updateObserver(n, this), n.handleChange(this, t);
        }
        get() {}
      }, I8g(g3t), E8g(f9e), rrs = class {
        constructor(e, t) {
          this._forceRecompute = e, this._handleValue = t, this._counter = 0;
        }
        beginUpdate(e) {
          this._counter++;
        }
        endUpdate(e) {
          this._counter === 1 && this._forceRecompute && (this._handleValue ? this._handleValue(e.get()) : e.reportChanges()), this._counter--;
        }
        handlePossibleChange(e) {}
        handleChange(e, t) {}
      }, srs = class {
        constructor(e, t) {
          this._map = e, this._keySelector = t, this._cache = new Map(), this._items = [];
        }
        dispose() {
          this._cache.forEach(e => e.store.dispose()), this._cache.clear();
        }
        setItems(e) {
          const t = [],
            n = new Set(this._cache.keys());
          for (const i of e) {
            const r = this._keySelector ? this._keySelector(i) : i;
            let s = this._cache.get(r);
            if (s) n.delete(r);else {
              const o = new We();
              s = {
                out: this._map(i, o),
                store: o
              }, this._cache.set(r, s);
            }
            t.push(s.out);
          }
          for (const i of n) this._cache.get(i).store.dispose(), this._cache.delete(i);
          this._items = t;
        }
        getItems() {
          return this._items;
        }
      }, f3t = class {
        constructor(e) {
          this.observable = e;
        }
        get onDidChange() {
          return It.fromObservableLight(this.observable);
        }
        get value() {
          return this.observable.get();
        }
      };
    }
  });
function W8g(e) {
  PSi || (PSi = new ors(), Kis(PSi)), PSi.addFilteredObj(e);
}
function G8g(e) {
  const t = new Array(),
    n = [];
  let i = "";
  function r(o) {
    if ("length" in o) for (const a of o) a && r(a);else "text" in o ? (i += `%c${o.text}`, t.push(o.style), o.data && n.push(...o.data)) : "data" in o && n.push(...o.data);
  }
  r(e);
  const s = [i, ...t];
  return s.push(...n), s;
}
function v3t(e) {
  return Xfe(e, {
    color: "black"
  });
}
function _3t(e) {
  return Xfe(z8g(`${e}: `, 10), {
    color: "black",
    bold: !0
  });
}
function Xfe(e, t = {
  color: "black"
}) {
  function n(r) {
    return Object.entries(r).reduce((s, [o, a]) => `${s}${o}:${a};`, "");
  }
  const i = {
    color: t.color
  };
  return t.strikeThrough && (i["text-decoration"] = "line-through"), t.bold && (i["font-weight"] = "bold"), {
    text: e,
    style: n(i)
  };
}
function _9e(e, t) {
  switch (typeof e) {
    case "number":
      return "" + e;
    case "string":
      return e.length + 2 <= t ? `"${e}"` : `"${e.substr(0, t - 7)}"+...`;
    case "boolean":
      return e ? "true" : "false";
    case "undefined":
      return "undefined";
    case "object":
      return e === null ? "null" : Array.isArray(e) ? j8g(e, t) : V8g(e, t);
    case "symbol":
      return e.toString();
    case "function":
      return `[[Function${e.name ? " " + e.name : ""}]]`;
    default:
      return "" + e;
  }
}
function j8g(e, t) {
  let n = "[ ",
    i = !0;
  for (const r of e) {
    if (i || (n += ", "), n.length - 5 > t) {
      n += "...";
      break;
    }
    i = !1, n += `${_9e(r, t - n.length)}`;
  }
  return n += " ]", n;
}
function V8g(e, t) {
  if (typeof e.toString == "function" && e.toString !== Object.prototype.toString) {
    const s = e.toString();
    return s.length <= t ? s : s.substring(0, t - 3) + "...";
  }
  const n = u7c(e);
  let i = n ? n + "(" : "{ ",
    r = !0;
  for (const [s, o] of Object.entries(e)) {
    if (r || (i += ", "), i.length - 5 > t) {
      i += "...";
      break;
    }
    r = !1, i += `${s}: ${_9e(o, t - i.length)}`;
  }
  return i += n ? ")" : " }", i;
}
function q8g(e, t) {
  let n = "";
  for (let i = 1; i <= t; i++) n += e;
  return n;
}
function z8g(e, t) {
  for (; e.length < t;) e += " ";
  return e;
}
var PSi,
  ors,
  T7c = W({
    "consoleObservableLogger.js"() {
      "use strict";

      I(), m3t(), Egt(), d9e(), ors = class {
        constructor() {
          this.indentation = 0, this.changedObservablesSets = new WeakMap();
        }
        addFilteredObj(e) {
          this._filteredObjects || (this._filteredObjects = new Set()), this._filteredObjects.add(e);
        }
        _isIncluded(e) {
          return this._filteredObjects?.has(e) ?? !0;
        }
        textToConsoleArgs(e) {
          return G8g([v3t(q8g("|  ", this.indentation)), e]);
        }
        formatInfo(e) {
          return e.hadValue ? e.didChange ? [v3t(" "), Xfe(_9e(e.oldValue, 70), {
            color: "red",
            strikeThrough: !0
          }), v3t(" "), Xfe(_9e(e.newValue, 60), {
            color: "green"
          })] : [v3t(" (unchanged)")] : [v3t(" "), Xfe(_9e(e.newValue, 60), {
            color: "green"
          }), v3t(" (initial)")];
        }
        handleObservableCreated(e) {
          if (e instanceof _Y) {
            const t = e;
            if (this.changedObservablesSets.set(t, new Set()), !1) {
              const i = [];
              t.__debugUpdating = i;
              const r = t.beginUpdate;
              t.beginUpdate = o => (i.push(o), r.apply(t, [o]));
              const s = t.endUpdate;
              t.endUpdate = o => {
                const a = i.indexOf(o);
                return a === -1 && console.error("endUpdate called without beginUpdate", t.debugName, o.debugName), i.splice(a, 1), s.apply(t, [o]);
              };
            }
          }
        }
        handleOnListenerCountChanged(e, t) {}
        handleObservableUpdated(e, t) {
          if (this._isIncluded(e)) {
            if (e instanceof _Y) {
              this._handleDerivedRecomputed(e, t);
              return;
            }
            console.log(...this.textToConsoleArgs([_3t("observable value changed"), Xfe(e.debugName, {
              color: "BlueViolet"
            }), ...this.formatInfo(t)]));
          }
        }
        formatChanges(e) {
          if (e.size !== 0) return Xfe(" (changed deps: " + [...e].map(t => t.debugName).join(", ") + ")", {
            color: "gray"
          });
        }
        handleDerivedDependencyChanged(e, t, n) {
          this._isIncluded(e) && this.changedObservablesSets.get(e)?.add(t);
        }
        _handleDerivedRecomputed(e, t) {
          if (!this._isIncluded(e)) return;
          const n = this.changedObservablesSets.get(e);
          n && (console.log(...this.textToConsoleArgs([_3t("derived recomputed"), Xfe(e.debugName, {
            color: "BlueViolet"
          }), ...this.formatInfo(t), this.formatChanges(n), {
            data: [{
              fn: e._debugNameData.referenceFn ?? e._computeFn
            }]
          }])), n.clear());
        }
        handleDerivedCleared(e) {
          this._isIncluded(e) && console.log(...this.textToConsoleArgs([_3t("derived cleared"), Xfe(e.debugName, {
            color: "BlueViolet"
          })]));
        }
        handleFromEventObservableTriggered(e, t) {
          this._isIncluded(e) && console.log(...this.textToConsoleArgs([_3t("observable from event triggered"), Xfe(e.debugName, {
            color: "BlueViolet"
          }), ...this.formatInfo(t), {
            data: [{
              fn: e._getValue
            }]
          }]));
        }
        handleAutorunCreated(e) {
          this._isIncluded(e) && this.changedObservablesSets.set(e, new Set());
        }
        handleAutorunDisposed(e) {}
        handleAutorunDependencyChanged(e, t, n) {
          this._isIncluded(e) && this.changedObservablesSets.get(e).add(t);
        }
        handleAutorunStarted(e) {
          const t = this.changedObservablesSets.get(e);
          t && (this._isIncluded(e) && console.log(...this.textToConsoleArgs([_3t("autorun"), Xfe(e.debugName, {
            color: "BlueViolet"
          }), this.formatChanges(t), {
            data: [{
              fn: e._debugNameData.referenceFn ?? e._runFn
            }]
          }])), t.clear(), this.indentation++);
        }
        handleAutorunFinished(e) {
          this.indentation--;
        }
        handleBeginTransaction(e) {
          let t = e.getDebugName();
          t === void 0 && (t = ""), this._isIncluded(e) && console.log(...this.textToConsoleArgs([_3t("transaction"), Xfe(t, {
            color: "BlueViolet"
          }), {
            data: [{
              fn: e._fn
            }]
          }])), this.indentation++;
        }
        handleEndTransaction() {
          this.indentation--;
        }
      };
    }
  }),
  E7c,
  K8g = W({
    "rpc.js"() {
      "use strict";

      I(), E7c = class A4a {
        constructor(t, n) {
          this._channelFactory = t, this._getHandler = n, this._channel = this._channelFactory({
            handleNotification: s => {
              const o = s,
                a = this._getHandler().notifications[o[0]];
              if (!a) throw new Error(`Unknown notification "${o[0]}"!`);
              a(...o[1]);
            },
            handleRequest: s => {
              const o = s;
              try {
                return {
                  type: "result",
                  value: this._getHandler().requests[o[0]](...o[1])
                };
              } catch (a) {
                return {
                  type: "error",
                  value: a
                };
              }
            }
          });
          const i = new Proxy({}, {
              get: (s, o) => {
                if (o !== "then") return async (...a) => {
                  const c = await this._channel.sendRequest([o, a]);
                  if (c.type === "error") throw c.value;
                  return c.value;
                };
              }
            }),
            r = new Proxy({}, {
              get: (s, o) => {
                if (o !== "then") return (...a) => {
                  this._channel.sendNotification([o, a]);
                };
              }
            });
          this.api = {
            notifications: r,
            requests: i
          };
        }
        static createHost(t, n) {
          return new A4a(t, n);
        }
        static createClient(t, n) {
          return new A4a(t, n);
        }
      };
    }
  });
function Y8g(e, t) {
  const n = globalThis;
  let i = [],
    r;
  const {
    channel: s,
    handler: o
  } = X8g({
    sendNotification: c => {
      r ? r.sendNotification(c) : i.push(c);
    }
  });
  let a;
  return (n.$$debugValueEditor_debugChannels ?? (n.$$debugValueEditor_debugChannels = {}))[e] = c => {
    a = t(), r = c;
    for (const l of i) c.sendNotification(l);
    return i = [], o;
  }, E7c.createClient(s, () => {
    if (!a) throw new Error("Not supported");
    return a;
  });
}
function X8g(e) {
  let t;
  return {
    channel: i => (t = i, {
      sendNotification: r => {
        e.sendNotification(r);
      },
      sendRequest: r => {
        throw new Error("not supported");
      }
    }),
    handler: {
      handleRequest: i => i.type === "notification" ? t?.handleNotification(i.data) : t?.handleRequest(i.data)
    }
  };
}
var Z8g = W({
  "debuggerRpc.js"() {
    "use strict";

    I(), K8g();
  }
});
function I7c(e, t) {
  const n = e.split(`
`);
  let i = -1;
  for (const r of n.slice(1)) {
    if (i++, t && t.test(r)) continue;
    const s = Q8g(r);
    if (s) return s;
  }
}
function Q8g(e) {
  const t = e.match(/\((.*):(\d+):(\d+)\)/);
  if (t) return {
    fileName: t[1],
    line: parseInt(t[2]),
    column: parseInt(t[3]),
    id: e
  };
  const n = e.match(/at ([^\(\)]*):(\d+):(\d+)/);
  if (n) return {
    fileName: n[1],
    line: parseInt(n[2]),
    column: parseInt(n[3]),
    id: e
  };
}
function x7c(e, t) {
  for (const n in t) e[n] && typeof e[n] == "object" && t[n] && typeof t[n] == "object" ? x7c(e[n], t[n]) : e[n] = t[n];
}
function A7c(e, t) {
  for (const n in t) t[n] === null ? delete e[n] : e[n] && typeof e[n] == "object" && t[n] && typeof t[n] == "object" ? A7c(e[n], t[n]) : e[n] = t[n];
}