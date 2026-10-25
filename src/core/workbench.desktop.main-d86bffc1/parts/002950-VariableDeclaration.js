var fxm = "mcpEncryptionKey",
  REr = "AES-GCM",
  Srk = 256,
  krk = 12,
  ICa = 1,
  vxm = "mcpInputs",
  Tin = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this._scope = e, this._storageService = n, this._secretStorageService = i, this._logService = r, this._secretsSealerSequencer = new see(), this._getEncryptionKey = new zf(() => Tin.secretSequencer.queue(async () => {
        const s = await this._secretStorageService.get(fxm);
        if (s) try {
          const c = JSON.parse(s);
          return await crypto.subtle.importKey("jwk", c, REr, !1, ["encrypt", "decrypt"]);
        } catch {}
        const o = await crypto.subtle.generateKey({
            name: REr,
            length: Srk
          }, !0, ["encrypt", "decrypt"]),
          a = await crypto.subtle.exportKey("jwk", o);
        return await this._secretStorageService.set(fxm, JSON.stringify(a)), o;
      })), this._didChange = !1, this._record = new zf(() => {
        const s = this._storageService.getObject(vxm, this._scope);
        return s?.version === ICa ? {
          ...s
        } : {
          version: ICa,
          values: {}
        };
      }), this._register(n.onWillSaveState(() => {
        this._didChange && (this._storageService.store(vxm, {
          version: ICa,
          values: this._record.value.values,
          secrets: this._record.value.secrets
        }, this._scope, t), this._didChange = !1);
      }));
    }
    clearAll() {
      this._record.value.values = {}, this._record.value.secrets = void 0, this._record.value.unsealedSecrets = void 0, this._didChange = !0;
    }
    async clear(e) {
      const t = await this._unsealSecrets();
      delete this._record.value.values[e], this._didChange = !0, t.hasOwnProperty(e) && (delete t[e], await this._sealSecrets());
    }
    async getMap() {
      const e = await this._unsealSecrets();
      return {
        ...this._record.value.values,
        ...e
      };
    }
    async setPlainText(e) {
      Object.assign(this._record.value.values, e), this._didChange = !0;
    }
    async setSecrets(e) {
      const t = await this._unsealSecrets();
      Object.assign(t, e), await this._sealSecrets();
    }
    async _sealSecrets() {
      const e = await this._getEncryptionKey.value;
      return this._secretsSealerSequencer.queue(async () => {
        if (!this._record.value.unsealedSecrets || Ofe(this._record.value.unsealedSecrets)) {
          this._record.value.secrets = void 0;
          return;
        }
        const t = JSON.stringify(this._record.value.unsealedSecrets),
          n = crypto.getRandomValues(new Uint8Array(krk)),
          i = await crypto.subtle.encrypt({
            name: REr,
            iv: n.buffer
          }, e, new TextEncoder().encode(t).buffer),
          r = vx(Ai.wrap(new Uint8Array(i)));
        this._record.value.secrets = {
          iv: vx(Ai.wrap(n)),
          value: r
        }, this._didChange = !0;
      });
    }
    async _unsealSecrets() {
      if (!this._record.value.secrets) return this._record.value.unsealedSecrets ??= {};
      if (this._record.value.unsealedSecrets) return this._record.value.unsealedSecrets;
      try {
        const e = await this._getEncryptionKey.value,
          t = iN(this._record.value.secrets.iv),
          n = iN(this._record.value.secrets.value),
          i = await crypto.subtle.decrypt({
            name: REr,
            iv: t.buffer
          }, e, n.buffer),
          r = JSON.parse(new TextDecoder().decode(i));
        return this._record.value.unsealedSecrets = r, r;
      } catch (e) {
        this._logService.warn("Error unsealing MCP secrets", e), this._record.value.secrets = void 0;
      }
      return {};
    }
  };
Tin.secretSequencer = new see(), Tin = re([C(2, _n), C(3, Mxt), C(4, Gn)], Tin), I(), Lr(), we(), Ya(), ut(), nt(), Xn(), I(), br(), gn(), Lr(), ii(), Ct(), we(), Ya(), Xn(), Xa(), I();
var kct;
(e => {
  e.LATEST_PROTOCOL_VERSION = "2024-11-05", e.JSONRPC_VERSION = "2.0", e.PARSE_ERROR = -32700, e.INVALID_REQUEST = -32600, e.METHOD_NOT_FOUND = -32601, e.INVALID_PARAMS = -32602, e.INTERNAL_ERROR = -32603;
})(kct || (kct = {}));
var wrk = class Ntg extends Ee {
    constructor(t, n) {
      super(), this.launch = t, this.logger = n, this._nextRequestId = 1, this._pendingRequests = new Map(), this._hasAnnouncedRoots = !1, this._roots = [], this._onDidReceiveCancelledNotification = this._register(new be()), this.onDidReceiveCancelledNotification = this._onDidReceiveCancelledNotification.event, this._onDidReceiveProgressNotification = this._register(new be()), this.onDidReceiveProgressNotification = this._onDidReceiveProgressNotification.event, this._onDidChangeResourceList = this._register(new be()), this.onDidChangeResourceList = this._onDidChangeResourceList.event, this._onDidUpdateResource = this._register(new be()), this.onDidUpdateResource = this._onDidUpdateResource.event, this._onDidChangeToolList = this._register(new be()), this.onDidChangeToolList = this._onDidChangeToolList.event, this._onDidChangePromptList = this._register(new be()), this.onDidChangePromptList = this._onDidChangePromptList.event, this._register(t.onDidReceiveMessage(i => this.handleMessage(i))), this._register(Kc(i => {
        const r = t.state.read(i).state;
        (r === $A.Kind.Error || r === $A.Kind.Stopped) && this.cancelAllRequests();
      }));
    }
    set roots(t) {
      nh(this._roots, t) || (this._roots = t, this._hasAnnouncedRoots && (this.sendNotification({
        method: "notifications/roots/list_changed"
      }), this._hasAnnouncedRoots = !1));
    }
    get capabilities() {
      return this._serverInit.capabilities;
    }
    static async create(t, n, i, r) {
      const s = new Ntg(n, i),
        o = new We();
      try {
        return o.add(new CI()).cancelAndSet(() => {
          i.info("Waiting for server to respond to `initialize` request...");
        }, 5e3), await t.invokeFunction(async c => {
          const l = c.get(Ko),
            u = await s.sendRequest({
              method: "initialize",
              params: {
                protocolVersion: kct.LATEST_PROTOCOL_VERSION,
                capabilities: {
                  roots: {
                    listChanged: !0
                  }
                },
                clientInfo: {
                  name: l.nameLong,
                  version: l.version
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
    async sendRequest(t, n = ur.None) {
      if (this._store.isDisposed) return Promise.reject(new Ml());
      const i = this._nextRequestId++,
        r = {
          jsonrpc: kct.JSONRPC_VERSION,
          id: i,
          ...t
        },
        s = new $p();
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
    send(t) {
      Wrs(this.logger.getLevel(), Nh.Debug) && this.logger.debug(`[editor -> server] ${JSON.stringify(t)}`), this.launch.send(t);
    }
    async sendRequestPaginated(t, n, i, r = ur.None) {
      let s = [],
        o;
      do {
        const a = {
            ...i,
            cursor: o
          },
          c = await this.sendRequest({
            method: t,
            params: a
          }, r);
        s = s.concat(n(c)), o = c.nextCursor;
      } while (o !== void 0 && !r.isCancellationRequested);
      return s;
    }
    sendNotification(t) {
      this.send({
        ...t,
        jsonrpc: kct.JSONRPC_VERSION
      });
    }
    handleMessage(t) {
      Wrs(this.logger.getLevel(), Nh.Debug) && this.logger.debug(`[server <- editor] ${JSON.stringify(t)}`), "id" in t && ("result" in t ? this.handleResult(t) : "error" in t && this.handleError(t)), "method" in t && ("id" in t ? this.handleServerRequest(t) : this.handleServerNotification(t));
    }
    handleResult(t) {
      const n = this._pendingRequests.get(t.id);
      n && (this._pendingRequests.delete(t.id), n.promise.complete(t.result));
    }
    handleError(t) {
      const n = this._pendingRequests.get(t.id);
      n && (this._pendingRequests.delete(t.id), n.promise.error(new SIy(t.error.message, t.error.code, t.error.data)));
    }
    handleServerRequest(t) {
      switch (t.method) {
        case "ping":
          return this.respondToRequest(t, this.handlePing(t));
        case "roots/list":
          return this.respondToRequest(t, this.handleRootsList(t));
        default:
          {
            const n = {
              jsonrpc: kct.JSONRPC_VERSION,
              id: t.id,
              error: {
                code: kct.METHOD_NOT_FOUND,
                message: `Method not found: ${t.method}`
              }
            };
            this.send(n);
            break;
          }
      }
    }
    handleServerNotification(t) {
      switch (t.method) {
        case "notifications/message":
          return this.handleLoggingNotification(t);
        case "notifications/cancelled":
          return this._onDidReceiveCancelledNotification.fire(t), this.handleCancelledNotification(t);
        case "notifications/progress":
          this._onDidReceiveProgressNotification.fire(t);
          return;
        case "notifications/resources/list_changed":
          this._onDidChangeResourceList.fire();
          return;
        case "notifications/resources/updated":
          this._onDidUpdateResource.fire(t);
          return;
        case "notifications/tools/list_changed":
          this._onDidChangeToolList.fire();
          return;
        case "notifications/prompts/list_changed":
          this._onDidChangePromptList.fire();
          return;
      }
    }
    handleCancelledNotification(t) {
      const n = this._pendingRequests.get(t.params.requestId);
      n && (this._pendingRequests.delete(t.params.requestId), n.promise.cancel());
    }
    handleLoggingNotification(t) {
      let n = typeof t.params.data == "string" ? t.params.data : JSON.stringify(t.params.data);
      switch (t.params.logger && (n = `${t.params.logger}: ${n}`), t.params?.level) {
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
    respondToRequest(t, n) {
      const i = {
        jsonrpc: kct.JSONRPC_VERSION,
        id: t.id,
        result: n
      };
      this.send(i);
    }
    handlePing(t) {
      return {};
    }
    handleRootsList(t) {
      return this._hasAnnouncedRoots = !0, {
        roots: this._roots
      };
    }
    cancelAllRequests() {
      this._pendingRequests.forEach(t => t.promise.cancel()), this._pendingRequests.clear();
    }
    dispose() {
      this.cancelAllRequests(), super.dispose();
    }
    initialize(t, n) {
      return this.sendRequest({
        method: "initialize",
        params: t
      }, n);
    }
    listResources(t, n) {
      return this.sendRequestPaginated("resources/list", i => i.resources, t, n);
    }
    readResource(t, n) {
      return this.sendRequest({
        method: "resources/read",
        params: t
      }, n);
    }
    listResourceTemplates(t, n) {
      return this.sendRequestPaginated("resources/templates/list", i => i.resourceTemplates, t, n);
    }
    subscribe(t, n) {
      return this.sendRequest({
        method: "resources/subscribe",
        params: t
      }, n);
    }
    unsubscribe(t, n) {
      return this.sendRequest({
        method: "resources/unsubscribe",
        params: t
      }, n);
    }
    listPrompts(t, n) {
      return this.sendRequestPaginated("prompts/list", i => i.prompts, t, n);
    }
    getPrompt(t, n) {
      return this.sendRequest({
        method: "prompts/get",
        params: t
      }, n);
    }
    listTools(t, n) {
      return this.sendRequestPaginated("tools/list", i => i.tools, t, n);
    }
    callTool(t, n) {
      return this.sendRequest({
        method: "tools/call",
        params: t
      }, n);
    }
    setLevel(t, n) {
      return this.sendRequest({
        method: "logging/setLevel",
        params: t
      }, n);
    }
    complete(t, n) {
      return this.sendRequest({
        method: "completion/complete",
        params: t
      }, n);
    }
  },
  xCa = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this._collection = e, this.definition = t, this._delegate = n, this.launchDefinition = i, this._logger = r, this._instantiationService = s, this._launch = this._register(new on()), this._state = Qo("mcpServerState", {
        state: $A.Kind.Stopped
      }), this._requestHandler = Qo("mcpServerRequestHandler", void 0), this.state = this._state, this.handler = this._requestHandler;
    }
    async start() {
      const e = this._state.get();
      if (!$A.canBeStarted(e.state)) return this._waitForState($A.Kind.Running, $A.Kind.Error);
      this._launch.value = void 0, this._state.set({
        state: $A.Kind.Starting
      }, void 0), this._logger.info(k(7686, null, this.definition.label));
      try {
        const t = this._delegate.start(this._collection, this.definition, this.launchDefinition);
        return this._launch.value = this.adoptLaunch(t), this._waitForState($A.Kind.Running, $A.Kind.Error);
      } catch (t) {
        const n = {
          state: $A.Kind.Error,
          message: t instanceof Error ? t.message : String(t)
        };
        return this._state.set(n, void 0), n;
      }
    }
    adoptLaunch(e) {
      const t = new We(),
        n = new So();
      t.add(en(() => n.dispose(!0))), t.add(e), t.add(e.onDidLog(({
        level: s,
        message: o
      }) => {
        j$c(this._logger, s, o);
      }));
      let i = !1;
      t.add(Kc(s => {
        const o = e.state.read(s);
        this._state.set(o, void 0), this._logger.info(k(7687, null, $A.toString(o))), o.state === $A.Kind.Running && !i && (i = !0, wrk.create(this._instantiationService, e, this._logger, n.token).then(a => {
          t.isDisposed ? a.dispose() : this._requestHandler.set(a, void 0);
        }, a => {
          t.dispose(), t.isDisposed || (this._logger.error(a), this._state.set({
            state: $A.Kind.Error,
            message: `Could not initialize MCP server: ${a.message}`
          }, void 0));
        }));
      }));
      const r = () => t.dispose();
      return {
        dispose: r,
        [Symbol.dispose]: r,
        object: e
      };
    }
    async stop() {
      this._logger.info(k(7688, null, this.definition.label)), this._launch.value?.object.stop(), await this._waitForState($A.Kind.Stopped, $A.Kind.Error);
    }
    dispose() {
      this._requestHandler.get()?.dispose(), super.dispose(), this._state.set({
        state: $A.Kind.Stopped
      }, void 0);
    }
    _waitForState(...e) {
      const t = this._state.get();
      return e.includes(t.state) ? Promise.resolve(t) : new Promise(n => {
        const i = Kc(r => {
          const s = this._state.read(r);
          e.includes(s.state) && (i.dispose(), n(s));
        });
      });
    }
  };
xCa = re([C(5, wt)], xCa);
var Crk = yrk({
    defaultValue: {},
    key: "mcp.trustedCollections"
  }),
  _xm = 3,
  ACa = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c) {
      super(), this._instantiationService = e, this._configurationResolverService = t, this._dialogService = n, this._storageService = i, this._productService = r, this._notificationService = s, this._editorService = o, this._workspaceTrustManagementService = a, this._workspaceTrustRequestService = c, this._trustPrompts = new Map(), this._collections = Qo("collections", []), this._delegates = [], this.collections = this._collections, this._collectionToPrefixes = this._collections.map(l => {
        const u = l.map(g => {
            const f = new Zre();
            return f.update(g.id), {
              view: 0,
              hash: f.digest(),
              collection: g
            };
          }),
          h = g => g.hash.slice(g.view, g.view + _xm);
        let p = !1;
        do {
          u.sort((g, f) => h(g).localeCompare(h(f)) || g.collection.id.localeCompare(f.collection.id)), p = !1;
          for (let g = 1; g < u.length; g++) {
            const f = u[g - 1],
              v = u[g];
            h(f) === h(v) && v.view + _xm < v.hash.length && (v.view++, p = !0);
          }
        } while (p);
        return Object.fromEntries(u.map(g => [g.collection.id, h(g) + "."]));
      }), this._workspaceStorage = new zf(() => this._register(this._instantiationService.createInstance(Tin, 1, 0))), this._profileStorage = new zf(() => this._register(this._instantiationService.createInstance(Tin, 0, 0))), this._trustMemento = new zf(() => this._register(Crk(-1, 1, this._storageService))), this._lazyCollectionsToUpdate = new Set(), this._ongoingLazyActivations = Qo(this, 0), this.lazyCollectionState = Os(l => this._ongoingLazyActivations.read(l) > 0 ? 1 : this._collections.read(l).some(h => h.lazy && h.lazy.isCached === !1) ? 0 : 2), this._onDidChangeInputs = this._register(new be()), this.onDidChangeInputs = this._onDidChangeInputs.event;
    }
    get delegates() {
      return this._delegates;
    }
    registerDelegate(e) {
      return this._delegates.push(e), this._delegates.sort((t, n) => n.priority - t.priority), {
        dispose: () => {
          const t = this._delegates.indexOf(e);
          t !== -1 && this._delegates.splice(t, 1);
        }
      };
    }
    registerCollection(e) {
      const t = this._collections.get(),
        n = t.find(i => i.lazy && i.id === e.id);
      return n ? (this._lazyCollectionsToUpdate.add(e.id), this._collections.set(t.map(i => i === n ? e : i), void 0)) : this._collections.set([...t, e], void 0), {
        dispose: () => {
          const i = this._collections.get();
          this._collections.set(i.filter(r => r !== e), void 0);
        }
      };
    }
    collectionToolPrefix(e) {
      return this._collectionToPrefixes.map(t => t[e.id] ?? "");
    }
    async discoverCollections() {
      const e = this._collections.get().filter(i => i.lazy && !i.lazy.isCached);
      this._ongoingLazyActivations.set(this._ongoingLazyActivations.get() + 1, void 0), await Promise.all(e.map(i => i.lazy?.load())).finally(() => {
        this._ongoingLazyActivations.set(this._ongoingLazyActivations.get() - 1, void 0);
      });
      const t = [],
        n = this._collections.get();
      for (const i of e) {
        const r = n.find(s => s.id === i.id);
        r && (r.lazy ? r.lazy.removed?.() : t.push(r));
      }
      return t;
    }
    _getInputStorage(e) {
      return e === 1 ? this._workspaceStorage.value : this._profileStorage.value;
    }
    _getInputStorageInConfigTarget(e) {
      return this._getInputStorage(e === 5 || e === 6 ? 1 : 0);
    }
    async clearSavedInputs(e, t) {
      const n = this._getInputStorage(e);
      t ? await n.clear(t) : n.clearAll(), this._onDidChangeInputs.fire();
    }
    async editSavedInput(e, t, n, i) {
      const r = this._getInputStorageInConfigTarget(i),
        s = fye.parse(e),
        a = (await r.getMap())[e].value;
      await this._configurationResolverService.resolveWithInteraction(t, s, n, a ? {
        [e.slice(2, -1)]: a
      } : {}, i), await this._updateStorageWithExpressionInputs(r, s);
    }
    getSavedInputs(e) {
      return this._getInputStorage(e).getMap();
    }
    resetTrust() {
      this._trustMemento.value.set({}, void 0);
    }
    getTrust(e) {
      return Os(t => {
        const n = this._collections.read(t).find(r => r.id === e.id);
        if (!n || n.isTrustedByDefault) return !0;
        const i = this._trustMemento.value.read(t);
        return i.hasOwnProperty(n.id) ? i[n.id] : void 0;
      });
    }
    _promptForTrust(e) {
      let t = this._trustPrompts.get(e.id);
      return t ??= this._promptForTrustOpenDialog(e).finally(() => {
        this._trustPrompts.delete(e.id);
      }), this._trustPrompts.set(e.id, t), t;
    }
    async _promptForTrustOpenDialog(e) {
      const t = e.presentation?.origin,
        n = t ? `[\`${_o(t)}\`](${t})` : e.label;
      return (await this._dialogService.prompt({
        message: k(7676, null, e.label),
        custom: {
          markdownDetails: [{
            markdown: new Lc(k(7677, null, this._productService.nameShort, e.label, e.serverDefinitions.get().map(r => r.label).join("`, `"), n)),
            dismissOnLinkClick: !0
          }]
        },
        buttons: [{
          label: k(7678, null),
          run: () => !0
        }, {
          label: k(7679, null),
          run: () => !1
        }]
      })).result;
    }
    async _updateStorageWithExpressionInputs(e, t) {
      const n = {},
        i = {};
      for (const [r, s] of t.resolved()) s.input?.type === "promptString" && s.input.password ? n[r.id] = s : i[r.id] = s;
      e.setPlainText(i), await e.setSecrets(n), this._onDidChangeInputs.fire();
    }
    async _replaceVariablesInLaunch(e, t) {
      if (!e.variableReplacement) return t;
      const {
          section: n,
          target: i,
          folder: r
        } = e.variableReplacement,
        s = this._getInputStorageInConfigTarget(i),
        o = await s.getMap(),
        a = fye.parse(t);
      for (const c of a.unresolved()) o.hasOwnProperty(c.id) && a.resolve(c, o[c.id]);
      return await this._configurationResolverService.resolveWithInteraction(r, a, n, void 0, i), await this._updateStorageWithExpressionInputs(s, a), await this._configurationResolverService.resolveAsync(r, a);
    }
    async resolveConnection({
      collectionRef: e,
      definitionRef: t,
      forceTrust: n,
      logger: i
    }) {
      const r = this._collections.get().find(c => c.id === e.id),
        s = r?.serverDefinitions.get().find(c => c.id === t.id);
      if (!r || !s) throw new Error(`Collection or definition not found for ${e.id} and ${t.id}`);
      if (r.scope === 1 && !this._workspaceTrustManagementService.isWorkspaceTrusted() && !(await this._workspaceTrustRequestService.requestWorkspaceTrust({
        message: k(7680, null)
      }))) return;
      const o = this._delegates.find(c => c.canStart(r, s));
      if (!o) throw new Error("No delegate found that can handle the connection");
      if (!r.isTrustedByDefault) {
        const c = this._trustMemento.value.get(),
          l = c.hasOwnProperty(r.id) ? c[r.id] : void 0;
        if (!l) if (l === void 0 || n) {
          const u = await this._promptForTrust(r);
          if (u !== void 0 && this._trustMemento.value.set({
            ...c,
            [r.id]: u
          }, void 0), !u) return;
        } else return;
      }
      let a;
      try {
        a = await this._replaceVariablesInLaunch(s, s.launch);
      } catch (c) {
        this._notificationService.notify({
          severity: _i.Error,
          message: k(7681, null, s.label, String(c)),
          actions: {
            primary: r.presentation?.origin && [{
              id: "mcp.launchError.openConfig",
              class: void 0,
              enabled: !0,
              tooltip: "",
              label: k(7682, null),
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
      return this._instantiationService.createInstance(xCa, r, s, o, a, i);
    }
  };
ACa = re([C(0, wt), C(1, _z), C(2, Mc), C(3, _n), C(4, Ko), C(5, pi), C(6, hn), C(7, oE), C(8, cz)], ACa), I(), gn(), Si(), kg(), we(), bu(), Ya(), ut(), nt(), Xn(), Xa(), I(), nt(), Ct(), we(), Mn();
var bxm;
(e => {
  function t(n) {
    switch (n.type) {
      case "extension":
        return `extension:${n.extensionId.value}`;
      case "mcp":
        return `mcp:${n.collectionId}:${n.definitionId}`;
      case "internal":
        return "internal";
    }
  }
  e.toKey = t;
})(bxm || (bxm = {}));
var yxm = vn("ILanguageModelToolsService"),
  Trk = class extends Ee {
    constructor() {
      super(...arguments), this._tools = new Map(), this._onDidChangeTools = this._register(new be()), this.onDidChangeTools = this._onDidChangeTools.event;
    }
    registerToolData(e) {
      const t = new We(),
        n = this._tools.get(e.id) ?? {
          data: e
        };
      return n.data = e, this._tools.set(e.id, n), this._onDidChangeTools.fire(), t.add(en(() => {
        this._tools.get(e.id)?.data === e && (this._tools.delete(e.id), this._onDidChangeTools.fire());
      })), t;
    }
    registerToolImplementation(e, t) {
      const n = new We(),
        i = this._tools.get(e);
      return i && (i.impl = t, this._onDidChangeTools.fire(), n.add(en(() => {
        i.impl === t && (i.impl = void 0, this._onDidChangeTools.fire());
      }))), n;
    }
    getTools() {
      return [...this._tools.values()].map(e => e.data);
    }
    getTool(e) {
      return this._tools.get(e)?.data;
    }
    getToolByName(e) {
      for (const t of this._tools.values()) if (t.data.toolReferenceName === e || t.data.displayName === e) return t.data;
    }
    async invokeTool(e, t, n) {
      const i = this._tools.get(e.toolId)?.impl;
      if (!i) throw new Error(`Unknown tool: ${e.toolId}`);
      return i.invoke(e, t, n);
    }
    setToolAutoConfirmation() {}
    resetToolAutoConfirmation() {}
    cancelToolCallsForRequest() {}
  };
un(yxm, Trk, 1), I(), gn(), YE(), Lr(), we(), lc(), Ya(), Ui(), Qt(), wi(), Xn(), Vn(), ap(), di(), mc(), OA(), tr(), ut(), nt(), $i();
var Sxm = /[^a-z0-9_-]/gi,
  MEr = class extends Ee {
    constructor(e, t) {
      super(), this.didChange = !1, this.cache = new ug(128), this.extensionServers = new Map();
      const n = "mcpToolCache";
      this._register(t.onWillSaveState(() => {
        this.didChange && (t.store(n, {
          extensionServers: [...this.extensionServers],
          serverTools: this.cache.toJSON()
        }, e, 1), this.didChange = !1);
      }));
      try {
        const i = t.getObject(n, e);
        this.extensionServers = new Map(i?.extensionServers ?? []), i?.serverTools?.forEach(([r, s]) => this.cache.set(r, s));
      } catch {}
    }
    reset() {
      this.cache.clear(), this.extensionServers.clear(), this.didChange = !0;
    }
    getTools(e) {
      return this.cache.get(e)?.tools;
    }
    storeTools(e, t) {
      this.cache.set(e, {
        ...this.cache.get(e),
        tools: t
      }), this.didChange = !0;
    }
    getServers(e) {
      return this.extensionServers.get(e);
    }
    storeServers(e, t) {
      t ? this.extensionServers.set(e, t) : this.extensionServers.delete(e), this.didChange = !0;
    }
  };
MEr = re([C(1, _n)], MEr);
var RCa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    super(), this.collection = e, this.definition = t, this._requiresExtensionActivation = i, this._toolCache = r, this._mcpRegistry = s, this._extensionService = a, this._loggerService = c, this._outputService = l, this._telemetryService = u, this._commandService = h, this._instantiationService = p, this._connectionSequencer = new see(), this._connection = this._register(d3t(this, void 0)), this.connection = this._connection, this.connectionState = Os(v => this._connection.read(v)?.state.read(v) ?? {
      state: $A.Kind.Stopped
    }), this.toolsFromServerPromise = Qo(this, void 0), this.toolsFromServer = Os(v => this.toolsFromServerPromise.read(v)?.promiseResult.read(v)?.data), this.toolsState = Os(v => {
      const b = this.toolsFromServerPromise.read(v),
        y = this.connectionState.read(v);
      if ($A.canBeStarted(y.state) && !b) return this.toolsFromCache ? 1 : 0;
      const E = b?.promiseResult.read(v);
      return E ? E.error ? this.toolsFromCache ? 1 : 0 : 4 : this.toolsFromCache ? 3 : 2;
    }), this._loggerId = `mcpServer.${t.id}`, this._logger = this._register(c.createLogger(this._loggerId, {
      hidden: !0,
      name: `MCP: ${t.label}`
    })), this._register(en(() => {
      c.deregisterLogger(this._loggerId);
    }));
    const g = n ? Qo(this, n.map(v => ({
      uri: v,
      name: _o(v)
    }))) : Yp(this, o.onDidChangeWorkspaceFolders, () => o.getWorkspace().folders);
    this._register(aw(v => {
      const b = this._connection.read(v)?.handler.read(v);
      b && (b.roots = g.read(v).map(y => ({
        uri: y.uri.toString(),
        name: y.name
      })));
    })), this._register(aw((v, b) => {
      const y = this._connection.read(v)?.handler.read(v);
      y ? this.populateLiveData(y, b) : this.resetLiveData();
    })), this._register(Kc(v => {
      const b = this.toolsFromServer.read(v);
      b && this._toolCache.storeTools(t.id, b);
    }));
    const f = this._mcpRegistry.collectionToolPrefix(this.collection);
    this.tools = Os(v => {
      const y = this.toolsFromServer.read(v) ?? this.toolsFromCache ?? [],
        w = f.read(v);
      return y.map(E => new Erk(this, w, E));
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
  start(e) {
    return this._connectionSequencer.queue(async () => {
      const t = gIy(this.collection.id.slice(bIy.length));
      if (this._requiresExtensionActivation && !this._extensionService.activationEventIsDone(t) && (await this._extensionService.activateByEvent(t), await Promise.all(this._mcpRegistry.delegates.map(s => s.waitForInitialProviderPromises())), this._store.isDisposed)) return {
        state: $A.Kind.Stopped
      };
      let n = this._connection.get();
      if (n && $A.canBeStarted(n.state.get().state) && (n.dispose(), n = void 0, this._connection.set(n, void 0)), !n) {
        if (n = await this._mcpRegistry.resolveConnection({
          logger: this._logger,
          collectionRef: this.collection,
          definitionRef: this.definition,
          forceTrust: e
        }), !n) return {
          state: $A.Kind.Stopped
        };
        if (this._store.isDisposed) return n.dispose(), {
          state: $A.Kind.Stopped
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
    Gh(e => {
      this.toolsFromServerPromise.set(void 0, e);
    });
  }
  async _normalizeTool(e) {
    const t = {
      ...e,
      serverToolName: e.name
    };
    t.description || (this._logger.warn(`Tool ${t.name} does not have a description. Tools must be accurately described to be called`), t.description = "<empty>"), Sxm.test(t.name) && (this._logger.warn(`Tool ${JSON.stringify(t.name)} is invalid. Tools names may only contain [a-z0-9_-]`), t.name = t.name.replace(Sxm, "_"));
    let n = [];
    const i = JSON.stringify(t.inputSchema);
    try {
      const o = Ae.parse("https://json-schema.org/draft-07/schema");
      n = (await this._commandService.executeCommand("json.validate", o, i)) || [];
    } catch {}
    if (!n.length) return t;
    const r = UZi(i);
    return {
      error: n.map(o => {
        const a = hph(r, o.range[0].character),
          c = a && `/${dph(a).join("/")}`;
        return o.message + (c ? ` (at ${c})` : "");
      })
    };
  }
  async _getValidatedTools(e, t) {
    let n = "";
    const i = await Promise.all(t.map(s => this._normalizeTool(s))),
      r = [];
    for (const [s, o] of i.entries()) if ("error" in o) {
      n += k(7683, null, t[s].name) + `
`;
      for (const a of o.error) n += `	- ${a}
`;
      n += `	- Schema: ${JSON.stringify(t[s].inputSchema)}

`;
    } else r.push(o);
    return n && (e.logger.warn(`${t.length - r.length} tools have invalid JSON schemas and will be omitted`), Irk(this._instantiationService, this.definition.label, n)), r;
  }
  populateLiveData(e, t) {
    const n = new So();
    t.add(en(() => n.dispose(!0)));
    const i = s => {
      const o = e.capabilities.tools ? e.listTools({}, n.token) : Promise.resolve([]),
        a = o.then(async c => (e.logger.info(`Discovered ${c.length} tools`), this._getValidatedTools(e, c)));
      return this.toolsFromServerPromise.set(new ers(a), s), [o];
    };
    t.add(e.onDidChangeToolList(() => {
      e.logger.info("Tool list changed, refreshing tools..."), i(void 0);
    }));
    let r;
    Gh(s => {
      r = i(s);
    }), Promise.all(r).then(([s]) => {});
  }
  async callOn(e, t = ur.None) {
    await this.start();
    let n = !1,
      i;
    const r = new Promise((s, o) => {
      i = Kc(a => {
        const c = this._connection.read(a);
        if (!c || n) return;
        const l = c.handler.read(a);
        if (!l) {
          const u = c.state.read(a);
          if (u.state === $A.Kind.Error) {
            o(new THp(`MCP server could not be started: ${u.message}`));
            return;
          } else if (u.state === $A.Kind.Stopped) {
            o(new THp("MCP server has stopped"));
            return;
          } else return;
        }
        s(e(l)), n = !0;
      });
    });
    return BP(r, t).finally(() => i.dispose());
  }
};
RCa = re([C(5, Dxt), C(6, ei), C(7, Ua), C(8, c1), C(9, Vk), C(10, jh), C(11, Wn), C(12, wt)], RCa);
var Erk = class {
  constructor(e, t, n) {
    this._server = e, this._definition = n, this.id = (t + n.name).replaceAll(".", "_");
  }
  get definition() {
    return this._definition;
  }
  call(e, t) {
    const n = this._definition.serverToolName ?? this._definition.name;
    return this._server.callOn(i => i.callTool({
      name: n,
      arguments: e
    }), t);
  }
};
function Irk(e, t, n) {
  e.invokeFunction(i => {
    const r = i.get(pi),
      s = i.get(hn);
    r.notify({
      severity: _i.Warning,
      message: k(7684, null, t),
      actions: {
        primary: [{
          class: void 0,
          enabled: !0,
          id: "mcpBadSchema.show",
          tooltip: "",
          label: k(7685, null),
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