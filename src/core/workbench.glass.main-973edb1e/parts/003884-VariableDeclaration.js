var Tro = "cursor.glassDefaultOnLogin.handledAtMs",
  LKx = 3e4,
  jtr = class extends at {
    constructor(t, e, n, i, r) {
      if (super(), r.shadowWindowForWorkspaceId) return;
      let s = t.isAuthenticated(),
        o = "idle";
      const a = l => {
        const c = s;
        s = l, !(!l || c || o !== "idle") && (o = "handling", (async () => {
          try {
            o = (await this.handleFreshLogin(e, n, i)) ? "handled" : "idle";
          } catch (u) {
            i.error("[GlassDefaultOnLogin] Failed to handle fresh login", u), o = "idle";
          }
        })());
      };
      t.addLoginChangedListener(a), this._register(On(() => t.removeLoginChangedListener(a)));
    }
    async handleFreshLogin(t, e, n) {
      const i = e.getNumber(Tro, -1, 0),
        r = Date.now();
      if (i > 0 && r - i < LKx) return !1;
      e.store(Tro, r, -1, 1);
      try {
        await t.openGlassWindow();
      } catch (s) {
        return e.getNumber(Tro, -1, 0) === r && e.remove(Tro, -1), n.error("[GlassDefaultOnLogin] Failed to open Agents window after login", s), !1;
      }
      try {
        await t.closeWindow();
      } catch (s) {
        n.error("[GlassDefaultOnLogin] Failed to close IDE window after opening Agents window", s);
      }
      return !0;
    }
  };
jtr.ID = "workbench.contrib.glassDefaultOnLogin", jtr = Ae([F(0, ts), F(1, Ah), F(2, yi), F(3, Ni), F(4, cs)], jtr), Wo(jtr.ID, jtr, Ho.AfterRestored, {
  disableInGlass: !0
}), E(), fo(), bi(), Ve(), By(), Xi(), er(), sa(), Rs(), bs(), CF(), FA(), E(), ba(), n5();
var OKx = "default_tsgo_internal",
  $tr = "typescriptteam.native-preview",
  lay = "defaultTsgoInternal.nativePreviewSeenInstalled",
  Bfu = "defaultTsgoInternal.nativePreviewAutoInstalled",
  cay = "defaultTsgoInternal.nativePreviewUserUninstalled";
function sGn(t) {
  return Cfn.some(e => Yc(t, {
    id: e
  }));
}
function Htr(t) {
  t.store(lay, !0, -1, 0);
}
function FKx(t) {
  return t.getBoolean(lay, -1, !1);
}
function BKx(t) {
  t.store(Bfu, !0, -1, 0);
}
function UKx(t) {
  return t.getBoolean(Bfu, -1, !1);
}
function jKx(t) {
  t.remove(Bfu, -1);
}
function $Kx(t) {
  t.store(cay, !0, -1, 0);
}
function HKx(t) {
  return t.getBoolean(cay, -1, !1);
}
function uay(t) {
  const e = sg(t),
    n = (() => {
      if (t instanceof GB || t && typeof t == "object" && "code" in t && typeof t.code == "string") return t.code;
      if (t instanceof Error && t.name && t.name !== "Error") return t.name;
    })();
  return n ? `${n}: ${e}` : e;
}
var Wtr = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this.cursorAuthenticationService = t, this.experimentService = e, this.experimentRefreshService = n, this.extensionManagementService = i, this.extensionGalleryService = r, this.storageService = s, this.logService = o, this._register(this.experimentService.onDidChangeGates(() => {
      this.scheduleEvaluation();
    })), this._register(this.cursorAuthenticationService.onDidChangeTeamIds(() => {
      this.scheduleEvaluation();
    }));
    const a = l => {
      l && this.scheduleEvaluation();
    };
    this.cursorAuthenticationService.addLoginChangedListener(a), this._register(On(() => this.cursorAuthenticationService.removeLoginChangedListener(a))), this._register(this.extensionManagementService.onDidInstallExtensions(l => {
      for (const c of l) !c.error && c.local && sGn(c.local.identifier) && Htr(this.storageService);
    })), this._register(this.extensionManagementService.onDidUninstallExtension(l => {
      l.error || !sGn(l.identifier) || UKx(this.storageService) && ($Kx(this.storageService), jKx(this.storageService), this.logService.info("[DefaultTsgoInternalExperiment] User uninstalled auto-installed native preview; skipping future installs"));
    })), this.scheduleEvaluation();
  }
  scheduleEvaluation() {
    this._evaluationInFlight || (this._evaluationInFlight = this.evaluateAndApply().catch(t => {
      this.logService.error("[DefaultTsgoInternalExperiment] Failed to evaluate experiment", t);
    }).finally(() => {
      this._evaluationInFlight = void 0;
    }));
  }
  async evaluateAndApply() {
    !this.cursorAuthenticationService.isAuthenticated() || !this.cursorAuthenticationService.isAnysphereUser() || (await this.experimentRefreshService.whenStartupRefreshComplete(), await this.experimentRefreshService.whenAuthChangeRefreshComplete(), await this.shouldSkipBecauseNativePreviewWasInstalledBefore()) || HKx(this.storageService) || !this.experimentService.checkFeatureGate(OKx, {
      disableExposureLog: !1
    }) || (await this.installNativePreviewIfNeeded());
  }
  async shouldSkipBecauseNativePreviewWasInstalledBefore() {
    return FKx(this.storageService) ? !0 : (await this.extensionManagementService.getInstalled()).some(n => sGn(n.identifier)) ? (Htr(this.storageService), !0) : !1;
  }
  async installNativePreviewIfNeeded() {
    if ((await this.extensionManagementService.getInstalled()).some(i => sGn(i.identifier))) {
      Htr(this.storageService);
      return;
    }
    const e = await this.extensionManagementService.getTargetPlatform(),
      [n] = await this.extensionGalleryService.getExtensions([{
        id: $tr
      }], {
        compatible: !0,
        targetPlatform: e
      }, Qs.None);
    if (!n) {
      this.logService.warn(`[DefaultTsgoInternalExperiment] Could not find gallery extension '${$tr}'`);
      return;
    }
    try {
      await this.extensionManagementService.installFromGallery(n, {
        isApplicationScoped: !0,
        donotIncludePackAndDependencies: !0,
        context: {
          [i4e]: !0
        }
      }), Htr(this.storageService), BKx(this.storageService), this.logService.info(`[DefaultTsgoInternalExperiment] Installed '${$tr}'`);
    } catch (i) {
      if ((await this.extensionManagementService.getInstalled()).some(s => sGn(s.identifier))) {
        Htr(this.storageService), this.logService.info(`[DefaultTsgoInternalExperiment] '${$tr}' is installed after install error; treating as success. Original error: ${uay(i)}`);
        return;
      }
      this.logService.error(`[DefaultTsgoInternalExperiment] Failed to install '${$tr}': ${uay(i)}`, i);
    }
  }
};
Wtr.ID = "workbench.contrib.defaultTsgoInternalExperiment", Wtr = Ae([F(0, ts), F(1, Pr), F(2, AO), F(3, NG), F(4, $D), F(5, yi), F(6, Ni)], Wtr), Wo(Wtr.ID, Wtr, Ho.AfterRestored), E(), Ve(), ds(), Jf(), ur(), To(), Xi(), sa(), Rs(), ao(), bs(), CF(), FA(), E();
var day = "tsgo_disable_auto_imports_internal",
  WKx = "js/ts.suggest.autoImports",
  Ufu = [WKx, "typescript.suggest.autoImports", "javascript.suggest.autoImports"],
  hay = ["js/ts.experimental.useTsgo", "typescript.experimental.useTsgo"],
  GKx = "typescript.native-preview.restart",
  pay = {
    overrides: Object.fromEntries(Ufu.map(t => [t, !1])),
    source: {
      id: "cursor.tsgoDisableAutoImportsInternalExperiment",
      displayName: "Cursor tsgo auto-imports internal experiment"
    }
  };
function qKx(t) {
  for (const e of Ufu) {
    const n = t.inspect(e);
    if (n !== void 0) {
      if (qni(n)) return !0;
      for (const i of n.overrideIdentifiers ?? []) {
        const r = t.inspect(e, {
          overrideIdentifier: i
        });
        if (r !== void 0 && qni(r)) return !0;
      }
    }
  }
  return !1;
}
var Gtr = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    if (super(), this.cursorAuthenticationService = t, this.experimentService = e, this.experimentRefreshService = n, this.extensionManagementService = i, this.configurationService = r, this.environmentService = s, this.commandService = o, this.logService = a, this.rerunRequested = !1, this.treatmentApplied = !1, this.defaultRegistered = !1, this.environmentService.isGlass && this.environmentService.glassWorkspaceRole === "agentWorkspace") return;
    this._register(this.experimentService.onDidChangeGates(c => {
      (c.changedGates === void 0 && c.changedExperiments === void 0 && c.changedConfigs === void 0 || c.changedExperiments?.has(day)) && this.scheduleEvaluation();
    })), this._register(this.cursorAuthenticationService.onDidChangeTeamIds(() => {
      this.scheduleEvaluation();
    })), this._register(this.configurationService.onDidChangeConfiguration(c => {
      (hay.some(u => c.affectsConfiguration(u)) || Ufu.some(u => c.affectsConfiguration(u))) && this.scheduleEvaluation();
    })), this._register(this.extensionManagementService.onDidInstallExtensions(() => {
      this.scheduleEvaluation();
    })), this._register(this.extensionManagementService.onDidUninstallExtension(() => {
      this.scheduleEvaluation();
    }));
    const l = () => {
      this.scheduleEvaluation();
    };
    this.cursorAuthenticationService.addLoginChangedListener(l), this._register(On(() => this.cursorAuthenticationService.removeLoginChangedListener(l))), this.scheduleEvaluation();
  }
  dispose() {
    this.removeExperimentDefault(), super.dispose();
  }
  scheduleEvaluation() {
    if (this.evaluationInFlight !== void 0) {
      this.rerunRequested = !0;
      return;
    }
    this.rerunRequested = !1, this.evaluationInFlight = this.evaluateAndApply().catch(t => {
      this.logService.error("[DisableTsgoAutoImportsInternalExperiment] Failed to evaluate experiment", t);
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
    const t = await this.isNativePreviewInstalled();
    if (!this.isEligibleForExperiment() || !t) {
      await this.setTreatment(!1);
      return;
    }
    const e = this.experimentService.getExperimentParam(day, "enabled", {
      disableExposureLog: !1
    });
    await this.setTreatment(e);
  }
  isEligibleForExperiment() {
    return this.cursorAuthenticationService.isAuthenticated() && this.cursorAuthenticationService.isAnysphereUser() && this.isTsgoEnabled() && !qKx(this.configurationService);
  }
  isTsgoEnabled() {
    return hay.some(t => this.configurationService.getValue(t) === !0);
  }
  async isNativePreviewInstalled() {
    return (await this.extensionManagementService.getInstalled()).some(e => sGn(e.identifier));
  }
  async setTreatment(t) {
    this.treatmentApplied !== t && (await this.applyAutoImportsDefault(t), this.treatmentApplied = t);
  }
  async applyAutoImportsDefault(t) {
    const e = Ui.as(_p.Configuration);
    t ? (e.registerDefaultConfigurations([pay]), this.defaultRegistered = !0) : this.removeExperimentDefault();
    try {
      await this.commandService.executeCommand(GKx);
    } catch (n) {
      this.logService.info("[DisableTsgoAutoImportsInternalExperiment] Native preview restart was not available", n);
    }
  }
  removeExperimentDefault() {
    this.defaultRegistered && (Ui.as(_p.Configuration).deregisterDefaultConfigurations([pay]), this.defaultRegistered = !1);
  }
};
Gtr.ID = "workbench.contrib.disableTsgoAutoImportsInternalExperiment", Gtr = Ae([F(0, ts), F(1, Pr), F(2, AO), F(3, NG), F(4, fi), F(5, cs), F(6, sr), F(7, Ni)], Gtr), Wo(Gtr.ID, Gtr, Ho.AfterRestored), E(), er(), sa(), ao();
var jfu = class {
  constructor(t, e) {
    t.isGlass && HBx(e);
  }
};
jfu = Ae([F(0, cs), F(1, yi)], jfu), Wo("workbench.contrib.agentsWindowHoverSeen", jfu, Ho.BlockStartup), E(), Xn(), bi(), Oa(), Ve(), Lt(), Wm(), ss(), Vi(), A_(), ug(), S_(), Gs(), er(), jm(), wr(), sa(), Ss(), mI(), Hl(), yZl(), E(), vb(), fV(), i1(), Bh();
function zKx(t, e, n) {
  if (t.type === "existing") {
    const c = t.environment;
    return {
      type: "workspace",
      id: c,
      displayName: RF(c),
      repoUrls: e.length > 0 ? e : t.repoUrls ?? [],
      remoteAuthority: N0(n, c)
    };
  }
  const i = t.environment;
  if (_Yk(i)) return;
  const r = i.repoUrls !== void 0 && i.repoUrls.length > 0 ? i.repoUrls : [i.id],
    s = e.length > 0 ? fG({
      orderedRepoUrls: e,
      preferredTransportUrls: r
    }) : fG({
      orderedRepoUrls: r
    }),
    o = s.length > 0 ? s : fG({
      orderedRepoUrls: [i.id]
    }),
    a = o[0];
  if (a === void 0) return;
  const l = typeof i.name == "string" ? i.name.trim() : "";
  return {
    type: "gitRepo",
    url: a.transportUrl,
    name: l.length > 0 ? l : FC(a.identity),
    repoUrls: o.map(c => c.identity)
  };
}
E(), mp(), S_(), wr(), i1();
function may(t, e) {
  return v2(e) !== void 0 || _b(t);
}
function VKx(t, e, n, i) {
  return may(t, e) ? n ?? i : t;
}
function KKx(t, e, n) {
  return t.length > 0 ? t : e.length > 0 ? e : n;
}
function YKx(t, e) {
  const n = new Set(e.map(i => tf(i)).filter(i => i.length > 0));
  return n.size === 0 ? !1 : t.some(i => n.has(tf(i)));
}
function XKx(t) {
  if (!(t === void 0 || t.type !== "existing") && !_b(t.environment)) return t.environment;
}
function fay(t, e) {
  if (t !== void 0 && t.id !== eI.id && !(v2(e) !== void 0 || _b(t))) {
    if (Kl(t)) return {
      openable: {
        folderUri: t.uri
      },
      remoteAuthority: e
    };
    if (Eh(t)) return {
      openable: {
        workspaceUri: t.configPath
      },
      remoteAuthority: e
    };
  }
}
nme(), ul(), O_(), vb(), gv(), uZt(), Y$g(), Rs(), ao(), bs(), bd(), Bh(), zx(), E(), Lt(), Wm(), ss(), zx(), E(), Vi(), zx();
var gay = ft.equals(XEt, !0),
  vay = ft.equals(XEt, !1),
  QKx = [{
    command: {
      id: ime,
      title: xt(4790, "New Agents Window"),
      category: Zi.View,
      metadata: {
        description: "New Agents Window (Glass)"
      }
    },
    glassPresenceExpr: vay,
    menuExtra: {
      group: "1_new",
      order: 3.5
    }
  }, {
    command: {
      id: ime,
      title: xt(4791, "Switch to {0}", DRi),
      category: Zi.View,
      metadata: {
        description: "Switch to Agents Window (Glass)"
      }
    },
    glassPresenceExpr: gay,
    menuExtra: {
      group: "1_new",
      order: 3.5
    }
  }];
function _ay(t) {
  for (const e of QKx) Gi.appendMenuItem(t, {
    when: e.glassPresenceExpr,
    ...e.menuExtra,
    command: e.command
  });
}
function ZKx() {
  _ay(Nt.CommandPalette), _ay(Nt.MenubarFileMenu);
}
E(), bi(), ta(), wr(), S6s();
function JKx(t) {
  return t?.createdFromBackgroundAgent !== void 0;
}
function eYx(t) {
  if (t) return "configPath" in t ? {
    id: t.id,
    configPath: t.configPath.toJSON()
  } : "uri" in t ? {
    id: t.id,
    uri: t.uri.toJSON()
  } : {
    id: t.id
  };
}
function tYx(t, e) {
  const {
    storageService: n,
    environmentService: i,
    composerDataService: r,
    agentLayoutService: s,
    cursorAuthenticationService: o,
    workspaceContextService: a
  } = t;
  try {
    if (i.isGlass) return;
    const l = n.get(cpc, -1),
      c = l ? o.getAuthIdFromToken(l) : void 0,
      u = o.granularPrivacyModeRawEnum();
    if (!dgC({
      privacyMode: u,
      ownerAuthId: c
    }).eligible || c === void 0 || c.trim() === "") return;
    const h = ahu({
        activeComposer: s.getActiveComposer(),
        scanAllComposersForBackgroundAgentId: U => r.scanAllComposersForBackgroundAgentId(U)
      }),
      p = ugC({
        selectedComposerId: e.explicitComposerId ?? r.selectedComposerId,
        lastFocusedComposerIds: r.getLastFocusedComposerIds(),
        selectedComposerIds: r.selectedComposerIds,
        allComposers: r.allComposersData.allComposers
      }),
      f = r.allComposersData.allComposers,
      g = e.explicitComposerId === void 0 ? void 0 : f.find(U => U.composerId === e.explicitComposerId),
      _ = lpc(g) ? g.composerId : void 0,
      b = e.explicitComposerId !== void 0 && e.explicitComposerId.trim() !== "" && g === void 0 ? e.explicitComposerId : void 0,
      y = h === void 0 ? void 0 : f.find(U => U.composerId === h),
      S = lpc(y) ? y.composerId : void 0,
      k = h !== void 0 && y === void 0 ? h : void 0,
      w = e.explicitComposerId !== void 0 ? _ ?? b : h !== void 0 ? S ?? k : p,
      T = w === void 0 ? void 0 : r.allComposersData.allComposers.find(U => U.composerId === w),
      I = JKx(T),
      A = _w(a.getWorkspace()),
      P = A.id !== eI.id ? eYx(A) : void 0,
      M = xi(),
      N = Date.now();
    return {
      launchId: M,
      capturedAtMs: N,
      source: e.source,
      ownerAuthId: c,
      ...(w !== void 0 ? {
        agentId: w
      } : {}),
      ...(P !== void 0 ? {
        workspaceIdentifier: P
      } : {}),
      ...(I ? {
        isCloudIdeAgent: !0
      } : {})
    };
  } catch (l) {
    Sr(l);
    return;
  }
}
var nYx = new Set(["topbar_cta_button", "command_palette_or_file_menu", "credit_grant_banner", "sidebar_workspace_menu", "file_tab_context_menu", "unknown"]);
function iYx(t) {
  const e = t?.source;
  return e === void 0 ? "command_palette_or_file_menu" : typeof e == "string" && nYx.has(e) ? e : "unknown";
}
var rYx = "ide_command_palette_or_file_menu",
  sYx = [0, 100, 250, 500, 1e3];
function Ero(t, e) {
  t.trackEvent("agents_window.opened", {
    source: e
  });
}
function oYx(t) {
  return "configPath" in t ? {
    id: t.id,
    configPath: t.configPath.toJSON()
  } : "uri" in t ? {
    id: t.id,
    uri: t.uri.toJSON()
  } : {
    id: t.id
  };
}
function aYx(t) {
  const e = _w(t.getWorkspace());
  return e.id === eI.id ? void 0 : e;
}
var lYx = new pn(XEt, !1),
  cYx = new pn(v_l, !1),
  uYx = new pn(f_l, !1);
function qtr(t) {
  return t.isGlass === !0;
}
function dYx(t) {
  const e = t.get(Ah),
    n = t.get(yi);
  return {
    nativeHostService: e,
    hostService: t.get(Ec),
    structuredLogService: t.get(qh),
    handoffPrepareServices: {
      storageService: n,
      environmentService: t.get(cs),
      composerDataService: t.get(no),
      agentLayoutService: t.get(E$),
      cursorAuthenticationService: t.get(ts),
      workspaceContextService: t.get(kr)
    }
  };
}
function Iro(t) {
  return {
    nativeHostService: t.get(Ah)
  };
}
async function bay(t) {
  try {
    const n = (await t.getWindows({
      includeAuxiliaryWindows: !1
    })).find(s => qtr(s));
    if (n) return await t.focusWindow({
      targetWindowId: n.id,
      force: !0
    }), n.id;
    await t.openGlassWindow();
    const r = (await t.getWindows({
      includeAuxiliaryWindows: !1
    })).find(s => qtr(s));
    return r && (await t.focusWindow({
      targetWindowId: r.id,
      force: !0
    })), r?.id;
  } catch {
    return;
  }
}
async function hYx({
  hostService: t,
  structuredLogService: e,
  windowId: n,
  deeplinkUrl: i
}) {
  let r;
  for (const s of sYx) {
    s > 0 && (await pd(s));
    try {
      const o = await t.cursorRunActionInWindow({
        windowId: n,
        actionId: E_l,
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
  e.warn("composer", "Failed to route deeplink into Agents window", {
    subkey: "glass_deeplink_routing_failed",
    error: r
  });
}
async function $fu(t, e) {
  const n = t.get(Zr),
    i = t.get(Ec),
    r = t.get(Ah),
    s = t.get(qh),
    o = e.startupHandoff ? e.handoffAgentComposerId : void 0,
    a = e.startupHandoff ? await pYx(dYx(t), {
      explicitComposerId: o,
      source: e.source
    }) : (await xro(Iro(t))) !== void 0;
  if (a && Ero(n, e.source), a && e.deeplinkUrl !== void 0) {
    const l = await bay(r);
    if (typeof l != "number") {
      s.warn("composer", "Skipping deeplink routing: could not resolve Agents window", {
        subkey: "glass_deeplink_missing_glass_window"
      });
      return;
    }
    await hYx({
      hostService: i,
      structuredLogService: s,
      windowId: l,
      deeplinkUrl: e.deeplinkUrl
    });
  }
}
async function pYx(t, e) {
  const {
    nativeHostService: n,
    hostService: i,
    structuredLogService: r,
    handoffPrepareServices: s
  } = t;
  let o;
  try {
    o = (await n.getWindows({
      includeAuxiliaryWindows: !1
    })).find(c => qtr(c));
  } catch {}
  if (o) {
    if (await n.focusWindow({
      targetWindowId: o.id,
      force: !0
    }), e) {
      const l = aYx(s.workspaceContextService);
      if (l) try {
        await i.cursorRunActionInWindow({
          windowId: o.id,
          actionId: "glass.applyIdeWorkspaceHandoff",
          args: {
            workspaceIdentifier: oYx(l)
          }
        });
      } catch (c) {
        r.warn("composer", "Failed to apply IDE workspace handoff in existing Agents window", {
          subkey: "existing_glass_workspace_handoff_failed",
          error: c
        });
      }
    }
    return !0;
  }
  const a = e ? tYx(s, {
    source: e.source,
    explicitComposerId: e.explicitComposerId
  }) : void 0;
  try {
    await n.openGlassWindow({
      glassLaunchIntent: a
    });
    const c = (await n.getWindows({
      includeAuxiliaryWindows: !1
    })).find(u => qtr(u));
    return c && (await n.focusWindow({
      targetWindowId: c.id,
      force: !0
    })), c !== void 0;
  } catch {
    return !1;
  }
}
async function xro(t) {
  return bay(t.nativeHostService);
}
async function mYx(t, e) {
  try {
    return await t.hostService.cursorRunActionInWindow({
      windowId: e.glassWindowId,
      actionId: "glass.newAgent",
      args: {
        source: "ide_in_app_ad",
        cloudRepoUrls: e.preferredRepoUrl === void 0 ? [] : [e.preferredRepoUrl]
      },
      waitForResult: !0
    }), !0;
  } catch (n) {
    return t.structuredLogService.warn("composer", "Failed to route start-cloud-agent request into Agents window", {
      subkey: "start_cloud_agent_glass_routing_failed",
      error: n
    }), !1;
  }
}
var Hfu = class extends at {
  constructor(t, e) {
    super();
    const n = lYx.bindTo(t);
    let i = 0;
    const r = async () => {
        const o = ++i;
        try {
          const a = await e.getWindows({
            includeAuxiliaryWindows: !1
          });
          if (o !== i) return;
          n.set(a.some(l => qtr(l)));
        } catch {
          if (o !== i) return;
          n.set(!1);
        }
      },
      s = () => {
        r();
      };
    s(), this._register(e.onDidOpenMainWindow(() => s())), this._register(e.onDidFocusMainOrAuxiliaryWindow(() => s())), this._register(e.onDidBlurMainOrAuxiliaryWindow(() => s()));
  }
};
Hfu = Ae([F(0, Dr), F(1, Ah)], Hfu), Wo("workbench.contrib.glassWindowPresence", Hfu, Ho.BlockStartup);
var Wfu = class extends at {
  constructor(t, e) {
    super();
    const n = cYx.bindTo(e),
      i = () => {
        n.set(t.checkFeatureGate(g_l, {
          disableExposureLog: !0
        }));
      };
    i(), this._register(t.onDidChangeGates(r => {
      r.changedGates?.has(g_l) && i();
    }));
  }
};
Wfu = Ae([F(0, Pr), F(1, Dr)], Wfu), Wo("workbench.contrib.glassOpenAgentInWindowGate", Wfu, Ho.BlockStartup);
var Gfu = class extends at {
  constructor(t, e) {
    super();
    const n = uYx.bindTo(e),
      i = () => {
        n.set(iYt({
          legacyAutomationsEnabled: t.checkFeatureGate(blt, {
            disableExposureLog: !0
          }),
          rolloutEnabled: t.checkFeatureGate(ylt, {
            disableExposureLog: !0
          })
        }) || t.checkFeatureGate(lMe, {
          disableExposureLog: !0
        }));
      };
    i(), this._register(t.onDidChangeGates(r => {
      (r.changedGates === void 0 || r.changedGates.has(blt) || r.changedGates.has(ylt) || r.changedGates.has(lMe)) && i();
    }));
  }
};
Gfu = Ae([F(0, Pr), F(1, Dr)], Gfu), Wo("workbench.contrib.glassAutomationsUiGate", Gfu, Ho.BlockStartup);
var yay = class Zgy extends ln {
  constructor() {
    super({
      id: Zgy.ID,
      title: xt(4794, "New Agents Window"),
      category: Zi.View,
      metadata: {
        description: "New Agents Window (Glass)"
      },
      f1: !1,
      precondition: vay
    });
  }
  async run(e) {
    await $fu(e, {
      startupHandoff: !0,
      source: "ide_new_agents_window_action"
    });
  }
};
yay.ID = zMf;
var fYx = yay,
  Say = class Jgy extends ln {
    constructor() {
      super({
        id: Jgy.ID,
        title: xt(4795, "Developer: New Additional Agents Window"),
        category: Zi.Developer,
        metadata: {
          description: "Developer: open an additional Agents window while running --glass."
        },
        f1: !0,
        menu: {
          id: Nt.CommandPalette,
          when: ft.and(ch, BA)
        },
        precondition: ft.and(ch, BA)
      });
    }
    async run(e) {
      await e.get(Ah).openGlassWindow({
        forceNewWindow: !0
      });
    }
  };
Say.ID = VMf;
var gYx = Say,
  kay = class evy extends ln {
    constructor() {
      super({
        id: evy.ID,
        title: xt(4796, "Switch to {0}", DRi),
        category: Zi.View,
        metadata: {
          description: "Switch to Agents Window (Glass)"
        },
        f1: !1,
        precondition: gay
      });
    }
    async run(e) {
      await $fu(e, {
        startupHandoff: !1,
        source: "ide_switch_to_agents_window_action"
      });
    }
  };
kay.ID = KMf;
var vYx = kay,
  way = class tvy extends ln {
    constructor() {
      super({
        id: tvy.ID,
        title: xt(4797, "Open or Focus {0}", DRi),
        category: Zi.View,
        metadata: {
          description: "Open or Focus Agents Window (Glass)"
        },
        f1: !1,
        keybinding: {
          primary: dt.CtrlCmd | dt.Alt | Xe.KeyN,
          weight: 200,
          when: BA.negate()
        }
      });
    }
    async run(e, n) {
      const i = n,
        r = typeof i?.agentsWindowOpenSource == "string" ? i.agentsWindowOpenSource : rYx,
        s = typeof i?.deeplinkUrl == "string" ? i.deeplinkUrl : void 0,
        o = typeof i?.startupHandoff == "boolean" ? i.startupHandoff : s === void 0;
      let a;
      if (o) {
        const l = e.get(E$),
          c = e.get(no);
        a = typeof i?.handoffAgentComposerId == "string" ? i.handoffAgentComposerId : ahu({
          activeComposer: l.getActiveComposer(),
          scanAllComposersForBackgroundAgentId: u => c.scanAllComposersForBackgroundAgentId(u)
        });
      }
      await $fu(e, {
        startupHandoff: o,
        source: r,
        handoffAgentComposerId: a,
        deeplinkUrl: s
      });
    }
  };
way.ID = ime;
var _Yx = way;
function bYx(t, e, n, i) {
  const r = zKx(n.targetEnvironment, i, e);
  if (r === void 0) return;
  const {
    primarySiblings: s
  } = t.getProjectSiblingSections({
    selectedTarget: r
  });
  for (const o of s) {
    if (o.type !== "workspace") continue;
    const a = o.project.workspaceIdentifier;
    if (N0(e, a) === void 0) return a;
  }
}
var Cay = class nvy extends ln {
  constructor() {
    super({
      id: nvy.ID,
      title: xt(4798, "Open or Focus IDE"),
      category: Zi.View,
      metadata: {
        description: "Open or focus the editor (IDE) window from the Agents window."
      },
      f1: !1
    });
  }
  async run(e, n) {
    e.get(Zr).trackEvent("glass.ide_window.opened", {
      source: iYx(n)
    });
    const i = e.get(Ec);
    try {
      if (e.get(Dr).getContextKeyValue(BA.key) === !0) {
        const r = e.get(oa),
          s = e.get(Jp).getActiveAgentId(),
          o = s !== void 0 ? r.getAgentHeader(s) : r.getEmptyStateDraft().header,
          l = o?.privateWorkerId?.value !== void 0 && MNn(o) !== void 0 && !lut(o, e.get(tg)) ? void 0 : o?.environment.value,
          c = l === void 0 ? void 0 : N0(e.get(tg), l);
        let u, d;
        if (o !== void 0 && may(l, c)) {
          const _ = e.get(e4i),
            b = KKx(Fk(o.trackedGitRepos.value), o.targetEnvironment.type === "new" ? o.targetEnvironment.environment.repoUrls ?? [] : [], l === void 0 ? [] : _.getWorkspaceRepoUrls(l)),
            y = e.get(tg),
            S = bYx(e.get(Qbe), y, o, b);
          u = _.findMaterializedLocalWorkspace((k, w) => YKx(w, b), _w(e.get(kr).getWorkspace())) ?? S, d = lut(o, y) ? MNn(o) : void 0;
        }
        const h = VKx(l, c, u, d),
          p = e.get(tg),
          f = h === void 0 ? void 0 : N0(p, h);
        let g = fay(h, f);
        if (g === void 0) {
          const _ = XKx(o?.targetEnvironment),
            b = _ === void 0 ? void 0 : N0(p, _);
          g = fay(_, b);
        }
        if (g !== void 0 && (await i.cursorOpenWindow([g.openable], {
          forceNewWindow: !0,
          cursorForceNewWindow: !0,
          remoteAuthority: g.remoteAuthority,
          cursorOpenSource: "glass_open_or_focus_editor_window"
        })).length > 0) return;
      }
    } catch (r) {
      Sr(r);
    }
    try {
      await i.cursorFocusOrOpenEditorWindow();
    } catch (r) {
      Sr(r);
    }
  }
};
Cay.ID = ths;
var yYx = Cay,
  Tay = class ivy extends ln {
    constructor() {
      super({
        id: ivy.ID,
        title: xt(4799, "Open Glass and Switch Model"),
        category: Zi.View,
        metadata: {
          description: "Opens or focuses the Glass window, then runs switch-to-model there."
        },
        f1: !1
      });
    }
    async run(e, n) {
      const i = n,
        r = typeof i?.source == "string" ? i.source : "unknown",
        s = e.get(Ec),
        o = e.get(qh),
        a = e.get($r),
        l = e.get(Zr),
        c = Iro(e),
        u = await xro(c);
      if (typeof u != "number") {
        o.warn("composer", "Skipping switchToModelSlug: could not open or resolve Agents window", {
          subkey: "switch_to_model_slug_missing_glass_window"
        }), a.notify({
          message: D(4792, null),
          severity: ii.Warning
        });
        return;
      }
      Ero(l, r);
      const d = {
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
          args: d
        });
      } catch (h) {
        o.warn("composer", "Failed switchToModelSlug clientType=glass routing", {
          subkey: "switch_to_model_slug_glass_routing_failed",
          error: h
        }), a.notify({
          message: D(4793, null),
          severity: ii.Warning
        });
      }
    }
  };
Tay.ID = NRi;
var SYx = Tay,
  Eay = class rvy extends ln {
    constructor() {
      super({
        id: rvy.ID,
        title: xt(4800, "Open Glass and Change to Multitask"),
        category: Zi.View,
        metadata: {
          description: "Opens or focuses the Glass window, then selects Multitask mode there."
        },
        f1: !1
      });
    }
    async run(e, n) {
      const i = n,
        r = typeof i?.agentsWindowOpenSource == "string" ? i.agentsWindowOpenSource : "unknown",
        s = e.get(Ec),
        o = e.get(qh),
        a = e.get(Zr),
        l = Iro(e),
        c = await xro(l);
      if (typeof c != "number") {
        o.warn("composer", "Skipping changeToMultitask: could not open or resolve Agents window", {
          subkey: "change_to_multitask_missing_glass_window"
        });
        return;
      }
      Ero(a, r);
      try {
        await s.cursorRunActionInWindow({
          windowId: c,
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
Eay.ID = __l;
var kYx = Eay,
  wYx = "cloud_agents_ide_ad",
  Iay = class svy extends ln {
    constructor() {
      super({
        id: svy.ID,
        title: xt(4801, "Open Agents Window and Start Cloud Agent"),
        category: Zi.View,
        metadata: {
          description: "Opens or focuses the Agents Window, then starts a new agent in the Cloud runtime."
        },
        f1: !1
      });
    }
    async run(e, n) {
      const i = n,
        r = typeof i?.agentsWindowOpenSource == "string" ? i.agentsWindowOpenSource : "unknown",
        s = e.get(XS),
        o = e.get(Ec),
        a = e.get(qh),
        l = e.get(Zr),
        c = cg(s.getAvailableRemotes().preferred?.url ?? ""),
        u = c.length > 0 ? c : void 0,
        d = await xro(Iro(e));
      if (typeof d != "number") {
        a.warn("composer", "Skipping start-cloud-agent routing: could not open or resolve Agents window", {
          subkey: "start_cloud_agent_missing_glass_window"
        });
        return;
      }
      Ero(l, r), (await mYx({
        hostService: o,
        structuredLogService: a
      }, {
        glassWindowId: d,
        preferredRepoUrl: u
      })) && l.trackEvent("in_app_ad.cloud_agent_cta_routed", {
        adId: wYx,
        outcome: "cloud_target",
        hasPreferredRepo: u !== void 0
      });
    }
  };
Iay.ID = b_l;
var CYx = Iay;
Ht(fYx), Ht(gYx), Ht(vYx), Ht(_Yx), Ht(yYx), ZKx(), Ht(SYx), Ht(kYx), Ht(CYx);
var xay = class ovy extends ln {
  constructor() {
    super({
      id: ovy.ID,
      title: {
        value: "Update Glass macOS window controls height",
        original: "Update Glass macOS window controls height"
      }
    });
  }
  async run(e, n) {
    const i = e.get(Ah);
    if (!n || typeof n.targetWindowId != "number" || typeof n.height != "number") throw new Error("targetWindowId and height are required for updateGlassMacWindowControlsHeight");
    await i.updateWindowControls({
      targetWindowId: n.targetWindowId,
      height: n.height,
      insetButtons: n.insetButtons === !0
    });
  }
};
xay.ID = y_l;
var TYx = xay;
Ht(TYx);
var Aay = class avy extends ln {
  constructor() {
    super({
      id: avy.ID,
      title: {
        value: "Update Glass Windows window controls",
        original: "Update Glass Windows window controls"
      }
    });
  }
  async run(e, n) {
    const i = e.get(Ah);
    if (!n || typeof n.targetWindowId != "number" || typeof n.backgroundColor != "string" || typeof n.foregroundColor != "string" || typeof n.height != "number") throw new Error("targetWindowId, backgroundColor, foregroundColor, and height are required for updateGlassWindowsWindowControls");
    await i.updateWindowControls({
      targetWindowId: n.targetWindowId,
      backgroundColor: n.backgroundColor,
      foregroundColor: n.foregroundColor,
      height: n.height
    });
  }
};
Aay.ID = S_l;
var EYx = Aay;
Ht(EYx);
function Aro(t) {
  if (!t || typeof t.targetWindowId != "number") throw new Error("targetWindowId is required for glass window controls");
  return t.targetWindowId;
}
var Ray = class lvy extends ln {
  constructor() {
    super({
      id: lvy.ID,
      title: {
        value: "Minimize Agents window",
        original: "Minimize Agents window"
      }
    });
  }
  async run(e, n) {
    await e.get(Ah).minimizeWindow({
      targetWindowId: Aro(n)
    });
  }
};
Ray.ID = k_l;
var IYx = Ray,
  Pay = class cvy extends ln {
    constructor() {
      super({
        id: cvy.ID,
        title: {
          value: "Maximize Agents window",
          original: "Maximize Agents window"
        }
      });
    }
    async run(e, n) {
      await e.get(Ah).maximizeWindow({
        targetWindowId: Aro(n)
      });
    }
  };
Pay.ID = w_l;
var xYx = Pay,
  May = class uvy extends ln {
    constructor() {
      super({
        id: uvy.ID,
        title: {
          value: "Restore Agents window",
          original: "Restore Agents window"
        }
      });
    }
    async run(e, n) {
      await e.get(Ah).unmaximizeWindow({
        targetWindowId: Aro(n)
      });
    }
  };
May.ID = C_l;
var AYx = May,
  Day = class dvy extends ln {
    constructor() {
      super({
        id: dvy.ID,
        title: {
          value: "Close Agents window",
          original: "Close Agents window"
        }
      });
    }
    async run(e, n) {
      await e.get(Ah).closeWindow({
        targetWindowId: Aro(n)
      });
    }
  };
Day.ID = T_l;
var RYx = Day;
Ht(IYx), Ht(xYx), Ht(AYx), Ht(RYx), E(), Ve(), sa(), Ss(), qf();