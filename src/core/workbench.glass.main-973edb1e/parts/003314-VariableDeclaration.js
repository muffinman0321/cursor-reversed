var uCE = {
    type: "object",
    additionalProperties: !1,
    properties: {
      id: {
        type: "string",
        description: D(12237, null)
      },
      label: {
        type: "string",
        description: D(12238, null)
      }
    }
  },
  dCE = vI.registerExtensionPoint({
    extensionPoint: "authentication",
    jsonSchema: {
      description: D(12239, null),
      type: "array",
      items: uCE
    },
    activationEventsGenerator: (t, e) => {
      for (const n of t) n.id && e.push(`onAuthenticationRequest:${n.id}`);
    }
  }),
  I8c = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this._extensionService = t, this._environmentService = n, this._logService = i, this._experimentService = r, this._structuredLogService = s, this._onDidRegisterAuthenticationProvider = this._register(new Ze()), this.onDidRegisterAuthenticationProvider = this._onDidRegisterAuthenticationProvider.event, this._onDidUnregisterAuthenticationProvider = this._register(new Ze()), this.onDidUnregisterAuthenticationProvider = this._onDidUnregisterAuthenticationProvider.event, this._onDidChangeSessions = this._register(new Ze()), this.onDidChangeSessions = this._onDidChangeSessions.event, this._onDidChangeDeclaredProviders = this._register(new Ze()), this.onDidChangeDeclaredProviders = this._onDidChangeDeclaredProviders.event, this._authenticationProviders = new Map(), this._authenticationProviderDisposables = this._register(new ua()), this._declaredProviders = [], this._register(e.onDidChangeExtensionSessionAccess(o => {
        this._onDidChangeSessions.fire({
          providerId: o.providerId,
          label: o.accountName,
          event: {
            added: [],
            changed: [],
            removed: []
          }
        });
      })), this._registerEnvContributedAuthenticationProviders(), this._registerAuthenticationExtentionPointHandler();
    }
    get declaredProviders() {
      return this._declaredProviders;
    }
    _registerEnvContributedAuthenticationProviders() {
      if (this._environmentService.options?.authenticationProviders?.length) for (const t of this._environmentService.options.authenticationProviders) this.registerDeclaredAuthenticationProvider(t), this.registerAuthenticationProvider(t.id, t);
    }
    _registerAuthenticationExtentionPointHandler() {
      this._register(dCE.setHandler((t, {
        added: e,
        removed: n
      }) => {
        this._logService.debug(`Found authentication providers. added: ${e.length}, removed: ${n.length}`), e.forEach(r => {
          for (const s of r.value) {
            if (lz(s.id)) {
              r.collector.error(D(12240, null));
              continue;
            }
            if (lz(s.label)) {
              r.collector.error(D(12241, null));
              continue;
            }
            this.declaredProviders.some(o => o.id === s.id) ? r.collector.error(D(12242, null, s.id)) : (this.registerDeclaredAuthenticationProvider(s), this._logService.debug(`Declared authentication provider: ${s.id}`));
          }
        }), n.flatMap(r => r.value).forEach(r => {
          const s = this.declaredProviders.find(o => o.id === r.id);
          s && (this.unregisterDeclaredAuthenticationProvider(s.id), this._logService.debug(`Undeclared authentication provider: ${s.id}`));
        });
      }));
    }
    registerDeclaredAuthenticationProvider(t) {
      if (lz(t.id)) throw new Error(D(12243, null));
      if (lz(t.label)) throw new Error(D(12244, null));
      if (this.declaredProviders.some(e => e.id === t.id)) throw new Error(D(12245, null, t.id));
      this._declaredProviders.push(t), this._onDidChangeDeclaredProviders.fire();
    }
    unregisterDeclaredAuthenticationProvider(t) {
      const e = this.declaredProviders.findIndex(n => n.id === t);
      e > -1 && this.declaredProviders.splice(e, 1), this._onDidChangeDeclaredProviders.fire();
    }
    isAuthenticationProviderRegistered(t) {
      return this._authenticationProviders.has(t);
    }
    registerAuthenticationProvider(t, e) {
      this._structuredLogService.debug("github_auth", "Provider registered", {
        providerId: t,
        label: e.label
      }), this._authenticationProviders.set(t, e);
      const n = new Pt();
      n.add(e.onDidChangeSessions(i => this._onDidChangeSessions.fire({
        providerId: t,
        label: e.label,
        event: i
      }))), Cke(e) && n.add(e), this._authenticationProviderDisposables.set(t, n), this._onDidRegisterAuthenticationProvider.fire({
        id: t,
        label: e.label
      });
    }
    unregisterAuthenticationProvider(t) {
      const e = this._authenticationProviders.get(t);
      e && (this._structuredLogService.debug("github_auth", "Provider unregistered", {
        providerId: t,
        label: e.label
      }), this._authenticationProviders.delete(t), this._onDidUnregisterAuthenticationProvider.fire({
        id: t,
        label: e.label
      })), this._authenticationProviderDisposables.deleteAndDispose(t);
    }
    getProviderIds() {
      const t = [];
      return this._authenticationProviders.forEach(e => {
        t.push(e.id);
      }), t;
    }
    getProvider(t) {
      if (this._authenticationProviders.has(t)) return this._authenticationProviders.get(t);
      throw new Error(`No authentication provider '${t}' is currently registered.`);
    }
    async getAccounts(t) {
      const e = await this.getSessions(t),
        n = new Array(),
        i = new Set();
      for (const r of e) i.has(r.account.label) || (i.add(r.account.label), n.push(r.account));
      return n;
    }
    async getSessions(t, e, n, i = !1) {
      if (t === "github" || t === "cursor-github") {
        const s = [];
        try {
          const a = this._authenticationProviders.get("github") || (await this.tryActivateProvider("github", i).catch(() => {}));
          if (a) {
            const l = await a.getSessions(e, {
              account: n
            });
            s.push(...l);
          }
        } catch (o) {
          this._structuredLogService.warn("github_auth", "getSessions: error from github provider", {
            providerId: "github",
            error: o instanceof Error ? o.message : String(o)
          });
        }
        try {
          const a = this._authenticationProviders.get("cursor-github") || (await this.tryActivateProvider("cursor-github", i).catch(() => {}));
          if (a) {
            const l = await a.getSessions(e, {
              account: n
            });
            s.push(...l);
          }
        } catch (o) {
          this._structuredLogService.warn("github_auth", "getSessions: error from cursor-github provider", {
            providerId: "cursor-github",
            error: o instanceof Error ? o.message : String(o)
          });
        }
        return s;
      }
      const r = this._authenticationProviders.get(t) || (await this.tryActivateProvider(t, i));
      if (r) return await r.getSessions(e, {
        account: n
      });
      throw new Error(`No authentication provider '${t}' is currently registered.`);
    }
    async createSession(t, e, n) {
      let i = t;
      const r = this._experimentService.checkFeatureGate("use_cursor_github_app_id", {
        disableExposureLog: !1
      });
      t === "github" && r && (i = "cursor-github");
      const s = i !== t;
      this._structuredLogService.debug("github_auth", "createSession: starting", {
        requestedProviderId: t,
        effectiveProviderId: i,
        wasRedirected: s,
        useCursorGithubAppFlag: r,
        scopes: e
      });
      try {
        const o = this._authenticationProviders.get(i) || (await this.tryActivateProvider(i, !!n?.activateImmediate));
        if (o) {
          const a = await o.createSession(e, {
            account: n?.account
          });
          return this._structuredLogService.debug("github_auth", "createSession: success", {
            effectiveProviderId: i,
            wasRedirected: s,
            hasSession: !!a
          }), a;
        } else throw this._structuredLogService.error("github_auth", "createSession: provider not registered", void 0, {
          effectiveProviderId: i
        }), new Error(`No authentication provider '${i}' is currently registered.`);
      } catch (o) {
        throw this._structuredLogService.error("github_auth", "createSession: failed", o instanceof Error ? o : void 0, {
          effectiveProviderId: i,
          wasRedirected: s,
          error: o instanceof Error ? o.message : String(o)
        }), o;
      }
    }
    async removeSession(t, e) {
      this._structuredLogService.debug("github_auth", "removeSession: starting", {
        providerId: t,
        hasSessionId: !!e
      });
      const n = this._authenticationProviders.get(t);
      if (n) await n.removeSession(e), this._structuredLogService.debug("github_auth", "removeSession: completed", {
        providerId: t
      });else throw this._structuredLogService.error("github_auth", "removeSession: provider not registered", void 0, {
        providerId: t
      }), new Error(`No authentication provider '${t}' is currently registered.`);
    }
    async triggerGitHubConnectionPrompt(t = "GitHub") {
      const e = "github";
      try {
        const n = this._authenticationProviders.get(e) || (await this.tryActivateProvider(e, !0));
        return n ? !!(await n.createSession(["repo"], {})) : (this._logService.warn(`GitHub authentication provider '${e}' is not available`), !1);
      } catch (n) {
        return this._logService.error("Failed to trigger GitHub connection prompt:", n), !1;
      }
    }
    async tryActivateProvider(t, e) {
      const n = new Pt();
      try {
        const i = this._extensionService.activateByEvent(C_b(t), e ? 1 : 0);
        let r = this._authenticationProviders.get(t);
        if (r) return r;
        const s = sn.toPromise(sn.filter(this.onDidRegisterAuthenticationProvider, a => a.id === t, n), n);
        if (await Promise.race([i, s]), r = this._authenticationProviders.get(t), r) return r;
        const o = await Xd(s, 5e3);
        if (r = this._authenticationProviders.get(t), r) return r;
        throw o ? new Error(`No authentication provider '${t}' is currently registered.`) : new Error(`Timed out waiting for authentication provider '${t}' to register.`);
      } finally {
        n.dispose();
      }
    }
  };
I8c = Ae([F(0, nd), F(1, bUn), F(2, wX), F(3, Ni), F(4, Pr), F(5, qh)], I8c), Cn(Ple, I8c, 1), Ht(class extends ln {
  constructor() {
    super({
      id: "authentication.command.anysphere.signOut",
      title: {
        value: "Sign Out of GitHub",
        original: "Sign Out of GitHub"
      },
      f1: !0
    });
  }
  run(e, ...n) {
    this.runAsync(e, ...n);
  }
  async runAsync(e, ...n) {
    const i = e.get(Ple),
      s = i.getProviderIds().map(async a => {
        try {
          const l = await i.getSessions(a),
            c = {};
          return l.forEach(u => {
            c[u.account.label] ? c[u.account.label].push(u) : c[u.account.label] = [u];
          }), {
            providerId: a,
            sessions: c
          };
        } catch {
          return {
            providerId: a
          };
        }
      }),
      o = await Promise.all(s);
    for (const a of o) if (a.sessions) {
      for (const l of Object.keys(a.sessions)) if (a.providerId === "github" || a.providerId === "cursor-github") for (const c of a.sessions[l]) i.removeSession(a.providerId, c.id);
    }
  }
}), Sn(), kc(), bi(), Xi();
var hCE = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this._proxy = t, this.id = e, this.label = n, this.supportsMultipleAccounts = i, this.notificationService = r, this.onDidChangeSessions = s.event;
    }
    async getSessions(t, e) {
      return this._proxy.$getSessions(this.id, t, e);
    }
    createSession(t, e) {
      return this._proxy.$createSession(this.id, t, e);
    }
    async removeSession(t) {
      await this._proxy.$removeSession(this.id, t), this.notificationService.info(D(2719, null));
    }
  },
  T_b = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
      super(), this.authenticationService = e, this.authenticationExtensionsService = n, this.authenticationAccessService = i, this.authenticationUsageService = r, this.dialogService = s, this.notificationService = o, this.extensionService = a, this.productService = l, this.configurationService = c, this.openerService = u, this.logService = d, this._registrations = this._register(new ua()), this._proxy = t.getProxy(kb.ExtHostAuthentication), this._register(this.authenticationService.onDidChangeSessions(h => {
        this._proxy.$onDidChangeAuthenticationSessions(h.providerId, h.label);
      })), this._register(this.authenticationExtensionsService.onDidChangeAccountPreference(h => {
        const p = this.authenticationService.getProvider(h.providerId);
        this._proxy.$onDidChangeAuthenticationSessions(p.id, p.label, h.extensionIds);
      }));
    }
    async $registerAuthenticationProvider(t, e, n) {
      this.authenticationService.declaredProviders.find(s => s.id === t) || this.logService.warn(`Authentication provider ${t} was not declared in the Extension Manifest.`);
      const i = new Ze();
      this._registrations.set(t, i);
      const r = new hCE(this._proxy, t, e, n, this.notificationService, i);
      this.authenticationService.registerAuthenticationProvider(t, r);
    }
    $unregisterAuthenticationProvider(t) {
      this._registrations.deleteAndDispose(t), this.authenticationService.unregisterAuthenticationProvider(t);
    }
    async $ensureProvider(t) {
      if (!this.authenticationService.isAuthenticationProviderRegistered(t)) return await this.extensionService.activateByEvent(C_b(t), 1);
    }
    $sendDidChangeSessions(t, e) {
      const n = this._registrations.get(t);
      n instanceof Ze && n.fire(e);
    }
    $removeSession(t, e) {
      return this.authenticationService.removeSession(t, e);
    }
    async cursorLoginPrompt(t) {
      const e = `In order to provide better results, Cursor wants to sign in with ${t}.`;
      let n;
      (r => {
        r[r.Allow = 0] = "Allow", r[r.DontAskAgain = 1] = "DontAskAgain", r[r.Cancel = 2] = "Cancel";
      })(n || (n = {}));
      const i = await this.dialogService.prompt({
        type: Wa.Info,
        message: e,
        buttons: [{
          label: D(2720, null),
          run: () => 0
        }, {
          label: D(2721, null),
          run: () => 1
        }, {
          label: D(2722, null),
          run: () => 2
        }]
      });
      return i.result === 1 && (await this.configurationService.updateValue("cursor-retrieval.canAttemptGithubLogin", !1)), i.result === 0;
    }
    async loginPrompt(t, e, n, i) {
      let r;
      t.id.startsWith(Wwl) ? r = D(2723, null, e, t.label) : r = D(n ? 2724 : 2725, null, e, t.label);
      const s = [{
        label: D(2726, null),
        run() {
          return !0;
        }
      }];
      i?.learnMore && s.push({
        label: D(2727, null),
        run: async () => {
          const a = this.loginPrompt(t, e, n, i);
          return await this.openerService.open(st.revive(i.learnMore), {
            allowCommands: !0
          }), await a;
        }
      });
      const {
        result: o
      } = await this.dialogService.prompt({
        type: Wa.Info,
        message: r,
        buttons: s,
        detail: i?.detail,
        cancelButton: !0
      });
      return o ?? !1;
    }
    async continueWithIncorrectAccountPrompt(t, e) {
      const n = await this.dialogService.prompt({
        message: D(2728, null),
        detail: D(2729, null, t, e),
        type: Wa.Warning,
        cancelButton: !0,
        buttons: [{
          label: D(2730, null, t),
          run: () => t
        }, {
          label: D(2731, null, e),
          run: () => e
        }]
      });
      if (!n.result) throw new Mc();
      return n.result === t;
    }
    async doGetSession(t, e, n, i, r) {
      const s = await this.authenticationService.getSessions(t, e, r.account, !0),
        o = this.authenticationService.getProvider(t);
      if (r.forceNewSession && r.createIfNone) throw new Error("Invalid combination of options. Please remove one of the following: forceNewSession, createIfNone");
      if (r.forceNewSession && r.silent) throw new Error("Invalid combination of options. Please remove one of the following: forceNewSession, silent");
      if (r.createIfNone && r.silent) throw new Error("Invalid combination of options. Please remove one of the following: createIfNone, silent");
      r.clearSessionPreference && this._removeAccountPreference(n, t, e);
      const a = r.account ? s[0] : this._getAccountPreference(n, t, e, s);
      if (!r.forceNewSession && s.length) {
        if (a && this.authenticationAccessService.isAccessAllowed(t, a.account.label, n)) return a;
        if (!o.supportsMultipleAccounts && this.authenticationAccessService.isAccessAllowed(t, s[0].account.label, n)) return s[0];
      }
      if (r.createIfNone || r.forceNewSession) {
        let l;
        typeof r.forceNewSession == "object" ? l = r.forceNewSession : typeof r.createIfNone == "object" && (l = r.createIfNone);
        const c = !!(r.forceNewSession && s.length);
        let u;
        if (this.productService.cursorTrustedExtensionAuthAccess?.includes(n) ? u = await this.cursorLoginPrompt(o.label) : u = await this.loginPrompt(o, i, c, l), !u) throw new Error("User did not consent to login.");
        let d;
        if (s?.length && !r.forceNewSession) d = o.supportsMultipleAccounts && !r.account ? await this.authenticationExtensionsService.selectSession(t, n, i, e, s) : s[0];else {
          const h = r.account ?? a?.account;
          do d = await this.authenticationService.createSession(t, e, {
            activateImmediate: !0,
            account: h
          }); while (h && h.label !== d.account.label && !(await this.continueWithIncorrectAccountPrompt(d.account.label, h.label)));
        }
        return this.authenticationAccessService.updateAllowedExtensions(t, d.account.label, [{
          id: n,
          name: i,
          allowed: !0
        }]), this._updateAccountPreference(n, t, d), d;
      }
      if (!a && !this.authenticationExtensionsService.getAccountPreference(n, t)) {
        const l = s.find(c => this.authenticationAccessService.isAccessAllowed(t, c.account.label, n));
        if (l) return l;
      }
      r.silent || (s.length ? this.authenticationExtensionsService.requestSessionAccess(t, n, i, e, s) : await this.authenticationExtensionsService.requestNewSession(t, e, n, i));
    }
    async $getSession(t, e, n, i, r) {
      const s = await this.doGetSession(t, e, n, i, r);
      return s && this.authenticationUsageService.addAccountUsage(t, s.account.label, e, n, i), s;
    }
    async $getAccounts(t) {
      return await this.authenticationService.getAccounts(t);
    }
    _getAccountPreference(t, e, n, i) {
      if (i.length === 0) return;
      const r = this.authenticationExtensionsService.getAccountPreference(t, e);
      if (r) return i.find(a => a.account.label === r);
      const s = this.authenticationExtensionsService.getSessionPreference(e, t, n);
      if (s) {
        const o = i.find(a => a.id === s);
        if (o) return this.authenticationExtensionsService.updateAccountPreference(t, e, o.account), o;
      }
    }
    _updateAccountPreference(t, e, n) {
      this.authenticationExtensionsService.updateAccountPreference(t, e, n.account), this.authenticationExtensionsService.updateSessionPreference(e, t, n);
    }
    _removeAccountPreference(t, e, n) {
      this.authenticationExtensionsService.removeAccountPreference(t, e), this.authenticationExtensionsService.removeSessionPreference(e, t, n);
    }
  };
T_b = Ae([Uv(hg.MainThreadAuthentication), F(1, Ple), F(2, igs), F(3, bUn), F(4, esn), F(5, ud), F(6, $r), F(7, nd), F(8, _c), F(9, fi), F(10, oc), F(11, Ni)], T_b), E(), uie(), Ef(), Zse(), Gd(), Dte(), Mu(), aI(), E(), rvn(), hr();
var E_b = {
  typeName: "aiserver.v1.ShadowWorkspaceService",
  methods: {
    getLintsForChange: {
      name: "GetLintsForChange",
      I: x5d,
      O: ivn,
      kind: Se.Unary
    },
    shadowHealthCheck: {
      name: "ShadowHealthCheck",
      I: E5d,
      O: CHo,
      kind: Se.Unary
    },
    swSyncIndex: {
      name: "SwSyncIndex",
      I: I5d,
      O: THo,
      kind: Se.Unary
    },
    swProvideTemporaryAccessToken: {
      name: "SwProvideTemporaryAccessToken",
      I: T5d,
      O: wHo,
      kind: Se.Unary
    },
    swCompileRepoIncludeExcludePatterns: {
      name: "SwCompileRepoIncludeExcludePatterns",
      I: kHo,
      O: XTr,
      kind: Se.Unary
    },
    swCallClientSideV2Tool: {
      name: "SwCallClientSideV2Tool",
      I: C5d,
      O: YTr,
      kind: Se.Unary
    },
    swGetExplicitContext: {
      name: "SwGetExplicitContext",
      I: y5d,
      O: _Ho,
      kind: Se.Unary
    },
    swWriteTextFileWithLints: {
      name: "SwWriteTextFileWithLints",
      I: b5d,
      O: vHo,
      kind: Se.Unary
    },
    swGetEnvironmentInfo: {
      name: "SwGetEnvironmentInfo",
      I: S5d,
      O: bHo,
      kind: Se.Unary
    },
    swGetLinterErrors: {
      name: "SwGetLinterErrors",
      I: k5d,
      O: yHo,
      kind: Se.Unary
    },
    swGetMcpTools: {
      name: "SwGetMcpTools",
      I: w5d,
      O: SHo,
      kind: Se.Unary
    },
    swTrackModel: {
      name: "SwTrackModel",
      I: v5d,
      O: fHo,
      kind: Se.Unary
    },
    swCallDiagnosticsExecutor: {
      name: "SwCallDiagnosticsExecutor",
      I: _5d,
      O: gHo,
      kind: Se.Unary
    }
  }
};
E(), aRn(), hr();
var pCE = {
    typeName: "aiserver.v1.MetricsService",
    methods: {
      reportIncrement: {
        name: "ReportIncrement",
        I: Dxi,
        O: Nxi,
        kind: Se.Unary
      },
      reportDecrement: {
        name: "ReportDecrement",
        I: Dxi,
        O: Nxi,
        kind: Se.Unary
      },
      reportDistribution: {
        name: "ReportDistribution",
        I: Dxi,
        O: Nxi,
        kind: Se.Unary
      },
      reportGauge: {
        name: "ReportGauge",
        I: Dxi,
        O: Nxi,
        kind: Se.Unary
      }
    }
  },
  I_b = {
    typeName: "aiserver.v1.PerformanceEventService",
    methods: {
      submitPerformanceEvents: {
        name: "SubmitPerformanceEvents",
        I: ydl,
        O: rSf,
        kind: Se.Unary
      }
    }
  },
  x_b = {
    typeName: "aiserver.v1.ProfilingService",
    methods: {
      submitProfile: {
        name: "SubmitProfile",
        I: Cdl,
        O: sSf,
        kind: Se.Unary
      }
    }
  },
  A_b = {
    typeName: "aiserver.v1.WebProfilingService",
    methods: {
      submitInteractionWindow: {
        name: "SubmitInteractionWindow",
        I: Tdl,
        O: oSf,
        kind: Se.Unary
      }
    }
  },
  sKs = {
    typeName: "aiserver.v1.TraceService",
    methods: {
      submitSpans: {
        name: "SubmitSpans",
        I: Lxi,
        O: uSf,
        kind: Se.Unary
      }
    }
  },
  mCE = {
    typeName: "aiserver.v1.ToolCallEventService",
    methods: {
      submitToolCallEvents: {
        name: "SubmitToolCallEvents",
        I: dSf,
        O: hSf,
        kind: Se.Unary
      }
    }
  },
  fCE = {
    typeName: "aiserver.v1.ChatRequestEventService",
    methods: {
      submitChatRequestEvents: {
        name: "SubmitChatRequestEvents",
        I: mSf,
        O: fSf,
        kind: Se.Unary
      }
    }
  };
qu(), ID(), Ns(), Kg(), Xn(), za(), fo(), ba(), bi(), qt(), eMe(), Ve(), VAe(), Sn(), ta(), Lt(), E(), kt();
var x8c = Qn("abuseService");
Abn(), ds(), ym(), ur(), Kae(), Hse(), fs(), Xi(), Ja(), wu(), er(), jm(), zv(), Zw(), g_(), i9t(), E(), _a(), kt();
var O1e = Qn("tracingService"),
  HjR = [N_d, ...L_d];
KVe(), ape(), wr(), zd(), JFe(), Lk(), _L(), ME(), tMn(), Y1s(), lTe(), d0l(), IRi(), Q1s(), MO(), E(), kt();
var A8c = Qn("agentPrivateWorkerService");
E(), Gl(), Yi(), Sn();
function gCE(t, e, n) {
  const i = [],
    r = l => {
      l.length > 0 && !i.includes(l) && i.push(l);
    },
    s = l => {
      if (l.scheme === Mt.file) return u$e(l.fsPath);
      if (l.scheme === Mt.vscodeRemote) return l.path;
    };
  for (const l of t.getWorkspace().folders) {
    const c = s(l.uri);
    c !== void 0 && r(c);
  }
  if (i.length > 0 || !e.isGlass) return i;
  const o = e.filesToOpenOrCreate?.[0]?.fileUri;
  if (o) {
    const l = s(st.revive(o));
    if (l !== void 0) return r(l), i;
  }
  if (e.glassWorkspaceRole === "rootWorkspace") return i;
  const a = t.getWorkspace().id;
  for (const l of n.getMaterializedWorkspaceIdentifiers()) {
    if (l.id !== a) continue;
    const c = l.uri;
    if (c === void 0) continue;
    const u = s(st.revive(c));
    u !== void 0 && r(u);
  }
  return i;
}
L2i(), Ss(), pf(), Jy(), uat(), s_(), tgs(), Yze(), DV(), rp(), ybe(), jp(), E(), kt();
var R8c = Qn("workbenchMcpOAuthStoreService");
aIt(), aSl(), Gpe(), Nze(), Rs(), ble(), x2(), yR(), E(), Ve(), Un(), kt(), Mu(), Rs();
var R_b = gl("backendEffectiveUserPluginsService");
function P_b(t) {
  return t.toJson({
    emitDefaultValues: !0
  });
}
var Mzi = class extends at {
  constructor(t) {
    super(), this.cursorAuthenticationService = t, this._inFlight = new Map();
    const e = () => this.invalidateCache();
    this.cursorAuthenticationService.addLoginChangedListener(e), this._register(On(() => this.cursorAuthenticationService.removeLoginChangedListener(e))), this._register(this.cursorAuthenticationService.onDidChangeActiveTeamId(e)), this._register(this.cursorAuthenticationService.onDidChangeTeamIds(e));
  }
  invalidateCache() {
    this._replicaCache = void 0, this._inFlight.clear();
  }
  async getEffectiveUserPlugins(t) {
    if (!this.cursorAuthenticationService.isAuthenticated()) return P_b(new Lza({}));
    if (t) {
      const i = this._replicaCache;
      if (i && i.expiresAt > Date.now()) return i.value;
    } else this._replicaCache = void 0;
    const e = this._inFlight.get(t);
    if (e) return e;
    const n = (async () => {
      const i = await this.cursorAuthenticationService.dashboardClient();
      return P_b(await i.getEffectiveUserPlugins(new Dza({
        useReplica: t
      })));
    })().then(i => (t && this._inFlight.get(t) === n && (this._replicaCache = {
      value: i,
      expiresAt: Date.now() + Mzi.CACHE_TTL_MS
    }), i)).finally(() => {
      this._inFlight.get(t) === n && this._inFlight.delete(t);
    });
    return this._inFlight.set(t, n), n;
  }
};
Mzi.CACHE_TTL_MS = 3e3, Mzi = Ae([F(0, ts)], Mzi), Cn(R_b, Mzi, 1, 1), xw(), Mle(), ao(), bs(), Wde(), kTt(), xKt(), If(), E();
var vCE = class {
  constructor() {
    this._sessionIdsByComposerId = new Map();
  }
  add(t, e) {
    const n = this._sessionIdsByComposerId.get(t);
    n === void 0 ? this._sessionIdsByComposerId.set(t, [e]) : n.includes(e) || n.push(e);
  }
  remove(t, e) {
    const n = this._sessionIdsByComposerId.get(t);
    if (n === void 0) return;
    const i = n.indexOf(e);
    i !== -1 && n.splice(i, 1), n.length === 0 && this._sessionIdsByComposerId.delete(t);
  }
  resolve(t) {
    const e = this._sessionIdsByComposerId.get(t);
    return e?.[e.length - 1];
  }
};
E();
var _CE = "anysphere.cursor-mcp";
function tsn(t) {
  if (t !== _CE) throw new Error("cursor.mcpSharedOAuth is restricted to the Cursor MCP extension");
}
E();
var M_b = 8 * 1024 * 1024;
function oKs(t, e = M_b) {
  if (typeof t != "string" || t.length <= e) return t;
  let n = e;
  const i = t.charCodeAt(n - 1);
  return i >= 55296 && i <= 56319 && n--, `${t.slice(0, n)}\u2026[truncated ${t.length - n} chars]`;
}
function bCE(t, e = M_b) {
  if (t && typeof t == "object" && ("content" in t || "structuredContent" in t)) {
    const n = t,
      i = n.structuredContent && typeof n.structuredContent == "object" ? n.structuredContent : void 0;
    return {
      content: Array.isArray(n.content) ? n.content.map(r => {
        if (typeof r == "object" && r !== null) {
          const s = r;
          if (s.type === "text" && s.text !== void 0) return {
            type: "text",
            text: oKs(s.text, e)
          };
          if (s.type === "image" && s.data !== void 0) return {
            type: "image",
            data: s.data,
            mimeType: s.mimeType
          };
        }
        return {
          type: "text",
          text: oKs(JSON.stringify(r), e)
        };
      }) : [{
        type: "text",
        text: oKs(JSON.stringify(n.content), e)
      }],
      structuredContent: i,
      isError: n.isError ?? !1
    };
  }
  return {
    content: [{
      type: "text",
      text: oKs(JSON.stringify(t), e)
    }],
    isError: !1
  };
}
E(), Ve(), ds(), kt(), Un(), Xi(), rp(), Yze(), DV(), yX(), E();
var Dzi = "cursor-ide-browser",
  yCE = 15e3,
  SCE = 3e3,
  kCE = 5 * 6e4;
function wCE(t) {
  if (!t.snapshotPushEnabled || t.hasPendingTimer) return !1;
  const e = t.cooldownMs ?? kCE;
  return t.nowMs - t.lastRunMs >= e;
}
var D_b = "cursor.browserAutomation.requestSnapshotBackfill",
  N_b = Qn("browserSnapshotWatchdogService"),
  P8c = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this._mcpService = t, this._commandService = n, this._workbenchCommandRegistry = i, this._metricsService = r, this._logService = s, this._lastRunMs = 0, this._register(On(() => this._clearTimers())), this._register(e.onDidChangeProviders(() => {
        this._schedule("provider_change");
      })), this._schedule("startup");
    }
    ensureWatchdog() {}
    _clearTimers() {
      this._watchdogTimer && (clearTimeout(this._watchdogTimer), this._watchdogTimer = void 0), this._recoveryTimer && (clearTimeout(this._recoveryTimer), this._recoveryTimer = void 0);
    }
    _schedule(t) {
      const e = Date.now();
      wCE({
        snapshotPushEnabled: !0,
        hasPendingTimer: this._watchdogTimer !== void 0,
        nowMs: e,
        lastRunMs: this._lastRunMs
      }) && (this._startedAtMs = e, this._watchdogTimer = setTimeout(() => {
        this._run(t);
      }, yCE));
    }
    _hasEnabledBrowserSnapshotServer() {
      const t = this._mcpService.allServers().find(e => e.identifier === Dzi);
      return t ? this._mcpService.isServerEnabled(t) : !1;
    }
    _emitMetric(t, e, n) {
      try {
        this._metricsService.increment({
          stat: t,
          value: e,
          tags: {
            mcp_version: "snapshots",
            server_identifier: Dzi,
            ...(n ?? {})
          }
        });
      } catch (i) {
        this._logService.debug(`[BrowserSnapshotWatchdog] Failed to emit browser watchdog metric ${t}: ${i instanceof Error ? i.message : String(i)}`);
      }
    }
    _emitDistribution(t, e, n) {
      try {
        this._metricsService.distribution({
          stat: t,
          value: e,
          tags: {
            mcp_version: "snapshots",
            server_identifier: Dzi,
            ...(n ?? {})
          }
        });
      } catch (i) {
        this._logService.debug(`[BrowserSnapshotWatchdog] Failed to emit browser watchdog distribution ${t}: ${i instanceof Error ? i.message : String(i)}`);
      }
    }
    _scheduleRecoveryCheck(t) {
      this._recoveryTimer && clearTimeout(this._recoveryTimer), this._recoveryTimer = setTimeout(() => {
        this._recoveryTimer = void 0, this._mcpService.getResolvedMcpSnapshot(Dzi) && this._emitMetric("mcp.snapshot.watchdog_recovered_count", 1, {
          trigger: t
        });
      }, SCE);
    }
    async _run(t) {
      if (this._watchdogTimer = void 0, !this._hasEnabledBrowserSnapshotServer()) return;
      if (this._lastRunMs = Date.now(), this._mcpService.getResolvedMcpSnapshot(Dzi)) {
        this._startedAtMs !== void 0 && this._emitDistribution("mcp.snapshot.time_to_first_snapshot_ms", Date.now() - this._startedAtMs, {
          trigger: t
        });
        return;
      }
      if (!this._workbenchCommandRegistry.getCommand(D_b)) {
        this._logService.debug("[BrowserSnapshotWatchdog] Browser snapshot backfill command is unavailable; skipping watchdog recovery trigger");
        return;
      }
      this._emitMetric("mcp.snapshot.watchdog_triggered_count", 1, {
        trigger: t
      });
      try {
        if (await this._commandService.executeCommand(D_b), this._store.isDisposed) return;
        this._scheduleRecoveryCheck(t);
      } catch (n) {
        this._logService.warn(`[BrowserSnapshotWatchdog] Failed to trigger browser snapshot backfill command: ${n instanceof Error ? n.message : String(n)}`);
      }
    }
  };
P8c = Ae([F(0, Iw), F(1, U4e), F(2, sr), F(3, yV), F(4, Mh), F(5, Ni)], P8c), Cn(N_b, P8c, 1), cV(), E(), kt();
var WjR = Qn("extHostEventLoopMonitor"),
  CCE = 20 * 6e4;
sh(), oN(), hle(), E(), kt();
var L_b = Qn("IShadowWorkspaceServerService");
E(), Ve(), Ri(), Sn(), Un(), kt(), ao();
var O_b = Qn("IShadowWorkspaceService"),
  M8c = class extends at {
    constructor(t) {
      super(), this.workbenchEnvironmentService = t;
    }
    getSocketPathForWorkspaceId(t) {
      if (La) return `\\\\.\\pipe\\ipc-cursor-sw-${t}-sock`;
      let e = st.joinPath(this.workbenchEnvironmentService.cacheHome, `sw${t}.sock`);
      if (e.fsPath.length > 103) {
        const n = e.fsPath.length - 103;
        if (t.length - n < 7) throw new Error("Failed to create socket path! Cache home directory is too long.");
        const i = t.substring(n);
        e = st.joinPath(this.workbenchEnvironmentService.cacheHome, `sw${i}.sock`);
      }
      return e.fsPath;
    }
    getServerSocketPath() {
      if (this.workbenchEnvironmentService.shadowWindowForWorkspaceId) return this.getSocketPathForWorkspaceId(this.workbenchEnvironmentService.shadowWindowForWorkspaceId);
    }
  };
M8c = Ae([F(0, cs)], M8c), Cn(O_b, M8c, 1), E(), sp();
function F_b(t) {
  let e;
  if (t !== null && typeof t == "object") {
    const n = t,
      i = typeof n.message == "string" ? n.message : void 0,
      r = typeof n.rawMessage == "string" ? n.rawMessage : i;
    e = {
      name: typeof n.name == "string" ? n.name : void 0,
      message: i,
      rawMessage: r,
      code: n.code,
      metadata: n.metadata,
      details: n.details,
      cause: n.cause,
      stack: typeof n.stack == "string" ? n.stack : void 0
    };
  } else {
    const n = String(t);
    e = {
      message: n,
      rawMessage: n
    };
  }
  return Kai(e);
}
E(), E(), E(), I$(), hr(), E(), hr(), Ctt(), jsi(), Zse(), qu(), nFd(), E(), hr();