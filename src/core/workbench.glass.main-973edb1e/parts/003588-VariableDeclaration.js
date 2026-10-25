var R0I = "suggest-details",
  kZc = class {
    constructor(t, e, n, i) {
      this._getFontInfo = t, this._getAdvancedExplainModeDetails = n, this._onDidClose = new Ze(), this.onDidClose = this._onDidClose.event, this._onDidChangeContents = new Ze(), this.onDidChangeContents = this._onDidChangeContents.event, this._disposables = new Pt(), this._renderDisposeable = this._disposables.add(new Pt()), this._borderWidth = 1, this._size = new ed(330, 0), this.domNode = wi(".suggest-details"), this.domNode.classList.add("no-docs"), this._markdownRenderer = i.createInstance(FY, {}), this._body = wi(".body"), this._scrollbar = new f0e(this._body, {
        alwaysConsumeMouseWheel: !0
      }), gr(this.domNode, this._scrollbar.getDomNode()), this._disposables.add(this._scrollbar), this._header = gr(this._body, wi(".header")), this._close = gr(this._header, wi("span" + ni.asCSSSelector(yt.close))), this._close.title = D(13019, null), this._close.role = "button", this._close.tabIndex = -1, this._type = gr(this._header, wi("p.type")), this._docs = gr(this._body, wi("p.docs")), this._configureFont(), this._disposables.add(e(() => this._configureFont()));
    }
    _configureFont() {
      const t = this._getFontInfo(),
        e = t.fontFamily,
        n = t.fontSize,
        i = t.lineHeight,
        r = t.fontWeight,
        s = `${n}px`,
        o = `${i}px`;
      this.domNode.style.fontSize = s, this.domNode.style.lineHeight = `${i / n}`, this.domNode.style.fontWeight = r, this._type.style.fontFamily = e, this._close.style.height = o, this._close.style.width = o;
    }
    dispose() {
      this._disposables.dispose(), this._onDidClose.dispose(), this._onDidChangeContents.dispose();
    }
    getLayoutInfo() {
      const t = this._getFontInfo().lineHeight,
        e = this._borderWidth,
        n = e * 2;
      return {
        lineHeight: t,
        borderWidth: e,
        borderHeight: n,
        verticalPadding: 22,
        horizontalPadding: 14
      };
    }
    renderLoading() {
      this._type.textContent = D(13020, null), this._docs.textContent = "", this.domNode.classList.remove("no-docs", "no-type"), this.layout(this.size.width, this.getLayoutInfo().lineHeight * 2), this._onDidChangeContents.fire(this);
    }
    renderItem(t, e) {
      this._renderDisposeable.clear();
      let {
          detail: n,
          documentation: i
        } = t.completion,
        r = "";
      if (e) {
        if (r += `score: ${t.score[0]}
`, r += `prefix: ${t.word ?? "(no prefix)"}
`, r += `replacementIndex: ${t.completion.replacementIndex}
`, r += `replacementLength: ${t.completion.replacementLength}
`, r += `index: ${t.idx}
`, this._getAdvancedExplainModeDetails) {
          const s = this._getAdvancedExplainModeDetails();
          s && (r += `${s}
`);
        }
        n = `Provider: ${t.completion.provider}`, i = new zg().appendCodeblock("empty", r);
      }
      if (!e && !jLb(t)) {
        this.clearContents();
        return;
      }
      if (this.domNode.classList.remove("no-docs", "no-type"), n) {
        const s = n.length > 1e5 ? `${n.substr(0, 1e5)}\u2026` : n;
        this._type.textContent = s, this._type.title = s, bw(this._type), this._type.classList.toggle("auto-wrap", !/\r?\n^\s+/gmi.test(s));
      } else ay(this._type), this._type.title = "", P1(this._type), this.domNode.classList.add("no-type");
      if (ay(this._docs), typeof i == "string") this._docs.classList.remove("markdown-docs"), this._docs.textContent = i;else if (i) {
        this._docs.classList.add("markdown-docs"), ay(this._docs);
        const s = this._markdownRenderer.render(i, {
          asyncRenderCallback: () => {
            this.layout(this._size.width, this._type.clientHeight + this._docs.clientHeight), this._onDidChangeContents.fire(this);
          }
        });
        this._docs.appendChild(s.element), this._renderDisposeable.add(s);
      }
      this.domNode.classList.toggle("detail-and-doc", !!n && !!i), this.domNode.style.userSelect = "text", this.domNode.tabIndex = -1, this._close.onmousedown = s => {
        s.preventDefault(), s.stopPropagation();
      }, this._close.onclick = s => {
        s.preventDefault(), s.stopPropagation(), this._onDidClose.fire();
      }, this._body.scrollTop = 0, this.layout(this._size.width, this._type.clientHeight + this._docs.clientHeight + this.getLayoutInfo().verticalPadding), this._onDidChangeContents.fire(this);
    }
    clearContents() {
      this.domNode.classList.add("no-docs"), this._type.textContent = "", this._docs.textContent = "";
    }
    get isEmpty() {
      return this.domNode.classList.contains("no-docs");
    }
    get size() {
      return this._size;
    }
    layout(t, e) {
      const n = new ed(t, e);
      ed.equals(n, this._size) || (this._size = n, Qoi(this.domNode, t, e)), this._scrollbar.scanDomNode();
    }
    scrollDown(t = 8) {
      this._body.scrollTop += t;
    }
    scrollUp(t = 8) {
      this._body.scrollTop -= t;
    }
    scrollTop() {
      this._body.scrollTop = 0;
    }
    scrollBottom() {
      this._body.scrollTop = this._body.scrollHeight;
    }
    pageDown() {
      this.scrollDown(80);
    }
    pageUp() {
      this.scrollUp(80);
    }
    set borderWidth(t) {
      this._borderWidth = t;
    }
    get borderWidth() {
      return this._borderWidth;
    }
    focus() {
      this.domNode.focus();
    }
  };
kZc = Ae([F(3, _n)], kZc);
var P0I = class {
  constructor(t, e) {
    this.widget = t, this._container = e, this._disposables = new Pt(), this._added = !1, this._resizable = this._disposables.add(new Wbn()), this._resizable.domNode.classList.add("suggest-details-container"), this._resizable.domNode.appendChild(t.domNode), this._resizable.enableSashes(!1, !0, !0, !1);
    let n,
      i,
      r = 0,
      s = 0;
    this._disposables.add(this._resizable.onDidWillResize(() => {
      n = this._topLeft, i = this._resizable.size;
    })), this._disposables.add(this._resizable.onDidResize(o => {
      if (n && i) {
        this.widget.layout(o.dimension.width, o.dimension.height);
        let a = !1;
        o.west && (s = i.width - o.dimension.width, a = !0), o.north && (r = i.height - o.dimension.height, a = !0), a && this._applyTopLeft({
          top: n.top + r,
          left: n.left + s
        });
      }
      o.done && (n = void 0, i = void 0, r = 0, s = 0, this._userSize = o.dimension);
    })), this._disposables.add(this.widget.onDidChangeContents(() => {
      this._anchorBox && this._placeAtAnchor(this._anchorBox, this._userSize ?? this.widget.size);
    }));
  }
  dispose() {
    this.widget.dispose(), this._disposables.dispose(), this.hide();
  }
  getId() {
    return "suggest.details";
  }
  getDomNode() {
    return this._resizable.domNode;
  }
  show() {
    this._added || (this._container.appendChild(this._resizable.domNode), this._added = !0);
  }
  hide(t = !1) {
    this._resizable.clearSashHoverState(), this._added && (this._container.removeChild(this._resizable.domNode), this._added = !1, this._anchorBox = void 0), t && (this._userSize = void 0, this.widget.clearContents());
  }
  placeAtAnchor(t) {
    const e = t.getBoundingClientRect();
    this._anchorBox = e, this.widget.layout(this._resizable.size.width, this._resizable.size.height), this._placeAtAnchor(this._anchorBox, this._userSize ?? this.widget.size);
  }
  _placeAtAnchor(t, e) {
    const n = ehe(this.getDomNode().ownerDocument.body),
      i = this.widget.getLayoutInfo(),
      r = new ed(220, 2 * i.lineHeight),
      s = t.top,
      o = (function () {
        const S = n.width - (t.left + t.width + i.borderWidth + i.horizontalPadding),
          k = -i.borderWidth + t.left + t.width,
          w = new ed(S, n.height - t.top - i.borderHeight - i.verticalPadding),
          T = w.with(void 0, t.top + t.height - i.borderHeight - i.verticalPadding);
        return {
          top: s,
          left: k,
          fit: S - e.width,
          maxSizeTop: w,
          maxSizeBottom: T,
          minSize: r.with(Math.min(S, r.width))
        };
      })(),
      a = (function () {
        const S = t.left - i.borderWidth - i.horizontalPadding,
          k = Math.max(i.horizontalPadding, t.left - e.width - i.borderWidth),
          w = new ed(S, n.height - t.top - i.borderHeight - i.verticalPadding),
          T = w.with(void 0, t.top + t.height - i.borderHeight - i.verticalPadding);
        return {
          top: s,
          left: k,
          fit: S - e.width,
          maxSizeTop: w,
          maxSizeBottom: T,
          minSize: r.with(Math.min(S, r.width))
        };
      })(),
      l = (function () {
        const S = t.left,
          k = -i.borderWidth + t.top + t.height,
          w = new ed(t.width - i.borderHeight, n.height - t.top - t.height - i.verticalPadding);
        return {
          top: k,
          left: S,
          fit: w.height - e.height,
          maxSizeBottom: w,
          maxSizeTop: w,
          minSize: r.with(w.width)
        };
      })(),
      c = [o, a, l],
      u = c.find(S => S.fit >= 0) ?? c.sort((S, k) => k.fit - S.fit)[0],
      d = t.top + t.height - i.borderHeight;
    let h,
      p = e.height;
    const f = Math.max(u.maxSizeTop.height, u.maxSizeBottom.height);
    p > f && (p = f);
    let g;
    p <= u.maxSizeTop.height ? (h = !0, g = u.maxSizeTop) : (h = !1, g = u.maxSizeBottom);
    let {
      top: _,
      left: b
    } = u;
    !h && p > t.height && (_ = d - p);
    const y = this._container;
    if (y) {
      const S = y.getBoundingClientRect();
      _ -= S.top, b -= S.left;
    }
    this._applyTopLeft({
      left: b,
      top: _
    }), this._resizable.enableSashes(!h, u === o, h, u !== o), this._resizable.minSize = u.minSize, this._resizable.maxSize = g, this._resizable.layout(p, Math.min(g.width, e.width)), this.widget.layout(this._resizable.size.width, this._resizable.size.height);
  }
  _applyTopLeft(t) {
    this._topLeft = t, this._resizable.domNode.style.top = `${t.top}px`, this._resizable.domNode.style.left = `${t.left}px`, this._resizable.domNode.style.position = "absolute";
  }
};
Vi(), Da(), gD();
var M0I = wi,
  AXi = {
    HasFocusedSuggestion: new pn("simpleSuggestWidgetHasFocusedSuggestion", !1, D(13009, null)),
    HasNavigated: new pn("simpleSuggestWidgetHasNavigated", !1, D(13010, null))
  },
  oNt = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c) {
      super(), this._container = t, this._persistedSize = e, this._options = n, this._getFontInfo = i, this._onDidFontConfigurationChange = r, this._getAdvancedExplainModeDetails = s, this._instantiationService = o, this._configurationService = a, this._storageService = l, this._state = 0, this._forceRenderingAbove = !1, this._explainMode = !1, this._pendingShowDetails = this._register(new ei()), this._pendingLayout = this._register(new ei()), this._ignoreFocusEvents = !1, this._showTimeout = this._register(new ZE()), this._onDidSelect = this._register(new Ze()), this.onDidSelect = this._onDidSelect.event, this._onDidHide = this._register(new Ze()), this.onDidHide = this._onDidHide.event, this._onDidShow = this._register(new Ze()), this.onDidShow = this._onDidShow.event, this._onDidFocus = this._register(new Lse()), this.onDidFocus = this._onDidFocus.event, this._onDidBlurDetails = this._register(new Ze()), this.onDidBlurDetails = this._onDidBlurDetails.event, this.element = this._register(new Wbn()), this.element.domNode.classList.add("workbench-suggest-widget"), this._container.appendChild(this.element.domNode), this._ctxSuggestWidgetHasFocusedSuggestion = AXi.HasFocusedSuggestion.bindTo(c), this._ctxSuggestWidgetHasBeenNavigated = AXi.HasNavigated.bindTo(c);
      class u {
        constructor(_, b, y = !1, S = !1) {
          this.persistedSize = _, this.currentSize = b, this.persistHeight = y, this.persistWidth = S;
        }
      }
      let d;
      this._register(this.element.onDidWillResize(() => {
        d = new u(this._persistedSize.restore(), this.element.size);
      })), this._register(this.element.onDidResize(g => {
        if (this._resize(g.dimension.width, g.dimension.height), d && (d.persistHeight = d.persistHeight || !!g.north || !!g.south, d.persistWidth = d.persistWidth || !!g.east || !!g.west), !!g.done) {
          if (d) {
            const {
                itemHeight: _,
                defaultSize: b
              } = this._getLayoutInfo(),
              y = Math.round(_ / 2);
            let {
              width: S,
              height: k
            } = this.element.size;
            (!d.persistHeight || Math.abs(d.currentSize.height - k) <= y) && (k = d.persistedSize?.height ?? b.height), (!d.persistWidth || Math.abs(d.currentSize.width - S) <= y) && (S = d.persistedSize?.width ?? b.width), this._persistedSize.store(new ed(S, k));
          }
          d = void 0;
        }
      }));
      const h = () => this.element.domNode.classList.toggle("no-icons", !a.getValue("editor.suggest.showIcons"));
      h();
      const p = this._instantiationService.createInstance(yZc, this._getFontInfo.bind(this), this._onDidFontConfigurationChange.bind(this));
      this._register(p), this._listElement = gr(this.element.domNode, M0I(".tree")), this._list = this._register(new F6("SuggestWidget", this._listElement, {
        getHeight: () => this._getLayoutInfo().itemHeight,
        getTemplateId: () => "suggestion"
      }, [p], {
        alwaysConsumeMouseWheel: !0,
        useShadows: !1,
        mouseSupport: !1,
        multipleSelectionSupport: !1,
        accessibilityProvider: {
          getRole: () => "listitem",
          getWidgetAriaLabel: () => D(13013, null),
          getWidgetRole: () => "listbox",
          getAriaLabel: g => {
            let _ = g.textLabel;
            const b = g.completion.kindLabel ?? "";
            if (typeof g.completion.label != "string") {
              const {
                detail: w,
                description: T
              } = g.completion.label;
              w && T ? _ = D(13014, null, _, w, T, b) : w ? _ = D(13015, null, _, w, b) : T && (_ = D(13016, null, _, T, b));
            } else _ = D(13017, null, _, b);
            const {
                documentation: y,
                detail: S
              } = g.completion,
              k = gY("{0}{1}", S || "", y ? typeof y == "string" ? y : y.value : "");
            return D(13018, null, _, k);
          }
        }
      })), this._register(this._list.onDidChangeFocus(g => {
        g.indexes.length && g.indexes[0] !== 0 && this._ctxSuggestWidgetHasBeenNavigated.set(!0);
      })), this._messageElement = gr(this.element.domNode, wi(".message"));
      const f = this._register(o.createInstance(kZc, this._getFontInfo.bind(this), this._onDidFontConfigurationChange.bind(this), this._getAdvancedExplainModeDetails.bind(this)));
      this._register(f.onDidClose(() => this.toggleDetails())), this._details = this._register(new P0I(f, this._listElement)), this._register(si(this._details.widget.domNode, "blur", g => this._onDidBlurDetails.fire(g))), n.statusBarMenuId && n.showStatusBarSettingId && a.getValue(n.showStatusBarSettingId) && (this._status = this._register(o.createInstance(OEn, this.element.domNode, n.statusBarMenuId)), this.element.domNode.classList.toggle("with-status-bar", !0)), this._register(this._list.onMouseDown(g => this._onListMouseDownOrTap(g))), this._register(this._list.onTap(g => this._onListMouseDownOrTap(g))), this._register(this._list.onDidChangeFocus(g => this._onListFocus(g))), this._register(this._list.onDidChangeSelection(g => this._onListSelection(g))), this._register(this._onDidFontConfigurationChange(() => {
        this._completionModel && this._list.splice(0, this._completionModel.items.length, this._completionModel.items);
      })), this._register(a.onDidChangeConfiguration(g => {
        if (g.affectsConfiguration("editor.suggest.showIcons") && h(), n.statusBarMenuId && n.showStatusBarSettingId && g.affectsConfiguration(n.showStatusBarSettingId)) {
          const _ = a.getValue(n.showStatusBarSettingId);
          _ && !this._status ? (this._status = this._register(o.createInstance(OEn, this.element.domNode, n.statusBarMenuId)), this._status.show()) : _ && this._status ? this._status.show() : this._status && (this._status.element.remove(), this._status.dispose(), this._status = void 0, this._layout(void 0)), this.element.domNode.classList.toggle("with-status-bar", _);
        }
      }));
    }
    get list() {
      return this._list;
    }
    _onListFocus(t) {
      if (this._ignoreFocusEvents) return;
      if (this._state === 5 && this._setState(3), !t.elements.length) {
        this._currentSuggestionDetails && (this._currentSuggestionDetails.cancel(), this._currentSuggestionDetails = void 0, this._focusedItem = void 0, this._ctxSuggestWidgetHasFocusedSuggestion.set(!1)), this._clearAriaActiveDescendant();
        return;
      }
      if (!this._completionModel) return;
      this._ctxSuggestWidgetHasFocusedSuggestion.set(!0);
      const e = t.elements[0],
        n = t.indexes[0];
      if (e !== this._focusedItem) {
        this._currentSuggestionDetails?.cancel(), this._currentSuggestionDetails = void 0, this._focusedItem = e, this._list.reveal(n);
        const i = ULb(n),
          r = al().document.activeElement;
        r && i ? (r.setAttribute("aria-haspopup", "true"), r.setAttribute("aria-autocomplete", "list"), r.setAttribute("aria-activedescendant", i)) : this._clearAriaActiveDescendant(), this._currentSuggestionDetails = XE(async s => {
          const o = $l(() => {
              this._isDetailsVisible() && this._showDetails(!0, !1);
            }, 250),
            a = s.onCancellationRequested(() => o.dispose());
          try {
            return await Promise.resolve();
          } finally {
            o.dispose(), a.dispose();
          }
        }), this._currentSuggestionDetails.then(() => {
          n >= this._list.length || e !== this._list.element(n) || (this._ignoreFocusEvents = !0, this._list.splice(n, 1, [e]), this._list.setFocus([n]), this._ignoreFocusEvents = !1, this._isDetailsVisible() ? this._showDetails(!1, !1) : this.element.domNode.classList.remove("docs-side"));
        }).catch();
      }
      this._onDidFocus.fire({
        item: e,
        index: n,
        model: this._completionModel
      });
    }
    _clearAriaActiveDescendant() {
      const t = al().document.activeElement;
      t && (t.setAttribute("aria-haspopup", "false"), t.setAttribute("aria-autocomplete", "both"), t.removeAttribute("aria-activedescendant"));
    }
    setCompletionModel(t) {
      this._completionModel = t;
    }
    hasCompletions() {
      return this._completionModel?.items.length !== 0;
    }
    resetWidgetSize() {
      this._persistedSize.reset();
    }
    showSuggestions(t, e, n, i) {
      if (this._cursorPosition = i, e && this._state !== 2 && this._state !== 0) {
        this._setState(4);
        return;
      }
      if ((this._completionModel?.items.length ?? 0) === 0) {
        this._setState(n ? 0 : 2), this._completionModel = void 0;
        return;
      }
      try {
        this._list.splice(0, this._list.length, this._completionModel?.items ?? []), this._setState(e ? 4 : 3), this._list.reveal(t, 0), this._list.setFocus([t]);
      } finally {}
      this._pendingLayout.value = _7t(Qr(this.element.domNode), () => {
        this._pendingLayout.clear(), this._layout(this.element.size);
      }), this._afterRender();
    }
    setLineContext(t) {
      this._completionModel && (this._completionModel.lineContext = t);
    }
    _setState(t) {
      if (this._state !== t) switch (this._state = t, this.element.domNode.classList.toggle("frozen", t === 4), this.element.domNode.classList.remove("message"), t) {
        case 0:
          this._status && P1(this._status.element), P1(this._listElement), P1(this._messageElement), P1(this.element.domNode), this._details.hide(!0), this._status?.hide(), this._ctxSuggestWidgetHasFocusedSuggestion.reset(), this._showTimeout.cancel(), this.element.domNode.classList.remove("visible"), this._list.splice(0, this._list.length), this._focusedItem = void 0, this._cappedHeight = void 0, this._explainMode = !1;
          break;
        case 1:
          this.element.domNode.classList.add("message"), this._messageElement.textContent = oNt.LOADING_MESSAGE, P1(this._listElement), this._status && P1(this._status.element), bw(this._messageElement), this._details.hide(), this._show(), this._focusedItem = void 0;
          break;
        case 2:
          this.element.domNode.classList.add("message"), this._messageElement.textContent = oNt.NO_SUGGESTIONS_MESSAGE, P1(this._listElement), this._status && P1(this._status.element), bw(this._messageElement), this._details.hide(), this._show(), this._focusedItem = void 0, nhe(oNt.NO_SUGGESTIONS_MESSAGE);
          break;
        case 3:
          P1(this._messageElement), this._showListAndStatus(), this._show();
          break;
        case 4:
          P1(this._messageElement), this._showListAndStatus(), this._show();
          break;
        case 5:
          P1(this._messageElement), this._showListAndStatus(), this._details.show(), this._show();
          break;
      }
    }
    _showListAndStatus() {
      this._status ? bw(this._listElement, this._status.element) : bw(this._listElement);
    }
    _show() {
      this._status?.show(), bw(this.element.domNode), this._layout(this._persistedSize.restore()), this._onDidShow.fire(this), this._showTimeout.cancelAndSet(() => {
        this.element.domNode.classList.add("visible");
      }, 100);
    }
    toggleDetailsFocus() {
      this._state === 5 ? (this._list.setFocus(this._list.getFocus()), this._setState(3)) : this._state === 3 && (this._setState(5), this._isDetailsVisible() ? this._details.widget.focus() : this.toggleDetails(!0));
    }
    toggleDetails(t = !1) {
      this._isDetailsVisible() ? (this._pendingShowDetails.clear(), this._setDetailsVisible(!1), this._details.hide(), this.element.domNode.classList.remove("shows-details")) : (jLb(this._list.getFocusedElements()[0]) || this._explainMode) && (this._state === 3 || this._state === 5 || this._state === 4) && (this._setDetailsVisible(!0), this._showDetails(!1, t));
    }
    _showDetails(t, e) {
      this._pendingShowDetails.value = _7t(Qr(this.element.domNode), () => {
        this._pendingShowDetails.clear(), this._details.show();
        let n = !1;
        t ? this._details.widget.renderLoading() : this._details.widget.renderItem(this._list.getFocusedElements()[0], this._explainMode), this._details.widget.isEmpty ? this._details.hide() : (this._positionDetails(), this.element.domNode.classList.add("shows-details"), e && (this._details.widget.focus(), n = !0));
      });
    }
    toggleExplainMode() {
      this._list.getFocusedElements()[0] && (this._explainMode = !this._explainMode, this._isDetailsVisible() ? this._showDetails(!1, !1) : this.toggleDetails());
    }
    hide() {
      this._pendingLayout.clear(), this._pendingShowDetails.clear(), this._ctxSuggestWidgetHasBeenNavigated.reset(), this._setState(0), this._onDidHide.fire(this), P1(this.element.domNode), this.element.clearSashHoverState();
      const t = this._persistedSize.restore(),
        e = Math.ceil(this._getLayoutInfo().itemHeight * 4.3);
      t && t.height < e && this._persistedSize.store(t.with(void 0, e));
    }
    _layout(t) {
      if (!this._cursorPosition) return;
      const e = ehe(this._container.ownerDocument.body),
        n = this._getLayoutInfo();
      t || (t = n.defaultSize);
      let i = t.height,
        r = t.width;
      this._status && (this._status.element.style.height = `${n.itemHeight}px`);
      const s = e.width - n.borderHeight - 2 * n.horizontalPadding;
      r > s && (r = s);
      const o = this._completionModel ? this._completionModel.stats.pLabelLen * n.typicalHalfwidthCharacterWidth : r,
        a = n.statusBarHeight + this._list.contentHeight + this._messageElement.clientHeight + n.borderHeight,
        l = n.itemHeight + n.statusBarHeight,
        c = Ox(this._container),
        u = this._cursorPosition,
        d = c.top + u.top + u.height,
        h = Math.min(e.height - d - n.verticalPadding, a),
        p = c.top + u.top - n.verticalPadding,
        f = Math.min(p, a);
      let g = Math.min(Math.max(f, h) + n.borderHeight, a);
      i === this._cappedHeight?.capped && (i = this._cappedHeight.wanted), i < l && (i = l), i > g && (i = g), i > h || this._forceRenderingAbove && p > 150 ? (this._preference = 0, this.element.enableSashes(!0, !0, !1, !1), g = f) : (this._preference = 1, this.element.enableSashes(!1, !0, !0, !1), g = h), this.element.preferredSize = new ed(o, n.defaultSize.height), this.element.maxSize = new ed(s, g), this.element.minSize = new ed(220, l), this._cappedHeight = i === a ? {
        wanted: this._cappedHeight?.wanted ?? t.height,
        capped: i
      } : void 0, this.element.domNode.style.left = `${this._cursorPosition.left}px`, this._preference === 0 ? this.element.domNode.style.top = `${this._cursorPosition.top - i - n.borderHeight}px` : this.element.domNode.style.top = `${this._cursorPosition.top + this._cursorPosition.height}px`, this._resize(r, i);
    }
    _afterRender() {
      this._state === 2 || this._state === 1 || (this._isDetailsVisible() && !this._details.widget.isEmpty && this._details.show(), this._positionDetails());
    }
    _resize(t, e) {
      const {
        width: n,
        height: i
      } = this.element.maxSize;
      t = Math.min(n, t), i && (e = Math.min(i, e));
      const {
        statusBarHeight: r
      } = this._getLayoutInfo();
      this._list.layout(e - r, t), this._listElement.style.height = `${e - r}px`, this._listElement.style.width = `${t}px`, this.element.layout(e, t), this._cursorPosition && this._preference === 0 && (this.element.domNode.style.top = `${this._cursorPosition.top - e}px`), this._positionDetails();
    }
    _positionDetails() {
      this._isDetailsVisible() && this._details.placeAtAnchor(this.element.domNode);
    }
    _getLayoutInfo() {
      const t = this._getFontInfo(),
        e = R1(t.lineHeight, 8, 1e3),
        n = !this._options.statusBarMenuId || !this._options.showStatusBarSettingId || !this._configurationService.getValue(this._options.showStatusBarSettingId) || this._state === 2 || this._state === 1 ? 0 : e,
        i = this._details.widget.borderWidth,
        r = 2 * i;
      return {
        itemHeight: e,
        statusBarHeight: n,
        borderWidth: i,
        borderHeight: r,
        typicalHalfwidthCharacterWidth: 10,
        verticalPadding: 22,
        horizontalPadding: 14,
        defaultSize: new ed(430, n + 12 * e + r)
      };
    }
    _onListMouseDownOrTap(t) {
      typeof t.element > "u" || typeof t.index > "u" || (t.browserEvent.preventDefault(), t.browserEvent.stopPropagation(), this._select(t.element, t.index));
    }
    _onListSelection(t) {
      t.elements.length && this._select(t.elements[0], t.indexes[0]);
    }
    _select(t, e) {
      const n = this._completionModel;
      n && this._onDidSelect.fire({
        item: t,
        index: e,
        model: n
      });
    }
    selectNext() {
      this._list.focusNext(1, !0);
      const t = this._list.getFocus();
      return t.length > 0 && this._list.reveal(t[0]), !0;
    }
    selectNextPage() {
      this._list.focusNextPage();
      const t = this._list.getFocus();
      return t.length > 0 && this._list.reveal(t[0]), !0;
    }
    selectPrevious() {
      this._list.focusPrevious(1, !0);
      const t = this._list.getFocus();
      return t.length > 0 && this._list.reveal(t[0]), !0;
    }
    selectPreviousPage() {
      this._list.focusPreviousPage();
      const t = this._list.getFocus();
      return t.length > 0 && this._list.reveal(t[0]), !0;
    }
    getFocusedItem() {
      if (this._completionModel) return {
        item: this._list.getFocusedElements()[0],
        index: this._list.getFocus()[0],
        model: this._completionModel
      };
    }
    _isDetailsVisible() {
      return this._storageService.getBoolean("expandSuggestionDocs", 0, !1);
    }
    _setDetailsVisible(t) {
      this._storageService.store("expandSuggestionDocs", t, 0, 0);
    }
    forceRenderingAbove() {
      this._forceRenderingAbove || (this._forceRenderingAbove = !0, this._layout(this._persistedSize.restore()));
    }
    stopForceRenderingAbove() {
      this._forceRenderingAbove = !1;
    }
  };
oNt.LOADING_MESSAGE = D(13011, null), oNt.NO_SUGGESTIONS_MESSAGE = D(13012, null), oNt = Ae([F(6, _n), F(7, fi), F(8, yi), F(9, Dr)], oNt), fo(), id(), ss(), xv(), zAr(), E(), Ri(), Da();
var D0I = class extends A0I {
    constructor(t, e) {
      super(t, e, N0I);
    }
  },
  N0I = (t, e, n) => {
    if (e.completion.kind === xg.InlineSuggestionAlwaysOnTop && e.completion.kind !== n.completion.kind) return -1;
    if (n.completion.kind === xg.InlineSuggestionAlwaysOnTop && e.completion.kind !== n.completion.kind) return 1;
    let i = n.score[0] - e.score[0];
    if (i !== 0) return i;
    if (e.completion.kind === xg.InlineSuggestion && e.completion.kind !== n.completion.kind) return -1;
    if (n.completion.kind === xg.InlineSuggestion && e.completion.kind !== n.completion.kind) return 1;
    if (e.underscorePenalty !== n.underscorePenalty) return e.underscorePenalty - n.underscorePenalty;
    if (!t.includes(" ") && e.completion.kind === xg.File && n.completion.kind === xg.File) {
      if (e.labelLowExcludeFileExt !== n.labelLowExcludeFileExt) return e.labelLowExcludeFileExt.localeCompare(n.labelLowExcludeFileExt, void 0, {
        ignorePunctuation: !0
      });
      if (i = e.labelLowExcludeFileExt.length - n.labelLowExcludeFileExt.length, i !== 0 || (i = $Lb(n.fileExtLow) - $Lb(e.fileExtLow), i !== 0) || (i = e.fileExtLow.length - n.fileExtLow.length, i !== 0)) return i;
    }
    if (e.completion.kind === xg.Method && n.completion.kind === xg.Method && (typeof e.completion.label != "string" && e.completion.label.description && typeof n.completion.label != "string" && n.completion.label.description ? i = 0 : typeof e.completion.label != "string" && e.completion.label.description ? i = -2 : typeof n.completion.label != "string" && n.completion.label.description && (i = 2), i += (n.completion.detail ? 1 : 0) + (n.completion.documentation ? 2 : 0) - (e.completion.detail ? 1 : 0) - (e.completion.documentation ? 2 : 0), i !== 0)) return i;
    if (e.completion.kind === xg.Folder && n.completion.kind === xg.Folder && e.labelLowNormalizedPath && n.labelLowNormalizedPath) {
      if (i = lmd(e.labelLowNormalizedPath, "/") - lmd(n.labelLowNormalizedPath, "/"), i !== 0) return i;
      if (n.labelLowNormalizedPath.startsWith(e.labelLowNormalizedPath)) return -1;
      if (e.labelLowNormalizedPath.startsWith(n.labelLowNormalizedPath)) return 1;
    }
    if (e.completion.kind !== n.completion.kind) {
      if ((e.completion.kind === xg.Method || e.completion.kind === xg.Alias) && n.completion.kind !== xg.Method && n.completion.kind !== xg.Alias) return -1;
      if ((n.completion.kind === xg.Method || n.completion.kind === xg.Alias) && e.completion.kind !== xg.Method && e.completion.kind !== xg.Alias || (e.completion.kind === xg.File || e.completion.kind === xg.Folder) && n.completion.kind !== xg.File && n.completion.kind !== xg.Folder) return 1;
      if ((n.completion.kind === xg.File || n.completion.kind === xg.Folder) && e.completion.kind !== xg.File && e.completion.kind !== xg.Folder) return -1;
    }
    return e.labelLow.localeCompare(n.labelLow, void 0, {
      ignorePunctuation: !0
    });
  },
  L0I = new Map(La ? [["ps1", .09], ["exe", .08], ["bat", .07], ["cmd", .07], ["msi", .06], ["com", .06], ["sh", -.05], ["bash", -.05], ["zsh", -.05], ["fish", -.05], ["csh", -.06], ["ksh", -.06]] : [["ps1", .05], ["bat", -.05], ["cmd", -.05], ["exe", -.05], ["sh", .05], ["bash", .05], ["zsh", .05], ["fish", .05], ["csh", .04], ["ksh", .04], ["py", .05], ["pl", .05]]);
function $Lb(t) {
  return L0I.get(t) || 0;
}
Xn(), Lt(), E(), pPr(), iB(), Lt(), v_(), vs();