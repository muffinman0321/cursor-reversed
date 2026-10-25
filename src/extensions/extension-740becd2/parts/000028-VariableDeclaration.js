var qu = class r {
  constructor(e, t, n, i, o, s, a, c, u, l, p, d, f, h) {
    this.target = i;
    this.logger = s;
    this.evaluator = a;
    this.completer = c;
    this.launchConfig = u;
    this._breakpointManager = l;
    this.console = p;
    this.exceptionPause = d;
    this._smartStepper = f;
    this.shutdown = h;
    this._executionContexts = new Map();
    this._excludedCallers = [];
    this.stateQueue = new iS();
    this._onPausedEmitter = new D();
    this.disposed = !1;
    this.debuggerReady = Ee();
    this.onPaused = this._onPausedEmitter.event;
    this._dap = new nS(n), this._sourceContainer = e, this._cdp = t, this.id = r._lastThreadId++, this.replVariables = new hs(o, this._cdp, n, u, this), e.onSourceMappedSteppingChange(() => this.refreshStackTrace()), this._initialize();
  }
  static {
    this._lastThreadId = 0;
  }
  static {
    this._allThreadsByDebuggerId = new Map();
  }
  setExcludedCallers(e) {
    this._excludedCallers = e;
  }
  cdp() {
    return this._cdp;
  }
  name() {
    return this.target.name();
  }
  pausedDetails() {
    return this._pausedDetails;
  }
  pausedVariables() {
    return this._pausedVariables;
  }
  defaultExecutionContext() {
    for (let e of this._executionContexts.values()) if (e.isDefault) return e;
  }
  resume() {
    return this.stateQueue.enqueue("resume", async () => (this._sourceContainer.clearDisabledSourceMaps(), !(await this._cdp.Debugger.resume({})) && this._pausedDetails !== void 0 ? $e(Ae.t("Unable to resume")) : {
      allThreadsContinued: !1
    }));
  }
  pause() {
    return this.stateQueue.enqueue("pause", async () => (this._expectedPauseReason = {
      reason: "pause"
    }, (await this._cdp.Debugger.pause({})) ? {} : $e(Ae.t("Unable to pause"))));
  }
  stepOver() {
    return this.stateQueue.enqueue("stepOver", async () => {
      this._expectedPauseReason = {
        reason: "step",
        direction: 1
      };
      let e = await this.getCurrentSkipList(1);
      return (await this._cdp.Debugger.stepOver({
        skipList: e
      })) ? {} : $e(Ae.t("Unable to step next"));
    });
  }
  stepInto(e) {
    return this.stateQueue.enqueue("stepInto", async () => {
      this._waitingForStepIn = {
        lastDetails: this._pausedDetails
      }, this._expectedPauseReason = {
        reason: "step",
        direction: 0
      };
      let t = this._pausedDetails?.stepInTargets?.[e];
      if (t) {
        let n = await this._cdp.Debugger.setBreakpoint({
          location: t.breakLocation
        });
        if (this._waitingForStepIn.intoTargetBreakpoint = n?.breakpointId, await this._cdp.Debugger.resume({})) return {};
      } else {
        let n = await this.getCurrentSkipList(0);
        if (await this._cdp.Debugger.stepInto({
          breakOnAsyncCall: !0,
          skipList: n
        })) return {};
      }
      return $e(Ae.t("Unable to step in"));
    });
  }
  stepOut() {
    return this.stateQueue.enqueue("stepOut", async () => (this._expectedPauseReason = {
      reason: "step",
      direction: 2
    }, (await this._cdp.Debugger.stepOut({})) ? {} : $e(Ae.t("Unable to step out"))));
  }
  async getCurrentSkipList(e) {
    if (!this._pausedDetails) return;
    let [t] = await this._pausedDetails.stackTrace.loadFrames(1);
    if (!t || !D1(t)) return;
    let n = await t.getStepSkipList(e);
    if (n) return jr.simplify(n).map(i => ({
      start: i.begin.base0,
      end: i.end.base0,
      scriptId: t.root.scriptId
    }));
  }
  _stackFrameNotFoundError() {
    return $e(Ae.t("Stack frame not found"));
  }
  _evaluateOnAsyncFrameError() {
    return $e(Ae.t("Unable to evaluate on async stack frame"));
  }
  async restartFrame(e) {
    let t = this._pausedDetails?.stackTrace.frame(e.frameId)?.root;
    if (!t) return this._stackFrameNotFoundError();
    let n = t.callFrameId();
    return n ? (await this._cdp.Debugger.restartFrame({
      callFrameId: n,
      mode: "StepInto"
    })) ? (this._expectedPauseReason = {
      reason: "frame_entry",
      description: Ae.t("Paused on frame entry")
    }, t.canExplicitlyBeRestarted || (await this._cdp.Debugger.stepInto({})), {}) : xe(Ae.t("Frame could not be restarted")) : xe(Ae.t("Cannot restart asynchronous frame"));
  }
  async stackTrace(e) {
    return this._pausedDetails ? this._pausedDetails.stackTrace.toDap(e) : $e(Ae.t("Thread is not paused"));
  }
  async scopes(e) {
    let t = this._pausedDetails ? this._pausedDetails.stackTrace.frame(e.frameId) : void 0;
    return t ? t.scopes() : this._stackFrameNotFoundError();
  }
  async exceptionInfo() {
    let e = this._pausedDetails && this._pausedDetails.exception;
    if (!e) return $e(Ae.t("Thread is not paused on exception"));
    let t = Oa(e);
    return {
      exceptionId: t.title,
      breakMode: "all",
      details: {
        stackTrace: t.stackTrace,
        evaluateName: void 0
      }
    };
  }
  async revealPage() {
    return this._cdp.Page.bringToFront({}), {};
  }
  async completions(e) {
    let t;
    if (e.frameId !== void 0) {
      if (t = this._pausedDetails ? this._pausedDetails.stackTrace.frame(e.frameId)?.root : void 0, !t) return this._stackFrameNotFoundError();
      if (!t.callFrameId()) return this._evaluateOnAsyncFrameError();
    }
    if (e.line === 1 && e.text.startsWith("cd ")) return {
      targets: this.getExecutionContextCompletions(e)
    };
    let n = await this.completer.completions({
      executionContextId: this._selectedContext ? this._selectedContext.description.id : void 0,
      stackFrame: t,
      expression: e.text,
      position: new Ze(e.line || 1, e.column)
    });
    return {
      targets: [...this.getExecutionContextCompletions(e), ...n]
    };
  }
  getExecutionContextCompletions(e) {
    if (e.line && e.line > 1) return [];
    let t = e.text.slice(0, e.column).trim();
    return [...this._executionContexts.values()].map(n => `cd ${this.target.executionContextName(n.description)}`).filter(n => n.startsWith(t)).map(n => ({
      label: n,
      start: 0,
      length: e.text.length
    }));
  }
  async _evaluteWasm(e, t, n) {
    if (!e) return;
    let i = e.root,
      o = i.callFrameId(),
      s = await i.scriptSource?.source;
    if (!_a(s) || !o) return;
    let a = await s.sourceMap.value.promise;
    if (!a.evaluate) return;
    let c = new st(e instanceof uf ? e.inlineFrameIndex : 0, i.rawPosition.base0.columnNumber),
      u = await a.evaluate(o, c, t.expression);
    if (u) return await n.createFloatingVariable(t.expression, u).toDap(t.context, t.format);
  }
  async _evaluteJs(e, t, n) {
    let i = t.context === "clipboard" ? {
      expression: W_.expr(t.expression, "2"),
      includeCommandLineAPI: !0,
      returnByValue: !0,
      objectGroup: "console"
    } : {
      expression: t.expression,
      includeCommandLineAPI: !0,
      objectGroup: "console",
      generatePreview: !0,
      timeout: t.context === "hover" ? this.getHoverEvalTimeout() : void 0
    };
    if (t.context === "repl") {
      if (i.expression = Id(i.expression), i.expression.indexOf("await") !== -1) {
        let u = GT(i.expression);
        u && (i.expression = u, i.awaitPromise = !0);
      }
      i.expression += jY();
    }
    t.evaluationOptions && this.cdp().DotnetDebugger.setEvaluationOptions({
      options: t.evaluationOptions,
      type: "evaluation"
    });
    let o;
    if (t.source && t.line && t.column) {
      let u = this._pausedVariables,
        l = this._sourceContainer.source(t.source);
      l && u && (o = {
        source: l,
        position: new Ze(t.line, t.column),
        variables: u
      });
    }
    let s = e?.root.callFrameId(),
      a = this.evaluator.evaluate(s ? {
        ...i,
        callFrameId: s
      } : {
        ...i,
        contextId: this._selectedContext ? this._selectedContext.description.id : void 0
      }, {
        isInternalScript: !1,
        stackFrame: e?.root,
        location: o
      });
    if (t.context === "repl") return await this._evaluateRepl(t, a, t.format);
    let c = await a;
    if (!c) throw new $($e(Ae.t("Unable to evaluate")));
    if (c.exceptionDetails) {
      let u = c.exceptionDetails.exception ? Oa(c.exceptionDetails.exception).title : c.exceptionDetails.text;
      throw u.startsWith("Uncaught") || (u = "Uncaught " + u), new $($e(u));
    }
    return n.createFloatingVariable(i.expression, c.result).toDap(t.context, t.format);
  }
  async evaluate(e) {
    let t, n;
    if (e.frameId !== void 0) {
      if (n = this._pausedDetails ? this._pausedDetails.stackTrace.frame(e.frameId) : void 0, !n) throw new $(this._stackFrameNotFoundError());
      if (t = n.root.callFrameId(), !t) throw new $(this._evaluateOnAsyncFrameError());
    }
    if (e.context === "repl" && e.expression.startsWith("cd ")) {
      let s = e.expression.substring(3).trim();
      for (let a of this._executionContexts.values()) if (this.target.executionContextName(a.description) === s) return this._selectedContext = a, {
        result: `[${s}]`,
        variablesReference: 0
      };
    }
    let i = t ? this._pausedVariables : this.replVariables;
    if (!i) throw new $($e(Ae.t("Unable to evaluate")));
    let o = (await this._evaluteWasm(n, e, i)) ?? (await this._evaluteJs(n, e, i));
    return {
      type: o.type,
      result: o.value,
      variablesReference: o.variablesReference,
      namedVariables: o.namedVariables,
      indexedVariables: o.indexedVariables,
      memoryReference: o.memoryReference,
      valueLocationReference: o.valueLocationReference
    };
  }
  getHoverEvalTimeout() {
    let e = this.launchConfig.timeouts?.hoverEvaluation;
    if (e === void 0) return 500;
    if (!(e <= 0)) return e;
  }
  async _evaluateRepl(e, t, n) {
    let i = await t;
    if (!i) return {
      name: e.expression,
      value: "",
      variablesReference: 0
    };
    if (i.exceptionDetails) {
      let c = await new cf(i.exceptionDetails).toDap(this);
      throw new $(dT(c.output));
    }
    let o = this._selectedContext && this.defaultExecutionContext() !== this._selectedContext ? `\x1B[33m[${this.target.executionContextName(this._selectedContext.description)}] ` : "",
      s = await this.replVariables.createFloatingVariable(e.expression, i.result).toDap("repl", n),
      a = _g("repl").budget;
    return s.variablesReference === 0 && s.value.length === a && setImmediate(() => this.console.enqueue(this, {
      toDap: () => ({
        output: Ae.t("Output has been truncated to the first {0} characters. Run `{1}` to copy the full output.", a, `copy(${e.expression.trim()})`),
        category: "stdout"
      })
    })), {
      ...s,
      value: `${o}${s.value}`
    };
  }
  _initialize() {
    this._cdp.Runtime.on("executionContextCreated", e => {
      this._executionContextCreated(e.context);
    }), this._cdp.Runtime.on("executionContextDestroyed", e => {
      this._executionContextDestroyed(e.executionContextId);
    }), this._cdp.Runtime.on("executionContextsCleared", () => {
      this._ensureDebuggerEnabledAndRefreshDebuggerId(), this.replVariables.clear(), this._executionContextsCleared();
    }), this._cdp.Inspector.on("targetReloadedAfterCrash", () => {
      this._breakpointManager.reapply();
    }), this.launchConfig.outputCapture === "console" && (this._cdp.Runtime.on("consoleAPICalled", e => {
      this.console.dispatch(this, e);
    }), this._cdp.Runtime.on("exceptionThrown", e => {
      this.console.enqueue(this, new cf(e.exceptionDetails));
    })), this._cdp.Runtime.on("inspectRequested", e => {
      e.hints.copyToClipboard ? this._copyObjectToClipboard(e.object) : e.hints.queryObjects ? this.console.enqueue(this, new Cg(e.object, this.cdp())) : this._revealObject(e.object);
    }), this._cdp.Debugger.on("paused", async e => this._onPaused(e)), this._cdp.Debugger.on("resumed", () => this.onResumed()), this._cdp.Debugger.on("scriptParsed", e => this._onScriptParsed(e)), this._cdp.Debugger.on("scriptFailedToParse", e => this._onScriptParsed(e)), this._cdp.Runtime.enable({}), this._cdp.Profiler.enable({}), this._ensureDebuggerEnabledAndRefreshDebuggerId(), this.launchConfig.noDebug && this.logger.info("runtime.launch", "Running with noDebug, so debug domains are disabled"), this.target.initialize(), this._dap.with(e => e.thread({
      reason: "started",
      threadId: this.id
    }));
  }
  dapInitialized() {
    this._dap.resolve();
  }
  async enableNetworking({
    mirrorEvents: e
  }) {
    if (!(await this._cdp.Network.enable({}))) throw mT();
    return this._dap.with(n => {
      for (let i of e) this._cdp.Network.on(i, o => n.networkEvent({
        data: o,
        event: i
      }));
    }), {};
  }
  async getStepInTargets(e) {
    let t = this._pausedDetails;
    if (!t) return [];
    let n = t.stackTrace.frames.find(l => l.frameId === e);
    if (!(n instanceof cr)) return [];
    let i = await n.uiLocation();
    if (!i) return [];
    let o = t.event.callFrames[0].location,
      [s, a] = await Promise.all([this._breakpointManager.getBreakpointLocations(this, i.source, new Ze(i.lineNumber, 1), new Ze(i.lineNumber + 1, 1)).then(l => l.filter(p => p.breakLocation.lineNumber !== o.lineNumber || p.breakLocation.columnNumber !== o.columnNumber)), i.source.content()]),
      c = t.stepInTargets?.length || 0;
    t.stepInTargets = t.stepInTargets?.concat(s) || s;
    let u = a && new Zo(a);
    return s.map((l, p) => {
      let d = l.uiLocations.find(h => h.source === i.source);
      if (!d) return;
      if (!u) return {
        id: c + p,
        label: `Column ${d}`,
        line: d.lineNumber,
        column: d.columnNumber
      };
      let f = KT(a.slice(u.getLineOffset(d.lineNumber - 1), u.getLineOffset(d.lineNumber)), d.columnNumber - 1);
      if (f) return {
        id: c + p,
        label: f.text,
        line: d.lineNumber,
        column: f.start + 1,
        endLine: d.lineNumber,
        endColumn: f.end + 1
      };
    }).filter(ot);
  }
  async refreshStackTrace() {
    this._pausedDetails && (this._pausedDetails = await this._createPausedDetails(this._pausedDetails.event), this._onThreadResumed(), await this._onThreadPaused(this._pausedDetails));
  }
  _executionContextCreated(e) {
    let t = new Rg(e);
    this._executionContexts.set(e.id, t);
  }
  async _executionContextDestroyed(e) {
    let t = this._executionContexts.get(e);
    t && (this._executionContexts.delete(e), await this.shutdown.shutdownContext(), t.remove(this._sourceContainer));
  }
  async _executionContextsCleared() {
    let e = [...this._executionContexts.values()],
      t = this._pausedDetails;
    this._executionContexts.clear(), await this.shutdown.shutdownContext();
    for (let n of e) n.remove(this._sourceContainer);
    this._breakpointManager.executionContextWasCleared(), t && t === this._pausedDetails && this.onResumed();
  }
  _ensureDebuggerEnabledAndRefreshDebuggerId() {
    if (this.launchConfig.noDebug) return this.debuggerReady.resolve();
    this._cdp.Debugger.enable({}).then(e => {
      this.debuggerReady.resolve(), e && r._allThreadsByDebuggerId.set(e.debuggerId, this);
    }), this.exceptionPause.apply(this._cdp);
  }
  async _onPaused(e) {
    let t = e.hitBreakpoints ?? [],
      n = e.reason === "Break on start" || e.reason === "debugCommand",
      i = e.callFrames[0]?.location,
      o = e.data?.scriptId || i?.scriptId,
      s = o && (e.reason === "instrumentation" || this._breakpointManager.isEntrypointBreak(t, o) || t.some(l => this._pauseOnSourceMapBreakpointIds?.includes(l)));
    if (this.evaluator.setReturnedValue(e.callFrames[0]?.returnValue), s) {
      this.launchConfig.perScriptSourcemaps === "auto" && this._shouldEnablePerScriptSms(e) && (await this._enablePerScriptSourcemaps()), e.data && !n && (e.data.__rewriteAs = "breakpoint");
      let l = this._expectedPauseReason;
      if (!(o && (await this._handleSourceMapPause(o, i)))) {
        if (!n) {
          if (await this.isCrossThreadStep(e)) e.data = {
            ...e.data,
            __rewriteAs: "step"
          };else if (!(await this._breakpointManager.shouldPauseAt(e, t, this.target.entryBreakpoint, !0))) if (l?.reason === "step") {
            if (l.direction !== 0) return this._cdp.Debugger.resume({});
          } else return this.resume();
        }
      }
    } else if (!(e.reason === "exception" || e.reason === "promiseRejection" ? await this.exceptionPause.shouldPauseAt(e) : await this._breakpointManager.shouldPauseAt(e, t, this.target.entryBreakpoint, !1))) return this.resume();
    let a = this._waitingForStepIn?.intoTargetBreakpoint;
    if (a) {
      e.hitBreakpoints?.includes(a) ? (this._waitingForStepIn.intoTargetBreakpoint = void 0, await this._cdp.Debugger.removeBreakpoint({
        breakpointId: a
      }), await this._cdp.Debugger.stepInto({
        breakOnAsyncCall: !1
      })) : this.resume();
      return;
    }
    if (n && ("continueOnAttach" in this.launchConfig && this.launchConfig.continueOnAttach || this.launchConfig.type === "pwa-extensionHost" || this.target instanceof Uu)) {
      this.resume();
      return;
    }
    let c = this._pausedDetails = await this._createPausedDetails(e);
    if (this._excludedCallers.length && (await this._matchesExcludedCaller(this._pausedDetails.stackTrace))) {
      this.logger.info("runtime", "Skipping pause due to excluded caller"), this.resume();
      return;
    }
    let u = await this._smartStepper.getSmartStepDirection(c, this._expectedPauseReason);
    if (this._pausedDetails === c) {
      switch (u) {
        case 0:
          return this.stepInto();
        case 2:
          return this.stepOut();
        case 1:
          return this.stepOver();
        default:
      }
      this._waitingForStepIn = void 0, this._pausedVariables = this.replVariables.createDetached(), await this._onThreadPaused(c);
    }
  }
  async _matchesExcludedCaller(e) {
    if (!this._excludedCallers.length) return !1;
    let t = e.frames[0],
      n = t instanceof cr && (await t.uiLocation());
    if (!n) return !1;
    let i,
      o,
      s = [];
    for (let {
      caller: a,
      target: c
    } of this._excludedCallers) if (!(c.line !== n.lineNumber || c.column !== n.columnNumber) && (i ??= await n.source.toDap(), !!C1(i, c.source))) {
      o || (o = await e.loadFrames(WY).then(l => Promise.all(l.slice(1).filter(Wo(cr)).map(p => p.uiLocation()))));
      for (let u = 0; u < o.length; u++) {
        let l = o[u];
        if (!l || l.lineNumber !== a.line || l.columnNumber !== a.column) continue;
        let p = s[u] ??= await l.source.toDap();
        if (C1(p, a.source)) return !0;
      }
    }
    return !1;
  }
  onResumed() {
    this._pausedDetails = void 0, this._pausedVariables = void 0, this.evaluator.setReturnedValue(void 0), this._onThreadResumed();
  }
  async dispose() {
    await this.shutdown.shutdownAll(), this.disposed = !0;
    for (let [e, t] of r._allThreadsByDebuggerId) t === this && r._allThreadsByDebuggerId.delete(e);
    this._removeAllScripts(!0), this._executionContextsCleared(), await this._dap.with(e => e.thread({
      reason: "exited",
      threadId: this.id
    }));
  }
  rawLocation(e) {
    if ("location" in e) {
      let t = e;
      return {
        lineNumber: Math.max(0, t.location.lineNumber) + 1,
        columnNumber: Math.max(0, t.location.columnNumber || 0) + 1,
        scriptId: t.location.scriptId
      };
    }
    return {
      lineNumber: Math.max(0, e.lineNumber) + 1,
      columnNumber: Math.max(0, e.columnNumber || 0) + 1,
      scriptId: e.scriptId
    };
  }
  rawLocationToUiLocation(e) {
    if (!e.scriptId || this.disposed || this.launchConfig.noDebug) return;
    let t = this._sourceContainer.getScriptById(e.scriptId);
    return t ? t.resolvedSource ? this._sourceContainer.preferredUiLocation({
      ...t.resolvedSource.offsetScriptToSource(e),
      source: t.resolvedSource
    }) : t.source.then(n => this._sourceContainer.preferredUiLocation({
      ...n.offsetSourceToScript(e),
      source: n
    })) : this.rawLocationToUiLocationWithWaiting(e);
  }
  async rawLocationToUiLocationWithWaiting(e) {
    let t = e.scriptId ? await this.getScriptByIdOrWait(e.scriptId) : void 0;
    if (!t) return;
    let n = await t.source;
    return this._sourceContainer.preferredUiLocation({
      ...n.offsetScriptToSource(e),
      source: n
    });
  }
  getScriptById(e) {
    return this._sourceContainer.getScriptById(e);
  }
  getScriptByIdOrWait(e, t = 500) {
    return this._sourceContainer.getScriptById(e) || this.waitForScriptId(e, t);
  }
  waitForScriptId(e, t) {
    return new Promise(n => {
      let i = this._sourceContainer.onScript(s => {
          s.scriptId === e && (n(s), i.dispose(), clearTimeout(o));
        }),
        o = setTimeout(() => {
          n(void 0), i.dispose();
        }, t);
    });
  }
  async renderDebuggerLocation(e) {
    let t = this.rawLocation(e),
      n = await this.rawLocationToUiLocation(t);
    return n ? `@ ${await n.source.prettyName()}:${n.lineNumber}` : `@ VM${t.scriptId || "XX"}:${t.lineNumber}`;
  }
  async updateCustomBreakpoints(e, t) {
    if (!this.target.supportsCustomBreakpoints()) return;
    this._enabledCustomBreakpoints ??= new Set();
    let n = new Set();
    for (let o of e) n.add("x" + o);
    for (let o of t) n.add("e" + o);
    let i = [];
    for (let o of n) if (!this._enabledCustomBreakpoints.has(o)) {
      let s = o.slice(1);
      i.push(o.startsWith("x") ? this._cdp.DOMDebugger.setXHRBreakpoint({
        url: s
      }) : Wu().get(s)?.apply(this._cdp, !0));
    }
    for (let o of this._enabledCustomBreakpoints) if (!n.has(o)) {
      let s = o.slice(1);
      i.push(o.startsWith("x") ? this._cdp.DOMDebugger.removeXHRBreakpoint({
        url: s
      }) : Wu().get(s)?.apply(this._cdp, !1));
    }
    this._enabledCustomBreakpoints = n, await Promise.all(i);
  }
  async _createPausedDetails(e) {
    let t = e.reason === "assert" || e.reason === "exception" || e.reason === "promiseRejection" || e.reason === "other" || e.reason === "ambiguous",
      n = e.hitBreakpoints?.filter(o => !this._breakpointManager.isEntrypointCdpBreak(o)) || [];
    if ((n.length || !t) && this._sourceContainer.clearDisabledSourceMaps(), e.hitBreakpoints && this._sourceMapDisabler) for (let o of this._sourceMapDisabler(e.hitBreakpoints)) this._sourceContainer.disableSourceMapForSource(o);
    let i = bo.fromDebugger(this, e.callFrames, e.asyncStackTrace, e.asyncStackTraceId);
    if (e.data?.__rewriteAs === "breakpoint") return {
      thread: this,
      event: e,
      stackTrace: i,
      reason: "breakpoint",
      description: Ae.t("Paused on breakpoint")
    };
    if (e.data?.__rewriteAs === "step") return {
      thread: this,
      event: e,
      stackTrace: i,
      reason: "step",
      description: Ae.t("Paused")
    };
    switch (e.reason) {
      case "assert":
        return {
          thread: this,
          event: e,
          stackTrace: i,
          reason: "exception",
          description: Ae.t("Paused on assert")
        };
      case "debugCommand":
        return {
          thread: this,
          event: e,
          stackTrace: i,
          reason: "pause",
          description: Ae.t("Paused on debug() call")
        };
      case "DOM":
        return {
          thread: this,
          event: e,
          stackTrace: i,
          reason: "data breakpoint",
          description: Ae.t("Paused on DOM breakpoint")
        };
      case "EventListener":
        return this._resolveEventListenerBreakpointDetails(i, e);
      case "exception":
        return {
          thread: this,
          event: e,
          stackTrace: i,
          reason: "exception",
          description: Ae.t("Paused on exception"),
          exception: e.data
        };
      case "promiseRejection":
        return {
          thread: this,
          event: e,
          stackTrace: i,
          reason: "exception",
          description: Ae.t("Paused on {0}", "promise rejection"),
          exception: e.data
        };
      case "instrumentation":
        return e.data && e.data.scriptId ? {
          thread: this,
          event: e,
          stackTrace: i,
          reason: "step",
          description: Ae.t("Paused")
        } : {
          thread: this,
          event: e,
          stackTrace: i,
          reason: "function breakpoint",
          description: Ae.t("Paused on instrumentation breakpoint")
        };
      case "XHR":
        return {
          thread: this,
          event: e,
          stackTrace: i,
          reason: "data breakpoint",
          description: Ae.t("Paused on XMLHttpRequest or fetch")
        };
      case "OOM":
        return {
          thread: this,
          event: e,
          stackTrace: i,
          reason: "exception",
          description: Ae.t("Paused before Out Of Memory exception")
        };
      default:
        if (n.length) {
          let o = !1,
            s = this.target.entryBreakpoint;
          if (s && n.includes(s.cdpId)) {
            o = !0;
            let a = this._sourceContainer.source({
              path: nt(s.path)
            });
            a !== void 0 && (o = !(await this._sourceContainer.currentSiblingUiLocations({
              lineNumber: e.callFrames[0].location.lineNumber + 1,
              columnNumber: (e.callFrames[0].location.columnNumber || 0) + 1,
              source: a
            }))?.some(u => this._breakpointManager.hasAtLocation(u)));
          }
          return o || this._breakpointManager.registerBreakpointsHit(n), {
            thread: this,
            event: e,
            stackTrace: i,
            hitBreakpoints: e.hitBreakpoints,
            reason: o ? "entry" : "breakpoint",
            description: Ae.t("Paused on breakpoint")
          };
        }
        return this._expectedPauseReason ? {
          thread: this,
          event: e,
          stackTrace: i,
          description: Ae.t("Paused"),
          ...this._expectedPauseReason
        } : {
          thread: this,
          event: e,
          stackTrace: i,
          reason: "pause",
          description: Ae.t("Paused on debugger statement")
        };
    }
  }
  _resolveEventListenerBreakpointDetails(e, t) {
    let n = t.data,
      i = n && n.eventName || "",
      o = Wu().get(i);
    if (o) {
      let s = o.details(n);
      return {
        thread: this,
        event: t,
        stackTrace: e,
        reason: "function breakpoint",
        description: s.short,
        text: s.long
      };
    }
    return {
      thread: this,
      event: t,
      stackTrace: e,
      reason: "function breakpoint",
      description: Ae.t("Paused on event listener")
    };
  }
  _clearDebuggerConsole() {
    return {
      category: "console",
      output: "\x1B[2J"
    };
  }
  _removeAllScripts(e = !1) {
    this._sourceContainer.clear(e);
  }
  _onScriptParsed(e) {
    let t = {
      url: e.url,
      hasSourceURL: !!e.hasSourceURL,
      embedderName: e.embedderName,
      scriptId: e.scriptId,
      executionContextId: e.executionContextId
    };
    sr(e.url) && (e.url = we(e.url));
    let n = this._sourceContainer.getScriptById(e.scriptId);
    if (n && this._executionContexts.has(n.executionContextId)) return;
    if (e.url.endsWith(".cdp")) {
      this._sourceContainer.addScriptById(t);
      return;
    }
    e.url && (e.url = this.target.scriptUrlToUrl(e.url));
    let i = this._executionContexts.get(e.executionContextId);
    i || (this.logger.info("internal", "Creating missing execution context id", e), i = new Rg({
      id: e.executionContextId,
      name: "<autofilled>",
      origin: "",
      uniqueId: String(e.executionContextId)
    }), this._executionContexts.set(e.executionContextId, i));
    let s = {
      ...t,
      source: (async () => {
        let a = this._sourceContainer.getSourceByOriginalUrl(e.url);
        if (e.hash && a?.contentHash === e.hash) return a.addScript({
          scriptId: e.scriptId,
          url: e.url,
          embedderName: e.embedderName,
          hasSourceURL: !!e.hasSourceURL,
          executionContextId: e.executionContextId
        }), a;
        let c = async () => {
            let f = await this._cdp.Debugger.getScriptSource({
              scriptId: e.scriptId
            });
            return f ? f.scriptSource : void 0;
          },
          u = e.startLine || e.startColumn ? {
            lineOffset: e.startLine,
            columnOffset: e.startColumn
          } : void 0,
          l = e.url.endsWith("#vscode-extension") ? {
            lineOffset: 2,
            columnOffset: 0
          } : void 0,
          p;
        e.sourceMapURL && (p = qt(e.sourceMapURL) ? e.sourceMapURL : e.url && Yo(e.url, e.sourceMapURL) || e.url, p || this._dap.with(f => iT(f, `Could not load source map from ${e.sourceMapURL}`)));
        let d = await this._sourceContainer.addSource(e, c, p, u, l, !e.hasSourceURL && this.launchConfig.enableContentValidation ? e.hash : void 0);
        return d.addScript({
          scriptId: e.scriptId,
          url: e.url,
          embedderName: e.embedderName,
          hasSourceURL: !!e.hasSourceURL,
          executionContextId: e.executionContextId
        }), d;
      })()
    };
    s.source.then(a => s.resolvedSource = a), i.scripts.push(s), this._sourceContainer.addScriptById(s), (e.sourceMapURL || e.scriptLanguage === "WebAssembly") && this._getOrStartLoadingSourceMaps(s);
  }
  async _handleSourceMapPause(e, t) {
    this._pausedForSourceMapScriptId = e;
    let n = this._sourceContainer.sourceMapTimeouts().sourceMapMinPause,
      i = n + this._sourceContainer.sourceMapTimeouts().sourceMapCumulativePause,
      o = this._sourceContainer.getScriptById(e);
    if (!o) return this._pausedForSourceMapScriptId = void 0, !1;
    let s = new gn(),
      a = await Promise.race([this._getOrStartLoadingSourceMaps(o), he(i)]),
      c = s.elapsed().ms,
      u = this._sourceContainer.sourceMapTimeouts().sourceMapCumulativePause - Math.max(c - n, 0);
    this._sourceContainer.setSourceMapTimeouts({
      ...this._sourceContainer.sourceMapTimeouts(),
      sourceMapCumulativePause: u
    }), this.logger.verbose("internal", "Blocked execution waiting for source-map", {
      timeSpentWallClockInMs: c,
      sourceMapCumulativePause: u
    }), a || this._dap.with(d => d.output({
      category: "stderr",
      output: Ae.t("WARNING: Processing source-maps of {0} took longer than {1} ms so we continued execution without waiting for all the breakpoints for the script to be set.", o.url || o.scriptId, i)
    })), console.assert(this._pausedForSourceMapScriptId === e), this._pausedForSourceMapScriptId = void 0;
    let l = t?.lineNumber || 0,
      p = t?.columnNumber;
    return !!a?.map(fo).some(d => d.lineNumber === l && (p === void 0 || p === d.columnNumber));
  }
  _getOrStartLoadingSourceMaps(e) {
    let t = this._executionContexts.get(e.executionContextId);
    if (!t) return Promise.resolve([]);
    let n = t.sourceMapLoads.get(e.scriptId);
    if (n) return n;
    let i = e.source.then(o => this._sourceContainer.waitForSourceMapSources(o)).then(o => o.length && this._scriptWithSourceMapHandler ? this._scriptWithSourceMapHandler(e, o) : []);
    return t.sourceMapLoads.set(e.scriptId, i), i;
  }
  async _revealObject(e) {
    if (e.type !== "function" || e.objectId === void 0) return;
    let t = await this._cdp.Runtime.getProperties({
      objectId: e.objectId,
      ownProperties: !0
    });
    if (t) for (let n of t.internalProperties || []) {
      if (n.name !== "[[FunctionLocation]]" || !n.value || n.value.subtype !== "internal#location") continue;
      let i = await this.rawLocationToUiLocation(this.rawLocation(n.value.value));
      i && this._sourceContainer.revealUiLocation(i);
      break;
    }
  }
  async _copyObjectToClipboard(e) {
    if (!e.objectId) {
      this._dap.with(t => t.copyRequested({
        text: Ma(e, "copy")
      }));
      return;
    }
    try {
      let t = await H1({
        cdp: this.cdp(),
        objectId: e.objectId,
        args: [2],
        silent: !0,
        returnByValue: !0
      });
      this._dap.with(n => n.copyRequested({
        text: t.value
      }));
    } catch {} finally {
      this.cdp().Runtime.releaseObject({
        objectId: e.objectId
      }).catch(() => {});
    }
  }
  async _onThreadPaused(e) {
    this._expectedPauseReason = void 0, this._onPausedEmitter.fire(e);
    let t;
    e.hitBreakpoints && (t = await Promise.race([he(1e3).then(() => {}), Promise.all(e.hitBreakpoints.map(n => this._breakpointManager._resolvedBreakpoints.get(n)).filter(Wo(dn)).map(n => n.untilSetCompleted().then(() => n.dapId)))])), await he(0), this._dap.with(n => n.stopped({
      reason: e.reason,
      description: e.description,
      threadId: this.id,
      text: e.text,
      hitBreakpointIds: t,
      allThreadsStopped: !1
    }));
  }
  _onThreadResumed() {
    this._dap.with(e => e.continued({
      threadId: this.id,
      allThreadsContinued: !1
    }));
  }
  isCrossThreadStep(e) {
    if (!e.asyncStackTraceId || !e.asyncStackTraceId.debuggerId) return !1;
    let t = r.threadForDebuggerId(e.asyncStackTraceId.debuggerId);
    if (!t || !t._waitingForStepIn?.lastDetails) return !1;
    let n = t._waitingForStepIn.lastDetails.stackTrace;
    return t._cdp.Debugger.getStackTrace({
      stackTraceId: e.asyncStackTraceId
    }).then(i => !i || !i.stackTrace.callFrames.length || !cr.fromRuntime(t, i.stackTrace.callFrames[0], !1).equivalentTo(n.frames[0]) ? !1 : (t._waitingForStepIn = void 0, !0));
  }
  async setScriptSourceMapHandler(e, t) {
    this._scriptWithSourceMapHandler = t;
    let n = e && this._sourceContainer.sourceMapTimeouts().sourceMapMinPause && t;
    if (n && !this._pauseOnSourceMapBreakpointIds?.length) {
      await this.debuggerReady.promise;
      let i = await Promise.all([this._cdp.Debugger.setInstrumentationBreakpoint({
        instrumentation: "beforeScriptWithSourceMapExecution"
      }), this._cdp.Debugger.setBreakpointByUrl({
        lineNumber: 0,
        columnNumber: 0,
        urlRegex: "\\.[wW][aA][sS][mM]"
      })]);
      this._pauseOnSourceMapBreakpointIds = i.map(o => o?.breakpointId).filter(ot);
    } else if (!n && this._pauseOnSourceMapBreakpointIds?.length) {
      let i = this._pauseOnSourceMapBreakpointIds;
      this._pauseOnSourceMapBreakpointIds = void 0, await Promise.all(i.map(o => this._cdp.Debugger.removeBreakpoint({
        breakpointId: o
      })));
    }
    return !!this._pauseOnSourceMapBreakpointIds?.length;
  }
  async _enablePerScriptSourcemaps() {
    await this._breakpointManager.updateEntryBreakpointMode(this, 1), await this.setScriptSourceMapHandler(!1, this._scriptWithSourceMapHandler);
  }
  _shouldEnablePerScriptSms(e) {
    let t = this._sourceContainer.getScriptById(e.callFrames[0]?.location.scriptId);
    return t ? t.url.includes("@vite/client") ? !0 : e.reason !== "instrumentation" || !qt(e.data?.sourceMapURL) ? !1 : t.url.startsWith("webpack") || t.url.startsWith("ng:") : !1;
  }
  setSourceMapDisabler(e) {
    this._sourceMapDisabler = e;
  }
  static threadForDebuggerId(e) {
    return r._allThreadsByDebuggerId.get(e);
  }
  async replacePathsInStackTrace(e) {
    let t = [];
    for (let i of new ds(e)) {
      if (typeof i == "string") {
        t.push(i);
        continue;
      }
      let o = this._sourceContainer.getSourceByOriginalUrl(we(i.path)) || this._sourceContainer.getSourceByOriginalUrl(i.path);
      if (!o) {
        t.push(i.toString());
        continue;
      }
      t.push(this._sourceContainer.preferredUiLocation({
        columnNumber: i.position.base1.columnNumber,
        lineNumber: i.position.base1.lineNumber,
        source: o
      }).then(({
        source: s,
        lineNumber: a,
        columnNumber: c
      }) => `${s.absolutePath}:${a}:${c}`));
    }
    return (await Promise.all(t)).join("");
  }
};