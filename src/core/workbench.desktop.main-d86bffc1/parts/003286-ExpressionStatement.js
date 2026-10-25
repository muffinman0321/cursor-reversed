p4a = re([C(1, wt), C(2, Gn), C(3, Wn), C(4, Ko), C(5, nr), C(6, kC), C(7, _n), C(8, Yr), C(9, nGm), C(10, Jo), C(11, Fu), C(12, CTt), C(13, pi), C(14, ys), C(15, zs), C(16, t5a), C(17, yd), C(18, ei), C(19, zr), C(20, gb), C(21, Cm)], p4a), Mn(), Nd(), Bcr(), v2e(), zUn(), ulr();
var m4a = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.instantiationService = e, this.contextKeyService = t, this.lifecycleService = n, this.browserScreenshotService = i, this.resourceOwnershipService = r, this.views = new Map(), this.viewDisposables = new Map(), this.visibleViewIds = new Set(), this.focusedViewIds = new Set(), this.headlessViewIds = new Set(), this.headlessContainers = new Map(), this.wasHeadlessViewIds = new Set(), this.headlessResetUrlsByViewId = new Map(), this.lastInteractedAtByViewId = new Map(), this.browserEditorActiveCount = 0, this._onDidChangeActiveView = this._register(new be()), this.onDidChangeActiveView = this._onDidChangeActiveView.event, this._onDidCreateView = this._register(new be()), this.onDidCreateView = this._onDidCreateView.event, this._onDidDestroyView = this._register(new be()), this.onDidDestroyView = this._onDidDestroyView.event, this._onDidChangeLastInteracted = this._register(new be()), this.onDidChangeLastInteracted = this._onDidChangeLastInteracted.event, this._onDidRequestFocusUrlBar = this._register(new be()), this.onDidRequestFocusUrlBar = this._onDidRequestFocusUrlBar.event, this._onDidChangeHeadlessViews = this._register(new be()), this.onDidChangeHeadlessViews = this._onDidChangeHeadlessViews.event, this.lockedViewIds = new Set(), this._onDidChangeLockState = this._register(new be()), this.onDidChangeLockState = this._onDidChangeLockState.event, this.recordingTypeByViewId = new Map(), this._onDidChangeRecordingState = this._register(new be()), this.onDidChangeRecordingState = this._onDidChangeRecordingState.event, this.browserViewFocusedContext = VXi.bindTo(this.contextKeyService), this.browserEditorActiveContext = hdh.bindTo(this.contextKeyService), this._register(this.lifecycleService.onWillShutdown(s => {
      s.join(this.destroyAllViews(), {
        id: "join.browserViews",
        label: "Cleaning up browser views"
      });
    }));
  }
  createView(e) {
    if (this.views.has(e)) return this.views.get(e);
    const t = this.instantiationService.createInstance(p4a, e);
    this.views.set(e, t), this.lastInteractedAtByViewId.set(e, Date.now());
    const n = new We();
    return n.add(t.onDidFocus(() => {
      this.focusedViewIds.add(e), this.updateBrowserViewFocusedContext(), this.setLastInteractedViewId(e);
    })), n.add(t.onDidBlur(() => {
      this.focusedViewIds.delete(e), this.updateBrowserViewFocusedContext();
    })), this.viewDisposables.set(e, n), this._onDidCreateView.fire(e), t;
  }
  getView(e) {
    return this.views.get(e);
  }
  acquireOwnedView(e, t) {
    return $HS(this.resourceOwnershipService, this, e, t);
  }
  async destroyView(e) {
    const t = this.views.get(e);
    if (!t) return;
    this.headlessViewIds.has(e) && this.headlessResetUrlsByViewId.set(e, t.getURL() || void 0), this.visibleViewIds.has(e) && (await t.detachFromContainer(), this.visibleViewIds.delete(e)), this.viewDisposables.get(e)?.dispose(), this.viewDisposables.delete(e), this.focusedViewIds.delete(e), this.updateBrowserViewFocusedContext(), await t.destroyBrowserView(), t.dispose(), this.views.delete(e), this.resourceOwnershipService.setBrowserOwner(e, void 0), this.headlessViewIds.delete(e), this.wasHeadlessViewIds.delete(e), this.lockedViewIds.delete(e), this.recordingTypeByViewId.delete(e), this.lastInteractedAtByViewId.delete(e);
    const n = this.headlessContainers.get(e);
    n && (n.remove(), this.headlessContainers.delete(e)), this.browserScreenshotService.clearScreenshot(e), this.activeViewId === e && (this.activeViewId = void 0, this._onDidChangeActiveView.fire(void 0)), this.lastInteractedViewId === e && (this.lastInteractedViewId = void 0), this._onDidDestroyView.fire(e);
  }
  getAllViewIds() {
    return Array.from(this.views.keys());
  }
  getActiveViewId() {
    return this.activeViewId;
  }
  setActiveViewId(e) {
    this.activeViewId !== e && (this.activeViewId = e, this._onDidChangeActiveView.fire(e));
  }
  getVisibleViewIds() {
    return Array.from(this.visibleViewIds);
  }
  isViewVisible(e) {
    return this.visibleViewIds.has(e);
  }
  async showView(e, t) {
    const n = this.views.get(e);
    n && (await n.attachToContainer(t), this.visibleViewIds.add(e));
  }
  async hideView(e) {
    const t = this.views.get(e);
    t && this.visibleViewIds.has(e) && (await t.detachFromContainer(), this.visibleViewIds.delete(e), this.focusedViewIds.delete(e), this.updateBrowserViewFocusedContext());
  }
  async hideAllViews() {
    for (const e of this.visibleViewIds) {
      const t = this.views.get(e);
      t && (await t.detachFromContainer());
    }
    this.visibleViewIds.clear(), this.focusedViewIds.clear(), this.updateBrowserViewFocusedContext();
  }
  getLastInteractedViewId() {
    return this.lastInteractedViewId ?? this.activeViewId ?? this.views.keys().next().value;
  }
  setLastInteractedViewId(e) {
    this.views.has(e) && (this.lastInteractedAtByViewId.set(e, Date.now()), this.lastInteractedViewId !== e && (this.lastInteractedViewId = e, this._onDidChangeLastInteracted.fire(e)));
  }
  getLastInteractedAt(e) {
    return this.lastInteractedAtByViewId.get(e);
  }
  getTabState(e) {
    return this.views.get(e)?.tabState;
  }
  requestFocusUrlBar(e) {
    this._onDidRequestFocusUrlBar.fire(e);
  }
  setBrowserEditorActive(e) {
    e ? this.browserEditorActiveCount++ : this.browserEditorActiveCount = Math.max(0, this.browserEditorActiveCount - 1), this.browserEditorActiveContext.set(this.browserEditorActiveCount > 0);
  }
  isHeadless(e) {
    return this.headlessViewIds.has(e);
  }
  setHeadless(e, t) {
    const n = t ? !this.headlessViewIds.has(e) : this.headlessViewIds.has(e);
    t ? (this.headlessViewIds.add(e), this.wasHeadlessViewIds.add(e)) : this.headlessViewIds.delete(e), n && this._onDidChangeHeadlessViews.fire();
  }
  getHeadlessViewIds() {
    return Array.from(this.headlessViewIds);
  }
  getHeadlessContainer(e) {
    return this.headlessContainers.get(e);
  }
  setHeadlessContainer(e, t) {
    t ? this.headlessContainers.set(e, t) : this.headlessContainers.delete(e);
  }
  wasHeadless(e) {
    return this.wasHeadlessViewIds.has(e);
  }
  consumeHeadlessViewReset(e) {
    if (!this.headlessResetUrlsByViewId.has(e)) return;
    const t = this.headlessResetUrlsByViewId.get(e);
    return this.headlessResetUrlsByViewId.delete(e), {
      previousUrl: t
    };
  }
  setThumbnailContainer(e, t, n) {
    const i = this.views.get(e);
    i && i.setThumbnailContainer(t, n);
  }
  isLocked(e) {
    return this.lockedViewIds.has(e);
  }
  setLocked(e, t) {
    const n = this.lockedViewIds.has(e);
    t !== n && (t ? this.lockedViewIds.add(e) : this.lockedViewIds.delete(e), this._onDidChangeLockState.fire({
      viewId: e,
      locked: t
    }));
  }
  getRecordingType(e) {
    return this.recordingTypeByViewId.get(e) ?? null;
  }
  setRecordingType(e, t) {
    (this.recordingTypeByViewId.get(e) ?? null) !== t && (t ? this.recordingTypeByViewId.set(e, t) : this.recordingTypeByViewId.delete(e), this._onDidChangeRecordingState.fire({
      viewId: e,
      recordingType: t
    }));
  }
  async destroyAllViews() {
    const e = Array.from(this.views.keys());
    await Promise.all(e.map(t => this.destroyView(t)));
  }
  updateBrowserViewFocusedContext() {
    this.browserViewFocusedContext.set(oH_(this.focusedViewIds));
  }
  dispose() {
    for (const e of this.viewDisposables.values()) e.dispose();
    this.viewDisposables.clear(), this.focusedViewIds.clear(), this.updateBrowserViewFocusedContext();
    for (const e of this.views.values()) e.dispose();
    this.views.clear(), super.dispose();
  }
};
m4a = re([C(0, wt), C(1, Tn), C(2, Ed), C(3, NUn), C(4, y2e)], m4a), un(f0, m4a, 1, 1), wi(), Wi(), Qt(), Fo(), qn(), Mp(), ut(), Uu(), ni(), dn(), sf(), tr(), v2e(), bNo();
var jzm = he.and(wTt, he.or(wg, sy));
xi.registerCommand("cursor.browserAutomation.captureWebviewScreenshot", async (e, t, n) => {
  try {
    const i = e.get(yv),
      r = e.get(Mi),
      s = e.get(yd),
      o = e.get(Jd),
      a = n.format === "jpeg" ? "jpeg" : "png",
      c = a === "jpeg" ? "image/jpeg" : "image/png",
      l = n.wantsDataUrl !== !1,
      u = await s.captureWebviewScreenshot(t, n.bounds, a);
    if (!u) return {
      success: !1,
      error: "Screenshot capture failed - no image data returned from main process"
    };
    if (!l) return {
      success: !0,
      buffer: u,
      mimeType: c
    };
    const h = await o.getEnvironment(),
      p = h ? h.os === Wl.Windows : dp === Wl.Windows,
      g = Ae.joinPath(i.tmpDir, "cursor", "screenshots");
    try {
      await r.createFolder(g);
    } catch (x) {
      if (xYe(x) !== xb.FileExists) throw x;
    }
    const f = new Date().toISOString().replace(/[:.]/g, "-"),
      v = n.filename || `page-${f}.${a}`,
      b = Ae.joinPath(g, v);
    await r.writeFile(b, u);
    const y = p ? b.fsPath : b.path,
      w = vx(u),
      E = `data:${c};base64,${w}`;
    return {
      success: !0,
      filename: v,
      savedPath: y,
      dataUrl: E,
      mimeType: c
    };
  } catch (i) {
    return {
      success: !1,
      error: i instanceof Error ? i.message : String(i)
    };
  }
});
function Vzm(e) {
  const t = e.getLastInteractedViewId() ?? e.getActiveViewId() ?? e.getAllViewIds()[0];
  return t ? [t] : [];
}
Ye(class extends vt {
  constructor() {
    super({
      id: "cursor.browserView.debug.crashRenderer",
      title: De(5271, "Developer: Crash Browser Webview Renderer"),
      category: Kn.Developer,
      f1: !0,
      precondition: jzm
    });
  }
  async run(t) {
    const n = t.get(f0),
      i = t.get(pi),
      r = Vzm(n);
    if (r.length === 0) {
      i.warn("No browser view available to crash. Open a browser tab first.");
      return;
    }
    const s = [];
    for (const c of r) {
      const l = n.getView(c);
      if (!l) {
        s.push({
          viewId: c,
          success: !1,
          error: "Manager missing"
        });
        continue;
      }
      const u = await l.forcefullyCrashRenderer();
      s.push({
        viewId: c,
        ...u
      });
    }
    const o = s.filter(c => c.success),
      a = s.filter(c => !c.success);
    o.length > 0 && i.info(`Crashed browser view(s): ${o.map(c => `${c.viewId} via ${c.method ?? "unknown"}`).join(", ")}. Store entries were kept \u2014 try browser_tabs / browser_navigate / browser_snapshot next.`), a.length > 0 && i.warn(`Failed to crash: ${a.map(c => `${c.viewId} (${c.error ?? "unknown"})`).join(", ")}`);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "cursor.browserView.debug.orphanView",
      title: De(5272, "Developer: Orphan Browser View Entry"),
      category: Kn.Developer,
      f1: !0,
      precondition: jzm
    });
  }
  async run(t) {
    const n = t.get(f0),
      i = t.get(pi),
      r = Vzm(n);
    if (r.length === 0) {
      i.warn("No browser view available to orphan. Open a browser tab first.");
      return;
    }
    const s = [];
    for (const c of r) {
      const l = n.getView(c);
      if (!l) {
        s.push({
          viewId: c,
          success: !1,
          error: "Manager missing"
        });
        continue;
      }
      try {
        await l.destroyBrowserView(), s.push({
          viewId: c,
          success: !0
        });
      } catch (u) {
        s.push({
          viewId: c,
          success: !1,
          error: u instanceof Error ? u.message : String(u)
        });
      }
    }
    const o = s.filter(c => c.success).map(c => c.viewId);
    o.length > 0 && i.info(`Orphaned view entry(ies): ${o.join(", ")}. Still listed in store, webview is gone.`);
    const a = s.filter(c => !c.success);
    a.length > 0 && i.warn(`Failed to orphan: ${a.map(c => `${c.viewId} (${c.error ?? "unknown"})`).join(", ")}`);
  }
}), I(), we(), Mn(), nt(), Xn(), ms(), wo(), FKt(), v2e();
var qzm = Zu("browserSignOutCleanupService"),
  g4a = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.browserSessionDataMainService = t, this.browserAutomationService = n, this.browserViewStore = i, this.logService = r;
      let s = e.isAuthenticated();
      const o = a => {
        const c = s && !a;
        s = a, c && Igw({
          browserSessionDataMainService: this.browserSessionDataMainService,
          browserAutomationService: this.browserAutomationService,
          browserViewStore: this.browserViewStore,
          logService: this.logService
        });
      };
      e.addLoginChangedListener(o), this._register({
        dispose: () => e.removeLoginChangedListener(o)
      });
    }
  };
g4a = re([C(0, Xs), C(1, t5a), C(2, CTt), C(3, f0), C(4, Gn)], g4a), un(qzm, g4a, 0, 1);
var Ani = class {
  constructor(e) {}
};
Ani.ID = "workbench.contrib.browserSignOutCleanup", Ani = re([C(0, qzm)], Ani), ls(Ani.ID, Ani, ds.BlockRestore), I(), ro(), we(), Ir(), ms(), ea(), Gc(), Frt();
var Qgw = 300 * 1e3,
  f4a = class extends Ee {
    constructor(e, t) {
      super(), this.analyticsService = e, this.editorGroupsService = t, this.startTracking();
    }
    startTracking() {
      Pl(this.intervalHandle) || (this.recordBrowserVisibility(), this.intervalHandle = rn.setInterval(() => {
        this.recordBrowserVisibility();
      }, Qgw));
    }
    recordBrowserVisibility() {
      const e = this.countBrowserTabs();
      this.analyticsService.trackEvent("browser_visibility", {
        numTabs: e
      });
    }
    countBrowserTabs() {
      const e = this.editorGroupsService.getGroups(0),
        t = new Set();
      let n = 0;
      for (const i of e) for (const r of i.editors) r?.typeId === bb.TypeID && !t.has(r) && (t.add(r), n++);
      return n;
    }
    dispose() {
      Pl(this.intervalHandle) && (rn.clearInterval(this.intervalHandle), this.intervalHandle = void 0), super.dispose();
    }
  };
f4a = re([C(0, Yo), C(1, ys)], f4a), ls("composer.browserTabsTelemetry", f4a, ds.Eventually), I(), ga(), Qt(), wi(), lo(), di();
var Jgw = ".code-workspace";
function zzm(e) {
  if (e) {
    if (hp(e)) return du(Ae.revive(e.uri).fsPath);
    if (mk(e)) return du(Ae.revive(e.configPath).fsPath, Jgw);
  }
}
xi.registerCommand("deeplink.routeToWorkspaceName", async (e, t, n) => {
  const i = e.get(yd),
    r = e.get(zs),
    s = t.trim();
  if (!s) return !1;
  const o = s.toLowerCase();
  try {
    const a = await i.getWindows({
        includeAuxiliaryWindows: !1
      }),
      c = a.find(f => zzm(f.workspace) === s),
      l = a.find(f => zzm(f.workspace)?.toLowerCase() === o),
      u = c ?? l;
    if (!u) return !1;
    await i.focusWindow({
      targetWindowId: u.id,
      force: !0
    });
    const h = Ae.parse(n),
      p = h.query ? `${h.query}&windowId=${u.id}` : `windowId=${u.id}`,
      g = h.with({
        query: p
      });
    return await r.open(g, {
      allowTunneling: !0
    }), !0;
  } catch {
    return !1;
  }
}), I(), we(), sd(), Vn(), ms(), Ul();
var efw = 300 * 1e3,
  Rni = class extends Ee {
    constructor(e, t, n) {
      super(), this.pathInspectionService = e, this.storageService = t, this.hostService = n, this.lastScanAtMs = 0, this.scanInFlight = !1, this.scanIfStale(), this._register(this.hostService.onDidChangeFocus(i => {
        i && this.scanIfStale();
      }));
    }
    async scanIfStale() {
      const e = Date.now();
      if (!(this.scanInFlight || e - this.lastScanAtMs < efw)) {
        this.scanInFlight = !0;
        try {
          const t = await this.detectInstalled();
          if (this.lastScanAtMs = Date.now(), this._store.isDisposed) return;
          ph(this.storageService, dsa) !== t && Lv(this.storageService, dsa, t);
        } finally {
          this.scanInFlight = !1;
        }
      }
    }
    async detectInstalled() {
      return (await Promise.all(jBy.map(async t => {
        try {
          return await this.pathInspectionService.checkApplicationExists(t);
        } catch {
          return !1;
        }
      }))).some(t => t);
    }
  };
Rni.ID = "workbench.contrib.grokBotInstallation", Rni = re([C(0, IBa), C(1, _n), C(2, ec)], Rni), ls(Rni.ID, Rni, ds.Eventually), I(), Lp(), wi(), jc(), Wi(), nt(), tr(), Vn(), uyp(), Ks();
function tfw(e) {
  return "kind" in e ? e : {
    pngBytes: e[0],
    width: e[1],
    height: e[2]
  };
}
function Kzm(e) {
  switch (e) {
    case "too-large":
    case "invalid-input":
      return "This visualization is too large to export";
    case "unsupported-content":
      return "This visualization contains content that can't be exported yet";
    case "busy":
    case "timeout":
    case "capture-failed":
      return "Couldn't capture this visualization";
    case "prepare-failed":
      return "Couldn't prepare this visualization for export";
    default:
      return e;
  }
}
var VDr = {
  attach: "Couldn't add the PNG to the chat",
  copy: "Couldn't copy the PNG",
  save: "Couldn't save the PNG"
};
async function nfw(e, t, n) {
  if (!n.enabled) return;
  const i = (await n.loadRequestParser())(e);
  if (i === void 0) {
    n.showError(VDr[t]);
    return;
  }
  if (i.preparation.kind === "error") {
    n.showError(Kzm(i.preparation.code));
    return;
  }
  let r;
  try {
    r = await n.capture({
      html: i.preparation.html,
      width: i.preparation.width,
      height: i.preparation.height,
      backgroundRgb: i.preparation.backgroundRgb
    });
  } catch {
    n.showError(VDr[t]);
    return;
  }
  if ("kind" in r) {
    n.showError(Kzm(r.code));
    return;
  }
  switch (t) {
    case "attach":
      try {
        await n.attachImage(r.pngBytes.buffer, i.suggestedBaseName);
      } catch {
        n.showError(VDr.attach);
      }
      return;
    case "copy":
      try {
        await n.copyImage(r.pngBytes.buffer);
      } catch {
        n.showError(VDr.copy);
      }
      return;
    case "save":
      await n.saveImage(r.pngBytes.buffer, i.suggestedBaseName);
      return;
    default:
      return t;
  }
}
function v4a(e) {
  xi.registerCommand(Jhm[e], async (t, n) => {
    const i = t.get(Fu),
      r = t.get(zr),
      s = t.get(Uf),
      o = t.get(Mi),
      a = t.get(wt),
      c = t.get(pi),
      l = t.get(_n),
      u = t.get(YN).getChannel(lyp);
    return nfw(n, e, {
      attachImage: (h, p) => mat({
        kind: "image",
        image: {
          bytes: h,
          mediaType: "image/png",
          name: `${p}.png`
        }
      }, a),
      capture: async h => tfw(await u.call("capture", h)),
      copyImage: h => i.writeImage(h),
      enabled: r.checkFeatureGate(Qhm, {
        disableExposureLog: !0
      }),
      loadRequestParser: () => Promise.resolve().then(() => (fyp(), RHo)).then(h => h.parseVisualizationPngSaveCommandRequest),
      saveImage: (h, p) => AYp({
        bytes: h,
        mediaType: "image/png",
        suggestedBaseName: p
      }, {
        fileDialogService: s,
        fileService: o,
        notificationService: c,
        storageService: l
      }),
      showError: h => c.error(h)
    });
  });
}
v4a("attach"), v4a("save"), v4a("copy"), I(), ms(), I(), Np(), Fo(), t_(), we(), hi(), Ui(), Qt(), jc(), Wi(), tr(), lo(), Obe(), ut(), _7e(), tf(), srt();
var ifw = "local-agent-prompt-quality",
  rfw = "/upload",
  sfw = "cursor-agent-prompt-quality",
  _4a = 20 * 1024 * 1024,
  ofw = 256,
  afw = 2e3,
  cfw = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iu,
  Mni = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this.environmentService = t, this.fileService = n, this.dialogService = i, this.notificationService = r, this.openerService = s, this.agentClientService = o, this._register(e.registerHandler(this));
    }
    async handleURL(e, t) {
      if (e.authority !== ifw || e.path !== rfw) return !1;
      const n = new URLSearchParams(e.query),
        i = n.get("generationUUID") ?? "",
        r = n.get("nonce") ?? "";
      if (!b4a(i) || !b4a(r)) return this.notificationService.error(k(12219, null)), !0;
      try {
        const s = e.scheme === "cursor-dev" && n.get("uploadMode") === "automatic" && t?.trusted === !0 ? "automaticDev" : "manual";
        await this.uploadSnapshot(i, r, s);
      } catch (s) {
        this.notificationService.error(k(12220, null, s instanceof Error ? s.message : String(s)));
      }
      return !0;
    }
    async uploadSnapshot(e, t, n) {
      const i = `${e}.${t}.json`,
        r = Zr(this.environmentService.tmpDir, sfw, i),
        s = await this.fileService.resolve(r, {
          resolveMetadata: !0
        });
      if (!s.isFile || s.isSymbolicLink) throw new Error("The completed run snapshot is not a regular file");
      if (s.size > _4a) throw new Error("The completed run snapshot exceeds the 20 MB upload limit");
      const o = (await this.fileService.readFile(r, {
        length: _4a + 1
      })).value.toString();
      if (new TextEncoder().encode(o).byteLength > _4a) throw new Error("The completed run snapshot exceeds the 20 MB upload limit");
      const a = lfw(o);
      if (a.generationUUID !== e || a.capabilityNonce !== t) throw new Error("The completed run snapshot does not match the upload link");
      const {
        capabilityNonce: c,
        payloadDigest: l,
        ...u
      } = a;
      if ((await fgt(JSON.stringify(u))) !== a.payloadDigest) throw new Error("The completed run snapshot changed after it was created");
      if (n === "manual") {
        const {
          confirmed: f
        } = await this.dialogService.confirm({
          type: "warning",
          message: k(12221, null),
          detail: k(12222, null),
          primaryButton: k(12223, null)
        });
        if (!f) return;
      }
      const p = new Ebo({
          schemaVersion: a.schemaVersion,
          generationUuid: a.generationUUID,
          conversationId: a.conversationId,
          payloadDigest: a.payloadDigest,
          terminalStatus: Yzm(a.terminalStatus),
          createdAt: a.createdAt,
          invocations: a.invocations.map(dfw)
        }),
        g = await this.agentClientService.uploadLocalAgentRunToPromptQuality(Vh().withName("localAgent.uploadRunToPromptQuality"), p);
      if (!b4a(g.requestId) || g.primaryInvocationId.trim() === "") throw new Error("The server returned invalid Prompt Quality identifiers");
      if (n === "manual") {
        const f = new URLSearchParams({
            requestId: g.requestId,
            invocationId: g.primaryInvocationId
          }),
          v = Ae.from({
            scheme: ft.https,
            authority: "anytool.corp.anysphere.co",
            path: "/prompt-quality",
            query: f.toString()
          });
        await this.openerService.open(v, {
          openExternal: !0
        });
      }
    }
  };
Mni.ID = "workbench.contrib.localAgentPromptQualityUrlHandler", Mni = re([C(0, Hoe), C(1, cse), C(2, Mi), C(3, Mc), C(4, pi), C(5, zs), C(6, k$e)], Mni);
function lfw(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    throw new Error("The completed run snapshot is not valid JSON");
  }
  if (!Qzm(t)) throw new Error("The completed run snapshot has an invalid shape");
  const n = t.invocations;
  if (!Array.isArray(n) || n.length === 0 || n.length > ofw) throw new Error("The completed run snapshot has an invalid invocation count");
  if (!n.every(ufw)) throw new Error("The completed run snapshot contains an invalid invocation");
  if (typeof t.schemaVersion != "number" || typeof t.generationUUID != "string" || typeof t.conversationId != "string" || !Xzm(t.terminalStatus) || typeof t.createdAt != "string" || typeof t.capabilityNonce != "string" || typeof t.payloadDigest != "string") throw new Error("The completed run snapshot has invalid metadata");
  return {
    schemaVersion: t.schemaVersion,
    generationUUID: t.generationUUID,
    conversationId: t.conversationId,
    terminalStatus: t.terminalStatus,
    createdAt: t.createdAt,
    invocations: n,
    capabilityNonce: t.capabilityNonce,
    payloadDigest: t.payloadDigest
  };
}
function ufw(e) {
  return Qzm(e) ? typeof e.invocationId == "string" && e.invocationId.trim() !== "" && typeof e.attemptRequestId == "string" && Number.isInteger(e.attempt) && typeof e.startedAt == "string" && typeof e.completedAt == "string" && typeof e.modelId == "string" && typeof e.providerName == "string" && Xzm(e.status) && Zzm(e.messagesBase64) && Zzm(e.responseMessagesBase64) && Array.isArray(e.tools) && qDr(e.promptTokens) && qDr(e.completionTokens) && qDr(e.totalTokens) && (e.tokenLimit === void 0 || qDr(e.tokenLimit)) && (e.errorMessage === void 0 || typeof e.errorMessage == "string") : !1;
}
function dfw(e) {
  return new Tbo({
    invocationId: e.invocationId,
    attemptRequestId: e.attemptRequestId,
    attempt: e.attempt,
    startedAt: e.startedAt,
    completedAt: e.completedAt,
    modelId: e.modelId,
    providerName: e.providerName,
    status: Yzm(e.status),
    messages: e.messagesBase64.map(t => iN(t).buffer),
    responseMessages: e.responseMessagesBase64.map(t => iN(t).buffer),
    toolsJson: JSON.stringify(e.tools),
    promptTokens: BigInt(e.promptTokens),
    completionTokens: BigInt(e.completionTokens),
    totalTokens: BigInt(e.totalTokens),
    tokenLimit: e.tokenLimit === void 0 ? void 0 : BigInt(e.tokenLimit),
    errorMessage: e.errorMessage
  });
}
function Yzm(e) {
  switch (e) {
    case "success":
      return IVt.SUCCESS;
    case "errored":
      return IVt.ERRORED;
    case "aborted":
      return IVt.ABORTED;
  }
}
function Xzm(e) {
  return e === "success" || e === "errored" || e === "aborted";
}
function Zzm(e) {
  return Array.isArray(e) && e.length <= afw && e.every(t => typeof t == "string");
}
function qDr(e) {
  return typeof e == "number" && Number.isFinite(e) && e >= 0;
}
function Qzm(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function b4a(e) {
  return cfw.test(e);
}
ls(Mni.ID, Mni, ds.BlockRestore), I(), we(), Lk(), ms(), Ohe(), I(), Sc(), we(), Ohe();
var hfw = "agent_host_modules",
  pfw = ["module_commit", "module_built"];
function mfw(e) {
  const t = e.filter(i => !i.hostLost).map(i => xms(i.serving.identity)),
    n = {};
  for (const i of pfw) {
    const r = t.map(s => s[i]);
    r.length === 0 || r.some(s => s === void 0) || (n[i] = r.every(s => s === r[0]) ? r[0] : p_o);
  }
  return n;
}
var gfw = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._windowId = e, this._modules = t, this._tracingService = n, this._scope = new RWS(i, hfw), this._update(), this._register(this._modules.onDidChange(() => this._update())), this._register(en(() => {
        this._scope.write(void 0, void 0), this._updateCrashTags(void 0);
      }));
    }
    _update() {
      const e = this._modules.states,
        t = this._modules.metricTags();
      this._scope.write(t === void 0 ? void 0 : {
        ...t,
        ...mfw(e)
      }, e.length === 0 ? void 0 : {
        workspaces: e.length,
        modules_json: JSON.stringify(e.map(n => ({
          ...a_a(n.serving),
          host_lost: n.hostLost
        })))
      }), this._updateCrashTags(t);
    }
    _updateCrashTags(e) {
      const t = e === void 0 ? void 0 : JSON.stringify(e);
      t !== this._crashTags && (this._crashTags = t, e === void 0 ? this._tracingService.unregisterRendererTagsForCrashReporting(this._windowId, H9t) : this._tracingService.registerRendererTagsForCrashReporting(this._windowId, e));
    }
  },
  Dni = class extends Ee {
    constructor(e, t, n) {
      super(), this._register(new gfw(t.window.id, e, n, Dre()));
    }
  };
Dni.ID = "workbench.contrib.agentHostModuleWindowTelemetry", Dni = re([C(0, mnt), C(1, yv), C(2, Vae)], Dni), ls(Dni.ID, Dni, ds.WindowEventually, {
  skipIdleQueue: !0
}), xo(), A_(), un(nGm, m5a, 1), un(g5a, f5a, 1), un(sGm, v5a, 1), un(R0r, new uc(w3S, [[]], !0));
function ffw(e) {
  return e.windowInWindow !== void 0 && (aMe.parentWindowId = e.windowInWindow, aMe.parentWindowDimensions = e.windowInWindowParentDimensions), aG(e.remoteAuthority) && (bgt.isBcIdWindow = !0), performance.mark("glass/willChooseMain"), new mZk(e).open();
}
export { ffw as main };