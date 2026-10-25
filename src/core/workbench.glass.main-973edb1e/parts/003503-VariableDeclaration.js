var kKi = class extends at {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(), this.openerService = t, this.composerDataService = e, this.agentLayoutService = n, this.workspaceContextService = i, this.pathService = r, this.fileService = s, this.cursorCredsService = o, this.notificationService = a, this.logService = l, this._register(XRb({
      logService: this.logService,
      notificationService: this.notificationService,
      openerService: this.openerService,
      openTarget: (c, u) => haI(c, {
        agentLayoutService: this.agentLayoutService,
        composerDataService: this.composerDataService,
        cursorCredsService: this.cursorCredsService,
        fileService: this.fileService,
        logService: this.logService,
        notificationService: this.notificationService,
        openerService: this.openerService,
        pathService: this.pathService,
        workspaceContextService: this.workspaceContextService
      })
    }));
  }
};
kKi.ID = "workbench.contrib.agentLinkOpener", kKi = Ae([F(0, oc), F(1, no), F(2, E$), F(3, kr), F(4, yd), F(5, Vr), F(6, Fv), F(7, $r), F(8, Ni)], kKi);
var dqc = class extends at {
  constructor(t, e, n, i) {
    super(), this.openerService = t, this.commandService = e, this.notificationService = n, this.logService = i, this._register(XRb({
      logService: this.logService,
      notificationService: this.notificationService,
      openerService: this.openerService,
      openTarget: (r, s) => paI(r, {
        commandService: this.commandService,
        logService: this.logService,
        notificationService: this.notificationService
      }, s)
    }));
  }
};
dqc = Ae([F(0, oc), F(1, sr), F(2, $r), F(3, Ni)], dqc), E(), zo(), Ve(), Xi(), kc(), bs(), STe(), Mle();
var gjn = class extends at {
  constructor(t, e, n, i) {
    super(), this.canvasService = e, this.experimentService = n, this.logService = i, this._register(t.registerOpener({
      open: (r, s) => this._open(r, s)
    }));
  }
  async _open(t, e) {
    if (e?.openExternal === !0) return !1;
    const n = Mes(typeof t == "string" ? t : t.toString(!0));
    if (n === void 0) return !1;
    const i = JPn(n);
    if (i === void 0) return !1;
    try {
      if (!this.experimentService.checkFeatureGate(CMe, {
        disableExposureLog: !1
      })) return !1;
    } catch {
      return !1;
    }
    try {
      return await this.canvasService.openCloudCanvas(i);
    } catch (r) {
      return this.logService.warn("[CloudCanvasLinkOpener] Failed to open cloud canvas in-app; deferring to the default opener chain", r), !1;
    }
  }
};
gjn.ID = "workbench.contrib.cloudCanvasLinkOpener", gjn = Ae([F(0, oc), F(1, a5), F(2, Pr), F(3, Ni)], gjn), sTe(), E(), TVf(), jIt(), ds(), kt(), $o(), dB(), Nd(), D$(), qgs(), zIt(), ED(), Ns(), qn(), Xi(), rp(), ao(), Ss(), uMi(), gv(), ume(), IVf(), E();
function vjn(t, e) {
  return t ? t === e : !0;
}
function hqc(t, e, n) {
  return t.filter(i => vjn(e(i), n));
}
function maI(t) {
  return t.requestedViewId ? vjn(t.getBrowserOwner(t.requestedViewId), t.requestingOwnerAgentId) ? t.requestedViewId : void 0 : hqc(t.candidateViewIds, t.getBrowserOwner, t.requestingOwnerAgentId)[0];
}
function faI(t) {
  const e = hqc(t.viewIds, t.getBrowserOwner, t.requestingOwnerAgentId),
    n = t.activeViewId && vjn(t.getBrowserOwner(t.activeViewId), t.requestingOwnerAgentId) ? t.activeViewId : void 0,
    i = t.lastInteractedViewId && vjn(t.getBrowserOwner(t.lastInteractedViewId), t.requestingOwnerAgentId) ? t.lastInteractedViewId : void 0,
    r = hqc(t.headlessViewIds, t.getBrowserOwner, t.requestingOwnerAgentId);
  return {
    tabs: e,
    activeTab: n,
    lastInteractedTab: i,
    headlessTabs: r
  };
}
function gaI(t, e, n, i) {
  const r = t.getBrowserOwner(n);
  if (r !== void 0 && r !== i) return;
  const s = r === void 0 && i !== void 0;
  s && t.setBrowserOwner(n, i);
  const o = e.getView(n);
  return {
    manager: o ?? e.createView(n),
    created: o === void 0,
    releaseClaim: () => {
      s && t.getBrowserOwner(n) === i && t.setBrowserOwner(n, void 0);
    }
  };
}
E();
var vaI = 6;
function _aI(t) {
  const e = t.maxLiveHeadlessBrowserViews ?? vaI,
    n = t.headlessBrowserIds.filter(s => s !== t.aboutToUseBrowserId),
    i = n.length - (e - 1);
  if (i <= 0) return [];
  const r = n.filter(t.isEvictable).sort((s, o) => (t.getLastInteractedAt(s) ?? 0) - (t.getLastInteractedAt(o) ?? 0));
  return r.slice(0, Math.min(i, r.length));
}
function Zpt(t, e) {
  return {
    browserViewStore: t.get(QS),
    ownerAgentId: typeof e == "object" ? e.ownerAgentId : void 0,
    isHeadless: typeof e == "boolean" ? e : e?.headless
  };
}
function pqc(t, e) {
  return {
    browserViewStore: t.get(QS),
    ownerAgentId: e.ownerAgentId,
    isHeadless: e.headless
  };
}
function _jn(t, e, n) {
  const i = t.get(FG);
  return vjn(i.getBrowserOwner(e), n);
}
function A8e(t, e, n) {
  const i = t.get(QS),
    r = t.get(FG),
    s = [],
    o = i.getLastInteractedViewId();
  o && s.push(o);
  const a = i.getActiveViewId();
  return a && s.push(a), s.push(...i.getAllViewIds()), maI({
    requestedViewId: e,
    candidateViewIds: s,
    getBrowserOwner: l => r.getBrowserOwner(l),
    requestingOwnerAgentId: n
  });
}
var baI = 3e4,
  yaI = 2e3,
  QRb = 1920,
  ZRb = 1080,
  JRb = 1;
function CQe(t, e = baI) {
  return new Promise(n => {
    const i = setTimeout(() => {
        r.dispose(), n(!1);
      }, e),
      r = t.onDidFinishLoad(() => {
        clearTimeout(i), r.dispose(), n(!0);
      });
  });
}
async function e2b(t, e, n = yaI) {
  const i = Date.now() + n;
  for (; Date.now() < i;) {
    const r = t.getView(e);
    if (r?.hasWebviewElement()) return r;
    await new Promise(s => setTimeout(s, 25));
  }
}
function mqc(t) {
  const e = Array.from(Ut.document.querySelectorAll('[data-component="root"]')).find(i => i.getClientRects().length > 0);
  if (e) return e;
  const n = t.getContainer(Ut);
  return n.getClientRects().length > 0 ? n : Ut.document.body;
}
function fqc() {
  return `position:fixed;right:-${QRb - JRb}px;bottom:-${ZRb - JRb}px;width:${QRb}px;height:${ZRb}px;pointer-events:none;overflow:hidden;z-index:-9999;`;
}
function SaI(t, e, n) {
  const i = A8e(t, e, n);
  if (!i) throw new Error("No browser view available");
  return i;
}
async function kaI(t, e, n, i) {
  const r = _aI({
    headlessBrowserIds: t.getHeadlessViewIds(),
    aboutToUseBrowserId: i,
    isEvictable: s => !t.isLocked(s) && t.getView(s)?.getTabState()?.isLoading !== !0,
    getLastInteractedAt: s => t.getLastInteractedAt(s)
  });
  r.length > 0 && n.increment({
    stat: "browser.headless_view.evicted_for_cap",
    value: r.length
  });
  for (const s of r) e.info(`[browserView] Destroying LRU headless view over cap: ${s}`), await t.destroyView(s);
}
async function vXs(t, e, n) {
  if (n && e.isHeadless) {
    const s = await vqc(t, n, e.ownerAgentId);
    return e.browserViewStore.setLastInteractedViewId(s.viewId), await s.manager.wakeForToolAccess(), s;
  }
  const i = A8e(t, n, e.ownerAgentId);
  if (!i) return;
  const r = e.browserViewStore.getView(i);
  if (r) return e.browserViewStore.setLastInteractedViewId(i), await i2b(t, r, i), await r.wakeForToolAccess(), {
    manager: r,
    viewId: i
  };
}
async function K3t(t, e, n) {
  const i = await vXs(t, e, n);
  if (!i) throw new Error(n ? "Browser view not found" : "No browser view available");
  return i;
}
function t2b(t, e) {
  if (e) try {
    t.get(Zr).trackEvent("browser.editor.opened", {
      trackingId: e,
      opener: cTl(e)
    });
  } catch {}
}
function n2b(t, e, n, i) {
  EVf(e, n, {
    headless: i
  }) && t.get(sMn).showUrlOpenToast(e);
}
var gqc = new Map();
function waI(t) {
  const e = t ? ` The previous page was: ${t}` : "";
  return `data:text/plain,${encodeURIComponent(`This hidden browser tab was reset (closed, or reclaimed to free resources). Page state was lost; cookies and logins persist.${e} Navigate to a URL to continue.`)}`;
}
async function vqc(t, e, n) {
  const i = t.get(QS),
    r = t.get(WI),
    s = t.get(Ni),
    o = t.get(Mh),
    a = t.get(FG),
    l = gqc.get(e);
  if (l !== void 0) {
    const d = await l;
    if (!vjn(a.getBrowserOwner(e), n)) throw new Error("Browser view not found");
    return {
      manager: d,
      viewId: e
    };
  }
  const c = i.getView(e);
  if (c) {
    if (!_jn(t, e, n)) throw new Error("Browser view not found");
    return await wKi(i, r, s, c, e), {
      manager: c,
      viewId: e
    };
  }
  s.trace(`[getOrCreateHeadlessView] Creating new headless view: ${e}`);
  const u = (async () => {
    const d = i.consumeHeadlessViewReset(e);
    await kaI(i, s, o, e);
    const h = i.createView(e);
    await h.createBrowserView();
    const p = Ut.document.createElement("div");
    return p.style.cssText = fqc(), mqc(r).appendChild(p), h.setPaneVisible(!0), await h.attachToContainer(p), h.forceContainerVisible(), h.setContainerZIndex(-9999), h.navigate(d ? waI(d.previousUrl) : "about:blank"), i.setHeadless(e, !0), r2b(i, e, p), a.setBrowserOwner(e, n), h;
  })().finally(() => gqc.delete(e));
  return gqc.set(e, u), {
    manager: await u,
    viewId: e
  };
}
async function i2b(t, e, n) {
  const i = t.get(QS),
    r = t.get(WI),
    s = t.get(Ni);
  await wKi(i, r, s, e, n);
}
async function CaI(t, e, n = 500) {
  const i = Date.now() + n;
  for (; Date.now() < i;) {
    if (!t.getHeadlessContainer(e) && t.getView(e)?.hasWebviewElement()) return !0;
    await new Promise(s => setTimeout(s, 25));
  }
  const r = t.getView(e);
  return !t.getHeadlessContainer(e) && !!r?.hasWebviewElement();
}
function r2b(t, e, n) {
  const i = t.getHeadlessContainer(e);
  i && i !== n && i.remove(), t.setHeadlessContainer(e, n);
}
async function wKi(t, e, n, i, r) {
  let s = !1;
  if (!i.hasWebviewElement()) {
    n.trace(`[ensureWebviewAttached] Attaching hidden container for unfocused/zombie view: ${r}`);
    const l = Ut.document.createElement("div");
    l.style.cssText = fqc(), mqc(e).appendChild(l);
    try {
      await i.attachToContainer(l), i.forceContainerVisible(), i.setContainerZIndex(-9999), r2b(t, r, l), s = !0;
    } catch (c) {
      throw l.remove(), c;
    }
  }
  const o = await i.ensureLiveGuestWebview();
  if (o.healed && n.warn(`[ensureWebviewAttached] Healed detached browser guest for view ${r} (${o.reason ?? "unknown"})`), !i.hasWebviewElement()) throw new Error("No browser view available");
  if ((s || o.healed) && !t.isHeadless(r) && !!t.getHeadlessContainer(r)) {
    i.setPaneVisible(!1), i.setPaneVisible(!0);
    const l = await CaI(t, r);
    i.setContainerZIndex(0), l ? n.info(`[ensureWebviewAttached] Reclaimed browser guest into visible editor for view ${r}`) : n.trace(`[ensureWebviewAttached] No visible editor reclaimed view ${r}; tools remain on hidden container`);
  }
}
async function TaI(t) {
  let e = t.browserViewStore.getView(t.browserId);
  e || (e = t.browserViewStore.createView(t.browserId), await e.createBrowserView()), await wKi(t.browserViewStore, t.layoutService, t.logService, e, t.browserId), t.url && (e.navigate(t.url), await CQe(e)), t.browserViewStore.setLastInteractedViewId(t.browserId);
}
us.registerCommand("cursor.browserView.executeJavaScript", async (t, e, n, i) => {
  const {
    manager: r
  } = await K3t(t, Zpt(t, i), n);
  return await r.executeJavaScript(e);
}), us.registerCommand("cursor.browserView.executeJavaScriptInIsolatedWorld", async (t, e, n, i) => {
  const {
    manager: r
  } = await K3t(t, Zpt(t, i), n);
  return await r.executeJavaScriptInIsolatedWorld(e);
}), us.registerCommand("cursor.browserView.navigate", async (t, e, n, i) => {
  const r = Zpt(t, i),
    {
      browserViewStore: s,
      ownerAgentId: o
    } = r;
  if (n2b(t, e, i?.trackingId, r.isHeadless), n && r.isHeadless) {
    const {
      manager: u
    } = await vqc(t, n, o);
    s.setLastInteractedViewId(n), u.navigate(e), await CQe(u);
    return;
  }
  const a = SaI(t, n, o);
  if (s.setLastInteractedViewId(a), t.get(cs).isGlass) {
    const u = i?.preserveFocus === !0,
      d = t.get(WI),
      h = t.get(Ni);
    if (u) {
      const g = s.getView(a);
      if (!g) throw new Error("Browser view not found");
      await wKi(s, d, h, g, a), g.navigate(e), await CQe(g);
      return;
    }
    await t.get(sr).executeCommand("glass.activateBrowserTab", {
      browserId: a
    });
    let f = await e2b(s, a);
    if (!f) {
      if (f = s.getView(a) ?? void 0, !f) throw new Error("Browser view not found");
      await wKi(s, d, h, f, a);
    }
    f.setContainerZIndex(0), f.setPaneVisible(!0), f.navigate(e), await CQe(f);
    return;
  }
  const c = s.getView(a);
  if (!c) throw new Error("Browser view not found");
  await i2b(t, c, a), c.navigate(e), await CQe(c);
}), us.registerCommand("cursor.browserView.goBack", async (t, e, n) => {
  const {
    manager: i
  } = await K3t(t, Zpt(t, n), e);
  return i.goBack();
}), us.registerCommand("cursor.browserView.goForward", async (t, e, n) => {
  const {
    manager: i
  } = await K3t(t, Zpt(t, n), e);
  return i.goForward();
}), us.registerCommand("cursor.browserView.reload", async (t, e, n) => {
  const {
    manager: i
  } = await K3t(t, Zpt(t, n), e);
  return i.reloadIgnoringCache(), await CQe(i), !0;
}), us.registerCommand("cursor.browserView.getURL", async (t, e, n) => {
  const {
    manager: i
  } = await K3t(t, Zpt(t, n), e);
  return i.getURL();
}), us.registerCommand("cursor.browserView.getTitle", async (t, e, n) => {
  const {
    manager: i
  } = await K3t(t, Zpt(t, n), e);
  return i.tabState.get()?.pageTitle ?? "";
}), us.registerCommand("cursor.browserView.resize", async (t, e) => {
  const n = Number(e.width),
    i = Number(e.height);
  if (isNaN(n) || isNaN(i)) return {
    success: !1,
    error: "Invalid width or height"
  };
  const r = await vXs(t, pqc(t, e), e.viewId);
  if (!r) return {
    success: !1,
    error: "No browser view available"
  };
  const s = `
			(function() {
				document.documentElement.style.maxWidth = '${n}px';
				document.documentElement.style.maxHeight = '${i}px';
				document.documentElement.style.overflow = 'auto';
				return { width: ${n}, height: ${i} };
			})();
		`;
  return await r.manager.executeJavaScript(s), {
    success: !0
  };
}), us.registerCommand("cursor.browserView.takeScreenshot", async (t, e) => {
  try {
    const n = t.get(sr),
      i = await vXs(t, pqc(t, e), e.viewId);
    if (!i) return {
      success: !1,
      error: "No browser view available"
    };
    const r = await i.manager.getWebContentsId();
    if (r === void 0) return {
      success: !1,
      error: "Could not get webContentsId for browser view"
    };
    const s = e.ref || e.element,
      o = !e.fullPage && s,
      a = e.fullPage ? "fullPage" : o ? "element" : "viewport";
    let l;
    if (o && s) {
      const d = await i.manager.executeJavaScript(`
					(function() {
						const el = document.querySelector(${JSON.stringify(s)});
						if (!el) return null;
						const rect = el.getBoundingClientRect();
						return {
							x: Math.round(rect.x),
							y: Math.round(rect.y),
							width: Math.round(rect.width),
							height: Math.round(rect.height)
						};
					})();
				`);
      if (d && typeof d == "object") {
        const h = d;
        typeof h.x == "number" && typeof h.y == "number" && typeof h.width == "number" && typeof h.height == "number" && h.width > 0 && h.height > 0 && (l = h);
      }
    }
    const c = {
      screenshotType: a,
      bounds: l,
      filename: e.filename,
      format: e.type || "png"
    };
    return await n.executeCommand("cursor.browserAutomation.captureWebviewScreenshot", r, c);
  } catch (n) {
    return {
      success: !1,
      error: n instanceof Error ? n.message : String(n)
    };
  }
}), us.registerCommand("cursor.browserView.getConsoleLogs", async (t, e, n) => {
  const i = t.get(QS),
    r = A8e(t, e, n?.ownerAgentId);
  if (!r) return [];
  i.setLastInteractedViewId(r);
  const s = i.getView(r);
  return s ? s.getConsoleLogs() : [];
}), us.registerCommand("cursor.browserView.getNetworkRequests", async (t, e, n) => {
  const i = t.get(QS),
    r = A8e(t, e, n?.ownerAgentId);
  if (!r) return [];
  i.setLastInteractedViewId(r);
  const s = i.getView(r);
  return s ? s.getNetworkRequests() : [];
}), us.registerCommand("browserView.blur", async (t, e, n) => {
  const i = t.get(QS),
    r = A8e(t, e, n?.ownerAgentId);
  if (!r) return;
  const s = i.getView(r);
  s && s.blur();
}), us.registerCommand("cursor.browserView.listTabs", async (t, e) => {
  const n = t.get(QS),
    i = t.get(FG),
    r = e?.ownerAgentId;
  return faI({
    viewIds: n.getAllViewIds(),
    activeViewId: n.getActiveViewId(),
    lastInteractedViewId: n.getLastInteractedViewId(),
    headlessViewIds: n.getHeadlessViewIds(),
    getBrowserOwner: s => i.getBrowserOwner(s),
    requestingOwnerAgentId: r
  });
}), us.registerCommand("cursor.browserView.selectTab", async (t, e, n) => {
  const i = t.get(QS),
    r = t.get(cs),
    s = A8e(t, e, n?.ownerAgentId);
  if (!s) return {
    success: !1,
    error: "Browser tab not found"
  };
  if (r.isGlass) return n?.preserveFocus === !0 ? i.getView(s) ? (i.setLastInteractedViewId(s), {
    success: !0
  }) : {
    success: !1,
    error: "Browser tab not found"
  } : (await t.get(sr).executeCommand("glass.activateBrowserTab", {
    browserId: s
  }), i.setActiveViewId(s), i.setLastInteractedViewId(s), {
    success: !0
  });
  const o = t.get(wa);
  for (const a of o.groups) for (const l of a.editors) if (l instanceof AS && l.browserId === s) return i.setActiveViewId(s), i.setLastInteractedViewId(s), await a.openEditor(l, {
    pinned: !0
  }), {
    success: !0
  };
  return {
    success: !1,
    error: "Browser tab not found"
  };
}), us.registerCommand("cursor.browserView.newTab", async (t, e, n) => {
  const i = t.get(QS),
    r = t.get(Jp),
    s = t.get(FG),
    o = t.get(cs),
    a = typeof e == "string" ? e : void 0,
    l = n?.preserveFocus ?? !1,
    c = n?.agentId ?? r.getActiveAgentId(),
    u = r.getActiveAgentId();
  n2b(t, a, n?.trackingId);
  const d = Zlt();
  if (s.setBrowserOwner(d, c), o.isGlass) {
    const _ = t.get(sr),
      b = t.get(WI),
      y = t.get(Ni),
      S = !a && !l,
      k = l || c !== void 0 && c !== u,
      w = k && l ? !1 : void 0;
    if (t2b(t, n?.trackingId), await _.executeCommand("glass.openBrowserTab", {
      url: a,
      preserveFocus: l,
      inactive: k,
      focusOmnibar: k ? !1 : S,
      browserId: d,
      agentId: c,
      agentControlled: !0,
      reveal: w
    }), k) return await TaI({
      browserViewStore: i,
      layoutService: b,
      logService: y,
      browserId: d,
      url: a
    }), {
      success: !0,
      browserId: d
    };
    const T = await e2b(i, d);
    if (!T) throw new Error(`[cursor.browserView.newTab] Timed out waiting for glass browser view: ${d}`);
    let I = !1;
    return a && !T.getURL() && (T.navigate(a), I = !0), i.setLastInteractedViewId(d), I ? await CQe(T) : a && T.getTabState()?.isLoading && (await CQe(T)), {
      success: !0,
      browserId: d
    };
  }
  const h = t.get(mr),
    f = t.get(_n).createInstance(AS, d, a, void 0),
    g = n?.position === "side" ? _2 : hB;
  if (t2b(t, n?.trackingId), await h.openEditor(f, {
    pinned: !0,
    preserveFocus: l
  }, g), i.setLastInteractedViewId(d), a) {
    const _ = i.getView(d);
    _ && (await CQe(_));
  }
  return {
    success: !0,
    browserId: d
  };
}), us.registerCommand("cursor.browserView.closeTab", async (t, e, n) => {
  const i = t.get(QS),
    r = A8e(t, e, n?.ownerAgentId);
  if (!r) return {
    success: !1,
    error: "No browser tab to close"
  };
  if (t.get(cs).isGlass) {
    const l = await t.get(sr).executeCommand("glass.closeBrowserTab", {
      browserId: r
    });
    return l?.success ? l : i.isHeadless(r) && i.getView(r) ? (await i.destroyView(r), {
      success: !0
    }) : l ?? {
      success: !1,
      error: "Browser tab not found"
    };
  }
  const o = t.get(wa);
  for (const a of o.groups) for (const l of a.editors) if (l instanceof AS && l.browserId === r) return await a.closeEditor(l), {
    success: !0
  };
  return i.isHeadless(r) && i.getView(r) ? (await i.destroyView(r), {
    success: !0
  }) : {
    success: !1,
    error: "Browser tab not found"
  };
}), us.registerCommand("cursor.browserView.newHeadlessTab", async (t, e, n, i) => {
  const r = t.get(QS),
    s = t.get(Jp),
    o = n ?? Zlt(),
    a = i ?? s.getActiveAgentId(),
    {
      manager: l
    } = await vqc(t, o, a);
  return r.setLastInteractedViewId(o), e && (l.navigate(e), await CQe(l)), {
    success: !0,
    browserId: o
  };
}), us.registerCommand("cursor.browserView.isHeadless", async (t, e, n) => {
  const i = t.get(QS);
  return _jn(t, e, n?.ownerAgentId) ? i.isHeadless(e) : !1;
}), us.registerCommand("cursor.browserView.showHeadlessTab", async (t, e, n) => {
  const i = t.get(QS);
  if (!_jn(t, e, n?.ownerAgentId)) return {
    success: !1,
    error: "Browser view not found"
  };
  if (!i.isHeadless(e)) return {
    success: !1,
    error: "Tab is not headless"
  };
  const r = i.getView(e);
  if (!r) return {
    success: !1,
    error: "Browser view not found"
  };
  if (r.setContainerZIndex(0), i.setHeadless(e, !1), t.get(cs).isGlass) {
    await t.get(sr).executeCommand("glass.activateBrowserTab", {
      browserId: e
    });
    const h = i.getHeadlessContainer(e);
    return h && (h.remove(), i.setHeadlessContainer(e, void 0)), r.setPaneVisible(!0), Ut.dispatchEvent(new Event("resize")), {
      success: !0
    };
  }
  const o = t.get(mr),
    a = t.get(_n),
    l = r.getURL(),
    c = a.createInstance(AS, e, l, void 0);
  await o.openEditor(c, {
    pinned: !0
  });
  const u = i.getHeadlessContainer(e);
  return u && (u.remove(), i.setHeadlessContainer(e, void 0)), r.setPaneVisible(!0), Ut.dispatchEvent(new Event("resize")), {
    success: !0
  };
}), us.registerCommand("cursor.browserView.focusOrShowTab", async (t, e, n, i) => {
  const r = t.get(QS),
    s = t.get(cs);
  if (!_jn(t, e, i?.ownerAgentId)) return {
    success: !1,
    error: "Browser view not found"
  };
  if (s.isGlass) {
    const f = r.getView(e);
    if (!f) return {
      success: !1,
      error: "Browser view not found"
    };
    const g = r.isHeadless(e);
    if (g && r.setHeadless(e, !1), f.setThumbnailContainer(null), await t.get(sr).executeCommand("glass.activateBrowserTab", {
      browserId: e
    }), g) {
      const b = r.getHeadlessContainer(e);
      b && (b.remove(), r.setHeadlessContainer(e, void 0)), f.setPaneVisible(!1);
    }
    return f.setPaneVisible(!0), r.setLastInteractedViewId(e), Ut.dispatchEvent(new Event("resize")), f.focus(), {
      success: !0
    };
  }
  const o = t.get(mr),
    a = t.get(wa),
    l = t.get(_n),
    c = t.get(WI);
  for (const f of a.groups) for (const g of f.editors) if (g instanceof AS && g.browserId === e) {
    const _ = r.isHeadless(e),
      b = r.getView(e);
    if (_) {
      r.setHeadless(e, !1), b && (b.setPaneVisible(!1), b.setPaneVisible(!0));
      const y = Qr(c.getContainer(Ut));
      y.requestAnimationFrame(() => {
        y.requestAnimationFrame(() => {
          const S = r.getHeadlessContainer(e);
          S && (S.remove(), r.setHeadlessContainer(e, void 0));
        });
      });
    }
    return await f.openEditor(g, {
      pinned: !0,
      activation: MZ.ACTIVATE
    }), r.setLastInteractedViewId(e), b?.focus(), {
      success: !0
    };
  }
  const u = r.getView(e);
  if (!u) return {
    success: !1,
    error: "Browser view not found"
  };
  const d = u.getURL(),
    h = r.isHeadless(e);
  h && r.setHeadless(e, !1), u.setThumbnailContainer(null);
  const p = l.createInstance(AS, e, d, n);
  if (await o.openEditor(p, {
    pinned: !0,
    activation: MZ.ACTIVATE
  }), h) {
    const f = Qr(c.getContainer(Ut));
    f.requestAnimationFrame(() => {
      f.requestAnimationFrame(() => {
        const g = r.getHeadlessContainer(e);
        g && (g.remove(), r.setHeadlessContainer(e, void 0));
      });
    });
  }
  return h && u.setPaneVisible(!1), u.setPaneVisible(!0), r.setLastInteractedViewId(e), Ut.dispatchEvent(new Event("resize")), u.focus(), {
    success: !0
  };
}), us.registerCommand("cursor.browserView.hideTab", async (t, e, n) => {
  const i = t.get(QS),
    r = t.get(WI);
  if (!_jn(t, e, n?.ownerAgentId)) return {
    success: !1,
    error: "Browser view not found"
  };
  const s = i.getView(e);
  if (!s) return {
    success: !1,
    error: "Browser view not found"
  };
  const o = Ut.document.createElement("div");
  return o.style.cssText = fqc(), mqc(r).appendChild(o), await s.attachToContainer(o), s.setPaneVisible(!0), s.setContainerZIndex(-1), i.setHeadless(e, !0), i.setHeadlessContainer(e, o), {
    success: !0
  };
}), us.registerCommand("cursor.browserView.updateScreenshot", (t, e, n, i) => {
  t.get(ZPi).updateScreenshot(e, n, i);
}), us.registerCommand("cursor.browserView.setLocked", (t, e, n, i) => {
  const r = t.get(QS),
    s = A8e(t, e, i?.ownerAgentId);
  return s ? (r.setLocked(s, n), {
    success: !0,
    viewId: s,
    locked: n
  }) : {
    success: !1,
    error: "No browser view available"
  };
}), us.registerCommand("cursor.browserView.isLocked", (t, e, n) => {
  const i = t.get(QS),
    r = A8e(t, e, n?.ownerAgentId);
  return r ? i.isLocked(r) : !1;
}), us.registerCommand("cursor.browserView.configureDialogHandling", async (t, e) => (await vXs(t, pqc(t, e), e.viewId)) ? {
  success: !0,
  configured: !0,
  action: e.accept ? "accept" : "dismiss",
  promptText: e.promptText
} : {
  success: !1,
  error: "No browser view available"
}), us.registerCommand("cursor.browserView.sendCDPCommand", async (t, e, n, i, r) => {
  const {
    manager: s
  } = await K3t(t, Zpt(t, r), i);
  return s.sendCDPCommand(e, n);
}), us.registerCommand("cursor.browserView.clearAgentDeviceEmulation", async (t, e, n) => {
  const r = t.get(QS).getView(e);
  return r ? _jn(t, e, n?.ownerAgentId) ? (await r.clearAgentDeviceEmulation(), {
    success: !0
  }) : {
    success: !1,
    error: "Browser view is owned by another agent"
  } : {
    success: !1,
    error: "Browser view not found"
  };
}), us.registerCommand("cursor.browserView.setRecordingType", (t, e, n, i) => {
  const r = t.get(QS),
    s = A8e(t, e, i?.ownerAgentId);
  return s ? (r.setRecordingType(s, n), {
    success: !0,
    viewId: s,
    recordingType: n
  }) : {
    success: !1,
    error: "No browser view available"
  };
}), us.registerCommand("cursor.browserView.getRecordingType", (t, e, n) => {
  const i = t.get(QS),
    r = A8e(t, e, n?.ownerAgentId);
  return r ? i.getRecordingType(r) : null;
}), E(), ds(), E(), kt(), Un(), Ja(), Jy();
var _qc = Qn("browserOriginAllowlistService"),
  bqc = class {
    constructor(t, e) {
      this.adminSettingsService = t, this.reactiveStorageService = e;
    }
    ensureNavigationAllowed(t) {
      let e;
      try {
        e = new URL(t);
      } catch {}
      if (e?.protocol === "file:") throw new Error("Security restriction: file:// URLs are not allowed. The browser navigation tool can only access web URLs (http:// or https://). If you need to view local files, use the file reading tools instead.");
      const n = this.getPolicy();
      if (!n.enforce) return;
      const i = this.tryGetOrigin(t);
      if (!i) throw new Error("Invalid URL provided to browser_navigate");
      if (!this.isOriginAllowed(i, n.allowlist)) throw new Error(`Navigation to ${i} is blocked by administrator settings. Allowed origins: ${n.description}`);
    }
    ensurePageOriginAllowed(t, e) {
      if (e) {
        let r;
        try {
          r = new URL(e);
        } catch {}
        if (r?.protocol === "file:") throw new Error(`Security restriction: Browser tool ${t} cannot be used on file:// URLs. Only web URLs (http:// or https://) are allowed.`);
      }
      const n = this.getPolicy();
      if (!n.enforce) return;
      if (!e) throw new Error(`Browser tool ${t} is blocked because the current page origin cannot be determined. Allowed origins: ${n.description}`);
      const i = this.tryGetOrigin(e);
      if (!i) throw new Error(`Browser tool ${t} is blocked because the current page URL is invalid. Allowed origins: ${n.description}`);
      if (!this.isOriginAllowed(i, n.allowlist)) throw new Error(`Browser tool ${t} is blocked on origin ${i} by administrator settings. Allowed origins: ${n.description}`);
    }
    getPolicy() {
      const e = (this.adminSettingsService.getCached().browserOriginAllowlist ?? []).map(s => s.trim()).filter(s => s.length > 0),
        n = this.adminSettingsService.getBrowserFeaturesForCurrentIdentity() === !0,
        i = this.reactiveStorageService.applicationUserPersistentStorage.isEnterprise;
      return {
        enforce: n && e.length > 0 && i !== !1,
        allowlist: e,
        description: e.join(", ")
      };
    }
    tryGetOrigin(t) {
      try {
        return new URL(t).origin;
      } catch {
        return;
      }
    }
    isOriginAllowed(t, e) {
      return e.some(n => {
        if (n.includes("*")) {
          const i = n.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
          return new RegExp(`^${i}$`).test(t);
        }
        return n === t;
      });
    }
  };
bqc = Ae([F(0, fb), F(1, ia)], bqc), Cn(_qc, bqc, 0), us.registerCommand("cursor.browserOriginAllowlist.ensureNavigationAllowed", (t, e) => {
  const n = t.get(_qc),
    i = typeof e == "string" ? e : e?.url;
  if (typeof i != "string" || i.length === 0) throw new Error("A URL must be provided to validate navigation.");
  n.ensureNavigationAllowed(i);
}), us.registerCommand("cursor.browserOriginAllowlist.ensurePageOriginAllowed", (t, e) => {
  const n = t.get(_qc),
    i = typeof e == "object" && e?.toolName ? e.toolName : "browser_tool";
  let r;
  typeof e == "string" ? r = e : typeof e == "object" && e && (r = e.url ?? e.origin), n.ensurePageOriginAllowed(i, r);
}), E(), ds(), LV(), us.registerCommand(KCl, (t, e) => {
  t.get(LG).openBuyCredits({
    entrypoint: typeof e?.entrypoint == "string" ? e.entrypoint : void 0
  });
}), E(), mp(), Ve(), vT(), Hl(), CTe(), LV();
function s2b(t) {
  return Xgs(t) || qb0(t);
}
function EaI(t, e) {
  const n = [];
  for (const i of t.getLoadedComposers()) {
    const r = t.getHandleIfLoaded(i);
    if (r === void 0) continue;
    const s = s2b(r.data.submitErrorDetails?.error),
      o = t.getLastAiBubbleId(r),
      a = o !== void 0 && s2b(r.data.conversationMap[o]?.errorDetails?.error);
    !s && !a || (wc(i) && e.dismissCloudAgentError(i), s && r.setData("submitErrorDetails", void 0), o !== void 0 && a && t.updateComposerBubble(r, o, {
      errorDetails: void 0
    }), n.push(i));
  }
  return n;
}
var CKi = class extends at {
  constructor(t, e, n) {
    super(), this._register(t.onDidPurchaseCredits(() => {
      EaI(e, n);
    }));
  }
};
CKi.ID = "workbench.contrib.unifiedSkuWeeklyLimitErrors", CKi = Ae([F(0, LG), F(1, no), F(2, BC)], CKi), eXt(), jEt(), qgs(), axn(), dvl(), JPi(), WIn(), Ylt(), Fze(), I2n(), WG(), e4g(), E(), Ve(), US(), Lt(), To(), er(), jl(), Q4(), BJ(), cd(), uTl(), zd(), p9g();
var yqc = class extends xX {
  constructor(t, e, n, i, r) {
    super(t4l, t, e, n), this.workspaceInstanceService = i, this.workspaceCollectionService = r, this.rendering = this._register(new ei());
  }
  createEditor(t) {}
  async setInput(t, e, n, i) {
    await super.setInput(t, e, n, i), this.rendering.clear();
    const {
        renderVoiceCallTranscript: r
      } = await Promise.resolve().then(() => (ixw(), A0v)),
      s = this.getContainer();
    s === void 0 || i.isCancellationRequested || this.input !== t || (this.rendering.value = r(s, {
      call: t.call,
      rootWorkspaceServices: {
        workspace: this.workspaceInstanceService.workbenchWorkspace,
        workspaceCollectionService: this.workspaceCollectionService
      }
    }));
  }
  clearInput() {
    this.rendering.clear(), super.clearInput();
  }
  layout() {}
};
yqc = Ae([F(1, Ul), F(2, yi), F(3, yvs), F(4, i0)], yqc), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(yqc, t4l, D(5265, null)), [new qp(nDe)]), Ui.as(Vv.EditorFactory).registerEditorSerializer(nDe.ID, h9g), Pie(), LV(), xie(), MZl(), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(PRt, PRt.ID, D(5257, null)), [new qp(jk)]), Ui.as(Vv.EditorFactory).registerEditorSerializer(jk.ID, a2s);
var TKi = class extends at {
  constructor(t, e, n, i) {
    super(), this._register(t.registerEditor(`${Mt.composer}:/**`, {
      id: PRt.ID,
      label: D(5258, null),
      priority: nw.builtin
    }, {
      canSupportResource: r => r?.scheme === Mt.composer
    }, {
      createEditorInput: ({
        resource: r,
        options: s
      }) => {
        if (i.checkFeatureGate("composer_reuse_editor_input", {
          disableExposureLog: !1
        })) {
          for (const {
            editor: a
          } of n.findEditors(r)) if (a instanceof jk && !a.isDisposed()) return {
            editor: a,
            options: s
          };
        }
        return {
          editor: e.createInstance(jk, r.path),
          options: s
        };
      }
    }));
  }
};
TKi.ID = "workbench.contrib.composerEditorResolver", TKi = Ae([F(0, NF), F(1, _n), F(2, mr), F(3, Pr)], TKi), Wo(TKi.ID, TKi, Ho.BlockStartup);
var EKi = class {
  constructor(t) {}
};
EKi.ID = "composer.effortFirstModelPickerAssignment", EKi = Ae([F(0, BPi)], EKi), nv(l2s.ID, l2s, 1), Wo("composer.startupContribution", Qpt, Ho.BlockRestore, {
  disableInGlass: !0
}), Wo(EKi.ID, EKi, Ho.BlockRestore), Wo(kKi.ID, kKi, Ho.BlockRestore, {
  disableInGlass: !0
}), Wo(gjn.ID, gjn, Ho.BlockRestore, {
  disableInGlass: !0
}), Wo(mKi.ID, mKi, Ho.AfterRestored), Wo(fKi.ID, fKi, Ho.AfterRestored), Wo(gKi.ID, gKi, Ho.BlockRestore), Wo("composer.localMetadataSyncContribution", YGc, Ho.AfterRestored), Wo(CKi.ID, CKi, Ho.AfterRestored), Wo(vKi.ID, vKi, Ho.Eventually), Wo("composer.sharedChatUrlHandler", lqc, Ho.BlockRestore, {
  disableInGlass: !0
}), Wo("workbench.contrib.codebaseTelemetry", gXs, Ho.AfterRestored, {
  disableInGlass: !0
}), Cn(oCe, cqc, 1, 1), Cn(QQr, uqc, 1, 1), zIt(), E(), OE(), E(), vs(), Un(), Ja(), g_(), OE(), Ve(), E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), nx(), E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), ut(), Vo(), o_();
var IaI = Ct("<div><div>"),
  o2b = ys(!1);
function xaI(t) {
  const e = as(),
    n = Hp(),
    i = ja(n, o2b),
    r = l => n.set(o2b, l);
  let s;
  Zn(() => {
    s && clearTimeout(s);
  });
  const o = () => {
      i() || t.onClose();
    },
    a = Ie(Bt, {
      get when() {
        return t.isOpen;
      },
      children: l => (() => {
        var c = IaI(),
          u = c.firstChild;
        return c.addEventListener("click", o), c.addEventListener("mouseup", () => {
          s && clearTimeout(s), s = window.setTimeout(() => {
            r(!1), s = void 0;
          }, 10);
        }), u.addEventListener("click", d => d.stopPropagation()), u.addEventListener("mousedown", d => {
          r(!0), d.stopPropagation();
        }), je(u, () => t.children), Wn(d => {
          var h = {
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              "background-color": "rgba(0, 0, 0, 0.5)",
              display: "flex",
              "flex-direction": "column",
              "justify-content": "center",
              "align-items": "center",
              "z-index": 2551,
              ...t.parentStyle
            },
            p = t.parentClass,
            f = t.class,
            g = {
              "background-color": "var(--vscode-editor-background)",
              padding: "12px",
              "border-radius": "4px",
              "box-shadow": "0 4px 20px rgba(0, 0, 0, 0.15)",
              width: "400px",
              display: "flex",
              "flex-direction": "column",
              gap: "12px",
              "z-index": 2552,
              ...t.style
            };
          return d.e = Ka(c, h, d.e), p !== d.t && Lr(c, d.t = p), f !== d.a && Lr(u, d.a = f), d.o = Ka(u, g, d.o), d;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0
        }), c;
      })()
    });
  return Ie(Bt, {
    get when() {
      return t.shouldMountInPortal;
    },
    fallback: a,
    get children() {
      return Ie(Rxn, {
        get mount() {
          return e.portalElement;
        },
        children: a
      });
    }
  });
}
Xk(), Pw(), g9e(), W1(), vMn();