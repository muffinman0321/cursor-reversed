var p1 = class {
  constructor(e, t, r, n) {
    this._debugNameData = e, this._runFn = t, this.createChangeSummary = r, this._handleChange = n, this._state = 2, this._updateCount = 0, this._disposed = !1, this._dependencies = new Set(), this._dependenciesToBeRemoved = new Set(), this._isRunning = !1, this._changeSummary = this.createChangeSummary?.(), Y()?.handleAutorunCreated(this), this._run(), ht(this);
  }
  get debugName() {
    return this._debugNameData.getDebugName(this) ?? "(anonymous)";
  }
  dispose() {
    if (!this._disposed) {
      this._disposed = !0;
      for (const e of this._dependencies) e.removeObserver(this);
      this._dependencies.clear(), Y()?.handleAutorunDisposed(this), je(this);
    }
  }
  _run() {
    const e = this._dependenciesToBeRemoved;
    this._dependenciesToBeRemoved = this._dependencies, this._dependencies = e, this._state = 3;
    try {
      if (!this._disposed) {
        Y()?.handleAutorunStarted(this);
        const t = this._changeSummary;
        try {
          this._changeSummary = this.createChangeSummary?.(), this._isRunning = !0, this._runFn(this, t);
        } catch (r) {
          Qt(r);
        } finally {
          this._isRunning = !1;
        }
      }
    } finally {
      this._disposed || Y()?.handleAutorunFinished(this);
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
    ui(() => this._updateCount >= 0);
  }
  handlePossibleChange(e) {
    this._state === 3 && this._isDependency(e) && (this._state = 1);
  }
  handleChange(e, t) {
    if (this._isDependency(e)) {
      Y()?.handleAutorunDependencyChanged(this, e, t);
      try {
        (this._handleChange ? this._handleChange({
          changedObservable: e,
          change: t,
          didChange: n => n === e
        }, this._changeSummary) : !0) && (this._state = 2);
      } catch (r) {
        Qt(r);
      }
    }
  }
  _isDependency(e) {
    return this._dependencies.has(e) && !this._dependenciesToBeRemoved.has(e);
  }
  readObservable(e) {
    if (!this._isRunning) throw new Be("The reader object cannot be used outside its compute function!");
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
};
(e => {
  e.Observer = p1;
})(Dn || (Dn = {}));
function gr(e, t) {
  return t !== void 0 ? new ve(new We(e, void 0, t), t, void 0, void 0, void 0, _t) : new ve(new We(void 0, void 0, e), e, void 0, void 0, void 0, _t);
}
function m1(e, t) {
  return new ve(new We(e.owner, e.debugName, e.debugReferenceFn), t, void 0, void 0, e.onLastObserverRemoved, e.equalsFn ?? _t);
}
C0(m1);
function S0(e, t) {
  let r, n;
  t === void 0 ? (r = e, n = void 0) : (n = e, r = t);
  let s = new ce();
  return new ve(new We(n, void 0, r), o => (s.isDisposed ? s = new ce() : s.clear(), r(o, s)), void 0, void 0, () => s.dispose(), _t);
}
var ve = class extends h1 {
  constructor(e, t, r, n, s = void 0, o) {
    super(), this._debugNameData = e, this._computeFn = t, this.createChangeSummary = r, this._handleChange = n, this._handleLastObserverRemoved = s, this._equalityComparator = o, this._state = 0, this._value = void 0, this._updateCount = 0, this._dependencies = new Set(), this._dependenciesToBeRemoved = new Set(), this._changeSummary = void 0, this._isUpdating = !1, this._isComputing = !1, this._removedObserverToCallEndUpdateOn = null, this._isReaderValid = !1, this._changeSummary = this.createChangeSummary?.();
  }
  get debugName() {
    return this._debugNameData.getDebugName(this) ?? "(anonymous)";
  }
  onLastObserverRemoved() {
    this._state = 0, this._value = void 0, Y()?.handleDerivedCleared(this);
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
      r = this._value;
    this._state = 3;
    let n = !1;
    this._isComputing = !0;
    try {
      const s = this._changeSummary;
      this._changeSummary = this.createChangeSummary?.();
      try {
        this._isReaderValid = !0, this._value = this._computeFn(this, s);
      } finally {
        this._isReaderValid = !1;
        for (const o of this._dependenciesToBeRemoved) o.removeObserver(this);
        this._dependenciesToBeRemoved.clear();
      }
      n = t && !this._equalityComparator(r, this._value), Y()?.handleObservableUpdated(this, {
        oldValue: r,
        newValue: this._value,
        change: void 0,
        didChange: n,
        hadValue: t
      });
    } catch (s) {
      Qt(s);
    }
    if (this._isComputing = !1, n) for (const s of this._observers) s.handleChange(this, void 0);
  }
  toString() {
    return `LazyDerived<${this.debugName}>`;
  }
  beginUpdate(e) {
    if (this._isUpdating) throw new Be("Cyclic deriveds are not supported yet!");
    this._updateCount++, this._isUpdating = !0;
    try {
      const t = this._updateCount === 1;
      if (this._state === 3 && (this._state = 1, !t)) for (const r of this._observers) r.handlePossibleChange(this);
      if (t) for (const r of this._observers) r.beginUpdate(this);
    } finally {
      this._isUpdating = !1;
    }
  }
  endUpdate(e) {
    if (this._updateCount--, this._updateCount === 0) {
      const t = [...this._observers];
      for (const r of t) r.endUpdate(this);
      if (this._removedObserverToCallEndUpdateOn) {
        const r = [...this._removedObserverToCallEndUpdateOn];
        this._removedObserverToCallEndUpdateOn = null;
        for (const n of r) n.endUpdate(this);
      }
    }
    ui(() => this._updateCount >= 0);
  }
  handlePossibleChange(e) {
    if (this._state === 3 && this._dependencies.has(e) && !this._dependenciesToBeRemoved.has(e)) {
      this._state = 1;
      for (const t of this._observers) t.handlePossibleChange(this);
    }
  }
  handleChange(e, t) {
    if (this._dependencies.has(e) && !this._dependenciesToBeRemoved.has(e)) {
      Y()?.handleDerivedDependencyChanged(this, e, t);
      let r = !1;
      try {
        r = this._handleChange ? this._handleChange({
          changedObservable: e,
          change: t,
          didChange: s => s === e
        }, this._changeSummary) : !0;
      } catch (s) {
        Qt(s);
      }
      const n = this._state === 3;
      if (r && (this._state === 1 || n) && (this._state = 2, n)) for (const s of this._observers) s.handlePossibleChange(this);
    }
  }
  readObservable(e) {
    if (!this._isReaderValid) throw new Be("The reader object cannot be used outside its compute function!");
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
};
function T0() {
  const e = new Qs();
  return je(e), e;
}
function Rn(...e) {
  let t, r, n;
  return e.length === 3 ? [t, r, n] = e : [r, n] = e, new et(new We(t, void 0, n), r, n, () => et.globalTransaction, _t);
}
var et = class extends h1 {
  constructor(e, t, r, n, s) {
    super(), this._debugNameData = e, this.event = t, this._getValue = r, this._getTransaction = n, this._equalityComparator = s, this._hasValue = !1, this._subscription = T0(), this.handleEvent = o => {
      const a = this._getValue(o),
        l = this._value,
        c = this._hasValue,
        d = !c || !this._equalityComparator(l, a);
      let f = !1;
      d && (this._value = a, this._hasValue = !0, c && (f = !0, E0(this._getTransaction(), h => {
        Y()?.handleObservableUpdated(this, {
          oldValue: l,
          newValue: a,
          change: void 0,
          didChange: d,
          hadValue: c
        });
        for (const p of this._observers) h.updateObserver(p, this), p.handleChange(this, void 0);
      }, () => {
        const h = this.getDebugName();
        return "Event fired" + (h ? `: ${h}` : "");
      }))), f || Y()?.handleObservableUpdated(this, {
        oldValue: l,
        newValue: a,
        change: void 0,
        didChange: d,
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
};
(e => {
  e.Observer = et;
  function t(r, n) {
    let s = !1;
    et.globalTransaction === void 0 && (et.globalTransaction = r, s = !0);
    try {
      n();
    } finally {
      s && (et.globalTransaction = void 0);
    }
  }
  e.batchEventsGlobally = t;
})(Rn || (Rn = {}));
function O0(e) {
  const t = new Ln(!1, void 0);
  return e.addObserver(t), pe(() => {
    e.removeObserver(t);
  });
}
w0(O0);
function k0(e, t) {
  const r = new Ln(!0, t);
  e.addObserver(r);
  try {
    r.beginUpdate(e);
  } finally {
    r.endUpdate(e);
  }
  return pe(() => {
    e.removeObserver(r);
  });
}
b0(k0);
var Ln = class {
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
  },
  vr;
function I0(e) {
  vr || (vr = new Nn(), c1(vr)), vr.addFilteredObj(e);
}
var Nn = class {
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
    return D0([bt(N0("|  ", this.indentation)), e]);
  }
  formatInfo(e) {
    return e.hadValue ? e.didChange ? [bt(" "), ye(Ve(e.oldValue, 70), {
      color: "red",
      strikeThrough: !0
    }), bt(" "), ye(Ve(e.newValue, 60), {
      color: "green"
    })] : [bt(" (unchanged)")] : [bt(" "), ye(Ve(e.newValue, 60), {
      color: "green"
    }), bt(" (initial)")];
  }
  handleObservableCreated(e) {
    if (e instanceof ve) {
      const t = e;
      if (this.changedObservablesSets.set(t, new Set()), !1) {
        const n = [];
        t.__debugUpdating = n;
        const s = t.beginUpdate;
        t.beginUpdate = a => (n.push(a), s.apply(t, [a]));
        const o = t.endUpdate;
        t.endUpdate = a => {
          const l = n.indexOf(a);
          return l === -1 && console.error("endUpdate called without beginUpdate", t.debugName, a.debugName), n.splice(l, 1), o.apply(t, [a]);
        };
      }
    }
  }
  handleOnListenerCountChanged(e, t) {}
  handleObservableUpdated(e, t) {
    if (this._isIncluded(e)) {
      if (e instanceof ve) {
        this._handleDerivedRecomputed(e, t);
        return;
      }
      console.log(...this.textToConsoleArgs([wt("observable value changed"), ye(e.debugName, {
        color: "BlueViolet"
      }), ...this.formatInfo(t)]));
    }
  }
  formatChanges(e) {
    if (e.size !== 0) return ye(" (changed deps: " + [...e].map(t => t.debugName).join(", ") + ")", {
      color: "gray"
    });
  }
  handleDerivedDependencyChanged(e, t, r) {
    this._isIncluded(e) && this.changedObservablesSets.get(e)?.add(t);
  }
  _handleDerivedRecomputed(e, t) {
    if (!this._isIncluded(e)) return;
    const r = this.changedObservablesSets.get(e);
    r && (console.log(...this.textToConsoleArgs([wt("derived recomputed"), ye(e.debugName, {
      color: "BlueViolet"
    }), ...this.formatInfo(t), this.formatChanges(r), {
      data: [{
        fn: e._debugNameData.referenceFn ?? e._computeFn
      }]
    }])), r.clear());
  }
  handleDerivedCleared(e) {
    this._isIncluded(e) && console.log(...this.textToConsoleArgs([wt("derived cleared"), ye(e.debugName, {
      color: "BlueViolet"
    })]));
  }
  handleFromEventObservableTriggered(e, t) {
    this._isIncluded(e) && console.log(...this.textToConsoleArgs([wt("observable from event triggered"), ye(e.debugName, {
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
  handleAutorunDependencyChanged(e, t, r) {
    this._isIncluded(e) && this.changedObservablesSets.get(e).add(t);
  }
  handleAutorunStarted(e) {
    const t = this.changedObservablesSets.get(e);
    t && (this._isIncluded(e) && console.log(...this.textToConsoleArgs([wt("autorun"), ye(e.debugName, {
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
    t === void 0 && (t = ""), this._isIncluded(e) && console.log(...this.textToConsoleArgs([wt("transaction"), ye(t, {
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
function D0(e) {
  const t = new Array(),
    r = [];
  let n = "";
  function s(a) {
    if ("length" in a) for (const l of a) l && s(l);else "text" in a ? (n += `%c${a.text}`, t.push(a.style), a.data && r.push(...a.data)) : "data" in a && r.push(...a.data);
  }
  s(e);
  const o = [n, ...t];
  return o.push(...r), o;
}
function bt(e) {
  return ye(e, {
    color: "black"
  });
}
function wt(e) {
  return ye(x0(`${e}: `, 10), {
    color: "black",
    bold: !0
  });
}
function ye(e, t = {
  color: "black"
}) {
  function r(s) {
    return Object.entries(s).reduce((o, [a, l]) => `${o}${a}:${l};`, "");
  }
  const n = {
    color: t.color
  };
  return t.strikeThrough && (n["text-decoration"] = "line-through"), t.bold && (n["font-weight"] = "bold"), {
    text: e,
    style: r(n)
  };
}
function Ve(e, t) {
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
      return e === null ? "null" : Array.isArray(e) ? R0(e, t) : L0(e, t);
    case "symbol":
      return e.toString();
    case "function":
      return `[[Function${e.name ? " " + e.name : ""}]]`;
    default:
      return "" + e;
  }
}
function R0(e, t) {
  let r = "[ ",
    n = !0;
  for (const s of e) {
    if (n || (r += ", "), r.length - 5 > t) {
      r += "...";
      break;
    }
    n = !1, r += `${Ve(s, t - r.length)}`;
  }
  return r += " ]", r;
}
function L0(e, t) {
  if (typeof e.toString == "function" && e.toString !== Object.prototype.toString) {
    const o = e.toString();
    return o.length <= t ? o : o.substring(0, t - 3) + "...";
  }
  const r = Cn(e);
  let n = r ? r + "(" : "{ ",
    s = !0;
  for (const [o, a] of Object.entries(e)) {
    if (s || (n += ", "), n.length - 5 > t) {
      n += "...";
      break;
    }
    s = !1, n += `${o}: ${Ve(a, t - n.length)}`;
  }
  return n += r ? ")" : " }", n;
}
function N0(e, t) {
  let r = "";
  for (let n = 1; n <= t; n++) r += e;
  return r;
}
function x0(e, t) {
  for (; e.length < t;) e += " ";
  return e;
}
var M0 = class R1 {
  constructor(t, r) {
    this._channelFactory = t, this._getHandler = r, this._channel = this._channelFactory({
      handleNotification: o => {
        const a = o,
          l = this._getHandler().notifications[a[0]];
        if (!l) throw new Error(`Unknown notification "${a[0]}"!`);
        l(...a[1]);
      },
      handleRequest: o => {
        const a = o;
        try {
          return {
            type: "result",
            value: this._getHandler().requests[a[0]](...a[1])
          };
        } catch (l) {
          return {
            type: "error",
            value: l
          };
        }
      }
    });
    const n = new Proxy({}, {
        get: (o, a) => {
          if (a !== "then") return async (...l) => {
            const c = await this._channel.sendRequest([a, l]);
            if (c.type === "error") throw c.value;
            return c.value;
          };
        }
      }),
      s = new Proxy({}, {
        get: (o, a) => {
          if (a !== "then") return (...l) => {
            this._channel.sendNotification([a, l]);
          };
        }
      });
    this.api = {
      notifications: s,
      requests: n
    };
  }
  static createHost(t, r) {
    return new R1(t, r);
  }
  static createClient(t, r) {
    return new R1(t, r);
  }
};
function P0(e, t) {
  const r = globalThis;
  let n = [],
    s;
  const {
    channel: o,
    handler: a
  } = U0({
    sendNotification: c => {
      s ? s.sendNotification(c) : n.push(c);
    }
  });
  let l;
  return (r.$$debugValueEditor_debugChannels ?? (r.$$debugValueEditor_debugChannels = {}))[e] = c => {
    l = t(), s = c;
    for (const d of n) c.sendNotification(d);
    return n = [], a;
  }, M0.createClient(o, () => {
    if (!l) throw new Error("Not supported");
    return l;
  });
}
function U0(e) {
  let t;
  return {
    channel: n => (t = n, {
      sendNotification: s => {
        e.sendNotification(s);
      },
      sendRequest: s => {
        throw new Error("not supported");
      }
    }),
    handler: {
      handleRequest: n => n.type === "notification" ? t?.handleNotification(n.data) : t?.handleRequest(n.data)
    }
  };
}
function xn(e, t) {
  const r = e.split(`
`);
  let n = -1;
  for (const s of r.slice(1)) {
    if (n++, t && t.test(s)) continue;
    const o = F0(s);
    if (o) return o;
  }
}
function F0(e) {
  const t = e.match(/\((.*):(\d+):(\d+)\)/);
  if (t) return {
    fileName: t[1],
    line: parseInt(t[2]),
    column: parseInt(t[3]),
    id: e
  };
  const r = e.match(/at ([^\(\)]*):(\d+):(\d+)/);
  if (r) return {
    fileName: r[1],
    line: parseInt(r[2]),
    column: parseInt(r[3]),
    id: e
  };
}
var V0 = class {
  constructor() {
    this._timeout = void 0;
  }
  throttle(e, t) {
    this._timeout === void 0 && (this._timeout = setTimeout(() => {
      this._timeout = void 0, e();
    }, t));
  }
  dispose() {
    this._timeout !== void 0 && clearTimeout(this._timeout);
  }
};
function Mn(e, t) {
  for (const r in t) e[r] && typeof e[r] == "object" && t[r] && typeof t[r] == "object" ? Mn(e[r], t[r]) : e[r] = t[r];
}
function Pn(e, t) {
  for (const r in t) t[r] === null ? delete e[r] : e[r] && typeof e[r] == "object" && t[r] && typeof t[r] == "object" ? Pn(e[r], t[r]) : e[r] = t[r];
}
var Un = class zt {
  constructor() {
    this._declarationId = 0, this._instanceId = 0, this._declarations = new Map(), this._instanceInfos = new WeakMap(), this._aliveInstances = new Map(), this._activeTransactions = new Set(), this._channel = P0("observableDevTools", () => ({
      notifications: {
        setDeclarationIdFilter: t => {},
        logObservableValue: t => {
          console.log("logObservableValue", t);
        },
        flushUpdates: () => {
          this._flushUpdates();
        },
        resetUpdates: () => {
          this._pendingChanges = null, this._channel.api.notifications.handleChange(this._fullState, !0);
        }
      },
      requests: {
        getDeclarations: () => {
          const t = {};
          for (const r of this._declarations.values()) t[r.id] = r;
          return {
            decls: t
          };
        },
        getSummarizedInstances: () => null,
        getObservableValueInfo: t => ({
          observers: [...this._aliveInstances.get(t).debugGetObservers()].map(n => this._formatObserver(n)).filter(Lt)
        }),
        getDerivedInfo: t => {
          const r = this._aliveInstances.get(t);
          return {
            dependencies: [...r.debugGetState().dependencies].map(n => this._formatObservable(n)).filter(Lt),
            observers: [...r.debugGetObservers()].map(n => this._formatObserver(n)).filter(Lt)
          };
        },
        getAutorunInfo: t => ({
          dependencies: [...this._aliveInstances.get(t).debugGetState().dependencies].map(n => this._formatObservable(n)).filter(Lt)
        }),
        getTransactionState: () => this.getTransactionState(),
        setValue: (t, r) => {
          const n = this._aliveInstances.get(t);
          if (n instanceof ve) n.debugSetValue(r);else if (n instanceof f1) n.debugSetValue(r);else if (n instanceof et) n.debugSetValue(r);else throw new Be("Observable is not supported");
          const s = [...n.debugGetObservers()];
          for (const o of s) o.beginUpdate(n);
          for (const o of s) o.handleChange(n, void 0);
          for (const o of s) o.endUpdate(n);
        },
        getValue: t => {
          const r = this._aliveInstances.get(t);
          if (r instanceof ve) return Ve(r.debugGetState().value, 200);
          if (r instanceof f1) return Ve(r.debugGetState().value, 200);
        }
      }
    })), this._pendingChanges = null, this._changeThrottler = new V0(), this._fullState = {}, this._flushUpdates = () => {
      this._pendingChanges !== null && (this._channel.api.notifications.handleChange(this._pendingChanges, !1), this._pendingChanges = null);
    };
  }
  static getInstance() {
    return zt._instance === void 0 && (zt._instance = new zt()), zt._instance;
  }
  getTransactionState() {
    const t = [],
      r = [...this._activeTransactions];
    if (r.length === 0) return;
    const n = r.flatMap(o => o.debugGetUpdatingObservers() ?? []).map(o => o.observer),
      s = new Set();
    for (; n.length > 0;) {
      const o = n.shift();
      if (s.has(o)) continue;
      s.add(o);
      const a = this._getInfo(o, l => {
        s.has(l) || n.push(l);
      });
      a && t.push(a);
    }
    return {
      names: r.map(o => o.getDebugName() ?? "tx"),
      affected: t
    };
  }
  _getObservableInfo(t) {
    const r = this._instanceInfos.get(t);
    if (!r) {
      Re(new Be("No info found"));
      return;
    }
    return r;
  }
  _getAutorunInfo(t) {
    const r = this._instanceInfos.get(t);
    if (!r) {
      Re(new Be("No info found"));
      return;
    }
    return r;
  }
  _getInfo(t, r) {
    if (t instanceof ve) {
      const n = [...t.debugGetObservers()];
      for (const c of n) r(c);
      const s = this._getObservableInfo(t);
      if (!s) return;
      const o = t.debugGetState(),
        a = {
          name: t.debugName,
          instanceId: s.instanceId,
          updateCount: o.updateCount
        },
        l = [...s.changedObservables].map(c => this._instanceInfos.get(c)?.instanceId).filter(Lt);
      if (o.isComputing) return {
        ...a,
        type: "observable/derived",
        state: "updating",
        changedDependencies: l,
        initialComputation: !1
      };
      switch (o.state) {
        case 0:
          return {
            ...a,
            type: "observable/derived",
            state: "noValue"
          };
        case 3:
          return {
            ...a,
            type: "observable/derived",
            state: "upToDate"
          };
        case 2:
          return {
            ...a,
            type: "observable/derived",
            state: "stale",
            changedDependencies: l
          };
        case 1:
          return {
            ...a,
            type: "observable/derived",
            state: "possiblyStale"
          };
      }
    } else if (t instanceof p1) {
      const n = this._getAutorunInfo(t);
      if (!n) return;
      const s = {
          name: t.debugName,
          instanceId: n.instanceId,
          updateCount: n.updateCount
        },
        o = [...n.changedObservables].map(a => this._instanceInfos.get(a).instanceId);
      if (t.debugGetState().isRunning) return {
        ...s,
        type: "autorun",
        state: "updating",
        changedDependencies: o
      };
      switch (t.debugGetState().state) {
        case 3:
          return {
            ...s,
            type: "autorun",
            state: "upToDate"
          };
        case 2:
          return {
            ...s,
            type: "autorun",
            state: "stale",
            changedDependencies: o
          };
        case 1:
          return {
            ...s,
            type: "autorun",
            state: "possiblyStale"
          };
      }
    }
  }
  _formatObservable(t) {
    const r = this._getObservableInfo(t);
    if (r) return {
      name: t.debugName,
      instanceId: r.instanceId
    };
  }
  _formatObserver(t) {
    if (t instanceof ve) return {
      name: t.toString(),
      instanceId: this._getObservableInfo(t)?.instanceId
    };
    const r = this._getAutorunInfo(t);
    if (r) return {
      name: t.toString(),
      instanceId: r.instanceId
    };
  }
  _handleChange(t) {
    Pn(this._fullState, t), this._pendingChanges === null ? this._pendingChanges = t : Mn(this._pendingChanges, t), this._changeThrottler.throttle(this._flushUpdates, 10);
  }
  _getDeclarationId(t) {
    let r = !0,
      n;
    const s = Error;
    for (;;) {
      const a = s.stackTraceLimit;
      s.stackTraceLimit = r ? 6 : 20;
      const l = new Error().stack;
      s.stackTraceLimit = a;
      let c = xn(l, /[/\\]observableInternal[/\\]|\.observe|[/\\]util(s)?\./);
      if (!r && !c && (c = xn(l, /[/\\]observableInternal[/\\]|\.observe/)), c) {
        n = c;
        break;
      }
      if (!r) {
        console.error("Could not find location for declaration", new Error().stack), n = {
          fileName: "unknown",
          line: 0,
          column: 0,
          id: "unknown"
        };
        break;
      }
      r = !1;
    }
    let o = this._declarations.get(n.id);
    return o === void 0 && (o = {
      id: this._declarationId++,
      type: t,
      url: n.fileName,
      line: n.line,
      column: n.column
    }, this._declarations.set(n.id, o), this._handleChange({
      decls: {
        [o.id]: o
      }
    })), o.id;
  }
  handleObservableCreated(t) {
    const n = {
      declarationId: this._getDeclarationId("observable/value"),
      instanceId: this._instanceId++,
      listenerCount: 0,
      lastValue: void 0,
      updateCount: 0,
      changedObservables: new Set()
    };
    this._instanceInfos.set(t, n);
  }
  handleOnListenerCountChanged(t, r) {
    const n = this._getObservableInfo(t);
    if (n) {
      if (n.listenerCount === 0 && r > 0) {
        const s = t instanceof ve ? "observable/derived" : "observable/value";
        this._aliveInstances.set(n.instanceId, t), this._handleChange({
          instances: {
            [n.instanceId]: {
              instanceId: n.instanceId,
              declarationId: n.declarationId,
              formattedValue: n.lastValue,
              type: s,
              name: t.debugName
            }
          }
        });
      } else n.listenerCount > 0 && r === 0 && (this._handleChange({
        instances: {
          [n.instanceId]: null
        }
      }), this._aliveInstances.delete(n.instanceId));
      n.listenerCount = r;
    }
  }
  handleObservableUpdated(t, r) {
    if (t instanceof ve) {
      this._handleDerivedRecomputed(t, r);
      return;
    }
    const n = this._getObservableInfo(t);
    n && r.didChange && (n.lastValue = Ve(r.newValue, 30), n.listenerCount > 0 && this._handleChange({
      instances: {
        [n.instanceId]: {
          formattedValue: n.lastValue
        }
      }
    }));
  }
  handleAutorunCreated(t) {
    const n = {
      declarationId: this._getDeclarationId("autorun"),
      instanceId: this._instanceId++,
      updateCount: 0,
      changedObservables: new Set()
    };
    this._instanceInfos.set(t, n), this._aliveInstances.set(n.instanceId, t), n && this._handleChange({
      instances: {
        [n.instanceId]: {
          instanceId: n.instanceId,
          declarationId: n.declarationId,
          runCount: 0,
          type: "autorun",
          name: t.debugName
        }
      }
    });
  }
  handleAutorunDisposed(t) {
    const r = this._getAutorunInfo(t);
    r && (this._handleChange({
      instances: {
        [r.instanceId]: null
      }
    }), this._instanceInfos.delete(t), this._aliveInstances.delete(r.instanceId));
  }
  handleAutorunDependencyChanged(t, r, n) {
    const s = this._getAutorunInfo(t);
    s && s.changedObservables.add(r);
  }
  handleAutorunStarted(t) {}
  handleAutorunFinished(t) {
    const r = this._getAutorunInfo(t);
    r && (r.changedObservables.clear(), r.updateCount++, this._handleChange({
      instances: {
        [r.instanceId]: {
          runCount: r.updateCount
        }
      }
    }));
  }
  handleDerivedDependencyChanged(t, r, n) {
    const s = this._getObservableInfo(t);
    s && s.changedObservables.add(r);
  }
  _handleDerivedRecomputed(t, r) {
    const n = this._getObservableInfo(t);
    if (!n) return;
    const s = Ve(r.newValue, 30);
    n.updateCount++, n.changedObservables.clear(), n.lastValue = s, n.listenerCount > 0 && this._handleChange({
      instances: {
        [n.instanceId]: {
          formattedValue: s,
          recomputationCount: n.updateCount
        }
      }
    });
  }
  handleDerivedCleared(t) {
    const r = this._getObservableInfo(t);
    r && (r.lastValue = void 0, r.changedObservables.clear(), r.listenerCount > 0 && this._handleChange({
      instances: {
        [r.instanceId]: {
          formattedValue: void 0
        }
      }
    }));
  }
  handleBeginTransaction(t) {
    this._activeTransactions.add(t);
  }
  handleEndTransaction(t) {
    this._activeTransactions.delete(t);
  }
};
Un._instance = void 0;
var B0 = Un;
y0(I0);
var K0 = !1;
K0 && c1(new Nn()), Gr && Gr.VSCODE_DEV_DEBUG && c1(B0.getInstance());
var Fn;
(e => {
  function t(s = void 0) {
    return (o, a, l) => {
      const c = a.class;
      delete a.class;
      const d = a.ref;
      delete a.ref;
      const f = a.obsRef;
      return delete a.obsRef, new H0(o, d, f, s, c, a, l);
    };
  }
  function r(s, o = void 0) {
    const a = t(o);
    return (l, c) => a(s, l, c);
  }
  e.div = r("div"), e.elem = t(void 0), e.svg = r("svg", "http://www.w3.org/2000/svg"), e.svgElem = t("http://www.w3.org/2000/svg");
  function n() {
    let s;
    const o = function (a) {
      s = a;
    };
    return Object.defineProperty(o, "element", {
      get() {
        if (!s) throw new Be("Make sure the ref is set before accessing the element. Maybe wrong initialization order?");
        return s;
      }
    }), o;
  }
  e.ref = n;
})(Fn || (Fn = {}));
var $0 = class ms {
  constructor(t, r, n, s, o, a, l) {
    this._deriveds = [], this._element = s ? document.createElementNS(s, t) : document.createElement(t), r && r(this._element), n && this._deriveds.push(S0((d, f) => {
      n(this), f.add({
        dispose: () => {
          n(null);
        }
      });
    })), o && ($n(o) ? this._deriveds.push(gr(this, d => {
      Vn(this._element, Kn(o, d));
    })) : Vn(this._element, Kn(o, void 0)));
    for (const [d, f] of Object.entries(a)) if (d === "style") for (const [h, p] of Object.entries(f)) {
      const y = g1(h);
      tt(p) ? this._deriveds.push(m1({
        owner: this,
        debugName: () => `set.style.${y}`
      }, O => {
        this._element.style.setProperty(y, Wn(p.read(O)));
      })) : this._element.style.setProperty(y, Wn(p));
    } else d === "tabIndex" ? tt(f) ? this._deriveds.push(gr(this, h => {
      this._element.tabIndex = f.read(h);
    })) : this._element.tabIndex = f : d.startsWith("on") ? this._element[d] = f : tt(f) ? this._deriveds.push(m1({
      owner: this,
      debugName: () => `set.${d}`
    }, h => {
      zn(this._element, d, f.read(h));
    })) : zn(this._element, d, f);
    if (l) {
      let d = function (h, p) {
        return tt(p) ? d(h, p.read(h)) : Array.isArray(p) ? p.flatMap(y => d(h, y)) : p instanceof ms ? (h && p.readEffect(h), [p._element]) : p ? [p] : [];
      };
      var c = d;
      const f = gr(this, h => {
        this._element.replaceChildren(...d(h, l));
      });
      this._deriveds.push(f), Hn(l) || f.get();
    }
  }
  readEffect(t) {
    for (const r of this._deriveds) r.read(t);
  }
  keepUpdated(t) {
    return gr(r => {
      this.readEffect(r);
    }).recomputeInitiallyAndOnChange(t), this;
  }
  toDisposableLiveElement() {
    const t = new ce();
    return this.keepUpdated(t), new W0(this._element, t);
  }
};
function Vn(e, t) {
  Q0(e) ? e.setAttribute("class", t) : e.className = t;
}
function Bn(e, t, r) {
  if (tt(e)) {
    r(e.read(t));
    return;
  }
  if (Array.isArray(e)) {
    for (const n of e) Bn(n, t, r);
    return;
  }
  r(e);
}
function Kn(e, t) {
  let r = "";
  return Bn(e, t, n => {
    n && (r.length === 0 ? r = n : r += " " + n);
  }), r;
}
function $n(e) {
  return tt(e) ? !0 : Array.isArray(e) ? e.some(t => $n(t)) : !1;
}
function Wn(e) {
  return typeof e == "number" ? e + "px" : e;
}
function Hn(e) {
  return tt(e) ? !0 : Array.isArray(e) ? e.some(t => Hn(t)) : !1;
}