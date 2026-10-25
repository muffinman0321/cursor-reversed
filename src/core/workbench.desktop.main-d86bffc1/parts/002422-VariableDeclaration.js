var S4b = {
    type: "object",
    additionalProperties: !1,
    properties: {
      id: {
        type: "string",
        description: k(12237, null)
      },
      label: {
        type: "string",
        description: k(12238, null)
      }
    }
  },
  k4b = Iw.registerExtensionPoint({
    extensionPoint: "authentication",
    jsonSchema: {
      description: k(12239, null),
      type: "array",
      items: S4b
    },
    activationEventsGenerator: (e, t) => {
      for (const n of e) n.id && t.push(`onAuthenticationRequest:${n.id}`);
    }
  }),
  dJo = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this._extensionService = e, this._environmentService = n, this._logService = i, this._experimentService = r, this._structuredLogService = s, this._onDidRegisterAuthenticationProvider = this._register(new be()), this.onDidRegisterAuthenticationProvider = this._onDidRegisterAuthenticationProvider.event, this._onDidUnregisterAuthenticationProvider = this._register(new be()), this.onDidUnregisterAuthenticationProvider = this._onDidUnregisterAuthenticationProvider.event, this._onDidChangeSessions = this._register(new be()), this.onDidChangeSessions = this._onDidChangeSessions.event, this._onDidChangeDeclaredProviders = this._register(new be()), this.onDidChangeDeclaredProviders = this._onDidChangeDeclaredProviders.event, this._authenticationProviders = new Map(), this._authenticationProviderDisposables = this._register(new fo()), this._declaredProviders = [], this._register(t.onDidChangeExtensionSessionAccess(o => {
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
      if (this._environmentService.options?.authenticationProviders?.length) for (const e of this._environmentService.options.authenticationProviders) this.registerDeclaredAuthenticationProvider(e), this.registerAuthenticationProvider(e.id, e);
    }
    _registerAuthenticationExtentionPointHandler() {
      this._register(k4b.setHandler((e, {
        added: t,
        removed: n
      }) => {
        this._logService.debug(`Found authentication providers. added: ${t.length}, removed: ${n.length}`), t.forEach(r => {
          for (const s of r.value) {
            if (S5(s.id)) {
              r.collector.error(k(12240, null));
              continue;
            }
            if (S5(s.label)) {
              r.collector.error(k(12241, null));
              continue;
            }
            this.declaredProviders.some(o => o.id === s.id) ? r.collector.error(k(12242, null, s.id)) : (this.registerDeclaredAuthenticationProvider(s), this._logService.debug(`Declared authentication provider: ${s.id}`));
          }
        }), n.flatMap(r => r.value).forEach(r => {
          const s = this.declaredProviders.find(o => o.id === r.id);
          s && (this.unregisterDeclaredAuthenticationProvider(s.id), this._logService.debug(`Undeclared authentication provider: ${s.id}`));
        });
      }));
    }
    registerDeclaredAuthenticationProvider(e) {
      if (S5(e.id)) throw new Error(k(12243, null));
      if (S5(e.label)) throw new Error(k(12244, null));
      if (this.declaredProviders.some(t => t.id === e.id)) throw new Error(k(12245, null, e.id));
      this._declaredProviders.push(e), this._onDidChangeDeclaredProviders.fire();
    }
    unregisterDeclaredAuthenticationProvider(e) {
      const t = this.declaredProviders.findIndex(n => n.id === e);
      t > -1 && this.declaredProviders.splice(t, 1), this._onDidChangeDeclaredProviders.fire();
    }
    isAuthenticationProviderRegistered(e) {
      return this._authenticationProviders.has(e);
    }
    registerAuthenticationProvider(e, t) {
      this._structuredLogService.debug("github_auth", "Provider registered", {
        providerId: e,
        label: t.label
      }), this._authenticationProviders.set(e, t);
      const n = new We();
      n.add(t.onDidChangeSessions(i => this._onDidChangeSessions.fire({
        providerId: e,
        label: t.label,
        event: i
      }))), o$(t) && n.add(t), this._authenticationProviderDisposables.set(e, n), this._onDidRegisterAuthenticationProvider.fire({
        id: e,
        label: t.label
      });
    }
    unregisterAuthenticationProvider(e) {
      const t = this._authenticationProviders.get(e);
      t && (this._structuredLogService.debug("github_auth", "Provider unregistered", {
        providerId: e,
        label: t.label
      }), this._authenticationProviders.delete(e), this._onDidUnregisterAuthenticationProvider.fire({
        id: e,
        label: t.label
      })), this._authenticationProviderDisposables.deleteAndDispose(e);
    }
    getProviderIds() {
      const e = [];
      return this._authenticationProviders.forEach(t => {
        e.push(t.id);
      }), e;
    }
    getProvider(e) {
      if (this._authenticationProviders.has(e)) return this._authenticationProviders.get(e);
      throw new Error(`No authentication provider '${e}' is currently registered.`);
    }
    async getAccounts(e) {
      const t = await this.getSessions(e),
        n = new Array(),
        i = new Set();
      for (const r of t) i.has(r.account.label) || (i.add(r.account.label), n.push(r.account));
      return n;
    }
    async getSessions(e, t, n, i = !1) {
      if (e === "github" || e === "cursor-github") {
        const s = [];
        try {
          const a = this._authenticationProviders.get("github") || (await this.tryActivateProvider("github", i).catch(() => {}));
          if (a) {
            const c = await a.getSessions(t, {
              account: n
            });
            s.push(...c);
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
            const c = await a.getSessions(t, {
              account: n
            });
            s.push(...c);
          }
        } catch (o) {
          this._structuredLogService.warn("github_auth", "getSessions: error from cursor-github provider", {
            providerId: "cursor-github",
            error: o instanceof Error ? o.message : String(o)
          });
        }
        return s;
      }
      const r = this._authenticationProviders.get(e) || (await this.tryActivateProvider(e, i));
      if (r) return await r.getSessions(t, {
        account: n
      });
      throw new Error(`No authentication provider '${e}' is currently registered.`);
    }
    async createSession(e, t, n) {
      let i = e;
      const r = this._experimentService.checkFeatureGate("use_cursor_github_app_id", {
        disableExposureLog: !1
      });
      e === "github" && r && (i = "cursor-github");
      const s = i !== e;
      this._structuredLogService.debug("github_auth", "createSession: starting", {
        requestedProviderId: e,
        effectiveProviderId: i,
        wasRedirected: s,
        useCursorGithubAppFlag: r,
        scopes: t
      });
      try {
        const o = this._authenticationProviders.get(i) || (await this.tryActivateProvider(i, !!n?.activateImmediate));
        if (o) {
          const a = await o.createSession(t, {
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
    async removeSession(e, t) {
      this._structuredLogService.debug("github_auth", "removeSession: starting", {
        providerId: e,
        hasSessionId: !!t
      });
      const n = this._authenticationProviders.get(e);
      if (n) await n.removeSession(t), this._structuredLogService.debug("github_auth", "removeSession: completed", {
        providerId: e
      });else throw this._structuredLogService.error("github_auth", "removeSession: provider not registered", void 0, {
        providerId: e
      }), new Error(`No authentication provider '${e}' is currently registered.`);
    }
    async triggerGitHubConnectionPrompt(e = "GitHub") {
      const t = "github";
      try {
        const n = this._authenticationProviders.get(t) || (await this.tryActivateProvider(t, !0));
        return n ? !!(await n.createSession(["repo"], {})) : (this._logService.warn(`GitHub authentication provider '${t}' is not available`), !1);
      } catch (n) {
        return this._logService.error("Failed to trigger GitHub connection prompt:", n), !1;
      }
    }
    async tryActivateProvider(e, t) {
      const n = new We();
      try {
        const i = this._extensionService.activateByEvent(b9p(e), t ? 1 : 0);
        let r = this._authenticationProviders.get(e);
        if (r) return r;
        const s = It.toPromise(It.filter(this.onDidRegisterAuthenticationProvider, a => a.id === e, n), n);
        if (await Promise.race([i, s]), r = this._authenticationProviders.get(e), r) return r;
        const o = await op(s, 5e3);
        if (r = this._authenticationProviders.get(e), r) return r;
        throw o ? new Error(`No authentication provider '${e}' is currently registered.`) : new Error(`Timed out waiting for authentication provider '${e}' to register.`);
      } finally {
        n.dispose();
      }
    }
  };
dJo = re([C(0, Ua), C(1, kJt), C(2, fH), C(3, Gn), C(4, zr), C(5, Yh)], dJo), un(Cz, dJo, 1), Ye(class extends vt {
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
  run(t, ...n) {
    this.runAsync(t, ...n);
  }
  async runAsync(t, ...n) {
    const i = t.get(Cz),
      s = i.getProviderIds().map(async a => {
        try {
          const c = await i.getSessions(a),
            l = {};
          return c.forEach(u => {
            l[u.account.label] ? l[u.account.label].push(u) : l[u.account.label] = [u];
          }), {
            providerId: a,
            sessions: l
          };
        } catch {
          return {
            providerId: a
          };
        }
      }),
      o = await Promise.all(s);
    for (const a of o) if (a.sessions) {
      for (const c of Object.keys(a.sessions)) if (a.providerId === "github" || a.providerId === "cursor-github") for (const l of a.sessions[c]) i.removeSession(a.providerId, l.id);
    }
  }
}), Qt(), lo(), ii(), Xn();
var w4b = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this._proxy = e, this.id = t, this.label = n, this.supportsMultipleAccounts = i, this.notificationService = r, this.onDidChangeSessions = s.event;
    }
    async getSessions(e, t) {
      return this._proxy.$getSessions(this.id, e, t);
    }
    createSession(e, t) {
      return this._proxy.$createSession(this.id, e, t);
    }
    async removeSession(e) {
      await this._proxy.$removeSession(this.id, e), this.notificationService.info(k(2719, null));
    }
  },
  y9p = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      super(), this.authenticationService = t, this.authenticationExtensionsService = n, this.authenticationAccessService = i, this.authenticationUsageService = r, this.dialogService = s, this.notificationService = o, this.extensionService = a, this.productService = c, this.configurationService = l, this.openerService = u, this.logService = h, this._registrations = this._register(new fo()), this._proxy = e.getProxy(og.ExtHostAuthentication), this._register(this.authenticationService.onDidChangeSessions(p => {
        this._proxy.$onDidChangeAuthenticationSessions(p.providerId, p.label);
      })), this._register(this.authenticationExtensionsService.onDidChangeAccountPreference(p => {
        const g = this.authenticationService.getProvider(p.providerId);
        this._proxy.$onDidChangeAuthenticationSessions(g.id, g.label, p.extensionIds);
      }));
    }
    async $registerAuthenticationProvider(e, t, n) {
      this.authenticationService.declaredProviders.find(s => s.id === e) || this.logService.warn(`Authentication provider ${e} was not declared in the Extension Manifest.`);
      const i = new be();
      this._registrations.set(e, i);
      const r = new w4b(this._proxy, e, t, n, this.notificationService, i);
      this.authenticationService.registerAuthenticationProvider(e, r);
    }
    $unregisterAuthenticationProvider(e) {
      this._registrations.deleteAndDispose(e), this.authenticationService.unregisterAuthenticationProvider(e);
    }
    async $ensureProvider(e) {
      if (!this.authenticationService.isAuthenticationProviderRegistered(e)) return await this.extensionService.activateByEvent(b9p(e), 1);
    }
    $sendDidChangeSessions(e, t) {
      const n = this._registrations.get(e);
      n instanceof be && n.fire(t);
    }
    $removeSession(e, t) {
      return this.authenticationService.removeSession(e, t);
    }
    async cursorLoginPrompt(e) {
      const t = `In order to provide better results, Cursor wants to sign in with ${e}.`;
      let n;
      (r => {
        r[r.Allow = 0] = "Allow", r[r.DontAskAgain = 1] = "DontAskAgain", r[r.Cancel = 2] = "Cancel";
      })(n || (n = {}));
      const i = await this.dialogService.prompt({
        type: Ws.Info,
        message: t,
        buttons: [{
          label: k(2720, null),
          run: () => 0
        }, {
          label: k(2721, null),
          run: () => 1
        }, {
          label: k(2722, null),
          run: () => 2
        }]
      });
      return i.result === 1 && (await this.configurationService.updateValue("cursor-retrieval.canAttemptGithubLogin", !1)), i.result === 0;
    }
    async loginPrompt(e, t, n, i) {
      let r;
      e.id.startsWith(dBo) ? r = k(2723, null, t, e.label) : r = k(n ? 2724 : 2725, null, t, e.label);
      const s = [{
        label: k(2726, null),
        run() {
          return !0;
        }
      }];
      i?.learnMore && s.push({
        label: k(2727, null),
        run: async () => {
          const a = this.loginPrompt(e, t, n, i);
          return await this.openerService.open(Ae.revive(i.learnMore), {
            allowCommands: !0
          }), await a;
        }
      });
      const {
        result: o
      } = await this.dialogService.prompt({
        type: Ws.Info,
        message: r,
        buttons: s,
        detail: i?.detail,
        cancelButton: !0
      });
      return o ?? !1;
    }
    async continueWithIncorrectAccountPrompt(e, t) {
      const n = await this.dialogService.prompt({
        message: k(2728, null),
        detail: k(2729, null, e, t),
        type: Ws.Warning,
        cancelButton: !0,
        buttons: [{
          label: k(2730, null, e),
          run: () => e
        }, {
          label: k(2731, null, t),
          run: () => t
        }]
      });
      if (!n.result) throw new Ml();
      return n.result === e;
    }
    async doGetSession(e, t, n, i, r) {
      const s = await this.authenticationService.getSessions(e, t, r.account, !0),
        o = this.authenticationService.getProvider(e);
      if (r.forceNewSession && r.createIfNone) throw new Error("Invalid combination of options. Please remove one of the following: forceNewSession, createIfNone");
      if (r.forceNewSession && r.silent) throw new Error("Invalid combination of options. Please remove one of the following: forceNewSession, silent");
      if (r.createIfNone && r.silent) throw new Error("Invalid combination of options. Please remove one of the following: createIfNone, silent");
      r.clearSessionPreference && this._removeAccountPreference(n, e, t);
      const a = r.account ? s[0] : this._getAccountPreference(n, e, t, s);
      if (!r.forceNewSession && s.length) {
        if (a && this.authenticationAccessService.isAccessAllowed(e, a.account.label, n)) return a;
        if (!o.supportsMultipleAccounts && this.authenticationAccessService.isAccessAllowed(e, s[0].account.label, n)) return s[0];
      }
      if (r.createIfNone || r.forceNewSession) {
        let c;
        typeof r.forceNewSession == "object" ? c = r.forceNewSession : typeof r.createIfNone == "object" && (c = r.createIfNone);
        const l = !!(r.forceNewSession && s.length);
        let u;
        if (this.productService.cursorTrustedExtensionAuthAccess?.includes(n) ? u = await this.cursorLoginPrompt(o.label) : u = await this.loginPrompt(o, i, l, c), !u) throw new Error("User did not consent to login.");
        let h;
        if (s?.length && !r.forceNewSession) h = o.supportsMultipleAccounts && !r.account ? await this.authenticationExtensionsService.selectSession(e, n, i, t, s) : s[0];else {
          const p = r.account ?? a?.account;
          do h = await this.authenticationService.createSession(e, t, {
            activateImmediate: !0,
            account: p
          }); while (p && p.label !== h.account.label && !(await this.continueWithIncorrectAccountPrompt(h.account.label, p.label)));
        }
        return this.authenticationAccessService.updateAllowedExtensions(e, h.account.label, [{
          id: n,
          name: i,
          allowed: !0
        }]), this._updateAccountPreference(n, e, h), h;
      }
      if (!a && !this.authenticationExtensionsService.getAccountPreference(n, e)) {
        const c = s.find(l => this.authenticationAccessService.isAccessAllowed(e, l.account.label, n));
        if (c) return c;
      }
      r.silent || (s.length ? this.authenticationExtensionsService.requestSessionAccess(e, n, i, t, s) : await this.authenticationExtensionsService.requestNewSession(e, t, n, i));
    }
    async $getSession(e, t, n, i, r) {
      const s = await this.doGetSession(e, t, n, i, r);
      return s && this.authenticationUsageService.addAccountUsage(e, s.account.label, t, n, i), s;
    }
    async $getAccounts(e) {
      return await this.authenticationService.getAccounts(e);
    }
    _getAccountPreference(e, t, n, i) {
      if (i.length === 0) return;
      const r = this.authenticationExtensionsService.getAccountPreference(e, t);
      if (r) return i.find(a => a.account.label === r);
      const s = this.authenticationExtensionsService.getSessionPreference(t, e, n);
      if (s) {
        const o = i.find(a => a.id === s);
        if (o) return this.authenticationExtensionsService.updateAccountPreference(e, t, o.account), o;
      }
    }
    _updateAccountPreference(e, t, n) {
      this.authenticationExtensionsService.updateAccountPreference(e, t, n.account), this.authenticationExtensionsService.updateSessionPreference(t, e, n);
    }
    _removeAccountPreference(e, t, n) {
      this.authenticationExtensionsService.removeAccountPreference(e, t), this.authenticationExtensionsService.removeSessionPreference(t, e, n);
    }
  };
y9p = re([Wg(zp.MainThreadAuthentication), C(1, Cz), C(2, Kar), C(3, kJt), C(4, Eot), C(5, Mc), C(6, pi), C(7, Ua), C(8, Ko), C(9, qt), C(10, zs), C(11, Gn)], y9p), I(), _Z(), Np(), uZ(), fm(), Eq(), $u(), $I(), I(), UGt(), yi();
var S9p = {
  typeName: "aiserver.v1.ShadowWorkspaceService",
  methods: {
    getLintsForChange: {
      name: "GetLintsForChange",
      I: mVu,
      O: BGt,
      kind: se.Unary
    },
    shadowHealthCheck: {
      name: "ShadowHealthCheck",
      I: hVu,
      O: ito,
      kind: se.Unary
    },
    swSyncIndex: {
      name: "SwSyncIndex",
      I: pVu,
      O: rto,
      kind: se.Unary
    },
    swProvideTemporaryAccessToken: {
      name: "SwProvideTemporaryAccessToken",
      I: dVu,
      O: nto,
      kind: se.Unary
    },
    swCompileRepoIncludeExcludePatterns: {
      name: "SwCompileRepoIncludeExcludePatterns",
      I: tto,
      O: KGi,
      kind: se.Unary
    },
    swCallClientSideV2Tool: {
      name: "SwCallClientSideV2Tool",
      I: uVu,
      O: zGi,
      kind: se.Unary
    },
    swGetExplicitContext: {
      name: "SwGetExplicitContext",
      I: oVu,
      O: Zeo,
      kind: se.Unary
    },
    swWriteTextFileWithLints: {
      name: "SwWriteTextFileWithLints",
      I: sVu,
      O: Xeo,
      kind: se.Unary
    },
    swGetEnvironmentInfo: {
      name: "SwGetEnvironmentInfo",
      I: aVu,
      O: Qeo,
      kind: se.Unary
    },
    swGetLinterErrors: {
      name: "SwGetLinterErrors",
      I: cVu,
      O: Jeo,
      kind: se.Unary
    },
    swGetMcpTools: {
      name: "SwGetMcpTools",
      I: lVu,
      O: eto,
      kind: se.Unary
    },
    swTrackModel: {
      name: "SwTrackModel",
      I: iVu,
      O: Keo,
      kind: se.Unary
    },
    swCallDiagnosticsExecutor: {
      name: "SwCallDiagnosticsExecutor",
      I: rVu,
      O: Yeo,
      kind: se.Unary
    }
  }
};
I(), rzt(), yi();
var C4b = {
    typeName: "aiserver.v1.MetricsService",
    methods: {
      reportIncrement: {
        name: "ReportIncrement",
        I: J5n,
        O: e9n,
        kind: se.Unary
      },
      reportDecrement: {
        name: "ReportDecrement",
        I: J5n,
        O: e9n,
        kind: se.Unary
      },
      reportDistribution: {
        name: "ReportDistribution",
        I: J5n,
        O: e9n,
        kind: se.Unary
      },
      reportGauge: {
        name: "ReportGauge",
        I: J5n,
        O: e9n,
        kind: se.Unary
      }
    }
  },
  k9p = {
    typeName: "aiserver.v1.PerformanceEventService",
    methods: {
      submitPerformanceEvents: {
        name: "SubmitPerformanceEvents",
        I: ZEo,
        O: gEh,
        kind: se.Unary
      }
    }
  },
  w9p = {
    typeName: "aiserver.v1.ProfilingService",
    methods: {
      submitProfile: {
        name: "SubmitProfile",
        I: tIo,
        O: fEh,
        kind: se.Unary
      }
    }
  },
  C9p = {
    typeName: "aiserver.v1.WebProfilingService",
    methods: {
      submitInteractionWindow: {
        name: "SubmitInteractionWindow",
        I: nIo,
        O: vEh,
        kind: se.Unary
      }
    }
  },
  Y_r = {
    typeName: "aiserver.v1.TraceService",
    methods: {
      submitSpans: {
        name: "SubmitSpans",
        I: t9n,
        O: SEh,
        kind: se.Unary
      }
    }
  },
  T4b = {
    typeName: "aiserver.v1.ToolCallEventService",
    methods: {
      submitToolCallEvents: {
        name: "SubmitToolCallEvents",
        I: kEh,
        O: wEh,
        kind: se.Unary
      }
    }
  },
  E4b = {
    typeName: "aiserver.v1.ChatRequestEventService",
    methods: {
      submitChatRequestEvents: {
        name: "SubmitChatRequestEvents",
        I: TEh,
        O: EEh,
        kind: se.Unary
      }
    }
  };
Su(), S2(), ro(), Ov(), gn(), Fo(), Lr(), xo(), ii(), Ct(), aye(), we(), Yfe(), Qt(), eo(), ut(), I(), nt();
var hJo = vn("abuseService");
_6e(), wi(), hm(), Sn(), yZ(), Tbe(), Wi(), Xn(), Na(), sd(), Vn(), em(), ap(), Lk(), fv(), cgt(), I(), Sc(), nt();
var Vae = vn("tracingService"),
  h_C = [Nal, ...Oal];
I(), OW();
var gxt = "update.releaseTrack",
  fxt = "update.releaseTrackOverride",
  I4b = ["stable", "prerelease", "dev", "dogfood", "candidate"];
function vxt(e) {
  for (const t of I4b) if (e === t) return !0;
  return !1;
}
function x4b(e) {
  const t = e.getValue(gxt);
  return vxt(t) ? t : "stable";
}
function pJo(e = sw) {
  return e.honorManagedReleaseTrackOverride === !0;
}
function A4b(e, t = sw) {
  if (!pJo(t)) return;
  const n = e.getValue(fxt);
  return vxt(n) ? n : void 0;
}
function X_r(e, t = sw) {
  return A4b(e, t) ?? x4b(e);
}
function R4b(e) {
  switch (e) {
    case "stable":
      return "Default";
    case "prerelease":
      return "Early Access";
    case "dev":
      return "Nightly";
    case "dogfood":
      return "Dogfood";
    case "candidate":
      return "Candidate";
    default:
      return e;
  }
}
voe(), di(), Yw(), OTe(), O0(), I(), ti(), xo(), ro(), Ct(), we(), sd(), xae(), fT();
var pWe = "cursor/migrateEditorMode.forceUnified",
  T9p = new WeakMap(),
  mJo = !1,
  E9p = new be(),
  _xt = E9p.event;
function pOe(e) {
  return e.isGlass ? "glass" : mSe(e.storageService) ? "unifiedAgent" : "editor";
}
function mSe(e) {
  return e.getBoolean(pWe, -1, !1) ? !0 : ph(e, "unifiedAppLayout") === N3.Agent;
}
function M4b(e) {
  return !0;
}
function Z_r(e) {
  const t = T9p.get(e);
  if (t !== void 0) return t;
  const n = e.checkFeatureGate("default_on_chat_editors", {
    disableExposureLog: !1
  });
  return T9p.set(e, n), n;
}
function I9p() {
  return mJo;
}
function D4b(e) {
  mJo !== e && (mJo = e, E9p.fire(e));
}
function gJo(e) {
  return e.startsWith(cue);
}
function x9p(e) {
  return e.getViewContainersByLocation(2);
}
function aI(e, t) {
  return mSe(e) ? ph(e, "chatEditorGroupEnabled", Z_r(t)) && !I9p() : !1;
}
function A9p(e) {
  const t = x9p(e);
  if (t.some(s => !!s.extensionId && !gJo(s.id) && e.getViewContainerModel(s).activeViewDescriptors.length > 0)) return "extension";
  if (t.some(s => !gJo(s.id) && e.getViewContainerModel(s).activeViewDescriptors.some(o => o.id === O1))) return "terminal";
  if (t.some(s => !gJo(s.id) && e.getViewContainerModel(s).activeViewDescriptors.length > 0)) return "other";
}
function R9p(e) {
  return A9p(e) !== void 0;
}
function M9p(e, t) {
  const n = new We(),
    i = n.add(new fo()),
    r = () => {
      const o = x9p(e),
        a = new Set(o.map(c => c.id));
      for (const c of i.keys()) a.has(c) || i.deleteAndDispose(c);
      for (const c of o) {
        if (i.has(c.id)) continue;
        const l = new We(),
          u = e.getViewContainerModel(c);
        l.add(u.onDidChangeAllViewDescriptors(() => t())), l.add(u.onDidChangeActiveViewDescriptors(() => t())), i.set(c.id, l);
      }
    },
    s = () => {
      r(), t();
    };
  return n.add(e.onDidChangeContainerLocation(s)), n.add(e.onDidChangeViewContainers(s)), r(), n;
}
function fJo(e) {
  return ph(e, "autoHideEditorWhenEmpty");
}
function P4b(e, t) {
  const n = Rh(e, "unifiedAppLayout");
  Rn(() => n.dispose());
  const [i] = iZt(n),
    r = Rh(e, "chatEditorGroupEnabled", Z_r(t));
  Rn(() => r.dispose());
  const [s] = iZt(r),
    [o, a] = $t(I9p()),
    c = _xt(l => {
      a(l);
    });
  return Rn(() => c.dispose()), He(() => i() === N3.Agent && s() && !o());
}
function L4b(e) {
  const {
    layoutService: t,
    storageService: n
  } = e;
  return fJo(n) && !t.isVisible("workbench.parts.editor", rn) && !t.isVisible("workbench.parts.panel", rn);
}
function D9p(e) {
  const {
      layoutService: t,
      storageService: n,
      experimentService: i
    } = e,
    r = t.isVisible("workbench.parts.editor", rn),
    s = t.isVisible("workbench.parts.panel"),
    o = t.isVisible("workbench.parts.auxiliarybar");
  return r || s || o ? null : aI(n, i) ? "auxiliaryBar" : "editor";
}
DA(), XYt(), I(), nt();
var Q_r = vn("traceSpanService");
bye(), FFo(), F6n(), I(), Ct(), we(), Nhe(), Qt(), Mn(), nt(), Xn(), em(), Bte();
var JWn = "private_worker.start.outcome",
  N4b = "private_worker.restart.provider_error",
  P9p = Zu("privateWorkerRestartService"),
  vJo = class extends Ee {
    constructor(e, t, n) {
      super(), this._logService = e, this._structuredLogService = n, this._provider = new S8(), this._onDidRegisterProvider = this._register(new be()), this.onDidRegisterProvider = this._onDidRegisterProvider.event, this._register(t.register("restartOfflineWorkers", i => this.restartOfflineWorkers(i))), this._register(t.register("startWorkerForFolder", i => this.startWorkerForFolder(Ae.file(i)))), this._register(t.register("listRecordedWorkers", () => this.listRecordedWorkers()));
    }
    registerProvider(e) {
      const t = this._provider.set(e);
      return this._onDidRegisterProvider.fire(), t;
    }
    hasProvider() {
      return this._provider.getState().state === "fulfilled";
    }
    restartOfflineWorkers(e) {
      return this._callProvider("restartOfflineWorkers", async t => {
        const n = Date.now();
        try {
          return await t.restartOfflineWorkers(e);
        } catch (i) {
          throw this._structuredLogService.error("cloud_agents", N4b, void 0, {
            errorName: i instanceof Error ? i.name : typeof i,
            workerCount: e.length,
            durationMs: Date.now() - n
          }), i;
        }
      });
    }
    async startWorkerForFolder(e) {
      const t = Date.now();
      if (!this.hasProvider()) {
        this._structuredLogService.warn("cloud_agents", JWn, {
          outcome: "blocked",
          reason: "no_provider",
          durationMs: Date.now() - t
        });
        return;
      }
      return this._callProvider("startWorkerForFolder", async n => {
        let i;
        try {
          i = await n.startWorkerForFolder(e);
        } catch (r) {
          throw this._structuredLogService.error("cloud_agents", JWn, void 0, {
            outcome: "rpc_error",
            errorName: r instanceof Error ? r.name : typeof r,
            durationMs: Date.now() - t
          }), r;
        }
        return this._logStartOutcome(i, Date.now() - t), i;
      });
    }
    _logStartOutcome(e, t) {
      switch (e.kind) {
        case "started":
        case "already_running":
          this._structuredLogService.info("cloud_agents", JWn, {
            outcome: e.kind,
            workerId: e.workerId,
            durationMs: t
          });
          return;
        case "blocked":
          this._structuredLogService.warn("cloud_agents", JWn, {
            outcome: e.kind,
            reason: e.reason,
            durationMs: t
          });
          return;
        case "failed":
          this._structuredLogService.error("cloud_agents", JWn, void 0, {
            outcome: e.kind,
            reason: e.reason,
            durationMs: t
          });
          return;
      }
    }
    listRecordedWorkers() {
      return this._callProvider("listRecordedWorkers", e => e.listRecordedWorkers());
    }
    async _callProvider(e, t) {
      const n = this._provider.getState();
      if (n.state === "fulfilled") try {
        return await t(n.value);
      } catch (i) {
        this._logService.warn(`[PrivateWorkerRestartService] ${e} failed`, i);
        return;
      }
    }
  };
vJo = re([C(0, Gn), C(1, I8), C(2, Yh)], vJo), un(P9p, vJo, 1, 1), kZ(), I(), nt();
var _Jo = vn("agentPrivateWorkerService");
I(), ga(), hi(), Qt();
function O4b(e, t, n) {
  const i = [],
    r = c => {
      c.length > 0 && !i.includes(c) && i.push(c);
    },
    s = c => {
      if (c.scheme === ft.file) return $Ke(c.fsPath);
      if (c.scheme === ft.vscodeRemote) return c.path;
    };
  for (const c of e.getWorkspace().folders) {
    const l = s(c.uri);
    l !== void 0 && r(l);
  }
  if (i.length > 0 || !t.isGlass) return i;
  const o = t.filesToOpenOrCreate?.[0]?.fileUri;
  if (o) {
    const c = s(Ae.revive(o));
    if (c !== void 0) return r(c), i;
  }
  if (t.glassWorkspaceRole === "rootWorkspace") return i;
  const a = e.getWorkspace().id;
  for (const c of n.getMaterializedWorkspaceIdentifiers()) {
    if (c.id !== a) continue;
    const l = c.uri;
    if (l === void 0) continue;
    const u = s(Ae.revive(l));
    u !== void 0 && r(u);
  }
  return i;
}
O4n(), ea(), Bv(), I1(), g7e(), sE(), qar(), b$e(), qZ(), Tp(), Ohe(), Nd(), I(), nt();
var bJo = vn("workbenchMcpOAuthStoreService");
ITt(), Z2o(), sz(), FNe(), wo(), HZ(), H2(), W2(), I(), we(), Mn(), nt(), $u(), wo();
var L9p = Zu("backendEffectiveUserPluginsService");
function N9p(e) {
  return e.toJson({
    emitDefaultValues: !0
  });
}
var eGn = class extends Ee {
  constructor(e) {
    super(), this.cursorAuthenticationService = e, this._inFlight = new Map();
    const t = () => this.invalidateCache();
    this.cursorAuthenticationService.addLoginChangedListener(t), this._register(en(() => this.cursorAuthenticationService.removeLoginChangedListener(t))), this._register(this.cursorAuthenticationService.onDidChangeActiveTeamId(t)), this._register(this.cursorAuthenticationService.onDidChangeTeamIds(t));
  }
  invalidateCache() {
    this._replicaCache = void 0, this._inFlight.clear();
  }
  async getEffectiveUserPlugins(e) {
    if (!this.cursorAuthenticationService.isAuthenticated()) return N9p(new Luo({}));
    if (e) {
      const i = this._replicaCache;
      if (i && i.expiresAt > Date.now()) return i.value;
    } else this._replicaCache = void 0;
    const t = this._inFlight.get(e);
    if (t) return t;
    const n = (async () => {
      const i = await this.cursorAuthenticationService.dashboardClient();
      return N9p(await i.getEffectiveUserPlugins(new Duo({
        useReplica: e
      })));
    })().then(i => (e && this._inFlight.get(e) === n && (this._replicaCache = {
      value: i,
      expiresAt: Date.now() + eGn.CACHE_TTL_MS
    }), i)).finally(() => {
      this._inFlight.get(e) === n && this._inFlight.delete(e);
    });
    return this._inFlight.set(e, n), n;
  }
};
eGn.CACHE_TTL_MS = 3e3, eGn = re([C(0, Xs)], eGn), un(L9p, eGn, 1, 1), NC(), f2e(), jr(), Ks(), Lhe(), c0t(), $1t(), Mp(), I();
var F4b = class {
  constructor() {
    this._sessionIdsByComposerId = new Map();
  }
  add(e, t) {
    const n = this._sessionIdsByComposerId.get(e);
    n === void 0 ? this._sessionIdsByComposerId.set(e, [t]) : n.includes(t) || n.push(t);
  }
  remove(e, t) {
    const n = this._sessionIdsByComposerId.get(e);
    if (n === void 0) return;
    const i = n.indexOf(t);
    i !== -1 && n.splice(i, 1), n.length === 0 && this._sessionIdsByComposerId.delete(e);
  }
  resolve(e) {
    const t = this._sessionIdsByComposerId.get(e);
    return t?.[t.length - 1];
  }
};
I();
var B4b = "anysphere.cursor-mcp";
function bxt(e) {
  if (e !== B4b) throw new Error("cursor.mcpSharedOAuth is restricted to the Cursor MCP extension");
}
I();
var O9p = 8 * 1024 * 1024;
function J_r(e, t = O9p) {
  if (typeof e != "string" || e.length <= t) return e;
  let n = t;
  const i = e.charCodeAt(n - 1);
  return i >= 55296 && i <= 56319 && n--, `${e.slice(0, n)}\u2026[truncated ${e.length - n} chars]`;
}
function U4b(e, t = O9p) {
  if (e && typeof e == "object" && ("content" in e || "structuredContent" in e)) {
    const n = e,
      i = n.structuredContent && typeof n.structuredContent == "object" ? n.structuredContent : void 0;
    return {
      content: Array.isArray(n.content) ? n.content.map(r => {
        if (typeof r == "object" && r !== null) {
          const s = r;
          if (s.type === "text" && s.text !== void 0) return {
            type: "text",
            text: J_r(s.text, t)
          };
          if (s.type === "image" && s.data !== void 0) return {
            type: "image",
            data: s.data,
            mimeType: s.mimeType
          };
        }
        return {
          type: "text",
          text: J_r(JSON.stringify(r), t)
        };
      }) : [{
        type: "text",
        text: J_r(JSON.stringify(n.content), t)
      }],
      structuredContent: i,
      isError: n.isError ?? !1
    };
  }
  return {
    content: [{
      type: "text",
      text: J_r(JSON.stringify(e), t)
    }],
    isError: !1
  };
}
I(), we(), wi(), nt(), Mn(), Xn(), Tp(), b$e(), qZ(), M8(), I();
var tGn = "cursor-ide-browser",
  $4b = 15e3,
  H4b = 3e3,
  W4b = 5 * 6e4;
function G4b(e) {
  if (!e.snapshotPushEnabled || e.hasPendingTimer) return !1;
  const t = e.cooldownMs ?? W4b;
  return e.nowMs - e.lastRunMs >= t;
}