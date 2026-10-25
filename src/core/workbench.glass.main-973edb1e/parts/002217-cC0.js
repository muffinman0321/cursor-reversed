function cC0(t) {
  const {
      portalElement: e,
      anchorElement: n,
      placement: i,
      onClose: r,
      sections: s,
      isLoading: o,
      isSearching: a,
      onAddSkill: l
    } = t,
    [c, u] = oxl(!0),
    [d, h] = oxl(0),
    [p, f] = oxl(() => new Set()),
    g = GMn(null);
  g.current = n ?? null;
  const _ = aC0(() => lC0({
      sections: s,
      expandedSections: p,
      isSearching: a,
      hasAddSkill: !!l
    }), [s, p, a, l]),
    b = GMn(_);
  b.current = _;
  const y = GMn(a),
    S = GMn(s),
    k = y.current !== a,
    w = S.current !== s;
  y.current = a, S.current = s, ttg(() => {
    let U = d;
    _ === 0 ? U = null : k || d === null && w ? U = 0 : d !== null && d >= _ && (U = _ - 1), U !== d && h(U);
  }, [d, _, k, w]);
  const T = sxl(U => {
      U.onSelect();
    }, []),
    I = sxl(() => {
      u(!1), r();
    }, [r]),
    A = sxl(U => {
      u(U), U || r();
    }, [r]),
    P = U => {
      const j = apf(s, p, {
        isSearching: a,
        index: U,
        hasAddSkill: !!l
      });
      if (j !== null) switch (j.kind) {
        case "item":
          T(j.item), I();
          break;
        case "addSkill":
          l?.(), I();
          break;
        case "showMore":
          {
            const $ = new Set(p);
            $.has(j.sectionExpansionKey) ? $.delete(j.sectionExpansionKey) : $.add(j.sectionExpansionKey), f($);
            break;
          }
      }
    },
    M = GMn(P);
  M.current = P;
  const N = GMn(d);
  N.current = d, ttg(() => {
    if (!c) return;
    function U(j) {
      const $ = b.current,
        H = j.ctrlKey && !j.metaKey && (j.key === "n" || j.key === "j"),
        W = j.ctrlKey && !j.metaKey && (j.key === "p" || j.key === "k"),
        z = j.key === "ArrowDown" || H,
        K = j.key === "ArrowUp" || W;
      if (z || K) {
        if (j.preventDefault(), j.stopPropagation(), $ === 0) return;
        const G = z ? 1 : -1;
        h(Y => Y === null ? G === 1 ? 0 : $ - 1 : (Y + G + $) % $);
        return;
      }
      switch (j.key) {
        case "Enter":
        case "Tab":
          {
            j.preventDefault(), j.stopPropagation();
            const Y = document.querySelector(".ui-slash-menu__content")?.querySelector('[data-focused="true"]');
            Y ? Y.click() : N.current !== null && M.current(N.current);
            break;
          }
        case "Escape":
          j.preventDefault(), j.stopPropagation(), I();
          break;
      }
    }
    return document.addEventListener("keydown", U, !0), () => {
      document.removeEventListener("keydown", U, !0);
    };
  }, [c, I]);
  const O = {
    open: c,
    onOpenChange: A,
    onClose: I,
    anchorRef: g,
    placement: i,
    sections: s,
    onItemSelect: T,
    selectedIndex: d,
    onSelectedIndexChange: h,
    onAddSkill: l,
    expandedSections: p,
    onExpandedSectionsChange: f,
    isSearching: a,
    virtualized: a,
    preserveSelectedItemOnUpdate: !1,
    isLoading: o
  };
  return etg.createElement(mF, {
    root: e,
    children: etg.createElement($Bk, O)
  });
}
var uC0 = L({
    "SlashMenuWrapper.js"() {
      "use strict";

      E(), lp(), Rt();
    }
  }),
  ZMi,
  ntg,
  JMi = L({
    "terminalCapabilityStore.js"() {
      "use strict";

      E(), qt(), Ve(), ZMi = class extends at {
        constructor() {
          super(...arguments), this._map = new Map(), this._onDidRemoveCapabilityType = this._register(new Ze()), this.onDidRemoveCapabilityType = this._onDidRemoveCapabilityType.event, this._onDidAddCapabilityType = this._register(new Ze()), this.onDidAddCapabilityType = this._onDidAddCapabilityType.event, this._onDidRemoveCapability = this._register(new Ze()), this.onDidRemoveCapability = this._onDidRemoveCapability.event, this._onDidAddCapability = this._register(new Ze()), this.onDidAddCapability = this._onDidAddCapability.event;
        }
        get items() {
          return this._map.keys();
        }
        add(t, e) {
          this._map.set(t, e), this._onDidAddCapabilityType.fire(t), this._onDidAddCapability.fire({
            id: t,
            capability: e
          });
        }
        get(t) {
          return this._map.get(t);
        }
        remove(t) {
          const e = this._map.get(t);
          e && (this._map.delete(t), this._onDidRemoveCapabilityType.fire(t), this._onDidRemoveCapability.fire({
            id: t,
            capability: e
          }));
        }
        has(t) {
          return this._map.has(t);
        }
      }, ntg = class extends at {
        constructor() {
          super(...arguments), this._stores = [], this._onDidRemoveCapabilityType = this._register(new Ze()), this.onDidRemoveCapabilityType = this._onDidRemoveCapabilityType.event, this._onDidAddCapabilityType = this._register(new Ze()), this.onDidAddCapabilityType = this._onDidAddCapabilityType.event, this._onDidRemoveCapability = this._register(new Ze()), this.onDidRemoveCapability = this._onDidRemoveCapability.event, this._onDidAddCapability = this._register(new Ze()), this.onDidAddCapability = this._onDidAddCapability.event;
        }
        get items() {
          return this._items();
        }
        *_items() {
          for (const t of this._stores) for (const e of t.items) yield e;
        }
        has(t) {
          for (const e of this._stores) for (const n of e.items) if (n === t) return !0;
          return !1;
        }
        get(t) {
          for (const e of this._stores) {
            const n = e.get(t);
            if (n) return n;
          }
        }
        add(t) {
          this._stores.push(t);
          for (const e of t.items) this._onDidAddCapabilityType.fire(e), this._onDidAddCapability.fire({
            id: e,
            capability: t.get(e)
          });
          this._register(t.onDidAddCapabilityType(e => this._onDidAddCapabilityType.fire(e))), this._register(t.onDidAddCapability(e => this._onDidAddCapability.fire(e))), this._register(t.onDidRemoveCapabilityType(e => this._onDidRemoveCapabilityType.fire(e))), this._register(t.onDidRemoveCapability(e => this._onDidRemoveCapability.fire(e)));
        }
      };
    }
  });
function _9e(t, e = {}) {
  let n = "";
  return e.excludeLeadingNewLine || (n += `\r
`), n += "\x1B[0m\x1B[7m * ", e.loudFormatting ? n += "\x1B[0;104m" : n += "\x1B[0m", n += ` ${t} \x1B[0m
\r`, n;
}
var rbs = L({
  "terminalStrings.js"() {
    "use strict";

    E();
  }
});
function TXt(t, e, n = hB) {
  if (n === hB || n === _2) return n;
  let i = t.getGroups(2)[n];
  if (!i && n < 9) {
    for (let r = 0; r <= n; r++) {
      const s = t.getGroups(2);
      s[r] || t.addGroup(s[r - 1], BHe(e));
    }
    i = t.getGroups(2)[n];
  }
  return i?.id ?? _2;
}
function EXt(t, e) {
  const n = typeof e == "number" ? t.getGroup(e) : e;
  return t.getGroups(2).indexOf(n ?? t.activeGroup);
}
var oxt = L({
    "editorGroupColumn.js"() {
      "use strict";

      E(), Nd(), $o();
    }
  }),
  axl,
  lxl,
  cxl,
  sbs,
  uxl,
  IXt,
  dxl,
  itg,
  rtg,
  hxl = L({
    "extHostStartupTimings.js"() {
      "use strict";

      E(), qt(), Ve(), axl = "code/timeOrigin", lxl = "code/extHost/willConnectToRenderer", cxl = "code/extHost/didWaitForInitData", sbs = "code/extHost/ready", uxl = "code/extHost/didActivateEagerExtensions", IXt = "localExtHost:", dxl = "user", itg = `${IXt}${dxl}`, rtg = class extends at {
        constructor(t) {
          super(), this._marks = t, this._onDidObserveActivationMark = this._register(new Ze()), this.onDidObserveActivationMark = this._onDidObserveActivationMark.event, this._observedRoles = new Set();
        }
        observe(t) {
          if (!t.startsWith(IXt) || this._marks.getStartTimeForSource(t, uxl) === -1) return;
          const e = t.slice(IXt.length);
          this._observedRoles.has(e) || (this._observedRoles.add(e), this._onDidObserveActivationMark.fire(e));
        }
        getTimingsByRole() {
          const t = [],
            e = new Set();
          for (const [n] of this._marks.getEntries()) {
            if (!n.startsWith(IXt) || e.has(n)) continue;
            e.add(n);
            const i = this._computeForSource(n);
            Object.values(i).some(r => r !== void 0) && t.push({
              role: n.slice(IXt.length),
              ...i
            });
          }
          return t;
        }
        getUserHostTimings() {
          return this._computeForSource(itg);
        }
        _computeForSource(t) {
          const e = n => n === void 0 ? void 0 : Math.round(n);
          return {
            boot: e(this._marks.getDurationIfPresentForSource(t, axl, sbs)),
            bundleLoad: e(this._marks.getDurationIfPresentForSource(t, axl, lxl)),
            waitForInit: this._marks.getDurationIfPresentForSource(t, lxl, cxl),
            init: this._marks.getDurationIfPresentForSource(t, cxl, sbs),
            eagerActivation: this._marks.getDurationIfPresentForSource(t, sbs, uxl)
          };
        }
      };
    }
  });
function pxl(t) {
  ih && (fxl || (fxl = !0, console.warn("Could not create web worker(s). Falling back to loading web worker code in main thread, which might cause UI freezes. Please see https://github.com/microsoft/monaco-editor#faq")), console.warn(t.message));
}
function stg(t) {
  return t[0] === "o" && t[1] === "n" && dAe(t.charCodeAt(2));
}
function otg(t) {
  return /^onDynamic/.test(t) && dAe(t.charCodeAt(9));
}
var mxl,
  atg,
  fxl,
  ltg,
  gxl,
  ctg,
  utg,
  dtg,
  htg,
  ptg,
  mtg = L({
    "webWorker.js"() {
      "use strict";

      E(), bi(), qt(), Ve(), Ri(), Da(), mxl = "default", atg = "$initialize", fxl = !1, ltg = class {
        constructor(t, e, n, i, r) {
          this.vsWorker = t, this.req = e, this.channel = n, this.method = i, this.args = r, this.type = 0;
        }
      }, gxl = class {
        constructor(t, e, n, i) {
          this.vsWorker = t, this.seq = e, this.res = n, this.err = i, this.type = 1;
        }
      }, ctg = class {
        constructor(t, e, n, i, r) {
          this.vsWorker = t, this.req = e, this.channel = n, this.eventName = i, this.arg = r, this.type = 2;
        }
      }, utg = class {
        constructor(t, e, n) {
          this.vsWorker = t, this.req = e, this.event = n, this.type = 3;
        }
      }, dtg = class {
        constructor(t, e) {
          this.vsWorker = t, this.req = e, this.type = 4;
        }
      }, htg = class {
        constructor(t) {
          this._workerId = -1, this._handler = t, this._lastSentReq = 0, this._pendingReplies = Object.create(null), this._pendingEmitters = new Map(), this._pendingEvents = new Map();
        }
        setWorkerId(t) {
          this._workerId = t;
        }
        sendMessage(t, e, n) {
          const i = String(++this._lastSentReq);
          return new Promise((r, s) => {
            this._pendingReplies[i] = {
              resolve: r,
              reject: s
            }, this._send(new ltg(this._workerId, i, t, e, n));
          });
        }
        listen(t, e, n) {
          let i = null;
          const r = new Ze({
            onWillAddFirstListener: () => {
              i = String(++this._lastSentReq), this._pendingEmitters.set(i, r), this._send(new ctg(this._workerId, i, t, e, n));
            },
            onDidRemoveLastListener: () => {
              this._pendingEmitters.delete(i), this._send(new dtg(this._workerId, i)), i = null;
            }
          });
          return r.event;
        }
        handleMessage(t) {
          !t || !t.vsWorker || this._workerId !== -1 && t.vsWorker !== this._workerId || this._handleMessage(t);
        }
        createProxyToRemoteChannel(t, e) {
          const n = {
            get: (i, r) => (typeof r == "string" && !i[r] && (otg(r) ? i[r] = s => this.listen(t, r, s) : stg(r) ? i[r] = this.listen(t, r, void 0) : r.charCodeAt(0) === 36 && (i[r] = async (...s) => (await e?.(), this.sendMessage(t, r, s)))), i[r])
          };
          return new Proxy(Object.create(null), n);
        }
        _handleMessage(t) {
          switch (t.type) {
            case 1:
              return this._handleReplyMessage(t);
            case 0:
              return this._handleRequestMessage(t);
            case 2:
              return this._handleSubscribeEventMessage(t);
            case 3:
              return this._handleEventMessage(t);
            case 4:
              return this._handleUnsubscribeEventMessage(t);
          }
        }
        _handleReplyMessage(t) {
          if (!this._pendingReplies[t.seq]) {
            console.warn("Got reply to unknown seq");
            return;
          }
          const e = this._pendingReplies[t.seq];
          if (delete this._pendingReplies[t.seq], t.err) {
            let n = t.err;
            t.err.$isError && (n = new Error(), n.name = t.err.name, n.message = t.err.message, n.stack = t.err.stack), e.reject(n);
            return;
          }
          e.resolve(t.res);
        }
        _handleRequestMessage(t) {
          const e = t.req;
          this._handler.handleMessage(t.channel, t.method, t.args).then(i => {
            this._send(new gxl(this._workerId, e, i, void 0));
          }, i => {
            i.detail instanceof Error && (i.detail = Tbr(i.detail)), this._send(new gxl(this._workerId, e, void 0, Tbr(i)));
          });
        }
        _handleSubscribeEventMessage(t) {
          const e = t.req,
            n = this._handler.handleEvent(t.channel, t.eventName, t.arg)(i => {
              this._send(new utg(this._workerId, e, i));
            });
          this._pendingEvents.set(e, n);
        }
        _handleEventMessage(t) {
          if (!this._pendingEmitters.has(t.req)) {
            console.warn("Got event for unknown req");
            return;
          }
          this._pendingEmitters.get(t.req).fire(t.event);
        }
        _handleUnsubscribeEventMessage(t) {
          if (!this._pendingEvents.has(t.req)) {
            console.warn("Got unsubscribe for unknown req");
            return;
          }
          this._pendingEvents.get(t.req).dispose(), this._pendingEvents.delete(t.req);
        }
        _send(t) {
          const e = [];
          if (t.type === 0) for (let n = 0; n < t.args.length; n++) {
            const i = t.args[n];
            (i instanceof ArrayBuffer || typeof MessagePort < "u" && i instanceof MessagePort) && e.push(i);
          } else t.type === 1 && t.res instanceof ArrayBuffer && e.push(t.res);
          this._handler.sendMessage(t, e);
        }
      }, ptg = class extends at {
        constructor(t) {
          super(), this._localChannels = new Map(), this._remoteChannels = new Map(), this._worker = this._register(t), this._register(this._worker.onMessage(e => {
            this._protocol.handleMessage(e);
          })), this._register(this._worker.onError(e => {
            pxl(e), Sr(e);
          })), this._protocol = new htg({
            sendMessage: (e, n) => {
              this._worker.postMessage(e, n);
            },
            handleMessage: (e, n, i) => this._handleMessage(e, n, i),
            handleEvent: (e, n, i) => this._handleEvent(e, n, i)
          }), this._protocol.setWorkerId(this._worker.getId()), this._onModuleLoaded = Promise.race([this._protocol.sendMessage(mxl, atg, [this._worker.getId()]), new Promise((e, n) => this._register(sn.once(this._worker.onError)(n)))]), this.proxy = this._protocol.createProxyToRemoteChannel(mxl, async () => {
            await this._onModuleLoaded;
          }), this._onModuleLoaded.catch(e => {
            this._onError("Worker failed to load ", e);
          });
        }
        _handleMessage(t, e, n) {
          const i = this._localChannels.get(t);
          if (!i) return Promise.reject(new Error(`Missing channel ${t} on main thread`));
          if (typeof i[e] != "function") return Promise.reject(new Error(`Missing method ${e} on main thread channel ${t}`));
          try {
            return Promise.resolve(i[e].apply(i, n));
          } catch (r) {
            return Promise.reject(r);
          }
        }
        _handleEvent(t, e, n) {
          const i = this._localChannels.get(t);
          if (!i) throw new Error(`Missing channel ${t} on main thread`);
          if (otg(e)) {
            const r = i[e].call(i, n);
            if (typeof r != "function") throw new Error(`Missing dynamic event ${e} on main thread channel ${t}.`);
            return r;
          }
          if (stg(e)) {
            const r = i[e];
            if (typeof r != "function") throw new Error(`Missing event ${e} on main thread channel ${t}.`);
            return r;
          }
          throw new Error(`Malformed event name ${e}`);
        }
        setChannel(t, e) {
          this._localChannels.set(t, e);
        }
        getChannel(t) {
          if (!this._remoteChannels.has(t)) {
            const e = this._protocol.createProxyToRemoteChannel(t, async () => {
              await this._onModuleLoaded;
            });
            this._remoteChannels.set(t, e);
          }
          return this._remoteChannels.get(t);
        }
        _onError(t, e) {
          console.error(t), console.info(e);
        }
      };
    }
  });
function vxl(t, e) {
  if (!t.startsWith("blob:")) throw new URIError("Not a blob-url: " + t);
  return new Worker(zMn ? zMn.createScriptURL(t) : t, {
    ...e,
    type: "module"
  });
}
function ftg(t, e) {
  const n = t.label || "anonymous" + e,
    i = globalThis.MonacoEnvironment;
  if (i) {
    if (typeof i.getWorker == "function") return i.getWorker("workerMain.js", n);
    if (typeof i.getWorkerUrl == "function") {
      const s = i.getWorkerUrl("workerMain.js", n);
      return new Worker(zMn ? zMn.createScriptURL(s) : s, {
        name: n,
        type: "module"
      });
    }
  }
  const r = t.esmModuleLocation;
  if (r) {
    const s = dC0(n, r.toString(!0));
    try {
      const o = vxl(s, {
        name: n,
        type: "module"
      });
      return hC0(o).finally(() => URL.revokeObjectURL(s));
    } catch (o) {
      throw URL.revokeObjectURL(s), o;
    }
  }
  throw new Error("You must define a function MonacoEnvironment.getWorkerUrl or MonacoEnvironment.getWorker");
}
function dC0(t, e) {
  if (!(/^((http:)|(https:)|(file:))/.test(e) && e.substring(0, globalThis.origin.length) !== globalThis.origin)) {
    const i = e.lastIndexOf("?"),
      r = e.lastIndexOf("#", i),
      s = i > 0 ? new URLSearchParams(e.substring(i + 1, ~r ? r : void 0)) : new URLSearchParams();
    Tei.addSearchParam(s, !0, !0), s.toString() ? e = `${e}?${s.toString()}#${t}` : e = `${e}#${t}`;
  }
  const n = new Blob([xm([`/*${t}*/`, `globalThis._VSCODE_NLS_MESSAGES = ${JSON.stringify(iMo())};`, `globalThis._VSCODE_NLS_LANGUAGE = ${JSON.stringify(fei())};`, `globalThis._VSCODE_FILE_ROOT = ${JSON.stringify(globalThis._VSCODE_FILE_ROOT)};`, "const ttPolicy = globalThis.trustedTypes?.createPolicy('defaultWorkerFactory', { createScriptURL: value => value });", "globalThis.workerttPolicy = ttPolicy;", `await import(ttPolicy?.createScriptURL(${JSON.stringify(e)}) ?? ${JSON.stringify(e)});`, "globalThis.postMessage({ type: 'vscode-worker-ready' });", `/*${t}*/`]).join("")], {
    type: "application/javascript"
  });
  return URL.createObjectURL(n);
}
function hC0(t) {
  return new Promise((e, n) => {
    t.onmessage = function (i) {
      i.data.type === "vscode-worker-ready" && (t.onmessage = null, t.onerror = null, e(t));
    }, t.onerror = i => {
      i.preventDefault(), t.onmessage = null, t.terminate(), n(i);
    };
  });
}
function pC0(t) {
  return typeof t.then == "function";
}
async function gtg(t, e) {
  return ftg({
    esmModuleLocation: t,
    label: e
  }, 0);
}
function qMn(t, e) {
  const n = st.isUri(t) ? new bxl(t, e) : t;
  return new ptg(new vtg(n));
}
var zMn,
  _xl,
  vtg,
  bxl,
  b9e = L({
    "webWorkerFactory.js"() {
      "use strict";

      E(), Nnt(), bi(), Yi(), Sn(), mtg(), Ve(), ho(), Lt(), qt(), typeof self == "object" && self.constructor && self.constructor.name === "DedicatedWorkerGlobalScope" && globalThis.workerttPolicy !== void 0 ? zMn = globalThis.workerttPolicy : zMn = Dnt("defaultWorkerFactory", {
        createScriptURL: t => t
      }), _xl = class zdy extends at {
        constructor(e) {
          super(), this._onMessage = this._register(new Ze()), this.onMessage = this._onMessage.event, this._onError = this._register(new Ze()), this.onError = this._onError.event, this.id = ++zdy.LAST_WORKER_ID;
          const n = e instanceof Worker ? e : ftg(e, this.id);
          pC0(n) ? this.worker = Promise.resolve(n).catch(r => (this._onError.fire(r), new Promise(() => {}))) : this.worker = Promise.resolve(n), this.postMessage("-please-ignore-", []);
          const i = r => {
            this._onError.fire(r);
          };
          this.worker.then(r => {
            r.onmessage = s => {
              this._onMessage.fire(s.data);
            }, r.onmessageerror = s => {
              this._onError.fire(s);
            }, typeof r.addEventListener == "function" && r.addEventListener("error", i);
          }), this._register(On(() => {
            this.worker?.then(r => {
              r.onmessage = null, r.onmessageerror = null, r.removeEventListener("error", i), r.terminate();
            }), this.worker = null;
          }));
        }
        getId() {
          return this.id;
        }
        postMessage(e, n) {
          this.worker?.then(i => {
            try {
              i.postMessage(e, n);
            } catch (r) {
              Sr(r), Sr(new Error("FAILED to post message to worker", {
                cause: r
              }));
            }
          });
        }
      }, _xl.LAST_WORKER_ID = 0, vtg = _xl, bxl = class {
        constructor(t, e) {
          this.esmModuleLocation = t, this.label = e;
        }
      };
    }
  });
function mC0(t) {
  const e = new Map();
  for (const n of t) e.delete(n.name), e.set(n.name, n);
  return [...e.values()];
}