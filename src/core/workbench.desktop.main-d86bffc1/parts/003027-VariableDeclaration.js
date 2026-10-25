var hCk = 1500,
  $xa = class {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A) {
      this.id = e, this._configuration = t, this.root = n, this.model = i, this.debugService = s, this.telemetryService = o, this.hostService = a, this.configurationService = c, this.paneCompositeService = l, this.workspaceContextService = u, this.productService = h, this.notificationService = p, this.uriIdentityService = f, this.instantiationService = v, this.customEndpointTelemetryService = b, this.workbenchEnvironmentService = y, this.logService = w, this.testService = E, this.accessibilityService = A, this.initialized = !1, this.sources = new Map(), this.threads = new Map(), this.threadIds = [], this.cancellationMap = new Map(), this.rawListeners = new We(), this.globalDisposables = new We(), this.stoppedDetails = [], this.statusQueue = this.rawListeners.add(new pCk()), this._onDidChangeState = new be(), this._onDidEndAdapter = new be(), this._onDidLoadedSource = new be(), this._onDidCustomEvent = new be(), this._onDidProgressStart = new be(), this._onDidProgressUpdate = new be(), this._onDidProgressEnd = new be(), this._onDidInvalidMemory = new be(), this._onDidChangeREPLElements = new be(), this._onDidChangeName = new be(), this._options = r || {}, this.parentSession = this._options.parentSession, this.hasSeparateRepl() ? this.repl = new Zek(this.configurationService) : this.repl = this.parentSession.repl;
      const M = this.globalDisposables,
        D = M.add(new on());
      D.value = this.repl.onDidChangeElements(F => this._onDidChangeREPLElements.fire(F)), g && M.add(g.onWillShutdown(() => {
        this.shutdown(), Oo(M);
      })), this.correlatedTestRun = r?.testRun ? x.getResult(r.testRun.runId) : this.parentSession?.correlatedTestRun, this.correlatedTestRun && M.add(this.correlatedTestRun.onComplete(() => this.terminate()));
      const L = this._options.compoundRoot;
      L && M.add(L.onDidSessionStop(() => this.terminate())), this.passFocusScheduler = new sc(() => {
        if (this.debugService.getModel().getSessions().some(F => F.state === 2) || this.getAllThreads().some(F => F.stopped)) if (typeof this.lastContinuedThreadId == "number") {
          const F = this.debugService.getViewModel().focusedThread;
          if (F && F.threadId === this.lastContinuedThreadId && !F.stopped) {
            const H = this.getStoppedDetails()?.threadId,
              B = typeof H == "number" ? this.getThread(H) : void 0;
            this.debugService.focusStackFrame(void 0, B);
          }
        } else {
          const F = this.debugService.getViewModel().focusedSession;
          F && F.getId() === this.getId() && F.state !== 2 && this.debugService.focusStackFrame(void 0);
        }
      }, 800);
      const O = this._options.parentSession;
      O && M.add(O.onDidEndAdapter(() => {
        !this.hasSeparateRepl() && this.raw?.isInShutdown === !1 && (this.repl = this.repl.clone(), D.value = this.repl.onDidChangeElements(F => this._onDidChangeREPLElements.fire(F)), this.parentSession = void 0);
      }));
    }
    getId() {
      return this.id;
    }
    setSubId(e) {
      this._subId = e;
    }
    getMemory(e) {
      return new Wxy(e, this);
    }
    get subId() {
      return this._subId;
    }
    get configuration() {
      return this._configuration.resolved;
    }
    get unresolvedConfiguration() {
      return this._configuration.unresolved;
    }
    get lifecycleManagedByParent() {
      return !!this._options.lifecycleManagedByParent;
    }
    get compact() {
      return !!this._options.compact;
    }
    get saveBeforeRestart() {
      return this._options.saveBeforeRestart ?? !this._options?.parentSession;
    }
    get compoundRoot() {
      return this._options.compoundRoot;
    }
    get suppressDebugStatusbar() {
      return this._options.suppressDebugStatusbar ?? !1;
    }
    get suppressDebugToolbar() {
      return this._options.suppressDebugToolbar ?? !1;
    }
    get suppressDebugView() {
      return this._options.suppressDebugView ?? !1;
    }
    get autoExpandLazyVariables() {
      const e = this.accessibilityService.isScreenReaderOptimized(),
        t = this.configurationService.getValue("debug").autoExpandLazyVariables;
      return t === "auto" && e || t === "on";
    }
    setConfiguration(e) {
      this._configuration = e;
    }
    getLabel() {
      return this.workspaceContextService.getWorkspace().folders.length > 1 && this.root ? `${this.name} (${_D(this.root.uri)})` : this.name;
    }
    setName(e) {
      this._name = e, this._onDidChangeName.fire(e);
    }
    get name() {
      return this._name || this.configuration.name;
    }
    get state() {
      if (!this.initialized) return 1;
      if (!this.raw) return 0;
      const e = this.debugService.getViewModel().focusedThread;
      return e && e.session === this ? e.stopped ? 2 : 3 : this.getAllThreads().some(t => t.stopped) ? 2 : 3;
    }
    get capabilities() {
      return this.raw ? this.raw.capabilities : Object.create(null);
    }
    get onDidChangeState() {
      return this._onDidChangeState.event;
    }
    get onDidEndAdapter() {
      return this._onDidEndAdapter.event;
    }
    get onDidChangeReplElements() {
      return this._onDidChangeREPLElements.event;
    }
    get onDidChangeName() {
      return this._onDidChangeName.event;
    }
    get onDidCustomEvent() {
      return this._onDidCustomEvent.event;
    }
    get onDidLoadedSource() {
      return this._onDidLoadedSource.event;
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
    get onDidInvalidateMemory() {
      return this._onDidInvalidMemory.event;
    }
    async initialize(e) {
      this.raw && (await this.shutdown());
      try {
        const t = await e.createDebugAdapter(this);
        this.raw = this.instantiationService.createInstance(Uxa, t, e, this.id, this.configuration.name), await this.raw.start(), this.registerListeners(), await this.raw.initialize({
          clientID: "vscode",
          clientName: this.productService.nameLong,
          adapterID: this.configuration.type,
          pathFormat: "path",
          linesStartAt1: !0,
          columnsStartAt1: !0,
          supportsVariableType: !0,
          supportsVariablePaging: !0,
          supportsRunInTerminalRequest: !0,
          locale: nw,
          supportsProgressReporting: !0,
          supportsInvalidatedEvent: !0,
          supportsMemoryReferences: !0,
          supportsArgsCanBeInterpretedByShell: !0,
          supportsMemoryEvent: !0,
          supportsStartDebuggingRequest: !0,
          supportsANSIStyling: !0
        }), this.initialized = !0, this._onDidChangeState.fire(), this.rememberedCapabilities = this.raw.capabilities, this.debugService.setExceptionBreakpointsForSession(this, this.raw && this.raw.capabilities.exceptionBreakpointFilters || []), this.debugService.getModel().registerBreakpointModes(this.configuration.type, this.raw.capabilities.breakpointModes || []);
      } catch (t) {
        throw this.initialized = !0, this._onDidChangeState.fire(), await this.shutdown(), t;
      }
    }
    async launchOrAttach(e) {
      if (!this.raw) throw new Error(k(5795, null, "launch or attach"));
      if (this.parentSession && this.parentSession.state === 0) throw Pfe();
      e.__sessionId = this.getId();
      try {
        await this.raw.launchOrAttach(e);
      } catch (t) {
        throw this.shutdown(), t;
      }
    }
    cancelCorrelatedTestRun() {
      this.correlatedTestRun && !this.correlatedTestRun.completedAt && (this.didTerminateTestRun = !0, this.testService.cancelTestRun(this.correlatedTestRun.id));
    }
    async terminate(e = !1) {
      this.raw || this.onDidExitAdapter(), this.cancelAllRequests(), this._options.lifecycleManagedByParent && this.parentSession ? await this.parentSession.terminate(e) : this.correlatedTestRun && !this.correlatedTestRun.completedAt && !this.didTerminateTestRun ? this.cancelCorrelatedTestRun() : this.raw && (this.raw.capabilities.supportsTerminateRequest && this._configuration.resolved.request === "launch" ? await this.raw.terminate(e) : await this.raw.disconnect({
        restart: e,
        terminateDebuggee: !0
      })), e || this._options.compoundRoot?.sessionStopped();
    }
    async disconnect(e = !1, t = !1) {
      this.raw || this.onDidExitAdapter(), this.cancelAllRequests(), this._options.lifecycleManagedByParent && this.parentSession ? await this.parentSession.disconnect(e, t) : this.raw && (await this.raw.disconnect({
        restart: e,
        terminateDebuggee: !1,
        suspendDebuggee: t
      })), e || this._options.compoundRoot?.sessionStopped();
    }
    async restart() {
      if (!this.raw) throw new Error(k(5796, null, "restart"));
      this.cancelAllRequests(), this._options.lifecycleManagedByParent && this.parentSession ? await this.parentSession.restart() : await this.raw.restart({
        arguments: this.configuration
      });
    }
    async sendBreakpoints(e, t, n) {
      if (!this.raw) throw new Error(k(5797, null, "breakpoints"));
      if (!this.raw.readyForBreakpoints) return Promise.resolve(void 0);
      const i = this.getRawSource(e);
      t.length && !i.adapterData && (i.adapterData = t[0].adapterData), i.path && (i.path = Aq(i.path));
      const r = await this.raw.setBreakpoints({
        source: i,
        lines: t.map(s => s.sessionAgnosticData.lineNumber),
        breakpoints: t.map(s => s.toDAP()),
        sourceModified: n
      });
      if (r?.body) {
        const s = new Map();
        for (let o = 0; o < t.length; o++) s.set(t[o].getId(), r.body.breakpoints[o]);
        this.model.setBreakpointSessionData(this.getId(), this.capabilities, s);
      }
    }
    async sendFunctionBreakpoints(e) {
      if (!this.raw) throw new Error(k(5798, null, "function breakpoints"));
      if (this.raw.readyForBreakpoints) {
        const t = await this.raw.setFunctionBreakpoints({
          breakpoints: e.map(n => n.toDAP())
        });
        if (t?.body) {
          const n = new Map();
          for (let i = 0; i < e.length; i++) n.set(e[i].getId(), t.body.breakpoints[i]);
          this.model.setBreakpointSessionData(this.getId(), this.capabilities, n);
        }
      }
    }
    async sendExceptionBreakpoints(e) {
      if (!this.raw) throw new Error(k(5799, null, "exception breakpoints"));
      if (this.raw.readyForBreakpoints) {
        const t = this.capabilities.supportsExceptionFilterOptions ? {
            filters: [],
            filterOptions: e.map(i => i.condition ? {
              filterId: i.filter,
              condition: i.condition
            } : {
              filterId: i.filter
            })
          } : {
            filters: e.map(i => i.filter)
          },
          n = await this.raw.setExceptionBreakpoints(t);
        if (n?.body && n.body.breakpoints) {
          const i = new Map();
          for (let r = 0; r < e.length; r++) i.set(e[r].getId(), n.body.breakpoints[r]);
          this.model.setBreakpointSessionData(this.getId(), this.capabilities, i);
        }
      }
    }
    dataBytesBreakpointInfo(e, t) {
      if (this.raw?.capabilities.supportsDataBreakpointBytes === !1) throw new Error(k(5800, null));
      return this._dataBreakpointInfo({
        name: e,
        bytes: t,
        asAddress: !0
      });
    }
    dataBreakpointInfo(e, t) {
      return this._dataBreakpointInfo({
        name: e,
        variablesReference: t
      });
    }
    async _dataBreakpointInfo(e) {
      if (!this.raw) throw new Error(k(5801, null, "data breakpoints info"));
      if (!this.raw.readyForBreakpoints) throw new Error(k(5802, null));
      return (await this.raw.dataBreakpointInfo(e))?.body;
    }
    async sendDataBreakpoints(e) {
      if (!this.raw) throw new Error(k(5803, null, "data breakpoints"));
      if (this.raw.readyForBreakpoints) {
        const t = await Promise.all(e.map(async i => {
            try {
              return {
                dap: await i.toDAP(this),
                bp: i
              };
            } catch (r) {
              return {
                bp: i,
                message: r.message
              };
            }
          })),
          n = await this.raw.setDataBreakpoints({
            breakpoints: t.map(i => i.dap).filter(Pl)
          });
        if (n?.body) {
          const i = new Map();
          let r = 0;
          for (const s of t) s.dap ? r < n.body.breakpoints.length && i.set(s.bp.getId(), n.body.breakpoints[r++]) : i.set(s.bp.getId(), s.message);
          this.model.setBreakpointSessionData(this.getId(), this.capabilities, i);
        }
      }
    }
    async sendInstructionBreakpoints(e) {
      if (!this.raw) throw new Error(k(5804, null, "instruction breakpoints"));
      if (this.raw.readyForBreakpoints) {
        const t = await this.raw.setInstructionBreakpoints({
          breakpoints: e.map(n => n.toDAP())
        });
        if (t?.body) {
          const n = new Map();
          for (let i = 0; i < e.length; i++) n.set(e[i].getId(), t.body.breakpoints[i]);
          this.model.setBreakpointSessionData(this.getId(), this.capabilities, n);
        }
      }
    }
    async breakpointsLocations(e, t) {
      if (!this.raw) throw new Error(k(5805, null, "breakpoints locations"));
      const n = this.getRawSource(e),
        i = await this.raw.breakpointLocations({
          source: n,
          line: t
        });
      if (!i || !i.body || !i.body.breakpoints) return [];
      const r = i.body.breakpoints.map(s => ({
        lineNumber: s.line,
        column: s.column || 1
      }));
      return eg(r, s => `${s.lineNumber}:${s.column}`);
    }
    getDebugProtocolBreakpoint(e) {
      return this.model.getDebugProtocolBreakpoint(e, this.getId());
    }
    customRequest(e, t) {
      if (!this.raw) throw new Error(k(5806, null, e));
      return this.raw.custom(e, t);
    }
    stackTrace(e, t, n, i) {
      if (!this.raw) throw new Error(k(5807, null, "stackTrace"));
      const r = this.getNewCancellationToken(e, i);
      return this.raw.stackTrace({
        threadId: e,
        startFrame: t,
        levels: n
      }, r);
    }
    async exceptionInfo(e) {
      if (!this.raw) throw new Error(k(5808, null, "exceptionInfo"));
      const t = await this.raw.exceptionInfo({
        threadId: e
      });
      if (t) return {
        id: t.body.exceptionId,
        description: t.body.description,
        breakMode: t.body.breakMode,
        details: t.body.details
      };
    }
    scopes(e, t) {
      if (!this.raw) throw new Error(k(5809, null, "scopes"));
      const n = this.getNewCancellationToken(t);
      return this.raw.scopes({
        frameId: e
      }, n);
    }
    variables(e, t, n, i, r) {
      if (!this.raw) throw new Error(k(5810, null, "variables"));
      const s = t ? this.getNewCancellationToken(t) : void 0;
      return this.raw.variables({
        variablesReference: e,
        filter: n,
        start: i,
        count: r
      }, s);
    }
    evaluate(e, t, n, i) {
      if (!this.raw) throw new Error(k(5811, null, "evaluate"));
      return this.raw.evaluate({
        expression: e,
        frameId: t,
        context: n,
        line: i?.line,
        column: i?.column,
        source: i?.source
      });
    }
    async restartFrame(e, t) {
      if (await this.waitForTriggeredBreakpoints(), !this.raw) throw new Error(k(5812, null, "restartFrame"));
      await this.raw.restartFrame({
        frameId: e
      }, t);
    }
    setLastSteppingGranularity(e, t) {
      const n = this.getThread(e);
      n && (n.lastSteppingGranularity = t);
    }
    async next(e, t) {
      if (await this.waitForTriggeredBreakpoints(), !this.raw) throw new Error(k(5813, null, "next"));
      this.setLastSteppingGranularity(e, t), await this.raw.next({
        threadId: e,
        granularity: t
      });
    }
    async stepIn(e, t, n) {
      if (await this.waitForTriggeredBreakpoints(), !this.raw) throw new Error(k(5814, null, "stepIn"));
      this.setLastSteppingGranularity(e, n), await this.raw.stepIn({
        threadId: e,
        targetId: t,
        granularity: n
      });
    }
    async stepOut(e, t) {
      if (await this.waitForTriggeredBreakpoints(), !this.raw) throw new Error(k(5815, null, "stepOut"));
      this.setLastSteppingGranularity(e, t), await this.raw.stepOut({
        threadId: e,
        granularity: t
      });
    }
    async stepBack(e, t) {
      if (await this.waitForTriggeredBreakpoints(), !this.raw) throw new Error(k(5816, null, "stepBack"));
      this.setLastSteppingGranularity(e, t), await this.raw.stepBack({
        threadId: e,
        granularity: t
      });
    }
    async continue(e) {
      if (await this.waitForTriggeredBreakpoints(), !this.raw) throw new Error(k(5817, null, "continue"));
      await this.raw.continue({
        threadId: e
      });
    }
    async reverseContinue(e) {
      if (await this.waitForTriggeredBreakpoints(), !this.raw) throw new Error(k(5818, null, "reverse continue"));
      await this.raw.reverseContinue({
        threadId: e
      });
    }
    async pause(e) {
      if (!this.raw) throw new Error(k(5819, null, "pause"));
      await this.raw.pause({
        threadId: e
      });
    }
    async terminateThreads(e) {
      if (!this.raw) throw new Error(k(5820, null, "terminateThreads"));
      await this.raw.terminateThreads({
        threadIds: e
      });
    }
    setVariable(e, t, n) {
      if (!this.raw) throw new Error(k(5821, null, "setVariable"));
      return this.raw.setVariable({
        variablesReference: e,
        name: t,
        value: n
      });
    }
    setExpression(e, t, n) {
      if (!this.raw) throw new Error(k(5822, null, "setExpression"));
      return this.raw.setExpression({
        expression: t,
        value: n,
        frameId: e
      });
    }
    gotoTargets(e, t, n) {
      if (!this.raw) throw new Error(k(5823, null, "gotoTargets"));
      return this.raw.gotoTargets({
        source: e,
        line: t,
        column: n
      });
    }
    goto(e, t) {
      if (!this.raw) throw new Error(k(5824, null, "goto"));
      return this.raw.goto({
        threadId: e,
        targetId: t
      });
    }
    loadSource(e) {
      if (!this.raw) return Promise.reject(new Error(k(5825, null, "loadSource")));
      const t = this.getSourceForUri(e);
      let n;
      if (t) n = t.raw;else {
        const i = AGn.getEncodedDebugData(e);
        n = {
          path: i.path,
          sourceReference: i.sourceReference
        };
      }
      return this.raw.source({
        sourceReference: n.sourceReference || 0,
        source: n
      });
    }
    async getLoadedSources() {
      if (!this.raw) return Promise.reject(new Error(k(5826, null, "getLoadedSources")));
      const e = await this.raw.loadedSources({});
      return e?.body && e.body.sources ? e.body.sources.map(t => this.getSource(t)) : [];
    }
    async completions(e, t, n, i, r) {
      if (!this.raw) return Promise.reject(new Error(k(5827, null, "completions")));
      const s = this.getNewCancellationToken(t, r);
      return this.raw.completions({
        frameId: e,
        text: n,
        column: i.column,
        line: i.lineNumber
      }, s);
    }
    async stepInTargets(e) {
      return this.raw ? (await this.raw.stepInTargets({
        frameId: e
      }))?.body.targets : Promise.reject(new Error(k(5828, null, "stepInTargets")));
    }
    async cancel(e) {
      return this.raw ? this.raw.cancel({
        progressId: e
      }) : Promise.reject(new Error(k(5829, null, "cancel")));
    }
    async disassemble(e, t, n, i) {
      return this.raw ? (await this.raw.disassemble({
        memoryReference: e,
        offset: t,
        instructionOffset: n,
        instructionCount: i,
        resolveSymbols: !0
      }))?.body?.instructions : Promise.reject(new Error(k(5830, null, "disassemble")));
    }
    readMemory(e, t, n) {
      return this.raw ? this.raw.readMemory({
        count: n,
        memoryReference: e,
        offset: t
      }) : Promise.reject(new Error(k(5831, null, "readMemory")));
    }
    writeMemory(e, t, n, i) {
      return this.raw ? this.raw.writeMemory({
        memoryReference: e,
        offset: t,
        allowPartial: i,
        data: n
      }) : Promise.reject(new Error(k(5832, null, "disassemble")));
    }
    async resolveLocationReference(e) {
      if (!this.raw) throw new Error(k(5833, null, "locations"));
      const t = await this.raw.locations({
        locationReference: e
      });
      if (!t?.body) throw new Error(k(5834, null, "locations"));
      const n = this.getSource(t.body.source);
      return {
        column: 1,
        ...t.body,
        source: n
      };
    }
    getThread(e) {
      return this.threads.get(e);
    }
    getAllThreads() {
      const e = [];
      return this.threadIds.forEach(t => {
        const n = this.threads.get(t);
        n && e.push(n);
      }), e;
    }
    clearThreads(e, t = void 0) {
      if (t != null) {
        const n = this.threads.get(t);
        n && (n.clearCallStack(), n.stoppedDetails = void 0, n.stopped = !1, e && this.threads.delete(t));
      } else this.threads.forEach(n => {
        n.clearCallStack(), n.stoppedDetails = void 0, n.stopped = !1;
      }), e && (this.threads.clear(), this.threadIds = [], Fot.allValues.clear());
    }
    getStoppedDetails() {
      return this.stoppedDetails.length >= 1 ? this.stoppedDetails[0] : void 0;
    }
    rawUpdate(e) {
      this.threadIds = [], e.threads.forEach(n => {
        if (this.threadIds.push(n.id), !this.threads.has(n.id)) this.threads.set(n.id, new _We(this, n.name, n.id));else if (n.name) {
          const i = this.threads.get(n.id);
          i && (i.name = n.name);
        }
      }), this.threads.forEach(n => {
        this.threadIds.indexOf(n.threadId) === -1 && this.threads.delete(n.threadId);
      });
      const t = e.stoppedDetails;
      if (t) if (t.allThreadsStopped) this.threads.forEach(n => {
        n.stoppedDetails = n.threadId === t.threadId ? t : {
          reason: n.stoppedDetails?.reason
        }, n.stopped = !0, n.clearCallStack();
      });else {
        const n = typeof t.threadId == "number" ? this.threads.get(t.threadId) : void 0;
        n && (n.stoppedDetails = t, n.clearCallStack(), n.stopped = !0);
      }
    }
    waitForTriggeredBreakpoints() {
      if (this._waitToResume) return op(this._waitToResume, hCk);
    }
    async fetchThreads(e) {
      if (this.raw) {
        const t = await this.raw.threads();
        t?.body && t.body.threads && this.model.rawUpdate({
          sessionId: this.getId(),
          threads: t.body.threads,
          stoppedDetails: e
        });
      }
    }
    initializeForTest(e) {
      this.raw = e, this.registerListeners();
    }
    registerListeners() {
      if (!this.raw) return;
      this.rawListeners.add(this.raw.onDidInitialize(async () => {
        _x(this.configuration.noDebug ? k(5835, null) : k(5836, null));
        const n = async () => {
          if (this.raw && this.raw.capabilities.supportsConfigurationDoneRequest) try {
            await this.raw.configurationDone();
          } catch (i) {
            this.notificationService.error(i), this.raw?.disconnect({});
          }
        };
        try {
          await this.debugService.sendAllBreakpoints(this);
        } finally {
          await n(), await this.fetchThreads();
        }
      }));
      const e = this.statusQueue;
      this.rawListeners.add(this.raw.onDidStop(n => this.handleStop(n.body))), this.rawListeners.add(this.raw.onDidThread(n => {
        if (e.cancel([n.body.threadId]), n.body.reason === "started") this.fetchThreadsScheduler || (this.fetchThreadsScheduler = new sc(() => {
          this.fetchThreads();
        }, 100), this.rawListeners.add(this.fetchThreadsScheduler)), this.fetchThreadsScheduler.isScheduled() || this.fetchThreadsScheduler.schedule();else if (n.body.reason === "exited") {
          this.model.clearThreads(this.getId(), !0, n.body.threadId);
          const i = this.debugService.getViewModel(),
            r = i.focusedThread;
          this.passFocusScheduler.cancel(), r && n.body.threadId === r.threadId && this.debugService.focusStackFrame(void 0, void 0, i.focusedSession, {
            explicit: !1
          });
        }
      })), this.rawListeners.add(this.raw.onDidTerminateDebugee(async n => {
        _x(k(5837, null)), n.body && n.body.restart ? await this.debugService.restartSession(this, n.body.restart) : this.raw && (await this.raw.disconnect({
          terminateDebuggee: !1
        }));
      })), this.rawListeners.add(this.raw.onDidContinued(n => {
        const i = n.body.allThreadsContinued !== !1;
        e.cancel(i ? void 0 : [n.body.threadId]);
        const r = i ? void 0 : n.body.threadId;
        if (typeof r == "number") {
          this.stoppedDetails = this.stoppedDetails.filter(o => o.threadId !== r);
          const s = this.cancellationMap.get(r);
          this.cancellationMap.delete(r), s?.forEach(o => o.dispose(!0));
        } else this.stoppedDetails = [], this.cancelAllRequests();
        this.lastContinuedThreadId = r, this.passFocusScheduler.schedule(), this.model.clearThreads(this.getId(), !1, r), this._onDidChangeState.fire();
      }));
      const t = new qre();
      this.rawListeners.add(this.raw.onDidOutput(async n => {
        const i = n.body.category === "stderr" ? Ws.Error : n.body.category === "console" ? Ws.Warning : Ws.Info;
        if (n.body.variablesReference) {
          const r = n.body.source && n.body.line ? {
              lineNumber: n.body.line,
              column: n.body.column ? n.body.column : 1,
              source: this.getSource(n.body.source)
            } : void 0,
            o = new Fot(this, void 0, n.body.variablesReference, zn()).getChildren();
          t.queue(async () => {
            const a = await o;
            if (a.length === 1) {
              this.appendToRepl({
                output: n.body.output,
                expression: a[0],
                sev: i,
                source: r
              }, n.body.category === "important");
              return;
            }
            a.forEach(c => {
              c.name = null, this.appendToRepl({
                output: "",
                expression: c,
                sev: i,
                source: r
              }, n.body.category === "important");
            });
          });
          return;
        }
        t.queue(async () => {
          if (!n.body || !this.raw) return;
          if (n.body.category === "telemetry") {
            const s = this.raw.dbgr.getCustomTelemetryEndpoint();
            if (s && this.telemetryService.telemetryLevel !== 0) {
              let o = n.body.data;
              !s.sendErrorTelemetry && n.body.data && (o = Mxy(n.body.data)), this.customEndpointTelemetryService.publicLog(s, n.body.output, o);
            }
            return;
          }
          const r = n.body.source && n.body.line ? {
            lineNumber: n.body.line,
            column: n.body.column ? n.body.column : 1,
            source: this.getSource(n.body.source)
          } : void 0;
          if (n.body.group === "start" || n.body.group === "startCollapsed") {
            const s = n.body.group === "start";
            this.repl.startGroup(this, n.body.output || "", s, r);
            return;
          }
          n.body.group === "end" && (this.repl.endGroup(), !n.body.output) || typeof n.body.output == "string" && this.appendToRepl({
            output: n.body.output,
            sev: i,
            source: r
          }, n.body.category === "important");
        });
      })), this.rawListeners.add(this.raw.onDidBreakpoint(n => {
        const i = n.body && n.body.breakpoint ? n.body.breakpoint.id : void 0,
          r = this.model.getBreakpoints().find(c => c.getIdFromAdapter(this.getId()) === i),
          s = this.model.getFunctionBreakpoints().find(c => c.getIdFromAdapter(this.getId()) === i),
          o = this.model.getDataBreakpoints().find(c => c.getIdFromAdapter(this.getId()) === i),
          a = this.model.getExceptionBreakpoints().find(c => c.getIdFromAdapter(this.getId()) === i);
        if (n.body.reason === "new" && n.body.breakpoint.source && n.body.breakpoint.line) {
          const c = this.getSource(n.body.breakpoint.source),
            l = this.model.addBreakpoints(c.uri, [{
              column: n.body.breakpoint.column,
              enabled: !0,
              lineNumber: n.body.breakpoint.line
            }], !1);
          if (l.length === 1) {
            const u = new Map([[l[0].getId(), n.body.breakpoint]]);
            this.model.setBreakpointSessionData(this.getId(), this.capabilities, u);
          }
        }
        if (n.body.reason === "removed" && (r && this.model.removeBreakpoints([r]), s && this.model.removeFunctionBreakpoints(s.getId()), o && this.model.removeDataBreakpoints(o.getId())), n.body.reason === "changed") {
          if (r) {
            r.column || (n.body.breakpoint.column = void 0);
            const c = new Map([[r.getId(), n.body.breakpoint]]);
            this.model.setBreakpointSessionData(this.getId(), this.capabilities, c);
          }
          if (s) {
            const c = new Map([[s.getId(), n.body.breakpoint]]);
            this.model.setBreakpointSessionData(this.getId(), this.capabilities, c);
          }
          if (o) {
            const c = new Map([[o.getId(), n.body.breakpoint]]);
            this.model.setBreakpointSessionData(this.getId(), this.capabilities, c);
          }
          if (a) {
            const c = new Map([[a.getId(), n.body.breakpoint]]);
            this.model.setBreakpointSessionData(this.getId(), this.capabilities, c);
          }
        }
      })), this.rawListeners.add(this.raw.onDidLoadedSource(n => {
        this._onDidLoadedSource.fire({
          reason: n.body.reason,
          source: this.getSource(n.body.source)
        });
      })), this.rawListeners.add(this.raw.onDidCustomEvent(n => {
        this._onDidCustomEvent.fire(n);
      })), this.rawListeners.add(this.raw.onDidProgressStart(n => {
        this._onDidProgressStart.fire(n);
      })), this.rawListeners.add(this.raw.onDidProgressUpdate(n => {
        this._onDidProgressUpdate.fire(n);
      })), this.rawListeners.add(this.raw.onDidProgressEnd(n => {
        this._onDidProgressEnd.fire(n);
      })), this.rawListeners.add(this.raw.onDidInvalidateMemory(n => {
        this._onDidInvalidMemory.fire(n);
      })), this.rawListeners.add(this.raw.onDidInvalidated(async n => {
        const i = n.body.areas || ["all"];
        if (i.includes("threads") || i.includes("stacks") || i.includes("all")) {
          this.cancelAllRequests(), this.model.clearThreads(this.getId(), !0);
          const s = this.stoppedDetails;
          this.stoppedDetails.length = 1, await Promise.all(s.map(o => this.handleStop(o)));
        }
        const r = this.debugService.getViewModel();
        r.focusedSession === this && r.updateViews();
      })), this.rawListeners.add(this.raw.onDidExitAdapter(n => this.onDidExitAdapter(n)));
    }
    async handleStop(e) {
      this.passFocusScheduler.cancel(), this.stoppedDetails.push(e), e.hitBreakpointIds && (this._waitToResume = this.enableDependentBreakpoints(e.hitBreakpointIds)), this.statusQueue.run(this.fetchThreads(e).then(() => e.threadId === void 0 ? this.threadIds : [e.threadId]), async (t, n) => {
        const i = e.threadId === void 0 && this.threadIds.length > 10,
          r = this.debugService.getViewModel().focusedThread,
          s = r !== void 0 && r.session === this && !this.threads.has(r.threadId);
        s && this.debugService.focusStackFrame(void 0, void 0);
        const o = typeof t == "number" ? this.getThread(t) : void 0;
        if (o) {
          const a = this.model.refreshTopOfCallstack(o, !i),
            c = async () => {
              if (!this.debugService.getIsRecording() && (s || !e.preserveFocusHint && o.getCallStack().length)) {
                const u = this.debugService.getViewModel().focusedStackFrame;
                if (!u || u.thread.session === this) {
                  const h = !this.configurationService.getValue("debug").focusEditorOnBreak;
                  await this.debugService.focusStackFrame(void 0, o, void 0, {
                    preserveFocus: h
                  });
                }
                o.stoppedDetails && !n.isCancellationRequested && (o.stoppedDetails.reason === "breakpoint" && this.configurationService.getValue("debug").openDebug === "openOnDebugBreak" && !this.suppressDebugView && (await this.paneCompositeService.openPaneComposite(PH, 0)), this.configurationService.getValue("debug").focusWindowOnBreak && !this.workbenchEnvironmentService.extensionTestsLocationURI && (ua().document.hasFocus() || (await this.hostService.focus(rn, {
                  force: !0
                }))));
              }
            };
          if (await a.topCallStack, e.hitBreakpointIds || (this._waitToResume = this.enableDependentBreakpoints(o)), n.isCancellationRequested || (c(), await a.wholeCallStack, n.isCancellationRequested)) return;
          const l = this.debugService.getViewModel().focusedStackFrame;
          (!l || FJt(l)) && c();
        }
        this._onDidChangeState.fire();
      });
    }
    async enableDependentBreakpoints(e) {
      let t;
      if (Array.isArray(e)) t = this.model.getBreakpoints().filter(r => e.includes(r.getIdFromAdapter(this.id)));else {
        const r = e.getTopStackFrame();
        if (r === void 0 || e.stoppedDetails && e.stoppedDetails.reason !== "breakpoint") return;
        t = this.getBreakpointsAtPosition(r.source.uri, r.range.startLineNumber, r.range.endLineNumber, r.range.startColumn, r.range.endColumn);
      }
      const n = new Set();
      this.model.getBreakpoints({
        triggeredOnly: !0,
        enabledOnly: !0
      }).forEach(r => {
        t.forEach(s => {
          r.enabled && r.triggeredBy === s.getId() && (r.setSessionDidTrigger(this.getId()), n.add(r.uri.toString()));
        });
      });
      const i = [];
      return n.forEach(r => i.push(this.debugService.sendBreakpoints(Ae.parse(r), void 0, this))), Promise.all(i);
    }
    getBreakpointsAtPosition(e, t, n, i, r) {
      return this.model.getBreakpoints({
        uri: e
      }).filter(s => !(s.lineNumber < t || s.lineNumber > n || s.column && (s.column < i || s.column > r)));
    }
    onDidExitAdapter(e) {
      this.initialized = !0, this.model.setBreakpointSessionData(this.getId(), this.capabilities, void 0), this.shutdown(), this._onDidEndAdapter.fire(e);
    }
    shutdown() {
      this.rawListeners.clear(), this.raw && (this.raw.disconnect({}), this.raw.dispose(), this.raw = void 0), this.fetchThreadsScheduler?.dispose(), this.fetchThreadsScheduler = void 0, this.passFocusScheduler.cancel(), this.passFocusScheduler.dispose(), this.model.clearThreads(this.getId(), !0), this.sources.clear(), this.threads.clear(), this.threadIds = [], this.stoppedDetails = [], this._onDidChangeState.fire();
    }
    dispose() {
      this.cancelAllRequests(), this.rawListeners.dispose(), this.globalDisposables.dispose(), this._waitToResume = void 0;
    }
    getSourceForUri(e) {
      return this.sources.get(this.uriIdentityService.asCanonicalUri(e).toString());
    }
    getSource(e) {
      let t = new AGn(e, this.getId(), this.uriIdentityService, this.logService);
      const n = t.uri.toString(),
        i = this.sources.get(n);
      return i ? (t = i, t.raw = $3(t.raw, e), t.raw && e && (t.raw.presentationHint = e.presentationHint)) : this.sources.set(n, t), t;
    }
    getRawSource(e) {
      const t = this.getSourceForUri(e);
      if (t) return t.raw;
      {
        const n = AGn.getEncodedDebugData(e);
        return {
          name: n.name,
          path: n.path,
          sourceReference: n.sourceReference
        };
      }
    }
    getNewCancellationToken(e, t) {
      const n = new So(t),
        i = this.cancellationMap.get(e) || [];
      return i.push(n), this.cancellationMap.set(e, i), n.token;
    }
    cancelAllRequests() {
      this.cancellationMap.forEach(e => e.forEach(t => t.dispose(!0))), this.cancellationMap.clear();
    }
    getReplElements() {
      return this.repl.getReplElements();
    }
    hasSeparateRepl() {
      return !this.parentSession || this._options.repl !== "mergeWithParent";
    }
    removeReplExpressions() {
      this.repl.removeReplExpressions();
    }
    async addReplExpression(e, t) {
      await this.repl.addReplExpression(this, e, t), this.debugService.getViewModel().updateViews();
    }
    appendToRepl(e, t) {
      this.repl.appendToRepl(this, e), t && this.notificationService.notify({
        message: e.output.toString(),
        severity: e.sev,
        source: this.name
      });
    }
  };