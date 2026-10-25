showWebviewContextMenu(t) {
      const e = this.getContextMenuCoordinates(t);
      if (!e) return;
      const {
          menuAnchor: n,
          inspectPoint: i
        } = e,
        r = t.linkURL?.trim(),
        s = t.srcURL?.trim(),
        o = this.isCanvasView(),
        a = [];
      if (r) {
        const g = this.sanitizeClickedLinkUrl(r);
        a.push(new rl("browser.contextMenu.openLinkNewTab", D(o ? 5275 : 5276, null), void 0, !0, async () => {
          this.openLinkUrl(g, {
            inactive: !1,
            trackingId: "context_menu_new_tab"
          });
        })), o || a.push(new rl("browser.contextMenu.openLinkBackgroundTab", D(5277, null), void 0, !0, async () => {
          this.openLinkUrl(g, {
            inactive: !0,
            trackingId: "context_menu_new_tab"
          });
        })), a.push(new rl("browser.contextMenu.copyLinkAddress", D(5278, null), void 0, !0, async () => {
          await this.clipboardService.writeText(r);
        }));
      }
      if (s) {
        const g = this.sanitizeClickedLinkUrl(s);
        a.push(new rl("browser.contextMenu.openMediaNewTab", D(o ? 5279 : 5280, null), void 0, !0, async () => {
          this.openLinkUrl(g, {
            inactive: !1,
            trackingId: "context_menu_new_tab"
          });
        }), new rl("browser.contextMenu.copyMediaAddress", D(5281, null), void 0, !0, async () => {
          await this.clipboardService.writeText(s);
        }));
      }
      t.mediaType === "image" && t.hasImageContents && a.push(new rl("browser.contextMenu.copyImage", D(5282, null), void 0, !0, async () => {
        const g = await this.getWebContentsId();
        if (g !== void 0) try {
          await this.browserViewService.copyWebviewImageAt(g, i.x, i.y);
        } catch (_) {
          this.logService.error("[WebviewBrowserManager] Failed to copy image:", _);
        }
      }));
      const l = [new rl("browser.contextMenu.back", D(5283, null), void 0, this.canGoBack(), () => {
          this.goBack();
        }), new rl("browser.contextMenu.forward", D(5284, null), void 0, this.canGoForward(), () => {
          this.goForward();
        }), new rl("browser.contextMenu.reload", D(5285, null), void 0, !0, () => {
          this.reloadIgnoringCache();
        })],
        c = t.editFlags,
        u = t.selectionText?.trim(),
        d = [new rl("browser.contextMenu.undo", D(5286, null), void 0, c.canUndo, () => {
          this.undo();
        }), new rl("browser.contextMenu.redo", D(5287, null), void 0, c.canRedo, () => {
          this.redo();
        }), new rl("browser.contextMenu.cut", D(5288, null), void 0, c.canCut, () => {
          this.cut();
        }), new rl("browser.contextMenu.copy", D(5289, null), void 0, c.canCopy || !!u, () => {
          this.copy();
        }), new rl("browser.contextMenu.paste", D(5290, null), void 0, c.canPaste, () => {
          this.paste();
        }), new rl("browser.contextMenu.selectAll", D(5291, null), void 0, c.canSelectAll, () => {
          this.selectAll();
        })],
        h = [new rl("browser.contextMenu.inspectElement", D(5292, null), void 0, !0, async () => {
          try {
            if (this.isDevtoolsOpen) await this.openDevTools({
              skipReconnectCycle: !0,
              preserveExistingSession: !0,
              revealPanel: !0
            });else {
              const _ = this.waitForDevToolsOpened();
              await this.openDevTools({
                skipReconnectCycle: !1,
                preserveExistingSession: !0,
                revealPanel: !1
              }), await _, this.revealDevToolsPanel();
            }
            this.webviewElement?.inspectElement(i.x, i.y);
          } catch (g) {
            this.logService.error("[WebviewBrowserManager] Failed to inspect element:", g);
          }
        })],
        f = [a, l, d, h].filter(g => g.length > 0).flatMap((g, _) => _ === 0 ? g : [new Qh(), ...g]);
      this.contextMenuService.showContextMenu({
        getAnchor: () => n,
        getActions: () => f
      });
    }
    registerPopupListeners() {
      if (!Cm) return;
      const t = OXx(this);
      this.eventListeners.add({
        dispose: () => {
          t.dispose();
        }
      });
    }
    handlePopupClosed(t) {
      t.isAuthPopup !== !1 && this.reloadIgnoringCache();
    }
    handlePopupOpenTab(t) {
      const e = t.disposition === "background-tab";
      this.openPageInitiatedUrl({
        rawUrl: t.url,
        source: "popup_open_tab",
        inactive: e,
        trackingId: "target_blank"
      });
    }
    handleKeyboardShortcut(t) {
      switch (t) {
        case "open-canvas-tab":
          this.environmentService.isGlass && this.commandService.executeCommand(jus);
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
    updateOriginState(t) {
      const e = this.getOrigin(t);
      e && (this.currentOrigin && this.currentOrigin !== e && (this.pendingOriginReload = e, this.originLeftAt = Date.now()), this.currentOrigin = e);
    }
    maybeEmitOriginReloadAfterFinishLoad(t) {
      if (!this.pendingOriginReload || !this.originLeftAt) return;
      const e = this.getOrigin(t);
      if (!e || e !== this.pendingOriginReload) return;
      const n = Date.now();
      if (n - this.originLeftAt > MXx) {
        this.pendingOriginReload = void 0, this.originLeftAt = void 0;
        return;
      }
      nly.fire({
        sourceViewId: this.viewId,
        origin: e,
        url: t,
        timestamp: n
      }), this.pendingOriginReload = void 0, this.originLeftAt = void 0;
    }
    getOrigin(t) {
      try {
        return new URL(t).origin;
      } catch {
        return;
      }
    }
    handleKeyEvent(t, e) {
      if (!this.currentWindow || !this.webviewElement || !this.isFocused || this.isCanvasView() && e.browserShortcut !== void 0 && !DXx.has(e.browserShortcut)) return;
      if (e.ctrlKey || e.metaKey) {
        const i = e.key.toLowerCase(),
          r = e.code.toLowerCase(),
          s = new KeyboardEvent(t, e),
          o = new tv(s),
          a = this.containerElement?.closest('[data-component="root"]') ?? this.containerElement ?? this.webviewElement,
          l = this.keybindingService.softDispatch(o, a, !1, !1),
          c = l.kind === 2 ? l.commandId : void 0;
        let u;
        if (this.environmentService.isGlass && !e.shiftKey) {
          if (e.altKey && (i === "arrowleft" || r === "arrowleft")) u = UAf;else if (e.altKey && (i === "arrowright" || r === "arrowright")) u = BAf;else if (!e.altKey && i === "t") u = rgl;else if (!e.altKey && i === "l") u = ogl;else if (!e.altKey && i === "f") {
            this.commandService.executeCommand(FAf);
            return;
          }
        }
        const d = u ?? c,
          h = !!d && yTd(d);
        if (u === rgl || u === ogl || this.environmentService.isGlass && c === jus) return;
        if (h && d) {
          this.commandService.executeCommand(d);
          return;
        }
        const f = new KeyboardEvent(t, e);
        Object.defineProperty(f, "target", {
          get: () => this.webviewElement
        }), this.currentWindow.dispatchEvent(f);
        return;
      }
      const n = new KeyboardEvent(t, e);
      Object.defineProperty(n, "target", {
        get: () => this.webviewElement
      }), this.currentWindow.dispatchEvent(n);
    }
    setupDevtoolsSashEvents(t) {
      let e = 0,
        n = 0;
      const i = l => {
          if (!this.webviewContainerElement || !this.devtoolsContainerElement) return;
          l.preventDefault(), this.isResizingDevtools = !0, e = l.clientX, n = this.devtoolsWidth, t.style.background = "var(--vscode-focusBorder)";
          const c = Qr(t);
          c.document.querySelectorAll("webview").forEach(d => {
            d.style.pointerEvents = "none";
          }), c.document.addEventListener("mousemove", r), c.document.addEventListener("mouseup", s);
        },
        r = l => {
          if (!this.isResizingDevtools || !this.webviewContainerElement || !this.devtoolsContainerElement) return;
          const c = this.webviewContainerElement.getBoundingClientRect(),
            u = e - l.clientX;
          let d = n + u;
          d = Math.max(Qay, d), d = Math.min(c.width - wXx, d), this.devtoolsWidth = d, this.devtoolsContainerElement.style.flex = `0 0 ${d}px`, this.devtoolsContainerElement.style.width = `${d}px`, this.publishDevtoolsDockWidth(!0);
        },
        s = () => {
          this.isResizingDevtools = !1, t.style.background = "var(--vscode-panel-border)";
          const l = Qr(t);
          l.document.querySelectorAll("webview").forEach(u => {
            u.style.pointerEvents = "";
          }), l.document.removeEventListener("mousemove", r), l.document.removeEventListener("mouseup", s), this.storageService.store(Yay, this.devtoolsWidth, 0, 0);
        },
        o = () => {
          t.style.background = "var(--vscode-focusBorder)";
        },
        a = () => {
          this.isResizingDevtools || (t.style.background = "var(--vscode-panel-border)");
        };
      t.addEventListener("mousedown", i), t.addEventListener("mouseenter", o), t.addEventListener("mouseleave", a), this.eventListeners.add({
        dispose: () => {
          t.removeEventListener("mousedown", i), t.removeEventListener("mouseenter", o), t.removeEventListener("mouseleave", a);
          const l = Qr(t);
          l.document.removeEventListener("mousemove", r), l.document.removeEventListener("mouseup", s);
        }
      });
    }
    cleanupEventListeners() {
      this.eventListeners.clear(), this.guestPressShield.clear();
    }
    isPointerOver() {
      return this.pointerOver;
    }
    setPointerOver(t) {
      this.pointerOver !== t && (this.pointerOver = t, this._onDidChangePointerOver.fire(t));
    }
    shieldHostDuringGuestPress() {
      const t = this.currentWindow,
        e = this.webviewContainerElement;
      if (!t || !e || this.isOffscreenHost) return;
      const {
          left: n,
          top: i,
          right: r,
          bottom: s
        } = e.getBoundingClientRect(),
        o = t.document.createElement("div");
      o.style.cssText = `position: fixed; inset: 0; z-index: 2147483647; clip-path: polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${n}px ${i}px, ${r}px ${i}px, ${r}px ${s}px, ${n}px ${s}px, ${n}px ${i}px);`, t.document.body.appendChild(o);
      const a = new Pt();
      a.add(On(() => o.remove()));
      const l = () => this.guestPressShield.clear();
      a.add(si(t, "pointermove", l, !0)), a.add(si(t, "pointerdown", l, !0)), a.add(si(t, "dragenter", l, !0)), this.guestPressShield.value = a;
    }
    setupPositionSync() {
      if (this.cleanupPositionSync(), !this.containerElement || !this.currentWindow) return;
      this.resizeObserver = new ResizeObserver(() => {
        this.syncPosition();
      }), this.resizeObserver.observe(this.containerElement), this.positionSyncDisposables.add(this.layoutService.onDidLayoutMainContainer(() => this.syncPosition())), this.positionSyncDisposables.add(this.layoutService.onDidLayoutContainer(() => this.syncPosition()));
      try {
        const n = this.editorGroupsService.getPart(this.containerElement);
        this.positionSyncDisposables.add(sn.any(n.onDidLayout, n.onDidScroll, n.onDidAddGroup, n.onDidRemoveGroup, n.onDidMoveGroup)(() => this.syncPosition()));
      } catch {}
      const t = this.currentWindow,
        e = () => this.syncPosition();
      t.addEventListener("resize", e), this.positionSyncDisposables.add({
        dispose: () => t.removeEventListener("resize", e)
      }), this.cover.track(this.positionSyncDisposables), this.thumbnailContainer && this.startThumbnailSyncLoop();
    }
    cleanupPositionSync() {
      this.resizeObserver && (this.resizeObserver.disconnect(), this.resizeObserver = void 0), this.positionSyncRafId !== void 0 && this.currentWindow && (this.currentWindow.cancelAnimationFrame(this.positionSyncRafId), this.positionSyncRafId = void 0), this.positionSyncDisposables.clear(), this.cover.reset();
    }
    startThumbnailSyncLoop() {
      if (!this.currentWindow || !this.thumbnailContainer || !this.isPaneVisible || !this.isVisible || this.positionSyncRafId !== void 0) return;
      const t = this.currentWindow,
        e = () => {
          if (!this.thumbnailContainer || !this.webviewContainerElement) {
            this.positionSyncRafId = void 0;
            return;
          }
          if (!this.isPaneVisible || !this.isVisible) {
            this.positionSyncRafId = void 0;
            return;
          }
          this.syncPosition(), this.positionSyncRafId = t.requestAnimationFrame(e);
        };
      this.positionSyncRafId = t.requestAnimationFrame(e);
    }
    syncPosition() {
      if (!this.webviewContainerElement) return;
      if (this.thumbnailContainer) {
        const e = this.thumbnailContainer.getBoundingClientRect();
        if (e.width === 0 || e.height === 0) {
          this.hideContainer();
          return;
        }
        this.isPaneVisible && !this.isVisible && (this.isVisible = !0, this.startThumbnailSyncLoop()), this.webviewContainerElement.style.left = `${e.left}px`, this.webviewContainerElement.style.top = `${e.top}px`, this.webviewContainerElement.style.width = `${this.thumbnailInternalSize.width}px`, this.webviewContainerElement.style.height = `${this.thumbnailInternalSize.height}px`, this.webviewContainerElement.style.transform = `scale(${this.thumbnailScale})`, this.webviewContainerElement.style.transformOrigin = "top left", this.webviewContainerElement.style.zIndex = "10", this.isPaneVisible && this.isVisible && this.showContainer();
        return;
      }
      if (!this.containerElement || this.cover.sync()) return;
      const t = this.containerElement.getBoundingClientRect();
      if (t.width === 0 || t.height === 0) {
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
        hostRect: t
      }), this.webviewContainerElement.style.left = `${t.left}px`, this.webviewContainerElement.style.top = `${t.top}px`, this.webviewContainerElement.style.width = `${t.width}px`, this.webviewContainerElement.style.height = `${t.height}px`, this.webviewContainerElement.style.transform = "", this.webviewContainerElement.style.transformOrigin = "", this.syncDeviceFrameLayout(t), this.isPaneVisible && this.isVisible && this.showContainer();
    }
    getSnapshotLayers() {
      const t = this.webviewElement,
        e = this.tryGetWebContentsId();
      if (!t || e === void 0) return;
      const n = [{
          element: t,
          webContentsId: e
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
    syncDeviceFrameLayout(t) {
      const e = this.webviewElement;
      if (!e) return;
      const n = this.deviceFrameElement;
      if (!n || !n.isConnected || n.ownerDocument !== this.currentWindow?.document) {
        if (e.getAttribute(aGn) === "out") return;
        this.isWebviewPinnedToFrame && (this.isWebviewPinnedToFrame = !1, e.style.position = "", e.style.left = "", e.style.top = "", e.style.width = "100%", e.style.height = "100%", e.style.flex = "1"), this.deviceFrameBox.set(void 0, void 0);
        return;
      }
      const i = n.getBoundingClientRect(),
        r = {
          left: i.left - t.left,
          top: i.top - t.top,
          width: i.width,
          height: i.height
        },
        s = e.getAttribute(aGn) === "out",
        o = this.isDeviceFrameZoomInPending && (!this.isWebviewPinnedToFrame || s);
      this.isDeviceFrameZoomInPending = !1, this.isWebviewPinnedToFrame = !0, e.style.position = "absolute", e.style.left = `${r.left}px`, e.style.top = `${r.top}px`, e.style.width = `${r.width}px`, e.style.height = `${r.height}px`, e.style.flex = "none", this.deviceFrameBox.set(r, void 0), o && this.zoomDeviceFrame(e, r, "in");
    }
    zoomDeviceFrame(t, e, n) {
      const i = this.browserContainerElement,
        r = i && PYx(e, {
          width: i.clientWidth,
          height: i.clientHeight
        });
      if (!r || this.accessibilityService.isMotionReduced()) return;
      t.style.setProperty("--device-frame-scale", String(r.scale)), t.style.setProperty("--device-frame-origin", `${r.originX}px ${r.originY}px`), t.style.setProperty("--device-frame-zoom-duration", `${Xfu}ms`), n === "in" && t.getAttribute(aGn) !== "out" && (t.setAttribute(aGn, "start"), Qr(t).getComputedStyle(t).transform), t.setAttribute(aGn, n), n === "out" && this.queueDeviceEmulationTask(() => pd(Xfu));
      const s = $l(() => this.deviceEmulationSync.then(() => {
        this.deviceFrameZoomEnd.value === s && (t.removeAttribute(aGn), this.syncPosition());
      }), Xfu);
      this.deviceFrameZoomEnd.value = s;
    }
    setDeviceFrame(t) {
      this.deviceFrameElement = t, this.applyDeviceFrameInteractivity(), this.syncPosition();
    }
    clearDeviceFrame(t) {
      this.deviceFrameElement === t && (this.deviceFrameElement = void 0, this.applyDeviceFrameInteractivity(), this.syncPosition());
    }
    applyDeviceFrameInteractivity() {
      this.webviewContainerElement?.toggleAttribute(EXx, this.deviceFrameElement !== void 0), this.updateContainerInteractivity();
    }
    publishDevtoolsDockWidth(t) {
      this.devtoolsDockWidth.set(t ? this.devtoolsWidth + Xay : 0, void 0);
    }
    async detachFromContainer(t) {
      t !== void 0 && this.containerElement !== t || (this.cleanupPositionSync(), this.containerElement = void 0, this.updateVisibility());
    }
    updateVisibility() {
      if (!this.webviewContainerElement) return;
      const t = this.isPaneVisible && this.cover.mode !== "hidden" && this.containerElement !== void 0 && this.containerElement.isConnected;
      this.isVisible = t, t ? (this.syncPosition(), this.startThumbnailSyncLoop(), this.reconcileUrlFromWebview()) : (this.hideContainer(), this.blur(), this.positionSyncRafId !== void 0 && this.currentWindow && (this.currentWindow.cancelAnimationFrame(this.positionSyncRafId), this.positionSyncRafId = void 0));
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
      }, FXx));
    }
    flushConsoleLogs() {
      if (this.consoleFlushHandle !== void 0 && (clearTimeout(this.consoleFlushHandle), this.consoleFlushHandle = void 0), this.pendingConsoleLogs.length === 0) return;
      const t = this.pendingConsoleLogs;
      this.pendingConsoleLogs = [], this.pendingConsoleBytes = 0;
      const {
        logs: e,
        capEngaged: n
      } = LYx(this.consoleLogs, t);
      this.consoleLogs = e, n && !this.hasWarnedConsoleLogCap && (this.hasWarnedConsoleLogCap = !0, this.logService.warn("[WebviewBrowserManager] Console-log retention cap engaged; older or duplicate entries will be elided."));
    }
    resetConsoleLogs() {
      this.consoleLogs = [], this.pendingConsoleLogs = [], this.pendingConsoleBytes = 0, this.consoleFlushHandle !== void 0 && (clearTimeout(this.consoleFlushHandle), this.consoleFlushHandle = void 0);
    }
    updateTabState(t) {
      const e = this.tabState.get();
      e && this.tabState.set({
        ...e,
        ...t
      }, void 0), "pageTitle" in t && this.syncWebviewAccessibleName(t.pageTitle);
    }
    syncWebviewAccessibleName(t) {
      const e = this.webviewElement;
      if (!e) return;
      const n = t?.trim();
      e.title = n || "Web page";
    }
    reconcileUrlFromWebview() {
      const t = this.webviewElement;
      if (!t || !this.isWebviewReady) return;
      const e = this.tabState.get();
      if (!e) return;
      let n;
      try {
        n = t.getURL();
      } catch {
        return;
      }
      Pro(e.url, n) && this.updateTabState({
        url: n
      });
    }
    reconcileUrlFromWebviewAsync() {
      if (!this.webviewElement || !this.isWebviewReady) return;
      const e = this.tabState.get();
      !e || !oGn(e.url) || this.probeLiveWebviewUrl().then(n => {
        if (n === void 0) return;
        const i = this.tabState.get();
        i && Pro(i.url, n) && this.updateTabState({
          url: n
        });
      }).catch(() => {});
    }
    async probeLiveWebviewUrl() {
      const t = this.webviewElement;
      if (!t || !this.isWebviewReady || !Cm) return;
      const e = this.tryGetWebContentsId();
      if (e !== void 0) try {
        const n = await Cm.invoke("vscode:webviewGetURL", e);
        return typeof n != "string" || this.webviewElement !== t || !this.isWebviewReady ? void 0 : n;
      } catch {
        return;
      }
    }
    collectLoadSettledTabStateUpdates(t) {
      let e;
      try {
        e = this.webviewElement?.getURL();
      } catch {
        e = void 0;
      }
      return {
        ...t,
        ...OYx({
          queuedPendingNavigationUrl: this.pendingNavigationUrl,
          cachedUrl: this.tabState.get()?.url,
          liveWebviewUrl: e
        })
      };
    }
    updateFindState(t) {
      const n = {
        ...this.findState.get(),
        ...t
      };
      return this.findState.set(n, void 0), n;
    }
    clearPendingFindQuery() {
      this.pendingFindQueryTimeoutHandle !== void 0 && (clearTimeout(this.pendingFindQueryTimeoutHandle), this.pendingFindQueryTimeoutHandle = void 0);
    }
    stopNativeFind(t) {
      this.clearPendingFindQuery(), this.clearPendingFindRestoreState(), this.activeFindRequestId = void 0, this.webviewElement?.stopFindInPage(t);
    }
    injectFindHighlightCss() {
      const t = this.webviewElement;
      if (!t) return;
      const e = Qr(t).getComputedStyle(t),
        n = e.getPropertyValue("--cursor-bg-search-match").trim(),
        i = e.getPropertyValue("--cursor-bg-search-match-current").trim();
      if (!n || !i) return;
      const r = `::search-text { background-color: ${n}; } ::search-text:current { background-color: ${i}; }`;
      t.insertCSS(r).then(s => {
        const o = this.findHighlightCss;
        this.findHighlightCss = {
          webview: t,
          key: s
        }, o?.webview === t && t.removeInsertedCSS(o.key).catch(() => {});
      }, () => {});
    }
    clearPendingFindRestoreState() {
      this.pendingFindRestoreTargetOrdinal = void 0, this.pendingFindRestoreStepBudget = void 0, this.pendingFindRestoreLastOrdinal = void 0, this.pendingFindRestoreStallCount = 0;
    }
    runFind(t, e) {
      t && (e.findNext && this.injectFindHighlightCss(), this.updateFindState({
        isSearching: !0
      }), this.activeFindRequestId = this.webviewElement?.findInPage(t, {
        forward: e.forward,
        findNext: e.findNext,
        matchCase: !1
      }));
    }
    startFindSession(t, e) {
      const n = this.webviewElement;
      n && (this.focusGuestOnce(), n.stopFindInPage("clearSelection"), this.runFind(t, {
        forward: e,
        findNext: !0
      }));
    }
    focusGuestOnce() {
      const t = this.webviewElement;
      if (!t || this.guestHasBeenFocused) return;
      const e = Y0();
      t.focus(), Vc(e) && e.focus(), this.guestHasBeenFocused = !0;
    }
    stepFind(t) {
      const {
        query: e,
        matches: n,
        activeMatchOrdinal: i,
        isSearching: r
      } = this.findState.get();
      if (!e) return;
      if (this.clearPendingFindQuery(), this.clearPendingFindRestoreState(), i === 0 || (t ? i >= n : i <= 1)) {
        this.startFindSession(e, t);
        return;
      }
      r || this.runFind(e, {
        forward: t,
        findNext: !1
      });
    }
    handleFoundInPage(t) {
      if (t.requestId !== void 0 && this.activeFindRequestId !== t.requestId) return;
      const e = this.findState.get();
      if (!e.visible && this.pendingFindRestoreTargetOrdinal === void 0) return;
      const n = Math.max(0, t.matches),
        i = n > 0 ? Math.max(1, t.activeMatchOrdinal) : 0;
      if (this.updateFindState({
        matches: n,
        activeMatchOrdinal: i,
        isSearching: !t.finalUpdate
      }), !t.finalUpdate || this.pendingFindRestoreTargetOrdinal === void 0 || !e.query) return;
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
      this.pendingFindRestoreStepBudget -= 1, this.runFind(e.query, {
        forward: !0,
        findNext: !1
      });
    }
    clearTabState() {
      this.resetConsoleLogs(), this.tabState.set(this.createDefaultTabState(), void 0), this.findState.set({
        ...Lro
      }, void 0), this.syncWebviewAccessibleName(void 0);
    }
    restoreFindState(t) {
      const e = this.findState.get();
      if (e.query.length > 0 || e.matches > 0 || e.visible) return;
      const i = !!t.query && t.visible;
      this.updateFindState({
        query: t.query,
        visible: t.visible,
        activeMatchOrdinal: t.activeMatchOrdinal,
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
    setPaneVisible(t) {
      const e = this.isPaneVisible;
      this.isPaneVisible = t, t || this.cover.onPaneHidden(), this.updateVisibility(), e !== t && this._onDidChangePaneVisibility.fire(t);
    }
    showContainer() {
      this.webviewContainerElement && (this.webviewContainerElement.style.opacity = "1", this.cover.onContainerShown(), this.updateContainerInteractivity(), this.applyGuestRenderingVisibility());
    }
    hideContainer() {
      this.webviewContainerElement && (this.webviewContainerElement.style.opacity = "0", this.updateContainerInteractivity(), this.applyGuestRenderingVisibility());
    }
    applyGuestRenderingVisibility() {
      this.webviewContainerElement && (this.webviewContainerElement.style.visibility = FYx(this.getGuestRenderingInputs()));
    }
    getGuestRenderingInputs() {
      return {
        throttlingEnabled: !this.experimentService.checkFeatureGate(tly, {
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
    keepRenderingAlive(t) {
      if (this.isManagerDisposed) return;
      BYx({
        now: Date.now(),
        leaseActive: this.isRenderLeaseActive(),
        leaseUntil: this.renderLeaseUntil,
        leaseMs: t
      }) && this.armRenderLease(t);
    }
    armRenderLease(t) {
      this.isManagerDisposed || (this.renderLeaseUntil = Date.now() + t, this.renderLease.value = $l(() => {
        this.renderLease.clear(), this.renderLeaseUntil = 0, this.applyGuestRenderingVisibility();
      }, t), this.applyGuestRenderingVisibility());
    }
    keepRenderingAliveAfterOffscreenLoad() {
      this.isOffscreenHost && this.armRenderLease(UYx({
        now: Date.now(),
        toolLeaseUntil: this.toolAccessLeaseUntil,
        postLoadLeaseMs: Jay
      }));
    }
    async wakeForToolAccess() {
      if (this.isManagerDisposed) return;
      const t = Lay(this.getGuestRenderingInputs());
      if (this.toolAccessLeaseUntil = Date.now() + ely, this.keepRenderingAlive(ely), t || !this.webviewElement || !this.isWebviewReady) return;
      const e = this.webviewElement.executeJavaScript("new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))").catch(() => {});
      await Xd(e, RXx);
    }
    updateContainerInteractivity() {
      if (!this.webviewContainerElement) return;
      const t = this.webviewContainerElement.style.opacity !== "0" && !this.isInAppDragActive,
        e = this.deviceFrameElement !== void 0;
      this.webviewContainerElement.style.pointerEvents = t && !e && !this.cover.hidesPage ? "auto" : "none", this.webviewContainerElement.inert = !t;
    }
    setContainerZIndex(t) {
      this.webviewContainerElement && (this.webviewContainerElement.style.zIndex = String(t));
    }
    forceContainerVisible() {
      this.isOffscreenHost = !0, this.showContainer();
      const t = this.isWebviewReady && this.tabState.get()?.isLoading !== !0;
      this.keepRenderingAlive(t ? Jay : Qfu);
    }
    setThumbnailContainer(t, e = .125) {
      this.positionSyncRafId !== void 0 && this.currentWindow && (this.currentWindow.cancelAnimationFrame(this.positionSyncRafId), this.positionSyncRafId = void 0), t ? (this.thumbnailContainer = t, this.thumbnailScale = e, this.startThumbnailSyncLoop()) : (this.thumbnailContainer = void 0, this.thumbnailScale = 1, this.webviewContainerElement && (this.webviewContainerElement.style.zIndex = "")), this.syncPosition();
    }
    navigate(t) {
      this.webviewElement && (this.isOffscreenHost && this.keepRenderingAlive(Qfu), this.pendingNavigationUrl = t, this.updateTabState({
        pendingUrl: t
      }), this.tryApplyPendingNavigation("navigate"));
    }
    tryApplyPendingNavigation(t) {
      if (!this.webviewElement || this.isApplyingPendingNavigation) return;
      const e = this.pendingNavigationUrl;
      if (!e || !this.isWebviewReady && t === "navigate") return;
      const n = t === "timeout";
      if (this.webviewElement.isLoading()) {
        if (t !== "navigate" && !n) return;
        n && this.logService.warn("[WebviewBrowserManager] Navigation timed out while loading, forcing pending navigation");
        try {
          this.webviewElement.stop();
        } catch {}
        if (!n) return;
      }
      this.isApplyingPendingNavigation = !0;
      try {
        this.isOffscreenHost && this.keepRenderingAlive(Qfu), this.webviewElement.src = e, this.pendingNavigationUrl = void 0, this.pushedDeviceEmulation?.reloadPending && (this.pushedDeviceEmulation = {
          ...this.pushedDeviceEmulation,
          reloadPending: !1
        }), this.updateTabState({
          isLoading: !0,
          loadError: void 0,
          loadErrorDetails: void 0,
          loadErrorKind: void 0,
          certificateError: void 0
        }), this.startCertErrorPolling(e);
      } catch (i) {
        const r = i instanceof Error ? i.message : String(i);
        if (r.includes("ERR_ABORTED") || r.includes("(-3)")) {
          this.pendingNavigationUrl = e;
          return;
        }
        if (t !== "navigate") {
          this.logService.error("[WebviewBrowserManager] Pending navigation failed outside direct navigate trigger:", i);
          return;
        }
        throw i;
      } finally {
        this.isApplyingPendingNavigation = !1;
      }
    }
    startCertErrorPolling(t) {
      if (this.stopCertErrorPolling(), !t.startsWith("https://")) return;
      let e;
      try {
        e = new URL(t).hostname;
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
          const o = await this.getCertificateError(e);
          o && (this.updateTabState({
            url: t,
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
    async navigateHistory(t) {
      if (!this.webviewElement || !this.isWebviewReady) return !1;
      try {
        const e = this.webviewElement.getWebContentsId();
        return (await Cm.invoke("vscode:webviewNavigateHistory", e, t)) === !0;
      } catch {
        return !1;
      }
    }
    reload() {
      if (!(!this.webviewElement || !this.isWebviewReady)) try {
        this.webviewElement.reload();
      } catch (t) {
        this.logService.debug("[WebviewBrowserManager] reload failed:", t);
      }
    }
    reloadIgnoringCache() {
      if (!(!this.webviewElement || !this.isWebviewReady)) try {
        this.webviewElement.reloadIgnoringCache();
      } catch (t) {
        this.logService.debug("[WebviewBrowserManager] reloadIgnoringCache failed:", t);
      }
    }