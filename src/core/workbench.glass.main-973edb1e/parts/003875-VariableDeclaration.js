var dVx = "webviewId",
  iGn = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
      super(), this.webviewThemeDataProvider = e, this._environmentService = s, this._fileService = o, this._logService = a, this._remoteAuthorityResolverService = l, this._tunnelService = c, this._accessibilityService = d, this.id = xi(), this._windowId = void 0, this._expectedServiceWorkerVersion = 6, this._state = new bro.Initializing([]), this._resourceLoadingCts = this._register(new Al()), this._activeStreamControllers = new Set(), this._focusDelayer = this._register(new lW(50)), this._onDidHtmlChange = this._register(new Ze()), this.onDidHtmlChange = this._onDidHtmlChange.event, this._messageHandlers = new Map(), this.checkImeCompletionState = !0, this._disposed = !1, this._onMissingCsp = this._register(new Ze()), this.onMissingCsp = this._onMissingCsp.event, this._onDidClickLink = this._register(new Ze()), this.onDidClickLink = this._onDidClickLink.event, this._onDidReload = this._register(new Ze()), this.onDidReload = this._onDidReload.event, this._onMessage = this._register(new Ze()), this.onMessage = this._onMessage.event, this._onDidScroll = this._register(new Ze()), this.onDidScroll = this._onDidScroll.event, this._onDidWheel = this._register(new Ze()), this.onDidWheel = this._onDidWheel.event, this._onDidUpdateState = this._register(new Ze()), this.onDidUpdateState = this._onDidUpdateState.event, this._onDidFocus = this._register(new Ze()), this.onDidFocus = this._onDidFocus.event, this._onDidBlur = this._register(new Ze()), this.onDidBlur = this._onDidBlur.event, this._onFatalError = this._register(new Ze()), this.onFatalError = this._onFatalError.event, this._onDidDispose = this._register(new Ze()), this.onDidDispose = this._onDidDispose.event, this._hasAlertedAboutMissingCsp = !1, this._hasFindResult = this._register(new Ze()), this.hasFindResult = this._hasFindResult.event, this._onDidStopFind = this._register(new Ze()), this.onDidStopFind = this._onDidStopFind.event, this.providedViewType = t.providedViewType, this.origin = t.origin ?? this.id, this._options = t.options, this.extension = t.extension, this._content = {
        html: "",
        title: t.title,
        options: t.contentOptions,
        state: void 0
      }, this._portMappingManager = this._register(new rVx(() => this.extension?.location, () => this._content.options.portMapping || [], this._tunnelService)), this._element = this._createElement(t.options, t.contentOptions), this._register(this.on("no-csp-found", () => {
        this.handleNoCspFound();
      })), this._register(this.on("did-click-link", ({
        uri: h
      }) => {
        this.isActiveElement() && this._onDidClickLink.fire(h);
      })), this._register(this.on("onmessage", ({
        message: h,
        transfer: p
      }) => {
        this._onMessage.fire({
          message: h,
          transfer: p
        });
      })), this._register(this.on("did-scroll", ({
        scrollYPercentage: h
      }) => {
        this._onDidScroll.fire({
          scrollYPercentage: h
        });
      })), this._register(this.on("do-reload", () => {
        this.reload();
      })), this._register(this.on("do-update-state", h => {
        this.state = h, this._onDidUpdateState.fire(h);
      })), this._register(this.on("did-focus", () => {
        this.handleFocusChange(!0);
      })), this._register(this.on("did-blur", () => {
        this.handleFocusChange(!1);
      })), this._register(this.on("did-scroll-wheel", h => {
        this._onDidWheel.fire(h);
      })), this._register(this.on("did-find", ({
        didFind: h
      }) => {
        this._hasFindResult.fire(h);
      })), this._register(this.on("fatal-error", h => {
        r.error(D(11598, null, h.message)), this._onFatalError.fire({
          message: h.message
        });
      })), this._register(this.on("did-keydown", h => {
        this.handleKeyEvent("keydown", h);
      })), this._register(this.on("did-keyup", h => {
        this.handleKeyEvent("keyup", h);
      })), this._register(this.on("did-context-menu", h => {
        if (!this.element || !this._contextKeyService) return;
        const p = this.element.getBoundingClientRect(),
          f = this._contextKeyService.createOverlay([...Object.entries(h.context), [dVx, this.providedViewType]]);
        i.showContextMenu({
          menuId: Nt.WebviewContext,
          menuActionOptions: {
            shouldForwardArgs: !0
          },
          contextKeyService: f,
          getActionsContext: () => ({
            ...h.context,
            webview: this.providedViewType
          }),
          getAnchor: () => ({
            x: p.x + h.clientX,
            y: p.y + h.clientY
          })
        }), this._send("set-context-menu-visible", {
          visible: !0
        });
      })), this._register(this.on("load-resource", async h => {
        try {
          const p = UCI(h.authority),
            f = st.from({
              scheme: h.scheme,
              authority: p,
              path: decodeURIComponent(h.path),
              query: h.query ? decodeURIComponent(h.query) : h.query
            });
          this.loadResource(h.id, f, {
            ifNoneMatch: h.ifNoneMatch,
            range: h.range
          }, this._resourceLoadingCts.token);
        } catch {
          this._send("did-load-resource", {
            id: h.id,
            status: 404,
            path: h.path
          });
        }
      })), this._register(this.on("load-localhost", h => {
        this.localLocalhost(h.id, h.origin);
      })), this._register(sn.runAndSubscribe(e.onThemeDataChanged, () => this.style())), this._register(d.onDidChangeReducedMotion(() => this.style())), this._register(d.onDidChangeScreenReaderOptimized(() => this.style())), this._register(i.onDidHideContextMenu(() => this._send("set-context-menu-visible", {
        visible: !1
      }))), this._confirmBeforeClose = n.getValue("window.confirmBeforeClose"), this._register(n.onDidChangeConfiguration(h => {
        h.affectsConfiguration("window.confirmBeforeClose") && (this._confirmBeforeClose = n.getValue("window.confirmBeforeClose"), this._send("set-confirm-before-close", this._confirmBeforeClose));
      })), this._register(this.on("drag-start", () => {
        this._startBlockingIframeDragEvents();
      })), this._register(this.on("drag", h => {
        this.handleDragEvent("drag", h);
      })), t.options.enableFindWidget && (this._webviewFindWidget = this._register(u.createInstance(cfu, this)));
    }
    get window() {
      return typeof this._windowId == "number" ? the(this._windowId)?.window : void 0;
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
        for (const t of this._state.pendingMessages) t.resolve(!1);
        this._state.pendingMessages = [];
      }
      this._onDidDispose.fire();
      for (const t of this._activeStreamControllers) try {
        t.close();
      } catch {}
      this._activeStreamControllers.clear(), this._resourceLoadingCts.dispose(!0), super.dispose();
    }
    setContextKeyService(t) {
      this._contextKeyService = t;
    }
    postMessage(t, e) {
      return this._send("message", {
        message: t,
        transfer: e
      });
    }
    async _send(t, e, n = []) {
      if (this._state.type === 0) {
        const {
          promise: i,
          resolve: r
        } = $Oe();
        return this._state.pendingMessages.push({
          channel: t,
          data: e,
          transferable: n,
          resolve: r
        }), i;
      } else return this.doPostMessage(t, e, n);
    }
    _createElement(t, e) {
      const n = document.createElement("iframe");
      n.name = this.id, n.className = `webview ${t.customClasses || ""}`, n.sandbox.add("allow-scripts", "allow-same-origin", "allow-forms", "allow-pointer-lock", "allow-downloads");
      const i = ["cross-origin-isolated", "autoplay"];
      return I8 || i.push("clipboard-read", "clipboard-write"), n.setAttribute("allow", i.join("; ")), n.style.border = "none", n.style.width = "100%", n.style.height = "100%", n.focus = () => {
        this._doFocus();
      }, n;
    }
    _initElement(t, e, n, i) {
      const r = {
        id: this.id,
        origin: this.origin,
        swVersion: String(this._expectedServiceWorkerVersion),
        extensionId: e?.id.value ?? "",
        platform: this.platform,
        "vscode-resource-base-authority": i6b,
        parentOrigin: i.origin
      };
      this._options.disableServiceWorker && (r.disableServiceWorker = "true"), this._environmentService.remoteAuthority && (r.remoteAuthority = this._environmentService.remoteAuthority), n.purpose && (r.purpose = n.purpose), Tei.addSearchParam(r, !0, !0);
      const s = new URLSearchParams(r).toString(),
        o = I8 ? "index-no-csp.html" : "index.html";
      this.element.setAttribute("src", `${this.webviewContentEndpoint(t)}/${o}?${s}`);
    }
    mountTo(t, e) {
      if (this.element) {
        this._windowId = e.vscodeWindowId, this._encodedWebviewOriginPromise = _Yd(e.origin, this.origin).then(n => this._encodedWebviewOrigin = n), this._encodedWebviewOriginPromise.then(n => {
          this._disposed || this._initElement(n, this.extension, this._options, e);
        }), this._registerMessageHandler(e), this._webviewFindWidget && t.appendChild(this._webviewFindWidget.getDomNode());
        for (const n of [Mr.MOUSE_DOWN, Mr.MOUSE_MOVE, Mr.DROP]) this._register(si(t, n, () => {
          this._stopBlockingIframeDragEvents();
        }));
        for (const n of [t, e]) this._register(si(n, Mr.DRAG_END, () => {
          this._stopBlockingIframeDragEvents();
        }));
        t.id = this.id, t.appendChild(this.element);
      }
    }
    _registerMessageHandler(t) {
      const e = this._register(si(t, "message", n => {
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
            }) => s(this.doPostMessage(i, r))), this._state = bro.Ready, e.dispose();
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
    webviewContentEndpoint(t) {
      const e = this._environmentService.webviewExternalEndpoint;
      if (!e) throw new Error("'webviewExternalEndpoint' has not been configured. Webviews will not work!");
      const n = e.replace("{{uuid}}", t);
      return n[n.length - 1] === "/" ? n.slice(0, n.length - 1) : n;
    }
    _webviewContentOrigin(t) {
      const e = st.parse(this.webviewContentEndpoint(t));
      return e.scheme + "://" + e.authority.toLowerCase();
    }
    doPostMessage(t, e, n = []) {
      return this.element && this._messagePort ? (this._messagePort.postMessage({
        channel: t,
        args: e
      }, n), !0) : !1;
    }
    on(t, e) {
      let n = this._messageHandlers.get(t);
      return n || (n = new Set(), this._messageHandlers.set(t, n)), n.add(e), On(() => {
        this._messageHandlers.get(t)?.delete(e);
      });
    }
    handleNoCspFound() {
      this._hasAlertedAboutMissingCsp || (this._hasAlertedAboutMissingCsp = !0, this.extension?.id && this._environmentService.isExtensionDevelopment && this._onMissingCsp.fire(this.extension.id));
    }
    reload() {
      this.doUpdateContent(this._content);
      const t = this._register(this.on("did-load", () => {
        this._onDidReload.fire(), t.dispose();
      }));
    }
    setHtml(t) {
      this.doUpdateContent({
        ...this._content,
        html: t
      }), this._onDidHtmlChange.fire(t);
    }
    setTitle(t) {
      this._content = {
        ...this._content,
        title: t
      }, this._send("set-title", t);
    }
    set contentOptions(t) {
      if (this._logService.debug(`Webview(${this.id}): will update content options`), fA0(t, this._content.options)) {
        this._logService.debug(`Webview(${this.id}): skipping content options update`);
        return;
      }
      this.doUpdateContent({
        ...this._content,
        options: t
      });
    }
    set localResourcesRoot(t) {
      this._content = {
        ...this._content,
        options: {
          ...this._content.options,
          localResourceRoots: t
        }
      };
    }
    set state(t) {
      this._content = {
        ...this._content,
        state: t
      };
    }
    set initialScrollProgress(t) {
      this._send("initial-scroll-position", t);
    }
    doUpdateContent(t) {
      this._logService.debug(`Webview(${this.id}): will update content`), this._content = t;
      const e = !!this._content.options.allowScripts;
      this._send("content", {
        contents: this._content.html,
        title: this._content.title,
        options: {
          allowMultipleAPIAcquire: !!this._content.options.allowMultipleAPIAcquire,
          allowScripts: e,
          allowForms: this._content.options.allowForms ?? e
        },
        state: this._content.state,
        cspSource: OCI,
        confirmBeforeClose: this._confirmBeforeClose
      });
    }
    style() {
      let {
        styles: t,
        activeTheme: e,
        themeLabel: n,
        themeId: i
      } = this.webviewThemeDataProvider.getWebviewThemeData();
      this._options.transformCssVariables && (t = this._options.transformCssVariables(t));
      const r = this._accessibilityService.isMotionReduced(),
        s = this._accessibilityService.isScreenReaderOptimized();
      this._send("styles", {
        styles: t,
        activeTheme: e,
        themeId: i,
        themeLabel: n,
        reduceMotion: r,
        screenReader: s
      });
    }
    handleFocusChange(t) {
      this._focused = t, t ? this._onDidFocus.fire() : this._onDidBlur.fire();
    }
    shouldForwardKeyEvent(t) {
      return t.isTrusted || !!this._content.options.forwardUntrustedKeypressEvents;
    }
    isActiveElement() {
      return !!this.element && this.window?.document.activeElement === this.element;
    }
    handleKeyEvent(t, e) {
      if (!this.shouldForwardKeyEvent(e) || !this.isActiveElement()) return;
      const n = new KeyboardEvent(t, e);
      Object.defineProperty(n, "target", {
        get: () => this.element
      }), this.window?.dispatchEvent(n);
    }
    handleDragEvent(t, e) {
      const n = new DragEvent(t, e);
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
    execCommand(t) {
      this.element && this._send("execCommand", t);
    }
    async loadResource(t, e, n, i) {
      if (!this._disposed) {
        try {
          const r = await aVx(e, {
            ifNoneMatch: n.ifNoneMatch,
            roots: this._content.options.localResourceRoots || [],
            range: n.range
          }, this._fileService, this._logService, i);
          if (this._disposed) return;
          switch (r.type) {
            case mZe.Type.Success:
              {
                const s = n.range,
                  o = s?.end !== void 0 ? s.end : r.size - 1,
                  a = Math.min(o, r.size - 1),
                  l = s ? `bytes ${s.start}-${a}/${r.size}` : void 0;
                if (iGn._supportsTransferableStreams.value) {
                  const c = this.platform === "electron" ? new Al(i) : void 0;
                  let u,
                    d = !1;
                  const h = () => {
                      if (!d && (d = !0, c?.dispose(), u)) {
                        this._activeStreamControllers.delete(u);
                        try {
                          u.close();
                        } catch {}
                      }
                    },
                    p = new ReadableStream({
                      start: f => {
                        u = f, this._activeStreamControllers.add(u), Zet(r.stream, {
                          onData: g => {
                            if (!d) try {
                              u?.enqueue(new Uint8Array(g.buffer));
                            } catch {
                              h();
                            }
                          },
                          onError: g => {
                            if (!d) {
                              d = !0, c?.dispose();
                              const _ = u;
                              if (_) {
                                this._activeStreamControllers.delete(_);
                                try {
                                  _.error(g);
                                } catch {}
                              }
                            }
                          },
                          onEnd: () => h()
                        }, c?.token ?? i);
                      },
                      cancel: c ? () => {
                        c.dispose(!0), r.stream.destroy(), h();
                      } : void 0
                    });
                  this._send("did-load-resource", {
                    id: t,
                    status: s ? 206 : 200,
                    path: e.path,
                    mime: r.mimeType,
                    etag: r.etag,
                    mtime: r.mtime,
                    range: l,
                    stream: p
                  }, [p]);
                } else this._send("did-load-resource", {
                  id: t,
                  status: s ? 206 : 200,
                  path: e.path,
                  mime: r.mimeType,
                  etag: r.etag,
                  mtime: r.mtime,
                  range: l
                }), Zet(r.stream, {
                  onData: c => {
                    const u = new Uint8Array(c.buffer);
                    this._send("did-load-resource-chunk", {
                      id: t,
                      data: u
                    }, [u.buffer]);
                  },
                  onError: () => {
                    this._send("did-load-resource-end", {
                      id: t,
                      error: !0
                    });
                  },
                  onEnd: () => {
                    this._send("did-load-resource-end", {
                      id: t
                    });
                  }
                }, i);
                return;
              }
            case mZe.Type.NotModified:
              return this._send("did-load-resource", {
                id: t,
                status: 304,
                path: e.path,
                mime: r.mimeType,
                mtime: r.mtime
              });
            case mZe.Type.AccessDenied:
              return this._send("did-load-resource", {
                id: t,
                status: 401,
                path: e.path
              });
          }
        } catch {}
        return this._send("did-load-resource", {
          id: t,
          status: 404,
          path: e.path
        });
      }
    }
    async localLocalhost(t, e) {
      const n = this._environmentService.remoteAuthority,
        i = n ? await this._remoteAuthorityResolverService.resolveAuthority(n) : void 0,
        r = i ? await this._portMappingManager.getRedirect(i.authority, e) : void 0;
      return this._send("did-load-localhost", {
        id: t,
        origin: e,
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
    find(t, e) {
      this.element && this._send("find", {
        value: t,
        previous: e
      });
    }
    updateFind(t) {
      !t || !this.element || this._send("find", {
        value: t
      });
    }
    stopFind(t) {
      this.element && (this._send("find-stop", {
        clearSelection: !t
      }), this._onDidStopFind.fire());
    }
    showFind(t = !0) {
      this._webviewFindWidget?.reveal(void 0, t);
    }
    hideFind(t = !0) {
      this._webviewFindWidget?.hide(t);
    }
    runFindAction(t) {
      this._webviewFindWidget?.find(t);
    }
  };
iGn._supportsTransferableStreams = new A1(() => {
  try {
    const t = new ReadableStream(),
      e = new MessageChannel();
    return e.port1.postMessage(t, [t]), e.port1.close(), e.port2.close(), !0;
  } catch {
    return !1;
  }
}), iGn = Ae([F(2, fi), F(3, Og), F(4, $r), F(5, cs), F(6, Vr), F(7, Ni), F(8, EF), F(9, e5), F(10, _n), F(11, Q1)], iGn), E(), qn(), E(), qn(), ta();
function Ioy(t) {
  const e = t.style.getPropertyValue("anchor-name");
  if (e) return e;
  const n = `--overlay-anchor-${xi()}`;
  return t.style.setProperty("anchor-name", n), n;
}
var hVx = class {
  constructor() {
    this.content = document.createElement("div"), this.content.style.position = "absolute", this.content.style.overflow = "hidden", this._root = document.createElement("div"), this._root.appendChild(this.content), this.reapplyLayoutStyles();
  }
  reapplyLayoutStyles() {
    this.content.style.position = "fixed", this.content.style.top = "anchor(top)", this.content.style.left = "anchor(left)", this.content.style.width = "anchor-size(width)", this.content.style.height = "anchor-size(height)", this.content.style.pointerEvents = "auto", this._root.style.position = "absolute", this._root.style.pointerEvents = "none";
  }
  dispose() {
    this.root.remove();
  }
  get root() {
    return this._root;
  }
  setAnchorElement(t, e) {
    if (this._currentAnchor?.element !== t) {
      const n = Ioy(t);
      this.content.style.setProperty("position-anchor", n), PXd(this.content, t), this._currentAnchor = {
        element: t,
        name: n
      };
    }
    this._updateClipping(e?.clippingContainer), this._updateZIndex(t);
  }
  _updateZIndex(t) {
    let e = "";
    for (let n = t; n; n = n.parentElement) {
      const i = Dyt(n).zIndex;
      if (i && i !== "auto") {
        e = String(Number(i) + 1);
        break;
      }
    }
    this.content.style.zIndex = e;
  }
  _updateClipping(t) {
    if (this._clippingAnchor?.element === t) return;
    this._root.style.removeProperty("position-anchor");
    const e = this._root.style;
    if (t) {
      const n = Ioy(t);
      e.clipPath = "content-box", e.setProperty("position-anchor", n), e.setProperty("top", "anchor(top)"), e.setProperty("left", "anchor(left)"), e.setProperty("width", "anchor-size(width)"), e.setProperty("height", "anchor-size(height)"), this._clippingAnchor = {
        element: t,
        name: n
      };
    } else e.clipPath = "", e.setProperty("top", "0"), e.setProperty("left", "0"), e.setProperty("right", "0"), e.setProperty("bottom", "0"), this._clippingAnchor = void 0;
  }
};
qt(), Ve(), ta(), Vi(), Iv(), fye();
var ufu = class extends at {
  constructor(t, e, n, i) {
    super(), this._layoutService = e, this._webviewService = n, this._baseContextKeyService = i, this._isFirstLoad = !0, this._firstLoadPendingMessages = new Set(), this._webview = this._register(new ei()), this._webviewEvents = this._register(new Pt()), this._html = "", this._initialScrollProgress = 0, this._state = void 0, this._owner = void 0, this._windowId = void 0, this._scopedContextKeyService = this._register(new ei()), this._shouldShowFindWidgetOnRestore = !1, this._isDisposed = !1, this._onDidDispose = this._register(new Ze()), this.onDidDispose = this._onDidDispose.event, this._onDidFocus = this._register(new Ze()), this.onDidFocus = this._onDidFocus.event, this._onDidBlur = this._register(new Ze()), this.onDidBlur = this._onDidBlur.event, this._onDidClickLink = this._register(new Ze()), this.onDidClickLink = this._onDidClickLink.event, this._onDidReload = this._register(new Ze()), this.onDidReload = this._onDidReload.event, this._onDidScroll = this._register(new Ze()), this.onDidScroll = this._onDidScroll.event, this._onDidUpdateState = this._register(new Ze()), this.onDidUpdateState = this._onDidUpdateState.event, this._onMessage = this._register(new Ze()), this.onMessage = this._onMessage.event, this._onMissingCsp = this._register(new Ze()), this.onMissingCsp = this._onMissingCsp.event, this._onDidWheel = this._register(new Ze()), this.onDidWheel = this._onDidWheel.event, this._onFatalError = this._register(new Ze()), this.onFatalError = this._onFatalError.event, this.providedViewType = t.providedViewType, this.origin = t.origin ?? xi(), this._title = t.title, this._extension = t.extension, this._options = t.options, this._contentOptions = t.contentOptions;
  }
  get window() {
    return the(this._windowId, !0).window;
  }
  get isFocused() {
    return !!this._webview.value?.isFocused;
  }
  dispose() {
    this._isDisposed = !0, this._overlayLayout?.dispose(), this._overlayLayout = void 0;
    for (const t of this._firstLoadPendingMessages) t.resolve(!1);
    this._firstLoadPendingMessages.clear(), this._onDidDispose.fire(), super.dispose();
  }
  get container() {
    if (this._isDisposed) throw new Error("OverlayWebview has been disposed");
    return this.overlayLayout.content;
  }
  get overlayLayout() {
    return this._overlayLayout || (this._overlayLayout = new hVx(), this._overlayLayout.content.style.visibility = "hidden", this._overlayLayout.root.style.zIndex = "34", this._layoutService.getContainer(this.window).appendChild(this._overlayLayout.root)), this._overlayLayout;
  }
  claim(t, e, n) {
    if (this._isDisposed) return;
    const i = this._owner;
    if (this._windowId !== e.vscodeWindowId && (this.release(i), this._webview.clear(), this._webviewEvents.clear(), this._overlayLayout?.dispose(), this._overlayLayout = void 0), this._owner = t, this._windowId = e.vscodeWindowId, this._show(e), this._anchorState && this.overlayLayout.setAnchorElement(this._anchorState.anchorElement, {
      clippingContainer: this._anchorState.clippingContainer
    }), i !== t) {
      const r = n || this._baseContextKeyService;
      this._scopedContextKeyService.clear(), this._scopedContextKeyService.value = r.createScoped(this.container);
      const s = this._findWidgetVisible?.get();
      this._findWidgetVisible?.reset(), this._findWidgetVisible = c2l.bindTo(r), this._findWidgetVisible.set(!!s), this._findWidgetEnabled?.reset(), this._findWidgetEnabled = u2l.bindTo(r), this._findWidgetEnabled.set(!!this.options.enableFindWidget), this._webview.value?.setContextKeyService(this._scopedContextKeyService.value);
    }
  }
  release(t) {
    this._owner === t && (this._scopedContextKeyService.clear(), this._owner = void 0, this._overlayLayout && (this._overlayLayout.content.style.visibility = "hidden"), this._options.retainContextWhenHidden ? (this._shouldShowFindWidgetOnRestore = !!this._findWidgetVisible?.get(), this.hideFind(!1)) : (this._webview.clear(), this._webviewEvents.clear()));
  }
  setAnchorElement(t, e) {
    this._anchorState = {
      anchorElement: t,
      clippingContainer: e
    }, this.overlayLayout.setAnchorElement(t, {
      clippingContainer: e
    });
  }
  _show(t) {
    if (this._isDisposed) throw new Error("OverlayWebview is disposed");
    if (!this._webview.value) {
      const e = this._webviewService.createWebviewElement({
        providedViewType: this.providedViewType,
        origin: this.origin,
        title: this._title,
        options: this._options,
        contentOptions: this._contentOptions,
        extension: this.extension
      });
      this._webview.value = e, e.state = this._state, this._scopedContextKeyService.value && this._webview.value.setContextKeyService(this._scopedContextKeyService.value), this._html && e.setHtml(this._html), this._options.tryRestoreScrollPosition && (e.initialScrollProgress = this._initialScrollProgress), this._findWidgetEnabled?.set(!!this.options.enableFindWidget), e.mountTo(this.container, t), this._webviewEvents.clear(), this._webviewEvents.add(e.onDidFocus(() => {
        this._onDidFocus.fire();
      })), this._webviewEvents.add(e.onDidBlur(() => {
        this._onDidBlur.fire();
      })), this._webviewEvents.add(e.onDidClickLink(n => {
        this._onDidClickLink.fire(n);
      })), this._webviewEvents.add(e.onMessage(n => {
        this._onMessage.fire(n);
      })), this._webviewEvents.add(e.onMissingCsp(n => {
        this._onMissingCsp.fire(n);
      })), this._webviewEvents.add(e.onDidWheel(n => {
        this._onDidWheel.fire(n);
      })), this._webviewEvents.add(e.onDidReload(() => {
        this._onDidReload.fire();
      })), this._webviewEvents.add(e.onFatalError(n => {
        this._onFatalError.fire(n);
      })), this._webviewEvents.add(e.onDidScroll(n => {
        this._initialScrollProgress = n.scrollYPercentage, this._onDidScroll.fire(n);
      })), this._webviewEvents.add(e.onDidUpdateState(n => {
        this._state = n, this._onDidUpdateState.fire(n);
      })), this._isFirstLoad && this._firstLoadPendingMessages.forEach(async n => {
        n.resolve(await e.postMessage(n.message, n.transfer));
      }), this._isFirstLoad = !1, this._firstLoadPendingMessages.clear();
    }
    this.options.retainContextWhenHidden && this._shouldShowFindWidgetOnRestore && (this.showFind(!1), this._shouldShowFindWidgetOnRestore = !1), this._overlayLayout && (this._overlayLayout.content.style.visibility = "visible");
  }
  setHtml(t) {
    this._html = t, this._withWebview(e => e.setHtml(t));
  }
  setTitle(t) {
    this._title = t, this._withWebview(e => e.setTitle(t));
  }
  get initialScrollProgress() {
    return this._initialScrollProgress;
  }
  set initialScrollProgress(t) {
    this._initialScrollProgress = t, this._withWebview(e => e.initialScrollProgress = t);
  }
  get state() {
    return this._state;
  }
  set state(t) {
    this._state = t, this._withWebview(e => e.state = t);
  }
  get extension() {
    return this._extension;
  }
  set extension(t) {
    this._extension = t, this._withWebview(e => e.extension = t);
  }
  get options() {
    return this._options;
  }
  set options(t) {
    this._options = {
      customClasses: this._options.customClasses,
      ...t
    };
  }
  get contentOptions() {
    return this._contentOptions;
  }
  set contentOptions(t) {
    this._contentOptions = t, this._withWebview(e => e.contentOptions = t);
  }
  set localResourcesRoot(t) {
    this._withWebview(e => e.localResourcesRoot = t);
  }
  async postMessage(t, e) {
    if (this._webview.value) return this._webview.value.postMessage(t, e);
    if (this._isFirstLoad) {
      let n;
      const i = new Promise(r => n = r);
      return this._firstLoadPendingMessages.add({
        message: t,
        transfer: e,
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
  showFind(t = !0) {
    this._webview.value && (this._webview.value.showFind(t), this._findWidgetVisible?.set(!0));
  }
  hideFind(t = !0) {
    this._findWidgetVisible?.reset(), this._webview.value?.hideFind(t);
  }
  runFindAction(t) {
    this._webview.value?.runFindAction(t);
  }
  _withWebview(t) {
    this._webview.value && t(this._webview.value);
  }
  windowDidDragStart() {
    this._webview.value?.windowDidDragStart();
  }
  windowDidDragEnd() {
    this._webview.value?.windowDidDragEnd();
  }
  setContextKeyService(t) {
    this._webview.value?.setContextKeyService(t);
  }
};
ufu = Ae([F(1, Td), F(2, qMe), F(3, Dr)], ufu);
var dfu = class extends at {
  constructor(t) {
    super(), this._instantiationService = t, this._webviews = new Set(), this._onDidChangeActiveWebview = this._register(new Ze()), this.onDidChangeActiveWebview = this._onDidChangeActiveWebview.event, this._webviewThemeDataProvider = this._register(this._instantiationService.createInstance(lfu));
  }
  get activeWebview() {
    return this._activeWebview;
  }
  _updateActiveWebview(t) {
    t !== this._activeWebview && (this._activeWebview = t, this._onDidChangeActiveWebview.fire(t));
  }
  get webviews() {
    return this._webviews.values();
  }
  createWebviewElement(t) {
    const e = this._instantiationService.createInstance(iGn, t, this._webviewThemeDataProvider);
    return this.registerNewWebview(e), e;
  }
  createWebviewOverlay(t) {
    const e = this._instantiationService.createInstance(ufu, t);
    return this.registerNewWebview(e), e;
  }
  registerNewWebview(t) {
    this._webviews.add(t);
    const e = new Pt();
    e.add(t.onDidFocus(() => {
      this._updateActiveWebview(t);
    }));
    const n = () => {
      this._activeWebview === t && this._updateActiveWebview(void 0);
    };
    e.add(t.onDidBlur(n)), e.add(t.onDidDispose(() => {
      n(), e.dispose(), this._webviews.delete(t);
    }));
  }
};
dfu = Ae([F(0, _n)], dfu), E(), Xn(), Yi(), jD(), Cy(), ur(), wg(), fs(), kt(), Xi(), Gs(), AM(), PO(), ao();