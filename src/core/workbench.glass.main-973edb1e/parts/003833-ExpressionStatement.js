jer = Ae([F(3, Og), F(4, fi), F(5, wX), F(6, _n), F(7, Ul), F(8, yi), F(9, Td), F(10, Dr), F(11, Ec), F(12, wa), F(13, mr), F(14, Db), F(15, Nl), F(16, sr), F(17, iv), F(18, RA), F(19, EG), F(20, Ni), F(21, Zr), F(22, Pr), F(23, ts), F(24, _c), F(25, Ppe), F(26, pL)], jer);
var ghu = class extends jer {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I) {
    super("workbench.parts.titlebar", Ut, "main", t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I);
  }
};
ghu = Ae([F(0, Og), F(1, fi), F(2, wX), F(3, _n), F(4, Ul), F(5, yi), F(6, Td), F(7, Dr), F(8, Ec), F(9, wa), F(10, mr), F(11, Db), F(12, Nl), F(13, sr), F(14, iv), F(15, RA), F(16, EG), F(17, Ni), F(18, Zr), F(19, Pr), F(20, ts), F(21, _c), F(22, Ppe), F(23, pL)], ghu);
var $er = class extends jer {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M) {
    const N = $er.COUNTER++;
    super(`workbench.parts.auxiliaryTitle.${N}`, Qr(t), e, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M), this.container = t, this.mainTitlebar = n;
  }
  get height() {
    return this.minimumHeight;
  }
  get preventZoom() {
    return !this.mainTitlebar.hasZoomableElements;
  }
};
$er.COUNTER = 1, $er = Ae([F(3, Og), F(4, fi), F(5, wX), F(6, _n), F(7, Ul), F(8, yi), F(9, Td), F(10, Dr), F(11, Ec), F(12, wa), F(13, mr), F(14, Db), F(15, Nl), F(16, sr), F(17, iv), F(18, RA), F(19, EG), F(20, Ni), F(21, Zr), F(22, Pr), F(23, ts), F(24, _c), F(25, Ppe), F(26, pL)], $er), jB(), ple(), Ss(), Nd(), $o(), Rs(), bs(), bd(), Iv(), E(), gu(), ss(), Vi(), HD(), Ri(), Gs(), nu(), Cy(), ur(), Xf(), g$(), er(), bd(), jM(), ds(), T8t(), f1(), RC(), ple();
var vhu = class extends wey {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b) {
    super(t, e, n, i, r, s, o, a, l, c, u, d, p, g, _, b), this.menubarService = h, this.nativeHostService = f, (async () => (this.recentlyOpened = await this.workspacesService.getRecentlyOpened(), this.doUpdateMenubar()))(), this.registerListeners();
  }
  setupMainMenu() {
    super.setupMainMenu();
    for (const t of Object.keys(this.topLevelTitles)) {
      const e = this.menus[t];
      e && this.mainMenuDisposables.add(e.onDidChange(() => this.updateMenubar()));
    }
  }
  doUpdateMenubar() {
    if (!this.hostService.hasFocus) return;
    const t = {
      menus: {},
      keybindings: {}
    };
    this.getMenubarMenus(t) && this.menubarService.updateMenubar(this.nativeHostService.windowId, t);
  }
  onDidChangeWindowFocus(t) {
    super.onDidChangeWindowFocus(t), t && queueMicrotask(() => this.menuUpdater.schedule(0));
  }
  getMenubarMenus(t) {
    if (!t) return !1;
    t.keybindings = this.getAdditionalKeybindings();
    for (const e of Object.keys(this.topLevelTitles)) {
      const n = this.menus[e];
      if (n) {
        const i = {
            items: []
          },
          r = Pbn(n.getActions({
            shouldForwardArgs: !0
          }));
        if (this.populateMenuItems(r, i, t.keybindings), i.items.length === 0) return !1;
        t.menus[e] = i;
      }
    }
    return !0;
  }
  populateMenuItems(t, e, n) {
    for (const i of t) if (i instanceof Qh) e.items.push({
      id: "vscode.menubar.separator"
    });else if (i instanceof cF || i instanceof mZ) {
      const r = typeof i.item.title == "string" ? i.item.title : i.item.title.mnemonicTitle ?? i.item.title.value;
      if (i instanceof mZ) {
        const s = {
          items: []
        };
        if (this.populateMenuItems(i.actions, s, n), s.items.length > 0) {
          const o = {
            id: i.id,
            label: r,
            submenu: s
          };
          e.items.push(o);
        }
      } else {
        if (i.id === FKs.ID) {
          const o = this.getOpenRecentActions().map(this.transformOpenRecentAction);
          e.items.push(...o);
        }
        const s = {
          id: i.id,
          label: r
        };
        i.item.source?.id && (s.sourceId = i.item.source.id), Rea(i.item.toggled) && (s.label = i.item.toggled.mnemonicTitle ?? i.item.toggled.title ?? r), i.checked && (s.checked = !0), i.enabled || (s.enabled = !1), n[i.id] = this.getMenubarKeybinding(i.id), e.items.push(s);
      }
    }
  }
  transformOpenRecentAction(t) {
    return t instanceof Qh ? {
      id: "vscode.menubar.separator"
    } : {
      id: t.id,
      uri: t.uri,
      remoteAuthority: t.remoteAuthority,
      enabled: t.enabled,
      label: t.label
    };
  }
  getAdditionalKeybindings() {
    const t = {};
    if (vr) {
      const e = this.getMenubarKeybinding("workbench.action.quit");
      e && (t["workbench.action.quit"] = e);
    }
    return t;
  }
  getMenubarKeybinding(t) {
    const e = this.lookupMenuKeybinding(t);
    if (!e) return;
    const n = e.getElectronAccelerator();
    if (n) return {
      label: n,
      userSettingsLabel: e.getUserSettingsLabel() ?? void 0
    };
    const i = e.getLabel();
    if (i) return {
      label: i,
      isNative: !1,
      userSettingsLabel: e.getUserSettingsLabel() ?? void 0
    };
  }
};
vhu = Ae([F(0, Db), F(1, sN), F(2, Dr), F(3, Nl), F(4, fi), F(5, Kp), F(6, pL), F(7, yi), F(8, $r), F(9, xy), F(10, wb), F(11, Q1), F(12, Zdu), F(13, Ec), F(14, Ah), F(15, sr), F(16, iv), F(17, EG)], vhu), Yqe();
var $io = class extends jer {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N) {
    super(t, e, n, i, r, s, o, a, l, c, u, d, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N), this.nativeHostService = h, this.tahoeOrNewer = sMo(s.os.release);
  }
  get minimumHeight() {
    return vr ? qil / (this.preventZoom ? E8(Qr(this.element)) : 1) : super.minimumHeight;
  }
  get maximumHeight() {
    return this.minimumHeight;
  }
  get macTitlebarSize() {
    return this.tahoeOrNewer ? 32 : 28;
  }
  onMenubarVisibilityChanged(t) {
    (La || n_) && this.currentMenubarVisibility === "toggle" && t && this.dragRegion && (P1(this.dragRegion), setTimeout(() => bw(this.dragRegion), 50)), super.onMenubarVisibilityChanged(t);
  }
  onConfigurationChanged(t) {
    super.onConfigurationChanged(t), t.affectsConfiguration("window.doubleClickIconToClose") && this.appIcon && this.onUpdateAppIconDragBehavior();
  }
  onUpdateAppIconDragBehavior() {
    this.configurationService.getValue("window.doubleClickIconToClose") && this.appIcon ? this.appIcon.style["-webkit-app-region"] = "no-drag" : this.appIcon && (this.appIcon.style["-webkit-app-region"] = "drag");
  }
  installMenubar() {
    super.installMenubar(), !this.menubar && this.customMenubar.value && this._register(this.customMenubar.value.onFocusStateChange(t => this.onMenubarFocusChanged(t)));
  }
  onMenubarFocusChanged(t) {
    (La || n_) && this.currentMenubarVisibility !== "compact" && this.dragRegion && (t ? P1(this.dragRegion) : bw(this.dragRegion));
  }
  createContentArea(t) {
    const e = super.createContentArea(t),
      n = Qr(t),
      i = fD(n);
    if ((vr || hG(this.configurationService)) && this._register(this.instantiationService.createInstance(vhu)), this.appIcon && (this.onUpdateAppIconDragBehavior(), this._register(si(this.appIcon, Mr.DBLCLICK, () => {
      this.nativeHostService.closeWindow({
        targetWindowId: i
      });
    }))), !hG(this.configurationService) && !mss(this.configurationService) && this.windowControlsContainer) {
      const r = gr(this.windowControlsContainer, wi("div.window-icon.window-minimize" + ni.asCSSSelector(yt.chromeMinimize)));
      this._register(si(r, Mr.CLICK, () => {
        this.nativeHostService.minimizeWindow({
          targetWindowId: i
        });
      })), this.maxRestoreControl = gr(this.windowControlsContainer, wi("div.window-icon.window-max-restore")), this._register(si(this.maxRestoreControl, Mr.CLICK, async () => (await this.nativeHostService.isMaximized({
        targetWindowId: i
      })) ? this.nativeHostService.unmaximizeWindow({
        targetWindowId: i
      }) : this.nativeHostService.maximizeWindow({
        targetWindowId: i
      })));
      const s = gr(this.windowControlsContainer, wi("div.window-icon.window-close" + ni.asCSSSelector(yt.chromeClose)));
      this._register(si(s, Mr.CLICK, () => {
        this.nativeHostService.closeWindow({
          targetWindowId: i
        });
      })), this.resizer = gr(this.rootContainer, wi("div.resizer")), this._register(sn.runAndSubscribe(this.layoutService.onDidChangeWindowMaximized, ({
        windowId: o,
        maximized: a
      }) => {
        o === i && this.onDidChangeWindowMaximized(a);
      }, {
        windowId: i,
        maximized: this.layoutService.isWindowMaximized(n)
      }));
    }
    return La && !hG(this.configurationService) && this._register(this.nativeHostService.onDidTriggerWindowSystemContextMenu(({
      windowId: r,
      x: s,
      y: o
    }) => {
      if (i !== r) return;
      const a = E8(Qr(this.element));
      this.onContextMenu(new MouseEvent(Mr.MOUSE_UP, {
        clientX: s / a,
        clientY: o / a
      }), Nt.TitleBarContext);
    })), e;
  }
  onDidChangeWindowMaximized(t) {
    this.maxRestoreControl && (t ? (this.maxRestoreControl.classList.remove(...ni.asClassNameArray(yt.chromeMaximize)), this.maxRestoreControl.classList.add(...ni.asClassNameArray(yt.chromeRestore))) : (this.maxRestoreControl.classList.remove(...ni.asClassNameArray(yt.chromeRestore)), this.maxRestoreControl.classList.add(...ni.asClassNameArray(yt.chromeMaximize)))), this.resizer && (t ? P1(this.resizer) : bw(this.resizer));
  }
  updateStyles() {
    super.updateStyles(), this.element && mss(this.configurationService) && (!this.cachedWindowControlStyles || this.cachedWindowControlStyles.bgColor !== this.element.style.backgroundColor || this.cachedWindowControlStyles.fgColor !== this.element.style.color) && this.nativeHostService.updateWindowControls({
      targetWindowId: fD(Qr(this.element)),
      backgroundColor: this.element.style.backgroundColor,
      foregroundColor: this.element.style.color
    });
  }
  layout(t, e) {
    if (super.layout(t, e), mss(this.configurationService)) {
      const n = Math.round(e * E8(Qr(this.element)));
      n !== this.cachedWindowControlHeight && (this.cachedWindowControlHeight = n, this.nativeHostService.updateWindowControls({
        targetWindowId: fD(Qr(this.element)),
        height: n
      }));
    }
  }
};
$io = Ae([F(3, Og), F(4, fi), F(5, wb), F(6, _n), F(7, Ul), F(8, yi), F(9, Td), F(10, Dr), F(11, Ec), F(12, Ah), F(13, wa), F(14, mr), F(15, Db), F(16, Nl), F(17, sr), F(18, iv), F(19, RA), F(20, EG), F(21, Ni), F(22, Zr), F(23, Pr), F(24, ts), F(25, _c), F(26, Ppe), F(27, pL)], $io);
var _hu = class extends $io {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A) {
    super("workbench.parts.titlebar", Ut, "main", t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A);
  }
};
_hu = Ae([F(0, Og), F(1, fi), F(2, wb), F(3, _n), F(4, Ul), F(5, yi), F(6, Td), F(7, Dr), F(8, Ec), F(9, Ah), F(10, wa), F(11, mr), F(12, Db), F(13, Nl), F(14, sr), F(15, iv), F(16, RA), F(17, EG), F(18, Ni), F(19, Zr), F(20, Pr), F(21, ts), F(22, _c), F(23, Ppe), F(24, pL)], _hu);
var Her = class extends $io {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N) {
    const O = Her.COUNTER++;
    super(`workbench.parts.auxiliaryTitle.${O}`, Qr(t), e, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N), this.container = t, this.mainTitlebar = n;
  }
  get height() {
    return this.minimumHeight;
  }
  get preventZoom() {
    return !this.mainTitlebar.hasZoomableElements;
  }
};
Her.COUNTER = 1, Her = Ae([F(3, Og), F(4, fi), F(5, wb), F(6, _n), F(7, Ul), F(8, yi), F(9, Td), F(10, Dr), F(11, Ec), F(12, Ah), F(13, wa), F(14, mr), F(15, Db), F(16, Nl), F(17, sr), F(18, iv), F(19, RA), F(20, EG), F(21, Ni), F(22, Zr), F(23, Pr), F(24, ts), F(25, _c), F(26, Ppe), F(27, pL)], Her);
var E7x = class extends fhu {
  createMainTitlebarPart() {
    return this.instantiationService.createInstance(_hu);
  }
  doCreateAuxiliaryTitlebarPart(t, e) {
    return this.instantiationService.createInstance(Her, t, e, this.mainPart);
  }
};
Cn(BUn, E7x, 0), E(), qt(), bd(), Un(), Xf(), ao(), zB(), Ve(), kt(), qn(), uM(), Ns(), Ss(), iHg();
var bhu = class extends Dio {
  constructor(t, e) {
    super(t.window.id, e);
  }
};
bhu = Ae([F(0, wb), F(1, XF)], bhu);
var Hio = class extends at {
  constructor(t, e, n, i) {
    super(), this.nativeHostService = t, this.labelService = e, this.environmentService = n, this.instantiationService = i, this._nativeWindowHandleCache = new Map(), this.onDidChangeFocus = sn.latch(sn.any(sn.map(sn.filter(this.nativeHostService.onDidFocusMainOrAuxiliaryWindow, r => v7t(r), this._store), () => this.hasFocus, this._store), sn.map(sn.filter(this.nativeHostService.onDidBlurMainOrAuxiliaryWindow, r => v7t(r), this._store), () => this.hasFocus, this._store), sn.map(this.onDidChangeActiveWindow, () => this.hasFocus, this._store)), void 0, this._store), this.onDidChangeFullScreen = sn.filter(this.nativeHostService.onDidChangeWindowFullScreen, r => v7t(r.windowId), this._store);
  }
  async cursorRunActionInWindow(t) {
    return this.nativeHostService.runActionInWindow(t);
  }
  async cursorOpenWindow(t, e) {
    const n = await this.nativeHostService.openWindow(t, e);
    return n.length > 0 && this.trackWorkspaceOpenIntents(t, e), n;
  }
  async cursorFocusWindow(t) {
    return this.nativeHostService.focusWindow({
      targetWindowId: t
    });
  }
  async cursorFocusOrOpenEditorWindow() {
    return this.nativeHostService.cursorFocusOrOpenEditorWindow();
  }
  async cursorGetWindows(t) {
    return t ? (await this.nativeHostService.getWindows({
      includeAuxiliaryWindows: !1
    })).filter(n => n.workspace?.id === t) : [];
  }
  async cursorConvertHeicToPng(t) {
    return this.nativeHostService.convertHeicToPng(t);
  }
  async cursorHasWSLFeatureInstalled() {
    return this.nativeHostService.hasWSLFeatureInstalled();
  }
  async cursorHasExternalProtocolHandler(t) {
    return this.nativeHostService.hasExternalProtocolHandler(t);
  }
  async cursorGetWSLDistros() {
    return this.nativeHostService.getWSLDistros();
  }
  async cursorGetWindowPosition() {
    return this.nativeHostService.getActiveWindowPosition();
  }
  async cursorPositionWindow(t) {
    return this.nativeHostService.positionWindow(t);
  }
  cursorGetMainWindowId() {
    return this.nativeHostService.windowId;
  }
  get hasFocus() {
    return bE().hasFocus();
  }
  async hadLastFocus() {
    const t = await this.nativeHostService.getActiveWindowId();
    return typeof t > "u" ? !1 : t === this.nativeHostService.windowId;
  }
  get onDidChangeActiveWindow() {
    const t = this._register(new Ze());
    return this._register(sn.filter(this.nativeHostService.onDidFocusMainOrAuxiliaryWindow, e => v7t(e), this._store)(e => t.fire(e))), this._register(kW(({
      window: e,
      disposables: n
    }) => {
      n.add(ont(e, () => {
        const i = e.document.hasFocus();
        return i && t.fire(e.vscodeWindowId), i;
      }, 100, 20));
    })), sn.latch(t.event, void 0, this._store);
  }
  openWindow(t, e) {
    return Array.isArray(t) ? this.doOpenWindow(t, e) : this.doOpenEmptyWindow(t);
  }
  async doOpenWindow(t, e) {
    this.trackWorkspaceOpenIntents(t, e);
    const n = this.environmentService.remoteAuthority;
    n && (t.forEach(i => i.label = i.label || this.getRecentLabel(i)), e?.remoteAuthority === void 0 && (e = e ? {
      ...e,
      remoteAuthority: n
    } : {
      remoteAuthority: n
    })), await this.nativeHostService.openWindow(t, e);
  }
  trackWorkspaceOpenIntents(t, e) {
    try {
      this.instantiationService.invokeFunction(n => {
        const i = n.get(Zr);
        tj0(t, e, r => i.trackEvent("client.workspace_open_intent", r));
      });
    } catch {}
  }
  getRecentLabel(t) {
    return Aof(t) ? this.labelService.getWorkspaceLabel(t.folderUri, {
      verbose: 2
    }) : dss(t) ? this.labelService.getWorkspaceLabel({
      id: "",
      configPath: t.workspaceUri
    }, {
      verbose: 2
    }) : this.labelService.getUriLabel(t.fileUri, {
      appendWorkspaceSuffix: !0
    });
  }
  async doOpenEmptyWindow(t) {
    const e = this.environmentService.remoteAuthority;
    e && t?.remoteAuthority === void 0 && (t = t ? {
      ...t,
      remoteAuthority: e
    } : {
      remoteAuthority: e
    }), await this.nativeHostService.openWindow(t);
  }
  toggleFullScreen(t) {
    return this.nativeHostService.toggleFullScreen({
      targetWindowId: Mse(t) ? t.vscodeWindowId : void 0
    });
  }
  async moveTop(t) {
    if (!(eai() <= 1)) return this.nativeHostService.moveWindowTop(Mse(t) ? {
      targetWindowId: t.vscodeWindowId
    } : void 0);
  }
  getCursorScreenPoint() {
    return this.nativeHostService.getCursorScreenPoint();
  }
  focus(t, e) {
    return this.nativeHostService.focusWindow({
      force: e?.force,
      targetWindowId: fD(t)
    });
  }
  restart() {
    return this.nativeHostService.relaunch();
  }
  reload(t) {
    return this.nativeHostService.reload(t);
  }
  close() {
    return this.nativeHostService.closeWindow();
  }
  quit() {
    return this.nativeHostService.quit();
  }
  async withExpectedShutdown(t) {
    return await t();
  }
  getScreenshot() {
    return this.nativeHostService.getScreenshot();
  }
  async getNativeWindowHandle(t) {
    return this._nativeWindowHandleCache.has(t) || this._nativeWindowHandleCache.set(t, this.nativeHostService.getNativeWindowHandle(t)), this._nativeWindowHandleCache.get(t);
  }
};
Ae([cl], Hio.prototype, "onDidChangeActiveWindow", null), Hio = Ae([F(0, Ah), F(1, Kp), F(2, cs), F(3, _n)], Hio), Cn(Ec, Hio, 1), Cn(Ah, bhu, 1), E(), ur(), Un(), E(), za(), bi();
async function I7x(t, e, n) {
  if (e.isCancellationRequested) throw DOe();
  const i = new AbortController(),
    r = e.onCancellationRequested(() => i.abort()),
    s = t.timeout ? AbortSignal.any([i.signal, AbortSignal.timeout(t.timeout)]) : i.signal;
  try {
    const o = {
      method: t.type || "GET",
      headers: x7x(t),
      body: t.data,
      signal: s
    };
    t.disableCache && (o.cache = "no-store");
    const a = await fetch(t.url || "", o);
    return {
      res: {
        statusCode: a.status,
        headers: A7x(a)
      },
      stream: nbt(Ar.wrap(new Uint8Array(await a.arrayBuffer())))
    };
  } catch (o) {
    throw n && !n() ? new YCb() : o?.name === "AbortError" ? DOe() : o?.name === "TimeoutError" ? new Error(`Fetch timeout: ${t.timeout}ms`) : o;
  } finally {
    r.dispose();
  }
}
function x7x(t) {
  if (t.headers || t.user || t.password || t.proxyAuthorization) {
    const e = new Headers();
    e: for (const n in t.headers) {
      switch (n.toLowerCase()) {
        case "user-agent":
        case "accept-encoding":
        case "content-length":
          continue e;
      }
      const i = t.headers[n];
      if (typeof i == "string") e.set(n, i);else if (Array.isArray(i)) for (const r of i) e.append(n, r);
    }
    return (t.user || t.password) && e.set("Authorization", "Basic " + btoa(`${t.user || ""}:${t.password || ""}`)), t.proxyAuthorization && e.set("Proxy-Authorization", t.proxyAuthorization), e;
  }
}
function A7x(t) {
  const e = Object.create(null);
  return t.headers.forEach((n, i) => {
    e[i] ? Array.isArray(e[i]) ? e[i].push(n) : e[i] = [e[i], n] : e[i] = n;
  }), e;
}
Xi(), Lt();
var yhu = class extends KwE {
  constructor(t, e, n) {
    const i = n.createLogger("network", {
        name: D(13001, null),
        group: usn
      }),
      r = new qdu(i);
    super(r), this.nativeHostService = t, this.configurationService = e, this._register(r);
  }
  async request(t, e) {
    return t.proxyAuthorization || (t.proxyAuthorization = this.configurationService.inspect("http.proxyAuthorization").userLocalValue), this.logAndRequest(t, () => I7x(t, e, () => navigator.onLine));
  }
  async resolveProxy(t) {
    return this.nativeHostService.resolveProxy(t);
  }
  async lookupAuthorization(t) {
    return this.nativeHostService.lookupAuthorization(t);
  }
  async lookupKerberosAuthorization(t) {
    return this.nativeHostService.lookupKerberosAuthorization(t);
  }
  async loadCertificates() {
    return this.nativeHostService.loadCertificates();
  }
};
yhu = Ae([F(0, Ah), F(1, fi), F(2, gA)], yhu), Cn(D1e, yhu, 1), E(), M_(), Sn(), Ri(), Un(), za(), qt();
var jan = class {
  constructor(t) {
    this.nativeHostService = t, this._onDidChangeClipboard = new Ze(), this.onDidChangeClipboard = this._onDidChangeClipboard.event;
  }
  async readImage() {
    return this.nativeHostService.readImage();
  }
  async writeImage(t) {
    return this.nativeHostService.writeClipboardImage(t);
  }
  async writeText(t, e) {
    return this._onDidChangeClipboard.fire(t), this.nativeHostService.writeClipboardText(t, e);
  }
  async readText(t) {
    return this.nativeHostService.readClipboardText(t);
  }
  async readFindText() {
    return vr ? this.nativeHostService.readClipboardFindText() : "";
  }
  async writeFindText(t) {
    if (vr) return this.nativeHostService.writeClipboardFindText(t);
  }
  async writeResources(t) {
    if (t.length) return this.nativeHostService.writeClipboardBuffer(jan.FILE_FORMAT, this.resourcesToBuffer(t));
  }
  async readResources() {
    return this.bufferToResources(await this.nativeHostService.readClipboardBuffer(jan.FILE_FORMAT));
  }
  async hasResources() {
    return this.nativeHostService.hasClipboard(jan.FILE_FORMAT);
  }
  resourcesToBuffer(t) {
    return Ar.fromString(t.map(e => e.toString()).join(`
`));
  }
  bufferToResources(t) {
    if (!t) return [];
    const e = t.toString();
    if (!e) return [];
    try {
      return e.split(`
`).map(n => st.parse(n));
    } catch {
      return [];
    }
  }
};
jan.FILE_FORMAT = "code/file-list", jan = Ae([F(0, Ah)], jan), Cn(Wf, jan, 2), E(), Un(), W6_();
var Shu = class {
  constructor(t) {
    this.nativeHostService = t;
  }
  fetchRemoteImage(t) {
    return this.nativeHostService.fetchRemoteImage(t);
  }
};
Shu = Ae([F(0, Ah)], Shu), Cn(vAc, Shu, 1), E(), gu(), qn(), wg(), nu(), R_(), jx(), Gs(), Nse(), E(), E();
var R7x = "vscode:contextmenu",
  P7x = "vscode:onCloseContextMenu",
  M7x = 0;
function D7x(t, e, n) {
  const i = [],
    r = M7x++,
    s = `vscode:onContextMenu${r}`,
    o = (a, l, c) => {
      i[l]?.click?.(c);
    };
  Cm.once(s, o), Cm.once(P7x, (a, l) => {
    l === r && n?.();
  }), Cm.send(R7x, r, t.map(a => Piy(a, i)), s, e);
}
function Piy(t, e) {
  const n = {
    id: e.length,
    label: t.label,
    type: t.type,
    accelerator: t.accelerator,
    checked: t.checked,
    enabled: typeof t.enabled == "boolean" ? t.enabled : !0,
    visible: typeof t.visible == "boolean" ? t.visible : !0
  };
  return e.push(t), Array.isArray(t.submenu) && (n.submenu = t.submenu.map(i => Piy(i, e))), n;
}
zB(), Ri(), ur(), E(), qn(), gu(), qt(), Ve(), RC(), ss(), Vi(), nu(), Gs(), E(), qn(), l2(), gu(), bi(), Ve(), pM();
var N7x = class {
  constructor(t, e, n) {
    this.contextViewService = t, this.notificationService = e, this.keybindingService = n, this.focusToReturn = null, this.lastContainer = null, this.block = null, this.blockDisposable = new ei(), this.options = {
      blockMouse: !0
    };
  }
  configure(t) {
    this.options = t;
  }
  showContextMenu(t) {
    const e = t.getActions();
    if (!e.length) return;
    this.focusToReturn = Y0();
    let n;
    const i = Vc(t.domForShadowRoot) ? t.domForShadowRoot : void 0;
    this.contextViewService.showContextView({
      getAnchor: () => t.getAnchor(),
      canRelayout: !1,
      anchorAlignment: t.anchorAlignment,
      anchorAxisAlignment: t.anchorAxisAlignment,
      layer: t.layer,
      render: r => {
        this.lastContainer = r;
        const s = t.getMenuClassName ? t.getMenuClassName() : "";
        s && (r.className += " " + s), this.options.blockMouse && (this.block = r.appendChild(wi(".context-view-block")), this.block.style.position = "fixed", this.block.style.cursor = "initial", this.block.style.left = "0", this.block.style.top = "0", this.block.style.width = "100%", this.block.style.height = "100%", this.block.style.zIndex = "-1", this.blockDisposable.value = si(this.block, Mr.MOUSE_DOWN, c => c.stopPropagation()));
        const o = new Pt(),
          a = t.actionRunner || o.add(new EY());
        a.onWillRun(this.onActionRun, this, o), a.onDidRun(this.onDidActionRun, this, o), n = new suu(r, e, {
          actionViewItemProvider: t.getActionViewItem,
          context: t.getActionsContext ? t.getActionsContext() : null,
          actionRunner: a,
          getKeyBinding: t.getKeyBinding ? t.getKeyBinding : c => this.keybindingService.lookupKeybinding(c.id)
        }, Nea), n.onDidCancel(() => this.contextViewService.hideContextView(!0), null, o), n.onDidBlur(() => this.contextViewService.hideContextView(!0), null, o);
        const l = Qr(r);
        return o.add(si(l, Mr.BLUR, () => this.contextViewService.hideContextView(!0))), o.add(si(l, Mr.MOUSE_DOWN, c => {
          if (c.defaultPrevented) return;
          const u = new rT(l, c);
          let d = u.target;
          if (!u.rightButton) {
            for (; d;) {
              if (d === r) return;
              d = d.parentElement;
            }
            this.contextViewService.hideContextView(!0);
          }
        })), bS(o, n);
      },
      focus: () => {
        n?.focus(!!t.autoSelectFirstItem);
      },
      onHide: r => {
        t.onHide?.(!!r), this.block && (this.block.remove(), this.block = null), this.blockDisposable.clear(), this.lastContainer && (Y0() === this.lastContainer || iI(Y0(), this.lastContainer)) && this.focusToReturn?.focus(), this.lastContainer = null;
      }
    }, i, !!i);
  }
  onActionRun(t) {
    this.contextViewService.hideContextView(!1);
  }
  onDidActionRun(t) {
    t.error && !Ra(t.error) && this.notificationService.error(t.error);
  }
};
wg();
var khu = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.notificationService = t, this.contextViewService = e, this.keybindingService = n, this.menuService = i, this.contextKeyService = r, this._contextMenuHandler = void 0, this._onDidShowContextMenu = this._store.add(new Ze()), this.onDidShowContextMenu = this._onDidShowContextMenu.event, this._onDidHideContextMenu = this._store.add(new Ze()), this.onDidHideContextMenu = this._onDidHideContextMenu.event;
  }
  get contextMenuHandler() {
    return this._contextMenuHandler || (this._contextMenuHandler = new N7x(this.contextViewService, this.notificationService, this.keybindingService)), this._contextMenuHandler;
  }
  configure(t) {
    this.contextMenuHandler.configure(t);
  }
  showContextMenu(t) {
    t = Wio.transform(t, this.menuService, this.contextKeyService), this.contextMenuHandler.showContextMenu({
      ...t,
      onHide: e => {
        t.onHide?.(e), this._onDidHideContextMenu.fire();
      }
    }), Pve.getInstance().resetKeyStatus(), this._onDidShowContextMenu.fire();
  }
};
khu = Ae([F(0, $r), F(1, XN), F(2, Nl), F(3, Db), F(4, Dr)], khu);
var Wio;
(t => {
  function e(i) {
    return i && i.menuId instanceof Nt;
  }
  function n(i, r, s) {
    if (!e(i)) return i;
    const {
      menuId: o,
      menuActionOptions: a,
      contextKeyService: l
    } = i;
    return {
      ...i,
      getActions: () => {
        let c = [];
        if (o) {
          const u = r.getMenuActions(o, l ?? s, a);
          c = Pbn(u);
        }
        return i.getActions ? Qh.join(i.getActions(), c) : c;
      }
    };
  }
  t.transform = n;
})(Wio || (Wio = {})), Un(), pRe(), ho(), qt(), ss(), Vi(), Ve();
var whu = class {
  get onDidShowContextMenu() {
    return this.impl.onDidShowContextMenu;
  }
  get onDidHideContextMenu() {
    return this.impl.onDidHideContextMenu;
  }
  constructor(t, e, n, i, r, s) {
    !vr && !hG(n) ? this.impl = new khu(t, i, e, r, s) : this.impl = new Chu(t, e, r, s);
  }
  dispose() {
    this.impl.dispose();
  }
  showContextMenu(t) {
    this.impl.showContextMenu(t);
  }
};
whu = Ae([F(0, $r), F(1, Nl), F(2, fi), F(3, XN), F(4, Db), F(5, Dr)], whu);
var Chu = class extends at {
  constructor(t, e, n, i) {
    super(), this.notificationService = t, this.keybindingService = e, this.menuService = n, this.contextKeyService = i, this._onDidShowContextMenu = this._store.add(new Ze()), this.onDidShowContextMenu = this._onDidShowContextMenu.event, this._onDidHideContextMenu = this._store.add(new Ze()), this.onDidHideContextMenu = this._onDidHideContextMenu.event;
  }
  showContextMenu(t) {
    t = Wio.transform(t, this.menuService, this.contextKeyService);
    const e = t.getActions();
    if (e.length) {
      const n = aZ(() => {
          t.onHide?.(!1), Pve.getInstance().resetKeyStatus(), this._onDidHideContextMenu.fire();
        }),
        i = this.createMenu(t, e, n),
        r = t.getAnchor();
      let s,
        o,
        a = E8(Vc(r) ? Qr(r) : al());
      if (Vc(r)) {
        const l = Ox(r);
        a *= RIr(r), t.anchorAxisAlignment === p$c.HORIZONTAL ? (t.anchorAlignment === V3e.LEFT ? (s = l.left, o = l.top) : (s = l.left + l.width, o = l.top), vr || Qr(r).screen.height - o < e.length * (La ? 45 : 32) && (o += l.height)) : t.anchorAlignment === V3e.LEFT ? (s = l.left, o = l.top + l.height) : (s = l.left + l.width, o = l.top + l.height), vr && (o += 4 / a);
      } else qwb(r) && (s = r.x, o = r.y);
      typeof s == "number" && (s = Math.floor(s * a)), typeof o == "number" && (o = Math.floor(o * a)), D7x(i, {
        x: s,
        y: o,
        positioningItem: t.autoSelectFirstItem ? 0 : void 0
      }, () => n()), this._onDidShowContextMenu.fire();
    }
  }
  createMenu(t, e, n, i = new Set()) {
    return xm(e.map(r => this.createMenuItem(t, r, n, i)));
  }
  createMenuItem(t, e, n, i) {
    if (e instanceof Qh) return {
      type: "separator"
    };
    if (e instanceof yz) {
      if (i.has(e.id)) {
        console.warn(`Found submenu cycle: ${e.id}`);
        return;
      }
      return {
        label: yUa(m8t(e.label)).trim(),
        submenu: this.createMenu(t, e.actions, n, new Set([...i, e.id]))
      };
    } else {
      let r;
      e.checked && (typeof t.getCheckedActionsRepresentation == "function" ? r = t.getCheckedActionsRepresentation(e) : r = "checkbox");
      const s = {
          label: yUa(m8t(e.label)).trim(),
          checked: !!e.checked,
          type: r,
          enabled: !!e.enabled,
          click: a => {
            n(), this.runAction(e, t, a);
          }
        },
        o = t.getKeyBinding ? t.getKeyBinding(e) : this.keybindingService.lookupKeybinding(e.id);
      if (o) {
        const a = o.getElectronAccelerator();
        if (a) s.accelerator = a;else {
          const l = o.getLabel();
          l && (s.label = `${s.label} [${l}]`);
        }
      }
      return s;
    }
  }
  async runAction(t, e, n) {
    const i = e.getActionsContext ? e.getActionsContext(n) : void 0;
    try {
      e.actionRunner ? await e.actionRunner.run(t, i) : t.enabled && (await t.run(i));
    } catch (r) {
      this.notificationService.error(r);
    }
  }
};
Chu = Ae([F(0, $r), F(1, Nl), F(2, Db), F(3, Dr)], Chu), Cn(Og, whu, 1), E(), Lt(), Hlt(), Sn(), wr(), mMe(), HD(), er(), id(), oye(), ds(), Rr(), Gs(), fs(), jp(), _d(), Un(), Xf(), y_(), bd(), E(), Lt(), wr(), mMe(), HD(), Jf(), To(), ds(), ho(), Rr(), Gs(), fs(), ao(), _d(), y_(), bd(), Yi(), zp(), qx(), s2(), Rw(), Ve();