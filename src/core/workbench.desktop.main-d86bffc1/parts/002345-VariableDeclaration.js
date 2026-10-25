var pQ = (e => (e.Jump = "jump", e.Accept = "accept", e.Inactive = "inactive", e))(pQ || {}),
  qDp = class {
    constructor(e, t, n) {
      this._model = e, this.inlineEdit = t, this.tabAction = n, this.action = this.inlineEdit.inlineCompletion.action, this.displayName = this.inlineEdit.inlineCompletion.source.provider.displayName ?? k(1360, null), this.extensionCommands = this.inlineEdit.inlineCompletion.source.inlineCompletions.commands ?? [], this.showCollapsed = this._model.showCollapsed;
    }
    accept() {
      this._model.accept();
    }
    jump() {
      this._model.jump();
    }
    abort(e) {
      console.error(e), this._model.stop();
    }
    handleInlineEditShown() {
      this._model.handleInlineEditShown(this.inlineEdit.inlineCompletion);
    }
  },
  EIb = class {
    constructor(e) {
      this._model = e, this.onDidAccept = this._model.onDidAccept, this.inAcceptFlow = this._model.inAcceptFlow, this.inPartialAcceptFlow = this._model.inPartialAcceptFlow;
    }
  },
  IIb = class {
    constructor(e, t, n, i) {
      this.lineRange = n;
      const r = fR(e),
        s = Os(this, o => r.isFocused.read(o) && t.inlineCompletionState.read(o)?.inlineCompletion?.sourceInlineCompletion.showInlineEditMenu ? pQ.Accept : pQ.Inactive);
      this.model = new qDp(t, new VDp(new bXe(""), new wee([]), t.primaryPosition.get(), i.source.inlineCompletions.commands ?? [], i.inlineCompletion), s);
    }
  };
I(), Jre(), ii(), Ct(), we(), Ya(), nt(), iG(), bA(), rr(), tG(), lve(), Due(), Av(), I(), Jt(), NE(), gn(), Si(), ii(), we(), Ya(), Yfe(), Hp(), yu(), nt(), Vn(), HP(), us(), z5t(), Fet(), uR(), I(), we(), Ih(), I(), Jt(), r0e(), br(), we(), Ar(), hls(), E$(), ya(), HCe(), tXe(), Nft(), Ct();
var zgr = class QZm {
    constructor(t, n, i, r = null) {
      this.startLineNumbers = t, this.endLineNumbers = n, this.lastLineRelativePosition = i, this.showEndForLine = r;
    }
    equals(t) {
      return !!t && this.lastLineRelativePosition === t.lastLineRelativePosition && this.showEndForLine === t.showEndForLine && nh(this.startLineNumbers, t.startLineNumbers) && nh(this.endLineNumbers, t.endLineNumbers);
    }
    static get Empty() {
      return new QZm([], [], 0);
    }
  },
  zDp = i0e("stickyScrollViewLayer", {
    createHTML: e => e
  }),
  ozo = "data-sticky-line-index",
  KDp = "data-sticky-is-line",
  xIb = "data-sticky-is-line-number",
  YDp = "data-sticky-is-folding-icon",
  AIb = class extends Ee {
    constructor(e) {
      super(), this._foldingIconStore = new We(), this._rootDomNode = document.createElement("div"), this._lineNumbersDomNode = document.createElement("div"), this._linesDomNodeScrollable = document.createElement("div"), this._linesDomNode = document.createElement("div"), this._renderedStickyLines = [], this._lineNumbers = [], this._lastLineRelativePosition = 0, this._minContentWidthInPx = 0, this._isOnGlyphMargin = !1, this._height = -1, this._onDidChangeStickyScrollHeight = this._register(new be()), this.onDidChangeStickyScrollHeight = this._onDidChangeStickyScrollHeight.event, this._editor = e, this._lineHeight = e.getOption(68), this._lineNumbersDomNode.className = "sticky-widget-line-numbers", this._lineNumbersDomNode.setAttribute("role", "none"), this._linesDomNode.className = "sticky-widget-lines", this._linesDomNode.setAttribute("role", "list"), this._linesDomNodeScrollable.className = "sticky-widget-lines-scrollable", this._linesDomNodeScrollable.appendChild(this._linesDomNode), this._rootDomNode.className = "sticky-widget", this._rootDomNode.classList.toggle("peek", e instanceof M6), this._rootDomNode.appendChild(this._lineNumbersDomNode), this._rootDomNode.appendChild(this._linesDomNodeScrollable), this._setHeight(0);
      const t = () => {
        this._linesDomNode.style.left = this._editor.getOption(120).scrollWithEditor ? `-${this._editor.getScrollLeft()}px` : "0px";
      };
      this._register(this._editor.onDidChangeConfiguration(n => {
        n.hasChanged(120) && t(), n.hasChanged(68) && (this._lineHeight = this._editor.getOption(68));
      })), this._register(this._editor.onDidScrollChange(n => {
        n.scrollLeftChanged && t(), n.scrollWidthChanged && this._updateWidgetWidth();
      })), this._register(this._editor.onDidChangeModel(() => {
        t(), this._updateWidgetWidth();
      })), this._register(this._foldingIconStore), t(), this._register(this._editor.onDidLayoutChange(n => {
        this._updateWidgetWidth();
      })), this._updateWidgetWidth();
    }
    get height() {
      return this._height;
    }
    get lineNumbers() {
      return this._lineNumbers;
    }
    get lineNumberCount() {
      return this._lineNumbers.length;
    }
    getRenderedStickyLine(e) {
      return this._renderedStickyLines.find(t => t.lineNumber === e);
    }
    getCurrentLines() {
      return this._lineNumbers;
    }
    setState(e, t, n) {
      if (n === void 0 && (!this._previousState && !e || this._previousState && this._previousState.equals(e))) return;
      const i = this._isWidgetHeightZero(e),
        r = i ? void 0 : e,
        s = i ? 0 : this._findLineToRebuildWidgetFrom(e, n);
      this._renderRootNode(r, t, s), this._previousState = e;
    }
    _isWidgetHeightZero(e) {
      if (!e) return !0;
      const t = e.startLineNumbers.length * this._lineHeight + e.lastLineRelativePosition;
      if (t > 0) {
        this._lastLineRelativePosition = e.lastLineRelativePosition;
        const n = [...e.startLineNumbers];
        e.showEndForLine !== null && (n[e.showEndForLine] = e.endLineNumbers[e.showEndForLine]), this._lineNumbers = n;
      } else this._lastLineRelativePosition = 0, this._lineNumbers = [];
      return t === 0;
    }
    _findLineToRebuildWidgetFrom(e, t) {
      if (!e || !this._previousState) return 0;
      if (t !== void 0) return t;
      const n = this._previousState,
        i = e.startLineNumbers.findIndex(r => !n.startLineNumbers.includes(r));
      return i === -1 ? 0 : i;
    }
    _updateWidgetWidth() {
      const e = this._editor.getLayoutInfo(),
        t = e.contentLeft;
      this._lineNumbersDomNode.style.width = `${t}px`, this._linesDomNodeScrollable.style.setProperty("--vscode-editorStickyScroll-scrollableWidth", `${this._editor.getScrollWidth() - e.verticalScrollbarWidth}px`), this._rootDomNode.style.width = `${e.width - e.verticalScrollbarWidth}px`;
    }
    _clearStickyLinesFromLine(e) {
      this._foldingIconStore.clear();
      for (let t = e; t < this._renderedStickyLines.length; t++) {
        const n = this._renderedStickyLines[t];
        n.lineNumberDomNode.remove(), n.lineDomNode.remove();
      }
      this._renderedStickyLines = this._renderedStickyLines.slice(0, e);
    }
    _useFoldingOpacityTransition(e) {
      this._lineNumbersDomNode.style.setProperty("--vscode-editorStickyScroll-foldingOpacityTransition", `opacity ${e ? .5 : 0}s`);
    }
    _setFoldingIconsVisibility(e) {
      for (const t of this._renderedStickyLines) {
        const n = t.foldingIcon;
        n && n.setVisible(e ? !0 : n.isCollapsed);
      }
    }
    async _renderRootNode(e, t, n) {
      if (this._clearStickyLinesFromLine(n), !e) {
        this._setHeight(0);
        return;
      }
      for (const o of this._renderedStickyLines) this._updatePosition(o);
      const i = this._editor.getLayoutInfo(),
        r = this._lineNumbers.slice(n);
      for (const [o, a] of r.entries()) {
        const c = this._renderChildNode(o + n, a, t, i);
        c && (this._linesDomNode.appendChild(c.lineDomNode), this._lineNumbersDomNode.appendChild(c.lineNumberDomNode), this._renderedStickyLines.push(c));
      }
      t && (this._setFoldingHoverListeners(), this._useFoldingOpacityTransition(!this._isOnGlyphMargin));
      const s = this._lineNumbers.length * this._lineHeight + this._lastLineRelativePosition;
      this._setHeight(s), this._rootDomNode.style.marginLeft = "0px", this._minContentWidthInPx = this._renderedStickyLines.length === 0 ? 0 : Math.max(...this._renderedStickyLines.map(o => o.scrollWidth)) + i.verticalScrollbarWidth, this._editor.layoutOverlayWidget(this);
    }
    _setHeight(e) {
      this._height !== e && (this._height = e, this._height === 0 ? this._rootDomNode.style.display = "none" : (this._rootDomNode.style.display = "block", this._lineNumbersDomNode.style.height = `${this._height}px`, this._linesDomNodeScrollable.style.height = `${this._height}px`, this._rootDomNode.style.height = `${this._height}px`), this._onDidChangeStickyScrollHeight.fire({
        height: this._height
      }));
    }
    _setFoldingHoverListeners() {
      this._editor.getOption(115) === "mouseover" && (this._foldingIconStore.add(Yt(this._lineNumbersDomNode, On.MOUSE_ENTER, () => {
        this._isOnGlyphMargin = !0, this._setFoldingIconsVisibility(!0);
      })), this._foldingIconStore.add(Yt(this._lineNumbersDomNode, On.MOUSE_LEAVE, () => {
        this._isOnGlyphMargin = !1, this._useFoldingOpacityTransition(!0), this._setFoldingIconsVisibility(!1);
      })));
    }
    _renderChildNode(e, t, n, i) {
      const r = this._editor._getViewModel();
      if (!r || t > r.model.getLineCount()) return;
      const s = r.coordinatesConverter.convertModelPositionToViewPosition(new Yn(t, 1)).lineNumber,
        o = r.getViewLineRenderingData(s),
        a = this._editor.getOption(69);
      let c;
      try {
        c = XW.filter(o.inlineDecorations, s, o.minColumn, o.maxColumn);
      } catch {
        c = [];
      }
      const l = this._lineHeight,
        u = new nXe(!0, !0, o.content, o.continuesWithWrappedLine, o.isBasicASCII, o.containsRTL, 0, o.tokens, c, o.tabSize, o.startVisibleColumn, 1, 1, 1, 500, "none", !0, !0, null),
        h = new Jfe(2e3),
        p = Lft(u, h);
      let g;
      zDp ? g = zDp.createHTML(h.build()) : g = h.build();
      const f = document.createElement("span");
      f.setAttribute(ozo, String(e)), f.setAttribute(KDp, ""), f.setAttribute("role", "listitem"), f.tabIndex = 0, f.className = "sticky-line-content", f.classList.add(`stickyLine${t}`), f.style.lineHeight = `${l}px`, f.innerHTML = g;
      const v = document.createElement("span");
      v.setAttribute(ozo, String(e)), v.setAttribute(xIb, ""), v.className = "sticky-line-number", v.style.lineHeight = `${l}px`;
      const b = i.contentLeft;
      v.style.width = `${b}px`;
      const y = document.createElement("span");
      a.renderType === 1 || a.renderType === 3 && t % 10 === 0 ? y.innerText = t.toString() : a.renderType === 2 && (y.innerText = Math.abs(t - this._editor.getPosition().lineNumber).toString()), y.className = "sticky-line-number-inner", y.style.width = `${i.lineNumbersWidth}px`, y.style.paddingLeft = `${i.lineNumbersLeft}px`, v.appendChild(y);
      const w = this._renderFoldingIconForLine(n, t);
      w && (v.appendChild(w.domNode), w.domNode.style.left = `${i.lineNumbersWidth + i.lineNumbersLeft}px`), this._editor.applyFontInfo(f), this._editor.applyFontInfo(v), v.style.lineHeight = `${l}px`, f.style.lineHeight = `${l}px`, v.style.height = `${l}px`, f.style.height = `${l}px`;
      const E = new RIb(e, t, f, v, w, p.characterMapping, f.scrollWidth, l);
      return this._updatePosition(E);
    }
    _updatePosition(e) {
      const t = e.index,
        n = e.lineDomNode,
        i = e.lineNumberDomNode;
      if (t === this._lineNumbers.length - 1) {
        n.style.zIndex = "0", i.style.zIndex = "0";
        const o = `${t * this._lineHeight + this._lastLineRelativePosition + (e.foldingIcon?.isCollapsed ? 1 : 0)}px`;
        n.style.top = o, i.style.top = o;
      } else {
        n.style.zIndex = "1", i.style.zIndex = "1";
        const o = `${t * this._lineHeight}px`;
        n.style.top = o, i.style.top = o;
      }
      return e;
    }
    _renderFoldingIconForLine(e, t) {
      const n = this._editor.getOption(115);
      if (!e || n === "never") return;
      const i = e.regions,
        r = i.findRange(t),
        s = i.getStartLineNumber(r);
      if (!(t === s)) return;
      const a = i.isCollapsed(r),
        c = new MIb(a, s, i.getEndLineNumber(r), this._lineHeight);
      return c.setVisible(this._isOnGlyphMargin ? !0 : a || n === "always"), c.domNode.setAttribute(YDp, ""), c;
    }
    getId() {
      return "editor.contrib.stickyScrollWidget";
    }
    getDomNode() {
      return this._rootDomNode;
    }
    getPosition() {
      return {
        preference: 2,
        stackOridinal: 10
      };
    }
    getMinContentWidthInPx() {
      return this._minContentWidthInPx;
    }
    focusLineWithIndex(e) {
      0 <= e && e < this._renderedStickyLines.length && this._renderedStickyLines[e].lineDomNode.focus();
    }
    getEditorPositionFromNode(e) {
      if (!e || e.children.length > 0) return null;
      const t = this._getRenderedStickyLineFromChildDomNode(e);
      if (!t) return null;
      const n = cls(t.characterMapping, e, 0);
      return new Yn(t.lineNumber, n);
    }
    getLineNumberFromChildDomNode(e) {
      return this._getRenderedStickyLineFromChildDomNode(e)?.lineNumber ?? null;
    }
    _getRenderedStickyLineFromChildDomNode(e) {
      const t = this.getLineIndexFromChildDomNode(e);
      return t === null || t < 0 || t >= this._renderedStickyLines.length ? null : this._renderedStickyLines[t];
    }
    getLineIndexFromChildDomNode(e) {
      const t = this._getAttributeValue(e, ozo);
      return t ? parseInt(t, 10) : null;
    }
    isInStickyLine(e) {
      return this._getAttributeValue(e, KDp) !== void 0;
    }
    isInFoldingIconDomNode(e) {
      return this._getAttributeValue(e, YDp) !== void 0;
    }
    _getAttributeValue(e, t) {
      for (; e && e !== this._rootDomNode;) {
        const n = e.getAttribute(t);
        if (n !== null) return n;
        e = e.parentElement;
      }
    }
  },
  RIb = class {
    constructor(e, t, n, i, r, s, o, a) {
      this.index = e, this.lineNumber = t, this.lineDomNode = n, this.lineNumberDomNode = i, this.foldingIcon = r, this.characterMapping = s, this.scrollWidth = o, this.height = a;
    }
  },
  MIb = class {
    constructor(e, t, n, i) {
      this.isCollapsed = e, this.foldingStartLine = t, this.foldingEndLine = n, this.dimension = i, this.domNode = document.createElement("div"), this.domNode.style.width = "26px", this.domNode.style.height = `${i}px`, this.domNode.style.lineHeight = `${i}px`, this.domNode.className = Ft.asClassName(e ? hHn : dHn);
    }
    setVisible(e) {
      this.domNode.style.cursor = e ? "pointer" : "default", this.domNode.style.opacity = e ? "1" : "0";
    }
  };
I(), we(), Ih(), Lr(), gn(), br(), Ct(), VT(), I(), we(), Ih(), Ese(), gn(), VT(), ii(), I();
var bHn = class {
    constructor(e, t) {
      this.startLineNumber = e, this.endLineNumber = t;
    }
  },
  Kgr = class {
    constructor(e, t, n) {
      this.range = e, this.children = t, this.parent = n;
    }
  },
  XDp = class {
    constructor(e, t, n, i) {
      this.uri = e, this.version = t, this.element = n, this.outlineProviderId = i;
    }
  };
Ag(), nt();
var azo = class extends Ee {
  constructor(e, t, n, i) {
    switch (super(), this._editor = e, this._modelProviders = [], this._modelPromise = null, this._updateScheduler = this._register(new bg(300)), this._updateOperation = this._register(new We()), this._editor.getOption(120).defaultModel) {
      case "outlineModel":
        this._modelProviders.push(new czo(this._editor, i));
      case "foldingProviderModel":
        this._modelProviders.push(new uzo(this._editor, t, i));
      case "indentationModel":
        this._modelProviders.push(new lzo(this._editor, n));
        break;
    }
  }
  dispose() {
    this._modelProviders.forEach(e => e.dispose()), this._updateOperation.clear(), this._cancelModelPromise(), super.dispose();
  }
  _cancelModelPromise() {
    this._modelPromise && (this._modelPromise.cancel(), this._modelPromise = null);
  }
  async update(e) {
    return this._updateOperation.clear(), this._updateOperation.add({
      dispose: () => {
        this._cancelModelPromise(), this._updateScheduler.cancel();
      }
    }), this._cancelModelPromise(), await this._updateScheduler.trigger(async () => {
      for (const t of this._modelProviders) {
        const {
          statusPromise: n,
          modelPromise: i
        } = t.computeStickyModel(e);
        this._modelPromise = i;
        const r = await n;
        if (this._modelPromise !== i) return null;
        switch (r) {
          case 2:
            return this._updateOperation.clear(), null;
          case 0:
            return t.stickyModel;
        }
      }
      return null;
    }).catch(t => (Vr(t), null));
  }
};
azo = re([C(2, wt), C(3, sl)], azo);
var ZDp = class extends Ee {
    constructor(e) {
      super(), this._editor = e, this._stickyModel = null;
    }
    get stickyModel() {
      return this._stickyModel;
    }
    _invalid() {
      return this._stickyModel = null, 1;
    }
    computeStickyModel(e) {
      if (e.isCancellationRequested || !this.isProviderValid()) return {
        statusPromise: this._invalid(),
        modelPromise: null
      };
      const t = Vb(n => this.createModelFromProvider(n));
      return {
        statusPromise: t.then(n => this.isModelValid(n) ? e.isCancellationRequested ? 2 : (this._stickyModel = this.createStickyModel(e, n), 0) : this._invalid()).then(void 0, n => (Vr(n), 2)),
        modelPromise: t
      };
    }
    isModelValid(e) {
      return !0;
    }
    isProviderValid() {
      return !0;
    }
  },
  czo = class extends ZDp {
    constructor(e, t) {
      super(e), this._languageFeaturesService = t;
    }
    createModelFromProvider(e) {
      return HXe.create(this._languageFeaturesService.documentSymbolProvider, this._editor.getModel(), e);
    }
    createStickyModel(e, t) {
      const {
          stickyOutlineElement: n,
          providerID: i
        } = this._stickyModelFromOutlineModel(t, this._stickyModel?.outlineProviderId),
        r = this._editor.getModel();
      return new XDp(r.uri, r.getVersionId(), n, i);
    }
    isModelValid(e) {
      return e && e.children.size > 0;
    }
    _stickyModelFromOutlineModel(e, t) {
      let n;
      if (ba.first(e.children.values()) instanceof Eee) {
        const o = ba.find(e.children.values(), a => a.id === t);
        if (o) n = o.children;else {
          let a = "",
            c = -1,
            l;
          for (const [u, h] of e.children.entries()) {
            const p = this._findSumOfRangesOfGroup(h);
            p > c && (l = h, c = p, a = h.id);
          }
          t = a, n = l.children;
        }
      } else n = e.children;
      const i = [],
        r = Array.from(n.values()).sort((o, a) => {
          const c = new bHn(o.symbol.range.startLineNumber, o.symbol.range.endLineNumber),
            l = new bHn(a.symbol.range.startLineNumber, a.symbol.range.endLineNumber);
          return this._comparator(c, l);
        });
      for (const o of r) i.push(this._stickyModelFromOutlineElement(o, o.symbol.selectionRange.startLineNumber));
      return {
        stickyOutlineElement: new Kgr(void 0, i, void 0),
        providerID: t
      };
    }
    _stickyModelFromOutlineElement(e, t) {
      const n = [];
      for (const r of e.children.values()) if (r.symbol.selectionRange.startLineNumber !== r.symbol.range.endLineNumber) if (r.symbol.selectionRange.startLineNumber !== t) n.push(this._stickyModelFromOutlineElement(r, r.symbol.selectionRange.startLineNumber));else for (const s of r.children.values()) n.push(this._stickyModelFromOutlineElement(s, r.symbol.selectionRange.startLineNumber));
      n.sort((r, s) => this._comparator(r.range, s.range));
      const i = new bHn(e.symbol.selectionRange.startLineNumber, e.symbol.range.endLineNumber);
      return new Kgr(i, n, void 0);
    }
    _comparator(e, t) {
      return e.startLineNumber !== t.startLineNumber ? e.startLineNumber - t.startLineNumber : t.endLineNumber - e.endLineNumber;
    }
    _findSumOfRangesOfGroup(e) {
      let t = 0;
      for (const n of e.children.values()) t += this._findSumOfRangesOfGroup(n);
      return e instanceof P6 ? t + e.symbol.range.endLineNumber - e.symbol.selectionRange.startLineNumber : t;
    }
  };
czo = re([C(1, sl)], czo);
var QDp = class extends ZDp {
    constructor(e) {
      super(e), this._foldingLimitReporter = this._register(new rDp(e));
    }
    createStickyModel(e, t) {
      const n = this._fromFoldingRegions(t),
        i = this._editor.getModel();
      return new XDp(i.uri, i.getVersionId(), n, void 0);
    }
    isModelValid(e) {
      return e !== null;
    }
    _fromFoldingRegions(e) {
      const t = e.length,
        n = [],
        i = new Kgr(void 0, [], void 0);
      for (let r = 0; r < t; r++) {
        const s = e.getParentIndex(r);
        let o;
        s !== -1 ? o = n[s] : o = i;
        const a = new Kgr(new bHn(e.getStartLineNumber(r), e.getEndLineNumber(r) + 1), [], o);
        o.children.push(a), n.push(a);
      }
      return i;
    }
  },
  lzo = class extends QDp {
    constructor(e, t) {
      super(e), this._languageConfigurationService = t, this.provider = this._register(new Oqo(e.getModel(), this._languageConfigurationService, this._foldingLimitReporter));
    }
    async createModelFromProvider(e) {
      return this.provider.compute(e);
    }
  };
lzo = re([C(1, bC)], lzo);
var uzo = class extends QDp {
  constructor(e, t, n) {
    super(e), this._languageFeaturesService = n, this.provider = this._register(new on()), this._register(this._languageFeaturesService.foldingRangeProvider.onDidChange(() => {
      this._updateProvider(e, t), t();
    })), this._updateProvider(e, t);
  }
  _updateProvider(e, t) {
    const n = T9.getFoldingRangeProviders(this._languageFeaturesService, e.getModel());
    if (n.length === 0) {
      this.provider.clear();
      return;
    }
    this.provider.value = new Bqo(e.getModel(), n, t, this._foldingLimitReporter, void 0);
  }
  isProviderValid() {
    return this.provider.value !== void 0;
  }
  async createModelFromProvider(e) {
    return this.provider.value?.compute(e) ?? null;
  }
};
uzo = re([C(2, sl)], uzo);
var DIb = class {
    constructor(e, t, n, i) {
      this.startLineNumber = e, this.endLineNumber = t, this.top = n, this.height = i;
    }
  },
  Ygr = class extends Ee {
    constructor(e, t, n) {
      super(), this._languageFeaturesService = t, this._languageConfigurationService = n, this._onDidChangeStickyScroll = this._register(new be()), this.onDidChangeStickyScroll = this._onDidChangeStickyScroll.event, this._model = null, this._cts = null, this._stickyModelProvider = null, this._editor = e, this._sessionStore = this._register(new We()), this._updateSoon = this._register(new sc(() => this.update(), 50)), this._register(this._editor.onDidChangeConfiguration(i => {
        i.hasChanged(120) && this.readConfiguration();
      })), this.readConfiguration();
    }
    readConfiguration() {
      this._sessionStore.clear(), this._editor.getOption(120).enabled && (this._sessionStore.add(this._editor.onDidChangeModel(() => {
        this._model = null, this.updateStickyModelProvider(), this._onDidChangeStickyScroll.fire(), this.update();
      })), this._sessionStore.add(this._editor.onDidChangeHiddenAreas(() => this.update())), this._sessionStore.add(this._editor.onDidChangeModelContent(() => this._updateSoon.schedule())), this._sessionStore.add(this._languageFeaturesService.documentSymbolProvider.onDidChange(() => this.update())), this._sessionStore.add(en(() => {
        this._stickyModelProvider?.dispose(), this._stickyModelProvider = null;
      })), this.updateStickyModelProvider(), this.update());
    }
    getVersionId() {
      return this._model?.version;
    }
    updateStickyModelProvider() {
      this._stickyModelProvider?.dispose(), this._stickyModelProvider = null;
      const e = this._editor;
      e.hasModel() && (this._stickyModelProvider = new azo(e, () => this._updateSoon.schedule(), this._languageConfigurationService, this._languageFeaturesService));
    }
    async update() {
      this._updateSoon.cancel(), this._cts?.dispose(!0), this._cts = new So(), await this.updateStickyModel(this._cts.token), this._onDidChangeStickyScroll.fire();
    }
    async updateStickyModel(e) {
      if (!this._editor.hasModel() || !this._stickyModelProvider || this._editor.getModel().isTooLargeForTokenization()) {
        this._model = null;
        return;
      }
      const t = await this._stickyModelProvider.update(e);
      e.isCancellationRequested || (this._model = t);
    }
    updateIndex(e) {
      return e === -1 ? e = 0 : e < 0 && (e = -e - 2), e;
    }
    getCandidateStickyLinesIntersectingFromStickyModel(e, t, n, i, r, s) {
      if (t.children.length === 0) return;
      let o = s;
      const a = [];
      for (let u = 0; u < t.children.length; u++) {
        const h = t.children[u];
        h.range && a.push(h.range.startLineNumber);
      }
      const c = this.updateIndex(V5e(a, e.startLineNumber, (u, h) => u - h)),
        l = this.updateIndex(V5e(a, e.startLineNumber + i, (u, h) => u - h));
      for (let u = c; u <= l; u++) {
        const h = t.children[u];
        if (!h) return;
        const p = h.range;
        if (p) {
          const g = p.startLineNumber,
            f = p.endLineNumber;
          if (e.startLineNumber <= f + 1 && g - 1 <= e.endLineNumber && g !== o) {
            o = g;
            const v = this._editor.getOption(68);
            n.push(new DIb(g, f - 1, r, v)), this.getCandidateStickyLinesIntersectingFromStickyModel(e, h, n, i + 1, r + v, g);
          }
        } else this.getCandidateStickyLinesIntersectingFromStickyModel(e, h, n, i, r, s);
      }
    }
    getCandidateStickyLinesIntersecting(e) {
      if (!this._model?.element) return [];
      let t = [];
      this.getCandidateStickyLinesIntersectingFromStickyModel(e, this._model.element, t, 0, 0, -1);
      const n = this._editor._getViewModel()?.getHiddenAreas();
      if (n) for (const i of n) t = t.filter(r => !(r.startLineNumber >= i.startLineNumber && r.endLineNumber <= i.endLineNumber + 1));
      return t;
    }
  };
Ygr.ID = "store.contrib.stickyScrollController", Ygr = re([C(1, sl), C(2, bC)], Ygr), nt(), ka(), ni(), dn(), wd(), pkn(), rr(), Qkt(), c5u(), ya(), Lr(), VT(), Tve(), Jt(), ow(), Ct(), ro();