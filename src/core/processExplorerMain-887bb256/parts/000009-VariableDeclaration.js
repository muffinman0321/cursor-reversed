var No = class {
  constructor(e, t, i, s) {
    this._debugNameData = e, this._runFn = t, this.createChangeSummary = i, this._handleChange = s, this._state = 2, this._updateCount = 0, this._disposed = !1, this._dependencies = new Set(), this._dependenciesToBeRemoved = new Set(), this._isRunning = !1, this._changeSummary = this.createChangeSummary?.(), Ee()?.handleAutorunCreated(this), this._run(), si(this);
  }
  get debugName() {
    return this._debugNameData.getDebugName(this) ?? "(anonymous)";
  }
  dispose() {
    if (!this._disposed) {
      this._disposed = !0;
      for (const e of this._dependencies) e.removeObserver(this);
      this._dependencies.clear(), Ee()?.handleAutorunDisposed(this), Ut(this);
    }
  }
  _run() {
    const e = this._dependenciesToBeRemoved;
    this._dependenciesToBeRemoved = this._dependencies, this._dependencies = e, this._state = 3;
    try {
      if (!this._disposed) {
        Ee()?.handleAutorunStarted(this);
        const t = this._changeSummary;
        try {
          this._changeSummary = this.createChangeSummary?.(), this._isRunning = !0, this._runFn(this, t);
        } catch (i) {
          gn(i);
        } finally {
          this._isRunning = !1;
        }
      }
    } finally {
      this._disposed || Ee()?.handleAutorunFinished(this);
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
    $l(() => this._updateCount >= 0);
  }
  handlePossibleChange(e) {
    this._state === 3 && this._isDependency(e) && (this._state = 1);
  }
  handleChange(e, t) {
    if (this._isDependency(e)) {
      Ee()?.handleAutorunDependencyChanged(this, e, t);
      try {
        (this._handleChange ? this._handleChange({
          changedObservable: e,
          change: t,
          didChange: s => s === e
        }, this._changeSummary) : !0) && (this._state = 2);
      } catch (i) {
        gn(i);
      }
    }
  }
  _isDependency(e) {
    return this._dependencies.has(e) && !this._dependenciesToBeRemoved.has(e);
  }
  readObservable(e) {
    if (!this._isRunning) throw new st("The reader object cannot be used outside its compute function!");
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
  e.Observer = No;
})($n || ($n = {}));
function zn(e, t) {
  return t !== void 0 ? new at(new Wt(e, void 0, t), t, void 0, void 0, void 0, Yi) : new at(new Wt(void 0, void 0, e), e, void 0, void 0, void 0, Yi);
}
function Io(e, t) {
  return new at(new Wt(e.owner, e.debugName, e.debugReferenceFn), t, void 0, void 0, e.onLastObserverRemoved, e.equalsFn ?? Yi);
}
m0(Io);
function b0(e, t) {
  let i, s;
  t === void 0 ? (i = e, s = void 0) : (s = e, i = t);
  let n = new q();
  return new at(new Wt(s, void 0, i), r => (n.isDisposed ? n = new q() : n.clear(), i(r, n)), void 0, void 0, () => n.dispose(), Yi);
}
var at = class extends Ao {
  constructor(e, t, i, s, n = void 0, r) {
    super(), this._debugNameData = e, this._computeFn = t, this.createChangeSummary = i, this._handleChange = s, this._handleLastObserverRemoved = n, this._equalityComparator = r, this._state = 0, this._value = void 0, this._updateCount = 0, this._dependencies = new Set(), this._dependenciesToBeRemoved = new Set(), this._changeSummary = void 0, this._isUpdating = !1, this._isComputing = !1, this._removedObserverToCallEndUpdateOn = null, this._isReaderValid = !1, this._changeSummary = this.createChangeSummary?.();
  }
  get debugName() {
    return this._debugNameData.getDebugName(this) ?? "(anonymous)";
  }
  onLastObserverRemoved() {
    this._state = 0, this._value = void 0, Ee()?.handleDerivedCleared(this);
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
      i = this._value;
    this._state = 3;
    let s = !1;
    this._isComputing = !0;
    try {
      const n = this._changeSummary;
      this._changeSummary = this.createChangeSummary?.();
      try {
        this._isReaderValid = !0, this._value = this._computeFn(this, n);
      } finally {
        this._isReaderValid = !1;
        for (const r of this._dependenciesToBeRemoved) r.removeObserver(this);
        this._dependenciesToBeRemoved.clear();
      }
      s = t && !this._equalityComparator(i, this._value), Ee()?.handleObservableUpdated(this, {
        oldValue: i,
        newValue: this._value,
        change: void 0,
        didChange: s,
        hadValue: t
      });
    } catch (n) {
      gn(n);
    }
    if (this._isComputing = !1, s) for (const n of this._observers) n.handleChange(this, void 0);
  }
  toString() {
    return `LazyDerived<${this.debugName}>`;
  }
  beginUpdate(e) {
    if (this._isUpdating) throw new st("Cyclic deriveds are not supported yet!");
    this._updateCount++, this._isUpdating = !0;
    try {
      const t = this._updateCount === 1;
      if (this._state === 3 && (this._state = 1, !t)) for (const i of this._observers) i.handlePossibleChange(this);
      if (t) for (const i of this._observers) i.beginUpdate(this);
    } finally {
      this._isUpdating = !1;
    }
  }
  endUpdate(e) {
    if (this._updateCount--, this._updateCount === 0) {
      const t = [...this._observers];
      for (const i of t) i.endUpdate(this);
      if (this._removedObserverToCallEndUpdateOn) {
        const i = [...this._removedObserverToCallEndUpdateOn];
        this._removedObserverToCallEndUpdateOn = null;
        for (const s of i) s.endUpdate(this);
      }
    }
    $l(() => this._updateCount >= 0);
  }
  handlePossibleChange(e) {
    if (this._state === 3 && this._dependencies.has(e) && !this._dependenciesToBeRemoved.has(e)) {
      this._state = 1;
      for (const t of this._observers) t.handlePossibleChange(this);
    }
  }
  handleChange(e, t) {
    if (this._dependencies.has(e) && !this._dependenciesToBeRemoved.has(e)) {
      Ee()?.handleDerivedDependencyChanged(this, e, t);
      let i = !1;
      try {
        i = this._handleChange ? this._handleChange({
          changedObservable: e,
          change: t,
          didChange: n => n === e
        }, this._changeSummary) : !0;
      } catch (n) {
        gn(n);
      }
      const s = this._state === 3;
      if (i && (this._state === 1 || s) && (this._state = 2, s)) for (const n of this._observers) n.handlePossibleChange(this);
    }
  }
  readObservable(e) {
    if (!this._isReaderValid) throw new st("The reader object cannot be used outside its compute function!");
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
function y0() {
  const e = new De();
  return Ut(e), e;
}
function ph(e) {
  return new w0(e);
}
var w0 = class extends ch {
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
};
function gh(...e) {
  let t, i, s;
  return e.length === 3 ? [t, i, s] = e : [i, s] = e, new ui(new Wt(t, void 0, s), i, s, () => ui.globalTransaction, Yi);
}
var ui = class extends Ao {
  constructor(e, t, i, s, n) {
    super(), this._debugNameData = e, this.event = t, this._getValue = i, this._getTransaction = s, this._equalityComparator = n, this._hasValue = !1, this._subscription = y0(), this.handleEvent = r => {
      const o = this._getValue(r),
        a = this._value,
        c = this._hasValue,
        h = !c || !this._equalityComparator(a, o);
      let d = !1;
      h && (this._value = o, this._hasValue = !0, c && (d = !0, v0(this._getTransaction(), u => {
        Ee()?.handleObservableUpdated(this, {
          oldValue: a,
          newValue: o,
          change: void 0,
          didChange: h,
          hadValue: c
        });
        for (const f of this._observers) u.updateObserver(f, this), f.handleChange(this, void 0);
      }, () => {
        const u = this.getDebugName();
        return "Event fired" + (u ? `: ${u}` : "");
      }))), d || Ee()?.handleObservableUpdated(this, {
        oldValue: a,
        newValue: o,
        change: void 0,
        didChange: h,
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
  e.Observer = ui;
  function t(i, s) {
    let n = !1;
    ui.globalTransaction === void 0 && (ui.globalTransaction = i, n = !0);
    try {
      s();
    } finally {
      n && (ui.globalTransaction = void 0);
    }
  }
  e.batchEventsGlobally = t;
})(gh || (gh = {}));
function _0(e) {
  const t = new mh(!1, void 0);
  return e.addObserver(t), re(() => {
    e.removeObserver(t);
  });
}
g0(_0);
function S0(e, t) {
  const i = new mh(!0, t);
  e.addObserver(i);
  try {
    i.beginUpdate(e);
  } finally {
    i.endUpdate(e);
  }
  return re(() => {
    e.removeObserver(i);
  });
}
p0(S0);
var mh = class {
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
  Wn;
function C0(e) {
  Wn || (Wn = new vh(), Eo(Wn)), Wn.addFilteredObj(e);
}
var vh = class {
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
    return D0([ji(T0("|  ", this.indentation)), e]);
  }
  formatInfo(e) {
    return e.hadValue ? e.didChange ? [ji(" "), lt(Rt(e.oldValue, 70), {
      color: "red",
      strikeThrough: !0
    }), ji(" "), lt(Rt(e.newValue, 60), {
      color: "green"
    })] : [ji(" (unchanged)")] : [ji(" "), lt(Rt(e.newValue, 60), {
      color: "green"
    }), ji(" (initial)")];
  }
  handleObservableCreated(e) {
    if (e instanceof at) {
      const t = e;
      if (this.changedObservablesSets.set(t, new Set()), !1) {
        const s = [];
        t.__debugUpdating = s;
        const n = t.beginUpdate;
        t.beginUpdate = o => (s.push(o), n.apply(t, [o]));
        const r = t.endUpdate;
        t.endUpdate = o => {
          const a = s.indexOf(o);
          return a === -1 && console.error("endUpdate called without beginUpdate", t.debugName, o.debugName), s.splice(a, 1), r.apply(t, [o]);
        };
      }
    }
  }
  handleOnListenerCountChanged(e, t) {}
  handleObservableUpdated(e, t) {
    if (this._isIncluded(e)) {
      if (e instanceof at) {
        this._handleDerivedRecomputed(e, t);
        return;
      }
      console.log(...this.textToConsoleArgs([Xi("observable value changed"), lt(e.debugName, {
        color: "BlueViolet"
      }), ...this.formatInfo(t)]));
    }
  }
  formatChanges(e) {
    if (e.size !== 0) return lt(" (changed deps: " + [...e].map(t => t.debugName).join(", ") + ")", {
      color: "gray"
    });
  }
  handleDerivedDependencyChanged(e, t, i) {
    this._isIncluded(e) && this.changedObservablesSets.get(e)?.add(t);
  }
  _handleDerivedRecomputed(e, t) {
    if (!this._isIncluded(e)) return;
    const i = this.changedObservablesSets.get(e);
    i && (console.log(...this.textToConsoleArgs([Xi("derived recomputed"), lt(e.debugName, {
      color: "BlueViolet"
    }), ...this.formatInfo(t), this.formatChanges(i), {
      data: [{
        fn: e._debugNameData.referenceFn ?? e._computeFn
      }]
    }])), i.clear());
  }
  handleDerivedCleared(e) {
    this._isIncluded(e) && console.log(...this.textToConsoleArgs([Xi("derived cleared"), lt(e.debugName, {
      color: "BlueViolet"
    })]));
  }
  handleFromEventObservableTriggered(e, t) {
    this._isIncluded(e) && console.log(...this.textToConsoleArgs([Xi("observable from event triggered"), lt(e.debugName, {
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
  handleAutorunDependencyChanged(e, t, i) {
    this._isIncluded(e) && this.changedObservablesSets.get(e).add(t);
  }
  handleAutorunStarted(e) {
    const t = this.changedObservablesSets.get(e);
    t && (this._isIncluded(e) && console.log(...this.textToConsoleArgs([Xi("autorun"), lt(e.debugName, {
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
    t === void 0 && (t = ""), this._isIncluded(e) && console.log(...this.textToConsoleArgs([Xi("transaction"), lt(t, {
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
    i = [];
  let s = "";
  function n(o) {
    if ("length" in o) for (const a of o) a && n(a);else "text" in o ? (s += `%c${o.text}`, t.push(o.style), o.data && i.push(...o.data)) : "data" in o && i.push(...o.data);
  }
  n(e);
  const r = [s, ...t];
  return r.push(...i), r;
}
function ji(e) {
  return lt(e, {
    color: "black"
  });
}
function Xi(e) {
  return lt(A0(`${e}: `, 10), {
    color: "black",
    bold: !0
  });
}
function lt(e, t = {
  color: "black"
}) {
  function i(n) {
    return Object.entries(n).reduce((r, [o, a]) => `${r}${o}:${a};`, "");
  }
  const s = {
    color: t.color
  };
  return t.strikeThrough && (s["text-decoration"] = "line-through"), t.bold && (s["font-weight"] = "bold"), {
    text: e,
    style: i(s)
  };
}
function Rt(e, t) {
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
      return e === null ? "null" : Array.isArray(e) ? E0(e, t) : k0(e, t);
    case "symbol":
      return e.toString();
    case "function":
      return `[[Function${e.name ? " " + e.name : ""}]]`;
    default:
      return "" + e;
  }
}
function E0(e, t) {
  let i = "[ ",
    s = !0;
  for (const n of e) {
    if (s || (i += ", "), i.length - 5 > t) {
      i += "...";
      break;
    }
    s = !1, i += `${Rt(n, t - i.length)}`;
  }
  return i += " ]", i;
}
function k0(e, t) {
  if (typeof e.toString == "function" && e.toString !== Object.prototype.toString) {
    const r = e.toString();
    return r.length <= t ? r : r.substring(0, t - 3) + "...";
  }
  const i = rh(e);
  let s = i ? i + "(" : "{ ",
    n = !0;
  for (const [r, o] of Object.entries(e)) {
    if (n || (s += ", "), s.length - 5 > t) {
      s += "...";
      break;
    }
    n = !1, s += `${r}: ${Rt(o, t - s.length)}`;
  }
  return s += i ? ")" : " }", s;
}
function T0(e, t) {
  let i = "";
  for (let s = 1; s <= t; s++) i += e;
  return i;
}
function A0(e, t) {
  for (; e.length < t;) e += " ";
  return e;
}
var x0 = class qa {
  constructor(t, i) {
    this._channelFactory = t, this._getHandler = i, this._channel = this._channelFactory({
      handleNotification: r => {
        const o = r,
          a = this._getHandler().notifications[o[0]];
        if (!a) throw new Error(`Unknown notification "${o[0]}"!`);
        a(...o[1]);
      },
      handleRequest: r => {
        const o = r;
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
    const s = new Proxy({}, {
        get: (r, o) => {
          if (o !== "then") return async (...a) => {
            const c = await this._channel.sendRequest([o, a]);
            if (c.type === "error") throw c.value;
            return c.value;
          };
        }
      }),
      n = new Proxy({}, {
        get: (r, o) => {
          if (o !== "then") return (...a) => {
            this._channel.sendNotification([o, a]);
          };
        }
      });
    this.api = {
      notifications: n,
      requests: s
    };
  }
  static createHost(t, i) {
    return new qa(t, i);
  }
  static createClient(t, i) {
    return new qa(t, i);
  }
};
function N0(e, t) {
  const i = globalThis;
  let s = [],
    n;
  const {
    channel: r,
    handler: o
  } = I0({
    sendNotification: c => {
      n ? n.sendNotification(c) : s.push(c);
    }
  });
  let a;
  return (i.$$debugValueEditor_debugChannels ?? (i.$$debugValueEditor_debugChannels = {}))[e] = c => {
    a = t(), n = c;
    for (const h of s) c.sendNotification(h);
    return s = [], o;
  }, x0.createClient(r, () => {
    if (!a) throw new Error("Not supported");
    return a;
  });
}
function I0(e) {
  let t;
  return {
    channel: s => (t = s, {
      sendNotification: n => {
        e.sendNotification(n);
      },
      sendRequest: n => {
        throw new Error("not supported");
      }
    }),
    handler: {
      handleRequest: s => s.type === "notification" ? t?.handleNotification(s.data) : t?.handleRequest(s.data)
    }
  };
}
function bh(e, t) {
  const i = e.split(`
`);
  let s = -1;
  for (const n of i.slice(1)) {
    if (s++, t && t.test(n)) continue;
    const r = L0(n);
    if (r) return r;
  }
}
function L0(e) {
  const t = e.match(/\((.*):(\d+):(\d+)\)/);
  if (t) return {
    fileName: t[1],
    line: parseInt(t[2]),
    column: parseInt(t[3]),
    id: e
  };
  const i = e.match(/at ([^\(\)]*):(\d+):(\d+)/);
  if (i) return {
    fileName: i[1],
    line: parseInt(i[2]),
    column: parseInt(i[3]),
    id: e
  };
}
var R0 = class {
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
function yh(e, t) {
  for (const i in t) e[i] && typeof e[i] == "object" && t[i] && typeof t[i] == "object" ? yh(e[i], t[i]) : e[i] = t[i];
}
function wh(e, t) {
  for (const i in t) t[i] === null ? delete e[i] : e[i] && typeof e[i] == "object" && t[i] && typeof t[i] == "object" ? wh(e[i], t[i]) : e[i] = t[i];
}
var _h = class rn {
  constructor() {
    this._declarationId = 0, this._instanceId = 0, this._declarations = new Map(), this._instanceInfos = new WeakMap(), this._aliveInstances = new Map(), this._activeTransactions = new Set(), this._channel = N0("observableDevTools", () => ({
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
          for (const i of this._declarations.values()) t[i.id] = i;
          return {
            decls: t
          };
        },
        getSummarizedInstances: () => null,
        getObservableValueInfo: t => ({
          observers: [...this._aliveInstances.get(t).debugGetObservers()].map(s => this._formatObserver(s)).filter(ys)
        }),
        getDerivedInfo: t => {
          const i = this._aliveInstances.get(t);
          return {
            dependencies: [...i.debugGetState().dependencies].map(s => this._formatObservable(s)).filter(ys),
            observers: [...i.debugGetObservers()].map(s => this._formatObserver(s)).filter(ys)
          };
        },
        getAutorunInfo: t => ({
          dependencies: [...this._aliveInstances.get(t).debugGetState().dependencies].map(s => this._formatObservable(s)).filter(ys)
        }),
        getTransactionState: () => this.getTransactionState(),
        setValue: (t, i) => {
          const s = this._aliveInstances.get(t);
          if (s instanceof at) s.debugSetValue(i);else if (s instanceof xo) s.debugSetValue(i);else if (s instanceof ui) s.debugSetValue(i);else throw new st("Observable is not supported");
          const n = [...s.debugGetObservers()];
          for (const r of n) r.beginUpdate(s);
          for (const r of n) r.handleChange(s, void 0);
          for (const r of n) r.endUpdate(s);
        },
        getValue: t => {
          const i = this._aliveInstances.get(t);
          if (i instanceof at) return Rt(i.debugGetState().value, 200);
          if (i instanceof xo) return Rt(i.debugGetState().value, 200);
        }
      }
    })), this._pendingChanges = null, this._changeThrottler = new R0(), this._fullState = {}, this._flushUpdates = () => {
      this._pendingChanges !== null && (this._channel.api.notifications.handleChange(this._pendingChanges, !1), this._pendingChanges = null);
    };
  }
  static getInstance() {
    return rn._instance === void 0 && (rn._instance = new rn()), rn._instance;
  }
  getTransactionState() {
    const t = [],
      i = [...this._activeTransactions];
    if (i.length === 0) return;
    const s = i.flatMap(r => r.debugGetUpdatingObservers() ?? []).map(r => r.observer),
      n = new Set();
    for (; s.length > 0;) {
      const r = s.shift();
      if (n.has(r)) continue;
      n.add(r);
      const o = this._getInfo(r, a => {
        n.has(a) || s.push(a);
      });
      o && t.push(o);
    }
    return {
      names: i.map(r => r.getDebugName() ?? "tx"),
      affected: t
    };
  }
  _getObservableInfo(t) {
    const i = this._instanceInfos.get(t);
    if (!i) {
      vt(new st("No info found"));
      return;
    }
    return i;
  }
  _getAutorunInfo(t) {
    const i = this._instanceInfos.get(t);
    if (!i) {
      vt(new st("No info found"));
      return;
    }
    return i;
  }
  _getInfo(t, i) {
    if (t instanceof at) {
      const s = [...t.debugGetObservers()];
      for (const c of s) i(c);
      const n = this._getObservableInfo(t);
      if (!n) return;
      const r = t.debugGetState(),
        o = {
          name: t.debugName,
          instanceId: n.instanceId,
          updateCount: r.updateCount
        },
        a = [...n.changedObservables].map(c => this._instanceInfos.get(c)?.instanceId).filter(ys);
      if (r.isComputing) return {
        ...o,
        type: "observable/derived",
        state: "updating",
        changedDependencies: a,
        initialComputation: !1
      };
      switch (r.state) {
        case 0:
          return {
            ...o,
            type: "observable/derived",
            state: "noValue"
          };
        case 3:
          return {
            ...o,
            type: "observable/derived",
            state: "upToDate"
          };
        case 2:
          return {
            ...o,
            type: "observable/derived",
            state: "stale",
            changedDependencies: a
          };
        case 1:
          return {
            ...o,
            type: "observable/derived",
            state: "possiblyStale"
          };
      }
    } else if (t instanceof No) {
      const s = this._getAutorunInfo(t);
      if (!s) return;
      const n = {
          name: t.debugName,
          instanceId: s.instanceId,
          updateCount: s.updateCount
        },
        r = [...s.changedObservables].map(o => this._instanceInfos.get(o).instanceId);
      if (t.debugGetState().isRunning) return {
        ...n,
        type: "autorun",
        state: "updating",
        changedDependencies: r
      };
      switch (t.debugGetState().state) {
        case 3:
          return {
            ...n,
            type: "autorun",
            state: "upToDate"
          };
        case 2:
          return {
            ...n,
            type: "autorun",
            state: "stale",
            changedDependencies: r
          };
        case 1:
          return {
            ...n,
            type: "autorun",
            state: "possiblyStale"
          };
      }
    }
  }
  _formatObservable(t) {
    const i = this._getObservableInfo(t);
    if (i) return {
      name: t.debugName,
      instanceId: i.instanceId
    };
  }
  _formatObserver(t) {
    if (t instanceof at) return {
      name: t.toString(),
      instanceId: this._getObservableInfo(t)?.instanceId
    };
    const i = this._getAutorunInfo(t);
    if (i) return {
      name: t.toString(),
      instanceId: i.instanceId
    };
  }
  _handleChange(t) {
    wh(this._fullState, t), this._pendingChanges === null ? this._pendingChanges = t : yh(this._pendingChanges, t), this._changeThrottler.throttle(this._flushUpdates, 10);
  }
  _getDeclarationId(t) {
    let i = !0,
      s;
    const n = Error;
    for (;;) {
      const o = n.stackTraceLimit;
      n.stackTraceLimit = i ? 6 : 20;
      const a = new Error().stack;
      n.stackTraceLimit = o;
      let c = bh(a, /[/\\]observableInternal[/\\]|\.observe|[/\\]util(s)?\./);
      if (!i && !c && (c = bh(a, /[/\\]observableInternal[/\\]|\.observe/)), c) {
        s = c;
        break;
      }
      if (!i) {
        console.error("Could not find location for declaration", new Error().stack), s = {
          fileName: "unknown",
          line: 0,
          column: 0,
          id: "unknown"
        };
        break;
      }
      i = !1;
    }
    let r = this._declarations.get(s.id);
    return r === void 0 && (r = {
      id: this._declarationId++,
      type: t,
      url: s.fileName,
      line: s.line,
      column: s.column
    }, this._declarations.set(s.id, r), this._handleChange({
      decls: {
        [r.id]: r
      }
    })), r.id;
  }
  handleObservableCreated(t) {
    const s = {
      declarationId: this._getDeclarationId("observable/value"),
      instanceId: this._instanceId++,
      listenerCount: 0,
      lastValue: void 0,
      updateCount: 0,
      changedObservables: new Set()
    };
    this._instanceInfos.set(t, s);
  }
  handleOnListenerCountChanged(t, i) {
    const s = this._getObservableInfo(t);
    if (s) {
      if (s.listenerCount === 0 && i > 0) {
        const n = t instanceof at ? "observable/derived" : "observable/value";
        this._aliveInstances.set(s.instanceId, t), this._handleChange({
          instances: {
            [s.instanceId]: {
              instanceId: s.instanceId,
              declarationId: s.declarationId,
              formattedValue: s.lastValue,
              type: n,
              name: t.debugName
            }
          }
        });
      } else s.listenerCount > 0 && i === 0 && (this._handleChange({
        instances: {
          [s.instanceId]: null
        }
      }), this._aliveInstances.delete(s.instanceId));
      s.listenerCount = i;
    }
  }
  handleObservableUpdated(t, i) {
    if (t instanceof at) {
      this._handleDerivedRecomputed(t, i);
      return;
    }
    const s = this._getObservableInfo(t);
    s && i.didChange && (s.lastValue = Rt(i.newValue, 30), s.listenerCount > 0 && this._handleChange({
      instances: {
        [s.instanceId]: {
          formattedValue: s.lastValue
        }
      }
    }));
  }
  handleAutorunCreated(t) {
    const s = {
      declarationId: this._getDeclarationId("autorun"),
      instanceId: this._instanceId++,
      updateCount: 0,
      changedObservables: new Set()
    };
    this._instanceInfos.set(t, s), this._aliveInstances.set(s.instanceId, t), s && this._handleChange({
      instances: {
        [s.instanceId]: {
          instanceId: s.instanceId,
          declarationId: s.declarationId,
          runCount: 0,
          type: "autorun",
          name: t.debugName
        }
      }
    });
  }
  handleAutorunDisposed(t) {
    const i = this._getAutorunInfo(t);
    i && (this._handleChange({
      instances: {
        [i.instanceId]: null
      }
    }), this._instanceInfos.delete(t), this._aliveInstances.delete(i.instanceId));
  }
  handleAutorunDependencyChanged(t, i, s) {
    const n = this._getAutorunInfo(t);
    n && n.changedObservables.add(i);
  }
  handleAutorunStarted(t) {}
  handleAutorunFinished(t) {
    const i = this._getAutorunInfo(t);
    i && (i.changedObservables.clear(), i.updateCount++, this._handleChange({
      instances: {
        [i.instanceId]: {
          runCount: i.updateCount
        }
      }
    }));
  }
  handleDerivedDependencyChanged(t, i, s) {
    const n = this._getObservableInfo(t);
    n && n.changedObservables.add(i);
  }
  _handleDerivedRecomputed(t, i) {
    const s = this._getObservableInfo(t);
    if (!s) return;
    const n = Rt(i.newValue, 30);
    s.updateCount++, s.changedObservables.clear(), s.lastValue = n, s.listenerCount > 0 && this._handleChange({
      instances: {
        [s.instanceId]: {
          formattedValue: n,
          recomputationCount: s.updateCount
        }
      }
    });
  }
  handleDerivedCleared(t) {
    const i = this._getObservableInfo(t);
    i && (i.lastValue = void 0, i.changedObservables.clear(), i.listenerCount > 0 && this._handleChange({
      instances: {
        [i.instanceId]: {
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
_h._instance = void 0;
var M0 = _h;
u0(C0);
var P0 = !1;
P0 && Eo(new vh()), Jr && Jr.VSCODE_DEV_DEBUG && Eo(M0.getInstance());
var Sh = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  Ch = e => {
    throw TypeError(e);
  },
  O0 = (e, t, i) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && Ch("Object expected");
      var s, n;
      i && (s = t[Sh("asyncDispose")]), s === void 0 && (s = t[Sh("dispose")], i && (n = s)), typeof s != "function" && Ch("Object not disposable"), n && (s = function () {
        try {
          n.call(this);
        } catch (r) {
          return Promise.reject(r);
        }
      }), e.push([i, s, t]);
    } else i && e.push([i]);
    return t;
  },
  F0 = (e, t, i) => {
    var s = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, h) {
        return h = Error(c), h.name = "SuppressedError", h.error = o, h.suppressed = a, h;
      },
      n = o => t = i ? new s(o, t, "An error was suppressed during disposal") : (i = !0, o),
      r = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(r, c => (n(c), r()));
        } catch (c) {
          n(c);
        }
        if (i) throw t;
      };
    return r();
  },
  Dh = new Map();
function Ns(e = A.document.head, t, i) {
  const s = document.createElement("style");
  if (s.type = "text/css", s.media = "screen", t?.(s), e.appendChild(s), i && i.add(re(() => s.remove())), e === A.document.head) {
    const n = new Set();
    Dh.set(s, n), i && i.add(re(() => Dh.delete(s)));
    for (const {
      window: r,
      disposables: o
    } of Ro()) {
      if (r === A) continue;
      const a = o.add(B0(s, n, r));
      i?.add(a);
    }
  }
  return s;
}
function B0(e, t, i) {
  var s = [];
  try {
    const o = O0(s, new I1(new q())),
      a = e.cloneNode(!0);
    i.document.head.appendChild(a), o.value.add(re(() => a.remove()));
    for (const c of H0(e)) a.sheet?.insertRule(c.cssText, a.sheet?.cssRules.length);
    return o.value.add(Uh.observe(e, o.value, {
      childList: !0
    })(() => {
      a.textContent = e.textContent;
    })), t.add(a), o.value.add(re(() => t.delete(a))), o.transferOut();
  } catch (o) {
    var n = o,
      r = !0;
  } finally {
    F0(s, n, r);
  }
}
function H0(e) {
  return e?.sheet?.rules ? e.sheet.rules : e?.sheet?.cssRules ? e.sheet.cssRules : [];
}
var Eh;
(e => {
  function t(n = void 0) {
    return (r, o, a) => {
      const c = o.class;
      delete o.class;
      const h = o.ref;
      delete o.ref;
      const d = o.obsRef;
      return delete o.obsRef, new z0(r, h, d, n, c, o, a);
    };
  }
  function i(n, r = void 0) {
    const o = t(r);
    return (a, c) => o(n, a, c);
  }
  e.div = i("div"), e.elem = t(void 0), e.svg = i("svg", "http://www.w3.org/2000/svg"), e.svgElem = t("http://www.w3.org/2000/svg");
  function s() {
    let n;
    const r = function (o) {
      n = o;
    };
    return Object.defineProperty(r, "element", {
      get() {
        if (!n) throw new st("Make sure the ref is set before accessing the element. Maybe wrong initialization order?");
        return n;
      }
    }), r;
  }
  e.ref = s;
})(Eh || (Eh = {}));