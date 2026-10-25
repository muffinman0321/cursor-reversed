function liw({
  response: e,
  identity: t,
  now: n,
  emptyRefreshDelayMs: i
}) {
  if (e.policyId !== hqn) return;
  const r = tGm(e.snapshotVersion);
  if (r === void 0 || !Number.isSafeInteger(e.policyVersion) || e.policyVersion < 0) return;
  const s = {};
  let o = 0;
  for (const c of e.team?.scores ?? []) {
    if (!mFn(c.subjectKey) || !Number.isFinite(c.score) || c.score < 0 || c.score > 1 || !Number.isFinite(c.sampleCount) || c.sampleCount < 0) {
      o++;
      continue;
    }
    s[c.subjectKey] = {
      score: c.score,
      sampleCount: c.sampleCount,
      snapshotVersion: r
    };
  }
  const a = r === 0 && Object.keys(s).length === 0;
  return {
    cache: {
      schemaVersion: eGm,
      authId: t.authId,
      teamId: t.teamId,
      policyId: hqn,
      policyVersion: e.policyVersion,
      snapshotVersion: r,
      refreshAfterMs: n + (a ? i : clm),
      scores: s
    },
    droppedScores: o
  };
}
function h5a(e) {
  return e.snapshotVersion === 0 && Object.keys(e.scores).length === 0;
}
function uiw(e) {
  return e === void 0 ? "empty" : `${e.authId}\0${e.teamId}\0${e.policyVersion}\0${e.snapshotVersion}`;
}
var diw = 900 * 1e3,
  hiw = 360 * 60 * 1e3,
  piw = "x-cursor-team-id",
  miw = {
    revision: 0,
    snapshotVersion: 0,
    refreshAfterMs: 0,
    scores: new Map()
  },
  p5a = class extends Ee {
    constructor(e, t, n) {
      super(), this.storageService = e, this.authenticationService = t, this.logService = n, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.refreshTimer = this._register(new on()), this.activeLifecycle = this._register(new on()), this.storageListener = this._register(new on()), this.activeConsumers = 0, this.identityGeneration = 0, this.fetchRetryAttempt = 0, this.cacheVersionKey = "empty", this.snapshot = miw;
    }
    getSnapshot() {
      return this.snapshot;
    }
    activate() {
      this.activeConsumers++, this.activeConsumers === 1 && this.startActiveLifecycle();
      let e = !0;
      return en(() => {
        e && (e = !1, this.activeConsumers--, this.activeConsumers === 0 && this.stopActiveLifecycle());
      });
    }
    async refreshIfExpired() {
      const e = this.currentIdentity();
      if (e === void 0) {
        this.refreshTimer.clear(), this.setCache(void 0);
        return;
      }
      let t = this.cacheForIdentity(e);
      t === void 0 && (t = this.readStoredCache(e), this.setCache(t));
      const n = Date.now();
      if (t !== void 0 && n < t.refreshAfterMs) {
        this.scheduleRefresh(t.refreshAfterMs);
        return;
      }
      const i = this.identityGeneration,
        r = this.inFlight;
      if (r?.identityKey === e.key && r.generation === i) {
        try {
          await r.promise;
        } catch {}
        return;
      }
      const s = this.fetchAndStore({
          identity: e,
          cache: t,
          now: n,
          generation: i
        }),
        o = {
          identityKey: e.key,
          generation: i,
          promise: s
        };
      this.inFlight = o;
      try {
        await s;
      } catch (a) {
        i === this.identityGeneration && this.currentIdentity()?.key === e.key && (this.logService.warn(`[slash-team-ranking] refresh failed: ${a instanceof Error ? a.message : String(a)}`), this.scheduleRefresh(Date.now() + this.nextFetchRetryDelayMs()));
      } finally {
        this.inFlight === o && (this.inFlight = void 0);
      }
    }
    async fetchAndStore({
      identity: e,
      cache: t,
      now: n,
      generation: i
    }) {
      const s = await (await this.authenticationService.dashboardClient()).getUsageSignalsProjectionSnapshot(new LNp({
        policyId: hqn,
        knownSnapshotVersion: BigInt(t?.snapshotVersion ?? 0)
      }), {
        headers: new Headers({
          [piw]: String(e.teamId)
        })
      });
      if (i !== this.identityGeneration || this.currentIdentity()?.key !== e.key) return;
      const o = this.peekFetchRetryDelayMs(),
        a = s.notModified ? {
          cache: ciw({
            response: s,
            cache: t,
            now: n,
            refreshDelayMs: t !== void 0 && h5a(t) ? o : clm
          }),
          droppedScores: 0
        } : liw({
          response: s,
          identity: e,
          now: n,
          emptyRefreshDelayMs: o
        });
      if (a?.cache === void 0) {
        this.logService.warn("[slash-team-ranking] ignored invalid snapshot response"), this.advanceFetchRetryBackoff(), this.scheduleRefresh(Date.now() + o);
        return;
      }
      const c = a.cache;
      a.droppedScores > 0 && this.logService.warn(`[slash-team-ranking] dropped ${a.droppedScores} invalid scores`);
      const l = this.cacheForIdentity(e),
        u = this.readStoredCache(e),
        h = u !== void 0 && (l === void 0 || u.snapshotVersion > l.snapshotVersion) ? u : l;
      if (h !== void 0 && h.snapshotVersion > c.snapshotVersion) {
        this.advanceFetchRetryBackoff();
        const g = Math.max(h.refreshAfterMs, u !== void 0 && u.snapshotVersion >= h.snapshotVersion ? u.refreshAfterMs : 0, Date.now() + o);
        this.setCache(g === h.refreshAfterMs ? h : {
          ...h,
          refreshAfterMs: g
        }), this.scheduleRefresh(g);
        return;
      }
      h5a(c) ? this.advanceFetchRetryBackoff() : this.resetFetchRetryBackoff();
      const p = d5a(e);
      h5a(c) ? this.storageService.remove(p, 0) : this.storageService.store(p, JSON.stringify(c), 0, 1), this.setCache(c), this.scheduleRefresh(c.refreshAfterMs);
    }
    startActiveLifecycle() {
      const e = new We(),
        t = () => this.handleIdentityChange();
      e.add(this.authenticationService.onDidChangeAccessToken(t)), e.add(this.authenticationService.onDidChangeActiveTeamId(t)), this.activeLifecycle.value = e, this.handleIdentityChange();
    }
    stopActiveLifecycle() {
      this.identityGeneration++, this.inFlight = void 0, this.resetFetchRetryBackoff(), this.refreshTimer.clear(), this.storageListener.clear(), this.activeLifecycle.clear(), this.setCache(void 0);
    }
    handleIdentityChange() {
      this.identityGeneration++, this.inFlight = void 0, this.resetFetchRetryBackoff();
      const e = this.currentIdentity();
      this.bindStorageListener(e), this.setCache(e === void 0 ? void 0 : this.readStoredCache(e)), this.activeConsumers > 0 && this.refreshIfExpired();
    }
    bindStorageListener(e) {
      const t = new We();
      if (e !== void 0) {
        const n = d5a(e),
          i = this.storageService.onDidChangeValue(0, n, t);
        t.add(i(() => {
          this.currentIdentity()?.key === e.key && (this.setCache(this.readStoredCache(e)), this.refreshIfExpired());
        }));
      }
      this.storageListener.value = t;
    }
    currentIdentity() {
      if (!this.authenticationService.isAuthenticated()) return;
      const e = this.authenticationService.getCurrentAuthId(),
        t = this.authenticationService.getTeamId();
      if (!(e === void 0 || e.length === 0 || t === void 0 || !Number.isInteger(t) || t <= 0)) return {
        authId: e,
        teamId: t,
        key: oiw(e, t)
      };
    }
    cacheForIdentity(e) {
      return this.cache?.authId === e.authId && this.cache.teamId === e.teamId ? this.cache : void 0;
    }
    readStoredCache(e) {
      return aiw(this.storageService.get(d5a(e), 0), e);
    }
    setCache(e) {
      const t = uiw(e);
      if (t === this.cacheVersionKey) {
        this.cache = e;
        const i = e?.refreshAfterMs ?? 0;
        i !== this.snapshot.refreshAfterMs && (this.snapshot = {
          ...this.snapshot,
          refreshAfterMs: i
        });
        return;
      }
      this.cache = e, this.cacheVersionKey = t;
      const n = new Map();
      for (const [i, r] of Object.entries(e?.scores ?? {})) mFn(i) && n.set(i, r);
      this.snapshot = {
        revision: this.snapshot.revision + 1,
        snapshotVersion: e?.snapshotVersion ?? 0,
        refreshAfterMs: e?.refreshAfterMs ?? 0,
        scores: n
      }, this._onDidChange.fire(this.snapshot);
    }
    scheduleRefresh(e) {
      this.refreshTimer.clear(), this.activeConsumers !== 0 && (this.refreshTimer.value = nl(() => {
        this.refreshTimer.clear(), this.refreshIfExpired();
      }, Math.max(0, e - Date.now())));
    }
    peekFetchRetryDelayMs() {
      return Math.min(hiw, diw * 2 ** this.fetchRetryAttempt);
    }
    nextFetchRetryDelayMs() {
      const e = this.peekFetchRetryDelayMs();
      return this.advanceFetchRetryBackoff(), e;
    }
    advanceFetchRetryBackoff() {
      this.fetchRetryAttempt++;
    }
    resetFetchRetryBackoff() {
      this.fetchRetryAttempt = 0;
    }
  };
p5a = re([C(0, _n), C(1, Xs), C(2, Gn)], p5a), un(llm, p5a, 1, 1), Mn(), wm(), I(), nt();
var nGm = vn("browserViewService");
I(), we();
var m5a = class extends Ee {
  get onDidStartLoading() {
    return this.channel.listen("onDidStartLoading");
  }
  get onDidStopLoading() {
    return this.channel.listen("onDidStopLoading");
  }
  get onDidFinishLoad() {
    return this.channel.listen("onDidFinishLoad");
  }
  get onDidFailLoad() {
    return this.channel.listen("onDidFailLoad");
  }
  get onDidNavigate() {
    return this.channel.listen("onDidNavigate");
  }
  get onDidNavigateInPage() {
    return this.channel.listen("onDidNavigateInPage");
  }
  get onWillNavigate() {
    return this.channel.listen("onWillNavigate");
  }
  get onPageTitleUpdated() {
    return this.channel.listen("onPageTitleUpdated");
  }
  get onBrowserMessage() {
    return this.channel.listen("onBrowserMessage");
  }
  get onDidFocus() {
    return this.channel.listen("onDidFocus");
  }
  get onDidBlur() {
    return this.channel.listen("onDidBlur");
  }
  get onCertificateError() {
    return this.channel.listen("onCertificateError");
  }
  get onConfirmExternalSchemeNavigation() {
    return this.channel.listen("onConfirmExternalSchemeNavigation");
  }
  constructor(e) {
    super(), this.channel = e.getChannel("browserView");
  }
  async createBrowserView(e, t, n) {
    return this.channel.call("createBrowserView", {
      partition: e,
      targetWindowId: t,
      viewId: n
    });
  }
  async destroyBrowserView(e, t) {
    return this.channel.call("destroyBrowserView", {
      viewId: t
    });
  }
  async flushStorageData(e, t) {
    return this.channel.call("flushStorageData", {
      viewId: t
    });
  }
  async setBounds(e, t, n) {
    return this.channel.call("setBounds", {
      bounds: e,
      targetWindowId: t,
      viewId: n
    });
  }
  async setVisible(e, t, n) {
    return this.channel.call("setVisible", {
      visible: e,
      targetWindowId: t,
      viewId: n
    });
  }
  async navigate(e, t) {
    return this.channel.call("navigate", {
      url: e,
      viewId: t
    });
  }
  async goBack(e) {
    return this.channel.call("goBack", {
      viewId: e
    });
  }
  async goForward(e) {
    return this.channel.call("goForward", {
      viewId: e
    });
  }
  async reload(e) {
    return this.channel.call("reload", {
      viewId: e
    });
  }
  async reloadIgnoringCache(e) {
    return this.channel.call("reloadIgnoringCache", {
      viewId: e
    });
  }
  async canGoBack(e) {
    return this.channel.call("canGoBack", {
      viewId: e
    });
  }
  async canGoForward(e) {
    return this.channel.call("canGoForward", {
      viewId: e
    });
  }
  async executeJavaScript(e, t) {
    return this.channel.call("executeJavaScript", {
      code: e,
      viewId: t
    });
  }
  async getWebContentsId(e) {
    return this.channel.call("getWebContentsId", {
      viewId: e
    });
  }
  async getURL(e) {
    return this.channel.call("getURL", {
      viewId: e
    });
  }
  async openDevTools(e) {
    return this.channel.call("openDevTools", {
      viewId: e
    });
  }
  async toggleDevTools(e, t) {
    return this.channel.call("toggleDevTools", {
      options: e,
      viewId: t
    });
  }
  async focus(e) {
    return this.channel.call("focus", {
      viewId: e
    });
  }
  async blur(e) {
    return this.channel.call("blur", {
      viewId: e
    });
  }
  async setZoomLevel(e, t) {
    return this.channel.call("setZoomLevel", {
      level: e,
      viewId: t
    });
  }
  async getZoomLevel(e) {
    return this.channel.call("getZoomLevel", {
      viewId: e
    });
  }
  async zoomIn(e) {
    return this.channel.call("zoomIn", {
      viewId: e
    });
  }
  async zoomOut(e) {
    return this.channel.call("zoomOut", {
      viewId: e
    });
  }
  async resetZoom(e) {
    return this.channel.call("resetZoom", {
      viewId: e
    });
  }
  async getConsoleLogs(e) {
    return this.channel.call("getConsoleLogs", {
      viewId: e
    });
  }
  async getNetworkRequests(e) {
    return this.channel.call("getNetworkRequests", {
      viewId: e
    });
  }
  async acceptCertificate(e, t, n) {
    return this.channel.call("acceptCertificate", {
      fingerprint: e,
      remember: t,
      viewId: n
    });
  }
  async rejectCertificate(e, t) {
    return this.channel.call("rejectCertificate", {
      fingerprint: e,
      viewId: t
    });
  }
  async transferView(e, t) {
    return this.channel.call("transferView", {
      viewId: e,
      targetWindowId: t
    });
  }
  async emulateColorScheme(e, t) {
    return this.channel.call("emulateColorScheme", {
      colorScheme: e,
      viewId: t
    });
  }
  async sendCDPCommand(e, t, n) {
    return this.channel.call("sendCDPCommand", {
      method: e,
      params: t,
      viewId: n
    });
  }
  async setupWebviewNetworkTracking(e) {
    return this.channel.call("setupWebviewNetworkTracking", {
      webContentsId: e
    });
  }
  async getWebviewNetworkRequests(e) {
    return this.channel.call("getWebviewNetworkRequests", {
      webContentsId: e
    });
  }
  async clearWebviewNetworkRequests(e) {
    return this.channel.call("clearWebviewNetworkRequests", {
      webContentsId: e
    });
  }
  async copyWebviewImageAt(e, t, n) {
    return this.channel.call("copyWebviewImageAt", {
      webContentsId: e,
      x: t,
      y: n
    });
  }
};
m5a = re([C(0, YN)], m5a), I(), nt(), I();
function iGm(e) {
  const t = new Map();
  for (const n of e) t.set(n.pid, n.role);
  return t;
}
var g5a = vn("cursorProclistService"),
  rGm = "cursorProclist";
function giw(e, t) {
  const n = iGm(t);
  for (const i of e) {
    const r = n.get(i.pid);
    r !== void 0 && (i.rendererRole = r);
  }
}
function fiw(e) {
  const t = e ?? {},
    n = (i, r, s, o) => {
      const a = typeof i == "number" && Number.isFinite(i) ? i : r;
      return Math.max(s, Math.min(o, a));
    };
  return {
    monitorEnabled: t.monitor_enabled === !0,
    lowMemorySustainedSec: n(t.low_memory_sustained_sec, 30, 1, 3600),
    minAgentProcessAgeSec: n(t.min_agent_process_age_sec, 0, 0, 3600),
    lowMemoryAvailablePct: n(t.low_memory_available_pct, 10, 0, 100),
    lowMemoryAvailableAbsGb: n(t.low_memory_available_abs_gb, 3, 0, 64),
    cpuHighPct: n(t.cpu_high_pct, 90, 0, 100),
    cpuHighSustainedSec: n(t.cpu_high_sustained_sec, 30, 1, 3600),
    minReportedCpuPct: n(t.min_reported_cpu_pct, 5, 0, 100)
  };
}
function viw(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.monitorEnabled === t.monitorEnabled && e.lowMemorySustainedSec === t.lowMemorySustainedSec && e.minAgentProcessAgeSec === t.minAgentProcessAgeSec && e.lowMemoryAvailablePct === t.lowMemoryAvailablePct && e.lowMemoryAvailableAbsGb === t.lowMemoryAvailableAbsGb && e.cpuHighPct === t.cpuHighPct && e.cpuHighSustainedSec === t.cpuHighSustainedSec && e.minReportedCpuPct === t.minReportedCpuPct;
}
I();
var f5a = class {
  constructor(e) {
    this.channel = e.getChannel("cursorProclist"), this.onAgentMemoryPressureReport = this.channel.listen("onAgentMemoryPressureReport");
  }
  async applyConfig(e) {
    return this.channel.call("applyConfig", e);
  }
  async createSample() {
    return this.channel.call("createSample");
  }
  async writeSample(e) {
    return this.channel.call("writeSample", e);
  }
  async readProcessMonitorData() {
    return this.channel.call("readProcessMonitorData");
  }
  async getLiveNetworkBytesPerSec() {
    return this.channel.call("getLiveNetworkBytesPerSec");
  }
  async killAgentProcessTree(e, t) {
    return this.channel.call("killAgentProcessTree", {
      pid: e,
      name: t
    });
  }
  async getProcessTreeSnapshot() {
    return this.channel.call("getProcessTreeSnapshot");
  }
  async getCpuProcessTreeSnapshot() {
    return this.channel.call("getCpuProcessTreeSnapshot");
  }
  async getSystemProcessList(e) {
    return this.channel.call("getSystemProcessList", e);
  }
  async stashPendingUploadSamples(e) {
    return this.channel.call("stashPendingUploadSamples", e);
  }
  async takePendingUploadSamples() {
    return this.channel.call("takePendingUploadSamples");
  }
};
f5a = re([C(0, YN)], f5a), I(), nt();
var sGm = vn("gcTraceService");
I();
var v5a = class {
  constructor(e) {
    this.channel = e.getChannel("gcTrace");
  }
  async applyConfig(e) {
    return this.channel.call("applyConfig", e);
  }
  async getMeasurements() {
    return this.channel.call("getMeasurements");
  }
};
v5a = re([C(0, YN)], v5a), I(), we(), nt(), DI(), $i(), e_(), Jt(), ro(), xo(), wi(), dn(), Wi(), Mn(), DN(), Na(), sd(), Vn(), di(), wo(), jr(), Ul(), ep(), Gx(), UA(), I();
var JMr = "unset",
  _5a = 200,
  _iw = 1e3,
  biw = 800,
  eDr = 12,
  yiw = 1150,
  Siw = 701;
I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), qn(), $N(), cB(), _0(), bL(), I(), ti(), e_(), Jt();
function kiw(e) {
  const t = He(() => {
      const r = e?.();
      return r !== void 0 ? dee(r)?.window ?? ua() : ua();
    }),
    [n, i] = $t(yV(t()));
  return sn(() => {
    const r = t(),
      s = iue(o => {
        o === r.vscodeWindowId && i(yV(r));
      });
    Rn(() => {
      s.dispose();
    }), il(() => {
      setTimeout(() => {
        i(yV(r));
      }, 100);
    });
  }), n;
}
I(), ti(), qn();
function wiw(e) {
  const {
      pages: t,
      isPageValid: n = () => !0,
      onNavigate: i
    } = e,
    [r, s] = $t(t().find(n) ?? t()[0]),
    [o, a] = $t(0),
    c = () => {
      const f = t().indexOf(r());
      return t().slice(f + 1).find(n) ?? r();
    },
    l = () => {
      const f = t().indexOf(r());
      return t().slice(0, f).reverse().find(n) ?? r();
    },
    u = () => {
      const f = c();
      if (f !== r()) {
        const v = t().indexOf(f);
        v > o() && a(v), s(() => f), i?.(f);
      }
    },
    h = () => {
      const f = l();
      f !== r() && (s(() => f), i?.(f));
    },
    p = f => {
      (Di ? f.metaKey : f.ctrlKey) && f.key === "[" && (f.preventDefault(), h()), (Di ? f.metaKey : f.ctrlKey) && f.key === "]" && (f.preventDefault(), u());
    };
  return document.addEventListener("keydown", p), {
    currentPage: r,
    navigateForward: u,
    navigateBack: h,
    canNavigateForward: () => {
      const f = c();
      return f !== r() && t().indexOf(f) <= o();
    },
    canNavigateBack: () => l() !== r(),
    isLastPage: () => c() === r(),
    cleanup: () => {
      document.removeEventListener("keydown", p);
    }
  };
}
I(), Qt(), ni(), Wi(), Ui(), Fo(), xo(), Vn(), Bg(), Na(), sd(), YE(), Xa(), Lr(), ea(), py(), FR(), Xn(), eo(), Uu(), vR(), tr(), JG(), I();
var Ciw = "cursor.";
function Tiw(e, t) {
  const n = {
    ...e
  };
  if (!t || typeof t != "object" || Array.isArray(t)) return n;
  for (const [i, r] of Object.entries(t)) i.startsWith(Ciw) && !Object.hasOwn(e, i) && (n[i] = r);
  return n;
}
I(), Bg();
function Eiw(e) {
  if (!e) return [];
  try {
    const t = JSON.parse(e);
    if (!Array.isArray(t)) return [];
    const n = [];
    for (const i of t) i && typeof i == "object" && "id" in i && typeof i.id == "string" && n.push(i.id);
    return n;
  } catch {
    return [];
  }
}
function Iiw(e) {
  return e.get(Pnt)?.value;
}
var b5a = [{
    id: "github.copilot",
    name: "GH Copilot"
  }, {
    id: "TabNine.tabnine-vscode",
    name: "TabNine"
  }, {
    id: "sourcegraph.cody-ai",
    name: "Cody"
  }, {
    id: "Blackboxapp.blackbox",
    name: "Blackbox"
  }, {
    id: "Continue.continue",
    name: "Continue"
  }, {
    id: "Codeium.codeium",
    name: "Codeium"
  }, {
    id: "supermaven.supermaven",
    name: "Supermaven"
  }, {
    id: "vscjava.migrate-java-to-azure",
    name: "GitHub Copilot app modernization"
  }, {
    id: "GitHub.copilot-chat",
    name: "GitHub Copilot Chat"
  }, {
    id: "anthropic.claude-code",
    name: "Claude Code"
  }, {
    id: "openai.chatgpt",
    name: "Codex - OpenAI's coding agent"
  }, {
    id: "sourcegraph.amp",
    name: "Amp"
  }, {
    id: "augment.vscode-augment",
    name: "Augment"
  }, {
    id: "eamodio.gitlens",
    name: "GitLens"
  }],
  xiw = new Set(b5a.map(e => e.id.toLowerCase()));
Ye(class extends vt {
  constructor() {
    super({
      id: V8c,
      title: {
        value: "Disable Autocompletes",
        original: "Disable Autocompletes"
      },
      f1: !1
    });
  }
  async run(t) {
    const n = t.get(KE),
      i = t.get(rqt),
      r = t.get(Gn);
    for (const s of b5a) try {
      const {
          id: o
        } = s,
        a = await n.getInstalled().then(c => c.find(l => l.identifier.id === o));
      a && (await i.disableExtension(a.identifier), r.info(`Disabled extension: ${o}`));
    } catch (o) {
      r.error(`Failed to disable extension: ${s.id}`, o);
    }
  }
});
async function oGm(e, t) {
  const n = Ae.joinPath(t.userHome, ".vscode");
  try {
    if ((await e?.resolve(n)).children?.length) return !0;
  } catch {}
  return !1;
}
async function Aiw(e, t, n, i, r, s, o, a, c) {
  try {
    t.shouldBlockNewPanelsFromPoppingUpIfTimeIsLessThan = Date.now() + 600 * 1e3;
    try {
      const x = Eiw(c);
      let A = [];
      try {
        A = jk(i.get(Pnt, -1, "[]"));
      } catch (L) {
        console.error(L);
      }
      const M = new Set();
      x.forEach(L => M.add(L)), A.forEach(L => typeof L == "object" && L !== null && "id" in L && typeof L.id == "string" && M.add(L.id));
      const D = Array.from(M).map(L => ({
        id: L
      }));
      i.store(Pnt, JSON.stringify(D), -1, 0);
    } catch (x) {
      console.error(x);
    }
    const l = Ae.joinPath(n.userHome, ".vscode", "extensions"),
      u = Ae.file(n.extensionsPath);
    let h = [];
    try {
      const x = await e.readFile(Ae.joinPath(l, "extensions.json"));
      x && (h = jk(x.value.toString()));
    } catch (x) {
      console.log(x);
    }
    let p = [];
    try {
      const x = await e?.readFile(Ae.joinPath(u, "extensions.json"));
      x && (p = jk(x.value.toString()));
    } catch (x) {
      console.log(x);
    }
    const g = new Set();
    for (const x of p) {
      const A = x.identifier.id;
      g.add(A);
    }
    const f = (x, A) => {
        try {
          return Zr(A ?? l, x.relativeLocation);
        } catch (M) {
          console.log(M);
        }
        try {
          return Ae.revive(x.location);
        } catch (M) {
          console.log(M);
        }
      },
      v = async x => {
        if (!x) return !1;
        const A = f(x, u);
        try {
          if (A && (await e.exists(A))) return !0;
        } catch (M) {
          console.log(M);
        }
        return !1;
      },
      b = await h.reduce(async (x, A) => !g.has(A.identifier.id) || !(await v(p.filter(D => D.identifier.id === A.identifier.id)[0])) ? (await x).concat(A) : x, Promise.resolve([])),
      y = [],
      w = new Set((o.cannotImportExtensions ?? []).map(x => x.toLowerCase()));
    for (const x of b5a) w.add(x.id.toLowerCase());
    const E = [];
    for (const x of b) try {
      const A = f(x);
      if (A === void 0) {
        console.log("skipping extension because cannot find it on disk: ", x.identifier.id);
        continue;
      }
      let M = x.identifier.id,
        D = !1;
      const L = o.extensionReplacementMapForImports?.[M.toLowerCase()];
      L && (M = L);
      const O = M.toLowerCase();
      if (xiw.has(O)) continue;
      if (w.has(O)) throw new Error(`Extension '${M}' cannot be imported`);
      if (s.hasMinMaxExtensionVersion(M) || x.metadata.source === "gallery") D = !0;else {
        const F = Zr(A, "package.json"),
          H = await e.readFile(F);
        if (H) {
          const G = jk(H.value.toString()).engines?.vscode;
          G && !vGe(G, o.vscodeVersion, o.date) && (D = !0);
        }
      }
      if (D) {
        const F = await s.getExtensions([{
          id: M
        }], ur.None);
        F?.length > 0 ? await r.installFromGallery(F[0]) : (console.warn(`Failed to import extension '${M}' as it must be reinstalled from the gallery, but it was not found`), E.push(M));
      } else {
        const F = Zr(u, x.relativeLocation);
        await e.copy(A, F, !0), x.location = F, y.push(x);
      }
    } catch (A) {
      console.error(`Error importing extension ${x.identifier.id}`, A), E.push(x.identifier.id);
    }
    try {
      const x = await e?.readFile(Ae.joinPath(u, "extensions.json"));
      x && (p = jk(x.value.toString()));
    } catch (x) {
      console.log(x);
    }
    if (await e.writeFile(Ae.joinPath(u, "extensions.json"), Ai.wrap(new TextEncoder().encode(JSON.stringify([...p, ...y])))), E.length > 0) {
      const x = (E.length === 1 ? `Unable to import extension: ${E[0]}.` : `Unable to import ${E.length} extensions: ${E.join(", ")}.`) + "  Only extensions that are available in the Cursor Marketplace can be imported.";
      a.warn(x);
    }
  } catch (l) {
    console.error(l);
  } finally {
    t.shouldBlockNewPanelsFromPoppingUpIfTimeIsLessThan = Date.now() + 20 * 1e3;
  }
}
var aGm = class U7a extends vt {
  constructor() {
    super({
      id: I_n,
      title: {
        value: U7a.LABEL,
        original: U7a.LABEL
      },
      f1: !0
    });
  }
  async run(t, n) {
    const i = t.get(Mi),
      r = t.get(yv),
      s = t.get(Co),
      o = t.get(m1),
      a = t.get(_n),
      c = t.get(KE),
      l = t.get(l0),
      u = t.get(Ko),
      h = t.get(Gn),
      p = t.get(pi),
      g = t.get(U0r),
      f = t.get(Z_),
      v = t.get(JD),
      b = t.get(D2),
      y = t.get(LN);
    s.setApplicationUserPersistentStorage("haveNotImportedFromVSC", !1), s.setApplicationUserPersistentStorage("cppHasLoadedConfigFromCopilot", !1);
    async function w(A, M) {
      const D = A.appSettingsHome,
        L = Zr(Zr(fl(fl(D)), "Code"), "User");
      let O, F;
      const H = Zr(L, "workspaceStorage"),
        B = Zr(D, "workspaceStorage");
      try {
        const q = await M.resolve(H, {
          resolveMetadata: !0
        });
        if (q.children) for (const z of q.children) {
          const Y = Zr(B, _o(z.resource));
          z.isDirectory && (await M.copy(z.resource, Y, !1));
        }
      } catch (q) {
        console.error(q);
      }
      try {
        const q = Zr(L, "globalStorage"),
          z = await g.readStorageData({
            ...f.currentProfile,
            id: zn(),
            isDefault: !1,
            settingsResource: Zr(L, "settings.json"),
            keybindingsResource: Zr(L, "keybindings.json"),
            globalStorageHome: q,
            extensionsResource: Ae.joinPath(A.userHome, ".vscode", "extensions"),
            location: L
          });
        F = Iiw(z);
        const Y = z.get("history.recentlyOpenedPathsList");
        if (Y && Y.value) {
          const Z = JSON.parse(Y.value),
            X = await Yo_(Z, h);
          v.addRecentlyOpened(X.workspaces);
        }
      } catch (q) {
        console.error(q);
      }
      const G = Zr(L, "settings.json"),
        j = Zr(L, "keybindings.json");
      if (await M?.exists(G)) {
        const q = Zr(D, "settings.json"),
          z = await M?.readFile(G);
        let Y = z.value.toString();
        try {
          const Z = jk(z.value.toString()),
            X = Z["workbench.sideBar.location"];
          X === "left" || X === "right" ? O = X : O = "left";
          const K = Object.keys(Z).reduce((te, ee) => {
              if ((ee !== "workbench.colorTheme" || typeof Z[ee] == "string" && Z[ee].trim() !== "Default Dark+" && Z[ee].trim() !== "Visual Studio Dark") && ee !== "workbench.layoutControl.enabled") {
                if (ee === "workbench.activityBar.location" && Z[ee] === "top") return te;
                if (ee === "remote.SSH.remoteServerListenOnSocket" && Z[ee] === !0) return te[ee] = !1, te;
                te[ee] = Z[ee];
              }
              return te;
            }, {}),
            Q = (await M?.exists(q)) ? jk((await M.readFile(q)).value.toString()) : void 0;
          Y = JSON.stringify(Tiw(K, Q), null, 4);
        } catch (Z) {
          console.error(Z), console.log("^ Could not parse settings json");
        }
        await M?.writeFile(q, Ai.wrap(new TextEncoder().encode(Y)));
      }
      if (await M?.exists(j)) {
        const q = Zr(D, "keybindings.json");
        await M?.copy(j, q, !0);
      }
      return {
        importedPrimarySidebarLocation: O,
        vscodeDisabledExtensionsRaw: F
      };
    }
    let E, x;
    try {
      const A = await w(r, i);
      E = A.importedPrimarySidebarLocation, x = A.vscodeDisabledExtensionsRaw;
    } catch (A) {
      console.error(A, "Failed to import settings");
    }
    if (n !== !0) try {
      await Aiw(i, o, r, a, c, l, u, p, x);
    } catch (A) {
      console.error(A, "Failed to import extensions");
    }
    if (E) {
      const A = E === "left" ? "right" : "left";
      await y.setUnifiedSidebarLocation(A).catch(() => {});
    }
    try {
      b.loadCopilotPlusPlusConfigFromGithubCopilot();
    } catch {}
  }
};
aGm.LABEL = "Import VS Code Extensions and Settings";
var Riw = aGm;
Ye(Riw);
var cGm = class $7a extends vt {
  constructor() {
    super({
      id: B8c,
      title: {
        value: $7a.LABEL,
        original: $7a.LABEL
      },
      f1: !1
    });
  }
  async run(t) {
    t.get(D2).forceApplyCppConfig();
  }
};
cGm.LABEL = "Cpp After Onboarding";
var Miw = cGm;
Ye(Miw);
var lGm = class tig extends vt {
  constructor() {
    super({
      id: "cursor.startOnboarding",
      title: {
        value: tig.LABEL,
        original: "Start Onboarding"
      },
      category: Kn.Cursor,
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(_n),
      i = t.get(S_a);
    n.store(a9e, "true", -1, 1);
    const r = Rh(n, "isPostOnboardingFirstLanding");
    r.set(!1, void 0), r.dispose(), i.renderPopupBar();
  }
};
lGm.LABEL = "Start Onboarding";
var Diw = lGm;
Ye(Diw), I(), Ve(), Ve(), Ve(), Ve(), ti(), qp(), ho(), Jw(), I(), Ve(), Ve(), Ve(), Ve();
var Piw = Et("<div class=onboarding-v2-welcome-header><div class=onboarding-v2-welcome-header-content><span class=onboarding-v2-welcome-title>"),
  Liw = Et("<div class=onboarding-v2-welcome-decoration>"),
  Niw = Et("<br>"),
  Oiw = Et("<span class=onboarding-v2-welcome-subtitle>"),
  Fiw = Et("<div class=onboarding-v2-welcome-detail>"),
  Pti = e => (() => {
    var t = Piw(),
      n = t.firstChild,
      i = n.firstChild;
    return Fe(t, (() => {
      var r = Wr(() => !!e.decoration);
      return () => r() && (() => {
        var s = Liw();
        return Fe(s, () => e.decoration), s;
      })();
    })(), n), Fe(i, () => e.title, null), Fe(i, (() => {
      var r = Wr(() => !!e.subtitle);
      return () => r() && [Niw(), (() => {
        var s = Oiw();
        return Fe(s, () => e.subtitle), s;
      })()];
    })(), null), Fe(t, (() => {
      var r = Wr(() => !!e.detail);
      return () => r() && (() => {
        var s = Fiw();
        return Fe(s, () => e.detail), s;
      })();
    })(), null), Dn(r => {
      var s = (e.alignment ?? "start") === "center" ? "center" : "flex-start",
        o = (e.alignment ?? "start") === "center" ? "center" : "left";
      return s !== r.e && ((r.e = s) != null ? t.style.setProperty("align-items", s) : t.style.removeProperty("align-items")), o !== r.t && ((r.t = o) != null ? t.style.setProperty("text-align", o) : t.style.removeProperty("text-align")), r;
    }, {
      e: void 0,
      t: void 0
    }), t;
  })();
I(), Ve(), Ve(), Ve(), Ve(), Ve();