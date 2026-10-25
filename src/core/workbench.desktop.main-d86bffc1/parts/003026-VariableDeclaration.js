var Uxa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.dbgr = t, this.sessionId = n, this.name = i, this.extensionHostDebugService = r, this.openerService = s, this.notificationService = o, this.dialogSerivce = a, this.allThreadsContinued = !0, this._readyForBreakpoints = !1, this.debugAdapterStopped = !1, this.inShutdown = !1, this.terminated = !1, this.firedAdapterExitEvent = !1, this.startTime = 0, this.didReceiveStoppedEvent = !1, this._onDidInitialize = this._register(new be()), this._onDidStop = this._register(new be()), this._onDidContinued = this._register(new be()), this._onDidTerminateDebugee = this._register(new be()), this._onDidExitDebugee = this._register(new be()), this._onDidThread = this._register(new be()), this._onDidOutput = this._register(new be()), this._onDidBreakpoint = this._register(new be()), this._onDidLoadedSource = this._register(new be()), this._onDidProgressStart = this._register(new be()), this._onDidProgressUpdate = this._register(new be()), this._onDidProgressEnd = this._register(new be()), this._onDidInvalidated = this._register(new be()), this._onDidInvalidateMemory = this._register(new be()), this._onDidCustomEvent = this._register(new be()), this._onDidEvent = this._register(new be()), this._onDidExitAdapter = this._register(new be()), this.stoppedSinceLastStep = !1, this.debugAdapter = e, this._capabilities = Object.create(null), this._register(this.debugAdapter.onError(c => {
      this.shutdown(c);
    })), this._register(this.debugAdapter.onExit(c => {
      c !== 0 ? this.shutdown(new Error(`exit code: ${c}`)) : this.shutdown();
    })), this.debugAdapter.onEvent(c => {
      switch (c.event) {
        case "initialized":
          this._readyForBreakpoints = !0, this._onDidInitialize.fire(c);
          break;
        case "loadedSource":
          this._onDidLoadedSource.fire(c);
          break;
        case "capabilities":
          if (c.body) {
            const l = c.body.capabilities;
            this.mergeCapabilities(l);
          }
          break;
        case "stopped":
          this.didReceiveStoppedEvent = !0, this.stoppedSinceLastStep = !0, this._onDidStop.fire(c);
          break;
        case "continued":
          this.allThreadsContinued = c.body.allThreadsContinued !== !1, this._onDidContinued.fire(c);
          break;
        case "thread":
          this._onDidThread.fire(c);
          break;
        case "output":
          this._onDidOutput.fire(c);
          break;
        case "breakpoint":
          this._onDidBreakpoint.fire(c);
          break;
        case "terminated":
          this._onDidTerminateDebugee.fire(c);
          break;
        case "exited":
          this._onDidExitDebugee.fire(c);
          break;
        case "progressStart":
          this._onDidProgressStart.fire(c);
          break;
        case "progressUpdate":
          this._onDidProgressUpdate.fire(c);
          break;
        case "progressEnd":
          this._onDidProgressEnd.fire(c);
          break;
        case "invalidated":
          this._onDidInvalidated.fire(c);
          break;
        case "memory":
          this._onDidInvalidateMemory.fire(c);
          break;
        case "process":
          break;
        case "module":
          break;
        default:
          this._onDidCustomEvent.fire(c);
          break;
      }
      this._onDidEvent.fire(c);
    }), this.debugAdapter.onRequest(c => this.dispatchRequest(c));
  }
  get isInShutdown() {
    return this.inShutdown;
  }
  get onDidExitAdapter() {
    return this._onDidExitAdapter.event;
  }
  get capabilities() {
    return this._capabilities;
  }
  get readyForBreakpoints() {
    return this._readyForBreakpoints;
  }
  get onDidInitialize() {
    return this._onDidInitialize.event;
  }
  get onDidStop() {
    return this._onDidStop.event;
  }
  get onDidContinued() {
    return this._onDidContinued.event;
  }
  get onDidTerminateDebugee() {
    return this._onDidTerminateDebugee.event;
  }
  get onDidExitDebugee() {
    return this._onDidExitDebugee.event;
  }
  get onDidThread() {
    return this._onDidThread.event;
  }
  get onDidOutput() {
    return this._onDidOutput.event;
  }
  get onDidBreakpoint() {
    return this._onDidBreakpoint.event;
  }
  get onDidLoadedSource() {
    return this._onDidLoadedSource.event;
  }
  get onDidCustomEvent() {
    return this._onDidCustomEvent.event;
  }
  get onDidProgressStart() {
    return this._onDidProgressStart.event;
  }
  get onDidProgressUpdate() {
    return this._onDidProgressUpdate.event;
  }
  get onDidProgressEnd() {
    return this._onDidProgressEnd.event;
  }
  get onDidInvalidated() {
    return this._onDidInvalidated.event;
  }
  get onDidInvalidateMemory() {
    return this._onDidInvalidateMemory.event;
  }
  get onDidEvent() {
    return this._onDidEvent.event;
  }
  async start() {
    if (!this.debugAdapter) return Promise.reject(new Error(k(5894, null)));
    await this.debugAdapter.startSession(), this.startTime = new Date().getTime();
  }
  async initialize(e) {
    const t = await this.send("initialize", e, void 0, void 0, !1);
    return t && this.mergeCapabilities(t.body), t;
  }
  disconnect(e) {
    const t = this.capabilities.supportTerminateDebuggee ? e.terminateDebuggee : void 0,
      n = this.capabilities.supportTerminateDebuggee && this.capabilities.supportSuspendDebuggee ? e.suspendDebuggee : void 0;
    return this.shutdown(void 0, e.restart, t, n);
  }
  async launchOrAttach(e) {
    const t = await this.send(e.request, e, void 0, void 0, !1);
    return t && this.mergeCapabilities(t.body), t;
  }
  terminate(e = !1) {
    return this.capabilities.supportsTerminateRequest ? this.terminated ? this.disconnect({
      terminateDebuggee: !0,
      restart: e
    }) : (this.terminated = !0, this.send("terminate", {
      restart: e
    }, void 0)) : Promise.reject(new Error("terminated not supported"));
  }
  restart(e) {
    return this.capabilities.supportsRestartRequest ? this.send("restart", e) : Promise.reject(new Error("restart not supported"));
  }
  async next(e) {
    this.stoppedSinceLastStep = !1;
    const t = await this.send("next", e);
    return this.stoppedSinceLastStep || this.fireSimulatedContinuedEvent(e.threadId), t;
  }
  async stepIn(e) {
    this.stoppedSinceLastStep = !1;
    const t = await this.send("stepIn", e);
    return this.stoppedSinceLastStep || this.fireSimulatedContinuedEvent(e.threadId), t;
  }
  async stepOut(e) {
    this.stoppedSinceLastStep = !1;
    const t = await this.send("stepOut", e);
    return this.stoppedSinceLastStep || this.fireSimulatedContinuedEvent(e.threadId), t;
  }
  async continue(e) {
    this.stoppedSinceLastStep = !1;
    const t = await this.send("continue", e);
    return t && t.body && t.body.allThreadsContinued !== void 0 && (this.allThreadsContinued = t.body.allThreadsContinued), this.stoppedSinceLastStep || this.fireSimulatedContinuedEvent(e.threadId, this.allThreadsContinued), t;
  }
  pause(e) {
    return this.send("pause", e);
  }
  terminateThreads(e) {
    return this.capabilities.supportsTerminateThreadsRequest ? this.send("terminateThreads", e) : Promise.reject(new Error("terminateThreads not supported"));
  }
  setVariable(e) {
    return this.capabilities.supportsSetVariable ? this.send("setVariable", e) : Promise.reject(new Error("setVariable not supported"));
  }
  setExpression(e) {
    return this.capabilities.supportsSetExpression ? this.send("setExpression", e) : Promise.reject(new Error("setExpression not supported"));
  }
  async restartFrame(e, t) {
    if (this.capabilities.supportsRestartFrame) {
      this.stoppedSinceLastStep = !1;
      const n = await this.send("restartFrame", e);
      return this.stoppedSinceLastStep || this.fireSimulatedContinuedEvent(t), n;
    }
    return Promise.reject(new Error("restartFrame not supported"));
  }
  stepInTargets(e) {
    return this.capabilities.supportsStepInTargetsRequest ? this.send("stepInTargets", e) : Promise.reject(new Error("stepInTargets not supported"));
  }
  completions(e, t) {
    return this.capabilities.supportsCompletionsRequest ? this.send("completions", e, t) : Promise.reject(new Error("completions not supported"));
  }
  setBreakpoints(e) {
    return this.send("setBreakpoints", e);
  }
  setFunctionBreakpoints(e) {
    return this.capabilities.supportsFunctionBreakpoints ? this.send("setFunctionBreakpoints", e) : Promise.reject(new Error("setFunctionBreakpoints not supported"));
  }
  dataBreakpointInfo(e) {
    return this.capabilities.supportsDataBreakpoints ? this.send("dataBreakpointInfo", e) : Promise.reject(new Error("dataBreakpointInfo not supported"));
  }
  setDataBreakpoints(e) {
    return this.capabilities.supportsDataBreakpoints ? this.send("setDataBreakpoints", e) : Promise.reject(new Error("setDataBreakpoints not supported"));
  }
  setExceptionBreakpoints(e) {
    return this.send("setExceptionBreakpoints", e);
  }
  breakpointLocations(e) {
    return this.capabilities.supportsBreakpointLocationsRequest ? this.send("breakpointLocations", e) : Promise.reject(new Error("breakpointLocations is not supported"));
  }
  configurationDone() {
    return this.capabilities.supportsConfigurationDoneRequest ? this.send("configurationDone", null) : Promise.reject(new Error("configurationDone not supported"));
  }
  stackTrace(e, t) {
    return this.send("stackTrace", e, t);
  }
  exceptionInfo(e) {
    return this.capabilities.supportsExceptionInfoRequest ? this.send("exceptionInfo", e) : Promise.reject(new Error("exceptionInfo not supported"));
  }
  scopes(e, t) {
    return this.send("scopes", e, t);
  }
  variables(e, t) {
    return this.send("variables", e, t);
  }
  source(e) {
    return this.send("source", e);
  }
  locations(e) {
    return this.send("locations", e);
  }
  loadedSources(e) {
    return this.capabilities.supportsLoadedSourcesRequest ? this.send("loadedSources", e) : Promise.reject(new Error("loadedSources not supported"));
  }
  threads() {
    return this.send("threads", null);
  }
  evaluate(e) {
    return this.send("evaluate", e);
  }
  async stepBack(e) {
    if (this.capabilities.supportsStepBack) {
      this.stoppedSinceLastStep = !1;
      const t = await this.send("stepBack", e);
      return this.stoppedSinceLastStep || this.fireSimulatedContinuedEvent(e.threadId), t;
    }
    return Promise.reject(new Error("stepBack not supported"));
  }
  async reverseContinue(e) {
    if (this.capabilities.supportsStepBack) {
      this.stoppedSinceLastStep = !1;
      const t = await this.send("reverseContinue", e);
      return this.stoppedSinceLastStep || this.fireSimulatedContinuedEvent(e.threadId), t;
    }
    return Promise.reject(new Error("reverseContinue not supported"));
  }
  gotoTargets(e) {
    return this.capabilities.supportsGotoTargetsRequest ? this.send("gotoTargets", e) : Promise.reject(new Error("gotoTargets is not supported"));
  }
  async goto(e) {
    if (this.capabilities.supportsGotoTargetsRequest) {
      this.stoppedSinceLastStep = !1;
      const t = await this.send("goto", e);
      return this.stoppedSinceLastStep || this.fireSimulatedContinuedEvent(e.threadId), t;
    }
    return Promise.reject(new Error("goto is not supported"));
  }
  async setInstructionBreakpoints(e) {
    return this.capabilities.supportsInstructionBreakpoints ? await this.send("setInstructionBreakpoints", e) : Promise.reject(new Error("setInstructionBreakpoints is not supported"));
  }
  async disassemble(e) {
    return this.capabilities.supportsDisassembleRequest ? await this.send("disassemble", e) : Promise.reject(new Error("disassemble is not supported"));
  }
  async readMemory(e) {
    return this.capabilities.supportsReadMemoryRequest ? await this.send("readMemory", e) : Promise.reject(new Error("readMemory is not supported"));
  }
  async writeMemory(e) {
    return this.capabilities.supportsWriteMemoryRequest ? await this.send("writeMemory", e) : Promise.reject(new Error("writeMemory is not supported"));
  }
  cancel(e) {
    return this.send("cancel", e);
  }
  custom(e, t) {
    return this.send(e, t);
  }
  async shutdown(e, t = !1, n = void 0, i = void 0) {
    if (!this.inShutdown) if (this.inShutdown = !0, this.debugAdapter) try {
      const r = {
        restart: t
      };
      typeof n == "boolean" && (r.terminateDebuggee = n), typeof i == "boolean" && (r.suspendDebuggee = i), await this.send("disconnect", r, void 0, e ? 200 : 2e3);
    } catch {} finally {
      await this.stopAdapter(e);
    } else return this.stopAdapter(e);
  }
  async stopAdapter(e) {
    try {
      if (this.debugAdapter) {
        const t = this.debugAdapter;
        this.debugAdapter = null, await t.stopSession(), this.debugAdapterStopped = !0;
      }
    } finally {
      this.fireAdapterExitEvent(e);
    }
  }
  fireAdapterExitEvent(e) {
    if (!this.firedAdapterExitEvent) {
      this.firedAdapterExitEvent = !0;
      const t = {
        emittedStopped: this.didReceiveStoppedEvent,
        sessionLengthInSeconds: (new Date().getTime() - this.startTime) / 1e3
      };
      e && !this.debugAdapterStopped && (t.error = e), this._onDidExitAdapter.fire(t);
    }
  }
  async dispatchRequest(e) {
    const t = {
        type: "response",
        seq: 0,
        command: e.command,
        request_seq: e.seq,
        success: !0
      },
      n = i => this.debugAdapter && this.debugAdapter.sendResponse(i);
    if (e.command === "launchVSCode") try {
      let i = await this.launchVsCode(e.arguments);
      if (!i.success) {
        const {
          confirmed: r
        } = await this.dialogSerivce.confirm({
          type: _i.Warning,
          message: k(5895, null),
          primaryButton: k(5896, null)
        });
        r ? i = await this.launchVsCode(e.arguments) : (t.success = !1, n(t), await this.shutdown());
      }
      t.body = {
        rendererDebugPort: i.rendererDebugPort
      }, n(t);
    } catch (i) {
      t.success = !1, t.message = i.message, n(t);
    } else if (e.command === "runInTerminal") try {
      const i = await this.dbgr.runInTerminal(e.arguments, this.sessionId),
        r = t;
      r.body = {}, typeof i == "number" && (r.body.shellProcessId = i), n(r);
    } catch (i) {
      t.success = !1, t.message = i.message, n(t);
    } else if (e.command === "startDebugging") try {
      const i = e.arguments,
        r = {
          ...i.configuration,
          request: i.request,
          type: this.dbgr.type,
          name: i.configuration.name || this.name
        };
      (await this.dbgr.startDebugging(r, this.sessionId)) || (t.success = !1, t.message = "Failed to start debugging"), n(t);
    } catch (i) {
      t.success = !1, t.message = i.message, n(t);
    } else t.success = !1, t.message = `unknown request '${e.command}'`, n(t);
  }
  launchVsCode(e) {
    const t = [];
    for (const n of e.args) {
      const i = (n.prefix || "") + (n.path || ""),
        r = /^--(.+)=(.+)$/.exec(i);
      if (r && r.length === 3) {
        const s = r[1];
        let o = r[2];
        (s === "file-uri" || s === "folder-uri") && !xGn(n.path) && (o = xGn(o) ? o : Ae.file(o).toString()), t.push(`--${s}=${o}`);
      } else t.push(i);
    }
    return e.env && t.push(`--extensionEnvironment=${JSON.stringify(e.env)}`), this.extensionHostDebugService.openExtensionDevelopmentHostWindow(t, !!e.debugRenderer);
  }
  send(e, t, n, i, r = !0) {
    return new Promise((s, o) => {
      if (!this.debugAdapter) {
        this.inShutdown ? s(void 0) : o(new Error(k(5897, null, e)));
        return;
      }
      let a;
      const c = this.debugAdapter.sendRequest(e, t, l => {
        a?.dispose(), l.success ? s(l) : o(l);
      }, i);
      n && (a = n.onCancellationRequested(() => {
        a.dispose(), this.capabilities.supportsCancelRequest && this.cancel({
          requestId: c
        });
      }));
    }).then(void 0, s => Promise.reject(this.handleErrorResponse(s, r)));
  }
  handleErrorResponse(e, t) {
    if (e.command === "canceled" && e.message === "canceled") return new Ml();
    const n = e?.body?.error,
      i = e?.message || "",
      r = n ? Rxy(n.format, !1, n.variables) : i,
      s = n?.url;
    if (n && s) {
      const a = n.urlLabel ? n.urlLabel : k(5898, null),
        c = Ae.parse(s),
        l = c.scheme === ft.command ? "debug.moreInfo.command" : "debug.moreInfo";
      return I3t(r, [uh({
        id: l,
        label: a,
        run: () => this.openerService.open(c, {
          allowCommands: !0
        })
      })]);
    }
    t && n && n.format && n.showUser && this.notificationService.error(r);
    const o = new $T(r);
    return o.showUser = n?.showUser, o;
  }
  mergeCapabilities(e) {
    e && (this._capabilities = $3(this._capabilities, e));
  }
  fireSimulatedContinuedEvent(e, t = !1) {
    this._onDidContinued.fire({
      type: "event",
      event: "continued",
      body: {
        threadId: e,
        allThreadsContinued: t
      },
      seq: void 0
    });
  }
};
Uxa = re([C(4, iQn), C(5, zs), C(6, pi), C(7, Mc)], Uxa);