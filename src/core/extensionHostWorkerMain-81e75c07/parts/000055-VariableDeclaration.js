var IExtHostDebugService = createDecorator("IExtHostDebugService"),
  ExtHostDebugServiceBase = class extends Disposable {
    constructor(e, a, n, t, s, r, o, i) {
      super(), this._workspaceService = a, this._extensionService = n, this._configurationService = t, this._editorTabs = s, this._variableResolver = r, this._commands = o, this._testing = i, this._debugSessions = new Map(), this._debugVisualizationTreeItemIdsCounter = 0, this._debugVisualizationProviders = new Map(), this._debugVisualizationTrees = new Map(), this._debugVisualizationTreeItemIds = new WeakMap(), this._debugVisualizationElements = this._register(new DisposableMap()), this._visualizers = new Map(), this._visualizerIdCounter = 0, this._configProviderHandleCounter = 0, this._configProviders = [], this._adapterFactoryHandleCounter = 0, this._adapterFactories = [], this._trackerFactoryHandleCounter = 0, this._trackerFactories = [], this._debugAdapters = new Map(), this._debugAdaptersTrackers = new Map(), this._onDidStartDebugSession = this._register(new Emitter()), this._onDidTerminateDebugSession = this._register(new Emitter()), this._onDidChangeActiveDebugSession = this._register(new Emitter()), this._onDidReceiveDebugSessionCustomEvent = this._register(new Emitter()), this._debugServiceProxy = e.getProxy(MainContext.MainThreadDebugService), this._onDidChangeBreakpoints = this._register(new Emitter()), this._onDidChangeActiveStackItem = this._register(new Emitter()), this._activeDebugConsole = new ExtHostDebugConsole(this._debugServiceProxy), this._breakpoints = new Map(), this._extensionService.getExtensionRegistry().then(l => {
        this._register(l.onDidChange(m => {
          this.registerAllDebugTypes(l);
        })), this.registerAllDebugTypes(l);
      });
    }
    get onDidStartDebugSession() {
      return this._onDidStartDebugSession.event;
    }
    get onDidTerminateDebugSession() {
      return this._onDidTerminateDebugSession.event;
    }
    get onDidChangeActiveDebugSession() {
      return this._onDidChangeActiveDebugSession.event;
    }
    get activeDebugSession() {
      return this._activeDebugSession?.api;
    }
    get onDidReceiveDebugSessionCustomEvent() {
      return this._onDidReceiveDebugSessionCustomEvent.event;
    }
    get activeDebugConsole() {
      return this._activeDebugConsole.value;
    }
    async $getVisualizerTreeItem(e, a) {
      const n = this.hydrateVisualizationContext(a);
      if (!n) return;
      const t = await this._debugVisualizationTrees.get(e)?.getTreeItem?.(n);
      return t && this._debugSessions.has(n.session.id) ? this.convertVisualizerTreeItem(e, t, [n.session.id]) : void 0;
    }
    registerDebugVisualizationTree(e, a, n) {
      const t = ExtensionIdentifier.toKey(e.identifier),
        s = this.extensionVisKey(t, a);
      if (this._debugVisualizationProviders.has(s)) throw new Error(`A debug visualization provider with id '${a}' is already registered`);
      return this._debugVisualizationTrees.set(s, n), this._debugServiceProxy.$registerDebugVisualizerTree(s, !!n.editItem), toDisposable(() => {
        this._debugServiceProxy.$unregisterDebugVisualizerTree(s), this._debugVisualizationTrees.delete(s);
      });
    }
    async $getVisualizerTreeItemChildren(e, a) {
      const n = this._debugVisualizationElements.get(a);
      if (!n) return [];
      const t = await this._debugVisualizationTrees.get(e)?.getChildren?.(n.item);
      return this._debugVisualizationElements.has(a) ? t?.map(s => this.convertVisualizerTreeItem(e, s, n.sessionIds)) || [] : [];
    }
    async $editVisualizerTreeItem(e, a) {
      const n = this._debugVisualizationElements.get(e);
      if (!n) return;
      const t = await this._debugVisualizationTrees.get(n.provider)?.editItem?.(n.item, a);
      if (this._debugVisualizationElements.has(e)) return this.convertVisualizerTreeItem(n.provider, t || n.item, n.sessionIds);
    }
    $disposeVisualizedTree(e) {
      const a = this._debugVisualizationElements.get(e);
      if (!a) return;
      const n = [a.children];
      for (const t of n) if (t) for (const s of t) n.push(this._debugVisualizationElements.get(s)?.children), this._debugVisualizationElements.deleteAndDispose(s);
    }
    convertVisualizerTreeItem(e, a, n) {
      let t = this._debugVisualizationTreeItemIds.get(a);
      t === void 0 && (t = this._debugVisualizationTreeItemIdsCounter++, this._debugVisualizationTreeItemIds.set(a, t), this._debugVisualizationElements.set(t, {
        provider: e,
        item: a,
        sessionIds: new Set(),
        dispose: () => this._debugVisualizationTreeItemIds.delete(a)
      }));
      const s = this._debugVisualizationElements.get(t);
      for (const r of n) s.sessionIds.add(r);
      return DebugTreeItem.from(a, t);
    }
    asDebugSourceUri(e, a) {
      const n = e;
      if (typeof n.sourceReference == "number" && n.sourceReference > 0) {
        let t = `debug:${encodeURIComponent(n.path || "")}`,
          s = "?";
        return a && (t += `${s}session=${encodeURIComponent(a.id)}`, s = "&"), t += `${s}ref=${n.sourceReference}`, URI.parse(t);
      } else {
        if (n.path) return URI.file(n.path);
        throw new Error("cannot create uri from DAP 'source' object; properties 'path' and 'sourceReference' are both missing.");
      }
    }
    registerAllDebugTypes(e) {
      const a = [];
      for (const n of e.getAllExtensionDescriptions()) if (n.contributes) {
        const t = n.contributes.debuggers;
        if (t && t.length > 0) for (const s of t) isDebuggerMainContribution(s) && a.push(s.type);
      }
      this._debugServiceProxy.$registerDebugTypes(a);
    }
    get activeStackItem() {
      return this._activeStackItem;
    }
    get onDidChangeActiveStackItem() {
      return this._onDidChangeActiveStackItem.event;
    }
    get onDidChangeBreakpoints() {
      return this._onDidChangeBreakpoints.event;
    }
    get breakpoints() {
      const e = [];
      return this._breakpoints.forEach(a => e.push(a)), e;
    }
    async $resolveDebugVisualizer(e, a) {
      const n = this._visualizers.get(e);
      if (!n) throw new Error(`No debug visualizer found with id '${e}'`);
      let {
        v: t,
        provider: s,
        extensionId: r
      } = n;
      if (t.visualization || (t = (await s.resolveDebugVisualization?.(t, a)) || t, n.v = t), !t.visualization) throw new Error(`No visualization returned from resolveDebugVisualization in '${s}'`);
      return this.serializeVisualization(r, t.visualization);
    }
    async $executeDebugVisualizerCommand(e) {
      const a = this._visualizers.get(e);
      if (!a) throw new Error(`No debug visualizer found with id '${e}'`);
      const n = a.v.visualization;
      n && "command" in n && this._commands.executeCommand(n.command, ...(n.arguments || []));
    }
    hydrateVisualizationContext(e) {
      const a = this._debugSessions.get(e.sessionId);
      return a && {
        session: a.api,
        variable: e.variable,
        containerId: e.containerId,
        frameId: e.frameId,
        threadId: e.threadId
      };
    }
    async $provideDebugVisualizers(e, a, n, t) {
      const s = this.hydrateVisualizationContext(n),
        r = this.extensionVisKey(e, a),
        o = this._debugVisualizationProviders.get(r);
      if (!s || !o) return [];
      const i = await o.provideDebugVisualization(s, t);
      return i ? i.map(l => {
        const m = ++this._visualizerIdCounter;
        this._visualizers.set(m, {
          v: l,
          provider: o,
          extensionId: e
        });
        const d = l.iconPath ? this.getIconPathOrClass(l.iconPath) : void 0;
        return {
          id: m,
          name: l.name,
          iconClass: d?.iconClass,
          iconPath: d?.iconPath,
          visualization: this.serializeVisualization(e, l.visualization)
        };
      }) : [];
    }
    $disposeDebugVisualizers(e) {
      for (const a of e) this._visualizers.delete(a);
    }
    registerDebugVisualizationProvider(e, a, n) {
      if (!e.contributes?.debugVisualizers?.some(r => r.id === a)) throw new Error(`Extensions may only call registerDebugVisualizationProvider() for renderers they contribute (got ${a})`);
      const t = ExtensionIdentifier.toKey(e.identifier),
        s = this.extensionVisKey(t, a);
      if (this._debugVisualizationProviders.has(s)) throw new Error(`A debug visualization provider with id '${a}' is already registered`);
      return this._debugVisualizationProviders.set(s, n), this._debugServiceProxy.$registerDebugVisualizer(t, a), toDisposable(() => {
        this._debugServiceProxy.$unregisterDebugVisualizer(t, a), this._debugVisualizationProviders.delete(s);
      });
    }
    addBreakpoints(e) {
      const a = e.filter(s => {
        const r = s.id;
        return this._breakpoints.has(r) ? !1 : (this._breakpoints.set(r, s), !0);
      });
      this.fireBreakpointChanges(a, [], []);
      const n = [],
        t = new Map();
      for (const s of a) if (s instanceof SourceBreakpoint) {
        let r = t.get(s.location.uri.toString());
        r || (r = {
          type: "sourceMulti",
          uri: s.location.uri,
          lines: []
        }, t.set(s.location.uri.toString(), r), n.push(r)), r.lines.push({
          id: s.id,
          enabled: s.enabled,
          condition: s.condition,
          hitCondition: s.hitCondition,
          logMessage: s.logMessage,
          line: s.location.range.start.line,
          character: s.location.range.start.character,
          mode: s.mode
        });
      } else s instanceof FunctionBreakpoint && n.push({
        type: "function",
        id: s.id,
        enabled: s.enabled,
        hitCondition: s.hitCondition,
        logMessage: s.logMessage,
        condition: s.condition,
        functionName: s.functionName,
        mode: s.mode
      });
      return this._debugServiceProxy.$registerBreakpoints(n);
    }
    removeBreakpoints(e) {
      const a = e.filter(r => this._breakpoints.delete(r.id));
      this.fireBreakpointChanges([], a, []);
      const n = a.filter(r => r instanceof SourceBreakpoint).map(r => r.id),
        t = a.filter(r => r instanceof FunctionBreakpoint).map(r => r.id),
        s = a.filter(r => r instanceof DataBreakpoint).map(r => r.id);
      return this._debugServiceProxy.$unregisterBreakpoints(n, t, s);
    }
    startDebugging(e, a, n) {
      const t = n.testRun && this._testing.getMetadataForRun(n.testRun);
      return this._debugServiceProxy.$startDebugging(e ? e.uri : void 0, a, {
        parentSessionID: n.parentSession ? n.parentSession.id : void 0,
        lifecycleManagedByParent: n.lifecycleManagedByParent,
        repl: n.consoleMode === DebugConsoleMode.MergeWithParent ? "mergeWithParent" : "separate",
        noDebug: n.noDebug,
        compact: n.compact,
        suppressSaveBeforeStart: n.suppressSaveBeforeStart,
        testRun: t && {
          runId: t.runId,
          taskId: t.taskId
        },
        suppressDebugStatusbar: n.suppressDebugStatusbar ?? n.debugUI?.simple,
        suppressDebugToolbar: n.suppressDebugToolbar ?? n.debugUI?.simple,
        suppressDebugView: n.suppressDebugView ?? n.debugUI?.simple
      });
    }
    stopDebugging(e) {
      return this._debugServiceProxy.$stopDebugging(e ? e.id : void 0);
    }
    registerDebugConfigurationProvider(e, a, n) {
      if (!a) return new Disposable2(() => {});
      const t = this._configProviderHandleCounter++;
      return this._configProviders.push({
        type: e,
        handle: t,
        provider: a
      }), this._debugServiceProxy.$registerDebugConfigurationProvider(e, n, !!a.provideDebugConfigurations, !!a.resolveDebugConfiguration, !!a.resolveDebugConfigurationWithSubstitutedVariables, t), new Disposable2(() => {
        this._configProviders = this._configProviders.filter(s => s.provider !== a), this._debugServiceProxy.$unregisterDebugConfigurationProvider(t);
      });
    }
    registerDebugAdapterDescriptorFactory(e, a, n) {
      if (!n) return new Disposable2(() => {});
      if (!this.definesDebugType(e, a)) throw new Error(`a DebugAdapterDescriptorFactory can only be registered from the extension that defines the '${a}' debugger.`);
      if (this.getAdapterDescriptorFactoryByType(a)) throw new Error("a DebugAdapterDescriptorFactory can only be registered once per a type.");
      const t = this._adapterFactoryHandleCounter++;
      return this._adapterFactories.push({
        type: a,
        handle: t,
        factory: n
      }), this._debugServiceProxy.$registerDebugAdapterDescriptorFactory(a, t), new Disposable2(() => {
        this._adapterFactories = this._adapterFactories.filter(s => s.factory !== n), this._debugServiceProxy.$unregisterDebugAdapterDescriptorFactory(t);
      });
    }
    registerDebugAdapterTrackerFactory(e, a) {
      if (!a) return new Disposable2(() => {});
      const n = this._trackerFactoryHandleCounter++;
      return this._trackerFactories.push({
        type: e,
        handle: n,
        factory: a
      }), new Disposable2(() => {
        this._trackerFactories = this._trackerFactories.filter(t => t.factory !== a);
      });
    }
    async $runInTerminal(e, a) {
      return Promise.resolve(void 0);
    }
    async $substituteVariables(e, a) {
      let n;
      const t = await this.getFolder(e);
      return t && (n = {
        uri: t.uri,
        name: t.name,
        index: t.index,
        toResource: () => {
          throw new Error("Not implemented");
        }
      }), (await this._variableResolver.getResolver()).resolveAsync(n, a);
    }
    createDebugAdapter(e, a) {
      if (e instanceof DebugAdapterInlineImplementation) return new DirectDebugAdapter(e.implementation);
    }
    createSignService() {}
    async $startDASession(e, a) {
      const n = this,
        t = await this.getSession(a);
      return this.getAdapterDescriptor(this.getAdapterDescriptorFactoryByType(t.type), t).then(s => {
        if (!s) throw new Error(`Couldn't find a debug adapter descriptor for debug type '${t.type}' (extension might have failed to activate)`);
        const r = this.createDebugAdapter(s, t);
        if (!r) throw new Error(`Couldn't create a debug adapter for type '${t.type}'.`);
        const o = r;
        return this._debugAdapters.set(e, o), this.getDebugAdapterTrackers(t).then(i => (i && this._debugAdaptersTrackers.set(e, i), o.onMessage(async l => {
          if (l.type === "request" && l.command === "handshake") {
            const m = l,
              d = {
                type: "response",
                seq: 0,
                command: m.command,
                request_seq: m.seq,
                success: !0
              };
            this._signService || (this._signService = this.createSignService());
            try {
              if (this._signService) {
                const c = await this._signService.sign(m.arguments.value);
                d.body = {
                  signature: c
                }, o.sendResponse(d);
              } else throw new Error("no signer");
            } catch (c) {
              d.success = !1, d.message = c.message, o.sendResponse(d);
            }
          } else {
            i && i.onDidSendMessage && i.onDidSendMessage(l);
            try {
              l = convertToVSCPaths(l, !0);
            } catch (m) {
              throw m;
            }
            n._debugServiceProxy.$acceptDAMessage(e, l);
          }
        }), o.onError(l => {
          i && i.onError && i.onError(l), this._debugServiceProxy.$acceptDAError(e, l.name, l.message, l.stack);
        }), o.onExit(l => {
          i && i.onExit && i.onExit(l ?? void 0, void 0), this._debugServiceProxy.$acceptDAExit(e, l ?? void 0, void 0);
        }), i && i.onWillStartSession && i.onWillStartSession(), o.startSession()));
      });
    }
    $sendDAMessage(e, a) {
      a = convertToDAPaths(a, !1);
      const n = this._debugAdaptersTrackers.get(e);
      n && n.onWillReceiveMessage && n.onWillReceiveMessage(a), this._debugAdapters.get(e)?.sendMessage(a);
    }
    $stopDASession(e) {
      const a = this._debugAdaptersTrackers.get(e);
      this._debugAdaptersTrackers.delete(e), a && a.onWillStopSession && a.onWillStopSession();
      const n = this._debugAdapters.get(e);
      return this._debugAdapters.delete(e), n ? n.stopSession() : Promise.resolve(void 0);
    }
    $acceptBreakpointsDelta(e) {
      const a = [],
        n = [],
        t = [];
      if (e.added) for (const s of e.added) {
        const r = s.id;
        if (r && !this._breakpoints.has(r)) {
          let o;
          if (s.type === "function") o = new FunctionBreakpoint(s.functionName, s.enabled, s.condition, s.hitCondition, s.logMessage, s.mode);else if (s.type === "data") o = new DataBreakpoint(s.label, s.dataId, s.canPersist, s.enabled, s.hitCondition, s.condition, s.logMessage, s.mode);else {
            const i = URI.revive(s.uri);
            o = new SourceBreakpoint(new Location(i, new Position2(s.line, s.character)), s.enabled, s.condition, s.hitCondition, s.logMessage, s.mode);
          }
          setBreakpointId(o, r), this._breakpoints.set(r, o), a.push(o);
        }
      }
      if (e.removed) for (const s of e.removed) {
        const r = this._breakpoints.get(s);
        r && (this._breakpoints.delete(s), n.push(r));
      }
      if (e.changed) {
        for (const s of e.changed) if (s.id) {
          const r = this._breakpoints.get(s.id);
          if (r) {
            if (r instanceof FunctionBreakpoint && s.type === "function") {
              const o = r;
              o.enabled = s.enabled, o.condition = s.condition, o.hitCondition = s.hitCondition, o.logMessage = s.logMessage, o.functionName = s.functionName;
            } else if (r instanceof SourceBreakpoint && s.type === "source") {
              const o = r;
              o.enabled = s.enabled, o.condition = s.condition, o.hitCondition = s.hitCondition, o.logMessage = s.logMessage, o.location = new Location(URI.revive(s.uri), new Position2(s.line, s.character));
            }
            t.push(r);
          }
        }
      }
      this.fireBreakpointChanges(a, n, t);
    }
    async $acceptStackFrameFocus(e) {
      let a;
      if (e) {
        const n = await this.getSession(e.sessionId);
        e.kind === "thread" ? a = new DebugThread(n.api, e.threadId) : a = new DebugStackFrame(n.api, e.threadId, e.frameId);
      }
      this._activeStackItem = a, this._onDidChangeActiveStackItem.fire(this._activeStackItem);
    }
    $provideDebugConfigurations(e, a, n) {
      return asPromise(async () => {
        const t = this.getConfigProviderByHandle(e);
        if (!t) throw new Error("no DebugConfigurationProvider found");
        if (!t.provideDebugConfigurations) throw new Error("DebugConfigurationProvider has no method provideDebugConfigurations");
        const s = await this.getFolder(a);
        return t.provideDebugConfigurations(s, n);
      }).then(t => {
        if (!t) throw new Error("nothing returned from DebugConfigurationProvider.provideDebugConfigurations");
        return t;
      });
    }
    $resolveDebugConfiguration(e, a, n, t) {
      return asPromise(async () => {
        const s = this.getConfigProviderByHandle(e);
        if (!s) throw new Error("no DebugConfigurationProvider found");
        if (!s.resolveDebugConfiguration) throw new Error("DebugConfigurationProvider has no method resolveDebugConfiguration");
        const r = await this.getFolder(a);
        return s.resolveDebugConfiguration(r, n, t);
      });
    }
    $resolveDebugConfigurationWithSubstitutedVariables(e, a, n, t) {
      return asPromise(async () => {
        const s = this.getConfigProviderByHandle(e);
        if (!s) throw new Error("no DebugConfigurationProvider found");
        if (!s.resolveDebugConfigurationWithSubstitutedVariables) throw new Error("DebugConfigurationProvider has no method resolveDebugConfigurationWithSubstitutedVariables");
        const r = await this.getFolder(a);
        return s.resolveDebugConfigurationWithSubstitutedVariables(r, n, t);
      });
    }
    async $provideDebugAdapter(e, a) {
      const n = this.getAdapterDescriptorFactoryByHandle(e);
      if (!n) return Promise.reject(new Error("no adapter descriptor factory found for handle"));
      const t = await this.getSession(a);
      return this.getAdapterDescriptor(n, t).then(s => {
        if (!s) throw new Error(`Couldn't find a debug adapter descriptor for debug type '${t.type}'`);
        return this.convertToDto(s);
      });
    }
    async $acceptDebugSessionStarted(e) {
      const a = await this.getSession(e);
      this._onDidStartDebugSession.fire(a.api);
    }
    async $acceptDebugSessionTerminated(e) {
      const a = await this.getSession(e);
      if (a) {
        this._onDidTerminateDebugSession.fire(a.api), this._debugSessions.delete(a.id);
        for (const [n, t] of this._debugVisualizationElements) t.sessionIds.delete(a.id), t.sessionIds.size === 0 && this._debugVisualizationElements.deleteAndDispose(n);
      }
    }
    async $acceptDebugSessionActiveChanged(e) {
      this._activeDebugSession = e ? await this.getSession(e) : void 0, this._onDidChangeActiveDebugSession.fire(this._activeDebugSession?.api);
    }
    async $acceptDebugSessionNameChanged(e, a) {
      (await this.getSession(e))?._acceptNameChanged(a);
    }
    async $acceptDebugSessionCustomEvent(e, a) {
      const t = {
        session: (await this.getSession(e)).api,
        event: a.event,
        body: a.body
      };
      this._onDidReceiveDebugSessionCustomEvent.fire(t);
    }
    convertToDto(e) {
      if (e instanceof DebugAdapterExecutable) return this.convertExecutableToDto(e);
      if (e instanceof DebugAdapterServer) return this.convertServerToDto(e);
      if (e instanceof DebugAdapterNamedPipeServer) return this.convertPipeServerToDto(e);
      if (e instanceof DebugAdapterInlineImplementation) return this.convertImplementationToDto(e);
      throw new Error("convertToDto unexpected type");
    }
    convertExecutableToDto(e) {
      return {
        type: "executable",
        command: e.command,
        args: e.args,
        options: e.options
      };
    }
    convertServerToDto(e) {
      return {
        type: "server",
        port: e.port,
        host: e.host
      };
    }
    convertPipeServerToDto(e) {
      return {
        type: "pipeServer",
        path: e.path
      };
    }
    convertImplementationToDto(e) {
      return {
        type: "implementation"
      };
    }
    getAdapterDescriptorFactoryByType(e) {
      const a = this._adapterFactories.filter(n => n.type === e);
      if (a.length > 0) return a[0].factory;
    }
    getAdapterDescriptorFactoryByHandle(e) {
      const a = this._adapterFactories.filter(n => n.handle === e);
      if (a.length > 0) return a[0].factory;
    }
    getConfigProviderByHandle(e) {
      const a = this._configProviders.filter(n => n.handle === e);
      if (a.length > 0) return a[0].provider;
    }
    definesDebugType(e, a) {
      if (e.contributes) {
        const n = e.contributes.debuggers;
        if (n && n.length > 0) {
          for (const t of n) if (t.label && t.type && t.type === a) return !0;
        }
      }
      return !1;
    }
    getDebugAdapterTrackers(e) {
      const n = e.configuration.type,
        t = this._trackerFactories.filter(s => s.type === n || s.type === "*").map(s => asPromise(() => s.factory.createDebugAdapterTracker(e.api)).then(r => r, r => null));
      return Promise.race([Promise.all(t).then(s => {
        const r = coalesce(s);
        if (r.length > 0) return new MultiTracker(r);
      }), new Promise(s => setTimeout(() => s(void 0), 1e3))]).catch(s => {});
    }
    async getAdapterDescriptor(e, a) {
      const n = a.configuration.debugServer;
      if (typeof n == "number") return Promise.resolve(new DebugAdapterServer(n));
      if (e) {
        const s = await this._extensionService.getExtensionRegistry();
        return asPromise(() => e.createDebugAdapterDescriptor(a.api, this.daExecutableFromPackage(a, s))).then(r => {
          if (r) return r;
        });
      }
      const t = await this._extensionService.getExtensionRegistry();
      return Promise.resolve(this.daExecutableFromPackage(a, t));
    }
    daExecutableFromPackage(e, a) {}
    fireBreakpointChanges(e, a, n) {
      (e.length > 0 || a.length > 0 || n.length > 0) && this._onDidChangeBreakpoints.fire(Object.freeze({
        added: e,
        removed: a,
        changed: n
      }));
    }
    async getSession(e) {
      if (e) if (typeof e == "string") {
        const a = this._debugSessions.get(e);
        if (a) return a;
      } else {
        let a = this._debugSessions.get(e.id);
        if (!a) {
          const n = await this.getFolder(e.folderUri),
            t = e.parent ? this._debugSessions.get(e.parent) : void 0;
          a = new ExtHostDebugSession(this._debugServiceProxy, e.id, e.type, e.name, n, e.configuration, t?.api), this._debugSessions.set(a.id, a), this._debugServiceProxy.$sessionCached(a.id);
        }
        return a;
      }
      throw new Error("cannot find session");
    }
    getFolder(e) {
      if (e) {
        const a = URI.revive(e);
        return this._workspaceService.resolveWorkspaceFolder(a);
      }
      return Promise.resolve(void 0);
    }
    extensionVisKey(e, a) {
      return `${e}\0${a}`;
    }
    serializeVisualization(e, a) {
      if (a) {
        if ("title" in a && "command" in a) return {
          type: 0
        };
        if ("treeId" in a) return {
          type: 1,
          id: `${e}\0${a.treeId}`
        };
        throw new Error("Unsupported debug visualization type");
      }
    }
    getIconPathOrClass(e) {
      const a = this.getIconUris(e);
      let n, t;
      return "id" in a ? t = ThemeIcon.asClassName(a) : n = a, {
        iconPath: n,
        iconClass: t
      };
    }
    getIconUris(e) {
      if (e instanceof ThemeIcon2) return {
        id: e.id
      };
      const a = typeof e == "object" && "dark" in e ? e.dark : e,
        n = typeof e == "object" && "light" in e ? e.light : e;
      return {
        dark: typeof a == "string" ? URI.file(a) : a,
        light: typeof n == "string" ? URI.file(n) : n
      };
    }
  };
ExtHostDebugServiceBase = __decorate([__param(0, IExtHostRpcService), __param(1, IExtHostWorkspace), __param(2, IExtHostExtensionService), __param(3, IExtHostConfiguration), __param(4, IExtHostEditorTabs), __param(5, IExtHostVariableResolverProvider), __param(6, IExtHostCommands), __param(7, IExtHostTesting)], ExtHostDebugServiceBase);
var ExtHostDebugSession = class {
    constructor(e, a, n, t, s, r, o) {
      this._debugServiceProxy = e, this._id = a, this._type = n, this._name = t, this._workspaceFolder = s, this._configuration = r, this._parentSession = o;
    }
    get api() {
      const e = this;
      return this.apiSession ??= Object.freeze({
        id: e._id,
        type: e._type,
        get name() {
          return e._name;
        },
        set name(a) {
          e._name = a, e._debugServiceProxy.$setDebugSessionName(e._id, a);
        },
        parentSession: e._parentSession,
        workspaceFolder: e._workspaceFolder,
        configuration: e._configuration,
        customRequest(a, n) {
          return e._debugServiceProxy.$customDebugAdapterRequest(e._id, a, n);
        },
        getDebugProtocolBreakpoint(a) {
          return e._debugServiceProxy.$getDebugProtocolBreakpoint(e._id, a.id);
        }
      });
    }
    get id() {
      return this._id;
    }
    get type() {
      return this._type;
    }
    _acceptNameChanged(e) {
      this._name = e;
    }
    get configuration() {
      return this._configuration;
    }
  },
  ExtHostDebugConsole = class {
    constructor(e) {
      this.value = Object.freeze({
        append(a) {
          e.$appendDebugConsole(a);
        },
        appendLine(a) {
          this.append(a + `
`);
        }
      });
    }
  },
  MultiTracker = class {
    constructor(e) {
      this.trackers = e;
    }
    onWillStartSession() {
      this.trackers.forEach(e => e.onWillStartSession ? e.onWillStartSession() : void 0);
    }
    onWillReceiveMessage(e) {
      this.trackers.forEach(a => a.onWillReceiveMessage ? a.onWillReceiveMessage(e) : void 0);
    }
    onDidSendMessage(e) {
      this.trackers.forEach(a => a.onDidSendMessage ? a.onDidSendMessage(e) : void 0);
    }
    onWillStopSession() {
      this.trackers.forEach(e => e.onWillStopSession ? e.onWillStopSession() : void 0);
    }
    onError(e) {
      this.trackers.forEach(a => a.onError ? a.onError(e) : void 0);
    }
    onExit(e, a) {
      this.trackers.forEach(n => n.onExit ? n.onExit(e, a) : void 0);
    }
  },
  DirectDebugAdapter = class extends AbstractDebugAdapter {
    constructor(e) {
      super(), this.implementation = e, this._messageListener = e.onDidSendMessage(a => {
        this.acceptMessage(a);
      });
    }
    dispose() {
      this._messageListener.dispose(), super.dispose();
    }
    startSession() {
      return Promise.resolve(void 0);
    }
    sendMessage(e) {
      this.implementation.handleMessage(e);
    }
    stopSession() {
      return this.dispose(), this.implementation.dispose(), Promise.resolve(void 0);
    }
  },
  WorkerExtHostDebugService = class extends ExtHostDebugServiceBase {
    constructor(e, a, n, t, s, r, o, i) {
      super(e, a, n, t, s, r, o, i);
    }
  };
WorkerExtHostDebugService = __decorate([__param(0, IExtHostRpcService), __param(1, IExtHostWorkspace), __param(2, IExtHostExtensionService), __param(3, IExtHostConfiguration), __param(4, IExtHostEditorTabs), __param(5, IExtHostVariableResolverProvider), __param(6, IExtHostCommands), __param(7, IExtHostTesting)], WorkerExtHostDebugService);
var DEBUGGING_NOT_SUPPORTED_IN_GLASS = "Debugging is not supported in Glass.",
  GlassExtHostDebugService = class extends ExtHostDebugServiceBase {
    constructor(e, a, n, t, s, r, o, i) {
      super(e, a, n, t, s, r, o, i);
    }
    registerAllDebugTypes(e) {}
    get onDidStartDebugSession() {
      return Event2.None;
    }
    get onDidTerminateDebugSession() {
      return Event2.None;
    }
    get onDidChangeActiveDebugSession() {
      return Event2.None;
    }
    get onDidReceiveDebugSessionCustomEvent() {
      return Event2.None;
    }
    get onDidChangeBreakpoints() {
      return Event2.None;
    }
    get onDidChangeActiveStackItem() {
      return Event2.None;
    }
    get activeDebugConsole() {
      return GlassExtHostDebugService._inertDebugConsole;
    }
    addBreakpoints(e) {
      return Promise.resolve();
    }
    removeBreakpoints(e) {
      return Promise.resolve();
    }
    startDebugging(e, a, n) {
      return Promise.reject(new Error(DEBUGGING_NOT_SUPPORTED_IN_GLASS));
    }
    stopDebugging(e) {
      return Promise.resolve();
    }
    registerDebugConfigurationProvider(e, a, n) {
      return new Disposable2(() => {});
    }
    registerDebugAdapterDescriptorFactory(e, a, n) {
      return new Disposable2(() => {});
    }
    registerDebugAdapterTrackerFactory(e, a) {
      return new Disposable2(() => {});
    }
    registerDebugVisualizationProvider(e, a, n) {
      return new Disposable2(() => {});
    }
    registerDebugVisualizationTree(e, a, n) {
      return new Disposable2(() => {});
    }
  };
GlassExtHostDebugService._inertDebugConsole = {
  append(e) {},
  appendLine(e) {}
}, GlassExtHostDebugService = __decorate([__param(0, IExtHostRpcService), __param(1, IExtHostWorkspace), __param(2, IExtHostExtensionService), __param(3, IExtHostConfiguration), __param(4, IExtHostEditorTabs), __param(5, IExtHostVariableResolverProvider), __param(6, IExtHostCommands), __param(7, IExtHostTesting)], GlassExtHostDebugService);