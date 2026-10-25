jlu = Ae([F(0, Vu), F(1, $C), F(2, Lc), F(3, Jp), F(4, Zr), F(5, fC), F(6, oa), F(7, Pr)], jlu), Cn(Mw, jlu, 1, 1), U7i(), Ice(), E(), Xn(), Ve(), Un(), kt(), ahs(), Cu();
var I2x = "remote-control-keep-awake",
  x2x = 6e4,
  A2x = class {
    constructor(t, e, n) {
      this._reason = t, this._powerMainService = e, this._logService = n, this._desired = !1, this._pendingOp = Promise.resolve();
    }
    get held() {
      return this._wakelockId !== void 0;
    }
    setDesired(t, e) {
      this._desired = t, this._pendingOp = this._pendingOp.then(() => this._sync(e));
    }
    async _sync(t) {
      if (this._desired && this._wakelockId === void 0) {
        let e;
        try {
          e = await this._powerMainService.startWakelock(this._reason);
        } catch (n) {
          this._logService.warn(`[remote-control-keep-awake] failed to acquire wakelock: ${n}`);
          return;
        }
        if (!this._desired) {
          await this._stop(e);
          return;
        }
        this._wakelockId = e, this._logService.info(`[remote-control-keep-awake] acquired wakelock id=${e} reason="${t}"`);
      } else if (!this._desired && this._wakelockId !== void 0) {
        const e = this._wakelockId;
        this._wakelockId = void 0, await this._stop(e), this._logService.info(`[remote-control-keep-awake] released wakelock id=${e} reason="${t}"`);
      }
    }
    async _stop(t) {
      try {
        await this._powerMainService.stopWakelock(t);
      } catch (e) {
        this._logService.warn(`[remote-control-keep-awake] failed to release wakelock id=${t}: ${e}`);
      }
    }
    async whenIdle() {
      let t;
      do t = this._pendingOp, await t; while (t !== this._pendingOp);
    }
  },
  MZb = gl("glassRemoteControlKeepAwakeService"),
  $lu = class extends at {
    constructor(t, e) {
      super(), this._powerMainService = t, this._logService = e, this._disposed = !1, this._requested = !1, this._onBattery = !1, this._seedPromise = Promise.resolve(), this._retryTimer = this._register(new JE()), this._wakelock = new A2x(I2x, this._powerMainService, this._logService), this._register(this._powerMainService.onDidChangeOnBatteryPower(n => this._setOnBattery(n))), this._seedPromise = this._seedPowerSource(), this._retryTimer.cancelAndSet(() => this._reconcile(), x2x);
    }
    get isKeepAwakeWhilePluggedInActive() {
      return this._wakelock.held;
    }
    async setKeepAwakeWhilePluggedIn(t) {
      this._disposed || (this._requested = t, this._reconcile(), await this._wakelock.whenIdle());
    }
    retryForTests() {
      this._reconcile();
    }
    async whenIdleForTests() {
      await this._seedPromise, await this._wakelock.whenIdle();
    }
    async _seedPowerSource() {
      let t;
      try {
        t = await this._powerMainService.isOnBatteryPower();
      } catch (e) {
        this._logService.warn(`[remote-control-keep-awake] failed to read power source: ${e}`);
        return;
      }
      this._setOnBattery(t);
    }
    _setOnBattery(t) {
      this._disposed || t === this._onBattery || (this._onBattery = t, this._reconcile());
    }
    _reconcile() {
      const t = this._requested && !this._onBattery && !this._disposed;
      this._wakelock.setDesired(t, "remote-control-keep-awake-setting");
    }
    dispose() {
      this._disposed || (this._disposed = !0, this._wakelock.setDesired(!1, "dispose"), super.dispose());
    }
  };
$lu = Ae([F(0, URi), F(1, Lc)], $lu), Cn(MZb, $lu, 0, 1), gG_(), e3e(), E(), _I(), qn(), Ns(), qt(), Ve(), Un(), kt(), IR(), Av(), Bm(), l_(), oMt(), E();
function Hlu(t) {
  if (t.button === 3) return "back";
  if (t.button === 4) return "forward";
}
function Wlu(t) {
  t.preventDefault(), t.stopPropagation(), t.stopImmediatePropagation();
}
function R2x({
  targetWindow: t,
  onNavigate: e
}) {
  let n = !1;
  const i = o => {
      const a = Hlu(o);
      a !== void 0 && (n = e(a, o), n && Wlu(o));
    },
    r = o => {
      n && Hlu(o) !== void 0 && Wlu(o);
    },
    s = o => {
      n && Hlu(o) !== void 0 && (Wlu(o), n = !1);
    };
  return t.addEventListener("mousedown", i, !0), t.addEventListener("mouseup", r, !0), t.addEventListener("auxclick", s, !0), () => {
    t.removeEventListener("mousedown", i, !0), t.removeEventListener("mouseup", r, !0), t.removeEventListener("auxclick", s, !0);
  };
}
Dp(), KO(), ax();
function P2x(t) {
  return !t.isNavigationAllowed || t.isFromAuxiliaryWindow ? "none" : t.isFileTabActive && t.isTargetOverEditorPanelContent ? "file" : "agent";
}
var M2x = jVe,
  D2x = cf.isEqualTo(Ot.File),
  N2x = {
    agent: {
      back: e5i,
      forward: t5i
    },
    file: {
      back: S$l,
      forward: w$l
    }
  },
  L2x = gl("glassMouseNavigationService"),
  Glu = class extends at {
    constructor(t, e, n, i) {
      super(), this._configurationService = e, this._commandService = n, this._keybindingRouterService = i, t.isGlass && this._register(sn.runAndSubscribe(kW, ({
        window: r,
        disposables: s
      }) => {
        s.add(On(R2x({
          targetWindow: r,
          onNavigate: (o, a) => this._handleNavigate(o, a, r)
        })));
      }, {
        window: Ut,
        disposables: this._store
      }));
    }
    _handleNavigate(t, e, n) {
      const i = P2x({
        isNavigationAllowed: this._configurationService.getValue("workbench.editor.mouseBackForwardToNavigate") && this._keybindingRouterService.contextMatchesRules(wl.EMPTY_WORKSPACE, M2x),
        isFromAuxiliaryWindow: Mse(n),
        isFileTabActive: this._keybindingRouterService.contextMatchesRules(wl.EMPTY_WORKSPACE, D2x),
        isTargetOverEditorPanelContent: ujC(e.target)
      });
      return i === "none" ? !1 : (this._commandService.executeCommand(N2x[i][t]), !0);
    }
  };
Glu = Ae([F(0, jC), F(1, bL), F(2, iu), F(3, fC)], Glu), Cn(L2x, Glu, 0, 1), Ntn(), ree(), iH_(), S1(), Dp(), KO(), EL(), _I(), vv(), ux(), SDe(), ytn(), YDe(), EYe(), Cu(), xc(), Bb(), p8i(), q$(), Iin(), jYe(), ntn(), fu(), gEe(), QXt(), Odt(), Sd(), JG(), zR_(), B9s(), E(), ntn(), Xn(), qt(), lf(), ysc(), Lt(), ss(), s0(), Av(), S1(), xc(), dy(), B9s();
var O2x = "glass.editor.action.copyRemoteFileLink",
  qlu = ft.and(Lxt, IRl),
  F2x = class extends ln {
    constructor() {
      super({
        id: O2x,
        title: xt("glassCopyRemoteFileLink", "Copy Remote URL"),
        precondition: qlu,
        f1: !0,
        menu: [{
          id: Nt.EditorContextShare,
          group: "0_cursor",
          order: 1,
          when: qlu
        }, {
          id: Nt.EditorLineNumberContext,
          group: "1_cutcopypaste",
          order: 4,
          when: qlu
        }]
      });
    }
    async run(t, e) {
      const n = t.get(aji),
        i = t.get(Sb),
        r = t.get(el),
        s = t.get(Q2t),
        o = t.get(Xu),
        {
          resourceUri: a,
          lineRange: l
        } = D6v(o, e);
      if (!a) return;
      const c = a.toString();
      let u = n.resolveRemoteFileUrl(c, l);
      const d = s.getRepository(a);
      if (u || d?.provider.contextValue === "git" && (await Xd(sn.toPromise(n.onDidChange), 2e3), u = n.resolveRemoteFileUrl(c, l)), !u) {
        r.warn(D("glassCopyRemoteFileLinkUnavailable", "Could not resolve a remote URL for this file. It may be outside a git repository, or the repository may not have a pushed GitHub remote."));
        return;
      }
      await i.writeText(u), r.notify({
        severity: ii.Info,
        message: D("glassCopiedRemoteFileLink", "Copied remote URL to clipboard"),
        id: lm.copyRemoteUrl
      });
    }
  };
Ht(F2x), Gme(), h7i(), aYe(), C1e(), E(), zo(), Ng(), Ve(), Un(), S_(), fV(), Ug(), F_(), Ktn(), fu();
var DZb = 6,
  B2x = Ko.enum(["personal", "team", "gitRepo"]),
  U2x = Ko.object({
    repoUrl: Ko.string(),
    githubNodeId: Ko.string().optional(),
    templateType: B2x.optional(),
    additionalRepoUrls: Ko.array(Ko.string()).optional(),
    logicalEnvironmentId: Ko.string().optional(),
    logicalEnvironmentName: Ko.string().optional(),
    startTargetSelection: Ko.enum(["environment", "repos"]).optional().catch(void 0),
    lastSelectedAt: Ko.number().finite()
  });
function j2x(t) {
  const e = FFe(t.githubNodeId);
  return e ? {
    ...t,
    githubNodeId: e
  } : t;
}
function zlu(t) {
  const e = t.logicalEnvironmentId?.trim();
  if (e) return `logicalEnvironment:${e}`;
  const n = t.githubNodeId?.trim(),
    i = t.templateType;
  return n && i ? `${i}:githubNode:${n}` : MCe(t.repoUrl, {
    githubNodeId: n
  });
}
function $2x(t, e) {
  return t === void 0 || e === void 0 || t === e;
}
function NZb({
  stored: t,
  query: e
}) {
  const n = t.logicalEnvironmentId?.trim(),
    i = e.logicalEnvironmentId?.trim();
  return n || i ? n !== void 0 && n === i : $2x(t.templateType, e.templateType) ? pzt(EM(t.repoUrl), EM(e.repoUrl)) || zlu(t) === zlu(e) : !1;
}
function LZb(t) {
  const e = t.get(Uh.PROJECT_SELECTOR_RECENT_CLOUD_TARGETS, qo.APPLICATION);
  if (!e) return [];
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    return [];
  }
  if (!Array.isArray(n)) return [];
  const i = [];
  for (const o of n) {
    const a = U2x.safeParse(o);
    a.success && i.push(j2x(a.data));
  }
  i.sort((o, a) => a.lastSelectedAt - o.lastSelectedAt);
  const r = [],
    s = new Set();
  for (const o of i) {
    const a = zlu(o);
    if (a.length > 0) {
      if (s.has(a)) continue;
      s.add(a);
    }
    r.push(o);
  }
  return r.slice(0, DZb);
}
function H2x(t, e) {
  t.store(Uh.PROJECT_SELECTOR_RECENT_CLOUD_TARGETS, JSON.stringify(e), qo.APPLICATION, qg.USER);
}
function W2x(t, e) {
  if (!e || e.length < 2) return [];
  const n = new Set([EM(t)]),
    i = [];
  for (const r of e) {
    const s = cg(r),
      o = EM(r);
    s.length === 0 || n.has(o) || (n.add(o), i.push(s));
  }
  return i;
}
function G2x(t, e) {
  return t === void 0 || e === void 0 ? t === e : t.length === e.length && t.every((n, i) => n === e[i]);
}
function Vlu(t, e) {
  return t.length !== e.length ? !1 : t.every((n, i) => n.repoUrl === e[i]?.repoUrl && n.githubNodeId === e[i]?.githubNodeId && n.templateType === e[i]?.templateType && G2x(n.additionalRepoUrls, e[i]?.additionalRepoUrls) && n.logicalEnvironmentId === e[i]?.logicalEnvironmentId && n.logicalEnvironmentName === e[i]?.logicalEnvironmentName && n.startTargetSelection === e[i]?.startTargetSelection && n.lastSelectedAt === e[i]?.lastSelectedAt);
}
var Klu = class extends at {
  constructor(t) {
    super(), this.storageService = t, this._recentCloudSelections = new aa(LZb(this.storageService)), this.recentCloudSelections = this._recentCloudSelections;
    const e = this._register(new Pt()),
      n = this.storageService.onDidChangeValue(qo.APPLICATION, Uh.PROJECT_SELECTOR_RECENT_CLOUD_TARGETS, e);
    e.add(n(() => {
      const i = LZb(this.storageService);
      Vlu(this._recentCloudSelections.value, i) || this._recentCloudSelections.set(i);
    }));
  }
  addRecentCloudSelection(t, e = {}) {
    const n = cg(t);
    if (n.length === 0) return;
    const i = FFe(e.githubNodeId),
      r = e.templateType,
      s = e.logicalEnvironmentId?.trim(),
      o = W2x(n, e.repoUrls),
      a = e.logicalEnvironmentName?.trim(),
      l = e.startTargetSelection === "existingAgent" ? void 0 : e.startTargetSelection,
      c = {
        repoUrl: n,
        ...(i ? {
          githubNodeId: i
        } : void 0),
        ...(r ? {
          templateType: r
        } : void 0),
        ...(o.length > 0 ? {
          additionalRepoUrls: o
        } : void 0),
        ...(s ? {
          logicalEnvironmentId: s
        } : void 0),
        ...(a ? {
          logicalEnvironmentName: a
        } : void 0),
        ...(l ? {
          startTargetSelection: l
        } : void 0),
        lastSelectedAt: Date.now()
      },
      u = [c, ...this._recentCloudSelections.value.filter(d => !NZb({
        stored: d,
        query: c
      }))].slice(0, DZb);
    this._setRecentCloudSelections(u);
  }
  removeRecentCloudSelection(t, e = {}) {
    const n = cg(t);
    if (n.length === 0) return;
    const i = {
        repoUrl: n,
        githubNodeId: FFe(e.githubNodeId),
        templateType: e.templateType,
        logicalEnvironmentId: e.logicalEnvironmentId,
        logicalEnvironmentName: e.logicalEnvironmentName
      },
      r = this._recentCloudSelections.value.filter(s => !NZb({
        stored: s,
        query: i
      }));
    if (r.length !== this._recentCloudSelections.value.length) {
      if (r.length === 0) {
        this.clearRecentCloudSelections();
        return;
      }
      this._setRecentCloudSelections(r);
    }
  }
  clearRecentCloudSelections() {
    this.storageService.remove(Uh.PROJECT_SELECTOR_RECENT_CLOUD_TARGETS, qo.APPLICATION), this._recentCloudSelections.value.length !== 0 && this._recentCloudSelections.set([]);
  }
  _setRecentCloudSelections(t) {
    Vlu(this._recentCloudSelections.value, t) || (H2x(this.storageService, t), !Vlu(this._recentCloudSelections.value, t) && this._recentCloudSelections.set(t));
  }
};
Klu = Ae([F(0, Vu)], Klu), Cn(YPt, Klu, 1, 1), v7n(), F7n(), h2c(), z7n(), KFs(), E(), lp(), Hu(), Gd(), Ons(), Xn(), Kg(), bi(), Ve(), Un(), Ja(), wu(), ul(), vT(), Ug(), Ss(), jc(), s_(), rp(), NA(), pf(), Rs(), CF(), bs(), qf(), Yy(), wce(), cUi(), m7(), Cu(), xc(), dy(), x_c(), Bb(), fu(), T4n();
var Ylu = {
    kind: "loading"
  },
  Ean = {
    kind: "unavailable"
  },
  Xlu = 15e3,
  q2x = 12e4,
  OZb = 5e3;
function z2x(t) {
  return t !== Hot.ALREADY_SEEDED;
}
function V2x(t) {
  const e = Hot[t];
  return e === void 0 ? "unknown_outcome" : e.toLowerCase();
}
function K2x(t) {
  return typeof t == "string" ? t : t.kind === "failed" ? "error" : V2x(t.outcome);
}
function Y2x(t) {
  const e = Hot[t];
  return e === void 0 ? "unknown" : e.toLowerCase().replace(/^ineligible_/, "");
}
function X2x(t) {
  if (t === "skipped_gate_off") return {
    result: "gate_off",
    rowCount: 0
  };
  if (typeof t != "string") return t.kind === "failed" ? {
    result: "error",
    rowCount: 0,
    errorCode: aat(t.code)
  } : {
    result: Y2x(t.outcome),
    rowCount: t.rowCount
  };
}
function FZb(t) {
  const e = t?.trim();
  return e === void 0 || e.length === 0 ? void 0 : e;
}
function Q2x(t) {
  switch (t) {
    case nzt.ENVIRONMENT_NOT_USABLE:
      return "environment_not_usable";
    case nzt.REPO_NOT_IN_ENVIRONMENT:
      return "repo_not_in_environment";
    case nzt.ACCOUNT_CANNOT_START:
      return "account_cannot_start";
    case nzt.REPO_ACCESS_UNVERIFIED:
      return "repo_access_unverified";
    case nzt.REPO_PROTECTED_SCOPE:
      return "repo_protected_scope";
    default:
      return "unknown";
  }
}
function Z2x(t) {
  const e = FZb(t.environmentPublicId),
    n = FZb(t.environmentName);
  return {
    bcId: t.bcId,
    name: t.name,
    description: t.description,
    appearance: LCe({
      appearance: t.appearance
    }),
    repoUrl: t.repoUrl,
    ...(e !== void 0 ? {
      environmentPublicId: e
    } : {}),
    ...(n !== void 0 ? {
      environmentName: n
    } : {}),
    instantCreateEligible: t.instantCreateEligible,
    ...(t.instantCreateEligible ? {} : {
      instantCreateIneligibleReason: Q2x(t.instantCreateIneligibleReason)
    })
  };
}
var Qlu = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
    super(), this.aiService = t, this.cursorAuthenticationService = e, this.experimentService = n, this.experimentRefreshService = i, this.logService = r, this.agentRepositoryService = s, this.cloudAgentRepositoryService = o, this.metricsService = a, this.modelConfigService = l, this.notificationService = c, this.uiOverlayService = u, this.openerService = d, this.cursorCredsService = h, this.aiSettingsService = p, this.reactiveStorageService = f, this.storageService = g, this.analyticsService = _, this._state = new aa(Ylu), this.state = this._state, this._refresh = this._register(new hJ()), this._seedTrigger = this._register(new hJ()), this._statsigIdentityWait = this._register(new ei()), this._seedIdentityWait = this._register(new ei()), this._rosterWait = this._register(new ei()), this._seedDecidedScopes = new Set(), this._instantCreateExposedScopes = new Set(), this._scopeAbort = new AbortController(), this._register(On(() => this._scopeAbort.abort())), this._lastAuthId = this.cursorAuthenticationService.getCurrentAuthId(), this._lastTeamId = this._lastAuthId === void 0 ? void 0 : this.cursorAuthenticationService.getTeamId(), this._register(this.cursorAuthenticationService.onDidChangeAccessToken(() => this._onDidChangeScope())), this._register(this.cursorAuthenticationService.onDidChangeActiveTeamId(() => this._onDidChangeScope())), this._register(this.experimentService.onDidChangeGates(() => this._onDidChangeGateAnswer())), this._register(this.experimentRefreshService.onDidRefreshStatsigIdentity(() => this._onDidChangeGateAnswer())), this._lastAuthId === void 0 ? this._settleList(Ean, "signed_out") : (this._refreshInBackground(), this._startSeedTrigger());
  }
  refresh() {
    return this._refresh.run(async t => {
      const e = this.cursorAuthenticationService.getCurrentAuthId();
      if (e === void 0) {
        this._settleList(Ean, "signed_out");
        return;
      }
      this._state.value.kind !== "ready" && this._state.set(Ylu);
      const n = await this.cursorAuthenticationService.getAccessToken();
      if (t.throwIfStale(), n === void 0) {
        this._settleList(Ean, "no_access_token");
        return;
      }
      if (!this._isBootstrapAppliedFor(e)) {
        const s = await this._whenBootstrapApplied(e, this._statsigIdentityWait);
        if (t.throwIfStale(), !s) {
          this.logService.warn(`[GlassStagedProjectsService] the listing gate stayed unknown for ${Xlu} ms; unavailable until the account's bootstrap applies`), this._settleList(Ean, "gate_unknown");
          return;
        }
      }
      const i = this._unavailableReason();
      if (i !== void 0) {
        this._settleList(Ean, i);
        return;
      }
      let r;
      try {
        const s = await this.aiService.backgroundComposerClient();
        t.throwIfStale(), r = (await s.listStagedProjects(new RVa(), {
          signal: this._scopeAbort.signal
        })).stagedProjects.map(Z2x);
      } catch (s) {
        if (Ra(s)) throw s;
        t.throwIfStale(), this.logService.warn("[GlassStagedProjectsService] ListStagedProjects failed", s), this._settleList(Ean, "failed");
        return;
      }
      t.throwIfStale(), this._settleList({
        kind: "ready",
        rows: r
      }, r.length === 0 ? "empty" : "rows");
    });
  }
  _settleList(t, e) {
    this._state.set(t), this.metricsService.increment({
      stat: "glass.staged_projects.list",
      tags: {
        result: e
      }
    });
  }
  _startSeedTrigger() {
    const t = this.cursorAuthenticationService.getCurrentAuthId();
    if (t === void 0) return;
    const e = this.cursorAuthenticationService.getTeamId(),
      n = `${t}:${e}`;
    this._seedDecidedScopes.has(n) || BZb(this._seedTrigger.run(async i => {
      let r;
      try {
        r = await this._seedNewUser(t, e, i);
      } catch (s) {
        throw this._recordSeedTrigger(Ra(s) ? "cancelled" : "error"), s;
      }
      this._recordSeedTrigger(r), this._seedDecidedScopes.add(n);
    }));
  }
  _recordSeedTrigger(t) {
    this.metricsService.increment({
      stat: "glass.staged_projects.seed_trigger",
      tags: {
        result: K2x(t)
      }
    });
    const e = X2x(t);
    e !== void 0 && this.analyticsService.trackEvent("glass.staged_projects.seed_settled", {
      ...e,
      listingEnabled: this.experimentService.checkFeatureGate(A_c, {
        disableExposureLog: !0
      })
    });
  }
  relist() {
    this._state.value.kind === "loading" || this._lastAuthId === void 0 || (this._refresh.invalidate(), this._refreshInBackground());
  }
  async dismiss(t) {
    const e = this._state.value;
    e.kind === "ready" && (this._refresh.invalidate(), this._state.set({
      kind: "ready",
      rows: e.rows.filter(i => i.bcId !== t)
    }));
    let n = "ok";
    try {
      await (await this.aiService.backgroundComposerClient()).dismissStagedProject(new PVa({
        bcId: t
      }));
    } catch (i) {
      this.logService.warn("[GlassStagedProjectsService] DismissStagedProject failed", i), n = "failed";
    }
    this.metricsService.increment({
      stat: "glass.staged_projects.dismiss",
      tags: {
        result: n
      }
    }), this.relist();
  }
  isInstantCreateEnabled() {
    const t = `${this.cursorAuthenticationService.getCurrentAuthId()}:${this.cursorAuthenticationService.getTeamId()}`,
      e = this.experimentService.checkFeatureGate(kc_, {
        disableExposureLog: this._instantCreateExposedScopes.has(t)
      });
    return this._instantCreateExposedScopes.add(t), e;
  }
  isListed(t) {
    const e = this.state.value;
    return e.kind === "ready" && e.rows.some(n => n.bcId === t);
  }
  async getEnvironment(t) {
    try {
      const e = await this.aiService.backgroundComposerClient(),
        n = await Xd(e.getEnvironment(new ues({
          publicId: t
        })), OZb);
      if (n === void 0) throw new Error(`timed out after ${OZb} ms`);
      return n.environment;
    } catch (e) {
      throw this.logService.warn(`[GlassStagedProjectsService] GetEnvironment(${t}) for a staged row failed`, e), e;
    }
  }
  instantCreateModelConfig(t) {
    const e = this.reactiveStorageService.applicationUserPersistentStorage.aiSettings;
    return lJw({
      modelConfigService: this.modelConfigService,
      aiSettingsService: this.aiSettingsService,
      newChatDefaultSwitch: {
        modelNudgesEnabled: Lh(this.storageService, "modelNudgesEnabled"),
        modelDefaultSwitchOnNewChat: e.modelDefaultSwitchOnNewChat === !0,
        modelsWithNoDefaultSwitch: e.modelsWithNoDefaultSwitch ?? []
      }
    }, {
      environment: t,
      emptyStateTargetType: this.agentRepositoryService.getEmptyStateDraft().header.targetEnvironment.type
    });
  }
  notifyStagedProjectGone() {
    KNn(this.notificationService, YFs);
  }
  notifyCreateFailed(t, e) {
    I_c(this.notificationService, e ?? NNn, t, {
      cursorAuthService: this.cursorAuthenticationService,
      uiOverlayService: this.uiOverlayService,
      openerService: this.openerService,
      cursorCredsService: this.cursorCredsService,
      notificationService: this.notificationService
    });
  }
  recordRowClick() {
    this.metricsService.increment({
      stat: "glass.staged_projects.row_click"
    });
  }
  recordPromote(t, e, n) {
    this.metricsService.increment({
      stat: "glass.staged_projects.promote",
      tags: {
        outcome: t,
        target: e,
        path: n
      }
    });
  }
  recordInstantCreate(t, e) {
    this.metricsService.increment({
      stat: "glass.staged_projects.instant_create",
      tags: {
        result: t.instantCreate,
        ...(t.instantCreate === "ineligible" && e !== void 0 ? {
          reason: e
        } : {}),
        ...(t.instantCreate === "fell_back_create_failed" ? {
          errorClass: t.errorClass
        } : {})
      }
    });
  }
  seedForDev(t) {
    return this._seed(new KJr({
      localEvidence: t,
      allowExistingProjects: !0
    }));
  }
  async _seed(t) {
    const {
        signal: e
      } = this._scopeAbort,
      n = await this.aiService.backgroundComposerClient();
    let i;
    try {
      i = await n.seedStagedProjects(t, {
        signal: e
      });
    } catch (r) {
      throw e.aborted || this._relistAfterServerWrite(), r;
    }
    return e.aborted || z2x(i.outcome) && this._relistAfterServerWrite(), i;
  }
  async deleteForDev() {
    const {
        signal: t
      } = this._scopeAbort,
      e = await this.aiService.backgroundComposerClient();
    try {
      return await e.deleteStagedProjects(new MVa(), {
        signal: t
      });
    } finally {
      t.aborted || this._relistAfterServerWrite();
    }
  }
  _relistAfterServerWrite() {
    this._isAvailable() && (this._refresh.invalidate(), this._refreshInBackground());
  }
  async _seedNewUser(t, e, n) {
    const i = await this.cursorAuthenticationService.getAccessToken();
    if (n.throwIfStale(), i === void 0) return "skipped_no_access_token";
    const r = await this.cursorAuthenticationService.awaitInitialPrivacyModeFetch(q2x);
    if (n.throwIfStale(), !r) return this.logService.warn("[GlassStagedProjectsService] the privacy mode is still unknown after the initial fetch window; not seeding this session"), "skipped_privacy_unknown";
    if (!this.cursorAuthenticationService.isBackgroundComposerEnabled()) return "skipped_privacy";
    if (!this._isBootstrapAppliedFor(t)) {
      const o = await this._whenBootstrapApplied(t, this._seedIdentityWait);
      if (n.throwIfStale(), !o) return this.logService.warn(`[GlassStagedProjectsService] the seeding gate stayed unknown for ${Xlu} ms; not seeding this session`), "skipped_gate_unknown";
    }
    if (await this._whenCloudRosterListed(e), n.throwIfStale(), lUi(this.agentRepositoryService.agents.value) > 0) return "skipped_has_projects";
    if (!this._isBootstrapAppliedFor(t)) return this.logService.warn("[GlassStagedProjectsService] the seeding gate is not known for the signed-in account; not seeding this session"), "skipped_gate_unknown";
    if (!this.experimentService.checkFeatureGate(wc_, {
      disableExposureLog: !1
    })) return "skipped_gate_off";
    let s;
    try {
      s = await this._seed(new KJr());
    } catch (o) {
      n.throwIfStale();
      const {
        code: a
      } = Ts.from(o);
      return xP(o) || this.logService.warn(`[GlassStagedProjectsService] SeedStagedProjects failed: ${tr[a]}`), {
        kind: "failed",
        code: a
      };
    }
    return n.throwIfStale(), s.outcome !== Hot.SEEDED && this.logService.warn(`[GlassStagedProjectsService] SeedStagedProjects did not seed: ${Hot[s.outcome] ?? s.outcome}`), {
      kind: "answered",
      outcome: s.outcome,
      rowCount: s.stagedProjects.length
    };
  }
  _whenCloudRosterListed(t) {
    const e = this.cloudAgentRepositoryService.cloudAgentListSnapshot,
      n = i => i !== void 0 && i.selectedTeamId === t;
    return n(e.value) ? Promise.resolve() : new Promise(i => {
      const r = new Pt();
      r.add(On(() => i())), r.add(e.onChange(s => {
        n(s) && this._rosterWait.clear();
      })), this._rosterWait.value = r;
    });
  }
  _isAvailable() {
    return this._unavailableReason() === void 0;
  }
  _unavailableReason() {
    if (this.cursorAuthenticationService.getCurrentAuthId() === void 0) return "signed_out";
    if (!this.experimentService.checkFeatureGate(A_c, {
      disableExposureLog: !0
    })) return "listing_gate_off";
  }
  _isBootstrapAppliedFor(t) {
    return this.experimentRefreshService.isInitializedForIdentity(t);
  }
  _whenBootstrapApplied(t, e) {
    return new Promise(n => {
      let i = !1;
      const r = new Pt();
      r.add(On(() => n(i))), r.add(this.experimentRefreshService.onDidRefreshStatsigIdentity(() => {
        this._isBootstrapAppliedFor(t) && (i = !0, e.clear());
      })), r.add($l(() => e.clear(), Xlu)), e.value = r;
    });
  }
  _onDidChangeGateAnswer() {
    const t = this.cursorAuthenticationService.getCurrentAuthId();
    t !== void 0 && this._isBootstrapAppliedFor(t) && this._isAvailable() !== (this._state.value.kind !== "unavailable") && (this._refresh.invalidate(), this._refreshInBackground());
  }
  _onDidChangeScope() {
    const t = this.cursorAuthenticationService.getCurrentAuthId(),
      e = t === void 0 ? void 0 : this.cursorAuthenticationService.getTeamId();
    if (!(t === this._lastAuthId && e === this._lastTeamId)) {
      if (this._lastAuthId = t, this._lastTeamId = e, this._refresh.invalidate(), this._seedTrigger.invalidate(), this._seedIdentityWait.clear(), this._rosterWait.clear(), this._scopeAbort.abort(), this._scopeAbort = new AbortController(), t === void 0) {
        this._settleList(Ean, "signed_out");
        return;
      }
      this._state.set(Ylu), this._refreshInBackground(), this._startSeedTrigger();
    }
  }
  _refreshInBackground() {
    BZb(this.refresh());
  }
};
Qlu = Ae([F(0, Ql), F(1, ts), F(2, Pr), F(3, AO), F(4, Lc), F(5, oa), F(6, BC), F(7, Mh), F(8, Om), F(9, el), F(10, Y_), F(11, eb), F(12, Fv), F(13, LE), F(14, ia), F(15, Vu), F(16, Zr)], Qlu);
function BZb(t) {
  t.catch(e => {
    Ra(e) || Sr(e);
  });
}
Cn(Utn, Qlu, 1, 1), E(), lp(), Hu(), Ns(), Kg(), bi(), Ve(), Un(), Ug(), ul(), jc(), Rs(), bs(), ux(), Cu();
var UZb = {
    kind: "loading"
  },
  Zlu = {
    kind: "unavailable"
  },
  J2x = 120 * 1e3,
  ePx = 600 * 1e3,
  tPx = 1800 * 1e3;
function nPx(t) {
  const e = t.invitedByName.trim();
  return {
    projectBcId: t.projectBcId,
    name: t.name.trim() || "Untitled Project",
    appearance: LCe({
      appearance: t.projectMetadata?.appearance
    }),
    invitedByName: e === "" ? void 0 : e
  };
}
var Jlu = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.aiService = t, this.cursorAuthenticationService = e, this.experimentService = n, this.logService = i, this.agentRepositoryService = s, this._state = new aa(UZb), this.state = this._state, this._refresh = this._register(new hJ()), this._scopeAbort = new AbortController(), this._register(On(() => this._scopeAbort.abort())), this._lastAuthId = this.cursorAuthenticationService.getCurrentAuthId(), this._lastTeamId = this._lastAuthId === void 0 ? void 0 : this.cursorAuthenticationService.getTeamId(), this._register(this.cursorAuthenticationService.onDidChangeAccessToken(() => this._onDidChangeScope())), this._register(this.cursorAuthenticationService.onDidChangeActiveTeamId(() => this._onDidChangeScope())), this._register(this.experimentService.onDidChangeGates(() => this._onDidChangeGates())), this._poller = this._register(new pX(() => this._list(), {
      focusedIntervalMs: J2x,
      unfocusedIntervalMs: ePx,
      maxIntervalMs: tPx,
      focus: r,
      context: Ut,
      isCancellation: Ra
    })), this._poller.start();
  }
  async refresh() {
    try {
      await this._list(), this._poller.notifyExternalTickCompleted(), this._poller.resetBackoff();
    } catch (t) {
      if (Ra(t)) throw t;
    }
  }
  _list() {
    return this._refresh.run(async t => {
      if (this.cursorAuthenticationService.getCurrentAuthId() === void 0 || !this._gateOn()) {
        this._state.set(Zlu);
        return;
      }
      let e;
      try {
        const n = await this.aiService.backgroundComposerClient();
        t.throwIfStale(), e = (await n.listMyProjectInvites(new OVa(), {
          signal: this._scopeAbort.signal
        })).invites.map(nPx);
      } catch (n) {
        throw Ra(n) || (t.throwIfStale(), this.logService.warn("[GlassProjectInvitesService] ListMyProjectInvites failed", n), this._state.value.kind !== "ready" && this._state.set(Zlu)), n;
      }
      t.throwIfStale(), this._state.set({
        kind: "ready",
        rows: e
      });
    });
  }
  async accept(t) {
    const e = this._scopeAbort.signal,
      i = await (await this.aiService.backgroundComposerClient()).joinProject(new LVa({
        bcId: t,
        kickoff: !0
      }));
    if (e.aborted) throw new Mc();
    try {
      await this.agentRepositoryService.ensureLoadableCloudSubagent(i.sessionBcId);
    } catch (r) {
      this.logService.warn("[GlassProjectInvitesService] Loading the joined session failed", r);
    }
    if (e.aborted) throw new Mc();
    return this._dropRow(t), this._relist(), i.sessionBcId;
  }
  async decline(t) {
    this._dropRow(t);
    try {
      await (await this.aiService.backgroundComposerClient()).declineProjectInvite(new FVa({
        projectBcId: t
      }));
    } catch (e) {
      this.logService.warn("[GlassProjectInvitesService] DeclineProjectInvite failed", e);
    }
    this._relist();
  }
  _dropRow(t) {
    const e = this._state.value;
    e.kind === "ready" && (this._refresh.invalidate(), this._state.set({
      kind: "ready",
      rows: e.rows.filter(n => n.projectBcId !== t)
    }));
  }
  _gateOn() {
    return this.experimentService.checkFeatureGate(qbx, {
      disableExposureLog: !0
    });
  }
  _onDidChangeGates() {
    this._gateOn() !== (this._state.value.kind !== "unavailable") && this._relist();
  }
  _onDidChangeScope() {
    const t = this.cursorAuthenticationService.getCurrentAuthId(),
      e = t === void 0 ? void 0 : this.cursorAuthenticationService.getTeamId();
    t === this._lastAuthId && e === this._lastTeamId || (this._lastAuthId = t, this._lastTeamId = e, this._scopeAbort.abort(), this._scopeAbort = new AbortController(), this._state.set(t === void 0 ? Zlu : UZb), this._poller.resetBackoff(), this._relist());
  }
  _relist() {
    this._refresh.invalidate(), this._refreshQuietly().catch(Sr);
  }
  async _refreshQuietly() {
    try {
      await this.refresh();
    } catch (t) {
      if (!Ra(t)) throw t;
    }
  }
};
Jlu = Ae([F(0, Ql), F(1, ts), F(2, Pr), F(3, Lc), F(4, $C), F(5, oa)], Jlu), Cn(XKb, Jlu, 1, 1), R3s(), $Os(), BWi(), E(), Ng(), qt(), Ve(), Un(), F_(), zWi(), fu();
var jZb = 3;
function Ino(t) {
  return `${t.workerId}:${t.workspaceRootPath ?? ""}`;
}
var iPx = Ko.object({
  workerId: Ko.string(),
  repoLabel: Ko.string(),
  repoUrl: Ko.string().optional(),
  canonicalWorkerName: Ko.string(),
  displayName: Ko.string(),
  workspaceRootPath: Ko.string()
});
function rPx(t) {
  const e = t.get(Uh.PROJECT_SELECTOR_RECENT_PRIVATE_WORKERS, qo.APPLICATION);
  if (!e) return [];
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    return [];
  }
  if (!Array.isArray(n)) return [];
  const i = [];
  for (const r of n) {
    const s = iPx.safeParse(r);
    s.success && i.push(s.data);
  }
  return i.slice(0, jZb);
}
function sPx(t, e) {
  t.store(Uh.PROJECT_SELECTOR_RECENT_PRIVATE_WORKERS, JSON.stringify(e), qo.APPLICATION, qg.MACHINE);
}
function oPx(t, e) {
  return t.length !== e.length ? !1 : t.every((n, i) => n.workerId === e[i]?.workerId && n.repoLabel === e[i]?.repoLabel && n.repoUrl === e[i]?.repoUrl && n.canonicalWorkerName === e[i]?.canonicalWorkerName && n.displayName === e[i]?.displayName && n.workspaceRootPath === e[i]?.workspaceRootPath);
}
var ecu = class extends at {
  constructor(t) {
    super(), this.storageService = t, this._onDidChangeRecentPrivateWorkers = this._register(new Ze()), this.onDidChangeRecentPrivateWorkers = this._onDidChangeRecentPrivateWorkers.event, this._recents = rPx(this.storageService);
  }
  getRecentPrivateWorkers() {
    return this._recents;
  }
  addRecentPrivateWorker(t) {
    const e = {
        workerId: t.workerId,
        repoLabel: t.repoLabel,
        canonicalWorkerName: t.canonicalWorkerName,
        displayName: t.displayName,
        workspaceRootPath: t.workspaceRootPath,
        ...(t.repoUrl ? {
          repoUrl: t.repoUrl
        } : {})
      },
      n = this._recents.filter(r => Ino(r) !== Ino(e)),
      i = [e, ...n].slice(0, jZb);
    return this._setRecents(i), this._recents;
  }
  removeRecentPrivateWorker(t) {
    const e = this._recents.filter(n => Ino(n) !== Ino(t));
    return this._setRecents(e), this._recents;
  }
  clearRecentPrivateWorkers() {
    this.storageService.remove(Uh.PROJECT_SELECTOR_RECENT_PRIVATE_WORKERS, qo.APPLICATION), this._recents.length !== 0 && (this._recents = [], this._onDidChangeRecentPrivateWorkers.fire(this._recents));
  }
  _setRecents(t) {
    oPx(this._recents, t) || (this._recents = t, sPx(this.storageService, t), this._onDidChangeRecentPrivateWorkers.fire(t));
  }
};
ecu = Ae([F(0, Vu)], ecu), Cn(Kin, ecu, 1, 1), MXv(), E(), Ng(), qn(), Ns(), qt(), Ve(), Qc(), Un(), wu(), D$(), LJ(), bs(), F_(), Sut(), vv(), ax(), fu(), hee();