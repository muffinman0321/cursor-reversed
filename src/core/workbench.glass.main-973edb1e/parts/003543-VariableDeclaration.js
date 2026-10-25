var gmI = class Bfy extends at {
    constructor(e, n) {
      super(), this.launch = e, this.logger = n, this._nextRequestId = 1, this._pendingRequests = new Map(), this._hasAnnouncedRoots = !1, this._roots = [], this._onDidReceiveCancelledNotification = this._register(new Ze()), this.onDidReceiveCancelledNotification = this._onDidReceiveCancelledNotification.event, this._onDidReceiveProgressNotification = this._register(new Ze()), this.onDidReceiveProgressNotification = this._onDidReceiveProgressNotification.event, this._onDidChangeResourceList = this._register(new Ze()), this.onDidChangeResourceList = this._onDidChangeResourceList.event, this._onDidUpdateResource = this._register(new Ze()), this.onDidUpdateResource = this._onDidUpdateResource.event, this._onDidChangeToolList = this._register(new Ze()), this.onDidChangeToolList = this._onDidChangeToolList.event, this._onDidChangePromptList = this._register(new Ze()), this.onDidChangePromptList = this._onDidChangePromptList.event, this._register(e.onDidReceiveMessage(i => this.handleMessage(i))), this._register(eh(i => {
        const r = e.state.read(i).state;
        (r === c3.Kind.Error || r === c3.Kind.Stopped) && this.cancelAllRequests();
      }));
    }
    set roots(e) {
      dm(this._roots, e) || (this._roots = e, this._hasAnnouncedRoots && (this.sendNotification({
        method: "notifications/roots/list_changed"
      }), this._hasAnnouncedRoots = !1));
    }
    get capabilities() {
      return this._serverInit.capabilities;
    }
    static async create(e, n, i, r) {
      const s = new Bfy(n, i),
        o = new Pt();
      try {
        return o.add(new JE()).cancelAndSet(() => {
          i.info("Waiting for server to respond to `initialize` request...");
        }, 5e3), await e.invokeFunction(async l => {
          const c = l.get(_c),
            u = await s.sendRequest({
              method: "initialize",
              params: {
                protocolVersion: J3t.LATEST_PROTOCOL_VERSION,
                capabilities: {
                  roots: {
                    listChanged: !0
                  }
                },
                clientInfo: {
                  name: c.nameLong,
                  version: c.version
                }
              }
            }, r);
          s._serverInit = u, s.sendNotification({
            method: "notifications/initialized"
          });
        }), s;
      } catch (a) {
        throw s.dispose(), a;
      } finally {
        o.dispose();
      }
    }
    async sendRequest(e, n = Qs.None) {
      if (this._store.isDisposed) return Promise.reject(new Mc());
      const i = this._nextRequestId++,
        r = {
          jsonrpc: J3t.JSONRPC_VERSION,
          id: i,
          ...e
        },
        s = new df();
      this._pendingRequests.set(i, {
        promise: s
      });
      const o = n.onCancellationRequested(() => {
        s.isSettled || (this._pendingRequests.delete(i), this.sendNotification({
          method: "notifications/cancelled",
          params: {
            requestId: i
          }
        }), s.cancel()), o.dispose();
      });
      return this.send(r), s.p.finally(() => {
        o.dispose(), this._pendingRequests.delete(i);
      });
    }
    send(e) {
      NDo(this.logger.getLevel(), af.Debug) && this.logger.debug(`[editor -> server] ${JSON.stringify(e)}`), this.launch.send(e);
    }
    async sendRequestPaginated(e, n, i, r = Qs.None) {
      let s = [],
        o;
      do {
        const a = {
            ...i,
            cursor: o
          },
          l = await this.sendRequest({
            method: e,
            params: a
          }, r);
        s = s.concat(n(l)), o = l.nextCursor;
      } while (o !== void 0 && !r.isCancellationRequested);
      return s;
    }
    sendNotification(e) {
      this.send({
        ...e,
        jsonrpc: J3t.JSONRPC_VERSION
      });
    }
    handleMessage(e) {
      NDo(this.logger.getLevel(), af.Debug) && this.logger.debug(`[server <- editor] ${JSON.stringify(e)}`), "id" in e && ("result" in e ? this.handleResult(e) : "error" in e && this.handleError(e)), "method" in e && ("id" in e ? this.handleServerRequest(e) : this.handleServerNotification(e));
    }
    handleResult(e) {
      const n = this._pendingRequests.get(e.id);
      n && (this._pendingRequests.delete(e.id), n.promise.complete(e.result));
    }
    handleError(e) {
      const n = this._pendingRequests.get(e.id);
      n && (this._pendingRequests.delete(e.id), n.promise.error(new iHE(e.error.message, e.error.code, e.error.data)));
    }
    handleServerRequest(e) {
      switch (e.method) {
        case "ping":
          return this.respondToRequest(e, this.handlePing(e));
        case "roots/list":
          return this.respondToRequest(e, this.handleRootsList(e));
        default:
          {
            const n = {
              jsonrpc: J3t.JSONRPC_VERSION,
              id: e.id,
              error: {
                code: J3t.METHOD_NOT_FOUND,
                message: `Method not found: ${e.method}`
              }
            };
            this.send(n);
            break;
          }
      }
    }
    handleServerNotification(e) {
      switch (e.method) {
        case "notifications/message":
          return this.handleLoggingNotification(e);
        case "notifications/cancelled":
          return this._onDidReceiveCancelledNotification.fire(e), this.handleCancelledNotification(e);
        case "notifications/progress":
          this._onDidReceiveProgressNotification.fire(e);
          return;
        case "notifications/resources/list_changed":
          this._onDidChangeResourceList.fire();
          return;
        case "notifications/resources/updated":
          this._onDidUpdateResource.fire(e);
          return;
        case "notifications/tools/list_changed":
          this._onDidChangeToolList.fire();
          return;
        case "notifications/prompts/list_changed":
          this._onDidChangePromptList.fire();
          return;
      }
    }
    handleCancelledNotification(e) {
      const n = this._pendingRequests.get(e.params.requestId);
      n && (this._pendingRequests.delete(e.params.requestId), n.promise.cancel());
    }
    handleLoggingNotification(e) {
      let n = typeof e.params.data == "string" ? e.params.data : JSON.stringify(e.params.data);
      switch (e.params.logger && (n = `${e.params.logger}: ${n}`), e.params?.level) {
        case "debug":
          this.logger.debug(n);
          break;
        case "info":
        case "notice":
          this.logger.info(n);
          break;
        case "warning":
          this.logger.warn(n);
          break;
        case "error":
        case "critical":
        case "alert":
        case "emergency":
          this.logger.error(n);
          break;
        default:
          this.logger.info(n);
          break;
      }
    }
    respondToRequest(e, n) {
      const i = {
        jsonrpc: J3t.JSONRPC_VERSION,
        id: e.id,
        result: n
      };
      this.send(i);
    }
    handlePing(e) {
      return {};
    }
    handleRootsList(e) {
      return this._hasAnnouncedRoots = !0, {
        roots: this._roots
      };
    }
    cancelAllRequests() {
      this._pendingRequests.forEach(e => e.promise.cancel()), this._pendingRequests.clear();
    }
    dispose() {
      this.cancelAllRequests(), super.dispose();
    }
    initialize(e, n) {
      return this.sendRequest({
        method: "initialize",
        params: e
      }, n);
    }
    listResources(e, n) {
      return this.sendRequestPaginated("resources/list", i => i.resources, e, n);
    }
    readResource(e, n) {
      return this.sendRequest({
        method: "resources/read",
        params: e
      }, n);
    }
    listResourceTemplates(e, n) {
      return this.sendRequestPaginated("resources/templates/list", i => i.resourceTemplates, e, n);
    }
    subscribe(e, n) {
      return this.sendRequest({
        method: "resources/subscribe",
        params: e
      }, n);
    }
    unsubscribe(e, n) {
      return this.sendRequest({
        method: "resources/unsubscribe",
        params: e
      }, n);
    }
    listPrompts(e, n) {
      return this.sendRequestPaginated("prompts/list", i => i.prompts, e, n);
    }
    getPrompt(e, n) {
      return this.sendRequest({
        method: "prompts/get",
        params: e
      }, n);
    }
    listTools(e, n) {
      return this.sendRequestPaginated("tools/list", i => i.tools, e, n);
    }
    callTool(e, n) {
      return this.sendRequest({
        method: "tools/call",
        params: e
      }, n);
    }
    setLevel(e, n) {
      return this.sendRequest({
        method: "logging/setLevel",
        params: e
      }, n);
    }
    complete(e, n) {
      return this.sendRequest({
        method: "completion/complete",
        params: e
      }, n);
    }
  },
  uKc = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this._collection = t, this.definition = e, this._delegate = n, this.launchDefinition = i, this._logger = r, this._instantiationService = s, this._launch = this._register(new ei()), this._state = Sc("mcpServerState", {
        state: c3.Kind.Stopped
      }), this._requestHandler = Sc("mcpServerRequestHandler", void 0), this.state = this._state, this.handler = this._requestHandler;
    }
    async start() {
      const t = this._state.get();
      if (!c3.canBeStarted(t.state)) return this._waitForState(c3.Kind.Running, c3.Kind.Error);
      this._launch.value = void 0, this._state.set({
        state: c3.Kind.Starting
      }, void 0), this._logger.info(D(7686, null, this.definition.label));
      try {
        const e = this._delegate.start(this._collection, this.definition, this.launchDefinition);
        return this._launch.value = this.adoptLaunch(e), this._waitForState(c3.Kind.Running, c3.Kind.Error);
      } catch (e) {
        const n = {
          state: c3.Kind.Error,
          message: e instanceof Error ? e.message : String(e)
        };
        return this._state.set(n, void 0), n;
      }
    }
    adoptLaunch(t) {
      const e = new Pt(),
        n = new Al();
      e.add(On(() => n.dispose(!0))), e.add(t), e.add(t.onDidLog(({
        level: s,
        message: o
      }) => {
        dgd(this._logger, s, o);
      }));
      let i = !1;
      e.add(eh(s => {
        const o = t.state.read(s);
        this._state.set(o, void 0), this._logger.info(D(7687, null, c3.toString(o))), o.state === c3.Kind.Running && !i && (i = !0, gmI.create(this._instantiationService, t, this._logger, n.token).then(a => {
          e.isDisposed ? a.dispose() : this._requestHandler.set(a, void 0);
        }, a => {
          e.dispose(), e.isDisposed || (this._logger.error(a), this._state.set({
            state: c3.Kind.Error,
            message: `Could not initialize MCP server: ${a.message}`
          }, void 0));
        }));
      }));
      const r = () => e.dispose();
      return {
        dispose: r,
        [Symbol.dispose]: r,
        object: t
      };
    }
    async stop() {
      this._logger.info(D(7688, null, this.definition.label)), this._launch.value?.object.stop(), await this._waitForState(c3.Kind.Stopped, c3.Kind.Error);
    }
    dispose() {
      this._requestHandler.get()?.dispose(), super.dispose(), this._state.set({
        state: c3.Kind.Stopped
      }, void 0);
    }
    _waitForState(...t) {
      const e = this._state.get();
      return t.includes(e.state) ? Promise.resolve(e) : new Promise(n => {
        const i = eh(r => {
          const s = this._state.read(r);
          t.includes(s.state) && (i.dispose(), n(s));
        });
      });
    }
  };
uKc = Ae([F(5, _n)], uKc);
var vmI = pmI({
    defaultValue: {},
    key: "mcp.trustedCollections"
  }),
  CMb = 3,
  dKc = class extends at {
    constructor(t, e, n, i, r, s, o, a, l) {
      super(), this._instantiationService = t, this._configurationResolverService = e, this._dialogService = n, this._storageService = i, this._productService = r, this._notificationService = s, this._editorService = o, this._workspaceTrustManagementService = a, this._workspaceTrustRequestService = l, this._trustPrompts = new Map(), this._collections = Sc("collections", []), this._delegates = [], this.collections = this._collections, this._collectionToPrefixes = this._collections.map(c => {
        const u = c.map(p => {
            const f = new Bse();
            return f.update(p.id), {
              view: 0,
              hash: f.digest(),
              collection: p
            };
          }),
          d = p => p.hash.slice(p.view, p.view + CMb);
        let h = !1;
        do {
          u.sort((p, f) => d(p).localeCompare(d(f)) || p.collection.id.localeCompare(f.collection.id)), h = !1;
          for (let p = 1; p < u.length; p++) {
            const f = u[p - 1],
              g = u[p];
            d(f) === d(g) && g.view + CMb < g.hash.length && (g.view++, h = !0);
          }
        } while (h);
        return Object.fromEntries(u.map(p => [p.collection.id, d(p) + "."]));
      }), this._workspaceStorage = new A1(() => this._register(this._instantiationService.createInstance(Rjn, 1, 0))), this._profileStorage = new A1(() => this._register(this._instantiationService.createInstance(Rjn, 0, 0))), this._trustMemento = new A1(() => this._register(vmI(-1, 1, this._storageService))), this._lazyCollectionsToUpdate = new Set(), this._ongoingLazyActivations = Sc(this, 0), this.lazyCollectionState = ea(c => this._ongoingLazyActivations.read(c) > 0 ? 1 : this._collections.read(c).some(d => d.lazy && d.lazy.isCached === !1) ? 0 : 2), this._onDidChangeInputs = this._register(new Ze()), this.onDidChangeInputs = this._onDidChangeInputs.event;
    }
    get delegates() {
      return this._delegates;
    }
    registerDelegate(t) {
      return this._delegates.push(t), this._delegates.sort((e, n) => n.priority - e.priority), {
        dispose: () => {
          const e = this._delegates.indexOf(t);
          e !== -1 && this._delegates.splice(e, 1);
        }
      };
    }
    registerCollection(t) {
      const e = this._collections.get(),
        n = e.find(i => i.lazy && i.id === t.id);
      return n ? (this._lazyCollectionsToUpdate.add(t.id), this._collections.set(e.map(i => i === n ? t : i), void 0)) : this._collections.set([...e, t], void 0), {
        dispose: () => {
          const i = this._collections.get();
          this._collections.set(i.filter(r => r !== t), void 0);
        }
      };
    }
    collectionToolPrefix(t) {
      return this._collectionToPrefixes.map(e => e[t.id] ?? "");
    }
    async discoverCollections() {
      const t = this._collections.get().filter(i => i.lazy && !i.lazy.isCached);
      this._ongoingLazyActivations.set(this._ongoingLazyActivations.get() + 1, void 0), await Promise.all(t.map(i => i.lazy?.load())).finally(() => {
        this._ongoingLazyActivations.set(this._ongoingLazyActivations.get() - 1, void 0);
      });
      const e = [],
        n = this._collections.get();
      for (const i of t) {
        const r = n.find(s => s.id === i.id);
        r && (r.lazy ? r.lazy.removed?.() : e.push(r));
      }
      return e;
    }
    _getInputStorage(t) {
      return t === 1 ? this._workspaceStorage.value : this._profileStorage.value;
    }
    _getInputStorageInConfigTarget(t) {
      return this._getInputStorage(t === 5 || t === 6 ? 1 : 0);
    }
    async clearSavedInputs(t, e) {
      const n = this._getInputStorage(t);
      e ? await n.clear(e) : n.clearAll(), this._onDidChangeInputs.fire();
    }
    async editSavedInput(t, e, n, i) {
      const r = this._getInputStorageInConfigTarget(i),
        s = dMe.parse(t),
        a = (await r.getMap())[t].value;
      await this._configurationResolverService.resolveWithInteraction(e, s, n, a ? {
        [t.slice(2, -1)]: a
      } : {}, i), await this._updateStorageWithExpressionInputs(r, s);
    }
    getSavedInputs(t) {
      return this._getInputStorage(t).getMap();
    }
    resetTrust() {
      this._trustMemento.value.set({}, void 0);
    }
    getTrust(t) {
      return ea(e => {
        const n = this._collections.read(e).find(r => r.id === t.id);
        if (!n || n.isTrustedByDefault) return !0;
        const i = this._trustMemento.value.read(e);
        return i.hasOwnProperty(n.id) ? i[n.id] : void 0;
      });
    }
    _promptForTrust(t) {
      let e = this._trustPrompts.get(t.id);
      return e ??= this._promptForTrustOpenDialog(t).finally(() => {
        this._trustPrompts.delete(t.id);
      }), this._trustPrompts.set(t.id, e), e;
    }
    async _promptForTrustOpenDialog(t) {
      const e = t.presentation?.origin,
        n = e ? `[\`${Ta(e)}\`](${e})` : t.label;
      return (await this._dialogService.prompt({
        message: D(7676, null, t.label),
        custom: {
          markdownDetails: [{
            markdown: new zg(D(7677, null, this._productService.nameShort, t.label, t.serverDefinitions.get().map(r => r.label).join("`, `"), n)),
            dismissOnLinkClick: !0
          }]
        },
        buttons: [{
          label: D(7678, null),
          run: () => !0
        }, {
          label: D(7679, null),
          run: () => !1
        }]
      })).result;
    }
    async _updateStorageWithExpressionInputs(t, e) {
      const n = {},
        i = {};
      for (const [r, s] of e.resolved()) s.input?.type === "promptString" && s.input.password ? n[r.id] = s : i[r.id] = s;
      t.setPlainText(i), await t.setSecrets(n), this._onDidChangeInputs.fire();
    }
    async _replaceVariablesInLaunch(t, e) {
      if (!t.variableReplacement) return e;
      const {
          section: n,
          target: i,
          folder: r
        } = t.variableReplacement,
        s = this._getInputStorageInConfigTarget(i),
        o = await s.getMap(),
        a = dMe.parse(e);
      for (const l of a.unresolved()) o.hasOwnProperty(l.id) && a.resolve(l, o[l.id]);
      return await this._configurationResolverService.resolveWithInteraction(r, a, n, void 0, i), await this._updateStorageWithExpressionInputs(s, a), await this._configurationResolverService.resolveAsync(r, a);
    }
    async resolveConnection({
      collectionRef: t,
      definitionRef: e,
      forceTrust: n,
      logger: i
    }) {
      const r = this._collections.get().find(l => l.id === t.id),
        s = r?.serverDefinitions.get().find(l => l.id === e.id);
      if (!r || !s) throw new Error(`Collection or definition not found for ${t.id} and ${e.id}`);
      if (r.scope === 1 && !this._workspaceTrustManagementService.isWorkspaceTrusted() && !(await this._workspaceTrustRequestService.requestWorkspaceTrust({
        message: D(7680, null)
      }))) return;
      const o = this._delegates.find(l => l.canStart(r, s));
      if (!o) throw new Error("No delegate found that can handle the connection");
      if (!r.isTrustedByDefault) {
        const l = this._trustMemento.value.get(),
          c = l.hasOwnProperty(r.id) ? l[r.id] : void 0;
        if (!c) if (c === void 0 || n) {
          const u = await this._promptForTrust(r);
          if (u !== void 0 && this._trustMemento.value.set({
            ...l,
            [r.id]: u
          }, void 0), !u) return;
        } else return;
      }
      let a;
      try {
        a = await this._replaceVariablesInLaunch(s, s.launch);
      } catch (l) {
        this._notificationService.notify({
          severity: ii.Error,
          message: D(7681, null, s.label, String(l)),
          actions: {
            primary: r.presentation?.origin && [{
              id: "mcp.launchError.openConfig",
              class: void 0,
              enabled: !0,
              tooltip: "",
              label: D(7682, null),
              run: () => this._editorService.openEditor({
                resource: r.presentation.origin,
                options: {
                  selection: s.presentation?.origin?.range
                }
              })
            }]
          }
        });
        return;
      }
      return this._instantiationService.createInstance(uKc, r, s, o, a, i);
    }
  };
dKc = Ae([F(0, _n), F(1, rme), F(2, ud), F(3, yi), F(4, _c), F(5, $r), F(6, mr), F(7, NM), F(8, zCe)], dKc), E(), Xn(), vs(), Rk(), Ve(), sp(), Qc(), Lt(), kt(), Xi(), au(), E(), kt(), qt(), Ve(), Un();
var TMb;
(t => {
  function e(n) {
    switch (n.type) {
      case "extension":
        return `extension:${n.extensionId.value}`;
      case "mcp":
        return `mcp:${n.collectionId}:${n.definitionId}`;
      case "internal":
        return "internal";
    }
  }
  t.toKey = e;
})(TMb || (TMb = {}));
var EMb = Qn("ILanguageModelToolsService"),
  _mI = class extends at {
    constructor() {
      super(...arguments), this._tools = new Map(), this._onDidChangeTools = this._register(new Ze()), this.onDidChangeTools = this._onDidChangeTools.event;
    }
    registerToolData(t) {
      const e = new Pt(),
        n = this._tools.get(t.id) ?? {
          data: t
        };
      return n.data = t, this._tools.set(t.id, n), this._onDidChangeTools.fire(), e.add(On(() => {
        this._tools.get(t.id)?.data === t && (this._tools.delete(t.id), this._onDidChangeTools.fire());
      })), e;
    }
    registerToolImplementation(t, e) {
      const n = new Pt(),
        i = this._tools.get(t);
      return i && (i.impl = e, this._onDidChangeTools.fire(), n.add(On(() => {
        i.impl === e && (i.impl = void 0, this._onDidChangeTools.fire());
      }))), n;
    }
    getTools() {
      return [...this._tools.values()].map(t => t.data);
    }
    getTool(t) {
      return this._tools.get(t)?.data;
    }
    getToolByName(t) {
      for (const e of this._tools.values()) if (e.data.toolReferenceName === t || e.data.displayName === t) return e.data;
    }
    async invokeTool(t, e, n) {
      const i = this._tools.get(t.toolId)?.impl;
      if (!i) throw new Error(`Unknown tool: ${t.toolId}`);
      return i.invoke(t, e, n);
    }
    setToolAutoConfirmation() {}
    resetToolAutoConfirmation() {}
    cancelToolCallsForRequest() {}
  };
Cn(EMb, _mI, 1), E(), Xn(), PM(), fo(), Ve(), hu(), Qc(), Rr(), Sn(), ds(), Xi(), er(), zv(), wr(), id(), aN(), Gs(), Lt(), kt(), $o();
var IMb = /[^a-z0-9_-]/gi,
  XXs = class extends at {
    constructor(t, e) {
      super(), this.didChange = !1, this.cache = new Mv(128), this.extensionServers = new Map();
      const n = "mcpToolCache";
      this._register(e.onWillSaveState(() => {
        this.didChange && (e.store(n, {
          extensionServers: [...this.extensionServers],
          serverTools: this.cache.toJSON()
        }, t, 1), this.didChange = !1);
      }));
      try {
        const i = e.getObject(n, t);
        this.extensionServers = new Map(i?.extensionServers ?? []), i?.serverTools?.forEach(([r, s]) => this.cache.set(r, s));
      } catch {}
    }
    reset() {
      this.cache.clear(), this.extensionServers.clear(), this.didChange = !0;
    }
    getTools(t) {
      return this.cache.get(t)?.tools;
    }
    storeTools(t, e) {
      this.cache.set(t, {
        ...this.cache.get(t),
        tools: e
      }), this.didChange = !0;
    }
    getServers(t) {
      return this.extensionServers.get(t);
    }
    storeServers(t, e) {
      e ? this.extensionServers.set(t, e) : this.extensionServers.delete(t), this.didChange = !0;
    }
  };
XXs = Ae([F(1, yi)], XXs);
var hKc = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
    super(), this.collection = t, this.definition = e, this._requiresExtensionActivation = i, this._toolCache = r, this._mcpRegistry = s, this._extensionService = a, this._loggerService = l, this._outputService = c, this._telemetryService = u, this._commandService = d, this._instantiationService = h, this._connectionSequencer = new pAe(), this._connection = this._register(Voi(this, void 0)), this.connection = this._connection, this.connectionState = ea(g => this._connection.read(g)?.state.read(g) ?? {
      state: c3.Kind.Stopped
    }), this.toolsFromServerPromise = Sc(this, void 0), this.toolsFromServer = ea(g => this.toolsFromServerPromise.read(g)?.promiseResult.read(g)?.data), this.toolsState = ea(g => {
      const _ = this.toolsFromServerPromise.read(g),
        b = this.connectionState.read(g);
      if (c3.canBeStarted(b.state) && !_) return this.toolsFromCache ? 1 : 0;
      const S = _?.promiseResult.read(g);
      return S ? S.error ? this.toolsFromCache ? 1 : 0 : 4 : this.toolsFromCache ? 3 : 2;
    }), this._loggerId = `mcpServer.${e.id}`, this._logger = this._register(l.createLogger(this._loggerId, {
      hidden: !0,
      name: `MCP: ${e.label}`
    })), this._register(On(() => {
      l.deregisterLogger(this._loggerId);
    }));
    const p = n ? Sc(this, n.map(g => ({
      uri: g,
      name: Ta(g)
    }))) : qv(this, o.onDidChangeWorkspaceFolders, () => o.getWorkspace().folders);
    this._register(BI(g => {
      const _ = this._connection.read(g)?.handler.read(g);
      _ && (_.roots = p.read(g).map(b => ({
        uri: b.uri.toString(),
        name: b.name
      })));
    })), this._register(BI((g, _) => {
      const b = this._connection.read(g)?.handler.read(g);
      b ? this.populateLiveData(b, _) : this.resetLiveData();
    })), this._register(eh(g => {
      const _ = this.toolsFromServer.read(g);
      _ && this._toolCache.storeTools(e.id, _);
    }));
    const f = this._mcpRegistry.collectionToolPrefix(this.collection);
    this.tools = ea(g => {
      const b = this.toolsFromServer.read(g) ?? this.toolsFromCache ?? [],
        y = f.read(g);
      return b.map(S => new bmI(this, y, S));
    });
  }
  get toolsFromCache() {
    return this._toolCache.getTools(this.definition.id);
  }
  get trusted() {
    return this._mcpRegistry.getTrust(this.collection);
  }
  showOutput() {
    this._loggerService.setVisibility(this._loggerId, !0), this._outputService.showChannel(this._loggerId);
  }
  start(t) {
    return this._connectionSequencer.queue(async () => {
      const e = Q$E(this.collection.id.slice(tHE.length));
      if (this._requiresExtensionActivation && !this._extensionService.activationEventIsDone(e) && (await this._extensionService.activateByEvent(e), await Promise.all(this._mcpRegistry.delegates.map(s => s.waitForInitialProviderPromises())), this._store.isDisposed)) return {
        state: c3.Kind.Stopped
      };
      let n = this._connection.get();
      if (n && c3.canBeStarted(n.state.get().state) && (n.dispose(), n = void 0, this._connection.set(n, void 0)), !n) {
        if (n = await this._mcpRegistry.resolveConnection({
          logger: this._logger,
          collectionRef: this.collection,
          definitionRef: this.definition,
          forceTrust: t
        }), !n) return {
          state: c3.Kind.Stopped
        };
        if (this._store.isDisposed) return n.dispose(), {
          state: c3.Kind.Stopped
        };
        this._connection.set(n, void 0);
      }
      const i = Date.now();
      return await n.start();
    });
  }
  stop() {
    return this._connection.get()?.stop() || Promise.resolve();
  }
  resetLiveData() {
    vf(t => {
      this.toolsFromServerPromise.set(void 0, t);
    });
  }
  async _normalizeTool(t) {
    const e = {
      ...t,
      serverToolName: t.name
    };
    e.description || (this._logger.warn(`Tool ${e.name} does not have a description. Tools must be accurately described to be called`), e.description = "<empty>"), IMb.test(e.name) && (this._logger.warn(`Tool ${JSON.stringify(e.name)} is invalid. Tools names may only contain [a-z0-9_-]`), e.name = e.name.replace(IMb, "_"));
    let n = [];
    const i = JSON.stringify(e.inputSchema);
    try {
      const o = st.parse("https://json-schema.org/draft-07/schema");
      n = (await this._commandService.executeCommand("json.validate", o, i)) || [];
    } catch {}
    if (!n.length) return e;
    const r = Ail(i);
    return {
      error: n.map(o => {
        const a = sof(r, o.range[0].character),
          l = a && `/${rof(a).join("/")}`;
        return o.message + (l ? ` (at ${l})` : "");
      })
    };
  }
  async _getValidatedTools(t, e) {
    let n = "";
    const i = await Promise.all(e.map(s => this._normalizeTool(s))),
      r = [];
    for (const [s, o] of i.entries()) if ("error" in o) {
      n += D(7683, null, e[s].name) + `
`;
      for (const a of o.error) n += `	- ${a}
`;
      n += `	- Schema: ${JSON.stringify(e[s].inputSchema)}

`;
    } else r.push(o);
    return n && (t.logger.warn(`${e.length - r.length} tools have invalid JSON schemas and will be omitted`), ymI(this._instantiationService, this.definition.label, n)), r;
  }
  populateLiveData(t, e) {
    const n = new Al();
    e.add(On(() => n.dispose(!0)));
    const i = s => {
      const o = t.capabilities.tools ? t.listTools({}, n.token) : Promise.resolve([]),
        a = o.then(async l => (t.logger.info(`Discovered ${l.length} tools`), this._getValidatedTools(t, l)));
      return this.toolsFromServerPromise.set(new DVo(a), s), [o];
    };
    e.add(t.onDidChangeToolList(() => {
      t.logger.info("Tool list changed, refreshing tools..."), i(void 0);
    }));
    let r;
    vf(s => {
      r = i(s);
    }), Promise.all(r).then(([s]) => {});
  }
  async callOn(t, e = Qs.None) {
    await this.start();
    let n = !1,
      i;
    const r = new Promise((s, o) => {
      i = eh(a => {
        const l = this._connection.read(a);
        if (!l || n) return;
        const c = l.handler.read(a);
        if (!c) {
          const u = l.state.read(a);
          if (u.state === c3.Kind.Error) {
            o(new rSb(`MCP server could not be started: ${u.message}`));
            return;
          } else if (u.state === c3.Kind.Stopped) {
            o(new rSb("MCP server has stopped"));
            return;
          } else return;
        }
        s(t(c)), n = !0;
      });
    });
    return zN(r, e).finally(() => i.dispose());
  }
};
hKc = Ae([F(5, lsn), F(6, kr), F(7, nd), F(8, gA), F(9, KT), F(10, Ov), F(11, sr), F(12, _n)], hKc);
var bmI = class {
  constructor(t, e, n) {
    this._server = t, this._definition = n, this.id = (e + n.name).replaceAll(".", "_");
  }
  get definition() {
    return this._definition;
  }
  call(t, e) {
    const n = this._definition.serverToolName ?? this._definition.name;
    return this._server.callOn(i => i.callTool({
      name: n,
      arguments: t
    }), e);
  }
};
function ymI(t, e, n) {
  t.invokeFunction(i => {
    const r = i.get($r),
      s = i.get(mr);
    r.notify({
      severity: ii.Warning,
      message: D(7684, null, e),
      actions: {
        primary: [{
          class: void 0,
          enabled: !0,
          id: "mcpBadSchema.show",
          tooltip: "",
          label: D(7685, null),
          run: () => {
            s.openEditor({
              resource: void 0,
              contents: n
            });
          }
        }]
      }
    });
  });
}
var pKc = class extends at {
  constructor(t, e, n, i) {
    super(), this._instantiationService = t, this._mcpRegistry = e, this._toolsService = n, this._logService = i, this._servers = Sc(this, []), this.servers = this._servers.map(s => s.map(o => o.object)), this.userCache = this._register(t.createInstance(XXs, 0)), this.workspaceCache = this._register(t.createInstance(XXs, 1));
    const r = this._store.add(new Wu(() => this._updateCollectedServers(), 500));
    this._register(eh(s => {
      for (const o of this._mcpRegistry.collections.read(s)) o.serverDefinitions.read(s);
      r.schedule(500);
    }));
  }
  get lazyCollectionState() {
    return this._mcpRegistry.lazyCollectionState;
  }
  resetCaches() {
    this.userCache.reset(), this.workspaceCache.reset();
  }
  async activateCollections() {
    const t = await this._mcpRegistry.discoverCollections(),
      e = new Set(t.map(i => i.id));
    this._updateCollectedServers();
    const n = [];
    for (const {
      object: i
    } of this._servers.get()) e.has(i.collection.id) && i.toolsState.get() === 0 && n.push(i.start());
    await Promise.all(n);
  }
  _syncTools(t, e) {
    const n = new Map();
    e.add(eh(i => {
      const r = new Set(n.keys());
      for (const s of t.tools.read(i)) {
        const o = n.get(s.id),
          a = this._mcpRegistry.collections.read(i).find(c => c.id === t.collection.id),
          l = {
            id: s.id,
            source: {
              type: "mcp",
              collectionId: t.collection.id,
              definitionId: t.definition.id
            },
            icon: yt.tools,
            displayName: s.definition.name,
            toolReferenceName: s.definition.name,
            modelDescription: s.definition.description ?? "",
            userDescription: s.definition.description ?? "",
            inputSchema: s.definition.inputSchema,
            canBeReferencedInPrompt: !0,
            supportsToolPicker: !0,
            runsInWorkspace: a?.scope === 1 || !!a?.remoteAuthority,
            tags: ["mcp"]
          };
        o ? (Jh(o.toolData, l) || (o.toolData = l, o.toolDispose.dispose(), o.toolDispose = this._toolsService.registerToolData(l)), r.delete(s.id)) : n.set(s.id, {
          toolData: l,
          toolDispose: this._toolsService.registerToolData(l),
          implDispose: this._toolsService.registerToolImplementation(s.id, this._instantiationService.createInstance(mKc, s, t))
        });
      }
      for (const s of r) {
        const o = n.get(s);
        o && (o.toolDispose.dispose(), o.implDispose.dispose(), n.delete(s));
      }
    })), e.add(On(() => {
      for (const i of n.values()) i.toolDispose.dispose(), i.implDispose.dispose();
    }));
  }
  _updateCollectedServers() {
    const t = this._mcpRegistry.collections.get().flatMap(s => s.serverDefinitions.get().map(o => ({
        serverDefinition: o,
        collectionDefinition: s
      }))),
      e = new Set(t),
      n = this._servers.get(),
      i = [],
      r = (s, o) => {
        e.delete(s), i.push(o);
        const a = o.object.connection.get();
        a && !MKs.equals(a.definition, s.serverDefinition) && (o.object.stop(), this._logService.debug(`MCP server ${o.object.definition.id} stopped because the definition changed`));
      };
    for (const s of n) {
      const o = t.find(a => SmI(s.object, a));
      o ? r(o, s) : s.dispose();
    }
    for (const s of e) {
      const o = new Pt(),
        a = this._instantiationService.createInstance(hKc, s.collectionDefinition, s.serverDefinition, s.serverDefinition.roots, !!s.collectionDefinition.lazy, s.collectionDefinition.scope === 1 ? this.workspaceCache : this.userCache);
      o.add(a), this._syncTools(a, o);
      const l = () => o.dispose();
      i.push({
        object: a,
        dispose: l,
        [Symbol.dispose]: l
      });
    }
    vf(s => {
      this._servers.set(i, s);
    });
  }
  dispose() {
    this._servers.get().forEach(t => t.dispose()), super.dispose();
  }
};
pKc = Ae([F(0, _n), F(1, lsn), F(2, EMb), F(3, Ni)], pKc);
function SmI(t, e) {
  return t.collection.id === e.collectionDefinition.id && t.definition.id === e.serverDefinition.id;
}
var mKc = class {
  constructor(t, e, n) {
    this._tool = t, this._server = e, this._productService = n;
  }
  async prepareToolInvocation(t) {
    const e = this._tool,
      n = this._server,
      i = D(7689, null, "$(info)", n.definition.label, this._productService.nameShort);
    return {
      confirmationMessages: {
        title: D(7690, null, e.definition.name, n.definition.label),
        message: new zg(D(7691, null, e.definition.description, i), {
          supportThemeIcons: !0
        }),
        allowAutoConfirm: !0
      },
      invocationMessage: new zg(D(7692, null, e.definition.name, n.definition.label)),
      pastTenseMessage: new zg(D(7693, null, e.definition.name, n.definition.label)),
      toolSpecificData: {
        kind: "input",
        rawInput: t
      }
    };
  }
  async invoke(t, e, n) {
    const i = {
        content: []
      },
      r = [],
      s = await this._tool.call(t.parameters, n);
    for (const o of s.content) o.type === "text" && (i.content.push({
      kind: "text",
      value: o.text
    }), r.push(o.text));
    return i.toolResultDetails = {
      input: JSON.stringify(t.parameters, void 0, 2),
      output: r.join(`
`)
    }, i;
  }
};
mKc = Ae([F(2, _c)], mKc), Cn(lsn, dKc, 1), Cn(nHE, pKc, 1), Cn(hmI, aKc, 1), E(), sa(), E(), lul(), Ng(), Xn(), mp(), bi(), Ve(), VAe(), Gl(), Yi(), JR(), Ri(), Sn(), ta(), Mu(), aI(), Cy(), fs(), Xi(), Gs(), E();
var QXs = 6e4,
  kmI = 360 * 60,
  wmI = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6
  },
  CmI = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  xMb = new Map();