function TVo(t) {
  if (Array.isArray(t)) return t.map(TVo);
  if (t && typeof t == "object") if (Object.getPrototypeOf(t) === Object.prototype) {
    const e = t,
      n = Object.create(null);
    for (const i of Object.keys(e).sort()) n[i] = TVo(e[i]);
    return n;
  } else {
    let e = EVo.get(t);
    return e === void 0 && (e = $Yd++, EVo.set(t, e)), e + "----2b76a038c20c4bcc";
  }
  return t;
}
var $te,
  $Yd,
  EVo,
  x8 = L({
    "equals.js"() {
      "use strict";

      E(), ho(), $te = (t, e) => t === e, $Yd = 0, EVo = new WeakMap();
    }
  }),
  xvn = L({
    "deps.js"() {
      "use strict";

      E(), gE(), x8(), bi(), qt(), Ve();
    }
  });
function IVo(t) {
  c7t ? c7t instanceof xVo ? c7t.loggers.push(t) : c7t = new xVo([c7t, t]) : c7t = t;
}
function yW() {
  return c7t;
}
function Qa1(t) {
  TIr = t;
}
function Za1(t) {
  TIr && TIr(t);
}
var c7t,
  TIr,
  xVo,
  u7t = L({
    "logging.js"() {
      "use strict";

      E(), TIr = void 0, xVo = class {
        constructor(t) {
          this.loggers = t;
        }
        handleObservableCreated(t) {
          for (const e of this.loggers) e.handleObservableCreated(t);
        }
        handleOnListenerCountChanged(t, e) {
          for (const n of this.loggers) n.handleOnListenerCountChanged(t, e);
        }
        handleObservableUpdated(t, e) {
          for (const n of this.loggers) n.handleObservableUpdated(t, e);
        }
        handleAutorunCreated(t) {
          for (const e of this.loggers) e.handleAutorunCreated(t);
        }
        handleAutorunDisposed(t) {
          for (const e of this.loggers) e.handleAutorunDisposed(t);
        }
        handleAutorunDependencyChanged(t, e, n) {
          for (const i of this.loggers) i.handleAutorunDependencyChanged(t, e, n);
        }
        handleAutorunStarted(t) {
          for (const e of this.loggers) e.handleAutorunStarted(t);
        }
        handleAutorunFinished(t) {
          for (const e of this.loggers) e.handleAutorunFinished(t);
        }
        handleDerivedDependencyChanged(t, e, n) {
          for (const i of this.loggers) i.handleDerivedDependencyChanged(t, e, n);
        }
        handleDerivedCleared(t) {
          for (const e of this.loggers) e.handleDerivedCleared(t);
        }
        handleBeginTransaction(t) {
          for (const e of this.loggers) e.handleBeginTransaction(t);
        }
        handleEndTransaction(t) {
          for (const e of this.loggers) e.handleEndTransaction(t);
        }
      };
    }
  });
function Ja1(t) {
  WYd = t;
}
function el1(t) {
  GYd = t;
}
function tl1(t) {
  AVo = t;
}
function vf(t, e) {
  const n = new h7t(t, e);
  try {
    t(n);
  } finally {
    n.finish();
  }
}
function zoi(t) {
  if (Koi) t(Koi);else {
    const e = new h7t(t, void 0);
    Koi = e;
    try {
      t(e);
    } finally {
      e.finish(), Koi = void 0;
    }
  }
}
async function nl1(t, e) {
  const n = new h7t(t, e);
  try {
    await t(n);
  } finally {
    n.finish();
  }
}
function Avn(t, e, n) {
  t ? e(t) : vf(e, n);
}
function HYd(t) {
  const e = new Error("BugIndicatingErrorRecovery: " + t);
  Sr(e), console.error("recovered from an error that indicates a bug", e);
}
function Sc(t, e) {
  let n;
  return typeof t == "string" ? n = new eB(void 0, t, void 0) : n = new eB(t, void 0, void 0), new Ayt(n, e, $te);
}
function Voi(t, e) {
  let n;
  return typeof t == "string" ? n = new eB(void 0, t, void 0) : n = new eB(t, void 0, void 0), new qYd(n, e, $te);
}
var WYd,
  GYd,
  AVo,
  RVo,
  d7t,
  Koi,
  h7t,
  Ayt,
  qYd,
  nnt = L({
    "base.js"() {
      "use strict";

      E(), tnt(), xvn(), u7t(), bi(), RVo = class {
        get TChange() {
          return null;
        }
        reportChanges() {
          this.get();
        }
        read(t) {
          return t ? t.readObservable(this) : this.get();
        }
        map(t, e) {
          const n = e === void 0 ? void 0 : t,
            i = e === void 0 ? t : e;
          return AVo({
            owner: n,
            debugName: () => {
              const r = SVo(i);
              if (r !== void 0) return r;
              const o = /^\s*\(?\s*([a-zA-Z_$][a-zA-Z_$0-9]*)\s*\)?\s*=>\s*\1(?:\??)\.([a-zA-Z_$][a-zA-Z_$0-9]*)\s*$/.exec(i.toString());
              if (o) return `${this.debugName}.${o[2]}`;
              if (!n) return `${this.debugName} (mapped)`;
            },
            debugReferenceFn: i
          }, r => i(this.read(r), r));
        }
        flatten() {
          return AVo({
            owner: void 0,
            debugName: () => `${this.debugName} (flattened)`
          }, t => this.read(t).read(t));
        }
        recomputeInitiallyAndOnChange(t, e) {
          return t.add(WYd(this, e)), this;
        }
        keepObserved(t) {
          return t.add(GYd(this)), this;
        }
        get debugValue() {
          return this.get();
        }
      }, d7t = class extends RVo {
        constructor() {
          super(), this._observers = new Set(), yW()?.handleObservableCreated(this);
        }
        addObserver(t) {
          const e = this._observers.size;
          this._observers.add(t), e === 0 && this.onFirstObserverAdded(), e !== this._observers.size && yW()?.handleOnListenerCountChanged(this, this._observers.size);
        }
        removeObserver(t) {
          const e = this._observers.delete(t);
          e && this._observers.size === 0 && this.onLastObserverRemoved(), e && yW()?.handleOnListenerCountChanged(this, this._observers.size);
        }
        onFirstObserverAdded() {}
        onLastObserverRemoved() {}
        log() {
          const t = !!yW();
          return Za1(this), t || yW()?.handleObservableCreated(this), this;
        }
        debugGetObservers() {
          return this._observers;
        }
      }, Koi = void 0, h7t = class {
        constructor(t, e) {
          this._fn = t, this._getDebugName = e, this._updatingObservers = [], yW()?.handleBeginTransaction(this);
        }
        getDebugName() {
          return this._getDebugName ? this._getDebugName() : SVo(this._fn);
        }
        updateObserver(t, e) {
          if (!this._updatingObservers) {
            HYd("Transaction already finished!"), vf(n => {
              n.updateObserver(t, e);
            });
            return;
          }
          this._updatingObservers.push({
            observer: t,
            observable: e
          }), t.beginUpdate(e);
        }
        finish() {
          const t = this._updatingObservers;
          if (!t) {
            HYd("transaction.finish() has already been called!");
            return;
          }
          for (let e = 0; e < t.length; e++) {
            const {
              observer: n,
              observable: i
            } = t[e];
            n.endUpdate(i);
          }
          this._updatingObservers = null, yW()?.handleEndTransaction(this);
        }
        debugGetUpdatingObservers() {
          return this._updatingObservers;
        }
      }, Ayt = class extends d7t {
        constructor(t, e, n) {
          super(), this._debugNameData = t, this._equalityComparator = n, this._value = e, yW()?.handleObservableUpdated(this, {
            hadValue: !1,
            newValue: e,
            change: void 0,
            didChange: !0,
            oldValue: void 0
          });
        }
        get debugName() {
          return this._debugNameData.getDebugName(this) ?? "ObservableValue";
        }
        get() {
          return this._value;
        }
        set(t, e, n) {
          if (n === void 0 && this._equalityComparator(this._value, t)) return;
          let i;
          e || (e = i = new h7t(() => {}, () => `Setting ${this.debugName}`));
          try {
            const r = this._value;
            this._setValue(t), yW()?.handleObservableUpdated(this, {
              oldValue: r,
              newValue: t,
              change: n,
              didChange: !0,
              hadValue: !0
            });
            for (const s of this._observers) e.updateObserver(s, this), s.handleChange(this, n);
          } finally {
            i && i.finish();
          }
        }
        toString() {
          return `${this.debugName}: ${this._value}`;
        }
        _setValue(t) {
          this._value = t;
        }
        debugGetState() {
          return {
            value: this._value
          };
        }
        debugSetValue(t) {
          this._value = t;
        }
      }, qYd = class extends Ayt {
        _setValue(t) {
          this._value !== t && (this._value && this._value.dispose(), this._value = t);
        }
        dispose() {
          this._value?.dispose();
        }
      };
    }
  }),
  zYd,
  il1 = L({
    "lazyObservableValue.js"() {
      "use strict";

      E(), nnt(), u7t(), zYd = class extends d7t {
        constructor(t, e, n) {
          super(), this._debugNameData = t, this._equalityComparator = n, this._isUpToDate = !0, this._deltas = [], this._updateCounter = 0, this._value = e;
        }
        get debugName() {
          return this._debugNameData.getDebugName(this) ?? "LazyObservableValue";
        }
        get() {
          return this._update(), this._value;
        }
        _update() {
          if (!this._isUpToDate) if (this._isUpToDate = !0, this._deltas.length > 0) {
            for (const t of this._deltas) {
              yW()?.handleObservableUpdated(this, {
                change: t,
                didChange: !0,
                oldValue: "(unknown)",
                newValue: this._value,
                hadValue: !0
              });
              for (const e of this._observers) e.handleChange(this, t);
            }
            this._deltas.length = 0;
          } else {
            yW()?.handleObservableUpdated(this, {
              change: void 0,
              didChange: !0,
              oldValue: "(unknown)",
              newValue: this._value,
              hadValue: !0
            });
            for (const t of this._observers) t.handleChange(this, void 0);
          }
        }
        _beginUpdate() {
          if (this._updateCounter++, this._updateCounter === 1) for (const t of this._observers) t.beginUpdate(this);
        }
        _endUpdate() {
          if (this._updateCounter--, this._updateCounter === 0) {
            this._update();
            const t = [...this._observers];
            for (const e of t) e.endUpdate(this);
          }
        }
        addObserver(t) {
          const e = !this._observers.has(t) && this._updateCounter > 0;
          super.addObserver(t), e && t.beginUpdate(this);
        }
        removeObserver(t) {
          const e = this._observers.has(t) && this._updateCounter > 0;
          super.removeObserver(t), e && t.endUpdate(this);
        }
        set(t, e, n) {
          if (n === void 0 && this._equalityComparator(this._value, t)) return;
          let i;
          e || (e = i = new h7t(() => {}, () => `Setting ${this.debugName}`));
          try {
            if (this._isUpToDate = !1, this._setValue(t), n !== void 0 && this._deltas.push(n), e.updateObserver({
              beginUpdate: () => this._beginUpdate(),
              endUpdate: () => this._endUpdate(),
              handleChange: (r, s) => {},
              handlePossibleChange: r => {}
            }, this), this._updateCounter > 1) for (const r of this._observers) r.handlePossibleChange(this);
          } finally {
            i && i.finish();
          }
        }
        toString() {
          return `${this.debugName}: ${this._value}`;
        }
        _setValue(t) {
          this._value = t;
        }
      };
    }
  });
function Ryt(t, e) {
  return t.lazy ? new zYd(new eB(t.owner, t.debugName, void 0), e, t.equalsFn ?? $te) : new Ayt(new eB(t.owner, t.debugName, void 0), e, t.equalsFn ?? $te);
}
var rl1 = L({
  "api.js"() {
    "use strict";

    E(), nnt(), tnt(), xvn(), il1();
  }
});
function eh(t) {
  return new Pvn(new eB(void 0, void 0, t), t, void 0, void 0);
}
function Pyt(t, e) {
  return new Pvn(new eB(t.owner, t.debugName, t.debugReferenceFn ?? e), e, void 0, void 0);
}
function Rvn(t, e) {
  return new Pvn(new eB(t.owner, t.debugName, t.debugReferenceFn ?? e), e, t.createEmptyChangeSummary, t.handleChange);
}
function sl1(t, e) {
  const n = new Pt(),
    i = Rvn({
      owner: t.owner,
      debugName: t.debugName,
      debugReferenceFn: t.debugReferenceFn ?? e,
      createEmptyChangeSummary: t.createEmptyChangeSummary,
      handleChange: t.handleChange
    }, (r, s) => {
      n.clear(), e(r, s, n);
    });
  return On(() => {
    i.dispose(), n.dispose();
  });
}
function BI(t) {
  const e = new Pt(),
    n = Pyt({
      owner: void 0,
      debugName: void 0,
      debugReferenceFn: t
    }, i => {
      e.clear(), t(i, e);
    });
  return On(() => {
    n.dispose(), e.dispose();
  });
}
function ol1(t, e) {
  let n;
  return Pyt({
    debugReferenceFn: e
  }, i => {
    const r = t.read(i),
      s = n;
    n = r, e({
      lastValue: s,
      newValue: r
    });
  });
}
var Pvn,
  EIr = L({
    "autorun.js"() {
      "use strict";

      E(), tnt(), xvn(), u7t(), Pvn = class {
        constructor(t, e, n, i) {
          this._debugNameData = t, this._runFn = e, this.createChangeSummary = n, this._handleChange = i, this._state = 2, this._updateCount = 0, this._disposed = !1, this._dependencies = new Set(), this._dependenciesToBeRemoved = new Set(), this._isRunning = !1, this._changeSummary = this.createChangeSummary?.(), yW()?.handleAutorunCreated(this), this._run(), qet(this);
        }
        get debugName() {
          return this._debugNameData.getDebugName(this) ?? "(anonymous)";
        }
        dispose() {
          if (!this._disposed) {
            this._disposed = !0;
            for (const t of this._dependencies) t.removeObserver(this);
            this._dependencies.clear(), yW()?.handleAutorunDisposed(this), LOe(this);
          }
        }
        _run() {
          const t = this._dependenciesToBeRemoved;
          this._dependenciesToBeRemoved = this._dependencies, this._dependencies = t, this._state = 3;
          try {
            if (!this._disposed) {
              yW()?.handleAutorunStarted(this);
              const e = this._changeSummary;
              try {
                this._changeSummary = this.createChangeSummary?.(), this._isRunning = !0, this._runFn(this, e);
              } catch (n) {
                oei(n);
              } finally {
                this._isRunning = !1;
              }
            }
          } finally {
            this._disposed || yW()?.handleAutorunFinished(this);
            for (const e of this._dependenciesToBeRemoved) e.removeObserver(this);
            this._dependenciesToBeRemoved.clear();
          }
        }
        toString() {
          return `Autorun<${this.debugName}>`;
        }
        beginUpdate(t) {
          this._state === 3 && (this._state = 1), this._updateCount++;
        }
        endUpdate(t) {
          try {
            if (this._updateCount === 1) do {
              if (this._state === 1) {
                this._state = 3;
                for (const e of this._dependencies) if (e.reportChanges(), this._state === 2) break;
              }
              this._state !== 3 && this._run();
            } while (this._state !== 3);
          } finally {
            this._updateCount--;
          }
          Rde(() => this._updateCount >= 0);
        }
        handlePossibleChange(t) {
          this._state === 3 && this._isDependency(t) && (this._state = 1);
        }
        handleChange(t, e) {
          if (this._isDependency(t)) {
            yW()?.handleAutorunDependencyChanged(this, t, e);
            try {
              (this._handleChange ? this._handleChange({
                changedObservable: t,
                change: e,
                didChange: i => i === t
              }, this._changeSummary) : !0) && (this._state = 2);
            } catch (n) {
              oei(n);
            }
          }
        }
        _isDependency(t) {
          return this._dependencies.has(t) && !this._dependenciesToBeRemoved.has(t);
        }
        readObservable(t) {
          if (!this._isRunning) throw new Ph("The reader object cannot be used outside its compute function!");
          if (this._disposed) return t.get();
          t.addObserver(this);
          const e = t.get();
          return this._dependencies.add(t), this._dependenciesToBeRemoved.delete(t), e;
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
      }, (t => {
        t.Observer = Pvn;
      })(eh || (eh = {}));
    }
  });
function ea(t, e) {
  return e !== void 0 ? new roe(new eB(t, void 0, e), e, void 0, void 0, void 0, $te) : new roe(new eB(void 0, void 0, t), t, void 0, void 0, void 0, $te);
}
function PVo(t, e, n) {
  return new VYd(new eB(t, void 0, e), e, void 0, void 0, void 0, $te, n);
}
function A8(t, e) {
  return new roe(new eB(t.owner, t.debugName, t.debugReferenceFn), e, void 0, void 0, t.onLastObserverRemoved, t.equalsFn ?? $te);
}
function MVo(t, e) {
  return new roe(new eB(t.owner, t.debugName, void 0), e, t.createEmptyChangeSummary, t.handleChange, void 0, t.equalityComparer ?? $te);
}
function Jde(t, e) {
  let n, i;
  e === void 0 ? (n = t, i = void 0) : (i = t, n = e);
  let r = new Pt();
  return new roe(new eB(i, void 0, n), s => (r.isDisposed ? r = new Pt() : r.clear(), n(s, r)), void 0, void 0, () => r.dispose(), $te);
}
function n0e(t, e) {
  let n, i;
  e === void 0 ? (n = t, i = void 0) : (i = t, n = e);
  let r;
  return new roe(new eB(i, void 0, n), s => {
    r ? r.clear() : r = new Pt();
    const o = n(s);
    return o && r.add(o), o;
  }, void 0, void 0, () => {
    r && (r.dispose(), r = void 0);
  }, $te);
}
var roe,
  VYd,
  Mvn = L({
    "derived.js"() {
      "use strict";

      E(), nnt(), tnt(), xvn(), u7t(), tl1(A8), roe = class extends d7t {
        constructor(t, e, n, i, r = void 0, s) {
          super(), this._debugNameData = t, this._computeFn = e, this.createChangeSummary = n, this._handleChange = i, this._handleLastObserverRemoved = r, this._equalityComparator = s, this._state = 0, this._value = void 0, this._updateCount = 0, this._dependencies = new Set(), this._dependenciesToBeRemoved = new Set(), this._changeSummary = void 0, this._isUpdating = !1, this._isComputing = !1, this._removedObserverToCallEndUpdateOn = null, this._isReaderValid = !1, this._changeSummary = this.createChangeSummary?.();
        }
        get debugName() {
          return this._debugNameData.getDebugName(this) ?? "(anonymous)";
        }
        onLastObserverRemoved() {
          this._state = 0, this._value = void 0, yW()?.handleDerivedCleared(this);
          for (const t of this._dependencies) t.removeObserver(this);
          this._dependencies.clear(), this._handleLastObserverRemoved?.();
        }
        get() {
          if (this._isComputing, this._observers.size === 0) {
            let e;
            try {
              this._isReaderValid = !0, e = this._computeFn(this, this.createChangeSummary?.());
            } finally {
              this._isReaderValid = !1;
            }
            return this.onLastObserverRemoved(), e;
          } else {
            do {
              if (this._state === 1) {
                for (const e of this._dependencies) if (e.reportChanges(), this._state === 2) break;
              }
              this._state === 1 && (this._state = 3), this._state !== 3 && this._recompute();
            } while (this._state !== 3);
            return this._value;
          }
        }
        _recompute() {
          const t = this._dependenciesToBeRemoved;
          this._dependenciesToBeRemoved = this._dependencies, this._dependencies = t;
          const e = this._state !== 0,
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
            i = e && !this._equalityComparator(n, this._value), yW()?.handleObservableUpdated(this, {
              oldValue: n,
              newValue: this._value,
              change: void 0,
              didChange: i,
              hadValue: e
            });
          } catch (r) {
            oei(r);
          }
          if (this._isComputing = !1, i) for (const r of this._observers) r.handleChange(this, void 0);
        }
        toString() {
          return `LazyDerived<${this.debugName}>`;
        }
        beginUpdate(t) {
          if (this._isUpdating) throw new Ph("Cyclic deriveds are not supported yet!");
          this._updateCount++, this._isUpdating = !0;
          try {
            const e = this._updateCount === 1;
            if (this._state === 3 && (this._state = 1, !e)) for (const n of this._observers) n.handlePossibleChange(this);
            if (e) for (const n of this._observers) n.beginUpdate(this);
          } finally {
            this._isUpdating = !1;
          }
        }
        endUpdate(t) {
          if (this._updateCount--, this._updateCount === 0) {
            const e = [...this._observers];
            for (const n of e) n.endUpdate(this);
            if (this._removedObserverToCallEndUpdateOn) {
              const n = [...this._removedObserverToCallEndUpdateOn];
              this._removedObserverToCallEndUpdateOn = null;
              for (const i of n) i.endUpdate(this);
            }
          }
          Rde(() => this._updateCount >= 0);
        }
        handlePossibleChange(t) {
          if (this._state === 3 && this._dependencies.has(t) && !this._dependenciesToBeRemoved.has(t)) {
            this._state = 1;
            for (const e of this._observers) e.handlePossibleChange(this);
          }
        }
        handleChange(t, e) {
          if (this._dependencies.has(t) && !this._dependenciesToBeRemoved.has(t)) {
            yW()?.handleDerivedDependencyChanged(this, t, e);
            let n = !1;
            try {
              n = this._handleChange ? this._handleChange({
                changedObservable: t,
                change: e,
                didChange: r => r === t
              }, this._changeSummary) : !0;
            } catch (r) {
              oei(r);
            }
            const i = this._state === 3;
            if (n && (this._state === 1 || i) && (this._state = 2, i)) for (const r of this._observers) r.handlePossibleChange(this);
          }
        }
        readObservable(t) {
          if (!this._isReaderValid) throw new Ph("The reader object cannot be used outside its compute function!");
          t.addObserver(this);
          const e = t.get();
          return this._dependencies.add(t), this._dependenciesToBeRemoved.delete(t), e;
        }
        addObserver(t) {
          const e = !this._observers.has(t) && this._updateCount > 0;
          super.addObserver(t), e && (this._removedObserverToCallEndUpdateOn && this._removedObserverToCallEndUpdateOn.has(t) ? this._removedObserverToCallEndUpdateOn.delete(t) : t.beginUpdate(this));
        }
        removeObserver(t) {
          this._observers.has(t) && this._updateCount > 0 && (this._removedObserverToCallEndUpdateOn || (this._removedObserverToCallEndUpdateOn = new Set()), this._removedObserverToCallEndUpdateOn.add(t)), super.removeObserver(t);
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
        debugSetValue(t) {
          this._value = t;
        }
      }, VYd = class extends roe {
        constructor(t, e, n, i, r = void 0, s, o) {
          super(t, e, n, i, r, s), this.set = o;
        }
      };
    }
  }),
  KYd,
  DVo,
  Yoi,
  YYd,
  al1 = L({
    "promise.js"() {
      "use strict";

      E(), nnt(), Mvn(), KYd = class {
        constructor(t) {
          this._computeValue = t, this._value = Sc(this, void 0);
        }
        get cachedValue() {
          return this._value;
        }
        getValue() {
          let t = this._value.get();
          return t || (t = this._computeValue(), this._value.set(t, void 0)), t;
        }
      }, DVo = class Bly {
        constructor(e) {
          this._value = Sc(this, void 0), this.promiseResult = this._value, this.promise = e.then(n => (vf(i => {
            this._value.set(new Yoi(n, void 0), i);
          }), n), n => {
            throw vf(i => {
              this._value.set(new Yoi(void 0, n), i);
            }), n;
          });
        }
        static fromFn(e) {
          return new Bly(e());
        }
      }, Yoi = class {
        constructor(t, e) {
          this.data = t, this.error = e;
        }
        getDataOrThrow() {
          if (this.error) throw this.error;
          return this.data;
        }
      }, YYd = class {
        constructor(t) {
          this._computePromise = t, this._lazyValue = new KYd(() => new DVo(this._computePromise())), this.cachedPromiseResult = ea(this, e => this._lazyValue.cachedValue.read(e)?.promiseResult.read(e));
        }
        getPromise() {
          return this._lazyValue.getValue().promise;
        }
      };
    }
  }),
  ll1 = L({
    "cancellation.js"() {
      "use strict";

      E(), bi(), fo();
    }
  });
function Myt(t, e, n, i) {
  return e || (e = r => r != null), new Promise((r, s) => {
    let o = !0,
      a = !1;
    const l = t.map(u => ({
        isFinished: e(u),
        error: n ? n(u) : !1,
        state: u
      })),
      c = eh(u => {
        const {
          isFinished: d,
          error: h,
          state: p
        } = l.read(u);
        (d || h) && (o ? a = !0 : c.dispose(), h ? s(h === !0 ? p : h) : r(p));
      });
    if (i) {
      const u = i.onCancellationRequested(() => {
        c.dispose(), u.dispose(), s(new Mc());
      });
      if (i.isCancellationRequested) {
        c.dispose(), u.dispose(), s(new Mc());
        return;
      }
    }
    o = !1, a && c.dispose();
  });
}
var cl1 = L({
  "utilsCancellation.js"() {
    "use strict";

    E(), tnt(), ll1(), Mvn(), xvn(), EIr();
  }
});
function XYd() {
  const t = new ei();
  return LOe(t), t;
}
function _E(t) {
  return new ZYd(t);
}
function ul1(t) {
  const e = Sc("promiseValue", {});
  return t.then(n => {
    e.set({
      value: n
    }, void 0);
  }), e;
}
function qv(...t) {
  let e, n, i;
  return t.length === 3 ? [e, n, i] = t : [n, i] = t, new J$e(new eB(e, void 0, i), n, i, () => J$e.globalTransaction, $te);
}
function zAe(t, e, n) {
  return new J$e(new eB(t.owner, t.debugName, t.debugReferenceFn ?? n), e, n, () => t.getTransaction?.() ?? J$e.globalTransaction, t.equalsFn ?? $te);
}
function SW(t, e) {
  return new JYd(typeof t == "string" ? t : new eB(t, void 0, void 0), e);
}
function i0e(t) {
  return typeof t == "string" ? new OVo(t) : new OVo(void 0, t);
}
function NVo(t, e) {
  let n = !1,
    i,
    r;
  return qv(s => {
    const o = eh(a => {
      const l = t.read(a);
      n ? (r && clearTimeout(r), r = setTimeout(() => {
        i = l, s();
      }, e)) : (n = !0, i = l);
    });
    return {
      dispose() {
        o.dispose(), n = !1, i = void 0;
      }
    };
  }, () => n ? i : t.get());
}
function dl1(t, e, n) {
  const i = Sc("triggeredRecently", !1);
  let r;
  return n.add(t(() => {
    i.set(!0, void 0), r && clearTimeout(r), r = setTimeout(() => {
      i.set(!1, void 0);
    }, e);
  })), i;
}
function Dvn(t) {
  const e = new FVo(!1, void 0);
  return t.addObserver(e), On(() => {
    t.removeObserver(e);
  });
}
function Rve(t, e) {
  const n = new FVo(!0, e);
  t.addObserver(n);
  try {
    n.beginUpdate(t);
  } finally {
    n.endUpdate(t);
  }
  return On(() => {
    t.removeObserver(n);
  });
}
function int(t, e) {
  let n;
  return A8({
    owner: t,
    debugReferenceFn: e
  }, r => (n = e(r, n), n));
}
function QYd(t, e) {
  let n;
  const i = i0e("derivedObservableWithWritableCache"),
    r = ea(t, s => (i.read(s), n = e(s, n), n));
  return Object.assign(r, {
    clearCache: s => {
      n = void 0, i.trigger(s);
    },
    setCache: (s, o) => {
      n = s, i.trigger(o);
    }
  });
}
function Xoi(t, e, n, i) {
  let r = new BVo(n, i);
  return A8({
    debugReferenceFn: n,
    owner: t,
    onLastObserverRemoved: () => {
      r.dispose(), r = new BVo(n);
    }
  }, o => (r.setItems(e.read(o)), r.getItems()));
}
function LVo(t, e) {
  return e instanceof Nvn ? e.observable : qv(t, e.onDidChange, () => e.value);
}
function hl1(t, e) {
  if (e.length === 0) throw new Ph();
  let n = !1,
    i;
  const r = qv(t, s => {
    const o = new Pt();
    for (const a of e) o.add(Pyt({
      debugName: () => UYd(r, new eB(t, void 0, void 0)) + ".updateLastChangedValue"
    }, l => {
      n = !0, i = a.read(l), s();
    }));
    return o.add({
      dispose() {
        n = !1, i = void 0;
      }
    }), o;
  }, () => n ? i : e[e.length - 1].get());
  return r;
}
function pl1(t, e) {
  return int(t, (n, i) => i ?? e(n));
}
function lF(t, e) {
  let n;
  return sl1({
    createEmptyChangeSummary: () => ({
      deltas: [],
      didChange: !1
    }),
    handleChange: (i, r) => {
      if (i.didChange(t)) {
        const s = i.change;
        s !== void 0 && r.deltas.push(s), r.didChange = !0;
      }
      return !0;
    }
  }, (i, r) => {
    const s = t.read(i),
      o = n;
    r.didChange && (n = s, e(s, o, r.deltas));
  });
}
function ml1(t, e) {
  const n = new Pt(),
    i = lF(t, (r, s, o) => {
      n.clear(), e(r, s, o, n);
    });
  return {
    dispose() {
      i.dispose(), n.dispose();
    }
  };
}
var ZYd,
  J$e,
  JYd,
  OVo,
  FVo,
  BVo,
  Nvn,
  VAe = L({
    "utils.js"() {
      "use strict";

      E(), Ve(), EIr(), nnt(), tnt(), xvn(), Mvn(), u7t(), ZYd = class extends RVo {
        constructor(t) {
          super(), this.value = t;
        }
        get debugName() {
          return this.toString();
        }
        get() {
          return this.value;
        }
        addObserver(t) {}
        removeObserver(t) {}
        log() {
          return this;
        }
        toString() {
          return `Const: ${this.value}`;
        }
      }, J$e = class extends d7t {
        constructor(t, e, n, i, r) {
          super(), this._debugNameData = t, this.event = e, this._getValue = n, this._getTransaction = i, this._equalityComparator = r, this._hasValue = !1, this._subscription = XYd(), this.handleEvent = s => {
            const o = this._getValue(s),
              a = this._value,
              l = this._hasValue,
              c = !l || !this._equalityComparator(a, o);
            let u = !1;
            c && (this._value = o, this._hasValue = !0, l && (u = !0, Avn(this._getTransaction(), d => {
              yW()?.handleObservableUpdated(this, {
                oldValue: a,
                newValue: o,
                change: void 0,
                didChange: c,
                hadValue: l
              });
              for (const h of this._observers) d.updateObserver(h, this), h.handleChange(this, void 0);
            }, () => {
              const d = this.getDebugName();
              return "Event fired" + (d ? `: ${d}` : "");
            }))), u || yW()?.handleObservableUpdated(this, {
              oldValue: a,
              newValue: o,
              change: void 0,
              didChange: c,
              hadValue: l
            });
          };
        }
        getDebugName() {
          return this._debugNameData.getDebugName(this);
        }
        get debugName() {
          const t = this.getDebugName();
          return "From Event" + (t ? `: ${t}` : "");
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
        debugSetValue(t) {
          this._value = t;
        }
      }, (t => {
        t.Observer = J$e;
        function e(n, i) {
          let r = !1;
          J$e.globalTransaction === void 0 && (J$e.globalTransaction = n, r = !0);
          try {
            i();
          } finally {
            r && (J$e.globalTransaction = void 0);
          }
        }
        t.batchEventsGlobally = e;
      })(qv || (qv = {})), JYd = class extends d7t {
        constructor(t, e) {
          super(), this.event = e, this.subscription = XYd(), this.handleEvent = () => {
            vf(n => {
              for (const i of this._observers) n.updateObserver(i, this), i.handleChange(this, void 0);
            }, () => this.debugName);
          }, this.debugName = typeof t == "string" ? t : t.getDebugName(this) ?? "Observable Signal From Event";
        }
        onFirstObserverAdded() {
          this.subscription.value = this.event(this.handleEvent);
        }
        onLastObserverRemoved() {
          this.subscription.clear();
        }
        get() {}
      }, OVo = class extends d7t {
        constructor(t, e) {
          super(), this._debugName = t, this._owner = e;
        }
        get debugName() {
          return new eB(this._owner, this._debugName, void 0).getDebugName(this) ?? "Observable Signal";
        }
        toString() {
          return this.debugName;
        }
        trigger(t, e) {
          if (!t) {
            vf(n => {
              this.trigger(n, e);
            }, () => `Trigger signal ${this.debugName}`);
            return;
          }
          for (const n of this._observers) t.updateObserver(n, this), n.handleChange(this, e);
        }
        get() {}
      }, el1(Dvn), Ja1(Rve), FVo = class {
        constructor(t, e) {
          this._forceRecompute = t, this._handleValue = e, this._counter = 0;
        }
        beginUpdate(t) {
          this._counter++;
        }
        endUpdate(t) {
          this._counter === 1 && this._forceRecompute && (this._handleValue ? this._handleValue(t.get()) : t.reportChanges()), this._counter--;
        }
        handlePossibleChange(t) {}
        handleChange(t, e) {}
      }, BVo = class {
        constructor(t, e) {
          this._map = t, this._keySelector = e, this._cache = new Map(), this._items = [];
        }
        dispose() {
          this._cache.forEach(t => t.store.dispose()), this._cache.clear();
        }
        setItems(t) {
          const e = [],
            n = new Set(this._cache.keys());
          for (const i of t) {
            const r = this._keySelector ? this._keySelector(i) : i;
            let s = this._cache.get(r);
            if (s) n.delete(r);else {
              const o = new Pt();
              s = {
                out: this._map(i, o),
                store: o
              }, this._cache.set(r, s);
            }
            e.push(s.out);
          }
          for (const i of n) this._cache.get(i).store.dispose(), this._cache.delete(i);
          this._items = e;
        }
        getItems() {
          return this._items;
        }
      }, Nvn = class {
        constructor(t) {
          this.observable = t;
        }
        get onDidChange() {
          return sn.fromObservableLight(this.observable);
        }
        get value() {
          return this.observable.get();
        }
      };
    }
  });
function fl1(t) {
  IIr || (IIr = new UVo(), IVo(IIr)), IIr.addFilteredObj(t);
}
function gl1(t) {
  const e = new Array(),
    n = [];
  let i = "";
  function r(o) {
    if ("length" in o) for (const a of o) a && r(a);else "text" in o ? (i += `%c${o.text}`, e.push(o.style), o.data && n.push(...o.data)) : "data" in o && n.push(...o.data);
  }
  r(t);
  const s = [i, ...e];
  return s.push(...n), s;
}
function Lvn(t) {
  return KAe(t, {
    color: "black"
  });
}
function Ovn(t) {
  return KAe(yl1(`${t}: `, 10), {
    color: "black",
    bold: !0
  });
}