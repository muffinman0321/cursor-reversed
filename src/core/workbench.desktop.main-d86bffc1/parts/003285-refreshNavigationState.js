refreshNavigationState() {
      if (!this.webviewElement || !this.isWebviewReady) {
        this.resetCachedNavigationState();
        return;
      }
      const e = this.tryGetWebContentsId();
      if (e === void 0) {
        this.resetCachedNavigationState();
        return;
      }
      const t = ++this.navigationStateSeq;
      $h.invoke("vscode:webviewGetNavigationState", e).then(n => {
        !n || t !== this.navigationStateSeq || !this.webviewElement || !this.isWebviewReady || n.canGoBack === this.cachedCanGoBack && n.canGoForward === this.cachedCanGoForward || (this.cachedCanGoBack = n.canGoBack, this.cachedCanGoForward = n.canGoForward, this.updateTabState({}));
      }).catch(() => {});
    }
    resetCachedNavigationState() {
      this.navigationStateSeq++, this.cachedCanGoBack = !1, this.cachedCanGoForward = !1;
    }
    canGoBack() {
      return !this.webviewElement || !this.isWebviewReady ? !1 : this.cachedCanGoBack;
    }
    canGoForward() {
      return !this.webviewElement || !this.isWebviewReady ? !1 : this.cachedCanGoForward;
    }
    getURL() {
      const e = this.tabState.get()?.url ?? "";
      return Ian(e) ? (this.reconcileUrlFromWebview(), this.tabState.get()?.url ?? "") : e;
    }
    async executeJavaScript(e) {
      if (this.webviewElement) return this.webviewElement.executeJavaScript(e);
    }
    async executeJavaScriptInIsolatedWorld(e) {
      const t = this.webviewElement;
      if (!t) return;
      const n = zn();
      return new Promise((i, r) => {
        const s = new Zgw(i, r, () => {
          this.pendingIsolatedEvals.deleteAndLeak(n);
        });
        this.pendingIsolatedEvals.set(n, s), t.send("cursor-isolated-eval", n, e).catch(o => {
          this.pendingIsolatedEvals.deleteAndLeak(n)?.fail(o instanceof Error ? o : new Error(String(o)));
        });
      });
    }
    settleIsolatedEval(e) {
      if (!e || typeof e != "object") return;
      const t = e;
      if (typeof t.requestId != "string") return;
      const n = this.pendingIsolatedEvals.deleteAndLeak(t.requestId);
      if (n) {
        if (typeof t.error == "string") {
          n.fail(new Error(t.error));
          return;
        }
        n.succeed(t.result);
      }
    }
    setZoomLevel(e) {
      this.webviewElement && (this.webviewElement.setZoomLevel(e), this.updateTabState({
        zoomLevel: e
      }), this.saveZoomLevelForCurrentHost(e));
    }
    saveZoomLevelForCurrentHost(e) {
      const t = this.getURL();
      if (!t || t === "about:blank") return;
      let n;
      try {
        n = new URL(t).host;
      } catch {
        return;
      }
      n && this.browserAutomationService.saveHostZoomLevel(n, e);
    }
    restoreZoomForUrl(e) {
      if (!e || e === "about:blank") return;
      let t;
      try {
        t = new URL(e).host;
      } catch {
        return;
      }
      if (!t) return;
      const n = this.browserAutomationService.getHostZoomLevel(t);
      n !== void 0 ? n !== this.getZoomLevel() && this.setZoomLevel(n) : this.getZoomLevel() !== 0 && this.resetZoom();
    }
    getZoomLevel() {
      return this.webviewElement?.getZoomLevel() ?? 0;
    }
    syncZoomLevelFromGuest() {
      if (!this.webviewElement) return;
      const e = this.getZoomLevel();
      this.tabState.get()?.zoomLevel !== e && this.updateTabState({
        zoomLevel: e
      });
    }
    focus() {
      this.containerElement && (this.webviewElement?.focus(), this.isFocused || (this.isFocused = !0, this._onDidFocus.fire()));
    }
    blur() {
      this.webviewElement?.blur(), this.isFocused && (this.isFocused = !1, this._onDidBlur.fire());
    }
    toggleDevTools() {
      this.isDevtoolsOpen ? this.closeDevTools() : this.openDevTools();
    }
    revealDevToolsPanel() {
      this.devtoolsContainerElement && (this.devtoolsContainerElement.style.flex = `0 0 ${this.devtoolsWidth}px`, this.devtoolsContainerElement.style.width = `${this.devtoolsWidth}px`, this.devtoolsContainerElement.style.display = "flex", this.devtoolsSashElement && (this.devtoolsSashElement.style.display = "block"), this.publishDevtoolsDockWidth(!0));
    }
    async openDevTools(e = {}) {
      if (!this.webviewElement || !this.devtoolsContainerElement) return;
      if (!$h) {
        this.logService.warn("[WebviewBrowserManager] ipcRenderer unavailable, cannot open devtools");
        return;
      }
      if ((e.revealPanel ?? !0) && this.revealDevToolsPanel(), this.isDevtoolsConnected) return;
      if (this.isDevtoolsOpen && !e.preserveExistingSession) {
        try {
          this.webviewElement.closeDevTools();
        } catch (r) {
          this._composerLogService.debug("[WebviewBrowserManager] Failed to close devtools:", r);
        }
        this.isDevtoolsOpen = !1, this.isDevtoolsConnected = !1, await new Promise(r => setTimeout(r, 150));
      }
      const t = await this.ensureDevtoolsWebview();
      if (!t || !this.webviewElement) return;
      let n, i;
      try {
        n = this.webviewElement.getWebContentsId(), i = t.getWebContentsId();
      } catch (r) {
        this.logService.error("[WebviewBrowserManager] Failed to get webContentsId:", r);
        return;
      }
      try {
        await $h.invoke("vscode:setDevToolsWebContents", n, i, {
          skipReconnectCycle: !!e.skipReconnectCycle
        }), this.isDevtoolsConnected = !0, this.isDevtoolsOpen = !0;
      } catch (r) {
        this.logService.error("[WebviewBrowserManager] Failed to connect devtools:", r);
      }
    }
    waitForDevToolsOpened() {
      if (!this.webviewElement) return Promise.resolve();
      const e = this.webviewElement;
      return new Promise(t => {
        const n = () => {
          e.removeEventListener("devtools-opened", n), clearTimeout(i), t();
        };
        e.addEventListener("devtools-opened", n);
        const i = setTimeout(() => {
          e.removeEventListener("devtools-opened", n), t();
        }, 5e3);
      });
    }
    closeDevTools() {
      if (this.webviewElement) {
        this.devtoolsContainerElement && (this.devtoolsContainerElement.style.flex = "0 0 0", this.devtoolsContainerElement.style.width = "0", this.devtoolsContainerElement.style.display = "none"), this.devtoolsSashElement && (this.devtoolsSashElement.style.display = "none"), this.publishDevtoolsDockWidth(!1);
        try {
          this.webviewElement.closeDevTools();
        } catch (e) {
          this._composerLogService.debug("[WebviewBrowserManager] Failed to close devtools:", e);
        }
        this.isDevtoolsConnected = !1, this.isDevtoolsOpen = !1, this._onIpcMessage.fire({
          channel: "devtools-closed",
          args: []
        });
      }
    }
    isDevToolsOpened() {
      return this.isDevtoolsOpen;
    }
    zoomIn() {
      const e = this.getZoomLevel();
      this.setZoomLevel(e + .5);
    }
    zoomOut() {
      const e = this.getZoomLevel();
      this.setZoomLevel(e - .5);
    }
    resetZoom() {
      this.setZoomLevel(0);
    }
    showFind() {
      const e = this.findState.get();
      e.visible || (this.focusGuestOnce(), this.updateFindState({
        visible: !0
      }), e.query && (this.clearPendingFindQuery(), this.startFindSession(e.query, !0)));
    }
    hideFind() {
      this.stopNativeFind("clearSelection"), this.updateFindState({
        visible: !1,
        isSearching: !1
      }), this.focus();
    }
    updateFindQuery(e) {
      const t = e;
      if (this.activeFindRequestId = void 0, this.clearPendingFindRestoreState(), this.clearPendingFindQuery(), !t) {
        this.updateFindState({
          query: "",
          visible: !0,
          matches: 0,
          activeMatchOrdinal: 0,
          isSearching: !1
        }), this.stopNativeFind("clearSelection");
        return;
      }
      this.updateFindState({
        query: t,
        visible: !0,
        isSearching: !0,
        matches: 0,
        activeMatchOrdinal: 0
      }), this.pendingFindQueryTimeoutHandle = setTimeout(() => {
        this.pendingFindQueryTimeoutHandle = void 0, this.findState.get().query === t && this.startFindSession(t, !0);
      }, Bgw);
    }
    findNext() {
      this.stepFind(!0);
    }
    findPrevious() {
      this.stepFind(!1);
    }
    replayFindStateAfterLoad() {
      const e = this.findState.get();
      !e.visible || !e.query || (this.pendingFindRestoreTargetOrdinal = e.activeMatchOrdinal > 1 ? e.activeMatchOrdinal : void 0, this.pendingFindRestoreStepBudget = void 0, this.pendingFindRestoreLastOrdinal = void 0, this.pendingFindRestoreStallCount = 0, this.clearPendingFindQuery(), this.startFindSession(e.query, !0));
    }
    selectAll() {
      this.webviewElement?.selectAll();
    }
    copy() {
      this.webviewElement?.copy();
    }
    paste() {
      this.webviewElement?.paste();
    }
    cut() {
      this.webviewElement?.cut();
    }
    undo() {
      this.webviewElement?.undo();
    }
    redo() {
      this.webviewElement?.redo();
    }
    getWebview() {
      return this.webviewElement;
    }
    getDevtoolsWebview() {
      return this.devtoolsWebviewElement;
    }
    hasWebviewElement() {
      return this.webviewElement !== void 0;
    }
    isAttachedToContainer() {
      return this.containerElement !== void 0;
    }
    async setDeviceEmulation(e, t) {
      this.deviceEmulation.set(e, void 0), await this.queueDeviceEmulationSync(t?.reload ?? !0), this.readGuestVisualScale();
    }
    readGuestVisualScale() {
      if (this.deviceEmulation.get() === void 0 || !this.webviewElement) {
        this.guestVisualScaleRead.clear(), this.guestVisualScale.set(1, void 0);
        return;
      }
      let e = !0;
      const t = new We();
      t.add(en(() => {
        e = !1;
      }));
      const n = i => {
        e && this.guestVisualScale.set(typeof i == "number" && Number.isFinite(i) && i > 0 ? i : 1, void 0);
      };
      nl(() => {
        this.executeJavaScriptInIsolatedWorld("window.visualViewport ? window.visualViewport.scale : 1").then(n, () => n(void 0));
      }, Ugw, t), this.guestVisualScaleRead.value = t;
    }
    setResponsiveDesignMode(e, t) {
      const n = this.responsiveDesignMode.get() !== void 0;
      this.isDeviceFrameZoomInPending = !!t?.animate && e !== void 0 && !n;
      const i = this.deviceFrameBox.get();
      t?.animate && !e && n && i && this.webviewElement && this.zoomDeviceFrame(this.webviewElement, i, "out"), this.responsiveDesignMode.set(e, void 0), e && (this._lastResponsiveDesignMode = e);
    }
    get lastResponsiveDesignMode() {
      return this._lastResponsiveDesignMode;
    }
    queueDeviceEmulationSync(e = !0) {
      return this.queueDeviceEmulationTask(t => this.syncDeviceEmulation(t, e));
    }
    queueDeviceEmulationTask(e) {
      return this.deviceEmulationSync = this.deviceEmulationSync.then(async () => {
        const t = this.tryGetWebContentsId();
        t !== void 0 && (await e(t));
      }).catch(t => this.logService.error("[WebviewBrowserManager] Device emulation sync failed:", t)), this.deviceEmulationSync;
    }
    async syncDeviceEmulation(e, t = !0) {
      const n = this.deviceEmulation.get(),
        i = this.pushedDeviceEmulation?.webContentsId === e ? this.pushedDeviceEmulation : void 0,
        r = Agw({
          pushed: i?.emulation,
          wanted: n,
          reloadOnChange: t || i === void 0
        });
      if (!r) {
        i || (this.pushedDeviceEmulation = {
          webContentsId: e,
          emulation: n,
          reloadPending: !1
        });
        return;
      }
      try {
        for (const c of r.commands) await this.sendCDPCommandTo(e, c.method, c.params);
      } catch {
        this.pushedDeviceEmulation = {
          webContentsId: e,
          emulation: WDr,
          reloadPending: !1
        };
        return;
      }
      if (this.tryGetWebContentsId() !== e) return;
      this.setAgentDeviceEmulationRecord(void 0);
      const s = this.pushedDeviceEmulation;
      if (s?.webContentsId === e && s.emulation === WDr) return;
      const o = s?.webContentsId === e && s.reloadPending,
        a = (r.reload || o) && !Ian(this.getURL());
      this.pushedDeviceEmulation = {
        webContentsId: e,
        emulation: n,
        reloadPending: a && !this.reloadForDeviceEmulation()
      };
    }
    reloadForDeviceEmulation() {
      const e = this.webviewElement;
      return !e || !this.isWebviewReady || this.isInitialBlankPending || this.pendingNavigationUrl !== void 0 || e.isLoading() ? !1 : (this.reload(), !0);
    }
    async emulateColorScheme(e) {
      if (!$h) return;
      const t = await this.getWebContentsId();
      if (t !== void 0) try {
        await $h.invoke("vscode:webviewEmulateColorScheme", t, e);
      } catch (n) {
        this.logService.error("[WebviewBrowserManager] Failed to emulate color scheme:", n);
      }
    }
    async getMatchedCSSStyles(e) {
      if (!$h) return null;
      const t = await this.getWebContentsId();
      if (t === void 0) return null;
      try {
        return await $h.invoke("vscode:webviewGetMatchedCSSStyles", t, e);
      } catch (n) {
        return this.logService.error("[WebviewBrowserManager] Failed to get matched CSS styles:", n), null;
      }
    }
    async acceptCertificate(e, t) {
      if (!$h) return;
      const n = await this.getWebContentsId();
      if (n !== void 0) try {
        const i = this.getPartition();
        if (await $h.invoke("vscode:webviewAcceptCertificate", n, e, t, i), t) {
          const r = this.storageService.get(GDr, 1, "{}"),
            s = JSON.parse(r);
          s[e] = {
            acceptedAt: Date.now()
          }, this.storageService.store(GDr, JSON.stringify(s), 1, 1);
        }
      } catch (i) {
        this.logService.error("[WebviewBrowserManager] Failed to accept certificate:", i);
      }
    }
    async rejectCertificate(e) {
      if (!$h) return;
      const t = await this.getWebContentsId();
      if (t !== void 0) try {
        await $h.invoke("vscode:webviewRejectCertificate", t, e);
      } catch (n) {
        this.logService.error("[WebviewBrowserManager] Failed to reject certificate:", n);
      }
    }
    async clearAcceptedCertificates() {
      if ($h) try {
        await $h.invoke("vscode:webviewClearAcceptedCertificates"), this.storageService.store(GDr, "{}", 1, 1);
      } catch (e) {
        this.logService.error("[WebviewBrowserManager] Failed to clear accepted certificates:", e);
      }
    }
    async clearCookies() {
      try {
        await this.browserSessionDataMainService.clearCookies(this.getPartition());
      } catch (e) {
        this.logService.error("[WebviewBrowserManager] Failed to clear cookies:", e);
      }
    }
    async clearCache() {
      try {
        await this.browserSessionDataMainService.clearCache(this.getPartition());
      } catch (e) {
        this.logService.error("[WebviewBrowserManager] Failed to clear cache:", e);
      }
    }
    async clearDataOnSignOut() {
      this.clearPendingFindQuery(), this.clearPendingFindRestoreState(), this.pendingNavigationUrl = void 0, this.isInitialBlankPending = !0, this.clearTabState();
      const e = this.webviewElement;
      if (e) {
        try {
          e.isLoading() && e.stop(), e.clearHistory();
        } catch (t) {
          this.logService.warn("[WebviewBrowserManager] clearDataOnSignOut: failed to reset webview", t);
        }
        this.resetCachedNavigationState(), e.loadURL("about:blank").then(() => {
          if (this.webviewElement === e) {
            try {
              e.clearHistory();
            } catch {}
            this.refreshNavigationState();
          }
        }).catch(t => {
          this.webviewElement === e && (this.logService.warn("[WebviewBrowserManager] clearDataOnSignOut: failed to load blank page; destroying webview", t), this.destroyBrowserView().catch(n => {
            this.logService.warn("[WebviewBrowserManager] clearDataOnSignOut: failed to destroy webview after blank-page load failure", n);
          }));
        });
      }
    }
    async sendCDPCommand(e, t) {
      const n = await this.getWebContentsId();
      if (n === void 0) throw new Error("WebContents ID is not available - webview may not be attached");
      if (!xgw.has(e)) return this.sendCDPCommandTo(n, e, t);
      if (this.deviceEmulation.get() !== void 0) return this.pushedDeviceEmulation = {
        webContentsId: n,
        emulation: WDr,
        reloadPending: !1
      }, this.sendCDPCommandTo(n, e, t);
      const i = await this.sendCDPCommandTo(n, e, t);
      if (this.tryGetWebContentsId() === n) {
        const r = this.agentDeviceEmulationWebContentsId === n ? this.agentDeviceEmulation.get() : void 0,
          s = Mgw(r, e, t);
        this.setAgentDeviceEmulationRecord(s === void 0 ? void 0 : {
          webContentsId: n,
          emulation: s
        });
      }
      return i;
    }
    clearAgentDeviceEmulation() {
      return this.queueDeviceEmulationTask(async e => {
        if (this.deviceEmulation.get() !== void 0) {
          await this.syncDeviceEmulation(e);
          return;
        }
        const t = this.agentDeviceEmulation.get();
        if (t !== void 0) {
          if (this.agentDeviceEmulationWebContentsId !== e) {
            this.setAgentDeviceEmulationRecord(void 0);
            return;
          }
          for (const n of Dgw(t)) await this.sendCDPCommandTo(e, n.method, n.params);
          this.agentDeviceEmulationWebContentsId === e && this.setAgentDeviceEmulationRecord(void 0);
        }
      });
    }
    setAgentDeviceEmulationRecord(e) {
      this.agentDeviceEmulationWebContentsId = e?.webContentsId, this.agentDeviceEmulation.set(e?.emulation, void 0);
    }
    forgetAgentDeviceEmulationOfReplacedGuest() {
      const e = this.agentDeviceEmulationWebContentsId;
      e !== void 0 && e !== this.tryGetWebContentsId() && this.setAgentDeviceEmulationRecord(void 0);
    }
    async sendCDPCommandTo(e, t, n) {
      if (!$h) throw new Error("ipcRenderer is not available");
      try {
        return await $h.invoke("vscode:webviewSendCDPCommand", e, t, n);
      } catch (i) {
        throw this.logService.error("[WebviewBrowserManager] Failed to send CDP command:", i), i;
      } finally {
        this.cover.onPageChanged();
      }
    }
    async forcefullyCrashRenderer() {
      const e = await this.getWebContentsId();
      if (e === void 0 && !this.webviewElement) return {
        success: !1,
        error: "WebContents ID is not available - webview may not be attached"
      };
      if ($h && e !== void 0) try {
        const t = await $h.invoke("vscode:webviewForcefullyCrashRenderer", e);
        if (t?.success) return {
          success: !0,
          webContentsId: e,
          method: "ipc-forcefullyCrashRenderer"
        };
        this.logService.warn("[WebviewBrowserManager] Main-process crash handler returned failure, trying renderer fallbacks:", t?.error);
      } catch (t) {
        const n = t instanceof Error ? t.message : String(t);
        this.logService.warn("[WebviewBrowserManager] Main-process crash handler unavailable, trying renderer fallbacks:", n);
      }
      if (this.webviewElement) {
        try {
          return await this.webviewElement.loadURL("chrome://crash"), {
            success: !0,
            webContentsId: e,
            method: "chrome-crash-url"
          };
        } catch (t) {
          this.logService.warn("[WebviewBrowserManager] chrome://crash navigation failed:", t);
        }
        try {
          const t = e;
          return this.removeGuestWebview(), this.isWebviewReady = !1, this.isFocused = !1, {
            success: !0,
            webContentsId: t,
            method: "remove-webview-element"
          };
        } catch (t) {
          const n = t instanceof Error ? t.message : String(t);
          return this.logService.error("[WebviewBrowserManager] Failed to remove webview element:", t), {
            success: !1,
            webContentsId: e,
            error: n
          };
        }
      }
      return {
        success: !1,
        webContentsId: e,
        error: "No webview element available to crash"
      };
    }
    async getNetworkRequests() {
      const e = await this.getWebContentsId();
      if (e === void 0) return [];
      try {
        return await this.browserViewService.getWebviewNetworkRequests(e);
      } catch (t) {
        return this.logService.error("[WebviewBrowserManager] Failed to get network requests:", t), [];
      }
    }
    async getCertificateError(e) {
      if (!$h) return null;
      try {
        return await $h.invoke("vscode:getWebviewCertificateError", e);
      } catch (t) {
        return this.logService.error("[WebviewBrowserManager] Failed to get certificate error:", t), null;
      }
    }
    dispose() {
      this.isManagerDisposed = !0, this.clearPendingFindQuery(), this.clearPendingFindRestoreState(), this.cleanupPositionSync(), this.cleanupEventListeners(), this.stopCertErrorPolling(), this.deviceFrameElement = void 0, this.navigationTimeoutHandle && (clearTimeout(this.navigationTimeoutHandle), this.navigationTimeoutHandle = void 0), this.removeGuestWebview(), this.devtoolsWebviewElement && (this.devtoolsWebviewElement.remove(), this.devtoolsWebviewElement = void 0), this.devtoolsSashElement && (this.devtoolsSashElement.remove(), this.devtoolsSashElement = void 0), this.webviewContainerElement && (this.webviewContainerElement.remove(), this.webviewContainerElement = void 0), this.browserContainerElement = void 0, this.devtoolsContainerElement = void 0, this.currentWindow = void 0, this.resetConsoleLogs(), this.tabState.set(void 0, void 0), super.dispose();
    }