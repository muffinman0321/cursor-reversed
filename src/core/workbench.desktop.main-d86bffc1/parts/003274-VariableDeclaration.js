var LDr = "cursor.glassDefaultOnLogin.handledAtMs",
  Wpw = 3e4,
  kni = class extends Ee {
    constructor(e, t, n, i, r) {
      if (super(), r.shadowWindowForWorkspaceId) return;
      let s = e.isAuthenticated(),
        o = "idle";
      const a = c => {
        const l = s;
        s = c, !(!c || l || o !== "idle") && (o = "handling", (async () => {
          try {
            o = (await this.handleFreshLogin(t, n, i)) ? "handled" : "idle";
          } catch (u) {
            i.error("[GlassDefaultOnLogin] Failed to handle fresh login", u), o = "idle";
          }
        })());
      };
      e.addLoginChangedListener(a), this._register(en(() => e.removeLoginChangedListener(a)));
    }
    async handleFreshLogin(e, t, n) {
      const i = t.getNumber(LDr, -1, 0),
        r = Date.now();
      if (i > 0 && r - i < Wpw) return !1;
      t.store(LDr, r, -1, 1);
      try {
        await e.openGlassWindow();
      } catch (s) {
        return t.getNumber(LDr, -1, 0) === r && t.remove(LDr, -1), n.error("[GlassDefaultOnLogin] Failed to open Agents window after login", s), !1;
      }
      try {
        await e.closeWindow();
      } catch (s) {
        n.error("[GlassDefaultOnLogin] Failed to close IDE window after opening Agents window", s);
      }
      return !0;
    }
  };
kni.ID = "workbench.contrib.glassDefaultOnLogin", kni = re([C(0, Xs), C(1, yd), C(2, _n), C(3, Gn), C(4, nr)], kni), ls(kni.ID, kni, ds.AfterRestored, {
  disableInGlass: !0
}), I(), Lr(), ii(), we(), Bg(), Xn(), Vn(), ms(), wo(), Ks(), tH(), ES(), I(), xo(), Xw();
var Gpw = "default_tsgo_internal",
  wni = "typescriptteam.native-preview",
  zqm = "defaultTsgoInternal.nativePreviewSeenInstalled",
  Z6a = "defaultTsgoInternal.nativePreviewAutoInstalled",
  Kqm = "defaultTsgoInternal.nativePreviewUserUninstalled";
function Ean(e) {
  return __n.some(t => Ao(e, {
    id: t
  }));
}
function Cni(e) {
  e.store(zqm, !0, -1, 0);
}
function jpw(e) {
  return e.getBoolean(zqm, -1, !1);
}
function Vpw(e) {
  e.store(Z6a, !0, -1, 0);
}
function qpw(e) {
  return e.getBoolean(Z6a, -1, !1);
}
function zpw(e) {
  e.remove(Z6a, -1);
}
function Kpw(e) {
  e.store(Kqm, !0, -1, 0);
}
function Ypw(e) {
  return e.getBoolean(Kqm, -1, !1);
}
function Yqm(e) {
  const t = Wm(e),
    n = (() => {
      if (e instanceof xF || e && typeof e == "object" && "code" in e && typeof e.code == "string") return e.code;
      if (e instanceof Error && e.name && e.name !== "Error") return e.name;
    })();
  return n ? `${n}: ${t}` : t;
}
var Tni = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this.cursorAuthenticationService = e, this.experimentService = t, this.experimentRefreshService = n, this.extensionManagementService = i, this.extensionGalleryService = r, this.storageService = s, this.logService = o, this._register(this.experimentService.onDidChangeGates(() => {
      this.scheduleEvaluation();
    })), this._register(this.cursorAuthenticationService.onDidChangeTeamIds(() => {
      this.scheduleEvaluation();
    }));
    const a = c => {
      c && this.scheduleEvaluation();
    };
    this.cursorAuthenticationService.addLoginChangedListener(a), this._register(en(() => this.cursorAuthenticationService.removeLoginChangedListener(a))), this._register(this.extensionManagementService.onDidInstallExtensions(c => {
      for (const l of c) !l.error && l.local && Ean(l.local.identifier) && Cni(this.storageService);
    })), this._register(this.extensionManagementService.onDidUninstallExtension(c => {
      c.error || !Ean(c.identifier) || qpw(this.storageService) && (Kpw(this.storageService), zpw(this.storageService), this.logService.info("[DefaultTsgoInternalExperiment] User uninstalled auto-installed native preview; skipping future installs"));
    })), this.scheduleEvaluation();
  }
  scheduleEvaluation() {
    this._evaluationInFlight || (this._evaluationInFlight = this.evaluateAndApply().catch(e => {
      this.logService.error("[DefaultTsgoInternalExperiment] Failed to evaluate experiment", e);
    }).finally(() => {
      this._evaluationInFlight = void 0;
    }));
  }
  async evaluateAndApply() {
    !this.cursorAuthenticationService.isAuthenticated() || !this.cursorAuthenticationService.isAnysphereUser() || (await this.experimentRefreshService.whenStartupRefreshComplete(), await this.experimentRefreshService.whenAuthChangeRefreshComplete(), await this.shouldSkipBecauseNativePreviewWasInstalledBefore()) || Ypw(this.storageService) || !this.experimentService.checkFeatureGate(Gpw, {
      disableExposureLog: !1
    }) || (await this.installNativePreviewIfNeeded());
  }
  async shouldSkipBecauseNativePreviewWasInstalledBefore() {
    return jpw(this.storageService) ? !0 : (await this.extensionManagementService.getInstalled()).some(n => Ean(n.identifier)) ? (Cni(this.storageService), !0) : !1;
  }
  async installNativePreviewIfNeeded() {
    if ((await this.extensionManagementService.getInstalled()).some(i => Ean(i.identifier))) {
      Cni(this.storageService);
      return;
    }
    const t = await this.extensionManagementService.getTargetPlatform(),
      [n] = await this.extensionGalleryService.getExtensions([{
        id: wni
      }], {
        compatible: !0,
        targetPlatform: t
      }, ur.None);
    if (!n) {
      this.logService.warn(`[DefaultTsgoInternalExperiment] Could not find gallery extension '${wni}'`);
      return;
    }
    try {
      await this.extensionManagementService.installFromGallery(n, {
        isApplicationScoped: !0,
        donotIncludePackAndDependencies: !0,
        context: {
          [$Te]: !0
        }
      }), Cni(this.storageService), Vpw(this.storageService), this.logService.info(`[DefaultTsgoInternalExperiment] Installed '${wni}'`);
    } catch (i) {
      if ((await this.extensionManagementService.getInstalled()).some(s => Ean(s.identifier))) {
        Cni(this.storageService), this.logService.info(`[DefaultTsgoInternalExperiment] '${wni}' is installed after install error; treating as success. Original error: ${Yqm(i)}`);
        return;
      }
      this.logService.error(`[DefaultTsgoInternalExperiment] Failed to install '${wni}': ${Yqm(i)}`, i);
    }
  }
};
Tni.ID = "workbench.contrib.defaultTsgoInternalExperiment", Tni = re([C(0, Xs), C(1, zr), C(2, w8), C(3, aP), C(4, l0), C(5, _n), C(6, Gn)], Tni), ls(Tni.ID, Tni, ds.AfterRestored), I(), we(), wi(), _h(), Sn(), pr(), Xn(), ms(), wo(), jr(), Ks(), tH(), ES(), I();
var Xqm = "tsgo_disable_auto_imports_internal",
  Xpw = "js/ts.suggest.autoImports",
  Q6a = [Xpw, "typescript.suggest.autoImports", "javascript.suggest.autoImports"],
  Zqm = ["js/ts.experimental.useTsgo", "typescript.experimental.useTsgo"],
  Zpw = "typescript.native-preview.restart",
  Qqm = {
    overrides: Object.fromEntries(Q6a.map(e => [e, !1])),
    source: {
      id: "cursor.tsgoDisableAutoImportsInternalExperiment",
      displayName: "Cursor tsgo auto-imports internal experiment"
    }
  };
function Qpw(e) {
  for (const t of Q6a) {
    const n = e.inspect(t);
    if (n !== void 0) {
      if (hbn(n)) return !0;
      for (const i of n.overrideIdentifiers ?? []) {
        const r = e.inspect(t, {
          overrideIdentifier: i
        });
        if (r !== void 0 && hbn(r)) return !0;
      }
    }
  }
  return !1;
}
var Eni = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    if (super(), this.cursorAuthenticationService = e, this.experimentService = t, this.experimentRefreshService = n, this.extensionManagementService = i, this.configurationService = r, this.environmentService = s, this.commandService = o, this.logService = a, this.rerunRequested = !1, this.treatmentApplied = !1, this.defaultRegistered = !1, this.environmentService.isGlass && this.environmentService.glassWorkspaceRole === "agentWorkspace") return;
    this._register(this.experimentService.onDidChangeGates(l => {
      (l.changedGates === void 0 && l.changedExperiments === void 0 && l.changedConfigs === void 0 || l.changedExperiments?.has(Xqm)) && this.scheduleEvaluation();
    })), this._register(this.cursorAuthenticationService.onDidChangeTeamIds(() => {
      this.scheduleEvaluation();
    })), this._register(this.configurationService.onDidChangeConfiguration(l => {
      (Zqm.some(u => l.affectsConfiguration(u)) || Q6a.some(u => l.affectsConfiguration(u))) && this.scheduleEvaluation();
    })), this._register(this.extensionManagementService.onDidInstallExtensions(() => {
      this.scheduleEvaluation();
    })), this._register(this.extensionManagementService.onDidUninstallExtension(() => {
      this.scheduleEvaluation();
    }));
    const c = () => {
      this.scheduleEvaluation();
    };
    this.cursorAuthenticationService.addLoginChangedListener(c), this._register(en(() => this.cursorAuthenticationService.removeLoginChangedListener(c))), this.scheduleEvaluation();
  }
  dispose() {
    this.removeExperimentDefault(), super.dispose();
  }
  scheduleEvaluation() {
    if (this.evaluationInFlight !== void 0) {
      this.rerunRequested = !0;
      return;
    }
    this.rerunRequested = !1, this.evaluationInFlight = this.evaluateAndApply().catch(e => {
      this.logService.error("[DisableTsgoAutoImportsInternalExperiment] Failed to evaluate experiment", e);
    }).finally(() => {
      this.evaluationInFlight = void 0, this.rerunRequested && this.scheduleEvaluation();
    });
  }
  async evaluateAndApply() {
    if (!this.isEligibleForExperiment()) {
      await this.setTreatment(!1);
      return;
    }
    await this.experimentRefreshService.whenStartupRefreshComplete(), await this.experimentRefreshService.whenAuthChangeRefreshComplete();
    const e = await this.isNativePreviewInstalled();
    if (!this.isEligibleForExperiment() || !e) {
      await this.setTreatment(!1);
      return;
    }
    const t = this.experimentService.getExperimentParam(Xqm, "enabled", {
      disableExposureLog: !1
    });
    await this.setTreatment(t);
  }
  isEligibleForExperiment() {
    return this.cursorAuthenticationService.isAuthenticated() && this.cursorAuthenticationService.isAnysphereUser() && this.isTsgoEnabled() && !Qpw(this.configurationService);
  }
  isTsgoEnabled() {
    return Zqm.some(e => this.configurationService.getValue(e) === !0);
  }
  async isNativePreviewInstalled() {
    return (await this.extensionManagementService.getInstalled()).some(t => Ean(t.identifier));
  }
  async setTreatment(e) {
    this.treatmentApplied !== e && (await this.applyAutoImportsDefault(e), this.treatmentApplied = e);
  }
  async applyAutoImportsDefault(e) {
    const t = yn.as(gu.Configuration);
    e ? (t.registerDefaultConfigurations([Qqm]), this.defaultRegistered = !0) : this.removeExperimentDefault();
    try {
      await this.commandService.executeCommand(Zpw);
    } catch (n) {
      this.logService.info("[DisableTsgoAutoImportsInternalExperiment] Native preview restart was not available", n);
    }
  }
  removeExperimentDefault() {
    this.defaultRegistered && (yn.as(gu.Configuration).deregisterDefaultConfigurations([Qqm]), this.defaultRegistered = !1);
  }
};
Eni.ID = "workbench.contrib.disableTsgoAutoImportsInternalExperiment", Eni = re([C(0, Xs), C(1, zr), C(2, w8), C(3, aP), C(4, qt), C(5, nr), C(6, Wn), C(7, Gn)], Eni), ls(Eni.ID, Eni, ds.AfterRestored), I(), Vn(), ms(), jr();
var J6a = class {
  constructor(e, t) {
    e.isGlass && rJk(t);
  }
};
J6a = re([C(0, nr), C(1, _n)], J6a), ls("workbench.contrib.agentsWindowHoverSeen", J6a, ds.BlockStartup), I(), gn(), ii(), Hr(), we(), ut(), Uu(), ni(), dn(), sf(), Id(), Kw(), tr(), Vn(), em(), di(), ms(), ea(), BN(), rl(), I(), a9(), Wbe(), fB(), d0();
function Jpw(e, t, n) {
  if (e.type === "existing") {
    const l = e.environment;
    return {
      type: "workspace",
      id: l,
      displayName: bDo(l),
      repoUrls: t.length > 0 ? t : e.repoUrls ?? [],
      remoteAuthority: Jte(n, l)
    };
  }
  const i = e.environment;
  if (z0_(i)) return;
  const r = i.repoUrls !== void 0 && i.repoUrls.length > 0 ? i.repoUrls : [i.id],
    s = t.length > 0 ? qhe({
      orderedRepoUrls: t,
      preferredTransportUrls: r
    }) : qhe({
      orderedRepoUrls: r
    }),
    o = s.length > 0 ? s : qhe({
      orderedRepoUrls: [i.id]
    }),
    a = o[0];
  if (a === void 0) return;
  const c = typeof i.name == "string" ? i.name.trim() : "";
  return {
    type: "gitRepo",
    url: a.transportUrl,
    name: c.length > 0 ? c : iTt(a.identity),
    repoUrls: o.map(l => l.identity)
  };
}
I(), A_(), Kw(), di(), fB();
function Jqm(e, t) {
  return yR(t) !== void 0 || F8(e);
}
function emw(e, t, n, i) {
  return Jqm(e, t) ? n ?? i : e;
}
function tmw(e, t, n) {
  return e.length > 0 ? e : t.length > 0 ? t : n;
}
function nmw(e, t) {
  const n = new Set(t.map(i => BM(i)).filter(i => i.length > 0));
  return n.size === 0 ? !1 : e.some(i => n.has(BM(i)));
}
function imw(e) {
  if (!(e === void 0 || e.type !== "existing") && !F8(e.environment)) return e.environment;
}
function ezm(e, t) {
  if (e !== void 0 && e.id !== p$.id && !(yR(t) !== void 0 || F8(e))) {
    if (hp(e)) return {
      openable: {
        folderUri: e.uri
      },
      remoteAuthority: t
    };
    if (mk(e)) return {
      openable: {
        workspaceUri: e.configPath
      },
      remoteAuthority: t
    };
  }
}
JG(), N_(), M$e(), a9(), QG(), wo(), jr(), Ks(), Ul(), d0(), m9(), I(), ut(), Uu(), ni(), m9(), I(), dn(), m9();
var tzm = he.equals(lTt, !0),
  nzm = he.equals(lTt, !1),
  rmw = [{
    command: {
      id: hae,
      title: De(4790, "New Agents Window"),
      category: Kn.View,
      metadata: {
        description: "New Agents Window (Glass)"
      }
    },
    glassPresenceExpr: nzm,
    menuExtra: {
      group: "1_new",
      order: 3.5
    }
  }, {
    command: {
      id: hae,
      title: De(4791, "Switch to {0}", j6n),
      category: Kn.View,
      metadata: {
        description: "Switch to Agents Window (Glass)"
      }
    },
    glassPresenceExpr: tzm,
    menuExtra: {
      group: "1_new",
      order: 3.5
    }
  }];
function izm(e) {
  for (const t of rmw) Fn.appendMenuItem(e, {
    when: t.glassPresenceExpr,
    ...t.menuExtra,
    command: t.command
  });
}
function smw() {
  izm(Le.CommandPalette), izm(Le.MenubarFileMenu);
}
I(), ii(), eo(), di(), I(), $I(), Ls(), di();
var omw = "cursorAuth/accessToken";
function amw(e) {
  return e !== bl.NO_STORAGE && e !== bl.UNSPECIFIED;
}
function e4a(e) {
  return e !== void 0 && typeof e.name == "string" && e.isDraft !== !0 && e.isArchived !== !0 && e.isEphemeral !== !0;
}
function cmw(e) {
  const t = new Set(),
    n = [],
    i = r => {
      r === void 0 || S5(r) || t.has(r) || (t.add(r), n.push(r));
    };
  i(e.selectedComposerId);
  for (const r of e.lastFocusedComposerIds) i(r);
  for (const r of e.selectedComposerIds) i(r);
  for (const r of n) {
    const s = e.allComposers.find(o => o.composerId === r);
    if (e4a(s)) return s.composerId;
  }
}
function lmw(e) {
  return e.ownerAuthId === void 0 || S5(e.ownerAuthId) ? {
    eligible: !1,
    canPersistCodeData: !1,
    reason: "missing_auth"
  } : amw(e.privacyMode) ? {
    eligible: !0,
    canPersistCodeData: !0
  } : {
    eligible: !1,
    canPersistCodeData: !1,
    reason: "privacy"
  };
}
function umw(e) {
  return e?.createdFromBackgroundAgent !== void 0;
}
function dmw(e) {
  if (e) return "configPath" in e ? {
    id: e.id,
    configPath: e.configPath.toJSON()
  } : "uri" in e ? {
    id: e.id,
    uri: e.uri.toJSON()
  } : {
    id: e.id
  };
}
function hmw(e, t) {
  const {
    storageService: n,
    environmentService: i,
    composerDataService: r,
    agentLayoutService: s,
    cursorAuthenticationService: o,
    workspaceContextService: a
  } = e;
  try {
    if (i.isGlass) return;
    const c = n.get(omw, -1),
      l = c ? o.getAuthIdFromToken(c) : void 0,
      u = o.granularPrivacyModeRawEnum();
    if (!lmw({
      privacyMode: u,
      ownerAuthId: l
    }).eligible || l === void 0 || l.trim() === "") return;
    const p = f3a({
        activeComposer: s.getActiveComposer(),
        scanAllComposersForBackgroundAgentId: G => r.scanAllComposersForBackgroundAgentId(G)
      }),
      g = cmw({
        selectedComposerId: t.explicitComposerId ?? r.selectedComposerId,
        lastFocusedComposerIds: r.getLastFocusedComposerIds(),
        selectedComposerIds: r.selectedComposerIds,
        allComposers: r.allComposersData.allComposers
      }),
      f = r.allComposersData.allComposers,
      v = t.explicitComposerId === void 0 ? void 0 : f.find(G => G.composerId === t.explicitComposerId),
      b = e4a(v) ? v.composerId : void 0,
      y = t.explicitComposerId !== void 0 && t.explicitComposerId.trim() !== "" && v === void 0 ? t.explicitComposerId : void 0,
      w = p === void 0 ? void 0 : f.find(G => G.composerId === p),
      E = e4a(w) ? w.composerId : void 0,
      x = p !== void 0 && w === void 0 ? p : void 0,
      A = t.explicitComposerId !== void 0 ? b ?? y : p !== void 0 ? E ?? x : g,
      M = A === void 0 ? void 0 : r.allComposersData.allComposers.find(G => G.composerId === A),
      D = umw(M),
      L = fS(a.getWorkspace()),
      O = L.id !== p$.id ? dmw(L) : void 0,
      F = zn(),
      H = Date.now();
    return {
      launchId: F,
      capturedAtMs: H,
      source: t.source,
      ownerAuthId: l,
      ...(A !== void 0 ? {
        agentId: A
      } : {}),
      ...(O !== void 0 ? {
        workspaceIdentifier: O
      } : {}),
      ...(D ? {
        isCloudIdeAgent: !0
      } : {})
    };
  } catch (c) {
    Vr(c);
    return;
  }
}
var pmw = new Set(["topbar_cta_button", "command_palette_or_file_menu", "credit_grant_banner", "sidebar_workspace_menu", "file_tab_context_menu", "unknown"]);
function mmw(e) {
  const t = e?.source;
  return t === void 0 ? "command_palette_or_file_menu" : typeof t == "string" && pmw.has(t) ? t : "unknown";
}
var gmw = "ide_command_palette_or_file_menu",
  fmw = [0, 100, 250, 500, 1e3];
function NDr(e, t) {
  e.trackEvent("agents_window.opened", {
    source: t
  });
}
function vmw(e) {
  return "configPath" in e ? {
    id: e.id,
    configPath: e.configPath.toJSON()
  } : "uri" in e ? {
    id: e.id,
    uri: e.uri.toJSON()
  } : {
    id: e.id
  };
}
function _mw(e) {
  const t = fS(e.getWorkspace());
  return t.id === p$.id ? void 0 : t;
}
var bmw = new Mt(lTt, !1),
  ymw = new Mt(pPo, !1),
  Smw = new Mt(aBh, !1);
function Ini(e) {
  return e.isGlass === !0;
}
function kmw(e) {
  const t = e.get(yd),
    n = e.get(_n);
  return {
    nativeHostService: t,
    hostService: e.get(ec),
    structuredLogService: e.get(Yh),
    handoffPrepareServices: {
      storageService: n,
      environmentService: e.get(nr),
      composerDataService: e.get(Qs),
      agentLayoutService: e.get(LN),
      cursorAuthenticationService: e.get(Xs),
      workspaceContextService: e.get(ei)
    }
  };
}
function ODr(e) {
  return {
    nativeHostService: e.get(yd)
  };
}
async function rzm(e) {
  try {
    const n = (await e.getWindows({
      includeAuxiliaryWindows: !1
    })).find(s => Ini(s));
    if (n) return await e.focusWindow({
      targetWindowId: n.id,
      force: !0
    }), n.id;
    await e.openGlassWindow();
    const r = (await e.getWindows({
      includeAuxiliaryWindows: !1
    })).find(s => Ini(s));
    return r && (await e.focusWindow({
      targetWindowId: r.id,
      force: !0
    })), r?.id;
  } catch {
    return;
  }
}
async function wmw({
  hostService: e,
  structuredLogService: t,
  windowId: n,
  deeplinkUrl: i
}) {
  let r;
  for (const s of fmw) {
    s > 0 && (await $l(s));
    try {
      const o = await e.cursorRunActionInWindow({
        windowId: n,
        actionId: bBh,
        args: {
          uri: i
        },
        waitForResult: !0
      });
      if (o === !0) return;
      if (o === void 0) {
        r = new Error("Agents window deeplink routing IPC returned no result");
        break;
      }
      r = new Error(`Agents window deeplink routing returned ${String(o)}`);
      continue;
    } catch (o) {
      r = o;
    }
  }
  t.warn("composer", "Failed to route deeplink into Agents window", {
    subkey: "glass_deeplink_routing_failed",
    error: r
  });
}
async function t4a(e, t) {
  const n = e.get(Yo),
    i = e.get(ec),
    r = e.get(yd),
    s = e.get(Yh),
    o = t.startupHandoff ? t.handoffAgentComposerId : void 0,
    a = t.startupHandoff ? await Cmw(kmw(e), {
      explicitComposerId: o,
      source: t.source
    }) : (await FDr(ODr(e))) !== void 0;
  if (a && NDr(n, t.source), a && t.deeplinkUrl !== void 0) {
    const c = await rzm(r);
    if (typeof c != "number") {
      s.warn("composer", "Skipping deeplink routing: could not resolve Agents window", {
        subkey: "glass_deeplink_missing_glass_window"
      });
      return;
    }
    await wmw({
      hostService: i,
      structuredLogService: s,
      windowId: c,
      deeplinkUrl: t.deeplinkUrl
    });
  }
}
async function Cmw(e, t) {
  const {
    nativeHostService: n,
    hostService: i,
    structuredLogService: r,
    handoffPrepareServices: s
  } = e;
  let o;
  try {
    o = (await n.getWindows({
      includeAuxiliaryWindows: !1
    })).find(l => Ini(l));
  } catch {}
  if (o) {
    if (await n.focusWindow({
      targetWindowId: o.id,
      force: !0
    }), t) {
      const c = _mw(s.workspaceContextService);
      if (c) try {
        await i.cursorRunActionInWindow({
          windowId: o.id,
          actionId: "glass.applyIdeWorkspaceHandoff",
          args: {
            workspaceIdentifier: vmw(c)
          }
        });
      } catch (l) {
        r.warn("composer", "Failed to apply IDE workspace handoff in existing Agents window", {
          subkey: "existing_glass_workspace_handoff_failed",
          error: l
        });
      }
    }
    return !0;
  }
  const a = t ? hmw(s, {
    source: t.source,
    explicitComposerId: t.explicitComposerId
  }) : void 0;
  try {
    await n.openGlassWindow({
      glassLaunchIntent: a
    });
    const l = (await n.getWindows({
      includeAuxiliaryWindows: !1
    })).find(u => Ini(u));
    return l && (await n.focusWindow({
      targetWindowId: l.id,
      force: !0
    })), l !== void 0;
  } catch {
    return !1;
  }
}
async function FDr(e) {
  return rzm(e.nativeHostService);
}
async function Tmw(e, t) {
  try {
    return await e.hostService.cursorRunActionInWindow({
      windowId: t.glassWindowId,
      actionId: "glass.newAgent",
      args: {
        source: "ide_in_app_ad",
        cloudRepoUrls: t.preferredRepoUrl === void 0 ? [] : [t.preferredRepoUrl]
      },
      waitForResult: !0
    }), !0;
  } catch (n) {
    return e.structuredLogService.warn("composer", "Failed to route start-cloud-agent request into Agents window", {
      subkey: "start_cloud_agent_glass_routing_failed",
      error: n
    }), !1;
  }
}
var n4a = class extends Ee {
  constructor(e, t) {
    super();
    const n = bmw.bindTo(e);
    let i = 0;
    const r = async () => {
        const o = ++i;
        try {
          const a = await t.getWindows({
            includeAuxiliaryWindows: !1
          });
          if (o !== i) return;
          n.set(a.some(c => Ini(c)));
        } catch {
          if (o !== i) return;
          n.set(!1);
        }
      },
      s = () => {
        r();
      };
    s(), this._register(t.onDidOpenMainWindow(() => s())), this._register(t.onDidFocusMainOrAuxiliaryWindow(() => s())), this._register(t.onDidBlurMainOrAuxiliaryWindow(() => s()));
  }
};
n4a = re([C(0, Tn), C(1, yd)], n4a), ls("workbench.contrib.glassWindowPresence", n4a, ds.BlockStartup);
var i4a = class extends Ee {
  constructor(e, t) {
    super();
    const n = ymw.bindTo(t),
      i = () => {
        n.set(e.checkFeatureGate(hPo, {
          disableExposureLog: !0
        }));
      };
    i(), this._register(e.onDidChangeGates(r => {
      r.changedGates?.has(hPo) && i();
    }));
  }
};
i4a = re([C(0, zr), C(1, Tn)], i4a), ls("workbench.contrib.glassOpenAgentInWindowGate", i4a, ds.BlockStartup);
var r4a = class extends Ee {
  constructor(e, t) {
    super();
    const n = Smw.bindTo(t),
      i = () => {
        n.set(arr({
          legacyAutomationsEnabled: e.checkFeatureGate(bKt, {
            disableExposureLog: !0
          }),
          rolloutEnabled: e.checkFeatureGate(yKt, {
            disableExposureLog: !0
          })
        }) || e.checkFeatureGate(G6n, {
          disableExposureLog: !0
        }));
      };
    i(), this._register(e.onDidChangeGates(r => {
      (r.changedGates === void 0 || r.changedGates.has(bKt) || r.changedGates.has(yKt) || r.changedGates.has(G6n)) && i();
    }));
  }
};
r4a = re([C(0, zr), C(1, Tn)], r4a), ls("workbench.contrib.glassAutomationsUiGate", r4a, ds.BlockStartup);
var szm = class Cig extends vt {
  constructor() {
    super({
      id: Cig.ID,
      title: De(4794, "New Agents Window"),
      category: Kn.View,
      metadata: {
        description: "New Agents Window (Glass)"
      },
      f1: !1,
      precondition: nzm
    });
  }
  async run(t) {
    await t4a(t, {
      startupHandoff: !0,
      source: "ide_new_agents_window_action"
    });
  }
};
szm.ID = lBh;
var Emw = szm,
  ozm = class Tig extends vt {
    constructor() {
      super({
        id: Tig.ID,
        title: De(4795, "Developer: New Additional Agents Window"),
        category: Kn.Developer,
        metadata: {
          description: "Developer: open an additional Agents window while running --glass."
        },
        f1: !0,
        menu: {
          id: Le.CommandPalette,
          when: he.and(wg, nI)
        },
        precondition: he.and(wg, nI)
      });
    }
    async run(t) {
      await t.get(yd).openGlassWindow({
        forceNewWindow: !0
      });
    }
  };
ozm.ID = uBh;
var Imw = ozm,
  azm = class Eig extends vt {
    constructor() {
      super({
        id: Eig.ID,
        title: De(4796, "Switch to {0}", j6n),
        category: Kn.View,
        metadata: {
          description: "Switch to Agents Window (Glass)"
        },
        f1: !1,
        precondition: tzm
      });
    }
    async run(t) {
      await t4a(t, {
        startupHandoff: !1,
        source: "ide_switch_to_agents_window_action"
      });
    }
  };
azm.ID = dBh;
var xmw = azm,
  czm = class Iig extends vt {
    constructor() {
      super({
        id: Iig.ID,
        title: De(4797, "Open or Focus {0}", j6n),
        category: Kn.View,
        metadata: {
          description: "Open or Focus Agents Window (Glass)"
        },
        f1: !1,
        keybinding: {
          primary: Me.CtrlCmd | Me.Alt | ve.KeyN,
          weight: 200,
          when: nI.negate()
        }
      });
    }
    async run(t, n) {
      const i = n,
        r = typeof i?.agentsWindowOpenSource == "string" ? i.agentsWindowOpenSource : gmw,
        s = typeof i?.deeplinkUrl == "string" ? i.deeplinkUrl : void 0,
        o = typeof i?.startupHandoff == "boolean" ? i.startupHandoff : s === void 0;
      let a;
      if (o) {
        const c = t.get(LN),
          l = t.get(Qs);
        a = typeof i?.handoffAgentComposerId == "string" ? i.handoffAgentComposerId : f3a({
          activeComposer: c.getActiveComposer(),
          scanAllComposersForBackgroundAgentId: u => l.scanAllComposersForBackgroundAgentId(u)
        });
      }
      await t4a(t, {
        startupHandoff: o,
        source: r,
        handoffAgentComposerId: a,
        deeplinkUrl: s
      });
    }
  };
czm.ID = hae;
var Amw = czm;
function Rmw(e, t, n, i) {
  const r = Jpw(n.targetEnvironment, i, t);
  if (r === void 0) return;
  const {
    primarySiblings: s
  } = e.getProjectSiblingSections({
    selectedTarget: r
  });
  for (const o of s) {
    if (o.type !== "workspace") continue;
    const a = o.project.workspaceIdentifier;
    if (Jte(t, a) === void 0) return a;
  }
}
var lzm = class xig extends vt {
  constructor() {
    super({
      id: xig.ID,
      title: De(4798, "Open or Focus IDE"),
      category: Kn.View,
      metadata: {
        description: "Open or focus the editor (IDE) window from the Agents window."
      },
      f1: !1
    });
  }
  async run(t, n) {
    t.get(Yo).trackEvent("glass.ide_window.opened", {
      source: mmw(n)
    });
    const i = t.get(ec);
    try {
      if (t.get(Tn).getContextKeyValue(nI.key) === !0) {
        const r = t.get($f),
          s = t.get(B8).getActiveAgentId(),
          o = s !== void 0 ? r.getAgentHeader(s) : r.getEmptyStateDraft().header,
          c = o?.privateWorkerId?.value !== void 0 && RJp(o) !== void 0 && !MJp(o, t.get(G2)) ? void 0 : o?.environment.value,
          l = c === void 0 ? void 0 : Jte(t.get(G2), c);
        let u, h;
        if (o !== void 0 && Jqm(c, l)) {
          const b = t.get(Spa),
            y = tmw(RNe(o.trackedGitRepos.value), o.targetEnvironment.type === "new" ? o.targetEnvironment.environment.repoUrls ?? [] : [], c === void 0 ? [] : b.getWorkspaceRepoUrls(c)),
            w = t.get(G2),
            E = Rmw(t.get(vUn), w, o, y);
          u = b.findMaterializedLocalWorkspace((x, A) => nmw(A, y), fS(t.get(ei).getWorkspace())) ?? E, h = MJp(o, w) ? RJp(o) : void 0;
        }
        const p = emw(c, l, u, h),
          g = t.get(G2),
          f = p === void 0 ? void 0 : Jte(g, p);
        let v = ezm(p, f);
        if (v === void 0) {
          const b = imw(o?.targetEnvironment),
            y = b === void 0 ? void 0 : Jte(g, b);
          v = ezm(b, y);
        }
        if (v !== void 0 && (await i.cursorOpenWindow([v.openable], {
          forceNewWindow: !0,
          cursorForceNewWindow: !0,
          remoteAuthority: v.remoteAuthority,
          cursorOpenSource: "glass_open_or_focus_editor_window"
        })).length > 0) return;
      }
    } catch (r) {
      Vr(r);
    }
    try {
      await i.cursorFocusOrOpenEditorWindow();
    } catch (r) {
      Vr(r);
    }
  }
};
lzm.ID = hBh;
var Mmw = lzm,
  uzm = class Aig extends vt {
    constructor() {
      super({
        id: Aig.ID,
        title: De(4799, "Open Glass and Switch Model"),
        category: Kn.View,
        metadata: {
          description: "Opens or focuses the Glass window, then runs switch-to-model there."
        },
        f1: !1
      });
    }
    async run(t, n) {
      const i = n,
        r = typeof i?.source == "string" ? i.source : "unknown",
        s = t.get(ec),
        o = t.get(Yh),
        a = t.get(pi),
        c = t.get(Yo),
        l = ODr(t),
        u = await FDr(l);
      if (typeof u != "number") {
        o.warn("composer", "Skipping switchToModelSlug: could not open or resolve Agents window", {
          subkey: "switch_to_model_slug_missing_glass_window"
        }), a.notify({
          message: k(4792, null),
          severity: _i.Warning
        });
        return;
      }
      NDr(c, r);
      const h = {
        ...(typeof i?.modelSlug == "string" ? {
          modelSlug: i.modelSlug
        } : {}),
        ...(typeof i?.modelIdWithParams == "string" ? {
          modelIdWithParams: i.modelIdWithParams
        } : {})
      };
      try {
        await s.cursorRunActionInWindow({
          windowId: u,
          actionId: "cursorai.action.switchToModelSlug",
          args: h
        });
      } catch (p) {
        o.warn("composer", "Failed switchToModelSlug clientType=glass routing", {
          subkey: "switch_to_model_slug_glass_routing_failed",
          error: p
        }), a.notify({
          message: k(4793, null),
          severity: _i.Warning
        });
      }
    }
  };
uzm.ID = V6n;
var Dmw = uzm,
  dzm = class Rig extends vt {
    constructor() {
      super({
        id: Rig.ID,
        title: De(4800, "Open Glass and Change to Multitask"),
        category: Kn.View,
        metadata: {
          description: "Opens or focuses the Glass window, then selects Multitask mode there."
        },
        f1: !1
      });
    }
    async run(t, n) {
      const i = n,
        r = typeof i?.agentsWindowOpenSource == "string" ? i.agentsWindowOpenSource : "unknown",
        s = t.get(ec),
        o = t.get(Yh),
        a = t.get(Yo),
        c = ODr(t),
        l = await FDr(c);
      if (typeof l != "number") {
        o.warn("composer", "Skipping changeToMultitask: could not open or resolve Agents window", {
          subkey: "change_to_multitask_missing_glass_window"
        });
        return;
      }
      NDr(a, r);
      try {
        await s.cursorRunActionInWindow({
          windowId: l,
          actionId: "glass.changeToMultitask",
          args: {}
        });
      } catch (u) {
        o.warn("composer", "Failed to run changeToMultitask in Agents window", {
          subkey: "change_to_multitask_glass_routing_failed",
          error: u
        });
      }
    }
  };
dzm.ID = mPo;
var Pmw = dzm,
  Lmw = "cloud_agents_ide_ad",
  hzm = class Mig extends vt {
    constructor() {
      super({
        id: Mig.ID,
        title: De(4801, "Open Agents Window and Start Cloud Agent"),
        category: Kn.View,
        metadata: {
          description: "Opens or focuses the Agents Window, then starts a new agent in the Cloud runtime."
        },
        f1: !1
      });
    }
    async run(t, n) {
      const i = n,
        r = typeof i?.agentsWindowOpenSource == "string" ? i.agentsWindowOpenSource : "unknown",
        s = t.get(vT),
        o = t.get(ec),
        a = t.get(Yh),
        c = t.get(Yo),
        l = a0(s.getAvailableRemotes().preferred?.url ?? ""),
        u = l.length > 0 ? l : void 0,
        h = await FDr(ODr(t));
      if (typeof h != "number") {
        a.warn("composer", "Skipping start-cloud-agent routing: could not open or resolve Agents window", {
          subkey: "start_cloud_agent_missing_glass_window"
        });
        return;
      }
      NDr(c, r), (await Tmw({
        hostService: o,
        structuredLogService: a
      }, {
        glassWindowId: h,
        preferredRepoUrl: u
      })) && c.trackEvent("in_app_ad.cloud_agent_cta_routed", {
        adId: Lmw,
        outcome: "cloud_target",
        hasPreferredRepo: u !== void 0
      });
    }
  };
hzm.ID = gPo;
var Nmw = hzm;
Ye(Emw), Ye(Imw), Ye(xmw), Ye(Amw), Ye(Mmw), smw(), Ye(Dmw), Ye(Pmw), Ye(Nmw);
var pzm = class Dig extends vt {
  constructor() {
    super({
      id: Dig.ID,
      title: {
        value: "Update Glass macOS window controls height",
        original: "Update Glass macOS window controls height"
      }
    });
  }
  async run(t, n) {
    const i = t.get(yd);
    if (!n || typeof n.targetWindowId != "number" || typeof n.height != "number") throw new Error("targetWindowId and height are required for updateGlassMacWindowControlsHeight");
    await i.updateWindowControls({
      targetWindowId: n.targetWindowId,
      height: n.height,
      insetButtons: n.insetButtons === !0
    });
  }
};
pzm.ID = pBh;
var Omw = pzm;
Ye(Omw);
var mzm = class Pig extends vt {
  constructor() {
    super({
      id: Pig.ID,
      title: {
        value: "Update Glass Windows window controls",
        original: "Update Glass Windows window controls"
      }
    });
  }
  async run(t, n) {
    const i = t.get(yd);
    if (!n || typeof n.targetWindowId != "number" || typeof n.backgroundColor != "string" || typeof n.foregroundColor != "string" || typeof n.height != "number") throw new Error("targetWindowId, backgroundColor, foregroundColor, and height are required for updateGlassWindowsWindowControls");
    await i.updateWindowControls({
      targetWindowId: n.targetWindowId,
      backgroundColor: n.backgroundColor,
      foregroundColor: n.foregroundColor,
      height: n.height
    });
  }
};
mzm.ID = mBh;
var Fmw = mzm;
Ye(Fmw);
function BDr(e) {
  if (!e || typeof e.targetWindowId != "number") throw new Error("targetWindowId is required for glass window controls");
  return e.targetWindowId;
}
var gzm = class Lig extends vt {
  constructor() {
    super({
      id: Lig.ID,
      title: {
        value: "Minimize Agents window",
        original: "Minimize Agents window"
      }
    });
  }
  async run(t, n) {
    await t.get(yd).minimizeWindow({
      targetWindowId: BDr(n)
    });
  }
};
gzm.ID = gBh;
var Bmw = gzm,
  fzm = class Nig extends vt {
    constructor() {
      super({
        id: Nig.ID,
        title: {
          value: "Maximize Agents window",
          original: "Maximize Agents window"
        }
      });
    }
    async run(t, n) {
      await t.get(yd).maximizeWindow({
        targetWindowId: BDr(n)
      });
    }
  };
fzm.ID = fBh;