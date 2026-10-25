refreshNavigationState() {
      if (!this.webviewElement || !this.isWebviewReady) {
        this.resetCachedNavigationState();
        return;
      }
      const t = this.tryGetWebContentsId();
      if (t === void 0) {
        this.resetCachedNavigationState();
        return;
      }
      const e = ++this.navigationStateSeq;
      Cm.invoke("vscode:webviewGetNavigationState", t).then(n => {
        !n || e !== this.navigationStateSeq || !this.webviewElement || !this.isWebviewReady || n.canGoBack === this.cachedCanGoBack && n.canGoForward === this.cachedCanGoForward || (this.cachedCanGoBack = n.canGoBack, this.cachedCanGoForward = n.canGoForward, this.updateTabState({}));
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
      const t = this.tabState.get()?.url ?? "";
      return oGn(t) ? (this.reconcileUrlFromWebview(), this.tabState.get()?.url ?? "") : t;
    }
    async executeJavaScript(t) {
      if (this.webviewElement) return this.webviewElement.executeJavaScript(t);
    }
    async executeJavaScriptInIsolatedWorld(t) {
      const e = this.webviewElement;
      if (!e) return;
      const n = xi();
      return new Promise((i, r) => {
        const s = new jXx(i, r, () => {
          this.pendingIsolatedEvals.deleteAndLeak(n);
        });
        this.pendingIsolatedEvals.set(n, s), e.send("cursor-isolated-eval", n, t).catch(o => {
          this.pendingIsolatedEvals.deleteAndLeak(n)?.fail(o instanceof Error ? o : new Error(String(o)));
        });
      });
    }
    settleIsolatedEval(t) {
      if (!t || typeof t != "object") return;
      const e = t;
      if (typeof e.requestId != "string") return;
      const n = this.pendingIsolatedEvals.deleteAndLeak(e.requestId);
      if (n) {
        if (typeof e.error == "string") {
          n.fail(new Error(e.error));
          return;
        }
        n.succeed(e.result);
      }
    }
    setZoomLevel(t) {
      this.webviewElement && (this.webviewElement.setZoomLevel(t), this.updateTabState({
        zoomLevel: t
      }), this.saveZoomLevelForCurrentHost(t));
    }
    saveZoomLevelForCurrentHost(t) {
      const e = this.getURL();
      if (!e || e === "about:blank") return;
      let n;
      try {
        n = new URL(e).host;
      } catch {
        return;
      }
      n && this.browserAutomationService.saveHostZoomLevel(n, t);
    }
    restoreZoomForUrl(t) {
      if (!t || t === "about:blank") return;
      let e;
      try {
        e = new URL(t).host;
      } catch {
        return;
      }
      if (!e) return;
      const n = this.browserAutomationService.getHostZoomLevel(e);
      n !== void 0 ? n !== this.getZoomLevel() && this.setZoomLevel(n) : this.getZoomLevel() !== 0 && this.resetZoom();
    }
    getZoomLevel() {
      return this.webviewElement?.getZoomLevel() ?? 0;
    }
    syncZoomLevelFromGuest() {
      if (!this.webviewElement) return;
      const t = this.getZoomLevel();
      this.tabState.get()?.zoomLevel !== t && this.updateTabState({
        zoomLevel: t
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
    async openDevTools(t = {}) {
      if (!this.webviewElement || !this.devtoolsContainerElement) return;
      if (!Cm) {
        this.logService.warn("[WebviewBrowserManager] ipcRenderer unavailable, cannot open devtools");
        return;
      }
      if ((t.revealPanel ?? !0) && this.revealDevToolsPanel(), this.isDevtoolsConnected) return;
      if (this.isDevtoolsOpen && !t.preserveExistingSession) {
        try {
          this.webviewElement.closeDevTools();
        } catch (r) {
          this._composerLogService.debug("[WebviewBrowserManager] Failed to close devtools:", r);
        }
        this.isDevtoolsOpen = !1, this.isDevtoolsConnected = !1, await new Promise(r => setTimeout(r, 150));
      }
      const e = await this.ensureDevtoolsWebview();
      if (!e || !this.webviewElement) return;
      let n, i;
      try {
        n = this.webviewElement.getWebContentsId(), i = e.getWebContentsId();
      } catch (r) {
        this.logService.error("[WebviewBrowserManager] Failed to get webContentsId:", r);
        return;
      }
      try {
        await Cm.invoke("vscode:setDevToolsWebContents", n, i, {
          skipReconnectCycle: !!t.skipReconnectCycle
        }), this.isDevtoolsConnected = !0, this.isDevtoolsOpen = !0;
      } catch (r) {
        this.logService.error("[WebviewBrowserManager] Failed to connect devtools:", r);
      }
    }
    waitForDevToolsOpened() {
      if (!this.webviewElement) return Promise.resolve();
      const t = this.webviewElement;
      return new Promise(e => {
        const n = () => {
          t.removeEventListener("devtools-opened", n), clearTimeout(i), e();
        };
        t.addEventListener("devtools-opened", n);
        const i = setTimeout(() => {
          t.removeEventListener("devtools-opened", n), e();
        }, 5e3);
      });
    }
    closeDevTools() {
      if (this.webviewElement) {
        this.devtoolsContainerElement && (this.devtoolsContainerElement.style.flex = "0 0 0", this.devtoolsContainerElement.style.width = "0", this.devtoolsContainerElement.style.display = "none"), this.devtoolsSashElement && (this.devtoolsSashElement.style.display = "none"), this.publishDevtoolsDockWidth(!1);
        try {
          this.webviewElement.closeDevTools();
        } catch (t) {
          this._composerLogService.debug("[WebviewBrowserManager] Failed to close devtools:", t);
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
      const t = this.getZoomLevel();
      this.setZoomLevel(t + .5);
    }
    zoomOut() {
      const t = this.getZoomLevel();
      this.setZoomLevel(t - .5);
    }
    resetZoom() {
      this.setZoomLevel(0);
    }
    showFind() {
      const t = this.findState.get();
      t.visible || (this.focusGuestOnce(), this.updateFindState({
        visible: !0
      }), t.query && (this.clearPendingFindQuery(), this.startFindSession(t.query, !0)));
    }
    hideFind() {
      this.stopNativeFind("clearSelection"), this.updateFindState({
        visible: !1,
        isSearching: !1
      }), this.focus();
    }
    updateFindQuery(t) {
      const e = t;
      if (this.activeFindRequestId = void 0, this.clearPendingFindRestoreState(), this.clearPendingFindQuery(), !e) {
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
        query: e,
        visible: !0,
        isSearching: !0,
        matches: 0,
        activeMatchOrdinal: 0
      }), this.pendingFindQueryTimeoutHandle = setTimeout(() => {
        this.pendingFindQueryTimeoutHandle = void 0, this.findState.get().query === e && this.startFindSession(e, !0);
      }, IXx);
    }
    findNext() {
      this.stepFind(!0);
    }
    findPrevious() {
      this.stepFind(!1);
    }
    replayFindStateAfterLoad() {
      const t = this.findState.get();
      !t.visible || !t.query || (this.pendingFindRestoreTargetOrdinal = t.activeMatchOrdinal > 1 ? t.activeMatchOrdinal : void 0, this.pendingFindRestoreStepBudget = void 0, this.pendingFindRestoreLastOrdinal = void 0, this.pendingFindRestoreStallCount = 0, this.clearPendingFindQuery(), this.startFindSession(t.query, !0));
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
    async setDeviceEmulation(t, e) {
      this.deviceEmulation.set(t, void 0), await this.queueDeviceEmulationSync(e?.reload ?? !0), this.readGuestVisualScale();
    }
    readGuestVisualScale() {
      if (this.deviceEmulation.get() === void 0 || !this.webviewElement) {
        this.guestVisualScaleRead.clear(), this.guestVisualScale.set(1, void 0);
        return;
      }
      let t = !0;
      const e = new Pt();
      e.add(On(() => {
        t = !1;
      }));
      const n = i => {
        t && this.guestVisualScale.set(typeof i == "number" && Number.isFinite(i) && i > 0 ? i : 1, void 0);
      };
      $l(() => {
        this.executeJavaScriptInIsolatedWorld("window.visualViewport ? window.visualViewport.scale : 1").then(n, () => n(void 0));
      }, xXx, e), this.guestVisualScaleRead.value = e;
    }
    setResponsiveDesignMode(t, e) {
      const n = this.responsiveDesignMode.get() !== void 0;
      this.isDeviceFrameZoomInPending = !!e?.animate && t !== void 0 && !n;
      const i = this.deviceFrameBox.get();
      e?.animate && !t && n && i && this.webviewElement && this.zoomDeviceFrame(this.webviewElement, i, "out"), this.responsiveDesignMode.set(t, void 0), t && (this._lastResponsiveDesignMode = t);
    }
    get lastResponsiveDesignMode() {
      return this._lastResponsiveDesignMode;
    }
    queueDeviceEmulationSync(t = !0) {
      return this.queueDeviceEmulationTask(e => this.syncDeviceEmulation(e, t));
    }
    queueDeviceEmulationTask(t) {
      return this.deviceEmulationSync = this.deviceEmulationSync.then(async () => {
        const e = this.tryGetWebContentsId();
        e !== void 0 && (await t(e));
      }).catch(e => this.logService.error("[WebviewBrowserManager] Device emulation sync failed:", e)), this.deviceEmulationSync;
    }
    async syncDeviceEmulation(t, e = !0) {
      const n = this.deviceEmulation.get(),
        i = this.pushedDeviceEmulation?.webContentsId === t ? this.pushedDeviceEmulation : void 0,
        r = _Xx({
          pushed: i?.emulation,
          wanted: n,
          reloadOnChange: e || i === void 0
        });
      if (!r) {
        i || (this.pushedDeviceEmulation = {
          webContentsId: t,
          emulation: n,
          reloadPending: !1
        });
        return;
      }
      try {
        for (const l of r.commands) await this.sendCDPCommandTo(t, l.method, l.params);
      } catch {
        this.pushedDeviceEmulation = {
          webContentsId: t,
          emulation: Dro,
          reloadPending: !1
        };
        return;
      }
      if (this.tryGetWebContentsId() !== t) return;
      this.setAgentDeviceEmulationRecord(void 0);
      const s = this.pushedDeviceEmulation;
      if (s?.webContentsId === t && s.emulation === Dro) return;
      const o = s?.webContentsId === t && s.reloadPending,
        a = (r.reload || o) && !oGn(this.getURL());
      this.pushedDeviceEmulation = {
        webContentsId: t,
        emulation: n,
        reloadPending: a && !this.reloadForDeviceEmulation()
      };
    }
    reloadForDeviceEmulation() {
      const t = this.webviewElement;
      return !t || !this.isWebviewReady || this.isInitialBlankPending || this.pendingNavigationUrl !== void 0 || t.isLoading() ? !1 : (this.reload(), !0);
    }
    async emulateColorScheme(t) {
      if (!Cm) return;
      const e = await this.getWebContentsId();
      if (e !== void 0) try {
        await Cm.invoke("vscode:webviewEmulateColorScheme", e, t);
      } catch (n) {
        this.logService.error("[WebviewBrowserManager] Failed to emulate color scheme:", n);
      }
    }
    async getMatchedCSSStyles(t) {
      if (!Cm) return null;
      const e = await this.getWebContentsId();
      if (e === void 0) return null;
      try {
        return await Cm.invoke("vscode:webviewGetMatchedCSSStyles", e, t);
      } catch (n) {
        return this.logService.error("[WebviewBrowserManager] Failed to get matched CSS styles:", n), null;
      }
    }
    async acceptCertificate(t, e) {
      if (!Cm) return;
      const n = await this.getWebContentsId();
      if (n !== void 0) try {
        const i = this.getPartition();
        if (await Cm.invoke("vscode:webviewAcceptCertificate", n, t, e, i), e) {
          const r = this.storageService.get(Nro, 1, "{}"),
            s = JSON.parse(r);
          s[t] = {
            acceptedAt: Date.now()
          }, this.storageService.store(Nro, JSON.stringify(s), 1, 1);
        }
      } catch (i) {
        this.logService.error("[WebviewBrowserManager] Failed to accept certificate:", i);
      }
    }
    async rejectCertificate(t) {
      if (!Cm) return;
      const e = await this.getWebContentsId();
      if (e !== void 0) try {
        await Cm.invoke("vscode:webviewRejectCertificate", e, t);
      } catch (n) {
        this.logService.error("[WebviewBrowserManager] Failed to reject certificate:", n);
      }
    }
    async clearAcceptedCertificates() {
      if (Cm) try {
        await Cm.invoke("vscode:webviewClearAcceptedCertificates"), this.storageService.store(Nro, "{}", 1, 1);
      } catch (t) {
        this.logService.error("[WebviewBrowserManager] Failed to clear accepted certificates:", t);
      }
    }
    async clearCookies() {
      try {
        await this.browserSessionDataMainService.clearCookies(this.getPartition());
      } catch (t) {
        this.logService.error("[WebviewBrowserManager] Failed to clear cookies:", t);
      }
    }
    async clearCache() {
      try {
        await this.browserSessionDataMainService.clearCache(this.getPartition());
      } catch (t) {
        this.logService.error("[WebviewBrowserManager] Failed to clear cache:", t);
      }
    }
    async clearDataOnSignOut() {
      this.clearPendingFindQuery(), this.clearPendingFindRestoreState(), this.pendingNavigationUrl = void 0, this.isInitialBlankPending = !0, this.clearTabState();
      const t = this.webviewElement;
      if (t) {
        try {
          t.isLoading() && t.stop(), t.clearHistory();
        } catch (e) {
          this.logService.warn("[WebviewBrowserManager] clearDataOnSignOut: failed to reset webview", e);
        }
        this.resetCachedNavigationState(), t.loadURL("about:blank").then(() => {
          if (this.webviewElement === t) {
            try {
              t.clearHistory();
            } catch {}
            this.refreshNavigationState();
          }
        }).catch(e => {
          this.webviewElement === t && (this.logService.warn("[WebviewBrowserManager] clearDataOnSignOut: failed to load blank page; destroying webview", e), this.destroyBrowserView().catch(n => {
            this.logService.warn("[WebviewBrowserManager] clearDataOnSignOut: failed to destroy webview after blank-page load failure", n);
          }));
        });
      }
    }
    async sendCDPCommand(t, e) {
      const n = await this.getWebContentsId();
      if (n === void 0) throw new Error("WebContents ID is not available - webview may not be attached");
      if (!vXx.has(t)) return this.sendCDPCommandTo(n, t, e);
      if (this.deviceEmulation.get() !== void 0) return this.pushedDeviceEmulation = {
        webContentsId: n,
        emulation: Dro,
        reloadPending: !1
      }, this.sendCDPCommandTo(n, t, e);
      const i = await this.sendCDPCommandTo(n, t, e);
      if (this.tryGetWebContentsId() === n) {
        const r = this.agentDeviceEmulationWebContentsId === n ? this.agentDeviceEmulation.get() : void 0,
          s = yXx(r, t, e);
        this.setAgentDeviceEmulationRecord(s === void 0 ? void 0 : {
          webContentsId: n,
          emulation: s
        });
      }
      return i;
    }
    clearAgentDeviceEmulation() {
      return this.queueDeviceEmulationTask(async t => {
        if (this.deviceEmulation.get() !== void 0) {
          await this.syncDeviceEmulation(t);
          return;
        }
        const e = this.agentDeviceEmulation.get();
        if (e !== void 0) {
          if (this.agentDeviceEmulationWebContentsId !== t) {
            this.setAgentDeviceEmulationRecord(void 0);
            return;
          }
          for (const n of SXx(e)) await this.sendCDPCommandTo(t, n.method, n.params);
          this.agentDeviceEmulationWebContentsId === t && this.setAgentDeviceEmulationRecord(void 0);
        }
      });
    }
    setAgentDeviceEmulationRecord(t) {
      this.agentDeviceEmulationWebContentsId = t?.webContentsId, this.agentDeviceEmulation.set(t?.emulation, void 0);
    }
    forgetAgentDeviceEmulationOfReplacedGuest() {
      const t = this.agentDeviceEmulationWebContentsId;
      t !== void 0 && t !== this.tryGetWebContentsId() && this.setAgentDeviceEmulationRecord(void 0);
    }
    async sendCDPCommandTo(t, e, n) {
      if (!Cm) throw new Error("ipcRenderer is not available");
      try {
        return await Cm.invoke("vscode:webviewSendCDPCommand", t, e, n);
      } catch (i) {
        throw this.logService.error("[WebviewBrowserManager] Failed to send CDP command:", i), i;
      } finally {
        this.cover.onPageChanged();
      }
    }
    async forcefullyCrashRenderer() {
      const t = await this.getWebContentsId();
      if (t === void 0 && !this.webviewElement) return {
        success: !1,
        error: "WebContents ID is not available - webview may not be attached"
      };
      if (Cm && t !== void 0) try {
        const e = await Cm.invoke("vscode:webviewForcefullyCrashRenderer", t);
        if (e?.success) return {
          success: !0,
          webContentsId: t,
          method: "ipc-forcefullyCrashRenderer"
        };
        this.logService.warn("[WebviewBrowserManager] Main-process crash handler returned failure, trying renderer fallbacks:", e?.error);
      } catch (e) {
        const n = e instanceof Error ? e.message : String(e);
        this.logService.warn("[WebviewBrowserManager] Main-process crash handler unavailable, trying renderer fallbacks:", n);
      }
      if (this.webviewElement) {
        try {
          return await this.webviewElement.loadURL("chrome://crash"), {
            success: !0,
            webContentsId: t,
            method: "chrome-crash-url"
          };
        } catch (e) {
          this.logService.warn("[WebviewBrowserManager] chrome://crash navigation failed:", e);
        }
        try {
          const e = t;
          return this.removeGuestWebview(), this.isWebviewReady = !1, this.isFocused = !1, {
            success: !0,
            webContentsId: e,
            method: "remove-webview-element"
          };
        } catch (e) {
          const n = e instanceof Error ? e.message : String(e);
          return this.logService.error("[WebviewBrowserManager] Failed to remove webview element:", e), {
            success: !1,
            webContentsId: t,
            error: n
          };
        }
      }
      return {
        success: !1,
        webContentsId: t,
        error: "No webview element available to crash"
      };
    }
    async getNetworkRequests() {
      const t = await this.getWebContentsId();
      if (t === void 0) return [];
      try {
        return await this.browserViewService.getWebviewNetworkRequests(t);
      } catch (e) {
        return this.logService.error("[WebviewBrowserManager] Failed to get network requests:", e), [];
      }
    }
    async getCertificateError(t) {
      if (!Cm) return null;
      try {
        return await Cm.invoke("vscode:getWebviewCertificateError", t);
      } catch (e) {
        return this.logService.error("[WebviewBrowserManager] Failed to get certificate error:", e), null;
      }
    }
    dispose() {
      this.isManagerDisposed = !0, this.clearPendingFindQuery(), this.clearPendingFindRestoreState(), this.cleanupPositionSync(), this.cleanupEventListeners(), this.stopCertErrorPolling(), this.deviceFrameElement = void 0, this.navigationTimeoutHandle && (clearTimeout(this.navigationTimeoutHandle), this.navigationTimeoutHandle = void 0), this.removeGuestWebview(), this.devtoolsWebviewElement && (this.devtoolsWebviewElement.remove(), this.devtoolsWebviewElement = void 0), this.devtoolsSashElement && (this.devtoolsSashElement.remove(), this.devtoolsSashElement = void 0), this.webviewContainerElement && (this.webviewContainerElement.remove(), this.webviewContainerElement = void 0), this.browserContainerElement = void 0, this.devtoolsContainerElement = void 0, this.currentWindow = void 0, this.resetConsoleLogs(), this.tabState.set(void 0, void 0), super.dispose();
    }