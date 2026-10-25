lti = re([C(3, Jo), C(4, qt), C(5, fH), C(6, wt), C(7, Gr), C(8, _n), C(9, Vc), C(10, Tn), C(11, ec), C(12, ys), C(13, hn), C(14, hu), C(15, Yr), C(16, Wn), C(17, _a), C(18, iE), C(19, d9), C(20, Gn), C(21, Yo), C(22, zr), C(23, Xs), C(24, Ko), C(25, Fte), C(26, GM)], lti);
var T3a = class extends lti {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D) {
    super("workbench.parts.titlebar", rn, "main", e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D);
  }
};
T3a = re([C(0, Jo), C(1, qt), C(2, fH), C(3, wt), C(4, Gr), C(5, _n), C(6, Vc), C(7, Tn), C(8, ec), C(9, ys), C(10, hn), C(11, hu), C(12, Yr), C(13, Wn), C(14, _a), C(15, iE), C(16, d9), C(17, Gn), C(18, Yo), C(19, zr), C(20, Xs), C(21, Ko), C(22, Fte), C(23, GM)], T3a);
var uti = class extends lti {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F) {
    const H = uti.COUNTER++;
    super(`workbench.parts.auxiliaryTitle.${H}`, Ii(e), t, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F), this.container = e, this.mainTitlebar = n;
  }
  get height() {
    return this.minimumHeight;
  }
  get preventZoom() {
    return !this.mainTitlebar.hasZoomableElements;
  }
};
uti.COUNTER = 1, uti = re([C(3, Jo), C(4, qt), C(5, fH), C(6, wt), C(7, Gr), C(8, _n), C(9, Vc), C(10, Tn), C(11, ec), C(12, ys), C(13, hn), C(14, hu), C(15, Yr), C(16, Wn), C(17, _a), C(18, iE), C(19, d9), C(20, Gn), C(21, Yo), C(22, zr), C(23, Xs), C(24, Ko), C(25, Fte), C(26, GM)], uti), e9(), uz(), ea(), Gc(), $i(), wo(), Ks(), Ul(), ep(), I(), zo(), ni(), dn(), FR(), qn(), tr(), ao(), Hp(), Sn(), xu(), l4(), Vn(), Ul(), QS(), wi(), nvt(), yu(), mm(), uz();
var E3a = class extends afm {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y) {
    super(e, t, n, i, r, s, o, a, c, l, u, h, g, v, b, y), this.menubarService = p, this.nativeHostService = f, (async () => (this.recentlyOpened = await this.workspacesService.getRecentlyOpened(), this.doUpdateMenubar()))(), this.registerListeners();
  }
  setupMainMenu() {
    super.setupMainMenu();
    for (const e of Object.keys(this.topLevelTitles)) {
      const t = this.menus[e];
      t && this.mainMenuDisposables.add(t.onDidChange(() => this.updateMenubar()));
    }
  }
  doUpdateMenubar() {
    if (!this.hostService.hasFocus) return;
    const e = {
      menus: {},
      keybindings: {}
    };
    this.getMenubarMenus(e) && this.menubarService.updateMenubar(this.nativeHostService.windowId, e);
  }
  onDidChangeWindowFocus(e) {
    super.onDidChangeWindowFocus(e), e && queueMicrotask(() => this.menuUpdater.schedule(0));
  }
  getMenubarMenus(e) {
    if (!e) return !1;
    e.keybindings = this.getAdditionalKeybindings();
    for (const t of Object.keys(this.topLevelTitles)) {
      const n = this.menus[t];
      if (n) {
        const i = {
            items: []
          },
          r = yse(n.getActions({
            shouldForwardArgs: !0
          }));
        if (this.populateMenuItems(r, i, e.keybindings), i.items.length === 0) return !1;
        e.menus[t] = i;
      }
    }
    return !0;
  }
  populateMenuItems(e, t, n) {
    for (const i of e) if (i instanceof Jc) t.items.push({
      id: "vscode.menubar.separator"
    });else if (i instanceof iv || i instanceof d2) {
      const r = typeof i.item.title == "string" ? i.item.title : i.item.title.mnemonicTitle ?? i.item.title.value;
      if (i instanceof d2) {
        const s = {
          items: []
        };
        if (this.populateMenuItems(i.actions, s, n), s.items.length > 0) {
          const o = {
            id: i.id,
            label: r,
            submenu: s
          };
          t.items.push(o);
        }
      } else {
        if (i.id === qxt.ID) {
          const o = this.getOpenRecentActions().map(this.transformOpenRecentAction);
          t.items.push(...o);
        }
        const s = {
          id: i.id,
          label: r
        };
        i.item.source?.id && (s.sourceId = i.item.source.id), shs(i.item.toggled) && (s.label = i.item.toggled.mnemonicTitle ?? i.item.toggled.title ?? r), i.checked && (s.checked = !0), i.enabled || (s.enabled = !1), n[i.id] = this.getMenubarKeybinding(i.id), t.items.push(s);
      }
    }
  }
  transformOpenRecentAction(e) {
    return e instanceof Jc ? {
      id: "vscode.menubar.separator"
    } : {
      id: e.id,
      uri: e.uri,
      remoteAuthority: e.remoteAuthority,
      enabled: e.enabled,
      label: e.label
    };
  }
  getAdditionalKeybindings() {
    const e = {};
    if (Di) {
      const t = this.getMenubarKeybinding("workbench.action.quit");
      t && (e["workbench.action.quit"] = t);
    }
    return e;
  }
  getMenubarKeybinding(e) {
    const t = this.lookupMenuKeybinding(e);
    if (!t) return;
    const n = t.getElectronAccelerator();
    if (n) return {
      label: n,
      userSettingsLabel: t.getUserSettingsLabel() ?? void 0
    };
    const i = t.getLabel();
    if (i) return {
      label: i,
      isNative: !1,
      userSettingsLabel: t.getUserSettingsLabel() ?? void 0
    };
  }
};
E3a = re([C(0, hu), C(1, JD), C(2, Tn), C(3, Yr), C(4, qt), C(5, pc), C(6, GM), C(7, _n), C(8, pi), C(9, sg), C(10, yv), C(11, Cm), C(12, hHm), C(13, ec), C(14, yd), C(15, Wn), C(16, _a), C(17, d9)], E3a), rNe();
var NMr = class extends lti {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H) {
    super(e, t, n, i, r, s, o, a, c, l, u, h, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H), this.nativeHostService = p, this.tahoeOrNewer = pts(s.os.release);
  }
  get minimumHeight() {
    return Di ? ZSo / (this.preventZoom ? aee(Ii(this.element)) : 1) : super.minimumHeight;
  }
  get maximumHeight() {
    return this.minimumHeight;
  }
  get macTitlebarSize() {
    return this.tahoeOrNewer ? 32 : 28;
  }
  onMenubarVisibilityChanged(e) {
    (Ho || ff) && this.currentMenubarVisibility === "toggle" && e && this.dragRegion && (xp(this.dragRegion), setTimeout(() => Jg(this.dragRegion), 50)), super.onMenubarVisibilityChanged(e);
  }
  onConfigurationChanged(e) {
    super.onConfigurationChanged(e), e.affectsConfiguration("window.doubleClickIconToClose") && this.appIcon && this.onUpdateAppIconDragBehavior();
  }
  onUpdateAppIconDragBehavior() {
    this.configurationService.getValue("window.doubleClickIconToClose") && this.appIcon ? this.appIcon.style["-webkit-app-region"] = "no-drag" : this.appIcon && (this.appIcon.style["-webkit-app-region"] = "drag");
  }
  installMenubar() {
    super.installMenubar(), !this.menubar && this.customMenubar.value && this._register(this.customMenubar.value.onFocusStateChange(e => this.onMenubarFocusChanged(e)));
  }
  onMenubarFocusChanged(e) {
    (Ho || ff) && this.currentMenubarVisibility !== "compact" && this.dragRegion && (e ? xp(this.dragRegion) : Jg(this.dragRegion));
  }
  createContentArea(e) {
    const t = super.createContentArea(e),
      n = Ii(e),
      i = CU(n);
    if ((Di || E8(this.configurationService)) && this._register(this.instantiationService.createInstance(E3a)), this.appIcon && (this.onUpdateAppIconDragBehavior(), this._register(Yt(this.appIcon, On.DBLCLICK, () => {
      this.nativeHostService.closeWindow({
        targetWindowId: i
      });
    }))), !E8(this.configurationService) && !sQi(this.configurationService) && this.windowControlsContainer) {
      const r = Ze(this.windowControlsContainer, ze("div.window-icon.window-minimize" + Ft.asCSSSelector(Oe.chromeMinimize)));
      this._register(Yt(r, On.CLICK, () => {
        this.nativeHostService.minimizeWindow({
          targetWindowId: i
        });
      })), this.maxRestoreControl = Ze(this.windowControlsContainer, ze("div.window-icon.window-max-restore")), this._register(Yt(this.maxRestoreControl, On.CLICK, async () => (await this.nativeHostService.isMaximized({
        targetWindowId: i
      })) ? this.nativeHostService.unmaximizeWindow({
        targetWindowId: i
      }) : this.nativeHostService.maximizeWindow({
        targetWindowId: i
      })));
      const s = Ze(this.windowControlsContainer, ze("div.window-icon.window-close" + Ft.asCSSSelector(Oe.chromeClose)));
      this._register(Yt(s, On.CLICK, () => {
        this.nativeHostService.closeWindow({
          targetWindowId: i
        });
      })), this.resizer = Ze(this.rootContainer, ze("div.resizer")), this._register(It.runAndSubscribe(this.layoutService.onDidChangeWindowMaximized, ({
        windowId: o,
        maximized: a
      }) => {
        o === i && this.onDidChangeWindowMaximized(a);
      }, {
        windowId: i,
        maximized: this.layoutService.isWindowMaximized(n)
      }));
    }
    return Ho && !E8(this.configurationService) && this._register(this.nativeHostService.onDidTriggerWindowSystemContextMenu(({
      windowId: r,
      x: s,
      y: o
    }) => {
      if (i !== r) return;
      const a = aee(Ii(this.element));
      this.onContextMenu(new MouseEvent(On.MOUSE_UP, {
        clientX: s / a,
        clientY: o / a
      }), Le.TitleBarContext);
    })), t;
  }
  onDidChangeWindowMaximized(e) {
    this.maxRestoreControl && (e ? (this.maxRestoreControl.classList.remove(...Ft.asClassNameArray(Oe.chromeMaximize)), this.maxRestoreControl.classList.add(...Ft.asClassNameArray(Oe.chromeRestore))) : (this.maxRestoreControl.classList.remove(...Ft.asClassNameArray(Oe.chromeRestore)), this.maxRestoreControl.classList.add(...Ft.asClassNameArray(Oe.chromeMaximize)))), this.resizer && (e ? xp(this.resizer) : Jg(this.resizer));
  }
  updateStyles() {
    super.updateStyles(), this.element && sQi(this.configurationService) && (!this.cachedWindowControlStyles || this.cachedWindowControlStyles.bgColor !== this.element.style.backgroundColor || this.cachedWindowControlStyles.fgColor !== this.element.style.color) && this.nativeHostService.updateWindowControls({
      targetWindowId: CU(Ii(this.element)),
      backgroundColor: this.element.style.backgroundColor,
      foregroundColor: this.element.style.color
    });
  }
  layout(e, t) {
    if (super.layout(e, t), sQi(this.configurationService)) {
      const n = Math.round(t * aee(Ii(this.element)));
      n !== this.cachedWindowControlHeight && (this.cachedWindowControlHeight = n, this.nativeHostService.updateWindowControls({
        targetWindowId: CU(Ii(this.element)),
        height: n
      }));
    }
  }
};
NMr = re([C(3, Jo), C(4, qt), C(5, yv), C(6, wt), C(7, Gr), C(8, _n), C(9, Vc), C(10, Tn), C(11, ec), C(12, yd), C(13, ys), C(14, hn), C(15, hu), C(16, Yr), C(17, Wn), C(18, _a), C(19, iE), C(20, d9), C(21, Gn), C(22, Yo), C(23, zr), C(24, Xs), C(25, Ko), C(26, Fte), C(27, GM)], NMr);
var I3a = class extends NMr {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L) {
    super("workbench.parts.titlebar", rn, "main", e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L);
  }
};
I3a = re([C(0, Jo), C(1, qt), C(2, yv), C(3, wt), C(4, Gr), C(5, _n), C(6, Vc), C(7, Tn), C(8, ec), C(9, yd), C(10, ys), C(11, hn), C(12, hu), C(13, Yr), C(14, Wn), C(15, _a), C(16, iE), C(17, d9), C(18, Gn), C(19, Yo), C(20, zr), C(21, Xs), C(22, Ko), C(23, Fte), C(24, GM)], I3a);
var dti = class extends NMr {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H) {
    const B = dti.COUNTER++;
    super(`workbench.parts.auxiliaryTitle.${B}`, Ii(e), t, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H), this.container = e, this.mainTitlebar = n;
  }
  get height() {
    return this.minimumHeight;
  }
  get preventZoom() {
    return !this.mainTitlebar.hasZoomableElements;
  }
};
dti.COUNTER = 1, dti = re([C(3, Jo), C(4, qt), C(5, yv), C(6, wt), C(7, Gr), C(8, _n), C(9, Vc), C(10, Tn), C(11, ec), C(12, yd), C(13, ys), C(14, hn), C(15, hu), C(16, Yr), C(17, Wn), C(18, _a), C(19, iE), C(20, d9), C(21, Gn), C(22, Yo), C(23, zr), C(24, Xs), C(25, Ko), C(26, Fte), C(27, GM)], dti);
var WJk = class extends C3a {
  createMainTitlebarPart() {
    return this.instantiationService.createInstance(I3a);
  }
  doCreateAuxiliaryTitlebarPart(e, t) {
    return this.instantiationService.createInstance(dti, e, t, this.mainPart);
  }
};
un(men, WJk, 0), I(), Ct(), Ul(), Mn(), xu(), jr(), AF(), we(), nt(), Jt(), dw(), ro(), ea();
var x3a = class extends wMr {
  constructor(e, t) {
    super(e.window.id, t);
  }
};
x3a = re([C(0, yv), C(1, YN)], x3a);
var OMr = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.nativeHostService = e, this.labelService = t, this.environmentService = n, this.instantiationService = i, this._nativeWindowHandleCache = new Map(), this.onDidChangeFocus = It.latch(It.any(It.map(It.filter(this.nativeHostService.onDidFocusMainOrAuxiliaryWindow, r => Ngt(r), this._store), () => this.hasFocus, this._store), It.map(It.filter(this.nativeHostService.onDidBlurMainOrAuxiliaryWindow, r => Ngt(r), this._store), () => this.hasFocus, this._store), It.map(this.onDidChangeActiveWindow, () => this.hasFocus, this._store)), void 0, this._store), this.onDidChangeFullScreen = It.filter(this.nativeHostService.onDidChangeWindowFullScreen, r => Ngt(r.windowId), this._store);
  }
  async cursorRunActionInWindow(e) {
    return this.nativeHostService.runActionInWindow(e);
  }
  async cursorOpenWindow(e, t) {
    const n = await this.nativeHostService.openWindow(e, t);
    return n.length > 0 && this.trackWorkspaceOpenIntents(e, t), n;
  }
  async cursorFocusWindow(e) {
    return this.nativeHostService.focusWindow({
      targetWindowId: e
    });
  }
  async cursorFocusOrOpenEditorWindow() {
    return this.nativeHostService.cursorFocusOrOpenEditorWindow();
  }
  async cursorGetWindows(e) {
    return e ? (await this.nativeHostService.getWindows({
      includeAuxiliaryWindows: !1
    })).filter(n => n.workspace?.id === e) : [];
  }
  async cursorConvertHeicToPng(e) {
    return this.nativeHostService.convertHeicToPng(e);
  }
  async cursorHasWSLFeatureInstalled() {
    return this.nativeHostService.hasWSLFeatureInstalled();
  }
  async cursorHasExternalProtocolHandler(e) {
    return this.nativeHostService.hasExternalProtocolHandler(e);
  }
  async cursorGetWSLDistros() {
    return this.nativeHostService.getWSLDistros();
  }
  async cursorGetWindowPosition() {
    return this.nativeHostService.getActiveWindowPosition();
  }
  async cursorPositionWindow(e) {
    return this.nativeHostService.positionWindow(e);
  }
  cursorGetMainWindowId() {
    return this.nativeHostService.windowId;
  }
  get hasFocus() {
    return _C().hasFocus();
  }
  async hadLastFocus() {
    const e = await this.nativeHostService.getActiveWindowId();
    return typeof e > "u" ? !1 : e === this.nativeHostService.windowId;
  }
  get onDidChangeActiveWindow() {
    const e = this._register(new be());
    return this._register(It.filter(this.nativeHostService.onDidFocusMainOrAuxiliaryWindow, t => Ngt(t), this._store)(t => e.fire(t))), this._register(TU(({
      window: t,
      disposables: n
    }) => {
      n.add(pMe(t, () => {
        const i = t.document.hasFocus();
        return i && e.fire(t.vscodeWindowId), i;
      }, 100, 20));
    })), It.latch(e.event, void 0, this._store);
  }
  openWindow(e, t) {
    return Array.isArray(e) ? this.doOpenWindow(e, t) : this.doOpenEmptyWindow(e);
  }
  async doOpenWindow(e, t) {
    this.trackWorkspaceOpenIntents(e, t);
    const n = this.environmentService.remoteAuthority;
    n && (e.forEach(i => i.label = i.label || this.getRecentLabel(i)), t?.remoteAuthority === void 0 && (t = t ? {
      ...t,
      remoteAuthority: n
    } : {
      remoteAuthority: n
    })), await this.nativeHostService.openWindow(e, t);
  }
  trackWorkspaceOpenIntents(e, t) {
    try {
      this.instantiationService.invokeFunction(n => {
        const i = n.get(Yo);
        KGy(e, t, r => i.trackEvent("client.workspace_open_intent", r));
      });
    } catch {}
  }
  getRecentLabel(e) {
    return Bph(e) ? this.labelService.getWorkspaceLabel(e.folderUri, {
      verbose: 2
    }) : nQi(e) ? this.labelService.getWorkspaceLabel({
      id: "",
      configPath: e.workspaceUri
    }, {
      verbose: 2
    }) : this.labelService.getUriLabel(e.fileUri, {
      appendWorkspaceSuffix: !0
    });
  }
  async doOpenEmptyWindow(e) {
    const t = this.environmentService.remoteAuthority;
    t && e?.remoteAuthority === void 0 && (e = e ? {
      ...e,
      remoteAuthority: t
    } : {
      remoteAuthority: t
    }), await this.nativeHostService.openWindow(e);
  }
  toggleFullScreen(e) {
    return this.nativeHostService.toggleFullScreen({
      targetWindowId: eee(e) ? e.vscodeWindowId : void 0
    });
  }
  async moveTop(e) {
    if (!(Y_n() <= 1)) return this.nativeHostService.moveWindowTop(eee(e) ? {
      targetWindowId: e.vscodeWindowId
    } : void 0);
  }
  getCursorScreenPoint() {
    return this.nativeHostService.getCursorScreenPoint();
  }
  focus(e, t) {
    return this.nativeHostService.focusWindow({
      force: t?.force,
      targetWindowId: CU(e)
    });
  }
  restart() {
    return this.nativeHostService.relaunch();
  }
  reload(e) {
    return this.nativeHostService.reload(e);
  }
  close() {
    return this.nativeHostService.closeWindow();
  }
  quit() {
    return this.nativeHostService.quit();
  }
  async withExpectedShutdown(e) {
    return await e();
  }
  getScreenshot() {
    return this.nativeHostService.getScreenshot();
  }
  async getNativeWindowHandle(e) {
    return this._nativeWindowHandleCache.has(e) || this._nativeWindowHandleCache.set(e, this.nativeHostService.getNativeWindowHandle(e)), this._nativeWindowHandleCache.get(e);
  }
};
re([Po], OMr.prototype, "onDidChangeActiveWindow", null), OMr = re([C(0, yd), C(1, pc), C(2, nr), C(3, wt)], OMr), un(ec, OMr, 1), un(yd, x3a, 1), I(), Sn(), Mn(), I(), Fo(), ii();
async function GJk(e, t, n) {
  if (t.isCancellationRequested) throw Pfe();
  const i = new AbortController(),
    r = t.onCancellationRequested(() => i.abort()),
    s = e.timeout ? AbortSignal.any([i.signal, AbortSignal.timeout(e.timeout)]) : i.signal;
  try {
    const o = {
      method: e.type || "GET",
      headers: jJk(e),
      body: e.data,
      signal: s
    };
    e.disableCache && (o.cache = "no-store");
    const a = await fetch(e.url || "", o);
    return {
      res: {
        statusCode: a.status,
        headers: VJk(a)
      },
      stream: nMe(Ai.wrap(new Uint8Array(await a.arrayBuffer())))
    };
  } catch (o) {
    throw n && !n() ? new Fvm() : o?.name === "AbortError" ? Pfe() : o?.name === "TimeoutError" ? new Error(`Fetch timeout: ${e.timeout}ms`) : o;
  } finally {
    r.dispose();
  }
}
function jJk(e) {
  if (e.headers || e.user || e.password || e.proxyAuthorization) {
    const t = new Headers();
    e: for (const n in e.headers) {
      switch (n.toLowerCase()) {
        case "user-agent":
        case "accept-encoding":
        case "content-length":
          continue e;
      }
      const i = e.headers[n];
      if (typeof i == "string") t.set(n, i);else if (Array.isArray(i)) for (const r of i) t.append(n, r);
    }
    return (e.user || e.password) && t.set("Authorization", "Basic " + btoa(`${e.user || ""}:${e.password || ""}`)), e.proxyAuthorization && t.set("Proxy-Authorization", e.proxyAuthorization), t;
  }
}
function VJk(e) {
  const t = Object.create(null);
  return e.headers.forEach((n, i) => {
    t[i] ? Array.isArray(t[i]) ? t[i].push(n) : t[i] = [t[i], n] : t[i] = n;
  }), t;
}
Xn(), ut();
var A3a = class extends n4b {
  constructor(e, t, n) {
    const i = n.createLogger("network", {
        name: k(13001, null),
        group: $xt
      }),
      r = new KFa(i);
    super(r), this.nativeHostService = e, this.configurationService = t, this._register(r);
  }
  async request(e, t) {
    return e.proxyAuthorization || (e.proxyAuthorization = this.configurationService.inspect("http.proxyAuthorization").userLocalValue), this.logAndRequest(e, () => GJk(e, t, () => navigator.onLine));
  }
  async resolveProxy(e) {
    return this.nativeHostService.resolveProxy(e);
  }
  async lookupAuthorization(e) {
    return this.nativeHostService.lookupAuthorization(e);
  }
  async lookupKerberosAuthorization(e) {
    return this.nativeHostService.lookupKerberosAuthorization(e);
  }
  async loadCertificates() {
    return this.nativeHostService.loadCertificates();
  }
};
A3a = re([C(0, yd), C(1, qt), C(2, c1)], A3a), un(Gae, A3a, 1), I(), Lp(), Qt(), qn(), Mn(), Fo(), Ct();
var DDt = class {
  constructor(e) {
    this.nativeHostService = e, this._onDidChangeClipboard = new be(), this.onDidChangeClipboard = this._onDidChangeClipboard.event;
  }
  async readImage() {
    return this.nativeHostService.readImage();
  }
  async writeImage(e) {
    return this.nativeHostService.writeClipboardImage(e);
  }
  async writeText(e, t) {
    return this._onDidChangeClipboard.fire(e), this.nativeHostService.writeClipboardText(e, t);
  }
  async readText(e) {
    return this.nativeHostService.readClipboardText(e);
  }
  async readFindText() {
    return Di ? this.nativeHostService.readClipboardFindText() : "";
  }
  async writeFindText(e) {
    if (Di) return this.nativeHostService.writeClipboardFindText(e);
  }
  async writeResources(e) {
    if (e.length) return this.nativeHostService.writeClipboardBuffer(DDt.FILE_FORMAT, this.resourcesToBuffer(e));
  }
  async readResources() {
    return this.bufferToResources(await this.nativeHostService.readClipboardBuffer(DDt.FILE_FORMAT));
  }
  async hasResources() {
    return this.nativeHostService.hasClipboard(DDt.FILE_FORMAT);
  }
  resourcesToBuffer(e) {
    return Ai.fromString(e.map(t => t.toString()).join(`
`));
  }
  bufferToResources(e) {
    if (!e) return [];
    const t = e.toString();
    if (!t) return [];
    try {
      return t.split(`
`).map(n => Ae.parse(n));
    } catch {
      return [];
    }
  }
};
DDt.FILE_FORMAT = "code/file-list", DDt = re([C(0, yd)], DDt), un(Fu, DDt, 2), I(), Mn(), I(), nt();
var qJk = vn("remoteImageService"),
  R3a = class {
    constructor(e) {
      this.nativeHostService = e;
    }
    fetchRemoteImage(e) {
      return this.nativeHostService.fetchRemoteImage(e);
    }
  };
R3a = re([C(0, yd)], R3a), un(qJk, R3a, 1), I(), zo(), Jt(), ka(), ao(), e_(), aT(), tr(), r$(), I(), I();
var zJk = "vscode:contextmenu",
  KJk = "vscode:onCloseContextMenu",
  YJk = 0;
function XJk(e, t, n) {
  const i = [],
    r = YJk++,
    s = `vscode:onContextMenu${r}`,
    o = (a, c, l) => {
      i[c]?.click?.(l);
    };
  $h.once(s, o), $h.once(KJk, (a, c) => {
    c === r && n?.();
  }), $h.send(zJk, r, e.map(a => WHm(a, i)), s, t);
}
function WHm(e, t) {
  const n = {
    id: t.length,
    label: e.label,
    type: e.type,
    accelerator: e.accelerator,
    checked: e.checked,
    enabled: typeof e.enabled == "boolean" ? e.enabled : !0,
    visible: typeof e.visible == "boolean" ? e.visible : !0
  };
  return t.push(e), Array.isArray(e.submenu) && (n.submenu = e.submenu.map(i => WHm(i, t))), n;
}
AF(), qn(), Sn(), I(), Jt(), zo(), Ct(), we(), mm(), ni(), dn(), ao(), tr(), I(), Jt(), ow(), zo(), ii(), we(), rf();
var ZJk = class {
  constructor(e, t, n) {
    this.contextViewService = e, this.notificationService = t, this.keybindingService = n, this.focusToReturn = null, this.lastContainer = null, this.block = null, this.blockDisposable = new on(), this.options = {
      blockMouse: !0
    };
  }
  configure(e) {
    this.options = e;
  }
  showContextMenu(e) {
    const t = e.getActions();
    if (!t.length) return;
    this.focusToReturn = mS();
    let n;
    const i = cu(e.domForShadowRoot) ? e.domForShadowRoot : void 0;
    this.contextViewService.showContextView({
      getAnchor: () => e.getAnchor(),
      canRelayout: !1,
      anchorAlignment: e.anchorAlignment,
      anchorAxisAlignment: e.anchorAxisAlignment,
      layer: e.layer,
      render: r => {
        this.lastContainer = r;
        const s = e.getMenuClassName ? e.getMenuClassName() : "";
        s && (r.className += " " + s), this.options.blockMouse && (this.block = r.appendChild(ze(".context-view-block")), this.block.style.position = "fixed", this.block.style.cursor = "initial", this.block.style.left = "0", this.block.style.top = "0", this.block.style.width = "100%", this.block.style.height = "100%", this.block.style.zIndex = "-1", this.blockDisposable.value = Yt(this.block, On.MOUSE_DOWN, l => l.stopPropagation()));
        const o = new We(),
          a = e.actionRunner || o.add(new fA());
        a.onWillRun(this.onActionRun, this, o), a.onDidRun(this.onDidActionRun, this, o), n = new Dpa(r, t, {
          actionViewItemProvider: e.getActionViewItem,
          context: e.getActionsContext ? e.getActionsContext() : null,
          actionRunner: a,
          getKeyBinding: e.getKeyBinding ? e.getKeyBinding : l => this.keybindingService.lookupKeybinding(l.id)
        }, chs), n.onDidCancel(() => this.contextViewService.hideContextView(!0), null, o), n.onDidBlur(() => this.contextViewService.hideContextView(!0), null, o);
        const c = Ii(r);
        return o.add(Yt(c, On.BLUR, () => this.contextViewService.hideContextView(!0))), o.add(Yt(c, On.MOUSE_DOWN, l => {
          if (l.defaultPrevented) return;
          const u = new sb(c, l);
          let h = u.target;
          if (!u.rightButton) {
            for (; h;) {
              if (h === r) return;
              h = h.parentElement;
            }
            this.contextViewService.hideContextView(!0);
          }
        })), T_(o, n);
      },
      focus: () => {
        n?.focus(!!e.autoSelectFirstItem);
      },
      onHide: r => {
        e.onHide?.(!!r), this.block && (this.block.remove(), this.block = null), this.blockDisposable.clear(), this.lastContainer && (mS() === this.lastContainer || lw(mS(), this.lastContainer)) && this.focusToReturn?.focus(), this.lastContainer = null;
      }
    }, i, !!i);
  }
  onActionRun(e) {
    this.contextViewService.hideContextView(!1);
  }
  onDidActionRun(e) {
    e.error && !Ia(e.error) && this.notificationService.error(e.error);
  }
};
ka();
var M3a = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.notificationService = e, this.contextViewService = t, this.keybindingService = n, this.menuService = i, this.contextKeyService = r, this._contextMenuHandler = void 0, this._onDidShowContextMenu = this._store.add(new be()), this.onDidShowContextMenu = this._onDidShowContextMenu.event, this._onDidHideContextMenu = this._store.add(new be()), this.onDidHideContextMenu = this._onDidHideContextMenu.event;
  }
  get contextMenuHandler() {
    return this._contextMenuHandler || (this._contextMenuHandler = new ZJk(this.contextViewService, this.notificationService, this.keybindingService)), this._contextMenuHandler;
  }
  configure(e) {
    this.contextMenuHandler.configure(e);
  }
  showContextMenu(e) {
    e = FMr.transform(e, this.menuService, this.contextKeyService), this.contextMenuHandler.showContextMenu({
      ...e,
      onHide: t => {
        e.onHide?.(t), this._onDidHideContextMenu.fire();
      }
    }), UCe.getInstance().resetKeyStatus(), this._onDidShowContextMenu.fire();
  }
};
M3a = re([C(0, pi), C(1, Mv), C(2, Yr), C(3, hu), C(4, Tn)], M3a);
var FMr;
(e => {
  function t(i) {
    return i && i.menuId instanceof Le;
  }
  function n(i, r, s) {
    if (!t(i)) return i;
    const {
      menuId: o,
      menuActionOptions: a,
      contextKeyService: c
    } = i;
    return {
      ...i,
      getActions: () => {
        let l = [];
        if (o) {
          const u = r.getMenuActions(o, c ?? s, a);
          l = yse(u);
        }
        return i.getActions ? Jc.join(i.getActions(), l) : l;
      }
    };
  }
  e.transform = n;
})(FMr || (FMr = {})), Mn(), eG(), br(), Ct(), ni(), dn(), we();
var D3a = class {
  get onDidShowContextMenu() {
    return this.impl.onDidShowContextMenu;
  }
  get onDidHideContextMenu() {
    return this.impl.onDidHideContextMenu;
  }
  constructor(e, t, n, i, r, s) {
    !Di && !E8(n) ? this.impl = new M3a(e, i, t, r, s) : this.impl = new P3a(e, t, r, s);
  }
  dispose() {
    this.impl.dispose();
  }
  showContextMenu(e) {
    this.impl.showContextMenu(e);
  }
};
D3a = re([C(0, pi), C(1, Yr), C(2, qt), C(3, Mv), C(4, hu), C(5, Tn)], D3a);
var P3a = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.notificationService = e, this.keybindingService = t, this.menuService = n, this.contextKeyService = i, this._onDidShowContextMenu = this._store.add(new be()), this.onDidShowContextMenu = this._onDidShowContextMenu.event, this._onDidHideContextMenu = this._store.add(new be()), this.onDidHideContextMenu = this._onDidHideContextMenu.event;
  }
  showContextMenu(e) {
    e = FMr.transform(e, this.menuService, this.contextKeyService);
    const t = e.getActions();
    if (t.length) {
      const n = f6(() => {
          e.onHide?.(!1), UCe.getInstance().resetKeyStatus(), this._onDidHideContextMenu.fire();
        }),
        i = this.createMenu(e, t, n),
        r = e.getAnchor();
      let s,
        o,
        a = aee(cu(r) ? Ii(r) : ua());
      if (cu(r)) {
        const c = Nk(r);
        a *= NSi(r), e.anchorAxisAlignment === Xta.HORIZONTAL ? (e.anchorAlignment === i7.LEFT ? (s = c.left, o = c.top) : (s = c.left + c.width, o = c.top), Di || Ii(r).screen.height - o < t.length * (Ho ? 45 : 32) && (o += c.height)) : e.anchorAlignment === i7.LEFT ? (s = c.left, o = c.top + c.height) : (s = c.left + c.width, o = c.top + c.height), Di && (o += 4 / a);
      } else nGp(r) && (s = r.x, o = r.y);
      typeof s == "number" && (s = Math.floor(s * a)), typeof o == "number" && (o = Math.floor(o * a)), XJk(i, {
        x: s,
        y: o,
        positioningItem: e.autoSelectFirstItem ? 0 : void 0
      }, () => n()), this._onDidShowContextMenu.fire();
    }
  }
  createMenu(e, t, n, i = new Set()) {
    return id(t.map(r => this.createMenuItem(e, r, n, i)));
  }
  createMenuItem(e, t, n, i) {
    if (t instanceof Jc) return {
      type: "separator"
    };
    if (t instanceof oN) {
      if (i.has(t.id)) {
        console.warn(`Found submenu cycle: ${t.id}`);
        return;
      }
      return {
        label: BXs(vse(t.label)).trim(),
        submenu: this.createMenu(e, t.actions, n, new Set([...i, t.id]))
      };
    } else {
      let r;
      t.checked && (typeof e.getCheckedActionsRepresentation == "function" ? r = e.getCheckedActionsRepresentation(t) : r = "checkbox");
      const s = {
          label: BXs(vse(t.label)).trim(),
          checked: !!t.checked,
          type: r,
          enabled: !!t.enabled,
          click: a => {
            n(), this.runAction(t, e, a);
          }
        },
        o = e.getKeyBinding ? e.getKeyBinding(t) : this.keybindingService.lookupKeybinding(t.id);
      if (o) {
        const a = o.getElectronAccelerator();
        if (a) s.accelerator = a;else {
          const c = o.getLabel();
          c && (s.label = `${s.label} [${c}]`);
        }
      }
      return s;
    }
  }
  async runAction(e, t, n) {
    const i = t.getActionsContext ? t.getActionsContext(n) : void 0;
    try {
      t.actionRunner ? await t.actionRunner.run(e, i) : e.enabled && (await e.run(i));
    } catch (r) {
      this.notificationService.error(r);
    }
  }
};
P3a = re([C(0, pi), C(1, Yr), C(2, hu), C(3, Tn)], P3a), un(Jo, D3a, 1), I(), ut(), l2e(), Qt(), di(), mpe(), FR(), Vn(), mc(), rQ(), wi(), Ui(), tr(), Wi(), Nd(), jc(), Mn(), xu(), Dg(), Ul(), I(), ut(), di(), mpe(), FR(), _h(), pr(), wi(), br(), Ui(), tr(), Wi(), jr(), jc(), Dg(), Ul(), hi(), ul(), OC(), SC(), py(), we();