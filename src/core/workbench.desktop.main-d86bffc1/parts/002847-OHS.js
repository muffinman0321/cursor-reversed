async function OHS(e, t) {
  try {
    if (e.kind === "project") {
      t.notificationService.info("Project links open in Cursor's Agent Window");
      return;
    }
    if (e.kind === "local") {
      (await NHS(e.id, t)) || t.notificationService.info("Chat not found");
      return;
    }
    const n = o2h(e.id, t.cursorCredsService.getWebsiteUrl(), e.view);
    await t.openerService.open(Ae.parse(n), {
      fromUserGesture: !0,
      openExternal: !0
    });
  } catch (n) {
    t.logService?.error("[AgentLinkNavigation] Failed to open agent link", n), t.notificationService.info(e.kind === "cloud" ? "Subagent not found" : "Chat not found");
  }
}
async function FHS(e, t, n) {
  const i = e.kind === "project" ? "Project view is unavailable" : e.kind === "cloud" && e.view !== void 0 ? "Cloud agent view is unavailable" : e.kind === "cloud" ? "Subagent not found" : "Chat not found";
  try {
    if (e.kind === "project") {
      (await t.commandService.executeCommand("glass.openProjectTasksPage", {
        section: e.section,
        taskId: e.taskId,
        agentId: e.agentId
      })) !== !0 && t.notificationService.info(i);
      return;
    }
    if (e.kind === "cloud" && e.view !== void 0) {
      (await t.commandService.executeCommand("glass.openCloudAgentViewById", {
        agentId: e.id,
        view: e.view
      })) !== !0 && t.notificationService.info(i);
      return;
    }
    if ((await t.commandService.executeCommand("glass.tryOpenSubagentPreviewById", n?.forceSplit === !0 ? {
      agentId: e.id,
      forceSplit: !0
    } : e.id)) === !0) return;
    (await t.commandService.executeCommand(e.kind === "cloud" ? "glass.openCloudAgentById" : "glass.openAgentById", e.id)) !== !0 && t.notificationService.info(i);
  } catch (r) {
    t.logService?.error("[AgentLinkNavigation] Failed to open Glass agent link", r), t.notificationService.info(i);
  }
}
function hkm({
  logService: e,
  notificationService: t,
  openTarget: n,
  openerService: i
}) {
  const r = {
    async open(s, o) {
      let a;
      try {
        a = typeof s == "string" ? Ae.parse(s) : s;
      } catch {
        return !1;
      }
      const c = V1t(a);
      return c.kind === "not-agent-link" ? !1 : c.kind === "malformed-agent-link" ? (e.warn(`[AgentLinkOpener] Refusing malformed agent URI: ${a.toString(!0)}`), t.info("Agent link is invalid"), !0) : (await n(c.target, {
        forceSplit: o && "openToSide" in o && o.openToSide === !0
      }), !0);
    }
  };
  return i.registerOpener(r);
}
var Xzn = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this.openerService = e, this.composerDataService = t, this.agentLayoutService = n, this.workspaceContextService = i, this.pathService = r, this.fileService = s, this.cursorCredsService = o, this.notificationService = a, this.logService = c, this._register(hkm({
      logService: this.logService,
      notificationService: this.notificationService,
      openerService: this.openerService,
      openTarget: (l, u) => OHS(l, {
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
Xzn.ID = "workbench.contrib.agentLinkOpener", Xzn = re([C(0, zs), C(1, Qs), C(2, LN), C(3, ei), C(4, ql), C(5, Mi), C(6, D1), C(7, pi), C(8, Gn)], Xzn);
var pkm = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.openerService = e, this.commandService = t, this.notificationService = n, this.logService = i, this._register(hkm({
      logService: this.logService,
      notificationService: this.notificationService,
      openerService: this.openerService,
      openTarget: (r, s) => FHS(r, {
        commandService: this.commandService,
        logService: this.logService,
        notificationService: this.notificationService
      }, s)
    }));
  }
};
pkm = re([C(0, zs), C(1, Wn), C(2, pi), C(3, Gn)], pkm), I(), Il(), we(), Xn(), lo(), Ks(), m2e(), f2e();
var Zzn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.canvasService = t, this.experimentService = n, this.logService = i, this._register(e.registerOpener({
      open: (r, s) => this._open(r, s)
    }));
  }
  async _open(e, t) {
    if (t?.openExternal === !0) return !1;
    const n = gzi(typeof e == "string" ? e : e.toString(!0));
    if (n === void 0) return !1;
    const i = zYt(n);
    if (i === void 0) return !1;
    try {
      if (!this.experimentService.checkFeatureGate($Ee, {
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
Zzn.ID = "workbench.contrib.cloudCanvasLinkOpener", Zzn = re([C(0, zs), C(1, yH), C(2, zr), C(3, Gn)], Zzn), FKt(), I(), yJh(), ulr(), wi(), nt(), $i(), xD(), Gc(), v2e(), Bcr(), Frt(), DI(), ro(), Jt(), Xn(), Tp(), jr(), ea(), qUn(), QG(), zUn(), kJh(), I();
function hnn(e, t) {
  return e ? e === t : !0;
}
function qva(e, t, n) {
  return e.filter(i => hnn(t(i), n));
}
function BHS(e) {
  return e.requestedViewId ? hnn(e.getBrowserOwner(e.requestedViewId), e.requestingOwnerAgentId) ? e.requestedViewId : void 0 : qva(e.candidateViewIds, e.getBrowserOwner, e.requestingOwnerAgentId)[0];
}
function UHS(e) {
  const t = qva(e.viewIds, e.getBrowserOwner, e.requestingOwnerAgentId),
    n = e.activeViewId && hnn(e.getBrowserOwner(e.activeViewId), e.requestingOwnerAgentId) ? e.activeViewId : void 0,
    i = e.lastInteractedViewId && hnn(e.getBrowserOwner(e.lastInteractedViewId), e.requestingOwnerAgentId) ? e.lastInteractedViewId : void 0,
    r = qva(e.headlessViewIds, e.getBrowserOwner, e.requestingOwnerAgentId);
  return {
    tabs: t,
    activeTab: n,
    lastInteractedTab: i,
    headlessTabs: r
  };
}
function $HS(e, t, n, i) {
  const r = e.getBrowserOwner(n);
  if (r !== void 0 && r !== i) return;
  const s = r === void 0 && i !== void 0;
  s && e.setBrowserOwner(n, i);
  const o = t.getView(n);
  return {
    manager: o ?? t.createView(n),
    created: o === void 0,
    releaseClaim: () => {
      s && e.getBrowserOwner(n) === i && e.setBrowserOwner(n, void 0);
    }
  };
}
I();
var HHS = 6;
function WHS(e) {
  const t = e.maxLiveHeadlessBrowserViews ?? HHS,
    n = e.headlessBrowserIds.filter(s => s !== e.aboutToUseBrowserId),
    i = n.length - (t - 1);
  if (i <= 0) return [];
  const r = n.filter(e.isEvictable).sort((s, o) => (e.getLastInteractedAt(s) ?? 0) - (e.getLastInteractedAt(o) ?? 0));
  return r.slice(0, Math.min(i, r.length));
}
function EGe(e, t) {
  return {
    browserViewStore: e.get(f0),
    ownerAgentId: typeof t == "object" ? t.ownerAgentId : void 0,
    isHeadless: typeof t == "boolean" ? t : t?.headless
  };
}
function zva(e, t) {
  return {
    browserViewStore: e.get(f0),
    ownerAgentId: t.ownerAgentId,
    isHeadless: t.headless
  };
}
function pnn(e, t, n) {
  const i = e.get(y2e);
  return hnn(i.getBrowserOwner(t), n);
}
function axe(e, t, n) {
  const i = e.get(f0),
    r = e.get(y2e),
    s = [],
    o = i.getLastInteractedViewId();
  o && s.push(o);
  const a = i.getActiveViewId();
  return a && s.push(a), s.push(...i.getAllViewIds()), BHS({
    requestedViewId: t,
    candidateViewIds: s,
    getBrowserOwner: c => r.getBrowserOwner(c),
    requestingOwnerAgentId: n
  });
}
var GHS = 3e4,
  jHS = 2e3,
  mkm = 1920,
  gkm = 1080,
  fkm = 1;
function nFe(e, t = GHS) {
  return new Promise(n => {
    const i = setTimeout(() => {
        r.dispose(), n(!1);
      }, t),
      r = e.onDidFinishLoad(() => {
        clearTimeout(i), r.dispose(), n(!0);
      });
  });
}
async function vkm(e, t, n = jHS) {
  const i = Date.now() + n;
  for (; Date.now() < i;) {
    const r = e.getView(t);
    if (r?.hasWebviewElement()) return r;
    await new Promise(s => setTimeout(s, 25));
  }
}
function Kva(e) {
  const t = Array.from(rn.document.querySelectorAll('[data-component="root"]')).find(i => i.getClientRects().length > 0);
  if (t) return t;
  const n = e.getContainer(rn);
  return n.getClientRects().length > 0 ? n : rn.document.body;
}
function Yva() {
  return `position:fixed;right:-${mkm - fkm}px;bottom:-${gkm - fkm}px;width:${mkm}px;height:${gkm}px;pointer-events:none;overflow:hidden;z-index:-9999;`;
}
function VHS(e, t, n) {
  const i = axe(e, t, n);
  if (!i) throw new Error("No browser view available");
  return i;
}
async function qHS(e, t, n, i) {
  const r = WHS({
    headlessBrowserIds: e.getHeadlessViewIds(),
    aboutToUseBrowserId: i,
    isEvictable: s => !e.isLocked(s) && e.getView(s)?.getTabState()?.isLoading !== !0,
    getLastInteractedAt: s => e.getLastInteractedAt(s)
  });
  r.length > 0 && n.increment({
    stat: "browser.headless_view.evicted_for_cap",
    value: r.length
  });
  for (const s of r) t.info(`[browserView] Destroying LRU headless view over cap: ${s}`), await e.destroyView(s);
}
async function l1r(e, t, n) {
  if (n && t.isHeadless) {
    const s = await Zva(e, n, t.ownerAgentId);
    return t.browserViewStore.setLastInteractedViewId(s.viewId), await s.manager.wakeForToolAccess(), s;
  }
  const i = axe(e, n, t.ownerAgentId);
  if (!i) return;
  const r = t.browserViewStore.getView(i);
  if (r) return t.browserViewStore.setLastInteractedViewId(i), await ykm(e, r, i), await r.wakeForToolAccess(), {
    manager: r,
    viewId: i
  };
}
async function ect(e, t, n) {
  const i = await l1r(e, t, n);
  if (!i) throw new Error(n ? "Browser view not found" : "No browser view available");
  return i;
}
function _km(e, t) {
  if (t) try {
    e.get(Yo).trackEvent("browser.editor.opened", {
      trackingId: t,
      opener: E5o(t)
    });
  } catch {}
}
function bkm(e, t, n, i) {
  SJh(t, n, {
    headless: i
  }) && e.get(JYt).showUrlOpenToast(t);
}
var Xva = new Map();
function zHS(e) {
  const t = e ? ` The previous page was: ${e}` : "";
  return `data:text/plain,${encodeURIComponent(`This hidden browser tab was reset (closed, or reclaimed to free resources). Page state was lost; cookies and logins persist.${t} Navigate to a URL to continue.`)}`;
}
async function Zva(e, t, n) {
  const i = e.get(f0),
    r = e.get(kC),
    s = e.get(Gn),
    o = e.get(yp),
    a = e.get(y2e),
    c = Xva.get(t);
  if (c !== void 0) {
    const h = await c;
    if (!hnn(a.getBrowserOwner(t), n)) throw new Error("Browser view not found");
    return {
      manager: h,
      viewId: t
    };
  }
  const l = i.getView(t);
  if (l) {
    if (!pnn(e, t, n)) throw new Error("Browser view not found");
    return await Qzn(i, r, s, l, t), {
      manager: l,
      viewId: t
    };
  }
  s.trace(`[getOrCreateHeadlessView] Creating new headless view: ${t}`);
  const u = (async () => {
    const h = i.consumeHeadlessViewReset(t);
    await qHS(i, s, o, t);
    const p = i.createView(t);
    await p.createBrowserView();
    const g = rn.document.createElement("div");
    return g.style.cssText = Yva(), Kva(r).appendChild(g), p.setPaneVisible(!0), await p.attachToContainer(g), p.forceContainerVisible(), p.setContainerZIndex(-9999), p.navigate(h ? zHS(h.previousUrl) : "about:blank"), i.setHeadless(t, !0), Skm(i, t, g), a.setBrowserOwner(t, n), p;
  })().finally(() => Xva.delete(t));
  return Xva.set(t, u), {
    manager: await u,
    viewId: t
  };
}
async function ykm(e, t, n) {
  const i = e.get(f0),
    r = e.get(kC),
    s = e.get(Gn);
  await Qzn(i, r, s, t, n);
}
async function KHS(e, t, n = 500) {
  const i = Date.now() + n;
  for (; Date.now() < i;) {
    if (!e.getHeadlessContainer(t) && e.getView(t)?.hasWebviewElement()) return !0;
    await new Promise(s => setTimeout(s, 25));
  }
  const r = e.getView(t);
  return !e.getHeadlessContainer(t) && !!r?.hasWebviewElement();
}
function Skm(e, t, n) {
  const i = e.getHeadlessContainer(t);
  i && i !== n && i.remove(), e.setHeadlessContainer(t, n);
}
async function Qzn(e, t, n, i, r) {
  let s = !1;
  if (!i.hasWebviewElement()) {
    n.trace(`[ensureWebviewAttached] Attaching hidden container for unfocused/zombie view: ${r}`);
    const c = rn.document.createElement("div");
    c.style.cssText = Yva(), Kva(t).appendChild(c);
    try {
      await i.attachToContainer(c), i.forceContainerVisible(), i.setContainerZIndex(-9999), Skm(e, r, c), s = !0;
    } catch (l) {
      throw c.remove(), l;
    }
  }
  const o = await i.ensureLiveGuestWebview();
  if (o.healed && n.warn(`[ensureWebviewAttached] Healed detached browser guest for view ${r} (${o.reason ?? "unknown"})`), !i.hasWebviewElement()) throw new Error("No browser view available");
  if ((s || o.healed) && !e.isHeadless(r) && !!e.getHeadlessContainer(r)) {
    i.setPaneVisible(!1), i.setPaneVisible(!0);
    const c = await KHS(e, r);
    i.setContainerZIndex(0), c ? n.info(`[ensureWebviewAttached] Reclaimed browser guest into visible editor for view ${r}`) : n.trace(`[ensureWebviewAttached] No visible editor reclaimed view ${r}; tools remain on hidden container`);
  }
}
async function YHS(e) {
  let t = e.browserViewStore.getView(e.browserId);
  t || (t = e.browserViewStore.createView(e.browserId), await t.createBrowserView()), await Qzn(e.browserViewStore, e.layoutService, e.logService, t, e.browserId), e.url && (t.navigate(e.url), await nFe(t)), e.browserViewStore.setLastInteractedViewId(e.browserId);
}
xi.registerCommand("cursor.browserView.executeJavaScript", async (e, t, n, i) => {
  const {
    manager: r
  } = await ect(e, EGe(e, i), n);
  return await r.executeJavaScript(t);
}), xi.registerCommand("cursor.browserView.executeJavaScriptInIsolatedWorld", async (e, t, n, i) => {
  const {
    manager: r
  } = await ect(e, EGe(e, i), n);
  return await r.executeJavaScriptInIsolatedWorld(t);
}), xi.registerCommand("cursor.browserView.navigate", async (e, t, n, i) => {
  const r = EGe(e, i),
    {
      browserViewStore: s,
      ownerAgentId: o
    } = r;
  if (bkm(e, t, i?.trackingId, r.isHeadless), n && r.isHeadless) {
    const {
      manager: u
    } = await Zva(e, n, o);
    s.setLastInteractedViewId(n), u.navigate(t), await nFe(u);
    return;
  }
  const a = VHS(e, n, o);
  if (s.setLastInteractedViewId(a), e.get(nr).isGlass) {
    const u = i?.preserveFocus === !0,
      h = e.get(kC),
      p = e.get(Gn);
    if (u) {
      const v = s.getView(a);
      if (!v) throw new Error("Browser view not found");
      await Qzn(s, h, p, v, a), v.navigate(t), await nFe(v);
      return;
    }
    await e.get(Wn).executeCommand("glass.activateBrowserTab", {
      browserId: a
    });
    let f = await vkm(s, a);
    if (!f) {
      if (f = s.getView(a) ?? void 0, !f) throw new Error("Browser view not found");
      await Qzn(s, h, p, f, a);
    }
    f.setContainerZIndex(0), f.setPaneVisible(!0), f.navigate(t), await nFe(f);
    return;
  }
  const l = s.getView(a);
  if (!l) throw new Error("Browser view not found");
  await ykm(e, l, a), l.navigate(t), await nFe(l);
}), xi.registerCommand("cursor.browserView.goBack", async (e, t, n) => {
  const {
    manager: i
  } = await ect(e, EGe(e, n), t);
  return i.goBack();
}), xi.registerCommand("cursor.browserView.goForward", async (e, t, n) => {
  const {
    manager: i
  } = await ect(e, EGe(e, n), t);
  return i.goForward();
}), xi.registerCommand("cursor.browserView.reload", async (e, t, n) => {
  const {
    manager: i
  } = await ect(e, EGe(e, n), t);
  return i.reloadIgnoringCache(), await nFe(i), !0;
}), xi.registerCommand("cursor.browserView.getURL", async (e, t, n) => {
  const {
    manager: i
  } = await ect(e, EGe(e, n), t);
  return i.getURL();
}), xi.registerCommand("cursor.browserView.getTitle", async (e, t, n) => {
  const {
    manager: i
  } = await ect(e, EGe(e, n), t);
  return i.tabState.get()?.pageTitle ?? "";
}), xi.registerCommand("cursor.browserView.resize", async (e, t) => {
  const n = Number(t.width),
    i = Number(t.height);
  if (isNaN(n) || isNaN(i)) return {
    success: !1,
    error: "Invalid width or height"
  };
  const r = await l1r(e, zva(e, t), t.viewId);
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
}), xi.registerCommand("cursor.browserView.takeScreenshot", async (e, t) => {
  try {
    const n = e.get(Wn),
      i = await l1r(e, zva(e, t), t.viewId);
    if (!i) return {
      success: !1,
      error: "No browser view available"
    };
    const r = await i.manager.getWebContentsId();
    if (r === void 0) return {
      success: !1,
      error: "Could not get webContentsId for browser view"
    };
    const s = t.ref || t.element,
      o = !t.fullPage && s,
      a = t.fullPage ? "fullPage" : o ? "element" : "viewport";
    let c;
    if (o && s) {
      const h = await i.manager.executeJavaScript(`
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
      if (h && typeof h == "object") {
        const p = h;
        typeof p.x == "number" && typeof p.y == "number" && typeof p.width == "number" && typeof p.height == "number" && p.width > 0 && p.height > 0 && (c = p);
      }
    }
    const l = {
      screenshotType: a,
      bounds: c,
      filename: t.filename,
      format: t.type || "png"
    };
    return await n.executeCommand("cursor.browserAutomation.captureWebviewScreenshot", r, l);
  } catch (n) {
    return {
      success: !1,
      error: n instanceof Error ? n.message : String(n)
    };
  }
}), xi.registerCommand("cursor.browserView.getConsoleLogs", async (e, t, n) => {
  const i = e.get(f0),
    r = axe(e, t, n?.ownerAgentId);
  if (!r) return [];
  i.setLastInteractedViewId(r);
  const s = i.getView(r);
  return s ? s.getConsoleLogs() : [];
}), xi.registerCommand("cursor.browserView.getNetworkRequests", async (e, t, n) => {
  const i = e.get(f0),
    r = axe(e, t, n?.ownerAgentId);
  if (!r) return [];
  i.setLastInteractedViewId(r);
  const s = i.getView(r);
  return s ? s.getNetworkRequests() : [];
}), xi.registerCommand("browserView.blur", async (e, t, n) => {
  const i = e.get(f0),
    r = axe(e, t, n?.ownerAgentId);
  if (!r) return;
  const s = i.getView(r);
  s && s.blur();
}), xi.registerCommand("cursor.browserView.listTabs", async (e, t) => {
  const n = e.get(f0),
    i = e.get(y2e),
    r = t?.ownerAgentId;
  return UHS({
    viewIds: n.getAllViewIds(),
    activeViewId: n.getActiveViewId(),
    lastInteractedViewId: n.getLastInteractedViewId(),
    headlessViewIds: n.getHeadlessViewIds(),
    getBrowserOwner: s => i.getBrowserOwner(s),
    requestingOwnerAgentId: r
  });
}), xi.registerCommand("cursor.browserView.selectTab", async (e, t, n) => {
  const i = e.get(f0),
    r = e.get(nr),
    s = axe(e, t, n?.ownerAgentId);
  if (!s) return {
    success: !1,
    error: "Browser tab not found"
  };
  if (r.isGlass) return n?.preserveFocus === !0 ? i.getView(s) ? (i.setLastInteractedViewId(s), {
    success: !0
  }) : {
    success: !1,
    error: "Browser tab not found"
  } : (await e.get(Wn).executeCommand("glass.activateBrowserTab", {
    browserId: s
  }), i.setActiveViewId(s), i.setLastInteractedViewId(s), {
    success: !0
  });
  const o = e.get(ys);
  for (const a of o.groups) for (const c of a.editors) if (c instanceof bb && c.browserId === s) return i.setActiveViewId(s), i.setLastInteractedViewId(s), await a.openEditor(c, {
    pinned: !0
  }), {
    success: !0
  };
  return {
    success: !1,
    error: "Browser tab not found"
  };
}), xi.registerCommand("cursor.browserView.newTab", async (e, t, n) => {
  const i = e.get(f0),
    r = e.get(B8),
    s = e.get(y2e),
    o = e.get(nr),
    a = typeof t == "string" ? t : void 0,
    c = n?.preserveFocus ?? !1,
    l = n?.agentId ?? r.getActiveAgentId(),
    u = r.getActiveAgentId();
  bkm(e, a, n?.trackingId);
  const h = V$e();
  if (s.setBrowserOwner(h, l), o.isGlass) {
    const b = e.get(Wn),
      y = e.get(kC),
      w = e.get(Gn),
      E = !a && !c,
      x = c || l !== void 0 && l !== u,
      A = x && c ? !1 : void 0;
    if (_km(e, n?.trackingId), await b.executeCommand("glass.openBrowserTab", {
      url: a,
      preserveFocus: c,
      inactive: x,
      focusOmnibar: x ? !1 : E,
      browserId: h,
      agentId: l,
      agentControlled: !0,
      reveal: A
    }), x) return await YHS({
      browserViewStore: i,
      layoutService: y,
      logService: w,
      browserId: h,
      url: a
    }), {
      success: !0,
      browserId: h
    };
    const M = await vkm(i, h);
    if (!M) throw new Error(`[cursor.browserView.newTab] Timed out waiting for glass browser view: ${h}`);
    let D = !1;
    return a && !M.getURL() && (M.navigate(a), D = !0), i.setLastInteractedViewId(h), D ? await nFe(M) : a && M.getTabState()?.isLoading && (await nFe(M)), {
      success: !0,
      browserId: h
    };
  }
  const p = e.get(hn),
    f = e.get(wt).createInstance(bb, h, a, void 0),
    v = n?.position === "side" ? cb : f1;
  if (_km(e, n?.trackingId), await p.openEditor(f, {
    pinned: !0,
    preserveFocus: c
  }, v), i.setLastInteractedViewId(h), a) {
    const b = i.getView(h);
    b && (await nFe(b));
  }
  return {
    success: !0,
    browserId: h
  };
}), xi.registerCommand("cursor.browserView.closeTab", async (e, t, n) => {
  const i = e.get(f0),
    r = axe(e, t, n?.ownerAgentId);
  if (!r) return {
    success: !1,
    error: "No browser tab to close"
  };
  if (e.get(nr).isGlass) {
    const c = await e.get(Wn).executeCommand("glass.closeBrowserTab", {
      browserId: r
    });
    return c?.success ? c : i.isHeadless(r) && i.getView(r) ? (await i.destroyView(r), {
      success: !0
    }) : c ?? {
      success: !1,
      error: "Browser tab not found"
    };
  }
  const o = e.get(ys);
  for (const a of o.groups) for (const c of a.editors) if (c instanceof bb && c.browserId === r) return await a.closeEditor(c), {
    success: !0
  };
  return i.isHeadless(r) && i.getView(r) ? (await i.destroyView(r), {
    success: !0
  }) : {
    success: !1,
    error: "Browser tab not found"
  };
}), xi.registerCommand("cursor.browserView.newHeadlessTab", async (e, t, n, i) => {
  const r = e.get(f0),
    s = e.get(B8),
    o = n ?? V$e(),
    a = i ?? s.getActiveAgentId(),
    {
      manager: c
    } = await Zva(e, o, a);
  return r.setLastInteractedViewId(o), t && (c.navigate(t), await nFe(c)), {
    success: !0,
    browserId: o
  };
}), xi.registerCommand("cursor.browserView.isHeadless", async (e, t, n) => {
  const i = e.get(f0);
  return pnn(e, t, n?.ownerAgentId) ? i.isHeadless(t) : !1;
}), xi.registerCommand("cursor.browserView.showHeadlessTab", async (e, t, n) => {
  const i = e.get(f0);
  if (!pnn(e, t, n?.ownerAgentId)) return {
    success: !1,
    error: "Browser view not found"
  };
  if (!i.isHeadless(t)) return {
    success: !1,
    error: "Tab is not headless"
  };
  const r = i.getView(t);
  if (!r) return {
    success: !1,
    error: "Browser view not found"
  };
  if (r.setContainerZIndex(0), i.setHeadless(t, !1), e.get(nr).isGlass) {
    await e.get(Wn).executeCommand("glass.activateBrowserTab", {
      browserId: t
    });
    const p = i.getHeadlessContainer(t);
    return p && (p.remove(), i.setHeadlessContainer(t, void 0)), r.setPaneVisible(!0), rn.dispatchEvent(new Event("resize")), {
      success: !0
    };
  }
  const o = e.get(hn),
    a = e.get(wt),
    c = r.getURL(),
    l = a.createInstance(bb, t, c, void 0);
  await o.openEditor(l, {
    pinned: !0
  });
  const u = i.getHeadlessContainer(t);
  return u && (u.remove(), i.setHeadlessContainer(t, void 0)), r.setPaneVisible(!0), rn.dispatchEvent(new Event("resize")), {
    success: !0
  };
}), xi.registerCommand("cursor.browserView.focusOrShowTab", async (e, t, n, i) => {
  const r = e.get(f0),
    s = e.get(nr);
  if (!pnn(e, t, i?.ownerAgentId)) return {
    success: !1,
    error: "Browser view not found"
  };
  if (s.isGlass) {
    const f = r.getView(t);
    if (!f) return {
      success: !1,
      error: "Browser view not found"
    };
    const v = r.isHeadless(t);
    if (v && r.setHeadless(t, !1), f.setThumbnailContainer(null), await e.get(Wn).executeCommand("glass.activateBrowserTab", {
      browserId: t
    }), v) {
      const y = r.getHeadlessContainer(t);
      y && (y.remove(), r.setHeadlessContainer(t, void 0)), f.setPaneVisible(!1);
    }
    return f.setPaneVisible(!0), r.setLastInteractedViewId(t), rn.dispatchEvent(new Event("resize")), f.focus(), {
      success: !0
    };
  }
  const o = e.get(hn),
    a = e.get(ys),
    c = e.get(wt),
    l = e.get(kC);
  for (const f of a.groups) for (const v of f.editors) if (v instanceof bb && v.browserId === t) {
    const b = r.isHeadless(t),
      y = r.getView(t);
    if (b) {
      r.setHeadless(t, !1), y && (y.setPaneVisible(!1), y.setPaneVisible(!0));
      const w = Ii(l.getContainer(rn));
      w.requestAnimationFrame(() => {
        w.requestAnimationFrame(() => {
          const E = r.getHeadlessContainer(t);
          E && (E.remove(), r.setHeadlessContainer(t, void 0));
        });
      });
    }
    return await f.openEditor(v, {
      pinned: !0,
      activation: YU.ACTIVATE
    }), r.setLastInteractedViewId(t), y?.focus(), {
      success: !0
    };
  }
  const u = r.getView(t);
  if (!u) return {
    success: !1,
    error: "Browser view not found"
  };
  const h = u.getURL(),
    p = r.isHeadless(t);
  p && r.setHeadless(t, !1), u.setThumbnailContainer(null);
  const g = c.createInstance(bb, t, h, n);
  if (await o.openEditor(g, {
    pinned: !0,
    activation: YU.ACTIVATE
  }), p) {
    const f = Ii(l.getContainer(rn));
    f.requestAnimationFrame(() => {
      f.requestAnimationFrame(() => {
        const v = r.getHeadlessContainer(t);
        v && (v.remove(), r.setHeadlessContainer(t, void 0));
      });
    });
  }
  return p && u.setPaneVisible(!1), u.setPaneVisible(!0), r.setLastInteractedViewId(t), rn.dispatchEvent(new Event("resize")), u.focus(), {
    success: !0
  };
}), xi.registerCommand("cursor.browserView.hideTab", async (e, t, n) => {
  const i = e.get(f0),
    r = e.get(kC);
  if (!pnn(e, t, n?.ownerAgentId)) return {
    success: !1,
    error: "Browser view not found"
  };
  const s = i.getView(t);
  if (!s) return {
    success: !1,
    error: "Browser view not found"
  };
  const o = rn.document.createElement("div");
  return o.style.cssText = Yva(), Kva(r).appendChild(o), await s.attachToContainer(o), s.setPaneVisible(!0), s.setContainerZIndex(-1), i.setHeadless(t, !0), i.setHeadlessContainer(t, o), {
    success: !0
  };
}), xi.registerCommand("cursor.browserView.updateScreenshot", (e, t, n, i) => {
  e.get(NUn).updateScreenshot(t, n, i);
}), xi.registerCommand("cursor.browserView.setLocked", (e, t, n, i) => {
  const r = e.get(f0),
    s = axe(e, t, i?.ownerAgentId);
  return s ? (r.setLocked(s, n), {
    success: !0,
    viewId: s,
    locked: n
  }) : {
    success: !1,
    error: "No browser view available"
  };
}), xi.registerCommand("cursor.browserView.isLocked", (e, t, n) => {
  const i = e.get(f0),
    r = axe(e, t, n?.ownerAgentId);
  return r ? i.isLocked(r) : !1;
}), xi.registerCommand("cursor.browserView.configureDialogHandling", async (e, t) => (await l1r(e, zva(e, t), t.viewId)) ? {
  success: !0,
  configured: !0,
  action: t.accept ? "accept" : "dismiss",
  promptText: t.promptText
} : {
  success: !1,
  error: "No browser view available"
}), xi.registerCommand("cursor.browserView.sendCDPCommand", async (e, t, n, i, r) => {
  const {
    manager: s
  } = await ect(e, EGe(e, r), i);
  return s.sendCDPCommand(t, n);
}), xi.registerCommand("cursor.browserView.clearAgentDeviceEmulation", async (e, t, n) => {
  const r = e.get(f0).getView(t);
  return r ? pnn(e, t, n?.ownerAgentId) ? (await r.clearAgentDeviceEmulation(), {
    success: !0
  }) : {
    success: !1,
    error: "Browser view is owned by another agent"
  } : {
    success: !1,
    error: "Browser view not found"
  };
}), xi.registerCommand("cursor.browserView.setRecordingType", (e, t, n, i) => {
  const r = e.get(f0),
    s = axe(e, t, i?.ownerAgentId);
  return s ? (r.setRecordingType(s, n), {
    success: !0,
    viewId: s,
    recordingType: n
  }) : {
    success: !1,
    error: "No browser view available"
  };
}), xi.registerCommand("cursor.browserView.getRecordingType", (e, t, n) => {
  const i = e.get(f0),
    r = axe(e, t, n?.ownerAgentId);
  return r ? i.getRecordingType(r) : null;
}), I(), wi(), I(), nt(), Mn(), Na(), I1();
var Qva = vn("browserOriginAllowlistService"),
  Jva = class {
    constructor(e, t) {
      this.adminSettingsService = e, this.reactiveStorageService = t;
    }
    ensureNavigationAllowed(e) {
      let t;
      try {
        t = new URL(e);
      } catch {}
      if (t?.protocol === "file:") throw new Error("Security restriction: file:// URLs are not allowed. The browser navigation tool can only access web URLs (http:// or https://). If you need to view local files, use the file reading tools instead.");
      const n = this.getPolicy();
      if (!n.enforce) return;
      const i = this.tryGetOrigin(e);
      if (!i) throw new Error("Invalid URL provided to browser_navigate");
      if (!this.isOriginAllowed(i, n.allowlist)) throw new Error(`Navigation to ${i} is blocked by administrator settings. Allowed origins: ${n.description}`);
    }
    ensurePageOriginAllowed(e, t) {
      if (t) {
        let r;
        try {
          r = new URL(t);
        } catch {}
        if (r?.protocol === "file:") throw new Error(`Security restriction: Browser tool ${e} cannot be used on file:// URLs. Only web URLs (http:// or https://) are allowed.`);
      }
      const n = this.getPolicy();
      if (!n.enforce) return;
      if (!t) throw new Error(`Browser tool ${e} is blocked because the current page origin cannot be determined. Allowed origins: ${n.description}`);
      const i = this.tryGetOrigin(t);
      if (!i) throw new Error(`Browser tool ${e} is blocked because the current page URL is invalid. Allowed origins: ${n.description}`);
      if (!this.isOriginAllowed(i, n.allowlist)) throw new Error(`Browser tool ${e} is blocked on origin ${i} by administrator settings. Allowed origins: ${n.description}`);
    }
    getPolicy() {
      const t = (this.adminSettingsService.getCached().browserOriginAllowlist ?? []).map(s => s.trim()).filter(s => s.length > 0),
        n = this.adminSettingsService.getBrowserFeaturesForCurrentIdentity() === !0,
        i = this.reactiveStorageService.applicationUserPersistentStorage.isEnterprise;
      return {
        enforce: n && t.length > 0 && i !== !1,
        allowlist: t,
        description: t.join(", ")
      };
    }
    tryGetOrigin(e) {
      try {
        return new URL(e).origin;
      } catch {
        return;
      }
    }
    isOriginAllowed(e, t) {
      return t.some(n => {
        if (n.includes("*")) {
          const i = n.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
          return new RegExp(`^${i}$`).test(e);
        }
        return n === e;
      });
    }
  };
Jva = re([C(0, kw), C(1, Co)], Jva), un(Qva, Jva, 0), xi.registerCommand("cursor.browserOriginAllowlist.ensureNavigationAllowed", (e, t) => {
  const n = e.get(Qva),
    i = typeof t == "string" ? t : t?.url;
  if (typeof i != "string" || i.length === 0) throw new Error("A URL must be provided to validate navigation.");
  n.ensureNavigationAllowed(i);
}), xi.registerCommand("cursor.browserOriginAllowlist.ensurePageOriginAllowed", (e, t) => {
  const n = e.get(Qva),
    i = typeof t == "object" && t?.toolName ? t.toolName : "browser_tool";
  let r;
  typeof t == "string" ? r = t : typeof t == "object" && t && (r = t.url ?? t.origin), n.ensurePageOriginAllowed(i, r);
}), I(), wi(), j$e(), xi.registerCommand(UQh, (e, t) => {
  e.get(_2e).openBuyCredits({
    entrypoint: typeof t?.entrypoint == "string" ? t.entrypoint : void 0
  });
}), I(), A_(), we(), wz(), rl(), G$e(), j$e();
function kkm(e) {
  return i5o(e) || uH_(e);
}
function XHS(e, t) {
  const n = [];
  for (const i of e.getLoadedComposers()) {
    const r = e.getHandleIfLoaded(i);
    if (r === void 0) continue;
    const s = kkm(r.data.submitErrorDetails?.error),
      o = e.getLastAiBubbleId(r),
      a = o !== void 0 && kkm(r.data.conversationMap[o]?.errorDetails?.error);
    !s && !a || (Im(i) && t.dismissCloudAgentError(i), s && r.setData("submitErrorDetails", void 0), o !== void 0 && a && e.updateComposerBubble(r, o, {
      errorDetails: void 0
    }), n.push(i));
  }
  return n;
}
var Jzn = class extends Ee {
  constructor(e, t, n) {
    super(), this._register(e.onDidPurchaseCredits(() => {
      XHS(t, n);
    }));
  }
};
Jzn.ID = "workbench.contrib.unifiedSkuWeeklyLimitErrors", Jzn = re([C(0, _2e), C(1, Qs), C(2, kz)], Jzn), KYt(), Mit(), Bcr(), sVt(), uDo(), FUn(), Bzi(), Wcr(), HNe(), EKt(), Rae(), I(), we(), wm(), ut(), pr(), Vn(), us(), W0(), BA(), Nc(), hlr(), Yw();
var e_a = class extends jx {
  constructor(e, t, n, i, r) {
    super(QZp, e, t, n), this.workspaceInstanceService = i, this.workspaceCollectionService = r, this.rendering = this._register(new on());
  }
  createEditor(e) {}
  async setInput(e, t, n, i) {
    await super.setInput(e, t, n, i), this.rendering.clear();
    const {
        renderVoiceCallTranscript: r
      } = await Promise.resolve().then(() => (arb(), WSp)),
      s = this.getContainer();
    s === void 0 || i.isCancellationRequested || this.input !== e || (this.rendering.value = r(s, {
      call: e.call,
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
e_a = re([C(1, Gr), C(2, _n), C(3, YUn), C(4, oz)], e_a), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(e_a, QZp, k(5265, null)), [new uc(GIe)]), yn.as(Bh.EditorFactory).registerEditorSerializer(GIe.ID, s8y), one(), j$e(), _$e(), I(), Mn(), nt(), Xn();
var ZHS = Zu("workerLineTokenizationService"),
  t_a = class {
    constructor(e, t) {
      this.textMateService = e, this.logService = t, this.disabled = !1;
    }
    async tokenizeLines(e, t) {
      if (!this.disabled) try {
        return (await this.textMateService.tokenizeLinesInWorker(e, t)) ?? void 0;
      } catch (n) {
        this.disabled = !0, this.logService.warn("[WorkerLineTokenization] worker failed; tokenizing on the main thread", n);
        return;
      }
    }
  };
t_a = re([C(0, Jtn), C(1, Gn)], t_a), un(ZHS, t_a, 1, 1), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(YAt, YAt.ID, k(5257, null)), [new uc(eS)]), yn.as(Bh.EditorFactory).registerEditorSerializer(eS.ID, _pa);
var eKn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._register(e.registerEditor(`${ft.composer}:/**`, {
      id: YAt.ID,
      label: k(5258, null),
      priority: _b.builtin
    }, {
      canSupportResource: r => r?.scheme === ft.composer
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
          } of n.findEditors(r)) if (a instanceof eS && !a.isDisposed()) return {
            editor: a,
            options: s
          };
        }
        return {
          editor: t.createInstance(eS, r.path),
          options: s
        };
      }
    }));
  }
};
eKn.ID = "workbench.contrib.composerEditorResolver", eKn = re([C(0, Vx), C(1, wt), C(2, hn), C(3, zr)], eKn), ls(eKn.ID, eKn, ds.BlockStartup);
var tKn = class {
  constructor(e) {}
};