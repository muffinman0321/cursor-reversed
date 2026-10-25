var R7c,
  J8g = W({
    "utils.js"() {
      "use strict";

      I(), R7c = class {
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
    }
  }),
  ars,
  M7c,
  e7g = W({
    "devToolsLogger.js"() {
      "use strict";

      I(), $_n(), p9e(), m3t(), T7c(), Z8g(), J8g(), Ir(), Yfe(), ii(), ars = class Oni {
        constructor() {
          this._declarationId = 0, this._instanceId = 0, this._declarations = new Map(), this._instanceInfos = new WeakMap(), this._aliveInstances = new Map(), this._activeTransactions = new Set(), this._channel = Y8g("observableDevTools", () => ({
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
                observers: [...this._aliveInstances.get(t).debugGetObservers()].map(i => this._formatObserver(i)).filter(Pl)
              }),
              getDerivedInfo: t => {
                const n = this._aliveInstances.get(t);
                return {
                  dependencies: [...n.debugGetState().dependencies].map(i => this._formatObservable(i)).filter(Pl),
                  observers: [...n.debugGetObservers()].map(i => this._formatObserver(i)).filter(Pl)
                };
              },
              getAutorunInfo: t => ({
                dependencies: [...this._aliveInstances.get(t).debugGetState().dependencies].map(i => this._formatObservable(i)).filter(Pl)
              }),
              getTransactionState: () => this.getTransactionState(),
              setValue: (t, n) => {
                const i = this._aliveInstances.get(t);
                if (i instanceof _Y) i.debugSetValue(n);else if (i instanceof aYe) i.debugSetValue(n);else if (i instanceof hMe) i.debugSetValue(n);else throw new ld("Observable is not supported");
                const r = [...i.debugGetObservers()];
                for (const s of r) s.beginUpdate(i);
                for (const s of r) s.handleChange(i, void 0);
                for (const s of r) s.endUpdate(i);
              },
              getValue: t => {
                const n = this._aliveInstances.get(t);
                if (n instanceof _Y) return _9e(n.debugGetState().value, 200);
                if (n instanceof aYe) return _9e(n.debugGetState().value, 200);
              }
            }
          })), this._pendingChanges = null, this._changeThrottler = new R7c(), this._fullState = {}, this._flushUpdates = () => {
            this._pendingChanges !== null && (this._channel.api.notifications.handleChange(this._pendingChanges, !1), this._pendingChanges = null);
          };
        }
        static getInstance() {
          return Oni._instance === void 0 && (Oni._instance = new Oni()), Oni._instance;
        }
        getTransactionState() {
          const t = [],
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
            o && t.push(o);
          }
          return {
            names: n.map(s => s.getDebugName() ?? "tx"),
            affected: t
          };
        }
        _getObservableInfo(t) {
          const n = this._instanceInfos.get(t);
          if (!n) {
            Vr(new ld("No info found"));
            return;
          }
          return n;
        }
        _getAutorunInfo(t) {
          const n = this._instanceInfos.get(t);
          if (!n) {
            Vr(new ld("No info found"));
            return;
          }
          return n;
        }
        _getInfo(t, n) {
          if (t instanceof _Y) {
            const i = [...t.debugGetObservers()];
            for (const c of i) n(c);
            const r = this._getObservableInfo(t);
            if (!r) return;
            const s = t.debugGetState(),
              o = {
                name: t.debugName,
                instanceId: r.instanceId,
                updateCount: s.updateCount
              },
              a = [...r.changedObservables].map(c => this._instanceInfos.get(c)?.instanceId).filter(Pl);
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
          } else if (t instanceof p3t) {
            const i = this._getAutorunInfo(t);
            if (!i) return;
            const r = {
                name: t.debugName,
                instanceId: i.instanceId,
                updateCount: i.updateCount
              },
              s = [...i.changedObservables].map(o => this._instanceInfos.get(o).instanceId);
            if (t.debugGetState().isRunning) return {
              ...r,
              type: "autorun",
              state: "updating",
              changedDependencies: s
            };
            switch (t.debugGetState().state) {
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
        _formatObservable(t) {
          const n = this._getObservableInfo(t);
          if (n) return {
            name: t.debugName,
            instanceId: n.instanceId
          };
        }
        _formatObserver(t) {
          if (t instanceof _Y) return {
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
          A7c(this._fullState, t), this._pendingChanges === null ? this._pendingChanges = t : x7c(this._pendingChanges, t), this._changeThrottler.throttle(this._flushUpdates, 10);
        }
        _getDeclarationId(t) {
          let n = !0,
            i;
          const r = Error;
          for (;;) {
            const o = r.stackTraceLimit;
            r.stackTraceLimit = n ? 6 : 20;
            const a = new Error().stack;
            r.stackTraceLimit = o;
            let c = I7c(a, /[/\\]observableInternal[/\\]|\.observe|[/\\]util(s)?\./);
            if (!n && !c && (c = I7c(a, /[/\\]observableInternal[/\\]|\.observe/)), c) {
              i = c;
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
            type: t,
            url: i.fileName,
            line: i.line,
            column: i.column
          }, this._declarations.set(i.id, s), this._handleChange({
            decls: {
              [s.id]: s
            }
          })), s.id;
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
              const r = t instanceof _Y ? "observable/derived" : "observable/value";
              this._aliveInstances.set(i.instanceId, t), this._handleChange({
                instances: {
                  [i.instanceId]: {
                    instanceId: i.instanceId,
                    declarationId: i.declarationId,
                    formattedValue: i.lastValue,
                    type: r,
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
          if (t instanceof _Y) {
            this._handleDerivedRecomputed(t, n);
            return;
          }
          const i = this._getObservableInfo(t);
          i && n.didChange && (i.lastValue = _9e(n.newValue, 30), i.listenerCount > 0 && this._handleChange({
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
          const r = this._getAutorunInfo(t);
          r && r.changedObservables.add(n);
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
          const r = this._getObservableInfo(t);
          r && r.changedObservables.add(n);
        }
        _handleDerivedRecomputed(t, n) {
          const i = this._getObservableInfo(t);
          if (!i) return;
          const r = _9e(n.newValue, 30);
          i.updateCount++, i.changedObservables.clear(), i.lastValue = r, i.listenerCount > 0 && this._handleChange({
            instances: {
              [i.instanceId]: {
                formattedValue: r,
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
      }, ars._instance = void 0, M7c = ars;
    }
  }),
  D7c,
  t7g = W({
    "index.js"() {
      "use strict";

      I(), M8g(), $_n(), p9e(), m3t(), N8g(), F8g(), Yfe(), Egt(), T7c(), e7g(), PW(), C8g(W8g), D7c = !1, D7c && Kis(new ors()), oR && oR.VSCODE_DEV_DEBUG && Kis(M7c.getInstance());
    }
  }),
  Ya = W({
    "observable.js"() {
      "use strict";

      I(), t7g();
    }
  });
function n7g(e) {
  return Agt.has(e);
}
function P7c() {
  return new U7c();
}
function pS(e = rn.document.head, t, n) {
  const i = document.createElement("style");
  if (i.type = "text/css", i.media = "screen", t?.(i), e.appendChild(i), n && n.add(en(() => i.remove())), e === rn.document.head) {
    const r = new Set();
    Agt.set(i, r), n && n.add(en(() => Agt.delete(i)));
    for (const {
      window: s,
      disposables: o
    } of TV()) {
      if (s === rn) continue;
      const a = o.add(L7c(i, r, s));
      n?.add(a);
    }
  }
  return i;
}
function i7g(e) {
  const t = new We();
  for (const [n, i] of Agt) t.add(L7c(n, i, e));
  return t;
}
function L7c(e, t, n) {
  var i = [];
  try {
    const o = F7c(i, new kFt(new We())),
      a = e.cloneNode(!0);
    n.document.head.appendChild(a), o.value.add(en(() => a.remove()));
    for (const c of O7c(e)) a.sheet?.insertRule(c.cssText, a.sheet?.cssRules.length);
    return o.value.add(EU.observe(e, o.value, {
      childList: !0
    })(() => {
      a.textContent = e.textContent;
    })), t.add(a), o.value.add(en(() => t.delete(a))), o.transferOut();
  } catch (o) {
    var r = o,
      s = !0;
  } finally {
    B7c(i, r, s);
  }
}
function N7c() {
  return LSi || (LSi = pS()), LSi;
}
function O7c(e) {
  return e?.sheet?.rules ? e.sheet.rules : e?.sheet?.cssRules ? e.sheet.cssRules : [];
}
function FW(e, t, n = N7c()) {
  if (!(!n || !t)) {
    n.sheet?.insertRule(`${e} {${t}}`, 0);
    for (const i of Agt.get(n) ?? []) FW(e, t, i);
  }
}
function b9e(e, t = N7c()) {
  if (!t) return;
  const n = O7c(t),
    i = [];
  for (let r = 0; r < n.length; r++) {
    const s = n[r];
    r7g(s) && s.selectorText.indexOf(e) !== -1 && i.push(r);
  }
  for (let r = i.length - 1; r >= 0; r--) t.sheet?.deleteRule(i[r]);
  for (const r of Agt.get(t) ?? []) b9e(e, r);
}
function r7g(e) {
  return typeof e.selectorText == "string";
}
var crs,
  lrs,
  F7c,
  B7c,
  Agt,
  U7c,
  LSi,
  cw = W({
    "domStylesheets.js"() {
      "use strict";

      I(), we(), Jt(), ro(), crs = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), lrs = e => {
        throw TypeError(e);
      }, F7c = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && lrs("Object expected");
          var i, r;
          n && (i = t[crs("asyncDispose")]), i === void 0 && (i = t[crs("dispose")], n && (r = i)), typeof i != "function" && lrs("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, B7c = (e, t, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
            return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
          },
          r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = e.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
            } catch (c) {
              r(c);
            }
            if (n) throw t;
          };
        return s();
      }, Agt = new Map(), U7c = class extends Ee {
        constructor() {
          super(...arguments), this._currentCssStyle = "", this._styleSheet = void 0;
        }
        setStyle(e) {
          e !== this._currentCssStyle && (this._currentCssStyle = e, this._styleSheet ? this._styleSheet.innerText = e : this._styleSheet = pS(rn.document.head, t => t.innerText = e, this._store));
        }
        dispose() {
          super.dispose(), this._styleSheet = void 0;
        }
      }, LSi = null;
    }
  });
function s7g(e) {
  const t = new We(),
    n = t.add(P7c());
  return t.add(Kc(i => {
    n.setStyle(e.read(i));
  })), t;
}
var o7g = W({
  "domObservable.js"() {
    "use strict";

    I(), we(), Ya(), cw();
  }
});
function $7c(e, t) {
  mrs(e) ? e.setAttribute("class", t) : e.className = t;
}
function H7c(e, t, n) {
  if (Rgt(e)) {
    n(e.read(t));
    return;
  }
  if (Array.isArray(e)) {
    for (const i of e) H7c(i, t, n);
    return;
  }
  n(e);
}
function W7c(e, t) {
  let n = "";
  return H7c(e, t, i => {
    i && (n.length === 0 ? n = i : n += " " + i);
  }), n;
}
function G7c(e) {
  return Rgt(e) ? !0 : Array.isArray(e) ? e.some(t => G7c(t)) : !1;
}
function j7c(e) {
  return typeof e == "number" ? e + "px" : e;
}
function V7c(e) {
  return Rgt(e) ? !0 : Array.isArray(e) ? e.some(t => V7c(t)) : !1;
}
function q7c(e, t, n) {
  n == null ? e.removeAttribute(urs(t)) : e.setAttribute(urs(t), String(n));
}
function urs(e) {
  return e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}
function Rgt(e) {
  return e && typeof e == "object" && e.read !== void 0 && e.reportChanges !== void 0;
}
var Qg,
  z7c,
  K7c,
  Y7c,
  a7g = W({
    "n.js"() {
      "use strict";

      I(), ii(), we(), Ya(), Jt(), (e => {
        function t(r = void 0) {
          return (s, o, a) => {
            const c = o.class;
            delete o.class;
            const l = o.ref;
            delete o.ref;
            const u = o.obsRef;
            return delete o.obsRef, new Y7c(s, l, u, r, c, o, a);
          };
        }
        function n(r, s = void 0) {
          const o = t(s);
          return (a, c) => o(r, a, c);
        }
        e.div = n("div"), e.elem = t(void 0), e.svg = n("svg", "http://www.w3.org/2000/svg"), e.svgElem = t("http://www.w3.org/2000/svg");
        function i() {
          let r;
          const s = function (o) {
            r = o;
          };
          return Object.defineProperty(s, "element", {
            get() {
              if (!r) throw new ld("Make sure the ref is set before accessing the element. Maybe wrong initialization order?");
              return r;
            }
          }), s;
        }
        e.ref = i;
      })(Qg || (Qg = {})), z7c = class uKm {
        constructor(t, n, i, r, s, o, a) {
          this._deriveds = [], this._element = r ? document.createElementNS(r, t) : document.createElement(t), n && n(this._element), i && this._deriveds.push(lee((l, u) => {
            i(this), u.add({
              dispose: () => {
                i(null);
              }
            });
          })), s && (G7c(s) ? this._deriveds.push(Os(this, l => {
            $7c(this._element, W7c(s, l));
          })) : $7c(this._element, W7c(s, void 0)));
          for (const [l, u] of Object.entries(o)) if (l === "style") for (const [h, p] of Object.entries(u)) {
            const g = urs(h);
            Rgt(p) ? this._deriveds.push(O3({
              owner: this,
              debugName: () => `set.style.${g}`
            }, f => {
              this._element.style.setProperty(g, j7c(p.read(f)));
            })) : this._element.style.setProperty(g, j7c(p));
          } else l === "tabIndex" ? Rgt(u) ? this._deriveds.push(Os(this, h => {
            this._element.tabIndex = u.read(h);
          })) : this._element.tabIndex = u : l.startsWith("on") ? this._element[l] = u : Rgt(u) ? this._deriveds.push(O3({
            owner: this,
            debugName: () => `set.${l}`
          }, h => {
            q7c(this._element, l, u.read(h));
          })) : q7c(this._element, l, u);
          if (a) {
            let l = function (h, p) {
              return Rgt(p) ? l(h, p.read(h)) : Array.isArray(p) ? p.flatMap(g => l(h, g)) : p instanceof uKm ? (h && p.readEffect(h), [p._element]) : p ? [p] : [];
            };
            var c = l;
            const u = Os(this, h => {
              this._element.replaceChildren(...l(h, a));
            });
            this._deriveds.push(u), V7c(a) || u.get();
          }
        }
        readEffect(t) {
          for (const n of this._deriveds) n.read(t);
        }
        keepUpdated(t) {
          return Os(n => {
            this.readEffect(n);
          }).recomputeInitiallyAndOnChange(t), this;
        }
        toDisposableLiveElement() {
          const t = new We();
          return this.keepUpdated(t), new K7c(this._element, t);
        }
      }, K7c = class {
        constructor(e, t) {
          this.element = e, this._disposable = t;
        }
        dispose() {
          this._disposable.dispose();
        }
      }, Y7c = class extends z7c {
        constructor() {
          super(...arguments), this._isHovered = void 0, this._didMouseMoveDuringHover = void 0;
        }
        get element() {
          return this._element;
        }
        get isHovered() {
          if (!this._isHovered) {
            const e = Qo("hovered", !1);
            this._element.addEventListener("mouseenter", t => e.set(!0, void 0)), this._element.addEventListener("mouseleave", t => e.set(!1, void 0)), this._isHovered = e;
          }
          return this._isHovered;
        }
        get didMouseMoveDuringHover() {
          if (!this._didMouseMoveDuringHover) {
            let e = !1;
            const t = Qo("didMouseMoveDuringHover", !1);
            this._element.addEventListener("mouseenter", n => {
              e = !0;
            }), this._element.addEventListener("mousemove", n => {
              e && t.set(!0, void 0);
            }), this._element.addEventListener("mouseleave", n => {
              e = !1, t.set(!1, void 0);
            }), this._didMouseMoveDuringHover = t;
          }
          return this._didMouseMoveDuringHover;
        }
      };
    }
  });
function Hd(e) {
  e.replaceChildren();
}
function Yt(e, t, n, i) {
  return new p$c(e, t, n, i);
}
function drs(e, t) {
  return function (n) {
    return t(new sb(e, n));
  };
}
function c7g(e) {
  return function (t) {
    return e(new Cu(t));
  };
}
function G_n(e, t, n) {
  return Yt(e, tN && l$.pointerEvents ? On.POINTER_DOWN : On.MOUSE_DOWN, t, n);
}
function X7c(e, t, n) {
  return Yt(e, tN && l$.pointerEvents ? On.POINTER_MOVE : On.MOUSE_MOVE, t, n);
}
function j_n(e, t, n) {
  return Yt(e, tN && l$.pointerEvents ? On.POINTER_UP : On.MOUSE_UP, t, n);
}
function YO(e, t, n) {
  return i_n(e, t, n);
}
function pMe(e, t, n, i) {
  let r = 0;
  const s = e.setInterval(() => {
      r++, (typeof i == "number" && r >= i || t() === !0) && o.dispose();
    }, n),
    o = en(() => {
      e.clearInterval(s);
    });
  return o;
}
function Z7c(e, t) {
  return E_(e, t, 1e4);
}
function b3t(e, t) {
  return E_(e, t, -1e4);
}
async function Q7c(e, t = 500) {
  const n = performance.now() + t;
  for (;;) {
    await new Promise(s => {
      e.requestAnimationFrame(() => {
        e.requestAnimationFrame(() => s());
      });
    });
    const i = e.document.getAnimations().filter(l7g),
      r = n - performance.now();
    if (i.length === 0 || r <= 0) return;
    await Promise.race([Promise.allSettled(i.map(s => s.finished)), new Promise(s => e.setTimeout(s, r))]);
  }
}
function l7g(e) {
  return e.playState === "running" && e.effect?.getTiming().iterations !== 1 / 0;
}
function Mgt(e) {
  return Ii(e).getComputedStyle(e, null);
}
function wV(e, t, n) {
  const i = Ii(e),
    r = i.document;
  if (e !== r.body) return new Pc(e.clientWidth, e.clientHeight);
  if (tN && i?.visualViewport) return new Pc(i.visualViewport.width, i.visualViewport.height);
  if (i?.innerWidth && i.innerHeight) return new Pc(i.innerWidth, i.innerHeight);
  if (r.body && r.body.clientWidth && r.body.clientHeight) return new Pc(r.body.clientWidth, r.body.clientHeight);
  if (r.documentElement && r.documentElement.clientWidth && r.documentElement.clientHeight) return new Pc(r.documentElement.clientWidth, r.documentElement.clientHeight);
  if (n) return wV(n, t);
  if (t) return t;
  if (aMe.parentWindowId !== void 0) return aMe.parentWindowDimensions !== void 0 ? new Pc(aMe.parentWindowDimensions.width, aMe.parentWindowDimensions.height) : new Pc(1024, 768);
  throw new Error("Unable to figure out browser width and height");
}
function Dgt(e) {
  let t = e.offsetParent,
    n = e.offsetTop,
    i = e.offsetLeft;
  for (; (e = e.parentNode) !== null && e !== e.ownerDocument.body && e !== e.ownerDocument.documentElement;) {
    n -= e.scrollTop;
    const r = prs(e) ? null : Mgt(e);
    r && (i -= r.direction !== "rtl" ? e.scrollLeft : -e.scrollLeft), e === t && (i += EV.getBorderLeftWidth(e), n += EV.getBorderTopWidth(e), n += e.offsetTop, i += e.offsetLeft, t = e.offsetParent);
  }
  return {
    left: i,
    top: n
  };
}
function y3t(e, t, n) {
  typeof t == "number" && (e.style.width = `${t}px`), typeof n == "number" && (e.style.height = `${n}px`);
}
function J7c(e, t, n, i, r, s = "absolute") {
  typeof t == "number" && (e.style.top = `${t}px`), typeof n == "number" && (e.style.right = `${n}px`), typeof i == "number" && (e.style.bottom = `${i}px`), typeof r == "number" && (e.style.left = `${r}px`), e.style.position = s;
}
function Nk(e) {
  const t = e.getBoundingClientRect(),
    n = Ii(e);
  return {
    left: t.left + n.scrollX,
    top: t.top + n.scrollY,
    width: t.width,
    height: t.height
  };
}
function NSi(e) {
  let t = e,
    n = 1;
  do {
    const i = Mgt(t).zoom;
    i != null && i !== "1" && (n *= i), t = t.parentElement;
  } while (t !== null && t !== t.ownerDocument.documentElement);
  return n;
}
function $P(e) {
  const t = EV.getMarginLeft(e) + EV.getMarginRight(e);
  return e.offsetWidth + t;
}
function y9e(e) {
  const t = EV.getBorderLeftWidth(e) + EV.getBorderRightWidth(e),
    n = EV.getPaddingLeft(e) + EV.getPaddingRight(e);
  return e.offsetWidth - t - n;
}
function u7g(e) {
  const t = EV.getMarginLeft(e) + EV.getMarginRight(e);
  return e.scrollWidth + t;
}
function Pgt(e) {
  const t = EV.getBorderTopWidth(e) + EV.getBorderBottomWidth(e),
    n = EV.getPaddingTop(e) + EV.getPaddingBottom(e);
  return e.offsetHeight - t - n;
}
function uee(e) {
  const t = EV.getMarginTop(e) + EV.getMarginBottom(e);
  return e.offsetHeight + t;
}
function d7g(e, t) {
  if (e === null) return 0;
  const n = Dgt(e),
    i = Dgt(t);
  return n.left - i.left;
}
function hrs(e, t) {
  const n = t.map(r => Math.max(u7g(r), $P(r)) + d7g(r, e) || 0);
  return Math.max(...n);
}
function lw(e, t) {
  return !!t?.contains(e);
}
function V_n(e, t) {
  e.dataset[yrs] = t.id;
}
function h7g(e) {
  const t = e.dataset[yrs];
  return typeof t == "string" ? e.ownerDocument.getElementById(t) : null;
}
function p7g(e, t) {
  let n = e;
  for (; n;) {
    if (n === t) return !0;
    if (cu(n)) {
      const i = h7g(n);
      if (i) {
        n = i;
        continue;
      }
    }
    n = n.parentNode;
  }
  return !1;
}
function uue(e, t, n) {
  for (; e && e.nodeType === e.ELEMENT_NODE;) {
    if (e.classList.contains(t)) return e;
    if (n) {
      if (typeof n == "string") {
        if (e.classList.contains(n)) return null;
      } else if (e === n) return null;
    }
    e = e.parentNode;
  }
  return null;
}
function OSi(e, t, n) {
  return !!uue(e, t, n);
}
function prs(e) {
  return e && !!e.host && !!e.mode;
}
function q_n(e) {
  return !!lYe(e);
}
function lYe(e) {
  for (; e.parentNode;) {
    if (e === e.ownerDocument?.body) return null;
    e = e.parentNode;
  }
  return prs(e) ? e : null;
}
function m7g(e, t) {
  const n = e.target;
  if (t.contains(n)) return !0;
  const i = e.composedPath();
  return i.length > 0 && i.includes(t);
}
function mS() {
  let e = _C().activeElement;
  for (; e?.shadowRoot;) e = e.shadowRoot.activeElement;
  return e;
}
function yD(e) {
  return mS() === e;
}
function SM(e) {
  return lw(mS(), e);
}
function e$c(e) {
  return e.ownerDocument === _C();
}
function _C() {
  return Y_n() <= 1 ? rn.document : Array.from(TV()).map(({
    window: t
  }) => t.document).find(t => t.hasFocus()) ?? rn.document;
}
function ua() {
  return _C().defaultView?.window ?? rn;
}
function t$c(e = rn.document.head) {
  return n$c("meta", e);
}
function g7g(e = rn.document.head) {
  return n$c("link", e);
}
function n$c(e, t = rn.document.head) {
  const n = document.createElement(e);
  return t.appendChild(n), n;
}
function cu(e) {
  return e instanceof HTMLElement || e instanceof Ii(e).HTMLElement;
}
function i$c(e) {
  return e instanceof HTMLAnchorElement || e instanceof Ii(e).HTMLAnchorElement;
}
function Lgt(e) {
  return e instanceof HTMLTextAreaElement || e instanceof Ii(e).HTMLTextAreaElement;
}
function z_n(e) {
  return e instanceof HTMLInputElement || e instanceof Ii(e).HTMLInputElement;
}
function f7g(e) {
  return e instanceof HTMLSelectElement || e instanceof Ii(e).HTMLSelectElement;
}
function r$c(e) {
  return e instanceof HTMLDivElement || e instanceof Ii(e).HTMLDivElement;
}
function mrs(e) {
  return e instanceof SVGElement || e instanceof Ii(e).SVGElement;
}
function k6(e) {
  return e instanceof MouseEvent || e instanceof Ii(e).MouseEvent;
}
function CV(e) {
  return e instanceof KeyboardEvent || e instanceof Ii(e).KeyboardEvent;
}
function s$c(e) {
  return e instanceof PointerEvent || e instanceof Ii(e).PointerEvent;
}
function v7g(e) {
  return e instanceof DragEvent || e instanceof Ii(e).DragEvent;
}
function o$c(e) {
  const t = e;
  return !!(t && typeof t.preventDefault == "function" && typeof t.stopPropagation == "function");
}
function _7g(e) {
  const t = [];
  for (let n = 0; e && e.nodeType === e.ELEMENT_NODE; n++) t[n] = e.scrollTop, e = e.parentNode;
  return t;
}
function b7g(e, t) {
  for (let n = 0; e && e.nodeType === e.ELEMENT_NODE; n++) e.scrollTop !== t[n] && (e.scrollTop = t[n]), e = e.parentNode;
}
function uw(e) {
  return new m$c(e);
}
function a$c(e, t) {
  return e.after(t), t;
}
function Ze(e, ...t) {
  if (e.append(...t), t.length === 1 && typeof t[0] != "string") return t[0];
}
function BCe(e, t) {
  return e.insertBefore(t, e.firstChild), t;
}
function Cp(e, ...t) {
  e.replaceChildren(...t);
}
function c$c(e, t, n, ...i) {
  const r = g$c.exec(t);
  if (!r) throw new Error("Bad use of emmet");
  const s = r[1] || "div";
  let o;
  return e !== "http://www.w3.org/1999/xhtml" ? o = document.createElementNS(e, s) : o = document.createElement(s), r[3] && (o.id = r[3]), r[4] && (o.className = r[4].replace(/\./g, " ").trim()), n && Object.entries(n).forEach(([a, c]) => {
    typeof c > "u" || (/^on\w+$/.test(a) ? o[a] = c : a === "selected" ? c && o.setAttribute(a, "true") : o.setAttribute(a, c));
  }), o.append(...i), o;
}
function ze(e, t, ...n) {
  return c$c("http://www.w3.org/1999/xhtml", e, t, ...n);
}
function FSi(e, ...t) {
  e ? Jg(...t) : xp(...t);
}
function Jg(...e) {
  for (const t of e) t.style.display = "", t.removeAttribute("aria-hidden");
}
function xp(...e) {
  for (const t of e) t.style.display = "none", t.setAttribute("aria-hidden", "true");
}
function l$c(e) {
  return t => {
    t.preventDefault(), t.stopPropagation(), e(t);
  };
}
function y7g(e) {
  return new Promise(t => {
    if (e.document.readyState === "complete" || e.document && e.document.body !== null) t(void 0);else {
      const i = () => {
        e.window.removeEventListener("DOMContentLoaded", i, !1), t();
      };
      e.window.addEventListener("DOMContentLoaded", i, !1);
    }
  });
}
function BSi(e, t) {
  const n = e.devicePixelRatio * t;
  return Math.max(1, Math.floor(n)) / e.devicePixelRatio;
}
function S7g(e) {
  rn.open(e, "_blank", "noopener");
}
function u$c(e, t) {
  const n = () => {
    t(), i = E_(e, n);
  };
  let i = E_(e, n);
  return en(() => i.dispose());
}
function k7g(e, t) {
  let n;
  if (Ae.isUri(e)) n = e.toString(!0);else {
    const s = new Blob([e]);
    n = URL.createObjectURL(s), setTimeout(() => URL.revokeObjectURL(n));
  }
  const i = ua(),
    r = document.createElement("a");
  i.document.body.appendChild(r), r.download = t, r.href = n, r.click(), setTimeout(() => r.remove());
}
function w7g() {
  return new Promise(e => {
    const t = ua(),
      n = document.createElement("input");
    t.document.body.appendChild(n), n.type = "file", n.multiple = !0, It.once(It.fromDOMEventEmitter(n, "input"))(() => {
      e(n.files ?? void 0);
    }), n.click(), setTimeout(() => n.remove());
  });
}
function grs(e, t = !1) {
  const n = document.createElement("a");
  return aue.addHook("afterSanitizeAttributes", i => {
    for (const r of ["href", "src"]) if (i.hasAttribute(r)) {
      const s = i.getAttribute(r);
      if (r === "href" && s.startsWith("#")) continue;
      if (n.href = s, !e.includes(n.protocol.replace(/:$/, ""))) {
        if (t && r === "src" && n.href.startsWith("data:")) continue;
        i.removeAttribute(r);
      }
    }
  }), en(() => {
    aue.removeHook("afterSanitizeAttributes");
  });
}
function USi(e, t, n) {
  const i = grs(f$c);
  try {
    const r = aue.sanitize(t, {
      ...v$c,
      ...n
    });
    e.innerHTML = r;
  } finally {
    i.dispose();
  }
}
function C7g(e) {
  const t = new Uint16Array(e.length);
  for (let r = 0; r < t.length; r++) t[r] = e.charCodeAt(r);
  let n = "";
  const i = new Uint8Array(t.buffer);
  for (let r = 0; r < i.length; r++) n += String.fromCharCode(i[r]);
  return n;
}
function K_n(e) {
  return btoa(C7g(e));
}
function _u(e, ...t) {
  let n, i;
  Array.isArray(t[0]) ? (n = {}, i = t[0]) : (n = t[0] || {}, i = t[1]);
  const r = krs.exec(e);
  if (!r || !r.groups) throw new Error("Bad use of h");
  const s = r.groups.tag || "div",
    o = document.createElement(s);
  r.groups.id && (o.id = r.groups.id);
  const a = [];
  if (r.groups.class) for (const l of r.groups.class.split(".")) l !== "" && a.push(l);
  if (n.className !== void 0) for (const l of n.className.split(".")) l !== "" && a.push(l);
  a.length > 0 && (o.className = a.join(" "));
  const c = {};
  if (r.groups.name && (c[r.groups.name] = o), i) for (const l of i) cu(l) ? o.appendChild(l) : typeof l == "string" ? o.append(l) : "root" in l && (Object.assign(c, l), o.appendChild(l.root));
  for (const [l, u] of Object.entries(n)) if (l !== "className") if (l === "style") for (const [h, p] of Object.entries(u)) o.style.setProperty($Si(h), typeof p == "number" ? p + "px" : "" + p);else l === "tabIndex" ? o.tabIndex = u : o.setAttribute($Si(l), u.toString());
  return c.root = o, c;
}