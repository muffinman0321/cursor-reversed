async function G9x(t, e) {
  const {
    auxiliaryWindowService: n,
    clipboardService: i,
    updateService: r,
    commandService: s,
    lifecycleService: o,
    uiOverlayService: a,
    logService: l,
    nativeHostService: c
  } = e;
  if (await c.revealAboutWindow()) return;
  const u = lft;
  if (u) {
    if (await c.revealAboutWindow()) return;
    liy(u);
  }
  if (Der) {
    const p = await Der;
    if (p) {
      if (await c.revealAboutWindow()) return;
      liy(p);
    }
  }
  Der = (async () => {
    if (await c.revealAboutWindow()) return;
    const p = await n.open({
      mode: pQe.Normal,
      bounds: L9x,
      disableFullscreen: !0,
      glassVibrancy: !0,
      supplemental: !0
    });
    return lft = p, p;
  })();
  let d;
  try {
    d = await Der;
  } catch (p) {
    throw lft = void 0, p;
  } finally {
    Der = void 0;
  }
  if (!d) return;
  d.window.document.title = "", d.window.document.documentElement.style.background = "transparent", d.window.document.documentElement.style.overflow = "hidden", d.window.document.body.style.background = "transparent", d.window.document.body.style.overflow = "hidden", Vc(d.contentContainer) && (d.contentContainer.style.background = "transparent", d.contentContainer.style.overflow = "hidden");
  const h = new Pt();
  return h.add(d), t5b(d, h), n5b(d), h.add(d.onUnload(() => {
    lft === d && (lft = void 0), h.dispose();
  })), h.add(o.onWillShutdown(() => {
    d.window.closed || d.window.close();
  })), new Promise(p => {
    let f = !1;
    const g = () => {
      f || (f = !0, p());
    };
    h.add({
      dispose: g
    });
    const _ = () => {
      lft === d && (lft = void 0), d.window.closed || d.window.close(), g();
    };
    KGs({
      auxiliaryWindow: d,
      disposables: h,
      fillWindow: !1,
      render: b => Dq(mF, {
        root: b ?? d.contentContainer,
        children: Dq(W9x, {
          auxiliaryWindow: d,
          clipboardService: i,
          commandService: s,
          info: t,
          lifecycleService: o,
          nativeHostService: c,
          onClose: _,
          onReadyToShow: g,
          uiOverlayService: a,
          updateService: r
        })
      }),
      onError: b => {
        l.error("[AboutDialog] Failed to mount", b), _();
      }
    });
  });
}
var uiy = {
  copyButton: {
    kmuXW: "glass-2lah0s",
    kSiTet: "glass-g01cxk glass-25t5g8",
    $$css: !0
  },
  copyButtonVisible: {
    kSiTet: "glass-1hc1fzr",
    $$css: !0
  }
};
jp(), Yy();
var Xdu = class extends sJa {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super(), this.logService = t, this.nativeHostService = e, this.productService = n, this.clipboardService = i, this.updateService = r, this.commandService = s, this.uiOverlayService = o, this.configurationService = a, this.auxiliaryWindowService = l, this.lifecycleService = c, this.aboutSurfaceInfo = u;
  }
  async prompt(t) {
    this.logService.trace("DialogService#prompt", t.message);
    const e = this.getPromptButtons(t),
      {
        response: n,
        checkboxChecked: i
      } = await this.nativeHostService.showMessageBox({
        type: this.getDialogType(t.type),
        title: t.title,
        message: t.message,
        detail: t.detail,
        buttons: e,
        cancelId: t.cancelButton ? e.length - 1 : -1,
        checkboxLabel: t.checkbox?.label,
        checkboxChecked: t.checkbox?.checked,
        targetWindowId: al().vscodeWindowId,
        showOverHiddenWindowInWindow: t.showOverHiddenWindowInWindow
      });
    return this.getPromptResult(t, n, i);
  }
  async confirm(t) {
    this.logService.trace("DialogService#confirm", t.message);
    const e = this.getConfirmationButtons(t),
      {
        response: n,
        checkboxChecked: i
      } = await this.nativeHostService.showMessageBox({
        type: this.getDialogType(t.type) ?? "question",
        title: t.title,
        message: t.message,
        detail: t.detail,
        buttons: e,
        cancelId: e.length - 1,
        checkboxLabel: t.checkbox?.label,
        checkboxChecked: t.checkbox?.checked,
        targetWindowId: al().vscodeWindowId,
        showOverHiddenWindowInWindow: t.showOverHiddenWindowInWindow
      });
    return {
      confirmed: n === 0,
      checkboxChecked: i
    };
  }
  input() {
    throw new Error("Unsupported");
  }
  getBuildType() {
    const t = this.productService.commit;
    if (!t) return "Dev/Debug";
    switch (t.charAt(t.length - 1)) {
      case "0":
        return "Stable";
      case "9":
        return "Nightly";
      default:
        return "Dev/Debug";
    }
  }
  getReleaseTrackLabel() {
    return rR0(V1s(this.configurationService));
  }
  withLocalModeDetail(t) {
    return Rl.localMode ? `${t}
${D(12029, null)}` : t;
  }
  async showNativeAboutMessageBox(t, e) {
    const {
      response: n
    } = await this.nativeHostService.showMessageBox({
      type: "info",
      message: t.productName,
      detail: `
${e}`,
      buttons: [D(12030, null), D(12031, null)],
      targetWindowId: al().vscodeWindowId
    });
    n === 0 && (await this.clipboardService.writeText(t.copyText));
  }
  async about() {
    let t = this.productService.version;
    this.productService.target ? t = `${t} (${this.productService.target} setup)` : this.productService.darwinUniversalAssetId && (t = `${t} (Universal)`);
    const e = await this.nativeHostService.getOSProperties(),
      n = this.productService.commit ?? this.productService.devCommit ?? "Unknown",
      i = l => {
        const c = this.aboutSurfaceInfo.layoutLabel,
          u = this.productService.date ? `${this.productService.date}${l ? " (" + IY(new Date(this.productService.date), !0) + ")" : ""}` : "Unknown";
        return this.productService.applicationName === "cursor-alpha" ? this.withLocalModeDetail(D(12032, null, t, this.productService.vscodeVersion, n, u, c, this.getBuildType(), YF.versions.electron, YF.versions.chrome, YF.versions.node, YF.versions.v8, iiy, `${e.type} ${e.arch} ${e.release}${_ei ? " snap" : ""}`)) : this.withLocalModeDetail(D(12033, null, t, this.productService.vscodeVersion, n, u, c, this.getBuildType(), this.getReleaseTrackLabel(), YF.versions.electron, YF.versions.chrome, YF.versions.node, YF.versions.v8, iiy, `${e.type} ${e.arch} ${e.release}${_ei ? " snap" : ""}`));
      },
      r = D(12034, null),
      s = await this.nativeHostService.getApplicationIcon(),
      o = s ? `data:image/png;base64,${e2(s)}` : void 0,
      a = {
        productName: this.productService.nameLong,
        version: t,
        copyright: r,
        date: this.productService.date,
        copyText: i(!1),
        appIconSrc: o
      };
    try {
      await G9x(a, {
        auxiliaryWindowService: this.auxiliaryWindowService,
        clipboardService: this.clipboardService,
        updateService: this.updateService,
        commandService: this.commandService,
        lifecycleService: this.lifecycleService,
        uiOverlayService: this.uiOverlayService,
        logService: this.logService,
        nativeHostService: this.nativeHostService
      });
    } catch (l) {
      return this.logService.error("[About] Failed to open supplemental About window", l), this.showNativeAboutMessageBox(a, i(!0));
    }
  }
};
Xdu = Ae([F(0, Ni), F(1, Ah), F(2, _c), F(3, Wf), F(4, pL), F(5, sr), F(6, Y_), F(7, fi), F(8, N3t), F(9, Cp), F(10, ger)], Xdu), Ve(), kt(), cP(), kc(), g$(), jp(), Yy();
var jWn = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
    super(), this.configurationService = t, this.dialogService = e, this.browserImpl = new A1(() => new Per(n, i, r, s, o, a, h, p)), this.nativeImpl = new A1(() => new Xdu(n, d, o, a, l, c, u, this.configurationService, f, g, p)), this.model = this.dialogService.model, this._register(this.model.onWillShowDialog(() => {
      this.currentDialog || this.processDialogs();
    })), this.processDialogs();
  }
  async processDialogs() {
    for (; this.model.dialogs.length;) {
      this.currentDialog = this.model.dialogs[0];
      let t;
      try {
        if (this.currentDialog.args.confirmArgs) {
          const e = this.currentDialog.args.confirmArgs;
          t = this.useCustomDialog || e?.confirmation.custom ? await this.browserImpl.value.confirm(e.confirmation) : await this.nativeImpl.value.confirm(e.confirmation);
        } else if (this.currentDialog.args.inputArgs) {
          const e = this.currentDialog.args.inputArgs;
          t = await this.browserImpl.value.input(e.input);
        } else if (this.currentDialog.args.promptArgs) {
          const e = this.currentDialog.args.promptArgs;
          t = this.useCustomDialog || e?.prompt.custom ? await this.browserImpl.value.prompt(e.prompt) : await this.nativeImpl.value.prompt(e.prompt);
        } else await this.nativeImpl.value.about();
      } catch (e) {
        t = e;
      }
      this.currentDialog.close(t), this.currentDialog = void 0;
    }
  }
  get useCustomDialog() {
    return this.configurationService.getValue("window.dialogStyle") === "custom";
  }
};
jWn.ID = "workbench.contrib.dialogHandler", jWn = Ae([F(0, fi), F(1, ud), F(2, Ni), F(3, WI), F(4, Nl), F(5, _n), F(6, _c), F(7, Wf), F(8, pL), F(9, sr), F(10, Y_), F(11, Ah), F(12, oc), F(13, ger), F(14, N3t), F(15, Cp)], jWn), Wo(jWn.ID, jWn, Ho.BlockStartup, {
  disableInGlass: !0
}), E(), bi(), Ve(), ur(), hb(), Xi(), er(), Hqe(), wr(), qx(), S3i();
var Qdu = class extends at {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(), this.workspaceContextService = t, this.workspaceTrustEnablementService = e, this.workspaceTrustManagementService = n, this.workspaceTrustRequestService = i, this.workspaceTrustPromptService = r, this.configurationService = s, this.storageService = o, this.environmentService = a, this.logService = l, this.startupPromptHandled = this.showPromptOnStartup().catch(c => {
      this.logService.error("[GlassWorkspaceTrustHandler] startup trust prompt failed", c);
    }), this._register(this.workspaceTrustRequestService.onDidInitiateWorkspaceTrustRequest(() => {
      this.handleWorkspaceTrustRequest();
    })), this._register(this.workspaceTrustRequestService.onDidInitiateOpenFilesTrustRequest(async () => {
      await this.workspaceTrustManagementService.workspaceResolved, !this._store.isDisposed && (await this.workspaceTrustRequestService.completeOpenFilesTrustRequest(1));
    }));
  }
  async showPromptOnStartup() {
    if (await this.workspaceTrustManagementService.workspaceTrustInitialized, this._store.isDisposed || !this.workspaceTrustEnablementService.isWorkspaceTrustEnabled() || this.workspaceTrustManagementService.isWorkspaceTrusted() || !this.workspaceTrustManagementService.canSetWorkspaceTrust()) return;
    const t = this.workspaceContextService.getWorkspace();
    if (xnl(t) || this.workspaceContextService.getWorkbenchState() === 1) return;
    const e = this.configurationService.getValue(p2l);
    if (e === "never" || e === "once" && this.storageService.getBoolean(f2l, 1, !1)) return;
    const n = HBb(t, this.environmentService);
    if (n.length !== 0) {
      try {
        await wJs(n, "interactive", this.workspaceTrustManagementService, this.workspaceTrustPromptService);
      } catch (i) {
        if (!Ra(i)) throw i;
        if (i instanceof $Bb) return;
      }
      this._store.isDisposed || this.storageService.store(f2l, !0, 1, 1);
    }
  }
  async handleWorkspaceTrustRequest() {
    if (await this.workspaceTrustManagementService.workspaceResolved, this._store.isDisposed) return;
    if (this.workspaceTrustManagementService.isWorkspaceTrusted()) {
      await this.workspaceTrustRequestService.completeWorkspaceTrustRequest(!0);
      return;
    }
    const t = HBb(this.workspaceContextService.getWorkspace(), this.environmentService);
    if (t.length === 0) {
      this.workspaceTrustRequestService.cancelWorkspaceTrustRequest();
      return;
    }
    try {
      await wJs(t, "interactive", this.workspaceTrustManagementService, this.workspaceTrustPromptService);
    } catch (e) {
      if (this._store.isDisposed) return;
      if (this.workspaceTrustManagementService.isWorkspaceTrusted()) {
        await this.workspaceTrustRequestService.completeWorkspaceTrustRequest(!0);
        return;
      }
      Ra(e) || this.logService.error("[GlassWorkspaceTrustHandler] trust request failed", e), this.workspaceTrustRequestService.cancelWorkspaceTrustRequest();
      return;
    }
    this._store.isDisposed || (await this.workspaceTrustRequestService.completeWorkspaceTrustRequest(!0));
  }
};
Qdu = Ae([F(0, kr), F(1, vKt), F(2, NM), F(3, zCe), F(4, kJs), F(5, fi), F(6, yi), F(7, oy), F(8, Ni)], Qdu), US(), Xn(), Ve(), Rr(), E(), Rr();
function q9x(t, e) {
  const n = [];
  for (const i of t.getRegisteredLoggers()) Iu.isEqualOrParent(i.resource, e) && n.push(i.resource);
  for (const i of n) t.deregisterLogger(i);
  return n;
}
jD(), ss(), E(), kt();
var Zdu = Qn("menubarService");
rR_(), zx();
var diy = class xgy extends A9x {
  createLoggerService(e, n, i) {
    return this.sharedLoggerService || (this.sharedLoggerService = super.createLoggerService(e, n, i), this.sharedLoggerLogsHome = n.windowLogsPath), this.sharedLoggerService;
  }
  disableLocalRecursiveWatches(e) {
    return super.disableLocalRecursiveWatches(e) || !!e.remoteAuthority;
  }
  async open() {
    performance.mark("glass/willOpen"), await this.prepareWorkspace(), performance.mark("glass/didPrepareWorkspace"), this.ensureSharedMainProcessService();
    const e = Ut.document.createElement("div");
    e.className = "workspaces-container", e.style.cssText = "flex: 1; height: 100%; position: relative; overflow: hidden;";
    const n = this._register(new F4x(e, async (I, A, P) => this.createWorkspaceForIdentifier(I, A, P)));
    this.workspaceCollectionService = n, performance.mark("glass/willCreateInitialWorkspace");
    const i = await n.createWorkspaceReference(eI, Oc.Unknown);
    this._register(i), performance.mark("glass/didCreateInitialWorkspace");
    const r = i.object,
      s = r.instantiationService,
      o = s.invokeFunction(I => I.get(BC));
    performance.mark("glass/willPrewarmEmptyStateDraftBody"), s.invokeFunction(I => I.get(no)).getComposerHandleById(uh).then(() => performance.mark("glass/didPrewarmEmptyStateDraftBody"), () => {}), performance.mark("glass/willCreateDraftAgentRepo");
    const l = s.invokeFunction(I => I.get(Ni));
    let c = !0;
    const u = s.invokeFunction(I => APf.create(I.get(ep), I.get(no), I.get(yi), I.get(tg), n, I.get(Om), {
      type: "existing",
      environment: r.workspaceIdentifier
    }, r, () => o.agents.value));
    u.then(I => {
      c || I.dispose();
    }, I => {
      c || l.warn("[GlassMain] Draft agent repository bootstrap rejected after open() already failed:", I);
    });
    let d;
    try {
      d = this._register(s.createInstance(Ter));
    } catch (I) {
      throw c = !1, I;
    }
    let h;
    try {
      h = this._register(s.createInstance(pdu, {
        additionalWorkspaceAgents: d.agents,
        materializeFollowUp: I => d.createAgentFromMigration(I.migration, I.environment, {
          deferComplete: !0
        }),
        onDidMaterializeFollowUp: I => s.invokeFunction(A => {
          A.get(ll).emit({
            type: "migrationHandoffRequested",
            payload: {
              oldAgentId: I.sourceAgentId,
              newAgentId: I.destinationAgentId
            }
          });
        })
      }));
    } catch (I) {
      throw c = !1, d.dispose(), I;
    }
    d.whenInitialRefreshResult.then(I => {
      I === "success" && performance.mark("glass/didCompleteLocalAgentScan");
    }), o.whenInitialRefreshComplete.then(() => performance.mark("glass/didCompleteCloudAgentListFetch"));
    let p;
    try {
      p = this._register(await u);
    } catch (I) {
      throw c = !1, d.dispose(), h.dispose(), I;
    }
    performance.mark("glass/didCreateDraftAgentRepo");
    const f = s.invokeFunction(I => I.get(jTt)),
      g = s.invokeFunction(I => I.get(ia)),
      _ = s.invokeFunction(I => I.get(Ec)),
      b = s.invokeFunction(I => I.get(SY)),
      {
        backgroundWorkService: y,
        storageService: S,
        analyticsService: k
      } = s.invokeFunction(I => ({
        backgroundWorkService: I.get(WD),
        storageService: I.get(yi),
        analyticsService: I.get(Zr)
      })),
      w = this._register(new V5x(d, o, p, h, f, g, _, b, y, S, k));
    this.agentRepositoryProxy.setDelegate(w), performance.mark("glass/didCreateAgentRepos"), this.captureWindowScopedServices(s), s.invokeFunction(I => I.get(cJb)), performance.mark("glass/didCreateServices"), performance.mark("glass/willBootstrapRoot");
    const {
      dispose: T
    } = CPx({
      container: Ut.document.body,
      workspace: r,
      workspaceCollectionService: n,
      workspacesContainer: e
    });
    if (performance.mark("glass/didReturnFromBootstrap"), this._register({
      dispose: T
    }), this._register(s.invokeFunction(I => {
      const A = I.get(Pr);
      return JPx(I.get(Tbe), I.get(iu), I.get(ll), I.get($C), I.get(Lc), I.get(el), () => iYt({
        legacyAutomationsEnabled: A.checkFeatureGate(blt, {
          disableExposureLog: !0
        }),
        rolloutEnabled: A.checkFeatureGate(ylt, {
          disableExposureLog: !0
        })
      }), I.get(Jp), I.get($me), I.get(oa), I.get(i0), I.get(Z5n), ({
        pluginName: P,
        roleSlug: M
      }) => A.getDynamicConfig("plugin_onboarding_by_job_role", {
        disableExposureLog: !0
      }).byJobRole[M]?.find(N => N.pluginName === P)?.prompt);
    })), this._register(s.invokeFunction(I => iMx(I.get(i0), I.get(Lc)))), !this.windowLifecycleService) {
      const {
        windowLifecycleService: I,
        logService: A,
        devConsoleService: P
      } = s.invokeFunction(M => ({
        windowLifecycleService: M.get(hty),
        logService: M.get(Ni),
        devConsoleService: M.get(KB)
      }));
      this.windowLogService = A, this.windowLifecycleService = I, this._register(this.windowLifecycleService.onDidShutdown(() => this.dispose())), n.registerWindowLifecycle(this.windowLifecycleService, A), this._register(P.register("workspaceDiagnostics", () => n.getDiagnostics())), this._register(P.register("workspaceRetentionDiagnostics", M => n.getRetentionDiagnostics(M))), this._register(P.register("workspaceRetentionChurn", M => s.invokeFunction(N => B4x(n, M, N.get(sN))))), this._register(s.invokeFunction(M => new j4x(n, M.get(Mh), M.get(SY), M.get(Pr))));
    }
    this.finalizeWorkbenchStartup(s), this._openStartupFilesInGlass(s), this._registerGlassOsMenubarSync(s), performance.mark("glass/didOpen");
  }
  _openStartupFilesInGlass(e) {
    const n = {
      filesToOpenOrCreate: this.configuration.filesToOpenOrCreate,
      filesToDiff: this.configuration.filesToDiff,
      filesToMerge: this.configuration.filesToMerge
    };
    if (!Y9b(!0, n)) return;
    const i = X9b(n);
    if (i.length === 0) return;
    const {
      commandService: r,
      logService: s
    } = e.invokeFunction(o => ({
      commandService: o.get(sr),
      logService: o.get(Ni)
    }));
    (async () => {
      for (const o of i) try {
        await r.executeCommand(Wbe, {
          uri: o.fileUri,
          selection: o.selection,
          missingFile: o.missingFile
        });
      } catch (a) {
        s.error("[GlassMain] Failed to open startup file in the Glass editor panel:", o.fileUri.toString(), a);
      }
    })();
  }
  _registerGlassOsMenubarSync(e) {
    const n = () => this._pushGlassOsMenubarData(e);
    queueMicrotask(n), this._register(e.invokeFunction(r => r.get(Ec).onDidChangeFocus(s => s && n())));
    const i = new Wu(() => n(), xgy.MENUBAR_REFRESH_DEBOUNCE_MS);
    this._register(i), this._register(e.invokeFunction(r => {
      const s = new Pt(),
        o = r.get(Ec),
        a = r.get(Db),
        l = r.get(Dr);
      for (const c of oTc) {
        const u = a.createMenu(c, l);
        s.add(u), s.add(u.onDidChange(() => {
          o.hasFocus && i.schedule();
        }));
      }
      return s;
    }));
  }
  _pushGlassOsMenubarData(e) {
    e.invokeFunction(n => {
      const i = n.get(Ec),
        r = n.get(Ah);
      if (!i.hasFocus) return;
      const s = hnT(n.get(QD), n.get(Db), n.get(Pye));
      n.get(Zdu).updateMenubar(r.windowId, s);
    });
  }
  registerWorkspaceListeners(e, n, i, r) {
    i.add(e.onWillShutdown(s => s.join(n.close(), {
      id: "join.closeStorage",
      label: D(12028, null)
    }))), i.add(e.onDidShutdown(() => {
      i.dispose(), this.deregisterWorkspaceLoggers(r);
    }));
  }
  deregisterWorkspaceLoggers(e) {
    if (this.windowLifecycleService?.willShutdown) return;
    const n = this.sharedLoggerService;
    if (!n || !this.sharedLoggerLogsHome || Iu.isEqual(e, this.sharedLoggerLogsHome)) return;
    const i = q9x(n, e);
    i.length > 0 && this.windowLogService?.info(`[GlassMain] Deregistered ${i.length} logger(s) of the closed workspace at ${e.path}`);
  }
  async createWorkspaceForIdentifier(e, n, i) {
    const r = this._register(new Pt()),
      s = await this.initServicesWithWorkspace(e, n, r),
      o = new GMx(s.configurationService);
    s.configurationService = o, s.serviceCollection.set(Fpt, o), s.serviceCollection.set(nd, new qp(Hcu)), s.serviceCollection.set(i9e, new qp(ZDx, [], !0)), n === 0 && this.applyWindowZoomLevel(s.configurationService);
    const a = new BOx(i, {
      extraClasses: this.getExtraClasses(),
      isGlass: !0,
      containerLabel: `workspace ${e.id}`
    }, s.serviceCollection, s.logService);
    this.registerWorkspaceListeners(a, s.storageService, r, s.environmentService.windowLogsPath);
    const l = a.startup();
    return r.add(l.createInstance(jWn)), r.add(l.createInstance(Qdu)), l.invokeFunction(c => {
      if (e.id !== eI.id) {
        const w = c.get(Dr);
        zDi.bindTo(w).set(!0), c.get(NJb);
      }
      c.get(lht), c.get(Ics), c.get(U9b), r.add(c.get(wlt).registerWorkspaceMcpService(e.id, c.get(Iw)));
      const u = c.get(Cp),
        d = c.get(Ni);
      u.when(3).then(() => {
        if (!(r.isDisposed || u.willShutdown)) try {
          r.add(l.createInstance(wio));
        } catch (w) {
          d.warn("[GlassMain] Failed to create CppContribution:", w);
        }
      }), r.add(l.createInstance(bjn)), r.add(l.createInstance(Dno)), r.add(l.createInstance(Mno)), r.add(l.createInstance(NWn));
      const h = c.get(Jp),
        p = c.get(oa),
        f = r.add(new Ze());
      r.add(h.onDidChangeActiveAgentId(() => f.fire())), r.add(p.agents.onChange(() => f.fire()));
      const g = r.add(new Ze()),
        _ = r.add(new Pt()),
        b = () => {
          _.clear();
          for (const w of p.agents.value) w.environment.value?.id === e.id && _.add(w.status.onChange(() => g.fire()));
          g.fire();
        };
      if (b(), r.add(p.agents.onChange(b)), r.add(l.createInstance(Cio, {
        isVisible: () => {
          const w = h.getActiveAgentId();
          if (!w) return !0;
          const T = p.getAgentHeader(w)?.environment.value?.id;
          return T === void 0 || T === e.id;
        },
        isSelected: () => {
          const w = h.getActiveAgentId();
          return w ? p.getAgentHeader(w)?.environment.value?.id === e.id : !1;
        },
        onDidChangeVisibility: f.event,
        hasAgentWorkForWorkspace: () => p.agents.value.some(w => w.status.value === "in_progress" && w.environment.value?.id === e.id),
        onDidChangeAgentWork: g.event
      })), !(u instanceof Hie)) return;
      r.add(l.createInstance(gXs));
      const y = c.get(GQe);
      y instanceof Rio && r.add(u.registerProcessParticipant({
        id: "shared-process-connection",
        order: 1,
        start: () => y.start(),
        stop: () => y.stop()
      }));
      const S = c.get(kNt);
      S instanceof Pio && r.add(u.registerProcessParticipant({
        id: "mcp-process-connection",
        order: 1,
        start: () => S.start(),
        stop: async () => {
          try {
            const w = S.windowId,
              T = e.id,
              I = S.getChannel(X8e.servers);
            await EP.toService(I).unsubscribeAllForWorkspace(w, T);
          } catch {}
          S.stop();
        }
      }));
      const k = c.get(Enu);
      k instanceof pJs && r.add(u.registerProcessParticipant({
        id: "utility-process-workers",
        order: 2,
        start: () => u.when(3).then(() => k.notifyRestored()),
        stop: () => k.shutdownWorkers()
      })), u.when(2).then(() => {
        if (!r.isDisposed) return u.startProcesses();
      });
    }), {
      instantiationService: l
    };
  }
};
diy.MENUBAR_REFRESH_DEBOUNCE_MS = 32;
var z9x = diy;
E(), To(), Lt(), ss(), Jf(), Oa(), Ri(), E(), Lt(), $o(), ss(), Wm(), ao(), Oa(), Sn(), qn();
var V9x = class extends ln {
    constructor() {
      super({
        id: "workbench.action.toggleDevTools",
        title: xt(11928, "Toggle Developer Tools"),
        category: Zi.Developer,
        f1: !0,
        keybinding: {
          weight: 250,
          primary: dt.CtrlCmd | dt.Shift | Xe.KeyI,
          mac: {
            primary: dt.CtrlCmd | dt.Alt | Xe.KeyI
          }
        },
        menu: {
          id: Nt.MenubarHelpMenu,
          group: "5_tools",
          order: 1
        }
      });
    }
    async run(t) {
      return t.get(Ah).toggleDevTools({
        targetWindowId: al().vscodeWindowId
      });
    }
  },
  K9x = class extends ln {
    constructor() {
      super({
        id: "workbench.action.configureRuntimeArguments",
        title: xt(11929, "Configure Runtime Arguments"),
        category: Zi.Preferences,
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(mr),
        n = t.get(cs);
      await e.openEditor({
        resource: n.argvResource,
        options: {
          pinned: !0
        }
      });
    }
  },
  Y9x = class extends ln {
    constructor() {
      super({
        id: "workbench.action.reloadWindowWithExtensionsDisabled",
        title: xt(11930, "Reload with Extensions Disabled"),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(t) {
      return t.get(Ah).reload({
        disableExtensions: !0
      });
    }
  },
  X9x = class extends ln {
    constructor() {
      super({
        id: "workbench.action.revealUserDataFolder",
        title: xt(11931, "Reveal User Data Folder"),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(Ah),
        n = t.get(wb);
      return e.showItemInFolder(st.file(n.userDataPath).fsPath);
    }
  },
  Q9x = class extends ln {
    constructor() {
      super({
        id: "workbench.action.showGPUInfo",
        title: xt(11932, "Show GPU Info"),
        category: Zi.Developer,
        f1: !0
      });
    }
    run(t) {
      t.get(Ah).openGPUInfoWindow();
    }
  };
E(), R_(), qn(), vs(), Oa(), Ri(), na(), Sn(), Vp(), NB(), Ep(), Lt(), Wm(), ss(), ur(), fs(), nu(), Gu(), zB(), wr(), OE(), ao();
async function hiy(t, e) {
  const n = e === "quit",
    i = n ? "quit" : "close";
  return (await t.openDialog({
    title: D(n ? 11943 : 11944, null),
    message: D(n ? 11945 : 11946, null),
    primaryButton: {
      id: i,
      label: D(n ? 11947 : 11948, null)
    },
    cancelButton: {
      id: "cancel",
      label: D(11949, null)
    },
    dialogKey: n ? "quitConfirmation" : "closeWindowConfirmation",
    shouldShowDontAskAgain: !0,
    checkboxAtBottom: !0
  })) === i;
}
var piy = class Agy extends ln {
  constructor() {
    super({
      id: Agy.ID,
      title: {
        ...xt(11962, "Close Window"),
        mnemonicTitle: D(11950, null)
      },
      f1: !0,
      keybinding: {
        weight: 200,
        mac: {
          primary: dt.CtrlCmd | dt.Shift | Xe.KeyW
        },
        linux: {
          primary: dt.Alt | Xe.F4,
          secondary: [dt.CtrlCmd | dt.Shift | Xe.KeyW]
        },
        win: {
          primary: dt.Alt | Xe.F4,
          secondary: [dt.CtrlCmd | dt.Shift | Xe.KeyW]
        }
      },
      menu: {
        id: Nt.MenubarFileMenu,
        group: "6_close",
        order: 4
      }
    });
  }
  async run(e) {
    const n = e.get(Ah),
      i = e.get(r0),
      r = e.get(kr),
      s = async () => {
        await n.closeWindow({
          targetWindowId: al().vscodeWindowId
        });
      };
    if (r.getWorkbenchState() === 1) {
      await s();
      return;
    }
    (await hiy(i, "close")) && (await s());
  }
};
piy.ID = "workbench.action.closeWindow";
var miy = piy,
  Jdu = class joo extends ln {
    constructor(e) {
      super(e);
    }
    async setZoomLevel(e, n) {
      const i = e.get(fi);
      let r;
      i.getValue(joo.ZOOM_PER_WINDOW_SETTING_KEY) !== !1 ? r = wNt.ACTIVE_WINDOW : r = wNt.ALL_WINDOWS;
      let s;
      if (typeof n == "number") s = Math.round(n);else if (r === wNt.ALL_WINDOWS) s = 0;else {
        const o = i.getValue(joo.ZOOM_LEVEL_SETTING_KEY);
        typeof o == "number" ? s = o : s = 0;
      }
      s > Cnu || s < Tnu || (r === wNt.ALL_WINDOWS && (await i.updateValue(joo.ZOOM_LEVEL_SETTING_KEY, s)), Eon(s, r));
    }
  };
Jdu.ZOOM_LEVEL_SETTING_KEY = "window.zoomLevel", Jdu.ZOOM_PER_WINDOW_SETTING_KEY = "window.zoomPerWindow";
var Oio = Jdu,
  Z9x = class extends Oio {
    constructor() {
      super({
        id: "workbench.action.zoomIn",
        title: {
          ...xt(11963, "Zoom In"),
          mnemonicTitle: D(11951, null)
        },
        category: Zi.View,
        f1: !0,
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | Xe.Equal,
          secondary: [dt.CtrlCmd | dt.Shift | Xe.Equal, dt.CtrlCmd | Xe.NumpadAdd]
        },
        menu: {
          id: Nt.MenubarAppearanceMenu,
          group: "5_zoom",
          order: 1
        }
      });
    }
    run(t) {
      return super.setZoomLevel(t, Ave(al()) + 1);
    }
  },
  J9x = class extends Oio {
    constructor() {
      super({
        id: "workbench.action.setZoomLevel",
        title: {
          ...xt(11964, "Set Zoom Level"),
          mnemonicTitle: D(11952, null)
        },
        category: Zi.View
      });
    }
    run(t, e) {
      return super.setZoomLevel(t, e);
    }
  },
  eBx = class extends Oio {
    constructor() {
      super({
        id: "workbench.action.zoomOut",
        title: {
          ...xt(11965, "Zoom Out"),
          mnemonicTitle: D(11953, null)
        },
        category: Zi.View,
        f1: !0,
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | Xe.Minus,
          secondary: [dt.CtrlCmd | dt.Shift | Xe.Minus, dt.CtrlCmd | Xe.NumpadSubtract],
          linux: {
            primary: dt.CtrlCmd | Xe.Minus,
            secondary: [dt.CtrlCmd | Xe.NumpadSubtract]
          }
        },
        menu: {
          id: Nt.MenubarAppearanceMenu,
          group: "5_zoom",
          order: 2
        }
      });
    }
    run(t) {
      return super.setZoomLevel(t, Ave(al()) - 1);
    }
  },
  tBx = class extends Oio {
    constructor() {
      super({
        id: "workbench.action.zoomReset",
        title: {
          ...xt(11966, "Reset Zoom"),
          mnemonicTitle: D(11954, null)
        },
        category: Zi.View,
        f1: !0,
        keybinding: {
          weight: 200,
          primary: dt.CtrlCmd | Xe.Numpad0
        },
        menu: {
          id: Nt.MenubarAppearanceMenu,
          group: "5_zoom",
          order: 3
        }
      });
    }
    run(t) {
      return super.setZoomLevel(t, !0);
    }
  },
  fiy = class extends ln {
    constructor(t) {
      super(t), this.closeWindowAction = {
        iconClass: ni.asClassName(yt.removeClose),
        tooltip: D(11955, null)
      }, this.closeDirtyWindowAction = {
        iconClass: "dirty-window " + ni.asClassName(yt.closeDirty),
        tooltip: D(11956, null),
        alwaysVisible: !0
      };
    }
    async run(t) {
      const e = t.get(Pl),
        n = t.get(Nl),
        i = t.get(ld),
        r = t.get(Dh),
        s = t.get(Ah),
        o = al().vscodeWindowId,
        a = await s.getWindows({
          includeAuxiliaryWindows: !0
        }),
        l = new Set(),
        c = new Map();
      for (const p of a) if (xof(p)) {
        let f = c.get(p.parentId);
        f || (f = new Set(), c.set(p.parentId, f)), f.add(p);
      } else l.add(p);
      function u(p) {
        return typeof p?.windowId == "number";
      }
      const d = [];
      for (const p of l) {
        const f = c.get(p.id);
        c.size > 0 && d.push({
          type: "separator",
          label: f ? D(11957, null) : void 0
        });
        const g = p.filename ? st.file(p.filename) : Kl(p.workspace) ? p.workspace.uri : Eh(p.workspace) ? p.workspace.configPath : void 0,
          _ = p.filename ? Ek.FILE : Kl(p.workspace) ? Ek.FOLDER : Eh(p.workspace) ? Ek.ROOT_FOLDER : Ek.FILE,
          b = {
            windowId: p.id,
            label: p.title,
            ariaLabel: p.dirty ? D(11958, null, p.title) : p.title,
            iconClasses: gR(i, r, g, _),
            description: o === p.id ? D(11959, null) : void 0,
            buttons: o !== p.id ? p.dirty ? [this.closeDirtyWindowAction] : [this.closeWindowAction] : void 0
          };
        if (d.push(b), f) for (const y of f) {
          const S = {
            windowId: y.id,
            label: y.title,
            iconClasses: gR(i, r, y.filename ? st.file(y.filename) : void 0, Ek.FILE),
            description: o === y.id ? D(11960, null) : void 0,
            buttons: [this.closeWindowAction]
          };
          d.push(S);
        }
      }
      const h = await e.pick(d, {
        contextKey: "inWindowsPicker",
        activeItem: (() => {
          for (let p = 0; p < d.length; p++) {
            const f = d[p];
            if (u(f) && f.windowId === o) {
              let g = d[p + 1];
              if (u(g) || (g = d[p + 2], u(g))) return g;
            }
          }
        })(),
        placeHolder: D(11961, null),
        quickNavigate: this.isQuickNavigate() ? {
          keybindings: n.lookupKeybindings(this.desc.id)
        } : void 0,
        hideInput: this.isQuickNavigate(),
        onDidTriggerItemButton: async p => {
          await s.closeWindow({
            targetWindowId: p.item.windowId
          }), p.removeItem();
        }
      });
      h && s.focusWindow({
        targetWindowId: h.windowId
      });
    }
  },
  nBx = class extends fiy {
    constructor() {
      super({
        id: "workbench.action.switchWindow",
        title: xt(11967, "Switch Window..."),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: 0,
          mac: {
            primary: dt.WinCtrl | Xe.KeyW
          }
        }
      });
    }
    isQuickNavigate() {
      return !1;
    }
  },
  iBx = class extends fiy {
    constructor() {
      super({
        id: "workbench.action.quickSwitchWindow",
        title: xt(11968, "Quick Switch Window..."),
        f1: !1
      });
    }
    isQuickNavigate() {
      return !0;
    }
  };
function rBx(t, e) {
  return Rof(t.getValue("window"), {
    isGlassWindow: e.isGlass,
    isMacintosh: e.isMacintosh
  });
}
function $Wn(t) {
  if (!vr) return !1;
  const e = t.get(cs),
    n = t.get(fi);
  return rBx(n, {
    isGlass: e.isGlass === !0
  });
}
var sBx = function (t) {
    if ($Wn(t)) return t.get(Ah).newWindowTab();
  },
  oBx = function (t) {
    if ($Wn(t)) return t.get(Ah).showPreviousWindowTab();
  },
  aBx = function (t) {
    if ($Wn(t)) return t.get(Ah).showNextWindowTab();
  },
  lBx = function (t) {
    if ($Wn(t)) return t.get(Ah).moveWindowTabToNewWindow();
  },
  cBx = function (t) {
    if ($Wn(t)) return t.get(Ah).mergeAllWindowTabs();
  },
  uBx = function (t) {
    if ($Wn(t)) return t.get(Ah).toggleWindowTabsBar();
  };
fdt(), Vi(), NT(), ds(), kt(), A_(), hW(), E(), Lt(), ss(), cz(), _d(), nT(), au(), bi();