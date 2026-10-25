constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A) {
      super(), this.instantiationService = t, this.logService = n, this.commandService = i, this.productService = r, this.environmentService = s, this.layoutService = o, this.storageService = a, this.keybindingService = c, this.browserViewService = l, this.contextMenuService = u, this.clipboardService = h, this.browserAutomationService = p, this.notificationService = g, this.editorGroupsService = f, this.openerService = v, this.browserSessionDataMainService = b, this.nativeHostService = y, this.workspaceContextService = w, this.experimentService = E, this._composerLogService = x, this.accessibilityService = A, this.guestVisualScaleRead = this._register(new on()), this.deviceEmulationSync = Promise.resolve(), this.isDeviceFrameZoomInPending = !1, this.deviceFrameZoomEnd = this._register(new on()), this.isVisible = !1, this.isPaneVisible = !1, this.isDevtoolsOpen = !1, this.isDevtoolsConnected = !1, this.isWebviewReady = !1, this.isInAppDragActive = !1, this.isDevtoolsWebviewReady = !1, this.isFocused = !1, this.pointerOver = !1, this.guestPressShield = this._register(new on()), this.isOffscreenHost = !1, this.renderLease = this._register(new on()), this.renderLeaseUntil = 0, this.toolAccessLeaseUntil = 0, this.isManagerDisposed = !1, this.navigationToken = 0, this.consoleLogs = [], this.pendingConsoleLogs = [], this.pendingConsoleBytes = 0, this.hasWarnedConsoleLogCap = !1, this.pendingIsolatedEvals = this._register(new fo()), this.isApplyingPendingNavigation = !1, this.isInitialBlankPending = !0, this.isWebviewPinnedToFrame = !1, this.cachedCanGoBack = !1, this.cachedCanGoForward = !1, this.navigationStateSeq = 0, this.eventListeners = this._register(new We()), this.positionSyncDisposables = this._register(new We()), this.cover = this._register(new dgw({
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
        captureFrame: async D => {
          const L = await this.nativeHostService.captureWebviewFrame(D);
          return L && {
            width: L[0],
            height: L[1],
            data: L[2]
          };
        },
        showContainer: () => this.showContainer(),
        updateVisibility: () => this.updateVisibility(),
        syncPosition: () => this.syncPosition(),
        keepRenderingAlive: D => this.keepRenderingAlive(D)
      })), this.pageCovered = this.cover.pageCovered, this.zoomLevelResync = this._register(new sc(() => this.syncZoomLevelFromGuest(), 100)), this.isResizingDevtools = !1, this.pendingFindRestoreStallCount = 0, this.guestHasBeenFocused = !1, this.thumbnailScale = 1, this.thumbnailInternalSize = {
        width: 960,
        height: 540
      }, this._onDidFocus = this._register(new be()), this.onDidFocus = this._onDidFocus.event, this._onDidBlur = this._register(new be()), this.onDidBlur = this._onDidBlur.event, this._onDidChangePointerOver = this._register(new be()), this.onDidChangePointerOver = this._onDidChangePointerOver.event, this._onDidChangePaneVisibility = this._register(new be()), this.onDidChangePaneVisibility = this._onDidChangePaneVisibility.event, this._onIpcMessage = this._register(new be()), this.onIpcMessage = this._onIpcMessage.event, this._onDidFinishLoad = this._register(new be()), this.onDidFinishLoad = this._onDidFinishLoad.event, this._onDidFailLoad = this._register(new be()), this.onDidFailLoad = this._onDidFailLoad.event, this.pendingConfirmExternalEvents = [], this.viewId = e, this.externalSchemeConfirmation = new Sgw(this.nativeHostService, this.logService, "[WebviewBrowserManager]"), this.tabState = Qo("browser-tab-state", void 0), this.findState = Qo("browser-find-state", {
        ...jDr
      }), this.responsiveDesignMode = Qo("browser-responsive-design-mode", void 0), this.agentDeviceEmulation = Qo("browser-agent-device-emulation", void 0), this.deviceEmulation = Qo("browser-device-emulation", void 0), this.guestVisualScale = Qo("browser-guest-visual-scale", 1), this.deviceFrameBox = cYe({
        debugName: "browser-device-frame-box",
        equalsFn: h9e
      }, void 0), this.devtoolsDockWidth = Qo("browser-devtools-dock-width", 0), this.devtoolsWidth = this.storageService.getNumber(Lzm, 0, Pgw), this._register(this.browserViewService.onConfirmExternalSchemeNavigation(D => {
        this.promptForCancelledGuestNavigation(D);
      })), this._register(Wgw(D => {
        if (D.sourceViewId === this.viewId) return;
        const L = this.currentOrigin ?? this.getOrigin(this.getURL());
        if (!L || L !== D.origin) return;
        const O = Date.now();
        this.originReloadedAt && O - this.originReloadedAt < 5e3 || (this.originReloadedAt = O, this.reloadIgnoringCache());
      })), this._register(tYe(D => {
        D === this.currentWindowId && this.zoomLevelResync.schedule();
      }));
      const M = rn.matchMedia(Czm);
      this._register(Yt(M, "change", () => void this.cover.onColorSchemeChanged(M.matches))), this._register(this.experimentService.getFeatureGateProperty($zm).event(() => this.applyGuestRenderingVisibility()));
    }
    sanitizeClickedLinkUrl(e) {
      return Wzm(e) ? (this.logService.warn("[WebviewBrowserManager] Blocking clicked file:// URL and redirecting to about:blank#blocked", e), Fzm) : e;
    }
    openPageInitiatedUrl(e) {
      const {
          rawUrl: t,
          source: n,
          inactive: i,
          trackingId: r
        } = e,
        s = this.isCanvasView();
      switch (c4a(t, s ? "external-open" : "browser-tab")) {
        case "navigate":
          this.openLinkUrl(t, {
            inactive: i,
            trackingId: r
          });
          return;
        case "confirm-external":
          this.confirmExternalSchemeNavigation({
            rawUrl: t,
            source: n
          });
          return;
        case "drop":
          this.logService.warn(`[WebviewBrowserManager] Blocking page-originated URL with unparseable or denied scheme (${n}): ${t}`), !s && Wzm(t) && this.openLinkUrl(Fzm, {
            inactive: i,
            trackingId: r
          });
          return;
      }
    }
    isCanvasView() {
      return Oul(this.viewId);
    }
    confirmExternalSchemeNavigation(e) {
      const {
        rawUrl: t,
        source: n
      } = e;
      return this.isCanvasView() ? (this.logService.warn(`[WebviewBrowserManager] Dropping canvas page-originated non-web URL (${n}): ${t}`), Promise.resolve()) : this.externalSchemeConfirmation.confirmAndOpen({
        rawUrl: t,
        source: n,
        targetWindowId: this.currentWindowId
      });
    }
    promptForCancelledGuestNavigation(e, t) {
      const n = this.tryGetWebContentsId();
      if (n === void 0) {
        this.webviewElement && (this.pendingConfirmExternalEvents.push({
          event: e,
          queuedAtMs: t ?? Date.now()
        }), this.pendingConfirmExternalEvents.length > Ngw && this.pendingConfirmExternalEvents.shift());
        return;
      }
      n === e.webContentsId && this.confirmExternalSchemeNavigation({
        rawUrl: e.url,
        source: "main-confirm-external"
      });
    }
    flushPendingConfirmExternalNavigations() {
      if (this.pendingConfirmExternalEvents.length === 0) return;
      const e = this.pendingConfirmExternalEvents.splice(0),
        t = Date.now();
      for (const {
        event: n,
        queuedAtMs: i
      } of e) {
        if (t - i > Ogw) {
          this.logService.warn(`[WebviewBrowserManager] Dropping stale confirm-external for ${n.url}; the page it was cancelled on is gone`);
          continue;
        }
        this.promptForCancelledGuestNavigation(n, i);
      }
    }
    openLinkUrl(e, t) {
      const n = t?.inactive === !0;
      this.isCanvasView() ? this.openerService.open(e, {
        openExternal: !0
      }) : this.commandService.executeCommand("workbench.action.openBrowserEditor", {
        url: e,
        inactive: n,
        preserveFocus: n,
        trackingId: t?.trackingId ?? "link",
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
      return Tgw({
        environmentService: this.environmentService,
        productService: this.productService,
        workspaceContextService: this.workspaceContextService
      });
    }
    getPreloadPath() {
      return $d.asFileUri("vs/workbench/contrib/composer/browser/preload-webview-browser.js").fsPath;
    }
    async createBrowserView() {
      this.resetConsoleLogs(), this.tabState.set(this.createDefaultTabState(), void 0), await this.setupCertificateHandler(), this.logService.trace(`[WebviewBrowserManager] Browser view created with viewId: ${this.viewId}`);
    }
    async setupCertificateHandler() {
      if (!$h) return;
      const e = this.getPartition();
      try {
        await $h.invoke("vscode:setupWebviewCertificateHandler", e);
        const t = this.storageService.get(GDr, 1, "{}"),
          n = JSON.parse(t),
          i = Object.keys(n);
        i.length > 0 && (await $h.invoke("vscode:webviewLoadRememberedCertificates", i));
      } catch (t) {
        this.logService.error("[WebviewBrowserManager] Failed to setup certificate handler:", t);
      }
    }
    async destroyBrowserView() {
      this.pendingNavigationUrl = void 0, this.pendingConfirmExternalEvents = [], this.clearPendingFindQuery(), this.cleanupPositionSync(), this.cleanupEventListeners(), this.clearRenderLease(), this.removeGuestWebview(), this.devtoolsWebviewElement && (this.devtoolsWebviewElement.remove(), this.devtoolsWebviewElement = void 0), this.publishDevtoolsDockWidth(!1), this.webviewContainerElement && (this.webviewContainerElement.remove(), this.webviewContainerElement = void 0), this.containerElement = void 0, this.isOffscreenHost = !1, this.currentWindowId = void 0, this.currentWindow = void 0, this.isWebviewReady = !1, this.isDevtoolsWebviewReady = !1, this.isFocused = !1, this.isInitialBlankPending = !0, this.resetConsoleLogs(), this.tabState.set(void 0, void 0), this.findState.set({
        ...jDr
      }, void 0);
    }
    async flushSession() {
      this.clearPendingFindQuery(), this.resetConsoleLogs(), this.tabState.set(this.createDefaultTabState(), void 0), this.findState.set({
        ...jDr
      }, void 0);
    }
    async attachToContainer(e) {
      if (this.isManagerDisposed) return;
      this.isOffscreenHost = !1;
      const t = Ii(e),
        n = t.vscodeWindowId;
      if (this.currentWindowId !== void 0 && this.currentWindowId !== n) {
        const r = this.tabState.get();
        let s = r?.url || "";
        if (this.webviewElement && this.isWebviewReady) try {
          const a = this.webviewElement.getURL();
          $Dr(s, a) && (s = a, this.updateTabState({
            url: a
          }));
        } catch {}
        const o = r?.zoomLevel || 0;
        this.pendingConfirmExternalEvents = [], this.cleanupPositionSync(), this.cleanupEventListeners(), this.removeGuestWebview(), this.devtoolsWebviewElement && (this.devtoolsWebviewElement.remove(), this.devtoolsWebviewElement = void 0), this.webviewContainerElement && (this.webviewContainerElement.remove(), this.webviewContainerElement = void 0), this.isWebviewReady = !1, this.isDevtoolsWebviewReady = !1, this.isDevtoolsOpen = !1, this.isDevtoolsConnected = !1, this.isInitialBlankPending = !0, this.blur(), this.currentWindowId = n, this.currentWindow = t, this.containerElement = e, this.createWebviewElements(), this.setupPositionSync(), s && this.navigate(s), o !== 0 && this.setZoomLevel(o);
        return;
      }
      this.currentWindowId = n, this.currentWindow = t, this.containerElement = e, !this.webviewContainerElement || !this.webviewElement ? (this.teardownGuestWebviewShell(), this.createWebviewElements(), this.setupPositionSync()) : (this.webviewContainerElement.isConnected || (this.containerElement?.closest('[data-component="root"]') ?? this.layoutService.getContainer(t)).appendChild(this.webviewContainerElement), this.setupPositionSync()), this.updateVisibility(), this.syncPosition(), this.reconcileUrlFromWebviewAsync();
    }
    teardownGuestWebviewShell() {
      this.pendingConfirmExternalEvents = [], this.cleanupEventListeners(), this.cleanupPositionSync(), this.removeGuestWebview(), this.devtoolsWebviewElement && (this.devtoolsWebviewElement.remove(), this.devtoolsWebviewElement = void 0), this.webviewContainerElement && (this.webviewContainerElement.remove(), this.webviewContainerElement = void 0), this.browserContainerElement = void 0, this.devtoolsContainerElement = void 0, this.devtoolsSashElement = void 0, this.isWebviewReady = !1, this.isDevtoolsWebviewReady = !1, this.isDevtoolsOpen = !1, this.isDevtoolsConnected = !1, this.isFocused = !1, this.isInitialBlankPending = !0;
    }
    async waitForGuestDomReady(e = 2e3) {
      if (this.isWebviewReady && this.webviewElement) return !0;
      const t = this.webviewElement;
      return t ? new Promise(n => {
        const i = setTimeout(() => {
            t.removeEventListener("dom-ready", r), n(this.isWebviewReady);
          }, e),
          r = () => {
            clearTimeout(i), t.removeEventListener("dom-ready", r), n(!0);
          };
        t.addEventListener("dom-ready", r);
      }) : !1;
    }
    async ensureLiveGuestWebview() {
      if (this.webviewElement) {
        if (this.isWebviewReady || (await this.waitForGuestDomReady()), this.webviewElement && this.isWebviewReady) try {
          return await this.webviewElement.executeJavaScript("true"), {
            healed: !1
          };
        } catch (t) {
          this.logService.warn(`[WebviewBrowserManager] Guest webview dead for ${this.viewId}, recreating`, t);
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
      const e = this.currentWindow.document.createElement("div");
      e.className = "webview-browser-content", e.style.cssText = `
			flex: 1;
			display: flex;
			position: relative;
			overflow: hidden;
			min-width: 0;
			min-height: 0;
		`, this.browserContainerElement = e;
      const t = this.currentWindow.document.createElement("webview");
      t.setAttribute("partition", this.getPartition()), t.setAttribute("preload", `file://${this.getPreloadPath()}`), t.setAttribute("webpreferences", "contextIsolation=yes, nodeIntegration=no, sandbox=yes"), t.setAttribute("allowpopups", "true"), t.style.cssText = "width: 100%; height: 100%; flex: 1;", t.src = "about:blank", this.webviewElement = t, this.syncWebviewAccessibleName(void 0), this.guestHasBeenFocused = !1, this.resetCachedNavigationState(), e.appendChild(t);
      const n = this.currentWindow.document.createElement("div");
      n.className = "webview-devtools-sash", n.style.cssText = `
			width: ${Nzm}px;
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
			min-width: ${Ozm}px;
		`, this.devtoolsContainerElement = i, this.webviewContainerElement.appendChild(e), this.webviewContainerElement.appendChild(n), this.webviewContainerElement.appendChild(i), (this.containerElement.closest('[data-component="root"]') ?? this.layoutService.getContainer(this.currentWindow)).appendChild(this.webviewContainerElement), this.setupEventListeners(), this.applyDeviceFrameInteractivity(), this.publishDevtoolsDockWidth(!1);
    }
    setupEventListeners() {
      if (!this.webviewElement) return;
      const e = this.webviewElement;
      this.registerPopupListeners();
      const t = this.currentWindow;
      if (t) {
        const M = L => {
            L.dataTransfer?.types.includes($gw) && (this.isInAppDragActive = !0, this.updateContainerInteractivity(), t.document.addEventListener("mousemove", D, !0));
          },
          D = () => {
            this.isInAppDragActive && (this.isInAppDragActive = !1, this.updateContainerInteractivity(), t.document.removeEventListener("mousemove", D, !0));
          };
        t.document.addEventListener("dragstart", M), t.document.addEventListener("dragend", D, !0), t.document.addEventListener("drop", D, !0), this.eventListeners.add({
          dispose: () => {
            t.document.removeEventListener("dragstart", M), t.document.removeEventListener("dragend", D, !0), t.document.removeEventListener("drop", D, !0), t.document.removeEventListener("mousemove", D, !0), this.isInAppDragActive = !1;
          }
        });
      }
      const n = this.webviewContainerElement;
      if (n) {
        const M = () => this.setPointerOver(!0),
          D = () => this.setPointerOver(!1);
        n.addEventListener("pointerenter", M), n.addEventListener("pointerleave", D), this.eventListeners.add({
          dispose: () => {
            n.removeEventListener("pointerenter", M), n.removeEventListener("pointerleave", D), this.setPointerOver(!1);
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
            const M = e.getWebContentsId();
            this.browserViewService.setupWebviewNetworkTracking(M).catch(D => this.logService.error("[WebviewBrowserManager] Network tracking setup failed:", D)), this.flushPendingConfirmExternalNavigations();
          } catch (M) {
            this.logService.trace("[WebviewBrowserManager] Skipping network tracking setup: webContentsId not available yet", M);
          }
        },
        s = () => {
          this.refreshNavigationState(), this.updateTabState(this.collectLoadSettledTabStateUpdates({
            isLoading: !1
          })), this.navigationTimeoutHandle && (clearTimeout(this.navigationTimeoutHandle), this.navigationTimeoutHandle = void 0), this.tryApplyPendingNavigation("did-stop-loading");
          const M = this.pushedDeviceEmulation;
          M?.reloadPending && M.webContentsId === this.tryGetWebContentsId() && (this.pushedDeviceEmulation = {
            ...M,
            reloadPending: !this.reloadForDeviceEmulation()
          }), this.readGuestVisualScale();
        },
        o = () => {
          this.updateTabState(this.collectLoadSettledTabStateUpdates({
            isLoading: !1
          })), this.navigationTimeoutHandle && (clearTimeout(this.navigationTimeoutHandle), this.navigationTimeoutHandle = void 0);
          const M = this.getURL();
          setTimeout(() => this.restoreZoomForUrl(M), 0), this.maybeEmitOriginReloadAfterFinishLoad(M), this.replayFindStateAfterLoad(), this.keepRenderingAliveAfterOffscreenLoad(), this.cover.onPageChanged(), this._onDidFinishLoad.fire(), this.tryApplyPendingNavigation("did-finish-load");
        },
        a = M => {
          const D = M;
          D.result && this.handleFoundInPage(D.result);
        },
        c = async M => {
          const D = M;
          if (!D.isMainFrame) return;
          if (D.errorCode === -3) {
            this.logService.trace("[WebviewBrowserManager] Navigation aborted (likely due to redirect), ignoring error"), this.tryApplyPendingNavigation("did-fail-load-aborted");
            return;
          }
          const L = D.errorCode === -202 || D.errorCode === -203 || D.errorCode === -200 || D.errorCode === -201 || D.errorCode === -2 || D.errorDescription && D.errorDescription.includes("CERT"),
            O = D.validatedURL && D.validatedURL.startsWith("https://");
          if ((L || O) && D.validatedURL) try {
            const j = new URL(D.validatedURL).hostname,
              q = await this.getCertificateError(j);
            if (q) {
              this.updateTabState({
                certificateError: {
                  url: q.url,
                  error: q.error,
                  issuerName: q.certificate.issuerName,
                  subjectName: q.certificate.subjectName,
                  validStart: q.certificate.validStart,
                  validExpiry: q.certificate.validExpiry,
                  fingerprint: q.certificate.fingerprint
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
          let F = "Failed to load page",
            H = "network";
          const B = [];
          D.errorCode === -105 ? (H = "dns", F = "Check if the URL is correct, or check your internet connection.", B.push(`Error: ${D.errorDescription || "ERR_NAME_NOT_RESOLVED"}`)) : D.errorCode === -106 ? (H = "connection", F = "Connection refused. The server may not be accepting connections.", B.push(`Error: ${D.errorDescription || "ERR_CONNECTION_REFUSED"}`)) : D.errorCode === -108 ? (F = "Connection timed out.", B.push(`Error: ${D.errorDescription || "ERR_CONNECTION_TIMED_OUT"}`)) : D.errorCode === -324 ? (F = "Connection was reset.", B.push(`Error: ${D.errorDescription || "ERR_CONNECTION_RESET"}`)) : D.errorDescription && (F = D.errorDescription), D.errorCode && B.push(`Error Code: ${D.errorCode}`), D.validatedURL && B.push(`URL: ${D.validatedURL}`);
          const G = {
            loadError: F,
            loadErrorDetails: B.length > 0 ? B.join(`
`) : void 0,
            loadErrorKind: H,
            isLoading: !1,
            pendingUrl: this.pendingNavigationUrl,
            pageTitle: ""
          };
          D.validatedURL && (G.url = D.validatedURL), this.refreshNavigationState(), this.updateTabState(G), this.navigationTimeoutHandle && (clearTimeout(this.navigationTimeoutHandle), this.navigationTimeoutHandle = void 0), this.keepRenderingAliveAfterOffscreenLoad(), this._onDidFailLoad.fire();
        },
        l = M => {
          const D = M;
          this.logService.trace("[WebviewBrowserManager] did-navigate to:", D.url);
          const L = D.url;
          if (L === "about:blank" || L === "") return;
          if (this.isInitialBlankPending) {
            this.isInitialBlankPending = !1;
            try {
              e.clearHistory();
            } catch {}
          }
          this.updateOriginState(L), this.refreshNavigationState(), this.updateTabState({
            url: D.url,
            pendingUrl: this.pendingNavigationUrl
          }), this.restoreZoomForUrl(D.url), this.cover.onPageChanged(), this.tabState.get()?.isLoading && (this.updateTabState({
            isLoading: !1
          }), this.navigationTimeoutHandle && (clearTimeout(this.navigationTimeoutHandle), this.navigationTimeoutHandle = void 0));
        },
        u = M => {
          const D = M;
          this.refreshNavigationState(), D.isMainFrame && (D.url === "about:blank" || D.url === "" || (this.updateTabState({
            url: D.url,
            pendingUrl: this.pendingNavigationUrl
          }), this.cover.onPageChanged()));
        },
        h = M => {
          const D = M;
          if (this.logService.trace("[WebviewBrowserManager] will-navigate to:", D.url), c4a(D.url) !== "navigate") return;
          this.resetConsoleLogs(), this.updateTabState({
            isLoading: !0,
            loadError: void 0,
            loadErrorDetails: void 0,
            loadErrorKind: void 0,
            certificateError: void 0
          }), this.hasWarnedConsoleLogCap = !1, this.navigationToken++, this.navigationTimeoutHandle && clearTimeout(this.navigationTimeoutHandle);
          const L = this.navigationToken;
          this.navigationTimeoutHandle = setTimeout(() => {
            L === this.navigationToken && (this.updateTabState({
              isLoading: !1,
              pendingUrl: this.pendingNavigationUrl
            }), this.tryApplyPendingNavigation("timeout")), this.navigationTimeoutHandle = void 0;
          }, Vgw);
        },
        p = M => {
          const D = M,
            L = this.tabState.get()?.url;
          let O;
          if (L) try {
            O = `https://www.google.com/s2/favicons?domain=${new URL(L).hostname}&sz=64`;
          } catch (H) {
            this._composerLogService.debug("[WebviewBrowserManager] Failed to update favicon:", H);
          }
          const F = D.title?.trim();
          this.updateTabState({
            pageTitle: F || "",
            favicon: O
          });
        },
        g = () => {
          this.guestHasBeenFocused = !0, !this.isFocused && (this.isFocused = !0, this.logService.trace("[WebviewBrowserManager] Browser view focused"), this._onDidFocus.fire());
        },
        f = () => {
          this.isFocused && (this.isFocused = !1, this.logService.trace("[WebviewBrowserManager] Browser view blurred"), this._onDidBlur.fire());
        },
        v = M => {
          const D = M,
            O = ["log", "warning", "error", "debug", "info"][D.level] || "log",
            F = this.tabState.get();
          F && (this.pendingConsoleLogs.push({
            uuid: zn(),
            method: O,
            args: [D.message],
            timestamp: Date.now(),
            url: F.url || "",
            source: D.sourceId ? {
              fileName: D.sourceId.split("/").pop() || D.sourceId,
              file: D.sourceId,
              line: D.line,
              column: 0
            } : void 0
          }), this.pendingConsoleBytes += D.message.length, this.pendingConsoleLogs.length >= UDr.maxEntries || this.pendingConsoleBytes >= Ygw ? this.flushConsoleLogs() : this.scheduleConsoleLogFlush()), this.logService.trace(`[WebviewBrowser Console] [${O}]`, D.message);
        },
        b = M => {
          const D = M,
            L = D.channel,
            O = D.args;
          if (L === "cursor-isolated-eval-result") {
            this.settleIsolatedEval(O[0]);
            return;
          }
          if (this._onIpcMessage.fire({
            channel: L,
            args: O
          }), L === "open-url-new-tab" || L === "open-url-side-group") {
            const F = O[0],
              H = L === "open-url-side-group" || F.disposition === "background-tab";
            this.openPageInitiatedUrl({
              rawUrl: F.url,
              source: "ipc_open_url",
              inactive: H,
              trackingId: "ipc_open_url"
            });
          } else if (L === "passkey-request-stalled") this.notificationService.info(k(5273, null));else if (L === "passkey-hybrid-unsupported") this.notificationService.info(k(5274, null));else if (L === "keyboard-shortcut") {
            const F = O[0];
            this.handleKeyboardShortcut(F.shortcut);
          } else if (L === "did-keydown") {
            const F = O[0];
            this.handleKeyEvent("keydown", F);
          } else L === "did-pointerdown" && this.shieldHostDuringGuestPress();
        },
        y = () => {
          this.isDevtoolsOpen = !0, this.isDevtoolsConnected = !0, this._onIpcMessage.fire({
            channel: "devtools-opened",
            args: []
          });
        },
        w = () => {
          this.isDevtoolsOpen = !1, this.isDevtoolsConnected = !1, this._onIpcMessage.fire({
            channel: "devtools-closed",
            args: []
          });
        },
        E = M => {
          M.preventDefault();
          const D = M,
            L = D.disposition === "background-tab";
          this.openPageInitiatedUrl({
            rawUrl: D.url,
            source: "new-window",
            inactive: L,
            trackingId: "target_blank"
          });
        },
        x = M => {
          const D = M;
          this._onIpcMessage.fire({
            channel: "update-target-url",
            args: [{
              url: D.url
            }]
          });
        },
        A = M => {
          M.preventDefault(), this.showWebviewContextMenu(M.params);
        };
      e.addEventListener("dom-ready", i), e.addEventListener("did-start-loading", r), e.addEventListener("did-stop-loading", s), e.addEventListener("did-finish-load", o), e.addEventListener("found-in-page", a), e.addEventListener("did-fail-load", c), e.addEventListener("did-navigate", l), e.addEventListener("did-navigate-in-page", u), e.addEventListener("will-navigate", h), e.addEventListener("page-title-updated", p), e.addEventListener("focus", g), e.addEventListener("blur", f), e.addEventListener("console-message", v), e.addEventListener("ipc-message", b), e.addEventListener("devtools-opened", y), e.addEventListener("devtools-closed", w), e.addEventListener("new-window", E), e.addEventListener("update-target-url", x), e.addEventListener("context-menu", A), this.eventListeners.add({
        dispose: () => {
          e.removeEventListener("dom-ready", i), e.removeEventListener("did-start-loading", r), e.removeEventListener("did-stop-loading", s), e.removeEventListener("did-finish-load", o), e.removeEventListener("found-in-page", a), e.removeEventListener("did-fail-load", c), e.removeEventListener("did-navigate", l), e.removeEventListener("did-navigate-in-page", u), e.removeEventListener("will-navigate", h), e.removeEventListener("page-title-updated", p), e.removeEventListener("focus", g), e.removeEventListener("blur", f), e.removeEventListener("console-message", v), e.removeEventListener("ipc-message", b), e.removeEventListener("devtools-opened", y), e.removeEventListener("devtools-closed", w), e.removeEventListener("new-window", E), e.removeEventListener("update-target-url", x), e.removeEventListener("context-menu", A);
        }
      });
    }
    async ensureDevtoolsWebview() {
      if (!this.devtoolsContainerElement || !this.currentWindow) return;
      if (this.devtoolsWebviewElement) return this.isDevtoolsWebviewReady || (await this.waitForDevtoolsWebviewReady(this.devtoolsWebviewElement)), this.devtoolsWebviewElement;
      const e = this.currentWindow.document.createElement("webview");
      e.style.cssText = "width: 100%; height: 100%;", e.src = "about:blank", this.devtoolsWebviewElement = e, this.isDevtoolsWebviewReady = !1;
      const t = () => {
        this.isDevtoolsWebviewReady = !0;
      };
      return e.addEventListener("did-attach", t), e.addEventListener("dom-ready", t), this.eventListeners.add({
        dispose: () => {
          e.removeEventListener("did-attach", t), e.removeEventListener("dom-ready", t);
        }
      }), this.devtoolsContainerElement.appendChild(e), await this.waitForDevtoolsWebviewReady(e), this.devtoolsWebviewElement === e ? e : void 0;
    }
    waitForDevtoolsWebviewReady(e, t = 2e3) {
      return this.isDevtoolsWebviewReady ? Promise.resolve() : new Promise(n => {
        const i = setTimeout(() => {
            e.removeEventListener("dom-ready", r), n();
          }, t),
          r = () => {
            clearTimeout(i), e.removeEventListener("dom-ready", r), n();
          };
        e.addEventListener("dom-ready", r);
      });
    }
    getContextMenuCoordinates(e) {
      if (!this.webviewElement || !this.currentWindow) return;
      const t = this.webviewElement.getBoundingClientRect(),
        n = Math.round(e.x),
        i = Math.round(e.y);
      if (!Number.isFinite(n) || !Number.isFinite(i)) return;
      const r = aee(this.currentWindow),
        s = n / r,
        o = i / r,
        a = 2,
        c = s >= Math.floor(t.left) - a && s <= Math.ceil(t.right) + a && o >= Math.floor(t.top) - a && o <= Math.ceil(t.bottom) + a,
        l = c ? s : t.left + s,
        u = c ? o : t.top + o;
      return {
        menuAnchor: {
          x: Math.round(l),
          y: Math.round(u)
        },
        inspectPoint: {
          x: n,
          y: i
        }
      };
    }