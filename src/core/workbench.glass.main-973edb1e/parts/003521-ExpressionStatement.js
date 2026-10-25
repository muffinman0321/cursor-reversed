nmt.ID = "workbench.contrib.mcpUptimeGauges", nmt.INTERVAL_MS = 900 * 1e3, nmt.WINDOWED_INTERVAL_MS = 300 * 1e3, nmt = Ae([F(0, Pr), F(1, Iw), F(2, Mh), F(3, cs), F(4, qh)], nmt), Wo(nmt.ID, nmt, Ho.AfterRestored), E(), qn(), Ns(), uP(), Zw(), Ve(), Xi(), au(), er(), sa(), rp(), Rs(), ao(), bs(), S9e(), hxl();
var KdI = "ellapsedSharedProcesConnected",
  YdI = "startup_diagnostics",
  XdI = "releaseNotes/lastVersion",
  QdI = "cursor.startupMetrics.updateSnapshot";
function ZdI() {
  return `${QdI}/${Dse(Ut)}`;
}
var JdI = ["ellapsedLoadMainBundle", "ellapsedRunMainBundle", "ellapsedAppReady", "ellapsedExtensions", "ellapsedExtensionsReady", "ellapsedWindowLoad", "ellapsedRequire", "ellapsedEditorRestore", "ellapsedWorkbench"];
function ehI(t) {
  return yxl.some(e => e === t);
}
function thI(t) {
  return Sxl.some(e => e === t);
}
function nhI(t) {
  return wtg.some(e => e === t);
}
function gVc(t, e, n) {
  const i = {
      isFirstLaunchAfterUpdate: String(n)
    },
    r = e !== KdI,
    s = ["didUseCachedData", "emptyWorkbench", "hasAccessibilitySupport", "initialStartup", "isARM64Emulated", "isVMLikelyhood", "windowCount", "windowKind", "editorRestoreKind"];
  r && s.push("panelId", "viewletId");
  for (const o of s) t[o] !== void 0 && (i[o] = String(t[o]));
  return r && t.cpus && (i.cpuCount = String(t.cpus.count)), i;
}
var eYi = class extends at {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(), this._timerService = t, this._metricsService = e, this._experimentService = n, this._cursorAuthenticationService = i, this._logService = o, this._tracingService = a, this._environmentService = l;
    const c = rhI(r, s.version);
    this._previousVersion = c.previousVersion, this._isFirstLaunchAfterUpdate = c.isFirstLaunchAfterUpdate, this._scheduleReporting(), this._scheduleGlassShellPresentReporting(), this._scheduleGlassShellUsableReporting(), this._scheduleExtHostActivationReporting();
  }
  async _scheduleReporting() {
    await this._timerService.whenReady(), !this._store.isDisposed && this._register(_4(Ut, () => this._reportStartupTimers()));
  }
  _reportStartupTimers() {
    const t = this._timerService.startupMetrics,
      e = t.timers;
    for (const [n, i] of Object.entries(e)) i === void 0 || ehI(n) || thI(n) || nhI(n) || this._metricsService.distribution({
      stat: `startup.timer.${n}`,
      value: i,
      tags: gVc(t, n, this._isFirstLaunchAfterUpdate)
    });
    this._reportSlowStartupToSentry(t);
  }
  async _scheduleGlassShellPresentReporting() {
    this._environmentService.isGlass && (await Promise.all([this._timerService.whenReady(), this._whenPerformanceMark(sye)]), !this._store.isDisposed && this._register(_4(Ut, () => this._reportGlassShellPresentTimers())));
  }
  async _scheduleGlassShellUsableReporting() {
    this._environmentService.isGlass && (await Promise.all([this._timerService.whenReady(), this._whenPerformanceMark(y9e)]), !this._store.isDisposed && this._register(_4(Ut, () => this._reportGlassShellUsableTimers())));
  }
  _whenPerformanceMark(t) {
    return rmn().some(e => e.name === t) || typeof PerformanceObserver != "function" ? Promise.resolve() : new Promise(e => {
      const n = new PerformanceObserver(i => {
        i.getEntries().some(r => r.name === t) && (n.disconnect(), e());
      });
      n.observe({
        type: "mark",
        buffered: !0
      }), this._register(On(() => {
        n.disconnect(), e();
      }));
    });
  }
  _reportGlassShellPresentTimers() {
    this._timerService.setPerformanceMarks("renderer/glassShellPresent", rmn());
    const t = this._timerService.startupMetrics,
      e = this._timerService.refreshGlassShellPresentTimers();
    this._reportGlassTimerValues(t, e, yxl);
  }
  _reportGlassShellUsableTimers() {
    this._timerService.setPerformanceMarks("renderer/glassShellUsable", rmn());
    const t = this._timerService.startupMetrics,
      e = this._timerService.refreshGlassShellUsableTimers();
    this._reportGlassTimerValues(t, e, Sxl);
  }
  _reportGlassTimerValues(t, e, n) {
    for (const i of n) {
      const r = e[i];
      typeof r == "number" && this._metricsService.distribution({
        stat: `startup.timer.${i}`,
        value: r,
        tags: gVc(t, String(i), this._isFirstLaunchAfterUpdate)
      });
    }
  }
  async _scheduleExtHostActivationReporting() {
    if (await this._timerService.whenReady(), this._store.isDisposed) return;
    const t = new Set(),
      e = n => {
        this._store.isDisposed || t.has(n) || (t.add(n), this._register(_4(Ut, () => this._reportExtHostActivationTimersForRole(n))));
      };
    this._register(this._timerService.onDidObserveExtHostActivationMark(e));
    for (const n of this._timerService.getExtHostStartupTimingsByRole()) n.eagerActivation !== void 0 && e(n.role);
  }
  _reportExtHostActivationTimersForRole(t) {
    if (this._store.isDisposed) return;
    const e = this._timerService.getExtHostStartupTimingsByRole().find(r => r.role === t);
    if (!e) return;
    t === dxl && this._timerService.refreshExtHostActivationTimers();
    const n = {
        ...gVc(this._timerService.startupMetrics, "ellapsedExtHostActivation", this._isFirstLaunchAfterUpdate),
        ext_host_role: t
      },
      i = (r, s) => {
        s !== void 0 && this._metricsService.distribution({
          stat: r,
          value: s,
          tags: n
        });
      };
    i("startup.timer.ellapsedExtHostBoot", e.boot), i("startup.timer.ellapsedExtHostBundleLoad", e.bundleLoad), i("startup.timer.ellapsedExtHostWaitForInit", e.waitForInit), i("startup.timer.ellapsedExtHostInit", e.init), i("startup.timer.ellapsedExtHostActivation", e.eagerActivation);
  }
  async _reportSlowStartupToSentry(t) {
    if (!this._cursorAuthenticationService.privacyMode()) try {
      if ((await this._tracingService.getIsLegacyPrivacyMode()) !== !1) return;
      const n = this._experimentService.getDynamicConfig(YdI, {
          disableExposureLog: !0
        }),
        i = n.timer_name,
        r = t.timers[i];
      if (!n.enabled || r === void 0 || r < n.threshold_ms) return;
      qb()?.captureEvent({
        level: "warning",
        message: "SlowStartup",
        tags: ihI(t, {
          triggerTimerName: i,
          triggerTimerValue: r,
          thresholdMs: n.threshold_ms,
          isFirstLaunchAfterUpdate: this._isFirstLaunchAfterUpdate
        }),
        extra: {
          timers: t.timers,
          isFirstLaunchAfterUpdate: this._isFirstLaunchAfterUpdate,
          previousVersion: this._previousVersion,
          triggerTimerName: i,
          triggerTimerValue: r,
          thresholdMs: n.threshold_ms
        }
      });
    } catch (e) {
      this._logService.warn("[CursorStartupMetricsContribution] Failed to report SlowStartup to Sentry", e);
    }
  }
};
eYi.ID = "workbench.contrib.cursorStartupMetrics", eYi = Ae([F(0, IVe), F(1, Mh), F(2, Pr), F(3, ts), F(4, yi), F(5, _c), F(6, Ni), F(7, O1e), F(8, cs)], eYi);
function ihI(t, e) {
  const n = {
    startup_total_ms: String(t.ellapsed),
    startup_trigger_timer_name: e.triggerTimerName,
    startup_trigger_timer_ms: String(e.triggerTimerValue),
    startup_threshold_ms: String(e.thresholdMs),
    startup_editor_restore_kind: t.editorRestoreKind,
    is_first_launch_after_update: String(e.isFirstLaunchAfterUpdate)
  };
  for (const i of JdI) {
    const r = t.timers[i];
    r !== void 0 && (n[`startup_${i}_ms`] = String(r));
  }
  return n;
}
Wo(eYi.ID, eYi, Ho.Eventually);
function rhI(t, e) {
  const n = t.get(ZdI(), -1);
  if (n) try {
    const r = JSON.parse(n);
    if (shI(r) && r.currentVersion === e) return {
      previousVersion: r.previousVersion,
      isFirstLaunchAfterUpdate: r.isFirstLaunchAfterUpdate
    };
  } catch {}
  const i = t.get(XdI, -1);
  return {
    previousVersion: i || void 0,
    isFirstLaunchAfterUpdate: i !== void 0 && i !== e
  };
}
function shI(t) {
  return typeof t == "object" && t !== null && "currentVersion" in t && typeof t.currentVersion == "string" && "isFirstLaunchAfterUpdate" in t && typeof t.isFirstLaunchAfterUpdate == "boolean" && (!("previousVersion" in t) || typeof t.previousVersion == "string");
}
E(), Lt(), Ve(), uP(), ur(), Jf(), kt(), Un(), To(), $Rt(), sa(), jp(), S9e(), E(), kt();
var vVc = Qn("cursorLocalTraceService");
E(), Ve(), ur(), $Rt(), Tfd();
var _Vc = class extends at {
  constructor(t) {
    super(), this._configurationService = t, this._markNameStackByTraceName = new Map(), wfd(this), this._register(On(() => wfd(void 0)));
  }
  isEnabled() {
    return this._configurationService.getValue(idt) === !0;
  }
  mark(t, e) {
    if (!this.isEnabled()) return;
    const n = this._markNameStackByTraceName.get(t) ?? [];
    n.push(e), this._markNameStackByTraceName.set(t, n), performance.mark(this._toMarkName(t, e));
  }
  clearMarks(t) {
    if (!this.isEnabled()) return;
    const e = this._markNameStackByTraceName.get(t);
    !e || e.length === 0 || (this._clearPerformanceMarks(t, e), this._markNameStackByTraceName.delete(t));
  }
  measure(t) {
    if (!this.isEnabled()) return;
    const e = this._markNameStackByTraceName.get(t);
    if (!e || e.length < 2) return;
    const n = [],
      i = e[0],
      r = e[e.length - 1];
    if (e.length > 2) {
      const s = this._toMeasureName(t, i, r);
      performance.measure(s, this._toMarkName(t, i), this._toMarkName(t, r)), n.push(s);
    }
    for (let s = 1; s < e.length; s++) {
      const o = e[s - 1],
        a = e[s],
        l = this._toMeasureName(t, o, a);
      performance.measure(l, this._toMarkName(t, o), this._toMarkName(t, a)), n.push(l);
    }
    this._clearPerformanceMarks(t, e);
    for (const s of n) performance.clearMeasures(s);
    this._markNameStackByTraceName.delete(t);
  }
  _clearPerformanceMarks(t, e) {
    for (const n of e) performance.clearMarks(this._toMarkName(t, n));
  }
  _toMarkName(t, e) {
    return `${t}/${e}`;
  }
  _toMeasureName(t, e, n) {
    return `${t}/${e}->${n}`;
  }
};
_Vc = Ae([F(0, fi)], _Vc), Cn(vVc, _Vc, 1);
var ohI = [["perf: import(workbench.desktop.main.js)", "code/willLoadWorkbenchMain", "code/didLoadWorkbenchMain"], ["perf: wait for window config", "code/willWaitForWindowConfig", "code/didWaitForWindowConfig"], ["perf: pre-workbench services", "code/didLoadWorkbenchMain", "code/willStartWorkbench"], ["perf: storage init", "code/willInitStorage", "code/didInitStorage"], ["perf: workspace service init", "code/willInitWorkspaceService", "code/didInitWorkspaceService"], ["perf: user configuration init", "code/willInitUserConfiguration", "code/didInitUserConfiguration"], ["perf: workspace configuration load", "code/willInitWorkspaceConfiguration", "code/didInitWorkspaceConfiguration"], ["perf: init required user data", "code/willInitRequiredUserData", "code/didInitRequiredUserData"], ["perf: init other user data", "code/willInitOtherUserData", "code/didInitOtherUserData"], ["perf: shared process connect", "code/willConnectSharedProcess", "code/didConnectSharedProcess"], ["perf: mcp process connect", "code/willConnectMcpProcess", "code/didConnectMcpProcess"], ["perf: composer load from storage", "code/willLoadComposerFromStorage", "code/didLoadComposerFromStorage"], ["perf: desktop open single workspace", "code/willOpenSingleWorkspace", "code/didOpenSingleWorkspace"], ["perf: create workbench contributions", "code/willCreateWorkbenchContributions/1", "code/didCreateWorkbenchContributions/2"], ["perf: contributions Starting", "code/willCreateWorkbenchContributions/1", "code/didCreateWorkbenchContributions/1"], ["perf: contributions Ready", "code/willCreateWorkbenchContributions/2", "code/didCreateWorkbenchContributions/2"], ["perf: editor groups ready", "code/willRestoreEditors", "code/restoreEditors/editorGroupsReady"], ["perf: editors to open resolve", "code/restoreEditors/editorGroupsReady", "code/restoreEditors/editorsToOpenResolved"], ["perf: editors open", "code/restoreEditors/editorsToOpenResolved", "code/restoreEditors/editorsOpened"], ["perf: editor groups restore", "code/restoreEditors/editorGroupsReady", "code/restoreEditors/editorGroupsRestored"], ["perf: editor restore", "code/willRestoreEditors", "code/didRestoreEditors"], ["perf: default views restore", "code/willOpenDefaultViews", "code/didOpenDefaultViews"], ["perf: viewlet restore", "code/willRestoreViewlet", "code/didRestoreViewlet"], ["perf: panel restore", "code/willRestorePanel", "code/didRestorePanel"], ["perf: auxiliary bar restore", "code/willRestoreAuxiliaryBar", "code/didRestoreAuxiliaryBar"], ["perf: workbench create & restore", "code/didLoadWorkbenchMain", "code/didStartWorkbench"], ["perf: renderer ready", "code/didStartRenderer", "code/didStartWorkbench"], ["perf: ellapsedWorkbench", "code/willStartWorkbench", "code/didStartWorkbench"]],
  tYi = class extends at {
    constructor(t, e, n) {
      super(), this._configurationService = t, this._lifecycleService = e, this._instantiationService = n, this._isEnabled() && (Wfd(!0), this._lifecycleService.when(3).then(() => this._instantiationService.invokeFunction(i => i.get(IVe).whenReady())).then(() => this._retrieveStartupMeasures())), this._register(this._configurationService.onDidChangeConfiguration(i => {
        i.affectsConfiguration(idt) && Wfd(this._isEnabled());
      }));
    }
    _isEnabled() {
      return this._configurationService.getValue(idt) === !0;
    }
    _retrieveStartupMeasures() {
      for (const [t, e, n] of ohI) bDo(t, e, n);
    }
  };
tYi.ID = "workbench.contrib.cursorStartupTraceMeasures", tYi = Ae([F(0, fi), F(1, Cp), F(2, _n)], tYi), Wo(tYi.ID, tYi, Ho.BlockStartup);
var ahI = Ui.as(_p.Configuration);
ahI.registerConfiguration({
  id: "cursorLocalTraceMode",
  title: D(5345, null),
  properties: {
    [idt]: {
      type: "boolean",
      title: D(5346, null),
      default: !1,
      description: D(5347, null)
    }
  }
}), E(), E(), ble(), E();
var bVc = 8 * 1024;
function WPb(t) {
  return t.length <= bVc ? t : `${t.slice(0, bVc)}\u2026 [truncated ${t.length - bVc} chars]`;
}
function MXs(t, e = new WeakSet()) {
  if (typeof t == "string") return WPb(t);
  if (typeof t != "object" || t === null) return t;
  if (!e.has(t)) {
    e.add(t);
    try {
      if (Array.isArray(t)) return t.map(i => MXs(i, e));
      const n = {};
      for (const [i, r] of Object.entries(t)) n[i] = MXs(r, e);
      return n;
    } finally {
      e.delete(t);
    }
  }
}
Ve(), qt(), Qc(), fs(), E();
async function lhI(t, e, n, i, r) {
  const s = [];
  let o = t;
  for (; !r(o, e);) {
    s.push(o);
    const a = i(o);
    if (r(a, o)) return !0;
    o = a;
  }
  for (const a of s.reverse()) try {
    if ((await n(a)).isSymbolicLink) return !0;
  } catch {
    return !0;
  }
  return !1;
}
wr(), sh(), zp(), Sn(), eMe(), E(), TTt(), TTt(), ds(), g_(), Un(), bs(), aN(), jp(), id(), Gl(), E(), aN(), To(), eMe();
var GPb = class Rfy {
  constructor(e, n) {
    this.outputService = e, this.getWorkspaceId = n, this.outputChannelRegistered = !1;
  }
  getOutputChannelId() {
    return HPe(Rfy.HOOKS_OUTPUT_CHANNEL_ID, this.getWorkspaceId?.());
  }
  ensureOutputChannel() {
    const e = this.getOutputChannelId();
    if (!this.outputChannelRegistered) {
      const n = Ui.as(cU.OutputChannels);
      n.getChannel(e) || n.registerChannel({
        id: e,
        label: "Hooks",
        log: !1,
        workspaceId: this.getWorkspaceId?.()
      }), this.outputChannelRegistered = !0;
    }
    this.outputChannel || (this.outputChannel = this.outputService.getChannel(e));
  }
  logInfo(e) {
    try {
      if (this.ensureOutputChannel(), this.outputChannel) {
        const n = new Date().toISOString();
        this.outputChannel.append(`[${n}] ${e}
`);
      }
    } catch (n) {
      console.log(`[HOOKS] ${e}`, n);
    }
  }
  logError(e, n) {
    try {
      if (console.error(`[HOOKS] ${e}`, n), this.ensureOutputChannel(), this.outputChannel) {
        const i = new Date().toISOString();
        this.outputChannel.append(`[${i}] ERROR: ${e}
`), n && this.outputChannel.append(`[${i}] ${n.toString()}
`);
      }
    } catch {}
  }
  safeAppendToOutput(e) {
    try {
      this.ensureOutputChannel(), this.outputChannel && this.outputChannel.append(e);
    } catch (n) {
      console.log(`[HOOKS] ${e}`, n);
    }
  }
  formatHookExecution(e, n, i, r, s, o, a) {
    const l = KFe(n) ? `Prompt: ${n.prompt.substring(0, 50)}${n.prompt.length > 50 ? "..." : ""}` : `Command: ${n.command}`,
      c = ["\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550", `${e}`, "\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550", `${l} (${s}ms) exit code: ${o ?? "N/A"}`, "", "INPUT:", `${JSON.stringify(i, null, 2)}`, "", "OUTPUT:", `${r ? JSON.stringify(r, null, 2) : "(empty)"}`];
    return a && a.trim() && c.push("", "STDERR:", `${a}`), c.push("\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550", ""), c.join(`
`);
  }
  logHookRequest(e, n) {
    this.logInfo(`Hook step requested: ${e}`);
  }
  logHookExecution(e, n, i, r, s, o, a) {
    this.safeAppendToOutput(this.formatHookExecution(e, n, i, r, s, o, a));
  }
  logConfig(e, n) {
    if (n) {
      const i = Object.keys(n.hooks).reduce((r, s) => r + (n.hooks[s]?.length || 0), 0);
      this.logInfo(`Loaded ${i} ${e} hook(s) for steps: ${Object.keys(n.hooks).join(", ")}`);
    } else this.logError(`Failed to parse ${e} hooks configuration`);
  }
  dispose() {
    this.outputChannel = void 0;
  }
};
GPb.HOOKS_OUTPUT_CHANNEL_ID = "cursor.hooks";
var chI = GPb;
za(), E(), TTt(), Ri(), xw(), If(), ao(), au(), Yi(), Rs(), Xn(), Kg(), pf(), E();
var uhI = 1800 * 1e3,
  qPb = 7200 * 1e3;
Ns(), bi(), Gs(), bd(), NA(), qx(), gYt(), kt(), er(), wu(), VAe(), cC(), fT(), Cze(), cM(), $ii(), A2(), yR(), Ss(), rp(), D4e();
var dhI = "cursor-hook",
  hhI = 2e3,
  phI = 1e4,
  zPb = "cursorHooks/lastDiskHooksLoadHadHooks",
  VPb = "cursorHooks/lastTeamHooksLoad";
function mhI(t) {
  if (typeof t != "object" || t === null) return !1;
  const e = t;
  return typeof e.hasHooks == "boolean" && typeof e.teamId == "number";
}
function fhI(t) {
  return Cd.isAbsolute(t) || Xw.isAbsolute(t);
}