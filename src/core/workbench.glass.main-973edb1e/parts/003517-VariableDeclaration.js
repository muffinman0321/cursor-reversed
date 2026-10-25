var gPb = Qn("internalBugReportService"),
  Nzc = class {
    constructor(t, e, n, i, r, s, o, a, l) {
      this.authService = t, this.commandService = e, this.aiServerConfigService = n, this.composerDataService = i, this.hostService = r, this.contextKeyService = s, this.layoutService = o, this.environmentService = a, this.notificationService = l;
    }
    async open() {
      if (!this.canReportBug()) return;
      const t = this.environmentService.isGlass === !0,
        e = await this.prepareInitialDraft(this.draft, lPb),
        n = await RuI(this.layoutService, this.hostService, lPb, t, e);
      if (n.kind === "dismissed") {
        this.draft = n.draft;
        return;
      }
      this.draft = void 0, await this.submitBugReport(n.result);
    }
    async prepareInitialDraft(t, e) {
      const n = Azc(t?.channel, e);
      if (IXs(t?.screenshot)) return {
        ...t,
        channel: n,
        screenshot: cPb(t.screenshot)
      };
      const i = await this.captureScreenshotBeforeModal();
      if (!(!t && !i)) return {
        description: t?.description ?? "",
        channel: n,
        includeApplicationLogs: t?.includeApplicationLogs,
        ...(i ? {
          screenshot: i
        } : {})
      };
    }
    async captureScreenshotBeforeModal() {
      await AXd(Qr(this.layoutService.activeContainer));
      try {
        const t = await this.hostService.getScreenshot();
        return t ? uPb(t, "image/jpeg") : void 0;
      } catch {
        return;
      }
    }
    canReportBug() {
      return rR().isInternalUser === !0 || this.contextKeyService.getContextKeyValue(Sm.key) === !0 || this.aiServerConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers === !0;
    }
    getSentryReplayId() {
      return lh()?.getIntegrationByName?.("Replay")?.getReplayId?.();
    }
    getRecentComposerRequestIds() {
      const t = this.composerDataService.selectedComposerHandle;
      return t ? Dzc(this.composerDataService.getLoadedConversation(t)) : [];
    }
    async submitBugReport(t) {
      const n = rR().sentry ?? dfd;
      n.setTag("session_flagged", "true");
      let i;
      try {
        i = (await this.authService.getEmailAndSignUpType()).email;
        const d = await this.authService.getAccessToken(),
          h = d ? this.authService.getAuthIdFromToken(d) : void 0,
          p = i != null || h != null ? {
            email: i,
            id: h
          } : null;
        n.getIsolationScope().setUser(p);
      } catch {}
      n.captureFeedback({
        message: t.description,
        ...(i != null && {
          email: i
        })
      });
      const r = this.getSentryReplayId(),
        s = this.getRecentComposerRequestIds(),
        o = fPb(t.description, s),
        a = `[slack-channel:${t.channel}] ${o}`,
        l = IXs(t.screenshot) ? cPb(t.screenshot) : void 0,
        c = {
          bugId: xi(),
          bug: a,
          priority: Z$e.MEDIUM,
          protoURL: r ?? "",
          failingRequestID: s.at(-1),
          contactEmail: i,
          binaryScreenshots: l ? [new uzo({
            data: l.data,
            mimeType: l.mimeType
          })] : [],
          includeApplicationLogs: t.includeApplicationLogs === !0
        };
      try {
        await this.commandService.executeCommand(Mni, c);
      } catch {
        this.notificationService.notify({
          severity: ii.Error,
          message: D(11339, null),
          toastDurationMs: 5e3,
          closeNotificationOnToastDismiss: !0
        });
        return;
      }
      this.notificationService.notify({
        severity: ii.Success,
        message: D(11340, null),
        toastDurationMs: 5e3,
        closeNotificationOnToastDismiss: !0
      });
    }
  };
Nzc = Ae([F(0, ts), F(1, sr), F(2, Fy), F(3, no), F(4, Ec), F(5, Dr), F(6, WI), F(7, cs), F(8, $r)], Nzc), Cn(gPb, Nzc, 1);
var MuI = class extends ln {
  constructor() {
    super({
      id: Izc,
      category: Zi.Developer,
      title: xt(11338, "Report Bug"),
      precondition: Sm,
      f1: !0
    });
  }
  run(t) {
    return t.get(gPb).open();
  }
};
Ht(MuI), E(), ss(), Wm(), A_(), Gs(), Lt(), Zw(), Hl();
var DuI = class extends ln {
  constructor() {
    super({
      id: xzc,
      category: Zi.Developer,
      title: xt(11342, "Report Lag"),
      precondition: Sm,
      f1: !0
    });
  }
  async run(t) {
    const e = t.get(no),
      n = t.get($r),
      i = NuI(e);
    Jxe("UserReportedLag", {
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
    }), n.info(D(11341, null));
  }
};
function NuI(t) {
  const e = t.selectedComposerHandle;
  return e ? Dzc(t.getLoadedConversation(e)) : [];
}
Ht(DuI), E(), ss(), Wm(), A_(), ds(), Gu(), Lt();
var LuI = class extends ln {
  constructor() {
    super({
      id: aPb,
      category: Zi.Developer,
      title: xt(11349, "Report Bug or Lag"),
      precondition: Sm,
      f1: !0
    });
  }
  async run(t) {
    const e = t.get(Pl),
      n = t.get(sr),
      i = [{
        label: D(11343, null),
        detail: D(11344, null),
        commandId: Izc
      }, {
        label: D(11345, null),
        detail: D(11346, null),
        commandId: xzc
      }],
      r = await e.pick(i, {
        title: D(11347, null),
        placeHolder: D(11348, null)
      });
    r && (await n.executeCommand(r.commandId));
  }
};
Ht(LuI), E(), aI(), Ns(), Ve(), Vi(), A_(), Un(), kt(), E(), Ve(), E();
var GKi = 50,
  OuI = 256 * 1024,
  FuI = 4,
  Lzc = 20,
  Ozc = 20,
  vPb = 2e3,
  BuI = 50,
  UuI = {
    schedule: (t, e) => setTimeout(t, e),
    cancel: t => clearTimeout(t)
  };
function _Pb(t) {
  return t.length <= vPb ? t : `${t.slice(0, vPb)}\u2026`;
}
function Fzc(t, e, n) {
  if (t == null) return t;
  if (typeof t == "string") return _Pb(t);
  if (typeof t == "number" || typeof t == "boolean") return t;
  if (typeof t == "bigint") return `[BigInt ${t.toString()}]`;
  if (typeof t == "symbol") return `[Symbol ${String(t.description ?? "")}]`;
  if (typeof t == "function") return `[Function ${t.name || "anonymous"}]`;
  if (typeof t != "object") return String(t);
  if (t instanceof Date) return t.toISOString();
  if (t instanceof Error) return {
    name: t.name,
    message: _Pb(t.message)
  };
  if (n >= FuI) return "[Truncated]";
  if (e.has(t)) return "[Circular]";
  if (e.add(t), Array.isArray(t)) {
    const s = [];
    for (const o of t.slice(0, Lzc)) s.push(Fzc(o, e, n + 1));
    return t.length > Lzc && s.push(`[... ${t.length - Lzc} more items]`), s;
  }
  const i = {},
    r = Object.entries(t);
  for (const [s, o] of r.slice(0, Ozc)) i[s] = Fzc(o, e, n + 1);
  return r.length > Ozc && (i.__truncatedKeys = r.length - Ozc), i;
}
function bPb(t, e) {
  return Bzc(t, e, 0);
}
function Bzc(t, e, n) {
  if (n > e) return n;
  if (t === null) return n + 4;
  const i = typeof t;
  if (i === "string" || i === "number" || i === "boolean") return n + JSON.stringify(t).length;
  if (i !== "object") return n + 4;
  if (Array.isArray(t)) {
    n += 2;
    for (let s = 0; s < t.length; s++) if (s > 0 && (n += 1), n = Bzc(t[s], e, n), n > e) return n;
    return n;
  }
  n += 2;
  let r = !0;
  for (const [s, o] of Object.entries(t)) if (!(o === void 0 || typeof o == "function" || typeof o == "symbol") && (r || (n += 1), r = !1, n += JSON.stringify(s).length + 1, n = Bzc(o, e, n), n > e)) return n;
  return n;
}
function juI(t) {
  let e = OuI;
  const n = [];
  for (let i = t.length - 1; i >= 0; i--) {
    let r = t[i],
      s = bPb(r, e);
    if (s > e) {
      if (n.length > 0) break;
      if (r = {
        ...r,
        data: {
          __truncatedBytes: s
        }
      }, s = bPb(r, e), s > e) continue;
    }
    e -= s, n.push(r);
  }
  return n.reverse();
}
function $uI(t) {
  return t.slice(-GKi).map(n => {
    const i = {};
    for (const [r, s] of Object.entries(n)) i[r] = Fzc(s, new WeakSet(), 0);
    return i;
  });
}
function HuI(t, e) {
  const n = e?.coalesceMs ?? BuI,
    i = e?.scheduler ?? UuI;
  let r = [],
    s,
    o = !1;
  const a = () => {
    if (s !== void 0 && (i.cancel(s), s = void 0), r.length === 0) return;
    const l = juI(r.slice(-GKi));
    r = [], l.length !== 0 && t({
      breadcrumbs: l
    });
  };
  return {
    enqueueBreadcrumbs: l => {
      if (o || l.length === 0) return !1;
      const c = $uI(l);
      return c.length === 0 ? !1 : (r.length + c.length > GKi && a(), r = r.concat(c), r.length > GKi && (r = r.slice(-GKi)), s === void 0 && (s = i.schedule(a, n)), !0);
    },
    flush: a,
    dispose: () => {
      o || (o = !0, a());
    }
  };
}
lve(), Zw(), E(), Yi(), Zw();
var WuI = {
    maskAllText: !1,
    maskAllInputs: !1,
    blockAllMedia: !1,
    useCompression: !0
  },
  Uzc,
  yPb = !1;
function GuI() {
  if (!yPb) {
    yPb = !0;
    try {
      const t = Gp.asBrowserUri("vs/platform/tracing/browser/media/sentryReplayCompressionWorker.js").toString(!0),
        e = globalThis.trustedTypes?.createPolicy("sentryReplayWorker", {
          createScriptURL: n => n
        });
      Uzc = e ? e.createScriptURL(t) : t;
    } catch {
      Uzc = void 0;
    }
  }
  return Uzc;
}
async function quI(t) {
  const e = t.getIntegrationByName("Replay");
  if (e) return e;
  try {
    const {
      replayIntegration: n,
      breadcrumbsIntegration: i
    } = await Promise.resolve().then(() => (JMw(), WIv));
    t.getIntegrationByName("Breadcrumbs") || C4t(i({
      console: !0,
      dom: !1,
      fetch: !1,
      history: !1,
      xhr: !1
    }));
    const r = GuI();
    return C4t(n({
      ...WuI,
      ...(r !== void 0 ? {
        workerUrl: r
      } : {})
    })), t.getIntegrationByName("Replay");
  } catch {
    return;
  }
}
var SPb = Promise.resolve();
function zuI(t) {
  const {
    fromProcess: e,
    enabled: n,
    isInternalUser: i,
    replaysSessionSampleRate: r,
    previousReplaysSessionSampleRate: s
  } = t;
  if (e !== "renderer") return;
  const o = lh();
  if (!o) return;
  const a = o.getOptions();
  a.replaysSessionSampleRate = r;
  const l = n && i;
  SPb = SPb.then(() => KuI({
    client: o,
    previousSampleRate: s,
    newSampleRate: r,
    replayAllowed: l
  })).catch(() => {});
}
function VuI(t) {
  const {
    previousSampleRate: e,
    newSampleRate: n,
    isRecording: i,
    roll: r
  } = t;
  if (i) {
    const o = e <= 0 || n >= e ? 1 : n / e;
    return r < o ? "none" : "stop";
  }
  const s = e <= 0 ? n : e >= 1 ? 0 : Math.max(0, n - e) / (1 - e);
  return r < s ? "start" : "none";
}
async function KuI(t) {
  const {
    client: e,
    previousSampleRate: n,
    newSampleRate: i,
    replayAllowed: r
  } = t;
  if (!(r && i > 0)) {
    await e.getIntegrationByName("Replay")?.stop?.();
    return;
  }
  const o = await quI(e);
  if (!o || n === i) return;
  const a = o.getReplayId?.() !== void 0,
    l = VuI({
      previousSampleRate: n,
      newSampleRate: i,
      isRecording: a,
      roll: Math.random()
    });
  l === "stop" ? await o.stop?.() : l === "start" && o.start?.();
}
function YuI(t, e) {
  return e.onProcessConfigUpdate(n => {
    const i = rR().replaysSessionSampleRate,
      r = n.isInternalUser === !0,
      o = n.enabled && r ? n.replaysSessionSampleRate : 0;
    rR().enabled = n.enabled, rR().allowCrashReportsWhenDisabled = n.allowCrashReportsWhenDisabled, rR().loggerSampleRate = n.loggerSampleRate, rR().profilesSampleRate = n.profilesSampleRate, rR().jsonStringifySampleRate = n.jsonStringifySampleRate, rR().replaysSessionSampleRate = o, rR().isInternalUser = r, zuI({
      fromProcess: t,
      enabled: n.enabled,
      isInternalUser: r,
      replaysSessionSampleRate: o,
      previousReplaysSessionSampleRate: i
    });
  });
}
function XuI(t, e, n, i = RJn(64)) {
  const r = {
      flush: o => (n?.flush(), i.drain(o)),
      send: o => (n?.flush(), i.add(() => e.sendEnvelope(t, o)).then(() => ({
        statusCode: 200
      }), a => {
        if (a instanceof Z2o) return {};
        throw a;
      }))
    },
    s = rR().buffer;
  for (const o of s) r.send(o);
  return rR().buffer = [], rR().transport = r, at.None;
}
function QuI(t, e, n) {
  return t === "main" || n === void 0 || (sM().addScopeListener(i => {
    n.enqueueBreadcrumbs(i.getScopeData().breadcrumbs) && sM().clearBreadcrumbs();
  }), n.enqueueBreadcrumbs(sM().getScopeData().breadcrumbs) && (n.flush(), sM().clearBreadcrumbs())), at.None;
}
function ZuI(t, e) {
  const n = new Pt();
  n.add(YuI(t, e));
  const i = t === "main" ? void 0 : HuI(r => {
    e.sendScopeUpdate(t, r);
  });
  return i !== void 0 && n.add({
    dispose: () => i.dispose()
  }), n.add(XuI(t, e, i)), n.add(QuI(t, e, i)), n;
}
sa(), E(), Ve(), Un(), kt(), Rs(), cC();
var kjn = Qn("clientLoggerService"),
  jzc = class extends at {
    constructor(t, e) {
      super(), this.instantiationService = t, this.cursorAuthenticationService = e, this.clientLoggerClient = this.instantiationService.createInstance(gb, {
        service: _bb
      });
    }
    async getDebuggingDataUploadUrl() {
      return this.cursorAuthenticationService.privacyMode() ? new gbb() : (await this.clientLoggerClient.get()).getDebuggingDataUploadUrl(new fbb());
    }
    async logWhenTabTurnsOff(t) {
      return this.cursorAuthenticationService.privacyMode() ? new vbb() : (await this.clientLoggerClient.get()).logWhenTabTurnsOff(t);
    }
  };
jzc = Ae([F(0, _n), F(1, ts)], jzc), Cn(kjn, jzc, 1), Rs(), bs(), uI(), Lk();
var kPb = gl("rendererTracingSetupService"),
  $zc = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super();
      const a = () => r.getContextKeyValue(Sm.key) === !0 || n.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers === !0,
        l = () => {
          const g = n.cachedServerConfig.clientTracingConfig;
          g !== void 0 && s.setClientTracingConfig(g);
        },
        c = () => {
          const g = a(),
            _ = i.getDynamicConfigParam("sentry_session_recording_config", "replays_session_sample_rate", {
              disableExposureLog: !1
            }) ?? 0;
          s.setSessionReplayConfig({
            replaysSessionSampleRate: _,
            isInternalUser: g
          });
        };
      this._register(n.onDidRefreshServerConfig(() => {
        l(), c();
      })), this._register(i.onDidChangeGates(g => {
        (!g.changedConfigs || g.changedConfigs.has("sentry_session_recording_config")) && c();
      }));
      const u = () => {
          e.getDebuggingDataUploadUrl().then(g => s.setDebuggingDataUploadUrl(g.url)).catch(() => {});
        },
        d = Ut.setInterval(() => {
          u();
        }, 600 * 1e3);
      this._register({
        dispose: () => Ut.clearInterval(d)
      });
      let h;
      const p = () => {
        const g = t.granularPrivacyModeRawEnum(),
          b = [uu.NO_STORAGE, uu.UNSPECIFIED].includes(g);
        s.setIsLegacyPrivacyMode(b);
        const y = t.privacyMode();
        s.setIsPrivacyModeEnabled(y);
        const S = !y && !b;
        S !== h && (h = S, u());
      };
      this._register(t.onDidPotentiallyChangePrivacyMode(p)), s.setPrivateInferenceLockdown(o.enablement);
      const f = g => {
        g === !1 ? s.setUser(null, null) : (u(), t.getEmailAndSignUpType().then(async ({
          email: _
        }) => {
          const b = await t.getAccessToken(),
            y = b ? t.getAuthIdFromToken(b) : void 0;
          s.setUser(_ ?? null, y ?? null);
        }).catch(() => {
          s.setUser(null, null);
        }));
      };
      t.addLoginChangedListener(f), this._register({
        dispose: () => t.removeLoginChangedListener(f)
      }), l(), c(), p(), f(), this._register(ZuI("renderer", s));
    }
  };
$zc = Ae([F(0, ts), F(1, kjn), F(2, Fy), F(3, Pr), F(4, Dr), F(5, O1e), F(6, zT)], $zc), Cn(kPb, $zc, 0, 1);
var qKi = class {
  constructor(t) {}
};
qKi.ID = "workbench.contrib.rendererTracingSetup", qKi = Ae([F(0, kPb)], qKi), Wo(qKi.ID, qKi, Ho.BlockStartup), E(), Ve(), fL(), bs(), Lt(), lve();
var zKi = class extends at {
  constructor(t, e) {
    super(), this.statusbarService = t, this.experimentService = e;
    const n = this;
    this.updateStatusBarEntry(), this._register(this.experimentService.onDidChangeGates(function (i) {
      (!i.changedGates || i.changedGates.has("internal_session_recording_status_bar")) && n.updateStatusBarEntry();
    }));
  }
  shouldShow() {
    const {
      isInternalUser: t
    } = rR();
    return t && this.experimentService.checkFeatureGate("internal_session_recording_status_bar", {
      disableExposureLog: !1
    });
  }
  updateStatusBarEntry() {
    if (!this.shouldShow()) {
      this.statusBarEntry && (this.statusBarEntry.dispose(), this.statusBarEntry = void 0);
      return;
    }
    const t = {
      name: D(11350, null),
      text: "$(bug) [Internal] Report",
      ariaLabel: D(11351, null),
      tooltip: D(11352, null),
      command: aPb,
      commandExecutionTrigger: "mousedown"
    };
    this.statusBarEntry ? this.statusBarEntry.update(t) : this.statusBarEntry = this._register(this.statusbarService.addEntry(t, "status.sessionRecording", 1, 50));
  }
};
zKi.ID = "workbench.contrib.sessionRecordingStatusBar", zKi = Ae([F(0, zD), F(1, Pr)], zKi), E(), Zw();
var JuI = {
    setLayoutTag(t) {
      wJn("layout", t);
    }
  },
  VKi = class extends at {
    constructor(t, e, n) {
      super(), this._environmentService = t, this._storageService = e, this._structuredLogService = n;
      const i = this._register(new Pt());
      this._register(this._storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", i)(() => {
        this._syncLayoutTag();
      })), this._register(this._storageService.onDidChangeValue(-1, iQt, i)(() => {
        this._syncLayoutTag();
      })), this._syncLayoutTag();
    }
    _syncLayoutTag() {
      const t = YVe({
        isGlass: this._environmentService.isGlass ?? !1,
        storageService: this._storageService
      });
      t !== this._lastAppliedLayout && (this._lastAppliedLayout = t, JuI.setLayoutTag(t), this._structuredLogService.setPlatformTag({
        key: "layout",
        value: t
      }));
    }
  };
VKi.ID = "workbench.contrib.tracingLayoutTag", VKi = Ae([F(0, cs), F(1, yi), F(2, qh)], VKi);
var KKi = class extends at {
  constructor(t, e) {
    super();
    const n = () => {
      const i = t.metricTags();
      for (const r of xmn) e.setPlatformTag({
        key: r,
        value: i?.[r]
      });
    };
    n(), this._register(t.onDidChange(n));
  }
};
KKi.ID = "workbench.contrib.agentHostModuleLogTags", KKi = Ae([F(0, VFe), F(1, qh)], KKi), Wo(VKi.ID, VKi, Ho.BlockRestore), Wo(KKi.ID, KKi, Ho.BlockRestore), Wo(zKi.ID, zKi, Ho.Eventually), E(), qt(), Ve(), Un(), fs(), hb(), Sn(), za(), Xi(), Xn();
var Hzc = class extends at {
  constructor(t, e, n) {
    super(), this._fileService = t, this._environmentService = e, this._logService = n, this._isRecording = !1, this._recordingStartTime = 0, this._changedPaths = new Set(), this._totalEventsReceived = 0, this._watcherStats = [], this._activeExtensionHosts = new Set(), this._watcherStatsByExtensionHost = new Map(), this._onDidChangeRecordingState = this._register(new Ze()), this.onDidChangeRecordingState = this._onDidChangeRecordingState.event, this._register(this._fileService.onDidFilesChange(i => {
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
  async stopRecording(t) {
    if (!this._isRecording) return {
      changedPaths: [],
      watcherStats: [],
      startTime: 0,
      endTime: 0,
      totalEventsReceived: 0
    };
    this._isRecording = !1;
    const e = Date.now(),
      n = Array.from(this._activeExtensionHosts).sort();
    this._watcherStatsPromise = new df(), this._watcherStatsByExtensionHost.clear(), this._pendingExtensionHosts = new Set(n), this._onDidChangeRecordingState.fire(!1), this._pendingExtensionHosts.size === 0 && this._watcherStatsPromise.complete([]);
    const i = this._watcherStatsPromise.p;
    let r;
    const s = new Promise(l => {
        r = setTimeout(() => {
          const c = Array.from(this._pendingExtensionHosts ?? []).sort();
          this._logService.warn(`[FileWatchRecording] Timed out waiting for watcher stats from ${c.length} extension host(s): ${c.join(", ")}`), l(this._getAggregatedWatcherStats());
        }, 5e3);
      }),
      o = await Promise.race([i, s]);
    clearTimeout(r), this._watcherStats = o, this._watcherStatsPromise = void 0, this._pendingExtensionHosts = void 0;
    const a = {
      changedPaths: Array.from(this._changedPaths).sort(),
      watcherStats: this._watcherStats,
      startTime: this._recordingStartTime,
      endTime: e,
      totalEventsReceived: this._totalEventsReceived
    };
    return this._logService.info(`[FileWatchRecording] Stopped recording. Collected ${a.changedPaths.length} unique paths, ${a.totalEventsReceived} total events, ${a.watcherStats.length} watchers`), a.outputDirectory = await this._writeRecordingData(a, t?.outputDirectory), a;
  }
  recordFileChange(t) {
    this._isRecording && (this._changedPaths.add(t), this._totalEventsReceived++);
  }
  registerExtensionHost(t) {
    return this._activeExtensionHosts.add(t), On(() => {
      this._activeExtensionHosts.delete(t);
    });
  }
  setWatcherStats(t, e) {
    !this._watcherStatsPromise || !this._pendingExtensionHosts || !this._pendingExtensionHosts.has(t) && !this._watcherStatsByExtensionHost.has(t) || (this._watcherStatsByExtensionHost.set(t, e), this._pendingExtensionHosts.delete(t), this._completeWatcherStatsIfReady());
  }
  async _writeRecordingData(t, e) {
    const n = new Date().toISOString().replace(/[:.]/g, "-"),
      i = e ?? st.joinPath(this._environmentService.userDataSyncHome, "..", "file-watch-recordings", n);
    try {
      const r = ["# File Watch Recording - Changed Paths", `# Recording Duration: ${((t.endTime - t.startTime) / 1e3).toFixed(1)}s`, `# Total Events: ${t.totalEventsReceived}`, `# Unique Paths: ${t.changedPaths.length}`, "", ...t.changedPaths].join(`
`);
      await this._fileService.writeFile(st.joinPath(i, "changed-paths.txt"), Ar.fromString(r));
      const s = ["# File Watch Recording - Watcher Stats", `# Total Watchers: ${t.watcherStats.length}`, "", "# Format: extensionHost | watcherId | extensionId | eventsConsumed | eventsFiltered | pattern", ""];
      for (const a of t.watcherStats) s.push(`${a.extensionHostLabel} | ${a.watcherId} | ${a.extensionId} | consumed: ${a.eventsConsumed} | filtered: ${a.eventsFiltered} | ${a.pattern}`);
      await this._fileService.writeFile(st.joinPath(i, "watcher-stats.txt"), Ar.fromString(s.join(`
`)));
      const o = {
        startTime: new Date(t.startTime).toISOString(),
        endTime: new Date(t.endTime).toISOString(),
        durationMs: t.endTime - t.startTime,
        totalEventsReceived: t.totalEventsReceived,
        uniquePathsChanged: t.changedPaths.length,
        extensionHosts: Array.from(new Set(t.watcherStats.map(a => a.extensionHostLabel))).sort(),
        totalWatchers: t.watcherStats.length,
        watchersByHost: this._groupWatchersByHost(t.watcherStats),
        watchersByExtension: this._groupWatchersByExtension(t.watcherStats)
      };
      return await this._fileService.writeFile(st.joinPath(i, "summary.json"), Ar.fromString(JSON.stringify(o, null, 2))), this._logService.info(`[FileWatchRecording] Wrote recording data to ${i.fsPath}`), i;
    } catch (r) {
      this._logService.error("[FileWatchRecording] Failed to write recording data", r);
      return;
    }
  }
  _completeWatcherStatsIfReady() {
    !this._watcherStatsPromise || !this._pendingExtensionHosts || this._pendingExtensionHosts.size > 0 || this._watcherStatsPromise.complete(this._getAggregatedWatcherStats());
  }
  _getAggregatedWatcherStats() {
    return Array.from(this._watcherStatsByExtensionHost.values()).flatMap(t => t).sort((t, e) => t.extensionHostLabel.localeCompare(e.extensionHostLabel) || t.extensionId.localeCompare(e.extensionId) || t.watcherId - e.watcherId || t.createdAt - e.createdAt);
  }
  _groupWatchersByHost(t) {
    const e = {};
    for (const n of t) e[n.extensionHostLabel] || (e[n.extensionHostLabel] = {
      count: 0,
      totalConsumed: 0,
      totalFiltered: 0
    }), e[n.extensionHostLabel].count++, e[n.extensionHostLabel].totalConsumed += n.eventsConsumed, e[n.extensionHostLabel].totalFiltered += n.eventsFiltered;
    return e;
  }
  _groupWatchersByExtension(t) {
    const e = {};
    for (const n of t) e[n.extensionId] || (e[n.extensionId] = {
      count: 0,
      totalConsumed: 0,
      totalFiltered: 0
    }), e[n.extensionId].count++, e[n.extensionId].totalConsumed += n.eventsConsumed, e[n.extensionId].totalFiltered += n.eventsFiltered;
    return e;
  }
};
Hzc = Ae([F(0, Vr), F(1, oy), F(2, Ni)], Hzc), Cn(aVs, Hzc, 1), Un(), By(), wg(), g2(), PW(), E(), b9e(), Yi(), E(), Xn(), Ve(), mtg(), b9e(), Js(), Ey(), vD(), E(), mui(), qc(), Js(), E(), T0(), zvn();
var edI = class {
    constructor(t, e, n) {
      const i = new Uint8Array(t * e);
      for (let r = 0, s = t * e; r < s; r++) i[r] = n;
      this._data = i, this.rows = t, this.cols = e;
    }
    get(t, e) {
      return this._data[t * this.cols + e];
    }
    set(t, e, n) {
      this._data[t * this.cols + e] = n;
    }
  },
  tdI = class {
    constructor(t) {
      let e = 0,
        n = 0;
      for (let r = 0, s = t.length; r < s; r++) {
        const [o, a, l] = t[r];
        a > e && (e = a), o > n && (n = o), l > n && (n = l);
      }
      e++, n++;
      const i = new edI(n, e, 0);
      for (let r = 0, s = t.length; r < s; r++) {
        const [o, a, l] = t[r];
        i.set(o, a, l);
      }
      this._states = i, this._maxCharCode = e;
    }
    nextState(t, e) {
      return e < 0 || e >= this._maxCharCode ? 0 : this._states.get(t, e);
    }
  },
  Wzc = null;
function ndI() {
  return Wzc === null && (Wzc = new tdI([[1, li.h, 2], [1, li.H, 2], [1, li.f, 6], [1, li.F, 6], [2, li.t, 3], [2, li.T, 3], [3, li.t, 4], [3, li.T, 4], [4, li.p, 5], [4, li.P, 5], [5, li.s, 9], [5, li.S, 9], [5, li.Colon, 10], [6, li.i, 7], [6, li.I, 7], [7, li.l, 8], [7, li.L, 8], [8, li.e, 9], [8, li.E, 9], [9, li.Colon, 10], [10, li.Slash, 11], [11, li.Slash, 12]])), Wzc;
}
var YKi = null;
function idI() {
  if (YKi === null) {
    YKi = new aai(0);
    const t = ` 	<>'"\u3001\u3002\uFF61\uFF64\uFF0C\uFF0E\uFF1A\uFF1B\u2018\u3008\u300C\u300E\u3014\uFF08\uFF3B\uFF5B\uFF62\uFF63\uFF5D\uFF3D\uFF09\u3015\u300F\u300D\u3009\u2019\uFF40\uFF5E\u2026`;
    for (let n = 0; n < t.length; n++) YKi.set(t.charCodeAt(n), 1);
    const e = ".,;:";
    for (let n = 0; n < e.length; n++) YKi.set(e.charCodeAt(n), 2);
  }
  return YKi;
}
var wPb = class E_u {
  static _createLink(e, n, i, r, s) {
    let o = s - 1;
    do {
      const a = n.charCodeAt(o);
      if (e.get(a) !== 2) break;
      o--;
    } while (o > r);
    if (r > 0) {
      const a = n.charCodeAt(r - 1),
        l = n.charCodeAt(o);
      (a === li.OpenParen && l === li.CloseParen || a === li.OpenSquareBracket && l === li.CloseSquareBracket || a === li.OpenCurlyBrace && l === li.CloseCurlyBrace) && o--;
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
  static computeLinks(e, n = ndI()) {
    const i = idI(),
      r = [];
    for (let s = 1, o = e.getLineCount(); s <= o; s++) {
      const a = e.getLineContent(s),
        l = a.length;
      let c = 0,
        u = 0,
        d = 0,
        h = 1,
        p = !1,
        f = !1,
        g = !1,
        _ = !1;
      for (; c < l;) {
        let b = !1;
        const y = a.charCodeAt(c);
        if (h === 13) {
          let S;
          switch (y) {
            case li.OpenParen:
              p = !0, S = 0;
              break;
            case li.CloseParen:
              S = p ? 0 : 1;
              break;
            case li.OpenSquareBracket:
              g = !0, f = !0, S = 0;
              break;
            case li.CloseSquareBracket:
              g = !1, S = f ? 0 : 1;
              break;
            case li.OpenCurlyBrace:
              _ = !0, S = 0;
              break;
            case li.CloseCurlyBrace:
              S = _ ? 0 : 1;
              break;
            case li.SingleQuote:
            case li.DoubleQuote:
            case li.BackTick:
              d === y ? S = 1 : d === li.SingleQuote || d === li.DoubleQuote || d === li.BackTick ? S = 0 : S = 1;
              break;
            case li.Asterisk:
              S = d === li.Asterisk ? 1 : 0;
              break;
            case li.Pipe:
              S = d === li.Pipe ? 1 : 0;
              break;
            case li.Space:
              S = g ? 0 : 1;
              break;
            default:
              S = i.get(y);
          }
          S === 1 && (r.push(E_u._createLink(i, a, s, u, c)), b = !0);
        } else if (h === 12) {
          let S;
          y === li.OpenSquareBracket ? (f = !0, S = 0) : S = i.get(y), S === 1 ? b = !0 : h = 13;
        } else h = n.nextState(h, y), h === 0 && (b = !0);
        b && (h = 1, p = !1, f = !1, _ = !1, u = c + 1, d = y), c++;
      }
      h === 13 && r.push(E_u._createLink(i, a, s, u, l));
    }
    return r;
  }
};
function rdI(t) {
  return !t || typeof t.getLineCount != "function" || typeof t.getLineContent != "function" ? [] : wPb.computeLinks(t);
}
E();
var Gzc = class {
  constructor() {
    this._defaultValueSet = [["true", "false"], ["True", "False"], ["Private", "Public", "Friend", "ReadOnly", "Partial", "Protected", "WriteOnly"], ["public", "protected", "private"]];
  }
  navigateValueSet(e, n, i, r, s) {
    if (e && n) {
      const o = this.doNavigateValueSet(n, s);
      if (o) return {
        range: e,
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
  doNavigateValueSet(e, n) {
    const i = this.numberReplace(e, n);
    return i !== null ? i : this.textReplace(e, n);
  }
  numberReplace(e, n) {
    const i = Math.pow(10, e.length - (e.lastIndexOf(".") + 1));
    let r = Number(e);
    const s = parseFloat(e);
    return !isNaN(r) && !isNaN(s) && r === s ? r === 0 && !n ? null : (r = Math.floor(r * i), r += n ? i : -i, String(r / i)) : null;
  }
  textReplace(e, n) {
    return this.valueSetsReplace(this._defaultValueSet, e, n);
  }
  valueSetsReplace(e, n, i) {
    let r = null;
    for (let s = 0, o = e.length; r === null && s < o; s++) r = this.valueSetReplace(e[s], n, i);
    return r;
  }
  valueSetReplace(e, n, i) {
    let r = e.indexOf(n);
    return r >= 0 ? (r += i ? 1 : -1, r < 0 ? r = e.length - 1 : r %= e.length, e[r]) : null;
  }
};
Gzc.INSTANCE = new Gzc();
var sdI = Gzc;
GN(), vJp(), aqt(), bi(), E(), aqt();
function CPb(t) {
  let e = [],
    n = "";
  for (let i = 0; i < t.length; i++) n += t[i], t[i] === `
` && (e.push(n), n = "");
  return n !== "" && e.push(n), e;
}
function TPb(t) {
  const e = [];
  let n = "individual",
    i = "";
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    if (s.match(/[\p{L}\p{N}_]/u)) {
      if (n === "word" || n === "whitespace") {
        i += s, n = "word";
        continue;
      } else i !== "" && e.push(i), i = s, n = "word";
    } else if (s === "\r" || s === `
`) {
      if (n === "newline" && i === "\r" && s === `
`) {
        i += s;
        continue;
      } else i !== "" && e.push(i), i = s, n = "newline";
    } else if (s === " " || s === "	") {
      if (n === "whitespace") {
        i += s;
        continue;
      } else i !== "" && e.push(i), i = s, n = "whitespace";
    } else (i !== "" || n === "whitespace") && e.push(i), i = s, n = "individual";
  }
  return i !== "" && e.push(i), e;
}
function odI(t, e, n) {
  let i = TPb(t),
    r = TPb(e);
  if (r.length * i.length > 1e7 && (i = CPb(t), r = CPb(e)), r.length === 0 && i.length === 0) return {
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
  const o = lpe.getDefault().computeDiff(i, r, n),
    a = o.changes.length > 0 ? !1 : t === e;
  function l(c) {
    let u = [],
      d = 1;
    for (const h of c) h.original.startLineNumber > d && u.push([i.slice(d - 1, h.original.startLineNumber - 1).join(""), !1, !1]), d = h.original.endLineNumberExclusive, h.modified.startLineNumber !== h.modified.endLineNumberExclusive && u.push([r.slice(h.modified.startLineNumber - 1, h.modified.endLineNumberExclusive - 1).join(""), !0, !1]), h.original.startLineNumber !== h.original.endLineNumberExclusive && u.push([i.slice(h.original.startLineNumber - 1, h.original.endLineNumberExclusive - 1).join(""), !1, !0]);
    return d <= i.length && u.push([i.slice(d - 1).join(""), !1, !1]), u;
  }
  return {
    identical: a,
    quitEarly: o.hitTimeout,
    changes: l(o.changes)
  };
}
qu(), E(), pb();
function EPb(t) {
  const e = [];
  for (const n of t) {
    const i = Number(n);
    (i || i === 0 && n.replace(/\s/g, "") !== "") && e.push(i);
  }
  return e;
}
function qzc(t, e, n, i) {
  return {
    red: t / 255,
    blue: n / 255,
    green: e / 255,
    alpha: i
  };
}
function XKi(t, e) {
  const n = e.index,
    i = e[0].length;
  if (n === void 0) return;
  const r = t.positionAt(n);
  return {
    startLineNumber: r.lineNumber,
    startColumn: r.column,
    endLineNumber: r.lineNumber,
    endColumn: r.column + i
  };
}
function adI(t, e) {
  if (!t) return;
  const n = hs.Format.CSS.parseHex(e);
  if (n) return {
    range: t,
    color: qzc(n.rgba.r, n.rgba.g, n.rgba.b, n.rgba.a)
  };
}
function IPb(t, e, n) {
  if (!t || e.length !== 1) return;
  const r = e[0].values(),
    s = EPb(r);
  return {
    range: t,
    color: qzc(s[0], s[1], s[2], n ? s[3] : 1)
  };
}
function xPb(t, e, n) {
  if (!t || e.length !== 1) return;
  const r = e[0].values(),
    s = EPb(r),
    o = new hs(new zyt(s[0], s[1] / 100, s[2] / 100, n ? s[3] : 1));
  return {
    range: t,
    color: qzc(o.rgba.r, o.rgba.g, o.rgba.b, o.rgba.a)
  };
}
function QKi(t, e) {
  return typeof t == "string" ? [...t.matchAll(e)] : t.findMatches(e);
}
function ldI(t) {
  const e = [],
    i = QKi(t, /\b(rgb|rgba|hsl|hsla)(\([0-9\s,.\%]*\))|\s+(#)([A-Fa-f0-9]{6})\b|\s+(#)([A-Fa-f0-9]{8})\b|^(#)([A-Fa-f0-9]{6})\b|^(#)([A-Fa-f0-9]{8})\b/gm);
  if (i.length > 0) for (const r of i) {
    const s = r.filter(c => c !== void 0),
      o = s[1],
      a = s[2];
    if (!a) continue;
    let l;
    if (o === "rgb") {
      const c = /^\(\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*,\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*,\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*\)$/gm;
      l = IPb(XKi(t, r), QKi(a, c), !1);
    } else if (o === "rgba") {
      const c = /^\(\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*,\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*,\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*,\s*(0[.][0-9]+|[.][0-9]+|[01][.]|[01])\s*\)$/gm;
      l = IPb(XKi(t, r), QKi(a, c), !0);
    } else if (o === "hsl") {
      const c = /^\(\s*(36[0]|3[0-5][0-9]|[12][0-9][0-9]|[1-9]?[0-9])\s*,\s*(100|\d{1,2}[.]\d*|\d{1,2})%\s*,\s*(100|\d{1,2}[.]\d*|\d{1,2})%\s*\)$/gm;
      l = xPb(XKi(t, r), QKi(a, c), !1);
    } else if (o === "hsla") {
      const c = /^\(\s*(36[0]|3[0-5][0-9]|[12][0-9][0-9]|[1-9]?[0-9])\s*,\s*(100|\d{1,2}[.]\d*|\d{1,2})%\s*,\s*(100|\d{1,2}[.]\d*|\d{1,2})%\s*,\s*(0[.][0-9]+|[.][0-9]+|[01][.]|[01])\s*\)$/gm;
      l = xPb(XKi(t, r), QKi(a, c), !0);
    } else o === "#" && (l = adI(XKi(t, r), o + a));
    l && e.push(l);
  }
  return e;
}