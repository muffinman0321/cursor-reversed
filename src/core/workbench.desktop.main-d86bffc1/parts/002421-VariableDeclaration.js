var f9p = QWn,
  V_r = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      super(), this.tunnelService = e, this.storageService = t, this.configurationService = n, this.environmentService = i, this.remoteAuthorityResolverService = r, this.workspaceContextService = s, this.logService = o, this.dialogService = a, this.extensionService = c, this.contextKeyService = l, this.inProgress = new Map(), this._onForwardPort = this._register(new be()), this.onForwardPort = this._onForwardPort.event, this._onClosePort = this._register(new be()), this.onClosePort = this._onClosePort.event, this._onPortName = this._register(new be()), this.onPortName = this._onPortName.event, this._onCandidatesChanged = this._register(new be()), this.onCandidatesChanged = this._onCandidatesChanged.event, this._onEnvironmentTunnelsSet = this._register(new be()), this.onEnvironmentTunnelsSet = this._onEnvironmentTunnelsSet.event, this._environmentTunnelsSet = !1, this.restoreListener = this._register(new on()), this.restoreComplete = !1, this.onRestoreComplete = this._register(new be()), this.unrestoredExtensionTunnels = new Map(), this.sessionCachedProperties = new Map(), this.portAttributesProviders = [], this.hasCheckedExtensionsOnTunnelOpened = !1, this.mismatchCooldown = new Date(), this.configPortsAttributes = this._register(new f9p(n)), this.tunnelRestoreValue = this.getTunnelRestoreValue(), this._register(this.configPortsAttributes.onDidChangeAttributes(this.updateAttributes, this)), this.forwarded = new Map(), this.remoteTunnels = new Map(), this.tunnelService.tunnels.then(async u => {
        const h = await this.getAttributes(u.map(p => ({
          port: p.tunnelRemotePort,
          host: p.tunnelRemoteHost
        })));
        for (const p of u) if (p.localAddress) {
          const g = qR(p.tunnelRemoteHost, p.tunnelRemotePort),
            f = U4(this._candidates ?? new Map(), p.tunnelRemoteHost, p.tunnelRemotePort);
          this.forwarded.set(g, {
            remotePort: p.tunnelRemotePort,
            remoteHost: p.tunnelRemoteHost,
            localAddress: p.localAddress,
            protocol: h?.get(p.tunnelRemotePort)?.protocol ?? pB.Http,
            localUri: await this.makeLocalUri(p.localAddress, h?.get(p.tunnelRemotePort)),
            localPort: p.tunnelLocalPort,
            name: h?.get(p.tunnelRemotePort)?.label,
            runningProcess: f?.detail,
            hasRunningProcess: !!f,
            pid: f?.pid,
            privacy: p.privacy,
            source: sJo
          }), this.remoteTunnels.set(g, p);
        }
      }), this.detected = new Map(), this._register(this.tunnelService.onTunnelOpened(async u => {
        const h = qR(u.tunnelRemoteHost, u.tunnelRemotePort);
        if (!U4(this.forwarded, u.tunnelRemoteHost, u.tunnelRemotePort) && !U4(this.detected, u.tunnelRemoteHost, u.tunnelRemotePort) && !U4(this.inProgress, u.tunnelRemoteHost, u.tunnelRemotePort) && u.localAddress) {
          const p = U4(this._candidates ?? new Map(), u.tunnelRemoteHost, u.tunnelRemotePort),
            g = (await this.getAttributes([{
              port: u.tunnelRemotePort,
              host: u.tunnelRemoteHost
            }]))?.get(u.tunnelRemotePort);
          this.forwarded.set(h, {
            remoteHost: u.tunnelRemoteHost,
            remotePort: u.tunnelRemotePort,
            localAddress: u.localAddress,
            protocol: g?.protocol ?? pB.Http,
            localUri: await this.makeLocalUri(u.localAddress, g),
            localPort: u.tunnelLocalPort,
            name: g?.label,
            closeable: !0,
            runningProcess: p?.detail,
            hasRunningProcess: !!p,
            pid: p?.pid,
            privacy: u.privacy,
            source: sJo
          });
        }
        await this.storeForwarded(), this.checkExtensionActivationEvents(!0), this.remoteTunnels.set(h, u), this._onForwardPort.fire(this.forwarded.get(h));
      })), this._register(this.tunnelService.onTunnelClosed(u => this.onTunnelClosed(u, "Other"))), this.checkExtensionActivationEvents(!1);
    }
    extensionHasActivationEvent() {
      return this.extensionService.extensions.find(e => e.activationEvents?.includes(m9p)) ? (this.contextKeyService.createKey(Cot.key, !0), !0) : !1;
    }
    checkExtensionActivationEvents(e) {
      if (this.hasCheckedExtensionsOnTunnelOpened || (e && (this.hasCheckedExtensionsOnTunnelOpened = !0), this.environmentService.remoteAuthority !== void 0 && !e) || this.extensionHasActivationEvent()) return;
      const n = this._register(this.extensionService.onDidRegisterExtensions(() => {
        this.extensionHasActivationEvent() && n.dispose();
      }));
    }
    async onTunnelClosed(e, t) {
      const n = qR(e.host, e.port);
      this.forwarded.has(n) && (this.forwarded.delete(n), await this.storeForwarded(), this._onClosePort.fire(e));
    }
    makeLocalUri(e, t) {
      if (e.startsWith("http")) return Ae.parse(e);
      const n = t?.protocol ?? "http";
      return Ae.parse(`${n}://${e}`);
    }
    async addStorageKeyPostfix(e) {
      const t = this.workspaceContextService.getWorkspace(),
        n = t.configuration ? vC(t.configuration.path) : t.folders.length > 0 ? vC(t.folders[0].uri.path) : void 0;
      if (n === void 0) {
        this.logService.debug("Could not get workspace hash for forwarded ports storage key.");
        return;
      }
      return `${e}.${this.environmentService.remoteAuthority}.${n}`;
    }
    async getTunnelRestoreStorageKey() {
      return this.addStorageKeyPostfix(G_r);
    }
    async getRestoreExpirationStorageKey() {
      return this.addStorageKeyPostfix(rJo);
    }
    async getTunnelRestoreValue() {
      const e = this.storageService.get(G_r, 1);
      if (e) return this.storageService.remove(G_r, 1), await this.storeForwarded(), e;
      const t = await this.getTunnelRestoreStorageKey();
      if (t) return this.storageService.get(t, 0);
    }
    async restoreForwarded() {
      if (this.cleanupExpiredTunnelsForRestore(), this.configurationService.getValue("remote.restoreForwardedPorts")) {
        const e = await this.tunnelRestoreValue;
        if (e && e !== this.knownPortsRestoreValue) {
          const t = JSON.parse(e) ?? [];
          this.logService.trace(`ForwardedPorts: (TunnelModel) restoring ports ${t.map(i => i.remotePort).join(", ")}`);
          const n = !!this.configurationService.getValue("remote.autoForwardPorts");
          for (const i of t) {
            if (i.source.source === 1 && !n) {
              this.logService.trace(`ForwardedPorts: (TunnelModel) not restoring auto forwarded port ${i.remotePort}, automatic forwarding is off`);
              continue;
            }
            const r = U4(this.detected, i.remoteHost, i.remotePort);
            i.source.source !== 2 && !r || i.source.source === 2 && r ? await this.doForward({
              remote: {
                host: i.remoteHost,
                port: i.remotePort
              },
              local: i.localPort,
              name: i.name,
              elevateIfNeeded: !0,
              source: i.source
            }) : i.source.source === 2 && !r && this.unrestoredExtensionTunnels.set(qR(i.remoteHost, i.remotePort), i);
          }
        }
      }
      if (this.restoreComplete = !0, this.onRestoreComplete.fire(), !this.restoreListener.value) {
        const e = await this.getTunnelRestoreStorageKey(),
          t = new We();
        this.restoreListener.value = t, t.add(this.storageService.onDidChangeValue(0, void 0, t)(async n => {
          n.key === e && (this.tunnelRestoreValue = Promise.resolve(this.storageService.get(e, 0)), await this.restoreForwarded());
        }));
      }
    }
    cleanupExpiredTunnelsForRestore() {
      const e = this.storageService.keys(0, 0).filter(t => t.startsWith(rJo));
      for (const t of e) {
        const n = this.storageService.getNumber(t, 0);
        if (n && n < Date.now()) {
          this.tunnelRestoreValue = Promise.resolve(void 0);
          const i = t.replace(rJo, G_r);
          this.storageService.remove(t, 0), this.storageService.remove(i, 0);
        }
      }
    }
    async storeForwarded() {
      if (this.configurationService.getValue("remote.restoreForwardedPorts")) {
        const e = Array.from(this.forwarded.values()),
          t = e.map(s => ({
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
        e.length > 0 && (n = JSON.stringify(t));
        const i = await this.getTunnelRestoreStorageKey(),
          r = await this.getRestoreExpirationStorageKey();
        !n && i && r ? (this.storageService.remove(i, 0), this.storageService.remove(r, 0)) : n !== this.knownPortsRestoreValue && i && r && (this.storageService.store(i, n, 0, 0), this.storageService.store(r, Date.now() + f4b, 0, 0)), this.knownPortsRestoreValue = n;
      }
    }
    async showPortMismatchModalIfNeeded(e, t, n) {
      if (!e.tunnelLocalPort || !n?.requireLocalPort || e.tunnelLocalPort === t) return;
      const i = new Date();
      if (this.mismatchCooldown.getTime() + g4b > i.getTime()) return;
      this.mismatchCooldown = i;
      const r = k(12997, null, t, e.tunnelRemotePort, e.tunnelLocalPort);
      return this.dialogService.info(r);
    }
    async forward(e, t) {
      return !this.restoreComplete && this.environmentService.remoteAuthority && (await It.toPromise(this.onRestoreComplete.event)), this.doForward(e, t);
    }
    async doForward(e, t) {
      await this.extensionService.activateByEvent(m9p);
      const n = U4(this.forwarded, e.remote.host, e.remote.port);
      t = t ?? (t !== null ? (await this.getAttributes([e.remote]))?.get(e.remote.port) : void 0);
      const i = e.local !== void 0 ? e.local : e.remote.port;
      let r;
      if (n) return this.mergeAttributesIntoExistingTunnel(n, e, t);
      {
        const s = this.environmentService.remoteAuthority,
          o = s ? {
            getAddress: async () => (await this.remoteAuthorityResolverService.resolveAuthority(s)).authority
          } : void 0,
          a = qR(e.remote.host, e.remote.port);
        this.inProgress.set(a, !0), e = this.mergeCachedAndUnrestoredProperties(a, e);
        const c = await this.tunnelService.openTunnel(o, e.remote.host, e.remote.port, void 0, i, e.elevateIfNeeded ? e.elevateIfNeeded : t?.elevateIfNeeded, e.privacy, t?.protocol);
        if (typeof c == "string") r = c;else if (c && c.localAddress) {
          const l = U4(this._candidates ?? new Map(), e.remote.host, e.remote.port),
            u = c.protocol ? c.protocol === pB.Https ? pB.Https : pB.Http : t?.protocol ?? pB.Http,
            h = {
              remoteHost: c.tunnelRemoteHost,
              remotePort: c.tunnelRemotePort,
              localPort: c.tunnelLocalPort,
              name: t?.label ?? e.name,
              closeable: !0,
              localAddress: c.localAddress,
              protocol: u,
              localUri: await this.makeLocalUri(c.localAddress, t),
              runningProcess: l?.detail,
              hasRunningProcess: !!l,
              pid: l?.pid,
              source: e.source ?? sJo,
              privacy: c.privacy
            };
          return this.forwarded.set(a, h), this.remoteTunnels.set(a, c), this.inProgress.delete(a), await this.storeForwarded(), await this.showPortMismatchModalIfNeeded(c, i, t), this._onForwardPort.fire(h), c;
        }
        this.inProgress.delete(a);
      }
      return r;
    }
    mergeCachedAndUnrestoredProperties(e, t) {
      const n = this.unrestoredExtensionTunnels.has(e) ? this.unrestoredExtensionTunnels : this.sessionCachedProperties.has(e) ? this.sessionCachedProperties : void 0;
      if (n) {
        const i = n.get(e);
        n.delete(e), i && (t.name = i.name ?? t.name, t.local = ("local" in i ? i.local : "localPort" in i ? i.localPort : void 0) ?? t.local, t.privacy = t.privacy);
      }
      return t;
    }
    async mergeAttributesIntoExistingTunnel(e, t, n) {
      const i = n?.label ?? t.name;
      let r;
      (o => {
        o[o.None = 0] = "None", o[o.Fire = 1] = "Fire", o[o.Reopen = 2] = "Reopen";
      })(r || (r = {}));
      let s = 0;
      switch (i !== e.name && (e.name = i, s = 1), (n?.protocol || e.protocol !== pB.Http) && n?.protocol !== e.protocol && (t.source = e.source, s = 2), t.privacy && e.privacy !== t.privacy && (s = 2), s) {
        case 1:
          {
            this._onForwardPort.fire();
            break;
          }
        case 2:
          await this.close(e.remoteHost, e.remotePort, "User"), await this.doForward(t, n);
      }
      return U4(this.remoteTunnels, t.remote.host, t.remote.port);
    }
    async name(e, t, n) {
      const i = U4(this.forwarded, e, t),
        r = qR(e, t);
      if (i) {
        i.name = n, await this.storeForwarded(), this._onPortName.fire({
          host: e,
          port: t
        });
        return;
      } else this.detected.has(r) && (this.detected.get(r).name = n, this._onPortName.fire({
        host: e,
        port: t
      }));
    }
    async close(e, t, n) {
      const i = qR(e, t),
        r = this.forwarded.get(i);
      return n === "AutoForwardEnd" && r && r.source.source === 1 && this.sessionCachedProperties.set(i, {
        local: r.localPort,
        name: r.name,
        privacy: r.privacy
      }), await this.tunnelService.closeTunnel(e, t), this.onTunnelClosed({
        host: e,
        port: t
      }, n);
    }
    address(e, t) {
      const n = qR(e, t);
      return (this.forwarded.get(n) || this.detected.get(n))?.localAddress;
    }
    get environmentTunnelsSet() {
      return this._environmentTunnelsSet;
    }
    addEnvironmentTunnels(e) {
      if (e) for (const t of e) {
        const n = U4(this._candidates ?? new Map(), t.remoteAddress.host, t.remoteAddress.port),
          i = typeof t.localAddress == "string" ? t.localAddress : qR(t.localAddress.host, t.localAddress.port);
        this.detected.set(qR(t.remoteAddress.host, t.remoteAddress.port), {
          remoteHost: t.remoteAddress.host,
          remotePort: t.remoteAddress.port,
          localAddress: i,
          protocol: pB.Http,
          localUri: this.makeLocalUri(i),
          closeable: !1,
          runningProcess: n?.detail,
          hasRunningProcess: !!n,
          pid: n?.pid,
          privacy: Nte.ConstantPrivate,
          source: {
            source: 2,
            description: k(12998, null)
          }
        }), this.tunnelService.setEnvironmentTunnel(t.remoteAddress.host, t.remoteAddress.port, i, Nte.ConstantPrivate, pB.Http);
      }
      this._environmentTunnelsSet = !0, this._onEnvironmentTunnelsSet.fire(), this._onForwardPort.fire();
    }
    setCandidateFilter(e) {
      this._candidateFilter = e;
    }
    async setCandidates(e) {
      let t = e;
      this._candidateFilter && (t = await this._candidateFilter(e));
      const n = this.updateInResponseToCandidates(t);
      this.logService.trace(`ForwardedPorts: (TunnelModel) removed candidates ${Array.from(n.values()).map(i => i.port).join(", ")}`), this._onCandidatesChanged.fire(n);
    }
    updateInResponseToCandidates(e) {
      const t = this._candidates ?? new Map(),
        n = new Map();
      return this._candidates = n, e.forEach(i => {
        const r = qR(i.host, i.port);
        n.set(r, {
          host: i.host,
          port: i.port,
          detail: i.detail,
          pid: i.pid
        }), t.has(r) && t.delete(r);
        const s = U4(this.forwarded, i.host, i.port);
        s && (s.runningProcess = i.detail, s.hasRunningProcess = !0, s.pid = i.pid);
      }), t.forEach((i, r) => {
        const s = j_r(r);
        if (!s) return;
        const o = U4(this.forwarded, s.host, s.port);
        o && (o.runningProcess = void 0, o.hasRunningProcess = !1, o.pid = void 0);
        const a = U4(this.detected, s.host, s.port);
        a && (a.runningProcess = void 0, a.hasRunningProcess = !1, a.pid = void 0);
      }), t;
    }
    get candidates() {
      return this._candidates ? Array.from(this._candidates.values()) : [];
    }
    get candidatesOrUndefined() {
      return this._candidates ? this.candidates : void 0;
    }
    async updateAttributes() {
      const e = Array.from(this.forwarded.values()),
        t = await this.getAttributes(e.map(n => ({
          port: n.remotePort,
          host: n.remoteHost
        })), !1);
      if (t) for (const n of e) {
        const i = t.get(n.remotePort);
        (i?.protocol || n.protocol !== pB.Http) && i?.protocol !== n.protocol && (await this.doForward({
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
    async getAttributes(e, t = !0) {
      const n = new Map(),
        i = new Map();
      e.forEach(c => {
        const l = U4(this._candidates ?? new Map(), cqt[0], c.port) ?? c;
        if (l) {
          n.set(c.port, l);
          const u = v4b(l) ? l.pid : void 0;
          i.has(u) || i.set(u, []), i.get(u)?.push(c.port);
        }
      });
      const r = new Map();
      if (e.forEach(c => {
        const l = this.configPortsAttributes.getAttributes(c.port, c.host, n.get(c.port)?.detail);
        l && r.set(c.port, l);
      }), this.portAttributesProviders.length === 0 || !t) return r.size > 0 ? r : void 0;
      const s = await Promise.all(this.portAttributesProviders.flatMap(c => Array.from(i.entries()).map(l => {
          const u = l[1],
            h = n.get(u[0]);
          return c.providePortAttributes(u, h?.pid, h?.detail, ur.None);
        }))),
        o = new Map();
      if (s.forEach(c => c.forEach(l => {
        l && o.set(l.port, l);
      })), !r && !o) return;
      const a = new Map();
      return e.forEach(c => {
        const l = r.get(c.port),
          u = o.get(c.port);
        a.set(c.port, {
          elevateIfNeeded: l?.elevateIfNeeded,
          label: l?.label,
          onAutoForward: l?.onAutoForward ?? f9p.providedActionToAction(u?.autoForwardAction),
          requireLocalPort: l?.requireLocalPort,
          protocol: l?.protocol
        });
      }), a;
    }
    addAttributesProvider(e) {
      this.portAttributesProviders.push(e);
    }
  };
re([FU(1e3)], V_r.prototype, "storeForwarded", null), V_r = re([C(0, hL), C(1, _n), C(2, qt), C(3, nr), C(4, F2), C(5, ei), C(6, Gn), C(7, Mc), C(8, Ua), C(9, Tn)], V_r);
var IL = vn("remoteExplorerService"),
  v9p = "remote.explorerType",
  Tot = "~remote.forwardedPorts",
  aJo = "~remote.forwardedPortsContainer",
  mxt = "remote.autoForwardPorts",
  EIe = "remote.autoForwardPortsSource",
  q_r = "remote.autoForwardPortsFallback",
  hWe = "process",
  z_r = "output",
  K_r = "hybrid",
  KF = (e => (e.Candidate = "Candidate", e.Detected = "Detected", e.Forwarded = "Forwarded", e.Add = "Add", e))(KF || {}),
  _Q = (e => (e[e.None = 0] = "None", e[e.New = 1] = "New", e[e.Label = 2] = "Label", e[e.LocalPort = 3] = "LocalPort", e))(_Q || {}),
  _4b = {
    type: "object",
    required: ["id"],
    properties: {
      id: {
        description: k(12985, null),
        type: "string"
      }
    }
  },
  b4b = Iw.registerExtensionPoint({
    extensionPoint: "remoteHelp",
    jsonSchema: {
      description: k(12986, null),
      type: "object",
      properties: {
        getStarted: {
          description: k(12987, null),
          oneOf: [{
            type: "string"
          }, _4b]
        },
        documentation: {
          description: k(12988, null),
          type: "string"
        },
        feedback: {
          description: k(12989, null),
          type: "string",
          markdownDeprecationMessage: k(12990, null, "`reportIssue`")
        },
        reportIssue: {
          description: k(12991, null),
          type: "string"
        },
        issues: {
          description: k(12992, null),
          type: "string"
        }
      }
    }
  }),
  SJt = (e => (e[e.Disabled = 0] = "Disabled", e[e.ViewOnly = 1] = "ViewOnly", e[e.AdditionalFeatures = 2] = "AdditionalFeatures", e))(SJt || {}),
  cJo = class extends Ee {
    constructor(e, t, n) {
      super(), this.storageService = e, this.tunnelService = t, this._targetType = [], this._onDidChangeTargetType = this._register(new be()), this.onDidChangeTargetType = this._onDidChangeTargetType.event, this._onDidChangeHelpInformation = this._register(new be()), this.onDidChangeHelpInformation = this._onDidChangeHelpInformation.event, this._helpInformation = [], this._onDidChangeEditable = this._register(new be()), this.onDidChangeEditable = this._onDidChangeEditable.event, this._onEnabledPortsFeatures = this._register(new be()), this.onEnabledPortsFeatures = this._onEnabledPortsFeatures.event, this._portsFeaturesEnabled = 0, this.namedProcesses = new Map(), this._tunnelModel = this._register(n.createInstance(V_r)), this._register(b4b.setHandler(i => {
        this._helpInformation.push(...i), this._onDidChangeHelpInformation.fire(i);
      }));
    }
    get helpInformation() {
      return this._helpInformation;
    }
    set targetType(e) {
      const t = this._targetType.length > 0 ? this._targetType[0] : "",
        n = e.length > 0 ? e[0] : "";
      t !== n && (this._targetType = e, this.storageService.store(v9p, this._targetType.toString(), 1, 1), this.storageService.store(v9p, this._targetType.toString(), 0, 0), this._onDidChangeTargetType.fire(this._targetType));
    }
    get targetType() {
      return this._targetType;
    }
    get tunnelModel() {
      return this._tunnelModel;
    }
    forward(e, t) {
      return this.tunnelModel.forward(e, t);
    }
    close(e, t) {
      return this.tunnelModel.close(e.host, e.port, t);
    }
    setTunnelInformation(e) {
      e?.features && this.tunnelService.setTunnelFeatures(e.features), this.tunnelModel.addEnvironmentTunnels(e?.environmentTunnels);
    }
    setEditable(e, t, n) {
      n ? this._editable = {
        tunnelItem: e,
        data: n,
        editId: t
      } : this._editable = void 0, this._onDidChangeEditable.fire(e ? {
        tunnel: e,
        editId: t
      } : void 0);
    }
    getEditableData(e, t) {
      return this._editable && (!e && e === this._editable.tunnelItem || e && this._editable.tunnelItem?.remotePort === e.remotePort && this._editable.tunnelItem.remoteHost === e.remoteHost && this._editable.editId === t) ? this._editable.data : void 0;
    }
    setCandidateFilter(e) {
      return e ? (this._candidateFilter = e, this.tunnelModel.setCandidateFilter(e), {
        dispose: () => {
          this._candidateFilter === e && (this._candidateFilter = void 0, this.tunnelModel.setCandidateFilter(void 0));
        }
      }) : {
        dispose: () => {}
      };
    }
    onFoundNewCandidates(e) {
      this.tunnelModel.setCandidates(e);
    }
    restore() {
      return this.tunnelModel.restoreForwarded();
    }
    enablePortsFeatures(e) {
      this._portsFeaturesEnabled = e ? 1 : 2, this._onEnabledPortsFeatures.fire();
    }
    get portsFeaturesEnabled() {
      return this._portsFeaturesEnabled;
    }
  };
cJo = re([C(0, _n), C(1, hL), C(2, wt)], cJo), un(IL, cJo, 1), B2(), we(), tr(), Sn(), Xn(), Mp(), pr(), _h(), dn();
var _9p = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.remoteExplorerService = t, this.tunnelService = n, this.notificationService = i, this.configurationService = r, this.logService = s, this.remoteAgentService = o, this.contextKeyService = a, this.elevateionRetry = !1, this.portsAttributesProviders = new Map(), this.candidateFilter = this._register(new on()), this.candidatePortSourceGeneration = 0, this.tunnelProviderRegistration = this._register(new on()), this._alreadyRegistered = !1, this._proxy = e.getProxy(og.ExtHostTunnelService), this._register(n.onTunnelOpened(() => this._proxy.$onDidTunnelsChange())), this._register(n.onTunnelClosed(() => this._proxy.$onDidTunnelsChange()));
  }
  dispose() {
    this.$clearTunnelProvider(), this.$clearCandidateFilter(), this.$clearCandidatePortSource(), super.dispose();
  }
  processFindingEnabled() {
    return (!!this.configurationService.getValue(mxt) || this.tunnelService.hasTunnelProvider) && this.configurationService.getValue(EIe) !== z_r;
  }
  async $setRemoteTunnelService(e) {
    this.remoteExplorerService.namedProcesses.set(e, "Code Extension Host"), this.remoteExplorerService.portsFeaturesEnabled === SJt.AdditionalFeatures ? this._proxy.$registerCandidateFinder(this.processFindingEnabled()) : this._register(this.remoteExplorerService.onEnabledPortsFeatures(() => this._proxy.$registerCandidateFinder(this.processFindingEnabled()))), this._register(this.configurationService.onDidChangeConfiguration(async t => {
      if (this.remoteExplorerService.portsFeaturesEnabled === SJt.AdditionalFeatures && (t.affectsConfiguration(mxt) || t.affectsConfiguration(EIe))) return this._proxy.$registerCandidateFinder(this.processFindingEnabled());
    })), this._register(this.tunnelService.onAddedTunnelProvider(async () => {
      if (this.remoteExplorerService.portsFeaturesEnabled === SJt.AdditionalFeatures) return this._proxy.$registerCandidateFinder(this.processFindingEnabled());
    }));
  }
  async $registerPortsAttributesProvider(e, t) {
    this.portsAttributesProviders.set(t, e), this._alreadyRegistered || (this.remoteExplorerService.tunnelModel.addAttributesProvider(this), this._alreadyRegistered = !0);
  }
  async $unregisterPortsAttributesProvider(e) {
    this.portsAttributesProviders.delete(e);
  }
  async providePortAttributes(e, t, n, i) {
    if (this.portsAttributesProviders.size === 0) return [];
    const r = Array.from(this.portsAttributesProviders.entries()).filter(s => {
      const o = s[1],
        a = typeof o.portRange == "number" ? [o.portRange, o.portRange + 1] : o.portRange,
        c = a ? e.some(u => a[0] <= u && u < a[1]) : !0,
        l = !o.commandPattern || n && n.match(o.commandPattern);
      return c && l;
    }).map(s => s[0]);
    return r.length === 0 ? [] : this._proxy.$providePortAttributes(r, e, t, n, i);
  }
  async $openTunnel(e, t) {
    const n = await this.remoteExplorerService.forward({
      remote: e.remoteAddress,
      local: e.localAddressPort,
      name: e.label,
      source: {
        source: yJt.Extension,
        description: t
      },
      elevateIfNeeded: !1
    });
    if (!(!n || typeof n == "string")) return !this.elevateionRetry && e.localAddressPort !== void 0 && n.tunnelLocalPort !== void 0 && this.tunnelService.isPortPrivileged(e.localAddressPort) && n.tunnelLocalPort !== e.localAddressPort && this.tunnelService.canElevate && this.elevationPrompt(e, n, t), W_r.fromServiceTunnel(n);
  }
  async elevationPrompt(e, t, n) {
    return this.notificationService.prompt(_i.Info, k(2786, null, n, e.remoteAddress.port, e.localAddressPort), [{
      label: k(2787, null, t.tunnelRemotePort),
      run: async () => {
        this.elevateionRetry = !0, await this.remoteExplorerService.close({
          host: t.tunnelRemoteHost,
          port: t.tunnelRemotePort
        }, hOe.Other), await this.remoteExplorerService.forward({
          remote: e.remoteAddress,
          local: e.localAddressPort,
          name: e.label,
          source: {
            source: yJt.Extension,
            description: n
          },
          elevateIfNeeded: !0
        }), this.elevateionRetry = !1;
      }
    }]);
  }
  async $closeTunnel(e) {
    return this.remoteExplorerService.close(e, hOe.Other);
  }
  async $getTunnels() {
    return (await this.tunnelService.tunnels).map(e => ({
      remoteAddress: {
        port: e.tunnelRemotePort,
        host: e.tunnelRemoteHost
      },
      localAddress: e.localAddress,
      privacy: e.privacy,
      protocol: e.protocol
    }));
  }
  async $onFoundNewCandidates(e) {
    this.remoteExplorerService.onFoundNewCandidates(e);
  }
  async $setTunnelProvider(e, t) {
    const n = {
      forwardPort: (i, r) => this._proxy.$forwardPort(i, r).then(o => {
        if (o) {
          if (typeof o == "string") return o;
        } else return;
        const a = o;
        return this.logService.trace(`ForwardedPorts: (MainThreadTunnelService) New tunnel established by tunnel provider: ${a?.remoteAddress.host}:${a?.remoteAddress.port}`), {
          tunnelRemotePort: a.remoteAddress.port,
          tunnelRemoteHost: a.remoteAddress.host,
          localAddress: typeof a.localAddress == "string" ? a.localAddress : qR(a.localAddress.host, a.localAddress.port),
          tunnelLocalPort: typeof a.localAddress != "string" ? a.localAddress.port : void 0,
          public: a.public,
          privacy: a.privacy,
          protocol: a.protocol ?? pB.Http,
          dispose: async c => (this.logService.trace(`ForwardedPorts: (MainThreadTunnelService) Closing tunnel from tunnel provider: ${a?.remoteAddress.host}:${a?.remoteAddress.port}`), this._proxy.$closeTunnel({
            host: a.remoteAddress.host,
            port: a.remoteAddress.port
          }, c))
        };
      })
    };
    this.tunnelProviderRegistration.clear(), e && this.tunnelService.setTunnelFeatures(e), this.tunnelProviderRegistration.value = this.tunnelService.setTunnelProvider(n), t && this.contextKeyService.createKey(ZWn.key, !0);
  }
  $clearTunnelProvider() {
    this.tunnelProviderRegistration.clear(), this.tunnelService.hasTunnelProvider || this.contextKeyService.createKey(ZWn.key, !1);
  }
  async $setCandidateFilter() {
    this.candidateFilter.value = this.remoteExplorerService.setCandidateFilter(e => this._proxy.$applyCandidateFilter(e));
  }
  $clearCandidateFilter() {
    this.candidateFilter.clear();
  }
  async $setCandidatePortSource(e) {
    const t = ++this.candidatePortSourceGeneration;
    this.clearCandidatePortDefaults(), this.remoteAgentService.getEnvironment().then(() => {
      if (t !== this.candidatePortSourceGeneration) return;
      let n;
      switch (e) {
        case bvr.None:
          {
            n = [{
              overrides: {
                "remote.autoForwardPorts": !1
              }
            }];
            break;
          }
        case bvr.Output:
          {
            n = [{
              overrides: {
                "remote.autoForwardPortsSource": z_r
              }
            }];
            break;
          }
        case bvr.Hybrid:
          {
            n = [{
              overrides: {
                "remote.autoForwardPortsSource": K_r
              }
            }];
            break;
          }
        default:
      }
      n && (this.candidatePortDefaults = n, yn.as(gu.Configuration).registerDefaultConfigurations(n));
    }).catch(() => {});
  }
  $clearCandidatePortSource() {
    this.candidatePortSourceGeneration++, this.clearCandidatePortDefaults();
  }
  clearCandidatePortDefaults() {
    const e = this.candidatePortDefaults;
    e && (this.candidatePortDefaults = void 0, yn.as(gu.Configuration).deregisterDefaultConfigurations(e));
  }
};
_9p = re([Wg(zp.MainThreadTunnelService), C(1, IL), C(2, hL), C(3, pi), C(4, qt), C(5, Gn), C(6, Jd), C(7, Tn)], _9p), I(), we(), ut(), vpe(), jc(), Zp(), tr(), mc(), Ct(), Xa(), Sn(), I(), Ct(), we(), Mn(), nt(), Xa(), Vn();
var kJt = vn("IAuthenticationAccessService"),
  lJo = class extends Ee {
    constructor(e, t) {
      super(), this._storageService = e, this._productService = t, this._onDidChangeExtensionSessionAccess = this._register(new be()), this.onDidChangeExtensionSessionAccess = this._onDidChangeExtensionSessionAccess.event;
    }
    isAccessAllowed(e, t, n) {
      const i = this._productService.trustedExtensionAuthAccess;
      if (Array.isArray(i)) {
        if (i.includes(n)) return !0;
      } else if (i?.[e]?.includes(n)) return !0;
      const s = this.readAllowedExtensions(e, t).find(o => o.id === n);
      if (s) return s.allowed !== void 0 ? s.allowed : !0;
    }
    readAllowedExtensions(e, t) {
      let n = [];
      try {
        const i = this._storageService.get(`${e}-${t}`, -1);
        i && (n = JSON.parse(i));
      } catch {}
      return n;
    }
    updateAllowedExtensions(e, t, n) {
      const i = this.readAllowedExtensions(e, t);
      for (const r of n) {
        const s = i.findIndex(o => o.id === r.id);
        s === -1 ? i.push(r) : i[s].allowed = r.allowed;
      }
      this._storageService.store(`${e}-${t}`, JSON.stringify(i), -1, 0), this._onDidChangeExtensionSessionAccess.fire({
        providerId: e,
        accountName: t
      });
    }
    removeAllowedExtensions(e, t) {
      this._storageService.remove(`${e}-${t}`, -1), this._onDidChangeExtensionSessionAccess.fire({
        providerId: e,
        accountName: t
      });
    }
  };
lJo = re([C(0, _n), C(1, Ko)], lJo), un(kJt, lJo, 1), I(), gn(), we(), Mn(), nt(), Xn(), Xa(), Vn(), vpe();
var Eot = vn("IAuthenticationUsageService"),
  uJo = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._storageService = e, this._authenticationService = t, this._logService = n, this._queue = new qre(), this._extensionsUsingAuth = new Set();
      const r = i.trustedExtensionAuthAccess;
      if (Array.isArray(r)) for (const s of r) this._extensionsUsingAuth.add(s);else if (r) for (const s of Object.values(r)) for (const o of s) this._extensionsUsingAuth.add(o);
      this._register(this._authenticationService.onDidRegisterAuthenticationProvider(s => this._queue.queue(() => this._addExtensionsToCache(s.id))));
    }
    async initializeExtensionUsageCache() {
      await this._queue.queue(() => Promise.all(this._authenticationService.getProviderIds().map(e => this._addExtensionsToCache(e))));
    }
    async extensionUsesAuth(e) {
      return await this._queue.whenIdle(), this._extensionsUsingAuth.has(e);
    }
    readAccountUsages(e, t) {
      const n = `${e}-${t}-usages`,
        i = this._storageService.get(n, -1);
      let r = [];
      if (i) try {
        r = JSON.parse(i);
      } catch {}
      return r;
    }
    removeAccountUsage(e, t) {
      const n = `${e}-${t}-usages`;
      this._storageService.remove(n, -1);
    }
    addAccountUsage(e, t, n, i, r) {
      const s = `${e}-${t}-usages`,
        o = this.readAccountUsages(e, t),
        a = o.findIndex(c => c.extensionId === i);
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
    async _addExtensionsToCache(e) {
      try {
        const t = await this._authenticationService.getAccounts(e);
        for (const n of t) {
          const i = this.readAccountUsages(e, n.label);
          for (const r of i) this._extensionsUsingAuth.add(r.extensionId);
        }
      } catch (t) {
        this._logService.error(t);
      }
    }
  };
uJo = re([C(0, _n), C(1, Cz), C(2, Gn), C(3, Ko)], uJo), un(Eot, uJo, 1), I(), gn(), Ct(), we(), Ls(), Ir(), ut(), Mn(), ni(), vpe(), $Z(), mc(), Xn(), Ks(), Sc(), em();
function b9p(e) {
  return `onAuthenticationRequest:${e}`;
}
async function y4b(e, t) {
  const n = await e.get(`${t.urlProtocol}.loginAccount`);
  if (n) try {
    const i = JSON.parse(n);
    if (i && ns(i.id) && ns(i.accessToken) && ns(i.providerId)) return i;
  } catch (i) {
    console.error(`Failed parsing current auth session value: ${i}`);
  }
}