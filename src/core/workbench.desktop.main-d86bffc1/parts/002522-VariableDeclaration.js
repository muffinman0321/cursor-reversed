var NNy = class extends vt {
  constructor() {
    super({
      id: "workbench.action.evenEditorWidthsExcludingAgent",
      title: De(3518, "Reset Editor Group Sizes (Excluding Agent)"),
      f1: !0,
      category: Kn.View
    });
  }
  async run(e) {
    const t = e.get(ys),
      i = t.getGroups(2).filter(o => {
        const a = o.activeEditor;
        return a ? a.typeId !== sN && a.typeId !== $is : !0;
      });
    if (i.length < 2) return;
    let r = 0;
    for (const o of i) {
      const a = t.getSize(o);
      r += a.width;
    }
    const s = Math.floor(r / i.length);
    for (let o = 0; o < i.length; o++) {
      const a = i[o],
        c = t.getSize(a),
        l = o === i.length - 1 ? r - s * (i.length - 1) : s;
      t.setSize(a, {
        width: l,
        height: c.height
      });
    }
  }
};
Ye(NNy), I(), Jt(), br(), gn(), Ct(), we(), eo(), ut(), dn(), Mn(), nt(), XC(), Vn(), us(), I(), e_(), Jt(), cw(), ro(), br(), gn(), ii(), Ct(), we(), Sx(), qn(), Zp(), ut(), Sn(), jc(), Mn(), Nbe(), AF(), I(), e_(), Jt(), we(), qn(), ut(), jc(), Ul(), ro(), r$(), Sn(), jr();
var $ne = class extends Ee {
  constructor(e, t = {
    getWindowsCount: Y_n,
    getWindows: TV
  }, n, i) {
    super(), this.hostService = n, this.environmentService = i, this.enableWindowFocusOnElementFocus(e), this.enableMultiWindowAwareTimeout(e, t), this.registerFullScreenListeners(e.vscodeWindowId);
  }
  enableWindowFocusOnElementFocus(e) {
    if ($ne.FOCUS_PATCHED_WINDOWS.has(e)) return;
    $ne.FOCUS_PATCHED_WINDOWS.add(e);
    const t = e.HTMLElement.prototype.focus,
      n = this.hostService,
      i = this.environmentService;
    e.HTMLElement.prototype.focus = function (r) {
      $ne.onElementFocus(Ii(this), n, i), t.apply(this, [r]);
    };
  }
  static onElementFocus(e, t, n) {
    const i = ua();
    if (i !== e && i.document.hasFocus()) {
      if (eee(i) && e === rn) return;
      e.focus(), !n.extensionTestsLocationURI && !e.document.hasFocus() && t.focus(e);
    }
  }
  enableMultiWindowAwareTimeout(e, t = {
    getWindowsCount: Y_n,
    getWindows: TV
  }) {
    const n = e.setTimeout;
    Object.defineProperty(e, "vscodeOriginalSetTimeout", {
      get: () => n
    });
    const i = e.clearTimeout;
    Object.defineProperty(e, "vscodeOriginalClearTimeout", {
      get: () => i
    }), e.setTimeout = function (r, s = 0, ...o) {
      if (t.getWindowsCount() === 1 || typeof r == "string" || s === 0) return n.apply(this, [r, s, ...o]);
      const a = new We(),
        c = $ne.TIMEOUT_HANDLES++;
      $ne.TIMEOUT_DISPOSABLES.set(c, a);
      const l = f6(r, () => {
        $ne.TIMEOUT_DISPOSABLES.deleteAndDispose(c);
      });
      for (const {
        window: u,
        disposables: h
      } of t.getWindows()) {
        if (eee(u) && u.document.visibilityState === "hidden") continue;
        let p = !1;
        const g = u.vscodeOriginalSetTimeout.apply(this, [(...v) => {
            p || l(...v);
          }, s, ...o]),
          f = en(() => {
            p = !0, u.vscodeOriginalClearTimeout(g), a.deleteAndLeak(f), h.deleteAndLeak(f);
          });
        h.add(f), a.add(f);
      }
      return c;
    }, e.clearTimeout = function (r) {
      typeof r == "number" && $ne.TIMEOUT_DISPOSABLES.has(r) ? $ne.TIMEOUT_DISPOSABLES.deleteAndDispose(r) : i.apply(this, [r]);
    };
  }
  registerFullScreenListeners(e) {
    this._register(this.hostService.onDidChangeFullScreen(({
      windowId: t,
      fullscreen: n
    }) => {
      if (t === e) {
        const i = dee(e);
        i && l_n(n, i.window);
      }
    }));
  }
  static async confirmOnShutdown(e, t) {
    const n = e.get(Mc),
      i = e.get(qt),
      r = e.get(nr),
      s = k(t === 2 ? Di ? 4017 : 4018 : 4019, null),
      o = k(t === 2 ? Di ? 4020 : 4021 : 4022, null),
      a = !r.isGlass,
      c = await n.confirm({
        message: s,
        primaryButton: o,
        checkbox: a ? {
          label: k(4023, null)
        } : void 0
      });
    return a && c.confirmed && c.checkboxChecked && (await i.updateValue("window.confirmBeforeClose", "never")), c.confirmed;
  }
};
$ne.TIMEOUT_HANDLES = Number.MIN_SAFE_INTEGER, $ne.TIMEOUT_DISPOSABLES = new fo(), $ne.FOCUS_PATCHED_WINDOWS = new WeakSet(), $ne = re([C(2, ec), C(3, nr)], $ne), jr(), Ul(), ep(), I(), nt();
var Czp = vn("auxiliaryWindowService"),
  eAt = (e => (e[e.Maximized = 0] = "Maximized", e[e.Normal = 1] = "Normal", e[e.Fullscreen = 2] = "Fullscreen", e))(eAt || {}),
  den = Czp,
  ONy = new Pc(oQi.width, oQi.height),
  nSr = class extends $ne {
    constructor(e, t, n, i, r, s, o = !1) {
      super(e, void 0, r, s), this.window = e, this.container = t, this.configurationService = i, this.supplemental = o, this._onWillLayout = this._register(new be()), this.onWillLayout = this._onWillLayout.event, this._onDidLayout = this._register(new be()), this.onDidLayout = this._onDidLayout.event, this._onBeforeUnload = this._register(new be()), this.onBeforeUnload = this._onBeforeUnload.event, this._onUnload = this._register(new be()), this.onUnload = this._onUnload.event, this._onWillDispose = this._register(new be()), this.onWillDispose = this._onWillDispose.event, this.whenStylesHaveLoaded = n.wait().then(() => {}), this.contentContainer = t.querySelector(".auxiliary-window-content") || t, this.registerListeners();
    }
    registerListeners() {
      this._register(Yt(this.window, On.BEFORE_UNLOAD, e => this.handleBeforeUnload(e))), this._register(Yt(this.window, On.UNLOAD, () => this.handleUnload())), this._register(Yt(this.window, "unhandledrejection", e => {
        Vr(e.reason), e.preventDefault();
      })), this._register(Yt(this.window, On.RESIZE, () => this.layout())), this._register(Yt(this.container, On.SCROLL, () => this.container.scrollTop = 0)), Fl ? (this._register(Yt(this.container, On.DROP, e => Xc.stop(e, !0))), this._register(Yt(this.container, On.WHEEL, e => e.preventDefault(), {
        passive: !1
      })), this._register(Yt(this.container, On.CONTEXT_MENU, e => Xc.stop(e, !0)))) : (this._register(Yt(this.window.document.body, On.DRAG_OVER, e => Xc.stop(e))), this._register(Yt(this.window.document.body, On.DROP, e => Xc.stop(e))));
    }
    handleBeforeUnload(e) {
      if (this.supplemental) return;
      let t;
      if (this._onBeforeUnload.fire({
        veto(r) {
          r && (t = r);
        }
      }), t) {
        this.handleVetoBeforeClose(e, t);
        return;
      }
      const n = this.configurationService.getValue("window.confirmBeforeClose");
      (n === "always" || n === "keyboardOnly" && UCe.getInstance().isModifierPressed) && this.confirmBeforeClose(e);
    }
    handleVetoBeforeClose(e, t) {
      this.preventUnload(e);
    }
    preventUnload(e) {
      e.preventDefault(), e.returnValue = k(12246, null);
    }
    confirmBeforeClose(e) {
      this.preventUnload(e);
    }
    handleUnload() {
      this._onUnload.fire();
    }
    layout() {
      const e = wV(this.window.document.body, ONy, this.container);
      this._onWillLayout.fire(e), this._onDidLayout.fire(e);
    }
    createState() {
      return {
        bounds: {
          x: this.window.screenX,
          y: this.window.screenY,
          width: this.window.outerWidth,
          height: this.window.outerHeight
        },
        zoomLevel: Yre(this.window)
      };
    }
    dispose() {
      this._store.isDisposed || (this._onWillDispose.fire(), super.dispose());
    }
  };
nSr = re([C(3, qt), C(4, ec), C(5, nr)], nSr);
function FNy(e, t) {
  const n = (a, c) => t.createElement(a, c),
    i = (a, c, l) => t.createElementNS(a, c, l),
    r = a => t.createTextNode(a),
    s = a => t.createComment(a),
    o = () => t.createDocumentFragment();
  e.createElement = n, e.createElementNS = i, e.createTextNode = r, e.createComment = s, e.createDocumentFragment = o;
}
var MWe = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.layoutService = e, this.dialogService = t, this.configurationService = n, this.hostService = i, this.environmentService = r, this._onDidOpenAuxiliaryWindow = this._register(new be()), this.onDidOpenAuxiliaryWindow = this._onDidOpenAuxiliaryWindow.event, this.windows = new Map();
  }
  async open(e) {
    Vl("code/auxiliaryWindow/willOpen");
    const t = await this.openWindow(e);
    if (!t) throw new Error(k(12247, null));
    const n = await this.resolveWindowId(t);
    Y9c(t, n);
    const i = new We(),
      {
        container: r,
        stylesLoaded: s
      } = this.createContainer(t, i, e),
      o = kSo();
    HG.set(t, o), r.appendChild(o);
    const a = this.createAuxiliaryWindow(t, r, s, e),
      c = new We();
    this.windows.set(t.vscodeWindowId, a), c.add(en(() => this.windows.delete(t.vscodeWindowId)));
    const l = new We();
    return It.once(a.onWillDispose)(() => {
      t.close(), i.dispose(), c.dispose(), l.dispose(), HG.delete(t);
    }), c.add(d$c(t)), e?.supplemental !== !0 && this._onDidOpenAuxiliaryWindow.fire({
      window: a,
      disposables: l
    }), Vl("code/auxiliaryWindow/didOpen"), a;
  }
  createAuxiliaryWindow(e, t, n, i) {
    return new nSr(e, t, n, this.configurationService, this.hostService, this.environmentService, i?.supplemental === !0);
  }
  async openWindow(e) {
    const t = ua(),
      n = {
        x: t.screenX,
        y: t.screenY,
        width: t.outerWidth,
        height: t.outerHeight
      },
      i = Math.max(e?.bounds?.width ?? MWe.DEFAULT_SIZE.width, mqt.WIDTH),
      r = Math.max(e?.bounds?.height ?? MWe.DEFAULT_SIZE.height, mqt.HEIGHT);
    let s = {
      x: e?.bounds?.x ?? n.x + n.width / 2 - i / 2,
      y: e?.bounds?.y ?? n.y + n.height / 2 - r / 2,
      width: i,
      height: r
    };
    !e?.bounds && s.x === n.x && s.y === n.y && (s = {
      ...s,
      x: s.x + 30,
      y: s.y + 30
    });
    const o = id(["popup=yes", `left=${s.x}`, `top=${s.y}`, `width=${s.width}`, `height=${s.height}`, e?.nativeTitlebar ? "window-native-titlebar=yes" : void 0, e?.disableFullscreen ? "window-disable-fullscreen=yes" : void 0, e?.glassVibrancy ? "window-glass-vibrancy=yes" : void 0, e?.supplemental ? "window-supplemental=yes" : void 0, e?.mode === eAt.Maximized ? "window-maximized=yes" : void 0, e?.mode === eAt.Fullscreen ? "window-fullscreen=yes" : void 0]),
      a = rn.open(Ets ? "" : "about:blank", void 0, o.join(","));
    return !a && Fl ? (await this.dialogService.prompt({
      type: Ws.Warning,
      message: k(12248, null),
      detail: k(12249, null),
      buttons: [{
        label: k(12250, null),
        run: () => this.openWindow(e)
      }],
      cancelButton: !0
    })).result : a?.window;
  }
  async resolveWindowId(e) {
    return MWe.WINDOW_IDS++;
  }
  createContainer(e, t, n) {
    FNy(e.document, rn.document), this.applyMeta(e);
    const {
        stylesLoaded: i
      } = this.applyCSS(e, t, n),
      r = this.applyHTML(e, t, n);
    return {
      stylesLoaded: i,
      container: r
    };
  }
  applyMeta(e) {
    for (const n of ['meta[charset="utf-8"]', 'meta[http-equiv="Content-Security-Policy"]', 'meta[name="viewport"]', 'meta[name="theme-color"]']) {
      const i = rn.document.querySelector(n);
      if (i) {
        const r = t$c(e.document.head);
        if (frs(i, r), n === 'meta[http-equiv="Content-Security-Policy"]') {
          const s = r.getAttribute("content");
          s && r.setAttribute("content", s.replace(/(script-src[^\;]*)/, "script-src 'none'"));
        }
      }
    }
    const t = rn.document.querySelector('link[rel="icon"]');
    if (t) {
      const n = g7g(e.document.head);
      frs(t, n);
    }
  }
  applyCSS(e, t, n) {
    Vl("code/auxiliaryWindow/willApplyCSS");
    const i = new Map(),
      r = n?.eagerStyles === !0,
      s = new L3();
    s.wait().then(() => Vl("code/auxiliaryWindow/didLoadCSSStyles"));
    const o = t.add(new We());
    let a = 0,
      c = !1;
    function l() {
      c || (c = !0, s.open());
    }
    function u() {
      --a === 0 && (o.dispose(), l());
    }
    function h(p) {
      if (n7g(p)) return;
      const g = e.document.head.appendChild(p.cloneNode(!0));
      p.tagName.toLowerCase() === "link" && (a++, o.add(Yt(g, "load", u)), o.add(Yt(g, "error", u))), i.set(p, g);
    }
    a++;
    try {
      for (const p of rn.document.head.querySelectorAll('link[rel="stylesheet"], style')) h(p);
    } finally {
      u();
    }
    return t.add(i7g(e)), t.add(EU.observe(rn.document.head, t, {
      childList: !0,
      subtree: !0
    })(p => {
      for (const g of p) if (!(g.type !== "childList" || g.target.nodeName.toLowerCase() === "title" || g.target.nodeName.toLowerCase() === "script" || g.target.nodeName.toLowerCase() === "meta")) {
        for (const f of g.addedNodes) if (cu(f) && (f.tagName.toLowerCase() === "style" || f.tagName.toLowerCase() === "link")) h(f);else if (f.nodeType === Node.TEXT_NODE && f.parentNode) {
          const v = i.get(f.parentNode);
          v && (v.textContent = f.textContent);
        }
        for (const f of g.removedNodes) {
          const v = i.get(f);
          v && (v.parentNode?.removeChild(v), i.delete(f));
        }
      }
    })), Vl("code/auxiliaryWindow/didApplyCSS"), r && l(), {
      stylesLoaded: s
    };
  }
  applyHTML(e, t, n) {
    Vl("code/auxiliaryWindow/willApplyHTML");
    const i = ze("div", {
      role: "application"
    });
    return J7c(i, 0, 0, 0, 0, "relative"), i.style.display = "flex", i.style.height = "100%", i.style.flexDirection = "column", e.document.body.append(i), t.add(vrs(rn.document.documentElement, e.document.documentElement)), t.add(vrs(rn.document.body, e.document.body)), n?.supplemental !== !0 && t.add(vrs(this.layoutService.mainContainer, i, ["class"])), Vl("code/auxiliaryWindow/didApplyHTML"), i;
  }
  getWindow(e) {
    return this.windows.get(e);
  }
};
MWe.DEFAULT_SIZE = oQi, MWe.WINDOW_IDS = CU(rn) + 1, MWe = re([C(0, Vc), C(1, Mc), C(2, qt), C(3, ec), C(4, nr)], MWe), un(den, MWe, 2), Gc(), $i(), I(), Jt(), Ct(), we(), Ir(), olr();
var eat = class extends nXt {
    constructor(e, t, n, i, r) {
      super(e, n, i), this.options = t, this.layoutService = r, this._onDidVisibilityChange = this._register(new be()), this.onDidVisibilityChange = this._onDidVisibilityChange.event, this._onDidChange = this._register(new be()), this._register(r.registerPart(this));
    }
    get dimension() {
      return this._dimension;
    }
    get contentPosition() {
      return this._contentPosition;
    }
    onThemeChange(e) {
      this.parent && super.onThemeChange(e);
    }
    create(e, t) {
      this.parent = e, this.titleArea = this.createTitleArea(e, t), this.contentArea = this.createContentArea(e, t), this.partLayout = new BNy(this.options, this.contentArea), this.updateStyles();
    }
    getContainer() {
      return this.parent;
    }
    createTitleArea(e, t) {}
    getTitleArea() {
      return this.titleArea;
    }
    createContentArea(e, t) {}
    getContentArea() {
      return this.contentArea;
    }
    setHeaderArea(e) {
      if (this.headerArea) throw new Error("Header already exists");
      !this.parent || !this.titleArea || (BCe(this.parent, e), e.classList.add("header-or-footer"), e.classList.add("header"), this.headerArea = e, this.partLayout?.setHeaderVisibility(!0), this.relayout());
    }
    setFooterArea(e) {
      if (this.footerArea) throw new Error("Footer already exists");
      !this.parent || !this.titleArea || (this.parent.appendChild(e), e.classList.add("header-or-footer"), e.classList.add("footer"), this.footerArea = e, this.partLayout?.setFooterVisibility(!0), this.relayout());
    }
    removeHeaderArea() {
      this.headerArea && (this.headerArea.remove(), this.headerArea = void 0, this.partLayout?.setHeaderVisibility(!1), this.relayout());
    }
    removeFooterArea() {
      this.footerArea && (this.footerArea.remove(), this.footerArea = void 0, this.partLayout?.setFooterVisibility(!1), this.relayout());
    }
    relayout() {
      this.dimension && this.contentPosition && this.layout(this.dimension.width, this.dimension.height, this.contentPosition.top, this.contentPosition.left);
    }
    layoutContents(e, t) {
      return al(this.partLayout).layout(e, t);
    }
    get onDidChange() {
      return this._onDidChange.event;
    }
    layout(e, t, n, i) {
      this._dimension = new Pc(e, t), this._contentPosition = {
        top: n,
        left: i
      };
    }
    setVisible(e) {
      this._onDidVisibilityChange.fire(e);
    }
  },
  iSr = class rLr {
    constructor(t, n) {
      this.options = t, this.contentArea = n, this.headerVisible = !1, this.footerVisible = !1;
    }
    layout(t, n) {
      let i;
      (typeof this.options.hasTitle == "function" ? this.options.hasTitle() : this.options.hasTitle) ? i = new Pc(t, Math.min(n, rLr.TITLE_HEIGHT)) : i = Pc.None;
      let s;
      this.headerVisible ? s = new Pc(t, Math.min(n, rLr.HEADER_HEIGHT)) : s = Pc.None;
      let o;
      this.footerVisible ? o = new Pc(t, Math.min(n, rLr.Footer_HEIGHT)) : o = Pc.None;
      let a = t;
      this.options && typeof this.options.borderWidth == "function" && (a -= this.options.borderWidth());
      const c = new Pc(a, n - i.height - s.height - o.height);
      return this.contentArea && y3t(this.contentArea, c.width, c.height), {
        headerSize: s,
        titleSize: i,
        contentSize: c,
        footerSize: o
      };
    }
    setFooterVisibility(t) {
      this.footerVisible = t;
    }
    setHeaderVisibility(t) {
      this.headerVisible = t;
    }
  };
iSr.HEADER_HEIGHT = 35, iSr.TITLE_HEIGHT = 35, iSr.Footer_HEIGHT = 35;
var BNy = iSr,
  jia = class extends nXt {
    constructor() {
      super(...arguments), this._parts = new Set();
    }
    get parts() {
      return Array.from(this._parts);
    }
    registerPart(e) {
      return this._parts.add(e), en(() => this.unregisterPart(e));
    }
    unregisterPart(e) {
      this._parts.delete(e);
    }
    getPart(e) {
      return this.getPartByDocument(e.ownerDocument);
    }
    getPartByDocument(e) {
      if (this._parts.size > 1) {
        for (const t of this._parts) if (t.element?.ownerDocument === e) return t;
      }
      return this.mainPart;
    }
    get activePart() {
      return this.getPartByDocument(_C());
    }
  };
I(), e_(), Jt(), Ct(), we(), qn(), Sn(), dn(), nt(), XC(), Vn(), us(), AF(), I(), Jt(), I(), Jt(), I$(), Ct(), we();
var fjn = {
    targetWidth: 900,
    leftMarginRatio: .1909,
    rightMarginRatio: .1909
  },
  Via = {
    type: "distribute"
  };
function Tzp(e) {
  const t = ze(".centered-layout-margin");
  return t.style.height = "100%", e && (t.style.backgroundColor = e.toString()), {
    element: t,
    layout: () => {},
    minimumSize: 60,
    maximumSize: Number.POSITIVE_INFINITY,
    onDidChange: It.None
  };
}
function UNy(e, t) {
  return {
    element: e.element,
    get maximumSize() {
      return e.maximumWidth;
    },
    get minimumSize() {
      return e.minimumWidth;
    },
    onDidChange: It.map(e.onDidChange, n => n && n.width),
    layout: (n, i, r) => e.layout(n, t(), r?.top ?? 0, (r?.left ?? 0) + i)
  };
}
var $Ny = class {
  constructor(e, t, n = {
    ...fjn
  }, i = !1) {
    this.container = e, this.view = t, this.state = n, this.centeredLayoutFixedWidth = i, this.lastLayoutPosition = {
      width: 0,
      height: 0,
      left: 0,
      top: 0
    }, this.didLayout = !1, this.splitViewDisposables = new We(), this._boundarySashes = {}, this.container.appendChild(this.view.element), this.container.style.overflow = "hidden";
  }
  get minimumWidth() {
    return this.splitView ? this.splitView.minimumSize : this.view.minimumWidth;
  }
  get maximumWidth() {
    return this.splitView ? this.splitView.maximumSize : this.view.maximumWidth;
  }
  get minimumHeight() {
    return this.view.minimumHeight;
  }
  get maximumHeight() {
    return this.view.maximumHeight;
  }
  get onDidChange() {
    return this.view.onDidChange;
  }
  get boundarySashes() {
    return this._boundarySashes;
  }
  set boundarySashes(e) {
    this._boundarySashes = e, this.splitView && (this.splitView.orthogonalStartSash = e.top, this.splitView.orthogonalEndSash = e.bottom);
  }
  layout(e, t, n, i) {
    this.lastLayoutPosition = {
      width: e,
      height: t,
      top: n,
      left: i
    }, this.splitView ? (this.splitView.layout(e, this.lastLayoutPosition), (!this.didLayout || this.centeredLayoutFixedWidth) && this.resizeSplitViews()) : this.view.layout(e, t, n, i), this.didLayout = !0;
  }
  resizeSplitViews() {
    if (this.splitView) if (this.centeredLayoutFixedWidth) {
      const e = Math.min(this.lastLayoutPosition.width, this.state.targetWidth),
        t = (this.lastLayoutPosition.width - e) / 2;
      this.splitView.resizeView(0, Math.floor(t)), this.splitView.resizeView(1, e), this.splitView.resizeView(2, Math.ceil(t));
    } else {
      const e = this.state.leftMarginRatio * this.lastLayoutPosition.width,
        t = this.state.rightMarginRatio * this.lastLayoutPosition.width,
        n = this.lastLayoutPosition.width - e - t;
      this.splitView.resizeView(0, e), this.splitView.resizeView(1, n), this.splitView.resizeView(2, t);
    }
  }
  setFixedWidth(e) {
    this.centeredLayoutFixedWidth = e, this.splitView && (this.updateState(), this.resizeSplitViews());
  }
  updateState() {
    this.splitView && (this.state.targetWidth = this.splitView.getViewSize(1), this.state.leftMarginRatio = this.splitView.getViewSize(0) / this.lastLayoutPosition.width, this.state.rightMarginRatio = this.splitView.getViewSize(2) / this.lastLayoutPosition.width);
  }
  isActive() {
    return !!this.splitView;
  }
  styles(e) {
    this.style = e, this.splitView && this.emptyViews && (this.splitView.style(this.style), this.emptyViews[0].element.style.backgroundColor = this.style.background.toString(), this.emptyViews[1].element.style.backgroundColor = this.style.background.toString());
  }
  activate(e) {
    if (e !== this.isActive()) if (e) {
      this.view.element.remove(), this.splitView = new $V(this.container, {
        inverseAltBehavior: !0,
        orientation: Ap.HORIZONTAL,
        styles: this.style
      }), this.splitView.orthogonalStartSash = this.boundarySashes.top, this.splitView.orthogonalEndSash = this.boundarySashes.bottom, this.splitViewDisposables.add(this.splitView.onDidSashChange(() => {
        this.splitView && this.updateState();
      })), this.splitViewDisposables.add(this.splitView.onDidSashReset(() => {
        this.state = {
          ...fjn
        }, this.resizeSplitViews();
      })), this.splitView.layout(this.lastLayoutPosition.width, this.lastLayoutPosition);
      const t = this.style ? this.style.background : void 0;
      this.emptyViews = [Tzp(t), Tzp(t)], this.splitView.addView(this.emptyViews[0], Via, 0), this.splitView.addView(UNy(this.view, () => this.lastLayoutPosition.height), Via, 1), this.splitView.addView(this.emptyViews[1], Via, 2), this.resizeSplitViews();
    } else this.splitView?.el.remove(), this.splitViewDisposables.clear(), this.splitView?.dispose(), this.splitView = void 0, this.emptyViews = void 0, this.container.appendChild(this.view.element), this.view.layout(this.lastLayoutPosition.width, this.lastLayoutPosition.height, this.lastLayoutPosition.top, this.lastLayoutPosition.left);
  }
  isDefault(e) {
    return this.centeredLayoutFixedWidth ? e.targetWidth === fjn.targetWidth : e.leftMarginRatio === fjn.leftMarginRatio && e.rightMarginRatio === fjn.rightMarginRatio;
  }
  dispose() {
    this.splitViewDisposables.dispose(), this.splitView && (this.splitView.dispose(), this.splitView = void 0);
  }
};
ro(), br(), gn(), Tm(), dHe(), ii(), Ct(), we(), Ir(), Sn(), dn(), nt(), XC(), Vn(), oc(), us(), Id(), My(), Tg(), Krt(), $i(), Ul(), ep(), HEe(), I(), BY(), Jt(), CSn(), gn(), I(), pN(), dHe();
var IOe = class {
    constructor(e) {
      this.bcId = e;
    }
  },
  ame = class {
    constructor(e) {
      this.composerId = e;
    }
  },
  HNy = SA.getInstance(),
  WNy = SA.getInstance(),
  Ezp = SA.getInstance();
function Jae() {
  return HNy.hasData(ame.prototype) || WNy.hasData(IOe.prototype);
}
function UIe() {
  if (!Ezp.hasData(sI.prototype)) return !1;
  const e = Ezp.getData(sI.prototype);
  return Array.isArray(e) && e.length > 0 && e.every(t => Rpe(t.identifier.editor.typeId));
}
dHe(), we(), qn(), Ir(), ut(), Sn(), pN(), nt(), Na(), pr(), oc(), us(), di(), My(), bd(), BN(), Ty(), rl(), WI(), Tg(), ea(), Gc(), $i(), HEe();
function Izp(e) {
  return e.getValue("editor.dropIntoEditor.enabled");
}
function xzp(e) {
  return e.shiftKey;
}