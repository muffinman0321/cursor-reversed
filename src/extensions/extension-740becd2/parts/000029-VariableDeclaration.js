var D1 = r => typeof r.uiLocation == "function",
  bo = class r {
    constructor(e) {
      this.thread = e;
      this.frames = [];
      this._frameById = new Map();
      this._lastInlineWasmExpanded = Promise.resolve(0);
      this._lastFrameThread = e;
    }
    static fromRuntime(e, t) {
      let n = new r(e);
      for (let i of t.callFrames) i.url.endsWith(".cdp") || n.frames.push(cr.fromRuntime(e, i, !1));
      return t.parentId ? (n._asyncStackTraceId = t.parentId, console.assert(!t.parent)) : n._appendStackTrace(e, t.parent), n;
    }
    static fromDebugger(e, t, n, i) {
      let o = new r(e);
      for (let s of t) o._appendFrame(cr.fromDebugger(e, s));
      return i ? (o._asyncStackTraceId = i, console.assert(!n)) : o._appendStackTrace(e, n), o;
    }
    async loadFrames(e, t) {
      return await this.expandAsyncStack(e, t), await this.expandWasmFrames(), this.frames;
    }
    async expandAsyncStack(e, t) {
      for (; this.frames.length < e && this._asyncStackTraceId;) {
        if (this._asyncStackTraceId.debuggerId && (this._lastFrameThread = qu.threadForDebuggerId(this._asyncStackTraceId.debuggerId)), !this._lastFrameThread) {
          this._asyncStackTraceId = void 0;
          break;
        }
        t && this._lastFrameThread.cdp().DotnetDebugger.setEvaluationOptions({
          options: {
            noFuncEval: t
          },
          type: "stackFrame"
        });
        let n = await this._lastFrameThread.cdp().Debugger.getStackTrace({
          stackTraceId: this._asyncStackTraceId
        });
        this._asyncStackTraceId = void 0, n && this._appendStackTrace(this._lastFrameThread, n.stackTrace);
      }
    }
    expandWasmFrames() {
      return this._lastInlineWasmExpanded = this._lastInlineWasmExpanded.then(async e => {
        for (; e < this.frames.length; e++) {
          let t = this.frames[e];
          if (!(t instanceof cr)) continue;
          let n = t.scriptSource?.resolvedSource;
          if (!_a(n)) continue;
          let i = await n.sourceMap.value.promise;
          if (!i.getFunctionStack) continue;
          let o = await i.getFunctionStack(t.rawPosition);
          if (o.length === 0) continue;
          let s = [];
          for (let a = 0; a < o.length; a++) {
            let c = new uf({
              source: n,
              thread: this.thread,
              inlineFrameIndex: a,
              name: o[a].name,
              root: t
            });
            this._frameById.set(c.frameId, c), s.push(c);
          }
          this._spliceFrames(e, 1, ...s), e += o.length - 1;
        }
        return e;
      });
    }
    frame(e) {
      return this._frameById.get(e);
    }
    _appendStackTrace(e, t) {
      for (console.assert(!t || !this._asyncStackTraceId); t;) {
        if (t.description === "async function" && t.callFrames.length && t.callFrames.shift(), t.callFrames.length) {
          this._appendFrame(new Mg(t.description || "async"));
          for (let n of t.callFrames) this._appendFrame(cr.fromRuntime(e, n, !0));
        }
        t.parentId && (this._asyncStackTraceId = t.parentId, console.assert(!t.parent)), t = t.parent;
      }
    }
    _spliceFrames(e, t, ...n) {
      this.frames.splice(e, t, ...n);
      for (let i of n) i instanceof Mg || this._frameById.set(i.frameId, i);
    }
    _appendFrame(e) {
      this._spliceFrames(this.frames.length, 0, e);
    }
    async formatAsNative() {
      return await this.formatWithMapper(e => e.formatAsNative());
    }
    async format() {
      return await this.formatWithMapper(e => e.format());
    }
    async formatWithMapper(e) {
      let t = await this.loadFrames(50);
      for (let i = t.length - 1; i >= 0; i--) {
        let o = t[i];
        if (o instanceof cr && o.isReplEval) {
          t = t.slice(0, i + 1);
          break;
        }
      }
      let n = t.map(e);
      return (await Promise.all(n)).join(`
`) + `
`;
    }
    async toDap(e) {
      let t = e.startFrame || 0,
        n = (e.levels || 50) + t,
        i = await this.loadFrames(n, e.noFuncEval);
      n = Math.min(i.length, e.levels ? n : i.length);
      let o = [];
      for (let s = t; s < n; s++) o.push(i[s].toDap(e.format));
      return {
        stackFrames: await Promise.all(o),
        totalFrames: this._asyncStackTraceId ? 1e6 : i.length
      };
    }
  },
  sS = Eh(),
  Mg = class {
    constructor(e = "async") {
      this.label = e;
      this.frameId = sS();
    }
    async toDap() {
      return {
        name: this.label,
        id: 0,
        line: 0,
        column: 0,
        presentationHint: "label"
      };
    }
    async formatAsNative() {
      return `    --- ${this.label} ---`;
    }
    async format() {
      return `\u25C0 ${this.label} \u25B6`;
    }
  },
  L1 = "<anonymous>",
  VY = /^class\s+(.+) {($|\n)/;
async function qY(r, e, t) {
  if (!e.functionName) return L1;
  if (e.functionName.includes(".")) return e.functionName;
  let n;
  if (e.this.objectId && t && (n = (await r.cdp().Runtime.callFunctionOn({
    functionDeclaration: xg.decl("64", "null"),
    objectId: e.this.objectId,
    returnByValue: !0
  }))?.result.value), !n && e.this.description) {
    n = e.this.description;
    let s = VY.exec(n);
    s && (n = s[1]);
  }
  if (!n) return e.functionName;
  let i = n.indexOf(`
`);
  i !== -1 && (n = n.slice(0, i).trim());
  let o = e.functionName;
  return n === o ? `${n}.constructor` : n ? `${n}.${o}` : o;
}
function GY(r) {
  return r.functionName || L1;
}
var cr = class r {
    constructor(e, t, n, i = !1) {
      this.callFrame = t;
      this.isAsync = i;
      this.frameId = sS();
      this.root = this;
      this.getLocationInfo = re(async () => {
        let e = this.uiLocation(),
          t = await U_(this),
          n = this.overrideName || ("this" in this.callFrame ? await qY(this._thread, this.callFrame, t === 0) : GY(this.callFrame));
        return {
          isSmartStepped: t,
          name: n,
          uiLocation: await e
        };
      });
      this.completions = re(async () => {
        if (!this._scope) return [];
        let e = this._thread.pausedVariables();
        if (!e) return [];
        let t = [];
        for (let i = 0; i < this._scope.chain.length; i++) {
          let o = this._scopeVariable(i, this._scope);
          o && t.push(e.getVariableNames({
            variablesReference: o.id
          }).then(s => s.map(({
            name: a
          }) => ({
            label: a,
            type: "property"
          }))));
        }
        let n = await Promise.all(t);
        return [].concat(...n);
      });
      this._rawLocation = n, this.uiLocation = re(() => e.rawLocationToUiLocation(n)), this._thread = e;
      let o = n.scriptId ? e.getScriptById(n.scriptId) : void 0;
      this.isReplEval = o ? o.url.endsWith(".repl") : !1;
    }
    get rawPosition() {
      return new Ze(this._rawLocation.lineNumber, this._rawLocation.columnNumber);
    }
    get rawScopeChain() {
      return this._scope?.chain || [];
    }
    static fromRuntime(e, t, n) {
      return new r(e, t, e.rawLocation(t), n);
    }
    static fromDebugger(e, t) {
      let n = new r(e, t, e.rawLocation(t));
      return n._scope = {
        chain: t.scopeChain,
        thisObject: t.this,
        returnValue: t.returnValue,
        variables: new Array(t.scopeChain.length).fill(void 0),
        callFrameId: t.callFrameId
      }, n;
    }
    get scriptId() {
      return "scriptId" in this.callFrame ? this.callFrame.scriptId : this.callFrame.location.scriptId;
    }
    get scriptSource() {
      return this._thread._sourceContainer.getScriptById(this.scriptId);
    }
    get canExplicitlyBeRestarted() {
      return !!this.callFrame.canBeRestarted;
    }
    equivalentTo(e) {
      return e instanceof r && e._rawLocation.columnNumber === this._rawLocation.columnNumber && e._rawLocation.lineNumber === this._rawLocation.lineNumber && e._rawLocation.scriptId === this._rawLocation.scriptId;
    }
    callFrameId() {
      return this._scope ? this._scope.callFrameId : void 0;
    }
    async scopes() {
      let e = this._scope;
      if (!e) throw new $(fT());
      return {
        scopes: (await Promise.all(e.chain.map(async (n, i) => {
          let o = "",
            s;
          switch (n.type) {
            case "global":
              o = xr.t("Global");
              break;
            case "local":
              o = xr.t("Local"), s = "locals";
              break;
            case "with":
              o = xr.t("With Block"), s = "locals";
              break;
            case "closure":
              o = xr.t("Closure"), s = "arguments";
              break;
            case "catch":
              o = xr.t("Catch Block"), s = "locals";
              break;
            case "block":
              o = xr.t("Block"), s = "locals";
              break;
            case "script":
              o = xr.t("Script");
              break;
            case "eval":
              o = xr.t("Eval");
              break;
            case "module":
              o = xr.t("Module");
              break;
            default:
              o = n.type.substr(0, 1).toUpperCase() + n.type.substr(1);
              break;
          }
          n.name && n.type === "closure" ? o = xr.t("Closure ({0})", n.name) : n.name && (o = `${o}: ${n.name}`);
          let a = this._scopeVariable(i, e);
          if (!a) return;
          let c = {
            name: o,
            presentationHint: s,
            expensive: n.type === "global",
            variablesReference: a.id
          };
          if (n.startLocation) {
            let u = this._thread.rawLocation(n.startLocation),
              l = await this._thread.rawLocationToUiLocation(u);
            if (c.line = (l || u).lineNumber, c.column = (l || u).columnNumber, l && (c.source = await l.source.toDap()), n.endLocation) {
              let p = this._thread.rawLocation(n.endLocation),
                d = await this._thread.rawLocationToUiLocation(p);
              c.endLine = (d || p).lineNumber, c.endColumn = (d || p).columnNumber;
            }
          }
          return c;
        }))).filter(ot)
      };
    }
    getStepSkipList(e) {
      return Promise.resolve(void 0);
    }
    async toDap(e) {
      let {
          isSmartStepped: t,
          name: n,
          uiLocation: i
        } = await this.getLocationInfo(),
        o = i ? await i.source.toDap() : void 0,
        s = t ? "deemphasize" : "normal";
      t && o && (o.origin = t === 1 ? xr.t("Skipped by smartStep") : xr.t("Skipped by skipFiles"));
      let a = (i || this._rawLocation).lineNumber,
        c = (i || this._rawLocation).columnNumber,
        u = n;
      return o && e && (e.module && (u += ` [${o.name}]`), e.line && (u += ` Line ${a}`)), {
        id: this.frameId,
        name: u,
        line: a,
        column: c,
        source: o,
        presentationHint: s,
        canRestart: this.callFrame.canBeRestarted ?? !this.isAsync
      };
    }
    async formatAsNative() {
      let {
          name: e,
          uiLocation: t
        } = await this.getLocationInfo(),
        n = (await t?.source.existingAbsolutePath()) || (await t?.source.prettyName()) || this.callFrame.url,
        {
          lineNumber: i,
          columnNumber: o
        } = t || this._rawLocation;
      return `    at ${e} (${n}:${i}:${o})`;
    }
    async format() {
      let {
          name: e,
          uiLocation: t
        } = await this.getLocationInfo(),
        n = (await t?.source.prettyName()) || "<unknown>",
        i = t || this._rawLocation,
        o = `${e} @ ${n}:${i.lineNumber}`;
      return i.columnNumber > 1 && (o += `:${i.columnNumber}`), o;
    }
    _scopeVariable(e, t) {
      let n = t.variables[e];
      if (n) return n;
      let i = {
          stackFrame: this,
          callFrameId: t.callFrameId,
          scopeNumber: e
        },
        o = [];
      e === 0 && (t.thisObject && o.push({
        name: "this",
        value: t.thisObject
      }), t.returnValue && o.push({
        name: xr.t("Return value"),
        value: t.returnValue
      }));
      let s = this._thread.pausedVariables();
      if (!s) return;
      let a = s.createScope(t.chain[e].object, i, o);
      return t.variables[e] = a;
    }
  },
  oS = {
    scopes: []
  },
  uf = class {
    constructor(e) {
      this.frameId = sS();
      this.name = e.name, this.root = e.root, this.thread = e.thread, this.source = e.source, this.inlineFrameIndex = e.inlineFrameIndex, this.wasmPosition = new st(this.inlineFrameIndex, this.root.rawPosition.base0.columnNumber), this.uiLocation = re(() => e.thread._sourceContainer.preferredUiLocation({
        columnNumber: e.root.rawPosition.base1.columnNumber,
        lineNumber: e.inlineFrameIndex + 1,
        source: e.source
      }));
    }
    async formatAsNative() {
      let {
        columnNumber: e,
        lineNumber: t,
        source: n
      } = await this.uiLocation();
      return `    at ${this.name} (${n.url}:${t}:${e})`;
    }
    async format() {
      let {
          columnNumber: e,
          lineNumber: t,
          source: n
        } = await this.uiLocation(),
        i = (await n.prettyName()) || "<unknown>";
      return `${this.name} @ ${i}:${t}:${e}`;
    }
    async toDap() {
      let {
        columnNumber: e,
        lineNumber: t,
        source: n
      } = await this.uiLocation();
      return Promise.resolve({
        id: this.frameId,
        name: this.name,
        column: e,
        line: t,
        source: await n.toDap()
      });
    }
    async getStepSkipList(e) {
      let t = this.source.sourceMap.value.settledValue;
      if (!t?.getStepSkipList) return;
      let n = await this.uiLocation();
      return n ? t.getStepSkipList(e, this.wasmPosition, n.source.compiledToSourceUrl.get(this.source), new Ze(n.lineNumber, n.columnNumber)) : t.getStepSkipList(e, this.root.rawPosition);
    }
    async scopes() {
      let e = this.source.sourceMap.value.settledValue,
        t = this.root.callFrameId();
      if (!e || !t) return oS;
      let n = await e.getVariablesInScope?.(t, this.wasmPosition);
      if (!n) return oS;
      let i = this.thread.pausedVariables();
      if (!i) return oS;
      let o = {
        stackFrame: this.root,
        callFrameId: t,
        scopeNumber: 0
      };
      return {
        scopes: await Promise.all([...ZT(n, s => s.scope)].map(([s, a]) => i.createWasmScope(s, a, o).toDap("propertyValue").then(c => ({
          name: c.name,
          variablesReference: c.variablesReference,
          expensive: s !== "LOCAL"
        }))))
      };
    }
  };
var T1 = g(ie());
var Fa = class {
    constructor(e) {
      this.event = e;
      this.stackTrace = re(e => this.event.stackTrace ? bo.fromRuntime(e, this.event.stackTrace) : void 0);
      this.getUiLocation = re(async e => {
        let t = this.stackTrace(e);
        if (!t) return;
        let n;
        for (let i of t.frames) {
          if (!(i instanceof cr)) continue;
          let o = await i.uiLocation();
          if (o && (n || (n = o), !o.source.blackboxed())) return {
            source: await o.source.toDap(),
            line: o.lineNumber,
            column: o.columnNumber
          };
        }
        if (n) return {
          source: await n.source.toDap(),
          line: n.lineNumber,
          column: n.columnNumber
        };
      });
    }
    formatDefaultString(e, t, n = !1) {
      let o = t.length > 1 && t[0].type === "string" ? R_(t[0].value, t.slice(1), F_) : R_("", t, F_),
        s = o.result + `
`;
      return o.usedAllSubs && !t.some(Ra) ? {
        output: s
      } : this.formatComplexStringOutput(e, s, t, n);
    }
    async formatComplexStringOutput(e, t, n, i) {
      (n.some(s => s.subtype === "error") || ds.isStackLike(t)) && (await this.getUiLocation(e), t = await e.replacePathsInStackTrace(t), i = !0);
      let o = e.replVariables.createVariableForOutput(t, n, i ? this.stackTrace(e) : void 0);
      return {
        output: t,
        variablesReference: o.id
      };
    }
  },
  Og = class extends Fa {
    async toDap(e) {
      return this.event.args[0]?.value === "console.assert" && (this.event.args[0].value = T1.t("Assertion failed")), {
        category: "stderr",
        ...(await this.formatDefaultString(e, this.event.args, !0)),
        ...(await this.getUiLocation(e))
      };
    }
  },
  Ba = class extends Fa {
    constructor(t, n, i) {
      super(t);
      this.includeStack = n;
      this.category = i;
    }
    async toDap(t) {
      return {
        category: this.category,
        ...(await this.formatDefaultString(t, this.event.args, this.includeStack)),
        ...(await this.getUiLocation(t))
      };
    }
  },
  ms = class extends Ba {
    constructor(e) {
      super(e, !1, "stdout");
    }
  },
  Ng = class extends Ba {
    constructor(e) {
      super(e, !0, "stdout");
    }
  },
  Fg = class extends Ba {
    constructor(e) {
      super(e, !0, "stderr");
    }
  },
  Bg = class extends Ba {
    constructor(e) {
      super(e, !0, "stderr");
    }
  },
  Ug = class extends Fa {
    async toDap(e) {
      return {
        category: "stdout",
        group: this.event.type === "startGroupCollapsed" ? "startCollapsed" : "start",
        ...(await this.formatDefaultString(e, this.event.args)),
        ...(await this.getUiLocation(e))
      };
    }
  },
  Wg = class extends Ba {
    constructor(e) {
      super(e, !1, "stdout");
    }
    async toDap(e) {
      return this.event.args[0]?.preview ? {
        category: "stdout",
        output: "",
        variablesReference: e.replVariables.createVariableForOutput("", this.event.args, void 0, this.event.type).id,
        ...(await this.getUiLocation(e))
      } : super.toDap(e);
    }
  };
var cf = class extends Fa {
  constructor() {
    super(...arguments);
    this.stackTrace = re(t => {
      if (this.event.stackTrace) return bo.fromRuntime(t, this.event.stackTrace);
      if (this.event.scriptId) return bo.fromRuntime(t, {
        callFrames: [{
          functionName: "(program)",
          lineNumber: this.event.lineNumber,
          columnNumber: this.event.columnNumber,
          scriptId: this.event.scriptId,
          url: this.event.url || ""
        }]
      });
    });
  }
  async toDap(t) {
    let n = this.event.exception ? Oa(this.event.exception) : {
        title: ""
      },
      i = n.title;
    i.startsWith("Uncaught") || (i = `Uncaught ${this.event.exception?.className ?? "Error"} ` + i);
    let o = this.stackTrace(t),
      s = this.event.exception && !n.stackTrace ? [this.event.exception] : [];
    return ds.isStackLike(i) ? i = await t.replacePathsInStackTrace(i) : o && (i += `
` + (await o.formatAsNative())), {
      category: "stderr",
      output: i,
      variablesReference: o || s.length ? t.replVariables.createVariableForOutput(i, s, o).id : void 0,
      ...(await this.getUiLocation(t))
    };
  }
};
var jg = Symbol("IConsole");
var pf = g(T());
var $1 = g(T());
var Hs = Symbol("IShutdownParticipants"),
  Gu = class {
    constructor() {
      this.participants = [];
    }
    register(e, t) {
      if (this.shutdownStage !== void 0 && this.shutdownStage >= e) return t(!0), os;
      for (; this.participants.length <= e;) this.participants.push(new Set());
      return this.participants[e].add(t), {
        dispose: () => this.participants[e].delete(t)
      };
    }
    async shutdownContext() {
      (this.shutdownStage === void 0 || this.shutdownStage < 0) && (await Promise.all([...this.participants[0]].map(e => e(!1))));
    }
    async shutdownAll() {
      for (this.shutdownStage = 0; this.shutdownStage < this.participants.length; this.shutdownStage++) await Promise.all([...this.participants[this.shutdownStage]].map(e => e(!0)));
    }
  };
Gu = I([(0, $1.injectable)()], Gu);
var lf = class {
    toDap() {
      return {
        category: "console",
        output: "\x1B[2J"
      };
    }
  },
  Vg = class {
    toDap() {
      return {
        category: "stdout",
        output: "",
        group: "end"
      };
    }
  };
var qg = class {
    constructor(e) {
      this.sink = e;
      this.q = [];
      this.disposed = !1;
      this.onDrainedEmitter = new D();
      this.onDrained = this.onDrainedEmitter.event;
    }
    get length() {
      return this.q.length;
    }
    enqueue(e) {
      this.disposed || (this.q.push(new aS(e)), this.q.length === 1 && this.process());
    }
    dispose() {
      this.disposed = !0, this.q = [];
    }
    async process() {
      let e = this.q.findIndex(t => t.value === R1);
      e === 0 ? await this.q[0].wait : e === -1 ? (this.sink(k1(this.q)), this.q = []) : (this.sink(k1(this.q.slice(0, e))), this.q = this.q.slice(e)), this.q.length ? this.process() : this.onDrainedEmitter.fire();
    }
  },
  k1 = r => r.map(e => e.value).filter(e => e !== M1),
  R1 = Symbol("unsettled"),
  M1 = Symbol("unsettled"),
  aS = class {
    constructor(e) {
      this.value = R1;
      e instanceof Promise ? this.wait = e.then(t => {
        this.value = t;
      }, () => {
        this.value = M1;
      }) : (this.value = e, this.wait = Promise.resolve());
    }
  };
var XY = new Set(["group", "assert", "count"]),
  Ku = class {
    constructor(e, t) {
      this.dap = e;
      this.isDirty = !1;
      this.queue = new qg(e => {
        for (let t of e) this.dap.output(t);
      });
      this.onDrained = this.queue.onDrained;
      t.register(0, async n => {
        this.length && (await new Promise(i => this.onDrained(i))), n && this.dispose();
      });
    }
    get length() {
      return this.queue.length;
    }
    dispose() {
      this.queue.dispose();
    }
    dispatch(e, t) {
      let n = this.parse(t);
      n && this.enqueue(e, n);
    }
    enqueue(e, t) {
      if (!(t instanceof lf)) this.isDirty = !0;else if (this.isDirty) this.isDirty = !1;else return;
      this.queue.enqueue(t.toDap(e));
    }
    parse(e) {
      if (e.type === "log") {
        let t = e.stackTrace?.callFrames[0];
        if (t && t.url === "internal/console/constructor.js" && XY.has(t.functionName)) return;
      }
      switch (e.type) {
        case "clear":
          return new lf();
        case "endGroup":
          return new Vg();
        case "assert":
          return new Og(e);
        case "table":
          return new Wg(e);
        case "startGroup":
        case "startGroupCollapsed":
          return new Ug(e);
        case "debug":
        case "log":
        case "info":
          return new ms(e);
        case "trace":
          return new Ng(e);
        case "error":
          return new Bg(e);
        case "warning":
          return new Fg(e);
        case "dir":
        case "dirxml":
          return new ms(e);
        case "count":
          return new ms(e);
        case "profile":
        case "profileEnd":
          return new ms(e);
        case "timeEnd":
          return new ms(e);
        default:
          try {
            Lc(e.type, "unknown console message type");
          } catch {}
      }
    }
  };
Ku = I([(0, pf.injectable)(), m(0, (0, pf.inject)(Ar)), m(1, (0, pf.inject)(Hs))], Ku);
var Ua = g(T()),
  F1 = require("os"),
  B1 = require("path");
var cS = require("path"),
  O1 = (0, cS.join)(__dirname, "diagnosticTool.js"),
  N1 = (0, cS.join)(__dirname, "diagnosticTool.css");
var Ui = Symbol("ITarget"),
  Gt = Symbol("ILauncher");
var gs = class {
  constructor(e, t, n, i) {
    this.fs = e;
    this.sources = t;
    this.breakpoints = n;
    this.target = i;
  }
  async generateObject() {
    let [e] = await Promise.all([this.dumpSources()]);
    return {
      breakpoints: this.dumpBreakpoints(),
      sources: e,
      config: this.target.launchConfig
    };
  }
  async generateHtml(e = (0, B1.join)((0, F1.tmpdir)(), "js-debug-diagnostics.html")) {
    return await this.fs.writeFile(e, `<!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
        <style>${await this.fs.readFile(N1, "utf-8")}<</style>
      </head>
      <body>
        <script>window.DUMP=${JSON.stringify(await this.generateObject())}</script>
        <script>${await this.fs.readFile(O1, "utf-8")}</script>
      </body>
      </html>`), e;
  }
  dumpBreakpoints() {
    let e = [];
    for (let t of [this.breakpoints.appliedByPath, this.breakpoints.appliedByRef]) for (let n of t.values()) for (let i of n) {
      let o = i.diagnosticDump();
      e.push({
        source: o.source,
        params: o.params,
        cdp: o.cdp.map(s => s.state === 1 ? {
          ...s,
          uiLocations: s.uiLocations.map(a => this.dumpUiLocation(a))
        } : {
          ...s,
          done: void 0
        })
      });
    }
    return e;
  }
  dumpSources() {
    let e = [],
      t = 0;
    for (let n of this.sources.sources) e.push((async () => ({
      uniqueId: t++,
      url: n.url,
      sourceReference: n.sourceReference,
      absolutePath: n.absolutePath,
      actualAbsolutePath: await n.existingAbsolutePath(),
      scriptIds: n.scripts.map(i => i.scriptId),
      prettyName: await n.prettyName(),
      compiledSourceRefToUrl: n instanceof ft ? [...n.compiledToSourceUrl.entries()].map(([i, o]) => [i.sourceReference, o]) : void 0,
      sourceMap: Aa(n) ? {
        url: n.sourceMap.metadata.sourceMapUrl,
        metadata: n.sourceMap.metadata,
        sources: ro(Object.fromEntries(n.sourceMap.sourceByUrl), i => i.sourceReference)
      } : void 0
    }))());
    return Promise.all(e);
  }
  dumpUiLocation(e) {
    return {
      lineNumber: e.lineNumber,
      columnNumber: e.columnNumber,
      sourceReference: e.source.sourceReference
    };
  }
};
gs = I([(0, Ua.injectable)(), m(0, (0, Ua.inject)(se)), m(1, (0, Ua.inject)(kt)), m(2, (0, Ua.inject)(mn)), m(3, (0, Ua.inject)(Ui))], gs);
var W1 = g(ie()),
  Gg = g(T());
var U1 = "@vscode/dwarf-debugging",
  Xu = class {
    constructor(e) {
      this.dap = e;
      this.didPrompt = !1;
    }
    async load() {
      try {
        return await import(U1);
      } catch {
        return;
      }
    }
    prompt() {
      this.didPrompt || (this.didPrompt = !0, this.dap.output({
        output: W1.t("You may install the `{}` module via npm for enhanced WebAssembly debugging", U1),
        category: "console"
      }));
    }
  };
Xu = I([(0, Gg.injectable)(), m(0, (0, Gg.inject)(Ar))], Xu);
var ys = g(T());
var Ju = Symbol("IExceptionPauseService");
var zu = class {
  constructor(e, t, n, i, o) {
    this.evaluator = e;
    this.scriptSkipper = t;
    this.dap = n;
    this.sourceContainer = o;
    this.state = {
      cdp: "none"
    };
    this.blocker = Ee();
    this.noDebug = !!i.noDebug, this.breakOnError = i.__breakOnConditionalError, this.blocker.resolve();
  }
  get launchBlocker() {
    return this.blocker.promise;
  }
  async setBreakpoints(e) {
    if (!this.noDebug) {
      try {
        this.state = this.parseBreakpointRequest(e);
      } catch (t) {
        if (!(t instanceof $)) throw t;
        this.dap.output({
          category: "stderr",
          output: t.message
        });
        return;
      }
      this.cdp ? await this.sendToCdp(this.cdp) : this.state.cdp !== "none" && this.blocker.hasSettled() && (this.blocker = Ee());
    }
  }
  async shouldPauseAt(e) {
    if (e.reason !== "exception" && e.reason !== "promiseRejection" || this.state.cdp === "none" || e.callFrames.some(n => this.sourceContainer.getSourceScriptById(n.location.scriptId)?.url.endsWith(".cdp")) || this.shouldScriptSkip(e)) return !1;
    let t = this.state.condition;
    if (e.data?.uncaught) {
      if (t.uncaught && !(await this.evalCondition(e, t.uncaught))) return !1;
    } else if (t.caught && !(await this.evalCondition(e, t.caught))) return !1;
    return !0;
  }
  async apply(e) {
    this.cdp = e, this.state.cdp !== "none" && (await this.sendToCdp(e));
  }
  async sendToCdp(e) {
    await e.Debugger.setPauseOnExceptions({
      state: this.state.cdp
    }), this.blocker.resolve();
  }
  async evalCondition(e, t) {
    return !!(await t({
      callFrameId: e.callFrames[0].callFrameId
    }, i => i === "error" ? e.data : void 0))?.result.value;
  }
  shouldScriptSkip(e) {
    if (e.data?.uncaught || !e.callFrames.length) return !1;
    let t = this.sourceContainer.getScriptById(e.callFrames[0].location.scriptId);
    return !!t && this.scriptSkipper.isScriptSkipped(t.url);
  }
  parseBreakpointRequest(e) {
    let t = (e.filterOptions ?? []).concat(e.filters.map(a => ({
        filterId: a
      }))),
      n = "none",
      i = [],
      o = [];
    for (let {
      filterId: a,
      condition: c
    } of t) a === "all" ? (n = "all", c && i.push(a)) : a === "uncaught" && (n === "none" && (n = "uncaught"), c && o.push(a));
    let s = a => {
      if (a.length === 0) return;
      let c = "!!(" + t.map(p => p.condition).filter(ot).join(") || !!(") + ")",
        u = Jo(c);
      if (u) throw new $(Ko({
        line: 0,
        condition: c
      }, u.message));
      let l = LA(c, this.breakOnError);
      return this.evaluator.prepare(l, {
        hoist: ["error"]
      }).invoke;
    };
    return n === "none" ? {
      cdp: n
    } : {
      cdp: n,
      condition: {
        caught: s(i),
        uncaught: s(o)
      }
    };
  }
};
zu = I([(0, ys.injectable)(), m(0, (0, ys.inject)(pn)), m(1, (0, ys.inject)(ss)), m(2, (0, ys.inject)(Ar)), m(3, (0, ys.inject)(be)), m(4, (0, ys.inject)(kt))], zu);
var zg = g(T());
var Kg = class {
  constructor() {
    this.didEnable = new WeakSet();
  }
  async retrieve(e) {
    this.didEnable.has(e) || (this.didEnable.add(e), await e.Performance.enable({}));
    let t = await e.Performance.getMetrics({});
    if (!t) return {
      error: "Error in CDP"
    };
    let n = {};
    for (let i of t.metrics) n[i.name] = i.value;
    return {
      metrics: n
    };
  }
};
var Xg = class {
  async retrieve(e) {
    let t = await e.Runtime.evaluate({
      expression: `({
        memory: process.memoryUsage(),
        cpu: process.cpuUsage(),
        timestamp: Date.now(),
        resourceUsage: process.resourceUsage && process.resourceUsage(),
      })${Ye()}`,
      returnByValue: !0
    });
    return t ? t.exceptionDetails ? {
      error: t.exceptionDetails.text
    } : {
      metrics: t.result.value
    } : {
      error: "No response from CDP"
    };
  }
};
var Jg = Symbol("IPerformanceProvider"),
  Wa = class {
    constructor(e) {
      this.target = e;
    }
    create() {
      return this.target.type() === "node" ? new Xg() : new Kg();
    }
  };
Wa = I([(0, zg.injectable)(), m(0, (0, zg.inject)(Ui))], Wa);
var hS = g(ie()),
  q1 = require("crypto"),
  bs = g(T()),
  G1 = require("os"),
  K1 = require("path");
var Zg = g(T());
var uS = g(ie()),
  ja = g(T()),
  Yg = require("path");
var Yu = class {
  constructor(e) {
    this.sources = e;
    this.locationIdCounter = 0;
    this.locationsByRef = new Map();
  }
  getLocationIdFor(e) {
    let t = [e.functionName, e.url, e.scriptId, e.lineNumber, e.columnNumber].join(":"),
      n = this.locationsByRef.get(t);
    if (n) return n.id;
    let i = this.locationIdCounter++;
    return this.locationsByRef.set(t, {
      id: i,
      callFrame: e,
      locations: (async () => {
        let o = await this.sources.getScriptById(e.scriptId)?.source;
        if (!o) return [];
        let s = await this.sources.currentSiblingUiLocations({
          lineNumber: e.lineNumber + 1,
          columnNumber: e.columnNumber + 1,
          source: o
        });
        return Promise.all(s.map(async a => ({
          ...a,
          source: await a.source.toDap()
        })));
      })()
    }), i;
  }
  getLocations() {
    return Promise.all([...this.locationsByRef.values()].sort((e, t) => e.id - t.id).map(async e => ({
      callFrame: e.callFrame,
      locations: await e.locations
    })));
  }
};
var Ot = class {
  constructor(e, t, n, i) {
    this.cdp = e;
    this.fs = t;
    this.sources = n;
    this.launchConfig = i;
  }
  static canApplyTo() {
    return !0;
  }
  async start(e, t) {
    if (!(await this.cdp.Profiler.start({}))) throw new $(Kc());
    return new lS(this.cdp, this.fs, this.sources, this.launchConfig.__workspaceFolder, t);
  }
  async save(e, t) {
    let n = await j1(e, this.sources, this.launchConfig.__workspaceFolder);
    (0, Yg.isAbsolute)(t) || (t = (0, Yg.join)(this.launchConfig.__workspaceFolder, t)), await this.fs.writeFile(t, JSON.stringify(n));
  }
};
Ot.type = "cpu", Ot.extension = ".cpuprofile", Ot.label = uS.t("CPU Profile"), Ot.description = uS.t("Generates a .cpuprofile file you can open in VS Code or the Edge/Chrome devtools"), Ot.editable = !0, Ot = I([(0, ja.injectable)(), m(0, (0, ja.inject)(Qe)), m(1, (0, ja.inject)(se)), m(2, (0, ja.inject)(kt)), m(3, (0, ja.inject)(be))], Ot);
var lS = class {
  constructor(e, t, n, i, o) {
    this.cdp = e;
    this.fs = t;
    this.sources = n;
    this.workspaceFolder = i;
    this.file = o;
    this.stopEmitter = new D();
    this.disposed = !1;
    this.onUpdate = new D().event;
    this.onStop = this.stopEmitter.event;
  }
  async dispose() {
    this.disposed || (this.disposed = !0, this.stopEmitter.fire());
  }
  async stop() {
    let e = await this.cdp.Profiler.stop({});
    if (!e) throw new $(Kc());
    await this.dispose();
    let t = await j1(e.profile, this.sources, this.workspaceFolder);
    await this.fs.writeFile(this.file, JSON.stringify(t));
  }
};
async function j1(r, e, t) {
  let n = new Yu(e),
    i = r.nodes.map(o => ({
      ...o,
      locationId: n.getLocationIdFor(o.callFrame),
      positionTicks: o.positionTicks?.map(s => ({
        ...s,
        startLocationId: n.getLocationIdFor({
          ...o.callFrame,
          lineNumber: s.line - 1,
          columnNumber: 0
        }),
        endLocationId: n.getLocationIdFor({
          ...o.callFrame,
          lineNumber: s.line,
          columnNumber: 0
        })
      }))
    }));
  return {
    ...r,
    nodes: i,
    $vscode: {
      rootPath: t,
      locations: await n.getLocations()
    }
  };
}
var pS = g(ie()),
  Va = g(T());
var Jr = class {
  constructor(e, t, n, i) {
    this.cdp = e;
    this.fs = t;
    this.sources = n;
    this.launchConfig = i;
  }
  static canApplyTo() {
    return !0;
  }
  async start(e, t) {
    if (await this.cdp.HeapProfiler.enable({}), !(await this.cdp.HeapProfiler.startSampling({}))) throw new $(Kc());
    return new dS(this.cdp, this.fs, this.sources, this.launchConfig.__workspaceFolder, t);
  }
};
Jr.type = "heap", Jr.extension = ".heapprofile", Jr.label = pS.t("Heap Profile"), Jr.description = pS.t("Generates a .heapprofile file you can open in VS Code or the Edge/Chrome devtools"), Jr.editable = !0, Jr = I([(0, Va.injectable)(), m(0, (0, Va.inject)(Qe)), m(1, (0, Va.inject)(se)), m(2, (0, Va.inject)(kt)), m(3, (0, Va.inject)(be))], Jr);
var dS = class {
  constructor(e, t, n, i, o) {
    this.cdp = e;
    this.fs = t;
    this.sources = n;
    this.workspaceFolder = i;
    this.file = o;
    this.stopEmitter = new D();
    this.disposed = !1;
    this.onUpdate = new D().event;
    this.onStop = this.stopEmitter.event;
  }
  async dispose() {
    this.disposed || (this.disposed = !0, await this.cdp.HeapProfiler.disable({}), this.stopEmitter.fire());
  }
  async stop() {
    let e = await this.cdp.HeapProfiler.stopSampling({});
    if (!e) throw new $(Kc());
    await this.dispose();
    let t = await this.annotateSources(e.profile);
    await this.fs.writeFile(this.file, JSON.stringify(t));
  }
  async annotateSources(e) {
    let t = new Yu(this.sources),
      n = (o, s) => {
        s.locationId = t.getLocationIdFor(o.callFrame);
        for (let a of o.children) {
          let c = {
            ...a,
            children: []
          };
          s.children.push(c), n(a, c);
        }
      },
      i = {
        ...e.head,
        children: []
      };
    return n(e.head, i), {
      ...e,
      head: i,
      $vscode: {
        rootPath: this.workspaceFolder,
        locations: await t.getLocations()
      }
    };
  }
};
var fS = g(ie()),
  V1 = require("fs"),
  Qg = g(T());