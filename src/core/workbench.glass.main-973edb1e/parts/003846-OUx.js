function OUx({
  response: t,
  identity: e,
  now: n,
  emptyRefreshDelayMs: i
}) {
  if (t.policyId !== pOn) return;
  const r = bry(t.snapshotVersion);
  if (r === void 0 || !Number.isSafeInteger(t.policyVersion) || t.policyVersion < 0) return;
  const s = {};
  let o = 0;
  for (const l of t.team?.scores ?? []) {
    if (!jCi(l.subjectKey) || !Number.isFinite(l.score) || l.score < 0 || l.score > 1 || !Number.isFinite(l.sampleCount) || l.sampleCount < 0) {
      o++;
      continue;
    }
    s[l.subjectKey] = {
      score: l.score,
      sampleCount: l.sampleCount,
      snapshotVersion: r
    };
  }
  const a = r === 0 && Object.keys(s).length === 0;
  return {
    cache: {
      schemaVersion: _ry,
      authId: e.authId,
      teamId: e.teamId,
      policyId: pOn,
      policyVersion: t.policyVersion,
      snapshotVersion: r,
      refreshAfterMs: n + (a ? i : Wzl),
      scores: s
    },
    droppedScores: o
  };
}
function Ppu(t) {
  return t.snapshotVersion === 0 && Object.keys(t.scores).length === 0;
}
function FUx(t) {
  return t === void 0 ? "empty" : `${t.authId}\0${t.teamId}\0${t.policyVersion}\0${t.snapshotVersion}`;
}
qzl();
var BUx = 900 * 1e3,
  UUx = 360 * 60 * 1e3,
  jUx = "x-cursor-team-id",
  $Ux = {
    revision: 0,
    snapshotVersion: 0,
    refreshAfterMs: 0,
    scores: new Map()
  },
  Mpu = class extends at {
    constructor(t, e, n) {
      super(), this.storageService = t, this.authenticationService = e, this.logService = n, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.refreshTimer = this._register(new ei()), this.activeLifecycle = this._register(new ei()), this.storageListener = this._register(new ei()), this.activeConsumers = 0, this.identityGeneration = 0, this.fetchRetryAttempt = 0, this.cacheVersionKey = "empty", this.snapshot = $Ux;
    }
    getSnapshot() {
      return this.snapshot;
    }
    activate() {
      this.activeConsumers++, this.activeConsumers === 1 && this.startActiveLifecycle();
      let t = !0;
      return On(() => {
        t && (t = !1, this.activeConsumers--, this.activeConsumers === 0 && this.stopActiveLifecycle());
      });
    }
    async refreshIfExpired() {
      const t = this.currentIdentity();
      if (t === void 0) {
        this.refreshTimer.clear(), this.setCache(void 0);
        return;
      }
      let e = this.cacheForIdentity(t);
      e === void 0 && (e = this.readStoredCache(t), this.setCache(e));
      const n = Date.now();
      if (e !== void 0 && n < e.refreshAfterMs) {
        this.scheduleRefresh(e.refreshAfterMs);
        return;
      }
      const i = this.identityGeneration,
        r = this.inFlight;
      if (r?.identityKey === t.key && r.generation === i) {
        try {
          await r.promise;
        } catch {}
        return;
      }
      const s = this.fetchAndStore({
          identity: t,
          cache: e,
          now: n,
          generation: i
        }),
        o = {
          identityKey: t.key,
          generation: i,
          promise: s
        };
      this.inFlight = o;
      try {
        await s;
      } catch (a) {
        i === this.identityGeneration && this.currentIdentity()?.key === t.key && (this.logService.warn(`[slash-team-ranking] refresh failed: ${a instanceof Error ? a.message : String(a)}`), this.scheduleRefresh(Date.now() + this.nextFetchRetryDelayMs()));
      } finally {
        this.inFlight === o && (this.inFlight = void 0);
      }
    }
    async fetchAndStore({
      identity: t,
      cache: e,
      now: n,
      generation: i
    }) {
      const s = await (await this.authenticationService.dashboardClient()).getUsageSignalsProjectionSnapshot(new Vpb({
        policyId: pOn,
        knownSnapshotVersion: BigInt(e?.snapshotVersion ?? 0)
      }), {
        headers: new Headers({
          [jUx]: String(t.teamId)
        })
      });
      if (i !== this.identityGeneration || this.currentIdentity()?.key !== t.key) return;
      const o = this.peekFetchRetryDelayMs(),
        a = s.notModified ? {
          cache: LUx({
            response: s,
            cache: e,
            now: n,
            refreshDelayMs: e !== void 0 && Ppu(e) ? o : Wzl
          }),
          droppedScores: 0
        } : OUx({
          response: s,
          identity: t,
          now: n,
          emptyRefreshDelayMs: o
        });
      if (a?.cache === void 0) {
        this.logService.warn("[slash-team-ranking] ignored invalid snapshot response"), this.advanceFetchRetryBackoff(), this.scheduleRefresh(Date.now() + o);
        return;
      }
      const l = a.cache;
      a.droppedScores > 0 && this.logService.warn(`[slash-team-ranking] dropped ${a.droppedScores} invalid scores`);
      const c = this.cacheForIdentity(t),
        u = this.readStoredCache(t),
        d = u !== void 0 && (c === void 0 || u.snapshotVersion > c.snapshotVersion) ? u : c;
      if (d !== void 0 && d.snapshotVersion > l.snapshotVersion) {
        this.advanceFetchRetryBackoff();
        const p = Math.max(d.refreshAfterMs, u !== void 0 && u.snapshotVersion >= d.snapshotVersion ? u.refreshAfterMs : 0, Date.now() + o);
        this.setCache(p === d.refreshAfterMs ? d : {
          ...d,
          refreshAfterMs: p
        }), this.scheduleRefresh(p);
        return;
      }
      Ppu(l) ? this.advanceFetchRetryBackoff() : this.resetFetchRetryBackoff();
      const h = Rpu(t);
      Ppu(l) ? this.storageService.remove(h, 0) : this.storageService.store(h, JSON.stringify(l), 0, 1), this.setCache(l), this.scheduleRefresh(l.refreshAfterMs);
    }
    startActiveLifecycle() {
      const t = new Pt(),
        e = () => this.handleIdentityChange();
      t.add(this.authenticationService.onDidChangeAccessToken(e)), t.add(this.authenticationService.onDidChangeActiveTeamId(e)), this.activeLifecycle.value = t, this.handleIdentityChange();
    }
    stopActiveLifecycle() {
      this.identityGeneration++, this.inFlight = void 0, this.resetFetchRetryBackoff(), this.refreshTimer.clear(), this.storageListener.clear(), this.activeLifecycle.clear(), this.setCache(void 0);
    }
    handleIdentityChange() {
      this.identityGeneration++, this.inFlight = void 0, this.resetFetchRetryBackoff();
      const t = this.currentIdentity();
      this.bindStorageListener(t), this.setCache(t === void 0 ? void 0 : this.readStoredCache(t)), this.activeConsumers > 0 && this.refreshIfExpired();
    }
    bindStorageListener(t) {
      const e = new Pt();
      if (t !== void 0) {
        const n = Rpu(t),
          i = this.storageService.onDidChangeValue(0, n, e);
        e.add(i(() => {
          this.currentIdentity()?.key === t.key && (this.setCache(this.readStoredCache(t)), this.refreshIfExpired());
        }));
      }
      this.storageListener.value = e;
    }
    currentIdentity() {
      if (!this.authenticationService.isAuthenticated()) return;
      const t = this.authenticationService.getCurrentAuthId(),
        e = this.authenticationService.getTeamId();
      if (!(t === void 0 || t.length === 0 || e === void 0 || !Number.isInteger(e) || e <= 0)) return {
        authId: t,
        teamId: e,
        key: DUx(t, e)
      };
    }
    cacheForIdentity(t) {
      return this.cache?.authId === t.authId && this.cache.teamId === t.teamId ? this.cache : void 0;
    }
    readStoredCache(t) {
      return NUx(this.storageService.get(Rpu(t), 0), t);
    }
    setCache(t) {
      const e = FUx(t);
      if (e === this.cacheVersionKey) {
        this.cache = t;
        const i = t?.refreshAfterMs ?? 0;
        i !== this.snapshot.refreshAfterMs && (this.snapshot = {
          ...this.snapshot,
          refreshAfterMs: i
        });
        return;
      }
      this.cache = t, this.cacheVersionKey = e;
      const n = new Map();
      for (const [i, r] of Object.entries(t?.scores ?? {})) jCi(i) && n.set(i, r);
      this.snapshot = {
        revision: this.snapshot.revision + 1,
        snapshotVersion: t?.snapshotVersion ?? 0,
        refreshAfterMs: t?.refreshAfterMs ?? 0,
        scores: n
      }, this._onDidChange.fire(this.snapshot);
    }
    scheduleRefresh(t) {
      this.refreshTimer.clear(), this.activeConsumers !== 0 && (this.refreshTimer.value = $l(() => {
        this.refreshTimer.clear(), this.refreshIfExpired();
      }, Math.max(0, t - Date.now())));
    }
    peekFetchRetryDelayMs() {
      return Math.min(UUx, BUx * 2 ** this.fetchRetryAttempt);
    }
    nextFetchRetryDelayMs() {
      const t = this.peekFetchRetryDelayMs();
      return this.advanceFetchRetryBackoff(), t;
    }
    advanceFetchRetryBackoff() {
      this.fetchRetryAttempt++;
    }
    resetFetchRetryBackoff() {
      this.fetchRetryAttempt = 0;
    }
  };
Mpu = Ae([F(0, yi), F(1, ts), F(2, Ni)], Mpu), Cn(Gzl, Mpu, 1, 1), Un(), US(), E(), kt();
var yry = Qn("browserViewService");
E(), Ve();
var Dpu = class extends at {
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
  constructor(t) {
    super(), this.channel = t.getChannel("browserView");
  }
  async createBrowserView(t, e, n) {
    return this.channel.call("createBrowserView", {
      partition: t,
      targetWindowId: e,
      viewId: n
    });
  }
  async destroyBrowserView(t, e) {
    return this.channel.call("destroyBrowserView", {
      viewId: e
    });
  }
  async flushStorageData(t, e) {
    return this.channel.call("flushStorageData", {
      viewId: e
    });
  }
  async setBounds(t, e, n) {
    return this.channel.call("setBounds", {
      bounds: t,
      targetWindowId: e,
      viewId: n
    });
  }
  async setVisible(t, e, n) {
    return this.channel.call("setVisible", {
      visible: t,
      targetWindowId: e,
      viewId: n
    });
  }
  async navigate(t, e) {
    return this.channel.call("navigate", {
      url: t,
      viewId: e
    });
  }
  async goBack(t) {
    return this.channel.call("goBack", {
      viewId: t
    });
  }
  async goForward(t) {
    return this.channel.call("goForward", {
      viewId: t
    });
  }
  async reload(t) {
    return this.channel.call("reload", {
      viewId: t
    });
  }
  async reloadIgnoringCache(t) {
    return this.channel.call("reloadIgnoringCache", {
      viewId: t
    });
  }
  async canGoBack(t) {
    return this.channel.call("canGoBack", {
      viewId: t
    });
  }
  async canGoForward(t) {
    return this.channel.call("canGoForward", {
      viewId: t
    });
  }
  async executeJavaScript(t, e) {
    return this.channel.call("executeJavaScript", {
      code: t,
      viewId: e
    });
  }
  async getWebContentsId(t) {
    return this.channel.call("getWebContentsId", {
      viewId: t
    });
  }
  async getURL(t) {
    return this.channel.call("getURL", {
      viewId: t
    });
  }
  async openDevTools(t) {
    return this.channel.call("openDevTools", {
      viewId: t
    });
  }
  async toggleDevTools(t, e) {
    return this.channel.call("toggleDevTools", {
      options: t,
      viewId: e
    });
  }
  async focus(t) {
    return this.channel.call("focus", {
      viewId: t
    });
  }
  async blur(t) {
    return this.channel.call("blur", {
      viewId: t
    });
  }
  async setZoomLevel(t, e) {
    return this.channel.call("setZoomLevel", {
      level: t,
      viewId: e
    });
  }
  async getZoomLevel(t) {
    return this.channel.call("getZoomLevel", {
      viewId: t
    });
  }
  async zoomIn(t) {
    return this.channel.call("zoomIn", {
      viewId: t
    });
  }
  async zoomOut(t) {
    return this.channel.call("zoomOut", {
      viewId: t
    });
  }
  async resetZoom(t) {
    return this.channel.call("resetZoom", {
      viewId: t
    });
  }
  async getConsoleLogs(t) {
    return this.channel.call("getConsoleLogs", {
      viewId: t
    });
  }
  async getNetworkRequests(t) {
    return this.channel.call("getNetworkRequests", {
      viewId: t
    });
  }
  async acceptCertificate(t, e, n) {
    return this.channel.call("acceptCertificate", {
      fingerprint: t,
      remember: e,
      viewId: n
    });
  }
  async rejectCertificate(t, e) {
    return this.channel.call("rejectCertificate", {
      fingerprint: t,
      viewId: e
    });
  }
  async transferView(t, e) {
    return this.channel.call("transferView", {
      viewId: t,
      targetWindowId: e
    });
  }
  async emulateColorScheme(t, e) {
    return this.channel.call("emulateColorScheme", {
      colorScheme: t,
      viewId: e
    });
  }
  async sendCDPCommand(t, e, n) {
    return this.channel.call("sendCDPCommand", {
      method: t,
      params: e,
      viewId: n
    });
  }
  async setupWebviewNetworkTracking(t) {
    return this.channel.call("setupWebviewNetworkTracking", {
      webContentsId: t
    });
  }
  async getWebviewNetworkRequests(t) {
    return this.channel.call("getWebviewNetworkRequests", {
      webContentsId: t
    });
  }
  async clearWebviewNetworkRequests(t) {
    return this.channel.call("clearWebviewNetworkRequests", {
      webContentsId: t
    });
  }
  async copyWebviewImageAt(t, e, n) {
    return this.channel.call("copyWebviewImageAt", {
      webContentsId: t,
      x: e,
      y: n
    });
  }
};
Dpu = Ae([F(0, XF)], Dpu), E();
var Npu = class {
  constructor(t) {
    this.channel = t.getChannel("cursorProclist"), this.onAgentMemoryPressureReport = this.channel.listen("onAgentMemoryPressureReport");
  }
  async applyConfig(t) {
    return this.channel.call("applyConfig", t);
  }
  async createSample() {
    return this.channel.call("createSample");
  }
  async writeSample(t) {
    return this.channel.call("writeSample", t);
  }
  async readProcessMonitorData() {
    return this.channel.call("readProcessMonitorData");
  }
  async getLiveNetworkBytesPerSec() {
    return this.channel.call("getLiveNetworkBytesPerSec");
  }
  async killAgentProcessTree(t, e) {
    return this.channel.call("killAgentProcessTree", {
      pid: t,
      name: e
    });
  }
  async getProcessTreeSnapshot() {
    return this.channel.call("getProcessTreeSnapshot");
  }
  async getCpuProcessTreeSnapshot() {
    return this.channel.call("getCpuProcessTreeSnapshot");
  }
  async getSystemProcessList(t) {
    return this.channel.call("getSystemProcessList", t);
  }
  async stashPendingUploadSamples(t) {
    return this.channel.call("stashPendingUploadSamples", t);
  }
  async takePendingUploadSamples() {
    return this.channel.call("takePendingUploadSamples");
  }
};
Npu = Ae([F(0, XF)], Npu), E(), kt();
var Sry = Qn("gcTraceService");
E();
var Lpu = class {
  constructor(t) {
    this.channel = t.getChannel("gcTrace");
  }
  async applyConfig(t) {
    return this.channel.call("applyConfig", t);
  }
  async getMeasurements() {
    return this.channel.call("getMeasurements");
  }
};
Lpu = Ae([F(0, XF)], Lpu), E(), Ve(), kt(), ED(), $o(), R_(), qn(), Ns(), ba(), ds(), Vi(), fs(), Un(), j4(), Ja(), wu(), er(), wr(), Rs(), ao(), bd(), Iv(), r7(), fU(), E();
var Xio = "unset",
  Opu = 200,
  HUx = 1e3,
  WUx = 800,
  Qio = 12,
  GUx = 1150,
  qUx = 701;
E(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), Ri(), c5(), FB(), nx(), BF(), E(), _i(), R_(), qn();
function zUx(t) {
  const e = vt(() => {
      const r = t?.();
      return r !== void 0 ? the(r)?.window ?? al() : al();
    }),
    [n, i] = Yt(TY(e()));
  return jn(() => {
    const r = e(),
      s = Zde(o => {
        o === r.vscodeWindowId && i(TY(r));
      });
    Zn(() => {
      s.dispose();
    }), tu(() => {
      setTimeout(() => {
        i(TY(r));
      }, 100);
    });
  }), n;
}
E(), _i(), Ri();
function VUx(t) {
  const {
      pages: e,
      isPageValid: n = () => !0,
      onNavigate: i
    } = t,
    [r, s] = Yt(e().find(n) ?? e()[0]),
    [o, a] = Yt(0),
    l = () => {
      const f = e().indexOf(r());
      return e().slice(f + 1).find(n) ?? r();
    },
    c = () => {
      const f = e().indexOf(r());
      return e().slice(0, f).reverse().find(n) ?? r();
    },
    u = () => {
      const f = l();
      if (f !== r()) {
        const g = e().indexOf(f);
        g > o() && a(g), s(() => f), i?.(f);
      }
    },
    d = () => {
      const f = c();
      f !== r() && (s(() => f), i?.(f));
    },
    h = f => {
      (vr ? f.metaKey : f.ctrlKey) && f.key === "[" && (f.preventDefault(), d()), (vr ? f.metaKey : f.ctrlKey) && f.key === "]" && (f.preventDefault(), u());
    };
  return document.addEventListener("keydown", h), {
    currentPage: r,
    navigateForward: u,
    navigateBack: d,
    canNavigateForward: () => {
      const f = l();
      return f !== r() && e().indexOf(f) <= o();
    },
    canNavigateBack: () => c() !== r(),
    isLastPage: () => l() === r(),
    cleanup: () => {
      document.removeEventListener("keydown", h);
    }
  };
}
E(), Sn(), ss(), fs(), Rr(), za(), ba(), er(), By(), Ja(), wu(), PM(), au(), fo(), FOn(), Ss(), Rw(), HD(), Xi(), ta(), Wm(), Yy(), Gs(), nme(), E();
var KUx = "cursor.";
function YUx(t, e) {
  const n = {
    ...t
  };
  if (!e || typeof e != "object" || Array.isArray(e)) return n;
  for (const [i, r] of Object.entries(e)) i.startsWith(KUx) && !Object.hasOwn(t, i) && (n[i] = r);
  return n;
}
E(), By();
function XUx(t) {
  if (!t) return [];
  try {
    const e = JSON.parse(t);
    if (!Array.isArray(e)) return [];
    const n = [];
    for (const i of e) i && typeof i == "object" && "id" in i && typeof i.id == "string" && n.push(i.id);
    return n;
  } catch {
    return [];
  }
}
function QUx(t) {
  return t.get(UTt)?.value;
}
var Fpu = [{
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
  ZUx = new Set(Fpu.map(t => t.id.toLowerCase()));
Ht(class extends ln {
  constructor() {
    super({
      id: cEd,
      title: {
        value: "Disable Autocompletes",
        original: "Disable Autocompletes"
      },
      f1: !1
    });
  }
  async run(e) {
    const n = e.get(hL),
      i = e.get(Vxn),
      r = e.get(Ni);
    for (const s of Fpu) try {
      const {
          id: o
        } = s,
        a = await n.getInstalled().then(l => l.find(c => c.identifier.id === o));
      a && (await i.disableExtension(a.identifier), r.info(`Disabled extension: ${o}`));
    } catch (o) {
      r.error(`Failed to disable extension: ${s.id}`, o);
    }
  }
});
async function kry(t, e) {
  const n = st.joinPath(e.userHome, ".vscode");
  try {
    if ((await t?.resolve(n)).children?.length) return !0;
  } catch {}
  return !1;
}
async function JUx(t, e, n, i, r, s, o, a, l) {
  try {
    e.shouldBlockNewPanelsFromPoppingUpIfTimeIsLessThan = Date.now() + 600 * 1e3;
    try {
      const k = XUx(l);
      let w = [];
      try {
        w = VT(i.get(UTt, -1, "[]"));
      } catch (A) {
        console.error(A);
      }
      const T = new Set();
      k.forEach(A => T.add(A)), w.forEach(A => typeof A == "object" && A !== null && "id" in A && typeof A.id == "string" && T.add(A.id));
      const I = Array.from(T).map(A => ({
        id: A
      }));
      i.store(UTt, JSON.stringify(I), -1, 0);
    } catch (k) {
      console.error(k);
    }
    const c = st.joinPath(n.userHome, ".vscode", "extensions"),
      u = st.file(n.extensionsPath);
    let d = [];
    try {
      const k = await t.readFile(st.joinPath(c, "extensions.json"));
      k && (d = VT(k.value.toString()));
    } catch (k) {
      console.log(k);
    }
    let h = [];
    try {
      const k = await t?.readFile(st.joinPath(u, "extensions.json"));
      k && (h = VT(k.value.toString()));
    } catch (k) {
      console.log(k);
    }
    const p = new Set();
    for (const k of h) {
      const w = k.identifier.id;
      p.add(w);
    }
    const f = (k, w) => {
        try {
          return js(w ?? c, k.relativeLocation);
        } catch (T) {
          console.log(T);
        }
        try {
          return st.revive(k.location);
        } catch (T) {
          console.log(T);
        }
      },
      g = async k => {
        if (!k) return !1;
        const w = f(k, u);
        try {
          if (w && (await t.exists(w))) return !0;
        } catch (T) {
          console.log(T);
        }
        return !1;
      },
      _ = await d.reduce(async (k, w) => !p.has(w.identifier.id) || !(await g(h.filter(I => I.identifier.id === w.identifier.id)[0])) ? (await k).concat(w) : k, Promise.resolve([])),
      b = [],
      y = new Set((o.cannotImportExtensions ?? []).map(k => k.toLowerCase()));
    for (const k of Fpu) y.add(k.id.toLowerCase());
    const S = [];
    for (const k of _) try {
      const w = f(k);
      if (w === void 0) {
        console.log("skipping extension because cannot find it on disk: ", k.identifier.id);
        continue;
      }
      let T = k.identifier.id,
        I = !1;
      const A = o.extensionReplacementMapForImports?.[T.toLowerCase()];
      A && (T = A);
      const P = T.toLowerCase();
      if (ZUx.has(P)) continue;
      if (y.has(P)) throw new Error(`Extension '${T}' cannot be imported`);
      if (s.hasMinMaxExtensionVersion(T) || k.metadata.source === "gallery") I = !0;else {
        const M = js(w, "package.json"),
          N = await t.readFile(M);
        if (N) {
          const U = VT(N.value.toString()).engines?.vscode;
          U && !Zut(U, o.vscodeVersion, o.date) && (I = !0);
        }
      }
      if (I) {
        const M = await s.getExtensions([{
          id: T
        }], Qs.None);
        M?.length > 0 ? await r.installFromGallery(M[0]) : (console.warn(`Failed to import extension '${T}' as it must be reinstalled from the gallery, but it was not found`), S.push(T));
      } else {
        const M = js(u, k.relativeLocation);
        await t.copy(w, M, !0), k.location = M, b.push(k);
      }
    } catch (w) {
      console.error(`Error importing extension ${k.identifier.id}`, w), S.push(k.identifier.id);
    }
    try {
      const k = await t?.readFile(st.joinPath(u, "extensions.json"));
      k && (h = VT(k.value.toString()));
    } catch (k) {
      console.log(k);
    }
    if (await t.writeFile(st.joinPath(u, "extensions.json"), Ar.wrap(new TextEncoder().encode(JSON.stringify([...h, ...b])))), S.length > 0) {
      const k = (S.length === 1 ? `Unable to import extension: ${S[0]}.` : `Unable to import ${S.length} extensions: ${S.join(", ")}.`) + "  Only extensions that are available in the Cursor Marketplace can be imported.";
      a.warn(k);
    }
  } catch (c) {
    console.error(c);
  } finally {
    e.shouldBlockNewPanelsFromPoppingUpIfTimeIsLessThan = Date.now() + 20 * 1e3;
  }
}
var wry = class Sbu extends ln {
  constructor() {
    super({
      id: C0r,
      title: {
        value: Sbu.LABEL,
        original: Sbu.LABEL
      },
      f1: !0
    });
  }
  async run(e, n) {
    const i = e.get(Vr),
      r = e.get(wb),
      s = e.get(ia),
      o = e.get(Y_),
      a = e.get(yi),
      l = e.get(hL),
      c = e.get($D),
      u = e.get(_c),
      d = e.get(Ni),
      h = e.get($r),
      p = e.get(HYs),
      f = e.get(O0),
      g = e.get(sN),
      _ = e.get(p$),
      b = e.get(E$);
    s.setApplicationUserPersistentStorage("haveNotImportedFromVSC", !1), s.setApplicationUserPersistentStorage("cppHasLoadedConfigFromCopilot", !1);
    async function y(w, T) {
      const I = w.appSettingsHome,
        A = js(js(Dc(Dc(I)), "Code"), "User");
      let P, M;
      const N = js(A, "workspaceStorage"),
        O = js(I, "workspaceStorage");
      try {
        const $ = await T.resolve(N, {
          resolveMetadata: !0
        });
        if ($.children) for (const H of $.children) {
          const W = js(O, Ta(H.resource));
          H.isDirectory && (await T.copy(H.resource, W, !1));
        }
      } catch ($) {
        console.error($);
      }
      try {
        const $ = js(A, "globalStorage"),
          H = await p.readStorageData({
            ...f.currentProfile,
            id: xi(),
            isDefault: !1,
            settingsResource: js(A, "settings.json"),
            keybindingsResource: js(A, "keybindings.json"),
            globalStorageHome: $,
            extensionsResource: st.joinPath(w.userHome, ".vscode", "extensions"),
            location: A
          });
        M = QUx(H);
        const W = H.get("history.recentlyOpenedPathsList");
        if (W && W.value) {
          const z = JSON.parse(W.value),
            K = await BNk(z, d);
          g.addRecentlyOpened(K.workspaces);
        }
      } catch ($) {
        console.error($);
      }
      const U = js(A, "settings.json"),
        j = js(A, "keybindings.json");
      if (await T?.exists(U)) {
        const $ = js(I, "settings.json"),
          H = await T?.readFile(U);
        let W = H.value.toString();
        try {
          const z = VT(H.value.toString()),
            K = z["workbench.sideBar.location"];
          K === "left" || K === "right" ? P = K : P = "left";
          const G = Object.keys(z).reduce((Q, X) => {
              if ((X !== "workbench.colorTheme" || typeof z[X] == "string" && z[X].trim() !== "Default Dark+" && z[X].trim() !== "Visual Studio Dark") && X !== "workbench.layoutControl.enabled") {
                if (X === "workbench.activityBar.location" && z[X] === "top") return Q;
                if (X === "remote.SSH.remoteServerListenOnSocket" && z[X] === !0) return Q[X] = !1, Q;
                Q[X] = z[X];
              }
              return Q;
            }, {}),
            Y = (await T?.exists($)) ? VT((await T.readFile($)).value.toString()) : void 0;
          W = JSON.stringify(YUx(G, Y), null, 4);
        } catch (z) {
          console.error(z), console.log("^ Could not parse settings json");
        }
        await T?.writeFile($, Ar.wrap(new TextEncoder().encode(W)));
      }
      if (await T?.exists(j)) {
        const $ = js(I, "keybindings.json");
        await T?.copy(j, $, !0);
      }
      return {
        importedPrimarySidebarLocation: P,
        vscodeDisabledExtensionsRaw: M
      };
    }
    let S, k;
    try {
      const w = await y(r, i);
      S = w.importedPrimarySidebarLocation, k = w.vscodeDisabledExtensionsRaw;
    } catch (w) {
      console.error(w, "Failed to import settings");
    }
    if (n !== !0) try {
      await JUx(i, o, r, a, l, c, u, h, k);
    } catch (w) {
      console.error(w, "Failed to import extensions");
    }
    if (S) {
      const w = S === "left" ? "right" : "left";
      await b.setUnifiedSidebarLocation(w).catch(() => {});
    }
    try {
      _.loadCopilotPlusPlusConfigFromGithubCopilot();
    } catch {}
  }
};
wry.LABEL = "Import VS Code Extensions and Settings";
var ejx = wry;
Ht(ejx);
var Cry = class kbu extends ln {
  constructor() {
    super({
      id: tEd,
      title: {
        value: kbu.LABEL,
        original: kbu.LABEL
      },
      f1: !1
    });
  }
  async run(e) {
    e.get(p$).forceApplyCppConfig();
  }
};
Cry.LABEL = "Cpp After Onboarding";
var tjx = Cry;
Ht(tjx);
var Try = class Mgy extends ln {
  constructor() {
    super({
      id: "cursor.startOnboarding",
      title: {
        value: Mgy.LABEL,
        original: "Start Onboarding"
      },
      category: Zi.Cursor,
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(yi),
      i = e.get(Fqc);
    n.store(k$e, "true", -1, 1);
    const r = tp(n, "isPostOnboardingFirstLanding");
    r.set(!1, void 0), r.dispose(), i.renderPopupBar();
  }
};
Try.LABEL = "Start Onboarding";
var njx = Try;
Ht(njx), E(), ut(), ut(), ut(), ut(), _i(), Hm(), Vo(), W1(), E(), ut(), ut(), ut(), ut();
var ijx = Ct("<div class=onboarding-v2-welcome-header><div class=onboarding-v2-welcome-header-content><span class=onboarding-v2-welcome-title>"),
  rjx = Ct("<div class=onboarding-v2-welcome-decoration>"),
  sjx = Ct("<br>"),
  ojx = Ct("<span class=onboarding-v2-welcome-subtitle>"),
  ajx = Ct("<div class=onboarding-v2-welcome-detail>"),
  ntr = t => (() => {
    var e = ijx(),
      n = e.firstChild,
      i = n.firstChild;
    return je(e, (() => {
      var r = Kr(() => !!t.decoration);
      return () => r() && (() => {
        var s = rjx();
        return je(s, () => t.decoration), s;
      })();
    })(), n), je(i, () => t.title, null), je(i, (() => {
      var r = Kr(() => !!t.subtitle);
      return () => r() && [sjx(), (() => {
        var s = ojx();
        return je(s, () => t.subtitle), s;
      })()];
    })(), null), je(e, (() => {
      var r = Kr(() => !!t.detail);
      return () => r() && (() => {
        var s = ajx();
        return je(s, () => t.detail), s;
      })();
    })(), null), Wn(r => {
      var s = (t.alignment ?? "start") === "center" ? "center" : "flex-start",
        o = (t.alignment ?? "start") === "center" ? "center" : "left";
      return s !== r.e && ((r.e = s) != null ? e.style.setProperty("align-items", s) : e.style.removeProperty("align-items")), o !== r.t && ((r.t = o) != null ? e.style.setProperty("text-align", o) : e.style.removeProperty("text-align")), r;
    }, {
      e: void 0,
      t: void 0
    }), e;
  })();
E(), ut(), ut(), ut(), ut(), ut();