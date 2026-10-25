var PortsAttributes = _PortsAttributes,
  TunnelModel = class extends Disposable {
    constructor(e, a, n, t, s, r, o, i, l, m) {
      super(), this.tunnelService = e, this.storageService = a, this.configurationService = n, this.environmentService = t, this.remoteAuthorityResolverService = s, this.workspaceContextService = r, this.logService = o, this.dialogService = i, this.extensionService = l, this.contextKeyService = m, this.inProgress = new Map(), this._onForwardPort = this._register(new Emitter()), this.onForwardPort = this._onForwardPort.event, this._onClosePort = this._register(new Emitter()), this.onClosePort = this._onClosePort.event, this._onPortName = this._register(new Emitter()), this.onPortName = this._onPortName.event, this._onCandidatesChanged = this._register(new Emitter()), this.onCandidatesChanged = this._onCandidatesChanged.event, this._onEnvironmentTunnelsSet = this._register(new Emitter()), this.onEnvironmentTunnelsSet = this._onEnvironmentTunnelsSet.event, this._environmentTunnelsSet = !1, this.restoreListener = this._register(new MutableDisposable()), this.restoreComplete = !1, this.onRestoreComplete = this._register(new Emitter()), this.unrestoredExtensionTunnels = new Map(), this.sessionCachedProperties = new Map(), this.portAttributesProviders = [], this.hasCheckedExtensionsOnTunnelOpened = !1, this.mismatchCooldown = new Date(), this.configPortsAttributes = this._register(new PortsAttributes(n)), this.tunnelRestoreValue = this.getTunnelRestoreValue(), this._register(this.configPortsAttributes.onDidChangeAttributes(this.updateAttributes, this)), this.forwarded = new Map(), this.remoteTunnels = new Map(), this.tunnelService.tunnels.then(async d => {
        const c = await this.getAttributes(d.map(u => ({
          port: u.tunnelRemotePort,
          host: u.tunnelRemoteHost
        })));
        for (const u of d) if (u.localAddress) {
          const _ = makeAddress(u.tunnelRemoteHost, u.tunnelRemotePort),
            T = mapHasAddressLocalhostOrAllInterfaces(this._candidates ?? new Map(), u.tunnelRemoteHost, u.tunnelRemotePort);
          this.forwarded.set(_, {
            remotePort: u.tunnelRemotePort,
            remoteHost: u.tunnelRemoteHost,
            localAddress: u.localAddress,
            protocol: c?.get(u.tunnelRemotePort)?.protocol ?? TunnelProtocol.Http,
            localUri: await this.makeLocalUri(u.localAddress, c?.get(u.tunnelRemotePort)),
            localPort: u.tunnelLocalPort,
            name: c?.get(u.tunnelRemotePort)?.label,
            runningProcess: T?.detail,
            hasRunningProcess: !!T,
            pid: T?.pid,
            privacy: u.privacy,
            source: UserTunnelSource
          }), this.remoteTunnels.set(_, u);
        }
      }), this.detected = new Map(), this._register(this.tunnelService.onTunnelOpened(async d => {
        const c = makeAddress(d.tunnelRemoteHost, d.tunnelRemotePort);
        if (!mapHasAddressLocalhostOrAllInterfaces(this.forwarded, d.tunnelRemoteHost, d.tunnelRemotePort) && !mapHasAddressLocalhostOrAllInterfaces(this.detected, d.tunnelRemoteHost, d.tunnelRemotePort) && !mapHasAddressLocalhostOrAllInterfaces(this.inProgress, d.tunnelRemoteHost, d.tunnelRemotePort) && d.localAddress) {
          const u = mapHasAddressLocalhostOrAllInterfaces(this._candidates ?? new Map(), d.tunnelRemoteHost, d.tunnelRemotePort),
            _ = (await this.getAttributes([{
              port: d.tunnelRemotePort,
              host: d.tunnelRemoteHost
            }]))?.get(d.tunnelRemotePort);
          this.forwarded.set(c, {
            remoteHost: d.tunnelRemoteHost,
            remotePort: d.tunnelRemotePort,
            localAddress: d.localAddress,
            protocol: _?.protocol ?? TunnelProtocol.Http,
            localUri: await this.makeLocalUri(d.localAddress, _),
            localPort: d.tunnelLocalPort,
            name: _?.label,
            closeable: !0,
            runningProcess: u?.detail,
            hasRunningProcess: !!u,
            pid: u?.pid,
            privacy: d.privacy,
            source: UserTunnelSource
          });
        }
        await this.storeForwarded(), this.checkExtensionActivationEvents(!0), this.remoteTunnels.set(c, d), this._onForwardPort.fire(this.forwarded.get(c));
      })), this._register(this.tunnelService.onTunnelClosed(d => this.onTunnelClosed(d, "Other"))), this.checkExtensionActivationEvents(!1);
    }
    extensionHasActivationEvent() {
      return this.extensionService.extensions.find(e => e.activationEvents?.includes(ACTIVATION_EVENT)) ? (this.contextKeyService.createKey(forwardedPortsViewEnabled.key, !0), !0) : !1;
    }
    checkExtensionActivationEvents(e) {
      if (this.hasCheckedExtensionsOnTunnelOpened || (e && (this.hasCheckedExtensionsOnTunnelOpened = !0), this.environmentService.remoteAuthority !== void 0 && !e) || this.extensionHasActivationEvent()) return;
      const n = this._register(this.extensionService.onDidRegisterExtensions(() => {
        this.extensionHasActivationEvent() && n.dispose();
      }));
    }
    async onTunnelClosed(e, a) {
      const n = makeAddress(e.host, e.port);
      this.forwarded.has(n) && (this.forwarded.delete(n), await this.storeForwarded(), this._onClosePort.fire(e));
    }
    makeLocalUri(e, a) {
      if (e.startsWith("http")) return URI.parse(e);
      const n = a?.protocol ?? "http";
      return URI.parse(`${n}://${e}`);
    }
    async addStorageKeyPostfix(e) {
      const a = this.workspaceContextService.getWorkspace(),
        n = a.configuration ? hash(a.configuration.path) : a.folders.length > 0 ? hash(a.folders[0].uri.path) : void 0;
      if (n === void 0) {
        this.logService.debug("Could not get workspace hash for forwarded ports storage key.");
        return;
      }
      return `${e}.${this.environmentService.remoteAuthority}.${n}`;
    }
    async getTunnelRestoreStorageKey() {
      return this.addStorageKeyPostfix(TUNNELS_TO_RESTORE);
    }
    async getRestoreExpirationStorageKey() {
      return this.addStorageKeyPostfix(TUNNELS_TO_RESTORE_EXPIRATION);
    }
    async getTunnelRestoreValue() {
      const e = this.storageService.get(TUNNELS_TO_RESTORE, 1);
      if (e) return this.storageService.remove(TUNNELS_TO_RESTORE, 1), await this.storeForwarded(), e;
      const a = await this.getTunnelRestoreStorageKey();
      if (a) return this.storageService.get(a, 0);
    }
    async restoreForwarded() {
      if (this.cleanupExpiredTunnelsForRestore(), this.configurationService.getValue("remote.restoreForwardedPorts")) {
        const e = await this.tunnelRestoreValue;
        if (e && e !== this.knownPortsRestoreValue) {
          const a = JSON.parse(e) ?? [];
          this.logService.trace(`ForwardedPorts: (TunnelModel) restoring ports ${a.map(t => t.remotePort).join(", ")}`);
          const n = !!this.configurationService.getValue("remote.autoForwardPorts");
          for (const t of a) {
            if (t.source.source === 1 && !n) {
              this.logService.trace(`ForwardedPorts: (TunnelModel) not restoring auto forwarded port ${t.remotePort}, automatic forwarding is off`);
              continue;
            }
            const s = mapHasAddressLocalhostOrAllInterfaces(this.detected, t.remoteHost, t.remotePort);
            t.source.source !== 2 && !s || t.source.source === 2 && s ? await this.doForward({
              remote: {
                host: t.remoteHost,
                port: t.remotePort
              },
              local: t.localPort,
              name: t.name,
              elevateIfNeeded: !0,
              source: t.source
            }) : t.source.source === 2 && !s && this.unrestoredExtensionTunnels.set(makeAddress(t.remoteHost, t.remotePort), t);
          }
        }
      }
      if (this.restoreComplete = !0, this.onRestoreComplete.fire(), !this.restoreListener.value) {
        const e = await this.getTunnelRestoreStorageKey(),
          a = new DisposableStore();
        this.restoreListener.value = a, a.add(this.storageService.onDidChangeValue(0, void 0, a)(async n => {
          n.key === e && (this.tunnelRestoreValue = Promise.resolve(this.storageService.get(e, 0)), await this.restoreForwarded());
        }));
      }
    }
    cleanupExpiredTunnelsForRestore() {
      const e = this.storageService.keys(0, 0).filter(a => a.startsWith(TUNNELS_TO_RESTORE_EXPIRATION));
      for (const a of e) {
        const n = this.storageService.getNumber(a, 0);
        if (n && n < Date.now()) {
          this.tunnelRestoreValue = Promise.resolve(void 0);
          const t = a.replace(TUNNELS_TO_RESTORE_EXPIRATION, TUNNELS_TO_RESTORE);
          this.storageService.remove(a, 0), this.storageService.remove(t, 0);
        }
      }
    }
    async storeForwarded() {
      if (this.configurationService.getValue("remote.restoreForwardedPorts")) {
        const e = Array.from(this.forwarded.values()),
          a = e.map(r => ({
            remoteHost: r.remoteHost,
            remotePort: r.remotePort,
            localPort: r.localPort,
            name: r.name,
            localAddress: r.localAddress,
            localUri: r.localUri,
            protocol: r.protocol,
            source: r.source
          }));
        let n;
        e.length > 0 && (n = JSON.stringify(a));
        const t = await this.getTunnelRestoreStorageKey(),
          s = await this.getRestoreExpirationStorageKey();
        !n && t && s ? (this.storageService.remove(t, 0), this.storageService.remove(s, 0)) : n !== this.knownPortsRestoreValue && t && s && (this.storageService.store(t, n, 0, 0), this.storageService.store(s, Date.now() + RESTORE_EXPIRATION_TIME, 0, 0)), this.knownPortsRestoreValue = n;
      }
    }
    async showPortMismatchModalIfNeeded(e, a, n) {
      if (!e.tunnelLocalPort || !n?.requireLocalPort || e.tunnelLocalPort === a) return;
      const t = new Date();
      if (this.mismatchCooldown.getTime() + MISMATCH_LOCAL_PORT_COOLDOWN > t.getTime()) return;
      this.mismatchCooldown = t;
      const s = localize(12997, null, a, e.tunnelRemotePort, e.tunnelLocalPort);
      return this.dialogService.info(s);
    }
    async forward(e, a) {
      return !this.restoreComplete && this.environmentService.remoteAuthority && (await Event2.toPromise(this.onRestoreComplete.event)), this.doForward(e, a);
    }
    async doForward(e, a) {
      await this.extensionService.activateByEvent(ACTIVATION_EVENT);
      const n = mapHasAddressLocalhostOrAllInterfaces(this.forwarded, e.remote.host, e.remote.port);
      a = a ?? (a !== null ? (await this.getAttributes([e.remote]))?.get(e.remote.port) : void 0);
      const t = e.local !== void 0 ? e.local : e.remote.port;
      let s;
      if (n) return this.mergeAttributesIntoExistingTunnel(n, e, a);
      {
        const r = this.environmentService.remoteAuthority,
          o = r ? {
            getAddress: async () => (await this.remoteAuthorityResolverService.resolveAuthority(r)).authority
          } : void 0,
          i = makeAddress(e.remote.host, e.remote.port);
        this.inProgress.set(i, !0), e = this.mergeCachedAndUnrestoredProperties(i, e);
        const l = await this.tunnelService.openTunnel(o, e.remote.host, e.remote.port, void 0, t, e.elevateIfNeeded ? e.elevateIfNeeded : a?.elevateIfNeeded, e.privacy, a?.protocol);
        if (typeof l == "string") s = l;else if (l && l.localAddress) {
          const m = mapHasAddressLocalhostOrAllInterfaces(this._candidates ?? new Map(), e.remote.host, e.remote.port),
            d = l.protocol ? l.protocol === TunnelProtocol.Https ? TunnelProtocol.Https : TunnelProtocol.Http : a?.protocol ?? TunnelProtocol.Http,
            c = {
              remoteHost: l.tunnelRemoteHost,
              remotePort: l.tunnelRemotePort,
              localPort: l.tunnelLocalPort,
              name: a?.label ?? e.name,
              closeable: !0,
              localAddress: l.localAddress,
              protocol: d,
              localUri: await this.makeLocalUri(l.localAddress, a),
              runningProcess: m?.detail,
              hasRunningProcess: !!m,
              pid: m?.pid,
              source: e.source ?? UserTunnelSource,
              privacy: l.privacy
            };
          return this.forwarded.set(i, c), this.remoteTunnels.set(i, l), this.inProgress.delete(i), await this.storeForwarded(), await this.showPortMismatchModalIfNeeded(l, t, a), this._onForwardPort.fire(c), l;
        }
        this.inProgress.delete(i);
      }
      return s;
    }
    mergeCachedAndUnrestoredProperties(e, a) {
      const n = this.unrestoredExtensionTunnels.has(e) ? this.unrestoredExtensionTunnels : this.sessionCachedProperties.has(e) ? this.sessionCachedProperties : void 0;
      if (n) {
        const t = n.get(e);
        n.delete(e), t && (a.name = t.name ?? a.name, a.local = ("local" in t ? t.local : "localPort" in t ? t.localPort : void 0) ?? a.local, a.privacy = a.privacy);
      }
      return a;
    }
    async mergeAttributesIntoExistingTunnel(e, a, n) {
      const t = n?.label ?? a.name;
      let s;
      (o => {
        o[o.None = 0] = "None", o[o.Fire = 1] = "Fire", o[o.Reopen = 2] = "Reopen";
      })(s || (s = {}));
      let r = 0;
      switch (t !== e.name && (e.name = t, r = 1), (n?.protocol || e.protocol !== TunnelProtocol.Http) && n?.protocol !== e.protocol && (a.source = e.source, r = 2), a.privacy && e.privacy !== a.privacy && (r = 2), r) {
        case 1:
          {
            this._onForwardPort.fire();
            break;
          }
        case 2:
          await this.close(e.remoteHost, e.remotePort, "User"), await this.doForward(a, n);
      }
      return mapHasAddressLocalhostOrAllInterfaces(this.remoteTunnels, a.remote.host, a.remote.port);
    }
    async name(e, a, n) {
      const t = mapHasAddressLocalhostOrAllInterfaces(this.forwarded, e, a),
        s = makeAddress(e, a);
      if (t) {
        t.name = n, await this.storeForwarded(), this._onPortName.fire({
          host: e,
          port: a
        });
        return;
      } else this.detected.has(s) && (this.detected.get(s).name = n, this._onPortName.fire({
        host: e,
        port: a
      }));
    }
    async close(e, a, n) {
      const t = makeAddress(e, a),
        s = this.forwarded.get(t);
      return n === "AutoForwardEnd" && s && s.source.source === 1 && this.sessionCachedProperties.set(t, {
        local: s.localPort,
        name: s.name,
        privacy: s.privacy
      }), await this.tunnelService.closeTunnel(e, a), this.onTunnelClosed({
        host: e,
        port: a
      }, n);
    }
    address(e, a) {
      const n = makeAddress(e, a);
      return (this.forwarded.get(n) || this.detected.get(n))?.localAddress;
    }
    get environmentTunnelsSet() {
      return this._environmentTunnelsSet;
    }
    addEnvironmentTunnels(e) {
      if (e) for (const a of e) {
        const n = mapHasAddressLocalhostOrAllInterfaces(this._candidates ?? new Map(), a.remoteAddress.host, a.remoteAddress.port),
          t = typeof a.localAddress == "string" ? a.localAddress : makeAddress(a.localAddress.host, a.localAddress.port);
        this.detected.set(makeAddress(a.remoteAddress.host, a.remoteAddress.port), {
          remoteHost: a.remoteAddress.host,
          remotePort: a.remoteAddress.port,
          localAddress: t,
          protocol: TunnelProtocol.Http,
          localUri: this.makeLocalUri(t),
          closeable: !1,
          runningProcess: n?.detail,
          hasRunningProcess: !!n,
          pid: n?.pid,
          privacy: TunnelPrivacyId.ConstantPrivate,
          source: {
            source: 2,
            description: localize(12998, null)
          }
        }), this.tunnelService.setEnvironmentTunnel(a.remoteAddress.host, a.remoteAddress.port, t, TunnelPrivacyId.ConstantPrivate, TunnelProtocol.Http);
      }
      this._environmentTunnelsSet = !0, this._onEnvironmentTunnelsSet.fire(), this._onForwardPort.fire();
    }
    setCandidateFilter(e) {
      this._candidateFilter = e;
    }
    async setCandidates(e) {
      let a = e;
      this._candidateFilter && (a = await this._candidateFilter(e));
      const n = this.updateInResponseToCandidates(a);
      this.logService.trace(`ForwardedPorts: (TunnelModel) removed candidates ${Array.from(n.values()).map(t => t.port).join(", ")}`), this._onCandidatesChanged.fire(n);
    }
    updateInResponseToCandidates(e) {
      const a = this._candidates ?? new Map(),
        n = new Map();
      return this._candidates = n, e.forEach(t => {
        const s = makeAddress(t.host, t.port);
        n.set(s, {
          host: t.host,
          port: t.port,
          detail: t.detail,
          pid: t.pid
        }), a.has(s) && a.delete(s);
        const r = mapHasAddressLocalhostOrAllInterfaces(this.forwarded, t.host, t.port);
        r && (r.runningProcess = t.detail, r.hasRunningProcess = !0, r.pid = t.pid);
      }), a.forEach((t, s) => {
        const r = parseAddress(s);
        if (!r) return;
        const o = mapHasAddressLocalhostOrAllInterfaces(this.forwarded, r.host, r.port);
        o && (o.runningProcess = void 0, o.hasRunningProcess = !1, o.pid = void 0);
        const i = mapHasAddressLocalhostOrAllInterfaces(this.detected, r.host, r.port);
        i && (i.runningProcess = void 0, i.hasRunningProcess = !1, i.pid = void 0);
      }), a;
    }
    get candidates() {
      return this._candidates ? Array.from(this._candidates.values()) : [];
    }
    get candidatesOrUndefined() {
      return this._candidates ? this.candidates : void 0;
    }
    async updateAttributes() {
      const e = Array.from(this.forwarded.values()),
        a = await this.getAttributes(e.map(n => ({
          port: n.remotePort,
          host: n.remoteHost
        })), !1);
      if (a) for (const n of e) {
        const t = a.get(n.remotePort);
        (t?.protocol || n.protocol !== TunnelProtocol.Http) && t?.protocol !== n.protocol && (await this.doForward({
          remote: {
            host: n.remoteHost,
            port: n.remotePort
          },
          local: n.localPort,
          name: n.name,
          source: n.source
        }, t)), t && t.label && t.label !== n.name && (await this.name(n.remoteHost, n.remotePort, t.label));
      }
    }
    async getAttributes(e, a = !0) {
      const n = new Map(),
        t = new Map();
      e.forEach(l => {
        const m = mapHasAddressLocalhostOrAllInterfaces(this._candidates ?? new Map(), LOCALHOST_ADDRESSES[0], l.port) ?? l;
        if (m) {
          n.set(l.port, m);
          const d = isCandidatePort(m) ? m.pid : void 0;
          t.has(d) || t.set(d, []), t.get(d)?.push(l.port);
        }
      });
      const s = new Map();
      if (e.forEach(l => {
        const m = this.configPortsAttributes.getAttributes(l.port, l.host, n.get(l.port)?.detail);
        m && s.set(l.port, m);
      }), this.portAttributesProviders.length === 0 || !a) return s.size > 0 ? s : void 0;
      const r = await Promise.all(this.portAttributesProviders.flatMap(l => Array.from(t.entries()).map(m => {
          const d = m[1],
            c = n.get(d[0]);
          return l.providePortAttributes(d, c?.pid, c?.detail, CancellationToken.None);
        }))),
        o = new Map();
      if (r.forEach(l => l.forEach(m => {
        m && o.set(m.port, m);
      })), !s && !o) return;
      const i = new Map();
      return e.forEach(l => {
        const m = s.get(l.port),
          d = o.get(l.port);
        i.set(l.port, {
          elevateIfNeeded: m?.elevateIfNeeded,
          label: m?.label,
          onAutoForward: m?.onAutoForward ?? PortsAttributes.providedActionToAction(d?.autoForwardAction),
          requireLocalPort: m?.requireLocalPort,
          protocol: m?.protocol
        });
      }), i;
    }
    addAttributesProvider(e) {
      this.portAttributesProviders.push(e);
    }
  };
__decorate([debounce2(1e3)], TunnelModel.prototype, "storeForwarded", null), TunnelModel = __decorate([__param(0, ITunnelService), __param(1, IStorageService), __param(2, IConfigurationService), __param(3, IWorkbenchEnvironmentService), __param(4, IRemoteAuthorityResolverService), __param(5, IWorkspaceContextService), __param(6, ILogService), __param(7, IDialogService), __param(8, IExtensionService), __param(9, IContextKeyService)], TunnelModel);
var IExtHostSocketConsumer = createDecorator("IExtHostSocketConsumer"),
  MAX_CONCURRENT_TUNNEL_HANDSHAKES = 2,
  TUNNEL_HANDSHAKE_TIMEOUT_MS = 2e4;
function connectWithin(e, a) {
  return new Promise((n, t) => {
    let s = !1;
    const r = disposableTimeout(() => {
      s = !0, r.dispose(), t(Object.assign(new Error(`No answer within ${e / 1e3} seconds`), {
        code: "ETIMEDOUT"
      }));
    }, e);
    a().then(o => {
      if (s) {
        o.dispose();
        return;
      }
      r.dispose(), n(o);
    }, o => {
      s || (r.dispose(), t(o));
    });
  });
}
function describeTunnelConnectionError(e, a) {
  const n = a ? `${a.host}:${a.port}` : "the remote",
    t = e instanceof Error && "code" in e ? e.code : void 0,
    s = e instanceof Error ? e.message : String(e);
  return `Can't reach ${n}: ${t === "ETIMEDOUT" ? "the connection timed out" : s || "the connection failed"}`;
}
function isListenAddressInUse(e) {
  return e instanceof Error ? ("code" in e && typeof e.code == "string" ? e.code : void 0) === "EADDRINUSE" || e.message.includes("EADDRINUSE") : !1;
}
var ExtHostSocketConsumer = class extends Disposable {
  constructor(e, a, n, t, s) {
    super(), this._initData = a, this._logService = n, this._signService = t, this._socketProvider = s, this._sockets = new Map(), this._servers = new Map(), this._tunnelHandshakeLimiter = this._register(new Limiter(MAX_CONCURRENT_TUNNEL_HANDSHAKES)), this._proxy = e.getProxy(MainContext.MainThreadSocketConsumer);
  }
  async createTcpConnection(e) {
    const a = await this._socketProvider.tryCreateDirectConnection(e);
    if (a) return a;
    const n = generateUuid();
    await this._proxy.$openSocket(n, e.host, e.port, e.tls);
    const t = new SocketHandle(n, this._proxy);
    return this._sockets.set(n, t), t;
  }
  $notifySocketData(e, a) {
    this._sockets.get(e)?.fireData(a.buffer);
  }
  $notifySocketClose(e, a) {
    const n = this._sockets.get(e);
    n && (n.fireClose(reviveCursorSocketCloseError(a)), n.dispose(), this._sockets.delete(e));
  }
  async createTcpServer(e, a) {
    const n = await this._socketProvider.tryCreateDirectServer(e, a);
    if (n) return n;
    const t = generateUuid(),
      s = await this._proxy.$createServer(t, e, a),
      r = new ServerHandle(t, s.localPort, this._proxy);
    return this._servers.set(t, r), r;
  }
  createSocketConsumerTunnelFactory(e, a, n) {
    RemoteAuthorities.setServerRootPath({
      quality: this._initData.quality,
      commit: this._initData.commit
    }, void 0);
    const t = {
      commit: this._initData.commit,
      quality: this._initData.quality,
      logService: this._logService,
      ipcLogger: null,
      remoteSocketFactoryService: {
        _serviceBrand: void 0,
        connect(s, r, o, i) {
          return connectWithin(TUNNEL_HANDSHAKE_TIMEOUT_MS, async () => {
            const l = await e();
            return SocketConsumerManagedSocket.connect(l, r, o, i);
          });
        },
        register() {
          throw new Error("not implemented");
        }
      },
      addressProvider: {
        getAddress() {
          return Promise.resolve({
            connectTo: new ManagedRemoteConnection(0),
            connectionToken: a
          });
        }
      },
      signService: this._signService
    };
    return async s => {
      const r = s.remoteAddress.host || "localhost",
        o = s.remoteAddress.port,
        i = "127.0.0.1",
        l = s.localAddressPort ?? o;
      let m;
      try {
        m = await this.createTcpServer(i, l);
      } catch (y) {
        if (l === 0 || !isListenAddressInUse(y)) throw y;
        this._logService.trace(`ForwardedPorts: (ExtHostSocketConsumer) ${i}:${l} in use, binding an ephemeral port`), m = await this.createTcpServer(i, 0);
      }
      const d = m.localPort;
      this._logService.trace(`ForwardedPorts: (ExtHostSocketConsumer) TCP server created on ${i}:${d} for ${r}:${o}`);
      const c = new DisposableMap(),
        u = new Map();
      let _ = !1,
        T;
      const v = y => {
          _ || y === T || (T = y, this._proxy.$setTunnelConnectionError(r, o, y));
        },
        g = new DisposableStore();
      g.add(m.onDidAccept(async ({
        connectionId: y
      }) => {
        u.set(y, []);
        try {
          const A = await this._tunnelHandshakeLimiter.queue(async () => {
              if (!u.has(y)) throw new Error("Local connection closed before remote tunnel handshake started");
              try {
                const G = await connectRemoteAgentTunnel(t, r, o);
                return v(void 0), G;
              } catch (G) {
                throw v(describeTunnelConnectionError(G, n)), G;
              }
            }),
            C = A.getSocket(),
            M = A.readEntireBuffer();
          if (A.dispose(), M.byteLength > 0 && m.write(y, M.buffer), !u.has(y)) {
            C.end(), C.dispose();
            return;
          }
          const b = new ForwardedConnection(C);
          c.set(y, b);
          const U = u.get(y);
          if (u.delete(y), U) for (const G of U) C.write(VSBuffer.wrap(G));
          b.listeners.add(C.onData(G => {
            m.write(y, G.buffer);
          })), b.listeners.add(C.onClose(() => {
            c.deleteAndDispose(y), m.closeConnection(y);
          })), b.listeners.add(C.onEnd(() => {
            c.deleteAndDispose(y), m.closeConnection(y);
          }));
        } catch (A) {
          this._logService.error("ForwardedPorts: (ExtHostSocketConsumer) failed to connect tunnel", A), u.delete(y), m.closeConnection(y);
        }
      })), g.add(m.onDidReceiveData(({
        connectionId: y,
        data: A
      }) => {
        const C = c.get(y);
        C ? C.socket.write(VSBuffer.wrap(new Uint8Array(A))) : u.get(y)?.push(new Uint8Array(A));
      })), g.add(m.onDidCloseConnection(({
        connectionId: y
      }) => {
        c.deleteAndDispose(y), u.delete(y);
      }));
      const h = new Emitter(),
        S = parseAddress(`${i}:${d}`) ?? `${i}:${d}`;
      return {
        remoteAddress: {
          port: o,
          host: r
        },
        localAddress: S,
        onDidDispose: h.event,
        dispose: () => {
          c.dispose(), u.clear(), m.close(), g.dispose(), v(void 0), _ = !0, h.fire(), h.dispose();
        }
      };
    };
  }
  $notifyServerAccept(e, a) {
    this._servers.get(e)?.fireAccept(a);
  }
  $notifyServerConnectionData(e, a, n) {
    this._servers.get(e)?.fireConnectionData(a, n.buffer);
  }
  $notifyServerConnectionClose(e, a, n) {
    this._servers.get(e)?.fireConnectionClose(a, n);
  }
};
ExtHostSocketConsumer = __decorate([__param(0, IExtHostRpcService), __param(1, IExtHostInitDataService), __param(2, ILogService), __param(3, ISignService), __param(4, IExtHostSocketProvider)], ExtHostSocketConsumer);
var ForwardedConnection = class {
    constructor(e) {
      this.socket = e, this.listeners = new DisposableStore();
    }
    dispose() {
      this.listeners.dispose(), this.socket.end(), this.socket.dispose();
    }
  },
  SocketConsumerManagedSocket = class ks extends ManagedSocket2 {
    constructor(a, n, t) {
      super(n, t), this._passing = a;
    }
    static connect(a, n, t, s) {
      const r = new DisposableStore(),
        o = {
          onClose: r.add(new Emitter()),
          onData: r.add(new Emitter()),
          onEnd: r.add(new Emitter())
        };
      r.add(a.onDidReceiveMessage(l => o.onData.fire(VSBuffer.wrap(l)))), r.add(a.onDidEnd(() => o.onEnd.fire())), r.add(a.onDidClose(l => o.onClose.fire({
        type: 0,
        error: l,
        hadError: !!l
      })));
      const i = new ks(a, s, o);
      return i._register(r), connectManagedSocket(i, n, t, s, o);
    }
    get connectionOptions() {
      return this._passing.connectionOptions;
    }
    write(a) {
      this._passing.send(a.buffer);
    }
    closeRemote() {
      this._passing.end();
    }
  },
  SocketHandle = class {
    constructor(e, a) {
      this._socketId = e, this._proxy = a, this._onDidReceiveData = new Emitter(), this.onDidReceiveData = this._onDidReceiveData.event, this._onDidClose = new Emitter(), this.onDidClose = this._onDidClose.event, this._disposed = !1;
    }
    send(e) {
      this._disposed || this._proxy.$notifyWriteSocket(this._socketId, VSBuffer.wrap(e));
    }
    close() {
      this._disposed || this._proxy.$closeSocket(this._socketId);
    }
    fireData(e) {
      this._onDidReceiveData.fire(e);
    }
    fireClose(e) {
      this._onDidClose.fire(e);
    }
    dispose() {
      this._disposed || (this._disposed = !0, this._onDidReceiveData.dispose(), this._onDidClose.dispose());
    }
  };
function reviveCursorSocketCloseError(e) {
  if (!e) return;
  const a = new Error(e.message);
  return e.code && (a.code = e.code), a;
}
var ServerHandle = class {
    constructor(e, a, n) {
      this._serverId = e, this.localPort = a, this._proxy = n, this._onDidAccept = new Emitter(), this.onDidAccept = this._onDidAccept.event, this._onDidReceiveData = new Emitter(), this.onDidReceiveData = this._onDidReceiveData.event, this._onDidCloseConnection = new Emitter(), this.onDidCloseConnection = this._onDidCloseConnection.event;
    }
    write(e, a) {
      this._proxy.$notifyWriteServerConnection(this._serverId, e, VSBuffer.wrap(a));
    }
    closeConnection(e) {
      this._proxy.$closeServerConnection(this._serverId, e);
    }
    close(e) {
      this._proxy.$closeServer(this._serverId, e);
    }
    fireAccept(e) {
      this._onDidAccept.fire({
        connectionId: e
      });
    }
    fireConnectionData(e, a) {
      this._onDidReceiveData.fire({
        connectionId: e,
        data: a
      });
    }
    fireConnectionClose(e, a) {
      this._onDidCloseConnection.fire({
        connectionId: e,
        error: a
      });
    }
  },
  IExtHostCheckoutProvider = createDecorator("IExtHostCheckoutProvider"),
  ExtHostCheckoutProvider = class extends Disposable {
    constructor(e) {
      super(), this._checkoutProvider = new ControlledObservableValue(), this._proxy = e.getProxy(MainContext.MainThreadCheckoutProvider);
    }
    registerCheckoutProvider(e) {
      const a = this._checkoutProvider.set(e);
      return this._proxy.$registerCheckoutProvider(), toDisposable(() => {
        a.dispose(), this._proxy.$unregisterCheckoutProvider();
      });
    }
    async $warmCheckoutBranch(e, a) {
      await (await getValue(this._checkoutProvider)).warmCheckoutBranch(e, a);
    }
    async $checkoutBranch(e, a, n, t) {
      const s = await getValue(this._checkoutProvider),
        r = {
          resolveConflict: () => this._proxy.$resolveCheckoutConflict(a),
          onNoConflictDetected: () => this._proxy.$notifyCheckoutNoConflict(a)
        };
      await s.checkoutBranch(r, e, n, t);
    }
    async $ensureCurrentBranchPushed(e, a) {
      await (await getValue(this._checkoutProvider)).ensureCurrentBranchPushed(e, a);
    }
    async $snapshotAndPushCurrentBranch(e, a) {
      return (await getValue(this._checkoutProvider)).snapshotAndPushCurrentBranch(e, a);
    }
    async $hasDirtyWorkingTree(e) {
      return (await getValue(this._checkoutProvider)).hasDirtyWorkingTree(e);
    }
  };
ExtHostCheckoutProvider = __decorate([__param(0, IExtHostRpcService)], ExtHostCheckoutProvider), registerSingleton(IExtHostLocalizationService, ExtHostLocalizationService, 1), registerSingleton(ILoggerService, ExtHostLoggerService, 1), registerSingleton(IExtHostApiDeprecationService, ExtHostApiDeprecationService, 1), registerSingleton(IExtHostCommands, ExtHostCommands, 0), registerSingleton(IExtHostAuthentication, ExtHostAuthentication, 0), registerSingleton(IExtHostConfiguration, ExtHostConfiguration, 0), registerSingleton(IExtHostConsumerFileSystem, ExtHostConsumerFileSystem, 0), registerSingleton(IExtHostTesting, ExtHostTesting, 0), registerSingleton(IExtHostDebugService, WorkerExtHostDebugService, 0), registerSingleton(IExtHostDecorations, ExtHostDecorations, 0), registerSingleton(IExtHostDocumentsAndEditors, ExtHostDocumentsAndEditors, 0), registerSingleton(IExtHostManagedSockets, ExtHostManagedSockets, 0), registerSingleton(IExtHostFileSystemInfo, ExtHostFileSystemInfo, 0), registerSingleton(IExtHostOutputService, ExtHostOutputService, 1), registerSingleton(IExtHostSearch, ExtHostSearch, 0), registerSingleton(IExtHostStorage, ExtHostStorage, 0), registerSingleton(IExtHostTask, WorkerExtHostTask, 0), registerSingleton(IExtHostTerminalService, WorkerExtHostTerminalService, 0), registerSingleton(IExtHostTerminalShellIntegration, ExtHostTerminalShellIntegration, 0), registerSingleton(IExtHostTunnelService, ExtHostTunnelService, 0), registerSingleton(IExtHostWindow, ExtHostWindow, 0), registerSingleton(IExtHostWorkspace, ExtHostWorkspace, 0), registerSingleton(IExtHostSecretState, ExtHostSecretState, 0), registerSingleton(IExtHostEditorTabs, ExtHostEditorTabs, 0), registerSingleton(IExtHostVariableResolverProvider, ExtHostVariableResolverProviderService, 0), registerSingleton(IExtHostTracingService, ExtHostTracingService, 0), registerSingleton(IExtHostMpcService, ExtHostMcpService, 0), registerSingleton(IExtHostSocketProvider, ExtHostSocketProvider, 0), registerSingleton(IExtHostSocketConsumer, ExtHostSocketConsumer, 0), registerSingleton(IExtHostCheckoutProvider, ExtHostCheckoutProvider, 0);
var LogService = class extends Disposable {
    get vscodeService() {
      return this;
    }
    get isDisposed() {
      return this._store.isDisposed;
    }
    constructor(e, a = []) {
      super(), this.logger = new MultiplexLogger([e, ...a]), e.isDisposed || this._register(e.onDidChangeLogLevel(n => this.setLevel(n)));
    }
    get onDidChangeLogLevel() {
      return this.logger.onDidChangeLogLevel;
    }
    setLevel(e) {
      this.logger.setLevel(e);
    }
    getLevel() {
      return this.logger.getLevel();
    }
    trace(e, ...a) {
      this.logger.trace(e, ...a);
    }
    debug(e, ...a) {
      this.logger.debug(e, ...a);
    }
    info(e, ...a) {
      this.logger.info(e, ...a);
    }
    warn(e, ...a) {
      this.logger.warn(e, ...a);
    }
    error(e, ...a) {
      this.logger.error(e, ...a);
    }
    flush() {
      this.logger.flush();
    }
  },
  ExtHostLogService = class extends LogService {
    constructor(e, a, n) {
      const t = n.remote.isRemote ? "remoteexthost" : e ? "workerexthost" : "exthost",
        s = n.remote.isRemote ? localize(2921, null) : localize(e ? 2922 : 2923, null);
      super(a.createLogger(t, {
        name: s
      }));
    }
  };
ExtHostLogService = __decorate([__param(1, ILoggerService), __param(2, IExtHostInitDataService)], ExtHostLogService);
var IExtHostProcessMonitor = createDecorator("extHostProcessMonitor"),
  IExtHostShellExecService = createDecorator("IExtHostShellExecService");
async function raceAgainstTimeout(e, a) {
  let n;
  try {
    return await Promise.race([e.then(() => !1), new Promise(t => {
      n = setTimeout(() => t(!0), a);
    })]);
  } finally {
    n !== void 0 && clearTimeout(n);
  }
}