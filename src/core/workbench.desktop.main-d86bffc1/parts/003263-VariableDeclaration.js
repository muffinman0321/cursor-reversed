var p6a = class extends h6a {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M) {
    super(i, r, o, a, u), this._fileService = e, this._timerService = t, this._nativeHostService = n, this._telemetryService = s, this._environmentService = c, this._productService = l, this._analyticsService = h, this._aiSettingsService = p, this._windowAnalyticsService = g, this._workspaceContextService = f, this._cursorHooksService = v, this._diffDecorationVisibilityService = b, this._composerModesService = y, this._composerEffectiveAllowlistService = w, this._experimentService = E, this._reactiveStorageService = x, this._storageService = A, this._remoteAgentService = M, this._report().catch(Vr), this._scheduleStartupAnalytics();
  }
  _scheduleStartupAnalytics() {
    try {
      const e = 3e3 + Math.floor(Math.random() * 3001);
      setTimeout(async () => {
        try {
          await this._timerService.whenReady();
          const {
            arch: t,
            type: n,
            release: i
          } = await this._nativeHostService.getOSProperties();
          this._windowAnalyticsService.setMachineClientContext({
            os: n,
            arch: t,
            osVersion: i,
            version: this._productService.version
          }), this._analyticsService.setClientContext({
            client: {
              os: n,
              arch: t,
              osVersion: i,
              version: this._productService.version
            }
          }), await nUh();
          const r = lE(),
            s = !r.isAdminControlled || r.enableSmartAuto,
            o = this._composerModesService.getModeAutoRun("agent"),
            a = this._composerModesService.getModeFullAutoRun("agent"),
            c = this._composerModesService.getModeSmartModeAutoRun("agent"),
            l = this._reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1,
            u = ph(this._storageService, "sandboxSupported") === !0,
            h = ph(this._storageService, "sandboxAutoRunSettingEnabled") === !0,
            p = await X0S(this._experimentService, this._remoteAgentService, {
              disableExposureLog: !0
            }),
            g = Pva({
              settings: r,
              legacyTerminalEnabled: l,
              sandboxSupported: u,
              sandboxSettingsGateEnabled: p
            }),
            f = h || r.isAdminControlled && g,
            v = W4h({
              autoRun: o,
              smartAutoRun: c,
              fullAutoRun: a,
              sandboxAutoRun: f,
              isDisabledByAdmin: r.isDisabledByAdmin,
              isAdminControlled: r.isAdminControlled,
              enableAllowlistMode: r.enableAllowlistMode,
              enableRunEverything: r.enableRunEverything,
              enableSmartAuto: s,
              allowedCommandsLength: r.allowedCommands?.length ?? 0,
              mcpAllowedToolsLength: r.mcpAllowedTools?.length ?? 0,
              canUseYoloWithSandbox: g && r.sandboxingControls?.sandboxing !== "disabled",
              permissionsFileConstrainsUnrestrictedMode: this._composerEffectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode(),
              permissionsFileApprovalMode: this._composerEffectiveAllowlistService.getPermissionsFileApprovalMode()
            }),
            b = vN_(v, g);
          this._analyticsService.trackEvent("client.startup_metadata", {
            os: n,
            arch: t,
            version: this._productService.version,
            inlineDiffsEnabled: !this._diffDecorationVisibilityService.shouldHideInlineDiffs(),
            shell_approval_mode: b,
            shell_allowlist_count: r.allowedCommands?.length ?? 0,
            mcp_allowlist_count: r.mcpAllowedTools?.length ?? 0
          });
          const w = this._workspaceContextService.getWorkspace().folders.length;
          this._analyticsService.trackEvent("client.workspace_info", {
            workspaceFolderCount: w
          });
          const E = this._cursorHooksService.getHooksCounts();
          this._analyticsService.trackEvent("hooks.info", {
            user_hooks_count: E.user,
            project_hooks_count: E.project,
            team_hooks_count: E.team,
            enterprise_hooks_count: E.enterprise,
            claude_user_hooks_count: E.claudeUser,
            claude_project_hooks_count: E.claudeProject,
            claude_project_local_hooks_count: E.claudeProjectLocal,
            has_any_hooks: E.user + E.project + E.team + E.enterprise + E.claudeUser + E.claudeProject + E.claudeProjectLocal > 0
          });
          const x = Z5k(this._aiSettingsService.getAllPotentialModelsWithStatus(), this._aiSettingsService.getAvailableModelsWithStatus().map(A => A.name));
          this._analyticsService.trackEvent("client.models_snapshot", {
            enabledModels: x.enabledModels,
            disabledModels: x.disabledModels,
            enabledCount: x.enabledModels.length,
            disabledCount: x.disabledModels.length
          });
        } catch {}
      }, e);
    } catch {}
  }
  async _report() {
    const e = await this._isStandardStartup();
    this._appendStartupTimes(e).catch(Vr);
  }
  async _appendStartupTimes(e) {
    const t = this._environmentService.args["prof-append-timers"],
      n = this._environmentService.args["prof-duration-markers"],
      i = this._environmentService.args["prof-duration-markers-file"];
    if (!(!t && !n)) try {
      await Promise.all([this._timerService.whenReady(), $l(15e3)]);
      const r = await this._timerService.perfBaseline,
        s = await this._resolveStartupHeapStatistics();
      if (s && this._telemetryLogHeapStatistics(s), t) {
        const o = id([this._timerService.startupMetrics.ellapsed, this._productService.nameShort, (this._productService.commit || "").slice(0, 10) || "0000000000", this._telemetryService.sessionId, e === void 0 ? "standard_start" : `NO_standard_start : ${e}`, `${String(r).padStart(4, "0")}ms`, s ? this._printStartupHeapStatistics(s) : void 0]).join("	") + `
`;
        await this._appendContent(Ae.file(t), o);
      }
      if (n?.length) {
        const o = [];
        for (const c of n) {
          let l = 0;
          if (c === "ellapsed") l = this._timerService.startupMetrics.ellapsed;else if (c.indexOf("-") !== -1) {
            const u = c.split("-");
            u.length === 2 && (l = this._timerService.getDuration(u[0], u[1]));
          }
          l && (o.push(c), o.push(`${l}`));
        }
        const a = `${o.join("	")}
`;
        i ? await this._appendContent(Ae.file(i), a) : console.log(a);
      }
    } catch (r) {
      console.error(r);
    } finally {
      this._nativeHostService.exit(0);
    }
  }
  async _isStandardStartup() {
    const e = await this._nativeHostService.getWindowCount();
    return e !== 1 ? `Expected window count : 1, Actual : ${e}` : super._isStandardStartup();
  }
  async _appendContent(e, t) {
    const n = [];
    (await this._fileService.exists(e)) && n.push((await this._fileService.readFile(e)).value), n.push(Ai.fromString(t)), await this._fileService.writeFile(e, Ai.concat(n));
  }
  async _resolveStartupHeapStatistics() {
    if (!this._environmentService.args["enable-tracing"] || !this._environmentService.args["trace-startup-file"] || this._environmentService.args["trace-startup-format"] !== "json" || !this._environmentService.args["trace-startup-duration"]) return;
    const e = await this._nativeHostService.getProcessId(),
      t = performance.memory?.usedJSHeapSize ?? 0;
    let n = 0,
      i = 0,
      r = 0,
      s = 0;
    try {
      const o = JSON.parse((await this._fileService.readFile(Ae.file(this._environmentService.args["trace-startup-file"]))).value.toString());
      for (const a of o.traceEvents) if (a.pid === e) {
        switch (a.name) {
          case "MinorGC":
            n++;
            break;
          case "MajorGC":
            i++;
            break;
          case "V8.GCFinalizeMC":
          case "V8.GCScavenger":
            s += a.dur;
            break;
        }
        (a.name === "MajorGC" || a.name === "MinorGC") && typeof a.args?.usedHeapSizeAfter == "number" && typeof a.args.usedHeapSizeBefore == "number" && (r += a.args.usedHeapSizeBefore - a.args.usedHeapSizeAfter);
      }
      return {
        minorGCs: n,
        majorGCs: i,
        used: t,
        garbage: r,
        duration: Math.round(s / 1e3)
      };
    } catch (o) {
      console.error(o);
    }
  }
  _telemetryLogHeapStatistics({
    used: e,
    garbage: t,
    majorGCs: n,
    minorGCs: i,
    duration: r
  }) {}
  _printStartupHeapStatistics({
    used: e,
    garbage: t,
    majorGCs: n,
    minorGCs: i,
    duration: r
  }) {
    return `Heap: ${Math.round(e / 1048576)}MB (used) ${Math.round(t / 1048576)}MB (garbage) ${n} (MajorGC) ${i} (MinorGC) ${r}ms (GC duration)`;
  }
};
p6a = re([C(0, Mi), C(1, k2e), C(2, yd), C(3, hn), C(4, UC), C(5, jh), C(6, Ed), C(7, GM), C(8, yv), C(9, Ko), C(10, oE), C(11, Yo), C(12, oP), C(13, i_a), C(14, ei), C(15, U8), C(16, jhe), C(17, PC), C(18, e2e), C(19, zr), C(20, Co), C(21, _n), C(22, Jd)], p6a), I(), gn(), Fo(), Ui(), eo(), Sn(), Wi(), Xn(), I(), nHe(), Mn(), nt(), Xn(), I(), ii();
function Xdw(e, t, n, i) {
  const r = new Zdw(e);
  i ? Vmt.onUnexpectedError(r) : n.error(r);
}
var Zdw = class extends Error {
  constructor(e) {
    if (Error.hasOwnProperty("stackTraceLimit")) {
      const n = Error,
        i = n.stackTraceLimit;
      n.stackTraceLimit = 0, super(`PerfSampleError: by ${e.source} in ${e.sample.location}`), n.stackTraceLimit = i;
    } else super(`PerfSampleError: by ${e.source} in ${e.sample.location}`);
    this.name = "PerfSampleError", this.selfTime = e.sample.selfTime;
    const t = [e.sample.absLocation, ...e.sample.caller.map(n => n.absLocation)];
    this.stack = `
	 at ${t.join(`
	 at `)}`;
  }
};
ap(), hi();
var iqm = vn("IProfileAnalysisWorkerService"),
  m6a = class {
    constructor(e, t) {
      this._telemetryService = e, this._logService = t;
    }
    async _withWorker(e) {
      const t = TEt($d.asBrowserUri("vs/platform/profiling/electron-sandbox/profileAnalysisWorkerMain.js"), "CpuProfileAnalysisWorker");
      try {
        return await e(t.proxy);
      } finally {
        t.dispose();
      }
    }
    async analyseBottomUp(e, t, n, i) {
      return this._withWorker(async r => {
        const s = await r.$analyseBottomUp(e);
        if (s.kind === 2) for (const o of s.samples) Xdw({
          sample: o,
          perfBaseline: n,
          source: t(o.url)
        }, this._telemetryService, this._logService, i);
        return s.kind;
      });
    }
    async analyseByLocation(e, t) {
      return this._withWorker(async n => await n.$analyseByUrlCategory(e, t));
    }
  };
m6a = re([C(0, jh), C(1, Gn)], m6a), un(iqm, m6a, 1), iHe();
var g6a = class {
  constructor(e, t, n, i, r, s, o) {
    this._environmentService = e, this._fileService = t, this._logService = n, !tJt(e).isExtensionDevTestFromCli && r.perfBaseline.then(c => {
      if ((e.isBuilt ? n.info : n.trace).apply(n, [`[perf] Render performance baseline is ${c}ms`]), c < 0) return;
      const l = c * 10,
        u = new PerformanceObserver(async h => {
          u.takeRecords();
          const p = h.getEntries().map(f => f.duration).reduce((f, v) => Math.max(f, v), 0);
          if (p < l) return;
          if (!s.getValue("application.experimental.rendererProfiling")) {
            n.debug(`[perf] SLOW task detected (${p}ms) but renderer profiling is disabled via 'application.experimental.rendererProfiling'`);
            return;
          }
          const g = zn();
          n.warn(`[perf] Renderer reported VERY LONG TASK (${p}ms), starting profiling session '${g}'`), u.disconnect();
          for (let f = 0; f < 3; f++) try {
            const v = await i.profileRenderer(g, 5e3);
            if ((await o.analyseBottomUp(v, y => "<<renderer>>", c, !0)) === 2) {
              this._store(v, g);
              break;
            }
            await $l(15e3);
          } catch (v) {
            n.error(v);
            break;
          }
          u.observe({
            entryTypes: ["longtask"]
          });
        });
      u.observe({
        entryTypes: ["longtask"]
      }), this._observer = u;
    });
  }
  dispose() {
    this._observer?.disconnect();
  }
  async _store(e, t) {
    const n = Zr(this._environmentService.tmpDir, `renderer-${Math.random().toString(16).slice(2, 8)}.cpuprofile.json`);
    await this._fileService.writeFile(n, Ai.fromString(JSON.stringify(e))), this._logService.info(`[perf] stored profile to DISK '${n}'`, t);
  }
};
g6a = re([C(0, yv), C(1, Mi), C(2, Gn), C(3, yd), C(4, k2e), C(5, qt), C(6, iqm)], g6a), _h(), ut(), Ux(), yn.as(Mu.Workbench).registerWorkbenchContribution(g6a, 4), yn.as(Mu.Workbench).registerWorkbenchContribution(d6a, 3), ls(void 0, p6a, ds.WindowEventually), yn.as(gu.Configuration).registerConfiguration({
  ...x9n,
  properties: {
    "application.experimental.rendererProfiling": {
      type: "boolean",
      default: !1,
      tags: ["experimental", "onExP"],
      markdownDescription: k(8484, null)
    }
  }
}), I(), ut(), we(), di(), Mn(), jc(), gdr(), Gl(), jl(), wi(), Sn(), dn(), Wi(), Xn(), W_(), tr(), lo(), bp(), tc(), Vn(), ap(), bd(), Op(), OA(), rg(), tj(), $i(), jr(), mc(), Nd(), Tu(), QS(), Dg(), OC(), fT(), Gx(), us(), nt(), Mp(), QT();
var f6a = class extends OB {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z, X, K) {
    super(e, t, n, i, r, s, o, a, c, l, u, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, h, X, Z), this._register(h.onBeforeShutdown(Q => Q.veto(this.beforeShutdown(), "veto.tasks")));
  }
  _getTaskSystem() {
    if (this._taskSystem) return this._taskSystem;
    const e = this._createTerminalTaskSystem();
    this._taskSystem = e;
    const t = new We();
    return t.add(this._taskSystem.onDidStateChange(n => {
      this._taskRunningState.set(this._taskSystem.isActiveSync()), this._onDidStateChange.fire(n);
    })), this._taskSystemListeners.value = t, this._taskSystem;
  }
  _computeLegacyConfiguration(e) {
    const {
      config: t,
      hasParseErrors: n
    } = this._getConfiguration(e);
    return n ? Promise.resolve({
      workspaceFolder: e,
      hasErrors: !0,
      config: void 0
    }) : t ? Promise.resolve({
      workspaceFolder: e,
      config: t,
      hasErrors: !1
    }) : Promise.resolve({
      workspaceFolder: e,
      hasErrors: !0,
      config: void 0
    });
  }
  _versionAndEngineCompatible(e) {
    const t = e && e.version ? e.version : void 0,
      n = this.executionEngine;
    return t === void 0 || e3p("0.1.0", t) && n === B4.Process || e3p("2.0.0", t) && n === B4.Terminal;
  }
  beforeShutdown() {
    if (!this._taskSystem || !this._taskSystem.isActiveSync() || this._taskSystem instanceof kAr) return !1;
    let e;
    return this._taskSystem.canAutoTerminate() ? e = Promise.resolve({
      confirmed: !0
    }) : e = this._dialogService.confirm({
      message: k(10191, null),
      primaryButton: k(10192, null)
    }), e.then(t => t.confirmed ? this._taskSystem.terminateAll().then(n => {
      let i = !0,
        r;
      for (const s of n) i = i && s.success, r === void 0 && s.code !== void 0 && (r = s.code);
      return i ? (this._taskSystem = void 0, this._disposeTaskSystemListeners(), !1) : r && r === mdr.ProcessNotFound ? this._dialogService.confirm({
        message: k(10193, null),
        primaryButton: k(10194, null),
        type: "info"
      }).then(s => !s.confirmed) : !0;
    }, n => !0) : !0);
  }
};
f6a = re([C(0, qt), C(1, tT), C(2, Vk), C(3, UC), C(4, Oc), C(5, Wn), C(6, hn), C(7, Mi), C(8, ei), C(9, jh), C(10, tm), C(11, Ed), C(12, yc), C(13, Ua), C(14, Vs), C(15, _z), C(16, Af), C(17, rP), C(18, _n), C(19, Om), C(20, zs), C(21, Mc), C(22, pi), C(23, Tn), C(24, nr), C(25, lne), C(26, ql), C(27, wc), C(28, sg), C(29, ah), C(30, cz), C(31, oE), C(32, Gn), C(33, Gr), C(34, wt), C(35, Jd), C(36, P0)], f6a), un(dOe, f6a, 1), I(), ut(), ga(), ni(), Hr(), L8(), ob(), hi(), _h(), pr(), ms(), I(), nt();
var v6a = vn("externalTerminal");
aO(v6a, "externalTerminal"), Sn(), jI(), OR();
var rqm = "workbench.action.terminal.openNativeConsole";
rs.registerCommandAndKeybindingRule({
  id: rqm,
  primary: Me.CtrlCmd | Me.Shift | ve.KeyC,
  when: Or.notFocus,
  weight: 200,
  handler: async e => {
    const t = e.get(h0),
      n = e.get(v6a),
      i = e.get(qt),
      r = e.get(F2),
      s = t.getLastActiveWorkspaceRoot(),
      o = i.getValue("terminal.external");
    if (s?.scheme === ft.file) {
      n.openTerminal(o, s.fsPath);
      return;
    }
    try {
      if (s?.scheme === ft.vscodeRemote) {
        const c = await r.getCanonicalURI(s);
        if (c.scheme === ft.file) {
          n.openTerminal(o, c.fsPath);
          return;
        }
      }
    } catch {}
    const a = t.getLastActiveFile(ft.file);
    if (a?.scheme === ft.file) {
      n.openTerminal(o, WO(a.fsPath));
      return;
    }
    try {
      if (a?.scheme === ft.vscodeRemote) {
        const c = await r.getCanonicalURI(a);
        if (c.scheme === ft.file) {
          n.openTerminal(o, c.fsPath);
          return;
        }
      }
    } catch {}
    n.openTerminal(o, void 0);
  }
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: rqm,
    title: De(6932, "Open New External Terminal")
  }
});
var _6a = class {
  constructor(e) {
    this._externalTerminalService = e, this._updateConfiguration();
  }
  async _updateConfiguration() {
    const e = await this._externalTerminalService.getDefaultTerminalForPlatforms(),
      t = yn.as(gu.Configuration),
      n = {
        type: "string",
        enum: ["integrated", "external", "both"],
        enumDescriptions: [k(6923, null), k(6924, null), k(6925, null)],
        default: "integrated"
      };
    t.registerConfiguration({
      id: "externalTerminal",
      order: 100,
      title: k(6926, null),
      type: "object",
      properties: {
        "terminal.explorerKind": {
          ...n,
          description: k(6927, null)
        },
        "terminal.sourceControlRepositoriesKind": {
          ...n,
          description: k(6928, null)
        },
        "terminal.external.windowsExec": {
          type: "string",
          description: k(6929, null),
          default: e.windows,
          scope: 1
        },
        "terminal.external.osxExec": {
          type: "string",
          description: k(6930, null),
          default: oAk,
          scope: 1
        },
        "terminal.external.linuxExec": {
          type: "string",
          description: k(6931, null),
          default: e.linux,
          scope: 1
        }
      }
    });
  }
};
_6a = re([C(0, v6a)], _6a);
var Qdw = yn.as(Mu.Workbench);
Qdw.registerWorkbenchContribution(_6a, 3), I(), ni(), Mn(), I(), ut(), Jt(), Uu(), ni(), Sn(), I(), qn(), NR(), AF();
var sqm = class {
  constructor(e, t, n) {
    this._nativeHostService = n, this._isUsingNativeTitleBars = E8(e), this._webviewMainService = Nx.toService(t.getChannel("webview"));
  }
  didFocus() {
    this.setIgnoreMenuShortcuts(!0);
  }
  didBlur() {
    this.setIgnoreMenuShortcuts(!1);
  }
  get _shouldToggleMenuShortcutsEnablement() {
    return Di || this._isUsingNativeTitleBars;
  }
  setIgnoreMenuShortcuts(e) {
    this._shouldToggleMenuShortcutsEnablement && this._webviewMainService.setIgnoreMenuShortcuts({
      windowId: this._nativeHostService.windowId
    }, e);
  }
};
xo();
var Jdw = class extends vt {
    constructor() {
      super({
        id: "workbench.action.webview.openDeveloperTools",
        title: De(11602, "Open Webview Developer Tools"),
        category: Kn.Developer,
        metadata: {
          description: k(11599, null)
        },
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(yd);
      ua().document.querySelectorAll("iframe.webview.ready").length && (console.info(k(11600, null)), t.openDevTools());
    }
  },
  ehw = class extends vt {
    constructor() {
      super({
        id: wis,
        title: k(11601, null),
        category: Kn.Developer
      });
    }
    async run(e) {
      const t = e.get(qt),
        n = e.get(YN),
        i = e.get(yd);
      await Promise.resolve(), new sqm(t, n, i).setIgnoreMenuShortcuts(!1);
    }
  },
  oqm = class i$a extends vt {
    constructor() {
      super({
        id: i$a.ID,
        title: i$a.LABEL,
        category: Kn.Developer,
        menu: [{
          id: Le.CommandPalette
        }]
      });
    }
    async run(t) {
      const i = await t.get(yd).reloadWindowCSS(),
        r = ua().document.querySelectorAll('link[rel="stylesheet"]');
      for (const s of r) {
        const o = s,
          a = new URL(o.href);
        a.searchParams.set("hash", i[s.id + ".css"] ?? Date.now().toString()), o.href = a.toString();
      }
    }
  };
oqm.ID = "workbench.action.webview.reloadCssAction", oqm.LABEL = De(11603, "Reload CSS"), I(), I(), Ct(), we(), nt(), I(), $ft(), Ct(), we(), d1(), Sn(), oc(), yC(), w4();
var b6a = class extends Ee {
  constructor(e, t) {
    super(), this._themeService = e, this._configurationService = t, this._cachedWebViewThemeData = void 0, this._onThemeDataChanged = this._register(new be()), this.onThemeDataChanged = this._onThemeDataChanged.event, this._themeService.isDisposed || this._register(this._themeService.onDidColorThemeChange(() => {
      this._reset();
    }));
    const n = ["editor.fontFamily", "editor.fontWeight", "editor.fontSize", "accessibility.underlineLinks"];
    this._configurationService.isDisposed || this._register(this._configurationService.onDidChangeConfiguration(i => {
      n.some(r => i.affectsConfiguration(r)) && this._reset();
    }));
  }
  getTheme() {
    return this._themeService.getColorTheme();
  }
  getWebviewThemeData() {
    if (!this._cachedWebViewThemeData) {
      const e = this._configurationService.getValue("editor"),
        t = e.fontFamily || _A.fontFamily,
        n = e.fontWeight || _A.fontWeight,
        i = e.fontSize || _A.fontSize,
        r = this._configurationService.getValue("accessibility.underlineLinks"),
        s = this._themeService.getColorTheme(),
        o = Dss().getColors().reduce((l, u) => {
          const h = s.getColor(u.id);
          return h && (l["vscode-" + u.id.replace(".", "-")] = h.toString()), l;
        }, {}),
        a = {
          "vscode-font-family": m5t,
          "vscode-font-weight": "normal",
          "vscode-font-size": "13px",
          "vscode-editor-font-family": t,
          "vscode-editor-font-weight": n,
          "vscode-editor-font-size": i + "px",
          "text-link-decoration": r ? "underline" : "none",
          ...o
        },
        c = CDr.fromTheme(s);
      this._cachedWebViewThemeData = {
        styles: a,
        activeTheme: c,
        themeLabel: s.label,
        themeId: s.settingsId
      };
    }
    return this._cachedWebViewThemeData;
  }
  _reset() {
    this._cachedWebViewThemeData = void 0, this._onThemeDataChanged.fire();
  }
};
b6a = re([C(0, OF), C(1, qt)], b6a);
var CDr = (e => (e.light = "vscode-light", e.dark = "vscode-dark", e.highContrast = "vscode-high-contrast", e.highContrastLight = "vscode-high-contrast-light", e))(CDr || {});
(e => {
  function t(n) {
    switch (n.type) {
      case ef.LIGHT:
        return "vscode-light";
      case ef.DARK:
        return "vscode-dark";
      case ef.HIGH_CONTRAST_DARK:
        return "vscode-high-contrast";
      case ef.HIGH_CONTRAST_LIGHT:
        return "vscode-high-contrast-light";
    }
  }
  e.fromTheme = t;
})(CDr || (CDr = {})), I(), e_(), Jt(), Ins(), gn(), Lr(), Ct(), zC(), we(), hi(), LCe(), Qt(), eo(), ut(), Hp(), ni(), Sn(), ka(), Wi(), nt(), Xn(), tr(), OR(), B2(), I(), hi(), Qt(), B2();
var thw = class {
  constructor(e, t, n) {
    this._getExtensionLocation = e, this._getMappings = t, this.tunnelService = n, this._tunnels = new Map();
  }
  async getRedirect(e, t) {
    const n = Ae.parse(t),
      i = NZi(n);
    if (i) {
      for (const r of this._getMappings()) if (r.webviewPort === i.port) {
        const s = this._getExtensionLocation();
        if (s && s.scheme === ft.vscodeRemote) {
          const o = e && (await this.getOrCreateTunnel(e, r.extensionHostPort));
          if (o) return o.tunnelLocalPort === r.webviewPort ? void 0 : encodeURI(n.with({
            authority: `127.0.0.1:${o.tunnelLocalPort}`
          }).toString(!0));
        }
        if (r.webviewPort !== r.extensionHostPort) return encodeURI(n.with({
          authority: `${i.address}:${r.extensionHostPort}`
        }).toString(!0));
      }
    }
  }
  async dispose() {
    for (const e of this._tunnels.values()) await e.dispose();
    this._tunnels.clear();
  }
  async getOrCreateTunnel(e, t) {
    const n = this._tunnels.get(t);
    if (n) return n;
    const i = await this.tunnelService.openTunnel({
      getAddress: async () => e
    }, void 0, t);
    let r;
    return typeof i == "string" && (r = void 0), r && this._tunnels.set(t, r), r;
  }
};
jr(), I(), wI(), hi(), ga(), Qt(), Wi(), I(), E6(), ga();
var nhw = new Map([[".svg", "image/svg+xml"], [".txt", ab.text], [".css", "text/css"], [".js", "application/javascript"], [".cjs", "application/javascript"], [".mjs", "application/javascript"], [".json", "application/json"], [".html", "text/html"], [".htm", "text/html"], [".xhtml", "application/xhtml+xml"], [".oft", "font/otf"], [".xml", "application/xml"], [".wasm", "application/wasm"]]);
function ihw(e) {
  const t = fD(e.fsPath).toLowerCase();
  return nhw.get(t) || AHc(e.fsPath) || ab.unknown;
}
var p3e;
(e => {
  let t;
  (r => {
    r[r.Success = 0] = "Success", r[r.Failed = 1] = "Failed", r[r.AccessDenied = 2] = "AccessDenied", r[r.NotModified = 3] = "NotModified";
  })(t = e.Type || (e.Type = {}));
  class n {
    constructor(s, o, a, c, l) {
      this.stream = s, this.etag = o, this.mtime = a, this.mimeType = c, this.size = l, this.type = 0;
    }
  }
  e.StreamSuccess = n, e.Failed = {
    type: 1
  }, e.AccessDenied = {
    type: 2
  };
  class i {
    constructor(s, o) {
      this.mimeType = s, this.mtime = o, this.type = 3;
    }
  }
  e.NotModified = i;
})(p3e || (p3e = {}));
async function rhw(e, t, n, i, r) {
  i.debug(`loadLocalResource - begin. requestUri=${e}`);
  const s = shw(e, t.roots);
  if (i.debug(`loadLocalResource - found resource to load. requestUri=${e}, resourceToLoad=${s}`), !s) return p3e.AccessDenied;
  const o = ihw(e);
  try {
    const a = {
      etag: t.ifNoneMatch
    };
    if (t.range && (a.position = t.range.start, t.range.end !== void 0)) {
      if (t.range.end < t.range.start) return p3e.Failed;
      a.length = t.range.end - t.range.start + 1;
    }
    const c = await n.readFileStream(s, a, r);
    return new p3e.StreamSuccess(c.value, c.etag, c.mtime, o, c.size);
  } catch (a) {
    return a instanceof qT && a.fileOperationResult === 2 ? new p3e.NotModified(o, a.options?.mtime) : (i.debug(`loadLocalResource - Error using fileReader. requestUri=${e}`), console.log(a), p3e.Failed);
  }
}
function shw(e, t) {
  for (const n of t) if (ohw(n, e)) return ahw(e);
}
function ohw(e, t) {
  if (e.scheme !== ft.file) {
    const r = t.path.replace(/\\/g, "/");
    r !== t.path && (t = t.with({
      path: r
    }));
  }
  if (e.scheme !== t.scheme) return !1;
  let n = yM(t.fsPath),
    i = yM(e.fsPath + (e.fsPath.endsWith(hS) ? "" : hS));
  return ngt(e.fsPath) && ngt(t.fsPath) && (i = i.toLowerCase(), n = n.toLowerCase()), n.startsWith(i);
}
function ahw(e) {
  return e.scheme === ft.vscodeRemote ? Ae.from({
    scheme: ft.vscodeRemote,
    authority: e.authority,
    path: "/vscode-resource",
    query: JSON.stringify({
      requestResourcePath: e.path
    })
  }) : e;
}
I(), dn(), ka(), yu(), ao(), rIt();
var y6a = class extends kst {
  constructor(e, t, n, i, r) {
    super({
      showCommonFindToggles: !1,
      checkImeCompletionState: e.checkImeCompletionState,
      enableSash: !0
    }, t, n, i, r), this._delegate = e, this._findWidgetFocused = hWn.bindTo(n), this._register(e.hasFindResult(s => {
      this.updateButtons(s), this.focusFindBox();
    })), this._register(e.onDidStopFind(() => {
      this.updateButtons(!1);
    }));
  }
  async _getResultCount(e) {}
  find(e) {
    const t = this.inputValue;
    t && this._delegate.find(t, e);
  }
  hide(e = !0) {
    super.hide(e), this._delegate.stopFind(!0), this._delegate.focus();
  }
  _onInputChanged() {
    const e = this.inputValue;
    return e ? this._delegate.updateFind(e) : this._delegate.stopFind(!1), !1;
  }
  _onFocusTrackerFocus() {
    this._findWidgetFocused.set(!0);
  }
  _onFocusTrackerBlur() {
    this._findWidgetFocused.reset();
  }
  _onFindInputFocusTrackerFocus() {}
  _onFindInputFocusTrackerBlur() {}
  findFirst() {}
};
y6a = re([C(1, Mv), C(2, Tn), C(3, _a), C(4, Yr)], y6a);
var TDr;
(e => {
  let t;
  (i => {
    i[i.Initializing = 0] = "Initializing", i[i.Ready = 1] = "Ready";
  })(t = e.Type || (e.Type = {}));
  class n {
    constructor(r) {
      this.pendingMessages = r, this.type = 0;
    }
  }
  e.Initializing = n, e.Ready = {
    type: 1
  };
})(TDr || (TDr = {}));