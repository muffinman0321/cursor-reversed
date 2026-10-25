var S_b = Pzi,
  tKs = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c) {
      super(), this.tunnelService = t, this.storageService = e, this.configurationService = n, this.environmentService = i, this.remoteAuthorityResolverService = r, this.workspaceContextService = s, this.logService = o, this.dialogService = a, this.extensionService = l, this.contextKeyService = c, this.inProgress = new Map(), this._onForwardPort = this._register(new Ze()), this.onForwardPort = this._onForwardPort.event, this._onClosePort = this._register(new Ze()), this.onClosePort = this._onClosePort.event, this._onPortName = this._register(new Ze()), this.onPortName = this._onPortName.event, this._onCandidatesChanged = this._register(new Ze()), this.onCandidatesChanged = this._onCandidatesChanged.event, this._onEnvironmentTunnelsSet = this._register(new Ze()), this.onEnvironmentTunnelsSet = this._onEnvironmentTunnelsSet.event, this._environmentTunnelsSet = !1, this.restoreListener = this._register(new ei()), this.restoreComplete = !1, this.onRestoreComplete = this._register(new Ze()), this.unrestoredExtensionTunnels = new Map(), this.sessionCachedProperties = new Map(), this.portAttributesProviders = [], this.hasCheckedExtensionsOnTunnelOpened = !1, this.mismatchCooldown = new Date(), this.configPortsAttributes = this._register(new S_b(n)), this.tunnelRestoreValue = this.getTunnelRestoreValue(), this._register(this.configPortsAttributes.onDidChangeAttributes(this.updateAttributes, this)), this.forwarded = new Map(), this.remoteTunnels = new Map(), this.tunnelService.tunnels.then(async u => {
        const d = await this.getAttributes(u.map(h => ({
          port: h.tunnelRemotePort,
          host: h.tunnelRemoteHost
        })));
        for (const h of u) if (h.localAddress) {
          const p = WC(h.tunnelRemoteHost, h.tunnelRemotePort),
            f = zU(this._candidates ?? new Map(), h.tunnelRemoteHost, h.tunnelRemotePort);
          this.forwarded.set(p, {
            remotePort: h.tunnelRemotePort,
            remoteHost: h.tunnelRemoteHost,
            localAddress: h.localAddress,
            protocol: d?.get(h.tunnelRemotePort)?.protocol ?? lU.Http,
            localUri: await this.makeLocalUri(h.localAddress, d?.get(h.tunnelRemotePort)),
            localPort: h.tunnelLocalPort,
            name: d?.get(h.tunnelRemotePort)?.label,
            runningProcess: f?.detail,
            hasRunningProcess: !!f,
            pid: f?.pid,
            privacy: h.privacy,
            source: JVs
          }), this.remoteTunnels.set(p, h);
        }
      }), this.detected = new Map(), this._register(this.tunnelService.onTunnelOpened(async u => {
        const d = WC(u.tunnelRemoteHost, u.tunnelRemotePort);
        if (!zU(this.forwarded, u.tunnelRemoteHost, u.tunnelRemotePort) && !zU(this.detected, u.tunnelRemoteHost, u.tunnelRemotePort) && !zU(this.inProgress, u.tunnelRemoteHost, u.tunnelRemotePort) && u.localAddress) {
          const h = zU(this._candidates ?? new Map(), u.tunnelRemoteHost, u.tunnelRemotePort),
            p = (await this.getAttributes([{
              port: u.tunnelRemotePort,
              host: u.tunnelRemoteHost
            }]))?.get(u.tunnelRemotePort);
          this.forwarded.set(d, {
            remoteHost: u.tunnelRemoteHost,
            remotePort: u.tunnelRemotePort,
            localAddress: u.localAddress,
            protocol: p?.protocol ?? lU.Http,
            localUri: await this.makeLocalUri(u.localAddress, p),
            localPort: u.tunnelLocalPort,
            name: p?.label,
            closeable: !0,
            runningProcess: h?.detail,
            hasRunningProcess: !!h,
            pid: h?.pid,
            privacy: u.privacy,
            source: JVs
          });
        }
        await this.storeForwarded(), this.checkExtensionActivationEvents(!0), this.remoteTunnels.set(d, u), this._onForwardPort.fire(this.forwarded.get(d));
      })), this._register(this.tunnelService.onTunnelClosed(u => this.onTunnelClosed(u, "Other"))), this.checkExtensionActivationEvents(!1);
    }
    extensionHasActivationEvent() {
      return this.extensionService.extensions.find(t => t.activationEvents?.includes(b_b)) ? (this.contextKeyService.createKey(f3t.key, !0), !0) : !1;
    }
    checkExtensionActivationEvents(t) {
      if (this.hasCheckedExtensionsOnTunnelOpened || (t && (this.hasCheckedExtensionsOnTunnelOpened = !0), this.environmentService.remoteAuthority !== void 0 && !t) || this.extensionHasActivationEvent()) return;
      const n = this._register(this.extensionService.onDidRegisterExtensions(() => {
        this.extensionHasActivationEvent() && n.dispose();
      }));
    }
    async onTunnelClosed(t, e) {
      const n = WC(t.host, t.port);
      this.forwarded.has(n) && (this.forwarded.delete(n), await this.storeForwarded(), this._onClosePort.fire(t));
    }
    makeLocalUri(t, e) {
      if (t.startsWith("http")) return st.parse(t);
      const n = e?.protocol ?? "http";
      return st.parse(`${n}://${t}`);
    }
    async addStorageKeyPostfix(t) {
      const e = this.workspaceContextService.getWorkspace(),
        n = e.configuration ? sR(e.configuration.path) : e.folders.length > 0 ? sR(e.folders[0].uri.path) : void 0;
      if (n === void 0) {
        this.logService.debug("Could not get workspace hash for forwarded ports storage key.");
        return;
      }
      return `${t}.${this.environmentService.remoteAuthority}.${n}`;
    }
    async getTunnelRestoreStorageKey() {
      return this.addStorageKeyPostfix(ZVs);
    }
    async getRestoreExpirationStorageKey() {
      return this.addStorageKeyPostfix(k8c);
    }
    async getTunnelRestoreValue() {
      const t = this.storageService.get(ZVs, 1);
      if (t) return this.storageService.remove(ZVs, 1), await this.storeForwarded(), t;
      const e = await this.getTunnelRestoreStorageKey();
      if (e) return this.storageService.get(e, 0);
    }
    async restoreForwarded() {
      if (this.cleanupExpiredTunnelsForRestore(), this.configurationService.getValue("remote.restoreForwardedPorts")) {
        const t = await this.tunnelRestoreValue;
        if (t && t !== this.knownPortsRestoreValue) {
          const e = JSON.parse(t) ?? [];
          this.logService.trace(`ForwardedPorts: (TunnelModel) restoring ports ${e.map(i => i.remotePort).join(", ")}`);
          const n = !!this.configurationService.getValue("remote.autoForwardPorts");
          for (const i of e) {
            if (i.source.source === 1 && !n) {
              this.logService.trace(`ForwardedPorts: (TunnelModel) not restoring auto forwarded port ${i.remotePort}, automatic forwarding is off`);
              continue;
            }
            const r = zU(this.detected, i.remoteHost, i.remotePort);
            i.source.source !== 2 && !r || i.source.source === 2 && r ? await this.doForward({
              remote: {
                host: i.remoteHost,
                port: i.remotePort
              },
              local: i.localPort,
              name: i.name,
              elevateIfNeeded: !0,
              source: i.source
            }) : i.source.source === 2 && !r && this.unrestoredExtensionTunnels.set(WC(i.remoteHost, i.remotePort), i);
          }
        }
      }
      if (this.restoreComplete = !0, this.onRestoreComplete.fire(), !this.restoreListener.value) {
        const t = await this.getTunnelRestoreStorageKey(),
          e = new Pt();
        this.restoreListener.value = e, e.add(this.storageService.onDidChangeValue(0, void 0, e)(async n => {
          n.key === t && (this.tunnelRestoreValue = Promise.resolve(this.storageService.get(t, 0)), await this.restoreForwarded());
        }));
      }
    }
    cleanupExpiredTunnelsForRestore() {
      const t = this.storageService.keys(0, 0).filter(e => e.startsWith(k8c));
      for (const e of t) {
        const n = this.storageService.getNumber(e, 0);
        if (n && n < Date.now()) {
          this.tunnelRestoreValue = Promise.resolve(void 0);
          const i = e.replace(k8c, ZVs);
          this.storageService.remove(e, 0), this.storageService.remove(i, 0);
        }
      }
    }
    async storeForwarded() {
      if (this.configurationService.getValue("remote.restoreForwardedPorts")) {
        const t = Array.from(this.forwarded.values()),
          e = t.map(s => ({
            remoteHost: s.remoteHost,
            remotePort: s.remotePort,
            localPort: s.localPort,
            name: s.name,
            localAddress: s.localAddress,
            localUri: s.localUri,
            protocol: s.protocol,
            source: s.source
          }));
        let n;
        t.length > 0 && (n = JSON.stringify(e));
        const i = await this.getTunnelRestoreStorageKey(),
          r = await this.getRestoreExpirationStorageKey();
        !n && i && r ? (this.storageService.remove(i, 0), this.storageService.remove(r, 0)) : n !== this.knownPortsRestoreValue && i && r && (this.storageService.store(i, n, 0, 0), this.storageService.store(r, Date.now() + sCE, 0, 0)), this.knownPortsRestoreValue = n;
      }
    }
    async showPortMismatchModalIfNeeded(t, e, n) {
      if (!t.tunnelLocalPort || !n?.requireLocalPort || t.tunnelLocalPort === e) return;
      const i = new Date();
      if (this.mismatchCooldown.getTime() + rCE > i.getTime()) return;
      this.mismatchCooldown = i;
      const r = D(12997, null, e, t.tunnelRemotePort, t.tunnelLocalPort);
      return this.dialogService.info(r);
    }
    async forward(t, e) {
      return !this.restoreComplete && this.environmentService.remoteAuthority && (await sn.toPromise(this.onRestoreComplete.event)), this.doForward(t, e);
    }
    async doForward(t, e) {
      await this.extensionService.activateByEvent(b_b);
      const n = zU(this.forwarded, t.remote.host, t.remote.port);
      e = e ?? (e !== null ? (await this.getAttributes([t.remote]))?.get(t.remote.port) : void 0);
      const i = t.local !== void 0 ? t.local : t.remote.port;
      let r;
      if (n) return this.mergeAttributesIntoExistingTunnel(n, t, e);
      {
        const s = this.environmentService.remoteAuthority,
          o = s ? {
            getAddress: async () => (await this.remoteAuthorityResolverService.resolveAuthority(s)).authority
          } : void 0,
          a = WC(t.remote.host, t.remote.port);
        this.inProgress.set(a, !0), t = this.mergeCachedAndUnrestoredProperties(a, t);
        const l = await this.tunnelService.openTunnel(o, t.remote.host, t.remote.port, void 0, i, t.elevateIfNeeded ? t.elevateIfNeeded : e?.elevateIfNeeded, t.privacy, e?.protocol);
        if (typeof l == "string") r = l;else if (l && l.localAddress) {
          const c = zU(this._candidates ?? new Map(), t.remote.host, t.remote.port),
            u = l.protocol ? l.protocol === lU.Https ? lU.Https : lU.Http : e?.protocol ?? lU.Http,
            d = {
              remoteHost: l.tunnelRemoteHost,
              remotePort: l.tunnelRemotePort,
              localPort: l.tunnelLocalPort,
              name: e?.label ?? t.name,
              closeable: !0,
              localAddress: l.localAddress,
              protocol: u,
              localUri: await this.makeLocalUri(l.localAddress, e),
              runningProcess: c?.detail,
              hasRunningProcess: !!c,
              pid: c?.pid,
              source: t.source ?? JVs,
              privacy: l.privacy
            };
          return this.forwarded.set(a, d), this.remoteTunnels.set(a, l), this.inProgress.delete(a), await this.storeForwarded(), await this.showPortMismatchModalIfNeeded(l, i, e), this._onForwardPort.fire(d), l;
        }
        this.inProgress.delete(a);
      }
      return r;
    }
    mergeCachedAndUnrestoredProperties(t, e) {
      const n = this.unrestoredExtensionTunnels.has(t) ? this.unrestoredExtensionTunnels : this.sessionCachedProperties.has(t) ? this.sessionCachedProperties : void 0;
      if (n) {
        const i = n.get(t);
        n.delete(t), i && (e.name = i.name ?? e.name, e.local = ("local" in i ? i.local : "localPort" in i ? i.localPort : void 0) ?? e.local, e.privacy = e.privacy);
      }
      return e;
    }
    async mergeAttributesIntoExistingTunnel(t, e, n) {
      const i = n?.label ?? e.name;
      let r;
      (o => {
        o[o.None = 0] = "None", o[o.Fire = 1] = "Fire", o[o.Reopen = 2] = "Reopen";
      })(r || (r = {}));
      let s = 0;
      switch (i !== t.name && (t.name = i, s = 1), (n?.protocol || t.protocol !== lU.Http) && n?.protocol !== t.protocol && (e.source = t.source, s = 2), e.privacy && t.privacy !== e.privacy && (s = 2), s) {
        case 1:
          {
            this._onForwardPort.fire();
            break;
          }
        case 2:
          await this.close(t.remoteHost, t.remotePort, "User"), await this.doForward(e, n);
      }
      return zU(this.remoteTunnels, e.remote.host, e.remote.port);
    }
    async name(t, e, n) {
      const i = zU(this.forwarded, t, e),
        r = WC(t, e);
      if (i) {
        i.name = n, await this.storeForwarded(), this._onPortName.fire({
          host: t,
          port: e
        });
        return;
      } else this.detected.has(r) && (this.detected.get(r).name = n, this._onPortName.fire({
        host: t,
        port: e
      }));
    }
    async close(t, e, n) {
      const i = WC(t, e),
        r = this.forwarded.get(i);
      return n === "AutoForwardEnd" && r && r.source.source === 1 && this.sessionCachedProperties.set(i, {
        local: r.localPort,
        name: r.name,
        privacy: r.privacy
      }), await this.tunnelService.closeTunnel(t, e), this.onTunnelClosed({
        host: t,
        port: e
      }, n);
    }
    address(t, e) {
      const n = WC(t, e);
      return (this.forwarded.get(n) || this.detected.get(n))?.localAddress;
    }
    get environmentTunnelsSet() {
      return this._environmentTunnelsSet;
    }
    addEnvironmentTunnels(t) {
      if (t) for (const e of t) {
        const n = zU(this._candidates ?? new Map(), e.remoteAddress.host, e.remoteAddress.port),
          i = typeof e.localAddress == "string" ? e.localAddress : WC(e.localAddress.host, e.localAddress.port);
        this.detected.set(WC(e.remoteAddress.host, e.remoteAddress.port), {
          remoteHost: e.remoteAddress.host,
          remotePort: e.remoteAddress.port,
          localAddress: i,
          protocol: lU.Http,
          localUri: this.makeLocalUri(i),
          closeable: !1,
          runningProcess: n?.detail,
          hasRunningProcess: !!n,
          pid: n?.pid,
          privacy: xpe.ConstantPrivate,
          source: {
            source: 2,
            description: D(12998, null)
          }
        }), this.tunnelService.setEnvironmentTunnel(e.remoteAddress.host, e.remoteAddress.port, i, xpe.ConstantPrivate, lU.Http);
      }
      this._environmentTunnelsSet = !0, this._onEnvironmentTunnelsSet.fire(), this._onForwardPort.fire();
    }
    setCandidateFilter(t) {
      this._candidateFilter = t;
    }
    async setCandidates(t) {
      let e = t;
      this._candidateFilter && (e = await this._candidateFilter(t));
      const n = this.updateInResponseToCandidates(e);
      this.logService.trace(`ForwardedPorts: (TunnelModel) removed candidates ${Array.from(n.values()).map(i => i.port).join(", ")}`), this._onCandidatesChanged.fire(n);
    }
    updateInResponseToCandidates(t) {
      const e = this._candidates ?? new Map(),
        n = new Map();
      return this._candidates = n, t.forEach(i => {
        const r = WC(i.host, i.port);
        n.set(r, {
          host: i.host,
          port: i.port,
          detail: i.detail,
          pid: i.pid
        }), e.has(r) && e.delete(r);
        const s = zU(this.forwarded, i.host, i.port);
        s && (s.runningProcess = i.detail, s.hasRunningProcess = !0, s.pid = i.pid);
      }), e.forEach((i, r) => {
        const s = vUn(r);
        if (!s) return;
        const o = zU(this.forwarded, s.host, s.port);
        o && (o.runningProcess = void 0, o.hasRunningProcess = !1, o.pid = void 0);
        const a = zU(this.detected, s.host, s.port);
        a && (a.runningProcess = void 0, a.hasRunningProcess = !1, a.pid = void 0);
      }), e;
    }
    get candidates() {
      return this._candidates ? Array.from(this._candidates.values()) : [];
    }
    get candidatesOrUndefined() {
      return this._candidates ? this.candidates : void 0;
    }
    async updateAttributes() {
      const t = Array.from(this.forwarded.values()),
        e = await this.getAttributes(t.map(n => ({
          port: n.remotePort,
          host: n.remoteHost
        })), !1);
      if (e) for (const n of t) {
        const i = e.get(n.remotePort);
        (i?.protocol || n.protocol !== lU.Http) && i?.protocol !== n.protocol && (await this.doForward({
          remote: {
            host: n.remoteHost,
            port: n.remotePort
          },
          local: n.localPort,
          name: n.name,
          source: n.source
        }, i)), i && i.label && i.label !== n.name && (await this.name(n.remoteHost, n.remotePort, i.label));
      }
    }
    async getAttributes(t, e = !0) {
      const n = new Map(),
        i = new Map();
      t.forEach(l => {
        const c = zU(this._candidates ?? new Map(), Xxn[0], l.port) ?? l;
        if (c) {
          n.set(l.port, c);
          const u = oCE(c) ? c.pid : void 0;
          i.has(u) || i.set(u, []), i.get(u)?.push(l.port);
        }
      });
      const r = new Map();
      if (t.forEach(l => {
        const c = this.configPortsAttributes.getAttributes(l.port, l.host, n.get(l.port)?.detail);
        c && r.set(l.port, c);
      }), this.portAttributesProviders.length === 0 || !e) return r.size > 0 ? r : void 0;
      const s = await Promise.all(this.portAttributesProviders.flatMap(l => Array.from(i.entries()).map(c => {
          const u = c[1],
            d = n.get(u[0]);
          return l.providePortAttributes(u, d?.pid, d?.detail, Qs.None);
        }))),
        o = new Map();
      if (s.forEach(l => l.forEach(c => {
        c && o.set(c.port, c);
      })), !r && !o) return;
      const a = new Map();
      return t.forEach(l => {
        const c = r.get(l.port),
          u = o.get(l.port);
        a.set(l.port, {
          elevateIfNeeded: c?.elevateIfNeeded,
          label: c?.label,
          onAutoForward: c?.onAutoForward ?? S_b.providedActionToAction(u?.autoForwardAction),
          requireLocalPort: c?.requireLocalPort,
          protocol: c?.protocol
        });
      }), a;
    }
    addAttributesProvider(t) {
      this.portAttributesProviders.push(t);
    }
  };
Ae([CZ(1e3)], tKs.prototype, "storeForwarded", null), tKs = Ae([F(0, e5), F(1, yi), F(2, fi), F(3, cs), F(4, EF), F(5, kr), F(6, Ni), F(7, ud), F(8, nd), F(9, Dr)], tKs), d5();
var l3 = Qn("remoteExplorerService"),
  k_b = "remote.explorerType",
  v3t = "~remote.forwardedPorts",
  w8c = "~remote.forwardedPortsContainer",
  L1e = "remote.autoForwardPorts",
  y8e = "remote.autoForwardPortsSource",
  nKs = "remote.autoForwardPortsFallback",
  Mpt = "process",
  iKs = "output",
  rKs = "hybrid",
  D7 = (t => (t.Candidate = "Candidate", t.Detected = "Detected", t.Forwarded = "Forwarded", t.Add = "Add", t))(D7 || {}),
  iue = (t => (t[t.None = 0] = "None", t[t.New = 1] = "New", t[t.Label = 2] = "Label", t[t.LocalPort = 3] = "LocalPort", t))(iue || {}),
  aCE = {
    type: "object",
    required: ["id"],
    properties: {
      id: {
        description: D(12985, null),
        type: "string"
      }
    }
  },
  lCE = vI.registerExtensionPoint({
    extensionPoint: "remoteHelp",
    jsonSchema: {
      description: D(12986, null),
      type: "object",
      properties: {
        getStarted: {
          description: D(12987, null),
          oneOf: [{
            type: "string"
          }, aCE]
        },
        documentation: {
          description: D(12988, null),
          type: "string"
        },
        feedback: {
          description: D(12989, null),
          type: "string",
          markdownDeprecationMessage: D(12990, null, "`reportIssue`")
        },
        reportIssue: {
          description: D(12991, null),
          type: "string"
        },
        issues: {
          description: D(12992, null),
          type: "string"
        }
      }
    }
  }),
  _Un = (t => (t[t.Disabled = 0] = "Disabled", t[t.ViewOnly = 1] = "ViewOnly", t[t.AdditionalFeatures = 2] = "AdditionalFeatures", t))(_Un || {}),
  C8c = class extends at {
    constructor(t, e, n) {
      super(), this.storageService = t, this.tunnelService = e, this._targetType = [], this._onDidChangeTargetType = this._register(new Ze()), this.onDidChangeTargetType = this._onDidChangeTargetType.event, this._onDidChangeHelpInformation = this._register(new Ze()), this.onDidChangeHelpInformation = this._onDidChangeHelpInformation.event, this._helpInformation = [], this._onDidChangeEditable = this._register(new Ze()), this.onDidChangeEditable = this._onDidChangeEditable.event, this._onEnabledPortsFeatures = this._register(new Ze()), this.onEnabledPortsFeatures = this._onEnabledPortsFeatures.event, this._portsFeaturesEnabled = 0, this.namedProcesses = new Map(), this._tunnelModel = this._register(n.createInstance(tKs)), this._register(lCE.setHandler(i => {
        this._helpInformation.push(...i), this._onDidChangeHelpInformation.fire(i);
      }));
    }
    get helpInformation() {
      return this._helpInformation;
    }
    set targetType(t) {
      const e = this._targetType.length > 0 ? this._targetType[0] : "",
        n = t.length > 0 ? t[0] : "";
      e !== n && (this._targetType = t, this.storageService.store(k_b, this._targetType.toString(), 1, 1), this.storageService.store(k_b, this._targetType.toString(), 0, 0), this._onDidChangeTargetType.fire(this._targetType));
    }
    get targetType() {
      return this._targetType;
    }
    get tunnelModel() {
      return this._tunnelModel;
    }
    forward(t, e) {
      return this.tunnelModel.forward(t, e);
    }
    close(t, e) {
      return this.tunnelModel.close(t.host, t.port, e);
    }
    setTunnelInformation(t) {
      t?.features && this.tunnelService.setTunnelFeatures(t.features), this.tunnelModel.addEnvironmentTunnels(t?.environmentTunnels);
    }
    setEditable(t, e, n) {
      n ? this._editable = {
        tunnelItem: t,
        data: n,
        editId: e
      } : this._editable = void 0, this._onDidChangeEditable.fire(t ? {
        tunnel: t,
        editId: e
      } : void 0);
    }
    getEditableData(t, e) {
      return this._editable && (!t && t === this._editable.tunnelItem || t && this._editable.tunnelItem?.remotePort === t.remotePort && this._editable.tunnelItem.remoteHost === t.remoteHost && this._editable.editId === e) ? this._editable.data : void 0;
    }
    setCandidateFilter(t) {
      return t ? (this._candidateFilter = t, this.tunnelModel.setCandidateFilter(t), {
        dispose: () => {
          this._candidateFilter === t && (this._candidateFilter = void 0, this.tunnelModel.setCandidateFilter(void 0));
        }
      }) : {
        dispose: () => {}
      };
    }
    onFoundNewCandidates(t) {
      this.tunnelModel.setCandidates(t);
    }
    restore() {
      return this.tunnelModel.restoreForwarded();
    }
    enablePortsFeatures(t) {
      this._portsFeaturesEnabled = t ? 1 : 2, this._onEnabledPortsFeatures.fire();
    }
    get portsFeaturesEnabled() {
      return this._portsFeaturesEnabled;
    }
  };
C8c = Ae([F(0, yi), F(1, e5), F(2, _n)], C8c), Cn(l3, C8c, 1), PO(), Ve(), Gs(), ur(), Xi(), If(), To(), Jf(), Vi();
var w_b = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this.remoteExplorerService = e, this.tunnelService = n, this.notificationService = i, this.configurationService = r, this.logService = s, this.remoteAgentService = o, this.contextKeyService = a, this.elevateionRetry = !1, this.portsAttributesProviders = new Map(), this.candidateFilter = this._register(new ei()), this.candidatePortSourceGeneration = 0, this.tunnelProviderRegistration = this._register(new ei()), this._alreadyRegistered = !1, this._proxy = t.getProxy(kb.ExtHostTunnelService), this._register(n.onTunnelOpened(() => this._proxy.$onDidTunnelsChange())), this._register(n.onTunnelClosed(() => this._proxy.$onDidTunnelsChange()));
  }
  dispose() {
    this.$clearTunnelProvider(), this.$clearCandidateFilter(), this.$clearCandidatePortSource(), super.dispose();
  }
  processFindingEnabled() {
    return (!!this.configurationService.getValue(L1e) || this.tunnelService.hasTunnelProvider) && this.configurationService.getValue(y8e) !== iKs;
  }
  async $setRemoteTunnelService(t) {
    this.remoteExplorerService.namedProcesses.set(t, "Code Extension Host"), this.remoteExplorerService.portsFeaturesEnabled === _Un.AdditionalFeatures ? this._proxy.$registerCandidateFinder(this.processFindingEnabled()) : this._register(this.remoteExplorerService.onEnabledPortsFeatures(() => this._proxy.$registerCandidateFinder(this.processFindingEnabled()))), this._register(this.configurationService.onDidChangeConfiguration(async e => {
      if (this.remoteExplorerService.portsFeaturesEnabled === _Un.AdditionalFeatures && (e.affectsConfiguration(L1e) || e.affectsConfiguration(y8e))) return this._proxy.$registerCandidateFinder(this.processFindingEnabled());
    })), this._register(this.tunnelService.onAddedTunnelProvider(async () => {
      if (this.remoteExplorerService.portsFeaturesEnabled === _Un.AdditionalFeatures) return this._proxy.$registerCandidateFinder(this.processFindingEnabled());
    }));
  }
  async $registerPortsAttributesProvider(t, e) {
    this.portsAttributesProviders.set(e, t), this._alreadyRegistered || (this.remoteExplorerService.tunnelModel.addAttributesProvider(this), this._alreadyRegistered = !0);
  }
  async $unregisterPortsAttributesProvider(t) {
    this.portsAttributesProviders.delete(t);
  }
  async providePortAttributes(t, e, n, i) {
    if (this.portsAttributesProviders.size === 0) return [];
    const r = Array.from(this.portsAttributesProviders.entries()).filter(s => {
      const o = s[1],
        a = typeof o.portRange == "number" ? [o.portRange, o.portRange + 1] : o.portRange,
        l = a ? t.some(u => a[0] <= u && u < a[1]) : !0,
        c = !o.commandPattern || n && n.match(o.commandPattern);
      return l && c;
    }).map(s => s[0]);
    return r.length === 0 ? [] : this._proxy.$providePortAttributes(r, t, e, n, i);
  }
  async $openTunnel(t, e) {
    const n = await this.remoteExplorerService.forward({
      remote: t.remoteAddress,
      local: t.localAddressPort,
      name: t.label,
      source: {
        source: Jrn.Extension,
        description: e
      },
      elevateIfNeeded: !1
    });
    if (!(!n || typeof n == "string")) return !this.elevateionRetry && t.localAddressPort !== void 0 && n.tunnelLocalPort !== void 0 && this.tunnelService.isPortPrivileged(t.localAddressPort) && n.tunnelLocalPort !== t.localAddressPort && this.tunnelService.canElevate && this.elevationPrompt(t, n, e), QVs.fromServiceTunnel(n);
  }
  async elevationPrompt(t, e, n) {
    return this.notificationService.prompt(ii.Info, D(2786, null, n, t.remoteAddress.port, t.localAddressPort), [{
      label: D(2787, null, e.tunnelRemotePort),
      run: async () => {
        this.elevateionRetry = !0, await this.remoteExplorerService.close({
          host: e.tunnelRemoteHost,
          port: e.tunnelRemotePort
        }, N1e.Other), await this.remoteExplorerService.forward({
          remote: t.remoteAddress,
          local: t.localAddressPort,
          name: t.label,
          source: {
            source: Jrn.Extension,
            description: n
          },
          elevateIfNeeded: !0
        }), this.elevateionRetry = !1;
      }
    }]);
  }
  async $closeTunnel(t) {
    return this.remoteExplorerService.close(t, N1e.Other);
  }
  async $getTunnels() {
    return (await this.tunnelService.tunnels).map(t => ({
      remoteAddress: {
        port: t.tunnelRemotePort,
        host: t.tunnelRemoteHost
      },
      localAddress: t.localAddress,
      privacy: t.privacy,
      protocol: t.protocol
    }));
  }
  async $onFoundNewCandidates(t) {
    this.remoteExplorerService.onFoundNewCandidates(t);
  }
  async $setTunnelProvider(t, e) {
    const n = {
      forwardPort: (i, r) => this._proxy.$forwardPort(i, r).then(o => {
        if (o) {
          if (typeof o == "string") return o;
        } else return;
        const a = o;
        return this.logService.trace(`ForwardedPorts: (MainThreadTunnelService) New tunnel established by tunnel provider: ${a?.remoteAddress.host}:${a?.remoteAddress.port}`), {
          tunnelRemotePort: a.remoteAddress.port,
          tunnelRemoteHost: a.remoteAddress.host,
          localAddress: typeof a.localAddress == "string" ? a.localAddress : WC(a.localAddress.host, a.localAddress.port),
          tunnelLocalPort: typeof a.localAddress != "string" ? a.localAddress.port : void 0,
          public: a.public,
          privacy: a.privacy,
          protocol: a.protocol ?? lU.Http,
          dispose: async l => (this.logService.trace(`ForwardedPorts: (MainThreadTunnelService) Closing tunnel from tunnel provider: ${a?.remoteAddress.host}:${a?.remoteAddress.port}`), this._proxy.$closeTunnel({
            host: a.remoteAddress.host,
            port: a.remoteAddress.port
          }, l))
        };
      })
    };
    this.tunnelProviderRegistration.clear(), t && this.tunnelService.setTunnelFeatures(t), this.tunnelProviderRegistration.value = this.tunnelService.setTunnelProvider(n), e && this.contextKeyService.createKey(Rzi.key, !0);
  }
  $clearTunnelProvider() {
    this.tunnelProviderRegistration.clear(), this.tunnelService.hasTunnelProvider || this.contextKeyService.createKey(Rzi.key, !1);
  }
  async $setCandidateFilter() {
    this.candidateFilter.value = this.remoteExplorerService.setCandidateFilter(t => this._proxy.$applyCandidateFilter(t));
  }
  $clearCandidateFilter() {
    this.candidateFilter.clear();
  }
  async $setCandidatePortSource(t) {
    const e = ++this.candidatePortSourceGeneration;
    this.clearCandidatePortDefaults(), this.remoteAgentService.getEnvironment().then(() => {
      if (e !== this.candidatePortSourceGeneration) return;
      let n;
      switch (t) {
        case Wzs.None:
          {
            n = [{
              overrides: {
                "remote.autoForwardPorts": !1
              }
            }];
            break;
          }
        case Wzs.Output:
          {
            n = [{
              overrides: {
                "remote.autoForwardPortsSource": iKs
              }
            }];
            break;
          }
        case Wzs.Hybrid:
          {
            n = [{
              overrides: {
                "remote.autoForwardPortsSource": rKs
              }
            }];
            break;
          }
        default:
      }
      n && (this.candidatePortDefaults = n, Ui.as(_p.Configuration).registerDefaultConfigurations(n));
    }).catch(() => {});
  }
  $clearCandidatePortSource() {
    this.candidatePortSourceGeneration++, this.clearCandidatePortDefaults();
  }
  clearCandidatePortDefaults() {
    const t = this.candidatePortDefaults;
    t && (this.candidatePortDefaults = void 0, Ui.as(_p.Configuration).deregisterDefaultConfigurations(t));
  }
};
w_b = Ae([Uv(hg.MainThreadTunnelService), F(1, l3), F(2, e5), F(3, $r), F(4, fi), F(5, Ni), F(6, Fh), F(7, Dr)], w_b), E(), Ve(), Lt(), SMe(), _d(), rb(), Gs(), id(), qt(), au(), ur(), E(), qt(), Ve(), Un(), kt(), au(), er();
var bUn = Qn("IAuthenticationAccessService"),
  T8c = class extends at {
    constructor(t, e) {
      super(), this._storageService = t, this._productService = e, this._onDidChangeExtensionSessionAccess = this._register(new Ze()), this.onDidChangeExtensionSessionAccess = this._onDidChangeExtensionSessionAccess.event;
    }
    isAccessAllowed(t, e, n) {
      const i = this._productService.trustedExtensionAuthAccess;
      if (Array.isArray(i)) {
        if (i.includes(n)) return !0;
      } else if (i?.[t]?.includes(n)) return !0;
      const s = this.readAllowedExtensions(t, e).find(o => o.id === n);
      if (s) return s.allowed !== void 0 ? s.allowed : !0;
    }
    readAllowedExtensions(t, e) {
      let n = [];
      try {
        const i = this._storageService.get(`${t}-${e}`, -1);
        i && (n = JSON.parse(i));
      } catch {}
      return n;
    }
    updateAllowedExtensions(t, e, n) {
      const i = this.readAllowedExtensions(t, e);
      for (const r of n) {
        const s = i.findIndex(o => o.id === r.id);
        s === -1 ? i.push(r) : i[s].allowed = r.allowed;
      }
      this._storageService.store(`${t}-${e}`, JSON.stringify(i), -1, 0), this._onDidChangeExtensionSessionAccess.fire({
        providerId: t,
        accountName: e
      });
    }
    removeAllowedExtensions(t, e) {
      this._storageService.remove(`${t}-${e}`, -1), this._onDidChangeExtensionSessionAccess.fire({
        providerId: t,
        accountName: e
      });
    }
  };
T8c = Ae([F(0, yi), F(1, _c)], T8c), Cn(bUn, T8c, 1), E(), Xn(), Ve(), Un(), kt(), Xi(), au(), er(), SMe();
var esn = Qn("IAuthenticationUsageService"),
  E8c = class extends at {
    constructor(t, e, n, i) {
      super(), this._storageService = t, this._authenticationService = e, this._logService = n, this._queue = new Rke(), this._extensionsUsingAuth = new Set();
      const r = i.trustedExtensionAuthAccess;
      if (Array.isArray(r)) for (const s of r) this._extensionsUsingAuth.add(s);else if (r) for (const s of Object.values(r)) for (const o of s) this._extensionsUsingAuth.add(o);
      this._register(this._authenticationService.onDidRegisterAuthenticationProvider(s => this._queue.queue(() => this._addExtensionsToCache(s.id))));
    }
    async initializeExtensionUsageCache() {
      await this._queue.queue(() => Promise.all(this._authenticationService.getProviderIds().map(t => this._addExtensionsToCache(t))));
    }
    async extensionUsesAuth(t) {
      return await this._queue.whenIdle(), this._extensionsUsingAuth.has(t);
    }
    readAccountUsages(t, e) {
      const n = `${t}-${e}-usages`,
        i = this._storageService.get(n, -1);
      let r = [];
      if (i) try {
        r = JSON.parse(i);
      } catch {}
      return r;
    }
    removeAccountUsage(t, e) {
      const n = `${t}-${e}-usages`;
      this._storageService.remove(n, -1);
    }
    addAccountUsage(t, e, n, i, r) {
      const s = `${t}-${e}-usages`,
        o = this.readAccountUsages(t, e),
        a = o.findIndex(l => l.extensionId === i);
      a > -1 ? o.splice(a, 1, {
        extensionId: i,
        extensionName: r,
        scopes: n,
        lastUsed: Date.now()
      }) : o.push({
        extensionId: i,
        extensionName: r,
        scopes: n,
        lastUsed: Date.now()
      }), this._storageService.store(s, JSON.stringify(o), -1, 1), this._extensionsUsingAuth.add(i);
    }
    async _addExtensionsToCache(t) {
      try {
        const e = await this._authenticationService.getAccounts(t);
        for (const n of e) {
          const i = this.readAccountUsages(t, n.label);
          for (const r of i) this._extensionsUsingAuth.add(r.extensionId);
        }
      } catch (e) {
        this._logService.error(e);
      }
    }
  };
E8c = Ae([F(0, yi), F(1, Ple), F(2, Ni), F(3, _c)], E8c), Cn(esn, E8c, 1), E(), Xn(), qt(), Ve(), Da(), Eo(), Lt(), Un(), ss(), SMe(), _le(), id(), Xi(), d5(), bs(), _a(), jm();
function C_b(t) {
  return `onAuthenticationRequest:${t}`;
}
async function cCE(t, e) {
  const n = await t.get(`${e.urlProtocol}.loginAccount`);
  if (n) try {
    const i = JSON.parse(n);
    if (i && Zo(i.id) && Zo(i.accessToken) && Zo(i.providerId)) return i;
  } catch (i) {
    console.error(`Failed parsing current auth session value: ${i}`);
  }
}