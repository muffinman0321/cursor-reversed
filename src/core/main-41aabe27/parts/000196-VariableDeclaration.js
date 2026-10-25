var Af,
  n9,
  tE,
  ITe,
  ATe = g({
    "windowImpl.js"() {
      "use strict";

      p(), le(), at(), Nt(), Za(), Ge(), re(), j(), $e(), ua(), tc(), oe(), bTe(), Se(), Le(), lh(), ot(), Vd(), jO(), Ea(), ze(), wh(), ost(), Wt(), ne(), Vt(), te(), No(), Js(), ht(), uf(), ks(), Cr(), zn(), rs(), wc(), Oc(), Fi(), Np(), Cn(), Wc(), Qge(), gt(), Af = class Dl extends Y {
        constructor(t, n, r, s) {
          super(), this.configurationService = t, this.stateService = n, this.environmentMainService = r, this.logService = s, this._onDidClose = this._register(new N()), this.onDidClose = this._onDidClose.event, this._onDidMaximize = this._register(new N()), this.onDidMaximize = this._onDidMaximize.event, this._onDidUnmaximize = this._register(new N()), this.onDidUnmaximize = this._onDidUnmaximize.event, this._onDidTriggerSystemContextMenu = this._register(new N()), this.onDidTriggerSystemContextMenu = this._onDidTriggerSystemContextMenu.event, this._onDidEnterFullScreen = this._register(new N()), this.onDidEnterFullScreen = this._onDidEnterFullScreen.event, this._onDidLeaveFullScreen = this._register(new N()), this.onDidLeaveFullScreen = this._onDidLeaveFullScreen.event, this._lastFocusTime = Date.now(), this._win = null, this._webContents = void 0, this.transientIsNativeFullScreen = void 0, this.joinNativeFullScreenTransition = void 0;
        }
        get lastFocusTime() {
          return this._lastFocusTime;
        }
        get win() {
          return this._win;
        }
        get webContents() {
          return this._webContents;
        }
        setWin(t, n) {
          this._win = t, this._register(O.fromNodeEventEmitter(t, "maximize")(() => this._onDidMaximize.fire())), this._register(O.fromNodeEventEmitter(t, "unmaximize")(() => this._onDidUnmaximize.fire())), this._register(O.fromNodeEventEmitter(t, "closed")(() => {
            this._onDidClose.fire(), this.dispose();
          })), this._register(O.fromNodeEventEmitter(t, "focus")(() => {
            this._lastFocusTime = Date.now();
          })), this._register(O.fromNodeEventEmitter(this._win, "enter-full-screen")(() => this._onDidEnterFullScreen.fire())), this._register(O.fromNodeEventEmitter(this._win, "leave-full-screen")(() => this._onDidLeaveFullScreen.fire()));
          const r = !Ec(this.configurationService, n?.titleBarStyle === "hidden" ? "custom" : void 0),
            s = n?.titleBarOverlay !== void 0 && n.titleBarOverlay !== !1;
          if (q && r && t.setSheetOffset(w5(CTe()) ? 32 : 28), q && this.insetButtonPlacement) {
            const i = this.stateService.getItem(Dl.insetWindowControlHeightStateStorageKey);
            this.updateWindowControls({
              height: i ?? this.insetButtonPlacement.titlebarHeight
            });
          } else if (r && s) {
            const i = this.stateService.getItem(Dl.windowControlHeightStateStorageKey);
            i ? this.updateWindowControls({
              height: i
            }) : this.updateWindowControls({
              height: Z8
            });
          }
          (ee || Be) && r && this._register(O.fromNodeEventEmitter(t, "system-context-menu", (i, a) => ({
            event: i,
            point: a
          }))(i => {
            const [a, o] = t.getPosition(),
              l = is.screen.screenToDipPoint(i.point),
              d = Math.floor(l.x) - a,
              u = Math.floor(l.y) - o;
            d > 35 && (i.event.preventDefault(), this._onDidTriggerSystemContextMenu.fire({
              x: d,
              y: u
            }));
          })), this.environmentMainService.args["open-devtools"] === !0 && t.webContents.openDevTools(), q && (this._register(this.onDidEnterFullScreen(() => {
            this.joinNativeFullScreenTransition?.complete(!0);
          })), this._register(this.onDidLeaveFullScreen(() => {
            this.joinNativeFullScreenTransition?.complete(!0);
          })));
        }
        applyState(t, n, r = is.screen.getAllDisplays().length > 0) {
          const s = this.environmentMainService.args["enable-smoke-test-driver"],
            i = Y8(this.configurationService, n);
          if ((q || ee) && r && (!i || uo().length === 1) && [t.width, t.height, t.x, t.y].every(a => typeof a == "number") && this._win?.setBounds({
            width: t.width,
            height: t.height,
            x: t.x,
            y: t.y
          }), (t.mode === 0 || t.mode === 3) && !n.hideBecauseShadowWindow && !n.isGlassWindow) {
            if (Be && t.mode === 0) {
              const o = (this._win ? is.screen.getDisplayMatching(this._win.getBounds()) : is.screen.getPrimaryDisplay()).workArea;
              o.width > 0 && o.height > 0 && this._win?.setBounds({
                x: o.x,
                y: o.y,
                width: o.width,
                height: o.height
              });
            }
            this._win?.maximize(), t.mode === 3 && this.setFullScreen(!0, !0), s ? this.environmentMainService.args.headless || this._win?.showInactive() : this._win?.show();
          } else s && !n.hideBecauseShadowWindow && (this.environmentMainService.args.headless || this._win?.showInactive());
        }
        setRepresentedFilename(t) {
          q ? this.win?.setRepresentedFilename(t) : this.representedFilename = t;
        }
        getRepresentedFilename() {
          return q ? this.win?.getRepresentedFilename() : this.representedFilename;
        }
        setDocumentEdited(t) {
          q && this.win?.setDocumentEdited(t), this.documentEdited = t;
        }
        isDocumentEdited() {
          return q ? !!this.win?.isDocumentEdited() : !!this.documentEdited;
        }
        focus(t) {
          q && t?.force && is.app.focus({
            steal: !0
          });
          const n = this.win;
          n && (n.isMinimized() && n.restore(), n.isVisible() || n.show(), n.focus());
        }
        get insetButtonPlacement() {
          if (this.availableInsetButtonPlacement) return this.insetButtonsEnabled ??= this.stateService.getItem(Dl.insetWindowControlsEnabledStateStorageKey) === !0, this.insetButtonsEnabled ? this.availableInsetButtonPlacement : void 0;
        }
        updateWindowControls(t) {
          const n = this.win;
          if (!n) return;
          t.insetButtons !== void 0 && t.insetButtons !== this.insetButtonsEnabled && (this.insetButtonsEnabled = t.insetButtons, this.stateService.setItem(Dl.insetWindowControlsEnabledStateStorageKey, t.insetButtons));
          const r = this.insetButtonPlacement;
          if (t.height && this.stateService.setItem(r ? Dl.insetWindowControlHeightStateStorageKey : Dl.windowControlHeightStateStorageKey, t.height), !q && J8(this.configurationService, {
            isGlassWindow: this.isGlassWindow()
          })) n.setTitleBarOverlay({
            color: t.backgroundColor?.trim() === "" ? void 0 : t.backgroundColor,
            symbolColor: t.foregroundColor?.trim() === "" ? void 0 : t.foregroundColor,
            height: t.height ? t.height - 1 : void 0
          });else if (q) {
            if (t.hideTrafficLights === !0) n.setWindowButtonPosition({
              x: -100,
              y: 7
            });else if (t.height !== void 0) {
              const s = w5(CTe()) ? 14 : 16,
                i = Math.floor((t.height - s) / 2),
                a = r ? Math.round(r.inset * t.height / r.titlebarHeight) : 0;
              !i && !a ? n.setWindowButtonPosition(null) : n.setWindowButtonPosition({
                x: a + i + 1,
                y: a + i
              });
            }
          }
        }
        toggleFullScreen() {
          this.setFullScreen(!this.isFullScreen, !1);
        }
        setFullScreen(t, n) {
          X8(this.configurationService, {
            isGlassWindow: this.isGlassWindow()
          }) ? this.setNativeFullScreen(t, n) : this.setSimpleFullScreen(t);
        }
        isGlassWindow() {
          return !1;
        }
        get isFullScreen() {
          if (q && typeof this.transientIsNativeFullScreen == "boolean") return this.transientIsNativeFullScreen;
          const t = this.win,
            n = t?.isFullScreen(),
            r = t?.isSimpleFullScreen();
          return !!(n || r);
        }
        setNativeFullScreen(t, n) {
          const r = this.win;
          r?.isSimpleFullScreen() && r?.setSimpleFullScreen(!1), this.doSetNativeFullScreen(t, n);
        }
        doSetNativeFullScreen(t, n) {
          if (q) {
            this.transientIsNativeFullScreen = t;
            const s = this.joinNativeFullScreenTransition = new br();
            (async () => {
              const i = await Promise.race([s.p, Rn(1e4).then(() => !1)]);
              this.joinNativeFullScreenTransition === s && (this.transientIsNativeFullScreen = void 0, this.joinNativeFullScreenTransition = void 0, !i && t && n && this.win && !this.win.isFullScreen() && (this.logService.warn("window: native macOS fullscreen transition did not happen within 10s from restoring"), this._onDidLeaveFullScreen.fire()));
            })();
          }
          this.win?.setFullScreen(t);
        }
        setSimpleFullScreen(t) {
          const n = this.win;
          n?.isFullScreen() && this.doSetNativeFullScreen(!1, !1), n?.setSimpleFullScreen(t), n?.webContents.focus();
        }
        dispose() {
          super.dispose(), this._win = null;
        }
      }, Af.windowControlHeightStateStorageKey = "windowControlHeight", Af.insetWindowControlHeightStateStorageKey = "insetWindowControlHeight", Af.insetWindowControlsEnabledStateStorageKey = "insetWindowControlsEnabled", n9 = Af, tE = class extends n9 {
        constructor(e, t, n, r, s, i, a, o, l, d, u, m, f, v, T, S, k, y, b, I, B, x, X, G) {
          super(d, I, r, t), this.loggerMainService = n, this.policyService = s, this.userDataProfilesService = i, this.fileService = a, this.applicationStorageMainService = o, this.storageMainService = l, this.themeMainService = u, this.workspacesManagementMainService = m, this.backupMainService = f, this.telemetryService = v, this.dialogMainService = T, this.lifecycleMainService = S, this.productService = k, this.windowsMainService = b, this.cssDevelopmentService = x, this.devBundleStampProvider = X, this._onWillLoad = this._register(new N()), this.onWillLoad = this._onWillLoad.event, this._onDidSignalReady = this._register(new N()), this.onDidSignalReady = this._onDidSignalReady.event, this._onDidDestroy = this._register(new N()), this.onDidDestroy = this._onDidDestroy.event, this._win = null, this.isBrowserViewVisible = !1, this.lastShownAtUnixMs = void 0, this._allowsBackgroundThrottlingControl = !1, this.whenReadyCallbacks = [], this.touchBarGroups = [], this.currentHttpProxy = void 0, this.currentNoProxy = void 0, this.customZoomLevel = void 0, this.wasLoaded = !1, this.readyState = 0, this.parentWindowDisposableStore = new Te();
          {
            this.configObjectUrl = this._register(y.createIPCObjectUrl());
            const [ue, Ce] = this.restoreWindowState(e.state);
            this.windowState = ue, this.logService.trace("window#ctor: using window state", ue);
            const pe = e.shadowWindowForWorkspaceId !== void 0 && e.shadowWindowForWorkspaceId.length > 0,
              Ht = pe;
            this._allowsBackgroundThrottlingControl = e.windowInWindow === void 0 && !pe;
            const Me = B.invokeFunction(Tk, this.windowState, {
              hideBecauseShadowWindow: Ht,
              isGlassWindow: e.isGlassWindow
            }, {
              preload: Yt.asFileUri("vs/base/parts/sandbox/electron-sandbox/preload.js").fsPath,
              additionalArguments: [`--vscode-window-config=${this.configObjectUrl.resource.toString()}`],
              v8CacheOptions: this.environmentMainService.useCodeCache || e.isGlassWindow ? "bypassHeatCheck" : "none"
            });
            if (Pt("code/willCreateCodeBrowserWindow"), this.availableInsetButtonPlacement = G.forWindow(e), e.windowInWindow === void 0) this._win = new is.BrowserWindow(Me), this._id = this._win.id, this.setWin(this._win, Me);else {
              this.browserView = new is.WebContentsView(Me), this.browserView.setBackgroundColor("#00000000");
              const se = 65534;
              let K = 1e3 + Math.round(Math.random() * (se - 1e3));
              for (; this.windowsMainService.getWindowById(K);) K = 1e3 + Math.round(Math.random() * (se - 1e3));
              this._id = K;
            }
            Pt("code/didCreateCodeBrowserWindow"), this.applyState(this.windowState, {
              hideBecauseShadowWindow: Ht,
              isGlassWindow: e.isGlassWindow
            }, Ce), this._lastFocusTime = Date.now();
          }
          let z = parseInt(this.environmentMainService.args["unresponsive-sample-interval"] || "1000"),
            H = parseInt(this.environmentMainService.args["unresponsive-sample-period"] || "15000");
          (z <= 0 || H <= 0 || z > H) && (this.logService.warn(`Invalid unresponsive sample interval (${z}ms) or period (${H}ms), using defaults.`), z = 1e3, H = 15e3), this.jsCallStackMap = new Map(), this.jsCallStackEffectiveSampleCount = Math.round(H / z), this.jsCallStackCollector = this._register(new IT(z)), this.jsCallStackCollectorStopScheduler = this._register(new Br(() => {
            this.stopCollectingJScallStacks();
          }, H)), this.onConfigurationUpdated(), this.createTouchBar(), this.registerListeners();
        }
        get id() {
          return this._id;
        }
        get webContents() {
          return this._win?.webContents ?? this.browserView?.webContents;
        }
        get backupPath() {
          return this._config?.backupPath;
        }
        get openedWorkspace() {
          return this._config?.workspace;
        }
        get profile() {
          if (!this.config) return;
          const e = this.userDataProfilesService.profiles.find(t => t.id === this.config?.profiles.profile.id);
          return this.isExtensionDevelopmentHost && e ? e : this.userDataProfilesService.getProfileForWorkspace(this.config.workspace ?? Sk(this.backupPath, this.isExtensionDevelopmentHost)) ?? this.userDataProfilesService.defaultProfile;
        }
        get remoteAuthority() {
          return this._config?.remoteAuthority;
        }
        isGlassWindow() {
          return this._config?.glass === !0;
        }
        get config() {
          return this._config;
        }
        get isExtensionDevelopmentHost() {
          return !!this._config?.extensionDevelopmentPath;
        }
        get isExtensionTestHost() {
          return !!this._config?.extensionTestsPath;
        }
        get allowsBackgroundThrottlingControl() {
          return this._allowsBackgroundThrottlingControl;
        }
        get isExtensionDevelopmentTestFromCli() {
          return this.isExtensionDevelopmentHost && this.isExtensionTestHost && !this._config?.debugId;
        }
        setReady() {
          if (this.logService.trace(`window#load: window reported ready (id: ${this._id})`), this._win && this.themeMainService.isWindowGlassMode(this._win)) {
            const e = this.themeMainService.getGlassThemeForVibrancy({
              isGlass: !0
            });
            if (q) {
              const t = pk(e);
              t !== void 0 && (this._win.setVibrancy(t), this._win.setBackgroundColor(hk(e)));
            } else ee && (Ap(e) === "mica" ? (this._win.setBackgroundMaterial("mica"), this._win.setBackgroundColor(Mp(e))) : (this._win.setBackgroundMaterial("none"), this._win.setBackgroundColor(this.themeMainService.getBackgroundColor({
              isGlass: !0
            }))));
          }
          for (this.readyState = 2; this.whenReadyCallbacks.length;) this.whenReadyCallbacks.pop()(this);
          this._onDidSignalReady.fire();
        }
        attachToParent(e) {
          if (this.browserView && e && e.win) {
            this.parentWindowId !== void 0 && this.parentWindowDisposableStore.clear(), this.parentWindowId = e.id;
            const t = e.win.getBounds();
            this.browserView.setBounds({
              x: 0,
              y: 0,
              width: t.width,
              height: t.height
            }), this.parentWindowDisposableStore.add({
              dispose: () => {
                this.browserView && e && e.win && (e.win.contentView.removeChildView(this.browserView), this.isBrowserViewVisible = !1);
              }
            }), this.parentWindowDisposableStore.add(O.fromNodeEventEmitter(e.win, "closed")(() => {
              this.close();
            })), this.parentWindowDisposableStore.add(O.fromNodeEventEmitter(e.win, "resize")(() => {
              if (!this.browserView || !e.win || this.windowInWindowExplicitBounds !== void 0) return;
              const n = e.win.getBounds();
              this.browserView.setBounds({
                x: 0,
                y: 0,
                width: n.width,
                height: n.height
              });
            })), this.parentWindowDisposableStore.add(O.fromNodeEventEmitter(e.win, "focus")(() => {
              if (!(!this.browserView || !e.win) && this.isBrowserViewVisible) {
                if (e.win.webContents.isFocused()) return;
                this.browserView.webContents.focus();
              }
            }));
          }
        }
        ready() {
          return new Promise(e => {
            if (this.isReady) return e(this);
            this.whenReadyCallbacks.push(e);
          });
        }
        get isReady() {
          return this.readyState === 2;
        }
        get whenClosedOrLoaded() {
          return new Promise(e => {
            function t() {
              n.dispose(), r.dispose(), e();
            }
            const n = this.onDidClose(() => t()),
              r = this.onWillLoad(() => t());
          });
        }
        registerListeners() {
          let e = this._win && this._register(O.fromNodeEventEmitter(this._win, "unresponsive")(() => this.onWindowError(1)));
          e = this._win && this._register(O.fromNodeEventEmitter(this._win, "responsive")(() => this.onWindowError(4))), e = this._win?.webContents && this._register(O.fromNodeEventEmitter(this._win.webContents, "render-process-gone", (n, r) => r)(n => this.onWindowError(2, {
            ...n
          }))), e = this._win?.webContents && this._register(O.fromNodeEventEmitter(this._win.webContents, "did-fail-load", (n, r, s) => ({
            exitCode: r,
            reason: s
          }))(({
            exitCode: n,
            reason: r
          }) => this.onWindowError(3, {
            reason: r,
            exitCode: n
          }))), e = this.webContents && this._register(O.fromNodeEventEmitter(this.webContents, "will-prevent-unload")(n => n.preventDefault())), e = this.webContents && this._register(O.fromNodeEventEmitter(this.webContents, "did-finish-load")(() => {
            this.pendingLoadConfig && (this._config = this.pendingLoadConfig, this.pendingLoadConfig = void 0);
          })), this._register(this.onDidMaximize(() => {
            this._config && (this._config.maximized = !0);
          })), this._register(this.onDidUnmaximize(() => {
            this._config && (this._config.maximized = !1);
          })), this._register(this.onDidEnterFullScreen(() => {
            this.sendWhenReady("vscode:enterFullScreen", Ae.None);
          })), this._register(this.onDidLeaveFullScreen(() => {
            this.sendWhenReady("vscode:leaveFullScreen", Ae.None);
          })), this._register(this.configurationService.onDidChangeConfiguration(n => this.onConfigurationUpdated(n))), this._register(this.workspacesManagementMainService.onDidDeleteUntitledWorkspace(n => this.onDidDeleteUntitledWorkspace(n)));
          const t = ["https://marketplace.visualstudio.com/*", "https://*.vsassets.io/*", "http://*.cursor.localhost:8001/*", "https://staging-marketplace.cursor.sh/*", "https://marketplace.cursor.sh/*", "https://marketplace.cursorapi.com/*"];
          this.webContents?.session.webRequest.onBeforeSendHeaders({
            urls: t
          }, async (n, r) => {
            const s = await this.getMarketplaceHeaders();
            r({
              cancel: !1,
              requestHeaders: Object.assign(n.requestHeaders, s)
            });
          });
        }
        getMarketplaceHeaders() {
          return this.marketplaceHeadersPromise || (this.marketplaceHeadersPromise = ast(this.productService, this.environmentMainService, this.configurationService, this.fileService, this.applicationStorageMainService, this.telemetryService)), this.marketplaceHeadersPromise;
        }
        async onWindowError(e, t) {
          switch (e) {
            case 2:
              this.logService.error(`CodeWindow: renderer process gone (reason: ${t?.reason || "<unknown>"}, code: ${t?.exitCode || "<unknown>"})`);
              break;
            case 1:
              this.logService.error("CodeWindow: detected unresponsive");
              break;
            case 4:
              this.logService.error("CodeWindow: recovered from unresponsive");
              break;
            case 3:
              this.logService.error(`CodeWindow: failed to load (reason: ${t?.reason || "<unknown>"}, code: ${t?.exitCode || "<unknown>"})`);
              break;
          }
          switch (e) {
            case 1:
            case 2:
              if (this.isExtensionDevelopmentTestFromCli) {
                this.lifecycleMainService.kill(1);
                return;
              }
              if (this.environmentMainService.args["enable-smoke-test-driver"]) {
                await this.destroyWindow(!1, !1), this.lifecycleMainService.quit();
                return;
              }
              if (e === 1) {
                if (this.isExtensionDevelopmentHost || this.isExtensionTestHost || this._win && this._win.webContents && this._win.webContents.isDevToolsOpened()) return;
                this.jsCallStackCollector.trigger(() => this.startCollectingJScallStacks()), this.jsCallStackCollectorStopScheduler.schedule();
                const {
                  response: n,
                  checkboxChecked: r
                } = await this.dialogMainService.showMessageBox({
                  type: "warning",
                  buttons: [E(2666, null), E(2667, null), E(2668, null)],
                  message: E(2669, null),
                  detail: E(2670, null),
                  checkboxLabel: this._config?.workspace ? E(2671, null) : void 0
                }, this._win ?? void 0);
                if (n !== 2) {
                  const s = n === 0;
                  this.stopCollectingJScallStacks(), await this.destroyWindow(s, r);
                }
              } else if (e === 2) {
                let n;
                t ? n = E(2673, null, t.reason, t.exitCode ?? "<unknown>") : n = E(2672, null);
                const {
                    response: r,
                    checkboxChecked: s
                  } = await this.dialogMainService.showMessageBox({
                    type: "warning",
                    buttons: [this._config?.workspace ? E(2674, null) : E(2675, null), E(2676, null)],
                    message: n,
                    detail: this._config?.workspace ? E(2677, null) : E(2678, null),
                    checkboxLabel: this._config?.workspace ? E(2679, null) : void 0
                  }, this._win ?? void 0),
                  i = r === 0;
                await this.destroyWindow(i, s);
              }
              break;
            case 4:
              this.stopCollectingJScallStacks();
              break;
          }
        }
        async destroyWindow(e, t) {
          const n = this._config?.workspace;
          if (t && n) try {
            const r = this.storageMainService.workspaceStorage(n);
            await r.init(), r.delete("memento/workbench.parts.editor"), await r.close();
          } catch (r) {
            this.logService.error(r);
          }
          this._onDidDestroy.fire();
          try {
            if (e && this._config) {
              let r, s;
              ts(n) ? r = {
                folderUri: n.uri
              } : sr(n) ? r = {
                workspaceUri: n.configPath
              } : s = !0, (await this.windowsMainService.open({
                context: 5,
                userEnv: this._config.userEnv,
                cli: lWe(this.environmentMainService.args, this._config.glass === !0),
                urisToOpen: r ? [r] : void 0,
                forceEmpty: s,
                forceNewWindow: !0,
                remoteAuthority: this.remoteAuthority
              })).at(0)?.focus();
            }
          } finally {
            this._win?.destroy();
          }
        }
        onDidDeleteUntitledWorkspace(e) {
          this._config?.workspace?.id === e.id && (this._config.workspace = void 0);
        }
        onConfigurationUpdated(e) {
          if (!e || e.affectsConfiguration("window.menuBarVisibility")) {
            const t = this.getMenuBarVisibility();
            t !== this.currentMenuBarVisibility && (this.currentMenuBarVisibility = t, this.setMenuBarVisibility(t));
          }
          if (!e || e.affectsConfiguration("http.proxy") || e.affectsConfiguration("http.noProxy")) {
            let n = (this.configurationService.inspect("http.proxy").userLocalValue || "").trim() || (process.env.https_proxy || process.env.HTTPS_PROXY || process.env.http_proxy || process.env.HTTP_PROXY || "").trim() || void 0;
            if (n?.indexOf("@") !== -1) {
              const s = F.parse(n),
                i = s.authority.indexOf("@");
              i !== -1 && (n = s.with({
                authority: s.authority.substring(i + 1)
              }).toString());
            }
            n?.endsWith("/") && (n = n.substr(0, n.length - 1));
            const r = r$(this.configurationService.getValue("http.noProxy")).map(s => s.trim()).join(",") || (process.env.no_proxy || process.env.NO_PROXY || "").trim() || void 0;
            if ((n || "").indexOf("@") === -1 && (n !== this.currentHttpProxy || r !== this.currentNoProxy)) {
              this.currentHttpProxy = n, this.currentNoProxy = r;
              const s = n || "",
                i = r ? `${r},<local>` : "<local>";
              this.logService.trace(`Setting proxy to '${s}', bypassing '${i}'`), this.webContents?.session.setProxy({
                proxyRules: s,
                proxyBypassRules: i,
                pacScript: ""
              }), is.app.setProxy({
                proxyRules: s,
                proxyBypassRules: i,
                pacScript: ""
              });
            }
          }
        }
        addTabbedWindow(e) {
          q && e.win && this._win?.addTabbedWindow(e.win);
        }
        load(e, t = Object.create(null)) {
          if (this.logService.trace(`window#load: attempt to load window (id: ${this._id})`), this.isDocumentEdited() && (!t.isReload || !this.backupMainService.isHotExitEnabled()) && this.setDocumentEdited(!1), !t.isReload) {
            this.getRepresentedFilename() && this.setRepresentedFilename("");
            const r = e.glass === !0 ? q8(this.productService.nameShort, e.cdpPort) : this.productService.nameLong;
            this._win?.setTitle(r);
          }
          if (this.updateConfiguration(e, t), this._win) {
            const r = e.glass === !0,
              s = this.themeMainService.isWindowGlassMode(this._win);
            if (r) {
              const i = this.themeMainService.getBackgroundColor({
                isGlass: !0
              });
              this._win.setHasShadow(!0), s || this.themeMainService.setWindowGlassMode(this._win, !0);
              const a = this.themeMainService.getGlassThemeForVibrancy({
                isGlass: !0
              });
              if (q) {
                const o = pk(a);
                o !== void 0 ? (this._win.setBackgroundColor(hk(a)), this._win.setVibrancy(o)) : (this._win.setVibrancy(null), this._win.setBackgroundColor(i));
              } else ee ? (this._win.setVibrancy(null), Ap(a) === "mica" ? (this._win.setBackgroundMaterial("mica"), this._win.setBackgroundColor(Mp(a))) : (this._win.setBackgroundMaterial("none"), this._win.setBackgroundColor(i))) : (this._win.setVibrancy(null), this._win.setBackgroundColor(i));
            } else if (s) {
              const i = this.themeMainService.getBackgroundColor({
                isGlass: !1
              });
              this.themeMainService.setWindowGlassMode(this._win, !1), this._win.setVibrancy(null), ee && this._win.setBackgroundMaterial("none"), this._win.setBackgroundColor(i);
            }
          }
          e.glass === !0 && this._win && (this.readyState === 0 || !this._win.isVisible()) && !e.shadowWindowForWorkspaceId && e.windowInWindow === void 0 && this._win.show(), this.readyState === 0 ? this._config = e : this.pendingLoadConfig = e, this.readyState = 1, this.webContents?.loadURL(Yt.asBrowserUri(`vs/code/electron-sandbox/workbench/workbench${this.environmentMainService.isBuilt ? "" : "-dev"}.html`).toString(!0));
          const n = this.wasLoaded;
          this.wasLoaded = !0, !this.environmentMainService.isBuilt && !this.environmentMainService.extensionTestsLocationURI && !this.environmentMainService.args["enable-smoke-test-driver"] && this._register(new Br(() => {
            this._win && !this._win.isVisible() && !this._win.isMinimized() && !e.shadowWindowForWorkspaceId && e.windowInWindow === void 0 && (this._win.show(), this.focus({
              force: !0
            }), this.webContents?.openDevTools());
          }, 1e4)).schedule(), this._onWillLoad.fire({
            workspace: e.workspace,
            reason: t.isReload ? 3 : n ? 2 : 1
          });
        }
        updateConfiguration(e, t) {
          const n = (this._config ?? this.pendingLoadConfig)?.userEnv;
          if (n) {
            const r = jc(n) && !jc(e.userEnv),
              s = this.isExtensionDevelopmentHost;
            (r || s) && (e.userEnv = {
              ...n,
              ...e.userEnv
            });
          }
          process.env.CHROME_CRASHPAD_PIPE_NAME && Object.assign(e.userEnv, {
            CHROME_CRASHPAD_PIPE_NAME: process.env.CHROME_CRASHPAD_PIPE_NAME
          }), t.disableExtensions !== void 0 && (e["disable-extensions"] = t.disableExtensions);
          try {
            this._win && (e.handle = ie.wrap(this._win.getNativeWindowHandle()));
          } catch (r) {
            this.logService.error(`Error getting native window handle: ${r}`);
          }
          e.fullscreen = this.isFullScreen, e.maximized = this._win?.isMaximized() ?? !1, e.partsSplash = e.glass === !0 ? void 0 : this.themeMainService.getWindowSplash(e.workspace), e.glassSplash = e.glass === !0 ? this.themeMainService.getGlassSplashOrDefault() : void 0, e.zoomLevel = this.getZoomLevel(), e.isCustomZoomLevel = typeof this.customZoomLevel == "number", e.isCustomZoomLevel && e.partsSplash && (e.partsSplash.zoomLevel = e.zoomLevel), Pt("code/willOpenNewWindow"), e.perfMarks = aR(), this.configObjectUrl.update(e);
        }
        async reload(e) {
          const t = Object.assign({}, this._config);
          if (t.workspace = await this.validateWorkspaceBeforeReload(t), delete t.filesToOpenOrCreate, delete t.filesToDiff, delete t.filesToMerge, delete t.filesToWait, delete t.glassLaunchIntent, this.isExtensionDevelopmentHost && e && (t.verbose = e.verbose, t.debugId = e.debugId, t.extensionEnvironment = e.extensionEnvironment, t["inspect-extensions"] = e["inspect-extensions"], t["inspect-brk-extensions"] = e["inspect-brk-extensions"], t["extensions-dir"] = e["extensions-dir"]), t.accessibilitySupport = is.app.isAccessibilitySupportEnabled(), t.isInitialStartup = !1, t.wasRestarted = !1, t.policiesData = this.policyService.serialize(), t.continueOn = this.environmentMainService.continueOn, t.profiles = {
            all: this.userDataProfilesService.profiles,
            profile: this.profile || this.userDataProfilesService.defaultProfile,
            home: this.userDataProfilesService.profilesHome
          }, t.logLevel = this.loggerMainService.getLogLevel(), t.loggers = this.loggerMainService.getGlobalLoggers(), this.cssDevelopmentService.isEnabled) {
            Pt("code/willReloadWindow"), t.willReloadWindowMs = Date.now();
            const n = Ri.create(!1);
            t.cssModules = await this.cssDevelopmentService.getCssModules(), t.cssModulesComputeMs = Math.round(n.elapsed()), t.devBundleMtime = await this.devBundleStampProvider.readStamp(this.environmentMainService.appRoot);
          } else t.cssModules = void 0;
          t.hmr = e?.hmr, this.load(t, {
            isReload: !0,
            disableExtensions: e?.["disable-extensions"]
          });
        }
        async validateWorkspaceBeforeReload(e) {
          if (sr(e.workspace)) {
            const t = e.workspace.configPath;
            if (t.scheme === $.file && !(await this.fileService.exists(t))) return;
          } else if (ts(e.workspace)) {
            const t = e.workspace.uri;
            if (t.scheme === $.file && !(await this.fileService.exists(t))) return;
          }
          return e.workspace;
        }
        serializeWindowState() {
          if (!this._win) return lo();
          if (this.isFullScreen) {
            let n;
            try {
              n = is.screen.getDisplayMatching(this.getBounds());
            } catch {}
            const r = lo();
            return {
              mode: 3,
              display: n ? n.id : void 0,
              width: this.windowState.width || r.width,
              height: this.windowState.height || r.height,
              x: this.windowState.x || 0,
              y: this.windowState.y || 0,
              zoomLevel: this.customZoomLevel,
              glassMode: this._config?.glass === !0 ? !0 : void 0
            };
          }
          const e = Object.create(null);
          let t;
          if (!q && this._win.isMaximized() ? t = 0 : t = 1, t === 0 ? e.mode = 0 : e.mode = 1, t === 1 || t === 0) {
            let n;
            t === 1 ? n = this.getBounds() : n = this._win.getNormalBounds(), e.x = n.x, e.y = n.y, e.width = n.width, e.height = n.height;
          }
          return e.zoomLevel = this.customZoomLevel, this._config?.glass && (e.glassMode = !0), e;
        }
        restoreWindowState(e) {
          Pt("code/willRestoreCodeWindowState");
          let t = !1;
          if (e) {
            this.customZoomLevel = e.zoomLevel;
            try {
              const n = is.screen.getAllDisplays();
              t = n.length > 1, e = kk.validateWindowState(this.logService, e, n);
            } catch (n) {
              this.logService.warn(`Unexpected error validating window state: ${n}
${n.stack}`);
            }
          }
          return Pt("code/didRestoreCodeWindowState"), [e || lo(), t];
        }
        getBounds() {
          if (!this._win) return this.browserView?.getBounds() ?? {
            x: 0,
            y: 0,
            width: 0,
            height: 0
          };
          const [e, t] = this._win.getPosition(),
            [n, r] = this._win.getSize();
          return {
            x: e,
            y: t,
            width: n,
            height: r
          };
        }
        setFullScreen(e, t) {
          super.setFullScreen(e, t), this.sendWhenReady(e ? "vscode:enterFullScreen" : "vscode:leaveFullScreen", Ae.None), this.currentMenuBarVisibility && this.setMenuBarVisibility(this.currentMenuBarVisibility, !1);
        }
        getMenuBarVisibility() {
          let e = iWe(this.configurationService);
          return ["visible", "toggle", "hidden"].indexOf(e) < 0 && (e = "classic"), e;
        }
        setMenuBarVisibility(e, t = !0) {
          q || (e === "toggle" && t && this.send("vscode:showInfoMessage", E(2680, null)), e === "hidden" ? setTimeout(() => {
            this.doSetMenuBarVisibility(e);
          }) : this.doSetMenuBarVisibility(e));
        }
        doSetMenuBarVisibility(e) {
          const t = this.isFullScreen;
          if (this._win) switch (e) {
            case "classic":
              this._win.setMenuBarVisibility(!t), this._win.autoHideMenuBar = t;
              break;
            case "visible":
              this._win.setMenuBarVisibility(!0), this._win.autoHideMenuBar = !1;
              break;
            case "toggle":
              this._win.setMenuBarVisibility(!1), this._win.autoHideMenuBar = !0;
              break;
            case "hidden":
              this._win.setMenuBarVisibility(!1), this._win.autoHideMenuBar = !1;
              break;
          }
        }
        notifyZoomLevel(e) {
          this.customZoomLevel = e;
        }
        getZoomLevel() {
          return typeof this.customZoomLevel == "number" ? this.customZoomLevel : this.configurationService.getValue("window")?.zoomLevel;
        }
        close() {
          if (this._win) this._win.close();else if (this.browserView) {
            try {
              this.browserView.webContents.close({
                waitForBeforeUnload: !1
              });
            } catch (e) {
              this.logService.warn(`Error closing browser view: ${Rt(e)}`);
            }
            this._onDidClose.fire(), this.dispose();
          }
        }
        sendWhenReady(e, t, ...n) {
          this.isReady ? this.send(e, ...n) : this.ready().then(() => {
            t.isCancellationRequested || this.send(e, ...n);
          });
        }
        send(e, ...t) {
          if (this.webContents) {
            if (this._win?.isDestroyed() || this.webContents.isDestroyed()) {
              this.logService.warn(`Sending IPC message to channel '${e}' for window that is destroyed`);
              return;
            }
            try {
              this.webContents.send(e, ...t);
            } catch (n) {
              this.logService.warn(`Error sending IPC message to channel '${e}' of window ${this._id}: ${Rt(n)}`);
            }
          }
        }
        updateTouchBar(e) {
          q && this.touchBarGroups.forEach((t, n) => {
            const r = e[n];
            t.segments = this.createTouchBarGroupSegments(r);
          });
        }
        createTouchBar() {
          if (q) {
            for (let e = 0; e < 10; e++) {
              const t = this.createTouchBarGroup();
              this.touchBarGroups.push(t);
            }
            this._win && this._win.setTouchBar(new is.TouchBar({
              items: this.touchBarGroups
            }));
          }
        }
        createTouchBarGroup(e = []) {
          const t = this.createTouchBarGroupSegments(e),
            n = new is.TouchBar.TouchBarSegmentedControl({
              segments: t,
              mode: "buttons",
              segmentStyle: "automatic",
              change: r => {
                this.sendWhenReady("vscode:runAction", Ae.None, {
                  id: n.segments[r].id,
                  from: "touchbar"
                });
              }
            });
          return n;
        }
        createTouchBarGroupSegments(e = []) {
          return e.map(n => {
            let r;
            n.icon && !If.isThemeIcon(n.icon) && n.icon?.dark?.scheme === $.file && (r = is.nativeImage.createFromPath(F.revive(n.icon.dark).fsPath), r.isEmpty() && (r = void 0));
            let s;
            return typeof n.title == "string" ? s = n.title : s = n.title.value, {
              id: n.id,
              label: r ? void 0 : s,
              icon: r
            };
          });
        }
        async startCollectingJScallStacks() {
          if (!this.jsCallStackCollector.isTriggered()) {
            const e = await this._win?.webContents.mainFrame.collectJavaScriptCallStack();
            if (e) {
              const t = this.jsCallStackMap.get(e) || 0;
              this.jsCallStackMap.set(e, t + 1);
            }
            this.jsCallStackCollector.trigger(() => this.startCollectingJScallStacks());
          }
        }
        stopCollectingJScallStacks() {
          if (this.jsCallStackCollectorStopScheduler.cancel(), this.jsCallStackCollector.cancel(), this.jsCallStackMap.size) {
            let e = `CodeWindow unresponsive samples:
`,
              t = 0;
            const n = Array.from(this.jsCallStackMap.entries()).sort((r, s) => s[1] - r[1]);
            for (const [r, s] of n) {
              if (t += s, Math.round(s * 100 / this.jsCallStackEffectiveSampleCount) > 20) {
                const i = new ITe(r, this.id, this.win?.webContents.getOSProcessId());
                Gm.onUnexpectedError(i);
              }
              e += `<${s}> ${r}
`;
            }
            e += `Total Samples: ${t}
`, e += "For full overview of the unresponsive period, capture cpu profile via https://aka.ms/vscode-tracing-cpu-profile", this.logService.error(e);
          }
          this.jsCallStackMap.clear();
        }
        matches(e) {
          return this.webContents?.id === e.id;
        }
        dispose() {
          if (super.dispose(), this.parentWindowDisposableStore.dispose(), this.browserView) {
            try {
              this.browserView.webContents.isDestroyed() || this.browserView.webContents.destroy();
            } catch (e) {
              this.logService.warn(`Error destroying browser view: ${Rt(e)}`);
            }
            this.browserView = null;
          }
          this.loggerMainService.deregisterLoggers(this.id);
        }
      }, tE = W([w(1, Z), w(2, Oa), w(3, je), w(4, Da), w(5, ji), w(6, dn), w(7, vn), w(8, js), w(9, lt), w(10, co), w(11, fo), w(12, Wd), w(13, $i), w(14, ui), w(15, ft), w(16, Qe), w(17, Uu), w(18, dt), w(19, _r), w(20, oi), w(21, Gc), w(22, f1), w(23, HO)], tE), ITe = class extends Error {
        constructor(e, t, n = 0) {
          const r = Error.stackTraceLimit;
          Error.stackTraceLimit = 0, super(`UnresponsiveSampleError: from window with ID ${t} belonging to process with pid ${n}`), Error.stackTraceLimit = r, this.name = "UnresponsiveSampleError", this.stack = e;
        }
      };
    }
  });