var E6a = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(), this.authenticationService = e, this.dialogService = t, this.extensionService = n, this.contextKeyService = i, this.storageService = s, this.quickInputService = a, this.environmentService = c, this.remoteTunnelService = l, this.commandService = u, this.workspaceContextService = h, this.progressService = p, this.notificationService = g, this.expiredSessions = new Set(), this.logger = this._register(o.createLogger(Zr(c.logsHome, `${EBa}.log`), {
      id: EBa,
      name: ttw
    })), this.connectionStateContext = ghw.bindTo(this.contextKeyService);
    const f = r.tunnelApplicationConfig;
    if (!f || !r.tunnelApplicationName) {
      this.logger.error("Missing 'tunnelApplicationConfig' or 'tunnelApplicationName' in product.json. Remote tunneling is not available."), this.serverConfiguration = {
        authenticationProviders: {},
        editorWebUrl: "",
        extension: {
          extensionId: "",
          friendlyName: ""
        }
      };
      return;
    }
    this.serverConfiguration = f, this._register(this.remoteTunnelService.onDidChangeTunnelStatus(v => this.handleTunnelStatusUpdate(v))), this.registerCommands(), this.initialize(), this.recommendRemoteExtensionIfNeeded();
  }
  handleTunnelStatusUpdate(e) {
    this.connectionInfo = void 0, e.type === "disconnected" ? (e.onTokenFailed && this.expiredSessions.add(e.onTokenFailed.sessionId), this.connectionStateContext.set("disconnected")) : e.type === "connecting" ? this.connectionStateContext.set("connecting") : e.type === "connected" && (this.connectionInfo = e.info, this.connectionStateContext.set("connected"));
  }
  async recommendRemoteExtensionIfNeeded() {
    await this.extensionService.whenInstalledExtensionsRegistered();
    const e = this.serverConfiguration.extension,
      t = async () => {
        if (this.storageService.getBoolean(dqm, -1) || (await this.extensionService.getExtension(e.extensionId))) return !1;
        const i = this.storageService.get(T6a, -1);
        if (!i) return !1;
        let r;
        try {
          const o = JSON.parse(i);
          if (!up(o)) return !1;
          const {
            hostName: a,
            timeStamp: c
          } = o;
          if (!ns(a) || !R0(c) || new Date().getTime() > c + fhw) return !1;
          r = a;
        } catch {
          return !1;
        }
        const s = await this.remoteTunnelService.getTunnelName();
        return !s || s === r ? !1 : r;
      },
      n = async () => {
        const i = await t();
        return i ? (this.notificationService.notify({
          severity: _i.Info,
          message: k(9078, null, i, e.friendlyName),
          actions: {
            primary: [new dr("showExtension", k(9079, null), void 0, !0, () => this.commandService.executeCommand("workbench.extensions.action.showExtensionsWithIds", [e.extensionId])), new dr("doNotShowAgain", k(9080, null), void 0, !0, () => {
              this.storageService.store(dqm, !0, -1, 0);
            })]
          }
        }), !0) : !1;
      };
    if (await t()) {
      const i = this._register(new We());
      i.add(this.storageService.onDidChangeValue(-1, T6a, i)(async () => {
        (await n()) && i.dispose();
      }));
    }
  }
  async initialize() {
    const [e, t] = await Promise.all([this.remoteTunnelService.getMode(), this.remoteTunnelService.getTunnelStatus()]);
    if (this.handleTunnelStatusUpdate(t), e.active && e.session.token) return;
    const n = async r => {
      const s = r && this.remoteTunnelService.onDidChangeTunnelStatus(c => {
        switch (c.type) {
          case "connecting":
            c.progress && r.report({
              message: c.progress
            });
            break;
        }
      });
      let o;
      if (e.active) {
        const c = await this.getSessionToken(e.session);
        c && (o = {
          ...e.session,
          token: c
        });
      }
      const a = await this.remoteTunnelService.initialize(e.active && o ? {
        ...e,
        session: o
      } : Qew);
      if (s?.dispose(), a.type === "connected") {
        this.connectionInfo = a.info, this.connectionStateContext.set("connected");
        return;
      }
    };
    this.storageService.getBoolean(hqm, -1, !1) ? await this.progressService.withProgress({
      location: 10,
      title: k(9081, null, "workbench.remoteTunnel.actions.showLog")
    }, n) : n(void 0);
  }
  getPreferredTokenFromSession(e) {
    return e.session.accessToken || e.session.idToken;
  }
  async startTunnel(e) {
    if (this.connectionInfo) return this.connectionInfo;
    this.storageService.store(hqm, !0, -1, 1);
    let t = !1;
    for (let n = 0; n < vhw; n++) {
      t = !1;
      const i = await this.getAuthenticationSession();
      if (i === void 0) {
        this.logger.info("No authentication session available, not starting tunnel");
        return;
      }
      const r = await this.progressService.withProgress({
        location: 15,
        title: k(9082, null, "workbench.remoteTunnel.actions.showLog")
      }, s => new Promise((o, a) => {
        let c = !1;
        const l = this.remoteTunnelService.onDidChangeTunnelStatus(p => {
            switch (p.type) {
              case "connecting":
                p.progress && s.report({
                  message: p.progress
                });
                break;
              case "connected":
                l.dispose(), c = !0, o(p.info), p.serviceInstallFailed && this.notificationService.notify({
                  severity: _i.Warning,
                  message: k(9083, null, "workbench.remoteTunnel.actions.showLog")
                });
                break;
              case "disconnected":
                l.dispose(), c = !0, t = !!p.onTokenFailed, o(void 0);
                break;
            }
          }),
          u = this.getPreferredTokenFromSession(i),
          h = {
            sessionId: i.session.id,
            token: u,
            providerId: i.providerId,
            accountLabel: i.session.account.label
          };
        this.remoteTunnelService.startTunnel({
          active: !0,
          asService: e,
          session: h
        }).then(p => {
          !c && (p.type === "connected" || p.type === "disconnected") && (l.dispose(), p.type === "connected" ? o(p.info) : (t = !!p.onTokenFailed, o(void 0)));
        });
      }));
      if (r || !t) return r;
    }
  }
  async getAuthenticationSession() {
    const e = await this.getAllSessions(),
      t = new We(),
      n = t.add(this.quickInputService.createQuickPick({
        useSeparators: !0
      }));
    return n.ok = !1, n.placeholder = k(9084, null), n.ignoreFocusOut = !0, n.items = await this.createQuickpickItems(e), new Promise((i, r) => {
      t.add(n.onDidHide(s => {
        i(void 0), t.dispose();
      })), t.add(n.onDidAccept(async s => {
        const o = n.selectedItems[0];
        if ("provider" in o) {
          const a = await this.authenticationService.createSession(o.provider.id, o.provider.scopes);
          i(this.createExistingSessionItem(a, o.provider.id));
        } else "session" in o ? i(o) : i(void 0);
        n.hide();
      })), n.show();
    });
  }
  createExistingSessionItem(e, t) {
    return {
      label: e.account.label,
      description: this.authenticationService.getProvider(t).label,
      session: e,
      providerId: t
    };
  }
  async createQuickpickItems(e) {
    const t = [];
    e.length && (t.push({
      type: "separator",
      label: k(9085, null)
    }), t.push(...e), t.push({
      type: "separator",
      label: k(9086, null)
    }));
    for (const n of await this.getAuthenticationProviders()) {
      const i = e.some(s => s.providerId === n.id),
        r = this.authenticationService.getProvider(n.id);
      (!i || r.supportsMultipleAccounts) && t.push({
        label: k(9087, null, r.label),
        provider: n
      });
    }
    return t;
  }
  async getAllSessions() {
    const e = await this.getAuthenticationProviders(),
      t = new Map(),
      n = await this.remoteTunnelService.getMode();
    let i;
    for (const r of e) {
      const s = await this.authenticationService.getSessions(r.id, r.scopes);
      for (const o of s) if (!this.expiredSessions.has(o.id)) {
        const a = this.createExistingSessionItem(o, r.id);
        t.set(a.session.account.id, a), n.active && n.session.sessionId === o.id && (i = a);
      }
    }
    return i !== void 0 && t.set(i.session.account.id, i), [...t.values()];
  }
  async getSessionToken(e) {
    if (e) {
      const t = (await this.getAllSessions()).find(n => n.session.id === e.sessionId);
      if (t) return this.getPreferredTokenFromSession(t);
    }
  }
  async getAuthenticationProviders() {
    const e = this.serverConfiguration.authenticationProviders,
      t = Object.keys(e).reduce((i, r) => (i.push({
        id: r,
        scopes: e[r].scopes
      }), i), []),
      n = this.authenticationService.declaredProviders;
    return t.filter(({
      id: i
    }) => n.some(r => r.id === i));
  }
  registerCommands() {
    const e = this;
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.remoteTunnel.actions.turnOn",
          title: $xe.turnOn,
          category: Nlt,
          precondition: he.equals(Uxe, "disconnected"),
          menu: [{
            id: Le.CommandPalette
          }, {
            id: Le.AccountsContext,
            group: "2_remoteTunnel",
            when: he.equals(Uxe, "disconnected")
          }]
        });
      }
      async run(t) {
        const n = t.get(pi),
          i = t.get(Fu),
          r = t.get(Wn),
          s = t.get(_n),
          o = t.get(Mc),
          a = t.get(Vs),
          c = t.get(Ko);
        if (!s.getBoolean(uqm, -1, !1)) {
          const {
            confirmed: f
          } = await o.confirm({
            message: k(9088, null),
            primaryButton: k(9089, null)
          });
          if (!f) return;
          s.store(uqm, !0, -1, 0);
        }
        const u = new We(),
          h = a.createQuickPick();
        h.placeholder = k(9090, null), h.items = [{
          service: !1,
          label: k(9091, null),
          description: k(9092, null, c.nameShort)
        }, {
          service: !0,
          label: k(9093, null),
          description: k(9094, null)
        }];
        const p = await new Promise(f => {
          u.add(h.onDidAccept(() => f(h.selectedItems[0]?.service))), u.add(h.onDidHide(() => f(void 0))), h.show();
        });
        if (h.dispose(), p === void 0) return;
        const g = await e.startTunnel(p);
        if (g) {
          const f = e.getLinkToOpen(g),
            v = e.serverConfiguration.extension,
            b = f.toString(!1).replace(/\)/g, "%29");
          n.notify({
            severity: _i.Info,
            message: k(9095, null, g.tunnelName, g.domain, b, "workbench.remoteTunnel.actions.manage", "workbench.remoteTunnel.actions.configure", "workbench.remoteTunnel.actions.turnOff", v.friendlyName, "https://code.visualstudio.com/docs/remote/tunnels"),
            actions: {
              primary: [new dr("copyToClipboard", k(9096, null), void 0, !0, () => i.writeText(f.toString(!0))), new dr("showExtension", k(9097, null), void 0, !0, () => r.executeCommand("workbench.extensions.action.showExtensionsWithIds", [v.extensionId]))]
            }
          });
          const y = {
            hostName: g.tunnelName,
            timeStamp: new Date().getTime()
          };
          s.store(T6a, JSON.stringify(y), -1, 0);
        } else n.notify({
          severity: _i.Info,
          message: k(9098, null)
        }), await r.executeCommand("workbench.remoteTunnel.actions.showLog");
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.remoteTunnel.actions.manage",
          title: k(9099, null),
          category: Nlt,
          menu: [{
            id: Le.AccountsContext,
            group: "2_remoteTunnel",
            when: he.equals(Uxe, "connected")
          }]
        });
      }
      async run() {
        e.showManageOptions();
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.remoteTunnel.actions.connecting",
          title: k(9100, null),
          category: Nlt,
          menu: [{
            id: Le.AccountsContext,
            group: "2_remoteTunnel",
            when: he.equals(Uxe, "connecting")
          }]
        });
      }
      async run() {
        e.showManageOptions();
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.remoteTunnel.actions.turnOff",
          title: $xe.turnOff,
          category: Nlt,
          precondition: he.notEquals(Uxe, "disconnected"),
          menu: [{
            id: Le.CommandPalette,
            when: he.notEquals(Uxe, "")
          }]
        });
      }
      async run() {
        const t = e.connectionInfo?.isAttached ? k(9101, null) : k(9102, null),
          {
            confirmed: n
          } = await e.dialogService.confirm({
            message: t
          });
        n && e.remoteTunnelService.stopTunnel();
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.remoteTunnel.actions.showLog",
          title: $xe.showLog,
          category: Nlt,
          menu: [{
            id: Le.CommandPalette,
            when: he.notEquals(Uxe, "")
          }]
        });
      }
      async run(t) {
        t.get(Vk).showChannel(EBa);
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.remoteTunnel.actions.configure",
          title: $xe.configure,
          category: Nlt,
          menu: [{
            id: Le.CommandPalette,
            when: he.notEquals(Uxe, "")
          }]
        });
      }
      async run(t) {
        t.get(sg).openSettings({
          query: TBa
        });
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.remoteTunnel.actions.copyToClipboard",
          title: $xe.copyToClipboard,
          category: Nlt,
          precondition: he.equals(Uxe, "connected"),
          menu: [{
            id: Le.CommandPalette,
            when: he.equals(Uxe, "connected")
          }]
        });
      }
      async run(t) {
        const n = t.get(Fu);
        if (e.connectionInfo) {
          const i = e.getLinkToOpen(e.connectionInfo);
          n.writeText(i.toString(!0));
        }
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.remoteTunnel.actions.learnMore",
          title: $xe.learnMore,
          category: Nlt,
          menu: []
        });
      }
      async run(t) {
        await t.get(zs).open("https://aka.ms/vscode-server-doc");
      }
    }));
  }
  getLinkToOpen(e) {
    const t = this.workspaceContextService.getWorkspace(),
      n = t.folders;
    let i;
    n.length === 1 ? i = n[0].uri : t.configuration && !VCe(t.configuration, this.environmentService) && (i = t.configuration);
    const r = Ae.parse(e.link);
    return i?.scheme === ft.file ? Zr(r, i.path) : Zr(r, this.environmentService.userHome.path);
  }
  async showManageOptions() {
    const e = await this.remoteTunnelService.getMode();
    return new Promise((t, n) => {
      const i = new We(),
        r = this.quickInputService.createQuickPick({
          useSeparators: !0
        });
      r.placeholder = k(9103, null), i.add(r);
      const s = [];
      s.push({
        id: "workbench.remoteTunnel.actions.learnMore",
        label: $xe.learnMore
      }), this.connectionInfo ? (r.title = this.connectionInfo.isAttached ? k(9104, null, this.connectionInfo.tunnelName) : k(9105, null, this.connectionInfo.tunnelName), s.push({
        id: "workbench.remoteTunnel.actions.copyToClipboard",
        label: $xe.copyToClipboard,
        description: this.connectionInfo.domain
      })) : r.title = k(9106, null), s.push({
        id: "workbench.remoteTunnel.actions.showLog",
        label: k(9107, null)
      }), s.push({
        type: "separator"
      }), s.push({
        id: "workbench.remoteTunnel.actions.configure",
        label: k(9108, null),
        description: this.connectionInfo?.tunnelName
      }), s.push({
        id: "workbench.remoteTunnel.actions.turnOff",
        label: $xe.turnOff,
        description: e.active ? `${e.session.accountLabel} (${e.session.providerId})` : void 0
      }), r.items = s, i.add(r.onDidAccept(() => {
        r.selectedItems[0] && r.selectedItems[0].id && this.commandService.executeCommand(r.selectedItems[0].id), r.hide();
      })), i.add(r.onDidHide(() => {
        i.dispose(), t();
      })), r.show();
    });
  }
};
E6a = re([C(0, Cz), C(1, Mc), C(2, Ua), C(3, Tn), C(4, Ko), C(5, _n), C(6, c1), C(7, Vs), C(8, cse), C(9, yWm), C(10, Wn), C(11, ei), C(12, Om), C(13, pi)], E6a);
var _hw = yn.as(Mu.Workbench);
_hw.registerWorkbenchContribution(E6a, 3), yn.as(gu.Configuration).registerConfiguration({
  type: "object",
  properties: {
    [Jew]: {
      description: k(9109, null),
      type: "string",
      scope: 1,
      ignoreSync: !0,
      pattern: "^(\\w[\\w-]*)?$",
      patternErrorMessage: k(9110, null),
      maxLength: 20,
      default: ""
    },
    [etw]: {
      description: k(9111, null),
      type: "boolean",
      scope: 1,
      default: !1
    }
  }
}), I(), qn(), STt(), tf(), Wi(), pr(), Vn(), ms(), mpe();
var I6a = class {
  constructor(e, t, n, i) {
    this.jsonEditingService = e, this.environmentService = t, this.fileService = n, this.storageService = i, this.migrateToGnomeLibsecret();
  }
  async migrateToGnomeLibsecret() {
    if (!(!ff || this.storageService.getBoolean("encryption.migratedToGnomeLibsecret", -1, !1))) try {
      const e = await this.fileService.readFile(this.environmentService.argvResource),
        t = Qit(e.value.toString());
      (t["password-store"] === "gnome" || t["password-store"] === "gnome-keyring") && this.jsonEditingService.write(this.environmentService.argvResource, [{
        path: ["password-store"],
        value: "gnome-libsecret"
      }], !0), this.storageService.store("encryption.migratedToGnomeLibsecret", !0, -1, 0);
    } catch (e) {
      console.error(e);
    }
  }
};
I6a = re([C(0, KZ), C(1, rv), C(2, Mi), C(3, _n)], I6a), yn.as(Mu.Workbench).registerWorkbenchContribution(I6a, 4), I(), GS(), we(), Qt(), ut(), ut(), Uu(), ni(), wi(), jc(), Xn(), tr(), I();
var bhw = 256,
  pqm = 4,
  yhw = /^(.*?)\[src=(.*)\](.*)$/,
  Shw = /^[a-z][a-z0-9+.-]*:\/{0,2}/i;
function EDr(e) {
  if (!e) return e;
  let t = e;
  const n = e.match(yhw);
  if (n) {
    const [, i, r, s] = n,
      o = r.match(Shw);
    t = `${i}[src=${o ? o[0] : ""}\u2026]${s}`;
  } else if (e.includes("://")) try {
    const i = new URL(e),
      r = i.pathname.split("/").filter(a => a.length > 0),
      s = r.slice(-pqm),
      o = r.length > s.length ? "\u2026/" : "";
    t = `${i.protocol}//${o}${s.join("/")}`;
  } catch {
    t = e.split(/[\\/]+/).filter(r => r.length > 0).slice(-pqm).join("/");
  }
  return t.slice(0, bhw);
}
var vie = (e => (e.CLICK = "click", e.MOUSEDOWN = "mousedown", e.MOUSEUP = "mouseup", e.POINTER = "pointer", e.TOUCH = "touch", e.KEYDOWN = "keydown", e.KEYUP = "keyup", e.SCROLL = "scroll", e.LONG_ANIMATION_FRAME = "long-animation-frame", e))(vie || {}),
  _ie = (e => (e.CLICK = "click", e.KEYPRESS = "keypress", e.OTHER = "other", e))(_ie || {}),
  IDr = "cursor/debuggingCapture/start",
  xDr = "cursor/debuggingCapture/end";
bp(), tc(), pr(), Vn(), em(), Lk(), di(), Tu(), UR(), ms(), O0(), Tp(), Ks(), Bg(), ES(), N_(), QG(), rl(), I(), k6n();
var x6a = {
  requestIds: []
};
function khw(e) {
  const {
    composerDataService: t,
    glass: n
  } = e;
  if (n) {
    const r = n.activeAgentService.getActiveAgentId();
    return r === void 0 ? x6a : lR_(n.agentRepositoryService, r, s => mqm(t, s)) ?? x6a;
  }
  const i = t.selectedComposerHandle;
  return i === void 0 ? x6a : mqm(t, i);
}
function mqm(e, t) {
  return {
    composerId: t.composerId,
    requestIds: gba(e.getLoadedConversation(t))
  };
}
var whw = 500;
function A6a(e, t) {
  const n = e.status ?? "unknown";
  Efe("renderer.debuggingData.upload", {
    level: n === "error" ? "error" : "info",
    fingerprint: ["renderer.debuggingData.upload", n],
    tags: {
      client_error_type: "debugging_data_upload",
      status: n,
      force_upload: "forced"
    },
    extra: {
      ...e,
      ...(t !== void 0 ? {
        error: Rg(t, !0)
      } : {})
    }
  });
}
var dni = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._environmentService = e, this._storageService = t, this._tracingService = n, this._serverConfigService = i;
    const r = this._register(new We());
    this._register(this._storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", r)(() => {
      this._syncCrashReportingLayoutTag();
    })), this._register(this._storageService.onDidChangeValue(-1, pWe, r)(() => {
      this._syncCrashReportingLayoutTag();
    })), this._register(this._serverConfigService.onDidRefreshServerConfig(() => {
      this._syncCrashReportingDevTag();
    })), this._syncCrashReportingLayoutTag(), this._syncCrashReportingDevTag();
  }
  _syncCrashReportingLayoutTag() {
    const e = pOe({
      isGlass: this._environmentService.isGlass ?? !1,
      storageService: this._storageService
    });
    e !== this._lastAppliedLayout && (this._lastAppliedLayout = e, this._tracingService.registerRendererTagsForCrashReporting(this._environmentService.window.id, {
      layout: e
    }));
  }
  _syncCrashReportingDevTag() {
    const e = this._serverConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
    e !== this._lastAppliedIsDev && (this._lastAppliedIsDev = e, this._tracingService.registerRendererTagsForCrashReporting(this._environmentService.window.id, {
      "user.is_dev": String(e)
    }));
  }
};
dni.ID = "workbench.contrib.tracingLayoutCrashRegistration", dni = re([C(0, yv), C(1, _n), C(2, Vae), C(3, KS)], dni), ls(dni.ID, dni, ds.BlockRestore), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.developer.captureAndSendDebuggingData",
      title: De(11385, "Capture and Send Debugging Data"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(gnn),
      i = t.get(Wn),
      r = t.get(yv),
      s = t.get(Vae),
      o = t.get(Om),
      a = t.get(ei),
      c = t.get(yp),
      l = t.get(pi),
      u = t.get(zr),
      h = t.get(KE),
      p = t.get(qk),
      g = t.get(Vs),
      f = t.get(Yh),
      v = t.get(ql),
      b = khw({
        composerDataService: t.get(Qs),
        glass: r.isGlass ? {
          activeAgentService: t.get(B8),
          agentRepositoryService: t.get($f)
        } : void 0
      }),
      y = await g.pick([{
        id: "heapSnapshot",
        label: k(11353, null),
        detail: k(11354, null)
      }, {
        id: "userDirectory",
        label: k(11355, null),
        detail: k(11356, null)
      }, {
        id: "logs",
        label: k(11357, null),
        detail: k(11358, null),
        picked: !0
      }, {
        id: "featureFlagsAndExtensionSummary",
        label: k(11359, null),
        detail: k(11360, null),
        picked: !0
      }, {
        id: "processDiagnostics",
        label: k(11361, null),
        detail: k(11362, null),
        picked: !0
      }, {
        id: "agentTranscripts",
        label: k(11363, null),
        detail: k(11364, null)
      }], {
        canPickMany: !0,
        title: k(11365, null),
        placeHolder: k(11366, null),
        ignoreFocusLost: !0
      });
    if (!y) return;
    const w = await g.input({
      title: k(11367, null),
      placeHolder: k(11368, null),
      ignoreFocusLost: !0
    });
    if (w === void 0) return;
    const E = w.trim().slice(0, whw),
      x = new Set(y.map(j => j.id)),
      A = [x.has("heapSnapshot") ? "renderer heap snapshot" : void 0, x.has("userDirectory") ? "user database" : void 0, x.has("logs") ? "logs" : void 0, x.has("featureFlagsAndExtensionSummary") ? "feature flags and extension summary" : void 0, x.has("agentTranscripts") ? "agent transcripts (last 7 days)" : void 0, x.has("processDiagnostics") ? "process diagnostics" : void 0].filter(j => j !== void 0).join(", "),
      M = x.has("featureFlagsAndExtensionSummary"),
      D = performance.memory,
      L = D?.usedJSHeapSize ? D.usedJSHeapSize / (1024 * 1024) : 0,
      O = await n.getDebuggingDataUploadUrl(),
      F = O.url !== "",
      H = M ? jGn(u) : void 0,
      B = M ? await Ina(h, p) : void 0;
    let G;
    if (x.has("agentTranscripts")) try {
      G = (await o$e(a.getWorkspace(), v)).fsPath;
    } catch {
      G = void 0;
    }
    await o.withProgress({
      location: 10,
      title: k(F ? 11369 : 11370, null)
    }, async () => {
      try {
        performance.mark(IDr);
        let j;
        try {
          j = await s.captureAndSendDebuggingData(X2.pid, {
            rendererHeapStatistics: X2.getHeapStatistics(),
            uploadUrl: O.url,
            workspaceId: a.getWorkspace().id,
            isGlassRenderer: r.isGlass,
            captureNewHeapSnapshot: x.has("heapSnapshot"),
            includeLogs: x.has("logs"),
            includeFeatureFlagsAndExtensionSummary: M,
            includeProcessDiagnostics: x.has("processDiagnostics"),
            excludeUserDirectory: !x.has("userDirectory"),
            featureGatesData: H,
            extensionsData: B,
            agentTranscriptsDir: G,
            userInitiated: !0,
            description: zwm(E, b.requestIds).trim() || void 0
          });
        } finally {
          performance.mark(xDr);
        }
        if (j) {
          c.gauge({
            stat: "renderer.debuggingData.savedLocally",
            value: 1
          });
          const q = {
            level: "manual",
            status: "saved_locally",
            "cursor.debuggingData.jsHeapUsedMB": L.toFixed(0),
            "cursor.debuggingData.contents": A
          };
          f.info("debugging_data", "renderer.debuggingData.upload", q), A6a(q), l.prompt(_i.Info, k(11371, null), [{
            label: k(11372, null),
            run: () => {
              i.executeCommand("revealFileInOS", Ae.file(j));
            }
          }]);
        } else {
          c.gauge({
            stat: "renderer.debuggingData.uploadSuccess",
            value: 1
          });
          let q = "";
          try {
            q = `${new URL(O.url).pathname}`;
          } catch {
            q = "";
          }
          const z = {
            level: "manual",
            status: "success",
            "cursor.debuggingData.url": "http://go/debugdata" + q,
            "cursor.debuggingData.jsHeapUsedMB": L.toFixed(0),
            "cursor.debuggingData.contents": A,
            ...(E ? {
              "cursor.debuggingData.note": E
            } : {}),
            ...(b.composerId ? {
              "cursor.debuggingData.composerId": b.composerId
            } : {}),
            ...(b.requestIds.length > 0 ? {
              "cursor.debuggingData.requestIds": b.requestIds.join(",")
            } : {})
          };
          f.info("debugging_data", "renderer.debuggingData.upload", z), A6a(z), l.info(k(11373, null));
        }
      } catch (j) {
        c.gauge({
          stat: "renderer.debuggingData.uploadFailure",
          value: 1
        });
        const q = {
          level: "manual",
          status: "error",
          reason: "capture_error",
          "cursor.debuggingData.jsHeapUsedMB": L.toFixed(0),
          "cursor.debuggingData.contents": A
        };
        throw f.info("debugging_data", "renderer.debuggingData.upload", q), A6a(q, j), l.error(k(11374, null, Rg(j))), j;
      }
    });
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.developer.toggleWatchForCrashes",
      title: De(11386, "Toggle Watch for Crashes"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(Mc),
      i = t.get(pi),
      r = t.get(Vae);
    if (!(await r.getIsWatchingForCrashes()) && !(await n.confirm({
      message: k(11375, null),
      detail: k(11376, null),
      primaryButton: k(11377, null),
      cancelButton: k(11378, null)
    })).confirmed) return;
    const s = await r.toggleWatchForCrashes();
    i.info(k(s ? 11379 : 11380, null));
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.developer.forceRendererOOM",
      title: De(11387, "Force Renderer OOM Crash"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    if (!(await t.get(Mc).confirm({
      message: k(11381, null),
      detail: k(11382, null),
      primaryButton: k(11383, null),
      cancelButton: k(11384, null)
    })).confirmed) return;
    const r = [];
    for (;;) r.push(new Array(1e6).fill("x".repeat(100)));
  }
});
var R6a = class extends Ee {
  constructor(e, t, n) {
    super(), this._experimentService = e, this._logService = t, this._tracingService = n, this._scheduleSyncGateState(), this._register(this._experimentService.onDidChangeGates(i => {
      (!i.changedGates || i.changedGates.has("oom_crash_watcher")) && this._scheduleSyncGateState();
    }));
  }
  _scheduleSyncGateState() {
    this._pendingSync = (this._pendingSync ?? Promise.resolve()).then(() => this._syncGateState()).catch(e => this._logService.warn("[OomCrashWatcher] Failed to sync gate state", e));
  }
  async _syncGateState() {
    const e = this._experimentService.checkFeatureGate("oom_crash_watcher", {
        disableExposureLog: !1
      }),
      t = await this._tracingService.getIsWatchingForCrashes();
    e && !t ? (this._logService.info("[OomCrashWatcher] Gate enabled, starting crash watcher"), await this._tracingService.toggleWatchForCrashes()) : !e && t && (this._logService.info("[OomCrashWatcher] Gate disabled, stopping crash watcher"), await this._tracingService.toggleWatchForCrashes());
  }
};
R6a = re([C(0, zr), C(1, Gn), C(2, Vae)], R6a), yn.as(Mu.Workbench).registerWorkbenchContribution(R6a, 4), I(), ms(), hm();
var M6a = class {
  constructor(e) {}
};
M6a = re([C(0, Q_r)], M6a), Dc.enableTraceSpanCollection && (console.log("Registering TraceSpanContribution"), ls("traceSpan.contribution", M6a, ds.Eventually)), I(), gn(), Ct(), we(), Mn(), NR(), hm(), Xn(), eo(), Xa(), Wi(), Qt(), nt(), lT(), rzt(), E9t(), ums(), ga(), O0(), wo(), ro(), Ul();