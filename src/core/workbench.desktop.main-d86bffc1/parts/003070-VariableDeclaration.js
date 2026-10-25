var $Ik = ze,
  FQn = {
    HasFocusedSuggestion: new Mt("simpleSuggestWidgetHasFocusedSuggestion", !1, k(13009, null)),
    HasNavigated: new Mt("simpleSuggestWidgetHasNavigated", !1, k(13010, null))
  },
  tlt = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      super(), this._container = e, this._persistedSize = t, this._options = n, this._getFontInfo = i, this._onDidFontConfigurationChange = r, this._getAdvancedExplainModeDetails = s, this._instantiationService = o, this._configurationService = a, this._storageService = c, this._state = 0, this._forceRenderingAbove = !1, this._explainMode = !1, this._pendingShowDetails = this._register(new on()), this._pendingLayout = this._register(new on()), this._ignoreFocusEvents = !1, this._showTimeout = this._register(new IE()), this._onDidSelect = this._register(new be()), this.onDidSelect = this._onDidSelect.event, this._onDidHide = this._register(new be()), this.onDidHide = this._onDidHide.event, this._onDidShow = this._register(new be()), this.onDidShow = this._onDidShow.event, this._onDidFocus = this._register(new _V()), this.onDidFocus = this._onDidFocus.event, this._onDidBlurDetails = this._register(new be()), this.onDidBlurDetails = this._onDidBlurDetails.event, this.element = this._register(new n9t()), this.element.domNode.classList.add("workbench-suggest-widget"), this._container.appendChild(this.element.domNode), this._ctxSuggestWidgetHasFocusedSuggestion = FQn.HasFocusedSuggestion.bindTo(l), this._ctxSuggestWidgetHasBeenNavigated = FQn.HasNavigated.bindTo(l);
      class u {
        constructor(b, y, w = !1, E = !1) {
          this.persistedSize = b, this.currentSize = y, this.persistHeight = w, this.persistWidth = E;
        }
      }
      let h;
      this._register(this.element.onDidWillResize(() => {
        h = new u(this._persistedSize.restore(), this.element.size);
      })), this._register(this.element.onDidResize(v => {
        if (this._resize(v.dimension.width, v.dimension.height), h && (h.persistHeight = h.persistHeight || !!v.north || !!v.south, h.persistWidth = h.persistWidth || !!v.east || !!v.west), !!v.done) {
          if (h) {
            const {
                itemHeight: b,
                defaultSize: y
              } = this._getLayoutInfo(),
              w = Math.round(b / 2);
            let {
              width: E,
              height: x
            } = this.element.size;
            (!h.persistHeight || Math.abs(h.currentSize.height - x) <= w) && (x = h.persistedSize?.height ?? y.height), (!h.persistWidth || Math.abs(h.currentSize.width - E) <= w) && (E = h.persistedSize?.width ?? y.width), this._persistedSize.store(new Pc(E, x));
          }
          h = void 0;
        }
      }));
      const p = () => this.element.domNode.classList.toggle("no-icons", !a.getValue("editor.suggest.showIcons"));
      p();
      const g = this._instantiationService.createInstance(XMa, this._getFontInfo.bind(this), this._onDidFontConfigurationChange.bind(this));
      this._register(g), this._listElement = Ze(this.element.domNode, $Ik(".tree")), this._list = this._register(new gR("SuggestWidget", this._listElement, {
        getHeight: () => this._getLayoutInfo().itemHeight,
        getTemplateId: () => "suggestion"
      }, [g], {
        alwaysConsumeMouseWheel: !0,
        useShadows: !1,
        mouseSupport: !1,
        multipleSelectionSupport: !1,
        accessibilityProvider: {
          getRole: () => "listitem",
          getWidgetAriaLabel: () => k(13013, null),
          getWidgetRole: () => "listbox",
          getAriaLabel: v => {
            let b = v.textLabel;
            const y = v.completion.kindLabel ?? "";
            if (typeof v.completion.label != "string") {
              const {
                detail: A,
                description: M
              } = v.completion.label;
              A && M ? b = k(13014, null, b, A, M, y) : A ? b = k(13015, null, b, A, y) : M && (b = k(13016, null, b, M, y));
            } else b = k(13017, null, b, y);
            const {
                documentation: w,
                detail: E
              } = v.completion,
              x = GO("{0}{1}", E || "", w ? typeof w == "string" ? w : w.value : "");
            return k(13018, null, b, x);
          }
        }
      })), this._register(this._list.onDidChangeFocus(v => {
        v.indexes.length && v.indexes[0] !== 0 && this._ctxSuggestWidgetHasBeenNavigated.set(!0);
      })), this._messageElement = Ze(this.element.domNode, ze(".message"));
      const f = this._register(o.createInstance(QMa, this._getFontInfo.bind(this), this._onDidFontConfigurationChange.bind(this), this._getAdvancedExplainModeDetails.bind(this)));
      this._register(f.onDidClose(() => this.toggleDetails())), this._details = this._register(new UIk(f, this._listElement)), this._register(Yt(this._details.widget.domNode, "blur", v => this._onDidBlurDetails.fire(v))), n.statusBarMenuId && n.showStatusBarSettingId && a.getValue(n.showStatusBarSettingId) && (this._status = this._register(o.createInstance(_Hn, this.element.domNode, n.statusBarMenuId)), this.element.domNode.classList.toggle("with-status-bar", !0)), this._register(this._list.onMouseDown(v => this._onListMouseDownOrTap(v))), this._register(this._list.onTap(v => this._onListMouseDownOrTap(v))), this._register(this._list.onDidChangeFocus(v => this._onListFocus(v))), this._register(this._list.onDidChangeSelection(v => this._onListSelection(v))), this._register(this._onDidFontConfigurationChange(() => {
        this._completionModel && this._list.splice(0, this._completionModel.items.length, this._completionModel.items);
      })), this._register(a.onDidChangeConfiguration(v => {
        if (v.affectsConfiguration("editor.suggest.showIcons") && p(), n.statusBarMenuId && n.showStatusBarSettingId && v.affectsConfiguration(n.showStatusBarSettingId)) {
          const b = a.getValue(n.showStatusBarSettingId);
          b && !this._status ? (this._status = this._register(o.createInstance(_Hn, this.element.domNode, n.statusBarMenuId)), this._status.show()) : b && this._status ? this._status.show() : this._status && (this._status.element.remove(), this._status.dispose(), this._status = void 0, this._layout(void 0)), this.element.domNode.classList.toggle("with-status-bar", b);
        }
      }));
    }
    get list() {
      return this._list;
    }
    _onListFocus(e) {
      if (this._ignoreFocusEvents) return;
      if (this._state === 5 && this._setState(3), !e.elements.length) {
        this._currentSuggestionDetails && (this._currentSuggestionDetails.cancel(), this._currentSuggestionDetails = void 0, this._focusedItem = void 0, this._ctxSuggestWidgetHasFocusedSuggestion.set(!1)), this._clearAriaActiveDescendant();
        return;
      }
      if (!this._completionModel) return;
      this._ctxSuggestWidgetHasFocusedSuggestion.set(!0);
      const t = e.elements[0],
        n = e.indexes[0];
      if (t !== this._focusedItem) {
        this._currentSuggestionDetails?.cancel(), this._currentSuggestionDetails = void 0, this._focusedItem = t, this._list.reveal(n);
        const i = v3m(n),
          r = ua().document.activeElement;
        r && i ? (r.setAttribute("aria-haspopup", "true"), r.setAttribute("aria-autocomplete", "list"), r.setAttribute("aria-activedescendant", i)) : this._clearAriaActiveDescendant(), this._currentSuggestionDetails = Vb(async s => {
          const o = nl(() => {
              this._isDetailsVisible() && this._showDetails(!0, !1);
            }, 250),
            a = s.onCancellationRequested(() => o.dispose());
          try {
            return await Promise.resolve();
          } finally {
            o.dispose(), a.dispose();
          }
        }), this._currentSuggestionDetails.then(() => {
          n >= this._list.length || t !== this._list.element(n) || (this._ignoreFocusEvents = !0, this._list.splice(n, 1, [t]), this._list.setFocus([n]), this._ignoreFocusEvents = !1, this._isDetailsVisible() ? this._showDetails(!1, !1) : this.element.domNode.classList.remove("docs-side"));
        }).catch();
      }
      this._onDidFocus.fire({
        item: t,
        index: n,
        model: this._completionModel
      });
    }
    _clearAriaActiveDescendant() {
      const e = ua().document.activeElement;
      e && (e.setAttribute("aria-haspopup", "false"), e.setAttribute("aria-autocomplete", "both"), e.removeAttribute("aria-activedescendant"));
    }
    setCompletionModel(e) {
      this._completionModel = e;
    }
    hasCompletions() {
      return this._completionModel?.items.length !== 0;
    }
    resetWidgetSize() {
      this._persistedSize.reset();
    }
    showSuggestions(e, t, n, i) {
      if (this._cursorPosition = i, t && this._state !== 2 && this._state !== 0) {
        this._setState(4);
        return;
      }
      if ((this._completionModel?.items.length ?? 0) === 0) {
        this._setState(n ? 0 : 2), this._completionModel = void 0;
        return;
      }
      try {
        this._list.splice(0, this._list.length, this._completionModel?.items ?? []), this._setState(t ? 4 : 3), this._list.reveal(e, 0), this._list.setFocus([e]);
      } finally {}
      this._pendingLayout.value = w9e(Ii(this.element.domNode), () => {
        this._pendingLayout.clear(), this._layout(this.element.size);
      }), this._afterRender();
    }
    setLineContext(e) {
      this._completionModel && (this._completionModel.lineContext = e);
    }
    _setState(e) {
      if (this._state !== e) switch (this._state = e, this.element.domNode.classList.toggle("frozen", e === 4), this.element.domNode.classList.remove("message"), e) {
        case 0:
          this._status && xp(this._status.element), xp(this._listElement), xp(this._messageElement), xp(this.element.domNode), this._details.hide(!0), this._status?.hide(), this._ctxSuggestWidgetHasFocusedSuggestion.reset(), this._showTimeout.cancel(), this.element.domNode.classList.remove("visible"), this._list.splice(0, this._list.length), this._focusedItem = void 0, this._cappedHeight = void 0, this._explainMode = !1;
          break;
        case 1:
          this.element.domNode.classList.add("message"), this._messageElement.textContent = tlt.LOADING_MESSAGE, xp(this._listElement), this._status && xp(this._status.element), Jg(this._messageElement), this._details.hide(), this._show(), this._focusedItem = void 0;
          break;
        case 2:
          this.element.domNode.classList.add("message"), this._messageElement.textContent = tlt.NO_SUGGESTIONS_MESSAGE, xp(this._listElement), this._status && xp(this._status.element), Jg(this._messageElement), this._details.hide(), this._show(), this._focusedItem = void 0, _x(tlt.NO_SUGGESTIONS_MESSAGE);
          break;
        case 3:
          xp(this._messageElement), this._showListAndStatus(), this._show();
          break;
        case 4:
          xp(this._messageElement), this._showListAndStatus(), this._show();
          break;
        case 5:
          xp(this._messageElement), this._showListAndStatus(), this._details.show(), this._show();
          break;
      }
    }
    _showListAndStatus() {
      this._status ? Jg(this._listElement, this._status.element) : Jg(this._listElement);
    }
    _show() {
      this._status?.show(), Jg(this.element.domNode), this._layout(this._persistedSize.restore()), this._onDidShow.fire(this), this._showTimeout.cancelAndSet(() => {
        this.element.domNode.classList.add("visible");
      }, 100);
    }
    toggleDetailsFocus() {
      this._state === 5 ? (this._list.setFocus(this._list.getFocus()), this._setState(3)) : this._state === 3 && (this._setState(5), this._isDetailsVisible() ? this._details.widget.focus() : this.toggleDetails(!0));
    }
    toggleDetails(e = !1) {
      this._isDetailsVisible() ? (this._pendingShowDetails.clear(), this._setDetailsVisible(!1), this._details.hide(), this.element.domNode.classList.remove("shows-details")) : (_3m(this._list.getFocusedElements()[0]) || this._explainMode) && (this._state === 3 || this._state === 5 || this._state === 4) && (this._setDetailsVisible(!0), this._showDetails(!1, e));
    }
    _showDetails(e, t) {
      this._pendingShowDetails.value = w9e(Ii(this.element.domNode), () => {
        this._pendingShowDetails.clear(), this._details.show();
        let n = !1;
        e ? this._details.widget.renderLoading() : this._details.widget.renderItem(this._list.getFocusedElements()[0], this._explainMode), this._details.widget.isEmpty ? this._details.hide() : (this._positionDetails(), this.element.domNode.classList.add("shows-details"), t && (this._details.widget.focus(), n = !0));
      });
    }
    toggleExplainMode() {
      this._list.getFocusedElements()[0] && (this._explainMode = !this._explainMode, this._isDetailsVisible() ? this._showDetails(!1, !1) : this.toggleDetails());
    }
    hide() {
      this._pendingLayout.clear(), this._pendingShowDetails.clear(), this._ctxSuggestWidgetHasBeenNavigated.reset(), this._setState(0), this._onDidHide.fire(this), xp(this.element.domNode), this.element.clearSashHoverState();
      const e = this._persistedSize.restore(),
        t = Math.ceil(this._getLayoutInfo().itemHeight * 4.3);
      e && e.height < t && this._persistedSize.store(e.with(void 0, t));
    }
    _layout(e) {
      if (!this._cursorPosition) return;
      const t = wV(this._container.ownerDocument.body),
        n = this._getLayoutInfo();
      e || (e = n.defaultSize);
      let i = e.height,
        r = e.width;
      this._status && (this._status.element.style.height = `${n.itemHeight}px`);
      const s = t.width - n.borderHeight - 2 * n.horizontalPadding;
      r > s && (r = s);
      const o = this._completionModel ? this._completionModel.stats.pLabelLen * n.typicalHalfwidthCharacterWidth : r,
        a = n.statusBarHeight + this._list.contentHeight + this._messageElement.clientHeight + n.borderHeight,
        c = n.itemHeight + n.statusBarHeight,
        l = Nk(this._container),
        u = this._cursorPosition,
        h = l.top + u.top + u.height,
        p = Math.min(t.height - h - n.verticalPadding, a),
        g = l.top + u.top - n.verticalPadding,
        f = Math.min(g, a);
      let v = Math.min(Math.max(f, p) + n.borderHeight, a);
      i === this._cappedHeight?.capped && (i = this._cappedHeight.wanted), i < c && (i = c), i > v && (i = v), i > p || this._forceRenderingAbove && g > 150 ? (this._preference = 0, this.element.enableSashes(!0, !0, !1, !1), v = f) : (this._preference = 1, this.element.enableSashes(!1, !0, !0, !1), v = p), this.element.preferredSize = new Pc(o, n.defaultSize.height), this.element.maxSize = new Pc(s, v), this.element.minSize = new Pc(220, c), this._cappedHeight = i === a ? {
        wanted: this._cappedHeight?.wanted ?? e.height,
        capped: i
      } : void 0, this.element.domNode.style.left = `${this._cursorPosition.left}px`, this._preference === 0 ? this.element.domNode.style.top = `${this._cursorPosition.top - i - n.borderHeight}px` : this.element.domNode.style.top = `${this._cursorPosition.top + this._cursorPosition.height}px`, this._resize(r, i);
    }
    _afterRender() {
      this._state === 2 || this._state === 1 || (this._isDetailsVisible() && !this._details.widget.isEmpty && this._details.show(), this._positionDetails());
    }
    _resize(e, t) {
      const {
        width: n,
        height: i
      } = this.element.maxSize;
      e = Math.min(n, e), i && (t = Math.min(i, t));
      const {
        statusBarHeight: r
      } = this._getLayoutInfo();
      this._list.layout(t - r, e), this._listElement.style.height = `${t - r}px`, this._listElement.style.width = `${e}px`, this.element.layout(t, e), this._cursorPosition && this._preference === 0 && (this.element.domNode.style.top = `${this._cursorPosition.top - t}px`), this._positionDetails();
    }
    _positionDetails() {
      this._isDetailsVisible() && this._details.placeAtAnchor(this.element.domNode);
    }
    _getLayoutInfo() {
      const e = this._getFontInfo(),
        t = H_(e.lineHeight, 8, 1e3),
        n = !this._options.statusBarMenuId || !this._options.showStatusBarSettingId || !this._configurationService.getValue(this._options.showStatusBarSettingId) || this._state === 2 || this._state === 1 ? 0 : t,
        i = this._details.widget.borderWidth,
        r = 2 * i;
      return {
        itemHeight: t,
        statusBarHeight: n,
        borderWidth: i,
        borderHeight: r,
        typicalHalfwidthCharacterWidth: 10,
        verticalPadding: 22,
        horizontalPadding: 14,
        defaultSize: new Pc(430, n + 12 * t + r)
      };
    }
    _onListMouseDownOrTap(e) {
      typeof e.element > "u" || typeof e.index > "u" || (e.browserEvent.preventDefault(), e.browserEvent.stopPropagation(), this._select(e.element, e.index));
    }
    _onListSelection(e) {
      e.elements.length && this._select(e.elements[0], e.indexes[0]);
    }
    _select(e, t) {
      const n = this._completionModel;
      n && this._onDidSelect.fire({
        item: e,
        index: t,
        model: n
      });
    }
    selectNext() {
      this._list.focusNext(1, !0);
      const e = this._list.getFocus();
      return e.length > 0 && this._list.reveal(e[0]), !0;
    }
    selectNextPage() {
      this._list.focusNextPage();
      const e = this._list.getFocus();
      return e.length > 0 && this._list.reveal(e[0]), !0;
    }
    selectPrevious() {
      this._list.focusPrevious(1, !0);
      const e = this._list.getFocus();
      return e.length > 0 && this._list.reveal(e[0]), !0;
    }
    selectPreviousPage() {
      this._list.focusPreviousPage();
      const e = this._list.getFocus();
      return e.length > 0 && this._list.reveal(e[0]), !0;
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
    _setDetailsVisible(e) {
      this._storageService.store("expandSuggestionDocs", e, 0, 0);
    }
    forceRenderingAbove() {
      this._forceRenderingAbove || (this._forceRenderingAbove = !0, this._layout(this._persistedSize.restore()));
    }
    stopForceRenderingAbove() {
      this._forceRenderingAbove = !1;
    }
  };
tlt.LOADING_MESSAGE = k(13011, null), tlt.NO_SUGGESTIONS_MESSAGE = k(13012, null), tlt = re([C(6, wt), C(7, qt), C(8, _n), C(9, Tn)], tlt), Lr(), mc(), ni(), rg(), e0e(), I(), qn(), Ls();
var HIk = class extends FIk {
    constructor(e, t) {
      super(e, t, WIk);
    }
  },
  WIk = (e, t, n) => {
    if (t.completion.kind === _m.InlineSuggestionAlwaysOnTop && t.completion.kind !== n.completion.kind) return -1;
    if (n.completion.kind === _m.InlineSuggestionAlwaysOnTop && t.completion.kind !== n.completion.kind) return 1;
    let i = n.score[0] - t.score[0];
    if (i !== 0) return i;
    if (t.completion.kind === _m.InlineSuggestion && t.completion.kind !== n.completion.kind) return -1;
    if (n.completion.kind === _m.InlineSuggestion && t.completion.kind !== n.completion.kind) return 1;
    if (t.underscorePenalty !== n.underscorePenalty) return t.underscorePenalty - n.underscorePenalty;
    if (!e.includes(" ") && t.completion.kind === _m.File && n.completion.kind === _m.File) {
      if (t.labelLowExcludeFileExt !== n.labelLowExcludeFileExt) return t.labelLowExcludeFileExt.localeCompare(n.labelLowExcludeFileExt, void 0, {
        ignorePunctuation: !0
      });
      if (i = t.labelLowExcludeFileExt.length - n.labelLowExcludeFileExt.length, i !== 0 || (i = b3m(n.fileExtLow) - b3m(t.fileExtLow), i !== 0) || (i = t.fileExtLow.length - n.fileExtLow.length, i !== 0)) return i;
    }
    if (t.completion.kind === _m.Method && n.completion.kind === _m.Method && (typeof t.completion.label != "string" && t.completion.label.description && typeof n.completion.label != "string" && n.completion.label.description ? i = 0 : typeof t.completion.label != "string" && t.completion.label.description ? i = -2 : typeof n.completion.label != "string" && n.completion.label.description && (i = 2), i += (n.completion.detail ? 1 : 0) + (n.completion.documentation ? 2 : 0) - (t.completion.detail ? 1 : 0) - (t.completion.documentation ? 2 : 0), i !== 0)) return i;
    if (t.completion.kind === _m.Folder && n.completion.kind === _m.Folder && t.labelLowNormalizedPath && n.labelLowNormalizedPath) {
      if (i = vyi(t.labelLowNormalizedPath, "/") - vyi(n.labelLowNormalizedPath, "/"), i !== 0) return i;
      if (n.labelLowNormalizedPath.startsWith(t.labelLowNormalizedPath)) return -1;
      if (t.labelLowNormalizedPath.startsWith(n.labelLowNormalizedPath)) return 1;
    }
    if (t.completion.kind !== n.completion.kind) {
      if ((t.completion.kind === _m.Method || t.completion.kind === _m.Alias) && n.completion.kind !== _m.Method && n.completion.kind !== _m.Alias) return -1;
      if ((n.completion.kind === _m.Method || n.completion.kind === _m.Alias) && t.completion.kind !== _m.Method && t.completion.kind !== _m.Alias || (t.completion.kind === _m.File || t.completion.kind === _m.Folder) && n.completion.kind !== _m.File && n.completion.kind !== _m.Folder) return 1;
      if ((n.completion.kind === _m.File || n.completion.kind === _m.Folder) && t.completion.kind !== _m.File && t.completion.kind !== _m.Folder) return -1;
    }
    return t.labelLow.localeCompare(n.labelLow, void 0, {
      ignorePunctuation: !0
    });
  },
  GIk = new Map(Ho ? [["ps1", .09], ["exe", .08], ["bat", .07], ["cmd", .07], ["msi", .06], ["com", .06], ["sh", -.05], ["bash", -.05], ["zsh", -.05], ["fish", -.05], ["csh", -.06], ["ksh", -.06]] : [["ps1", .05], ["bat", -.05], ["cmd", -.05], ["exe", -.05], ["sh", .05], ["bash", .05], ["zsh", .05], ["fish", .05], ["csh", .04], ["ksh", .04], ["py", .05], ["pl", .05]]);
function b3m(e) {
  return GIk.get(e) || 0;
}
gn(), ut(), I(), HP(), ut(), hh(), Si();