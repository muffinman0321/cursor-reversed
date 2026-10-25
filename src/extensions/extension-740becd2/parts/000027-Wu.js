function Wu() {
  if (Dg.size) return Dg;
  function r(o, s) {
    for (let a of s) a.group = o, Dg.set(a.id, a);
  }
  function e(o, s) {
    let a = s || o;
    return {
      id: "instrumentation:" + o,
      title: a,
      group: "",
      details: c => {
        if (o === "webglErrorFired") {
          let u = c.webglErrorName;
          return u = u.replace(/^.*(0x[0-9a-f]+).*$/i, "$1"), {
            short: u,
            long: Xe.t('Paused on WebGL Error instrumentation breakpoint, error "{0}"', u)
          };
        }
        return o === "scriptBlockedByCSP" && c.directiveText ? {
          short: Xe.t('CSP violation "{0}"', c.directiveText),
          long: Xe.t('Paused on Content Security Policy violation instrumentation breakpoint, directive "{0}"', c.directiveText)
        } : {
          short: a,
          long: Xe.t('Paused on instrumentation breakpoint "{0}"', a)
        };
      },
      apply: async (c, u) => (u ? await c.EventBreakpoints.setInstrumentationBreakpoint({
        eventName: o
      }) : await c.EventBreakpoints.removeInstrumentationBreakpoint({
        eventName: o
      })) ? !0 : !!(u ? await c.DOMDebugger.setInstrumentationBreakpoint({
        eventName: o
      }) : await c.DOMDebugger.removeInstrumentationBreakpoint({
        eventName: o
      }))
    };
  }
  function t(o, s, a) {
    let c = s === void 0 ? "*" : typeof s == "string" ? [s] : s;
    return {
      id: "listener:" + o,
      title: a || o,
      group: "",
      details: u => {
        let l = (u.targetName || "*").toLowerCase();
        return {
          short: l + "." + o,
          long: Xe.t('Paused on event listener breakpoint "{0}", triggered on "{1}"', o, l)
        };
      },
      apply: async (u, l) => {
        let p = !0;
        for (let d of c) l ? p = p && !!(await u.DOMDebugger.setEventListenerBreakpoint({
          eventName: o,
          targetName: d
        })) : p = p && !!(await u.DOMDebugger.removeEventListenerBreakpoint({
          eventName: o,
          targetName: d
        }));
        return p;
      }
    };
  }
  r("Ad Auction Worklet", [e("beforeBidderWorkletBiddingStart", Xe.t("Bidder Bidding Phase Start")), e("beforeBidderWorkletReportingStart", Xe.t("Bidder Reporting Phase Start")), e("beforeSellerWorkletScoringStart", Xe.t("Seller Scoring Phase Start")), e("beforeSellerWorkletReportingStart", Xe.t("Seller Reporting Phase Start"))]), r("Animation", [e("requestAnimationFrame", Xe.t("Request Animation Frame")), e("cancelAnimationFrame", Xe.t("Cancel Animation Frame")), e("requestAnimationFrame.callback", Xe.t("Animation Frame Fired"))]), r("Canvas", [e("canvasContextCreated", Xe.t("Create canvas context")), e("webglErrorFired", Xe.t("WebGL Error Fired")), e("webglWarningFired", Xe.t("WebGL Warning Fired"))]), r("Clipboard", [t("copy"), t("cut"), t("paste"), t("beforecopy"), t("beforecut"), t("beforepaste")]), r("Control", [t("resize"), t("scroll"), t("scrollend"), t("zoom"), t("focus"), t("blur"), t("select"), t("change"), t("submit"), t("reset")]), r("Device", [t("deviceorientation"), t("devicemotion")]), r("DOM Mutation", [t("DOMActivate"), t("DOMFocusIn"), t("DOMFocusOut"), t("DOMAttrModified"), t("DOMCharacterDataModified"), t("DOMNodeInserted"), t("DOMNodeInsertedIntoDocument"), t("DOMNodeRemoved"), t("DOMNodeRemovedFromDocument"), t("DOMSubtreeModified"), t("DOMContentLoaded")]), r("Drag / Drop", [t("drag"), t("dragstart"), t("dragend"), t("dragenter"), t("dragover"), t("dragleave"), t("drop")]), r("Geolocation", [e("Geolocation.getCurrentPosition", "getCurrentPosition"), e("Geolocation.watchPosition", "watchPosition")]), r("Keyboard", [t("keydown"), t("keyup"), t("keypress"), t("input")]), r("Load", [t("load"), t("beforeunload"), t("unload"), t("abort"), t("error"), t("hashchange"), t("popstate"), t("navigate"), t("navigatesuccess"), t("navigateerror"), t("currentchange"), t("nagivateto"), t("navigatefrom"), t("finish"), t("dispose")]);
  let n = ["audio", "video"];
  r("Media", [t("play", n), t("pause", n), t("playing", n), t("canplay", n), t("canplaythrough", n), t("seeking", n), t("seeked", n), t("timeupdate", n), t("ended", n), t("ratechange", n), t("durationchange", n), t("volumechange", n), t("loadstart", n), t("progress", n), t("suspend", n), t("abort", n), t("error", n), t("emptied", n), t("stalled", n), t("loadedmetadata", n), t("loadeddata", n), t("waiting", n)]), r("Mouse", [t("auxclick"), t("click"), t("dblclick"), t("mousedown"), t("mouseup"), t("mouseover"), t("mousemove"), t("mouseout"), t("mouseenter"), t("mouseleave"), t("mousewheel"), t("wheel"), t("contextmenu")]), r("Notification", [e("Notification.requestPermission", "requestPermission")]), r("Parse", [e("Element.setInnerHTML", Xe.t("Set innerHTML")), e("Document.write", "document.write")]), r("Picture-in-Picture", [t("enterpictureinpicture", "video"), t("leavepictureinpicture", "video"), t("resize", "PictureInPictureWindow"), t("enter", "documentPictureInPicture")]), r("Pointer", [t("pointerover"), t("pointerout"), t("pointerenter"), t("pointerleave"), t("pointerdown"), t("pointerup"), t("pointermove"), t("pointercancel"), t("gotpointercapture"), t("lostpointercapture"), t("pointerrawupdate")]), r("Script", [e("scriptFirstStatement", Xe.t("Script First Statement")), e("scriptBlockedByCSP", Xe.t("Script Blocked by Content Security Policy"))]), r("Timer", [e("setTimeout"), e("clearTimeout"), e("setInterval"), e("clearInterval"), e("setTimeout.callback", Xe.t("setTimeout fired")), e("setInterval.callback", Xe.t("setInterval fired"))]), r("Touch", [t("touchstart"), t("touchmove"), t("touchend"), t("touchcancel")]), r("WebAudio", [e("audioContextCreated", Xe.t("Create AudioContext")), e("audioContextClosed", Xe.t("Close AudioContext")), e("audioContextResumed", Xe.t("Resume AudioContext")), e("audioContextSuspended", Xe.t("Suspend AudioContext"))]), r("Window", [e("DOMWindow.close", "window.close")]), r("Worker", [t("message"), t("messageerror")]);
  let i = ["xmlhttprequest", "xmlhttprequestupload"];
  return r("XHR", [t("readystatechange", i), t("load", i), t("loadstart", i), t("loadend", i), t("abort", i), t("error", i), t("progress", i), t("timeout", i)]), Dg;
}
var W_ = fa(function (r, e) {
    let t = " ".repeat(e),
      n = `
`;
    function i(s) {
      if (s instanceof Uint8Array) return Uint8Array;
      if (s instanceof Uint8ClampedArray) return Uint8ClampedArray;
      if (s instanceof Uint16Array) return Uint16Array;
      if (s instanceof Uint32Array) return Uint32Array;
      if (s instanceof BigUint64Array) return BigUint64Array;
      if (s instanceof Int8Array) return Int8Array;
      if (s instanceof Int32Array) return Int32Array;
      if (s instanceof BigInt64Array) return BigInt64Array;
      if (s instanceof Float32Array) return Float32Array;
      if (s instanceof Float64Array) return Float64Array;
    }
    function o(s, a = 0, c = []) {
      switch (typeof s) {
        case "bigint":
          return `${s}n`;
        case "boolean":
          return s.toString();
        case "function":
          {
            let p = s.toString().replace(/^[^\s]+\(/, "function(").split(/\r?\n/g),
              d = /^$/;
            for (let f of p) {
              let h = /^[ \t]+/.exec(f);
              if (h) {
                d = new RegExp(`^[ \\t]{0,${h[0].length}}`);
                break;
              }
            }
            return p.map((f, h) => h === 0 ? f : (f = f.replace(d, ""), h === p.length - 1 ? t.repeat(a) + f : t.repeat(a + 1) + f)).join(n);
          }
        case "number":
          return `${s}`;
        case "object":
          if (s === null) return "null";
          if (c.includes(s)) return "[Circular]";
          if (s instanceof Date) return `"${s.toISOString()}"`;
          if (typeof Node < "u" && r instanceof Node) return r.outerHTML;
          let u = i(s);
          if (u) return `new ${u.name}([${s.join(", ")}])`;
          if (s instanceof ArrayBuffer) return `new Uint8Array([${new Uint8Array(s).join(", ")}]).buffer`;
          if (s instanceof Array) return ["[", ...s.map(p => t.repeat(a + 1) + o(p, a + 1, [...c, s]) + ","), t.repeat(a) + "]"].join(n);
          let l = s;
          return ["{", ...Object.keys(l).map(p => t.repeat(a + 1) + (/^[$a-z_][0-9a-z_$]*$/i.test(p) ? p : JSON.stringify(p)) + ": " + o(l[p], a + 1, [...c, s]) + ","), t.repeat(a) + "}"].join(n);
        case "string":
          return JSON.stringify(s);
        case "symbol":
          return s.toString();
        case "undefined":
          return "undefined";
        default:
          return String(s);
      }
    }
    try {
      return o(r);
    } catch {
      return "" + r;
    }
  }),
  H1 = Tt(`
  function(spaces2) {
    const result = ${W_.expr("this", "spaces2")};
    return result;
  }
`);
var Gn = g(ie());
var Na = g(T());
var g1 = Tt(function () {
  let r = {
      __proto__: this.__proto__
    },
    e = Object.getOwnPropertyNames(this);
  for (let t = 0; t < e.length; ++t) {
    let n = e[t],
      i = n >>> 0;
    if (String(i >>> 0) === n && i >>> 0 !== 4294967295) continue;
    let o = Object.getOwnPropertyDescriptor(this, n);
    o && Object.defineProperty(r, n, o);
  }
  return r;
});
var y1 = Tt(function (r, e) {
  let t = {},
    n = r === -1 ? 0 : r,
    i = e === -1 ? this.length : r + e;
  for (let o = n; o < i && o < this.length; ++o) {
    let s = Object.getOwnPropertyDescriptor(this, o);
    s && Object.defineProperty(t, o, s);
  }
  return t;
});
var b1 = Tt(function (r) {
  return r.call(this);
});
var j_ = Tt(function (r, e) {
  let {
      buffer: t,
      byteLength: n,
      byteOffset: i
    } = this instanceof ArrayBuffer ? new DataView(this) : this instanceof WebAssembly.Memory ? new DataView(this.buffer) : this,
    o = i + Math.min(r, n),
    s = Math.max(0, Math.min(e, n - r));
  return a(new Uint8Array(t, o, s));
  function a(c) {
    let u = "0123456789abcdef",
      l = "";
    for (let p = 0; p < c.length; p++) {
      let d = c[p];
      l += u[d >>> 4] + u[d & 15];
    }
    return l;
  }
});
var V_ = Tt(function (r, e) {
  let t = c(e),
    {
      buffer: n,
      byteLength: i,
      byteOffset: o
    } = this instanceof ArrayBuffer ? new DataView(this) : this instanceof WebAssembly.Memory ? new DataView(this.buffer) : this,
    s = o + Math.min(r, i),
    a = Math.max(0, Math.min(t.length, i - r));
  return new Uint8Array(n, s, a).set(t.subarray(0, a)), a;
  function c(u) {
    let l = new Uint8Array(u.length >>> 1);
    for (let p = 0; p < u.length; p += 2) l[p >>> 1] = parseInt(u.slice(p, p + 2), 16);
    return l;
  }
});
var af = (() => {
    let r = 0,
      e = 2147483646;
    return () => r++ % e + 1;
  })(),
  rS = r => {
    if (typeof r == "string") return {
      value: r
    };
    let e = r;
    return e.objectId ? {
      objectId: e.objectId
    } : e.unserializableValue ? {
      unserializableValue: e.unserializableValue
    } : {
      value: e.value
    };
  },
  MY = new Set(["typedarray", "dataview", "arraybuffer", "webassemblymemory"]);
var S1 = 1024,
  OY = /^[$a-z_][0-9a-z_$]*$/i,
  NY = /^#[0-9a-z_$]+$/i,
  FY = r => r.hasOwnProperty("configurable"),
  v1 = (r, e, t) => {
    let n = BT(r, vd(e), t);
    return po(n);
  },
  I1 = "<<indescribable>>",
  E1 = r => {
    if (!r.startsWith(I1)) return r;
    let e, t;
    try {
      [e, t] = JSON.parse(r.slice(I1.length));
    } catch {
      return r;
    }
    return Gn.t("{0} (couldn't describe: {1})", e, t);
  },
  q_ = r => !!r && typeof r == "object" && "readMemory" in r && "writeMemory" in r,
  w1 = {
    PARAMETER: {
      name: Gn.t("Parameters"),
      sortOrder: -10
    },
    LOCAL: {
      name: Gn.t("Locals"),
      sortOrder: -9
    },
    GLOBAL: {
      name: Gn.t("Globals"),
      sortOrder: -8
    }
  },
  nf = class r {
    constructor(e, t, n, i, o, s, a) {
      this.cdp = e;
      this.parent = t;
      this.vars = i;
      this.locationProvider = o;
      this.currentRef = s;
      this.settings = a;
      this.name = n.name, this.presentationHint = n.presentationHint, this.sortOrder = n.sortOrder || 0;
    }
    get customDescriptionGenerator() {
      return this.settings.customDescriptionGenerator;
    }
    createVariable(e, t, ...n) {
      let i = new e(new r(this.cdp, this.currentRef?.(), t, this.vars, this.locationProvider, () => i, this.settings), ...n);
      return i.id > 0 && this.vars.add(i), i;
    }
    createVariableByType(e, t, n) {
      if (N_(t)) return this.createVariable($g, e, t);
      if (t.objectId) {
        if (t.type === "function") return this.createVariable(z_, e, t, n);
        if (t.subtype === "map" || t.subtype === "set") return this.createVariable(J_, e, t, n);
        if (!O_.has(t.subtype)) return this.createVariable(Vu, e, t, n);
      }
      return this.createVariable(yn, e, t);
    }
    async getDescriptionSymbols(e) {
      return this.settings.descriptionSymbols ??= h1({
        cdp: this.cdp,
        args: [],
        objectId: e
      }).then(t => ({
        objectId: t.objectId
      }), () => ({
        value: []
      })), await this.settings.descriptionSymbols;
    }
    async createObjectPropertyVars(e, t) {
      let n = [];
      if (this.settings.customPropertiesGenerator) {
        let {
          result: u,
          errorDescription: l
        } = await this.evaluateCodeForObject(e, this.settings.customPropertiesGenerator, []);
        u && u.type !== "undefined" ? e = u : n.push([this.createVariable(X_, {
          name: "",
          sortOrder: -1
        }, u, u?.description || l || Gn.t("Unknown error"))]);
      }
      if (!e.objectId) return [];
      t && this.cdp.DotnetDebugger.setEvaluationOptions({
        options: t,
        type: "variable"
      });
      let [i, o, s] = await Promise.all([this.cdp.Runtime.getProperties({
        objectId: e.objectId,
        accessorPropertiesOnly: !0,
        ownProperties: !1,
        generatePreview: !0
      }), this.cdp.Runtime.getProperties({
        objectId: e.objectId,
        ownProperties: !0,
        generatePreview: !0
      }), this.cdp.Runtime.callFunctionOn({
        functionDeclaration: m1.decl(`${S1}`, this.settings.customDescriptionGenerator || "null"),
        arguments: [await this.getDescriptionSymbols(e.objectId)],
        objectId: e.objectId,
        throwOnSideEffect: !0,
        returnByValue: !0
      }).then(u => u?.result.value || {}).catch(() => ({}))]);
      if (!i || !o) return [];
      let a = new Map(),
        c = [];
      for (let u of i.result) {
        if (u.symbol) {
          c.push(u);
          continue;
        }
        u.name === "__proto__" && o.internalProperties?.some(l => l.name === "[[Prototype]]") || a.set(u.name, u);
      }
      for (let u of o.result) u.get || u.set || (u.symbol ? c.push(u) : a.set(u.name, u));
      for (let u of [a.values(), c.values()]) for (let l of u) n.push(this.createPropertyVar(l, e, s?.hasOwnProperty(l.name) ? E1(s[l.name]) : void 0));
      for (let u of o.privateProperties ?? []) n.push(this.createPropertyVar(u, e, void 0, {
        presentationHint: {
          visibility: "private"
        },
        sortOrder: 1
      }));
      for (let u of o.internalProperties || []) {
        if (u.name === "[[StableObjectId]]") continue;
        let l;
        u.name === "[[FunctionLocation]]" && u.value && u.value.subtype === "internal#location" ? l = this.createVariable(of, {
          name: u.name,
          presentationHint: {
            visibility: "internal",
            attributes: ["readOnly"]
          },
          sortOrder: 2
        }, u.value) : u.value !== void 0 && (l = this.createVariableByType({
          name: u.name,
          presentationHint: {
            visibility: "internal"
          },
          sortOrder: 2
        }, u.value)), l && n.push([l]);
      }
      return io(await Promise.all(n));
    }
    async createPropertyVar(e, t, n, i) {
      let o = [],
        s = e.get && e.get.type !== "undefined",
        a = e.set && e.set.type !== "undefined",
        c = {
          name: e.name,
          presentationHint: {},
          sortOrder: 0,
          ...i
        };
      return i || (FY(e) ? (e.enumerable === !1 && !s && (c.presentationHint.visibility = "internal", c.sortOrder = 1), (e.writable === !1 || s && !a) && (c.presentationHint.attributes = ["readOnly"])) : (c.presentationHint.visibility = "private", c.sortOrder = 1)), "value" in e && e.value && o.push(this.createVariableByType(c, e.value, n)), s ? o.push(this.createVariable(Z_, c, e.get, t)) : a && o.push(this.createVariable(Q_, c, e.set)), o;
    }
    async evaluateCodeForObject(e, t, n) {
      try {
        let i = await this.cdp.Runtime.callFunctionOn({
          objectId: e.objectId,
          functionDeclaration: t,
          arguments: n.map(rS)
        });
        if (i) {
          if (i.exceptionDetails === void 0) return {
            result: i.result
          };
          if (i && i.result.description) return {
            errorDescription: i.result.description
          };
        }
        return {
          errorDescription: Gn.t("Unknown error")
        };
      } catch (i) {
        return {
          errorDescription: i.stack || i.message || String(i)
        };
      }
    }
  },
  BY = r => typeof r == "number" || /^[0-9]+$/.test(r),
  yn = class r {
    constructor(e, t) {
      this.context = e;
      this.remoteObject = t;
      this.id = af();
    }
    get name() {
      return this.context.name;
    }
    get sortOrder() {
      return this.context.sortOrder;
    }
    get accessor() {
      let {
        parent: e,
        name: t
      } = this.context;
      if (e instanceof sf) return e.accessor;
      if (!(e instanceof r)) return this.context.name;
      let n = e.context.parent;
      if (n instanceof r) {
        if (this.remoteObject.subtype === "internal#entry") return `[...${n.accessor}.entries()][${+t}]`;
        if (e.remoteObject.subtype === "internal#entry") return `${e.accessor}[${this.name === "key" ? 0 : 1}]`;
      }
      return BY(t) ? `${e.accessor}[${t}]` : OY.test(t) ? `${e.accessor}.${t}` : e.accessor === "this" && NY.test(t) ? `${e.accessor}.${t}` : `${e.accessor}[${JSON.stringify(t)}]`;
    }
    async toDap(e, t) {
      let n = this.context.name;
      return this.context.parent instanceof ju && (n = await this.context.parent.getRename(n)), Promise.resolve({
        name: n,
        value: Ma(this.remoteObject, e, t),
        evaluateName: this.accessor,
        type: this.remoteObject.type,
        variablesReference: 0,
        presentationHint: this.context.presentationHint
      });
    }
    async setProperty(e, t) {
      let n = await this.context.cdp.Runtime.callFunctionOn({
        objectId: this.remoteObject.objectId,
        functionDeclaration: `function(a) { return this[a] = ${t}; ${Ye()} }`,
        arguments: [rS(e)],
        silent: !0
      });
      if (!n) throw new $($e(Gn.t("Unable to set variable value")));
      if (n.exceptionDetails) throw new $(P1(n.exceptionDetails));
      return this.context.createVariableByType({
        name: e
      }, n.result);
    }
    async getChildren(e) {
      return Promise.resolve([]);
    }
  },
  Lg = class {
    constructor(e) {
      this.child = e;
      this.id = af();
    }
    getChildren() {
      return Promise.resolve([this.child]);
    }
  },
  G_ = class extends yn {
    constructor(t, n, i, o) {
      super(t, {
        type: i[0]?.type ?? "string"
      });
      this.value = n;
      this.args = i;
      this.stackTrace = o;
    }
    toDap() {
      return Promise.resolve({
        name: this.context.name,
        value: this.value,
        variablesReference: this.stackTrace || this.args.some(Ra) ? this.id : 0
      });
    }
    getChildren(t) {
      let n = [],
        {
          args: i,
          stackTrace: o
        } = this;
      for (let s = 0; s < i.length; ++s) Ra(i[s]) && n.push(this.context.createVariableByType({
        name: `arg${s}`,
        sortOrder: s
      }, i[s]));
      return o && n.push(this.context.createVariable(K_, {
        name: "",
        sortOrder: Number.MAX_SAFE_INTEGER
      }, this.remoteObject, o)), Promise.resolve(n);
    }
  },
  K_ = class extends yn {
    constructor(t, n, i) {
      super(t, n);
      this.stacktrace = i;
    }
    async toDap() {
      return {
        name: "",
        value: await this.stacktrace.format(),
        variablesReference: 0
      };
    }
  },
  of = class extends yn {
    constructor(e, t) {
      super(e, t), this.location = t.value;
    }
    async toDap() {
      return {
        name: this.context.name,
        value: await this.context.locationProvider.renderDebuggerLocation(this.location),
        variablesReference: 0,
        presentationHint: {
          visibility: "internal"
        }
      };
    }
  },
  X_ = class extends yn {
    constructor(t, n, i) {
      super(t, n);
      this.message = i;
    }
    get accessor() {
      if (!(this.context.parent instanceof yn)) throw new Error("ErrorVariable must have a parent Variable");
      return this.context.parent.accessor;
    }
    toDap() {
      return Promise.resolve({
        name: this.context.name,
        value: this.message,
        variablesReference: 0
      });
    }
  },
  Tg = Symbol("NoStringRepr"),
  Vu = class extends yn {
    constructor(t, n, i) {
      super(t, n);
      this.customStringRepr = i;
    }
    async toDap(t, n) {
      let [i, o] = await Promise.all([await super.toDap(t, n), await this.getValueRepresentation(t)]);
      return {
        ...i,
        type: this.remoteObject.className || this.remoteObject.subtype || this.remoteObject.type,
        variablesReference: this.id,
        memoryReference: MY.has(this.remoteObject.subtype) ? String(this.id) : void 0,
        value: o
      };
    }
    async getValueRepresentation(t) {
      if (typeof this.customStringRepr == "string") return this.customStringRepr;
      if (!this.context.parent && this.remoteObject.objectId && this.customStringRepr !== Tg) try {
        let n = await this.context.cdp.Runtime.callFunctionOn({
          functionDeclaration: xg.decl(`${S1}`, this.context.customDescriptionGenerator || "null"),
          objectId: this.remoteObject.objectId,
          returnByValue: !0
        });
        if (n?.result.value) return this.customStringRepr = E1(n.result.value);
      } catch {
        this.customStringRepr = Tg;
      }
      return this.context.name === "__proto__" && this.remoteObject.description || Ma(this.remoteObject, t);
    }
    async readMemory(t, n) {
      let i = await j_({
        cdp: this.context.cdp,
        args: [t, n],
        objectId: this.remoteObject.objectId,
        returnByValue: !0
      });
      return Buffer.from(i.value, "hex");
    }
    async writeMemory(t, n) {
      return (await V_({
        cdp: this.context.cdp,
        args: [t, n.toString("hex")],
        objectId: this.remoteObject.objectId,
        returnByValue: !0
      })).value;
    }
    getChildren(t) {
      return this.context.createObjectPropertyVars(this.remoteObject, t.evaluationOptions);
    }
  },
  z_ = class extends Vu {
    constructor() {
      super(...arguments);
      this.baseChildren = re(() => super.getChildren({
        variablesReference: this.id
      }));
    }
    async toDap(t) {
      let [n, i] = await Promise.all([super.toDap(t), this.baseChildren()]);
      return i.some(o => o instanceof of) && (n.valueLocationReference = this.id), n;
    }
  },
  A1 = "[[Entries]]",
  J_ = class extends Vu {
    constructor(t, n) {
      super(t, n, Tg);
      this.baseChildren = re(() => super.getChildren({
        variablesReference: this.id
      }));
      this.isMap = n.subtype === "map";
      let i = n.preview;
      this.size = Number(i?.properties.find(o => o.name === "size")?.value) ?? void 0;
    }
    async toDap(t) {
      let n = await super.toDap(t);
      return this.size && this.size > 100 && (n.indexedVariables = this.size), n;
    }
    async getChildren(t) {
      let n = await this.baseChildren();
      return [...((await n.find(o => o.name === A1)?.getChildren(t)) || []).filter(o => o.sortOrder === 0), ...n.filter(o => o.name !== A1)];
    }
  },
  $g = class extends Vu {
    constructor(t, n) {
      super(t, n, Tg);
      this.length = 0;
      let i = String(n.description).match(/\(([0-9]+)\)/);
      this.length = i ? +i[1] : 0;
    }
    async toDap(t) {
      return {
        ...(await super.toDap(t)),
        indexedVariables: this.length > 100 ? this.length : void 0,
        namedVariables: this.length > 100 ? 1 : void 0
      };
    }
    async getChildren(t) {
      switch (t?.filter) {
        case "indexed":
          return this.getArraySlots(t);
        case "named":
          return this.getArrayProperties();
        default:
          return Promise.all([this.getArrayProperties(), this.getArraySlots()]).then(io);
      }
    }
    async getArrayProperties() {
      try {
        let t = await g1({
          cdp: this.context.cdp,
          args: [],
          objectId: this.remoteObject.objectId,
          generatePreview: !0
        });
        return this.context.createObjectPropertyVars(t);
      } catch {
        return [];
      }
    }
    async getArraySlots(t) {
      let n = t && typeof t.start < "u" ? t.start : -1,
        i = t && typeof t.count < "u" ? t.count : -1,
        o;
      try {
        o = await y1({
          cdp: this.context.cdp,
          generatePreview: !1,
          args: [n, i],
          objectId: this.remoteObject.objectId
        });
      } catch {
        return [];
      }
      let s = await this.context.createObjectPropertyVars(o);
      return o.objectId && (await this.context.cdp.Runtime.releaseObject({
        objectId: o.objectId
      })), s;
    }
  },
  Y_ = class extends $g {
    async toDap(e) {
      return this.remoteObject.preview ? {
        ...(await super.toDap(e)),
        name: u1(this.remoteObject.preview)
      } : super.toDap(e);
    }
  },
  sf = class extends yn {
    constructor(e, t) {
      super(e, t);
    }
    getChildren(e) {
      return this.context.createObjectPropertyVars(this.remoteObject);
    }
  },
  Q_ = class extends sf {
    async toDap(e, t) {
      return {
        ...(await super.toDap(e, t)),
        value: "write-only",
        variablesReference: this.id
      };
    }
  },
  Z_ = class extends sf {
    constructor(t, n, i) {
      super(t, n);
      this.parentObject = i;
    }
    async toDap(t, n) {
      let i = await super.toDap(t, n);
      return i.variablesReference = this.id, i.presentationHint = {
        ...i.presentationHint,
        lazy: !0
      }, i;
    }
    async getChildren(t) {
      try {
        let n = await b1({
          cdp: this.context.cdp,
          objectId: this.parentObject.objectId,
          args: [new wd(this.remoteObject.objectId)]
        });
        return [this.context.createVariableByType({
          name: this.name,
          presentationHint: this.context.presentationHint
        }, n)];
      } catch (n) {
        if (!(n instanceof da)) throw n;
      }
      return super.getChildren(t);
    }
  },
  kg = class r {
    constructor(e, t, n) {
      this.context = e;
      this.variable = t;
      this.scopeRef = n;
      this.id = af();
      this.sortOrder = 0;
    }
    static {
      this.presentationHint = {
        attributes: ["readOnly"]
      };
    }
    toDap() {
      return Promise.resolve({
        name: this.context.name,
        value: this.variable.description || "",
        variablesReference: this.variable.getChildren ? this.id : 0,
        memoryReference: this.variable.linearMemoryAddress ? String(this.id) : void 0,
        presentationHint: this.context.presentationHint
      });
    }
    async getChildren() {
      return ((await this.variable.getChildren?.()) || []).map(t => this.context.createVariable(r, {
        name: t.name,
        presentationHint: r.presentationHint
      }, t.value, this.scopeRef));
    }
    async readMemory(e, t) {
      let n = this.variable.linearMemoryAddress;
      if (n === void 0) return;
      let i = await this.context.cdp.Debugger.evaluateOnCallFrame({
        callFrameId: this.scopeRef.callFrameId,
        expression: `(${j_.source}).call(memories[0].buffer, ${+n + e}, ${+t}) ${Ye()}`,
        returnByValue: !0
      });
      if (!i) throw new da({
        exceptionId: 0,
        text: "No response from CDP",
        lineNumber: 0,
        columnNumber: 0
      });
      return Buffer.from(i.result.value, "hex");
    }
    async writeMemory(e, t) {
      let n = this.variable.linearMemoryAddress;
      return n === void 0 ? 0 : (await this.context.cdp.Debugger.evaluateOnCallFrame({
        callFrameId: this.scopeRef.callFrameId,
        expression: `(${V_.source}).call(memories[0].buffer, ${+n + e}, ${JSON.stringify(t.toString("hex"))}) ${Ye()}`,
        returnByValue: !0
      }))?.result.value || 0;
    }
  },
  eS = class {
    constructor(e, t, n, i) {
      this.context = e;
      this.kind = t;
      this.variables = n;
      this.scopeRef = i;
      this.id = af();
      this.sortOrder = w1[this.kind]?.sortOrder || 0;
    }
    toDap() {
      return Promise.resolve({
        name: w1[this.kind]?.name || this.kind,
        value: "",
        variablesReference: this.id
      });
    }
    getChildren() {
      return Promise.all(this.variables.map(async e => {
        let t = await e.evaluate();
        return this.context.createVariable(kg, {
          name: e.name,
          presentationHint: kg.presentationHint
        }, t, this.scopeRef);
      }));
    }
  },
  ju = class {
    constructor(e, t, n, i, o) {
      this.remoteObject = e;
      this.context = t;
      this.ref = n;
      this.extraProperties = i;
      this.renameProvider = o;
      this.id = af();
    }
    async getChildren(e) {
      let t = await this.context.createObjectPropertyVars(this.remoteObject),
        n = new Set(t.map(i => i.name));
      for (let i of this.extraProperties) n.has(i.name) || t.push(this.context.createVariableByType({
        name: i.name
      }, i.value));
      return t;
    }
    async getRename(e) {
      return (await this.renameProvider.provideOnStackframe(this.ref.stackFrame)).getOriginalName(e, this.ref.stackFrame.rawPosition) || e;
    }
    async setProperty(e, t) {
      let n = await this.context.cdp.Debugger.evaluateOnCallFrame({
        expression: `${t} ${Ye()}`,
        callFrameId: this.ref.callFrameId
      });
      if (!n) throw new $(xe(Gn.t("Invalid expression")));
      if (n.exceptionDetails) throw new $(P1(n.exceptionDetails));
      return await this.context.cdp.Debugger.setVariableValue({
        callFrameId: this.ref.callFrameId,
        scopeNumber: this.ref.scopeNumber,
        variableName: e,
        newValue: rS(n.result)
      }), this.context.createVariableByType({
        name: e
      }, n.result);
    }
  },
  tS = class {
    constructor() {
      this.value = new Map();
    }
    get(e) {
      return this.value.get(e);
    }
    add(e) {
      this.value.set(e.id, e);
    }
    clear() {
      this.value.clear();
    }
  },
  hs = class {
    constructor(e, t, n, i, o) {
      this.renameProvider = e;
      this.cdp = t;
      this.dap = n;
      this.launchConfig = i;
      this.locationProvider = o;
      this.vars = new tS();
      this.contextSettings = {
        customDescriptionGenerator: i.customDescriptionGenerator && v1(["defaultValue"], i.customDescriptionGenerator, !1),
        customPropertiesGenerator: i.customPropertiesGenerator && v1([], i.customPropertiesGenerator, !1)
      };
    }
    createDetached() {
      return new hs(this.renameProvider, this.cdp, this.dap, this.launchConfig, this.locationProvider);
    }
    clear() {
      this.vars.clear();
    }
    createFloatingVariable(e, t) {
      return this.createFloatingContext().createVariableByType({
        name: e
      }, t);
    }
    createVariableForOutput(e, t, n, i) {
      let o = this.createFloatingContext(),
        s = t.length === 1 && i === "table" ? o.createVariable(Y_, {
          name: ""
        }, t[0]) : t.length === 1 && Ra(t[0]) && !n ? o.createVariableByType({
          name: ""
        }, t[0]) : o.createVariable(G_, {
          name: ""
        }, e, t, n),
        a = new Lg(s);
      return this.vars.add(a), a;
    }
    createScope(e, t, n) {
      let i = new ju(e, new nf(this.cdp, void 0, {
        name: ""
      }, this.vars, this.locationProvider, () => i, this.contextSettings), t, n, this.renameProvider);
      return this.vars.add(i), i;
    }
    createWasmScope(e, t, n) {
      let i = new eS(new nf(this.cdp, void 0, {
        name: ""
      }, this.vars, this.locationProvider, () => i, this.contextSettings), e, t, n);
      return this.vars.add(i), i;
    }
    hasVariable(e) {
      return !!this.vars.get(e);
    }
    hasMemory(e) {
      return q_(this.vars.get(Number(e)));
    }
    async readMemory(e, t, n) {
      let i = this.vars.get(Number(e));
      return q_(i) ? i.readMemory(t, n) : void 0;
    }
    async writeMemory(e, t, n) {
      let i = this.vars.get(Number(e)),
        o = q_(i) ? await i.writeMemory(t, n) : 0;
      return o > 0 && this.dap.invalidated({
        areas: ["variables"]
      }), o;
    }
    async getVariableNames(e) {
      let t = this.vars.get(e.variablesReference);
      return t ? (await t.getChildren(e)).filter(Wo(yn)) : [];
    }
    async getVariables(e) {
      let t = this.vars.get(e.variablesReference);
      if (!t) return [];
      let n = await t.getChildren(e);
      return (await Promise.all(n.map(o => o.toDap(t instanceof ju || t instanceof Lg ? "repl" : "propertyValue", e.format).then(s => ({
        v: o,
        dap: s
      }))))).sort((o, s) => o.v.sortOrder - s.v.sortOrder || +o.dap.name - +s.dap.name || o.dap.name.localeCompare(s.dap.name)).map(o => o.dap);
    }
    async getLocations(e) {
      let t = this.vars.get(e);
      if (!t) throw Xc();
      let i = (await t.getChildren({
        variablesReference: e
      })).find(Wo(of));
      if (!i) throw Xc();
      return i.location;
    }
    async setVariable(e) {
      let t = this.vars.get(e.variablesReference);
      if (!e.value) throw new $(xe(Gn.t("Cannot set an empty value")));
      if (t instanceof ju || t instanceof yn) return await (await t.setProperty(e.name, e.value)).toDap("propertyValue", e.format);
      throw new $($e(Gn.t("Variable not found")));
    }
    createFloatingContext() {
      return new nf(this.cdp, void 0, {
        name: "<unnamed>"
      }, this.vars, this.locationProvider, void 0, this.contextSettings);
    }
  };
hs = I([(0, Na.injectable)(), m(0, (0, Na.inject)(ns)), m(1, (0, Na.inject)(Qe)), m(2, (0, Na.inject)(Ar)), m(3, (0, Na.inject)(be))], hs);
function P1(r) {
  let e = r.exception && Oa(r.exception).title || r.text;
  return xe(e);
}
var Rg = class {
    constructor(e) {
      this.description = e;
      this.sourceMapLoads = new Map();
      this.scripts = [];
    }
    get isDefault() {
      return this.description.auxData && this.description.auxData.isDefault;
    }
    async remove(e) {
      await Promise.all(this.scripts.map(async t => {
        let n = await t.source;
        n.filterScripts(i => i.executionContextId !== this.description.id), n.scripts.length || e.removeSource(n);
      }));
    }
  },
  nS = class {
    constructor(e) {
      this._obj = e;
      this._dapDeferred = Ee();
    }
    resolve() {
      this._dapDeferred.resolve(this._obj);
    }
    with(e) {
      return this._dapDeferred.hasSettled() ? e(this._obj) : this._dapDeferred.promise.then(t => e(t));
    }
  },
  WY = 50,
  C1 = (r, e) => r.sourceReference === e.sourceReference && bH(r.path || "", e.path || ""),
  jY = () => `
//# sourceURL=eval-${(0, x1.randomBytes)(4).toString("hex")}.repl
`,
  iS = class {
    async enqueue(e, t) {
      if (this.queue?.operation === e && (await new Promise(n => queueMicrotask(n))), !this.queue || this.queue.operation !== e) {
        let n = this.queue?.result.then(t, t) ?? t(),
          i = this.queue = {
            operation: e,
            result: n.finally(() => {
              this.queue === i && (this.queue = void 0);
            })
          };
      }
      return this.queue.result;
    }
  };