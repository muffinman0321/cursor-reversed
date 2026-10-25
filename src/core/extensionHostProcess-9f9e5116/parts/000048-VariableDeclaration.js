var Q0e = class {
    constructor(e, n, a) {
      this.remoteAddress = e, this.localAddress = n, this._dispose = a, this._onDispose = new w(), this.onDidDispose = this._onDispose.event;
    }
    dispose() {
      return this._onDispose.fire(), this._dispose();
    }
  },
  iD = class extends pe {
    constructor(e, n) {
      super(), this.logService = e, this.configurationService = n, this._onTunnelOpened = this._register(new w()), this.onTunnelOpened = this._onTunnelOpened.event, this._onTunnelClosed = this._register(new w()), this.onTunnelClosed = this._onTunnelClosed.event, this._onAddedTunnelProvider = this._register(new w()), this.onAddedTunnelProvider = this._onAddedTunnelProvider.event, this._tunnels = new Map(), this._canElevate = !1, this._canChangeProtocol = !0, this._privacyOptions = [], this._factoryInProgress = new Set();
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
        n = Array.from(this._tunnels.values());
      for (const a of n) {
        const r = Array.from(a.values());
        for (const s of r) {
          const o = await s.value;
          o && typeof o != "string" && e.push(o);
        }
      }
      return e;
    }
    async dispose() {
      super.dispose();
      for (const e of this._tunnels.values()) {
        for (const {
          value: n
        } of e.values()) await n.then(a => typeof a != "string" ? a?.dispose() : void 0);
        e.clear();
      }
      this._tunnels.clear();
    }
    setEnvironmentTunnel(e, n, a, r, s) {
      this.addTunnelToMap(e, n, Promise.resolve({
        tunnelRemoteHost: e,
        tunnelRemotePort: n,
        localAddress: a,
        privacy: r,
        protocol: s,
        dispose: () => Promise.resolve()
      }));
    }
    async getExistingTunnel(e, n) {
      (qo(e) || Im(e)) && (e = ST[0]);
      const a = this.getTunnelFromMap(e, n);
      if (a) return ++a.refcount, a.value;
    }
    openTunnel(e, n, a, r, s, o = !1, i, l) {
      this.logService.trace(`ForwardedPorts: (TunnelService) openTunnel request for ${n}:${a} on local port ${s}.`);
      const m = this._tunnelProvider ?? e;
      if (!m) return;
      if (n || (n = "localhost"), r || (r = this.defaultTunnelHost), this._tunnelProvider && this._factoryInProgress.has(a)) {
        this.logService.debug("ForwardedPorts: (TunnelService) Another call to create a tunnel with the same address has occurred before the last one completed. This call will be ignored.");
        return;
      }
      const d = this.retainOrCreateTunnel(m, n, a, r, s, o, i, l);
      return d ? d.then(u => {
        if (u) {
          if (typeof u == "string") return this.logService.trace("ForwardedPorts: (TunnelService) The tunnel provider returned an error when creating the tunnel."), this.removeEmptyOrErrorTunnelFromMap(n, a), u;
        } else {
          this.logService.trace("ForwardedPorts: (TunnelService) New tunnel is undefined."), this.removeEmptyOrErrorTunnelFromMap(n, a);
          return;
        }
        this.logService.trace("ForwardedPorts: (TunnelService) New tunnel established.");
        const p = this.makeTunnel(u);
        return (u.tunnelRemoteHost !== n || u.tunnelRemotePort !== a) && this.logService.warn("ForwardedPorts: (TunnelService) Created tunnel does not match requirements of requested tunnel. Host or port mismatch."), i && u.privacy !== i && this.logService.warn("ForwardedPorts: (TunnelService) Created tunnel does not match requirements of requested tunnel. Privacy mismatch."), this._onTunnelOpened.fire(p), p;
      }) : (this.logService.trace("ForwardedPorts: (TunnelService) Tunnel was not created."), d);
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
          const n = this._tunnels.get(e.tunnelRemoteHost);
          if (n) {
            const a = n.get(e.tunnelRemotePort);
            a && (a.refcount--, await this.tryDisposeTunnel(e.tunnelRemoteHost, e.tunnelRemotePort, a));
          }
        }
      };
    }
    async tryDisposeTunnel(e, n, a) {
      if (a.refcount <= 0) {
        this.logService.trace(`ForwardedPorts: (TunnelService) Tunnel is being disposed ${e}:${n}.`);
        const r = a.value.then(async s => {
          s && typeof s != "string" && (await s.dispose(!0), this._onTunnelClosed.fire({
            host: s.tunnelRemoteHost,
            port: s.tunnelRemotePort
          }));
        });
        return this._tunnels.has(e) && this._tunnels.get(e).delete(n), r;
      }
    }
    async closeTunnel(e, n) {
      this.logService.trace(`ForwardedPorts: (TunnelService) close request for ${e}:${n} `);
      const a = this._tunnels.get(e);
      if (a && a.has(n)) {
        const r = a.get(n);
        r.refcount = 0, await this.tryDisposeTunnel(e, n, r);
      }
    }
    addTunnelToMap(e, n, a) {
      this._tunnels.has(e) || this._tunnels.set(e, new Map()), this._tunnels.get(e).set(n, {
        refcount: 1,
        value: a
      });
    }
    async removeEmptyOrErrorTunnelFromMap(e, n) {
      const a = this._tunnels.get(e);
      if (a) {
        const r = a.get(n),
          s = r ? await r.value : void 0;
        (!s || typeof s == "string") && a.delete(n), a.size === 0 && this._tunnels.delete(e);
      }
    }
    getTunnelFromMap(e, n) {
      const a = [e];
      Im(e) ? (a.push(...ST), a.push(...JS)) : qo(e) && a.push(...JS);
      const r = a.map(s => this._tunnels.get(s));
      for (const s of r) {
        const o = s?.get(n);
        if (o) return o;
      }
    }
    canTunnel(e) {
      return !!X0e(e);
    }
    createWithProvider(e, n, a, r, s, o, i) {
      this.logService.trace(`ForwardedPorts: (TunnelService) Creating tunnel with provider ${n}:${a} on local port ${r}.`);
      const l = a;
      this._factoryInProgress.add(l);
      const m = r === void 0 ? a : r,
        d = {
          elevationRequired: s ? this.isPortPrivileged(m) : !1
        },
        u = {
          remoteAddress: {
            host: n,
            port: a
          },
          localAddressPort: r,
          privacy: o,
          public: o ? o !== "private" : void 0,
          protocol: i
        },
        p = e.forwardPort(u, d);
      return p ? (this.addTunnelToMap(n, a, p), p.finally(() => {
        this.logService.trace("ForwardedPorts: (TunnelService) Tunnel created by provider."), this._factoryInProgress.delete(l);
      })) : this._factoryInProgress.delete(l), p;
    }
  };
iD = J([L(0, en), L(1, Fo)], iD);
var Z0e = class extends Q0e {},
  lD;
(e => {
  function n(r) {
    return {
      remoteAddress: r.remoteAddress,
      localAddress: r.localAddress,
      public: !!r.public,
      privacy: r.privacy ?? (r.public ? ji.Public : ji.Private),
      protocol: r.protocol
    };
  }
  e.fromApiTunnel = n;
  function a(r) {
    return {
      remoteAddress: {
        host: r.tunnelRemoteHost,
        port: r.tunnelRemotePort
      },
      localAddress: r.localAddress,
      public: r.privacy !== ji.ConstantPrivate && r.privacy !== ji.ConstantPrivate,
      privacy: r.privacy,
      protocol: r.protocol
    };
  }
  e.fromServiceTunnel = a;
})(lD || (lD = {}));
var QS = _e("IExtHostTunnelService"),
  ZS = class extends pe {
    constructor(e, n, a) {
      super(), this.logService = n, this.signService = a, this._showCandidatePort = () => Promise.resolve(!0), this._extensionTunnels = new Map(), this._onDidChangeTunnels = this._register(new w()), this.onDidChangeTunnels = this._onDidChangeTunnels.event, this._providerHandleCounter = 0, this._portAttributesProviders = new Map(), this._proxy = e.getProxy(Te.MainThreadTunnelService);
    }
    async openTunnel(e, n) {
      this.logService.trace(`ForwardedPorts: (ExtHostTunnelService) ${e.identifier.value} called openTunnel API for ${n.remoteAddress.host}:${n.remoteAddress.port}.`);
      const a = await this._proxy.$openTunnel(n, e.displayName);
      if (a) {
        const r = new Z0e(a.remoteAddress, a.localAddress, () => this._proxy.$closeTunnel(a.remoteAddress));
        return this._register(r), r;
      }
    }
    async getTunnels() {
      return this._proxy.$getTunnels();
    }
    nextPortAttributesProviderHandle() {
      return this._providerHandleCounter++;
    }
    registerPortsAttributesProvider(e, n) {
      e.portRange === void 0 && e.commandPattern === void 0 && this.logService.error("PortAttributesProvider must specify either a portRange or a commandPattern");
      const a = this.nextPortAttributesProviderHandle();
      return this._portAttributesProviders.set(a, {
        selector: e,
        provider: n
      }), this._proxy.$registerPortsAttributesProvider(e, a), new Xe(() => {
        this._portAttributesProviders.delete(a), this._proxy.$unregisterPortsAttributesProvider(a);
      });
    }
    async $providePortAttributes(e, n, a, r, s) {
      const o = [];
      for (const l of e) {
        const m = this._portAttributesProviders.get(l);
        if (!m) return [];
        o.push(...(await Promise.all(n.map(async d => {
          let u;
          try {
            u = await m.provider.providePortAttributes({
              port: d,
              pid: a,
              commandLine: r
            }, s);
          } catch {
            u = await m.provider.providePortAttributes(d, a, r, s);
          }
          return {
            providedAttributes: u,
            port: d
          };
        }))));
      }
      const i = o.filter(l => !!l.providedAttributes);
      return i.length > 0 ? i.map(l => ({
        autoForwardAction: l.providedAttributes.autoForwardAction,
        port: l.port
      })) : [];
    }
    async $registerCandidateFinder(e) {}
    registerTunnelProvider(e, n) {
      if (this._forwardPortProvider) throw new Error("A tunnel provider has already been registered. Only the first tunnel provider to be registered will be used.");
      this._forwardPortProvider = async (r, s) => (await e.provideTunnel(r, s, Cn.None)) ?? void 0;
      const a = n.tunnelFeatures ? {
        elevation: !!n.tunnelFeatures?.elevation,
        privacyOptions: n.tunnelFeatures?.privacyOptions,
        protocol: n.tunnelFeatures.protocol === void 0 ? !0 : n.tunnelFeatures.protocol
      } : void 0;
      return this._proxy.$setTunnelProvider(a, !0), Promise.resolve(de(() => {
        this._forwardPortProvider = void 0, this._proxy.$setTunnelProvider(void 0, !1);
      }));
    }
    async setTunnelFactory(e, n) {
      const a = {};
      let r = !1,
        s = !1,
        o = !1;
      if (e) {
        e.candidatePortSource !== void 0 && (this._resolverSettingsRegistration = a, s = !0, this._proxy.$setCandidatePortSource(e.candidatePortSource)), e.showCandidatePort && (this._resolverSettingsRegistration = a, o = !0, this._showCandidatePort = e.showCandidatePort, this._proxy.$setCandidateFilter());
        const i = e.tunnelFactory ?? (n ? this.makeManagedTunnelFactory(n) : void 0);
        if (i) {
          this._forwardPortProvider = i, this._forwardPortProviderRegistration = a, r = !0;
          let l = e.tunnelFeatures?.privacyOptions ?? [];
          e.tunnelFeatures?.public && l.length === 0 && (l = [{
            id: "private",
            label: h(2930, null),
            themeIcon: "lock"
          }, {
            id: "public",
            label: h(2931, null),
            themeIcon: "eye"
          }]);
          const m = e.tunnelFeatures ? {
            elevation: !!e.tunnelFeatures?.elevation,
            public: !!e.tunnelFeatures?.public,
            privacyOptions: l,
            protocol: !0
          } : void 0;
          this._proxy.$setTunnelProvider(m, e.alwaysShowPortsView === !0 || !!e.tunnelFactory);
        }
      } else this._forwardPortProvider = void 0, this._forwardPortProviderRegistration = void 0;
      return de(() => {
        r && this._forwardPortProviderRegistration === a && (this._forwardPortProvider = void 0, this._forwardPortProviderRegistration = void 0, this._proxy.$clearTunnelProvider()), this._resolverSettingsRegistration === a && (this._resolverSettingsRegistration = void 0, o && (this._showCandidatePort = () => Promise.resolve(!0), this._proxy.$clearCandidateFilter()), s && this._proxy.$clearCandidatePortSource());
      });
    }
    makeManagedTunnelFactory(e) {
      return e.tunnelFactory;
    }
    async $closeTunnel(e, n) {
      if (this._extensionTunnels.has(e.host)) {
        const a = this._extensionTunnels.get(e.host);
        a.has(e.port) && (n && a.get(e.port).disposeListener.dispose(), await a.get(e.port).tunnel.dispose(), a.delete(e.port));
      }
    }
    async $onDidTunnelsChange() {
      this._onDidChangeTunnels.fire();
    }
    async $forwardPort(e, n) {
      const a = this._forwardPortProvider,
        r = this._forwardPortProviderRegistration;
      if (a) try {
        this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Getting tunnel from provider.");
        const s = a(e, n);
        if (this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Got tunnel promise from provider."), s !== void 0) {
          const o = await s;
          if (this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Successfully awaited tunnel from provider."), o === void 0) {
            this.logService.error("ForwardedPorts: (ExtHostTunnelService) Resolved tunnel is undefined");
            return;
          }
          if (this._forwardPortProvider !== a || this._forwardPortProviderRegistration !== r) {
            await o.dispose();
            return;
          }
          this._extensionTunnels.has(e.remoteAddress.host) || this._extensionTunnels.set(e.remoteAddress.host, new Map());
          const i = this._register(o.onDidDispose(() => (this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Extension fired tunnel's onDidDispose."), this._proxy.$closeTunnel(o.remoteAddress))));
          return this._extensionTunnels.get(e.remoteAddress.host).set(e.remoteAddress.port, {
            tunnel: o,
            disposeListener: i
          }), lD.fromApiTunnel(o);
        } else this.logService.trace("ForwardedPorts: (ExtHostTunnelService) Tunnel is undefined");
      } catch (s) {
        if (this.logService.trace("ForwardedPorts: (ExtHostTunnelService) tunnel provider error"), s instanceof Error) return s.message;
      }
    }
    async $applyCandidateFilter(e) {
      const n = await Promise.all(e.map(r => this._showCandidatePort(r.host, r.port, r.detail ?? ""))),
        a = e.filter((r, s) => n[s]);
      return this.logService.trace(`ForwardedPorts: (ExtHostTunnelService) filtered from ${e.map(r => r.port).join(", ")} to ${a.map(r => r.port).join(", ")}`), a;
    }
  };
ZS = J([L(0, ze), L(1, en), L(2, ym)], ZS), T(), T();
function eGe(e) {
  return [...e.entries()];
}
function nGe(e) {
  return e ? [...e.entries()] : [];
}
T();
var aGe = class {
  constructor(e) {
    this._callback = e, this._terminalBufferMap = new Map();
  }
  dispose() {
    for (const e of this._terminalBufferMap.values()) e.dispose();
  }
  startBuffering(e, n, a = 5) {
    const r = n(s => {
      const o = typeof s == "string" ? s : s.data;
      let i = this._terminalBufferMap.get(e);
      if (i) {
        i.data.push(o);
        return;
      }
      const l = So(() => this.flushBuffer(e), a);
      i = {
        data: [o],
        timeout: l,
        dispose: () => {
          l.dispose(), this.flushBuffer(e), r.dispose();
        }
      }, this._terminalBufferMap.set(e, i);
    });
    return r;
  }
  stopBuffering(e) {
    this._terminalBufferMap.get(e)?.dispose();
  }
  flushBuffer(e) {
    const n = this._terminalBufferMap.get(e);
    n && (this._terminalBufferMap.delete(e), n.timeout.dispose(), this._callback(e, n.data.join("")));
  }
};
T();
function tGe(e) {
  return e.length === 1 ? e[0] : $.concat(e);
}