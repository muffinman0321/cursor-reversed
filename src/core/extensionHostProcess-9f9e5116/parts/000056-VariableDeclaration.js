var rW = tW,
  Xxe = class {
    constructor(e, n, a, r) {
      this._contributedVariables = new Map(), this.resolvableVariables = new Set(jxe), this._context = e, this._labelService = n, this._userHomePromise = a, r && (this._envVariablesPromise = r.then(s => this.prepareEnv(s)));
    }
    prepareEnv(e) {
      if (_n) {
        const n = Object.create(null);
        return Object.keys(e).forEach(a => {
          n[a.toLowerCase()] = e[a];
        }), n;
      }
      return e;
    }
    async resolveWithEnvironment(e, n, a) {
      const r = rW.parse(a),
        s = {
          env: this.prepareEnv(e),
          userHome: void 0
        };
      for (const o of r.unresolved()) {
        const i = await this.evaluateSingleVariable(s, o, n?.uri);
        i !== void 0 && r.resolve(o, i);
      }
      return r.toObject();
    }
    async resolveAsync(e, n) {
      const a = rW.parse(n),
        r = {
          env: await this._envVariablesPromise,
          userHome: await this._userHomePromise
        };
      for (const s of a.unresolved()) {
        const o = await this.evaluateSingleVariable(r, s, e?.uri);
        o !== void 0 && a.resolve(s, o);
      }
      return a.toObject();
    }
    resolveWithInteractionReplace(e, n) {
      throw new Error("resolveWithInteractionReplace not implemented.");
    }
    resolveWithInteraction(e, n) {
      throw new Error("resolveWithInteraction not implemented.");
    }
    contributeVariable(e, n) {
      if (this._contributedVariables.has(e)) throw new Error("Variable " + e + " is contributed twice.");
      this.resolvableVariables.add(e), this._contributedVariables.set(e, n);
    }
    fsPath(e) {
      return this._labelService ? this._labelService.getUriLabel(e, {
        noPrefix: !0
      }) : e.fsPath;
    }
    async evaluateSingleVariable(e, n, a, r) {
      const {
          name: s,
          arg: o
        } = n,
        i = d => {
          const u = this._context.getFilePath();
          if (u) return CT(u);
          throw new Pt(d, h(12325, null, n.id));
        },
        l = d => {
          const u = i(d);
          if (this._context.getWorkspaceFolderPathForFile) {
            const p = this._context.getWorkspaceFolderPathForFile();
            if (p) return CT(p);
          }
          throw new Pt(d, h(12326, null, n.id, Zn(u)));
        },
        m = d => {
          if (o) {
            const u = this._context.getFolderUri(o);
            if (u) return u;
            throw new Pt(d, h(12327, null, d, o));
          }
          if (a) return a;
          throw this._context.getWorkspaceFolderCount() > 1 ? new Pt(d, h(12328, null, d)) : new Pt(d, h(12329, null, d));
        };
      switch (s) {
        case "env":
          if (o) {
            if (e.env) {
              const d = e.env[_n ? o.toLowerCase() : o];
              if (Ke(d)) return d;
            }
            return "";
          }
          throw new Pt(Bn.Env, h(12330, null, n.id));
        case "config":
          if (o) {
            const d = this._context.getConfigurationValue(a, o);
            if (pa(d)) throw new Pt(Bn.Config, h(12331, null, n.id, o));
            if (Hn(d)) throw new Pt(Bn.Config, h(12332, null, n.id, o));
            return d;
          }
          throw new Pt(Bn.Config, h(12333, null, n.id));
        case "command":
          return this.resolveFromMap(Bn.Command, n.id, o, r, "command");
        case "input":
          return this.resolveFromMap(Bn.Input, n.id, o, r, "input");
        case "extensionInstallFolder":
          if (o) {
            const d = await this._context.getExtension(o);
            if (!d) throw new Pt(Bn.ExtensionInstallFolder, h(12334, null, n.id, o));
            return this.fsPath(d.extensionLocation);
          }
          throw new Pt(Bn.ExtensionInstallFolder, h(12335, null, n.id));
        default:
          switch (s) {
            case "workspaceRoot":
            case "workspaceFolder":
              {
                const d = m(Bn.WorkspaceFolder);
                return d ? CT(this.fsPath(d)) : void 0;
              }
            case "cwd":
              {
                if (!a && !o) return Il();
                const d = m(Bn.Cwd);
                return d ? CT(this.fsPath(d)) : void 0;
              }
            case "workspaceRootFolderName":
            case "workspaceFolderBasename":
              {
                const d = m(Bn.WorkspaceFolderBasename);
                return d ? CT(Zn(this.fsPath(d))) : void 0;
              }
            case "userHome":
              if (e.userHome) return e.userHome;
              throw new Pt(Bn.UserHome, h(12336, null, n.id));
            case "lineNumber":
              {
                const d = this._context.getLineNumber();
                if (d) return d;
                throw new Pt(Bn.LineNumber, h(12337, null, n.id));
              }
            case "columnNumber":
              {
                const d = this._context.getColumnNumber();
                if (d) return d;
                throw new Error(h(12338, null, n.id));
              }
            case "selectedText":
              {
                const d = this._context.getSelectedText();
                if (d) return d;
                throw new Pt(Bn.SelectedText, h(12339, null, n.id));
              }
            case "file":
              return i(Bn.File);
            case "fileWorkspaceFolder":
              return l(Bn.FileWorkspaceFolder);
            case "fileWorkspaceFolderBasename":
              return Zn(l(Bn.FileWorkspaceFolderBasename));
            case "relativeFile":
              return a || o ? Ul(this.fsPath(m(Bn.RelativeFile)), i(Bn.RelativeFile)) : i(Bn.RelativeFile);
            case "relativeFileDirname":
              {
                const d = Et(i(Bn.RelativeFileDirname));
                if (a || o) {
                  const u = Ul(this.fsPath(m(Bn.RelativeFileDirname)), d);
                  return u.length === 0 ? "." : u;
                }
                return d;
              }
            case "fileDirname":
              return Et(i(Bn.FileDirname));
            case "fileExtname":
              return hh(i(Bn.FileExtname));
            case "fileBasename":
              return Zn(i(Bn.FileBasename));
            case "fileBasenameNoExtension":
              {
                const d = Zn(i(Bn.FileBasenameNoExtension));
                return d.slice(0, d.length - hh(d).length);
              }
            case "fileDirnameBasename":
              return Zn(Et(i(Bn.FileDirnameBasename)));
            case "execPath":
              {
                const d = this._context.getExecPath();
                return d || n.id;
              }
            case "execInstallFolder":
              {
                const d = this._context.getAppRoot();
                return d || n.id;
              }
            case "pathSeparator":
            case "/":
              return Yn;
            default:
              try {
                return this.resolveFromMap(Bn.Unknown, n.id, o, r, void 0);
              } catch {
                return n.id;
              }
          }
      }
    }
    resolveFromMap(e, n, a, r, s) {
      if (a && r) {
        const o = s === void 0 ? r[a] : r[s + ":" + a];
        if (typeof o == "string") return o;
        throw new Pt(e, h(12340, null, n));
      }
      return n;
    }
  },
  Nm = _e("IExtHostVariableResolverProvider"),
  Jxe = class extends Xxe {
    constructor(e, n, a, r, s, o, i) {
      function l() {
        if (a) {
          const m = a.activeEditor();
          if (m) return m.document.uri;
          const d = r.tabGroups.all.find(u => u.isActive)?.activeTab;
          if (d !== void 0) {
            if (d.input instanceof KE || d.input instanceof HO) return d.input.modified;
            if (d.input instanceof BO || d.input instanceof qO || d.input instanceof FO) return d.input.uri;
          }
        }
      }
      super({
        getFolderUri: m => {
          const d = o.folders.filter(u => u.name === m);
          if (d && d.length > 0) return d[0].uri;
        },
        getWorkspaceFolderCount: () => o.folders.length,
        getConfigurationValue: (m, d) => s.getConfiguration(void 0, m).get(d),
        getAppRoot: () => Il(),
        getExecPath: () => Al.VSCODE_EXEC_PATH,
        getFilePath: () => {
          const m = l();
          if (m) return ho(m.fsPath);
        },
        getWorkspaceFolderPathForFile: () => {
          if (n) {
            const m = l();
            if (m) {
              const d = n.getWorkspaceFolder(m);
              if (d) return ho(d.uri.fsPath);
            }
          }
        },
        getSelectedText: () => {
          if (a) {
            const m = a.activeEditor();
            if (m && !m.selection.isEmpty) return m.document.getText(m.selection);
          }
        },
        getLineNumber: () => {
          if (a) {
            const m = a.activeEditor();
            if (m) return String(m.selection.end.line + 1);
          }
        },
        getColumnNumber: () => {
          if (a) {
            const m = a.activeEditor();
            if (m) return String(m.selection.end.character + 1);
          }
        },
        getExtension: m => e.getExtension(m)
      }, void 0, i ? Promise.resolve(i) : void 0, Promise.resolve(Al));
    }
  },
  l1 = class extends pe {
    constructor(e, n, a, r, s) {
      super(), this.extensionService = e, this.workspaceService = n, this.editorService = a, this.configurationService = r, this.editorTabs = s, this._resolver = new nt(async () => {
        const o = await this.configurationService.getConfigProvider(),
          l = {
            folders: (await this.workspaceService.getWorkspaceFolders2()) || []
          };
        return this._register(this.workspaceService.onDidChangeWorkspace(async m => {
          l.folders = (await this.workspaceService.getWorkspaceFolders2()) || [];
        })), new Jxe(this.extensionService, this.workspaceService, this.editorService, this.editorTabs, o, l, this.homeDir());
      });
    }
    getResolver() {
      return this._resolver.value;
    }
    homeDir() {}
  };
l1 = J([L(0, Xs), L(1, _r), L(2, Am), L(3, er), L(4, Bi)], l1);
var m1 = _e("IExtHostDebugService"),
  NT = class extends pe {
    constructor(e, n, a, r, s, o, i, l) {
      super(), this._workspaceService = n, this._extensionService = a, this._configurationService = r, this._editorTabs = s, this._variableResolver = o, this._commands = i, this._testing = l, this._debugSessions = new Map(), this._debugVisualizationTreeItemIdsCounter = 0, this._debugVisualizationProviders = new Map(), this._debugVisualizationTrees = new Map(), this._debugVisualizationTreeItemIds = new WeakMap(), this._debugVisualizationElements = this._register(new Er()), this._visualizers = new Map(), this._visualizerIdCounter = 0, this._configProviderHandleCounter = 0, this._configProviders = [], this._adapterFactoryHandleCounter = 0, this._adapterFactories = [], this._trackerFactoryHandleCounter = 0, this._trackerFactories = [], this._debugAdapters = new Map(), this._debugAdaptersTrackers = new Map(), this._onDidStartDebugSession = this._register(new w()), this._onDidTerminateDebugSession = this._register(new w()), this._onDidChangeActiveDebugSession = this._register(new w()), this._onDidReceiveDebugSessionCustomEvent = this._register(new w()), this._debugServiceProxy = e.getProxy(Te.MainThreadDebugService), this._onDidChangeBreakpoints = this._register(new w()), this._onDidChangeActiveStackItem = this._register(new w()), this._activeDebugConsole = new Zxe(this._debugServiceProxy), this._breakpoints = new Map(), this._extensionService.getExtensionRegistry().then(m => {
        this._register(m.onDidChange(d => {
          this.registerAllDebugTypes(m);
        })), this.registerAllDebugTypes(m);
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
    async $getVisualizerTreeItem(e, n) {
      const a = this.hydrateVisualizationContext(n);
      if (!a) return;
      const r = await this._debugVisualizationTrees.get(e)?.getTreeItem?.(a);
      return r && this._debugSessions.has(a.session.id) ? this.convertVisualizerTreeItem(e, r, [a.session.id]) : void 0;
    }
    registerDebugVisualizationTree(e, n, a) {
      const r = Dn.toKey(e.identifier),
        s = this.extensionVisKey(r, n);
      if (this._debugVisualizationProviders.has(s)) throw new Error(`A debug visualization provider with id '${n}' is already registered`);
      return this._debugVisualizationTrees.set(s, a), this._debugServiceProxy.$registerDebugVisualizerTree(s, !!a.editItem), de(() => {
        this._debugServiceProxy.$unregisterDebugVisualizerTree(s), this._debugVisualizationTrees.delete(s);
      });
    }
    async $getVisualizerTreeItemChildren(e, n) {
      const a = this._debugVisualizationElements.get(n);
      if (!a) return [];
      const r = await this._debugVisualizationTrees.get(e)?.getChildren?.(a.item);
      return this._debugVisualizationElements.has(n) ? r?.map(s => this.convertVisualizerTreeItem(e, s, a.sessionIds)) || [] : [];
    }
    async $editVisualizerTreeItem(e, n) {
      const a = this._debugVisualizationElements.get(e);
      if (!a) return;
      const r = await this._debugVisualizationTrees.get(a.provider)?.editItem?.(a.item, n);
      if (this._debugVisualizationElements.has(e)) return this.convertVisualizerTreeItem(a.provider, r || a.item, a.sessionIds);
    }
    $disposeVisualizedTree(e) {
      const n = this._debugVisualizationElements.get(e);
      if (!n) return;
      const a = [n.children];
      for (const r of a) if (r) for (const s of r) a.push(this._debugVisualizationElements.get(s)?.children), this._debugVisualizationElements.deleteAndDispose(s);
    }
    convertVisualizerTreeItem(e, n, a) {
      let r = this._debugVisualizationTreeItemIds.get(n);
      r === void 0 && (r = this._debugVisualizationTreeItemIdsCounter++, this._debugVisualizationTreeItemIds.set(n, r), this._debugVisualizationElements.set(r, {
        provider: e,
        item: n,
        sessionIds: new Set(),
        dispose: () => this._debugVisualizationTreeItemIds.delete(n)
      }));
      const s = this._debugVisualizationElements.get(r);
      for (const o of a) s.sessionIds.add(o);
      return hP.from(n, r);
    }
    asDebugSourceUri(e, n) {
      const a = e;
      if (typeof a.sourceReference == "number" && a.sourceReference > 0) {
        let r = `debug:${encodeURIComponent(a.path || "")}`,
          s = "?";
        return n && (r += `${s}session=${encodeURIComponent(n.id)}`, s = "&"), r += `${s}ref=${a.sourceReference}`, A.parse(r);
      } else {
        if (a.path) return A.file(a.path);
        throw new Error("cannot create uri from DAP 'source' object; properties 'path' and 'sourceReference' are both missing.");
      }
    }
    registerAllDebugTypes(e) {
      const n = [];
      for (const a of e.getAllExtensionDescriptions()) if (a.contributes) {
        const r = a.contributes.debuggers;
        if (r && r.length > 0) for (const s of r) kMe(s) && n.push(s.type);
      }
      this._debugServiceProxy.$registerDebugTypes(n);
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
      return this._breakpoints.forEach(n => e.push(n)), e;
    }
    async $resolveDebugVisualizer(e, n) {
      const a = this._visualizers.get(e);
      if (!a) throw new Error(`No debug visualizer found with id '${e}'`);
      let {
        v: r,
        provider: s,
        extensionId: o
      } = a;
      if (r.visualization || (r = (await s.resolveDebugVisualization?.(r, n)) || r, a.v = r), !r.visualization) throw new Error(`No visualization returned from resolveDebugVisualization in '${s}'`);
      return this.serializeVisualization(o, r.visualization);
    }
    async $executeDebugVisualizerCommand(e) {
      const n = this._visualizers.get(e);
      if (!n) throw new Error(`No debug visualizer found with id '${e}'`);
      const a = n.v.visualization;
      a && "command" in a && this._commands.executeCommand(a.command, ...(a.arguments || []));
    }
    hydrateVisualizationContext(e) {
      const n = this._debugSessions.get(e.sessionId);
      return n && {
        session: n.api,
        variable: e.variable,
        containerId: e.containerId,
        frameId: e.frameId,
        threadId: e.threadId
      };
    }
    async $provideDebugVisualizers(e, n, a, r) {
      const s = this.hydrateVisualizationContext(a),
        o = this.extensionVisKey(e, n),
        i = this._debugVisualizationProviders.get(o);
      if (!s || !i) return [];
      const l = await i.provideDebugVisualization(s, r);
      return l ? l.map(m => {
        const d = ++this._visualizerIdCounter;
        this._visualizers.set(d, {
          v: m,
          provider: i,
          extensionId: e
        });
        const u = m.iconPath ? this.getIconPathOrClass(m.iconPath) : void 0;
        return {
          id: d,
          name: m.name,
          iconClass: u?.iconClass,
          iconPath: u?.iconPath,
          visualization: this.serializeVisualization(e, m.visualization)
        };
      }) : [];
    }
    $disposeDebugVisualizers(e) {
      for (const n of e) this._visualizers.delete(n);
    }
    registerDebugVisualizationProvider(e, n, a) {
      if (!e.contributes?.debugVisualizers?.some(o => o.id === n)) throw new Error(`Extensions may only call registerDebugVisualizationProvider() for renderers they contribute (got ${n})`);
      const r = Dn.toKey(e.identifier),
        s = this.extensionVisKey(r, n);
      if (this._debugVisualizationProviders.has(s)) throw new Error(`A debug visualization provider with id '${n}' is already registered`);
      return this._debugVisualizationProviders.set(s, a), this._debugServiceProxy.$registerDebugVisualizer(r, n), de(() => {
        this._debugServiceProxy.$unregisterDebugVisualizer(r, n), this._debugVisualizationProviders.delete(s);
      });
    }
    addBreakpoints(e) {
      const n = e.filter(s => {
        const o = s.id;
        return this._breakpoints.has(o) ? !1 : (this._breakpoints.set(o, s), !0);
      });
      this.fireBreakpointChanges(n, [], []);
      const a = [],
        r = new Map();
      for (const s of n) if (s instanceof cm) {
        let o = r.get(s.location.uri.toString());
        o || (o = {
          type: "sourceMulti",
          uri: s.location.uri,
          lines: []
        }, r.set(s.location.uri.toString(), o), a.push(o)), o.lines.push({
          id: s.id,
          enabled: s.enabled,
          condition: s.condition,
          hitCondition: s.hitCondition,
          logMessage: s.logMessage,
          line: s.location.range.start.line,
          character: s.location.range.start.character,
          mode: s.mode
        });
      } else s instanceof dm && a.push({
        type: "function",
        id: s.id,
        enabled: s.enabled,
        hitCondition: s.hitCondition,
        logMessage: s.logMessage,
        condition: s.condition,
        functionName: s.functionName,
        mode: s.mode
      });
      return this._debugServiceProxy.$registerBreakpoints(a);
    }
    removeBreakpoints(e) {
      const n = e.filter(o => this._breakpoints.delete(o.id));
      this.fireBreakpointChanges([], n, []);
      const a = n.filter(o => o instanceof cm).map(o => o.id),
        r = n.filter(o => o instanceof dm).map(o => o.id),
        s = n.filter(o => o instanceof SE).map(o => o.id);
      return this._debugServiceProxy.$unregisterBreakpoints(a, r, s);
    }
    startDebugging(e, n, a) {
      const r = a.testRun && this._testing.getMetadataForRun(a.testRun);
      return this._debugServiceProxy.$startDebugging(e ? e.uri : void 0, n, {
        parentSessionID: a.parentSession ? a.parentSession.id : void 0,
        lifecycleManagedByParent: a.lifecycleManagedByParent,
        repl: a.consoleMode === bO.MergeWithParent ? "mergeWithParent" : "separate",
        noDebug: a.noDebug,
        compact: a.compact,
        suppressSaveBeforeStart: a.suppressSaveBeforeStart,
        testRun: r && {
          runId: r.runId,
          taskId: r.taskId
        },
        suppressDebugStatusbar: a.suppressDebugStatusbar ?? a.debugUI?.simple,
        suppressDebugToolbar: a.suppressDebugToolbar ?? a.debugUI?.simple,
        suppressDebugView: a.suppressDebugView ?? a.debugUI?.simple
      });
    }
    stopDebugging(e) {
      return this._debugServiceProxy.$stopDebugging(e ? e.id : void 0);
    }
    registerDebugConfigurationProvider(e, n, a) {
      if (!n) return new Xe(() => {});
      const r = this._configProviderHandleCounter++;
      return this._configProviders.push({
        type: e,
        handle: r,
        provider: n
      }), this._debugServiceProxy.$registerDebugConfigurationProvider(e, a, !!n.provideDebugConfigurations, !!n.resolveDebugConfiguration, !!n.resolveDebugConfigurationWithSubstitutedVariables, r), new Xe(() => {
        this._configProviders = this._configProviders.filter(s => s.provider !== n), this._debugServiceProxy.$unregisterDebugConfigurationProvider(r);
      });
    }
    registerDebugAdapterDescriptorFactory(e, n, a) {
      if (!a) return new Xe(() => {});
      if (!this.definesDebugType(e, n)) throw new Error(`a DebugAdapterDescriptorFactory can only be registered from the extension that defines the '${n}' debugger.`);
      if (this.getAdapterDescriptorFactoryByType(n)) throw new Error("a DebugAdapterDescriptorFactory can only be registered once per a type.");
      const r = this._adapterFactoryHandleCounter++;
      return this._adapterFactories.push({
        type: n,
        handle: r,
        factory: a
      }), this._debugServiceProxy.$registerDebugAdapterDescriptorFactory(n, r), new Xe(() => {
        this._adapterFactories = this._adapterFactories.filter(s => s.factory !== a), this._debugServiceProxy.$unregisterDebugAdapterDescriptorFactory(r);
      });
    }
    registerDebugAdapterTrackerFactory(e, n) {
      if (!n) return new Xe(() => {});
      const a = this._trackerFactoryHandleCounter++;
      return this._trackerFactories.push({
        type: e,
        handle: a,
        factory: n
      }), new Xe(() => {
        this._trackerFactories = this._trackerFactories.filter(r => r.factory !== n);
      });
    }
    async $runInTerminal(e, n) {
      return Promise.resolve(void 0);
    }
    async $substituteVariables(e, n) {
      let a;
      const r = await this.getFolder(e);
      return r && (a = {
        uri: r.uri,
        name: r.name,
        index: r.index,
        toResource: () => {
          throw new Error("Not implemented");
        }
      }), (await this._variableResolver.getResolver()).resolveAsync(a, n);
    }
    createDebugAdapter(e, n) {
      if (e instanceof N_) return new n2e(e.implementation);
    }
    createSignService() {}
    async $startDASession(e, n) {
      const a = this,
        r = await this.getSession(n);
      return this.getAdapterDescriptor(this.getAdapterDescriptorFactoryByType(r.type), r).then(s => {
        if (!s) throw new Error(`Couldn't find a debug adapter descriptor for debug type '${r.type}' (extension might have failed to activate)`);
        const o = this.createDebugAdapter(s, r);
        if (!o) throw new Error(`Couldn't create a debug adapter for type '${r.type}'.`);
        const i = o;
        return this._debugAdapters.set(e, i), this.getDebugAdapterTrackers(r).then(l => (l && this._debugAdaptersTrackers.set(e, l), i.onMessage(async m => {
          if (m.type === "request" && m.command === "handshake") {
            const d = m,
              u = {
                type: "response",
                seq: 0,
                command: d.command,
                request_seq: d.seq,
                success: !0
              };
            this._signService || (this._signService = this.createSignService());
            try {
              if (this._signService) {
                const p = await this._signService.sign(d.arguments.value);
                u.body = {
                  signature: p
                }, i.sendResponse(u);
              } else throw new Error("no signer");
            } catch (p) {
              u.success = !1, u.message = p.message, i.sendResponse(u);
            }
          } else {
            l && l.onDidSendMessage && l.onDidSendMessage(m);
            try {
              m = EMe(m, !0);
            } catch (d) {
              throw d;
            }
            a._debugServiceProxy.$acceptDAMessage(e, m);
          }
        }), i.onError(m => {
          l && l.onError && l.onError(m), this._debugServiceProxy.$acceptDAError(e, m.name, m.message, m.stack);
        }), i.onExit(m => {
          l && l.onExit && l.onExit(m ?? void 0, void 0), this._debugServiceProxy.$acceptDAExit(e, m ?? void 0, void 0);
        }), l && l.onWillStartSession && l.onWillStartSession(), i.startSession()));
      });
    }
    $sendDAMessage(e, n) {
      n = fMe(n, !1);
      const a = this._debugAdaptersTrackers.get(e);
      a && a.onWillReceiveMessage && a.onWillReceiveMessage(n), this._debugAdapters.get(e)?.sendMessage(n);
    }
    $stopDASession(e) {
      const n = this._debugAdaptersTrackers.get(e);
      this._debugAdaptersTrackers.delete(e), n && n.onWillStopSession && n.onWillStopSession();
      const a = this._debugAdapters.get(e);
      return this._debugAdapters.delete(e), a ? a.stopSession() : Promise.resolve(void 0);
    }
    $acceptBreakpointsDelta(e) {
      const n = [],
        a = [],
        r = [];
      if (e.added) for (const s of e.added) {
        const o = s.id;
        if (o && !this._breakpoints.has(o)) {
          let i;
          if (s.type === "function") i = new dm(s.functionName, s.enabled, s.condition, s.hitCondition, s.logMessage, s.mode);else if (s.type === "data") i = new SE(s.label, s.dataId, s.canPersist, s.enabled, s.hitCondition, s.condition, s.logMessage, s.mode);else {
            const l = A.revive(s.uri);
            i = new cm(new jt(l, new Ye(s.line, s.character)), s.enabled, s.condition, s.hitCondition, s.logMessage, s.mode);
          }
          hNe(i, o), this._breakpoints.set(o, i), n.push(i);
        }
      }
      if (e.removed) for (const s of e.removed) {
        const o = this._breakpoints.get(s);
        o && (this._breakpoints.delete(s), a.push(o));
      }
      if (e.changed) {
        for (const s of e.changed) if (s.id) {
          const o = this._breakpoints.get(s.id);
          if (o) {
            if (o instanceof dm && s.type === "function") {
              const i = o;
              i.enabled = s.enabled, i.condition = s.condition, i.hitCondition = s.hitCondition, i.logMessage = s.logMessage, i.functionName = s.functionName;
            } else if (o instanceof cm && s.type === "source") {
              const i = o;
              i.enabled = s.enabled, i.condition = s.condition, i.hitCondition = s.hitCondition, i.logMessage = s.logMessage, i.location = new jt(A.revive(s.uri), new Ye(s.line, s.character));
            }
            r.push(o);
          }
        }
      }
      this.fireBreakpointChanges(n, a, r);
    }
    async $acceptStackFrameFocus(e) {
      let n;
      if (e) {
        const a = await this.getSession(e.sessionId);
        e.kind === "thread" ? n = new Zq(a.api, e.threadId) : n = new Qq(a.api, e.threadId, e.frameId);
      }
      this._activeStackItem = n, this._onDidChangeActiveStackItem.fire(this._activeStackItem);
    }
    $provideDebugConfigurations(e, n, a) {
      return at(async () => {
        const r = this.getConfigProviderByHandle(e);
        if (!r) throw new Error("no DebugConfigurationProvider found");
        if (!r.provideDebugConfigurations) throw new Error("DebugConfigurationProvider has no method provideDebugConfigurations");
        const s = await this.getFolder(n);
        return r.provideDebugConfigurations(s, a);
      }).then(r => {
        if (!r) throw new Error("nothing returned from DebugConfigurationProvider.provideDebugConfigurations");
        return r;
      });
    }
    $resolveDebugConfiguration(e, n, a, r) {
      return at(async () => {
        const s = this.getConfigProviderByHandle(e);
        if (!s) throw new Error("no DebugConfigurationProvider found");
        if (!s.resolveDebugConfiguration) throw new Error("DebugConfigurationProvider has no method resolveDebugConfiguration");
        const o = await this.getFolder(n);
        return s.resolveDebugConfiguration(o, a, r);
      });
    }
    $resolveDebugConfigurationWithSubstitutedVariables(e, n, a, r) {
      return at(async () => {
        const s = this.getConfigProviderByHandle(e);
        if (!s) throw new Error("no DebugConfigurationProvider found");
        if (!s.resolveDebugConfigurationWithSubstitutedVariables) throw new Error("DebugConfigurationProvider has no method resolveDebugConfigurationWithSubstitutedVariables");
        const o = await this.getFolder(n);
        return s.resolveDebugConfigurationWithSubstitutedVariables(o, a, r);
      });
    }
    async $provideDebugAdapter(e, n) {
      const a = this.getAdapterDescriptorFactoryByHandle(e);
      if (!a) return Promise.reject(new Error("no adapter descriptor factory found for handle"));
      const r = await this.getSession(n);
      return this.getAdapterDescriptor(a, r).then(s => {
        if (!s) throw new Error(`Couldn't find a debug adapter descriptor for debug type '${r.type}'`);
        return this.convertToDto(s);
      });
    }
    async $acceptDebugSessionStarted(e) {
      const n = await this.getSession(e);
      this._onDidStartDebugSession.fire(n.api);
    }
    async $acceptDebugSessionTerminated(e) {
      const n = await this.getSession(e);
      if (n) {
        this._onDidTerminateDebugSession.fire(n.api), this._debugSessions.delete(n.id);
        for (const [a, r] of this._debugVisualizationElements) r.sessionIds.delete(n.id), r.sessionIds.size === 0 && this._debugVisualizationElements.deleteAndDispose(a);
      }
    }
    async $acceptDebugSessionActiveChanged(e) {
      this._activeDebugSession = e ? await this.getSession(e) : void 0, this._onDidChangeActiveDebugSession.fire(this._activeDebugSession?.api);
    }
    async $acceptDebugSessionNameChanged(e, n) {
      (await this.getSession(e))?._acceptNameChanged(n);
    }
    async $acceptDebugSessionCustomEvent(e, n) {
      const r = {
        session: (await this.getSession(e)).api,
        event: n.event,
        body: n.body
      };
      this._onDidReceiveDebugSessionCustomEvent.fire(r);
    }
    convertToDto(e) {
      if (e instanceof fd) return this.convertExecutableToDto(e);
      if (e instanceof Ed) return this.convertServerToDto(e);
      if (e instanceof A_) return this.convertPipeServerToDto(e);
      if (e instanceof N_) return this.convertImplementationToDto(e);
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
      const n = this._adapterFactories.filter(a => a.type === e);
      if (n.length > 0) return n[0].factory;
    }
    getAdapterDescriptorFactoryByHandle(e) {
      const n = this._adapterFactories.filter(a => a.handle === e);
      if (n.length > 0) return n[0].factory;
    }
    getConfigProviderByHandle(e) {
      const n = this._configProviders.filter(a => a.handle === e);
      if (n.length > 0) return n[0].provider;
    }
    definesDebugType(e, n) {
      if (e.contributes) {
        const a = e.contributes.debuggers;
        if (a && a.length > 0) {
          for (const r of a) if (r.label && r.type && r.type === n) return !0;
        }
      }
      return !1;
    }
    getDebugAdapterTrackers(e) {
      const a = e.configuration.type,
        r = this._trackerFactories.filter(s => s.type === a || s.type === "*").map(s => at(() => s.factory.createDebugAdapterTracker(e.api)).then(o => o, o => null));
      return Promise.race([Promise.all(r).then(s => {
        const o = ka(s);
        if (o.length > 0) return new e2e(o);
      }), new Promise(s => setTimeout(() => s(void 0), 1e3))]).catch(s => {});
    }
    async getAdapterDescriptor(e, n) {
      const a = n.configuration.debugServer;
      if (typeof a == "number") return Promise.resolve(new Ed(a));
      if (e) {
        const s = await this._extensionService.getExtensionRegistry();
        return at(() => e.createDebugAdapterDescriptor(n.api, this.daExecutableFromPackage(n, s))).then(o => {
          if (o) return o;
        });
      }
      const r = await this._extensionService.getExtensionRegistry();
      return Promise.resolve(this.daExecutableFromPackage(n, r));
    }
    daExecutableFromPackage(e, n) {}
    fireBreakpointChanges(e, n, a) {
      (e.length > 0 || n.length > 0 || a.length > 0) && this._onDidChangeBreakpoints.fire(Object.freeze({
        added: e,
        removed: n,
        changed: a
      }));
    }
    async getSession(e) {
      if (e) if (typeof e == "string") {
        const n = this._debugSessions.get(e);
        if (n) return n;
      } else {
        let n = this._debugSessions.get(e.id);
        if (!n) {
          const a = await this.getFolder(e.folderUri),
            r = e.parent ? this._debugSessions.get(e.parent) : void 0;
          n = new Qxe(this._debugServiceProxy, e.id, e.type, e.name, a, e.configuration, r?.api), this._debugSessions.set(n.id, n), this._debugServiceProxy.$sessionCached(n.id);
        }
        return n;
      }
      throw new Error("cannot find session");
    }
    getFolder(e) {
      if (e) {
        const n = A.revive(e);
        return this._workspaceService.resolveWorkspaceFolder(n);
      }
      return Promise.resolve(void 0);
    }
    extensionVisKey(e, n) {
      return `${e}\0${n}`;
    }
    serializeVisualization(e, n) {
      if (n) {
        if ("title" in n && "command" in n) return {
          type: 0
        };
        if ("treeId" in n) return {
          type: 1,
          id: `${e}\0${n.treeId}`
        };
        throw new Error("Unsupported debug visualization type");
      }
    }
    getIconPathOrClass(e) {
      const n = this.getIconUris(e);
      let a, r;
      return "id" in n ? r = dt.asClassName(n) : a = n, {
        iconPath: a,
        iconClass: r
      };
    }
    getIconUris(e) {
      if (e instanceof gt) return {
        id: e.id
      };
      const n = typeof e == "object" && "dark" in e ? e.dark : e,
        a = typeof e == "object" && "light" in e ? e.light : e;
      return {
        dark: typeof n == "string" ? A.file(n) : n,
        light: typeof a == "string" ? A.file(a) : a
      };
    }
  };
NT = J([L(0, ze), L(1, _r), L(2, Xs), L(3, er), L(4, Bi), L(5, Nm), L(6, Mr), L(7, su)], NT);