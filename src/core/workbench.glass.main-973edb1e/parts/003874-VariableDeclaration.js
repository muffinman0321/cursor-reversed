var nfu = class extends tfu {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T) {
    super(i, r, o, a, u), this._fileService = t, this._timerService = e, this._nativeHostService = n, this._telemetryService = s, this._environmentService = l, this._productService = c, this._analyticsService = d, this._aiSettingsService = h, this._windowAnalyticsService = p, this._workspaceContextService = f, this._cursorHooksService = g, this._diffDecorationVisibilityService = _, this._composerModesService = b, this._composerEffectiveAllowlistService = y, this._experimentService = S, this._reactiveStorageService = k, this._storageService = w, this._remoteAgentService = T, this._report().catch(Sr), this._scheduleStartupAnalytics();
  }
  _scheduleStartupAnalytics() {
    try {
      const t = 3e3 + Math.floor(Math.random() * 3001);
      setTimeout(async () => {
        try {
          await this._timerService.whenReady();
          const {
            arch: e,
            type: n,
            release: i
          } = await this._nativeHostService.getOSProperties();
          this._windowAnalyticsService.setMachineClientContext({
            os: n,
            arch: e,
            osVersion: i,
            version: this._productService.version
          }), this._analyticsService.setClientContext({
            client: {
              os: n,
              arch: e,
              osVersion: i,
              version: this._productService.version
            }
          }), await AOf();
          const r = kR(),
            s = !r.isAdminControlled || r.enableSmartAuto,
            o = this._composerModesService.getModeAutoRun("agent"),
            a = this._composerModesService.getModeFullAutoRun("agent"),
            l = this._composerModesService.getModeSmartModeAutoRun("agent"),
            c = this._reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1,
            u = Lh(this._storageService, "sandboxSupported") === !0,
            d = Lh(this._storageService, "sandboxAutoRunSettingEnabled") === !0,
            h = await Q_w(this._experimentService, this._remoteAgentService, {
              disableExposureLog: !0
            }),
            p = CZl({
              settings: r,
              legacyTerminalEnabled: c,
              sandboxSupported: u,
              sandboxSettingsGateEnabled: h
            }),
            f = d || r.isAdminControlled && p,
            g = fOf({
              autoRun: o,
              smartAutoRun: l,
              fullAutoRun: a,
              sandboxAutoRun: f,
              isDisabledByAdmin: r.isDisabledByAdmin,
              isAdminControlled: r.isAdminControlled,
              enableAllowlistMode: r.enableAllowlistMode,
              enableRunEverything: r.enableRunEverything,
              enableSmartAuto: s,
              allowedCommandsLength: r.allowedCommands?.length ?? 0,
              mcpAllowedToolsLength: r.mcpAllowedTools?.length ?? 0,
              canUseYoloWithSandbox: p && r.sandboxingControls?.sandboxing !== "disabled",
              permissionsFileConstrainsUnrestrictedMode: this._composerEffectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode(),
              permissionsFileApprovalMode: this._composerEffectiveAllowlistService.getPermissionsFileApprovalMode()
            }),
            _ = No0(g, p);
          this._analyticsService.trackEvent("client.startup_metadata", {
            os: n,
            arch: e,
            version: this._productService.version,
            inlineDiffsEnabled: !this._diffDecorationVisibilityService.shouldHideInlineDiffs(),
            shell_approval_mode: _,
            shell_allowlist_count: r.allowedCommands?.length ?? 0,
            mcp_allowlist_count: r.mcpAllowedTools?.length ?? 0
          });
          const y = this._workspaceContextService.getWorkspace().folders.length;
          this._analyticsService.trackEvent("client.workspace_info", {
            workspaceFolderCount: y
          });
          const S = this._cursorHooksService.getHooksCounts();
          this._analyticsService.trackEvent("hooks.info", {
            user_hooks_count: S.user,
            project_hooks_count: S.project,
            team_hooks_count: S.team,
            enterprise_hooks_count: S.enterprise,
            claude_user_hooks_count: S.claudeUser,
            claude_project_hooks_count: S.claudeProject,
            claude_project_local_hooks_count: S.claudeProjectLocal,
            has_any_hooks: S.user + S.project + S.team + S.enterprise + S.claudeUser + S.claudeProject + S.claudeProjectLocal > 0
          });
          const k = UUw(this._aiSettingsService.getAllPotentialModelsWithStatus(), this._aiSettingsService.getAvailableModelsWithStatus().map(w => w.name));
          this._analyticsService.trackEvent("client.models_snapshot", {
            enabledModels: k.enabledModels,
            disabledModels: k.disabledModels,
            enabledCount: k.enabledModels.length,
            disabledCount: k.disabledModels.length
          });
        } catch {}
      }, t);
    } catch {}
  }
  async _report() {
    const t = await this._isStandardStartup();
    this._appendStartupTimes(t).catch(Sr);
  }
  async _appendStartupTimes(t) {
    const e = this._environmentService.args["prof-append-timers"],
      n = this._environmentService.args["prof-duration-markers"],
      i = this._environmentService.args["prof-duration-markers-file"];
    if (!(!e && !n)) try {
      await Promise.all([this._timerService.whenReady(), pd(15e3)]);
      const r = await this._timerService.perfBaseline,
        s = await this._resolveStartupHeapStatistics();
      if (s && this._telemetryLogHeapStatistics(s), e) {
        const o = xm([this._timerService.startupMetrics.ellapsed, this._productService.nameShort, (this._productService.commit || "").slice(0, 10) || "0000000000", this._telemetryService.sessionId, t === void 0 ? "standard_start" : `NO_standard_start : ${t}`, `${String(r).padStart(4, "0")}ms`, s ? this._printStartupHeapStatistics(s) : void 0]).join("	") + `
`;
        await this._appendContent(st.file(e), o);
      }
      if (n?.length) {
        const o = [];
        for (const l of n) {
          let c = 0;
          if (l === "ellapsed") c = this._timerService.startupMetrics.ellapsed;else if (l.indexOf("-") !== -1) {
            const u = l.split("-");
            u.length === 2 && (c = this._timerService.getDuration(u[0], u[1]));
          }
          c && (o.push(l), o.push(`${c}`));
        }
        const a = `${o.join("	")}
`;
        i ? await this._appendContent(st.file(i), a) : console.log(a);
      }
    } catch (r) {
      console.error(r);
    } finally {
      this._nativeHostService.exit(0);
    }
  }
  async _isStandardStartup() {
    const t = await this._nativeHostService.getWindowCount();
    return t !== 1 ? `Expected window count : 1, Actual : ${t}` : super._isStandardStartup();
  }
  async _appendContent(t, e) {
    const n = [];
    (await this._fileService.exists(t)) && n.push((await this._fileService.readFile(t)).value), n.push(Ar.fromString(e)), await this._fileService.writeFile(t, Ar.concat(n));
  }
  async _resolveStartupHeapStatistics() {
    if (!this._environmentService.args["enable-tracing"] || !this._environmentService.args["trace-startup-file"] || this._environmentService.args["trace-startup-format"] !== "json" || !this._environmentService.args["trace-startup-duration"]) return;
    const t = await this._nativeHostService.getProcessId(),
      e = performance.memory?.usedJSHeapSize ?? 0;
    let n = 0,
      i = 0,
      r = 0,
      s = 0;
    try {
      const o = JSON.parse((await this._fileService.readFile(st.file(this._environmentService.args["trace-startup-file"]))).value.toString());
      for (const a of o.traceEvents) if (a.pid === t) {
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
        used: e,
        garbage: r,
        duration: Math.round(s / 1e3)
      };
    } catch (o) {
      console.error(o);
    }
  }
  _telemetryLogHeapStatistics({
    used: t,
    garbage: e,
    majorGCs: n,
    minorGCs: i,
    duration: r
  }) {}
  _printStartupHeapStatistics({
    used: t,
    garbage: e,
    majorGCs: n,
    minorGCs: i,
    duration: r
  }) {
    return `Heap: ${Math.round(t / 1048576)}MB (used) ${Math.round(e / 1048576)}MB (garbage) ${n} (MajorGC) ${i} (MinorGC) ${r}ms (GC duration)`;
  }
};
nfu = Ae([F(0, Vr), F(1, IVe), F(2, Ah), F(3, mr), F(4, jO), F(5, Ov), F(6, Cp), F(7, pL), F(8, wb), F(9, _c), F(10, NM), F(11, Zr), F(12, LE), F(13, kqc), F(14, kr), F(15, PV), F(16, RCe), F(17, hk), F(18, rVe), F(19, Pr), F(20, ia), F(21, yi), F(22, Fh)], nfu), E(), Xn(), za(), Rr(), ta(), ur(), fs(), Xi(), E(), b9e(), Un(), kt(), Xi(), E(), bi();
function Jzx(t, e, n, i) {
  const r = new eVx(t);
  i ? H4t.onUnexpectedError(r) : n.error(r);
}
var eVx = class extends Error {
  constructor(t) {
    if (Error.hasOwnProperty("stackTraceLimit")) {
      const n = Error,
        i = n.stackTraceLimit;
      n.stackTraceLimit = 0, super(`PerfSampleError: by ${t.source} in ${t.sample.location}`), n.stackTraceLimit = i;
    } else super(`PerfSampleError: by ${t.source} in ${t.sample.location}`);
    this.name = "PerfSampleError", this.selfTime = t.sample.selfTime;
    const e = [t.sample.absLocation, ...t.sample.caller.map(n => n.absLocation)];
    this.stack = `
	 at ${e.join(`
	 at `)}`;
  }
};
zv(), Yi();
var woy = Qn("IProfileAnalysisWorkerService"),
  ifu = class {
    constructor(t, e) {
      this._telemetryService = t, this._logService = e;
    }
    async _withWorker(t) {
      const e = qMn(Gp.asBrowserUri("vs/platform/profiling/electron-sandbox/profileAnalysisWorkerMain.js"), "CpuProfileAnalysisWorker");
      try {
        return await t(e.proxy);
      } finally {
        e.dispose();
      }
    }
    async analyseBottomUp(t, e, n, i) {
      return this._withWorker(async r => {
        const s = await r.$analyseBottomUp(t);
        if (s.kind === 2) for (const o of s.samples) Jzx({
          sample: o,
          perfBaseline: n,
          source: e(o.url)
        }, this._telemetryService, this._logService, i);
        return s.kind;
      });
    }
    async analyseByLocation(t, e) {
      return this._withWorker(async n => await n.$analyseByUrlCategory(t, e));
    }
  };
ifu = Ae([F(0, Ov), F(1, Ni)], ifu), Cn(woy, ifu, 1), S9e();
var rfu = class {
  constructor(t, e, n, i, r, s, o) {
    this._environmentService = t, this._fileService = e, this._logService = n, !iUn(t).isExtensionDevTestFromCli && r.perfBaseline.then(l => {
      if ((t.isBuilt ? n.info : n.trace).apply(n, [`[perf] Render performance baseline is ${l}ms`]), l < 0) return;
      const c = l * 10,
        u = new PerformanceObserver(async d => {
          u.takeRecords();
          const h = d.getEntries().map(f => f.duration).reduce((f, g) => Math.max(f, g), 0);
          if (h < c) return;
          if (!s.getValue("application.experimental.rendererProfiling")) {
            n.debug(`[perf] SLOW task detected (${h}ms) but renderer profiling is disabled via 'application.experimental.rendererProfiling'`);
            return;
          }
          const p = xi();
          n.warn(`[perf] Renderer reported VERY LONG TASK (${h}ms), starting profiling session '${p}'`), u.disconnect();
          for (let f = 0; f < 3; f++) try {
            const g = await i.profileRenderer(p, 5e3);
            if ((await o.analyseBottomUp(g, b => "<<renderer>>", l, !0)) === 2) {
              this._store(g, p);
              break;
            }
            await pd(15e3);
          } catch (g) {
            n.error(g);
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
  async _store(t, e) {
    const n = js(this._environmentService.tmpDir, `renderer-${Math.random().toString(16).slice(2, 8)}.cpuprofile.json`);
    await this._fileService.writeFile(n, Ar.fromString(JSON.stringify(t))), this._logService.info(`[perf] stored profile to DISK '${n}'`, e);
  }
};
rfu = Ae([F(0, wb), F(1, Vr), F(2, Ni), F(3, Ah), F(4, IVe), F(5, fi), F(6, woy)], rfu), Jf(), Lt(), r5(), Ui.as(gf.Workbench).registerWorkbenchContribution(rfu, 4), Ui.as(gf.Workbench).registerWorkbenchContribution(efu, 3), Wo(void 0, nfu, Ho.WindowEventually), Ui.as(_p.Configuration).registerConfiguration({
  ...hAi,
  properties: {
    "application.experimental.rendererProfiling": {
      type: "boolean",
      default: !1,
      tags: ["experimental", "onExP"],
      markdownDescription: D(8484, null)
    }
  }
}), E(), Lt(), F9e(), Ve(), wr(), U9e(), $9e(), Un(), _d(), rys(), Ep(), Pm(), ds(), ur(), Vi(), fs(), Xi(), oT(), Gs(), kc(), sb(), Gu(), er(), zv(), dk(), YT(), aN(), xv(), wle(), $o(), ao(), id(), jp(), sh(), jM(), y_(), qx(), wR(), r7(), jl(), kt(), If(), p2();
var sfu = class extends KU {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z, K, G) {
    super(t, e, n, i, r, s, o, a, l, c, u, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, d, K, z), this._register(d.onBeforeShutdown(Y => Y.veto(this.beforeShutdown(), "veto.tasks")));
  }
  _getTaskSystem() {
    if (this._taskSystem) return this._taskSystem;
    const t = this._createTerminalTaskSystem();
    this._taskSystem = t;
    const e = new Pt();
    return e.add(this._taskSystem.onDidStateChange(n => {
      this._taskRunningState.set(this._taskSystem.isActiveSync()), this._onDidStateChange.fire(n);
    })), this._taskSystemListeners.value = e, this._taskSystem;
  }
  _computeLegacyConfiguration(t) {
    const {
      config: e,
      hasParseErrors: n
    } = this._getConfiguration(t);
    return n ? Promise.resolve({
      workspaceFolder: t,
      hasErrors: !0,
      config: void 0
    }) : e ? Promise.resolve({
      workspaceFolder: t,
      config: e,
      hasErrors: !1
    }) : Promise.resolve({
      workspaceFolder: t,
      hasErrors: !0,
      config: void 0
    });
  }
  _versionAndEngineCompatible(t) {
    const e = t && t.version ? t.version : void 0,
      n = this.executionEngine;
    return e === void 0 || x1s("0.1.0", e) && n === U$.Process || x1s("2.0.0", e) && n === U$.Terminal;
  }
  beforeShutdown() {
    if (!this._taskSystem || !this._taskSystem.isActiveSync() || this._taskSystem instanceof hZs) return !1;
    let t;
    return this._taskSystem.canAutoTerminate() ? t = Promise.resolve({
      confirmed: !0
    }) : t = this._dialogService.confirm({
      message: D(10191, null),
      primaryButton: D(10192, null)
    }), t.then(e => e.confirmed ? this._taskSystem.terminateAll().then(n => {
      let i = !0,
        r;
      for (const s of n) i = i && s.success, r === void 0 && s.code !== void 0 && (r = s.code);
      return i ? (this._taskSystem = void 0, this._disposeTaskSystemListeners(), !1) : r && r === iys.ProcessNotFound ? this._dialogService.confirm({
        message: D(10193, null),
        primaryButton: D(10194, null),
        type: "info"
      }).then(s => !s.confirmed) : !0;
    }, n => !0) : !0);
  }
};
sfu = Ae([F(0, fi), F(1, q3), F(2, KT), F(3, jO), F(4, bb), F(5, sr), F(6, mr), F(7, Vr), F(8, kr), F(9, Ov), F(10, lv), F(11, Cp), F(12, ld), F(13, nd), F(14, Pl), F(15, rme), F(16, uy), F(17, IV), F(18, yi), F(19, HS), F(20, oc), F(21, ud), F(22, $r), F(23, Dr), F(24, cs), F(25, hTe), F(26, yd), F(27, zh), F(28, xy), F(29, KS), F(30, zCe), F(31, NM), F(32, Ni), F(33, Ul), F(34, _n), F(35, Fh), F(36, Fx)], sfu), Cn(j9e, sfu, 1), E(), Lt(), Gl(), ss(), Oa(), CV(), NT(), Yi(), Jf(), To(), sa(), E(), kt();
var ofu = Qn("externalTerminal");
f9(ofu, "externalTerminal"), ur(), ex(), AM();
var Coy = "workbench.action.terminal.openNativeConsole";
Ga.registerCommandAndKeybindingRule({
  id: Coy,
  primary: dt.CtrlCmd | dt.Shift | Xe.KeyC,
  when: is.notFocus,
  weight: 200,
  handler: async t => {
    const e = t.get(hI),
      n = t.get(ofu),
      i = t.get(fi),
      r = t.get(EF),
      s = e.getLastActiveWorkspaceRoot(),
      o = i.getValue("terminal.external");
    if (s?.scheme === Mt.file) {
      n.openTerminal(o, s.fsPath);
      return;
    }
    try {
      if (s?.scheme === Mt.vscodeRemote) {
        const l = await r.getCanonicalURI(s);
        if (l.scheme === Mt.file) {
          n.openTerminal(o, l.fsPath);
          return;
        }
      }
    } catch {}
    const a = e.getLastActiveFile(Mt.file);
    if (a?.scheme === Mt.file) {
      n.openTerminal(o, m4(a.fsPath));
      return;
    }
    try {
      if (a?.scheme === Mt.vscodeRemote) {
        const l = await r.getCanonicalURI(a);
        if (l.scheme === Mt.file) {
          n.openTerminal(o, l.fsPath);
          return;
        }
      }
    } catch {}
    n.openTerminal(o, void 0);
  }
}), Gi.appendMenuItem(Nt.CommandPalette, {
  command: {
    id: Coy,
    title: xt(6932, "Open New External Terminal")
  }
});
var afu = class {
  constructor(t) {
    this._externalTerminalService = t, this._updateConfiguration();
  }
  async _updateConfiguration() {
    const t = await this._externalTerminalService.getDefaultTerminalForPlatforms(),
      e = Ui.as(_p.Configuration),
      n = {
        type: "string",
        enum: ["integrated", "external", "both"],
        enumDescriptions: [D(6923, null), D(6924, null), D(6925, null)],
        default: "integrated"
      };
    e.registerConfiguration({
      id: "externalTerminal",
      order: 100,
      title: D(6926, null),
      type: "object",
      properties: {
        "terminal.explorerKind": {
          ...n,
          description: D(6927, null)
        },
        "terminal.sourceControlRepositoriesKind": {
          ...n,
          description: D(6928, null)
        },
        "terminal.external.windowsExec": {
          type: "string",
          description: D(6929, null),
          default: t.windows,
          scope: 1
        },
        "terminal.external.osxExec": {
          type: "string",
          description: D(6930, null),
          default: qwI,
          scope: 1
        },
        "terminal.external.linuxExec": {
          type: "string",
          description: D(6931, null),
          default: t.linux,
          scope: 1
        }
      }
    });
  }
};
afu = Ae([F(0, ofu)], afu);
var tVx = Ui.as(gf.Workbench);
tVx.registerWorkbenchContribution(afu, 3), E(), ss(), Un(), fye(), E(), Lt(), qn(), Wm(), ss(), ur(), E(), Ri(), jD(), zB();
var Toy = class {
  constructor(t, e, n) {
    this._nativeHostService = n, this._isUsingNativeTitleBars = hG(t), this._webviewMainService = EP.toService(e.getChannel("webview"));
  }
  didFocus() {
    this.setIgnoreMenuShortcuts(!0);
  }
  didBlur() {
    this.setIgnoreMenuShortcuts(!1);
  }
  get _shouldToggleMenuShortcutsEnablement() {
    return vr || this._isUsingNativeTitleBars;
  }
  setIgnoreMenuShortcuts(t) {
    this._shouldToggleMenuShortcutsEnablement && this._webviewMainService.setIgnoreMenuShortcuts({
      windowId: this._nativeHostService.windowId
    }, t);
  }
};
ba();
var nVx = class extends ln {
    constructor() {
      super({
        id: "workbench.action.webview.openDeveloperTools",
        title: xt(11602, "Open Webview Developer Tools"),
        category: Zi.Developer,
        metadata: {
          description: D(11599, null)
        },
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(Ah);
      al().document.querySelectorAll("iframe.webview.ready").length && (console.info(D(11600, null)), e.openDevTools());
    }
  },
  iVx = class extends ln {
    constructor() {
      super({
        id: S4o,
        title: D(11601, null),
        category: Zi.Developer
      });
    }
    async run(t) {
      const e = t.get(fi),
        n = t.get(XF),
        i = t.get(Ah);
      await Promise.resolve(), new Toy(e, n, i).setIgnoreMenuShortcuts(!1);
    }
  },
  Eoy = class Rbu extends ln {
    constructor() {
      super({
        id: Rbu.ID,
        title: Rbu.LABEL,
        category: Zi.Developer,
        menu: [{
          id: Nt.CommandPalette
        }]
      });
    }
    async run(e) {
      const i = await e.get(Ah).reloadWindowCSS(),
        r = al().document.querySelectorAll('link[rel="stylesheet"]');
      for (const s of r) {
        const o = s,
          a = new URL(o.href);
        a.searchParams.set("hash", i[s.id + ".css"] ?? Date.now().toString()), o.href = a.toString();
      }
    }
  };
Eoy.ID = "workbench.action.webview.reloadCssAction", Eoy.LABEL = xt(11603, "Reload CSS"), E(), E(), qt(), Ve(), kt(), E(), u8t(), qt(), Ve(), u2(), ur(), Ip(), SE(), DF();
var lfu = class extends at {
  constructor(t, e) {
    super(), this._themeService = t, this._configurationService = e, this._cachedWebViewThemeData = void 0, this._onThemeDataChanged = this._register(new Ze()), this.onThemeDataChanged = this._onThemeDataChanged.event, this._themeService.isDisposed || this._register(this._themeService.onDidColorThemeChange(() => {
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
      const t = this._configurationService.getValue("editor"),
        e = t.fontFamily || W3.fontFamily,
        n = t.fontWeight || W3.fontWeight,
        i = t.fontSize || W3.fontSize,
        r = this._configurationService.getValue("accessibility.underlineLinks"),
        s = this._themeService.getColorTheme(),
        o = Txr().getColors().reduce((c, u) => {
          const d = s.getColor(u.id);
          return d && (c["vscode-" + u.id.replace(".", "-")] = d.toString()), c;
        }, {}),
        a = {
          "vscode-font-family": Xli,
          "vscode-font-weight": "normal",
          "vscode-font-size": "13px",
          "vscode-editor-font-family": e,
          "vscode-editor-font-weight": n,
          "vscode-editor-font-size": i + "px",
          "text-link-decoration": r ? "underline" : "none",
          ...o
        },
        l = _ro.fromTheme(s);
      this._cachedWebViewThemeData = {
        styles: a,
        activeTheme: l,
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
lfu = Ae([F(0, M$), F(1, fi)], lfu);
var _ro = (t => (t.light = "vscode-light", t.dark = "vscode-dark", t.highContrast = "vscode-high-contrast", t.highContrastLight = "vscode-high-contrast-light", t))(_ro || {});
(t => {
  function e(n) {
    switch (n.type) {
      case Lg.LIGHT:
        return "vscode-light";
      case Lg.DARK:
        return "vscode-dark";
      case Lg.HIGH_CONTRAST_DARK:
        return "vscode-high-contrast";
      case Lg.HIGH_CONTRAST_LIGHT:
        return "vscode-high-contrast-light";
    }
  }
  t.fromTheme = e;
})(_ro || (_ro = {})), E(), R_(), qn(), oVo(), Xn(), fo(), qt(), cP(), Ve(), Yi(), FOe(), Sn(), ta(), Lt(), Cy(), ss(), ur(), wg(), fs(), kt(), Xi(), Gs(), AM(), PO(), E(), Yi(), Sn(), PO();
var rVx = class {
  constructor(t, e, n) {
    this._getExtensionLocation = t, this._getMappings = e, this.tunnelService = n, this._tunnels = new Map();
  }
  async getRedirect(t, e) {
    const n = st.parse(e),
      i = Vrs(n);
    if (i) {
      for (const r of this._getMappings()) if (r.webviewPort === i.port) {
        const s = this._getExtensionLocation();
        if (s && s.scheme === Mt.vscodeRemote) {
          const o = t && (await this.getOrCreateTunnel(t, r.extensionHostPort));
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
    for (const t of this._tunnels.values()) await t.dispose();
    this._tunnels.clear();
  }
  async getOrCreateTunnel(t, e) {
    const n = this._tunnels.get(e);
    if (n) return n;
    const i = await this.tunnelService.openTunnel({
      getAddress: async () => t
    }, void 0, e);
    let r;
    return typeof i == "string" && (r = void 0), r && this._tunnels.set(e, r), r;
  }
};
ao(), E(), JR(), Yi(), Gl(), Sn(), fs(), E(), tB(), Gl();
var sVx = new Map([[".svg", "image/svg+xml"], [".txt", Zk.text], [".css", "text/css"], [".js", "application/javascript"], [".cjs", "application/javascript"], [".mjs", "application/javascript"], [".json", "application/json"], [".html", "text/html"], [".htm", "text/html"], [".xhtml", "application/xhtml+xml"], [".oft", "font/otf"], [".xml", "application/xml"], [".wasm", "application/wasm"]]);
function oVx(t) {
  const e = ZL(t.fsPath).toLowerCase();
  return sVx.get(e) || _6e(t.fsPath) || Zk.unknown;
}
var mZe;
(t => {
  let e;
  (r => {
    r[r.Success = 0] = "Success", r[r.Failed = 1] = "Failed", r[r.AccessDenied = 2] = "AccessDenied", r[r.NotModified = 3] = "NotModified";
  })(e = t.Type || (t.Type = {}));
  class n {
    constructor(s, o, a, l, c) {
      this.stream = s, this.etag = o, this.mtime = a, this.mimeType = l, this.size = c, this.type = 0;
    }
  }
  t.StreamSuccess = n, t.Failed = {
    type: 1
  }, t.AccessDenied = {
    type: 2
  };
  class i {
    constructor(s, o) {
      this.mimeType = s, this.mtime = o, this.type = 3;
    }
  }
  t.NotModified = i;
})(mZe || (mZe = {}));
async function aVx(t, e, n, i, r) {
  i.debug(`loadLocalResource - begin. requestUri=${t}`);
  const s = lVx(t, e.roots);
  if (i.debug(`loadLocalResource - found resource to load. requestUri=${t}, resourceToLoad=${s}`), !s) return mZe.AccessDenied;
  const o = oVx(t);
  try {
    const a = {
      etag: e.ifNoneMatch
    };
    if (e.range && (a.position = e.range.start, e.range.end !== void 0)) {
      if (e.range.end < e.range.start) return mZe.Failed;
      a.length = e.range.end - e.range.start + 1;
    }
    const l = await n.readFileStream(s, a, r);
    return new mZe.StreamSuccess(l.value, l.etag, l.mtime, o, l.size);
  } catch (a) {
    return a instanceof vA && a.fileOperationResult === 2 ? new mZe.NotModified(o, a.options?.mtime) : (i.debug(`loadLocalResource - Error using fileReader. requestUri=${t}`), console.log(a), mZe.Failed);
  }
}
function lVx(t, e) {
  for (const n of e) if (cVx(n, t)) return uVx(t);
}
function cVx(t, e) {
  if (t.scheme !== Mt.file) {
    const r = e.path.replace(/\\/g, "/");
    r !== e.path && (e = e.with({
      path: r
    }));
  }
  if (t.scheme !== e.scheme) return !1;
  let n = qN(e.fsPath),
    i = qN(t.fsPath + (t.fsPath.endsWith(yS) ? "" : yS));
  return e9t(t.fsPath) && e9t(e.fsPath) && (i = i.toLowerCase(), n = n.toLowerCase()), n.startsWith(i);
}
function uVx(t) {
  return t.scheme === Mt.vscodeRemote ? st.from({
    scheme: Mt.vscodeRemote,
    authority: t.authority,
    path: "/vscode-resource",
    query: JSON.stringify({
      requestResourcePath: t.path
    })
  }) : t;
}
fye(), E(), Vi(), wg(), f1(), nu(), _Jt(), fye();
var cfu = class extends CRt {
  constructor(t, e, n, i, r) {
    super({
      showCommonFindToggles: !1,
      checkImeCompletionState: t.checkImeCompletionState,
      enableSash: !0
    }, e, n, i, r), this._delegate = t, this._findWidgetFocused = E1s.bindTo(n), this._register(t.hasFindResult(s => {
      this.updateButtons(s), this.focusFindBox();
    })), this._register(t.onDidStopFind(() => {
      this.updateButtons(!1);
    }));
  }
  async _getResultCount(t) {}
  find(t) {
    const e = this.inputValue;
    e && this._delegate.find(e, t);
  }
  hide(t = !0) {
    super.hide(t), this._delegate.stopFind(!0), this._delegate.focus();
  }
  _onInputChanged() {
    const t = this.inputValue;
    return t ? this._delegate.updateFind(t) : this._delegate.stopFind(!1), !1;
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
cfu = Ae([F(1, XN), F(2, Dr), F(3, iv), F(4, Nl)], cfu);
var bro;
(t => {
  let e;
  (i => {
    i[i.Initializing = 0] = "Initializing", i[i.Ready = 1] = "Ready";
  })(e = t.Type || (t.Type = {}));
  class n {
    constructor(r) {
      this.pendingMessages = r, this.type = 0;
    }
  }
  t.Initializing = n, t.Ready = {
    type: 1
  };
})(bro || (bro = {}));