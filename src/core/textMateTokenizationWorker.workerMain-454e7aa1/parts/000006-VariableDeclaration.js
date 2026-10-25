var ObservableValue = class extends BaseObservable {
  constructor(e, t, n) {
    super(), this._debugNameData = e, this._equalityComparator = n, this._value = t, getLogger()?.handleObservableUpdated(this, {
      hadValue: !1,
      newValue: t,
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
  set(e, t, n) {
    if (n === void 0 && this._equalityComparator(this._value, e)) return;
    let i;
    t || (t = i = new TransactionImpl(() => {}, () => `Setting ${this.debugName}`));
    try {
      const s = this._value;
      this._setValue(e), getLogger()?.handleObservableUpdated(this, {
        oldValue: s,
        newValue: e,
        change: n,
        didChange: !0,
        hadValue: !0
      });
      for (const r of this._observers) t.updateObserver(r, this), r.handleChange(this, n);
    } finally {
      i && i.finish();
    }
  }
  toString() {
    return `${this.debugName}: ${this._value}`;
  }
  _setValue(e) {
    this._value = e;
  }
  debugGetState() {
    return {
      value: this._value
    };
  }
  debugSetValue(e) {
    this._value = e;
  }
};
function autorun(e) {
  return new AutorunObserver(new DebugNameData(void 0, void 0, e), e, void 0, void 0);
}
var AutorunObserver = class {
  constructor(e, t, n, i) {
    this._debugNameData = e, this._runFn = t, this.createChangeSummary = n, this._handleChange = i, this._state = 2, this._updateCount = 0, this._disposed = !1, this._dependencies = new Set(), this._dependenciesToBeRemoved = new Set(), this._isRunning = !1, this._changeSummary = this.createChangeSummary?.(), getLogger()?.handleAutorunCreated(this), this._run(), trackDisposable(this);
  }
  get debugName() {
    return this._debugNameData.getDebugName(this) ?? "(anonymous)";
  }
  dispose() {
    if (!this._disposed) {
      this._disposed = !0;
      for (const e of this._dependencies) e.removeObserver(this);
      this._dependencies.clear(), getLogger()?.handleAutorunDisposed(this), markAsDisposed(this);
    }
  }
  _run() {
    const e = this._dependenciesToBeRemoved;
    this._dependenciesToBeRemoved = this._dependencies, this._dependencies = e, this._state = 3;
    try {
      if (!this._disposed) {
        getLogger()?.handleAutorunStarted(this);
        const t = this._changeSummary;
        try {
          this._changeSummary = this.createChangeSummary?.(), this._isRunning = !0, this._runFn(this, t);
        } catch (n) {
          onBugIndicatingError(n);
        } finally {
          this._isRunning = !1;
        }
      }
    } finally {
      this._disposed || getLogger()?.handleAutorunFinished(this);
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
    assertFn(() => this._updateCount >= 0);
  }
  handlePossibleChange(e) {
    this._state === 3 && this._isDependency(e) && (this._state = 1);
  }
  handleChange(e, t) {
    if (this._isDependency(e)) {
      getLogger()?.handleAutorunDependencyChanged(this, e, t);
      try {
        (this._handleChange ? this._handleChange({
          changedObservable: e,
          change: t,
          didChange: i => i === e
        }, this._changeSummary) : !0) && (this._state = 2);
      } catch (n) {
        onBugIndicatingError(n);
      }
    }
  }
  _isDependency(e) {
    return this._dependencies.has(e) && !this._dependenciesToBeRemoved.has(e);
  }
  readObservable(e) {
    if (!this._isRunning) throw new BugIndicatingError("The reader object cannot be used outside its compute function!");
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
  e.Observer = AutorunObserver;
})(autorun || (autorun = {}));
function derivedOpts(e, t) {
  return new Derived(new DebugNameData(e.owner, e.debugName, e.debugReferenceFn), t, void 0, void 0, e.onLastObserverRemoved, e.equalsFn ?? strictEquals);
}
_setDerivedOpts(derivedOpts);
var Derived = class extends BaseObservable {
  constructor(e, t, n, i, s = void 0, r) {
    super(), this._debugNameData = e, this._computeFn = t, this.createChangeSummary = n, this._handleChange = i, this._handleLastObserverRemoved = s, this._equalityComparator = r, this._state = 0, this._value = void 0, this._updateCount = 0, this._dependencies = new Set(), this._dependenciesToBeRemoved = new Set(), this._changeSummary = void 0, this._isUpdating = !1, this._isComputing = !1, this._removedObserverToCallEndUpdateOn = null, this._isReaderValid = !1, this._changeSummary = this.createChangeSummary?.();
  }
  get debugName() {
    return this._debugNameData.getDebugName(this) ?? "(anonymous)";
  }
  onLastObserverRemoved() {
    this._state = 0, this._value = void 0, getLogger()?.handleDerivedCleared(this);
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
      const s = this._changeSummary;
      this._changeSummary = this.createChangeSummary?.();
      try {
        this._isReaderValid = !0, this._value = this._computeFn(this, s);
      } finally {
        this._isReaderValid = !1;
        for (const r of this._dependenciesToBeRemoved) r.removeObserver(this);
        this._dependenciesToBeRemoved.clear();
      }
      i = t && !this._equalityComparator(n, this._value), getLogger()?.handleObservableUpdated(this, {
        oldValue: n,
        newValue: this._value,
        change: void 0,
        didChange: i,
        hadValue: t
      });
    } catch (s) {
      onBugIndicatingError(s);
    }
    if (this._isComputing = !1, i) for (const s of this._observers) s.handleChange(this, void 0);
  }
  toString() {
    return `LazyDerived<${this.debugName}>`;
  }
  beginUpdate(e) {
    if (this._isUpdating) throw new BugIndicatingError("Cyclic deriveds are not supported yet!");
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
    assertFn(() => this._updateCount >= 0);
  }
  handlePossibleChange(e) {
    if (this._state === 3 && this._dependencies.has(e) && !this._dependenciesToBeRemoved.has(e)) {
      this._state = 1;
      for (const t of this._observers) t.handlePossibleChange(this);
    }
  }
  handleChange(e, t) {
    if (this._dependencies.has(e) && !this._dependenciesToBeRemoved.has(e)) {
      getLogger()?.handleDerivedDependencyChanged(this, e, t);
      let n = !1;
      try {
        n = this._handleChange ? this._handleChange({
          changedObservable: e,
          change: t,
          didChange: s => s === e
        }, this._changeSummary) : !0;
      } catch (s) {
        onBugIndicatingError(s);
      }
      const i = this._state === 3;
      if (n && (this._state === 1 || i) && (this._state = 2, i)) for (const s of this._observers) s.handlePossibleChange(this);
    }
  }
  readObservable(e) {
    if (!this._isReaderValid) throw new BugIndicatingError("The reader object cannot be used outside its compute function!");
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
function mutableDisposableSlot() {
  const e = new MutableDisposable();
  return markAsDisposed(e), e;
}
function observableFromEvent(...e) {
  let t, n, i;
  return e.length === 3 ? [t, n, i] = e : [n, i] = e, new FromEventObservable(new DebugNameData(t, void 0, i), n, i, () => FromEventObservable.globalTransaction, strictEquals);
}
var FromEventObservable = class extends BaseObservable {
  constructor(e, t, n, i, s) {
    super(), this._debugNameData = e, this.event = t, this._getValue = n, this._getTransaction = i, this._equalityComparator = s, this._hasValue = !1, this._subscription = mutableDisposableSlot(), this.handleEvent = r => {
      const o = this._getValue(r),
        a = this._value,
        l = this._hasValue,
        u = !l || !this._equalityComparator(a, o);
      let d = !1;
      u && (this._value = o, this._hasValue = !0, l && (d = !0, subtransaction(this._getTransaction(), c => {
        getLogger()?.handleObservableUpdated(this, {
          oldValue: a,
          newValue: o,
          change: void 0,
          didChange: u,
          hadValue: l
        });
        for (const g of this._observers) c.updateObserver(g, this), g.handleChange(this, void 0);
      }, () => {
        const c = this.getDebugName();
        return "Event fired" + (c ? `: ${c}` : "");
      }))), d || getLogger()?.handleObservableUpdated(this, {
        oldValue: a,
        newValue: o,
        change: void 0,
        didChange: u,
        hadValue: l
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
  e.Observer = FromEventObservable;
  function t(n, i) {
    let s = !1;
    FromEventObservable.globalTransaction === void 0 && (FromEventObservable.globalTransaction = n, s = !0);
    try {
      i();
    } finally {
      s && (FromEventObservable.globalTransaction = void 0);
    }
  }
  e.batchEventsGlobally = t;
})(observableFromEvent || (observableFromEvent = {}));
function keepObserved(e) {
  const t = new KeepAliveObserver(!1, void 0);
  return e.addObserver(t), toDisposable(() => {
    e.removeObserver(t);
  });
}
_setKeepObserved(keepObserved);
function recomputeInitiallyAndOnChange(e, t) {
  const n = new KeepAliveObserver(!0, t);
  e.addObserver(n);
  try {
    n.beginUpdate(e);
  } finally {
    n.endUpdate(e);
  }
  return toDisposable(() => {
    e.removeObserver(n);
  });
}
_setRecomputeInitiallyAndOnChange(recomputeInitiallyAndOnChange);
var KeepAliveObserver = class {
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
  consoleObservableLogger;
function logObservableToConsole(e) {
  consoleObservableLogger || (consoleObservableLogger = new ConsoleObservableLogger(), addLogger(consoleObservableLogger)), consoleObservableLogger.addFilteredObj(e);
}
var ConsoleObservableLogger = class {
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
    return consoleTextToArgs([normalText(repeat("|  ", this.indentation)), e]);
  }
  formatInfo(e) {
    return e.hadValue ? e.didChange ? [normalText(" "), styled(formatValue(e.oldValue, 70), {
      color: "red",
      strikeThrough: !0
    }), normalText(" "), styled(formatValue(e.newValue, 60), {
      color: "green"
    })] : [normalText(" (unchanged)")] : [normalText(" "), styled(formatValue(e.newValue, 60), {
      color: "green"
    }), normalText(" (initial)")];
  }
  handleObservableCreated(e) {
    if (e instanceof Derived) {
      const t = e;
      if (this.changedObservablesSets.set(t, new Set()), !1) {
        const i = [];
        t.__debugUpdating = i;
        const s = t.beginUpdate;
        t.beginUpdate = o => (i.push(o), s.apply(t, [o]));
        const r = t.endUpdate;
        t.endUpdate = o => {
          const a = i.indexOf(o);
          return a === -1 && console.error("endUpdate called without beginUpdate", t.debugName, o.debugName), i.splice(a, 1), r.apply(t, [o]);
        };
      }
    }
  }
  handleOnListenerCountChanged(e, t) {}
  handleObservableUpdated(e, t) {
    if (this._isIncluded(e)) {
      if (e instanceof Derived) {
        this._handleDerivedRecomputed(e, t);
        return;
      }
      console.log(...this.textToConsoleArgs([formatKind("observable value changed"), styled(e.debugName, {
        color: "BlueViolet"
      }), ...this.formatInfo(t)]));
    }
  }
  formatChanges(e) {
    if (e.size !== 0) return styled(" (changed deps: " + [...e].map(t => t.debugName).join(", ") + ")", {
      color: "gray"
    });
  }
  handleDerivedDependencyChanged(e, t, n) {
    this._isIncluded(e) && this.changedObservablesSets.get(e)?.add(t);
  }
  _handleDerivedRecomputed(e, t) {
    if (!this._isIncluded(e)) return;
    const n = this.changedObservablesSets.get(e);
    n && (console.log(...this.textToConsoleArgs([formatKind("derived recomputed"), styled(e.debugName, {
      color: "BlueViolet"
    }), ...this.formatInfo(t), this.formatChanges(n), {
      data: [{
        fn: e._debugNameData.referenceFn ?? e._computeFn
      }]
    }])), n.clear());
  }
  handleDerivedCleared(e) {
    this._isIncluded(e) && console.log(...this.textToConsoleArgs([formatKind("derived cleared"), styled(e.debugName, {
      color: "BlueViolet"
    })]));
  }
  handleFromEventObservableTriggered(e, t) {
    this._isIncluded(e) && console.log(...this.textToConsoleArgs([formatKind("observable from event triggered"), styled(e.debugName, {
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
    t && (this._isIncluded(e) && console.log(...this.textToConsoleArgs([formatKind("autorun"), styled(e.debugName, {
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
    t === void 0 && (t = ""), this._isIncluded(e) && console.log(...this.textToConsoleArgs([formatKind("transaction"), styled(t, {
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
function consoleTextToArgs(e) {
  const t = new Array(),
    n = [];
  let i = "";
  function s(o) {
    if ("length" in o) for (const a of o) a && s(a);else "text" in o ? (i += `%c${o.text}`, t.push(o.style), o.data && n.push(...o.data)) : "data" in o && n.push(...o.data);
  }
  s(e);
  const r = [i, ...t];
  return r.push(...n), r;
}
function normalText(e) {
  return styled(e, {
    color: "black"
  });
}
function formatKind(e) {
  return styled(padStr(`${e}: `, 10), {
    color: "black",
    bold: !0
  });
}
function styled(e, t = {
  color: "black"
}) {
  function n(s) {
    return Object.entries(s).reduce((r, [o, a]) => `${r}${o}:${a};`, "");
  }
  const i = {
    color: t.color
  };
  return t.strikeThrough && (i["text-decoration"] = "line-through"), t.bold && (i["font-weight"] = "bold"), {
    text: e,
    style: n(i)
  };
}
function formatValue(e, t) {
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
      return e === null ? "null" : Array.isArray(e) ? formatArray(e, t) : formatObject(e, t);
    case "symbol":
      return e.toString();
    case "function":
      return `[[Function${e.name ? " " + e.name : ""}]]`;
    default:
      return "" + e;
  }
}
function formatArray(e, t) {
  let n = "[ ",
    i = !0;
  for (const s of e) {
    if (i || (n += ", "), n.length - 5 > t) {
      n += "...";
      break;
    }
    i = !1, n += `${formatValue(s, t - n.length)}`;
  }
  return n += " ]", n;
}
function formatObject(e, t) {
  if (typeof e.toString == "function" && e.toString !== Object.prototype.toString) {
    const r = e.toString();
    return r.length <= t ? r : r.substring(0, t - 3) + "...";
  }
  const n = getClassName(e);
  let i = n ? n + "(" : "{ ",
    s = !0;
  for (const [r, o] of Object.entries(e)) {
    if (s || (i += ", "), i.length - 5 > t) {
      i += "...";
      break;
    }
    s = !1, i += `${r}: ${formatValue(o, t - i.length)}`;
  }
  return i += n ? ")" : " }", i;
}
function repeat(e, t) {
  let n = "";
  for (let i = 1; i <= t; i++) n += e;
  return n;
}
function padStr(e, t) {
  for (; e.length < t;) e += " ";
  return e;
}
var SimpleTypedRpcConnection = class ae {
  constructor(t, n) {
    this._channelFactory = t, this._getHandler = n, this._channel = this._channelFactory({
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
    const i = new Proxy({}, {
        get: (r, o) => {
          if (o !== "then") return async (...a) => {
            const l = await this._channel.sendRequest([o, a]);
            if (l.type === "error") throw l.value;
            return l.value;
          };
        }
      }),
      s = new Proxy({}, {
        get: (r, o) => {
          if (o !== "then") return (...a) => {
            this._channel.sendNotification([o, a]);
          };
        }
      });
    this.api = {
      notifications: s,
      requests: i
    };
  }
  static createHost(t, n) {
    return new ae(t, n);
  }
  static createClient(t, n) {
    return new ae(t, n);
  }
};
function registerDebugChannel(e, t) {
  const n = globalThis;
  let i = [],
    s;
  const {
    channel: r,
    handler: o
  } = createChannelFactoryFromDebugChannel({
    sendNotification: l => {
      s ? s.sendNotification(l) : i.push(l);
    }
  });
  let a;
  return (n.$$debugValueEditor_debugChannels ?? (n.$$debugValueEditor_debugChannels = {}))[e] = l => {
    a = t(), s = l;
    for (const u of i) l.sendNotification(u);
    return i = [], o;
  }, SimpleTypedRpcConnection.createClient(r, () => {
    if (!a) throw new Error("Not supported");
    return a;
  });
}
function createChannelFactoryFromDebugChannel(e) {
  let t;
  return {
    channel: i => (t = i, {
      sendNotification: s => {
        e.sendNotification(s);
      },
      sendRequest: s => {
        throw new Error("not supported");
      }
    }),
    handler: {
      handleRequest: i => i.type === "notification" ? t?.handleNotification(i.data) : t?.handleRequest(i.data)
    }
  };
}
function getFirstStackFrameOutsideOf(e, t) {
  const n = e.split(`
`);
  let i = -1;
  for (const s of n.slice(1)) {
    if (i++, t && t.test(s)) continue;
    const r = parseLine(s);
    if (r) return r;
  }
}
function parseLine(e) {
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
var Throttler = class {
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
function deepAssign(e, t) {
  for (const n in t) e[n] && typeof e[n] == "object" && t[n] && typeof t[n] == "object" ? deepAssign(e[n], t[n]) : e[n] = t[n];
}
function deepAssignDeleteNulls(e, t) {
  for (const n in t) t[n] === null ? delete e[n] : e[n] && typeof e[n] == "object" && t[n] && typeof t[n] == "object" ? deepAssignDeleteNulls(e[n], t[n]) : e[n] = t[n];
}
var _DevToolsLogger = class j {
  constructor() {
    this._declarationId = 0, this._instanceId = 0, this._declarations = new Map(), this._instanceInfos = new WeakMap(), this._aliveInstances = new Map(), this._activeTransactions = new Set(), this._channel = registerDebugChannel("observableDevTools", () => ({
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
          for (const n of this._declarations.values()) t[n.id] = n;
          return {
            decls: t
          };
        },
        getSummarizedInstances: () => null,
        getObservableValueInfo: t => ({
          observers: [...this._aliveInstances.get(t).debugGetObservers()].map(i => this._formatObserver(i)).filter(isDefined)
        }),
        getDerivedInfo: t => {
          const n = this._aliveInstances.get(t);
          return {
            dependencies: [...n.debugGetState().dependencies].map(i => this._formatObservable(i)).filter(isDefined),
            observers: [...n.debugGetObservers()].map(i => this._formatObserver(i)).filter(isDefined)
          };
        },
        getAutorunInfo: t => ({
          dependencies: [...this._aliveInstances.get(t).debugGetState().dependencies].map(i => this._formatObservable(i)).filter(isDefined)
        }),
        getTransactionState: () => this.getTransactionState(),
        setValue: (t, n) => {
          const i = this._aliveInstances.get(t);
          if (i instanceof Derived) i.debugSetValue(n);else if (i instanceof ObservableValue) i.debugSetValue(n);else if (i instanceof FromEventObservable) i.debugSetValue(n);else throw new BugIndicatingError("Observable is not supported");
          const s = [...i.debugGetObservers()];
          for (const r of s) r.beginUpdate(i);
          for (const r of s) r.handleChange(i, void 0);
          for (const r of s) r.endUpdate(i);
        },
        getValue: t => {
          const n = this._aliveInstances.get(t);
          if (n instanceof Derived) return formatValue(n.debugGetState().value, 200);
          if (n instanceof ObservableValue) return formatValue(n.debugGetState().value, 200);
        }
      }
    })), this._pendingChanges = null, this._changeThrottler = new Throttler(), this._fullState = {}, this._flushUpdates = () => {
      this._pendingChanges !== null && (this._channel.api.notifications.handleChange(this._pendingChanges, !1), this._pendingChanges = null);
    };
  }
  static getInstance() {
    return j._instance === void 0 && (j._instance = new j()), j._instance;
  }
  getTransactionState() {
    const t = [],
      n = [...this._activeTransactions];
    if (n.length === 0) return;
    const i = n.flatMap(r => r.debugGetUpdatingObservers() ?? []).map(r => r.observer),
      s = new Set();
    for (; i.length > 0;) {
      const r = i.shift();
      if (s.has(r)) continue;
      s.add(r);
      const o = this._getInfo(r, a => {
        s.has(a) || i.push(a);
      });
      o && t.push(o);
    }
    return {
      names: n.map(r => r.getDebugName() ?? "tx"),
      affected: t
    };
  }
  _getObservableInfo(t) {
    const n = this._instanceInfos.get(t);
    if (!n) {
      onUnexpectedError(new BugIndicatingError("No info found"));
      return;
    }
    return n;
  }
  _getAutorunInfo(t) {
    const n = this._instanceInfos.get(t);
    if (!n) {
      onUnexpectedError(new BugIndicatingError("No info found"));
      return;
    }
    return n;
  }
  _getInfo(t, n) {
    if (t instanceof Derived) {
      const i = [...t.debugGetObservers()];
      for (const l of i) n(l);
      const s = this._getObservableInfo(t);
      if (!s) return;
      const r = t.debugGetState(),
        o = {
          name: t.debugName,
          instanceId: s.instanceId,
          updateCount: r.updateCount
        },
        a = [...s.changedObservables].map(l => this._instanceInfos.get(l)?.instanceId).filter(isDefined);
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
    } else if (t instanceof AutorunObserver) {
      const i = this._getAutorunInfo(t);
      if (!i) return;
      const s = {
          name: t.debugName,
          instanceId: i.instanceId,
          updateCount: i.updateCount
        },
        r = [...i.changedObservables].map(o => this._instanceInfos.get(o).instanceId);
      if (t.debugGetState().isRunning) return {
        ...s,
        type: "autorun",
        state: "updating",
        changedDependencies: r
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
            changedDependencies: r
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
    const n = this._getObservableInfo(t);
    if (n) return {
      name: t.debugName,
      instanceId: n.instanceId
    };
  }
  _formatObserver(t) {
    if (t instanceof Derived) return {
      name: t.toString(),
      instanceId: this._getObservableInfo(t)?.instanceId
    };
    const n = this._getAutorunInfo(t);
    if (n) return {
      name: t.toString(),
      instanceId: n.instanceId
    };
  }
  _handleChange(t) {
    deepAssignDeleteNulls(this._fullState, t), this._pendingChanges === null ? this._pendingChanges = t : deepAssign(this._pendingChanges, t), this._changeThrottler.throttle(this._flushUpdates, 10);
  }
  _getDeclarationId(t) {
    let n = !0,
      i;
    const s = Error;
    for (;;) {
      const o = s.stackTraceLimit;
      s.stackTraceLimit = n ? 6 : 20;
      const a = new Error().stack;
      s.stackTraceLimit = o;
      let l = getFirstStackFrameOutsideOf(a, /[/\\]observableInternal[/\\]|\.observe|[/\\]util(s)?\./);
      if (!n && !l && (l = getFirstStackFrameOutsideOf(a, /[/\\]observableInternal[/\\]|\.observe/)), l) {
        i = l;
        break;
      }
      if (!n) {
        console.error("Could not find location for declaration", new Error().stack), i = {
          fileName: "unknown",
          line: 0,
          column: 0,
          id: "unknown"
        };
        break;
      }
      n = !1;
    }
    let r = this._declarations.get(i.id);
    return r === void 0 && (r = {
      id: this._declarationId++,
      type: t,
      url: i.fileName,
      line: i.line,
      column: i.column
    }, this._declarations.set(i.id, r), this._handleChange({
      decls: {
        [r.id]: r
      }
    })), r.id;
  }
  handleObservableCreated(t) {
    const i = {
      declarationId: this._getDeclarationId("observable/value"),
      instanceId: this._instanceId++,
      listenerCount: 0,
      lastValue: void 0,
      updateCount: 0,
      changedObservables: new Set()
    };
    this._instanceInfos.set(t, i);
  }
  handleOnListenerCountChanged(t, n) {
    const i = this._getObservableInfo(t);
    if (i) {
      if (i.listenerCount === 0 && n > 0) {
        const s = t instanceof Derived ? "observable/derived" : "observable/value";
        this._aliveInstances.set(i.instanceId, t), this._handleChange({
          instances: {
            [i.instanceId]: {
              instanceId: i.instanceId,
              declarationId: i.declarationId,
              formattedValue: i.lastValue,
              type: s,
              name: t.debugName
            }
          }
        });
      } else i.listenerCount > 0 && n === 0 && (this._handleChange({
        instances: {
          [i.instanceId]: null
        }
      }), this._aliveInstances.delete(i.instanceId));
      i.listenerCount = n;
    }
  }
  handleObservableUpdated(t, n) {
    if (t instanceof Derived) {
      this._handleDerivedRecomputed(t, n);
      return;
    }
    const i = this._getObservableInfo(t);
    i && n.didChange && (i.lastValue = formatValue(n.newValue, 30), i.listenerCount > 0 && this._handleChange({
      instances: {
        [i.instanceId]: {
          formattedValue: i.lastValue
        }
      }
    }));
  }
  handleAutorunCreated(t) {
    const i = {
      declarationId: this._getDeclarationId("autorun"),
      instanceId: this._instanceId++,
      updateCount: 0,
      changedObservables: new Set()
    };
    this._instanceInfos.set(t, i), this._aliveInstances.set(i.instanceId, t), i && this._handleChange({
      instances: {
        [i.instanceId]: {
          instanceId: i.instanceId,
          declarationId: i.declarationId,
          runCount: 0,
          type: "autorun",
          name: t.debugName
        }
      }
    });
  }
  handleAutorunDisposed(t) {
    const n = this._getAutorunInfo(t);
    n && (this._handleChange({
      instances: {
        [n.instanceId]: null
      }
    }), this._instanceInfos.delete(t), this._aliveInstances.delete(n.instanceId));
  }
  handleAutorunDependencyChanged(t, n, i) {
    const s = this._getAutorunInfo(t);
    s && s.changedObservables.add(n);
  }
  handleAutorunStarted(t) {}
  handleAutorunFinished(t) {
    const n = this._getAutorunInfo(t);
    n && (n.changedObservables.clear(), n.updateCount++, this._handleChange({
      instances: {
        [n.instanceId]: {
          runCount: n.updateCount
        }
      }
    }));
  }
  handleDerivedDependencyChanged(t, n, i) {
    const s = this._getObservableInfo(t);
    s && s.changedObservables.add(n);
  }
  _handleDerivedRecomputed(t, n) {
    const i = this._getObservableInfo(t);
    if (!i) return;
    const s = formatValue(n.newValue, 30);
    i.updateCount++, i.changedObservables.clear(), i.lastValue = s, i.listenerCount > 0 && this._handleChange({
      instances: {
        [i.instanceId]: {
          formattedValue: s,
          recomputationCount: i.updateCount
        }
      }
    });
  }
  handleDerivedCleared(t) {
    const n = this._getObservableInfo(t);
    n && (n.lastValue = void 0, n.changedObservables.clear(), n.listenerCount > 0 && this._handleChange({
      instances: {
        [n.instanceId]: {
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
_DevToolsLogger._instance = void 0;
var DevToolsLogger = _DevToolsLogger;
setLogObservableFn(logObservableToConsole);
var enableLogging = !1;
enableLogging && addLogger(new ConsoleObservableLogger()), env && env.VSCODE_DEV_DEBUG && addLogger(DevToolsLogger.getInstance());