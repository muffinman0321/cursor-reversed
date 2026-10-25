var DisposableTunnel = class {
    constructor(e, a, n) {
      this.remoteAddress = e, this.localAddress = a, this._dispose = n, this._onDispose = new Emitter(), this.onDidDispose = this._onDispose.event;
    }
    dispose() {
      return this._onDispose.fire(), this._dispose();
    }
  },
  AbstractTunnelService = class extends Disposable {
    constructor(e, a) {
      super(), this.logService = e, this.configurationService = a, this._onTunnelOpened = this._register(new Emitter()), this.onTunnelOpened = this._onTunnelOpened.event, this._onTunnelClosed = this._register(new Emitter()), this.onTunnelClosed = this._onTunnelClosed.event, this._onAddedTunnelProvider = this._register(new Emitter()), this.onAddedTunnelProvider = this._onAddedTunnelProvider.event, this._tunnels = new Map(), this._canElevate = !1, this._canChangeProtocol = !0, this._privacyOptions = [], this._factoryInProgress = new Set();
    }
    get hasTunnelProvider() {
      return !!this._tunnelProvider;
    }
    get defaultTunnelHost() {
      const e = this.configurationService.getValue("remote.localPortHost");
      return !e || e === "localhost" ? "127.0.0.1" : "0.0.0.0";
    }
    setTunnelProvider(e) {
      return this._tunnelProvider = e, e ? (this._onAddedTunnelProvider.fire(), {
        dispose: () => {
          this._tunnelProvider === e && (this._tunnelProvider = void 0, this._canElevate = !1, this._privacyOptions = []);
        }
      }) : (this._canElevate = !1, this._privacyOptions = [], this._onAddedTunnelProvider.fire(), {
        dispose: () => {}
      });
    }
    setTunnelFeatures(e) {
      this._canElevate = e.elevation, this._privacyOptions = e.privacyOptions, this._canChangeProtocol = e.protocol;
    }
    get canChangeProtocol() {
      return this._canChangeProtocol;
    }
    get canElevate() {
      return this._canElevate;
    }
    get canChangePrivacy() {
      return this._privacyOptions.length > 0;
    }
    get privacyOptions() {
      return this._privacyOptions;
    }
    get tunnels() {
      return this.getTunnels();
    }
    async getTunnels() {
      const e = [],
        a = Array.from(this._tunnels.values());
      for (const n of a) {
        const t = Array.from(n.values());
        for (const s of t) {
          const r = await s.value;
          r && typeof r != "string" && e.push(r);
        }
      }
      return e;
    }
    async dispose() {
      super.dispose();
      for (const e of this._tunnels.values()) {
        for (const {
          value: a
        } of e.values()) await a.then(n => typeof n != "string" ? n?.dispose() : void 0);
        e.clear();
      }
      this._tunnels.clear();
    }
    setEnvironmentTunnel(e, a, n, t, s) {
      this.addTunnelToMap(e, a, Promise.resolve({
        tunnelRemoteHost: e,
        tunnelRemotePort: a,
        localAddress: n,
        privacy: t,
        protocol: s,
        dispose: () => Promise.resolve()
      }));
    }
    async getExistingTunnel(e, a) {
      (isAllInterfaces(e) || isLocalhost(e)) && (e = LOCALHOST_ADDRESSES[0]);
      const n = this.getTunnelFromMap(e, a);
      if (n) return ++n.refcount, n.value;
    }
    openTunnel(e, a, n, t, s, r = !1, o, i) {
      this.logService.trace(`ForwardedPorts: (TunnelService) openTunnel request for ${a}:${n} on local port ${s}.`);
      const l = this._tunnelProvider ?? e;
      if (!l) return;
      if (a || (a = "localhost"), t || (t = this.defaultTunnelHost), this._tunnelProvider && this._factoryInProgress.has(n)) {
        this.logService.debug("ForwardedPorts: (TunnelService) Another call to create a tunnel with the same address has occurred before the last one completed. This call will be ignored.");
        return;
      }
      const m = this.retainOrCreateTunnel(l, a, n, t, s, r, o, i);
      return m ? m.then(d => {
        if (d) {
          if (typeof d == "string") return this.logService.trace("ForwardedPorts: (TunnelService) The tunnel provider returned an error when creating the tunnel."), this.removeEmptyOrErrorTunnelFromMap(a, n), d;
        } else {
          this.logService.trace("ForwardedPorts: (TunnelService) New tunnel is undefined."), this.removeEmptyOrErrorTunnelFromMap(a, n);
          return;
        }
        this.logService.trace("ForwardedPorts: (TunnelService) New tunnel established.");
        const c = this.makeTunnel(d);
        return (d.tunnelRemoteHost !== a || d.tunnelRemotePort !== n) && this.logService.warn("ForwardedPorts: (TunnelService) Created tunnel does not match requirements of requested tunnel. Host or port mismatch."), o && d.privacy !== o && this.logService.warn("ForwardedPorts: (TunnelService) Created tunnel does not match requirements of requested tunnel. Privacy mismatch."), this._onTunnelOpened.fire(c), c;
      }) : (this.logService.trace("ForwardedPorts: (TunnelService) Tunnel was not created."), m);
    }
    makeTunnel(e) {
      return {
        tunnelRemotePort: e.tunnelRemotePort,
        tunnelRemoteHost: e.tunnelRemoteHost,
        tunnelLocalPort: e.tunnelLocalPort,
        localAddress: e.localAddress,
        privacy: e.privacy,
        protocol: e.protocol,
        dispose: async () => {
          this.logService.trace(`ForwardedPorts: (TunnelService) dispose request for ${e.tunnelRemoteHost}:${e.tunnelRemotePort} `);
          const a = this._tunnels.get(e.tunnelRemoteHost);
          if (a) {
            const n = a.get(e.tunnelRemotePort);
            n && (n.refcount--, await this.tryDisposeTunnel(e.tunnelRemoteHost, e.tunnelRemotePort, n));
          }
        }
      };
    }
    async tryDisposeTunnel(e, a, n) {
      if (n.refcount <= 0) {
        this.logService.trace(`ForwardedPorts: (TunnelService) Tunnel is being disposed ${e}:${a}.`);
        const t = n.value.then(async s => {
          s && typeof s != "string" && (await s.dispose(!0), this._onTunnelClosed.fire({
            host: s.tunnelRemoteHost,
            port: s.tunnelRemotePort
          }));
        });
        return this._tunnels.has(e) && this._tunnels.get(e).delete(a), t;
      }
    }
    async closeTunnel(e, a) {
      this.logService.trace(`ForwardedPorts: (TunnelService) close request for ${e}:${a} `);
      const n = this._tunnels.get(e);
      if (n && n.has(a)) {
        const t = n.get(a);
        t.refcount = 0, await this.tryDisposeTunnel(e, a, t);
      }
    }
    addTunnelToMap(e, a, n) {
      this._tunnels.has(e) || this._tunnels.set(e, new Map()), this._tunnels.get(e).set(a, {
        refcount: 1,
        value: n
      });
    }
    async removeEmptyOrErrorTunnelFromMap(e, a) {
      const n = this._tunnels.get(e);
      if (n) {
        const t = n.get(a),
          s = t ? await t.value : void 0;
        (!s || typeof s == "string") && n.delete(a), n.size === 0 && this._tunnels.delete(e);
      }
    }
    getTunnelFromMap(e, a) {
      const n = [e];
      isLocalhost(e) ? (n.push(...LOCALHOST_ADDRESSES), n.push(...ALL_INTERFACES_ADDRESSES)) : isAllInterfaces(e) && n.push(...ALL_INTERFACES_ADDRESSES);
      const t = n.map(s => this._tunnels.get(s));
      for (const s of t) {
        const r = s?.get(a);
        if (r) return r;
      }
    }
    canTunnel(e) {
      return !!extractLocalHostUriMetaDataForPortMapping(e);
    }
    createWithProvider(e, a, n, t, s, r, o) {
      this.logService.trace(`ForwardedPorts: (TunnelService) Creating tunnel with provider ${a}:${n} on local port ${t}.`);
      const i = n;
      this._factoryInProgress.add(i);
      const l = t === void 0 ? n : t,
        m = {
          elevationRequired: s ? this.isPortPrivileged(l) : !1
        },
        d = {
          remoteAddress: {
            host: a,
            port: n
          },
          localAddressPort: t,
          privacy: r,
          public: r ? r !== "private" : void 0,
          protocol: o
        },
        c = e.forwardPort(d, m);
      return c ? (this.addTunnelToMap(a, n, c), c.finally(() => {
        this.logService.trace("ForwardedPorts: (TunnelService) Tunnel created by provider."), this._factoryInProgress.delete(i);
      })) : this._factoryInProgress.delete(i), c;
    }
  };
AbstractTunnelService = __decorate([__param(0, ILogService), __param(1, IConfigurationService)], AbstractTunnelService);
var ExtensionTunnel = class extends DisposableTunnel {},
  TunnelDtoConverter;
(e => {
  function a(t) {
    return {
      remoteAddress: t.remoteAddress,
      localAddress: t.localAddress,
      public: !!t.public,
      privacy: t.privacy ?? (t.public ? TunnelPrivacyId.Public : TunnelPrivacyId.Private),
      protocol: t.protocol
    };
  }
  e.fromApiTunnel = a;
  function n(t) {
    return {
      remoteAddress: {
        host: t.tunnelRemoteHost,
        port: t.tunnelRemotePort
      },
      localAddress: t.localAddress,
      public: t.privacy !== TunnelPrivacyId.ConstantPrivate && t.privacy !== TunnelPrivacyId.ConstantPrivate,
      privacy: t.privacy,
      protocol: t.protocol
    };
  }
  e.fromServiceTunnel = n;
})(TunnelDtoConverter || (TunnelDtoConverter = {}));
var IExtHostTunnelService = createDecorator("IExtHostTunnelService"),
  ExtHostTunnelService = class extends Disposable {
    constructor(e, a, n) {
      super(), this.logService = a, this.signService = n, this._showCandidatePort = () => Promise.resolve(!0), this._extensionTunnels = new Map(), this._onDidChangeTunnels = this._register(new Emitter()), this.onDidChangeTunnels = this._onDidChangeTunnels.event, this._providerHandleCounter = 0, this._portAttributesProviders = new Map(), this._proxy = e.getProxy(MainContext.MainThreadTunnelService);
    }
    async openTunnel(e, a) {
      this.logService.trace(`ForwardedPorts: (ExtHostTunnelService) ${e.identifier.value} called openTunnel API for ${a.remoteAddress.host}:${a.remoteAddress.port}.`);
      const n = await this._proxy.$openTunnel(a, e.displayName);
      if (n) {
        const t = new ExtensionTunnel(n.remoteAddress, n.localAddress, () => this._proxy.$closeTunnel(n.remoteAddress));
        return this._register(t), t;
      }
    }
    async getTunnels() {
      return this._proxy.$getTunnels();
    }
    nextPortAttributesProviderHandle() {
      return this._providerHandleCounter++;
    }
    registerPortsAttributesProvider(e, a) {
      e.portRange === void 0 && e.commandPattern === void 0 && this.logService.error("PortAttributesProvider must specify either a portRange or a commandPattern");
      const n = this.nextPortAttributesProviderHandle();
      return this._portAttributesProviders.set(n, {
        selector: e,
        provider: a
      }), this._proxy.$registerPortsAttributesProvider(e, n), new Disposable2(() => {
        this._portAttributesProviders.delete(n), this._proxy.$unregisterPortsAttributesProvider(n);
      });
    }
    async $providePortAttributes(e, a, n, t, s) {
      const r = [];
      for (const i of e) {
        const l = this._portAttributesProviders.get(i);
        if (!l) return [];
        r.push(...(await Promise.all(a.map(async m => {
          let d;
          try {
            d = await l.provider.providePortAttributes({
              port: m,
              pid: n,
              commandLine: t
            }, s);
          } catch {
            d = await l.provider.providePortAttributes(m, n, t, s);
          }
          return {
            providedAttributes: d,
            port: m
          };
        }))));
      }
      const o = r.filter(i => !!i.providedAttributes);
      return o.length > 0 ? o.map(i => ({
        autoForwardAction: i.providedAttributes.autoForwardAction,
        port: i.port
      })) : [];
    }
    async $registerCandidateFinder(e) {}
    registerTunnelProvider(e, a) {
      if (this._forwardPortProvider) throw new Error("A tunnel provider has already been registered. Only the first tunnel provider to be registered will be used.");
      this._forwardPortProvider = async (t, s) => (await e.provideTunnel(t, s, CancellationToken.None)) ?? void 0;
      const n = a.tunnelFeatures ? {
        elevation: !!a.tunnelFeatures?.elevation,
        privacyOptions: a.tunnelFeatures?.privacyOptions,
        protocol: a.tunnelFeatures.protocol === void 0 ? !0 : a.tunnelFeatures.protocol
      } : void 0;
      return this._proxy.$setTunnelProvider(n, !0), Promise.resolve(toDisposable(() => {
        this._forwardPortProvider = void 0, this._proxy.$setTunnelProvider(void 0, !1);
      }));
    }
    async setTunnelFactory(e, a) {
      const n = {};
      let t = !1,
        s = !1,
        r = !1;
      if (e) {
        e.candidatePortSource !== void 0 && (this._resolverSettingsRegistration = n, s = !0, this._proxy.$setCandidatePortSource(e.candidatePortSource)), e.showCandidatePort && (this._resolverSettingsRegistration = n, r = !0, this._showCandidatePort = e.showCandidatePort, this._proxy.$setCandidateFilter());
        const o = e.tunnelFactory ?? (a ? this.makeManagedTunnelFactory(a) : void 0);
        if (o) {
          this._forwardPortProvider = o, this._forwardPortProviderRegistration = n, t = !0;
          let i = e.tunnelFeatures?.privacyOptions ?? [];
          e.tunnelFeatures?.public && i.length === 0 && (i = [{
            id: "private",
            label: localize(2930, null),
            themeIcon: "lock"
          }, {
            id: "public",
            label: localize(2931, null),
            themeIcon: "eye"
          }]);
          const l = e.tunnelFeatures ? {
            elevation: !!e.tunnelFeatures?.elevation,
            public: !!e.tunnelFeatures?.public,
            privacyOptions: i,
            protocol: !0
          } : void 0;
          this._proxy.$setTunnelProvider(l, e.alwaysShowPortsView === !0 || !!e.tunnelFactory);
        }
      } else this._forwardPortProvider = void 0, this._forwardPortProviderRegistration = void 0;
      return toDisposable(() => {
        t && this._forwardPortProviderRegistration === n && (this._forwardPortProvider = void 0, this._forwardPortProviderRegistration = void 0, this._proxy.$clearTunnelProvider()), this._resolverSettingsRegistration === n && (this._resolverSettingsRegistration = void 0, r && (this._showCandidatePort = () => Promise.resolve(!0), this._proxy.$clearCandidateFilter()), s && this._proxy.$clearCandidatePortSource());
      });
    }
    makeManagedTunnelFactory(e) {
      return e.tunnelFactory;
    }
    async $closeTunnel(e, a) {
      if (this._extensionTunnels.has(e.host)) {
        const n = this._extensionTunnels.get(e.host);
        n.has(e.port) && (a && n.get(e.port).disposeListener.dispose(), await n.get(e.port).tunnel.dispose(), n.delete(e.port));
      }
    }
    async $onDidTunnelsChange() {
      this._onDidChangeTunnels.fire();
    }
    async $forwardPort(e, a) {
      const n = this._forwardPortProvider,
        t = this._forwardPortProviderRegistration;
      if (n) try {
        this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Getting tunnel from provider.");
        const s = n(e, a);
        if (this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Got tunnel promise from provider."), s !== void 0) {
          const r = await s;
          if (this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Successfully awaited tunnel from provider."), r === void 0) {
            this.logService.error("ForwardedPorts: (ExtHostTunnelService) Resolved tunnel is undefined");
            return;
          }
          if (this._forwardPortProvider !== n || this._forwardPortProviderRegistration !== t) {
            await r.dispose();
            return;
          }
          this._extensionTunnels.has(e.remoteAddress.host) || this._extensionTunnels.set(e.remoteAddress.host, new Map());
          const o = this._register(r.onDidDispose(() => (this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Extension fired tunnel's onDidDispose."), this._proxy.$closeTunnel(r.remoteAddress))));
          return this._extensionTunnels.get(e.remoteAddress.host).set(e.remoteAddress.port, {
            tunnel: r,
            disposeListener: o
          }), TunnelDtoConverter.fromApiTunnel(r);
        } else this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Tunnel is undefined");
      } catch (s) {
        if (this.logService.trace("ForwardedPorts: (ExtHostTunnelService) tunnel provider error"), s instanceof Error) return s.message;
      }
    }
    async $applyCandidateFilter(e) {
      const a = await Promise.all(e.map(t => this._showCandidatePort(t.host, t.port, t.detail ?? ""))),
        n = e.filter((t, s) => a[s]);
      return this.logService.trace(`ForwardedPorts: (ExtHostTunnelService) filtered from ${e.map(t => t.port).join(", ")} to ${n.map(t => t.port).join(", ")}`), n;
    }
  };
ExtHostTunnelService = __decorate([__param(0, IExtHostRpcService), __param(1, ILogService), __param(2, ISignService)], ExtHostTunnelService);
function serializeEnvironmentVariableCollection(e) {
  return [...e.entries()];
}
function serializeEnvironmentDescriptionMap(e) {
  return e ? [...e.entries()] : [];
}
var TerminalDataBufferer = class {
  constructor(e) {
    this._callback = e, this._terminalBufferMap = new Map();
  }
  dispose() {
    for (const e of this._terminalBufferMap.values()) e.dispose();
  }
  startBuffering(e, a, n = 5) {
    const t = a(s => {
      const r = typeof s == "string" ? s : s.data;
      let o = this._terminalBufferMap.get(e);
      if (o) {
        o.data.push(r);
        return;
      }
      const i = disposableTimeout(() => this.flushBuffer(e), n);
      o = {
        data: [r],
        timeout: i,
        dispose: () => {
          i.dispose(), this.flushBuffer(e), t.dispose();
        }
      }, this._terminalBufferMap.set(e, o);
    });
    return t;
  }
  stopBuffering(e) {
    this._terminalBufferMap.get(e)?.dispose();
  }
  flushBuffer(e) {
    const a = this._terminalBufferMap.get(e);
    a && (this._terminalBufferMap.delete(e), a.timeout.dispose(), this._callback(e, a.data.join("")));
  }
};
function reduceToVSBuffer(e) {
  return e.length === 1 ? e[0] : VSBuffer.concat(e);
}