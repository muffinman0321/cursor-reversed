var HDt = class {
  constructor(e, t, n, i, r, s, o) {
    this._themeService = e, this._layoutService = t, this._environmentService = n, this._configService = i, this._partSplashService = r, this._disposables = new We();
    const a = this._disposables.add(new on());
    this._environmentService.isGlass || (a.value = It.once(t.onDidLayoutMainContainer)(() => {
      this._removePartsSplash(), Vl("code/didRemovePartsSplash"), a.clear();
    }));
    const c = this._disposables.add(new on()),
      l = () => {
        c.value = YO(rn, () => this._savePartsSplash(), 2500);
      };
    o.when(3).then(() => {
      It.any(It.filter(iue, u => u === rn.vscodeWindowId), s.mainPart.onDidLayout, e.onDidColorThemeChange)(l, void 0, this._disposables), l();
    }), i.onDidChangeConfiguration(u => {
      u.affectsConfiguration("window.titleBarStyle") && (this._didChangeTitleBarStyle = !0, this._savePartsSplash());
    }, this, this._disposables);
  }
  dispose() {
    this._disposables.dispose();
  }
  _savePartsSplash() {
    if (this._environmentService.isGlass) return;
    const e = this._themeService.getColorTheme();
    this._partSplashService.saveWindowSplash({
      zoomLevel: this._configService.getValue("window.zoomLevel"),
      baseTheme: Gbn(e.type),
      colorInfo: {
        foreground: e.getColor(pd)?.toString(),
        background: Ri.Format.CSS.formatHex(e.getColor(Fh) || PXt(e)),
        editorBackground: e.getColor(Fh)?.toString(),
        titleBarBackground: e.getColor(BXt)?.toString(),
        titleBarBorder: e.getColor(Y6o)?.toString(),
        activityBarBackground: e.getColor(O6o)?.toString(),
        activityBarBorder: e.getColor(F6o)?.toString(),
        sideBarBackground: e.getColor(cj)?.toString(),
        sideBarBorder: e.getColor(C2e)?.toString(),
        statusBarBackground: e.getColor(P6o)?.toString(),
        statusBarBorder: e.getColor(T8n)?.toString(),
        statusBarNoFolderBackground: e.getColor(L6o)?.toString(),
        windowBorder: e.getColor(Q6o)?.toString() ?? e.getColor(J6o)?.toString()
      },
      layoutInfo: this._shouldSaveLayoutInfo() ? {
        sideBarSide: this._layoutService.getSideBarPosition() === 1 ? "right" : "left",
        editorPartMinWidth: Aye.width,
        titleBarHeight: this._layoutService.isVisible("workbench.parts.titlebar", rn) ? uee(al(this._layoutService.getContainer(rn, "workbench.parts.titlebar"))) : 0,
        activityBarWidth: this._layoutService.activityBarDirection === "vertical" && this._layoutService.isVisible("workbench.parts.activitybar") ? $P(al(this._layoutService.getContainer(rn, "workbench.parts.activitybar"))) : 0,
        sideBarWidth: this._layoutService.isVisible("workbench.parts.sidebar") ? $P(al(this._layoutService.getContainer(rn, "workbench.parts.sidebar"))) : 0,
        auxiliarySideBarWidth: this._layoutService.isVisible("workbench.parts.auxiliarybar") ? $P(al(this._layoutService.getContainer(rn, "workbench.parts.auxiliarybar"))) : 0,
        statusBarHeight: this._layoutService.isVisible("workbench.parts.statusbar", rn) ? uee(al(this._layoutService.getContainer(rn, "workbench.parts.statusbar"))) : 0,
        windowBorder: this._layoutService.hasMainWindowBorder(),
        windowBorderRadius: this._layoutService.getMainWindowBorderRadius(),
        unifiedSideBarWidth: this._layoutService.isVisible("workbench.parts.unifiedsidebar") ? $P(al(this._layoutService.getContainer(rn, "workbench.parts.unifiedsidebar"))) : void 0
      } : void 0
    });
  }
  _shouldSaveLayoutInfo() {
    return !yV(rn) && !this._environmentService.isExtensionDevelopment && !this._didChangeTitleBarStyle;
  }
  _removePartsSplash() {
    const e = rn.document.getElementById(HDt._splashElementId);
    e && (e.style.display = "none"), rn.document.head.getElementsByClassName("initialShellColors")[0]?.remove();
  }
};
HDt.ID = "workbench.contrib.partsSplash", HDt._splashElementId = "monaco-parts-splash", HDt = re([C(0, Gr), C(1, Vc), C(2, nr), C(3, qt), C(4, aqm), C(5, ys), C(6, Ed)], HDt);
var C6a = class {
  constructor(e) {
    this.saveWindowSplash = e.saveWindowSplash.bind(e), this.saveGlassSplash = e.saveGlassSplash.bind(e);
  }
};
C6a = re([C(0, yd)], C6a), un(aqm, C6a, 1), ls(HDt.ID, HDt, ds.BlockStartup), I(), ms(), I(), ro(), we(), Vn(), Lhe(), Xn();
var nVe = class extends Ee {
  constructor(e, t, n) {
    super(), this.storageService = e, this.metricsService = t, this.logService = n, this.timerId = rn.setInterval(() => this.pollAndReport(), nVe.POLL_INTERVAL_MS);
  }
  dispose() {
    this.timerId !== void 0 && (rn.clearInterval(this.timerId), this.timerId = void 0), super.dispose();
  }
  async pollAndReport() {
    try {
      const e = await this.storageService.getStorageStats(-1);
      e && e.queryCount > 0 && this.reportStats("app", e);
      const t = await this.storageService.getStorageStats(1);
      t && t.queryCount > 0 && this.reportStats("ws", t);
    } catch (e) {
      this.logService.debug("[storage] Error getting storage stats", {
        error: e
      });
    }
  }
  reportStats(e, t) {
    const n = `sqlite.${e}`;
    for (const [i, r] of nVe.TIMING_BUCKET_LABELS.entries()) this.metricsService.report(`${n}.timing.${r}`, t.timingBuckets[i] ?? 0);
    this.metricsService.report(`${n}.query_count`, t.queryCount), this.metricsService.report(`${n}.total_time_ms`, t.totalTimeMs), this.metricsService.report(`${n}.max_time_ms`, t.maxTimeMs);
  }
};
nVe.ID = "workbench.contrib.storageStats", nVe.POLL_INTERVAL_MS = 3e5, nVe.TIMING_BUCKET_LABELS = ["lt_1ms", "1_10ms", "10_100ms", "100ms_1s", "1_10s", "10_100s", "gt_100s"], nVe = re([C(0, _n), C(1, fZ), C(2, Gn)], nVe), ls(nVe.ID, nVe, ds.Eventually), I(), we(), gn(), Xn(), Lk(), fv(), ms(), Lhe(), jr(), Ks(), mc(), c0t(), Ul(), kZ(), Bte();
var uhw = 15,
  dhw = "Idle extension host killer",
  uni = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      super(), this.userActivityService = e, this.metricsService = t, this.experimentService = n, this.extensionService = i, this.cursorExtensionIsolationService = r, this.hostService = s, this.nativeHostService = o, this.logService = a, this.aiGenerationRegistryService = c, this.backgroundWorkService = l, this.environmentService = h, this.idleCount = 0, this.consecutiveIdleMinutes = 0, this.tickCount = 0, this.timer = this._register(new CI()), this.extensionHostsKilledForIdle = !1, this.restartRequestedWhileStopping = !1, this.devCompletionHandoffStop = this._register(new on()), this.environmentService.remoteAuthority !== void 0 && this.logService.info("[IdleTimeContribution] Idle extension host killer disabled: workspace has a remote authority."), this._register(this.userActivityService.onDidChangeIsActive(p => {
        p && (this.consecutiveIdleMinutes = 0, this.restartExtensionHostsKilledForIdle("activity").catch(g => this.logService.error("[IdleTimeContribution] Failed to restart extension hosts after activity returned.", g)));
      })), this._register(this.hostService.onDidChangeFocus(p => {
        p && (this.consecutiveIdleMinutes = 0, this.restartExtensionHostsKilledForIdle("focus").catch(g => this.logService.error("[IdleTimeContribution] Failed to restart extension hosts after focus returned.", g)));
      })), this._register(this.aiGenerationRegistryService.inprogressAIGenerations.event(() => this.onAgentWorkChanged())), this._register(this.backgroundWorkService.backgroundWorkItems.event(() => this.onAgentWorkChanged())), this._register(this.backgroundWorkService.unsettledCompletionCount.event(() => this.onAgentWorkChanged())), this._register(Gje.onDidChange(() => this.onAgentWorkChanged())), this._register(u.register("forceIdleHostStopNow", () => this.forceIdleExtensionHostStopForDev())), this._register(u.register("armIdleHostStopAtNextCompletion", () => (this.devCompletionHandoffStop.value = this.backgroundWorkService.onDidEnqueueCompletion(() => {
        this.devCompletionHandoffStop.clear(), this.forceIdleExtensionHostStopForDev().then(p => {
          this.logService.info(`[IdleTimeContribution] Dev completion-handoff idle stop outcome: ${p}.`);
        });
      }), {
        armed: !0,
        unsettledCompletionCount: this.backgroundWorkService.unsettledCompletionCount.value
      }))), this.timer.cancelAndSet(() => {
        this.onTick().catch(p => this.logService.error("[IdleTimeContribution] Failed to process idle tick.", p));
      }, 6e4);
    }
    async onTick() {
      await this.retryRestartExtensionHostsKilledForIdle(), this.userActivityService.isActive ? this.consecutiveIdleMinutes = 0 : (this.idleCount++, this.consecutiveIdleMinutes++, await this.maybeStopExtensionHostsForIdle()), ++this.tickCount === uhw && (this.metricsService.report("client.idleMinutes.last15m", this.idleCount), this.idleCount = 0, this.tickCount = 0);
    }
    async retryRestartExtensionHostsKilledForIdle() {
      !this.extensionHostsKilledForIdle || !this.userActivityService.isActive && !this.hostService.hasFocus || (await this.restartExtensionHostsKilledForIdle(this.userActivityService.isActive ? "activity" : "focus"));
    }
    async maybeStopExtensionHostsForIdle() {
      if (this.environmentService.remoteAuthority !== void 0 || this.extensionHostsKilledForIdle || this.stopExtensionHostsForIdleInFlight || this.hostService.hasFocus) return;
      const e = this.experimentService.getDynamicConfig("idle_extension_host_killer_config", {
          disableExposureLog: !1
        }),
        t = e.idleMinutesToKillExtensionHost ?? 0,
        n = e.freeMemoryPercentageToKillExtensionHost ?? 0;
      if (t <= 0 || n <= 0 || this.consecutiveIdleMinutes < t) return;
      const i = await this.getFreeMemoryPercentage();
      if (i === void 0 || i > n) return;
      const r = this.describeActiveAgentWork();
      if (r) {
        this.logService.info(`[IdleTimeContribution] Skipping idle extension host stop after ${this.consecutiveIdleMinutes} idle minutes because ${r}.`);
        return;
      }
      const s = e.killUserExtensionHost ?? !1,
        o = this.cursorExtensionIsolationService.getCursorExtensionsIsolationEnabled() && !s,
        a = this.consecutiveIdleMinutes,
        c = this.hostService.hasFocus;
      let l = !1;
      this.stopExtensionHostsForIdleInFlight = this.stopExtensionHostsForIdle(t, a, c, i, n, o).then(u => {
        l = u;
      });
      try {
        await this.stopExtensionHostsForIdleInFlight;
      } finally {
        l || (this.restartRequestedWhileStopping = !1), this.stopExtensionHostsForIdleInFlight = void 0;
      }
    }
    describeActiveAgentWork() {
      const e = this.aiGenerationRegistryService.inprogressAIGenerations.value.length;
      if (e > 0) return `${e} AI generation(s) are in progress`;
      if (ezk(this.backgroundWorkService)) return "an agent is waiting on a background task";
      const t = this.backgroundWorkService.unsettledCompletionCount.value;
      if (t > 0) return `${t} background completion delivery(s) are unsettled`;
      if (Gje.enrolled) return "this machine is enrolled as a Remote Control target";
    }
    onAgentWorkChanged() {
      !this.extensionHostsKilledForIdle && !this.stopExtensionHostsForIdleInFlight || this.describeActiveAgentWork() && this.restartExtensionHostsKilledForIdle("agent").catch(e => this.logService.error("[IdleTimeContribution] Failed to restart extension hosts after agent work resumed.", e));
    }
    async getFreeMemoryPercentage() {
      try {
        const {
          freemem: e,
          totalmem: t
        } = await this.nativeHostService.getOSStatistics();
        return t <= 0 ? void 0 : e / t * 100;
      } catch (e) {
        this.logService.warn("[IdleTimeContribution] Failed to read OS memory statistics.", e);
        return;
      }
    }
    async stopExtensionHostsForIdle(e, t, n, i, r, s) {
      const o = this.describeActiveAgentWork();
      return o ? (this.logService.info(`[IdleTimeContribution] Skipping idle extension host stop at the hard-stop boundary because ${o}.`), !1) : (this.logService.info(`[IdleTimeContribution] Hard stopping ${s ? "cursor builtin" : "local"} extension hosts after ${t} idle minutes (threshold=${e}, freeMemory=${i.toFixed(1)}%, freeMemoryThreshold=${r}%).`), await this.extensionService.hardStopLocalExtensionHosts(dhw, {
        cursorBuiltinHostsOnly: s
      }), this.extensionHostsKilledForIdle = !0, f5(a => {
        a.setFingerprint(["extension-host-idle-kill"]), a.setTag("error_type", "extension-host-idle-kill"), a.setTag("idle_minutes", t.toString()), a.setTag("threshold_minutes", e.toString()), a.setTag("had_window_focus", n.toString()), a.setTag("cursor_builtin_hosts_only", s.toString()), a.setTag("free_memory_percentage", i.toFixed(1)), a.setTag("free_memory_threshold_percentage", r.toString()), a.setContext("extensionHostIdleKill", {
          idleMinutes: t,
          thresholdMinutes: e,
          hadWindowFocus: n,
          cursorBuiltinHostsOnly: s,
          freeMemoryPercentage: i,
          freeMemoryThresholdPercentage: r
        }), u2(new Error(`Hard stopped local extension hosts after ${t} idle minutes.`));
      }), (this.restartRequestedWhileStopping || this.userActivityService.isActive) && (this.restartRequestedWhileStopping = !1, await this.restartExtensionHostsKilledForIdle("activity")), !0);
    }
    async forceIdleExtensionHostStopForDev() {
      if (this.extensionHostsKilledForIdle || this.stopExtensionHostsForIdleInFlight) return "busy";
      const e = this.cursorExtensionIsolationService.getCursorExtensionsIsolationEnabled();
      let t = !1;
      this.stopExtensionHostsForIdleInFlight = this.stopExtensionHostsForIdle(0, this.consecutiveIdleMinutes, this.hostService.hasFocus, 0, 100, e).then(n => {
        t = n;
      });
      try {
        return await this.stopExtensionHostsForIdleInFlight, t ? "stopped" : "protected";
      } finally {
        t || (this.restartRequestedWhileStopping = !1), this.stopExtensionHostsForIdleInFlight = void 0;
      }
    }
    async restartExtensionHostsKilledForIdle(e) {
      if (!this.extensionHostsKilledForIdle) {
        this.stopExtensionHostsForIdleInFlight && (this.restartRequestedWhileStopping = !0);
        return;
      }
      if (this.restartExtensionHostsInFlight) {
        await this.restartExtensionHostsInFlight;
        return;
      }
      this.restartExtensionHostsInFlight = (async () => {
        this.logService.info(`[IdleTimeContribution] Restarting extension hosts after idle stop due to ${e}.`), await this.extensionService.startMissingLocalExtensionHosts(), this.extensionHostsKilledForIdle = !1;
      })();
      try {
        await this.restartExtensionHostsInFlight;
      } finally {
        this.restartExtensionHostsInFlight = void 0;
      }
    }
  };
uni.ID = "workbench.contrib.idleTime", uni = re([C(0, cxt), C(1, fZ), C(2, zr), C(3, Ua), C(4, gnt), C(5, ec), C(6, yd), C(7, Gn), C(8, afa), C(9, Zq), C(10, I8), C(11, nr)], uni), ls(uni.ID, uni, ds.Eventually, {
  disableInGlass: !0
}), I(), I(), ut(), ni(), qn(), dn(), hi(), Id(), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.localHistory.revealInOS",
      title: Ho ? De(7513, "Reveal in File Explorer") : Di ? De(7514, "Reveal in Finder") : De(7515, "Open Containing Folder"),
      menu: {
        id: Le.TimelineItemContext,
        group: "4_reveal",
        order: 1,
        when: he.and(Wje, Ru.Scheme.isEqualTo(ft.file))
      }
    });
  }
  async run(e, t) {
    const n = e.get(fie),
      i = e.get(yd),
      {
        entry: r
      } = await r3e(n, t);
    r && (await i.showItemInFolder(r.location.with({
      scheme: ft.file
    }).fsPath));
  }
}), I(), ni(), I(), Fo(), Si(), wI(), Qt(), El(), ut(), ni(), Lp(), tf(), Wi(), tc(), $i();
var cqm = De(7851, "Merge Editor (Dev)"),
  lqm = class extends vt {
    constructor() {
      super({
        id: "merge.dev.openContentsJson",
        category: cqm,
        title: De(7852, "Open Merge Editor State from JSON"),
        icon: Oe.layoutCentered,
        f1: !0
      });
    }
    async run(e, t) {
      const n = e.get(Vs),
        i = e.get(Fu),
        r = e.get(hn),
        s = e.get(gc),
        o = e.get(cse),
        a = e.get(Mi);
      t || (t = {});
      let c;
      if (t.data) c = t.data;else {
        const E = await n.input({
          prompt: k(7850, null),
          value: await i.readText()
        });
        if (E === void 0) return;
        c = E !== "" ? JSON.parse(E) : {
          base: "",
          input1: "",
          input2: "",
          result: "",
          languageId: "plaintext"
        };
      }
      const l = Ae.joinPath(o.tmpDir, Vts()),
        u = s.getExtensions(c.languageId)[0] || "",
        h = Ae.joinPath(l, `/base${u}`),
        p = Ae.joinPath(l, `/input1${u}`),
        g = Ae.joinPath(l, `/input2${u}`),
        f = Ae.joinPath(l, `/result${u}`),
        v = Ae.joinPath(l, `/initialResult${u}`);
      async function b(E, x) {
        await a.writeFile(E, Ai.fromString(x));
      }
      const y = await hhw(n, t.resultState);
      await Promise.all([b(h, c.base), b(p, c.input1), b(g, c.input2), b(f, y ? c.initialResult || "" : c.result), b(v, c.initialResult || "")]);
      const w = {
        base: {
          resource: h
        },
        input1: {
          resource: p,
          label: "Input 1",
          description: "Input 1",
          detail: "(from JSON)"
        },
        input2: {
          resource: g,
          label: "Input 2",
          description: "Input 2",
          detail: "(from JSON)"
        },
        result: {
          resource: f
        }
      };
      r.openEditor(w);
    }
  };
async function hhw(e, t) {
  return t ? t === "initial" : (await e.pick([{
    label: "result",
    result: !1
  }, {
    label: "initial result",
    result: !0
  }], {
    canPickMany: !1
  }))?.result;
}
var phw = class extends vt {
    constructor(e) {
      super(e);
    }
    run(e) {
      const {
        activeEditorPane: t
      } = e.get(hn);
      if (t instanceof Nj) {
        const n = t.viewModel.get();
        if (!n) return;
        this.runWithViewModel(n, e);
      }
    }
  },
  mhw = class extends phw {
    constructor() {
      super({
        id: "merge.dev.openSelectionInTemporaryMergeEditor",
        category: cqm,
        title: De(7853, "Open Selection In Temporary Merge Editor"),
        icon: Oe.layoutCentered,
        f1: !0
      });
    }
    async runWithViewModel(e, t) {
      const n = e.selectionInBase.get()?.rangesInBase;
      if (!n || n.length === 0) return;
      const i = n.map(a => e.model.base.getValueInRange(a)).join(`
`),
        r = n.map(a => e.inputCodeEditorView1.editor.getModel().getValueInRange(e.model.translateBaseRangeToInput(1, a))).join(`
`),
        s = n.map(a => e.inputCodeEditorView2.editor.getModel().getValueInRange(e.model.translateBaseRangeToInput(2, a))).join(`
`),
        o = n.map(a => e.resultCodeEditorView.editor.getModel().getValueInRange(e.model.translateBaseRangeToResult(a))).join(`
`);
      new lqm().run(t, {
        data: {
          base: i,
          input1: r,
          input2: s,
          result: o,
          languageId: e.resultCodeEditorView.editor.getModel().getLanguageId()
        }
      });
    }
  };
Ye(lqm), Ye(mhw), I(), zo(), we(), hi(), Ui(), Ir(), Qt(), ut(), ni(), Lp(), wi(), _h(), dn(), jc(), tf(), Xn(), tr(), lo(), Xa(), bp(), tc(), pr(), Vn(), di(), ms(), vpe(), mc(), OA(), QS();
var Nlt = De(9112, "Remote Tunnels"),
  Uxe = "remoteTunnelConnection",
  ghw = new Mt(Uxe, "disconnected"),
  T6a = "remoteTunnelServiceUsed",
  uqm = "remoteTunnelServicePromptedPreview",
  dqm = "remoteTunnelExtensionRecommended",
  hqm = "remoteTunnelHasUsed",
  fhw = 240 * 1e3,
  vhw = 2,
  $xe;
(e => {
  e.turnOn = k(9072, null), e.turnOff = k(9073, null), e.showLog = k(9074, null), e.configure = k(9075, null), e.copyToClipboard = k(9076, null), e.learnMore = k(9077, null);
})($xe || ($xe = {}));