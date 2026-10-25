var uR = 2 ** 31 - 1,
  kt = class {
    constructor(e, t, n, i, o, s, a, c, u) {
      this.sourceMapFactory = t;
      this.logger = n;
      this.launchConfig = i;
      this.initializeConfig = o;
      this.sourcePathResolver = s;
      this.scriptSkipper = a;
      this.resourceProvider = c;
      this.wasmSymbols = u;
      this.rootPaths = [];
      this.scriptsById = new Map();
      this.onSourceMappedSteppingChangeEmitter = new D();
      this.onScriptEmitter = new D();
      this._sourceByOriginalUrl = new _i(e => e.toLowerCase());
      this._sourceByReference = new Map();
      this._sourceMapSourcesByUrl = new Map();
      this._sourceByAbsolutePath = ha();
      this._sourceMapTimeouts = Oz;
      this._fileContentOverridesForTest = new Map();
      this._temporarilyDisabledSourceMaps = new Set();
      this._permanentlyDisabledSourceMaps = new Set();
      this.onScript = this.onScriptEmitter.event;
      this._statistics = {
        fallbackSourceMapCount: 0
      };
      this._doSourceMappedStepping = this.launchConfig.sourceMaps;
      this.onSourceMappedSteppingChange = this.onSourceMappedSteppingChangeEmitter.event;
      this._dap = e;
      let l = "webRoot" in i ? i.webRoot : i.rootPath;
      l && (this.rootPaths = [l, Br(l, "..", "ClientApp")]), a.setSourceContainer(this), this.setSourceMapTimeouts({
        ...this.sourceMapTimeouts(),
        ...i.timeouts
      });
    }
    get sources() {
      return this._sourceByReference.values();
    }
    statistics() {
      return this._statistics;
    }
    get doSourceMappedStepping() {
      return this._doSourceMappedStepping;
    }
    set doSourceMappedStepping(e) {
      e !== this._doSourceMappedStepping && (this._doSourceMappedStepping = e, this.onSourceMappedSteppingChangeEmitter.fire(e));
    }
    setSourceMapTimeouts(e) {
      this._sourceMapTimeouts = e;
    }
    sourceMapTimeouts() {
      return this._sourceMapTimeouts;
    }
    setFileContentOverrideForTest(e, t) {
      t === void 0 ? this._fileContentOverridesForTest.delete(e) : this._fileContentOverridesForTest.set(e, t);
    }
    async loadedSources() {
      let e = [];
      for (let t of this._sourceByReference.values()) e.push(t.toDap());
      return await Promise.all(e);
    }
    source(e) {
      if (e.sourceReference) return this._sourceByReference.get(e.sourceReference);
      if (e.path) return this._sourceByAbsolutePath.get(e.path);
    }
    isSourceSkipped(e) {
      return this.scriptSkipper.isScriptSkipped(e);
    }
    addScriptById(e) {
      this.scriptsById.set(e.scriptId, e), "source" in e && this.onScriptEmitter.fire(e);
    }
    getSourceScriptById(e) {
      return this.scriptsById.get(e);
    }
    getScriptById(e) {
      let t = this.scriptsById.get(e);
      return t && "source" in t ? t : void 0;
    }
    getSourceByOriginalUrl(e) {
      return this._sourceByOriginalUrl.get(e);
    }
    getSourceReference(e) {
      let t = zA(e) & uR;
      for (let n = 0; n < 65535; n++) {
        if (!this._sourceByReference.has(t)) return t;
        t === uR && (t = 0), t++;
      }
      return this.logger.assert(!1, "Max iterations exceeding for source reference assignment"), t;
    }
    async preferredUiLocation(e) {
      let t = !1,
        n = 4;
      for (;;) {
        let i = await this._originalPositionFor(e);
        if (!sR(i)) {
          n = t ? void 0 : i;
          break;
        }
        e = i, t = !0, n = void 0;
      }
      return {
        ...e,
        isMapped: t,
        unmappedReason: n
      };
    }
    async currentSiblingUiLocations(e, t) {
      let n = await this._uiLocations(e);
      return t ? n.filter(i => i.source === t) : n;
    }
    clear(e) {
      this.scriptsById.clear();
      for (let t of this._sourceByReference.values()) this.removeSource(t, e);
      this._sourceByReference.clear(), this.sourceMapFactory instanceof rs && this.sourceMapFactory.invalidateCache();
    }
    async _uiLocations(e) {
      let [t, n] = await Promise.all([this.getSourceMapUiLocations(e), this.getCompiledLocations(e)]);
      return [...t, e, ...n];
    }
    async getSourceMapUiLocations(e) {
      let t = await this._originalPositionFor(e);
      if (!sR(t)) return [];
      let n = await this.getSourceMapUiLocations(t);
      return n.push(t), n;
    }
    async _originalPositionFor(e) {
      if (!hr(e.source)) return 1;
      let t = await Ld.waitForValueWithTimeout(e.source.sourceMap, this._sourceMapTimeouts.resolveLocation);
      if (!t) return 2;
      if (this._doSourceMappedStepping) return this._originalPositionForMap(e, t);
      if (xA(t)) {
        let n = await t.disassembledPositionFor(new Ze(e.lineNumber, e.columnNumber)),
          i = n && e.source.sourceMap.sourceByUrl.get(n.url);
        if (i) return i ? {
          columnNumber: n.position.base1.lineNumber,
          lineNumber: n.position.base1.lineNumber,
          source: i
        } : 3;
      }
      return 0;
    }
    async _originalPositionForMap(e, t) {
      let n = e.source;
      if (!hr(n)) return 1;
      if (this._temporarilyDisabledSourceMaps.has(n) || this._permanentlyDisabledSourceMaps.has(n)) return 0;
      let i = await this.getOptiminalOriginalPosition(t, $$(e, n.inlineScriptOffset));
      if (!i) return 3;
      let o = n.sourceMap.sourceByUrl.get(i.url);
      if (!o) return 3;
      let s = i.position.base1;
      return {
        lineNumber: s.lineNumber,
        columnNumber: s.columnNumber,
        source: o
      };
    }
    async getCompiledLocations(e) {
      if (!(e.source instanceof ft)) return [];
      let t = [];
      for (let [n, i] of e.source.compiledToSourceUrl) {
        let o = await Ld.waitForValueWithTimeout(n.sourceMap, this._sourceMapTimeouts.resolveLocation);
        if (!o) continue;
        let s;
        if ("decompiledUrl" in o) {
          let a = await o.compiledPositionFor(i, new Ze(e.lineNumber, e.columnNumber));
          if (!a) continue;
          s = a.map(c => ({
            lineNumber: c.base1.lineNumber,
            columnNumber: c.base1.columnNumber,
            source: n
          }));
        } else {
          let a = this.sourceMapFactory.guardSourceMapFn(o, () => pH(i, e, o), aR);
          if (!a || a.line === null) continue;
          let {
              lineNumber: c,
              columnNumber: u
            } = T$({
              lineNumber: a.line || 1,
              columnNumber: (a.column || 0) + 1
            }, n.inlineScriptOffset),
            l = {
              lineNumber: c,
              columnNumber: u,
              source: n
            };
          s = [l, ...(await this.getCompiledLocations(l))];
        }
        t = t.concat(s);
      }
      return t;
    }
    async getOptiminalOriginalPosition(e, t) {
      if (xA(e)) return await e.originalPositionFor(new Ze(t.lineNumber, t.columnNumber));
      let n = this.sourceMapFactory.guardSourceMapFn(e, () => {
        let i = e.originalPositionFor({
          line: t.lineNumber,
          column: t.columnNumber - 1,
          bias: wi
        });
        return i.line !== null ? i : e.originalPositionFor({
          line: t.lineNumber,
          column: t.columnNumber - 1,
          bias: Gc
        });
      }, aR);
      if (!(n.column === null || n.line === null || n.source === null)) return {
        position: new Wn(n.line, n.column),
        url: n.source
      };
    }
    async addSource(e, t, n, i, o, s) {
      let a = await this.sourcePathResolver.urlToAbsolutePath({
        url: e.url
      });
      this.logger.verbose("runtime.sourcecreate", "Creating source from url", {
        inputUrl: e.url,
        absolutePath: a
      });
      let c;
      return e.scriptLanguage === "WebAssembly" ? c = new kH(this, e, a) : c = new wa(this, e.url, a, t, n && this.sourcePathResolver.shouldResolveSourceMap({
        sourceMapUrl: n,
        compiledPath: a || e.url
      }) ? {
        sourceMapUrl: n,
        compiledPath: a || e.url,
        cacheKey: e.hash
      } : void 0, i, o, s), this._addSource(c), c;
    }
    async _addSource(e) {
      let t = e.url && this._sourceByOriginalUrl.get(e.url);
      t && !cR(t, e) && this.removeSource(t, !0), this._sourceByOriginalUrl.set(e.url, e), this._sourceByReference.set(e.sourceReference, e), e instanceof ft && this._sourceMapSourcesByUrl.set(e.url, e);
      let n = this._sourceByAbsolutePath.get(e.absolutePath);
      (n === void 0 || n.url.length >= e.url.length || cR(n, e)) && this._sourceByAbsolutePath.set(e.absolutePath, e), this.scriptSkipper.initializeSkippingValueForSource(e), e.sendLazy || this.emitLoadedSource(e), Aa(e) ? this._finishAddSourceWithSourceMap(e) : _a(e) && this._finishAddSourceWithWasm(e);
    }
    async _finishAddSourceWithWasm(e) {
      let t = await this.wasmSymbols.loadWasmSymbols(e.event),
        n = [];
      for (let i of t.files) {
        let o = await this.sourcePathResolver.urlToAbsolutePath({
            url: i
          }),
          s = o ? we(o) : i;
        this.logger.verbose("runtime.sourcecreate", "Creating wasm source from source map", {
          inputUrl: i,
          absolutePath: o,
          resolvedUrl: s
        });
        let a = o && we(o),
          c = i === t.decompiledUrl ? () => t.getDisassembly() : () => a ? this.resourceProvider.fetch(a).then(l => l.body) : Promise.resolve(`Could not read ${i}`),
          u = new ft(this, s, o, c);
        u.compiledToSourceUrl.set(e, i), e.sourceMap.sourceByUrl.set(i, u), n.push(this._addSource(u));
      }
      await Promise.all(n), e.sourceMap.value.resolve(t);
    }
    async _finishAddSourceWithSourceMap(e) {
      let t = e.sourceMap.value,
        n;
      try {
        n = await this.sourceMapFactory.load(e.sourceMap.metadata);
      } catch (i) {
        if (this.initializeConfig.clientID === "visualstudio") {
          let o = e.sourceMap.metadata.sourceMapUrl;
          try {
            let s = await this.sourcePathResolver.urlToAbsolutePath({
              url: o
            });
            s && (e.sourceMap.metadata.sourceMapUrl = we(s)), n = await this.sourceMapFactory.load(e.sourceMap.metadata), this._statistics.fallbackSourceMapCount++, this.logger.info("sourcemap.parsing", "Failed to process original source-map; falling back to storage source-map", {
              fallbackSourceMapUrl: e.sourceMap.metadata.sourceMapUrl,
              originalSourceMapUrl: o,
              originalSourceMapError: e_(i)
            });
          } catch {}
        }
        if (n === void 0) return this._dap.output({
          output: Zm(e.url, i.message).error.format + `
`,
          category: "stderr"
        }), t.resolve(void 0);
      }
      if (this._sourceByReference.get(e.sourceReference) !== e) return t.resolve(void 0);
      this.logger.verbose("sourcemap.parsing", "Creating sources from source map", {
        sourceMapId: n.id,
        metadata: n.metadata
      });
      try {
        await this._addSourceMapSources(e, n);
      } finally {
        t.resolve(n);
      }
      this.scriptSkipper.initializeSkippingValueForSource(e);
    }
    removeSource(e, t = !1) {
      let n = this._sourceByReference.get(e.sourceReference);
      if (n !== void 0) {
        if (this.logger.assert(e === n, "Expected source to be the same as the existing reference"), this._sourceByReference.delete(e.sourceReference), this._sourceByOriginalUrl.get(e.url) === e && this._sourceByOriginalUrl.delete(e.url), e instanceof ft) {
          this._sourceMapSourcesByUrl.delete(e.url);
          for (let [i, o] of e.compiledToSourceUrl) i.sourceMap.sourceByUrl.delete(o);
        }
        this._sourceByAbsolutePath.delete(e.absolutePath), hr(e) && (this._permanentlyDisabledSourceMaps.delete(e), this._temporarilyDisabledSourceMaps.delete(e)), !t && e.hasBeenAnnounced && e.toDap().then(i => this._dap.loadedSource({
          reason: "removed",
          source: i
        })), _a(e) && e.sourceMap.value.promise.then(i => i?.dispose()), hr(e) && this._removeSourceMapSources(e, t);
      }
    }
    emitLoadedSource(e) {
      return e.hasBeenAnnounced = !0, e.toDap().then(t => this._dap.loadedSource({
        reason: "new",
        source: t
      }));
    }
    async _addSourceMapSources(e, t) {
      let n = [];
      for (let i of t.sources) {
        if (i === null) continue;
        let o = await this.sourcePathResolver.urlToAbsolutePath({
            url: i,
            map: t
          }),
          s = o ? we(o) : t.computedSourceUrl(i),
          a = this._sourceMapSourcesByUrl.get(s);
        if (e === a) continue;
        if (a) if (Mz(e.url)) this.removeSource(a);else {
          a.compiledToSourceUrl.set(e, i), e.sourceMap.sourceByUrl.set(i, a);
          continue;
        }
        this.logger.verbose("runtime.sourcecreate", "Creating source from source map", {
          inputUrl: i,
          sourceMapId: t.id,
          absolutePath: o,
          resolvedUrl: s
        });
        let c = o && we(o),
          u = this.sourceMapFactory.guardSourceMapFn(t, () => t.sourceContentFor(i), () => null),
          l;
        if (u) {
          let d = eu(u);
          if (d && (!qt(d) && o ? l = Yo(o ? we(o) : i, d) : l = d), o && l) {
            let f = {
              sourceMapUrl: l,
              compiledPath: o
            };
            this.sourcePathResolver.shouldResolveSourceMap(f) || (l = void 0);
          }
        }
        let p = new ft(this, s, o, u !== null ? () => Promise.resolve(u) : c ? () => this.resourceProvider.fetch(c).then(d => d.body) : () => e.content(), l ? {
          compiledPath: o || s,
          sourceMapUrl: l,
          cacheKey: t.metadata.cacheKey
        } : void 0, void 0, e.runtimeScriptOffset);
        p.compiledToSourceUrl.set(e, i), e.sourceMap.sourceByUrl.set(i, p), n.push(this._addSource(p));
      }
      await Promise.all(n);
    }
    _removeSourceMapSources(e, t) {
      for (let n of e.sourceMap.sourceByUrl.keys()) {
        let i = e.sourceMap.sourceByUrl.get(n);
        i && (e.sourceMap.sourceByUrl.delete(n), i.compiledToSourceUrl.delete(e), !i.compiledToSourceUrl.size && this.removeSource(i, t));
      }
    }
    async waitForSourceMapSources(e) {
      return hr(e) ? [...(await Ld.waitForSources(e.sourceMap)).values()] : [];
    }
    async revealUiLocation(e) {
      this._dap.revealLocationRequested({
        source: await e.source.toDap(),
        line: e.lineNumber,
        column: e.columnNumber
      });
    }
    disableSourceMapForSource(e, t = !1) {
      t ? this._permanentlyDisabledSourceMaps.add(e) : this._temporarilyDisabledSourceMaps.add(e);
    }
    clearDisabledSourceMaps(e) {
      e ? this._temporarilyDisabledSourceMaps.delete(e) : this._temporarilyDisabledSourceMaps.clear();
    }
  };
kt = I([(0, hn.injectable)(), m(0, (0, hn.inject)(Ar)), m(1, (0, hn.inject)(xi)), m(2, (0, hn.inject)(W)), m(3, (0, hn.inject)(be)), m(4, (0, hn.inject)(Er)), m(5, (0, hn.inject)(Oe)), m(6, (0, hn.inject)(ss)), m(7, (0, hn.inject)(pa)), m(8, (0, hn.inject)(tg))], kt);
var lR = r => r.originalPosition.columnNumber === 1 && r.originalPosition.lineNumber === 1,
  pR = 500,
  dR = Symbol("DontCompare");
var mn = class {
  constructor(e, t, n, i, o, s, a) {
    this.logger = n;
    this.launchConfig = i;
    this.conditionFactory = o;
    this.suggester = s;
    this._breakpointsPredictor = a;
    this._resolvedBreakpoints = new Map();
    this._totalBreakpointsCount = 0;
    this._launchBlocker = new Set();
    this._predictorDisabledForTest = !1;
    this._breakpointsStatisticsCalculator = new SH();
    this.entryBreakpointMode = 0;
    this._enabledFilter = () => !0;
    this._byDapId = new Map();
    this._byPath = ha();
    this._byRef = new Map();
    this.moduleEntryBreakpoints = ha();
    this._dap = e, this._sourceContainer = t, a?.onLongParse(() => e.longPrediction({})), t.onScript(c => {
      c.source.then(u => {
        let l = this._thread;
        l && this._byRef.get(u.sourceReference)?.forEach(p => p.updateForNewLocations(l, c));
      });
    }), t.onSourceMappedSteppingChange(() => {
      if (this._thread) for (let c of this._byDapId.values()) c.refreshUiLocations(this._thread);
    }), this._scriptSourceMapHandler = async (c, u) => {
      if (!n.assert(this._thread, "Expected thread to be set for the breakpoint source map handler")) return [];
      let l = [],
        p = [u];
      for (let d = 0; d < p.length; d++) for (let f of p[d]) {
        let h = f.absolutePath,
          H = h ? this._byPath.get(h) : void 0;
        for (let A of H || []) l.push(A.updateForNewLocations(this._thread, c));
        let b = this._byRef.get(f.sourceReference);
        for (let A of b || []) l.push(A.updateForNewLocations(this._thread, c));
        f.sourceMap && p.push(f.sourceMap.sourceByUrl.values());
      }
      return io(await Promise.all(l));
    };
  }
  get appliedByPath() {
    return this._byPath;
  }
  get appliedByRef() {
    return this._byRef;
  }
  hasAtLocation(e) {
    let t = this._byPath.get(e.source.absolutePath) || [],
      n = this._byRef.get(e.source.sourceReference) || [];
    return t.concat(n).some(i => i.originalPosition.columnNumber === e.columnNumber && i.originalPosition.lineNumber === e.lineNumber);
  }
  async moveBreakpoints(e, t, n, i) {
    let o = l => GP(l, async p => {
        let d = await this._sourceContainer.getOptiminalOriginalPosition(n, p.originalPosition);
        if (!d) return !1;
        let f = d.position.base1;
        return p.updateSourceLocation(e, {
          path: i.absolutePath,
          sourceReference: i.sourceReference
        }, {
          lineNumber: f.lineNumber,
          columnNumber: f.columnNumber,
          source: i
        }), !1;
      }),
      s = t.absolutePath,
      a = i.absolutePath,
      c = s ? this._byPath.get(s) : void 0;
    if (c && a) {
      let [l, p] = await o(c);
      this._byPath.set(s, l), this._byPath.set(a, p);
    }
    let u = this._byRef.get(t.sourceReference);
    if (u) {
      let [l, p] = await o(u);
      this._byRef.set(t.sourceReference, l), this._byRef.set(i.sourceReference, p);
    }
  }
  async updateEntryBreakpointMode(e, t) {
    if (t === this.entryBreakpointMode) return;
    let n = [...this.moduleEntryBreakpoints.values()];
    this.moduleEntryBreakpoints.clear(), this.entryBreakpointMode = t, await Promise.all(n.map(i => this.ensureModuleEntryBreakpoint(e, i.source)));
  }
  async applyEnabledFilter(e, t = dR) {
    if (t !== dR && this._enabledFilter !== t) return;
    this._enabledFilter = e || (() => !0);
    let n = this._thread;
    n && (await Promise.all([...this._byDapId.values()].map(i => this._enabledFilter(i) ? i.enable(n) : i.disable())));
  }
  async getBreakpointLocations(e, t, n, i) {
    let o = n.base1,
      s = i.base1,
      [a, c] = await Promise.all([this._sourceContainer.currentSiblingUiLocations({
        source: t,
        lineNumber: o.lineNumber,
        columnNumber: o.columnNumber
      }), this._sourceContainer.currentSiblingUiLocations({
        source: t,
        lineNumber: s.lineNumber,
        columnNumber: s.columnNumber
      })]);
    if (a.length !== c.length) return this.logger.warn("internal", "Expected to have the same number of start and end locations"), [];
    let u = [],
      l = [];
    for (let p = 0; p < a.length; p++) {
      let d = a[p],
        f = c[p];
      if (d.source !== f.source) {
        this.logger.warn("internal", "Expected to have the same number of start and end scripts");
        continue;
      }
      let h = d.source;
      if (!h.scripts.length) continue;
      let {
        scriptId: H
      } = h.scripts[h.scripts.length - 1];
      u.push(e.cdp().Debugger.getPossibleBreakpoints({
        restrictToFunction: !1,
        start: {
          scriptId: H,
          ...h.offsetSourceToScript(fo(d))
        },
        end: {
          scriptId: H,
          ...h.offsetSourceToScript(fo(f))
        }
      }).then(b => {
        if (b?.locations) return Promise.all(b.locations.map(async A => {
          let {
              lineNumber: L,
              columnNumber: F = 0
            } = A,
            X = await this._sourceContainer.currentSiblingUiLocations({
              source: h,
              ...h.offsetScriptToSource(k$({
                lineNumber: L,
                columnNumber: F
              }))
            });
          l.push({
            breakLocation: A,
            uiLocations: X
          });
        }));
      }));
    }
    return await Promise.all(u), l;
  }
  setThread(e) {
    this._thread = e, this._thread.cdp().Debugger.on("breakpointResolved", t => {
      let n = this._resolvedBreakpoints.get(t.breakpointId);
      n && n.updateUiLocations(e, t.breakpointId, [t.location]);
    }), this._thread.setSourceMapDisabler(t => {
      let n = [];
      for (let i of t) {
        let o = this._resolvedBreakpoints.get(i);
        if (o) {
          let s = this._sourceContainer.source(o.source);
          hr(s) && n.push(s);
        }
      }
      return n;
    });
    for (let t of this._byPath.values()) t.forEach(n => this._setBreakpoint(n, e)), this.ensureModuleEntryBreakpoint(e, t[0]?.source);
    for (let t of this._byRef.values()) t.forEach(n => this._setBreakpoint(n, e));
    "runtimeSourcemapPausePatterns" in this.launchConfig && this.launchConfig.runtimeSourcemapPausePatterns.length && this.setRuntimeSourcemapPausePatterns(e, this.launchConfig.runtimeSourcemapPausePatterns), this._byDapId.size > 0 && this._installSourceMapHandler(this._thread);
  }
  async launchBlocker() {
    wH(this.logger, "BreakpointManager.launchBlocker", async () => {
      this._predictorDisabledForTest || (await Promise.all([...this._launchBlocker]));
    });
  }
  setRuntimeSourcemapPausePatterns(e, t) {
    return Promise.all(t.map(n => this._setBreakpoint(new Od(this, n), e)));
  }
  addLaunchBlocker(...e) {
    for (let t of e) this._launchBlocker.add(t), t.finally(() => this._launchBlocker.delete(t));
  }
  setPredictorDisabledForTest(e) {
    this._predictorDisabledForTest = e;
  }
  _installSourceMapHandler(e) {
    let t = this.launchConfig.perScriptSourcemaps === "yes",
      n;
    t ? n = Promise.all([this.updateEntryBreakpointMode(e, 1), e.setScriptSourceMapHandler(!1, this._scriptSourceMapHandler)]).then(() => !0) : this._breakpointsPredictor && !this.launchConfig.pauseForSourceMap ? n = e.setScriptSourceMapHandler(!1, this._scriptSourceMapHandler) : n = e.setScriptSourceMapHandler(!0, this._scriptSourceMapHandler), this._sourceMapHandlerInstalled = {
      entryBpSet: n
    };
  }
  async _uninstallSourceMapHandler(e) {
    e.setScriptSourceMapHandler(!1), this._sourceMapHandlerInstalled = void 0;
  }
  _setBreakpoint(e, t) {
    this._enabledFilter(e) && this.addLaunchBlocker(Promise.race([he(pR), e.enable(t)]));
  }
  async setBreakpoints(e, t) {
    !this._sourceMapHandlerInstalled && this._thread && e.breakpoints?.length && this._installSourceMapHandler(this._thread);
    let n = await this._sourceMapHandlerInstalled?.entryBpSet;
    e.source.path = Un(e.source.path);
    let i = this._sourceContainer.source(e.source);
    if (!n && this._breakpointsPredictor && !i) {
      let l = this._breakpointsPredictor.predictBreakpoints(e);
      this.addLaunchBlocker(l), await l;
    }
    let o = this._thread;
    if (o?.debuggerReady.hasSettled() === !1) {
      let l = o.debuggerReady.promise;
      this.addLaunchBlocker(l), await l;
    }
    let s = l => {
        let p = {
          unbound: l.slice(),
          new: [],
          list: []
        };
        if (!e.breakpoints) return p;
        for (let d = 0; d < e.breakpoints.length; d++) {
          let f = e.breakpoints[d],
            h;
          try {
            h = new dn(this, t[d], e.source, f, this.conditionFactory.getConditionFor(f));
          } catch (A) {
            if (!(A instanceof $)) throw A;
            this._dap.output({
              category: "stderr",
              output: A.message
            }), h = new WH(this, t[d], e.source, f);
          }
          let H = p.unbound.findIndex(A => A.equivalentTo(h)),
            b = p.unbound[H];
          b?.equivalentTo?.(h) ? (p.list.push(b), p.unbound.splice(H, 1)) : (p.new.push(h), p.list.push(h), this._byDapId.set(h.dapId, h));
        }
        return p;
      },
      a = () => e.source.sourceReference ? this._byRef.get(e.source.sourceReference) : e.source.path ? this._byPath.get(e.source.path) : void 0,
      c = s(a() ?? []);
    if (e.source.sourceReference) this._byRef.set(e.source.sourceReference, c.list);else if (e.source.path) this._byPath.set(e.source.path, c.list);else return {
      breakpoints: []
    };
    if (c.unbound.length === 0 && c.new.length === 0) return {
      breakpoints: []
    };
    if (this._totalBreakpointsCount -= c.unbound.length, await Promise.all(c.unbound.map(l => (this._byDapId.delete(l.dapId), l.disable()))), this._totalBreakpointsCount += c.new.length, this._thread && (this._totalBreakpointsCount === 0 && this._sourceMapHandlerInstalled ? this._uninstallSourceMapHandler(this._thread) : this._totalBreakpointsCount > 0 && !this._sourceMapHandlerInstalled && this._installSourceMapHandler(this._thread)), o && c.new.length) {
      this.ensureModuleEntryBreakpoint(o, e.source);
      let l = a(),
        p = Promise.all(c.new.filter(this._enabledFilter).filter(d => l?.includes(d)).map(d => d.enable(o)));
      this.addLaunchBlocker(Promise.race([he(pR), p])), await p;
    }
    let u = await Promise.all(c.list.map(l => l.toDap()));
    return this._breakpointsStatisticsCalculator.registerBreakpoints(u), he(0).then(() => c.new.forEach(l => l.markSetCompleted())), {
      breakpoints: u
    };
  }
  async notifyBreakpointChange(e, t) {
    if (!this._byDapId.has(e.dapId)) return;
    let n = await e.toDap();
    n.verified && (this._breakpointsStatisticsCalculator.registerResolvedBreakpoint(e.dapId), this.suggester.notifyVerifiedBreakpoint()), t && this._dap.breakpoint({
      reason: "changed",
      breakpoint: n
    });
  }
  isEntrypointBreak(e, t) {
    return [...this.moduleEntryBreakpoints.values()].some(i => i.enabled && i.cdpScriptIds.has(t)) ? !0 : e.some(i => {
      let o = this._resolvedBreakpoints.get(i);
      return o && (o instanceof Ti || lR(o));
    });
  }
  isEntrypointCdpBreak(e) {
    return this._resolvedBreakpoints.get(e) instanceof Ti;
  }
  async shouldPauseAt(e, t, n, i = !1) {
    if (!t.length) return e.reason !== "instrumentation";
    let o = 0,
      s = i ? 1 : 0;
    return await Promise.all(t.map(async a => {
      if (n?.cdpId === a) {
        o++;
        return;
      }
      let c = this._resolvedBreakpoints.get(a);
      if (c instanceof Ti) {
        this.entryBreakpointMode === 0 && !(c instanceof Od) && c.disable(), s++;
        return;
      }
      c instanceof dn && ((await c.testHitCondition(e)) ? o++ : s++);
    })), o > 0 || s === 0;
  }
  registerBreakpointsHit(e) {
    for (let t of e) {
      let n = this._resolvedBreakpoints.get(t);
      n instanceof dn && this._breakpointsStatisticsCalculator.registerBreakpointHit(n.dapId);
    }
  }
  statisticsForTelemetry() {
    return this._breakpointsStatisticsCalculator.statistics();
  }
  ensureModuleEntryBreakpoint(e, t) {
    if (!t.path || (this._byPath.get(t.path) ?? []).some(lR)) return;
    let i = Ti.getModeKeyForSource(this.entryBreakpointMode, t.path);
    if (!t.path || this.moduleEntryBreakpoints.has(i)) return;
    let o = new Ti(this, t, this.entryBreakpointMode);
    this.moduleEntryBreakpoints.set(t.path, o), this._setBreakpoint(o, e);
  }
  executionContextWasCleared() {
    for (let e of this._byDapId.values()) e.executionContextWasCleared();
  }
  async reapply() {
    let e = [...this._byDapId.values()];
    if (await Promise.all(e.map(t => t.disable())), this._thread) {
      let t = this._thread;
      await Promise.all(e.map(n => n.enable(t)));
    }
  }
};
mn = I([(0, Oi.injectable)(), m(0, (0, Oi.inject)(Ar)), m(1, (0, Oi.inject)(kt)), m(2, (0, Oi.inject)(W)), m(3, (0, Oi.inject)(be)), m(4, (0, Oi.inject)(NH)), m(5, (0, Oi.inject)(tt)), m(6, (0, Oi.inject)(ba))], mn);
var PM = require("crypto"),
  Mu = g(T());
var je = class r {
    static {
      this.Undefined = new r(void 0);
    }
    constructor(e) {
      this.element = e, this.next = r.Undefined, this.prev = r.Undefined;
    }
  },
  Fd = class {
    constructor() {
      this._first = je.Undefined;
      this._last = je.Undefined;
      this._size = 0;
    }
    get size() {
      return this._size;
    }
    isEmpty() {
      return this._first === je.Undefined;
    }
    clear() {
      let e = this._first;
      for (; e !== je.Undefined;) {
        let t = e.next;
        e.prev = je.Undefined, e.next = je.Undefined, e = t;
      }
      this._first = je.Undefined, this._last = je.Undefined, this._size = 0;
    }
    unshift(e) {
      return this._insert(e, !1);
    }
    push(e) {
      return this._insert(e, !0);
    }
    _insert(e, t) {
      let n = new je(e);
      if (this._first === je.Undefined) this._first = n, this._last = n;else if (t) {
        let o = this._last;
        this._last = n, n.prev = o, o.next = n;
      } else {
        let o = this._first;
        this._first = n, n.next = o, o.prev = n;
      }
      this._size += 1;
      let i = !1;
      return () => {
        i || (i = !0, this._remove(n));
      };
    }
    shift() {
      if (this._first !== je.Undefined) {
        let e = this._first.element;
        return this._remove(this._first), e;
      }
    }
    pop() {
      if (this._last !== je.Undefined) {
        let e = this._last.element;
        return this._remove(this._last), e;
      }
    }
    applyFilter(e) {
      let t = this._first;
      for (; t !== je.Undefined;) {
        let n = t.next;
        e(t.element) || this._remove(t), t = n;
      }
    }
    _remove(e) {
      if (e.prev !== je.Undefined && e.next !== je.Undefined) {
        let t = e.prev;
        t.next = e.next, e.next.prev = t;
      } else e.prev === je.Undefined && e.next === je.Undefined ? (this._first = je.Undefined, this._last = je.Undefined) : e.next === je.Undefined ? (this._last = this._last.prev, this._last.next = je.Undefined) : e.prev === je.Undefined && (this._first = this._first.next, this._first.prev = je.Undefined);
      this._size -= 1;
    }
    *[Symbol.iterator]() {
      let e = this._first;
      for (; e !== je.Undefined;) yield e.element, e = e.next;
    }
  };
var Hg = g(T()),
  AM = g(require("net"));
var Gr = class extends $ {
  constructor(e) {
    super({
      id: 9243,
      format: e,
      showUser: !0
    }), this._cause = {
      id: 9243,
      format: e,
      showUser: !0
    };
  }
};
function Ni(r, e, t) {
  if (e.isCancellationRequested) return Promise.reject(new Gr(t || "Task cancelled"));
  let n = Ee(),
    i = e.onCancellationRequested(n.resolve);
  return Promise.race([n.promise.then(() => {
    throw new Gr(t || "Task cancelled");
  }), r.then(o => (i.dispose(), o)).catch(o => {
    throw i.dispose(), o;
  })]);
}
function fR(r, e) {
  let t = new Pt(e),
    n = r.map(async i => {
      try {
        return await i(t.token);
      } finally {
        t.cancel();
      }
    });
  return Promise.race(n);
}
var hR = Object.freeze(function (r, e) {
    let t = setTimeout(r.bind(e), 0);
    return {
      dispose() {
        clearTimeout(t);
      }
    };
  }),
  Rt = Object.freeze({
    isCancellationRequested: !1,
    onCancellationRequested: () => ({
      dispose: () => {}
    })
  }),
  Nz = Object.freeze({
    isCancellationRequested: !0,
    onCancellationRequested: hR
  }),
  Pt = class r {
    constructor(e) {
      this._token = void 0;
      this._parentListener = void 0;
      this._parentListener = e && e.onCancellationRequested(this.cancel, this);
    }
    static withTimeout(e, t) {
      let n = new r(t),
        i = n._token = new xu(),
        o = setTimeout(() => i.cancel(), e);
      return i.onCancellationRequested(() => clearTimeout(o)), n;
    }
    get token() {
      return this._token || (this._token = new xu()), this._token;
    }
    cancel() {
      this._token ? this._token instanceof xu && this._token.cancel() : this._token = Nz;
    }
    dispose(e = !1) {
      e && this.cancel(), this._parentListener && this._parentListener.dispose(), this._token ? this._token instanceof xu && this._token.dispose() : this._token = Rt;
    }
  },
  xu = class {
    constructor() {
      this._isCancelled = !1;
      this._emitter = null;
    }
    cancel() {
      this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
    }
    get isCancellationRequested() {
      return this._isCancelled;
    }
    get onCancellationRequested() {
      return this._isCancelled ? hR : (this._emitter || (this._emitter = new D()), this._emitter.event);
    }
    dispose() {
      this._emitter && (this._emitter.dispose(), this._emitter = null);
    }
  };
var P_ = g(require("net"));
var XJ = g(yR(), 1),
  zJ = g(m_(), 1),
  JJ = g(g_(), 1),
  HM = g(__(), 1),
  E_ = g(mM(), 1);
var gM = HM.default;
var yM = (r, e) => r + Math.floor(Math.random() * (e - r));
async function ls({
  min: r = 53e3,
  max: e = 54e3,
  attempts: t = 1e3,
  tester: n = vM
} = {}, i = Rt) {
  let o = yM(r, e);
  for (let s = Math.min(t, e - r);; s--) try {
    return await n(o, i);
  } catch (a) {
    if (s === 0 || a instanceof Gr) throw a;
    o = o === e - 1 ? r : o + 1;
  }
}
async function bM(r, e) {
  try {
    return await vM(r, e), !0;
  } catch {
    return !1;
  }
}
function vM(r, e = Rt) {
  let t;
  return new Promise((n, i) => {
    let o = P_.createServer();
    o.listen(r, "127.0.0.1", () => {
      let s = o.address();
      o.close(() => n(s.port));
    }), o.on("error", i), t = e.onCancellationRequested(() => {
      o.close(), i(new Gr("Port open lookup cancelled"));
    });
  }).finally(() => t?.dispose());
}
var IM = (r, e) => (t, n) => {
    let i = P_.createServer(r);
    return i.listen(t, e), mg(i, n);
  },
  wM = r => (e, t) => mg(new E_.default({
    host: "127.0.0.1",
    ...r,
    port: e
  }), t),
  mg = (r, e) => {
    let t;
    return new Promise((n, i) => {
      r.on("error", i), r.on("listening", () => n(r)), t = e.onCancellationRequested(() => {
        r.close(), i(new Gr("Port open lookup cancelled"));
      });
    }).finally(() => t?.dispose());
  };
var _M = async (r, e, t, n, i = Rt) => {
    let o = t ? await mg(AM.createServer(e).listen(t, n), i) : await ls({
        tester: IM(e, n)
      }, i),
      s = r.register(o.address().port);
    return o.on("close", () => s.dispose()), o.on("error", () => s.dispose()), o;
  },
  gg = async (r, e, t) => {
    let n = await ls({
        tester: wM(e)
      }, t),
      i = r.register(n.address().port);
    return n.on("close", () => i.dispose()), n.on("error", () => i.dispose()), n;
  },
  Ke = Symbol("IPortLeaseTracker"),
  ku = class {
    constructor(e) {
      this.usedPorts = new Set();
      this.onRegistered = new D();
      this.isMandated = e === "remote";
    }
    register(e) {
      return this.usedPorts.add(e), this.onRegistered.fire(e), {
        dispose: () => this.usedPorts.delete(e)
      };
    }
    isRegistered(e, t = 2e3) {
      return this.usedPorts.has(e) ? Promise.resolve(!0) : e < 53e3 || e >= 54e3 ? Promise.resolve(!1) : fR([() => he(t).then(() => !1), n => new Promise(i => {
        let o = this.onRegistered.event(s => {
          s === e && i(!0);
        });
        n.onCancellationRequested(() => o.dispose());
      })]);
    }
  };
ku = I([(0, Hg.injectable)(), m(0, (0, Hg.inject)(Vn))], ku);
var SM = "JsDebug",
  EM = "*";