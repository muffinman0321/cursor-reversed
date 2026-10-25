Jfu = Ae([F(1, _n), F(2, Ni), F(3, sr), F(4, _c), F(5, cs), F(6, WI), F(7, yi), F(8, Nl), F(9, yry), F(10, Og), F(11, Wf), F(12, z4e), F(13, $r), F(14, wa), F(15, oc), F(16, ypu), F(17, Ah), F(18, kr), F(19, Pr), F(20, ES), F(21, Q1)], Jfu), Un(), jp(), qgs(), D$(), ume(), jIt();
var egu = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.instantiationService = t, this.contextKeyService = e, this.lifecycleService = n, this.browserScreenshotService = i, this.resourceOwnershipService = r, this.views = new Map(), this.viewDisposables = new Map(), this.visibleViewIds = new Set(), this.focusedViewIds = new Set(), this.headlessViewIds = new Set(), this.headlessContainers = new Map(), this.wasHeadlessViewIds = new Set(), this.headlessResetUrlsByViewId = new Map(), this.lastInteractedAtByViewId = new Map(), this.browserEditorActiveCount = 0, this._onDidChangeActiveView = this._register(new Ze()), this.onDidChangeActiveView = this._onDidChangeActiveView.event, this._onDidCreateView = this._register(new Ze()), this.onDidCreateView = this._onDidCreateView.event, this._onDidDestroyView = this._register(new Ze()), this.onDidDestroyView = this._onDidDestroyView.event, this._onDidChangeLastInteracted = this._register(new Ze()), this.onDidChangeLastInteracted = this._onDidChangeLastInteracted.event, this._onDidRequestFocusUrlBar = this._register(new Ze()), this.onDidRequestFocusUrlBar = this._onDidRequestFocusUrlBar.event, this._onDidChangeHeadlessViews = this._register(new Ze()), this.onDidChangeHeadlessViews = this._onDidChangeHeadlessViews.event, this.lockedViewIds = new Set(), this._onDidChangeLockState = this._register(new Ze()), this.onDidChangeLockState = this._onDidChangeLockState.event, this.recordingTypeByViewId = new Map(), this._onDidChangeRecordingState = this._register(new Ze()), this.onDidChangeRecordingState = this._onDidChangeRecordingState.event, this.browserViewFocusedContext = cEi.bindTo(this.contextKeyService), this.browserEditorActiveContext = irf.bindTo(this.contextKeyService), this._register(this.lifecycleService.onWillShutdown(s => {
      s.join(this.destroyAllViews(), {
        id: "join.browserViews",
        label: "Cleaning up browser views"
      });
    }));
  }
  createView(t) {
    if (this.views.has(t)) return this.views.get(t);
    const e = this.instantiationService.createInstance(Jfu, t);
    this.views.set(t, e), this.lastInteractedAtByViewId.set(t, Date.now());
    const n = new Pt();
    return n.add(e.onDidFocus(() => {
      this.focusedViewIds.add(t), this.updateBrowserViewFocusedContext(), this.setLastInteractedViewId(t);
    })), n.add(e.onDidBlur(() => {
      this.focusedViewIds.delete(t), this.updateBrowserViewFocusedContext();
    })), this.viewDisposables.set(t, n), this._onDidCreateView.fire(t), e;
  }
  getView(t) {
    return this.views.get(t);
  }
  acquireOwnedView(t, e) {
    return gaI(this.resourceOwnershipService, this, t, e);
  }
  async destroyView(t) {
    const e = this.views.get(t);
    if (!e) return;
    this.headlessViewIds.has(t) && this.headlessResetUrlsByViewId.set(t, e.getURL() || void 0), this.visibleViewIds.has(t) && (await e.detachFromContainer(), this.visibleViewIds.delete(t)), this.viewDisposables.get(t)?.dispose(), this.viewDisposables.delete(t), this.focusedViewIds.delete(t), this.updateBrowserViewFocusedContext(), await e.destroyBrowserView(), e.dispose(), this.views.delete(t), this.resourceOwnershipService.setBrowserOwner(t, void 0), this.headlessViewIds.delete(t), this.wasHeadlessViewIds.delete(t), this.lockedViewIds.delete(t), this.recordingTypeByViewId.delete(t), this.lastInteractedAtByViewId.delete(t);
    const n = this.headlessContainers.get(t);
    n && (n.remove(), this.headlessContainers.delete(t)), this.browserScreenshotService.clearScreenshot(t), this.activeViewId === t && (this.activeViewId = void 0, this._onDidChangeActiveView.fire(void 0)), this.lastInteractedViewId === t && (this.lastInteractedViewId = void 0), this._onDidDestroyView.fire(t);
  }
  getAllViewIds() {
    return Array.from(this.views.keys());
  }
  getActiveViewId() {
    return this.activeViewId;
  }
  setActiveViewId(t) {
    this.activeViewId !== t && (this.activeViewId = t, this._onDidChangeActiveView.fire(t));
  }
  getVisibleViewIds() {
    return Array.from(this.visibleViewIds);
  }
  isViewVisible(t) {
    return this.visibleViewIds.has(t);
  }
  async showView(t, e) {
    const n = this.views.get(t);
    n && (await n.attachToContainer(e), this.visibleViewIds.add(t));
  }
  async hideView(t) {
    const e = this.views.get(t);
    e && this.visibleViewIds.has(t) && (await e.detachFromContainer(), this.visibleViewIds.delete(t), this.focusedViewIds.delete(t), this.updateBrowserViewFocusedContext());
  }
  async hideAllViews() {
    for (const t of this.visibleViewIds) {
      const e = this.views.get(t);
      e && (await e.detachFromContainer());
    }
    this.visibleViewIds.clear(), this.focusedViewIds.clear(), this.updateBrowserViewFocusedContext();
  }
  getLastInteractedViewId() {
    return this.lastInteractedViewId ?? this.activeViewId ?? this.views.keys().next().value;
  }
  setLastInteractedViewId(t) {
    this.views.has(t) && (this.lastInteractedAtByViewId.set(t, Date.now()), this.lastInteractedViewId !== t && (this.lastInteractedViewId = t, this._onDidChangeLastInteracted.fire(t)));
  }
  getLastInteractedAt(t) {
    return this.lastInteractedAtByViewId.get(t);
  }
  getTabState(t) {
    return this.views.get(t)?.tabState;
  }
  requestFocusUrlBar(t) {
    this._onDidRequestFocusUrlBar.fire(t);
  }
  setBrowserEditorActive(t) {
    t ? this.browserEditorActiveCount++ : this.browserEditorActiveCount = Math.max(0, this.browserEditorActiveCount - 1), this.browserEditorActiveContext.set(this.browserEditorActiveCount > 0);
  }
  isHeadless(t) {
    return this.headlessViewIds.has(t);
  }
  setHeadless(t, e) {
    const n = e ? !this.headlessViewIds.has(t) : this.headlessViewIds.has(t);
    e ? (this.headlessViewIds.add(t), this.wasHeadlessViewIds.add(t)) : this.headlessViewIds.delete(t), n && this._onDidChangeHeadlessViews.fire();
  }
  getHeadlessViewIds() {
    return Array.from(this.headlessViewIds);
  }
  getHeadlessContainer(t) {
    return this.headlessContainers.get(t);
  }
  setHeadlessContainer(t, e) {
    e ? this.headlessContainers.set(t, e) : this.headlessContainers.delete(t);
  }
  wasHeadless(t) {
    return this.wasHeadlessViewIds.has(t);
  }
  consumeHeadlessViewReset(t) {
    if (!this.headlessResetUrlsByViewId.has(t)) return;
    const e = this.headlessResetUrlsByViewId.get(t);
    return this.headlessResetUrlsByViewId.delete(t), {
      previousUrl: e
    };
  }
  setThumbnailContainer(t, e, n) {
    const i = this.views.get(t);
    i && i.setThumbnailContainer(e, n);
  }
  isLocked(t) {
    return this.lockedViewIds.has(t);
  }
  setLocked(t, e) {
    const n = this.lockedViewIds.has(t);
    e !== n && (e ? this.lockedViewIds.add(t) : this.lockedViewIds.delete(t), this._onDidChangeLockState.fire({
      viewId: t,
      locked: e
    }));
  }
  getRecordingType(t) {
    return this.recordingTypeByViewId.get(t) ?? null;
  }
  setRecordingType(t, e) {
    (this.recordingTypeByViewId.get(t) ?? null) !== e && (e ? this.recordingTypeByViewId.set(t, e) : this.recordingTypeByViewId.delete(t), this._onDidChangeRecordingState.fire({
      viewId: t,
      recordingType: e
    }));
  }
  async destroyAllViews() {
    const t = Array.from(this.views.keys());
    await Promise.all(t.map(e => this.destroyView(e)));
  }
  updateBrowserViewFocusedContext() {
    this.browserViewFocusedContext.set(Hb0(this.focusedViewIds));
  }
  dispose() {
    for (const t of this.viewDisposables.values()) t.dispose();
    this.viewDisposables.clear(), this.focusedViewIds.clear(), this.updateBrowserViewFocusedContext();
    for (const t of this.views.values()) t.dispose();
    this.views.clear(), super.dispose();
  }
};
egu = Ae([F(0, _n), F(1, Dr), F(2, Cp), F(3, ZPi), F(4, FG)], egu), Cn(QS, egu, 1, 1), ds(), fs(), Sn(), za(), Ri(), If(), Lt(), Wm(), ss(), Vi(), A_(), Gs(), D$(), yyl();
var sly = ft.and(_Yt, ft.or(ch, Sm));
us.registerCommand("cursor.browserAutomation.captureWebviewScreenshot", async (t, e, n) => {
  try {
    const i = t.get(wb),
      r = t.get(Vr),
      s = t.get(Ah),
      o = t.get(Fh),
      a = n.format === "jpeg" ? "jpeg" : "png",
      l = a === "jpeg" ? "image/jpeg" : "image/png",
      c = n.wantsDataUrl !== !1,
      u = await s.captureWebviewScreenshot(e, n.bounds, a);
    if (!u) return {
      success: !1,
      error: "Screenshot capture failed - no image data returned from main process"
    };
    if (!c) return {
      success: !0,
      buffer: u,
      mimeType: l
    };
    const d = await o.getEnvironment(),
      h = d ? d.os === Ju.Windows : Hf === Ju.Windows,
      p = st.joinPath(i.tmpDir, "cursor", "screenshots");
    try {
      await r.createFolder(p);
    } catch (k) {
      if (yAe(k) !== sk.FileExists) throw k;
    }
    const f = new Date().toISOString().replace(/[:.]/g, "-"),
      g = n.filename || `page-${f}.${a}`,
      _ = st.joinPath(p, g);
    await r.writeFile(_, u);
    const b = h ? _.fsPath : _.path,
      y = e2(u),
      S = `data:${l};base64,${y}`;
    return {
      success: !0,
      filename: g,
      savedPath: b,
      dataUrl: S,
      mimeType: l
    };
  } catch (i) {
    return {
      success: !1,
      error: i instanceof Error ? i.message : String(i)
    };
  }
});
function oly(t) {
  const e = t.getLastInteractedViewId() ?? t.getActiveViewId() ?? t.getAllViewIds()[0];
  return e ? [e] : [];
}
Ht(class extends ln {
  constructor() {
    super({
      id: "cursor.browserView.debug.crashRenderer",
      title: xt(5271, "Developer: Crash Browser Webview Renderer"),
      category: Zi.Developer,
      f1: !0,
      precondition: sly
    });
  }
  async run(e) {
    const n = e.get(QS),
      i = e.get($r),
      r = oly(n);
    if (r.length === 0) {
      i.warn("No browser view available to crash. Open a browser tab first.");
      return;
    }
    const s = [];
    for (const l of r) {
      const c = n.getView(l);
      if (!c) {
        s.push({
          viewId: l,
          success: !1,
          error: "Manager missing"
        });
        continue;
      }
      const u = await c.forcefullyCrashRenderer();
      s.push({
        viewId: l,
        ...u
      });
    }
    const o = s.filter(l => l.success),
      a = s.filter(l => !l.success);
    o.length > 0 && i.info(`Crashed browser view(s): ${o.map(l => `${l.viewId} via ${l.method ?? "unknown"}`).join(", ")}. Store entries were kept \u2014 try browser_tabs / browser_navigate / browser_snapshot next.`), a.length > 0 && i.warn(`Failed to crash: ${a.map(l => `${l.viewId} (${l.error ?? "unknown"})`).join(", ")}`);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "cursor.browserView.debug.orphanView",
      title: xt(5272, "Developer: Orphan Browser View Entry"),
      category: Zi.Developer,
      f1: !0,
      precondition: sly
    });
  }
  async run(e) {
    const n = e.get(QS),
      i = e.get($r),
      r = oly(n);
    if (r.length === 0) {
      i.warn("No browser view available to orphan. Open a browser tab first.");
      return;
    }
    const s = [];
    for (const l of r) {
      const c = n.getView(l);
      if (!c) {
        s.push({
          viewId: l,
          success: !1,
          error: "Manager missing"
        });
        continue;
      }
      try {
        await c.destroyBrowserView(), s.push({
          viewId: l,
          success: !0
        });
      } catch (u) {
        s.push({
          viewId: l,
          success: !1,
          error: u instanceof Error ? u.message : String(u)
        });
      }
    }
    const o = s.filter(l => l.success).map(l => l.viewId);
    o.length > 0 && i.info(`Orphaned view entry(ies): ${o.join(", ")}. Still listed in store, webview is gone.`);
    const a = s.filter(l => !l.success);
    a.length > 0 && i.warn(`Failed to orphan: ${a.map(l => `${l.viewId} (${l.error ?? "unknown"})`).join(", ")}`);
  }
}), E(), Ve(), Un(), kt(), Xi(), sa(), Rs(), sTe(), D$();
var aly = gl("browserSignOutCleanupService"),
  tgu = class extends at {
    constructor(t, e, n, i, r) {
      super(), this.browserSessionDataMainService = e, this.browserAutomationService = n, this.browserViewStore = i, this.logService = r;
      let s = t.isAuthenticated();
      const o = a => {
        const l = s && !a;
        s = a, l && gXx({
          browserSessionDataMainService: this.browserSessionDataMainService,
          browserAutomationService: this.browserAutomationService,
          browserViewStore: this.browserViewStore,
          logService: this.logService
        });
      };
      t.addLoginChangedListener(o), this._register({
        dispose: () => t.removeLoginChangedListener(o)
      });
    }
  };
tgu = Ae([F(0, ts), F(1, ypu), F(2, z4e), F(3, QS), F(4, Ni)], tgu), Cn(aly, tgu, 0, 1);
var Vtr = class {
  constructor(t) {}
};
Vtr.ID = "workbench.contrib.browserSignOutCleanup", Vtr = Ae([F(0, aly)], Vtr), Wo(Vtr.ID, Vtr, Ho.BlockRestore), E(), Ns(), Ve(), Eo(), sa(), Ss(), Nd(), zIt();
var $Xx = 300 * 1e3,
  ngu = class extends at {
    constructor(t, e) {
      super(), this.analyticsService = t, this.editorGroupsService = e, this.startTracking();
    }
    startTracking() {
      Ym(this.intervalHandle) || (this.recordBrowserVisibility(), this.intervalHandle = Ut.setInterval(() => {
        this.recordBrowserVisibility();
      }, $Xx));
    }
    recordBrowserVisibility() {
      const t = this.countBrowserTabs();
      this.analyticsService.trackEvent("browser_visibility", {
        numTabs: t
      });
    }
    countBrowserTabs() {
      const t = this.editorGroupsService.getGroups(0),
        e = new Set();
      let n = 0;
      for (const i of t) for (const r of i.editors) r?.typeId === AS.TypeID && !e.has(r) && (e.add(r), n++);
      return n;
    }
    dispose() {
      Ym(this.intervalHandle) && (Ut.clearInterval(this.intervalHandle), this.intervalHandle = void 0), super.dispose();
    }
  };
ngu = Ae([F(0, Zr), F(1, wa)], ngu), Wo("composer.browserTabsTelemetry", ngu, Ho.Eventually), E(), Gl(), Sn(), ds(), kc(), wr();
var HXx = ".code-workspace";
function lly(t) {
  if (t) {
    if (Kl(t)) return Yu(st.revive(t.uri).fsPath);
    if (Eh(t)) return Yu(st.revive(t.configPath).fsPath, HXx);
  }
}
us.registerCommand("deeplink.routeToWorkspaceName", async (t, e, n) => {
  const i = t.get(Ah),
    r = t.get(oc),
    s = e.trim();
  if (!s) return !1;
  const o = s.toLowerCase();
  try {
    const a = await i.getWindows({
        includeAuxiliaryWindows: !1
      }),
      l = a.find(f => lly(f.workspace) === s),
      c = a.find(f => lly(f.workspace)?.toLowerCase() === o),
      u = l ?? c;
    if (!u) return !1;
    await i.focusWindow({
      targetWindowId: u.id,
      force: !0
    });
    const d = st.parse(n),
      h = d.query ? `${d.query}&windowId=${u.id}` : `windowId=${u.id}`,
      p = d.with({
        query: h
      });
    return await r.open(p, {
      allowTunneling: !0
    }), !0;
  } catch {
    return !1;
  }
}), E(), Ve(), lqs(), wu(), er(), sa(), bd(), n6l();
var WXx = 300 * 1e3,
  Ktr = class extends at {
    constructor(t, e, n) {
      super(), this.pathInspectionService = t, this.storageService = e, this.hostService = n, this.lastScanAtMs = 0, this.scanInFlight = !1, this.scanIfStale(), this._register(this.hostService.onDidChangeFocus(i => {
        i && this.scanIfStale();
      }));
    }
    async scanIfStale() {
      const t = Date.now();
      if (!(this.scanInFlight || t - this.lastScanAtMs < WXx)) {
        this.scanInFlight = !0;
        try {
          const e = await this.detectInstalled();
          if (this.lastScanAtMs = Date.now(), this._store.isDisposed) return;
          Lh(this.storageService, aLi) !== e && gg(this.storageService, aLi, e);
        } finally {
          this.scanInFlight = !1;
        }
      }
    }
    async detectInstalled() {
      return (await Promise.all(r3g.map(async e => {
        try {
          return await this.pathInspectionService.checkApplicationExists(e);
        } catch {
          return !1;
        }
      }))).some(e => e);
    }
  };
Ktr.ID = "workbench.contrib.grokBotInstallation", Ktr = Ae([F(0, tqi), F(1, yi), F(2, Ec)], Ktr), Wo(Ktr.ID, Ktr, Ho.Eventually), E(), M_(), ds(), _d(), fs(), kt(), Gs(), er(), y_v(), bs(), e_v(), RLn(), Wct();
function GXx(t) {
  return "kind" in t ? t : {
    pngBytes: t[0],
    width: t[1],
    height: t[2]
  };
}
function cly(t) {
  switch (t) {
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
      return t;
  }
}
var Oro = {
  attach: "Couldn't add the PNG to the chat",
  copy: "Couldn't copy the PNG",
  save: "Couldn't save the PNG"
};
async function qXx(t, e, n) {
  if (!n.enabled) return;
  const i = (await n.loadRequestParser())(t);
  if (i === void 0) {
    n.showError(Oro[e]);
    return;
  }
  if (i.preparation.kind === "error") {
    n.showError(cly(i.preparation.code));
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
    n.showError(Oro[e]);
    return;
  }
  if ("kind" in r) {
    n.showError(cly(r.code));
    return;
  }
  switch (e) {
    case "attach":
      try {
        await n.attachImage(r.pngBytes.buffer, i.suggestedBaseName);
      } catch {
        n.showError(Oro.attach);
      }
      return;
    case "copy":
      try {
        await n.copyImage(r.pngBytes.buffer);
      } catch {
        n.showError(Oro.copy);
      }
      return;
    case "save":
      await n.saveImage(r.pngBytes.buffer, i.suggestedBaseName);
      return;
    default:
      return e;
  }
}
function igu(t) {
  us.registerCommand(YYl[t], async (e, n) => {
    const i = e.get(Wf),
      r = e.get(Pr),
      s = e.get(Zy),
      o = e.get(Vr),
      a = e.get(_n),
      l = e.get($r),
      c = e.get(yi),
      u = e.get(XF).getChannel(b_v);
    return qXx(n, t, {
      attachImage: (d, h) => oRt({
        kind: "image",
        image: {
          bytes: d,
          mediaType: "image/png",
          name: `${h}.png`
        }
      }, a),
      capture: async d => GXx(await u.call("capture", d)),
      copyImage: d => i.writeImage(d),
      enabled: r.checkFeatureGate(KYl, {
        disableExposureLog: !0
      }),
      loadRequestParser: () => Promise.resolve().then(() => (E_v(), QYl)).then(d => d.parseVisualizationPngSaveCommandRequest),
      saveImage: (d, h) => VMg({
        bytes: d,
        mediaType: "image/png",
        suggestedBaseName: h
      }, {
        fileDialogService: s,
        fileService: o,
        notificationService: l,
        storageService: c
      }),
      showError: d => l.error(d)
    });
  });
}
igu("attach"), igu("save"), igu("copy"), E(), sa(), E(), Ef(), za(), yy(), Ve(), Yi(), Rr(), Sn(), _d(), fs(), Gs(), kc(), EPe(), Lt(), XFe(), hb(), sVe();
var zXx = "local-agent-prompt-quality",
  VXx = "/upload",
  KXx = "cursor-agent-prompt-quality",
  rgu = 20 * 1024 * 1024,
  YXx = 256,
  XXx = 2e3,
  QXx = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iu,
  Ytr = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this.environmentService = e, this.fileService = n, this.dialogService = i, this.notificationService = r, this.openerService = s, this.agentClientService = o, this._register(t.registerHandler(this));
    }
    async handleURL(t, e) {
      if (t.authority !== zXx || t.path !== VXx) return !1;
      const n = new URLSearchParams(t.query),
        i = n.get("generationUUID") ?? "",
        r = n.get("nonce") ?? "";
      if (!sgu(i) || !sgu(r)) return this.notificationService.error(D(12219, null)), !0;
      try {
        const s = t.scheme === "cursor-dev" && n.get("uploadMode") === "automatic" && e?.trusted === !0 ? "automaticDev" : "manual";
        await this.uploadSnapshot(i, r, s);
      } catch (s) {
        this.notificationService.error(D(12220, null, s instanceof Error ? s.message : String(s)));
      }
      return !0;
    }
    async uploadSnapshot(t, e, n) {
      const i = `${t}.${e}.json`,
        r = js(this.environmentService.tmpDir, KXx, i),
        s = await this.fileService.resolve(r, {
          resolveMetadata: !0
        });
      if (!s.isFile || s.isSymbolicLink) throw new Error("The completed run snapshot is not a regular file");
      if (s.size > rgu) throw new Error("The completed run snapshot exceeds the 20 MB upload limit");
      const o = (await this.fileService.readFile(r, {
        length: rgu + 1
      })).value.toString();
      if (new TextEncoder().encode(o).byteLength > rgu) throw new Error("The completed run snapshot exceeds the 20 MB upload limit");
      const a = ZXx(o);
      if (a.generationUUID !== t || a.capabilityNonce !== e) throw new Error("The completed run snapshot does not match the upload link");
      const {
        capabilityNonce: l,
        payloadDigest: c,
        ...u
      } = a;
      if ((await d9t(JSON.stringify(u))) !== a.payloadDigest) throw new Error("The completed run snapshot changed after it was created");
      if (n === "manual") {
        const {
          confirmed: f
        } = await this.dialogService.confirm({
          type: "warning",
          message: D(12221, null),
          detail: D(12222, null),
          primaryButton: D(12223, null)
        });
        if (!f) return;
      }
      const h = new atl({
          schemaVersion: a.schemaVersion,
          generationUuid: a.generationUUID,
          conversationId: a.conversationId,
          payloadDigest: a.payloadDigest,
          terminalStatus: uly(a.terminalStatus),
          createdAt: a.createdAt,
          invocations: a.invocations.map(eQx)
        }),
        p = await this.agentClientService.uploadLocalAgentRunToPromptQuality(Yp().withName("localAgent.uploadRunToPromptQuality"), h);
      if (!sgu(p.requestId) || p.primaryInvocationId.trim() === "") throw new Error("The server returned invalid Prompt Quality identifiers");
      if (n === "manual") {
        const f = new URLSearchParams({
            requestId: p.requestId,
            invocationId: p.primaryInvocationId
          }),
          g = st.from({
            scheme: Mt.https,
            authority: "anytool.corp.anysphere.co",
            path: "/prompt-quality",
            query: f.toString()
          });
        await this.openerService.open(g, {
          openExternal: !0
        });
      }
    }
  };
Ytr.ID = "workbench.contrib.localAgentPromptQualityUrlHandler", Ytr = Ae([F(0, Tbe), F(1, Mke), F(2, Vr), F(3, ud), F(4, $r), F(5, oc), F(6, K4e)], Ytr);
function ZXx(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    throw new Error("The completed run snapshot is not valid JSON");
  }
  if (!ply(e)) throw new Error("The completed run snapshot has an invalid shape");
  const n = e.invocations;
  if (!Array.isArray(n) || n.length === 0 || n.length > YXx) throw new Error("The completed run snapshot has an invalid invocation count");
  if (!n.every(JXx)) throw new Error("The completed run snapshot contains an invalid invocation");
  if (typeof e.schemaVersion != "number" || typeof e.generationUUID != "string" || typeof e.conversationId != "string" || !dly(e.terminalStatus) || typeof e.createdAt != "string" || typeof e.capabilityNonce != "string" || typeof e.payloadDigest != "string") throw new Error("The completed run snapshot has invalid metadata");
  return {
    schemaVersion: e.schemaVersion,
    generationUUID: e.generationUUID,
    conversationId: e.conversationId,
    terminalStatus: e.terminalStatus,
    createdAt: e.createdAt,
    invocations: n,
    capabilityNonce: e.capabilityNonce,
    payloadDigest: e.payloadDigest
  };
}
function JXx(t) {
  return ply(t) ? typeof t.invocationId == "string" && t.invocationId.trim() !== "" && typeof t.attemptRequestId == "string" && Number.isInteger(t.attempt) && typeof t.startedAt == "string" && typeof t.completedAt == "string" && typeof t.modelId == "string" && typeof t.providerName == "string" && dly(t.status) && hly(t.messagesBase64) && hly(t.responseMessagesBase64) && Array.isArray(t.tools) && Fro(t.promptTokens) && Fro(t.completionTokens) && Fro(t.totalTokens) && (t.tokenLimit === void 0 || Fro(t.tokenLimit)) && (t.errorMessage === void 0 || typeof t.errorMessage == "string") : !1;
}
function eQx(t) {
  return new otl({
    invocationId: t.invocationId,
    attemptRequestId: t.attemptRequestId,
    attempt: t.attempt,
    startedAt: t.startedAt,
    completedAt: t.completedAt,
    modelId: t.modelId,
    providerName: t.providerName,
    status: uly(t.status),
    messages: t.messagesBase64.map(e => P3(e).buffer),
    responseMessages: t.responseMessagesBase64.map(e => P3(e).buffer),
    toolsJson: JSON.stringify(t.tools),
    promptTokens: BigInt(t.promptTokens),
    completionTokens: BigInt(t.completionTokens),
    totalTokens: BigInt(t.totalTokens),
    tokenLimit: t.tokenLimit === void 0 ? void 0 : BigInt(t.tokenLimit),
    errorMessage: t.errorMessage
  });
}
function uly(t) {
  switch (t) {
    case "success":
      return _xn.SUCCESS;
    case "errored":
      return _xn.ERRORED;
    case "aborted":
      return _xn.ABORTED;
  }
}
function dly(t) {
  return t === "success" || t === "errored" || t === "aborted";
}
function hly(t) {
  return Array.isArray(t) && t.length <= XXx && t.every(e => typeof e == "string");
}
function Fro(t) {
  return typeof t == "number" && Number.isFinite(t) && t >= 0;
}
function ply(t) {
  return t !== null && typeof t == "object" && !Array.isArray(t);
}
function sgu(t) {
  return QXx.test(t);
}
Wo(Ytr.ID, Ytr, Ho.BlockRestore), E(), Ve(), Zw(), sa(), ybe(), E(), _a(), Ve(), ybe();
var tQx = "agent_host_modules",
  nQx = ["module_commit", "module_built"];
function iQx(t) {
  const e = t.filter(i => !i.hostLost).map(i => J3o(i.serving.identity)),
    n = {};
  for (const i of nQx) {
    const r = e.map(s => s[i]);
    r.length === 0 || r.some(s => s === void 0) || (n[i] = r.every(s => s === r[0]) ? r[0] : VJa);
  }
  return n;
}
var rQx = class extends at {
    constructor(t, e, n, i) {
      super(), this._windowId = t, this._modules = e, this._tracingService = n, this._scope = new slI(i, tQx), this._update(), this._register(this._modules.onDidChange(() => this._update())), this._register(On(() => {
        this._scope.write(void 0, void 0), this._updateCrashTags(void 0);
      }));
    }
    _update() {
      const t = this._modules.states,
        e = this._modules.metricTags();
      this._scope.write(e === void 0 ? void 0 : {
        ...e,
        ...iQx(t)
      }, t.length === 0 ? void 0 : {
        workspaces: t.length,
        modules_json: JSON.stringify(t.map(n => ({
          ...Eqc(n.serving),
          host_lost: n.hostLost
        })))
      }), this._updateCrashTags(e);
    }
    _updateCrashTags(t) {
      const e = t === void 0 ? void 0 : JSON.stringify(t);
      e !== this._crashTags && (this._crashTags = e, t === void 0 ? this._tracingService.unregisterRendererTagsForCrashReporting(this._windowId, xmn) : this._tracingService.registerRendererTagsForCrashReporting(this._windowId, t));
    }
  },
  Xtr = class extends at {
    constructor(t, e, n) {
      super(), this._register(new rQx(e.window.id, t, n, Zge()));
    }
  };
Xtr.ID = "workbench.contrib.agentHostModuleWindowTelemetry", Xtr = Ae([F(0, STt), F(1, wb), F(2, O1e)], Xtr), Wo(Xtr.ID, Xtr, Ho.WindowEventually, {
  skipIdleQueue: !0
}), ba(), mp(), Cn(yry, Dpu, 1), Cn(rJi, Npu, 1), Cn(Sry, Lpu, 1), Cn(iHc, new qp(wYE, [[]], !0));
function sQx(t) {
  t.windowInWindow !== void 0 && (w$e.parentWindowId = t.windowInWindow, w$e.parentWindowDimensions = t.windowInWindowParentDimensions), pF(t.remoteAuthority) && (Sfn.isBcIdWindow = !0), performance.mark("glass/willChooseMain");
  const e = new z9x(t);
  return performance.mark("glass/didChooseMain"), e.open();
}
export { sQx as main };