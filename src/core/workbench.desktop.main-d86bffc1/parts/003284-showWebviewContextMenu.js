showWebviewContextMenu(e) {
      const t = this.getContextMenuCoordinates(e);
      if (!t) return;
      const {
          menuAnchor: n,
          inspectPoint: i
        } = t,
        r = e.linkURL?.trim(),
        s = e.srcURL?.trim(),
        o = this.isCanvasView(),
        a = [];
      if (r) {
        const v = this.sanitizeClickedLinkUrl(r);
        a.push(new dr("browser.contextMenu.openLinkNewTab", k(o ? 5275 : 5276, null), void 0, !0, async () => {
          this.openLinkUrl(v, {
            inactive: !1,
            trackingId: "context_menu_new_tab"
          });
        })), o || a.push(new dr("browser.contextMenu.openLinkBackgroundTab", k(5277, null), void 0, !0, async () => {
          this.openLinkUrl(v, {
            inactive: !0,
            trackingId: "context_menu_new_tab"
          });
        })), a.push(new dr("browser.contextMenu.copyLinkAddress", k(5278, null), void 0, !0, async () => {
          await this.clipboardService.writeText(r);
        }));
      }
      if (s) {
        const v = this.sanitizeClickedLinkUrl(s);
        a.push(new dr("browser.contextMenu.openMediaNewTab", k(o ? 5279 : 5280, null), void 0, !0, async () => {
          this.openLinkUrl(v, {
            inactive: !1,
            trackingId: "context_menu_new_tab"
          });
        }), new dr("browser.contextMenu.copyMediaAddress", k(5281, null), void 0, !0, async () => {
          await this.clipboardService.writeText(s);
        }));
      }
      e.mediaType === "image" && e.hasImageContents && a.push(new dr("browser.contextMenu.copyImage", k(5282, null), void 0, !0, async () => {
        const v = await this.getWebContentsId();
        if (v !== void 0) try {
          await this.browserViewService.copyWebviewImageAt(v, i.x, i.y);
        } catch (b) {
          this.logService.error("[WebviewBrowserManager] Failed to copy image:", b);
        }
      }));
      const c = [new dr("browser.contextMenu.back", k(5283, null), void 0, this.canGoBack(), () => {
          this.goBack();
        }), new dr("browser.contextMenu.forward", k(5284, null), void 0, this.canGoForward(), () => {
          this.goForward();
        }), new dr("browser.contextMenu.reload", k(5285, null), void 0, !0, () => {
          this.reloadIgnoringCache();
        })],
        l = e.editFlags,
        u = e.selectionText?.trim(),
        h = [new dr("browser.contextMenu.undo", k(5286, null), void 0, l.canUndo, () => {
          this.undo();
        }), new dr("browser.contextMenu.redo", k(5287, null), void 0, l.canRedo, () => {
          this.redo();
        }), new dr("browser.contextMenu.cut", k(5288, null), void 0, l.canCut, () => {
          this.cut();
        }), new dr("browser.contextMenu.copy", k(5289, null), void 0, l.canCopy || !!u, () => {
          this.copy();
        }), new dr("browser.contextMenu.paste", k(5290, null), void 0, l.canPaste, () => {
          this.paste();
        }), new dr("browser.contextMenu.selectAll", k(5291, null), void 0, l.canSelectAll, () => {
          this.selectAll();
        })],
        p = [new dr("browser.contextMenu.inspectElement", k(5292, null), void 0, !0, async () => {
          try {
            if (this.isDevtoolsOpen) await this.openDevTools({
              skipReconnectCycle: !0,
              preserveExistingSession: !0,
              revealPanel: !0
            });else {
              const b = this.waitForDevToolsOpened();
              await this.openDevTools({
                skipReconnectCycle: !1,
                preserveExistingSession: !0,
                revealPanel: !1
              }), await b, this.revealDevToolsPanel();
            }
            this.webviewElement?.inspectElement(i.x, i.y);
          } catch (v) {
            this.logService.error("[WebviewBrowserManager] Failed to inspect element:", v);
          }
        })],
        f = [a, c, h, p].filter(v => v.length > 0).flatMap((v, b) => b === 0 ? v : [new Jc(), ...v]);
      this.contextMenuService.showContextMenu({
        getAnchor: () => n,
        getActions: () => f
      });
    }
    registerPopupListeners() {
      if (!$h) return;
      const e = zgw(this);
      this.eventListeners.add({
        dispose: () => {
          e.dispose();
        }
      });
    }
    handlePopupClosed(e) {
      e.isAuthPopup !== !1 && this.reloadIgnoringCache();
    }
    handlePopupOpenTab(e) {
      const t = e.disposition === "background-tab";
      this.openPageInitiatedUrl({
        rawUrl: e.url,
        source: "popup_open_tab",
        inactive: t,
        trackingId: "target_blank"
      });
    }
    handleKeyboardShortcut(e) {
      switch (e) {
        case "open-canvas-tab":
          this.environmentService.isGlass && this.commandService.executeCommand(hMo);
          break;
        case "toggle-sidebar":
          this.commandService.executeCommand(this.environmentService.isGlass && this.isCanvasView() ? "glass.toggleSidebarFromKeyboard" : "workbench.action.toggleSidebarVisibility");
          break;
        case "close-browser-tab":
          if (this.environmentService.isGlass) break;
          this.commandService.executeCommand("workbench.action.closeActiveEditor");
          break;
        case "focus-url-bar":
          this.commandService.executeCommand(this.environmentService.isGlass ? "glass.focusBrowserLocationBar" : "workbench.action.focusBrowserLocationBar");
          break;
        case "select-all":
          this.webviewElement?.selectAll();
          break;
        case "copy":
          this.webviewElement?.copy();
          break;
        case "paste":
          this.webviewElement?.paste();
          break;
        case "cut":
          this.webviewElement?.cut();
          break;
      }
    }
    updateOriginState(e) {
      const t = this.getOrigin(e);
      t && (this.currentOrigin && this.currentOrigin !== t && (this.pendingOriginReload = t, this.originLeftAt = Date.now()), this.currentOrigin = t);
    }
    maybeEmitOriginReloadAfterFinishLoad(e) {
      if (!this.pendingOriginReload || !this.originLeftAt) return;
      const t = this.getOrigin(e);
      if (!t || t !== this.pendingOriginReload) return;
      const n = Date.now();
      if (n - this.originLeftAt > Ggw) {
        this.pendingOriginReload = void 0, this.originLeftAt = void 0;
        return;
      }
      Hzm.fire({
        sourceViewId: this.viewId,
        origin: t,
        url: e,
        timestamp: n
      }), this.pendingOriginReload = void 0, this.originLeftAt = void 0;
    }
    getOrigin(e) {
      try {
        return new URL(e).origin;
      } catch {
        return;
      }
    }
    handleKeyEvent(e, t) {
      if (!this.currentWindow || !this.webviewElement || !this.isFocused || this.isCanvasView() && t.browserShortcut !== void 0 && !jgw.has(t.browserShortcut)) return;
      if (t.ctrlKey || t.metaKey) {
        const i = t.key.toLowerCase(),
          r = t.code.toLowerCase(),
          s = new KeyboardEvent(e, t),
          o = new Cu(s),
          a = this.containerElement?.closest('[data-component="root"]') ?? this.containerElement ?? this.webviewElement,
          c = this.keybindingService.softDispatch(o, a, !1, !1),
          l = c.kind === 2 ? c.commandId : void 0;
        let u;
        if (this.environmentService.isGlass && !t.shiftKey) {
          if (t.altKey && (i === "arrowleft" || r === "arrowleft")) u = ZNh;else if (t.altKey && (i === "arrowright" || r === "arrowright")) u = YNh;else if (!t.altKey && i === "t") u = pMo;else if (!t.altKey && i === "l") u = mMo;else if (!t.altKey && i === "f") {
            this.commandService.executeCommand(zNh);
            return;
          }
        }
        const h = u ?? l,
          p = !!h && a8c(h);
        if (u === pMo || u === mMo || this.environmentService.isGlass && l === hMo) return;
        if (p && h) {
          this.commandService.executeCommand(h);
          return;
        }
        const f = new KeyboardEvent(e, t);
        Object.defineProperty(f, "target", {
          get: () => this.webviewElement
        }), this.currentWindow.dispatchEvent(f);
        return;
      }
      const n = new KeyboardEvent(e, t);
      Object.defineProperty(n, "target", {
        get: () => this.webviewElement
      }), this.currentWindow.dispatchEvent(n);
    }
    setupDevtoolsSashEvents(e) {
      let t = 0,
        n = 0;
      const i = c => {
          if (!this.webviewContainerElement || !this.devtoolsContainerElement) return;
          c.preventDefault(), this.isResizingDevtools = !0, t = c.clientX, n = this.devtoolsWidth, e.style.background = "var(--vscode-focusBorder)";
          const l = Ii(e);
          l.document.querySelectorAll("webview").forEach(h => {
            h.style.pointerEvents = "none";
          }), l.document.addEventListener("mousemove", r), l.document.addEventListener("mouseup", s);
        },
        r = c => {
          if (!this.isResizingDevtools || !this.webviewContainerElement || !this.devtoolsContainerElement) return;
          const l = this.webviewContainerElement.getBoundingClientRect(),
            u = t - c.clientX;
          let h = n + u;
          h = Math.max(Ozm, h), h = Math.min(l.width - Lgw, h), this.devtoolsWidth = h, this.devtoolsContainerElement.style.flex = `0 0 ${h}px`, this.devtoolsContainerElement.style.width = `${h}px`, this.publishDevtoolsDockWidth(!0);
        },
        s = () => {
          this.isResizingDevtools = !1, e.style.background = "var(--vscode-panel-border)";
          const c = Ii(e);
          c.document.querySelectorAll("webview").forEach(u => {
            u.style.pointerEvents = "";
          }), c.document.removeEventListener("mousemove", r), c.document.removeEventListener("mouseup", s), this.storageService.store(Lzm, this.devtoolsWidth, 0, 0);
        },
        o = () => {
          e.style.background = "var(--vscode-focusBorder)";
        },
        a = () => {
          this.isResizingDevtools || (e.style.background = "var(--vscode-panel-border)");
        };
      e.addEventListener("mousedown", i), e.addEventListener("mouseenter", o), e.addEventListener("mouseleave", a), this.eventListeners.add({
        dispose: () => {
          e.removeEventListener("mousedown", i), e.removeEventListener("mouseenter", o), e.removeEventListener("mouseleave", a);
          const c = Ii(e);
          c.document.removeEventListener("mousemove", r), c.document.removeEventListener("mouseup", s);
        }
      });
    }
    cleanupEventListeners() {
      this.eventListeners.clear(), this.guestPressShield.clear();
    }
    isPointerOver() {
      return this.pointerOver;
    }
    setPointerOver(e) {
      this.pointerOver !== e && (this.pointerOver = e, this._onDidChangePointerOver.fire(e));
    }
    shieldHostDuringGuestPress() {
      const e = this.currentWindow,
        t = this.webviewContainerElement;
      if (!e || !t || this.isOffscreenHost) return;
      const {
          left: n,
          top: i,
          right: r,
          bottom: s
        } = t.getBoundingClientRect(),
        o = e.document.createElement("div");
      o.style.cssText = `position: fixed; inset: 0; z-index: 2147483647; clip-path: polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${n}px ${i}px, ${r}px ${i}px, ${r}px ${s}px, ${n}px ${s}px, ${n}px ${i}px);`, e.document.body.appendChild(o);
      const a = new We();
      a.add(en(() => o.remove()));
      const c = () => this.guestPressShield.clear();
      a.add(Yt(e, "pointermove", c, !0)), a.add(Yt(e, "pointerdown", c, !0)), a.add(Yt(e, "dragenter", c, !0)), this.guestPressShield.value = a;
    }
    setupPositionSync() {
      if (this.cleanupPositionSync(), !this.containerElement || !this.currentWindow) return;
      this.resizeObserver = new ResizeObserver(() => {
        this.syncPosition();
      }), this.resizeObserver.observe(this.containerElement), this.positionSyncDisposables.add(this.layoutService.onDidLayoutMainContainer(() => this.syncPosition())), this.positionSyncDisposables.add(this.layoutService.onDidLayoutContainer(() => this.syncPosition()));
      try {
        const n = this.editorGroupsService.getPart(this.containerElement);
        this.positionSyncDisposables.add(It.any(n.onDidLayout, n.onDidScroll, n.onDidAddGroup, n.onDidRemoveGroup, n.onDidMoveGroup)(() => this.syncPosition()));
      } catch {}
      const e = this.currentWindow,
        t = () => this.syncPosition();
      e.addEventListener("resize", t), this.positionSyncDisposables.add({
        dispose: () => e.removeEventListener("resize", t)
      }), this.cover.track(this.positionSyncDisposables), this.thumbnailContainer && this.startThumbnailSyncLoop();
    }
    cleanupPositionSync() {
      this.resizeObserver && (this.resizeObserver.disconnect(), this.resizeObserver = void 0), this.positionSyncRafId !== void 0 && this.currentWindow && (this.currentWindow.cancelAnimationFrame(this.positionSyncRafId), this.positionSyncRafId = void 0), this.positionSyncDisposables.clear(), this.cover.reset();
    }
    startThumbnailSyncLoop() {
      if (!this.currentWindow || !this.thumbnailContainer || !this.isPaneVisible || !this.isVisible || this.positionSyncRafId !== void 0) return;
      const e = this.currentWindow,
        t = () => {
          if (!this.thumbnailContainer || !this.webviewContainerElement) {
            this.positionSyncRafId = void 0;
            return;
          }
          if (!this.isPaneVisible || !this.isVisible) {
            this.positionSyncRafId = void 0;
            return;
          }
          this.syncPosition(), this.positionSyncRafId = e.requestAnimationFrame(t);
        };
      this.positionSyncRafId = e.requestAnimationFrame(t);
    }
    syncPosition() {
      if (!this.webviewContainerElement) return;
      if (this.thumbnailContainer) {
        const t = this.thumbnailContainer.getBoundingClientRect();
        if (t.width === 0 || t.height === 0) {
          this.hideContainer();
          return;
        }
        this.isPaneVisible && !this.isVisible && (this.isVisible = !0, this.startThumbnailSyncLoop()), this.webviewContainerElement.style.left = `${t.left}px`, this.webviewContainerElement.style.top = `${t.top}px`, this.webviewContainerElement.style.width = `${this.thumbnailInternalSize.width}px`, this.webviewContainerElement.style.height = `${this.thumbnailInternalSize.height}px`, this.webviewContainerElement.style.transform = `scale(${this.thumbnailScale})`, this.webviewContainerElement.style.transformOrigin = "top left", this.webviewContainerElement.style.zIndex = "10", this.isPaneVisible && this.isVisible && this.showContainer();
        return;
      }
      if (!this.containerElement || this.cover.sync()) return;
      const e = this.containerElement.getBoundingClientRect();
      if (e.width === 0 || e.height === 0) {
        this.hideContainer();
        return;
      }
      if (this.isPaneVisible && !this.isVisible && this.cover.mode !== "hidden" && (this.isVisible = !0), !this.cover.followsHost) {
        this.isPaneVisible && this.isVisible && this.showContainer();
        return;
      }
      this.cover.syncClipShape({
        overlay: this.webviewContainerElement,
        host: this.containerElement,
        hostRect: e
      }), this.webviewContainerElement.style.left = `${e.left}px`, this.webviewContainerElement.style.top = `${e.top}px`, this.webviewContainerElement.style.width = `${e.width}px`, this.webviewContainerElement.style.height = `${e.height}px`, this.webviewContainerElement.style.transform = "", this.webviewContainerElement.style.transformOrigin = "", this.syncDeviceFrameLayout(e), this.isPaneVisible && this.isVisible && this.showContainer();
    }
    getSnapshotLayers() {
      const e = this.webviewElement,
        t = this.tryGetWebContentsId();
      if (!e || t === void 0) return;
      const n = [{
          element: e,
          webContentsId: t
        }],
        i = [],
        r = this.devtoolsWebviewElement;
      if (this.isDevtoolsOpen && r && this.devtoolsContainerElement?.style.display !== "none") {
        try {
          n.push({
            element: r,
            webContentsId: r.getWebContentsId()
          });
        } catch {
          return;
        }
        this.devtoolsSashElement && i.push(this.devtoolsSashElement);
      }
      return {
        layers: n,
        fills: i
      };
    }
    syncDeviceFrameLayout(e) {
      const t = this.webviewElement;
      if (!t) return;
      const n = this.deviceFrameElement;
      if (!n || !n.isConnected || n.ownerDocument !== this.currentWindow?.document) {
        if (t.getAttribute(xan) === "out") return;
        this.isWebviewPinnedToFrame && (this.isWebviewPinnedToFrame = !1, t.style.position = "", t.style.left = "", t.style.top = "", t.style.width = "100%", t.style.height = "100%", t.style.flex = "1"), this.deviceFrameBox.set(void 0, void 0);
        return;
      }
      const i = n.getBoundingClientRect(),
        r = {
          left: i.left - e.left,
          top: i.top - e.top,
          width: i.width,
          height: i.height
        },
        s = t.getAttribute(xan) === "out",
        o = this.isDeviceFrameZoomInPending && (!this.isWebviewPinnedToFrame || s);
      this.isDeviceFrameZoomInPending = !1, this.isWebviewPinnedToFrame = !0, t.style.position = "absolute", t.style.left = `${r.left}px`, t.style.top = `${r.top}px`, t.style.width = `${r.width}px`, t.style.height = `${r.height}px`, t.style.flex = "none", this.deviceFrameBox.set(r, void 0), o && this.zoomDeviceFrame(t, r, "in");
    }
    zoomDeviceFrame(e, t, n) {
      const i = this.browserContainerElement,
        r = i && Wmw(t, {
          width: i.clientWidth,
          height: i.clientHeight
        });
      if (!r || this.accessibilityService.isMotionReduced()) return;
      e.style.setProperty("--device-frame-scale", String(r.scale)), e.style.setProperty("--device-frame-origin", `${r.originX}px ${r.originY}px`), e.style.setProperty("--device-frame-zoom-duration", `${u4a}ms`), n === "in" && e.getAttribute(xan) !== "out" && (e.setAttribute(xan, "start"), Ii(e).getComputedStyle(e).transform), e.setAttribute(xan, n), n === "out" && this.queueDeviceEmulationTask(() => $l(u4a));
      const s = nl(() => this.deviceEmulationSync.then(() => {
        this.deviceFrameZoomEnd.value === s && (e.removeAttribute(xan), this.syncPosition());
      }), u4a);
      this.deviceFrameZoomEnd.value = s;
    }
    setDeviceFrame(e) {
      this.deviceFrameElement = e, this.applyDeviceFrameInteractivity(), this.syncPosition();
    }
    clearDeviceFrame(e) {
      this.deviceFrameElement === e && (this.deviceFrameElement = void 0, this.applyDeviceFrameInteractivity(), this.syncPosition());
    }
    applyDeviceFrameInteractivity() {
      this.webviewContainerElement?.toggleAttribute(Fgw, this.deviceFrameElement !== void 0), this.updateContainerInteractivity();
    }
    publishDevtoolsDockWidth(e) {
      this.devtoolsDockWidth.set(e ? this.devtoolsWidth + Nzm : 0, void 0);
    }
    async detachFromContainer(e) {
      e !== void 0 && this.containerElement !== e || (this.cleanupPositionSync(), this.containerElement = void 0, this.updateVisibility());
    }
    updateVisibility() {
      if (!this.webviewContainerElement) return;
      const e = this.isPaneVisible && this.cover.mode !== "hidden" && this.containerElement !== void 0 && this.containerElement.isConnected;
      this.isVisible = e, e ? (this.syncPosition(), this.startThumbnailSyncLoop(), this.reconcileUrlFromWebview()) : (this.hideContainer(), this.blur(), this.positionSyncRafId !== void 0 && this.currentWindow && (this.currentWindow.cancelAnimationFrame(this.positionSyncRafId), this.positionSyncRafId = void 0));
    }
    getTabState() {
      return this.tabState.get();
    }
    getConsoleLogs() {
      return this.flushConsoleLogs(), [...this.consoleLogs];
    }
    scheduleConsoleLogFlush() {
      this.consoleFlushHandle === void 0 && (this.consoleFlushHandle = setTimeout(() => {
        this.consoleFlushHandle = void 0, this.flushConsoleLogs();
      }, Kgw));
    }
    flushConsoleLogs() {
      if (this.consoleFlushHandle !== void 0 && (clearTimeout(this.consoleFlushHandle), this.consoleFlushHandle = void 0), this.pendingConsoleLogs.length === 0) return;
      const e = this.pendingConsoleLogs;
      this.pendingConsoleLogs = [], this.pendingConsoleBytes = 0;
      const {
        logs: t,
        capEngaged: n
      } = qmw(this.consoleLogs, e);
      this.consoleLogs = t, n && !this.hasWarnedConsoleLogCap && (this.hasWarnedConsoleLogCap = !0, this.logService.warn("[WebviewBrowserManager] Console-log retention cap engaged; older or duplicate entries will be elided."));
    }
    resetConsoleLogs() {
      this.consoleLogs = [], this.pendingConsoleLogs = [], this.pendingConsoleBytes = 0, this.consoleFlushHandle !== void 0 && (clearTimeout(this.consoleFlushHandle), this.consoleFlushHandle = void 0);
    }
    updateTabState(e) {
      const t = this.tabState.get();
      t && this.tabState.set({
        ...t,
        ...e
      }, void 0), "pageTitle" in e && this.syncWebviewAccessibleName(e.pageTitle);
    }
    syncWebviewAccessibleName(e) {
      const t = this.webviewElement;
      if (!t) return;
      const n = e?.trim();
      t.title = n || "Web page";
    }
    reconcileUrlFromWebview() {
      const e = this.webviewElement;
      if (!e || !this.isWebviewReady) return;
      const t = this.tabState.get();
      if (!t) return;
      let n;
      try {
        n = e.getURL();
      } catch {
        return;
      }
      $Dr(t.url, n) && this.updateTabState({
        url: n
      });
    }
    reconcileUrlFromWebviewAsync() {
      if (!this.webviewElement || !this.isWebviewReady) return;
      const t = this.tabState.get();
      !t || !Ian(t.url) || this.probeLiveWebviewUrl().then(n => {
        if (n === void 0) return;
        const i = this.tabState.get();
        i && $Dr(i.url, n) && this.updateTabState({
          url: n
        });
      }).catch(() => {});
    }
    async probeLiveWebviewUrl() {
      const e = this.webviewElement;
      if (!e || !this.isWebviewReady || !$h) return;
      const t = this.tryGetWebContentsId();
      if (t !== void 0) try {
        const n = await $h.invoke("vscode:webviewGetURL", t);
        return typeof n != "string" || this.webviewElement !== e || !this.isWebviewReady ? void 0 : n;
      } catch {
        return;
      }
    }
    collectLoadSettledTabStateUpdates(e) {
      let t;
      try {
        t = this.webviewElement?.getURL();
      } catch {
        t = void 0;
      }
      return {
        ...e,
        ...zmw({
          queuedPendingNavigationUrl: this.pendingNavigationUrl,
          cachedUrl: this.tabState.get()?.url,
          liveWebviewUrl: t
        })
      };
    }
    updateFindState(e) {
      const n = {
        ...this.findState.get(),
        ...e
      };
      return this.findState.set(n, void 0), n;
    }
    clearPendingFindQuery() {
      this.pendingFindQueryTimeoutHandle !== void 0 && (clearTimeout(this.pendingFindQueryTimeoutHandle), this.pendingFindQueryTimeoutHandle = void 0);
    }
    stopNativeFind(e) {
      this.clearPendingFindQuery(), this.clearPendingFindRestoreState(), this.activeFindRequestId = void 0, this.webviewElement?.stopFindInPage(e);
    }
    injectFindHighlightCss() {
      const e = this.webviewElement;
      if (!e) return;
      const t = Ii(e).getComputedStyle(e),
        n = t.getPropertyValue("--cursor-bg-search-match").trim(),
        i = t.getPropertyValue("--cursor-bg-search-match-current").trim();
      if (!n || !i) return;
      const r = `::search-text { background-color: ${n}; } ::search-text:current { background-color: ${i}; }`;
      e.insertCSS(r).then(s => {
        const o = this.findHighlightCss;
        this.findHighlightCss = {
          webview: e,
          key: s
        }, o?.webview === e && e.removeInsertedCSS(o.key).catch(() => {});
      }, () => {});
    }
    clearPendingFindRestoreState() {
      this.pendingFindRestoreTargetOrdinal = void 0, this.pendingFindRestoreStepBudget = void 0, this.pendingFindRestoreLastOrdinal = void 0, this.pendingFindRestoreStallCount = 0;
    }
    runFind(e, t) {
      e && (t.findNext && this.injectFindHighlightCss(), this.updateFindState({
        isSearching: !0
      }), this.activeFindRequestId = this.webviewElement?.findInPage(e, {
        forward: t.forward,
        findNext: t.findNext,
        matchCase: !1
      }));
    }
    startFindSession(e, t) {
      const n = this.webviewElement;
      n && (this.focusGuestOnce(), n.stopFindInPage("clearSelection"), this.runFind(e, {
        forward: t,
        findNext: !0
      }));
    }
    focusGuestOnce() {
      const e = this.webviewElement;
      if (!e || this.guestHasBeenFocused) return;
      const t = mS();
      e.focus(), cu(t) && t.focus(), this.guestHasBeenFocused = !0;
    }
    stepFind(e) {
      const {
        query: t,
        matches: n,
        activeMatchOrdinal: i,
        isSearching: r
      } = this.findState.get();
      if (!t) return;
      if (this.clearPendingFindQuery(), this.clearPendingFindRestoreState(), i === 0 || (e ? i >= n : i <= 1)) {
        this.startFindSession(t, e);
        return;
      }
      r || this.runFind(t, {
        forward: e,
        findNext: !1
      });
    }
    handleFoundInPage(e) {
      if (e.requestId !== void 0 && this.activeFindRequestId !== e.requestId) return;
      const t = this.findState.get();
      if (!t.visible && this.pendingFindRestoreTargetOrdinal === void 0) return;
      const n = Math.max(0, e.matches),
        i = n > 0 ? Math.max(1, e.activeMatchOrdinal) : 0;
      if (this.updateFindState({
        matches: n,
        activeMatchOrdinal: i,
        isSearching: !e.finalUpdate
      }), !e.finalUpdate || this.pendingFindRestoreTargetOrdinal === void 0 || !t.query) return;
      const r = Math.min(Math.max(1, this.pendingFindRestoreTargetOrdinal), n);
      if (n === 0 || r <= 1 || i === r) {
        this.clearPendingFindRestoreState();
        return;
      }
      const s = r - i;
      if (s <= 0) {
        this.clearPendingFindRestoreState();
        return;
      }
      if (this.pendingFindRestoreStepBudget === void 0 && (this.pendingFindRestoreStepBudget = s), this.pendingFindRestoreStepBudget <= 0) {
        this.logService.warn("[WebviewBrowserManager] Aborting find restore after exhausting step budget", {
          targetOrdinal: r,
          activeMatchOrdinal: i,
          matches: n
        }), this.clearPendingFindRestoreState();
        return;
      }
      if (this.pendingFindRestoreLastOrdinal === i ? this.pendingFindRestoreStallCount += 1 : this.pendingFindRestoreStallCount = 0, this.pendingFindRestoreLastOrdinal = i, this.pendingFindRestoreStallCount >= 2) {
        this.logService.warn("[WebviewBrowserManager] Aborting find restore because active ordinal is not progressing", {
          targetOrdinal: r,
          activeMatchOrdinal: i,
          matches: n
        }), this.clearPendingFindRestoreState();
        return;
      }
      this.pendingFindRestoreStepBudget -= 1, this.runFind(t.query, {
        forward: !0,
        findNext: !1
      });
    }
    clearTabState() {
      this.resetConsoleLogs(), this.tabState.set(this.createDefaultTabState(), void 0), this.findState.set({
        ...jDr
      }, void 0), this.syncWebviewAccessibleName(void 0);
    }
    restoreFindState(e) {
      const t = this.findState.get();
      if (t.query.length > 0 || t.matches > 0 || t.visible) return;
      const i = !!e.query && e.visible;
      this.updateFindState({
        query: e.query,
        visible: e.visible,
        activeMatchOrdinal: e.activeMatchOrdinal,
        matches: 0,
        isSearching: i
      }), i && this.isWebviewReady && !this.getTabState()?.isLoading && this.replayFindStateAfterLoad();
    }
    async getWebContentsId() {
      return this.tryGetWebContentsId();
    }
    removeGuestWebview() {
      this.webviewElement && (this.webviewElement.remove(), this.webviewElement = void 0, this.isWebviewPinnedToFrame = !1, this.setAgentDeviceEmulationRecord(void 0));
    }
    tryGetWebContentsId() {
      try {
        return this.webviewElement?.getWebContentsId();
      } catch {
        return;
      }
    }
    setPaneVisible(e) {
      const t = this.isPaneVisible;
      this.isPaneVisible = e, e || this.cover.onPaneHidden(), this.updateVisibility(), t !== e && this._onDidChangePaneVisibility.fire(e);
    }
    showContainer() {
      this.webviewContainerElement && (this.webviewContainerElement.style.opacity = "1", this.cover.onContainerShown(), this.updateContainerInteractivity(), this.applyGuestRenderingVisibility());
    }
    hideContainer() {
      this.webviewContainerElement && (this.webviewContainerElement.style.opacity = "0", this.updateContainerInteractivity(), this.applyGuestRenderingVisibility());
    }
    applyGuestRenderingVisibility() {
      this.webviewContainerElement && (this.webviewContainerElement.style.visibility = Kmw(this.getGuestRenderingInputs()));
    }
    getGuestRenderingInputs() {
      return {
        throttlingEnabled: !this.experimentService.checkFeatureGate($zm, {
          disableExposureLog: !0
        }),
        renderLeaseActive: this.isRenderLeaseActive(),
        containerShown: this.webviewContainerElement?.style.opacity !== "0",
        isOffscreenHost: this.isOffscreenHost
      };
    }
    isRenderLeaseActive() {
      return this.renderLease.value !== void 0;
    }
    clearRenderLease() {
      this.renderLease.clear(), this.renderLeaseUntil = 0, this.toolAccessLeaseUntil = 0;
    }
    keepRenderingAlive(e) {
      if (this.isManagerDisposed) return;
      Ymw({
        now: Date.now(),
        leaseActive: this.isRenderLeaseActive(),
        leaseUntil: this.renderLeaseUntil,
        leaseMs: e
      }) && this.armRenderLease(e);
    }
    armRenderLease(e) {
      this.isManagerDisposed || (this.renderLeaseUntil = Date.now() + e, this.renderLease.value = nl(() => {
        this.renderLease.clear(), this.renderLeaseUntil = 0, this.applyGuestRenderingVisibility();
      }, e), this.applyGuestRenderingVisibility());
    }
    keepRenderingAliveAfterOffscreenLoad() {
      this.isOffscreenHost && this.armRenderLease(Xmw({
        now: Date.now(),
        toolLeaseUntil: this.toolAccessLeaseUntil,
        postLoadLeaseMs: Bzm
      }));
    }
    async wakeForToolAccess() {
      if (this.isManagerDisposed) return;
      const e = yzm(this.getGuestRenderingInputs());
      if (this.toolAccessLeaseUntil = Date.now() + Uzm, this.keepRenderingAlive(Uzm), e || !this.webviewElement || !this.isWebviewReady) return;
      const t = this.webviewElement.executeJavaScript("new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))").catch(() => {});
      await op(t, Hgw);
    }
    updateContainerInteractivity() {
      if (!this.webviewContainerElement) return;
      const e = this.webviewContainerElement.style.opacity !== "0" && !this.isInAppDragActive,
        t = this.deviceFrameElement !== void 0;
      this.webviewContainerElement.style.pointerEvents = e && !t && !this.cover.hidesPage ? "auto" : "none", this.webviewContainerElement.inert = !e;
    }
    setContainerZIndex(e) {
      this.webviewContainerElement && (this.webviewContainerElement.style.zIndex = String(e));
    }
    forceContainerVisible() {
      this.isOffscreenHost = !0, this.showContainer();
      const e = this.isWebviewReady && this.tabState.get()?.isLoading !== !0;
      this.keepRenderingAlive(e ? Bzm : d4a);
    }
    setThumbnailContainer(e, t = .125) {
      this.positionSyncRafId !== void 0 && this.currentWindow && (this.currentWindow.cancelAnimationFrame(this.positionSyncRafId), this.positionSyncRafId = void 0), e ? (this.thumbnailContainer = e, this.thumbnailScale = t, this.startThumbnailSyncLoop()) : (this.thumbnailContainer = void 0, this.thumbnailScale = 1, this.webviewContainerElement && (this.webviewContainerElement.style.zIndex = "")), this.syncPosition();
    }
    navigate(e) {
      this.webviewElement && (this.isOffscreenHost && this.keepRenderingAlive(d4a), this.pendingNavigationUrl = e, this.updateTabState({
        pendingUrl: e
      }), this.tryApplyPendingNavigation("navigate"));
    }
    tryApplyPendingNavigation(e) {
      if (!this.webviewElement || this.isApplyingPendingNavigation) return;
      const t = this.pendingNavigationUrl;
      if (!t || !this.isWebviewReady && e === "navigate") return;
      const n = e === "timeout";
      if (this.webviewElement.isLoading()) {
        if (e !== "navigate" && !n) return;
        n && this.logService.warn("[WebviewBrowserManager] Navigation timed out while loading, forcing pending navigation");
        try {
          this.webviewElement.stop();
        } catch {}
        if (!n) return;
      }
      this.isApplyingPendingNavigation = !0;
      try {
        this.isOffscreenHost && this.keepRenderingAlive(d4a), this.webviewElement.src = t, this.pendingNavigationUrl = void 0, this.pushedDeviceEmulation?.reloadPending && (this.pushedDeviceEmulation = {
          ...this.pushedDeviceEmulation,
          reloadPending: !1
        }), this.updateTabState({
          isLoading: !0,
          loadError: void 0,
          loadErrorDetails: void 0,
          loadErrorKind: void 0,
          certificateError: void 0
        }), this.startCertErrorPolling(t);
      } catch (i) {
        const r = i instanceof Error ? i.message : String(i);
        if (r.includes("ERR_ABORTED") || r.includes("(-3)")) {
          this.pendingNavigationUrl = t;
          return;
        }
        if (e !== "navigate") {
          this.logService.error("[WebviewBrowserManager] Pending navigation failed outside direct navigate trigger:", i);
          return;
        }
        throw i;
      } finally {
        this.isApplyingPendingNavigation = !1;
      }
    }
    startCertErrorPolling(e) {
      if (this.stopCertErrorPolling(), !e.startsWith("https://")) return;
      let t;
      try {
        t = new URL(e).hostname;
      } catch {
        return;
      }
      let n = 0;
      const i = 30,
        r = this.currentWindow;
      r && (this.certErrorPollingHandle = r.setInterval(async () => {
        if (n++, n > i) {
          this.stopCertErrorPolling();
          return;
        }
        const s = this.tabState.get();
        if (!s?.isLoading) {
          this.stopCertErrorPolling();
          return;
        }
        if (s?.certificateError) {
          this.stopCertErrorPolling();
          return;
        }
        try {
          const o = await this.getCertificateError(t);
          o && (this.updateTabState({
            url: e,
            certificateError: {
              url: o.url,
              error: o.error,
              issuerName: o.certificate.issuerName,
              subjectName: o.certificate.subjectName,
              validStart: o.certificate.validStart,
              validExpiry: o.certificate.validExpiry,
              fingerprint: o.certificate.fingerprint
            },
            isLoading: !1
          }), this.stopCertErrorPolling());
        } catch {}
      }, 200));
    }
    stopCertErrorPolling() {
      this.certErrorPollingHandle && ((this.currentWindow ?? globalThis).clearInterval(this.certErrorPollingHandle), this.certErrorPollingHandle = void 0);
    }
    goBack() {
      return this.navigateHistory("back");
    }
    goForward() {
      return this.navigateHistory("forward");
    }
    async navigateHistory(e) {
      if (!this.webviewElement || !this.isWebviewReady) return !1;
      try {
        const t = this.webviewElement.getWebContentsId();
        return (await $h.invoke("vscode:webviewNavigateHistory", t, e)) === !0;
      } catch {
        return !1;
      }
    }
    reload() {
      if (!(!this.webviewElement || !this.isWebviewReady)) try {
        this.webviewElement.reload();
      } catch (e) {
        this.logService.debug("[WebviewBrowserManager] reload failed:", e);
      }
    }
    reloadIgnoringCache() {
      if (!(!this.webviewElement || !this.isWebviewReady)) try {
        this.webviewElement.reloadIgnoringCache();
      } catch (e) {
        this.logService.debug("[WebviewBrowserManager] reloadIgnoringCache failed:", e);
      }
    }