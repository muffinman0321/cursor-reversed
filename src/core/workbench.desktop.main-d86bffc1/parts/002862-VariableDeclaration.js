var Kwm = vn("internalBugReportService"),
  fba = class {
    constructor(e, t, n, i, r, s, o, a, c) {
      this.authService = e, this.commandService = t, this.aiServerConfigService = n, this.composerDataService = i, this.hostService = r, this.contextKeyService = s, this.layoutService = o, this.environmentService = a, this.notificationService = c;
    }
    async open() {
      if (!this.canReportBug()) return;
      const e = this.environmentService.isGlass === !0,
        t = await this.prepareInitialDraft(this.draft, $wm),
        n = await oVS(this.layoutService, this.hostService, $wm, e, t);
      if (n.kind === "dismissed") {
        this.draft = n.draft;
        return;
      }
      this.draft = void 0, await this.submitBugReport(n.result);
    }
    async prepareInitialDraft(e, t) {
      const n = dba(e?.channel, t);
      if (y1r(e?.screenshot)) return {
        ...e,
        channel: n,
        screenshot: Hwm(e.screenshot)
      };
      const i = await this.captureScreenshotBeforeModal();
      if (!(!e && !i)) return {
        description: e?.description ?? "",
        channel: n,
        includeApplicationLogs: e?.includeApplicationLogs,
        ...(i ? {
          screenshot: i
        } : {})
      };
    }
    async captureScreenshotBeforeModal() {
      await Q7c(Ii(this.layoutService.activeContainer));
      try {
        const e = await this.hostService.getScreenshot();
        return e ? Wwm(e, "image/jpeg") : void 0;
      } catch {
        return;
      }
    }
    canReportBug() {
      return WT().isInternalUser === !0 || this.contextKeyService.getContextKeyValue(sy.key) === !0 || this.aiServerConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers === !0;
    }
    getSentryReplayId() {
      return Gu()?.getIntegrationByName?.("Replay")?.getReplayId?.();
    }
    getRecentComposerRequestIds() {
      const e = this.composerDataService.selectedComposerHandle;
      return e ? gba(this.composerDataService.getLoadedConversation(e)) : [];
    }
    async submitBugReport(e) {
      const n = WT().sentry ?? pUc;
      n.setTag("session_flagged", "true");
      let i;
      try {
        i = (await this.authService.getEmailAndSignUpType()).email;
        const h = await this.authService.getAccessToken(),
          p = h ? this.authService.getAuthIdFromToken(h) : void 0,
          g = i != null || p != null ? {
            email: i,
            id: p
          } : null;
        n.getIsolationScope().setUser(g);
      } catch {}
      n.captureFeedback({
        message: e.description,
        ...(i != null && {
          email: i
        })
      });
      const r = this.getSentryReplayId(),
        s = this.getRecentComposerRequestIds(),
        o = zwm(e.description, s),
        a = `[slack-channel:${e.channel}] ${o}`,
        c = y1r(e.screenshot) ? Hwm(e.screenshot) : void 0,
        l = {
          bugId: zn(),
          bug: a,
          priority: ALe.MEDIUM,
          protoURL: r ?? "",
          failingRequestID: s.at(-1),
          contactEmail: i,
          binaryScreenshots: c ? [new Zro({
            data: c.data,
            mimeType: c.mimeType
          })] : [],
          includeApplicationLogs: e.includeApplicationLogs === !0
        };
      try {
        await this.commandService.executeCommand(x_n, l);
      } catch {
        this.notificationService.notify({
          severity: _i.Error,
          message: k(11339, null),
          toastDurationMs: 5e3,
          closeNotificationOnToastDismiss: !0
        });
        return;
      }
      this.notificationService.notify({
        severity: _i.Success,
        message: k(11340, null),
        toastDurationMs: 5e3,
        closeNotificationOnToastDismiss: !0
      });
    }
  };
fba = re([C(0, Xs), C(1, Wn), C(2, KS), C(3, Qs), C(4, ec), C(5, Tn), C(6, kC), C(7, nr), C(8, pi)], fba), un(Kwm, fba, 1);
var cVS = class extends vt {
  constructor() {
    super({
      id: Fwm,
      category: Kn.Developer,
      title: De(11338, "Report Bug"),
      precondition: sy,
      f1: !0
    });
  }
  run(e) {
    return e.get(Kwm).open();
  }
};
Ye(cVS), I(), ni(), Uu(), sf(), tr(), ut(), Lk(), rl();
var lVS = class extends vt {
  constructor() {
    super({
      id: Bwm,
      category: Kn.Developer,
      title: De(11342, "Report Lag"),
      precondition: sy,
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(Qs),
      n = e.get(pi),
      i = uVS(t);
    Efe("UserReportedLag", {
      level: "info",
      fingerprint: ["UserReportedLag"],
      tags: {
        client_error_type: "user_reported_lag",
        force_upload: "forced"
      },
      extra: {
        recentComposerRequestIds: i,
        latestComposerRequestId: i.at(-1)
      }
    }), n.info(k(11341, null));
  }
};
function uVS(e) {
  const t = e.selectedComposerHandle;
  return t ? gba(e.getLoadedConversation(t)) : [];
}
Ye(lVS), I(), ni(), Uu(), sf(), wi(), tc(), ut();
var dVS = class extends vt {
  constructor() {
    super({
      id: Uwm,
      category: Kn.Developer,
      title: De(11349, "Report Bug or Lag"),
      precondition: sy,
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(Vs),
      n = e.get(Wn),
      i = [{
        label: k(11343, null),
        detail: k(11344, null),
        commandId: Fwm
      }, {
        label: k(11345, null),
        detail: k(11346, null),
        commandId: Bwm
      }],
      r = await t.pick(i, {
        title: k(11347, null),
        placeHolder: k(11348, null)
      });
    r && (await n.executeCommand(r.commandId));
  }
};
Ye(dVS), I(), $I(), ro(), we(), dn(), sf(), Mn(), nt(), I(), we(), I();
var SKn = 50,
  hVS = 256 * 1024,
  pVS = 4,
  vba = 20,
  _ba = 20,
  Ywm = 2e3,
  mVS = 50,
  gVS = {
    schedule: (e, t) => setTimeout(e, t),
    cancel: e => clearTimeout(e)
  };
function Xwm(e) {
  return e.length <= Ywm ? e : `${e.slice(0, Ywm)}\u2026`;
}
function bba(e, t, n) {
  if (e == null) return e;
  if (typeof e == "string") return Xwm(e);
  if (typeof e == "number" || typeof e == "boolean") return e;
  if (typeof e == "bigint") return `[BigInt ${e.toString()}]`;
  if (typeof e == "symbol") return `[Symbol ${String(e.description ?? "")}]`;
  if (typeof e == "function") return `[Function ${e.name || "anonymous"}]`;
  if (typeof e != "object") return String(e);
  if (e instanceof Date) return e.toISOString();
  if (e instanceof Error) return {
    name: e.name,
    message: Xwm(e.message)
  };
  if (n >= pVS) return "[Truncated]";
  if (t.has(e)) return "[Circular]";
  if (t.add(e), Array.isArray(e)) {
    const s = [];
    for (const o of e.slice(0, vba)) s.push(bba(o, t, n + 1));
    return e.length > vba && s.push(`[... ${e.length - vba} more items]`), s;
  }
  const i = {},
    r = Object.entries(e);
  for (const [s, o] of r.slice(0, _ba)) i[s] = bba(o, t, n + 1);
  return r.length > _ba && (i.__truncatedKeys = r.length - _ba), i;
}
function Zwm(e, t) {
  return yba(e, t, 0);
}
function yba(e, t, n) {
  if (n > t) return n;
  if (e === null) return n + 4;
  const i = typeof e;
  if (i === "string" || i === "number" || i === "boolean") return n + JSON.stringify(e).length;
  if (i !== "object") return n + 4;
  if (Array.isArray(e)) {
    n += 2;
    for (let s = 0; s < e.length; s++) if (s > 0 && (n += 1), n = yba(e[s], t, n), n > t) return n;
    return n;
  }
  n += 2;
  let r = !0;
  for (const [s, o] of Object.entries(e)) if (!(o === void 0 || typeof o == "function" || typeof o == "symbol") && (r || (n += 1), r = !1, n += JSON.stringify(s).length + 1, n = yba(o, t, n), n > t)) return n;
  return n;
}
function fVS(e) {
  let t = hVS;
  const n = [];
  for (let i = e.length - 1; i >= 0; i--) {
    let r = e[i],
      s = Zwm(r, t);
    if (s > t) {
      if (n.length > 0) break;
      if (r = {
        ...r,
        data: {
          __truncatedBytes: s
        }
      }, s = Zwm(r, t), s > t) continue;
    }
    t -= s, n.push(r);
  }
  return n.reverse();
}
function vVS(e) {
  return e.slice(-SKn).map(n => {
    const i = {};
    for (const [r, s] of Object.entries(n)) i[r] = bba(s, new WeakSet(), 0);
    return i;
  });
}
function _VS(e, t) {
  const n = t?.coalesceMs ?? mVS,
    i = t?.scheduler ?? gVS;
  let r = [],
    s,
    o = !1;
  const a = () => {
    if (s !== void 0 && (i.cancel(s), s = void 0), r.length === 0) return;
    const c = fVS(r.slice(-SKn));
    r = [], c.length !== 0 && e({
      breadcrumbs: c
    });
  };
  return {
    enqueueBreadcrumbs: c => {
      if (o || c.length === 0) return !1;
      const l = vVS(c);
      return l.length === 0 ? !1 : (r.length + l.length > SKn && a(), r = r.concat(l), r.length > SKn && (r = r.slice(-SKn)), s === void 0 && (s = i.schedule(a, n)), !0);
    },
    flush: a,
    dispose: () => {
      o || (o = !0, a());
    }
  };
}
Kre(), Lk(), I(), hi(), Lk();
var bVS = {
    maskAllText: !1,
    maskAllInputs: !1,
    blockAllMedia: !1,
    useCompression: !0
  },
  Sba,
  Qwm = !1;
function yVS() {
  if (!Qwm) {
    Qwm = !0;
    try {
      const e = $d.asBrowserUri("vs/platform/tracing/browser/media/sentryReplayCompressionWorker.js").toString(!0),
        t = globalThis.trustedTypes?.createPolicy("sentryReplayWorker", {
          createScriptURL: n => n
        });
      Sba = t ? t.createScriptURL(e) : e;
    } catch {
      Sba = void 0;
    }
  }
  return Sba;
}
async function SVS(e) {
  const t = e.getIntegrationByName("Replay");
  if (t) return t;
  try {
    const {
      replayIntegration: n,
      breadcrumbsIntegration: i
    } = await Promise.resolve().then(() => (iub(), tTp));
    e.getIntegrationByName("Breadcrumbs") || xmt(i({
      console: !0,
      dom: !1,
      fetch: !1,
      history: !1,
      xhr: !1
    }));
    const r = yVS();
    return xmt(n({
      ...bVS,
      ...(r !== void 0 ? {
        workerUrl: r
      } : {})
    })), e.getIntegrationByName("Replay");
  } catch {
    return;
  }
}
var Jwm = Promise.resolve();
function kVS(e) {
  const {
    fromProcess: t,
    enabled: n,
    isInternalUser: i,
    replaysSessionSampleRate: r,
    previousReplaysSessionSampleRate: s
  } = e;
  if (t !== "renderer") return;
  const o = Gu();
  if (!o) return;
  const a = o.getOptions();
  a.replaysSessionSampleRate = r;
  const c = n && i;
  Jwm = Jwm.then(() => CVS({
    client: o,
    previousSampleRate: s,
    newSampleRate: r,
    replayAllowed: c
  })).catch(() => {});
}
function wVS(e) {
  const {
    previousSampleRate: t,
    newSampleRate: n,
    isRecording: i,
    roll: r
  } = e;
  if (i) {
    const o = t <= 0 || n >= t ? 1 : n / t;
    return r < o ? "none" : "stop";
  }
  const s = t <= 0 ? n : t >= 1 ? 0 : Math.max(0, n - t) / (1 - t);
  return r < s ? "start" : "none";
}
async function CVS(e) {
  const {
    client: t,
    previousSampleRate: n,
    newSampleRate: i,
    replayAllowed: r
  } = e;
  if (!(r && i > 0)) {
    await t.getIntegrationByName("Replay")?.stop?.();
    return;
  }
  const o = await SVS(t);
  if (!o || n === i) return;
  const a = o.getReplayId?.() !== void 0,
    c = wVS({
      previousSampleRate: n,
      newSampleRate: i,
      isRecording: a,
      roll: Math.random()
    });
  c === "stop" ? await o.stop?.() : c === "start" && o.start?.();
}
function TVS(e, t) {
  return t.onProcessConfigUpdate(n => {
    const i = WT().replaysSessionSampleRate,
      r = n.isInternalUser === !0,
      o = n.enabled && r ? n.replaysSessionSampleRate : 0;
    WT().enabled = n.enabled, WT().allowCrashReportsWhenDisabled = n.allowCrashReportsWhenDisabled, WT().loggerSampleRate = n.loggerSampleRate, WT().profilesSampleRate = n.profilesSampleRate, WT().jsonStringifySampleRate = n.jsonStringifySampleRate, WT().replaysSessionSampleRate = o, WT().isInternalUser = r, kVS({
      fromProcess: e,
      enabled: n.enabled,
      isInternalUser: r,
      replaysSessionSampleRate: o,
      previousReplaysSessionSampleRate: i
    });
  });
}
function EVS(e, t, n, i = evn(64)) {
  const r = {
      flush: o => (n?.flush(), i.drain(o)),
      send: o => (n?.flush(), i.add(() => t.sendEnvelope(e, o)).then(() => ({
        statusCode: 200
      }), a => {
        if (a instanceof ces) return {};
        throw a;
      }))
    },
    s = WT().buffer;
  for (const o of s) r.send(o);
  return WT().buffer = [], WT().transport = r, Ee.None;
}
function IVS(e, t, n) {
  return e === "main" || n === void 0 || (fx().addScopeListener(i => {
    n.enqueueBreadcrumbs(i.getScopeData().breadcrumbs) && fx().clearBreadcrumbs();
  }), n.enqueueBreadcrumbs(fx().getScopeData().breadcrumbs) && (n.flush(), fx().clearBreadcrumbs())), Ee.None;
}
function xVS(e, t) {
  const n = new We();
  n.add(TVS(e, t));
  const i = e === "main" ? void 0 : _VS(r => {
    t.sendScopeUpdate(e, r);
  });
  return i !== void 0 && n.add({
    dispose: () => i.dispose()
  }), n.add(EVS(e, t, i)), n.add(IVS(e, t, i)), n;
}
ms(), I(), we(), Mn(), nt(), wo(), lT();
var gnn = vn("clientLoggerService"),
  kba = class extends Ee {
    constructor(e, t) {
      super(), this.instantiationService = e, this.cursorAuthenticationService = t, this.clientLoggerClient = this.instantiationService.createInstance(fb, {
        service: Z6p
      });
    }
    async getDebuggingDataUploadUrl() {
      return this.cursorAuthenticationService.privacyMode() ? new Y6p() : (await this.clientLoggerClient.get()).getDebuggingDataUploadUrl(new K6p());
    }
    async logWhenTabTurnsOff(e) {
      return this.cursorAuthenticationService.privacyMode() ? new X6p() : (await this.clientLoggerClient.get()).logWhenTabTurnsOff(e);
    }
  };
kba = re([C(0, wt), C(1, Xs)], kba), un(gnn, kba, 1), wo(), Ks(), qE(), O0();
var eCm = Zu("rendererTracingSetupService"),
  wba = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super();
      const a = () => r.getContextKeyValue(sy.key) === !0 || n.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers === !0,
        c = () => {
          const v = n.cachedServerConfig.clientTracingConfig;
          v !== void 0 && s.setClientTracingConfig(v);
        },
        l = () => {
          const v = a(),
            b = i.getDynamicConfigParam("sentry_session_recording_config", "replays_session_sample_rate", {
              disableExposureLog: !1
            }) ?? 0;
          s.setSessionReplayConfig({
            replaysSessionSampleRate: b,
            isInternalUser: v
          });
        };
      this._register(n.onDidRefreshServerConfig(() => {
        c(), l();
      })), this._register(i.onDidChangeGates(v => {
        (!v.changedConfigs || v.changedConfigs.has("sentry_session_recording_config")) && l();
      }));
      const u = () => {
          t.getDebuggingDataUploadUrl().then(v => s.setDebuggingDataUploadUrl(v.url)).catch(() => {});
        },
        h = rn.setInterval(() => {
          u();
        }, 600 * 1e3);
      this._register({
        dispose: () => rn.clearInterval(h)
      });
      let p;
      const g = () => {
        const v = e.granularPrivacyModeRawEnum(),
          y = [bl.NO_STORAGE, bl.UNSPECIFIED].includes(v);
        s.setIsLegacyPrivacyMode(y);
        const w = e.privacyMode();
        s.setIsPrivacyModeEnabled(w);
        const E = !w && !y;
        E !== p && (p = E, u());
      };
      this._register(e.onDidPotentiallyChangePrivacyMode(g)), s.setPrivateInferenceLockdown(o.enablement);
      const f = v => {
        v === !1 ? s.setUser(null, null) : (u(), e.getEmailAndSignUpType().then(async ({
          email: b
        }) => {
          const y = await e.getAccessToken(),
            w = y ? e.getAuthIdFromToken(y) : void 0;
          s.setUser(b ?? null, w ?? null);
        }).catch(() => {
          s.setUser(null, null);
        }));
      };
      e.addLoginChangedListener(f), this._register({
        dispose: () => e.removeLoginChangedListener(f)
      }), c(), l(), g(), f(), this._register(xVS("renderer", s));
    }
  };
wba = re([C(0, Xs), C(1, gnn), C(2, KS), C(3, zr), C(4, Tn), C(5, Vae), C(6, A1)], wba), un(eCm, wba, 0, 1);
var kKn = class {
  constructor(e) {}
};
kKn.ID = "workbench.contrib.rendererTracingSetup", kKn = re([C(0, eCm)], kKn), ls(kKn.ID, kKn, ds.BlockStartup), I(), we(), M1(), Ks(), ut(), Kre();
var wKn = class extends Ee {
  constructor(e, t) {
    super(), this.statusbarService = e, this.experimentService = t;
    const n = this;
    this.updateStatusBarEntry(), this._register(this.experimentService.onDidChangeGates(function (i) {
      (!i.changedGates || i.changedGates.has("internal_session_recording_status_bar")) && n.updateStatusBarEntry();
    }));
  }
  shouldShow() {
    const {
      isInternalUser: e
    } = WT();
    return e && this.experimentService.checkFeatureGate("internal_session_recording_status_bar", {
      disableExposureLog: !1
    });
  }
  updateStatusBarEntry() {
    if (!this.shouldShow()) {
      this.statusBarEntry && (this.statusBarEntry.dispose(), this.statusBarEntry = void 0);
      return;
    }
    const e = {
      name: k(11350, null),
      text: "$(bug) [Internal] Report",
      ariaLabel: k(11351, null),
      tooltip: k(11352, null),
      command: Uwm,
      commandExecutionTrigger: "mousedown"
    };
    this.statusBarEntry ? this.statusBarEntry.update(e) : this.statusBarEntry = this._register(this.statusbarService.addEntry(e, "status.sessionRecording", 1, 50));
  }
};
wKn.ID = "workbench.contrib.sessionRecordingStatusBar", wKn = re([C(0, CS), C(1, zr)], wKn), I(), Lk();
var AVS = {
    setLayoutTag(e) {
      zfn("layout", e);
    }
  },
  CKn = class extends Ee {
    constructor(e, t, n) {
      super(), this._environmentService = e, this._storageService = t, this._structuredLogService = n;
      const i = this._register(new We());
      this._register(this._storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", i)(() => {
        this._syncLayoutTag();
      })), this._register(this._storageService.onDidChangeValue(-1, pWe, i)(() => {
        this._syncLayoutTag();
      })), this._syncLayoutTag();
    }
    _syncLayoutTag() {
      const e = pOe({
        isGlass: this._environmentService.isGlass ?? !1,
        storageService: this._storageService
      });
      e !== this._lastAppliedLayout && (this._lastAppliedLayout = e, AVS.setLayoutTag(e), this._structuredLogService.setPlatformTag({
        key: "layout",
        value: e
      }));
    }
  };
CKn.ID = "workbench.contrib.tracingLayoutTag", CKn = re([C(0, nr), C(1, _n), C(2, Yh)], CKn);
var TKn = class extends Ee {
  constructor(e, t) {
    super();
    const n = () => {
      const i = e.metricTags();
      for (const r of H9t) t.setPlatformTag({
        key: r,
        value: i?.[r]
      });
    };
    n(), this._register(e.onDidChange(n));
  }
};
TKn.ID = "workbench.contrib.agentHostModuleLogTags", TKn = re([C(0, XLe), C(1, Yh)], TKn), ls(CKn.ID, CKn, ds.BlockRestore), ls(TKn.ID, TKn, ds.BlockRestore), ls(wKn.ID, wKn, ds.Eventually), I(), Ct(), we(), Mn(), Wi(), tf(), Qt(), Fo(), Xn(), gn();
var Cba = class extends Ee {
  constructor(e, t, n) {
    super(), this._fileService = e, this._environmentService = t, this._logService = n, this._isRecording = !1, this._recordingStartTime = 0, this._changedPaths = new Set(), this._totalEventsReceived = 0, this._watcherStats = [], this._activeExtensionHosts = new Set(), this._watcherStatsByExtensionHost = new Map(), this._onDidChangeRecordingState = this._register(new be()), this.onDidChangeRecordingState = this._onDidChangeRecordingState.event, this._register(this._fileService.onDidFilesChange(i => {
      if (this._isRecording) {
        for (const r of i.rawAdded) this.recordFileChange(r.fsPath);
        for (const r of i.rawUpdated) this.recordFileChange(r.fsPath);
        for (const r of i.rawDeleted) this.recordFileChange(r.fsPath);
      }
    }));
  }
  get isRecording() {
    return this._isRecording;
  }
  startRecording() {
    this._isRecording || (this._changedPaths.clear(), this._totalEventsReceived = 0, this._watcherStats = [], this._watcherStatsByExtensionHost.clear(), this._pendingExtensionHosts = void 0, this._recordingStartTime = Date.now(), this._isRecording = !0, this._logService.info("[FileWatchRecording] Started recording file watch events"), this._onDidChangeRecordingState.fire(!0));
  }
  async stopRecording(e) {
    if (!this._isRecording) return {
      changedPaths: [],
      watcherStats: [],
      startTime: 0,
      endTime: 0,
      totalEventsReceived: 0
    };
    this._isRecording = !1;
    const t = Date.now(),
      n = Array.from(this._activeExtensionHosts).sort();
    this._watcherStatsPromise = new $p(), this._watcherStatsByExtensionHost.clear(), this._pendingExtensionHosts = new Set(n), this._onDidChangeRecordingState.fire(!1), this._pendingExtensionHosts.size === 0 && this._watcherStatsPromise.complete([]);
    const i = this._watcherStatsPromise.p;
    let r;
    const s = new Promise(c => {
        r = setTimeout(() => {
          const l = Array.from(this._pendingExtensionHosts ?? []).sort();
          this._logService.warn(`[FileWatchRecording] Timed out waiting for watcher stats from ${l.length} extension host(s): ${l.join(", ")}`), c(this._getAggregatedWatcherStats());
        }, 5e3);
      }),
      o = await Promise.race([i, s]);
    clearTimeout(r), this._watcherStats = o, this._watcherStatsPromise = void 0, this._pendingExtensionHosts = void 0;
    const a = {
      changedPaths: Array.from(this._changedPaths).sort(),
      watcherStats: this._watcherStats,
      startTime: this._recordingStartTime,
      endTime: t,
      totalEventsReceived: this._totalEventsReceived
    };
    return this._logService.info(`[FileWatchRecording] Stopped recording. Collected ${a.changedPaths.length} unique paths, ${a.totalEventsReceived} total events, ${a.watcherStats.length} watchers`), a.outputDirectory = await this._writeRecordingData(a, e?.outputDirectory), a;
  }
  recordFileChange(e) {
    this._isRecording && (this._changedPaths.add(e), this._totalEventsReceived++);
  }
  registerExtensionHost(e) {
    return this._activeExtensionHosts.add(e), en(() => {
      this._activeExtensionHosts.delete(e);
    });
  }
  setWatcherStats(e, t) {
    !this._watcherStatsPromise || !this._pendingExtensionHosts || !this._pendingExtensionHosts.has(e) && !this._watcherStatsByExtensionHost.has(e) || (this._watcherStatsByExtensionHost.set(e, t), this._pendingExtensionHosts.delete(e), this._completeWatcherStatsIfReady());
  }
  async _writeRecordingData(e, t) {
    const n = new Date().toISOString().replace(/[:.]/g, "-"),
      i = t ?? Ae.joinPath(this._environmentService.userDataSyncHome, "..", "file-watch-recordings", n);
    try {
      const r = ["# File Watch Recording - Changed Paths", `# Recording Duration: ${((e.endTime - e.startTime) / 1e3).toFixed(1)}s`, `# Total Events: ${e.totalEventsReceived}`, `# Unique Paths: ${e.changedPaths.length}`, "", ...e.changedPaths].join(`
`);
      await this._fileService.writeFile(Ae.joinPath(i, "changed-paths.txt"), Ai.fromString(r));
      const s = ["# File Watch Recording - Watcher Stats", `# Total Watchers: ${e.watcherStats.length}`, "", "# Format: extensionHost | watcherId | extensionId | eventsConsumed | eventsFiltered | pattern", ""];
      for (const a of e.watcherStats) s.push(`${a.extensionHostLabel} | ${a.watcherId} | ${a.extensionId} | consumed: ${a.eventsConsumed} | filtered: ${a.eventsFiltered} | ${a.pattern}`);
      await this._fileService.writeFile(Ae.joinPath(i, "watcher-stats.txt"), Ai.fromString(s.join(`
`)));
      const o = {
        startTime: new Date(e.startTime).toISOString(),
        endTime: new Date(e.endTime).toISOString(),
        durationMs: e.endTime - e.startTime,
        totalEventsReceived: e.totalEventsReceived,
        uniquePathsChanged: e.changedPaths.length,
        extensionHosts: Array.from(new Set(e.watcherStats.map(a => a.extensionHostLabel))).sort(),
        totalWatchers: e.watcherStats.length,
        watchersByHost: this._groupWatchersByHost(e.watcherStats),
        watchersByExtension: this._groupWatchersByExtension(e.watcherStats)
      };
      return await this._fileService.writeFile(Ae.joinPath(i, "summary.json"), Ai.fromString(JSON.stringify(o, null, 2))), this._logService.info(`[FileWatchRecording] Wrote recording data to ${i.fsPath}`), i;
    } catch (r) {
      this._logService.error("[FileWatchRecording] Failed to write recording data", r);
      return;
    }
  }
  _completeWatcherStatsIfReady() {
    !this._watcherStatsPromise || !this._pendingExtensionHosts || this._pendingExtensionHosts.size > 0 || this._watcherStatsPromise.complete(this._getAggregatedWatcherStats());
  }
  _getAggregatedWatcherStats() {
    return Array.from(this._watcherStatsByExtensionHost.values()).flatMap(e => e).sort((e, t) => e.extensionHostLabel.localeCompare(t.extensionHostLabel) || e.extensionId.localeCompare(t.extensionId) || e.watcherId - t.watcherId || e.createdAt - t.createdAt);
  }
  _groupWatchersByHost(e) {
    const t = {};
    for (const n of e) t[n.extensionHostLabel] || (t[n.extensionHostLabel] = {
      count: 0,
      totalConsumed: 0,
      totalFiltered: 0
    }), t[n.extensionHostLabel].count++, t[n.extensionHostLabel].totalConsumed += n.eventsConsumed, t[n.extensionHostLabel].totalFiltered += n.eventsFiltered;
    return t;
  }
  _groupWatchersByExtension(e) {
    const t = {};
    for (const n of e) t[n.extensionId] || (t[n.extensionId] = {
      count: 0,
      totalConsumed: 0,
      totalFiltered: 0
    }), t[n.extensionId].count++, t[n.extensionId].totalConsumed += n.eventsConsumed, t[n.extensionId].totalFiltered += n.eventsFiltered;
    return t;
  }
};
Cba = re([C(0, Mi), C(1, rv), C(2, Gn)], Cba), un(VZo, Cba, 1), Mn(), Bg(), ka(), Em(), TD(), I(), nHe(), hi(), I(), gn(), we(), vip(), nHe(), rr(), Vp(), VT(), I(), vkn(), ya(), rr(), I(), jy(), P3t();
var RVS = class {
    constructor(e, t, n) {
      const i = new Uint8Array(e * t);
      for (let r = 0, s = e * t; r < s; r++) i[r] = n;
      this._data = i, this.rows = e, this.cols = t;
    }
    get(e, t) {
      return this._data[e * this.cols + t];
    }
    set(e, t, n) {
      this._data[e * this.cols + t] = n;
    }
  },
  MVS = class {
    constructor(e) {
      let t = 0,
        n = 0;
      for (let r = 0, s = e.length; r < s; r++) {
        const [o, a, c] = e[r];
        a > t && (t = a), o > n && (n = o), c > n && (n = c);
      }
      t++, n++;
      const i = new RVS(n, t, 0);
      for (let r = 0, s = e.length; r < s; r++) {
        const [o, a, c] = e[r];
        i.set(o, a, c);
      }
      this._states = i, this._maxCharCode = t;
    }
    nextState(e, t) {
      return t < 0 || t >= this._maxCharCode ? 0 : this._states.get(e, t);
    }
  },
  Tba = null;
function DVS() {
  return Tba === null && (Tba = new MVS([[1, Cn.h, 2], [1, Cn.H, 2], [1, Cn.f, 6], [1, Cn.F, 6], [2, Cn.t, 3], [2, Cn.T, 3], [3, Cn.t, 4], [3, Cn.T, 4], [4, Cn.p, 5], [4, Cn.P, 5], [5, Cn.s, 9], [5, Cn.S, 9], [5, Cn.Colon, 10], [6, Cn.i, 7], [6, Cn.I, 7], [7, Cn.l, 8], [7, Cn.L, 8], [8, Cn.e, 9], [8, Cn.E, 9], [9, Cn.Colon, 10], [10, Cn.Slash, 11], [11, Cn.Slash, 12]])), Tba;
}
var EKn = null;
function PVS() {
  if (EKn === null) {
    EKn = new rbn(0);
    const e = ` 	<>'"\u3001\u3002\uFF61\uFF64\uFF0C\uFF0E\uFF1A\uFF1B\u2018\u3008\u300C\u300E\u3014\uFF08\uFF3B\uFF5B\uFF62\uFF63\uFF5D\uFF3D\uFF09\u3015\u300F\u300D\u3009\u2019\uFF40\uFF5E\u2026`;
    for (let n = 0; n < e.length; n++) EKn.set(e.charCodeAt(n), 1);
    const t = ".,;:";
    for (let n = 0; n < t.length; n++) EKn.set(t.charCodeAt(n), 2);
  }
  return EKn;
}
var tCm = class U8a {
  static _createLink(t, n, i, r, s) {
    let o = s - 1;
    do {
      const a = n.charCodeAt(o);
      if (t.get(a) !== 2) break;
      o--;
    } while (o > r);
    if (r > 0) {
      const a = n.charCodeAt(r - 1),
        c = n.charCodeAt(o);
      (a === Cn.OpenParen && c === Cn.CloseParen || a === Cn.OpenSquareBracket && c === Cn.CloseSquareBracket || a === Cn.OpenCurlyBrace && c === Cn.CloseCurlyBrace) && o--;
    }
    return {
      range: {
        startLineNumber: i,
        startColumn: r + 1,
        endLineNumber: i,
        endColumn: o + 2
      },
      url: n.substring(r, o + 1)
    };
  }
  static computeLinks(t, n = DVS()) {
    const i = PVS(),
      r = [];
    for (let s = 1, o = t.getLineCount(); s <= o; s++) {
      const a = t.getLineContent(s),
        c = a.length;
      let l = 0,
        u = 0,
        h = 0,
        p = 1,
        g = !1,
        f = !1,
        v = !1,
        b = !1;
      for (; l < c;) {
        let y = !1;
        const w = a.charCodeAt(l);
        if (p === 13) {
          let E;
          switch (w) {
            case Cn.OpenParen:
              g = !0, E = 0;
              break;
            case Cn.CloseParen:
              E = g ? 0 : 1;
              break;
            case Cn.OpenSquareBracket:
              v = !0, f = !0, E = 0;
              break;
            case Cn.CloseSquareBracket:
              v = !1, E = f ? 0 : 1;
              break;
            case Cn.OpenCurlyBrace:
              b = !0, E = 0;
              break;
            case Cn.CloseCurlyBrace:
              E = b ? 0 : 1;
              break;
            case Cn.SingleQuote:
            case Cn.DoubleQuote:
            case Cn.BackTick:
              h === w ? E = 1 : h === Cn.SingleQuote || h === Cn.DoubleQuote || h === Cn.BackTick ? E = 0 : E = 1;
              break;
            case Cn.Asterisk:
              E = h === Cn.Asterisk ? 1 : 0;
              break;
            case Cn.Pipe:
              E = h === Cn.Pipe ? 1 : 0;
              break;
            case Cn.Space:
              E = v ? 0 : 1;
              break;
            default:
              E = i.get(w);
          }
          E === 1 && (r.push(U8a._createLink(i, a, s, u, l)), y = !0);
        } else if (p === 12) {
          let E;
          w === Cn.OpenSquareBracket ? (f = !0, E = 0) : E = i.get(w), E === 1 ? y = !0 : p = 13;
        } else p = n.nextState(p, w), p === 0 && (y = !0);
        y && (p = 1, g = !1, f = !1, b = !1, u = l + 1, h = w), l++;
      }
      p === 13 && r.push(U8a._createLink(i, a, s, u, c));
    }
    return r;
  }
};
function LVS(e) {
  return !e || typeof e.getLineCount != "function" || typeof e.getLineContent != "function" ? [] : tCm.computeLinks(e);
}
I();
var Eba = class {
  constructor() {
    this._defaultValueSet = [["true", "false"], ["True", "False"], ["Private", "Public", "Friend", "ReadOnly", "Partial", "Protected", "WriteOnly"], ["public", "protected", "private"]];
  }
  navigateValueSet(t, n, i, r, s) {
    if (t && n) {
      const o = this.doNavigateValueSet(n, s);
      if (o) return {
        range: t,
        value: o
      };
    }
    if (i && r) {
      const o = this.doNavigateValueSet(r, s);
      if (o) return {
        range: i,
        value: o
      };
    }
    return null;
  }
  doNavigateValueSet(t, n) {
    const i = this.numberReplace(t, n);
    return i !== null ? i : this.textReplace(t, n);
  }
  numberReplace(t, n) {
    const i = Math.pow(10, t.length - (t.lastIndexOf(".") + 1));
    let r = Number(t);
    const s = parseFloat(t);
    return !isNaN(r) && !isNaN(s) && r === s ? r === 0 && !n ? null : (r = Math.floor(r * i), r += n ? i : -i, String(r / i)) : null;
  }
  textReplace(t, n) {
    return this.valueSetsReplace(this._defaultValueSet, t, n);
  }
  valueSetsReplace(t, n, i) {
    let r = null;
    for (let s = 0, o = t.length; r === null && s < o; s++) r = this.valueSetReplace(t[s], n, i);
    return r;
  }
  valueSetReplace(t, n, i) {
    let r = t.indexOf(n);
    return r >= 0 ? (r += i ? 1 : -1, r < 0 ? r = t.length - 1 : r %= t.length, t[r]) : null;
  }
};
Eba.INSTANCE = new Eba();
var NVS = Eba;
sR(), C9u(), rwt(), ii(), I(), rwt();
function nCm(e) {
  let t = [],
    n = "";
  for (let i = 0; i < e.length; i++) n += e[i], e[i] === `
` && (t.push(n), n = "");
  return n !== "" && t.push(n), t;
}
function iCm(e) {
  const t = [];
  let n = "individual",
    i = "";
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    if (s.match(/[\p{L}\p{N}_]/u)) {
      if (n === "word" || n === "whitespace") {
        i += s, n = "word";
        continue;
      } else i !== "" && t.push(i), i = s, n = "word";
    } else if (s === "\r" || s === `
`) {
      if (n === "newline" && i === "\r" && s === `
`) {
        i += s;
        continue;
      } else i !== "" && t.push(i), i = s, n = "newline";
    } else if (s === " " || s === "	") {
      if (n === "whitespace") {
        i += s;
        continue;
      } else i !== "" && t.push(i), i = s, n = "whitespace";
    } else (i !== "" || n === "whitespace") && t.push(i), i = s, n = "individual";
  }
  return i !== "" && t.push(i), t;
}
function OVS(e, t, n) {
  let i = iCm(e),
    r = iCm(t);
  if (r.length * i.length > 1e7 && (i = nCm(e), r = nCm(t)), r.length === 0 && i.length === 0) return {
    identical: !0,
    quitEarly: !1,
    changes: []
  };
  if (r.length === 0) return {
    identical: !1,
    quitEarly: !1,
    changes: [[i.join(""), !1, !0]]
  };
  if (i.length === 0) return {
    identical: !1,
    quitEarly: !1,
    changes: [[r.join(""), !0, !1]]
  };
  const o = pte.getDefault().computeDiff(i, r, n),
    a = o.changes.length > 0 ? !1 : e === t;
  function c(l) {
    let u = [],
      h = 1;
    for (const p of l) p.original.startLineNumber > h && u.push([i.slice(h - 1, p.original.startLineNumber - 1).join(""), !1, !1]), h = p.original.endLineNumberExclusive, p.modified.startLineNumber !== p.modified.endLineNumberExclusive && u.push([r.slice(p.modified.startLineNumber - 1, p.modified.endLineNumberExclusive - 1).join(""), !0, !1]), p.original.startLineNumber !== p.original.endLineNumberExclusive && u.push([i.slice(p.original.startLineNumber - 1, p.original.endLineNumberExclusive - 1).join(""), !1, !0]);
    return h <= i.length && u.push([i.slice(h - 1).join(""), !1, !1]), u;
  }
  return {
    identical: a,
    quitEarly: o.hitTimeout,
    changes: c(o.changes)
  };
}
Su(), I(), Tm();
function rCm(e) {
  const t = [];
  for (const n of e) {
    const i = Number(n);
    (i || i === 0 && n.replace(/\s/g, "") !== "") && t.push(i);
  }
  return t;
}
function Iba(e, t, n, i) {
  return {
    red: e / 255,
    blue: n / 255,
    green: t / 255,
    alpha: i
  };
}
function IKn(e, t) {
  const n = t.index,
    i = t[0].length;
  if (n === void 0) return;
  const r = e.positionAt(n);
  return {
    startLineNumber: r.lineNumber,
    startColumn: r.column,
    endLineNumber: r.lineNumber,
    endColumn: r.column + i
  };
}
function FVS(e, t) {
  if (!e) return;
  const n = Ri.Format.CSS.parseHex(t);
  if (n) return {
    range: e,
    color: Iba(n.rgba.r, n.rgba.g, n.rgba.b, n.rgba.a)
  };
}
function sCm(e, t, n) {
  if (!e || t.length !== 1) return;
  const r = t[0].values(),
    s = rCm(r);
  return {
    range: e,
    color: Iba(s[0], s[1], s[2], n ? s[3] : 1)
  };
}
function oCm(e, t, n) {
  if (!e || t.length !== 1) return;
  const r = t[0].values(),
    s = rCm(r),
    o = new Ri(new yYe(s[0], s[1] / 100, s[2] / 100, n ? s[3] : 1));
  return {
    range: e,
    color: Iba(o.rgba.r, o.rgba.g, o.rgba.b, o.rgba.a)
  };
}
function xKn(e, t) {
  return typeof e == "string" ? [...e.matchAll(t)] : e.findMatches(t);
}
function BVS(e) {
  const t = [],
    i = xKn(e, /\b(rgb|rgba|hsl|hsla)(\([0-9\s,.\%]*\))|\s+(#)([A-Fa-f0-9]{6})\b|\s+(#)([A-Fa-f0-9]{8})\b|^(#)([A-Fa-f0-9]{6})\b|^(#)([A-Fa-f0-9]{8})\b/gm);
  if (i.length > 0) for (const r of i) {
    const s = r.filter(l => l !== void 0),
      o = s[1],
      a = s[2];
    if (!a) continue;
    let c;
    if (o === "rgb") {
      const l = /^\(\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*,\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*,\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*\)$/gm;
      c = sCm(IKn(e, r), xKn(a, l), !1);
    } else if (o === "rgba") {
      const l = /^\(\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*,\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*,\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*,\s*(0[.][0-9]+|[.][0-9]+|[01][.]|[01])\s*\)$/gm;
      c = sCm(IKn(e, r), xKn(a, l), !0);
    } else if (o === "hsl") {
      const l = /^\(\s*(36[0]|3[0-5][0-9]|[12][0-9][0-9]|[1-9]?[0-9])\s*,\s*(100|\d{1,2}[.]\d*|\d{1,2})%\s*,\s*(100|\d{1,2}[.]\d*|\d{1,2})%\s*\)$/gm;
      c = oCm(IKn(e, r), xKn(a, l), !1);
    } else if (o === "hsla") {
      const l = /^\(\s*(36[0]|3[0-5][0-9]|[12][0-9][0-9]|[1-9]?[0-9])\s*,\s*(100|\d{1,2}[.]\d*|\d{1,2})%\s*,\s*(100|\d{1,2}[.]\d*|\d{1,2})%\s*,\s*(0[.][0-9]+|[.][0-9]+|[01][.]|[01])\s*\)$/gm;
      c = oCm(IKn(e, r), xKn(a, l), !0);
    } else o === "#" && (c = FVS(IKn(e, r), o + a));
    c && t.push(c);
  }
  return t;
}