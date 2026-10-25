function KAe(t, e = {
  color: "black"
}) {
  function n(r) {
    return Object.entries(r).reduce((s, [o, a]) => `${s}${o}:${a};`, "");
  }
  const i = {
    color: e.color
  };
  return e.strikeThrough && (i["text-decoration"] = "line-through"), e.bold && (i["font-weight"] = "bold"), {
    text: t,
    style: n(i)
  };
}
function rnt(t, e) {
  switch (typeof t) {
    case "number":
      return "" + t;
    case "string":
      return t.length + 2 <= e ? `"${t}"` : `"${t.substr(0, e - 7)}"+...`;
    case "boolean":
      return t ? "true" : "false";
    case "undefined":
      return "undefined";
    case "object":
      return t === null ? "null" : Array.isArray(t) ? vl1(t, e) : _l1(t, e);
    case "symbol":
      return t.toString();
    case "function":
      return `[[Function${t.name ? " " + t.name : ""}]]`;
    default:
      return "" + t;
  }
}
function vl1(t, e) {
  let n = "[ ",
    i = !0;
  for (const r of t) {
    if (i || (n += ", "), n.length - 5 > e) {
      n += "...";
      break;
    }
    i = !1, n += `${rnt(r, e - n.length)}`;
  }
  return n += " ]", n;
}
function _l1(t, e) {
  if (typeof t.toString == "function" && t.toString !== Object.prototype.toString) {
    const s = t.toString();
    return s.length <= e ? s : s.substring(0, e - 3) + "...";
  }
  const n = jYd(t);
  let i = n ? n + "(" : "{ ",
    r = !0;
  for (const [s, o] of Object.entries(t)) {
    if (r || (i += ", "), i.length - 5 > e) {
      i += "...";
      break;
    }
    r = !1, i += `${s}: ${rnt(o, e - i.length)}`;
  }
  return i += n ? ")" : " }", i;
}
function bl1(t, e) {
  let n = "";
  for (let i = 1; i <= e; i++) n += t;
  return n;
}
function yl1(t, e) {
  for (; t.length < e;) t += " ";
  return t;
}
var IIr,
  UVo,
  eXd = L({
    "consoleObservableLogger.js"() {
      "use strict";

      E(), Mvn(), u7t(), tnt(), UVo = class {
        constructor() {
          this.indentation = 0, this.changedObservablesSets = new WeakMap();
        }
        addFilteredObj(t) {
          this._filteredObjects || (this._filteredObjects = new Set()), this._filteredObjects.add(t);
        }
        _isIncluded(t) {
          return this._filteredObjects?.has(t) ?? !0;
        }
        textToConsoleArgs(t) {
          return gl1([Lvn(bl1("|  ", this.indentation)), t]);
        }
        formatInfo(t) {
          return t.hadValue ? t.didChange ? [Lvn(" "), KAe(rnt(t.oldValue, 70), {
            color: "red",
            strikeThrough: !0
          }), Lvn(" "), KAe(rnt(t.newValue, 60), {
            color: "green"
          })] : [Lvn(" (unchanged)")] : [Lvn(" "), KAe(rnt(t.newValue, 60), {
            color: "green"
          }), Lvn(" (initial)")];
        }
        handleObservableCreated(t) {
          if (t instanceof roe) {
            const e = t;
            if (this.changedObservablesSets.set(e, new Set()), !1) {
              const i = [];
              e.__debugUpdating = i;
              const r = e.beginUpdate;
              e.beginUpdate = o => (i.push(o), r.apply(e, [o]));
              const s = e.endUpdate;
              e.endUpdate = o => {
                const a = i.indexOf(o);
                return a === -1 && console.error("endUpdate called without beginUpdate", e.debugName, o.debugName), i.splice(a, 1), s.apply(e, [o]);
              };
            }
          }
        }
        handleOnListenerCountChanged(t, e) {}
        handleObservableUpdated(t, e) {
          if (this._isIncluded(t)) {
            if (t instanceof roe) {
              this._handleDerivedRecomputed(t, e);
              return;
            }
            console.log(...this.textToConsoleArgs([Ovn("observable value changed"), KAe(t.debugName, {
              color: "BlueViolet"
            }), ...this.formatInfo(e)]));
          }
        }
        formatChanges(t) {
          if (t.size !== 0) return KAe(" (changed deps: " + [...t].map(e => e.debugName).join(", ") + ")", {
            color: "gray"
          });
        }
        handleDerivedDependencyChanged(t, e, n) {
          this._isIncluded(t) && this.changedObservablesSets.get(t)?.add(e);
        }
        _handleDerivedRecomputed(t, e) {
          if (!this._isIncluded(t)) return;
          const n = this.changedObservablesSets.get(t);
          n && (console.log(...this.textToConsoleArgs([Ovn("derived recomputed"), KAe(t.debugName, {
            color: "BlueViolet"
          }), ...this.formatInfo(e), this.formatChanges(n), {
            data: [{
              fn: t._debugNameData.referenceFn ?? t._computeFn
            }]
          }])), n.clear());
        }
        handleDerivedCleared(t) {
          this._isIncluded(t) && console.log(...this.textToConsoleArgs([Ovn("derived cleared"), KAe(t.debugName, {
            color: "BlueViolet"
          })]));
        }
        handleFromEventObservableTriggered(t, e) {
          this._isIncluded(t) && console.log(...this.textToConsoleArgs([Ovn("observable from event triggered"), KAe(t.debugName, {
            color: "BlueViolet"
          }), ...this.formatInfo(e), {
            data: [{
              fn: t._getValue
            }]
          }]));
        }
        handleAutorunCreated(t) {
          this._isIncluded(t) && this.changedObservablesSets.set(t, new Set());
        }
        handleAutorunDisposed(t) {}
        handleAutorunDependencyChanged(t, e, n) {
          this._isIncluded(t) && this.changedObservablesSets.get(t).add(e);
        }
        handleAutorunStarted(t) {
          const e = this.changedObservablesSets.get(t);
          e && (this._isIncluded(t) && console.log(...this.textToConsoleArgs([Ovn("autorun"), KAe(t.debugName, {
            color: "BlueViolet"
          }), this.formatChanges(e), {
            data: [{
              fn: t._debugNameData.referenceFn ?? t._runFn
            }]
          }])), e.clear(), this.indentation++);
        }
        handleAutorunFinished(t) {
          this.indentation--;
        }
        handleBeginTransaction(t) {
          let e = t.getDebugName();
          e === void 0 && (e = ""), this._isIncluded(t) && console.log(...this.textToConsoleArgs([Ovn("transaction"), KAe(e, {
            color: "BlueViolet"
          }), {
            data: [{
              fn: t._fn
            }]
          }])), this.indentation++;
        }
        handleEndTransaction() {
          this.indentation--;
        }
      };
    }
  }),
  tXd,
  Sl1 = L({
    "rpc.js"() {
      "use strict";

      E(), tXd = class ygu {
        constructor(e, n) {
          this._channelFactory = e, this._getHandler = n, this._channel = this._channelFactory({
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
                  const l = await this._channel.sendRequest([o, a]);
                  if (l.type === "error") throw l.value;
                  return l.value;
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
        static createHost(e, n) {
          return new ygu(e, n);
        }
        static createClient(e, n) {
          return new ygu(e, n);
        }
      };
    }
  });
function kl1(t, e) {
  const n = globalThis;
  let i = [],
    r;
  const {
    channel: s,
    handler: o
  } = wl1({
    sendNotification: l => {
      r ? r.sendNotification(l) : i.push(l);
    }
  });
  let a;
  return (n.$$debugValueEditor_debugChannels ?? (n.$$debugValueEditor_debugChannels = {}))[t] = l => {
    a = e(), r = l;
    for (const c of i) l.sendNotification(c);
    return i = [], o;
  }, tXd.createClient(s, () => {
    if (!a) throw new Error("Not supported");
    return a;
  });
}
function wl1(t) {
  let e;
  return {
    channel: i => (e = i, {
      sendNotification: r => {
        t.sendNotification(r);
      },
      sendRequest: r => {
        throw new Error("not supported");
      }
    }),
    handler: {
      handleRequest: i => i.type === "notification" ? e?.handleNotification(i.data) : e?.handleRequest(i.data)
    }
  };
}
var Cl1 = L({
  "debuggerRpc.js"() {
    "use strict";

    E(), Sl1();
  }
});
function nXd(t, e) {
  const n = t.split(`
`);
  let i = -1;
  for (const r of n.slice(1)) {
    if (i++, e && e.test(r)) continue;
    const s = Tl1(r);
    if (s) return s;
  }
}
function Tl1(t) {
  const e = t.match(/\((.*):(\d+):(\d+)\)/);
  if (e) return {
    fileName: e[1],
    line: parseInt(e[2]),
    column: parseInt(e[3]),
    id: t
  };
  const n = t.match(/at ([^\(\)]*):(\d+):(\d+)/);
  if (n) return {
    fileName: n[1],
    line: parseInt(n[2]),
    column: parseInt(n[3]),
    id: t
  };
}
function iXd(t, e) {
  for (const n in e) t[n] && typeof t[n] == "object" && e[n] && typeof e[n] == "object" ? iXd(t[n], e[n]) : t[n] = e[n];
}
function rXd(t, e) {
  for (const n in e) e[n] === null ? delete t[n] : t[n] && typeof t[n] == "object" && e[n] && typeof e[n] == "object" ? rXd(t[n], e[n]) : t[n] = e[n];
}
var sXd,
  El1 = L({
    "utils.js"() {
      "use strict";

      E(), sXd = class {
        constructor() {
          this._timeout = void 0;
        }
        throttle(t, e) {
          this._timeout === void 0 && (this._timeout = setTimeout(() => {
            this._timeout = void 0, t();
          }, e));
        }
        dispose() {
          this._timeout !== void 0 && clearTimeout(this._timeout);
        }
      };
    }
  }),
  jVo,
  oXd,
  Il1 = L({
    "devToolsLogger.js"() {
      "use strict";

      E(), EIr(), nnt(), Mvn(), eXd(), Cl1(), El1(), Eo(), VAe(), bi(), jVo = class uir {
        constructor() {
          this._declarationId = 0, this._instanceId = 0, this._declarations = new Map(), this._instanceInfos = new WeakMap(), this._aliveInstances = new Map(), this._activeTransactions = new Set(), this._channel = kl1("observableDevTools", () => ({
            notifications: {
              setDeclarationIdFilter: e => {},
              logObservableValue: e => {
                console.log("logObservableValue", e);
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
                const e = {};
                for (const n of this._declarations.values()) e[n.id] = n;
                return {
                  decls: e
                };
              },
              getSummarizedInstances: () => null,
              getObservableValueInfo: e => ({
                observers: [...this._aliveInstances.get(e).debugGetObservers()].map(i => this._formatObserver(i)).filter(Ym)
              }),
              getDerivedInfo: e => {
                const n = this._aliveInstances.get(e);
                return {
                  dependencies: [...n.debugGetState().dependencies].map(i => this._formatObservable(i)).filter(Ym),
                  observers: [...n.debugGetObservers()].map(i => this._formatObserver(i)).filter(Ym)
                };
              },
              getAutorunInfo: e => ({
                dependencies: [...this._aliveInstances.get(e).debugGetState().dependencies].map(i => this._formatObservable(i)).filter(Ym)
              }),
              getTransactionState: () => this.getTransactionState(),
              setValue: (e, n) => {
                const i = this._aliveInstances.get(e);
                if (i instanceof roe) i.debugSetValue(n);else if (i instanceof Ayt) i.debugSetValue(n);else if (i instanceof J$e) i.debugSetValue(n);else throw new Ph("Observable is not supported");
                const r = [...i.debugGetObservers()];
                for (const s of r) s.beginUpdate(i);
                for (const s of r) s.handleChange(i, void 0);
                for (const s of r) s.endUpdate(i);
              },
              getValue: e => {
                const n = this._aliveInstances.get(e);
                if (n instanceof roe) return rnt(n.debugGetState().value, 200);
                if (n instanceof Ayt) return rnt(n.debugGetState().value, 200);
              }
            }
          })), this._pendingChanges = null, this._changeThrottler = new sXd(), this._fullState = {}, this._flushUpdates = () => {
            this._pendingChanges !== null && (this._channel.api.notifications.handleChange(this._pendingChanges, !1), this._pendingChanges = null);
          };
        }
        static getInstance() {
          return uir._instance === void 0 && (uir._instance = new uir()), uir._instance;
        }
        getTransactionState() {
          const e = [],
            n = [...this._activeTransactions];
          if (n.length === 0) return;
          const i = n.flatMap(s => s.debugGetUpdatingObservers() ?? []).map(s => s.observer),
            r = new Set();
          for (; i.length > 0;) {
            const s = i.shift();
            if (r.has(s)) continue;
            r.add(s);
            const o = this._getInfo(s, a => {
              r.has(a) || i.push(a);
            });
            o && e.push(o);
          }
          return {
            names: n.map(s => s.getDebugName() ?? "tx"),
            affected: e
          };
        }
        _getObservableInfo(e) {
          const n = this._instanceInfos.get(e);
          if (!n) {
            Sr(new Ph("No info found"));
            return;
          }
          return n;
        }
        _getAutorunInfo(e) {
          const n = this._instanceInfos.get(e);
          if (!n) {
            Sr(new Ph("No info found"));
            return;
          }
          return n;
        }
        _getInfo(e, n) {
          if (e instanceof roe) {
            const i = [...e.debugGetObservers()];
            for (const l of i) n(l);
            const r = this._getObservableInfo(e);
            if (!r) return;
            const s = e.debugGetState(),
              o = {
                name: e.debugName,
                instanceId: r.instanceId,
                updateCount: s.updateCount
              },
              a = [...r.changedObservables].map(l => this._instanceInfos.get(l)?.instanceId).filter(Ym);
            if (s.isComputing) return {
              ...o,
              type: "observable/derived",
              state: "updating",
              changedDependencies: a,
              initialComputation: !1
            };
            switch (s.state) {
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
          } else if (e instanceof Pvn) {
            const i = this._getAutorunInfo(e);
            if (!i) return;
            const r = {
                name: e.debugName,
                instanceId: i.instanceId,
                updateCount: i.updateCount
              },
              s = [...i.changedObservables].map(o => this._instanceInfos.get(o).instanceId);
            if (e.debugGetState().isRunning) return {
              ...r,
              type: "autorun",
              state: "updating",
              changedDependencies: s
            };
            switch (e.debugGetState().state) {
              case 3:
                return {
                  ...r,
                  type: "autorun",
                  state: "upToDate"
                };
              case 2:
                return {
                  ...r,
                  type: "autorun",
                  state: "stale",
                  changedDependencies: s
                };
              case 1:
                return {
                  ...r,
                  type: "autorun",
                  state: "possiblyStale"
                };
            }
          }
        }
        _formatObservable(e) {
          const n = this._getObservableInfo(e);
          if (n) return {
            name: e.debugName,
            instanceId: n.instanceId
          };
        }
        _formatObserver(e) {
          if (e instanceof roe) return {
            name: e.toString(),
            instanceId: this._getObservableInfo(e)?.instanceId
          };
          const n = this._getAutorunInfo(e);
          if (n) return {
            name: e.toString(),
            instanceId: n.instanceId
          };
        }
        _handleChange(e) {
          rXd(this._fullState, e), this._pendingChanges === null ? this._pendingChanges = e : iXd(this._pendingChanges, e), this._changeThrottler.throttle(this._flushUpdates, 10);
        }
        _getDeclarationId(e) {
          let n = !0,
            i;
          const r = Error;
          for (;;) {
            const o = r.stackTraceLimit;
            r.stackTraceLimit = n ? 6 : 20;
            const a = new Error().stack;
            r.stackTraceLimit = o;
            let l = nXd(a, /[/\\]observableInternal[/\\]|\.observe|[/\\]util(s)?\./);
            if (!n && !l && (l = nXd(a, /[/\\]observableInternal[/\\]|\.observe/)), l) {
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
          let s = this._declarations.get(i.id);
          return s === void 0 && (s = {
            id: this._declarationId++,
            type: e,
            url: i.fileName,
            line: i.line,
            column: i.column
          }, this._declarations.set(i.id, s), this._handleChange({
            decls: {
              [s.id]: s
            }
          })), s.id;
        }
        handleObservableCreated(e) {
          const i = {
            declarationId: this._getDeclarationId("observable/value"),
            instanceId: this._instanceId++,
            listenerCount: 0,
            lastValue: void 0,
            updateCount: 0,
            changedObservables: new Set()
          };
          this._instanceInfos.set(e, i);
        }
        handleOnListenerCountChanged(e, n) {
          const i = this._getObservableInfo(e);
          if (i) {
            if (i.listenerCount === 0 && n > 0) {
              const r = e instanceof roe ? "observable/derived" : "observable/value";
              this._aliveInstances.set(i.instanceId, e), this._handleChange({
                instances: {
                  [i.instanceId]: {
                    instanceId: i.instanceId,
                    declarationId: i.declarationId,
                    formattedValue: i.lastValue,
                    type: r,
                    name: e.debugName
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
        handleObservableUpdated(e, n) {
          if (e instanceof roe) {
            this._handleDerivedRecomputed(e, n);
            return;
          }
          const i = this._getObservableInfo(e);
          i && n.didChange && (i.lastValue = rnt(n.newValue, 30), i.listenerCount > 0 && this._handleChange({
            instances: {
              [i.instanceId]: {
                formattedValue: i.lastValue
              }
            }
          }));
        }
        handleAutorunCreated(e) {
          const i = {
            declarationId: this._getDeclarationId("autorun"),
            instanceId: this._instanceId++,
            updateCount: 0,
            changedObservables: new Set()
          };
          this._instanceInfos.set(e, i), this._aliveInstances.set(i.instanceId, e), i && this._handleChange({
            instances: {
              [i.instanceId]: {
                instanceId: i.instanceId,
                declarationId: i.declarationId,
                runCount: 0,
                type: "autorun",
                name: e.debugName
              }
            }
          });
        }
        handleAutorunDisposed(e) {
          const n = this._getAutorunInfo(e);
          n && (this._handleChange({
            instances: {
              [n.instanceId]: null
            }
          }), this._instanceInfos.delete(e), this._aliveInstances.delete(n.instanceId));
        }
        handleAutorunDependencyChanged(e, n, i) {
          const r = this._getAutorunInfo(e);
          r && r.changedObservables.add(n);
        }
        handleAutorunStarted(e) {}
        handleAutorunFinished(e) {
          const n = this._getAutorunInfo(e);
          n && (n.changedObservables.clear(), n.updateCount++, this._handleChange({
            instances: {
              [n.instanceId]: {
                runCount: n.updateCount
              }
            }
          }));
        }
        handleDerivedDependencyChanged(e, n, i) {
          const r = this._getObservableInfo(e);
          r && r.changedObservables.add(n);
        }
        _handleDerivedRecomputed(e, n) {
          const i = this._getObservableInfo(e);
          if (!i) return;
          const r = rnt(n.newValue, 30);
          i.updateCount++, i.changedObservables.clear(), i.lastValue = r, i.listenerCount > 0 && this._handleChange({
            instances: {
              [i.instanceId]: {
                formattedValue: r,
                recomputationCount: i.updateCount
              }
            }
          });
        }
        handleDerivedCleared(e) {
          const n = this._getObservableInfo(e);
          n && (n.lastValue = void 0, n.changedObservables.clear(), n.listenerCount > 0 && this._handleChange({
            instances: {
              [n.instanceId]: {
                formattedValue: void 0
              }
            }
          }));
        }
        handleBeginTransaction(e) {
          this._activeTransactions.add(e);
        }
        handleEndTransaction(e) {
          this._activeTransactions.delete(e);
        }
      }, jVo._instance = void 0, oXd = jVo;
    }
  }),
  aXd,
  xl1 = L({
    "index.js"() {
      "use strict";

      E(), rl1(), EIr(), nnt(), Mvn(), al1(), cl1(), VAe(), u7t(), eXd(), Il1(), mY(), Qa1(fl1), aXd = !1, aXd && IVo(new UVo()), dD && dD.VSCODE_DEV_DEBUG && IVo(oXd.getInstance());
    }
  }),
  Qc = L({
    "observable.js"() {
      "use strict";

      E(), xl1();
    }
  });
function Al1(t) {
  return p7t.has(t);
}
function lXd() {
  return new mXd();
}
function mP(t = Ut.document.head, e, n) {
  const i = document.createElement("style");
  if (i.type = "text/css", i.media = "screen", e?.(i), t.appendChild(i), n && n.add(On(() => i.remove())), t === Ut.document.head) {
    const r = new Set();
    p7t.set(i, r), n && n.add(On(() => p7t.delete(i)));
    for (const {
      window: s,
      disposables: o
    } of qte()) {
      if (s === Ut) continue;
      const a = o.add(cXd(i, r, s));
      n?.add(a);
    }
  }
  return i;
}
function Rl1(t) {
  const e = new Pt();
  for (const [n, i] of p7t) e.add(cXd(n, i, t));
  return e;
}
function cXd(t, e, n) {
  var i = [];
  try {
    const o = hXd(i, new jbr(new Pt())),
      a = t.cloneNode(!0);
    n.document.head.appendChild(a), o.value.add(On(() => a.remove()));
    for (const l of dXd(t)) a.sheet?.insertRule(l.cssText, a.sheet?.cssRules.length);
    return o.value.add(aoe.observe(t, o.value, {
      childList: !0
    })(() => {
      a.textContent = t.textContent;
    })), e.add(a), o.value.add(On(() => e.delete(a))), o.transferOut();
  } catch (o) {
    var r = o,
      s = !0;
  } finally {
    pXd(i, r, s);
  }
}
function uXd() {
  return xIr || (xIr = mP()), xIr;
}
function dXd(t) {
  return t?.sheet?.rules ? t.sheet.rules : t?.sheet?.cssRules ? t.sheet.cssRules : [];
}
function soe(t, e, n = uXd()) {
  if (!(!n || !e)) {
    n.sheet?.insertRule(`${t} {${e}}`, 0);
    for (const i of p7t.get(n) ?? []) soe(t, e, i);
  }
}
function snt(t, e = uXd()) {
  if (!e) return;
  const n = dXd(e),
    i = [];
  for (let r = 0; r < n.length; r++) {
    const s = n[r];
    Pl1(s) && s.selectorText.indexOf(t) !== -1 && i.push(r);
  }
  for (let r = i.length - 1; r >= 0; r--) e.sheet?.deleteRule(i[r]);
  for (const r of p7t.get(e) ?? []) snt(t, r);
}
function Pl1(t) {
  return typeof t.selectorText == "string";
}
var $Vo,
  HVo,
  hXd,
  pXd,
  p7t,
  mXd,
  xIr,
  B3 = L({
    "domStylesheets.js"() {
      "use strict";

      E(), Ve(), qn(), Ns(), $Vo = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), HVo = t => {
        throw TypeError(t);
      }, hXd = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && HVo("Object expected");
          var i, r;
          n && (i = e[$Vo("asyncDispose")]), i === void 0 && (i = e[$Vo("dispose")], n && (r = i)), typeof i != "function" && HVo("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, pXd = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, p7t = new Map(), mXd = class extends at {
        constructor() {
          super(...arguments), this._currentCssStyle = "", this._styleSheet = void 0;
        }
        setStyle(t) {
          t !== this._currentCssStyle && (this._currentCssStyle = t, this._styleSheet ? this._styleSheet.innerText = t : this._styleSheet = mP(Ut.document.head, e => e.innerText = t, this._store));
        }
        dispose() {
          super.dispose(), this._styleSheet = void 0;
        }
      }, xIr = null;
    }
  });
function Ml1(t) {
  const e = new Pt(),
    n = e.add(lXd());
  return e.add(eh(i => {
    n.setStyle(t.read(i));
  })), e;
}
var Dl1 = L({
  "domObservable.js"() {
    "use strict";

    E(), Ve(), Qc(), B3();
  }
});
function fXd(t, e) {
  Oyt(t) ? t.setAttribute("class", e) : t.className = e;
}
function gXd(t, e, n) {
  if (m7t(t)) {
    n(t.read(e));
    return;
  }
  if (Array.isArray(t)) {
    for (const i of t) gXd(i, e, n);
    return;
  }
  n(t);
}
function vXd(t, e) {
  let n = "";
  return gXd(t, e, i => {
    i && (n.length === 0 ? n = i : n += " " + i);
  }), n;
}
function _Xd(t) {
  return m7t(t) ? !0 : Array.isArray(t) ? t.some(e => _Xd(e)) : !1;
}
function bXd(t) {
  return typeof t == "number" ? t + "px" : t;
}
function yXd(t) {
  return m7t(t) ? !0 : Array.isArray(t) ? t.some(e => yXd(e)) : !1;
}
function SXd(t, e, n) {
  n == null ? t.removeAttribute(WVo(e)) : t.setAttribute(WVo(e), String(n));
}
function WVo(t) {
  return t.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}
function m7t(t) {
  return t && typeof t == "object" && t.read !== void 0 && t.reportChanges !== void 0;
}
var P_,
  kXd,
  wXd,
  CXd,
  Nl1 = L({
    "n.js"() {
      "use strict";

      E(), bi(), Ve(), Qc(), qn(), (t => {
        function e(r = void 0) {
          return (s, o, a) => {
            const l = o.class;
            delete o.class;
            const c = o.ref;
            delete o.ref;
            const u = o.obsRef;
            return delete o.obsRef, new CXd(s, c, u, r, l, o, a);
          };
        }
        function n(r, s = void 0) {
          const o = e(s);
          return (a, l) => o(r, a, l);
        }
        t.div = n("div"), t.elem = e(void 0), t.svg = n("svg", "http://www.w3.org/2000/svg"), t.svgElem = e("http://www.w3.org/2000/svg");
        function i() {
          let r;
          const s = function (o) {
            r = o;
          };
          return Object.defineProperty(s, "element", {
            get() {
              if (!r) throw new Ph("Make sure the ref is set before accessing the element. Maybe wrong initialization order?");
              return r;
            }
          }), s;
        }
        t.ref = i;
      })(P_ || (P_ = {})), kXd = class Uly {
        constructor(e, n, i, r, s, o, a) {
          this._deriveds = [], this._element = r ? document.createElementNS(r, e) : document.createElement(e), n && n(this._element), i && this._deriveds.push(Jde((c, u) => {
            i(this), u.add({
              dispose: () => {
                i(null);
              }
            });
          })), s && (_Xd(s) ? this._deriveds.push(ea(this, c => {
            fXd(this._element, vXd(s, c));
          })) : fXd(this._element, vXd(s, void 0)));
          for (const [c, u] of Object.entries(o)) if (c === "style") for (const [d, h] of Object.entries(u)) {
            const p = WVo(d);
            m7t(h) ? this._deriveds.push(A8({
              owner: this,
              debugName: () => `set.style.${p}`
            }, f => {
              this._element.style.setProperty(p, bXd(h.read(f)));
            })) : this._element.style.setProperty(p, bXd(h));
          } else c === "tabIndex" ? m7t(u) ? this._deriveds.push(ea(this, d => {
            this._element.tabIndex = u.read(d);
          })) : this._element.tabIndex = u : c.startsWith("on") ? this._element[c] = u : m7t(u) ? this._deriveds.push(A8({
            owner: this,
            debugName: () => `set.${c}`
          }, d => {
            SXd(this._element, c, u.read(d));
          })) : SXd(this._element, c, u);
          if (a) {
            let c = function (d, h) {
              return m7t(h) ? c(d, h.read(d)) : Array.isArray(h) ? h.flatMap(p => c(d, p)) : h instanceof Uly ? (d && h.readEffect(d), [h._element]) : h ? [h] : [];
            };
            var l = c;
            const u = ea(this, d => {
              this._element.replaceChildren(...c(d, a));
            });
            this._deriveds.push(u), yXd(a) || u.get();
          }
        }
        readEffect(e) {
          for (const n of this._deriveds) n.read(e);
        }
        keepUpdated(e) {
          return ea(n => {
            this.readEffect(n);
          }).recomputeInitiallyAndOnChange(e), this;
        }
        toDisposableLiveElement() {
          const e = new Pt();
          return this.keepUpdated(e), new wXd(this._element, e);
        }
      }, wXd = class {
        constructor(t, e) {
          this.element = t, this._disposable = e;
        }
        dispose() {
          this._disposable.dispose();
        }
      }, CXd = class extends kXd {
        constructor() {
          super(...arguments), this._isHovered = void 0, this._didMouseMoveDuringHover = void 0;
        }
        get element() {
          return this._element;
        }
        get isHovered() {
          if (!this._isHovered) {
            const t = Sc("hovered", !1);
            this._element.addEventListener("mouseenter", e => t.set(!0, void 0)), this._element.addEventListener("mouseleave", e => t.set(!1, void 0)), this._isHovered = t;
          }
          return this._isHovered;
        }
        get didMouseMoveDuringHover() {
          if (!this._didMouseMoveDuringHover) {
            let t = !1;
            const e = Sc("didMouseMoveDuringHover", !1);
            this._element.addEventListener("mouseenter", n => {
              t = !0;
            }), this._element.addEventListener("mousemove", n => {
              t && e.set(!0, void 0);
            }), this._element.addEventListener("mouseleave", n => {
              t = !1, e.set(!1, void 0);
            }), this._didMouseMoveDuringHover = e;
          }
          return this._didMouseMoveDuringHover;
        }
      };
    }
  });
function ay(t) {
  t.replaceChildren();
}
function si(t, e, n, i) {
  return new VXd(t, e, n, i);
}
function TXd(t, e) {
  return function (n) {
    return e(new rT(t, n));
  };
}
function Ll1(t) {
  return function (e) {
    return t(new tv(e));
  };
}
function AIr(t, e, n) {
  return si(t, pY && jte.pointerEvents ? Mr.POINTER_DOWN : Mr.MOUSE_DOWN, e, n);
}
function Ol1(t, e, n) {
  return si(t, pY && jte.pointerEvents ? Mr.POINTER_MOVE : Mr.MOUSE_MOVE, e, n);
}
function EXd(t, e, n) {
  return si(t, pY && jte.pointerEvents ? Mr.POINTER_UP : Mr.MOUSE_UP, e, n);
}
function _4(t, e, n) {
  return Pei(t, e, n);
}
function ont(t, e, n, i) {
  let r = 0;
  const s = t.setInterval(() => {
      r++, (typeof i == "number" && r >= i || e() === !0) && o.dispose();
    }, n),
    o = On(() => {
      t.clearInterval(s);
    });
  return o;
}
function IXd(t, e) {
  return sT(t, e, 1e4);
}
function xXd(t, e) {
  return sT(t, e, -1e4);
}
async function AXd(t, e = 500) {
  const n = performance.now() + e;
  for (;;) {
    await new Promise(s => {
      t.requestAnimationFrame(() => {
        t.requestAnimationFrame(() => s());
      });
    });
    const i = t.document.getAnimations().filter(Fl1),
      r = n - performance.now();
    if (i.length === 0 || r <= 0) return;
    await Promise.race([Promise.allSettled(i.map(s => s.finished)), new Promise(s => t.setTimeout(s, r))]);
  }
}
function Fl1(t) {
  return t.playState === "running" && t.effect?.getTiming().iterations !== 1 / 0;
}
function Dyt(t) {
  return Qr(t).getComputedStyle(t, null);
}
function ehe(t, e, n) {
  const i = Qr(t),
    r = i.document;
  if (t !== r.body) return new ed(t.clientWidth, t.clientHeight);
  if (pY && i?.visualViewport) return new ed(i.visualViewport.width, i.visualViewport.height);
  if (i?.innerWidth && i.innerHeight) return new ed(i.innerWidth, i.innerHeight);
  if (r.body && r.body.clientWidth && r.body.clientHeight) return new ed(r.body.clientWidth, r.body.clientHeight);
  if (r.documentElement && r.documentElement.clientWidth && r.documentElement.clientHeight) return new ed(r.documentElement.clientWidth, r.documentElement.clientHeight);
  if (n) return ehe(n, e);
  if (e) return e;
  if (w$e.parentWindowId !== void 0) return w$e.parentWindowDimensions !== void 0 ? new ed(w$e.parentWindowDimensions.width, w$e.parentWindowDimensions.height) : new ed(1024, 768);
  throw new Error("Unable to figure out browser width and height");
}
function f7t(t) {
  let e = t.offsetParent,
    n = t.offsetTop,
    i = t.offsetLeft;
  for (; (t = t.parentNode) !== null && t !== t.ownerDocument.body && t !== t.ownerDocument.documentElement;) {
    n -= t.scrollTop;
    const r = qVo(t) ? null : Dyt(t);
    r && (i -= r.direction !== "rtl" ? t.scrollLeft : -t.scrollLeft), t === e && (i += zte.getBorderLeftWidth(t), n += zte.getBorderTopWidth(t), n += t.offsetTop, i += t.offsetLeft, e = t.offsetParent);
  }
  return {
    left: i,
    top: n
  };
}
function Qoi(t, e, n) {
  typeof e == "number" && (t.style.width = `${e}px`), typeof n == "number" && (t.style.height = `${n}px`);
}