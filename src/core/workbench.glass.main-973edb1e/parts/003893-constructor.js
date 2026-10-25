constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w) {
      super(), this.instantiationService = e, this.logService = n, this.commandService = i, this.productService = r, this.environmentService = s, this.layoutService = o, this.storageService = a, this.keybindingService = l, this.browserViewService = c, this.contextMenuService = u, this.clipboardService = d, this.browserAutomationService = h, this.notificationService = p, this.editorGroupsService = f, this.openerService = g, this.browserSessionDataMainService = _, this.nativeHostService = b, this.workspaceContextService = y, this.experimentService = S, this._composerLogService = k, this.accessibilityService = w, this.guestVisualScaleRead = this._register(new ei()), this.deviceEmulationSync = Promise.resolve(), this.isDeviceFrameZoomInPending = !1, this.deviceFrameZoomEnd = this._register(new ei()), this.isVisible = !1, this.isPaneVisible = !1, this.isDevtoolsOpen = !1, this.isDevtoolsConnected = !1, this.isWebviewReady = !1, this.isInAppDragActive = !1, this.isDevtoolsWebviewReady = !1, this.isFocused = !1, this.pointerOver = !1, this.guestPressShield = this._register(new ei()), this.isOffscreenHost = !1, this.renderLease = this._register(new ei()), this.renderLeaseUntil = 0, this.toolAccessLeaseUntil = 0, this.isManagerDisposed = !1, this.navigationToken = 0, this.consoleLogs = [], this.pendingConsoleLogs = [], this.pendingConsoleBytes = 0, this.hasWarnedConsoleLogCap = !1, this.pendingIsolatedEvals = this._register(new ua()), this.isApplyingPendingNavigation = !1, this.isInitialBlankPending = !0, this.isWebviewPinnedToFrame = !1, this.cachedCanGoBack = !1, this.cachedCanGoForward = !1, this.navigationStateSeq = 0, this.eventListeners = this._register(new Pt()), this.positionSyncDisposables = this._register(new Pt()), this.cover = this._register(new eXx({
        container: () => this.containerElement,
        isThumbnail: () => this.thumbnailContainer !== void 0,
        overlay: () => this.webviewContainerElement,
        webview: () => this.webviewElement,
        window: () => this.currentWindow,
        isVisible: () => this.isVisible,
        isContainerShown: () => this.webviewContainerElement !== void 0 && this.webviewContainerElement.style.opacity !== "0",
        isWebviewReady: () => this.isWebviewReady,
        isOffscreenHost: () => this.isOffscreenHost,
        snapshotLayers: () => this.getSnapshotLayers(),
        captureFrame: async I => {
          const A = await this.nativeHostService.captureWebviewFrame(I);
          return A && {
            width: A[0],
            height: A[1],
            data: A[2]
          };
        },
        showContainer: () => this.showContainer(),
        updateVisibility: () => this.updateVisibility(),
        syncPosition: () => this.syncPosition(),
        keepRenderingAlive: I => this.keepRenderingAlive(I)
      })), this.pageCovered = this.cover.pageCovered, this.zoomLevelResync = this._register(new Wu(() => this.syncZoomLevelFromGuest(), 100)), this.isResizingDevtools = !1, this.pendingFindRestoreStallCount = 0, this.guestHasBeenFocused = !1, this.thumbnailScale = 1, this.thumbnailInternalSize = {
        width: 960,
        height: 540
      }, this._onDidFocus = this._register(new Ze()), this.onDidFocus = this._onDidFocus.event, this._onDidBlur = this._register(new Ze()), this.onDidBlur = this._onDidBlur.event, this._onDidChangePointerOver = this._register(new Ze()), this.onDidChangePointerOver = this._onDidChangePointerOver.event, this._onDidChangePaneVisibility = this._register(new Ze()), this.onDidChangePaneVisibility = this._onDidChangePaneVisibility.event, this._onIpcMessage = this._register(new Ze()), this.onIpcMessage = this._onIpcMessage.event, this._onDidFinishLoad = this._register(new Ze()), this.onDidFinishLoad = this._onDidFinishLoad.event, this._onDidFailLoad = this._register(new Ze()), this.onDidFailLoad = this._onDidFailLoad.event, this.pendingConfirmExternalEvents = [], this.viewId = t, this.externalSchemeConfirmation = new uXx(this.nativeHostService, this.logService, "[WebviewBrowserManager]"), this.tabState = Sc("browser-tab-state", void 0), this.findState = Sc("browser-find-state", {
        ...Lro
      }), this.responsiveDesignMode = Sc("browser-responsive-design-mode", void 0), this.agentDeviceEmulation = Sc("browser-agent-device-emulation", void 0), this.deviceEmulation = Sc("browser-device-emulation", void 0), this.guestVisualScale = Sc("browser-guest-visual-scale", 1), this.deviceFrameBox = Ryt({
        debugName: "browser-device-frame-box",
        equalsFn: bW
      }, void 0), this.devtoolsDockWidth = Sc("browser-devtools-dock-width", 0), this.devtoolsWidth = this.storageService.getNumber(Yay, 0, kXx), this._register(this.browserViewService.onConfirmExternalSchemeNavigation(I => {
        this.promptForCancelledGuestNavigation(I);
      })), this._register(PXx(I => {
        if (I.sourceViewId === this.viewId) return;
        const A = this.currentOrigin ?? this.getOrigin(this.getURL());
        if (!A || A !== I.origin) return;
        const P = Date.now();
        this.originReloadedAt && P - this.originReloadedAt < 5e3 || (this.originReloadedAt = P, this.reloadIgnoringCache());
      })), this._register(GAe(I => {
        I === this.currentWindowId && this.zoomLevelResync.schedule();
      }));
      const T = Ut.matchMedia(Uay);
      this._register(si(T, "change", () => void this.cover.onColorSchemeChanged(T.matches))), this._register(this.experimentService.getFeatureGateProperty(tly).event(() => this.applyGuestRenderingVisibility()));
    }
    sanitizeClickedLinkUrl(t) {
      return ily(t) ? (this.logService.warn("[WebviewBrowserManager] Blocking clicked file:// URL and redirecting to about:blank#blocked", t), Zay) : t;
    }
    openPageInitiatedUrl(t) {
      const {
          rawUrl: e,
          source: n,
          inactive: i,
          trackingId: r
        } = t,
        s = this.isCanvasView();
      switch (Kfu(e, s ? "external-open" : "browser-tab")) {
        case "navigate":
          this.openLinkUrl(e, {
            inactive: i,
            trackingId: r
          });
          return;
        case "confirm-external":
          this.confirmExternalSchemeNavigation({
            rawUrl: e,
            source: n
          });
          return;
        case "drop":
          this.logService.warn(`[WebviewBrowserManager] Blocking page-originated URL with unparseable or denied scheme (${n}): ${e}`), !s && ily(e) && this.openLinkUrl(Zay, {
            inactive: i,
            trackingId: r
          });
          return;
      }
    }
    isCanvasView() {
      return Jmh(this.viewId);
    }
    confirmExternalSchemeNavigation(t) {
      const {
        rawUrl: e,
        source: n
      } = t;
      return this.isCanvasView() ? (this.logService.warn(`[WebviewBrowserManager] Dropping canvas page-originated non-web URL (${n}): ${e}`), Promise.resolve()) : this.externalSchemeConfirmation.confirmAndOpen({
        rawUrl: e,
        source: n,
        targetWindowId: this.currentWindowId
      });
    }
    promptForCancelledGuestNavigation(t, e) {
      const n = this.tryGetWebContentsId();
      if (n === void 0) {
        this.webviewElement && (this.pendingConfirmExternalEvents.push({
          event: t,
          queuedAtMs: e ?? Date.now()
        }), this.pendingConfirmExternalEvents.length > CXx && this.pendingConfirmExternalEvents.shift());
        return;
      }
      n === t.webContentsId && this.confirmExternalSchemeNavigation({
        rawUrl: t.url,
        source: "main-confirm-external"
      });
    }
    flushPendingConfirmExternalNavigations() {
      if (this.pendingConfirmExternalEvents.length === 0) return;
      const t = this.pendingConfirmExternalEvents.splice(0),
        e = Date.now();
      for (const {
        event: n,
        queuedAtMs: i
      } of t) {
        if (e - i > TXx) {
          this.logService.warn(`[WebviewBrowserManager] Dropping stale confirm-external for ${n.url}; the page it was cancelled on is gone`);
          continue;
        }
        this.promptForCancelledGuestNavigation(n, i);
      }
    }
    openLinkUrl(t, e) {
      const n = e?.inactive === !0;
      this.isCanvasView() ? this.openerService.open(t, {
        openExternal: !0
      }) : this.commandService.executeCommand("workbench.action.openBrowserEditor", {
        url: t,
        inactive: n,
        preserveFocus: n,
        trackingId: e?.trackingId ?? "link",
        sourceBrowserId: this.viewId
      });
    }
    createDefaultTabState() {
      return {
        url: "",
        showConsole: !1,
        loadError: void 0,
        loadErrorDetails: void 0,
        loadErrorKind: void 0,
        isLoading: !1
      };
    }
    getPartition() {
      return mXx({
        environmentService: this.environmentService,
        productService: this.productService,
        workspaceContextService: this.workspaceContextService
      });
    }
    getPreloadPath() {
      return Gp.asFileUri("vs/workbench/contrib/composer/browser/preload-webview-browser.js").fsPath;
    }
    async createBrowserView() {
      this.resetConsoleLogs(), this.tabState.set(this.createDefaultTabState(), void 0), await this.setupCertificateHandler(), this.logService.trace(`[WebviewBrowserManager] Browser view created with viewId: ${this.viewId}`);
    }
    async setupCertificateHandler() {
      if (!Cm) return;
      const t = this.getPartition();
      try {
        await Cm.invoke("vscode:setupWebviewCertificateHandler", t);
        const e = this.storageService.get(Nro, 1, "{}"),
          n = JSON.parse(e),
          i = Object.keys(n);
        i.length > 0 && (await Cm.invoke("vscode:webviewLoadRememberedCertificates", i));
      } catch (e) {
        this.logService.error("[WebviewBrowserManager] Failed to setup certificate handler:", e);
      }
    }
    async destroyBrowserView() {
      this.pendingNavigationUrl = void 0, this.pendingConfirmExternalEvents = [], this.clearPendingFindQuery(), this.cleanupPositionSync(), this.cleanupEventListeners(), this.clearRenderLease(), this.removeGuestWebview(), this.devtoolsWebviewElement && (this.devtoolsWebviewElement.remove(), this.devtoolsWebviewElement = void 0), this.publishDevtoolsDockWidth(!1), this.webviewContainerElement && (this.webviewContainerElement.remove(), this.webviewContainerElement = void 0), this.containerElement = void 0, this.isOffscreenHost = !1, this.currentWindowId = void 0, this.currentWindow = void 0, this.isWebviewReady = !1, this.isDevtoolsWebviewReady = !1, this.isFocused = !1, this.isInitialBlankPending = !0, this.resetConsoleLogs(), this.tabState.set(void 0, void 0), this.findState.set({
        ...Lro
      }, void 0);
    }
    async flushSession() {
      this.clearPendingFindQuery(), this.resetConsoleLogs(), this.tabState.set(this.createDefaultTabState(), void 0), this.findState.set({
        ...Lro
      }, void 0);
    }
    async attachToContainer(t) {
      if (this.isManagerDisposed) return;
      this.isOffscreenHost = !1;
      const e = Qr(t),
        n = e.vscodeWindowId;
      if (this.currentWindowId !== void 0 && this.currentWindowId !== n) {
        const r = this.tabState.get();
        let s = r?.url || "";
        if (this.webviewElement && this.isWebviewReady) try {
          const a = this.webviewElement.getURL();
          Pro(s, a) && (s = a, this.updateTabState({
            url: a
          }));
        } catch {}
        const o = r?.zoomLevel || 0;
        this.pendingConfirmExternalEvents = [], this.cleanupPositionSync(), this.cleanupEventListeners(), this.removeGuestWebview(), this.devtoolsWebviewElement && (this.devtoolsWebviewElement.remove(), this.devtoolsWebviewElement = void 0), this.webviewContainerElement && (this.webviewContainerElement.remove(), this.webviewContainerElement = void 0), this.isWebviewReady = !1, this.isDevtoolsWebviewReady = !1, this.isDevtoolsOpen = !1, this.isDevtoolsConnected = !1, this.isInitialBlankPending = !0, this.blur(), this.currentWindowId = n, this.currentWindow = e, this.containerElement = t, this.createWebviewElements(), this.setupPositionSync(), s && this.navigate(s), o !== 0 && this.setZoomLevel(o);
        return;
      }
      this.currentWindowId = n, this.currentWindow = e, this.containerElement = t, !this.webviewContainerElement || !this.webviewElement ? (this.teardownGuestWebviewShell(), this.createWebviewElements(), this.setupPositionSync()) : (this.webviewContainerElement.isConnected || (this.containerElement?.closest('[data-component="root"]') ?? this.layoutService.getContainer(e)).appendChild(this.webviewContainerElement), this.setupPositionSync()), this.updateVisibility(), this.syncPosition(), this.reconcileUrlFromWebviewAsync();
    }
    teardownGuestWebviewShell() {
      this.pendingConfirmExternalEvents = [], this.cleanupEventListeners(), this.cleanupPositionSync(), this.removeGuestWebview(), this.devtoolsWebviewElement && (this.devtoolsWebviewElement.remove(), this.devtoolsWebviewElement = void 0), this.webviewContainerElement && (this.webviewContainerElement.remove(), this.webviewContainerElement = void 0), this.browserContainerElement = void 0, this.devtoolsContainerElement = void 0, this.devtoolsSashElement = void 0, this.isWebviewReady = !1, this.isDevtoolsWebviewReady = !1, this.isDevtoolsOpen = !1, this.isDevtoolsConnected = !1, this.isFocused = !1, this.isInitialBlankPending = !0;
    }
    async waitForGuestDomReady(t = 2e3) {
      if (this.isWebviewReady && this.webviewElement) return !0;
      const e = this.webviewElement;
      return e ? new Promise(n => {
        const i = setTimeout(() => {
            e.removeEventListener("dom-ready", r), n(this.isWebviewReady);
          }, t),
          r = () => {
            clearTimeout(i), e.removeEventListener("dom-ready", r), n(!0);
          };
        e.addEventListener("dom-ready", r);
      }) : !1;
    }
    async ensureLiveGuestWebview() {
      if (this.webviewElement) {
        if (this.isWebviewReady || (await this.waitForGuestDomReady()), this.webviewElement && this.isWebviewReady) try {
          return await this.webviewElement.executeJavaScript("true"), {
            healed: !1
          };
        } catch (e) {
          this.logService.warn(`[WebviewBrowserManager] Guest webview dead for ${this.viewId}, recreating`, e);
        }
      } else this.logService.warn(`[WebviewBrowserManager] Guest webview missing for ${this.viewId}, recreating`);
      return !this.containerElement || !this.currentWindow ? {
        healed: !1,
        reason: "no-container"
      } : (this.teardownGuestWebviewShell(), this.createWebviewElements(), this.setupPositionSync(), this.updateVisibility(), this.syncPosition(), {
        healed: !0,
        reason: (await this.waitForGuestDomReady()) ? "recreated-ready" : "recreated-pending-ready"
      });
    }
    createWebviewElements() {
      if (!this.containerElement || !this.currentWindow) return;
      this.webviewContainerElement = this.currentWindow.document.createElement("div"), this.webviewContainerElement.className = "webview-browser-container", this.webviewContainerElement.style.cssText = `
			position: fixed;
			display: flex;
			overflow: hidden;
			min-width: 0;
			min-height: 0;
		`, this.hideContainer();
      const t = this.currentWindow.document.createElement("div");
      t.className = "webview-browser-content", t.style.cssText = `
			flex: 1;
			display: flex;
			position: relative;
			overflow: hidden;
			min-width: 0;
			min-height: 0;
		`, this.browserContainerElement = t;
      const e = this.currentWindow.document.createElement("webview");
      e.setAttribute("partition", this.getPartition()), e.setAttribute("preload", `file://${this.getPreloadPath()}`), e.setAttribute("webpreferences", "contextIsolation=yes, nodeIntegration=no, sandbox=yes"), e.setAttribute("allowpopups", "true"), e.style.cssText = "width: 100%; height: 100%; flex: 1;", e.src = "about:blank", this.webviewElement = e, this.syncWebviewAccessibleName(void 0), this.guestHasBeenFocused = !1, this.resetCachedNavigationState(), t.appendChild(e);
      const n = this.currentWindow.document.createElement("div");
      n.className = "webview-devtools-sash", n.style.cssText = `
			width: ${Xay}px;
			cursor: ew-resize;
			background: var(--vscode-sideBar-background);
			display: none;
			flex-shrink: 0;
			position: relative;
			z-index: 10;
		`, this.devtoolsSashElement = n, this.setupDevtoolsSashEvents(n);
      const i = this.currentWindow.document.createElement("div");
      i.className = "webview-devtools-container", i.style.cssText = `
			flex: 0 0 0;
			display: none;
			min-width: ${Qay}px;
		`, this.devtoolsContainerElement = i, this.webviewContainerElement.appendChild(t), this.webviewContainerElement.appendChild(n), this.webviewContainerElement.appendChild(i), (this.containerElement.closest('[data-component="root"]') ?? this.layoutService.getContainer(this.currentWindow)).appendChild(this.webviewContainerElement), this.setupEventListeners(), this.applyDeviceFrameInteractivity(), this.publishDevtoolsDockWidth(!1);
    }
    setupEventListeners() {
      if (!this.webviewElement) return;
      const t = this.webviewElement;
      this.registerPopupListeners();
      const e = this.currentWindow;
      if (e) {
        const T = A => {
            A.dataTransfer?.types.includes(AXx) && (this.isInAppDragActive = !0, this.updateContainerInteractivity(), e.document.addEventListener("mousemove", I, !0));
          },
          I = () => {
            this.isInAppDragActive && (this.isInAppDragActive = !1, this.updateContainerInteractivity(), e.document.removeEventListener("mousemove", I, !0));
          };
        e.document.addEventListener("dragstart", T), e.document.addEventListener("dragend", I, !0), e.document.addEventListener("drop", I, !0), this.eventListeners.add({
          dispose: () => {
            e.document.removeEventListener("dragstart", T), e.document.removeEventListener("dragend", I, !0), e.document.removeEventListener("drop", I, !0), e.document.removeEventListener("mousemove", I, !0), this.isInAppDragActive = !1;
          }
        });
      }
      const n = this.webviewContainerElement;
      if (n) {
        const T = () => this.setPointerOver(!0),
          I = () => this.setPointerOver(!1);
        n.addEventListener("pointerenter", T), n.addEventListener("pointerleave", I), this.eventListeners.add({
          dispose: () => {
            n.removeEventListener("pointerenter", T), n.removeEventListener("pointerleave", I), this.setPointerOver(!1);
          }
        });
      }
      const i = () => {
          this.isWebviewReady = !0, this.refreshNavigationState(), this.logService.trace(`[WebviewBrowserManager] Webview dom-ready for ${this.viewId}`), this.reconcileUrlFromWebviewAsync(), this.flushPendingConfirmExternalNavigations(), this.forgetAgentDeviceEmulationOfReplacedGuest(), this.queueDeviceEmulationSync();
        },
        r = () => {
          this.activeFindRequestId = void 0, this.updateTabState({
            loadError: void 0,
            loadErrorDetails: void 0,
            loadErrorKind: void 0,
            certificateError: void 0,
            isLoading: !0
          }), this.findState.get().visible && this.findState.get().query && this.updateFindState({
            isSearching: !0,
            matches: 0,
            activeMatchOrdinal: 0
          });
          try {
            const T = t.getWebContentsId();
            this.browserViewService.setupWebviewNetworkTracking(T).catch(I => this.logService.error("[WebviewBrowserManager] Network tracking setup failed:", I)), this.flushPendingConfirmExternalNavigations();
          } catch (T) {
            this.logService.trace("[WebviewBrowserManager] Skipping network tracking setup: webContentsId not available yet", T);
          }
        },
        s = () => {
          this.refreshNavigationState(), this.updateTabState(this.collectLoadSettledTabStateUpdates({
            isLoading: !1
          })), this.navigationTimeoutHandle && (clearTimeout(this.navigationTimeoutHandle), this.navigationTimeoutHandle = void 0), this.tryApplyPendingNavigation("did-stop-loading");
          const T = this.pushedDeviceEmulation;
          T?.reloadPending && T.webContentsId === this.tryGetWebContentsId() && (this.pushedDeviceEmulation = {
            ...T,
            reloadPending: !this.reloadForDeviceEmulation()
          }), this.readGuestVisualScale();
        },
        o = () => {
          this.updateTabState(this.collectLoadSettledTabStateUpdates({
            isLoading: !1
          })), this.navigationTimeoutHandle && (clearTimeout(this.navigationTimeoutHandle), this.navigationTimeoutHandle = void 0);
          const T = this.getURL();
          setTimeout(() => this.restoreZoomForUrl(T), 0), this.maybeEmitOriginReloadAfterFinishLoad(T), this.replayFindStateAfterLoad(), this.keepRenderingAliveAfterOffscreenLoad(), this.cover.onPageChanged(), this._onDidFinishLoad.fire(), this.tryApplyPendingNavigation("did-finish-load");
        },
        a = T => {
          const I = T;
          I.result && this.handleFoundInPage(I.result);
        },
        l = async T => {
          const I = T;
          if (!I.isMainFrame) return;
          if (I.errorCode === -3) {
            this.logService.trace("[WebviewBrowserManager] Navigation aborted (likely due to redirect), ignoring error"), this.tryApplyPendingNavigation("did-fail-load-aborted");
            return;
          }
          const A = I.errorCode === -202 || I.errorCode === -203 || I.errorCode === -200 || I.errorCode === -201 || I.errorCode === -2 || I.errorDescription && I.errorDescription.includes("CERT"),
            P = I.validatedURL && I.validatedURL.startsWith("https://");
          if ((A || P) && I.validatedURL) try {
            const j = new URL(I.validatedURL).hostname,
              $ = await this.getCertificateError(j);
            if ($) {
              this.updateTabState({
                certificateError: {
                  url: $.url,
                  error: $.error,
                  issuerName: $.certificate.issuerName,
                  subjectName: $.certificate.subjectName,
                  validStart: $.certificate.validStart,
                  validExpiry: $.certificate.validExpiry,
                  fingerprint: $.certificate.fingerprint
                },
                isLoading: !1,
                pendingUrl: this.pendingNavigationUrl,
                pageTitle: ""
              }), this.navigationTimeoutHandle && (clearTimeout(this.navigationTimeoutHandle), this.navigationTimeoutHandle = void 0);
              return;
            }
          } catch (j) {
            this.logService.debug("[WebviewBrowserManager] Failed to get certificate error:", j);
          }
          let M = "Failed to load page",
            N = "network";
          const O = [];
          I.errorCode === -105 ? (N = "dns", M = "Check if the URL is correct, or check your internet connection.", O.push(`Error: ${I.errorDescription || "ERR_NAME_NOT_RESOLVED"}`)) : I.errorCode === -106 ? (N = "connection", M = "Connection refused. The server may not be accepting connections.", O.push(`Error: ${I.errorDescription || "ERR_CONNECTION_REFUSED"}`)) : I.errorCode === -108 ? (M = "Connection timed out.", O.push(`Error: ${I.errorDescription || "ERR_CONNECTION_TIMED_OUT"}`)) : I.errorCode === -324 ? (M = "Connection was reset.", O.push(`Error: ${I.errorDescription || "ERR_CONNECTION_RESET"}`)) : I.errorDescription && (M = I.errorDescription), I.errorCode && O.push(`Error Code: ${I.errorCode}`), I.validatedURL && O.push(`URL: ${I.validatedURL}`);
          const U = {
            loadError: M,
            loadErrorDetails: O.length > 0 ? O.join(`
`) : void 0,
            loadErrorKind: N,
            isLoading: !1,
            pendingUrl: this.pendingNavigationUrl,
            pageTitle: ""
          };
          I.validatedURL && (U.url = I.validatedURL), this.refreshNavigationState(), this.updateTabState(U), this.navigationTimeoutHandle && (clearTimeout(this.navigationTimeoutHandle), this.navigationTimeoutHandle = void 0), this.keepRenderingAliveAfterOffscreenLoad(), this._onDidFailLoad.fire();
        },
        c = T => {
          const I = T;
          this.logService.trace("[WebviewBrowserManager] did-navigate to:", I.url);
          const A = I.url;
          if (A === "about:blank" || A === "") return;
          if (this.isInitialBlankPending) {
            this.isInitialBlankPending = !1;
            try {
              t.clearHistory();
            } catch {}
          }
          this.updateOriginState(A), this.refreshNavigationState(), this.updateTabState({
            url: I.url,
            pendingUrl: this.pendingNavigationUrl
          }), this.restoreZoomForUrl(I.url), this.cover.onPageChanged(), this.tabState.get()?.isLoading && (this.updateTabState({
            isLoading: !1
          }), this.navigationTimeoutHandle && (clearTimeout(this.navigationTimeoutHandle), this.navigationTimeoutHandle = void 0));
        },
        u = T => {
          const I = T;
          this.refreshNavigationState(), I.isMainFrame && (I.url === "about:blank" || I.url === "" || (this.updateTabState({
            url: I.url,
            pendingUrl: this.pendingNavigationUrl
          }), this.cover.onPageChanged()));
        },
        d = T => {
          const I = T;
          if (this.logService.trace("[WebviewBrowserManager] will-navigate to:", I.url), Kfu(I.url) !== "navigate") return;
          this.resetConsoleLogs(), this.updateTabState({
            isLoading: !0,
            loadError: void 0,
            loadErrorDetails: void 0,
            loadErrorKind: void 0,
            certificateError: void 0
          }), this.hasWarnedConsoleLogCap = !1, this.navigationToken++, this.navigationTimeoutHandle && clearTimeout(this.navigationTimeoutHandle);
          const A = this.navigationToken;
          this.navigationTimeoutHandle = setTimeout(() => {
            A === this.navigationToken && (this.updateTabState({
              isLoading: !1,
              pendingUrl: this.pendingNavigationUrl
            }), this.tryApplyPendingNavigation("timeout")), this.navigationTimeoutHandle = void 0;
          }, NXx);
        },
        h = T => {
          const I = T,
            A = this.tabState.get()?.url;
          let P;
          if (A) try {
            P = `https://www.google.com/s2/favicons?domain=${new URL(A).hostname}&sz=64`;
          } catch (N) {
            this._composerLogService.debug("[WebviewBrowserManager] Failed to update favicon:", N);
          }
          const M = I.title?.trim();
          this.updateTabState({
            pageTitle: M || "",
            favicon: P
          });
        },
        p = () => {
          this.guestHasBeenFocused = !0, !this.isFocused && (this.isFocused = !0, this.logService.trace("[WebviewBrowserManager] Browser view focused"), this._onDidFocus.fire());
        },
        f = () => {
          this.isFocused && (this.isFocused = !1, this.logService.trace("[WebviewBrowserManager] Browser view blurred"), this._onDidBlur.fire());
        },
        g = T => {
          const I = T,
            P = ["log", "warning", "error", "debug", "info"][I.level] || "log",
            M = this.tabState.get();
          M && (this.pendingConsoleLogs.push({
            uuid: xi(),
            method: P,
            args: [I.message],
            timestamp: Date.now(),
            url: M.url || "",
            source: I.sourceId ? {
              fileName: I.sourceId.split("/").pop() || I.sourceId,
              file: I.sourceId,
              line: I.line,
              column: 0
            } : void 0
          }), this.pendingConsoleBytes += I.message.length, this.pendingConsoleLogs.length >= Rro.maxEntries || this.pendingConsoleBytes >= BXx ? this.flushConsoleLogs() : this.scheduleConsoleLogFlush()), this.logService.trace(`[WebviewBrowser Console] [${P}]`, I.message);
        },
        _ = T => {
          const I = T,
            A = I.channel,
            P = I.args;
          if (A === "cursor-isolated-eval-result") {
            this.settleIsolatedEval(P[0]);
            return;
          }
          if (this._onIpcMessage.fire({
            channel: A,
            args: P
          }), A === "open-url-new-tab" || A === "open-url-side-group") {
            const M = P[0],
              N = A === "open-url-side-group" || M.disposition === "background-tab";
            this.openPageInitiatedUrl({
              rawUrl: M.url,
              source: "ipc_open_url",
              inactive: N,
              trackingId: "ipc_open_url"
            });
          } else if (A === "passkey-request-stalled") this.notificationService.info(D(5273, null));else if (A === "passkey-hybrid-unsupported") this.notificationService.info(D(5274, null));else if (A === "keyboard-shortcut") {
            const M = P[0];
            this.handleKeyboardShortcut(M.shortcut);
          } else if (A === "did-keydown") {
            const M = P[0];
            this.handleKeyEvent("keydown", M);
          } else A === "did-pointerdown" && this.shieldHostDuringGuestPress();
        },
        b = () => {
          this.isDevtoolsOpen = !0, this.isDevtoolsConnected = !0, this._onIpcMessage.fire({
            channel: "devtools-opened",
            args: []
          });
        },
        y = () => {
          this.isDevtoolsOpen = !1, this.isDevtoolsConnected = !1, this._onIpcMessage.fire({
            channel: "devtools-closed",
            args: []
          });
        },
        S = T => {
          T.preventDefault();
          const I = T,
            A = I.disposition === "background-tab";
          this.openPageInitiatedUrl({
            rawUrl: I.url,
            source: "new-window",
            inactive: A,
            trackingId: "target_blank"
          });
        },
        k = T => {
          const I = T;
          this._onIpcMessage.fire({
            channel: "update-target-url",
            args: [{
              url: I.url
            }]
          });
        },
        w = T => {
          T.preventDefault(), this.showWebviewContextMenu(T.params);
        };
      t.addEventListener("dom-ready", i), t.addEventListener("did-start-loading", r), t.addEventListener("did-stop-loading", s), t.addEventListener("did-finish-load", o), t.addEventListener("found-in-page", a), t.addEventListener("did-fail-load", l), t.addEventListener("did-navigate", c), t.addEventListener("did-navigate-in-page", u), t.addEventListener("will-navigate", d), t.addEventListener("page-title-updated", h), t.addEventListener("focus", p), t.addEventListener("blur", f), t.addEventListener("console-message", g), t.addEventListener("ipc-message", _), t.addEventListener("devtools-opened", b), t.addEventListener("devtools-closed", y), t.addEventListener("new-window", S), t.addEventListener("update-target-url", k), t.addEventListener("context-menu", w), this.eventListeners.add({
        dispose: () => {
          t.removeEventListener("dom-ready", i), t.removeEventListener("did-start-loading", r), t.removeEventListener("did-stop-loading", s), t.removeEventListener("did-finish-load", o), t.removeEventListener("found-in-page", a), t.removeEventListener("did-fail-load", l), t.removeEventListener("did-navigate", c), t.removeEventListener("did-navigate-in-page", u), t.removeEventListener("will-navigate", d), t.removeEventListener("page-title-updated", h), t.removeEventListener("focus", p), t.removeEventListener("blur", f), t.removeEventListener("console-message", g), t.removeEventListener("ipc-message", _), t.removeEventListener("devtools-opened", b), t.removeEventListener("devtools-closed", y), t.removeEventListener("new-window", S), t.removeEventListener("update-target-url", k), t.removeEventListener("context-menu", w);
        }
      });
    }
    async ensureDevtoolsWebview() {
      if (!this.devtoolsContainerElement || !this.currentWindow) return;
      if (this.devtoolsWebviewElement) return this.isDevtoolsWebviewReady || (await this.waitForDevtoolsWebviewReady(this.devtoolsWebviewElement)), this.devtoolsWebviewElement;
      const t = this.currentWindow.document.createElement("webview");
      t.style.cssText = "width: 100%; height: 100%;", t.src = "about:blank", this.devtoolsWebviewElement = t, this.isDevtoolsWebviewReady = !1;
      const e = () => {
        this.isDevtoolsWebviewReady = !0;
      };
      return t.addEventListener("did-attach", e), t.addEventListener("dom-ready", e), this.eventListeners.add({
        dispose: () => {
          t.removeEventListener("did-attach", e), t.removeEventListener("dom-ready", e);
        }
      }), this.devtoolsContainerElement.appendChild(t), await this.waitForDevtoolsWebviewReady(t), this.devtoolsWebviewElement === t ? t : void 0;
    }
    waitForDevtoolsWebviewReady(t, e = 2e3) {
      return this.isDevtoolsWebviewReady ? Promise.resolve() : new Promise(n => {
        const i = setTimeout(() => {
            t.removeEventListener("dom-ready", r), n();
          }, e),
          r = () => {
            clearTimeout(i), t.removeEventListener("dom-ready", r), n();
          };
        t.addEventListener("dom-ready", r);
      });
    }
    getContextMenuCoordinates(t) {
      if (!this.webviewElement || !this.currentWindow) return;
      const e = this.webviewElement.getBoundingClientRect(),
        n = Math.round(t.x),
        i = Math.round(t.y);
      if (!Number.isFinite(n) || !Number.isFinite(i)) return;
      const r = E8(this.currentWindow),
        s = n / r,
        o = i / r,
        a = 2,
        l = s >= Math.floor(e.left) - a && s <= Math.ceil(e.right) + a && o >= Math.floor(e.top) - a && o <= Math.ceil(e.bottom) + a,
        c = l ? s : e.left + s,
        u = l ? o : e.top + o;
      return {
        menuAnchor: {
          x: Math.round(c),
          y: Math.round(u)
        },
        inspectPoint: {
          x: n,
          y: i
        }
      };
    }