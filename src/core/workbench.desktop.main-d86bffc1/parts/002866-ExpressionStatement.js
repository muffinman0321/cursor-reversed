RGe.ID = "workbench.contrib.mcpUptimeGauges", RGe.INTERVAL_MS = 900 * 1e3, RGe.WINDOWED_INTERVAL_MS = 300 * 1e3, RGe = re([C(0, zr), C(1, $0), C(2, yp), C(3, nr), C(4, Yh)], RGe), ls(RGe.ID, RGe, ds.AfterRestored), I(), Jt(), ro(), Sx(), Lk(), we(), Xn(), Xa(), Vn(), ms(), Tp(), wo(), jr(), Ks(), iHe(), v6o();
var wqS = "ellapsedSharedProcesConnected",
  CqS = "startup_diagnostics",
  TqS = "releaseNotes/lastVersion",
  EqS = "cursor.startupMetrics.updateSnapshot";
function IqS() {
  return `${EqS}/${Mfe(rn)}`;
}
var xqS = ["ellapsedLoadMainBundle", "ellapsedRunMainBundle", "ellapsedAppReady", "ellapsedExtensions", "ellapsedExtensionsReady", "ellapsedWindowLoad", "ellapsedRequire", "ellapsedEditorRestore", "ellapsedWorkbench"];
function AqS(e) {
  return C6o.some(t => t === e);
}
function RqS(e) {
  return T6o.some(t => t === e);
}
function MqS(e) {
  return Tip.some(t => t === e);
}
function Jba(e, t, n) {
  const i = {
      isFirstLaunchAfterUpdate: String(n)
    },
    r = t !== wqS,
    s = ["didUseCachedData", "emptyWorkbench", "hasAccessibilitySupport", "initialStartup", "isARM64Emulated", "isVMLikelyhood", "windowCount", "windowKind", "editorRestoreKind"];
  r && s.push("panelId", "viewletId");
  for (const o of s) e[o] !== void 0 && (i[o] = String(e[o]));
  return r && e.cpus && (i.cpuCount = String(e.cpus.count)), i;
}
var MKn = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this._timerService = e, this._metricsService = t, this._experimentService = n, this._cursorAuthenticationService = i, this._logService = o, this._tracingService = a, this._environmentService = c;
    const l = PqS(r, s.version);
    this._previousVersion = l.previousVersion, this._isFirstLaunchAfterUpdate = l.isFirstLaunchAfterUpdate, this._scheduleReporting(), this._scheduleGlassShellPresentReporting(), this._scheduleGlassShellUsableReporting(), this._scheduleExtHostActivationReporting();
  }
  async _scheduleReporting() {
    await this._timerService.whenReady(), !this._store.isDisposed && this._register(YO(rn, () => this._reportStartupTimers()));
  }
  _reportStartupTimers() {
    const e = this._timerService.startupMetrics,
      t = e.timers;
    for (const [n, i] of Object.entries(t)) i === void 0 || AqS(n) || RqS(n) || MqS(n) || this._metricsService.distribution({
      stat: `startup.timer.${n}`,
      value: i,
      tags: Jba(e, n, this._isFirstLaunchAfterUpdate)
    });
    this._reportSlowStartupToSentry(e);
  }
  async _scheduleGlassShellPresentReporting() {
    this._environmentService.isGlass && (await Promise.all([this._timerService.whenReady(), this._whenPerformanceMark(MXt)]), !this._store.isDisposed && this._register(YO(rn, () => this._reportGlassShellPresentTimers())));
  }
  async _scheduleGlassShellUsableReporting() {
    this._environmentService.isGlass && (await Promise.all([this._timerService.whenReady(), this._whenPerformanceMark(y8n)]), !this._store.isDisposed && this._register(YO(rn, () => this._reportGlassShellUsableTimers())));
  }
  _whenPerformanceMark(e) {
    return jbn().some(t => t.name === e) || typeof PerformanceObserver != "function" ? Promise.resolve() : new Promise(t => {
      const n = new PerformanceObserver(i => {
        i.getEntries().some(r => r.name === e) && (n.disconnect(), t());
      });
      n.observe({
        type: "mark",
        buffered: !0
      }), this._register(en(() => {
        n.disconnect(), t();
      }));
    });
  }
  _reportGlassShellPresentTimers() {
    this._timerService.setPerformanceMarks("renderer/glassShellPresent", jbn());
    const e = this._timerService.startupMetrics,
      t = this._timerService.refreshGlassShellPresentTimers();
    this._reportGlassTimerValues(e, t, C6o);
  }
  _reportGlassShellUsableTimers() {
    this._timerService.setPerformanceMarks("renderer/glassShellUsable", jbn());
    const e = this._timerService.startupMetrics,
      t = this._timerService.refreshGlassShellUsableTimers();
    this._reportGlassTimerValues(e, t, T6o);
  }
  _reportGlassTimerValues(e, t, n) {
    for (const i of n) {
      const r = t[i];
      typeof r == "number" && this._metricsService.distribution({
        stat: `startup.timer.${i}`,
        value: r,
        tags: Jba(e, String(i), this._isFirstLaunchAfterUpdate)
      });
    }
  }
  async _scheduleExtHostActivationReporting() {
    if (await this._timerService.whenReady(), this._store.isDisposed) return;
    const e = new Set(),
      t = n => {
        this._store.isDisposed || e.has(n) || (e.add(n), this._register(YO(rn, () => this._reportExtHostActivationTimersForRole(n))));
      };
    this._register(this._timerService.onDidObserveExtHostActivationMark(t));
    for (const n of this._timerService.getExtHostStartupTimingsByRole()) n.eagerActivation !== void 0 && t(n.role);
  }
  _reportExtHostActivationTimersForRole(e) {
    if (this._store.isDisposed) return;
    const t = this._timerService.getExtHostStartupTimingsByRole().find(r => r.role === e);
    if (!t) return;
    e === f6o && this._timerService.refreshExtHostActivationTimers();
    const n = {
        ...Jba(this._timerService.startupMetrics, "ellapsedExtHostActivation", this._isFirstLaunchAfterUpdate),
        ext_host_role: e
      },
      i = (r, s) => {
        s !== void 0 && this._metricsService.distribution({
          stat: r,
          value: s,
          tags: n
        });
      };
    i("startup.timer.ellapsedExtHostBoot", t.boot), i("startup.timer.ellapsedExtHostBundleLoad", t.bundleLoad), i("startup.timer.ellapsedExtHostWaitForInit", t.waitForInit), i("startup.timer.ellapsedExtHostInit", t.init), i("startup.timer.ellapsedExtHostActivation", t.eagerActivation);
  }
  async _reportSlowStartupToSentry(e) {
    if (!this._cursorAuthenticationService.privacyMode()) try {
      if ((await this._tracingService.getIsLegacyPrivacyMode()) !== !1) return;
      const n = this._experimentService.getDynamicConfig(CqS, {
          disableExposureLog: !0
        }),
        i = n.timer_name,
        r = e.timers[i];
      if (!n.enabled || r === void 0 || r < n.threshold_ms) return;
      tv()?.captureEvent({
        level: "warning",
        message: "SlowStartup",
        tags: DqS(e, {
          triggerTimerName: i,
          triggerTimerValue: r,
          thresholdMs: n.threshold_ms,
          isFirstLaunchAfterUpdate: this._isFirstLaunchAfterUpdate
        }),
        extra: {
          timers: e.timers,
          isFirstLaunchAfterUpdate: this._isFirstLaunchAfterUpdate,
          previousVersion: this._previousVersion,
          triggerTimerName: i,
          triggerTimerValue: r,
          thresholdMs: n.threshold_ms
        }
      });
    } catch (t) {
      this._logService.warn("[CursorStartupMetricsContribution] Failed to report SlowStartup to Sentry", t);
    }
  }
};
MKn.ID = "workbench.contrib.cursorStartupMetrics", MKn = re([C(0, k2e), C(1, yp), C(2, zr), C(3, Xs), C(4, _n), C(5, Ko), C(6, Gn), C(7, Vae), C(8, nr)], MKn);
function DqS(e, t) {
  const n = {
    startup_total_ms: String(e.ellapsed),
    startup_trigger_timer_name: t.triggerTimerName,
    startup_trigger_timer_ms: String(t.triggerTimerValue),
    startup_threshold_ms: String(t.thresholdMs),
    startup_editor_restore_kind: e.editorRestoreKind,
    is_first_launch_after_update: String(t.isFirstLaunchAfterUpdate)
  };
  for (const i of xqS) {
    const r = e.timers[i];
    r !== void 0 && (n[`startup_${i}_ms`] = String(r));
  }
  return n;
}
ls(MKn.ID, MKn, ds.Eventually);
function PqS(e, t) {
  const n = e.get(IqS(), -1);
  if (n) try {
    const r = JSON.parse(n);
    if (LqS(r) && r.currentVersion === t) return {
      previousVersion: r.previousVersion,
      isFirstLaunchAfterUpdate: r.isFirstLaunchAfterUpdate
    };
  } catch {}
  const i = e.get(TqS, -1);
  return {
    previousVersion: i || void 0,
    isFirstLaunchAfterUpdate: i !== void 0 && i !== t
  };
}
function LqS(e) {
  return typeof e == "object" && e !== null && "currentVersion" in e && typeof e.currentVersion == "string" && "isFirstLaunchAfterUpdate" in e && typeof e.isFirstLaunchAfterUpdate == "boolean" && (!("previousVersion" in e) || typeof e.previousVersion == "string");
}
I(), ut(), we(), Sx(), Sn(), _h(), nt(), Mn(), pr(), I(), nt();
var NqS = "rpcDevtools",
  rct = "cursor.localTraceMode";
function SCm(e) {
  return e.getValue(rct) === !0;
}
var OqS = "x-cursor-rpc-kind",
  FqS = "x-cursor-rpc-exthost",
  BqS = "x-cursor-rpc-workbench",
  kCm = vn("rpcDevtoolsService");
ms(), Nd(), iHe(), I(), nt();
var eya = vn("cursorLocalTraceService");
I(), we(), Sn(), IUc();
var tya = class extends Ee {
  constructor(e) {
    super(), this._configurationService = e, this._markNameStackByTraceName = new Map(), TUc(this), this._register(en(() => TUc(void 0)));
  }
  isEnabled() {
    return this._configurationService.getValue(rct) === !0;
  }
  mark(e, t) {
    if (!this.isEnabled()) return;
    const n = this._markNameStackByTraceName.get(e) ?? [];
    n.push(t), this._markNameStackByTraceName.set(e, n), performance.mark(this._toMarkName(e, t));
  }
  clearMarks(e) {
    if (!this.isEnabled()) return;
    const t = this._markNameStackByTraceName.get(e);
    !t || t.length === 0 || (this._clearPerformanceMarks(e, t), this._markNameStackByTraceName.delete(e));
  }
  measure(e) {
    if (!this.isEnabled()) return;
    const t = this._markNameStackByTraceName.get(e);
    if (!t || t.length < 2) return;
    const n = [],
      i = t[0],
      r = t[t.length - 1];
    if (t.length > 2) {
      const s = this._toMeasureName(e, i, r);
      performance.measure(s, this._toMarkName(e, i), this._toMarkName(e, r)), n.push(s);
    }
    for (let s = 1; s < t.length; s++) {
      const o = t[s - 1],
        a = t[s],
        c = this._toMeasureName(e, o, a);
      performance.measure(c, this._toMarkName(e, o), this._toMarkName(e, a)), n.push(c);
    }
    this._clearPerformanceMarks(e, t);
    for (const s of n) performance.clearMeasures(s);
    this._markNameStackByTraceName.delete(e);
  }
  _clearPerformanceMarks(e, t) {
    for (const n of t) performance.clearMarks(this._toMarkName(e, n));
  }
  _toMarkName(e, t) {
    return `${e}/${t}`;
  }
  _toMeasureName(e, t, n) {
    return `${e}/${t}->${n}`;
  }
};
tya = re([C(0, qt)], tya), un(eya, tya, 1);
var UqS = [["perf: import(workbench.desktop.main.js)", "code/willLoadWorkbenchMain", "code/didLoadWorkbenchMain"], ["perf: wait for window config", "code/willWaitForWindowConfig", "code/didWaitForWindowConfig"], ["perf: pre-workbench services", "code/didLoadWorkbenchMain", "code/willStartWorkbench"], ["perf: storage init", "code/willInitStorage", "code/didInitStorage"], ["perf: workspace service init", "code/willInitWorkspaceService", "code/didInitWorkspaceService"], ["perf: user configuration init", "code/willInitUserConfiguration", "code/didInitUserConfiguration"], ["perf: workspace configuration load", "code/willInitWorkspaceConfiguration", "code/didInitWorkspaceConfiguration"], ["perf: init required user data", "code/willInitRequiredUserData", "code/didInitRequiredUserData"], ["perf: init other user data", "code/willInitOtherUserData", "code/didInitOtherUserData"], ["perf: shared process connect", "code/willConnectSharedProcess", "code/didConnectSharedProcess"], ["perf: mcp process connect", "code/willConnectMcpProcess", "code/didConnectMcpProcess"], ["perf: composer load from storage", "code/willLoadComposerFromStorage", "code/didLoadComposerFromStorage"], ["perf: desktop open single workspace", "code/willOpenSingleWorkspace", "code/didOpenSingleWorkspace"], ["perf: create workbench contributions", "code/willCreateWorkbenchContributions/1", "code/didCreateWorkbenchContributions/2"], ["perf: contributions Starting", "code/willCreateWorkbenchContributions/1", "code/didCreateWorkbenchContributions/1"], ["perf: contributions Ready", "code/willCreateWorkbenchContributions/2", "code/didCreateWorkbenchContributions/2"], ["perf: editor groups ready", "code/willRestoreEditors", "code/restoreEditors/editorGroupsReady"], ["perf: editors to open resolve", "code/restoreEditors/editorGroupsReady", "code/restoreEditors/editorsToOpenResolved"], ["perf: editors open", "code/restoreEditors/editorsToOpenResolved", "code/restoreEditors/editorsOpened"], ["perf: editor groups restore", "code/restoreEditors/editorGroupsReady", "code/restoreEditors/editorGroupsRestored"], ["perf: editor restore", "code/willRestoreEditors", "code/didRestoreEditors"], ["perf: default views restore", "code/willOpenDefaultViews", "code/didOpenDefaultViews"], ["perf: viewlet restore", "code/willRestoreViewlet", "code/didRestoreViewlet"], ["perf: panel restore", "code/willRestorePanel", "code/didRestorePanel"], ["perf: auxiliary bar restore", "code/willRestoreAuxiliaryBar", "code/didRestoreAuxiliaryBar"], ["perf: workbench create & restore", "code/didLoadWorkbenchMain", "code/didStartWorkbench"], ["perf: renderer ready", "code/didStartRenderer", "code/didStartWorkbench"], ["perf: ellapsedWorkbench", "code/willStartWorkbench", "code/didStartWorkbench"]],
  DKn = class extends Ee {
    constructor(e, t, n) {
      super(), this._configurationService = e, this._lifecycleService = t, this._instantiationService = n, this._isEnabled() && (vjc(!0), this._lifecycleService.when(3).then(() => this._instantiationService.invokeFunction(i => i.get(k2e).whenReady())).then(() => this._retrieveStartupMeasures())), this._register(this._configurationService.onDidChangeConfiguration(i => {
        i.affectsConfiguration(rct) && vjc(this._isEnabled());
      }));
    }
    _isEnabled() {
      return this._configurationService.getValue(rct) === !0;
    }
    _retrieveStartupMeasures() {
      for (const [e, t, n] of UqS) vos(e, t, n);
    }
  };
DKn.ID = "workbench.contrib.cursorStartupTraceMeasures", DKn = re([C(0, qt), C(1, Ed), C(2, wt)], DKn), ls(DKn.ID, DKn, ds.BlockStartup);
var $qS = yn.as(gu.Configuration);
$qS.registerConfiguration({
  id: "cursorLocalTraceMode",
  title: k(5345, null),
  properties: {
    [rct]: {
      type: "boolean",
      title: k(5346, null),
      default: !1,
      description: k(5347, null)
    }
  }
}), I(), I(), HZ(), I();
var nya = 8 * 1024;
function wCm(e) {
  return e.length <= nya ? e : `${e.slice(0, nya)}\u2026 [truncated ${e.length - nya} chars]`;
}
function T1r(e, t = new WeakSet()) {
  if (typeof e == "string") return wCm(e);
  if (typeof e != "object" || e === null) return e;
  if (!t.has(e)) {
    t.add(e);
    try {
      if (Array.isArray(e)) return e.map(i => T1r(i, t));
      const n = {};
      for (const [i, r] of Object.entries(e)) n[i] = T1r(r, t);
      return n;
    } finally {
      t.delete(e);
    }
  }
}
we(), Ct(), Ya(), Wi(), I();
async function HqS(e, t, n, i, r) {
  const s = [];
  let o = e;
  for (; !r(o, t);) {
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
di(), Tu(), ul(), Qt(), aye(), I(), _nt(), _nt(), wi(), fv(), Mn(), Ks(), OA(), Nd(), mc(), ga(), I(), OA(), pr(), aye();
var CCm = class stg {
  constructor(t, n) {
    this.outputService = t, this.getWorkspaceId = n, this.outputChannelRegistered = !1;
  }
  getOutputChannelId() {
    return Jbe(stg.HOOKS_OUTPUT_CHANNEL_ID, this.getWorkspaceId?.());
  }
  ensureOutputChannel() {
    const t = this.getOutputChannelId();
    if (!this.outputChannelRegistered) {
      const n = yn.as(o9.OutputChannels);
      n.getChannel(t) || n.registerChannel({
        id: t,
        label: "Hooks",
        log: !1,
        workspaceId: this.getWorkspaceId?.()
      }), this.outputChannelRegistered = !0;
    }
    this.outputChannel || (this.outputChannel = this.outputService.getChannel(t));
  }
  logInfo(t) {
    try {
      if (this.ensureOutputChannel(), this.outputChannel) {
        const n = new Date().toISOString();
        this.outputChannel.append(`[${n}] ${t}
`);
      }
    } catch (n) {
      console.log(`[HOOKS] ${t}`, n);
    }
  }
  logError(t, n) {
    try {
      if (console.error(`[HOOKS] ${t}`, n), this.ensureOutputChannel(), this.outputChannel) {
        const i = new Date().toISOString();
        this.outputChannel.append(`[${i}] ERROR: ${t}
`), n && this.outputChannel.append(`[${i}] ${n.toString()}
`);
      }
    } catch {}
  }
  safeAppendToOutput(t) {
    try {
      this.ensureOutputChannel(), this.outputChannel && this.outputChannel.append(t);
    } catch (n) {
      console.log(`[HOOKS] ${t}`, n);
    }
  }
  formatHookExecution(t, n, i, r, s, o, a) {
    const c = NTe(n) ? `Prompt: ${n.prompt.substring(0, 50)}${n.prompt.length > 50 ? "..." : ""}` : `Command: ${n.command}`,
      l = ["\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550", `${t}`, "\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550", `${c} (${s}ms) exit code: ${o ?? "N/A"}`, "", "INPUT:", `${JSON.stringify(i, null, 2)}`, "", "OUTPUT:", `${r ? JSON.stringify(r, null, 2) : "(empty)"}`];
    return a && a.trim() && l.push("", "STDERR:", `${a}`), l.push("\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550", ""), l.join(`
`);
  }
  logHookRequest(t, n) {
    this.logInfo(`Hook step requested: ${t}`);
  }
  logHookExecution(t, n, i, r, s, o, a) {
    this.safeAppendToOutput(this.formatHookExecution(t, n, i, r, s, o, a));
  }
  logConfig(t, n) {
    if (n) {
      const i = Object.keys(n.hooks).reduce((r, s) => r + (n.hooks[s]?.length || 0), 0);
      this.logInfo(`Loaded ${i} ${t} hook(s) for steps: ${Object.keys(n.hooks).join(", ")}`);
    } else this.logError(`Failed to parse ${t} hooks configuration`);
  }
  dispose() {
    this.outputChannel = void 0;
  }
};
CCm.HOOKS_OUTPUT_CHANNEL_ID = "cursor.hooks";
var WqS = CCm;
Fo(), I(), _nt(), qn(), NC(), Mp(), jr(), Xa(), hi(), wo(), gn(), Ov(), Bv(), I();
var GqS = 1800 * 1e3,
  TCm = 7200 * 1e3;
ro(), ii(), tr(), Ul(), vB(), OC(), STt(), nt(), Vn(), sd(), Yfe(), lT(), Cw(), ENe(), RA(), Cwn(), UR(), W2(), ea(), Tp(), pEe();
var jqS = "cursor-hook",
  VqS = 2e3,
  qqS = 1e4,
  ECm = "cursorHooks/lastDiskHooksLoadHadHooks",
  ICm = "cursorHooks/lastTeamHooksLoad";
function zqS(e) {
  if (typeof e != "object" || e === null) return !1;
  const t = e;
  return typeof t.hasHooks == "boolean" && typeof t.teamId == "number";
}
function KqS(e) {
  return su.isAbsolute(e) || rw.isAbsolute(e);
}