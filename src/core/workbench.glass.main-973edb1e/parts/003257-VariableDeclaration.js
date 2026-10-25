var Rdb = o4c,
  Hqs = class Xso {
    constructor(e, n) {
      this.lineRange = e, this.newLines = n;
    }
    static deserialize(e) {
      return new Xso(md.ofLength(e[0], e[1] - e[0]), e[2]);
    }
    static fromSingleTextEdit(e, n) {
      const i = C0(e.text);
      let r = e.range.startLineNumber;
      const s = n.getValueOfRange(zt.fromPositions(new rr(e.range.startLineNumber, 1), e.range.getStartPosition()));
      i[0] = s + i[0];
      let o = e.range.endLineNumber + 1;
      const a = n.getTransformer().getLineLength(e.range.endLineNumber) + 1,
        l = n.getValueOfRange(zt.fromPositions(e.range.getEndPosition(), new rr(e.range.endLineNumber, a)));
      i[i.length - 1] = i[i.length - 1] + l;
      const c = e.range.startColumn === n.getTransformer().getLineLength(e.range.startLineNumber) + 1,
        u = e.range.endColumn === 1;
      return c && i[0].length === s.length && (r++, i.shift()), i.length > 0 && r < o && u && i[i.length - 1].length === l.length && (o--, i.pop()), new Xso(new md(r, o), i);
    }
    toSingleTextEdit(e) {
      if (this.newLines.length === 0) {
        const n = e.getTransformer().textLength;
        if (this.lineRange.endLineNumberExclusive === n.lineCount + 2) {
          let i;
          if (this.lineRange.startLineNumber > 1) {
            const s = this.lineRange.startLineNumber - 1,
              o = e.getTransformer().getLineLength(s) + 1;
            i = new rr(s, o);
          } else i = new rr(1, 1);
          const r = n.addToPosition(new rr(1, 1));
          return new f2(zt.fromPositions(i, r), "");
        } else return new f2(new zt(this.lineRange.startLineNumber, 1, this.lineRange.endLineNumberExclusive, 1), "");
      } else if (this.lineRange.isEmpty) {
        let n, i, r;
        const s = this.lineRange.startLineNumber;
        return s === e.getTransformer().textLength.lineCount + 2 ? (n = s - 1, i = e.getTransformer().getLineLength(n) + 1, r = this.newLines.map(o => `
` + o).join("")) : (n = s, i = 1, r = this.newLines.map(o => o + `
`).join("")), new f2(zt.fromPositions(new rr(n, i)), r);
      } else {
        const n = this.lineRange.endLineNumberExclusive - 1,
          i = e.getTransformer().getLineLength(n) + 1,
          r = new zt(this.lineRange.startLineNumber, 1, n, i),
          s = this.newLines.join(`
`);
        return new f2(r, s);
      }
    }
    toSingleEdit(e) {
      const n = this.toSingleTextEdit(e),
        i = e.getTransformer().getOffsetRange(n.range);
      return new yF(i, n.text);
    }
    toString() {
      return `${this.lineRange}->${JSON.stringify(this.newLines)}`;
    }
    serialize() {
      return [this.lineRange.startLineNumber, this.lineRange.endLineNumberExclusive, this.newLines];
    }
    removeCommonSuffixPrefixLines(e) {
      let n = this.lineRange.startLineNumber,
        i = this.lineRange.endLineNumberExclusive,
        r = 0;
      for (; n < i && r < this.newLines.length && this.newLines[r] === e.getLineAt(n);) n++, r++;
      let s = 0;
      for (; n < i && s + r < this.newLines.length && this.newLines[this.newLines.length - 1 - s] === e.getLineAt(i - 1);) i--, s++;
      return r === 0 && s === 0 ? this : new Xso(new md(n, i), this.newLines.slice(r, this.newLines.length - s));
    }
    toLineEdit() {
      return new Rdb([this]);
    }
  },
  Pdb = class {
    constructor(t, e, n, i, r) {
      this.originalText = t, this.edit = e, this.cursorPosition = n, this.commands = i, this.inlineCompletion = r, this.lineEdit = Hqs.fromSingleTextEdit(this.edit.toSingle(this.originalText), this.originalText), this.originalLineRange = this.lineEdit.lineRange, this.modifiedLineRange = this.lineEdit.toLineEdit().getNewLineRanges()[0];
    }
    equals(t) {
      return this.originalText.getValue() === t.originalText.getValue() && this.edit.equals(t.edit) && this.cursorPosition.equals(t.cursorPosition) && this.commands === t.commands && this.inlineCompletion === t.inlineCompletion;
    }
  };
E(), Qc(), Lt(), AZ(), IZ(), E();
var Zce = (t => (t.Jump = "jump", t.Accept = "accept", t.Inactive = "inactive", t))(Zce || {}),
  Mdb = class {
    constructor(t, e, n) {
      this._model = t, this.inlineEdit = e, this.tabAction = n, this.action = this.inlineEdit.inlineCompletion.action, this.displayName = this.inlineEdit.inlineCompletion.source.provider.displayName ?? D(1360, null), this.extensionCommands = this.inlineEdit.inlineCompletion.source.inlineCompletions.commands ?? [], this.showCollapsed = this._model.showCollapsed;
    }
    accept() {
      this._model.accept();
    }
    jump() {
      this._model.jump();
    }
    abort(t) {
      console.error(t), this._model.stop();
    }
    handleInlineEditShown() {
      this._model.handleInlineEditShown(this.inlineEdit.inlineCompletion);
    }
  },
  rfE = class {
    constructor(t) {
      this._model = t, this.onDidAccept = this._model.onDidAccept, this.inAcceptFlow = this._model.inAcceptFlow, this.inPartialAcceptFlow = this._model.inPartialAcceptFlow;
    }
  },
  sfE = class {
    constructor(t, e, n, i) {
      this.lineRange = n;
      const r = G3(t),
        s = ea(this, o => r.isFocused.read(o) && e.inlineCompletionState.read(o)?.inlineCompletion?.sourceInlineCompletion.showInlineEditMenu ? Zce.Accept : Zce.Inactive);
      this.model = new Mdb(e, new Pdb(new q1t(""), new mhe([]), e.primaryPosition.get(), i.source.inlineCompletions.commands ?? [], i.inlineCompletion), s);
    }
  };
E(), x8(), bi(), qt(), Ve(), Qc(), kt(), AZ(), yD(), Js(), IZ(), tRe(), k0e(), AC(), E(), qn(), AW(), Xn(), vs(), bi(), Ve(), Qc(), VAe(), Cy(), f1(), kt(), er(), iB(), jl(), xbn(), gCt(), $3(), E(), Ve(), Bf(), E(), qn(), Nnt(), ho(), Ve(), na(), OQo(), A0e(), qc(), iHe(), E1t(), s8t(), qt();
var Wqs = class Ipy {
    constructor(e, n, i, r = null) {
      this.startLineNumbers = e, this.endLineNumbers = n, this.lastLineRelativePosition = i, this.showEndForLine = r;
    }
    equals(e) {
      return !!e && this.lastLineRelativePosition === e.lastLineRelativePosition && this.showEndForLine === e.showEndForLine && dm(this.startLineNumbers, e.startLineNumbers) && dm(this.endLineNumbers, e.endLineNumbers);
    }
    static get Empty() {
      return new Ipy([], [], 0);
    }
  },
  Ddb = Dnt("stickyScrollViewLayer", {
    createHTML: t => t
  }),
  a4c = "data-sticky-line-index",
  Ndb = "data-sticky-is-line",
  ofE = "data-sticky-is-line-number",
  Ldb = "data-sticky-is-folding-icon",
  afE = class extends at {
    constructor(t) {
      super(), this._foldingIconStore = new Pt(), this._rootDomNode = document.createElement("div"), this._lineNumbersDomNode = document.createElement("div"), this._linesDomNodeScrollable = document.createElement("div"), this._linesDomNode = document.createElement("div"), this._renderedStickyLines = [], this._lineNumbers = [], this._lastLineRelativePosition = 0, this._minContentWidthInPx = 0, this._isOnGlyphMargin = !1, this._height = -1, this._onDidChangeStickyScrollHeight = this._register(new Ze()), this.onDidChangeStickyScrollHeight = this._onDidChangeStickyScrollHeight.event, this._editor = t, this._lineHeight = t.getOption(68), this._lineNumbersDomNode.className = "sticky-widget-line-numbers", this._lineNumbersDomNode.setAttribute("role", "none"), this._linesDomNode.className = "sticky-widget-lines", this._linesDomNode.setAttribute("role", "list"), this._linesDomNodeScrollable.className = "sticky-widget-lines-scrollable", this._linesDomNodeScrollable.appendChild(this._linesDomNode), this._rootDomNode.className = "sticky-widget", this._rootDomNode.classList.toggle("peek", t instanceof Kve), this._rootDomNode.appendChild(this._lineNumbersDomNode), this._rootDomNode.appendChild(this._linesDomNodeScrollable), this._setHeight(0);
      const e = () => {
        this._linesDomNode.style.left = this._editor.getOption(120).scrollWithEditor ? `-${this._editor.getScrollLeft()}px` : "0px";
      };
      this._register(this._editor.onDidChangeConfiguration(n => {
        n.hasChanged(120) && e(), n.hasChanged(68) && (this._lineHeight = this._editor.getOption(68));
      })), this._register(this._editor.onDidScrollChange(n => {
        n.scrollLeftChanged && e(), n.scrollWidthChanged && this._updateWidgetWidth();
      })), this._register(this._editor.onDidChangeModel(() => {
        e(), this._updateWidgetWidth();
      })), this._register(this._foldingIconStore), e(), this._register(this._editor.onDidLayoutChange(n => {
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
    getRenderedStickyLine(t) {
      return this._renderedStickyLines.find(e => e.lineNumber === t);
    }
    getCurrentLines() {
      return this._lineNumbers;
    }
    setState(t, e, n) {
      if (n === void 0 && (!this._previousState && !t || this._previousState && this._previousState.equals(t))) return;
      const i = this._isWidgetHeightZero(t),
        r = i ? void 0 : t,
        s = i ? 0 : this._findLineToRebuildWidgetFrom(t, n);
      this._renderRootNode(r, e, s), this._previousState = t;
    }
    _isWidgetHeightZero(t) {
      if (!t) return !0;
      const e = t.startLineNumbers.length * this._lineHeight + t.lastLineRelativePosition;
      if (e > 0) {
        this._lastLineRelativePosition = t.lastLineRelativePosition;
        const n = [...t.startLineNumbers];
        t.showEndForLine !== null && (n[t.showEndForLine] = t.endLineNumbers[t.showEndForLine]), this._lineNumbers = n;
      } else this._lastLineRelativePosition = 0, this._lineNumbers = [];
      return e === 0;
    }
    _findLineToRebuildWidgetFrom(t, e) {
      if (!t || !this._previousState) return 0;
      if (e !== void 0) return e;
      const n = this._previousState,
        i = t.startLineNumbers.findIndex(r => !n.startLineNumbers.includes(r));
      return i === -1 ? 0 : i;
    }
    _updateWidgetWidth() {
      const t = this._editor.getLayoutInfo(),
        e = t.contentLeft;
      this._lineNumbersDomNode.style.width = `${e}px`, this._linesDomNodeScrollable.style.setProperty("--vscode-editorStickyScroll-scrollableWidth", `${this._editor.getScrollWidth() - t.verticalScrollbarWidth}px`), this._rootDomNode.style.width = `${t.width - t.verticalScrollbarWidth}px`;
    }
    _clearStickyLinesFromLine(t) {
      this._foldingIconStore.clear();
      for (let e = t; e < this._renderedStickyLines.length; e++) {
        const n = this._renderedStickyLines[e];
        n.lineNumberDomNode.remove(), n.lineDomNode.remove();
      }
      this._renderedStickyLines = this._renderedStickyLines.slice(0, t);
    }
    _useFoldingOpacityTransition(t) {
      this._lineNumbersDomNode.style.setProperty("--vscode-editorStickyScroll-foldingOpacityTransition", `opacity ${t ? .5 : 0}s`);
    }
    _setFoldingIconsVisibility(t) {
      for (const e of this._renderedStickyLines) {
        const n = e.foldingIcon;
        n && n.setVisible(t ? !0 : n.isCollapsed);
      }
    }
    async _renderRootNode(t, e, n) {
      if (this._clearStickyLinesFromLine(n), !t) {
        this._setHeight(0);
        return;
      }
      for (const o of this._renderedStickyLines) this._updatePosition(o);
      const i = this._editor.getLayoutInfo(),
        r = this._lineNumbers.slice(n);
      for (const [o, a] of r.entries()) {
        const l = this._renderChildNode(o + n, a, e, i);
        l && (this._linesDomNode.appendChild(l.lineDomNode), this._lineNumbersDomNode.appendChild(l.lineNumberDomNode), this._renderedStickyLines.push(l));
      }
      e && (this._setFoldingHoverListeners(), this._useFoldingOpacityTransition(!this._isOnGlyphMargin));
      const s = this._lineNumbers.length * this._lineHeight + this._lastLineRelativePosition;
      this._setHeight(s), this._rootDomNode.style.marginLeft = "0px", this._minContentWidthInPx = this._renderedStickyLines.length === 0 ? 0 : Math.max(...this._renderedStickyLines.map(o => o.scrollWidth)) + i.verticalScrollbarWidth, this._editor.layoutOverlayWidget(this);
    }
    _setHeight(t) {
      this._height !== t && (this._height = t, this._height === 0 ? this._rootDomNode.style.display = "none" : (this._rootDomNode.style.display = "block", this._lineNumbersDomNode.style.height = `${this._height}px`, this._linesDomNodeScrollable.style.height = `${this._height}px`, this._rootDomNode.style.height = `${this._height}px`), this._onDidChangeStickyScrollHeight.fire({
        height: this._height
      }));
    }
    _setFoldingHoverListeners() {
      this._editor.getOption(115) === "mouseover" && (this._foldingIconStore.add(si(this._lineNumbersDomNode, Mr.MOUSE_ENTER, () => {
        this._isOnGlyphMargin = !0, this._setFoldingIconsVisibility(!0);
      })), this._foldingIconStore.add(si(this._lineNumbersDomNode, Mr.MOUSE_LEAVE, () => {
        this._isOnGlyphMargin = !1, this._useFoldingOpacityTransition(!0), this._setFoldingIconsVisibility(!1);
      })));
    }
    _renderChildNode(t, e, n, i) {
      const r = this._editor._getViewModel();
      if (!r || e > r.model.getLineCount()) return;
      const s = r.coordinatesConverter.convertModelPositionToViewPosition(new rr(e, 1)).lineNumber,
        o = r.getViewLineRenderingData(s),
        a = this._editor.getOption(69);
      let l;
      try {
        l = kZ.filter(o.inlineDecorations, s, o.minColumn, o.maxColumn);
      } catch {
        l = [];
      }
      const c = this._lineHeight,
        u = new I1t(!0, !0, o.content, o.continuesWithWrappedLine, o.isBasicASCII, o.containsRTL, 0, o.tokens, l, o.tabSize, o.startVisibleColumn, 1, 1, 1, 500, "none", !0, !0, null),
        d = new nHe(2e3),
        h = r8t(u, d);
      let p;
      Ddb ? p = Ddb.createHTML(d.build()) : p = d.build();
      const f = document.createElement("span");
      f.setAttribute(a4c, String(t)), f.setAttribute(Ndb, ""), f.setAttribute("role", "listitem"), f.tabIndex = 0, f.className = "sticky-line-content", f.classList.add(`stickyLine${e}`), f.style.lineHeight = `${c}px`, f.innerHTML = p;
      const g = document.createElement("span");
      g.setAttribute(a4c, String(t)), g.setAttribute(ofE, ""), g.className = "sticky-line-number", g.style.lineHeight = `${c}px`;
      const _ = i.contentLeft;
      g.style.width = `${_}px`;
      const b = document.createElement("span");
      a.renderType === 1 || a.renderType === 3 && e % 10 === 0 ? b.innerText = e.toString() : a.renderType === 2 && (b.innerText = Math.abs(e - this._editor.getPosition().lineNumber).toString()), b.className = "sticky-line-number-inner", b.style.width = `${i.lineNumbersWidth}px`, b.style.paddingLeft = `${i.lineNumbersLeft}px`, g.appendChild(b);
      const y = this._renderFoldingIconForLine(n, e);
      y && (g.appendChild(y.domNode), y.domNode.style.left = `${i.lineNumbersWidth + i.lineNumbersLeft}px`), this._editor.applyFontInfo(f), this._editor.applyFontInfo(g), g.style.lineHeight = `${c}px`, f.style.lineHeight = `${c}px`, g.style.height = `${c}px`, f.style.height = `${c}px`;
      const S = new lfE(t, e, f, g, y, h.characterMapping, f.scrollWidth, c);
      return this._updatePosition(S);
    }
    _updatePosition(t) {
      const e = t.index,
        n = t.lineDomNode,
        i = t.lineNumberDomNode;
      if (e === this._lineNumbers.length - 1) {
        n.style.zIndex = "0", i.style.zIndex = "0";
        const o = `${e * this._lineHeight + this._lastLineRelativePosition + (t.foldingIcon?.isCollapsed ? 1 : 0)}px`;
        n.style.top = o, i.style.top = o;
      } else {
        n.style.zIndex = "1", i.style.zIndex = "1";
        const o = `${e * this._lineHeight}px`;
        n.style.top = o, i.style.top = o;
      }
      return t;
    }
    _renderFoldingIconForLine(t, e) {
      const n = this._editor.getOption(115);
      if (!t || n === "never") return;
      const i = t.regions,
        r = i.findRange(e),
        s = i.getStartLineNumber(r);
      if (!(e === s)) return;
      const a = i.isCollapsed(r),
        l = new cfE(a, s, i.getEndLineNumber(r), this._lineHeight);
      return l.setVisible(this._isOnGlyphMargin ? !0 : a || n === "always"), l.domNode.setAttribute(Ldb, ""), l;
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
    focusLineWithIndex(t) {
      0 <= t && t < this._renderedStickyLines.length && this._renderedStickyLines[t].lineDomNode.focus();
    }
    getEditorPositionFromNode(t) {
      if (!t || t.children.length > 0) return null;
      const e = this._getRenderedStickyLineFromChildDomNode(t);
      if (!e) return null;
      const n = MQo(e.characterMapping, t, 0);
      return new rr(e.lineNumber, n);
    }
    getLineNumberFromChildDomNode(t) {
      return this._getRenderedStickyLineFromChildDomNode(t)?.lineNumber ?? null;
    }
    _getRenderedStickyLineFromChildDomNode(t) {
      const e = this.getLineIndexFromChildDomNode(t);
      return e === null || e < 0 || e >= this._renderedStickyLines.length ? null : this._renderedStickyLines[e];
    }
    getLineIndexFromChildDomNode(t) {
      const e = this._getAttributeValue(t, a4c);
      return e ? parseInt(e, 10) : null;
    }
    isInStickyLine(t) {
      return this._getAttributeValue(t, Ndb) !== void 0;
    }
    isInFoldingIconDomNode(t) {
      return this._getAttributeValue(t, Ldb) !== void 0;
    }
    _getAttributeValue(t, e) {
      for (; t && t !== this._rootDomNode;) {
        const n = t.getAttribute(e);
        if (n !== null) return n;
        t = t.parentElement;
      }
    }
  },
  lfE = class {
    constructor(t, e, n, i, r, s, o, a) {
      this.index = t, this.lineNumber = e, this.lineDomNode = n, this.lineNumberDomNode = i, this.foldingIcon = r, this.characterMapping = s, this.scrollWidth = o, this.height = a;
    }
  },
  cfE = class {
    constructor(t, e, n, i) {
      this.isCollapsed = t, this.foldingStartLine = e, this.foldingEndLine = n, this.dimension = i, this.domNode = document.createElement("div"), this.domNode.style.width = "26px", this.domNode.style.height = `${i}px`, this.domNode.style.lineHeight = `${i}px`, this.domNode.className = ni.asClassName(t ? Fqs : Oqs);
    }
    setVisible(t) {
      this.domNode.style.cursor = t ? "pointer" : "default", this.domNode.style.opacity = t ? "1" : "0";
    }
  };
E(), Ve(), Bf(), fo(), Xn(), ho(), qt(), vD(), E(), Ve(), Bf(), Jve(), Xn(), vD(), bi(), E();
var Sqi = class {
    constructor(t, e) {
      this.startLineNumber = t, this.endLineNumber = e;
    }
  },
  Gqs = class {
    constructor(t, e, n) {
      this.range = t, this.children = e, this.parent = n;
    }
  },
  Odb = class {
    constructor(t, e, n, i) {
      this.uri = t, this.version = e, this.element = n, this.outlineProviderId = i;
    }
  };
PT(), kt();
var l4c = class extends at {
  constructor(t, e, n, i) {
    switch (super(), this._editor = t, this._modelProviders = [], this._modelPromise = null, this._updateScheduler = this._register(new OI(300)), this._updateOperation = this._register(new Pt()), this._editor.getOption(120).defaultModel) {
      case "outlineModel":
        this._modelProviders.push(new c4c(this._editor, i));
      case "foldingProviderModel":
        this._modelProviders.push(new d4c(this._editor, e, i));
      case "indentationModel":
        this._modelProviders.push(new u4c(this._editor, n));
        break;
    }
  }
  dispose() {
    this._modelProviders.forEach(t => t.dispose()), this._updateOperation.clear(), this._cancelModelPromise(), super.dispose();
  }
  _cancelModelPromise() {
    this._modelPromise && (this._modelPromise.cancel(), this._modelPromise = null);
  }
  async update(t) {
    return this._updateOperation.clear(), this._updateOperation.add({
      dispose: () => {
        this._cancelModelPromise(), this._updateScheduler.cancel();
      }
    }), this._cancelModelPromise(), await this._updateScheduler.trigger(async () => {
      for (const e of this._modelProviders) {
        const {
          statusPromise: n,
          modelPromise: i
        } = e.computeStickyModel(t);
        this._modelPromise = i;
        const r = await n;
        if (this._modelPromise !== i) return null;
        switch (r) {
          case 2:
            return this._updateOperation.clear(), null;
          case 0:
            return e.stickyModel;
        }
      }
      return null;
    }).catch(e => (Sr(e), null));
  }
};
l4c = Ae([F(2, _n), F(3, Dd)], l4c);
var Fdb = class extends at {
    constructor(t) {
      super(), this._editor = t, this._stickyModel = null;
    }
    get stickyModel() {
      return this._stickyModel;
    }
    _invalid() {
      return this._stickyModel = null, 1;
    }
    computeStickyModel(t) {
      if (t.isCancellationRequested || !this.isProviderValid()) return {
        statusPromise: this._invalid(),
        modelPromise: null
      };
      const e = XE(n => this.createModelFromProvider(n));
      return {
        statusPromise: e.then(n => this.isModelValid(n) ? t.isCancellationRequested ? 2 : (this._stickyModel = this.createStickyModel(t, n), 0) : this._invalid()).then(void 0, n => (Sr(n), 2)),
        modelPromise: e
      };
    }
    isModelValid(t) {
      return !0;
    }
    isProviderValid() {
      return !0;
    }
  },
  c4c = class extends Fdb {
    constructor(t, e) {
      super(t), this._languageFeaturesService = e;
    }
    createModelFromProvider(t) {
      return dSt.create(this._languageFeaturesService.documentSymbolProvider, this._editor.getModel(), t);
    }
    createStickyModel(t, e) {
      const {
          stickyOutlineElement: n,
          providerID: i
        } = this._stickyModelFromOutlineModel(e, this._stickyModel?.outlineProviderId),
        r = this._editor.getModel();
      return new Odb(r.uri, r.getVersionId(), n, i);
    }
    isModelValid(t) {
      return t && t.children.size > 0;
    }
    _stickyModelFromOutlineModel(t, e) {
      let n;
      if (ip.first(t.children.values()) instanceof ine) {
        const o = ip.find(t.children.values(), a => a.id === e);
        if (o) n = o.children;else {
          let a = "",
            l = -1,
            c;
          for (const [u, d] of t.children.entries()) {
            const h = this._findSumOfRangesOfGroup(d);
            h > l && (c = d, l = h, a = d.id);
          }
          e = a, n = c.children;
        }
      } else n = t.children;
      const i = [],
        r = Array.from(n.values()).sort((o, a) => {
          const l = new Sqi(o.symbol.range.startLineNumber, o.symbol.range.endLineNumber),
            c = new Sqi(a.symbol.range.startLineNumber, a.symbol.range.endLineNumber);
          return this._comparator(l, c);
        });
      for (const o of r) i.push(this._stickyModelFromOutlineElement(o, o.symbol.selectionRange.startLineNumber));
      return {
        stickyOutlineElement: new Gqs(void 0, i, void 0),
        providerID: e
      };
    }
    _stickyModelFromOutlineElement(t, e) {
      const n = [];
      for (const r of t.children.values()) if (r.symbol.selectionRange.startLineNumber !== r.symbol.range.endLineNumber) if (r.symbol.selectionRange.startLineNumber !== e) n.push(this._stickyModelFromOutlineElement(r, r.symbol.selectionRange.startLineNumber));else for (const s of r.children.values()) n.push(this._stickyModelFromOutlineElement(s, r.symbol.selectionRange.startLineNumber));
      n.sort((r, s) => this._comparator(r.range, s.range));
      const i = new Sqi(t.symbol.selectionRange.startLineNumber, t.symbol.range.endLineNumber);
      return new Gqs(i, n, void 0);
    }
    _comparator(t, e) {
      return t.startLineNumber !== e.startLineNumber ? t.startLineNumber - e.startLineNumber : e.endLineNumber - t.endLineNumber;
    }
    _findSumOfRangesOfGroup(t) {
      let e = 0;
      for (const n of t.children.values()) e += this._findSumOfRangesOfGroup(n);
      return t instanceof U8 ? e + t.symbol.range.endLineNumber - t.symbol.selectionRange.startLineNumber : e;
    }
  };
c4c = Ae([F(1, Dd)], c4c);
var Bdb = class extends Fdb {
    constructor(t) {
      super(t), this._foldingLimitReporter = this._register(new mdb(t));
    }
    createStickyModel(t, e) {
      const n = this._fromFoldingRegions(e),
        i = this._editor.getModel();
      return new Odb(i.uri, i.getVersionId(), n, void 0);
    }
    isModelValid(t) {
      return t !== null;
    }
    _fromFoldingRegions(t) {
      const e = t.length,
        n = [],
        i = new Gqs(void 0, [], void 0);
      for (let r = 0; r < e; r++) {
        const s = t.getParentIndex(r);
        let o;
        s !== -1 ? o = n[s] : o = i;
        const a = new Gqs(new Sqi(t.getStartLineNumber(r), t.getEndLineNumber(r) + 1), [], o);
        o.children.push(a), n.push(a);
      }
      return i;
    }
  },
  u4c = class extends Bdb {
    constructor(t, e) {
      super(t), this._languageConfigurationService = e, this.provider = this._register(new XFc(t.getModel(), this._languageConfigurationService, this._foldingLimitReporter));
    }
    async createModelFromProvider(t) {
      return this.provider.compute(t);
    }
  };
u4c = Ae([F(1, yA)], u4c);
var d4c = class extends Bdb {
  constructor(t, e, n) {
    super(t), this._languageFeaturesService = n, this.provider = this._register(new ei()), this._register(this._languageFeaturesService.foldingRangeProvider.onDidChange(() => {
      this._updateProvider(t, e), e();
    })), this._updateProvider(t, e);
  }
  _updateProvider(t, e) {
    const n = vH.getFoldingRangeProviders(this._languageFeaturesService, t.getModel());
    if (n.length === 0) {
      this.provider.clear();
      return;
    }
    this.provider.value = new ZFc(t.getModel(), n, e, this._foldingLimitReporter, void 0);
  }
  isProviderValid() {
    return this.provider.value !== void 0;
  }
  async createModelFromProvider(t) {
    return this.provider.value?.compute(t) ?? null;
  }
};
d4c = Ae([F(2, Dd)], d4c);
var ufE = class {
    constructor(t, e, n, i) {
      this.startLineNumber = t, this.endLineNumber = e, this.top = n, this.height = i;
    }
  },
  qqs = class extends at {
    constructor(t, e, n) {
      super(), this._languageFeaturesService = e, this._languageConfigurationService = n, this._onDidChangeStickyScroll = this._register(new Ze()), this.onDidChangeStickyScroll = this._onDidChangeStickyScroll.event, this._model = null, this._cts = null, this._stickyModelProvider = null, this._editor = t, this._sessionStore = this._register(new Pt()), this._updateSoon = this._register(new Wu(() => this.update(), 50)), this._register(this._editor.onDidChangeConfiguration(i => {
        i.hasChanged(120) && this.readConfiguration();
      })), this.readConfiguration();
    }
    readConfiguration() {
      this._sessionStore.clear(), this._editor.getOption(120).enabled && (this._sessionStore.add(this._editor.onDidChangeModel(() => {
        this._model = null, this.updateStickyModelProvider(), this._onDidChangeStickyScroll.fire(), this.update();
      })), this._sessionStore.add(this._editor.onDidChangeHiddenAreas(() => this.update())), this._sessionStore.add(this._editor.onDidChangeModelContent(() => this._updateSoon.schedule())), this._sessionStore.add(this._languageFeaturesService.documentSymbolProvider.onDidChange(() => this.update())), this._sessionStore.add(On(() => {
        this._stickyModelProvider?.dispose(), this._stickyModelProvider = null;
      })), this.updateStickyModelProvider(), this.update());
    }
    getVersionId() {
      return this._model?.version;
    }
    updateStickyModelProvider() {
      this._stickyModelProvider?.dispose(), this._stickyModelProvider = null;
      const t = this._editor;
      t.hasModel() && (this._stickyModelProvider = new l4c(t, () => this._updateSoon.schedule(), this._languageConfigurationService, this._languageFeaturesService));
    }
    async update() {
      this._updateSoon.cancel(), this._cts?.dispose(!0), this._cts = new Al(), await this.updateStickyModel(this._cts.token), this._onDidChangeStickyScroll.fire();
    }
    async updateStickyModel(t) {
      if (!this._editor.hasModel() || !this._stickyModelProvider || this._editor.getModel().isTooLargeForTokenization()) {
        this._model = null;
        return;
      }
      const e = await this._stickyModelProvider.update(t);
      t.isCancellationRequested || (this._model = e);
    }
    updateIndex(t) {
      return t === -1 ? t = 0 : t < 0 && (t = -t - 2), t;
    }
    getCandidateStickyLinesIntersectingFromStickyModel(t, e, n, i, r, s) {
      if (e.children.length === 0) return;
      let o = s;
      const a = [];
      for (let u = 0; u < e.children.length; u++) {
        const d = e.children[u];
        d.range && a.push(d.range.startLineNumber);
      }
      const l = this.updateIndex(q_t(a, t.startLineNumber, (u, d) => u - d)),
        c = this.updateIndex(q_t(a, t.startLineNumber + i, (u, d) => u - d));
      for (let u = l; u <= c; u++) {
        const d = e.children[u];
        if (!d) return;
        const h = d.range;
        if (h) {
          const p = h.startLineNumber,
            f = h.endLineNumber;
          if (t.startLineNumber <= f + 1 && p - 1 <= t.endLineNumber && p !== o) {
            o = p;
            const g = this._editor.getOption(68);
            n.push(new ufE(p, f - 1, r, g)), this.getCandidateStickyLinesIntersectingFromStickyModel(t, d, n, i + 1, r + g, p);
          }
        } else this.getCandidateStickyLinesIntersectingFromStickyModel(t, d, n, i, r, s);
      }
    }
    getCandidateStickyLinesIntersecting(t) {
      if (!this._model?.element) return [];
      let e = [];
      this.getCandidateStickyLinesIntersectingFromStickyModel(t, this._model.element, e, 0, 0, -1);
      const n = this._editor._getViewModel()?.getHiddenAreas();
      if (n) for (const i of n) e = e.filter(r => !(r.startLineNumber >= i.startLineNumber && r.endLineNumber <= i.endLineNumber + 1));
      return e;
    }
  };
qqs.ID = "store.contrib.stickyScrollController", qqs = Ae([F(1, Dd), F(2, yA)], qqs), kt(), wg(), ss(), Vi(), hf(), APr(), Js(), cCt(), UQp(), qc(), fo(), vD(), MHe(), qn(), l2(), qt(), Ns();