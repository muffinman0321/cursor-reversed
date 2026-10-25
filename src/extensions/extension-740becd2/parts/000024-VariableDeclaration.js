var is = class {
  constructor(e) {
    this.evaluator = e;
  }
  compile(e, t) {
    let n = this.logMessageToExpression(t),
      i = Jo(n);
    if (i) throw new $(Ko(e, i.message));
    let {
      canEvaluateDirectly: o,
      invoke: s
    } = this.evaluator.prepare(n);
    return o ? new Sa(e, this.logMessageToExpression(t)) : new MH(s);
  }
  serializeLogStatements(e) {
    return WT([], e, !1);
  }
  logMessageToExpression(e) {
    let t = u => u.replace(/%/g, "%%"),
      n = [],
      i = [],
      o = 0;
    for (;;) {
      let u = e.indexOf("{", o);
      if (u === -1) {
        n.push(t(e.slice(o)));
        break;
      }
      n.push(t(e.slice(o, u)));
      let [l] = vd(e.slice(u));
      if (o = u + l.end, o - 1 === u + 1 || e[o - 1] !== "}") {
        n.push(t(e.slice(u, o)));
        continue;
      }
      if (l.type !== "BlockStatement") break;
      l.body.length === 1 && l.body[0].type === "BlockStatement" && (l.body = vd(`(${e.slice(u + 1, o - 2)}})`)), i.push(po(this.serializeLogStatements(l.body))), n.push("%O");
    }
    let a = `console.log(${[JSON.stringify(n.join("")), ...i].join(", ")}), false`,
      c = (0, U$.createHash)("sha256").update(a).digest("hex").slice(0, 7);
    return a + `
//# sourceURL=logpoint-${c}.cdp`;
  }
};
is = I([(0, OH.injectable)(), m(0, (0, OH.inject)(pn))], is);
var f6 = new Sa({
    line: 0
  }, void 0),
  hle = new Sa({
    line: 0
  }, "false"),
  NH = Symbol("IBreakpointConditionFactory"),
  Hu = class {
    constructor(e, t, n) {
      this.logPointCompiler = e;
      this.evaluator = t;
      this.breakOnError = n.__breakOnConditionalError;
    }
    getConditionFor(e) {
      return e.condition ? RH.parse(e, e.condition, this.breakOnError, this.evaluator) : e.logMessage ? this.logPointCompiler.compile(e, e.logMessage) : e.hitCondition ? mu.parse(e.hitCondition) : f6;
    }
  };
Hu = I([(0, gu.injectable)(), m(0, (0, gu.inject)(is)), m(1, (0, gu.inject)(pn)), m(2, (0, gu.inject)(be))], Hu);
var UH = require("path");
var FH = (r, e) => r.lineNumber === e.lineNumber && r.columnNumber === e.columnNumber;
var BH = r => !("location" in r),
  W$ = r => "location" in r,
  h6 = (r, e) => r.url && e === r.url || r.urlRegex && new RegExp(r.urlRegex).test(e),
  yu = class {
    constructor(e, t, n) {
      this._manager = e;
      this._source = t;
      this._originalPosition = n;
      this.isEnabled = !1;
      this.setInCdpScriptIds = new Set();
      this.cdpScriptIds = this.setInCdpScriptIds;
      this.cdpBreakpoints = [];
      this._cdpIds = new Set();
    }
    get enabled() {
      return this.isEnabled;
    }
    get cdpIds() {
      return this._cdpIds;
    }
    get source() {
      return this._source;
    }
    get originalPosition() {
      return this._originalPosition;
    }
    async updateSourceLocation(e, t, n) {
      this._source = t, this._originalPosition = n;
      let i = [];
      for (let o of this.cdpBreakpoints) o.state === 1 && i.push(this.updateUiLocations(e, o.cdpId, o.locations));
      await Promise.all(i);
    }
    async refreshUiLocations(e) {
      await Promise.all(this.cdpBreakpoints.filter(t => t.state === 1).map(t => this.updateUiLocations(e, t.cdpId, t.locations)));
    }
    async enable(e) {
      if (this.isEnabled) return;
      this.isEnabled = !0;
      let t = [this._setPredicted(e)],
        n = this._manager._sourceContainer.source(this.source);
      if ((!n || !(n instanceof ft)) && t.push(this._setByPath(e, n?.offsetSourceToScript(this.originalPosition) || this.originalPosition)), await Promise.all(t), n && this.isEnabled) {
        let i = await this._manager._sourceContainer.currentSiblingUiLocations({
          lineNumber: this.originalPosition.lineNumber,
          columnNumber: this.originalPosition.columnNumber,
          source: n
        });
        await Promise.all(i.map(o => this._setByUiLocation(e, n.offsetSourceToScript(o))));
      }
    }
    async updateUiLocations(e, t, n) {
      this.updateExistingCdpRef(t, a => ({
        ...a,
        locations: n
      }));
      let i = (await Promise.all(n.map(a => e.rawLocationToUiLocation(e.rawLocation(a))))).find(a => !!a);
      if (!i) return;
      let o = this._manager._sourceContainer.source(this.source);
      if (!o) return;
      let s = await this._manager._sourceContainer.currentSiblingUiLocations(i);
      this.updateExistingCdpRef(t, a => {
        let c = s.filter(u => u.source === o);
        return {
          ...a,
          locations: n,
          uiLocations: c.length ? c : s
        };
      });
    }
    compare(e) {
      let t = this.originalPosition,
        n = e.originalPosition;
      return t.lineNumber !== n.lineNumber ? t.lineNumber - n.lineNumber : t.columnNumber - n.columnNumber;
    }
    async disable() {
      if (!this.isEnabled) return;
      this.isEnabled = !1;
      let e = this.cdpBreakpoints.map(t => this.removeCdpBreakpoint(t));
      await Promise.all(e);
    }
    async updateForNewLocations(e, t) {
      let n = this._manager._sourceContainer.source(this.source);
      if (!n) return [];
      let i = await this._manager._sourceContainer.currentSiblingUiLocations({
        lineNumber: this.originalPosition.lineNumber,
        columnNumber: this.originalPosition.columnNumber,
        source: n
      }, await t.source);
      if (!i.length) return [];
      let o = [];
      for (let s of i) o.push(this._setForSpecific(e, t, n.offsetSourceToScript(s)));
      for (let s of this.cdpBreakpoints) {
        if (!BH(s.args) || !h6(s.args, t.url)) continue;
        let a = s.args;
        i.some(c => c.columnNumber - 1 === a.columnNumber && c.lineNumber - 1 === a.lineNumber) || (this._manager.logger.verbose("runtime.sourcemap", "Adjusted breakpoint due to overlaid sourcemap", {
          url: n.url
        }), o.push(this.removeCdpBreakpoint(s)));
      }
      return await Promise.all(o), i;
    }
    executionContextWasCleared() {
      this.updateCdpRefs(e => e.filter(t => BH(t.args)));
    }
    hasResolvedAt(e, t) {
      let {
        lineNumber: n,
        columnNumber: i
      } = t.base0;
      return this.cdpBreakpoints.some(o => o.state === 1 && o.locations.some(s => s.scriptId === e && s.lineNumber === n && (s.columnNumber === void 0 || s.columnNumber === i)));
    }
    getBreakCondition() {}
    updateExistingCdpRef(e, t) {
      this.updateCdpRefs(n => n.map(i => i.state !== 1 || i.cdpId !== e ? i : t(i)));
    }
    updateCdpRefs(e) {
      let t = this;
      t.cdpBreakpoints = e(this.cdpBreakpoints);
      let n = new Set();
      this.setInCdpScriptIds.clear();
      for (let i of this.cdpBreakpoints) if (i.state === 1) {
        n.add(i.cdpId);
        for (let o of i.locations) this.setInCdpScriptIds.add(o.scriptId);
      }
      this._cdpIds = n;
    }
    async _setPredicted(e) {
      if (!this.source.path || !this._manager._breakpointsPredictor) return;
      let t = this._manager._breakpointsPredictor.predictedResolvedLocations({
          absolutePath: this.source.path,
          lineNumber: this.originalPosition.lineNumber,
          columnNumber: this.originalPosition.columnNumber
        }),
        n = [];
      for (let i of t) {
        let o = this._manager._sourceContainer.sourcePathResolver.absolutePathToUrlRegexp(i.absolutePath);
        o !== void 0 && (typeof o == "string" ? n.push(this._setByUrlRegexp(e, o, i)) : n.push(o.then(s => s ? this._setByUrlRegexp(e, s, i) : void 0)));
      }
      await Promise.all(n);
    }
    async _setByUiLocation(e, t) {
      await Promise.all(t.source.scripts.map(n => this._setForSpecific(e, n, t)));
    }
    async _setByPath(e, t) {
      let n = this._manager._sourceContainer.source({
        path: this.source.path
      });
      if (!(n instanceof ft && [...n.compiledToSourceUrl.keys()].some(o => o.absolutePath === this.source.path))) if (this.source.path) {
        let i = await this._manager._sourceContainer.sourcePathResolver.absolutePathToUrlRegexp(this.source.path);
        if (!i) return;
        await this._setByUrlRegexp(e, i, t);
      } else {
        let o = this._manager._sourceContainer.source(this.source)?.url;
        if (!o) return;
        await this._setByUrl(e, o, t), this.source.path !== o && this.source.path !== void 0 && (await this._setByUrl(e, we(this.source.path), t));
      }
    }
    hasSetOnLocation(e, t) {
      return this.cdpBreakpoints.find(n => e.scriptId && W$(n.args) && n.args.location.scriptId === e.scriptId && FH(n.args.location, t) || e.url && !e.hasSourceURL && BH(n.args) && (n.args.urlRegex ? new RegExp(n.args.urlRegex).test(e.url) : e.url === n.args.url) && FH(n.args, t));
    }
    hasSetOnLocationByUrl(e, t, n) {
      return this.cdpBreakpoints.find(i => {
        if (BH(i.args)) return FH(i.args, n) ? e === "url" ? i.args.urlRegex ? new RegExp(i.args.urlRegex).test(t) : i.args.url === t : e === "re" && i.args.urlRegex === t : !1;
        let o = this._manager._sourceContainer.getScriptById(i.args.location.scriptId);
        if (o) return FH(i.args.location, n) && e === "re" ? new RegExp(t).test(o.url) : o.url === t;
      });
    }
    async _setForSpecific(e, t, n) {
      return t.url && !t.hasSourceURL && (!t.embedderName || t.embedderName === t.url) ? this._setByUrl(e, t.url, n) : this._setByScriptId(e, t, n);
    }
    async _setByUrl(e, t, n) {
      n = fo(n);
      let i = this.hasSetOnLocationByUrl("url", t, n);
      if (i) {
        i.state === 0 && (await i.done);
        return;
      }
      return this._setAny(e, {
        url: t,
        condition: this.getBreakCondition(),
        ...n
      });
    }
    async _setByUrlRegexp(e, t, n) {
      n = fo(n);
      let i = this.hasSetOnLocationByUrl("re", t, n);
      if (i) {
        i.state === 0 && (await i.done);
        return;
      }
      return this._setAny(e, {
        urlRegex: t,
        condition: this.getBreakCondition(),
        ...n
      });
    }
    async _setByScriptId(e, t, n) {
      n = fo(n);
      let i = this.hasSetOnLocation(t, n);
      if (i) {
        i.state === 0 && (await i.done);
        return;
      }
      return this._setAny(e, {
        condition: this.getBreakCondition(),
        location: {
          scriptId: t.scriptId,
          ...n
        }
      });
    }
    async _setAny(e, t) {
      if (!this.isEnabled) return;
      let n = {
        state: 0,
        args: t,
        deadletter: !1
      };
      n.done = (async () => {
        let i = W$(t) ? await e.cdp().Debugger.setBreakpoint(t) : await e.cdp().Debugger.setBreakpointByUrl(t);
        if (!i) return;
        if (n.deadletter) {
          await e.cdp().Debugger.removeBreakpoint({
            breakpointId: i.breakpointId
          });
          return;
        }
        let o = "actualLocation" in i ? [i.actualLocation] : i.locations;
        this._manager._resolvedBreakpoints.set(i.breakpointId, this);
        let s = {
          state: 1,
          cdpId: i.breakpointId,
          args: t,
          locations: o,
          uiLocations: []
        };
        return this.updateCdpRefs(a => a.map(c => c === n ? s : c)), await this.updateUiLocations(e, i.breakpointId, o), s;
      })(), this.updateCdpRefs(i => [...i, n]), await n.done;
    }
    async removeCdpBreakpoint(e) {
      this.updateCdpRefs(t => t.filter(n => n !== e)), e.state === 0 ? (e.deadletter = !0, await e.done) : (await this._manager._thread?.cdp().Debugger.removeBreakpoint({
        breakpointId: e.cdpId
      }), this._manager._resolvedBreakpoints.delete(e.cdpId));
    }
  };
var Ti = class r extends yu {
  constructor(t, n, i) {
    super(t, n, {
      lineNumber: 1,
      columnNumber: 1
    });
    this.mode = i;
  }
  static getModeKeyForSource(t, n) {
    return t === 1 ? (0, UH.basename)(n, (0, UH.extname)(n) || void 0) : n;
  }
  _setPredicted() {
    return Promise.resolve();
  }
  _setByPath(t, n) {
    if (!this.source.path) return Promise.resolve();
    let i = r.getModeKeyForSource(this.mode, this.source.path);
    return this.mode === 1 ? super._setByUrlRegexp(t, fr(i), n) : super._setByPath(t, n);
  }
};
var V$ = g(ie());
var dn = class extends yu {
  constructor(t, n, i, o, s) {
    super(t, i, {
      lineNumber: o.line,
      columnNumber: o.column || 1
    });
    this.dapId = n;
    this.dapParams = o;
    this.condition = s;
    this.completedSet = Ee();
  }
  equivalentTo(t) {
    return t.dapParams.column === this.dapParams.column && t.dapParams.line === this.dapParams.line && t.dapParams.hitCondition === this.dapParams.hitCondition && t.dapParams.condition === this.dapParams.condition && t.dapParams.logMessage === this.dapParams.logMessage;
  }
  untilSetCompleted() {
    return this.completedSet.promise;
  }
  markSetCompleted() {
    this.completedSet.resolve();
  }
  testHitCondition(t) {
    return this.condition.shouldStayPaused(t);
  }
  async toDap() {
    let t = this.enabled && this.getResolvedUiLocation();
    return t ? {
      id: this.dapId,
      verified: !0,
      source: await t.source.toDap(),
      line: t.lineNumber,
      column: t.columnNumber
    } : {
      id: this.dapId,
      verified: !1,
      message: V$.t("Unbound breakpoint")
    };
  }
  diagnosticDump() {
    return {
      source: this.source,
      params: this.dapParams,
      cdp: this.cdpBreakpoints
    };
  }
  getBreakCondition() {
    return this.condition.breakCondition;
  }
  updateCdpRefs(t) {
    let n = this.getResolvedUiLocation();
    super.updateCdpRefs(t), this.getResolvedUiLocation() !== n && this.notifyResolved();
  }
  getResolvedUiLocation() {
    for (let t of this.cdpBreakpoints) if (t.state === 1 && t.uiLocations.length) return t.uiLocations[0];
  }
  async notifyResolved() {
    await this.completedSet.promise, await this._manager.notifyBreakpointChange(this, !0);
  }
};
var WH = class extends dn {
  constructor(e, t, n, i) {
    super(e, t, n, i, new mu(() => !1));
  }
  getResolvedUiLocation() {}
};
var Jk = g(Md());
var Od = class extends Ti {
  constructor(t, n) {
    super(t, {
      path: n
    }, 1);
    this.pattern = n;
  }
  async enable(t) {
    if (this.isEnabled) return;
    this.isEnabled = !0;
    let n = (0, Jk.makeRe)(Te(this.pattern), {
      contains: !0,
      lookbehinds: !1
    });
    await this._setAny(t, {
      urlRegex: n.source.replace(/([a-z]):/i, (i, o) => `[${o.toLowerCase()}${o.toUpperCase()}]:`),
      lineNumber: 0,
      columnNumber: 0
    });
  }
};
var wu = g(T());
var os = {
    dispose: () => {}
  },
  ce = class {
    constructor(e) {
      this.disposed = !1;
      this.items = [];
      e && (this.items = e.slice());
    }
    get isDisposed() {
      return this.disposed;
    }
    callback(...e) {
      for (let t of e) this.push({
        dispose: t
      });
    }
    push(...e) {
      return this.disposed ? (e.forEach(t => t.dispose()), e[0]) : (this.items.push(...e), e[0]);
    }
    disposeObject(e) {
      this.items = this.items.filter(t => t !== e), e.dispose();
    }
    clear() {
      let e = Promise.all(this.items.map(t => t.dispose()));
      return this.items = [], e;
    }
    dispose() {
      let e = Promise.all(this.items.map(t => t.dispose()));
      return this.items = [], this.disposed = !0, e;
    }
  };
var Iu = Symbol("IExperimentationService");
var vt = Symbol("ITelemetryReporter");
var Dz = /\/node_modules\/|^node\:/,
  Lz = 2,
  Yk = 5e3,
  Tz = Yk / 2,
  tt = class {
    constructor(e, t, n) {
      this.telemetry = t;
      this.experimentation = n;
      this.disposable = new ce();
      this.hadBreakpoint = !1;
      this.didVerifyBreakpoint = !1;
      this.hadNonModuleSourcemap = !1;
      this.startedAt = Date.now();
      this.disposable.push(tt.didVerifyEmitter.event(() => {
        this.didVerifyBreakpoint = !0;
      })), tt.consecutiveQualifyingSessions >= Lz && this.disposable.push(rT(async () => {
        this.currentlyQualifying && (await this.experimentation.getTreatment("diagnosticPrompt", !0)) && (t.report("diagnosticPrompt", {
          event: "suggested"
        }), tt.didSuggest = !0, e.suggestDiagnosticTool({}));
      }, Yk));
    }
    get currentlyQualifying() {
      return this.hadBreakpoint && !this.didVerifyBreakpoint && this.hadNonModuleSourcemap;
    }
    notifyHadBreakpoint() {
      this.hadBreakpoint = !0;
    }
    notifyVerifiedBreakpoint() {
      this.didVerifyBreakpoint || (tt.didVerifyEmitter.fire(), tt.didSuggest && (tt.didSuggest = !1, this.telemetry.report("diagnosticPrompt", {
        event: "resolved"
      })));
    }
    attach(e) {
      if (!this.hadNonModuleSourcemap) {
        let t = this.disposable.push(e.Debugger.on("scriptParsed", n => {
          n.sourceMapURL && !Dz.test(n.url) && (this.hadNonModuleSourcemap = !0, this.disposable.disposeObject(t));
        }));
      }
    }
    dispose() {
      this.currentlyQualifying && Date.now() - Tz > this.startedAt ? tt.consecutiveQualifyingSessions++ : tt.consecutiveQualifyingSessions = 0, this.disposable.dispose();
    }
  };
tt.consecutiveQualifyingSessions = 0, tt.didVerifyEmitter = new D(), tt.didSuggest = !1, tt = I([(0, wu.injectable)(), m(0, (0, wu.inject)(Jc)), m(1, (0, wu.inject)(vt)), m(2, (0, wu.inject)(Iu))], tt);
var hn = g(T());
function $z(r) {
  let e = [];
  for (let t = 0, n = r.length; t < n; ++t) {
    let i = r.charCodeAt(t);
    if (i < 128) e.push(i);else if (i < 2048) e.push(192 | i >> 6, 128 | i & 63);else if (i < 55296 || i >= 57344) e.push(224 | i >> 12, 128 | i >> 6 & 63, 128 | i & 63);else {
      let o = 65536 + ((i & 1023) << 10 | r.charCodeAt(++t) & 1023);
      e.push(240 | o >> 18 & 7, 128 | o >> 12 & 63, 128 | o >> 6 & 63, 128 | o & 63);
    }
  }
  return new Uint8Array(e);
}
var Qk = $z;
var Au = 2654435761,
  _u = 2246822519,
  JH = 3266489917,
  Zk = 668265263,
  eR = 374761393;
function zA(r, e = 0) {
  r = typeof r == "string" ? Qk(r) : r;
  let t = r,
    n = e + eR & 4294967295,
    i = 0;
  if (t.length >= 16) {
    let s = [e + Au + _u & 4294967295, e + _u & 4294967295, e + 0 & 4294967295, e - Au & 4294967295],
      a = r,
      c = a.length - 16,
      u = 0;
    for (i = 0; (i & 4294967280) <= c; i += 4) {
      let l = i,
        p = a[l + 0] + (a[l + 1] << 8),
        d = a[l + 2] + (a[l + 3] << 8),
        f = p * _u + (d * _u << 16),
        h = s[u] + f & 4294967295;
      h = h << 13 | h >>> 19;
      let H = h & 65535,
        b = h >>> 16;
      s[u] = H * Au + (b * Au << 16) & 4294967295, u = u + 1 & 3;
    }
    n = (s[0] << 1 | s[0] >>> 31) + (s[1] << 7 | s[1] >>> 25) + (s[2] << 12 | s[2] >>> 20) + (s[3] << 18 | s[3] >>> 14) & 4294967295;
  }
  n = n + r.length & 4294967295;
  let o = r.length - 4;
  for (; i <= o; i += 4) {
    let s = i,
      a = t[s + 0] + (t[s + 1] << 8),
      c = t[s + 2] + (t[s + 3] << 8),
      u = a * JH + (c * JH << 16);
    n = n + u & 4294967295, n = n << 17 | n >>> 15, n = (n & 65535) * Zk + ((n >>> 16) * Zk << 16) & 4294967295;
  }
  for (; i < t.length; ++i) {
    let s = t[i];
    n = n + s * eR, n = n << 11 | n >>> 21, n = (n & 65535) * Au + ((n >>> 16) * Au << 16) & 4294967295;
  }
  return n = n ^ n >>> 15, n = ((n & 65535) * _u & 4294967295) + ((n >>> 16) * _u << 16), n = n ^ n >>> 13, n = ((n & 65535) * JH & 4294967295) + ((n >>> 16) * JH << 16), n = n ^ n >>> 16, n < 0 ? n + 4294967296 : n;
}
var Su = Symbol("IContainer"),
  Ri = Symbol("StoragePath"),
  Er = Symbol("IInitializeParams"),
  Pr = Symbol("VSCodeApi"),
  Ca = Symbol("IsVSCode"),
  Ue = Symbol("ExtensionContext"),
  YA = Symbol("ProcessEnv"),
  QA = Symbol("execa"),
  se = Symbol("FS"),
  Vn = "ExtensionLocation",
  xa = Symbol("IBrowserFinder"),
  Ipe = Symbol("DwarfDebugging"),
  Eu = Symbol("SessionSubStates"),
  JA = new WeakMap(),
  We = (r, e) => {
    if (!(typeof e == "object" && e && "dispose" in e)) return e;
    let t = e,
      n = JA.get(r.container);
    return n ? n.push(t) : JA.set(r.container, [t]), e;
  },
  YH = r => {
    JA.get(r)?.forEach(e => e.dispose());
  },
  mr = Symbol("IExtensionContribution");
var ZH = g(T());
var tR = g(require("fs")),
  QH = g(require("path")),
  rR = r => {
    let e = {};
    f(e);
    function t(H, b) {
      return r({
        category: "telemetry",
        output: H,
        data: b
      });
    }
    let n = H => t("js-debug/dap/operation", {
        ...e,
        ...H
      }),
      i = H => t("js-debug/cdp/operation", {
        ...e,
        ...H
      }),
      o = H => t("js-debug/error", {
        ...e,
        ...H
      }),
      s = H => t("blazor-debug/blazorDebugError", {
        ...e,
        ...H
      }),
      a = H => {
        e.browser = (H.targetProject || H.targetProject) + "/" + H.targetVersion, t("js-debug/browserVersion", {
          ...e,
          ...H
        });
      },
      c = H => t("js-debug/breakpointStats", {
        ...e,
        ...H
      }),
      u = H => t("js-debug/statistics", {
        ...e,
        ...H
      }),
      l = H => {
        e.nodeVersion = H.version, t("js-debug/nodeRuntime", {
          ...e,
          ...H
        });
      },
      p = H => {
        t("js-debug/launch", {
          ...e,
          ...H,
          parameters: JSON.stringify(H.parameters)
        });
      },
      d = H => {
        t("js-debug/diagnosticPrompt", {
          ...e,
          ...H
        });
      };
    function f(H) {
      try {
        let b = QH.resolve(QH.dirname(__filename), "..", "..", ".gitcommit");
        H.jsDebugCommitId = tR.readFileSync(b, "utf8");
      } catch {}
    }
    return {
      breakpointStats: c,
      statistics: u,
      browserVersion: a,
      cdpOperation: i,
      dapOperation: n,
      error: o,
      launch: p,
      nodeRuntime: l,
      diagnosticPrompt: d,
      setGlobalMetric: (H, b) => {
        e[H] = b;
      },
      blazorDebugError: s
    };
  };
var Nd = class {
  constructor(e = !0) {
    this.isVSCode = e;
    this.measurements = Object.create(null);
  }
  add(e, t, n) {
    let i = this.measurements[e];
    i || (i = this.measurements[e] = {
      times: [],
      errors: []
    }), i.times.push(t), n && i.errors.push(n);
  }
  flush() {
    let e = {
      errors: []
    };
    for (let t in this.measurements) {
      let {
          times: n,
          errors: i
        } = this.measurements[t],
        o = {
          operation: t,
          totalTime: 0,
          max: 0,
          avg: 0,
          stddev: 0,
          count: n.length,
          failed: i.length
        };
      for (let s of n) o.totalTime += s, o.max = Math.max(o.max, s);
      o.avg = o.totalTime / o.count;
      for (let s of n) o.stddev += (s - o.avg) ** 2;
      o.stddev = Math.sqrt(o.stddev / (n.length - 1)), e[o.operation] = o, e[`!${o.operation}.errors`] = i, this.isVSCode || (e[`${o.operation}.errors`] = i);
    }
    return this.measurements = Object.create(null), e;
  }
};
var Cr = class {
  constructor(e = !0) {
    this.isVsCode = e;
    this.target = [];
    this.flushEmitter = new D();
    this.loggers = rR(e => this.pushOutput(e));
    this.batchFlushTimeout = {};
    this.batchers = {
      dapOperation: new Nd(this.isVsCode),
      cdpOperation: new Nd(this.isVsCode)
    };
    this.onFlush = this.flushEmitter.event;
    this.setGlobalMetric = this.loggers.setGlobalMetric;
  }
  report(e, ...t) {
    let n = this.loggers[e];
    n(...t);
  }
  reportOperation(e, t, n, i) {
    this.batchers[e].add(t, n, i), this.batchFlushTimeout[e] === void 0 && (this.batchFlushTimeout[e] = setTimeout(() => {
      this.report(e, this.batchers[e].flush()), this.batchFlushTimeout[e] = void 0;
    }, Cr.batchFlushInterval));
  }
  attachDap(e) {
    this.target instanceof Array && this.target.forEach(t => e.output(t)), this.target = e;
  }
  flush() {
    this.flushEmitter.fire();
    let e = Object.entries(this.batchFlushTimeout);
    for (let [t, n] of e) {
      let i = this.batchers[t].flush();
      i.length && this.report(t, i), this.batchFlushTimeout[t] = void 0, clearTimeout(n);
    }
  }
  dispose() {
    for (let e of Object.values(this.batchFlushTimeout)) e && clearTimeout(e);
  }
  pushOutput(e) {
    e.data = ZA(e.data), this.target instanceof Array ? this.target.push(e) : this.target.output(e);
  }
};
Cr.batchFlushInterval = 5e3, Cr = I([(0, ZH.injectable)(), m(0, (0, ZH.inject)(Ca))], Cr);
var ZA = r => typeof r == "number" ? Number(r.toFixed(1)) : typeof r != "object" || !r ? r : r instanceof Error ? e_(r) : r instanceof Array ? r.map(ZA) : ro(r, ZA),
  nR = /(?:[A-z]:)?(?:[\\/][^:]*)+[\\/]([^:]*:)/g;
function e_(r) {
  let e = String(r.message),
    t = String(r.name);
  nR.lastIndex = 0;
  let n = typeof r.stack == "string" ? r.stack.replace(nR, "$1") : void 0;
  return {
    error: {
      message: e,
      name: t,
      stack: n
    }
  };
}
var oR = require("crypto"),
  Mi = g(T());
var Da = Symbol("IDwarfModuleProvider");
var tg = Symbol("IWasmSymbolProvider"),
  n_ = Symbol("IWasmWorkerFactory"),
  Pu = class {
    constructor(e, t) {
      this.dwarf = e;
      this.launchConfig = t;
      this.cdpCounter = 0;
      this.cdp = new Map();
      this.prompt = re(() => this.dwarf.prompt());
    }
    async spawn(e) {
      if (!this.launchConfig.enableDWARF) return null;
      this.worker ??= this.dwarf.load().then(i => {
        if (!i) return null;
        let o = i.spawn({
          getWasmGlobal: (s, a) => this.loadWasmValue(`globals[${s}]`, a),
          getWasmLocal: (s, a) => this.loadWasmValue(`locals[${s}]`, a),
          getWasmOp: (s, a) => this.loadWasmValue(`stack[${s}]`, a),
          getWasmLinearMemory: (s, a, c) => this.loadWasmValue(`[].slice.call(new Uint8Array(memories[0].buffer, ${+s}, ${+a}))`, c).then(u => new Uint8Array(u).buffer)
        });
        return o.rpc.sendMessage("hello", [], !1), o;
      });
      let t = await this.worker;
      if (!t) return null;
      let n = this.cdpCounter++;
      return this.cdp.set(n, e), {
        rpc: t.rpc,
        getStopId: i => `${n}:${i}`,
        dispose: () => (this.cdp.delete(n), t.dispose())
      };
    }
    async dispose() {
      await this.worker?.then(e => e?.dispose()), this.worker = Promise.resolve(null);
    }
    async loadWasmValue(e, t) {
      let n = t,
        i = n.indexOf(":"),
        o = n.substring(0, i),
        s = n.substring(i + 1),
        a = await this.cdp.get(+o)?.Debugger.evaluateOnCallFrame({
          callFrameId: s,
          expression: e + Ye(),
          silent: !0,
          returnByValue: !0,
          throwOnSideEffect: !0
        });
      if (!a || a.exceptionDetails) throw new Error(`evaluate failed: ${a?.exceptionDetails?.text || "unknown"}`);
      return a.result.value;
    }
  };
Pu = I([(0, Mi.injectable)(), m(0, (0, Mi.inject)(Da)), m(1, (0, Mi.inject)(be))], Pu);
var Cu = class {
  constructor(e, t, n, i) {
    this.dwarf = e;
    this.cdp = t;
    this.logger = n;
    this.launchConfig = i;
    this.worker = re(() => this.dwarf.spawn(this.cdp));
  }
  async loadWasmSymbols(e) {
    if (!this.launchConfig.enableDWARF) return this.defaultSymbols(e);
    let t = await this.worker();
    if (!t) {
      let l = this.defaultSymbols(e);
      return l.onDidDisassemble = this.dwarf.prompt, l;
    }
    let {
        rpc: n
      } = t,
      i = (0, oR.randomUUID)(),
      o;
    try {
      o = e.debugSymbols?.externalURL ? new URL(e.debugSymbols?.externalURL) : void 0;
    } catch {}
    let s = new URL(e.url),
      a = s.hostname === "localhost" ? ["127.0.0.1", "[::1]", "localhost"] : [s.hostname],
      c = o?.hostname === "localhost",
      u;
    for (let l of a) {
      s.hostname = l, o && c && (o.hostname = l);
      try {
        u = await n.sendMessage("addRawModule", i, o?.toString(), {
          url: s.toString(),
          code: !o && s.protocol.startsWith("wasm:") ? await this.getBytecode(e.scriptId) : void 0
        });
        break;
      } catch (p) {
        this.logger.warn("sourcemap.parsing", `failed to load wasm symbols for ${s}`, {
          error: p
        });
      }
    }
    return u ? !(u instanceof Array) || u.length === 0 ? (n.sendMessage("removeRawModule", i), this.defaultSymbols(e)) : (this.logger.info("sourcemap.parsing", "parsed files from wasm", {
      files: u
    }), new t_(e, this.cdp, i, t, u)) : this.defaultSymbols(e);
  }
  async dispose() {
    await this.worker.value?.then(e => e?.dispose());
  }
  defaultSymbols(e) {
    return new eg(e, this.cdp, []);
  }
  async getBytecode(e) {
    let n = (await this.cdp.Debugger.getScriptSource({
      scriptId: e
    }))?.bytecode;
    return n ? Buffer.from(n, "base64").buffer : void 0;
  }
};
Cu = I([(0, Mi.injectable)(), m(0, (0, Mi.inject)(n_)), m(1, (0, Mi.inject)(Qe)), m(2, (0, Mi.inject)(W)), m(3, (0, Mi.inject)(be))], Cu);
var eg = class {
    constructor(e, t, n) {
      this.event = e;
      this.cdp = t;
      this.doDisassemble = re(async () => {
        let e = [],
          t;
        for await (let n of this.getDisassembledStream()) {
          e = e.concat(n.lines);
          let i;
          if (t) {
            let o = new Uint32Array(t.length + n.lines.length);
            i = t.length, o.set(t), t = o;
          } else t = new Uint32Array(n.lines.length), i = 0;
          for (let o = 0; o < n.lines.length; o++) t[i + o] = n.bytecodeOffsets[o];
        }
        return t ??= new Uint32Array(0), {
          lines: e,
          byteOffsetsOfLines: t
        };
      });
      n.push(this.decompiledUrl = e.url.replace(".wasm", ".wat")), this.files = n;
    }
    async getDisassembly() {
      let {
        lines: e
      } = await this.doDisassemble();
      return this.onDidDisassemble?.(), e.join(`
`);
    }
    originalPositionFor(e) {
      return this.disassembledPositionFor(e);
    }
    async disassembledPositionFor(e) {
      let {
          byteOffsetsOfLines: t
        } = await this.doDisassemble(),
        n = QT(t, e.base0.columnNumber, (i, o) => i - o);
      if (n !== t.length) return {
        url: this.decompiledUrl,
        position: new st(n, 0)
      };
    }
    async compiledPositionFor(e, t) {
      if (e !== this.decompiledUrl) return [];
      let {
          byteOffsetsOfLines: n
        } = await this.doDisassemble(),
        {
          lineNumber: i
        } = t.base0;
      if (i >= n.length) return [];
      let o = n[t.base0.lineNumber];
      return [new st(0, o)];
    }
    dispose() {}
    async *getDisassembledStream() {
      let {
          scriptId: e
        } = this.event,
        t = await this.cdp.Debugger.disassembleWasmModule({
          scriptId: e
        });
      if (t) for (yield t.chunk; t.streamId;) {
        let n = await this.cdp.Debugger.nextWasmDisassemblyChunk({
          streamId: t.streamId
        });
        if (!n) return;
        yield n.chunk;
      }
    }
  },
  t_ = class extends eg {
    constructor(t, n, i, o, s) {
      super(t, n, s);
      this.moduleId = i;
      this.worker = o;
      this.mappedLines = new Map();
    }
    get codeOffset() {
      return this.event.codeOffset || 0;
    }
    async originalPositionFor(t) {
      let n = await this.worker.rpc.sendMessage("rawLocationToSourceLocation", {
        codeOffset: t.base0.columnNumber - this.codeOffset,
        inlineFrameIndex: t.base0.lineNumber,
        rawModuleId: this.moduleId
      });
      return n.length ? {
        position: new st(n[0].lineNumber, n[0].columnNumber),
        url: n[0].sourceFileURL
      } : super.originalPositionFor(t);
    }
    async compiledPositionFor(t, n) {
      if (t === this.decompiledUrl) return super.compiledPositionFor(t, n);
      let {
          lineNumber: i,
          columnNumber: o
        } = n.base0,
        s = await this.worker.rpc.sendMessage("sourceLocationToRawLocation", {
          lineNumber: i,
          columnNumber: o === 0 ? -1 : o,
          rawModuleId: this.moduleId,
          sourceFileURL: t
        });
      if (o === 0 && s.length === 0) {
        let a = await this.getMappedLines(t),
          c = a.find(u => u > i);
        if (!a.includes(i) && c) return this.compiledPositionFor(t, new st(c, 0));
      }
      return s.filter(a => a.rawModuleId === this.moduleId).map(a => new st(0, this.codeOffset + a.startOffset));
    }
    dispose() {
      return this.worker.rpc.sendMessage("removeRawModule", this.moduleId);
    }
    async getVariablesInScope(t, n) {
      let i = {
        codeOffset: n.base0.columnNumber - this.codeOffset,
        inlineFrameIndex: n.base0.lineNumber,
        rawModuleId: this.moduleId
      };
      return (await this.worker.rpc.sendMessage("listVariablesInScope", i)).map(s => ({
        name: s.name,
        scope: s.scope,
        type: s.type,
        evaluate: async () => {
          let a = await this.worker.rpc.sendMessage("evaluate", s.name, i, this.worker.getStopId(t));
          return a ? new r_(a, this.worker.rpc) : kz;
        }
      }));
    }
    async getFunctionStack(t) {
      let n = await this.worker.rpc.sendMessage("getFunctionInfo", {
        codeOffset: t.base0.columnNumber - this.codeOffset,
        inlineFrameIndex: t.base0.lineNumber,
        rawModuleId: this.moduleId
      });
      return "frames" in n ? n.frames : [];
    }
    async getStepSkipList(t, n, i, o) {
      if (i === this.decompiledUrl) return [];
      let s = {
          codeOffset: n.base0.columnNumber - this.codeOffset,
          inlineFrameIndex: n.base0.lineNumber,
          rawModuleId: this.moduleId
        },
        a = () => o && i ? this.worker.rpc.sendMessage("sourceLocationToRawLocation", {
          lineNumber: o.base0.lineNumber,
          columnNumber: -1,
          rawModuleId: this.moduleId,
          sourceFileURL: i
        }) : [],
        c;
      switch (t) {
        case 2:
          {
            c = await this.worker.rpc.sendMessage("getInlinedFunctionRanges", s);
            break;
          }
        case 1:
          {
            let u = await Promise.all([this.worker.rpc.sendMessage("getInlinedCalleesRanges", s), a()]);
            c = io(u);
            break;
          }
        case 0:
          c = await a();
          break;
        default:
          c = [];
          break;
      }
      return c.map(u => new jr(new st(0, u.startOffset + this.codeOffset), new st(0, u.endOffset + this.codeOffset)));
    }
    async evaluate(t, n, i) {
      try {
        return (await this.worker.rpc.sendMessage("evaluate", i, {
          codeOffset: n.base0.columnNumber - this.codeOffset,
          inlineFrameIndex: n.base0.lineNumber,
          rawModuleId: this.moduleId
        }, this.worker.getStopId(t))) ?? void 0;
      } catch (o) {
        throw new $($e(o.message));
      }
    }
    getMappedLines(t) {
      let n = this.mappedLines.get(t);
      if (n) return n;
      let i = (async () => {
        try {
          let o = await this.worker.rpc.sendMessage("getMappedLines", this.moduleId, t);
          return new Uint32Array(o?.sort((s, a) => s - a) || []);
        } catch {
          return new Uint32Array();
        }
      })();
      return this.mappedLines.set(t, i), i;
    }
  },
  kz = {
    type: "null",
    description: "no properties"
  },
  r_ = class r {
    constructor(e, t) {
      if (this.type = e.type, this.description = e.description, this.linearMemoryAddress = e.linearMemoryAddress, this.linearMemorySize = e.linearMemoryAddress, e.objectId && e.hasChildren) {
        let n = e.objectId;
        this.getChildren = re(() => this._getChildren(t, n));
      }
    }
    async _getChildren(e, t) {
      return (await e.sendMessage("getProperties", t)).map(i => ({
        name: i.name,
        value: new r(i.value, e)
      }));
    }
  };
var ss = Symbol("IScriptSkipper");
function sR(r) {
  return typeof r.lineNumber == "number" && typeof r.columnNumber == "number" && !!r.source;
}
var aR = () => ({
    source: null,
    line: null,
    column: null,
    name: null,
    lastColumn: null,
    isSourceMapLoadFailure: !0
  }),
  Rz = /\?t=[0-9]+$/,
  Mz = r => r.endsWith(".hot-update.js") || Rz.test(r),
  Oz = {
    load: 0,
    resolveLocation: 2e3,
    sourceMapMinPause: 1e3,
    output: 1e3,
    sourceMapCumulativePause: 1e4
  },
  cR = (r, e) => e instanceof ft && e.compiledToSourceUrl.has(r);