var chw = "webviewId",
  wan = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      super(), this.webviewThemeDataProvider = t, this._environmentService = s, this._fileService = o, this._logService = a, this._remoteAuthorityResolverService = c, this._tunnelService = l, this._accessibilityService = h, this.id = zn(), this._windowId = void 0, this._expectedServiceWorkerVersion = 6, this._state = new TDr.Initializing([]), this._resourceLoadingCts = this._register(new So()), this._activeStreamControllers = new Set(), this._focusDelayer = this._register(new qO(50)), this._onDidHtmlChange = this._register(new be()), this.onDidHtmlChange = this._onDidHtmlChange.event, this._messageHandlers = new Map(), this.checkImeCompletionState = !0, this._disposed = !1, this._onMissingCsp = this._register(new be()), this.onMissingCsp = this._onMissingCsp.event, this._onDidClickLink = this._register(new be()), this.onDidClickLink = this._onDidClickLink.event, this._onDidReload = this._register(new be()), this.onDidReload = this._onDidReload.event, this._onMessage = this._register(new be()), this.onMessage = this._onMessage.event, this._onDidScroll = this._register(new be()), this.onDidScroll = this._onDidScroll.event, this._onDidWheel = this._register(new be()), this.onDidWheel = this._onDidWheel.event, this._onDidUpdateState = this._register(new be()), this.onDidUpdateState = this._onDidUpdateState.event, this._onDidFocus = this._register(new be()), this.onDidFocus = this._onDidFocus.event, this._onDidBlur = this._register(new be()), this.onDidBlur = this._onDidBlur.event, this._onFatalError = this._register(new be()), this.onFatalError = this._onFatalError.event, this._onDidDispose = this._register(new be()), this.onDidDispose = this._onDidDispose.event, this._hasAlertedAboutMissingCsp = !1, this._hasFindResult = this._register(new be()), this.hasFindResult = this._hasFindResult.event, this._onDidStopFind = this._register(new be()), this.onDidStopFind = this._onDidStopFind.event, this.providedViewType = e.providedViewType, this.origin = e.origin ?? this.id, this._options = e.options, this.extension = e.extension, this._content = {
        html: "",
        title: e.title,
        options: e.contentOptions,
        state: void 0
      }, this._portMappingManager = this._register(new thw(() => this.extension?.location, () => this._content.options.portMapping || [], this._tunnelService)), this._element = this._createElement(e.options, e.contentOptions), this._register(this.on("no-csp-found", () => {
        this.handleNoCspFound();
      })), this._register(this.on("did-click-link", ({
        uri: p
      }) => {
        this.isActiveElement() && this._onDidClickLink.fire(p);
      })), this._register(this.on("onmessage", ({
        message: p,
        transfer: g
      }) => {
        this._onMessage.fire({
          message: p,
          transfer: g
        });
      })), this._register(this.on("did-scroll", ({
        scrollYPercentage: p
      }) => {
        this._onDidScroll.fire({
          scrollYPercentage: p
        });
      })), this._register(this.on("do-reload", () => {
        this.reload();
      })), this._register(this.on("do-update-state", p => {
        this.state = p, this._onDidUpdateState.fire(p);
      })), this._register(this.on("did-focus", () => {
        this.handleFocusChange(!0);
      })), this._register(this.on("did-blur", () => {
        this.handleFocusChange(!1);
      })), this._register(this.on("did-scroll-wheel", p => {
        this._onDidWheel.fire(p);
      })), this._register(this.on("did-find", ({
        didFind: p
      }) => {
        this._hasFindResult.fire(p);
      })), this._register(this.on("fatal-error", p => {
        r.error(k(11598, null, p.message)), this._onFatalError.fire({
          message: p.message
        });
      })), this._register(this.on("did-keydown", p => {
        this.handleKeyEvent("keydown", p);
      })), this._register(this.on("did-keyup", p => {
        this.handleKeyEvent("keyup", p);
      })), this._register(this.on("did-context-menu", p => {
        if (!this.element || !this._contextKeyService) return;
        const g = this.element.getBoundingClientRect(),
          f = this._contextKeyService.createOverlay([...Object.entries(p.context), [chw, this.providedViewType]]);
        i.showContextMenu({
          menuId: Le.WebviewContext,
          menuActionOptions: {
            shouldForwardArgs: !0
          },
          contextKeyService: f,
          getActionsContext: () => ({
            ...p.context,
            webview: this.providedViewType
          }),
          getAnchor: () => ({
            x: g.x + p.clientX,
            y: g.y + p.clientY
          })
        }), this._send("set-context-menu-visible", {
          visible: !0
        });
      })), this._register(this.on("load-resource", async p => {
        try {
          const g = yJS(p.authority),
            f = Ae.from({
              scheme: p.scheme,
              authority: g,
              path: decodeURIComponent(p.path),
              query: p.query ? decodeURIComponent(p.query) : p.query
            });
          this.loadResource(p.id, f, {
            ifNoneMatch: p.ifNoneMatch,
            range: p.range
          }, this._resourceLoadingCts.token);
        } catch {
          this._send("did-load-resource", {
            id: p.id,
            status: 404,
            path: p.path
          });
        }
      })), this._register(this.on("load-localhost", p => {
        this.localLocalhost(p.id, p.origin);
      })), this._register(It.runAndSubscribe(t.onThemeDataChanged, () => this.style())), this._register(h.onDidChangeReducedMotion(() => this.style())), this._register(h.onDidChangeScreenReaderOptimized(() => this.style())), this._register(i.onDidHideContextMenu(() => this._send("set-context-menu-visible", {
        visible: !1
      }))), this._confirmBeforeClose = n.getValue("window.confirmBeforeClose"), this._register(n.onDidChangeConfiguration(p => {
        p.affectsConfiguration("window.confirmBeforeClose") && (this._confirmBeforeClose = n.getValue("window.confirmBeforeClose"), this._send("set-confirm-before-close", this._confirmBeforeClose));
      })), this._register(this.on("drag-start", () => {
        this._startBlockingIframeDragEvents();
      })), this._register(this.on("drag", p => {
        this.handleDragEvent("drag", p);
      })), e.options.enableFindWidget && (this._webviewFindWidget = this._register(u.createInstance(y6a, this)));
    }
    get window() {
      return typeof this._windowId == "number" ? dee(this._windowId)?.window : void 0;
    }
    get platform() {
      return "browser";
    }
    get element() {
      return this._element;
    }
    get isFocused() {
      return !(!this._focused || !this.window || this.window.document.activeElement && this.window.document.activeElement !== this.element);
    }
    dispose() {
      if (this._disposed = !0, this.element?.remove(), this._element = void 0, this._messagePort = void 0, this._state.type === 0) {
        for (const e of this._state.pendingMessages) e.resolve(!1);
        this._state.pendingMessages = [];
      }
      this._onDidDispose.fire();
      for (const e of this._activeStreamControllers) try {
        e.close();
      } catch {}
      this._activeStreamControllers.clear(), this._resourceLoadingCts.dispose(!0), super.dispose();
    }
    setContextKeyService(e) {
      this._contextKeyService = e;
    }
    postMessage(e, t) {
      return this._send("message", {
        message: e,
        transfer: t
      });
    }
    async _send(e, t, n = []) {
      if (this._state.type === 0) {
        const {
          promise: i,
          resolve: r
        } = Gfe();
        return this._state.pendingMessages.push({
          channel: e,
          data: t,
          transferable: n,
          resolve: r
        }), i;
      } else return this.doPostMessage(e, t, n);
    }
    _createElement(e, t) {
      const n = document.createElement("iframe");
      n.name = this.id, n.className = `webview ${e.customClasses || ""}`, n.sandbox.add("allow-scripts", "allow-same-origin", "allow-forms", "allow-pointer-lock", "allow-downloads");
      const i = ["cross-origin-isolated", "autoplay"];
      return w5 || i.push("clipboard-read", "clipboard-write"), n.setAttribute("allow", i.join("; ")), n.style.border = "none", n.style.width = "100%", n.style.height = "100%", n.focus = () => {
        this._doFocus();
      }, n;
    }
    _initElement(e, t, n, i) {
      const r = {
        id: this.id,
        origin: this.origin,
        swVersion: String(this._expectedServiceWorkerVersion),
        extensionId: t?.id.value ?? "",
        platform: this.platform,
        "vscode-resource-base-authority": KTm,
        parentOrigin: i.origin
      };
      this._options.disableServiceWorker && (r.disableServiceWorker = "true"), this._environmentService.remoteAuthority && (r.remoteAuthority = this._environmentService.remoteAuthority), n.purpose && (r.purpose = n.purpose), Qvn.addSearchParam(r, !0, !0);
      const s = new URLSearchParams(r).toString(),
        o = w5 ? "index-no-csp.html" : "index.html";
      this.element.setAttribute("src", `${this.webviewContentEndpoint(e)}/${o}?${s}`);
    }
    mountTo(e, t) {
      if (this.element) {
        this._windowId = t.vscodeWindowId, this._encodedWebviewOriginPromise = $Uc(t.origin, this.origin).then(n => this._encodedWebviewOrigin = n), this._encodedWebviewOriginPromise.then(n => {
          this._disposed || this._initElement(n, this.extension, this._options, t);
        }), this._registerMessageHandler(t), this._webviewFindWidget && e.appendChild(this._webviewFindWidget.getDomNode());
        for (const n of [On.MOUSE_DOWN, On.MOUSE_MOVE, On.DROP]) this._register(Yt(e, n, () => {
          this._stopBlockingIframeDragEvents();
        }));
        for (const n of [e, t]) this._register(Yt(n, On.DRAG_END, () => {
          this._stopBlockingIframeDragEvents();
        }));
        e.id = this.id, e.appendChild(this.element);
      }
    }
    _registerMessageHandler(e) {
      const t = this._register(Yt(e, "message", n => {
        if (!(!this._encodedWebviewOrigin || n?.data?.target !== this.id)) {
          if (n.origin !== this._webviewContentOrigin(this._encodedWebviewOrigin)) {
            console.log(`Skipped renderer receiving message due to mismatched origins: ${n.origin} ${this._webviewContentOrigin}`);
            return;
          }
          if (n.data.channel === "webview-ready") {
            if (this._messagePort) return;
            this._logService.debug(`Webview(${this.id}): webview ready`), this._messagePort = n.ports[0], this._messagePort.onmessage = i => {
              const r = this._messageHandlers.get(i.data.channel);
              if (!r) {
                console.log(`No handlers found for '${i.data.channel}'`);
                return;
              }
              r?.forEach(s => s(i.data.data, i));
            }, this.element?.classList.add("ready"), this._state.type === 0 && this._state.pendingMessages.forEach(({
              channel: i,
              data: r,
              resolve: s
            }) => s(this.doPostMessage(i, r))), this._state = TDr.Ready, t.dispose();
          }
        }
      }));
    }
    _startBlockingIframeDragEvents() {
      this.element && (this.element.style.pointerEvents = "none");
    }
    _stopBlockingIframeDragEvents() {
      this.element && (this.element.style.pointerEvents = "auto");
    }
    webviewContentEndpoint(e) {
      const t = this._environmentService.webviewExternalEndpoint;
      if (!t) throw new Error("'webviewExternalEndpoint' has not been configured. Webviews will not work!");
      const n = t.replace("{{uuid}}", e);
      return n[n.length - 1] === "/" ? n.slice(0, n.length - 1) : n;
    }
    _webviewContentOrigin(e) {
      const t = Ae.parse(this.webviewContentEndpoint(e));
      return t.scheme + "://" + t.authority.toLowerCase();
    }
    doPostMessage(e, t, n = []) {
      return this.element && this._messagePort ? (this._messagePort.postMessage({
        channel: e,
        args: t
      }, n), !0) : !1;
    }
    on(e, t) {
      let n = this._messageHandlers.get(e);
      return n || (n = new Set(), this._messageHandlers.set(e, n)), n.add(t), en(() => {
        this._messageHandlers.get(e)?.delete(t);
      });
    }
    handleNoCspFound() {
      this._hasAlertedAboutMissingCsp || (this._hasAlertedAboutMissingCsp = !0, this.extension?.id && this._environmentService.isExtensionDevelopment && this._onMissingCsp.fire(this.extension.id));
    }
    reload() {
      this.doUpdateContent(this._content);
      const e = this._register(this.on("did-load", () => {
        this._onDidReload.fire(), e.dispose();
      }));
    }
    setHtml(e) {
      this.doUpdateContent({
        ...this._content,
        html: e
      }), this._onDidHtmlChange.fire(e);
    }
    setTitle(e) {
      this._content = {
        ...this._content,
        title: e
      }, this._send("set-title", e);
    }
    set contentOptions(e) {
      if (this._logService.debug(`Webview(${this.id}): will update content options`), _5b(e, this._content.options)) {
        this._logService.debug(`Webview(${this.id}): skipping content options update`);
        return;
      }
      this.doUpdateContent({
        ...this._content,
        options: e
      });
    }
    set localResourcesRoot(e) {
      this._content = {
        ...this._content,
        options: {
          ...this._content.options,
          localResourceRoots: e
        }
      };
    }
    set state(e) {
      this._content = {
        ...this._content,
        state: e
      };
    }
    set initialScrollProgress(e) {
      this._send("initial-scroll-position", e);
    }
    doUpdateContent(e) {
      this._logService.debug(`Webview(${this.id}): will update content`), this._content = e;
      const t = !!this._content.options.allowScripts;
      this._send("content", {
        contents: this._content.html,
        title: this._content.title,
        options: {
          allowMultipleAPIAcquire: !!this._content.options.allowMultipleAPIAcquire,
          allowScripts: t,
          allowForms: this._content.options.allowForms ?? t
        },
        state: this._content.state,
        cspSource: AYn,
        confirmBeforeClose: this._confirmBeforeClose
      });
    }
    style() {
      let {
        styles: e,
        activeTheme: t,
        themeLabel: n,
        themeId: i
      } = this.webviewThemeDataProvider.getWebviewThemeData();
      this._options.transformCssVariables && (e = this._options.transformCssVariables(e));
      const r = this._accessibilityService.isMotionReduced(),
        s = this._accessibilityService.isScreenReaderOptimized();
      this._send("styles", {
        styles: e,
        activeTheme: t,
        themeId: i,
        themeLabel: n,
        reduceMotion: r,
        screenReader: s
      });
    }
    handleFocusChange(e) {
      this._focused = e, e ? this._onDidFocus.fire() : this._onDidBlur.fire();
    }
    shouldForwardKeyEvent(e) {
      return e.isTrusted || !!this._content.options.forwardUntrustedKeypressEvents;
    }
    isActiveElement() {
      return !!this.element && this.window?.document.activeElement === this.element;
    }
    handleKeyEvent(e, t) {
      if (!this.shouldForwardKeyEvent(t) || !this.isActiveElement()) return;
      const n = new KeyboardEvent(e, t);
      Object.defineProperty(n, "target", {
        get: () => this.element
      }), this.window?.dispatchEvent(n);
    }
    handleDragEvent(e, t) {
      const n = new DragEvent(e, t);
      Object.defineProperty(n, "target", {
        get: () => this.element
      }), this.window?.dispatchEvent(n);
    }
    windowDidDragStart() {
      this._startBlockingIframeDragEvents();
    }
    windowDidDragEnd() {
      this._stopBlockingIframeDragEvents();
    }
    selectAll() {
      this.execCommand("selectAll");
    }
    copy() {
      this.execCommand("copy");
    }
    paste() {
      this.execCommand("paste");
    }
    cut() {
      this.execCommand("cut");
    }
    undo() {
      this.execCommand("undo");
    }
    redo() {
      this.execCommand("redo");
    }
    execCommand(e) {
      this.element && this._send("execCommand", e);
    }
    async loadResource(e, t, n, i) {
      if (!this._disposed) {
        try {
          const r = await rhw(t, {
            ifNoneMatch: n.ifNoneMatch,
            roots: this._content.options.localResourceRoots || [],
            range: n.range
          }, this._fileService, this._logService, i);
          if (this._disposed) return;
          switch (r.type) {
            case p3e.Type.Success:
              {
                const s = n.range,
                  o = s?.end !== void 0 ? s.end : r.size - 1,
                  a = Math.min(o, r.size - 1),
                  c = s ? `bytes ${s.start}-${a}/${r.size}` : void 0;
                if (wan._supportsTransferableStreams.value) {
                  const l = this.platform === "electron" ? new So(i) : void 0;
                  let u,
                    h = !1;
                  const p = () => {
                      if (!h && (h = !0, l?.dispose(), u)) {
                        this._activeStreamControllers.delete(u);
                        try {
                          u.close();
                        } catch {}
                      }
                    },
                    g = new ReadableStream({
                      start: f => {
                        u = f, this._activeStreamControllers.add(u), n9e(r.stream, {
                          onData: v => {
                            if (!h) try {
                              u?.enqueue(new Uint8Array(v.buffer));
                            } catch {
                              p();
                            }
                          },
                          onError: v => {
                            if (!h) {
                              h = !0, l?.dispose();
                              const b = u;
                              if (b) {
                                this._activeStreamControllers.delete(b);
                                try {
                                  b.error(v);
                                } catch {}
                              }
                            }
                          },
                          onEnd: () => p()
                        }, l?.token ?? i);
                      },
                      cancel: l ? () => {
                        l.dispose(!0), r.stream.destroy(), p();
                      } : void 0
                    });
                  this._send("did-load-resource", {
                    id: e,
                    status: s ? 206 : 200,
                    path: t.path,
                    mime: r.mimeType,
                    etag: r.etag,
                    mtime: r.mtime,
                    range: c,
                    stream: g
                  }, [g]);
                } else this._send("did-load-resource", {
                  id: e,
                  status: s ? 206 : 200,
                  path: t.path,
                  mime: r.mimeType,
                  etag: r.etag,
                  mtime: r.mtime,
                  range: c
                }), n9e(r.stream, {
                  onData: l => {
                    const u = new Uint8Array(l.buffer);
                    this._send("did-load-resource-chunk", {
                      id: e,
                      data: u
                    }, [u.buffer]);
                  },
                  onError: () => {
                    this._send("did-load-resource-end", {
                      id: e,
                      error: !0
                    });
                  },
                  onEnd: () => {
                    this._send("did-load-resource-end", {
                      id: e
                    });
                  }
                }, i);
                return;
              }
            case p3e.Type.NotModified:
              return this._send("did-load-resource", {
                id: e,
                status: 304,
                path: t.path,
                mime: r.mimeType,
                mtime: r.mtime
              });
            case p3e.Type.AccessDenied:
              return this._send("did-load-resource", {
                id: e,
                status: 401,
                path: t.path
              });
          }
        } catch {}
        return this._send("did-load-resource", {
          id: e,
          status: 404,
          path: t.path
        });
      }
    }
    async localLocalhost(e, t) {
      const n = this._environmentService.remoteAuthority,
        i = n ? await this._remoteAuthorityResolverService.resolveAuthority(n) : void 0,
        r = i ? await this._portMappingManager.getRedirect(i.authority, t) : void 0;
      return this._send("did-load-localhost", {
        id: e,
        origin: t,
        location: r
      });
    }
    focus() {
      this._doFocus(), this.handleFocusChange(!0);
    }
    _doFocus() {
      if (this.element) {
        try {
          this.element.contentWindow?.focus();
        } catch {}
        this._focusDelayer.trigger(async () => {
          !this.isFocused || !this.element || this.window?.document.activeElement && this.window.document.activeElement !== this.element && this.window.document.activeElement?.tagName !== "BODY" || (this.window?.document.body?.focus(), this._send("focus", void 0));
        });
      }
    }
    find(e, t) {
      this.element && this._send("find", {
        value: e,
        previous: t
      });
    }
    updateFind(e) {
      !e || !this.element || this._send("find", {
        value: e
      });
    }
    stopFind(e) {
      this.element && (this._send("find-stop", {
        clearSelection: !e
      }), this._onDidStopFind.fire());
    }
    showFind(e = !0) {
      this._webviewFindWidget?.reveal(void 0, e);
    }
    hideFind(e = !0) {
      this._webviewFindWidget?.hide(e);
    }
    runFindAction(e) {
      this._webviewFindWidget?.find(e);
    }
  };
wan._supportsTransferableStreams = new zf(() => {
  try {
    const e = new ReadableStream(),
      t = new MessageChannel();
    return t.port1.postMessage(e, [e]), t.port1.close(), t.port2.close(), !0;
  } catch {
    return !1;
  }
}), wan = re([C(2, qt), C(3, Jo), C(4, pi), C(5, nr), C(6, Mi), C(7, Gn), C(8, F2), C(9, hL), C(10, wt), C(11, Cm)], wan), I(), Jt(), Ct(), we(), eo(), dn(), ep();
var S6a = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._layoutService = t, this._webviewService = n, this._baseContextKeyService = i, this._isFirstLoad = !0, this._firstLoadPendingMessages = new Set(), this._webview = this._register(new on()), this._webviewEvents = this._register(new We()), this._html = "", this._initialScrollProgress = 0, this._state = void 0, this._owner = void 0, this._windowId = void 0, this._scopedContextKeyService = this._register(new on()), this._shouldShowFindWidgetOnRestore = !1, this._isDisposed = !1, this._onDidDispose = this._register(new be()), this.onDidDispose = this._onDidDispose.event, this._onDidFocus = this._register(new be()), this.onDidFocus = this._onDidFocus.event, this._onDidBlur = this._register(new be()), this.onDidBlur = this._onDidBlur.event, this._onDidClickLink = this._register(new be()), this.onDidClickLink = this._onDidClickLink.event, this._onDidReload = this._register(new be()), this.onDidReload = this._onDidReload.event, this._onDidScroll = this._register(new be()), this.onDidScroll = this._onDidScroll.event, this._onDidUpdateState = this._register(new be()), this.onDidUpdateState = this._onDidUpdateState.event, this._onMessage = this._register(new be()), this.onMessage = this._onMessage.event, this._onMissingCsp = this._register(new be()), this.onMissingCsp = this._onMissingCsp.event, this._onDidWheel = this._register(new be()), this.onDidWheel = this._onDidWheel.event, this._onFatalError = this._register(new be()), this.onFatalError = this._onFatalError.event, this.providedViewType = e.providedViewType, this.origin = e.origin ?? zn(), this._title = e.title, this._extension = e.extension, this._options = e.options, this._contentOptions = e.contentOptions;
  }
  get window() {
    return dee(this._windowId, !0).window;
  }
  get isFocused() {
    return !!this._webview.value?.isFocused;
  }
  dispose() {
    this._isDisposed = !0, this._overlayLayout?.dispose(), this._overlayLayout = void 0;
    for (const e of this._firstLoadPendingMessages) e.resolve(!1);
    this._firstLoadPendingMessages.clear(), this._onDidDispose.fire(), super.dispose();
  }
  get container() {
    if (this._isDisposed) throw new Error("OverlayWebview has been disposed");
    return this.overlayLayout.content;
  }
  get overlayLayout() {
    return this._overlayLayout || (this._overlayLayout = new DTm(), this._overlayLayout.content.style.visibility = "hidden", this._overlayLayout.root.style.zIndex = "34", this._layoutService.getContainer(this.window).appendChild(this._overlayLayout.root)), this._overlayLayout;
  }
  claim(e, t, n) {
    if (this._isDisposed) return;
    const i = this._owner;
    if (this._windowId !== t.vscodeWindowId && (this.release(i), this._webview.clear(), this._webviewEvents.clear(), this._overlayLayout?.dispose(), this._overlayLayout = void 0), this._owner = e, this._windowId = t.vscodeWindowId, this._show(t), this._anchorState && this.overlayLayout.setAnchorElement(this._anchorState.anchorElement, {
      clippingContainer: this._anchorState.clippingContainer
    }), i !== e) {
      const r = n || this._baseContextKeyService;
      this._scopedContextKeyService.clear(), this._scopedContextKeyService.value = r.createScoped(this.container);
      const s = this._findWidgetVisible?.get();
      this._findWidgetVisible?.reset(), this._findWidgetVisible = YFp.bindTo(r), this._findWidgetVisible.set(!!s), this._findWidgetEnabled?.reset(), this._findWidgetEnabled = XFp.bindTo(r), this._findWidgetEnabled.set(!!this.options.enableFindWidget), this._webview.value?.setContextKeyService(this._scopedContextKeyService.value);
    }
  }
  release(e) {
    this._owner === e && (this._scopedContextKeyService.clear(), this._owner = void 0, this._overlayLayout && (this._overlayLayout.content.style.visibility = "hidden"), this._options.retainContextWhenHidden ? (this._shouldShowFindWidgetOnRestore = !!this._findWidgetVisible?.get(), this.hideFind(!1)) : (this._webview.clear(), this._webviewEvents.clear()));
  }
  setAnchorElement(e, t) {
    this._anchorState = {
      anchorElement: e,
      clippingContainer: t
    }, this.overlayLayout.setAnchorElement(e, {
      clippingContainer: t
    });
  }
  _show(e) {
    if (this._isDisposed) throw new Error("OverlayWebview is disposed");
    if (!this._webview.value) {
      const t = this._webviewService.createWebviewElement({
        providedViewType: this.providedViewType,
        origin: this.origin,
        title: this._title,
        options: this._options,
        contentOptions: this._contentOptions,
        extension: this.extension
      });
      this._webview.value = t, t.state = this._state, this._scopedContextKeyService.value && this._webview.value.setContextKeyService(this._scopedContextKeyService.value), this._html && t.setHtml(this._html), this._options.tryRestoreScrollPosition && (t.initialScrollProgress = this._initialScrollProgress), this._findWidgetEnabled?.set(!!this.options.enableFindWidget), t.mountTo(this.container, e), this._webviewEvents.clear(), this._webviewEvents.add(t.onDidFocus(() => {
        this._onDidFocus.fire();
      })), this._webviewEvents.add(t.onDidBlur(() => {
        this._onDidBlur.fire();
      })), this._webviewEvents.add(t.onDidClickLink(n => {
        this._onDidClickLink.fire(n);
      })), this._webviewEvents.add(t.onMessage(n => {
        this._onMessage.fire(n);
      })), this._webviewEvents.add(t.onMissingCsp(n => {
        this._onMissingCsp.fire(n);
      })), this._webviewEvents.add(t.onDidWheel(n => {
        this._onDidWheel.fire(n);
      })), this._webviewEvents.add(t.onDidReload(() => {
        this._onDidReload.fire();
      })), this._webviewEvents.add(t.onFatalError(n => {
        this._onFatalError.fire(n);
      })), this._webviewEvents.add(t.onDidScroll(n => {
        this._initialScrollProgress = n.scrollYPercentage, this._onDidScroll.fire(n);
      })), this._webviewEvents.add(t.onDidUpdateState(n => {
        this._state = n, this._onDidUpdateState.fire(n);
      })), this._isFirstLoad && this._firstLoadPendingMessages.forEach(async n => {
        n.resolve(await t.postMessage(n.message, n.transfer));
      }), this._isFirstLoad = !1, this._firstLoadPendingMessages.clear();
    }
    this.options.retainContextWhenHidden && this._shouldShowFindWidgetOnRestore && (this.showFind(!1), this._shouldShowFindWidgetOnRestore = !1), this._overlayLayout && (this._overlayLayout.content.style.visibility = "visible");
  }
  setHtml(e) {
    this._html = e, this._withWebview(t => t.setHtml(e));
  }
  setTitle(e) {
    this._title = e, this._withWebview(t => t.setTitle(e));
  }
  get initialScrollProgress() {
    return this._initialScrollProgress;
  }
  set initialScrollProgress(e) {
    this._initialScrollProgress = e, this._withWebview(t => t.initialScrollProgress = e);
  }
  get state() {
    return this._state;
  }
  set state(e) {
    this._state = e, this._withWebview(t => t.state = e);
  }
  get extension() {
    return this._extension;
  }
  set extension(e) {
    this._extension = e, this._withWebview(t => t.extension = e);
  }
  get options() {
    return this._options;
  }
  set options(e) {
    this._options = {
      customClasses: this._options.customClasses,
      ...e
    };
  }
  get contentOptions() {
    return this._contentOptions;
  }
  set contentOptions(e) {
    this._contentOptions = e, this._withWebview(t => t.contentOptions = e);
  }
  set localResourcesRoot(e) {
    this._withWebview(t => t.localResourcesRoot = e);
  }
  async postMessage(e, t) {
    if (this._webview.value) return this._webview.value.postMessage(e, t);
    if (this._isFirstLoad) {
      let n;
      const i = new Promise(r => n = r);
      return this._firstLoadPendingMessages.add({
        message: e,
        transfer: t,
        resolve: n
      }), i;
    }
    return !1;
  }
  focus() {
    this._webview.value?.focus();
  }
  reload() {
    this._webview.value?.reload();
  }
  selectAll() {
    this._webview.value?.selectAll();
  }
  copy() {
    this._webview.value?.copy();
  }
  paste() {
    this._webview.value?.paste();
  }
  cut() {
    this._webview.value?.cut();
  }
  undo() {
    this._webview.value?.undo();
  }
  redo() {
    this._webview.value?.redo();
  }
  showFind(e = !0) {
    this._webview.value && (this._webview.value.showFind(e), this._findWidgetVisible?.set(!0));
  }
  hideFind(e = !0) {
    this._findWidgetVisible?.reset(), this._webview.value?.hideFind(e);
  }
  runFindAction(e) {
    this._webview.value?.runFindAction(e);
  }
  _withWebview(e) {
    this._webview.value && e(this._webview.value);
  }
  windowDidDragStart() {
    this._webview.value?.windowDidDragStart();
  }
  windowDidDragEnd() {
    this._webview.value?.windowDidDragEnd();
  }
  setContextKeyService(e) {
    this._webview.value?.setContextKeyService(e);
  }
};
S6a = re([C(1, Vc), C(2, Hae), C(3, Tn)], S6a);
var k6a = class extends Ee {
  constructor(e) {
    super(), this._instantiationService = e, this._webviews = new Set(), this._onDidChangeActiveWebview = this._register(new be()), this.onDidChangeActiveWebview = this._onDidChangeActiveWebview.event, this._webviewThemeDataProvider = this._register(this._instantiationService.createInstance(b6a));
  }
  get activeWebview() {
    return this._activeWebview;
  }
  _updateActiveWebview(e) {
    e !== this._activeWebview && (this._activeWebview = e, this._onDidChangeActiveWebview.fire(e));
  }
  get webviews() {
    return this._webviews.values();
  }
  createWebviewElement(e) {
    const t = this._instantiationService.createInstance(wan, e, this._webviewThemeDataProvider);
    return this.registerNewWebview(t), t;
  }
  createWebviewOverlay(e) {
    const t = this._instantiationService.createInstance(S6a, e);
    return this.registerNewWebview(t), t;
  }
  registerNewWebview(e) {
    this._webviews.add(e);
    const t = new We();
    t.add(e.onDidFocus(() => {
      this._updateActiveWebview(e);
    }));
    const n = () => {
      this._activeWebview === e && this._updateActiveWebview(void 0);
    };
    t.add(e.onDidBlur(n)), t.add(e.onDidDispose(() => {
      n(), t.dispose(), this._webviews.delete(e);
    }));
  }
};
k6a = re([C(0, wt)], k6a), I(), gn(), hi(), NR(), Hp(), Sn(), ka(), Wi(), nt(), Xn(), tr(), OR(), B2(), jr();
var w6a = class extends wan {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(e, t, c, n, u, s, r, a, o, i, p, g), this._nativeHostService = h, this._findStarted = !1, this._iframeDelayer = this._register(new bg(200)), this._webviewKeyboardHandler = new sqm(c, l, h), this._webviewMainService = Nx.toService(l.getChannel("webview")), e.options.enableFindWidget && (this._register(this.onDidHtmlChange(f => {
      this._findStarted && this._cachedHtmlContent !== f && (this.stopFind(!1), this._cachedHtmlContent = f);
    })), this._register(this._webviewMainService.onFoundInFrame(f => {
      this._hasFindResult.fire(f.matches > 0);
    })));
  }
  get platform() {
    return "electron";
  }
  dispose() {
    this._webviewKeyboardHandler.didBlur(), super.dispose();
  }
  webviewContentEndpoint(e) {
    return `${ft.vscodeWebview}://${e}`;
  }
  find(e, t) {
    if (this.element) if (!this._findStarted) this.updateFind(e);else {
      const n = {
        forward: !t,
        findNext: !1,
        matchCase: !1
      };
      this._webviewMainService.findInFrame({
        windowId: this._nativeHostService.windowId
      }, this.id, e, n);
    }
  }
  updateFind(e) {
    if (!e || !this.element) return;
    const t = {
      forward: !0,
      findNext: !0,
      matchCase: !1
    };
    this._iframeDelayer.trigger(() => {
      this._findStarted = !0, this._webviewMainService.findInFrame({
        windowId: this._nativeHostService.windowId
      }, this.id, e, t);
    });
  }
  stopFind(e) {
    this.element && (this._iframeDelayer.cancel(), this._findStarted = !1, this._webviewMainService.stopFindInFrame({
      windowId: this._nativeHostService.windowId
    }, this.id, {
      keepSelection: e
    }), this._onDidStopFind.fire());
  }
  handleFocusChange(e) {
    super.handleFocusChange(e), e ? this._webviewKeyboardHandler.didFocus() : this._webviewKeyboardHandler.didBlur();
  }
};
w6a = re([C(2, Jo), C(3, hL), C(4, Mi), C(5, nr), C(6, F2), C(7, Gn), C(8, qt), C(9, YN), C(10, pi), C(11, yd), C(12, wt), C(13, Cm)], w6a);
var lhw = class extends k6a {
  createWebviewElement(e) {
    const t = this._instantiationService.createInstance(w6a, e, this._webviewThemeDataProvider);
    return this.registerNewWebview(t), t;
  }
};
un(Hae, lhw, 1), Ye(Jdw), Ye(ehw), I(), ms(), I(), nt();
var aqm = vn("ISplashStorageService");
Mn(), I(), e_(), Jt(), Tm(), Ct(), we(), oc(), us(), HEe(), My(), ep(), jr(), Gc(), Sn(), Sx(), Ir(), ro(), Nd();