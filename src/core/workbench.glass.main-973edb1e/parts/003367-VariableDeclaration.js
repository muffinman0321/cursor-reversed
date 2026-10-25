var HzE = class extends ln {
  constructor() {
    super({
      id: "workbench.action.evenEditorWidthsExcludingAgent",
      title: xt(3518, "Reset Editor Group Sizes (Excluding Agent)"),
      f1: !0,
      category: Zi.View
    });
  }
  async run(t) {
    const e = t.get(wa),
      i = e.getGroups(2).filter(o => {
        const a = o.activeEditor;
        return a ? a.typeId !== iF && a.typeId !== M4o : !0;
      });
    if (i.length < 2) return;
    let r = 0;
    for (const o of i) {
      const a = e.getSize(o);
      r += a.width;
    }
    const s = Math.floor(r / i.length);
    for (let o = 0; o < i.length; o++) {
      const a = i[o],
        l = e.getSize(a),
        c = o === i.length - 1 ? r - s * (i.length - 1) : s;
      e.setSize(a, {
        width: c,
        height: l.height
      });
    }
  }
};
Ht(HzE), E(), qn(), ho(), Xn(), qt(), Ve(), ta(), Lt(), Vi(), Un(), kt(), IW(), er(), jl(), E(), R_(), qn(), B3(), Ns(), ho(), Xn(), bi(), qt(), Ve(), uP(), Ri(), rb(), Lt(), ur(), _d(), Un(), Cbe(), zB(), E(), R_(), qn(), Ve(), Ri(), Lt(), _d(), bd(), Ns(), Nse(), ur(), ao();
var _fe = class extends at {
  constructor(t, e = {
    getWindowsCount: eai,
    getWindows: qte
  }, n, i) {
    super(), this.hostService = n, this.environmentService = i, this.enableWindowFocusOnElementFocus(t), this.enableMultiWindowAwareTimeout(t, e), this.registerFullScreenListeners(t.vscodeWindowId);
  }
  enableWindowFocusOnElementFocus(t) {
    if (_fe.FOCUS_PATCHED_WINDOWS.has(t)) return;
    _fe.FOCUS_PATCHED_WINDOWS.add(t);
    const e = t.HTMLElement.prototype.focus,
      n = this.hostService,
      i = this.environmentService;
    t.HTMLElement.prototype.focus = function (r) {
      _fe.onElementFocus(Qr(this), n, i), e.apply(this, [r]);
    };
  }
  static onElementFocus(t, e, n) {
    const i = al();
    if (i !== t && i.document.hasFocus()) {
      if (Mse(i) && t === Ut) return;
      t.focus(), !n.extensionTestsLocationURI && !t.document.hasFocus() && e.focus(t);
    }
  }
  enableMultiWindowAwareTimeout(t, e = {
    getWindowsCount: eai,
    getWindows: qte
  }) {
    const n = t.setTimeout;
    Object.defineProperty(t, "vscodeOriginalSetTimeout", {
      get: () => n
    });
    const i = t.clearTimeout;
    Object.defineProperty(t, "vscodeOriginalClearTimeout", {
      get: () => i
    }), t.setTimeout = function (r, s = 0, ...o) {
      if (e.getWindowsCount() === 1 || typeof r == "string" || s === 0) return n.apply(this, [r, s, ...o]);
      const a = new Pt(),
        l = _fe.TIMEOUT_HANDLES++;
      _fe.TIMEOUT_DISPOSABLES.set(l, a);
      const c = aZ(r, () => {
        _fe.TIMEOUT_DISPOSABLES.deleteAndDispose(l);
      });
      for (const {
        window: u,
        disposables: d
      } of e.getWindows()) {
        if (Mse(u) && u.document.visibilityState === "hidden") continue;
        let h = !1;
        const p = u.vscodeOriginalSetTimeout.apply(this, [(...g) => {
            h || c(...g);
          }, s, ...o]),
          f = On(() => {
            h = !0, u.vscodeOriginalClearTimeout(p), a.deleteAndLeak(f), d.deleteAndLeak(f);
          });
        d.add(f), a.add(f);
      }
      return l;
    }, t.clearTimeout = function (r) {
      typeof r == "number" && _fe.TIMEOUT_DISPOSABLES.has(r) ? _fe.TIMEOUT_DISPOSABLES.deleteAndDispose(r) : i.apply(this, [r]);
    };
  }
  registerFullScreenListeners(t) {
    this._register(this.hostService.onDidChangeFullScreen(({
      windowId: e,
      fullscreen: n
    }) => {
      if (e === t) {
        const i = the(t);
        i && Uoi(n, i.window);
      }
    }));
  }
  static async confirmOnShutdown(t, e) {
    const n = t.get(ud),
      i = t.get(fi),
      r = t.get(cs),
      s = D(e === 2 ? vr ? 4017 : 4018 : 4019, null),
      o = D(e === 2 ? vr ? 4020 : 4021 : 4022, null),
      a = !r.isGlass,
      l = await n.confirm({
        message: s,
        primaryButton: o,
        checkbox: a ? {
          label: D(4023, null)
        } : void 0
      });
    return a && l.confirmed && l.checkboxChecked && (await i.updateValue("window.confirmBeforeClose", "never")), l.confirmed;
  }
};
_fe.TIMEOUT_HANDLES = Number.MIN_SAFE_INTEGER, _fe.TIMEOUT_DISPOSABLES = new ua(), _fe.FOCUS_PATCHED_WINDOWS = new WeakSet(), _fe = Ae([F(2, Ec), F(3, cs)], _fe), ao(), bd(), Iv(), E(), kt();
var Yjc = Qn("auxiliaryWindowService"),
  pQe = (t => (t[t.Maximized = 0] = "Maximized", t[t.Normal = 1] = "Normal", t[t.Fullscreen = 2] = "Fullscreen", t))(pQe || {}),
  N3t = Yjc,
  WzE = new ed(fss.width, fss.height),
  rYs = class extends _fe {
    constructor(t, e, n, i, r, s, o = !1) {
      super(t, void 0, r, s), this.window = t, this.container = e, this.configurationService = i, this.supplemental = o, this._onWillLayout = this._register(new Ze()), this.onWillLayout = this._onWillLayout.event, this._onDidLayout = this._register(new Ze()), this.onDidLayout = this._onDidLayout.event, this._onBeforeUnload = this._register(new Ze()), this.onBeforeUnload = this._onBeforeUnload.event, this._onUnload = this._register(new Ze()), this.onUnload = this._onUnload.event, this._onWillDispose = this._register(new Ze()), this.onWillDispose = this._onWillDispose.event, this.whenStylesHaveLoaded = n.wait().then(() => {}), this.contentContainer = e.querySelector(".auxiliary-window-content") || e, this.registerListeners();
    }
    registerListeners() {
      this._register(si(this.window, Mr.BEFORE_UNLOAD, t => this.handleBeforeUnload(t))), this._register(si(this.window, Mr.UNLOAD, () => this.handleUnload())), this._register(si(this.window, "unhandledrejection", t => {
        Sr(t.reason), t.preventDefault();
      })), this._register(si(this.window, Mr.RESIZE, () => this.layout())), this._register(si(this.container, Mr.SCROLL, () => this.container.scrollTop = 0)), ih ? (this._register(si(this.container, Mr.DROP, t => Md.stop(t, !0))), this._register(si(this.container, Mr.WHEEL, t => t.preventDefault(), {
        passive: !1
      })), this._register(si(this.container, Mr.CONTEXT_MENU, t => Md.stop(t, !0)))) : (this._register(si(this.window.document.body, Mr.DRAG_OVER, t => Md.stop(t))), this._register(si(this.window.document.body, Mr.DROP, t => Md.stop(t))));
    }
    handleBeforeUnload(t) {
      if (this.supplemental) return;
      let e;
      if (this._onBeforeUnload.fire({
        veto(r) {
          r && (e = r);
        }
      }), e) {
        this.handleVetoBeforeClose(t, e);
        return;
      }
      const n = this.configurationService.getValue("window.confirmBeforeClose");
      (n === "always" || n === "keyboardOnly" && Pve.getInstance().isModifierPressed) && this.confirmBeforeClose(t);
    }
    handleVetoBeforeClose(t, e) {
      this.preventUnload(t);
    }
    preventUnload(t) {
      t.preventDefault(), t.returnValue = D(12246, null);
    }
    confirmBeforeClose(t) {
      this.preventUnload(t);
    }
    handleUnload() {
      this._onUnload.fire();
    }
    layout() {
      const t = ehe(this.window.document.body, WzE, this.container);
      this._onWillLayout.fire(t), this._onDidLayout.fire(t);
    }
    createState() {
      return {
        bounds: {
          x: this.window.screenX,
          y: this.window.screenY,
          width: this.window.outerWidth,
          height: this.window.outerHeight
        },
        zoomLevel: Ave(this.window)
      };
    }
    dispose() {
      this._store.isDisposed || (this._onWillDispose.fire(), super.dispose());
    }
  };
rYs = Ae([F(3, fi), F(4, Ec), F(5, cs)], rYs);
function GzE(t, e) {
  const n = (a, l) => e.createElement(a, l),
    i = (a, l, c) => e.createElementNS(a, l, c),
    r = a => e.createTextNode(a),
    s = a => e.createComment(a),
    o = () => e.createDocumentFragment();
  t.createElement = n, t.createElementNS = i, t.createTextNode = r, t.createComment = s, t.createDocumentFragment = o;
}
var Wpt = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.layoutService = t, this.dialogService = e, this.configurationService = n, this.hostService = i, this.environmentService = r, this._onDidOpenAuxiliaryWindow = this._register(new Ze()), this.onDidOpenAuxiliaryWindow = this._onDidOpenAuxiliaryWindow.event, this.windows = new Map();
  }
  async open(t) {
    ad("code/auxiliaryWindow/willOpen");
    const e = await this.openWindow(t);
    if (!e) throw new Error(D(12247, null));
    const n = await this.resolveWindowId(e);
    $hd(e, n);
    const i = new Pt(),
      {
        container: r,
        stylesLoaded: s
      } = this.createContainer(e, i, t),
      o = Grs();
    pV.set(e, o), r.appendChild(o);
    const a = this.createAuxiliaryWindow(e, r, s, t),
      l = new Pt();
    this.windows.set(e.vscodeWindowId, a), l.add(On(() => this.windows.delete(e.vscodeWindowId)));
    const c = new Pt();
    return sn.once(a.onWillDispose)(() => {
      e.close(), i.dispose(), l.dispose(), c.dispose(), pV.delete(e);
    }), l.add(qXd(e)), t?.supplemental !== !0 && this._onDidOpenAuxiliaryWindow.fire({
      window: a,
      disposables: c
    }), ad("code/auxiliaryWindow/didOpen"), a;
  }
  createAuxiliaryWindow(t, e, n, i) {
    return new rYs(t, e, n, this.configurationService, this.hostService, this.environmentService, i?.supplemental === !0);
  }
  async openWindow(t) {
    const e = al(),
      n = {
        x: e.screenX,
        y: e.screenY,
        width: e.outerWidth,
        height: e.outerHeight
      },
      i = Math.max(t?.bounds?.width ?? Wpt.DEFAULT_SIZE.width, rAn.WIDTH),
      r = Math.max(t?.bounds?.height ?? Wpt.DEFAULT_SIZE.height, rAn.HEIGHT);
    let s = {
      x: t?.bounds?.x ?? n.x + n.width / 2 - i / 2,
      y: t?.bounds?.y ?? n.y + n.height / 2 - r / 2,
      width: i,
      height: r
    };
    !t?.bounds && s.x === n.x && s.y === n.y && (s = {
      ...s,
      x: s.x + 30,
      y: s.y + 30
    });
    const o = xm(["popup=yes", `left=${s.x}`, `top=${s.y}`, `width=${s.width}`, `height=${s.height}`, t?.nativeTitlebar ? "window-native-titlebar=yes" : void 0, t?.disableFullscreen ? "window-disable-fullscreen=yes" : void 0, t?.glassVibrancy ? "window-glass-vibrancy=yes" : void 0, t?.supplemental ? "window-supplemental=yes" : void 0, t?.mode === pQe.Maximized ? "window-maximized=yes" : void 0, t?.mode === pQe.Fullscreen ? "window-fullscreen=yes" : void 0]),
      a = Ut.open(_Mo ? "" : "about:blank", void 0, o.join(","));
    return !a && ih ? (await this.dialogService.prompt({
      type: Wa.Warning,
      message: D(12248, null),
      detail: D(12249, null),
      buttons: [{
        label: D(12250, null),
        run: () => this.openWindow(t)
      }],
      cancelButton: !0
    })).result : a?.window;
  }
  async resolveWindowId(t) {
    return Wpt.WINDOW_IDS++;
  }
  createContainer(t, e, n) {
    GzE(t.document, Ut.document), this.applyMeta(t);
    const {
        stylesLoaded: i
      } = this.applyCSS(t, e, n),
      r = this.applyHTML(t, e, n);
    return {
      stylesLoaded: i,
      container: r
    };
  }
  applyMeta(t) {
    for (const n of ['meta[charset="utf-8"]', 'meta[http-equiv="Content-Security-Policy"]', 'meta[name="viewport"]', 'meta[name="theme-color"]']) {
      const i = Ut.document.querySelector(n);
      if (i) {
        const r = DXd(t.document.head);
        if (zVo(i, r), n === 'meta[http-equiv="Content-Security-Policy"]') {
          const s = r.getAttribute("content");
          s && r.setAttribute("content", s.replace(/(script-src[^\;]*)/, "script-src 'none'"));
        }
      }
    }
    const e = Ut.document.querySelector('link[rel="icon"]');
    if (e) {
      const n = Gl1(t.document.head);
      zVo(e, n);
    }
  }
  applyCSS(t, e, n) {
    ad("code/auxiliaryWindow/willApplyCSS");
    const i = new Map(),
      r = n?.eagerStyles === !0,
      s = new b8();
    s.wait().then(() => ad("code/auxiliaryWindow/didLoadCSSStyles"));
    const o = e.add(new Pt());
    let a = 0,
      l = !1;
    function c() {
      l || (l = !0, s.open());
    }
    function u() {
      --a === 0 && (o.dispose(), c());
    }
    function d(h) {
      if (Al1(h)) return;
      const p = t.document.head.appendChild(h.cloneNode(!0));
      h.tagName.toLowerCase() === "link" && (a++, o.add(si(p, "load", u)), o.add(si(p, "error", u))), i.set(h, p);
    }
    a++;
    try {
      for (const h of Ut.document.head.querySelectorAll('link[rel="stylesheet"], style')) d(h);
    } finally {
      u();
    }
    return e.add(Rl1(t)), e.add(aoe.observe(Ut.document.head, e, {
      childList: !0,
      subtree: !0
    })(h => {
      for (const p of h) if (!(p.type !== "childList" || p.target.nodeName.toLowerCase() === "title" || p.target.nodeName.toLowerCase() === "script" || p.target.nodeName.toLowerCase() === "meta")) {
        for (const f of p.addedNodes) if (Vc(f) && (f.tagName.toLowerCase() === "style" || f.tagName.toLowerCase() === "link")) d(f);else if (f.nodeType === Node.TEXT_NODE && f.parentNode) {
          const g = i.get(f.parentNode);
          g && (g.textContent = f.textContent);
        }
        for (const f of p.removedNodes) {
          const g = i.get(f);
          g && (g.parentNode?.removeChild(g), i.delete(f));
        }
      }
    })), ad("code/auxiliaryWindow/didApplyCSS"), r && c(), {
      stylesLoaded: s
    };
  }
  applyHTML(t, e, n) {
    ad("code/auxiliaryWindow/willApplyHTML");
    const i = wi("div", {
      role: "application"
    });
    return RXd(i, 0, 0, 0, 0, "relative"), i.style.display = "flex", i.style.height = "100%", i.style.flexDirection = "column", t.document.body.append(i), e.add(VVo(Ut.document.documentElement, t.document.documentElement)), e.add(VVo(Ut.document.body, t.document.body)), n?.supplemental !== !0 && e.add(VVo(this.layoutService.mainContainer, i, ["class"])), ad("code/auxiliaryWindow/didApplyHTML"), i;
  }
  getWindow(t) {
    return this.windows.get(t);
  }
};
Wpt.DEFAULT_SIZE = fss, Wpt.WINDOW_IDS = fD(Ut) + 1, Wpt = Ae([F(0, Td), F(1, ud), F(2, fi), F(3, Ec), F(4, cs)], Wpt), Cn(N3t, Wpt, 2), Nd(), $o(), E(), qn(), qt(), Ve(), Eo(), nTl();
var DUn = class extends dMi {
    constructor(t, e, n, i, r) {
      super(t, n, i), this.options = e, this.layoutService = r, this._onDidVisibilityChange = this._register(new Ze()), this.onDidVisibilityChange = this._onDidVisibilityChange.event, this._onDidChange = this._register(new Ze()), this._register(r.registerPart(this));
    }
    get dimension() {
      return this._dimension;
    }
    get contentPosition() {
      return this._contentPosition;
    }
    onThemeChange(t) {
      this.parent && super.onThemeChange(t);
    }
    create(t, e) {
      this.parent = t, this.titleArea = this.createTitleArea(t, e), this.contentArea = this.createContentArea(t, e), this.partLayout = new qzE(this.options, this.contentArea), this.updateStyles();
    }
    getContainer() {
      return this.parent;
    }
    createTitleArea(t, e) {}
    getTitleArea() {
      return this.titleArea;
    }
    createContentArea(t, e) {}
    getContentArea() {
      return this.contentArea;
    }
    setHeaderArea(t) {
      if (this.headerArea) throw new Error("Header already exists");
      !this.parent || !this.titleArea || (eHe(this.parent, t), t.classList.add("header-or-footer"), t.classList.add("header"), this.headerArea = t, this.partLayout?.setHeaderVisibility(!0), this.relayout());
    }
    setFooterArea(t) {
      if (this.footerArea) throw new Error("Footer already exists");
      !this.parent || !this.titleArea || (this.parent.appendChild(t), t.classList.add("header-or-footer"), t.classList.add("footer"), this.footerArea = t, this.partLayout?.setFooterVisibility(!0), this.relayout());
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
    layoutContents(t, e) {
      return Pd(this.partLayout).layout(t, e);
    }
    get onDidChange() {
      return this._onDidChange.event;
    }
    layout(t, e, n, i) {
      this._dimension = new ed(t, e), this._contentPosition = {
        top: n,
        left: i
      };
    }
    setVisible(t) {
      this._onDidVisibilityChange.fire(t);
    }
  },
  sYs = class aoo {
    constructor(e, n) {
      this.options = e, this.contentArea = n, this.headerVisible = !1, this.footerVisible = !1;
    }
    layout(e, n) {
      let i;
      (typeof this.options.hasTitle == "function" ? this.options.hasTitle() : this.options.hasTitle) ? i = new ed(e, Math.min(n, aoo.TITLE_HEIGHT)) : i = ed.None;
      let s;
      this.headerVisible ? s = new ed(e, Math.min(n, aoo.HEADER_HEIGHT)) : s = ed.None;
      let o;
      this.footerVisible ? o = new ed(e, Math.min(n, aoo.Footer_HEIGHT)) : o = ed.None;
      let a = e;
      this.options && typeof this.options.borderWidth == "function" && (a -= this.options.borderWidth());
      const l = new ed(a, n - i.height - s.height - o.height);
      return this.contentArea && Qoi(this.contentArea, l.width, l.height), {
        headerSize: s,
        titleSize: i,
        contentSize: l,
        footerSize: o
      };
    }
    setFooterVisibility(e) {
      this.footerVisible = e;
    }
    setHeaderVisibility(e) {
      this.headerVisible = e;
    }
  };
sYs.HEADER_HEIGHT = 35, sYs.TITLE_HEIGHT = 35, sYs.Footer_HEIGHT = 35;
var qzE = sYs,
  vwb = class extends dMi {
    constructor() {
      super(...arguments), this._parts = new Set();
    }
    get parts() {
      return Array.from(this._parts);
    }
    registerPart(t) {
      return this._parts.add(t), On(() => this.unregisterPart(t));
    }
    unregisterPart(t) {
      this._parts.delete(t);
    }
    getPart(t) {
      return this.getPartByDocument(t.ownerDocument);
    }
    getPartByDocument(t) {
      if (this._parts.size > 1) {
        for (const e of this._parts) if (e.element?.ownerDocument === t) return e;
      }
      return this.mainPart;
    }
    get activePart() {
      return this.getPartByDocument(bE());
    }
  };
E(), R_(), qn(), qt(), Ve(), Ri(), ur(), Vi(), kt(), IW(), er(), jl(), zB(), E(), qn(), E(), qn(), wRe(), qt(), Ve();
var fVi = {
    targetWidth: 900,
    leftMarginRatio: .1909,
    rightMarginRatio: .1909
  },
  Xjc = {
    type: "distribute"
  };
function _wb(t) {
  const e = wi(".centered-layout-margin");
  return e.style.height = "100%", t && (e.style.backgroundColor = t.toString()), {
    element: e,
    layout: () => {},
    minimumSize: 60,
    maximumSize: Number.POSITIVE_INFINITY,
    onDidChange: sn.None
  };
}
function zzE(t, e) {
  return {
    element: t.element,
    get maximumSize() {
      return t.maximumWidth;
    },
    get minimumSize() {
      return t.minimumWidth;
    },
    onDidChange: sn.map(t.onDidChange, n => n && n.width),
    layout: (n, i, r) => t.layout(n, e(), r?.top ?? 0, (r?.left ?? 0) + i)
  };
}
var VzE = class {
  constructor(t, e, n = {
    ...fVi
  }, i = !1) {
    this.container = t, this.view = e, this.state = n, this.centeredLayoutFixedWidth = i, this.lastLayoutPosition = {
      width: 0,
      height: 0,
      left: 0,
      top: 0
    }, this.didLayout = !1, this.splitViewDisposables = new Pt(), this._boundarySashes = {}, this.container.appendChild(this.view.element), this.container.style.overflow = "hidden";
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
  set boundarySashes(t) {
    this._boundarySashes = t, this.splitView && (this.splitView.orthogonalStartSash = t.top, this.splitView.orthogonalEndSash = t.bottom);
  }
  layout(t, e, n, i) {
    this.lastLayoutPosition = {
      width: t,
      height: e,
      top: n,
      left: i
    }, this.splitView ? (this.splitView.layout(t, this.lastLayoutPosition), (!this.didLayout || this.centeredLayoutFixedWidth) && this.resizeSplitViews()) : this.view.layout(t, e, n, i), this.didLayout = !0;
  }
  resizeSplitViews() {
    if (this.splitView) if (this.centeredLayoutFixedWidth) {
      const t = Math.min(this.lastLayoutPosition.width, this.state.targetWidth),
        e = (this.lastLayoutPosition.width - t) / 2;
      this.splitView.resizeView(0, Math.floor(e)), this.splitView.resizeView(1, t), this.splitView.resizeView(2, Math.ceil(e));
    } else {
      const t = this.state.leftMarginRatio * this.lastLayoutPosition.width,
        e = this.state.rightMarginRatio * this.lastLayoutPosition.width,
        n = this.lastLayoutPosition.width - t - e;
      this.splitView.resizeView(0, t), this.splitView.resizeView(1, n), this.splitView.resizeView(2, e);
    }
  }
  setFixedWidth(t) {
    this.centeredLayoutFixedWidth = t, this.splitView && (this.updateState(), this.resizeSplitViews());
  }
  updateState() {
    this.splitView && (this.state.targetWidth = this.splitView.getViewSize(1), this.state.leftMarginRatio = this.splitView.getViewSize(0) / this.lastLayoutPosition.width, this.state.rightMarginRatio = this.splitView.getViewSize(2) / this.lastLayoutPosition.width);
  }
  isActive() {
    return !!this.splitView;
  }
  styles(t) {
    this.style = t, this.splitView && this.emptyViews && (this.splitView.style(this.style), this.emptyViews[0].element.style.backgroundColor = this.style.background.toString(), this.emptyViews[1].element.style.backgroundColor = this.style.background.toString());
  }
  activate(t) {
    if (t !== this.isActive()) if (t) {
      this.view.element.remove(), this.splitView = new kRe(this.container, {
        inverseAltBehavior: !0,
        orientation: D_.HORIZONTAL,
        styles: this.style
      }), this.splitView.orthogonalStartSash = this.boundarySashes.top, this.splitView.orthogonalEndSash = this.boundarySashes.bottom, this.splitViewDisposables.add(this.splitView.onDidSashChange(() => {
        this.splitView && this.updateState();
      })), this.splitViewDisposables.add(this.splitView.onDidSashReset(() => {
        this.state = {
          ...fVi
        }, this.resizeSplitViews();
      })), this.splitView.layout(this.lastLayoutPosition.width, this.lastLayoutPosition);
      const e = this.style ? this.style.background : void 0;
      this.emptyViews = [_wb(e), _wb(e)], this.splitView.addView(this.emptyViews[0], Xjc, 0), this.splitView.addView(zzE(this.view, () => this.lastLayoutPosition.height), Xjc, 1), this.splitView.addView(this.emptyViews[1], Xjc, 2), this.resizeSplitViews();
    } else this.splitView?.el.remove(), this.splitViewDisposables.clear(), this.splitView?.dispose(), this.splitView = void 0, this.emptyViews = void 0, this.container.appendChild(this.view.element), this.view.layout(this.lastLayoutPosition.width, this.lastLayoutPosition.height, this.lastLayoutPosition.top, this.lastLayoutPosition.left);
  }
  isDefault(t) {
    return this.centeredLayoutFixedWidth ? t.targetWidth === fVi.targetWidth : t.leftMarginRatio === fVi.leftMarginRatio && t.rightMarginRatio === fVi.rightMarginRatio;
  }
  dispose() {
    this.splitViewDisposables.dispose(), this.splitView && (this.splitView.dispose(), this.splitView = void 0);
  }
};
Ns(), ho(), Xn(), pb(), gct(), bi(), qt(), Ve(), Eo(), ur(), Vi(), kt(), IW(), er(), Ip(), jl(), ug(), L2(), Bg(), vxt(), $o(), bd(), Iv(), PTe(), c9e(), E(), v0e(), qn(), QRr(), Xn(), d3n(), gct(), Ve(), Ri(), Eo(), Lt(), ur(), dO(), kt(), Ja(), To(), Ip(), jl(), wr(), L2(), dk(), mI(), K9e(), g1(), Hl(), C2(), Bg(), Ss(), Nd(), $o(), PTe(), c9e();
function bwb(t) {
  return t.getValue("editor.dropIntoEditor.enabled");
}
function ywb(t) {
  return t.shiftKey;
}