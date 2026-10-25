var Yst,
  gIb = Fi("suggest-more-info", Oe.chevronRight, k(1626, null)),
  fIb = new (Yst = class {
    extract(e, t) {
      if (e.textLabel.match(Yst._regexStrict)) return t[0] = e.textLabel, !0;
      if (e.completion.detail && e.completion.detail.match(Yst._regexStrict)) return t[0] = e.completion.detail, !0;
      if (e.completion.documentation) {
        const n = typeof e.completion.documentation == "string" ? e.completion.documentation : e.completion.documentation.value,
          i = Yst._regexRelaxed.exec(n);
        if (i && (i.index === 0 || i.index + i[0].length === n.length)) return t[0] = i[0], !0;
      }
      return !1;
    }
  }, Yst._regexRelaxed = /(#([\da-fA-F]{3}){1,2}|(rgb|hsl)a\(\s*(\d{1,3}%?\s*,\s*){3}(1|0?\.\d+)\)|(rgb|hsl)\(\s*\d{1,3}%?(\s*,\s*\d{1,3}%?){2}\s*\))/, Yst._regexStrict = new RegExp(`^${Yst._regexRelaxed.source}$`, "i"), Yst)(),
  ezo = class {
    constructor(e, t, n, i) {
      this._editor = e, this._modelService = t, this._languageService = n, this._themeService = i, this._onDidToggleDetails = new be(), this.onDidToggleDetails = this._onDidToggleDetails.event, this.templateId = "suggestion";
    }
    dispose() {
      this._onDidToggleDetails.dispose();
    }
    renderTemplate(e) {
      const t = new We(),
        n = e;
      n.classList.add("show-file-icons");
      const i = Ze(e, ze(".icon")),
        r = Ze(i, ze("span.colorspan")),
        s = Ze(e, ze(".contents")),
        o = Ze(s, ze(".main")),
        a = Ze(o, ze(".icon-label.codicon")),
        c = Ze(o, ze("span.left")),
        l = Ze(o, ze("span.right")),
        u = new oG(c, {
          supportHighlights: !0,
          supportIcons: !0
        });
      t.add(u);
      const h = Ze(c, ze("span.signature-label")),
        p = Ze(c, ze("span.qualifier-label")),
        g = Ze(l, ze("span.details-label")),
        f = Ze(l, ze("span.readMore" + Ft.asCSSSelector(gIb)));
      return f.title = k(1627, null), {
        root: n,
        left: c,
        right: l,
        icon: i,
        colorspan: r,
        iconLabel: u,
        iconContainer: a,
        parametersLabel: h,
        qualifierLabel: p,
        detailsLabel: g,
        readMore: f,
        disposables: t,
        configureFont: () => {
          const b = this._editor.getOptions(),
            y = b.get(52),
            w = y.getMassagedFontFamily(),
            E = y.fontFeatureSettings,
            x = b.get(124) || y.fontSize,
            A = b.get(125) || y.lineHeight,
            M = y.fontWeight,
            D = y.letterSpacing,
            L = `${x}px`,
            O = `${A}px`,
            F = `${D}px`;
          n.style.fontSize = L, n.style.fontWeight = M, n.style.letterSpacing = F, o.style.fontFamily = w, o.style.fontFeatureSettings = E, o.style.lineHeight = O, i.style.height = O, i.style.width = O, f.style.height = O, f.style.width = O;
        }
      };
    }
    renderElement(e, t, n) {
      n.configureFont();
      const {
        completion: i
      } = e;
      n.colorspan.style.backgroundColor = "";
      const r = {
          labelEscapeNewLines: !0,
          matches: LE(e.score)
        },
        s = [];
      if (i.kind === 19 && fIb.extract(e, s)) n.icon.className = "icon customcolor", n.iconContainer.className = "icon hide", n.colorspan.style.backgroundColor = s[0];else if (i.kind === 20 && this._themeService.getFileIconTheme().hasFileIcons) {
        n.icon.className = "icon hide", n.iconContainer.className = "icon hide";
        const o = w1(this._modelService, this._languageService, Ae.from({
            scheme: "fake",
            path: e.textLabel
          }), Mg.FILE),
          a = w1(this._modelService, this._languageService, Ae.from({
            scheme: "fake",
            path: i.detail
          }), Mg.FILE);
        r.extraClasses = o.length > a.length ? o : a;
      } else i.kind === 23 && this._themeService.getFileIconTheme().hasFolderIcons ? (n.icon.className = "icon hide", n.iconContainer.className = "icon hide", r.extraClasses = [w1(this._modelService, this._languageService, Ae.from({
        scheme: "fake",
        path: e.textLabel
      }), Mg.FOLDER), w1(this._modelService, this._languageService, Ae.from({
        scheme: "fake",
        path: i.detail
      }), Mg.FOLDER)].flat()) : (n.icon.className = "icon hide", n.iconContainer.className = "", n.iconContainer.classList.add("suggest-icon", ...Ft.asClassNameArray(_ft.toIcon(i.kind))));
      i.tags && i.tags.indexOf(1) >= 0 && (r.extraClasses = (r.extraClasses || []).concat(["deprecated"]), r.matches = []), n.iconLabel.setLabel(e.textLabel, void 0, r), typeof i.label == "string" ? (n.parametersLabel.textContent = "", n.detailsLabel.textContent = tzo(i.detail || ""), n.root.classList.add("string-label")) : (n.parametersLabel.textContent = tzo(i.label.detail || ""), n.detailsLabel.textContent = tzo(i.label.description || ""), n.root.classList.remove("string-label")), this._editor.getOption(123).showInlineDetails ? Jg(n.detailsLabel) : xp(n.detailsLabel), Qqo(e) ? (n.right.classList.add("can-expand-details"), Jg(n.readMore), n.readMore.onmousedown = o => {
        o.stopPropagation(), o.preventDefault();
      }, n.readMore.onclick = o => {
        o.stopPropagation(), o.preventDefault(), this._onDidToggleDetails.fire();
      }) : (n.right.classList.remove("can-expand-details"), xp(n.readMore), n.readMore.onmousedown = null, n.readMore.onclick = null);
    }
    disposeTemplate(e) {
      e.disposables.dispose();
    }
  };
ezo = re([C(1, yc), C(2, gc), C(3, Gr)], ezo);
function tzo(e) {
  return e.replace(/\r\n|\r|\n/g, "");
}
rf(), gS(), Vp(), Nt("editorSuggestWidget.background", B3, k(1607, null)), Nt("editorSuggestWidget.border", Rbn, k(1608, null));
var vIb = Nt("editorSuggestWidget.foreground", l1, k(1609, null));
Nt("editorSuggestWidget.selectedForeground", aBt, k(1610, null)), Nt("editorSuggestWidget.selectedIconForeground", Jki, k(1611, null));
var WDp = Nt("editorSuggestWidget.selectedBackground", cBt, k(1612, null));
Nt("editorSuggestWidget.highlightForeground", oft, k(1613, null)), Nt("editorSuggestWidget.focusHighlightForeground", YGc, k(1614, null)), Nt("editorSuggestWidgetStatus.foreground", pa(vIb, .5), k(1615, null));
var _Ib = class {
    constructor(e, t) {
      this._service = e, this._key = `suggestWidget.size/${t.getEditorType()}/${t instanceof M6}`;
    }
    restore() {
      const e = this._service.get(this._key, 0) ?? "";
      try {
        const t = JSON.parse(e);
        if (Pc.is(t)) return Pc.lift(t);
      } catch {}
    }
    store(e) {
      this._service.store(this._key, JSON.stringify(e), 0, 1);
    }
    reset() {
      this._service.remove(this._key, 0);
    }
  },
  qHe = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.editor = e, this._storageService = t, this._state = 0, this._isAuto = !1, this._loadingTimeout = this._register(new on()), this._pendingLayout = new on(), this._pendingShowDetails = new on(), this._ignoreFocusEvents = !1, this._forceRenderingAbove = !1, this._explainMode = !1, this._showTimeout = new IE(), this._disposables = new We(), this._onDidSelect = new _V(), this._onDidFocus = new _V(), this._onDidHide = new be(), this._onDidShow = new be(), this.onDidSelect = this._onDidSelect.event, this.onDidFocus = this._onDidFocus.event, this.onDidHide = this._onDidHide.event, this.onDidShow = this._onDidShow.event, this._onDetailsKeydown = new be(), this.onDetailsKeyDown = this._onDetailsKeydown.event, this.element = new n9t(), this.element.domNode.classList.add("editor-widget", "suggest-widget"), this._contentWidget = new bIb(this, e), this._persistedSize = new _Ib(t, e);
      class s {
        constructor(p, g, f = !1, v = !1) {
          this.persistedSize = p, this.currentSize = g, this.persistHeight = f, this.persistWidth = v;
        }
      }
      let o;
      this._disposables.add(this.element.onDidWillResize(() => {
        this._contentWidget.lockPreference(), o = new s(this._persistedSize.restore(), this.element.size);
      })), this._disposables.add(this.element.onDidResize(h => {
        if (this._resize(h.dimension.width, h.dimension.height), o && (o.persistHeight = o.persistHeight || !!h.north || !!h.south, o.persistWidth = o.persistWidth || !!h.east || !!h.west), !!h.done) {
          if (o) {
            const {
                itemHeight: p,
                defaultSize: g
              } = this.getLayoutInfo(),
              f = Math.round(p / 2);
            let {
              width: v,
              height: b
            } = this.element.size;
            (!o.persistHeight || Math.abs(o.currentSize.height - b) <= f) && (b = o.persistedSize?.height ?? g.height), (!o.persistWidth || Math.abs(o.currentSize.width - v) <= f) && (v = o.persistedSize?.width ?? g.width), this._persistedSize.store(new Pc(v, b));
          }
          this._contentWidget.unlockPreference(), o = void 0;
        }
      })), this._messageElement = Ze(this.element.domNode, ze(".message")), this._listElement = Ze(this.element.domNode, ze(".tree"));
      const a = this._disposables.add(r.createInstance(Jqo, this.editor));
      a.onDidClose(() => this.toggleDetails(), this, this._disposables), this._details = new mIb(a, this.editor);
      const c = () => this.element.domNode.classList.toggle("no-icons", !this.editor.getOption(123).showIcons);
      c();
      const l = r.createInstance(ezo, this.editor);
      this._disposables.add(l), this._disposables.add(l.onDidToggleDetails(() => this.toggleDetails())), this._list = new gR("SuggestWidget", this._listElement, {
        getHeight: h => this.getLayoutInfo().itemHeight,
        getTemplateId: h => "suggestion"
      }, [l], {
        alwaysConsumeMouseWheel: !0,
        useShadows: !1,
        mouseSupport: !1,
        multipleSelectionSupport: !1,
        accessibilityProvider: {
          getRole: () => "listitem",
          getWidgetAriaLabel: () => k(1618, null),
          getWidgetRole: () => "listbox",
          getAriaLabel: h => {
            let p = h.textLabel;
            const g = _ft.toLabel(h.completion.kind);
            if (typeof h.completion.label != "string") {
              const {
                detail: y,
                description: w
              } = h.completion.label;
              y && w ? p = k(1619, null, p, y, w, g) : y ? p = k(1620, null, p, y, g) : w && (p = k(1621, null, p, w, g));
            } else p = k(1622, null, p, g);
            if (!h.isResolved || !this._isDetailsVisible()) return p;
            const {
                documentation: f,
                detail: v
              } = h.completion,
              b = GO("{0}{1}", v || "", f ? typeof f == "string" ? f : f.value : "");
            return k(1623, null, p, b);
          }
        }
      }), this._list.style(h0e({
        listInactiveFocusBackground: WDp,
        listInactiveFocusOutline: qb
      })), this._status = r.createInstance(_Hn, this.element.domNode, zst);
      const u = () => this.element.domNode.classList.toggle("with-status-bar", this.editor.getOption(123).showStatusBar);
      u(), this._disposables.add(i.onDidColorThemeChange(h => this._onThemeChange(h))), this._onThemeChange(i.getColorTheme()), this._disposables.add(this._list.onMouseDown(h => this._onListMouseDownOrTap(h))), this._disposables.add(this._list.onTap(h => this._onListMouseDownOrTap(h))), this._disposables.add(this._list.onDidChangeSelection(h => this._onListSelection(h))), this._disposables.add(this._list.onDidChangeFocus(h => this._onListFocus(h))), this._disposables.add(this.editor.onDidChangeCursorSelection(() => this._onCursorSelectionChanged())), this._disposables.add(this.editor.onDidChangeConfiguration(h => {
        h.hasChanged(123) && (u(), c()), this._completionModel && (h.hasChanged(52) || h.hasChanged(124) || h.hasChanged(125)) && this._list.splice(0, this._list.length, this._completionModel.items);
      })), this._ctxSuggestWidgetVisible = Um.Visible.bindTo(n), this._ctxSuggestWidgetDetailsVisible = Um.DetailsVisible.bindTo(n), this._ctxSuggestWidgetMultipleSuggestions = Um.MultipleSuggestions.bindTo(n), this._ctxSuggestWidgetHasFocusedSuggestion = Um.HasFocusedSuggestion.bindTo(n), this._disposables.add(Xp(this._details.widget.domNode, "keydown", h => {
        this._onDetailsKeydown.fire(h);
      })), this._disposables.add(this.editor.onMouseDown(h => this._onEditorMouseDown(h)));
    }
    get isShown() {
      return this._ctxSuggestWidgetVisible.get();
    }
    dispose() {
      this._details.widget.dispose(), this._details.dispose(), this._list.dispose(), this._status.dispose(), this._disposables.dispose(), this._pendingLayout.dispose(), this._pendingShowDetails.dispose(), this._showTimeout.dispose(), this._contentWidget.dispose(), this.element.dispose(), this._onDidSelect.dispose(), this._onDidFocus.dispose(), this._onDidHide.dispose(), this._onDidShow.dispose(), this._onDetailsKeydown.dispose(), super.dispose();
    }
    _onEditorMouseDown(e) {
      this._details.widget.domNode.contains(e.target.element) ? this._details.widget.domNode.focus() : this.element.domNode.contains(e.target.element) && this.editor.focus();
    }
    _onCursorSelectionChanged() {
      this._state !== 0 && this._contentWidget.layout();
    }
    _onListMouseDownOrTap(e) {
      typeof e.element > "u" || typeof e.index > "u" || (e.browserEvent.preventDefault(), e.browserEvent.stopPropagation(), this._select(e.element, e.index));
    }
    _onListSelection(e) {
      e.elements.length && this._select(e.elements[0], e.indexes[0]);
    }
    _select(e, t) {
      const n = this._completionModel;
      n && (this._onDidSelect.fire({
        item: e,
        index: t,
        model: n
      }), this.editor.focus());
    }
    _onThemeChange(e) {
      this._details.widget.borderWidth = ase(e.type) ? 2 : 1;
    }
    _onListFocus(e) {
      if (this._ignoreFocusEvents) return;
      if (this._state === 5 && this._setState(3), !e.elements.length) {
        this._currentSuggestionDetails && (this._currentSuggestionDetails.cancel(), this._currentSuggestionDetails = void 0, this._focusedItem = void 0), this.editor.setAriaOptions({
          activeDescendant: void 0
        }), this._ctxSuggestWidgetHasFocusedSuggestion.set(!1);
        return;
      }
      if (!this._completionModel) return;
      this._ctxSuggestWidgetHasFocusedSuggestion.set(!0);
      const t = e.elements[0],
        n = e.indexes[0];
      t !== this._focusedItem && (this._currentSuggestionDetails?.cancel(), this._currentSuggestionDetails = void 0, this._focusedItem = t, this._list.reveal(n), this._currentSuggestionDetails = Vb(async i => {
        const r = nl(() => {
            this._isDetailsVisible() && this._showDetails(!0, !1);
          }, 250),
          s = i.onCancellationRequested(() => r.dispose());
        try {
          return await t.resolve(i);
        } finally {
          r.dispose(), s.dispose();
        }
      }), this._currentSuggestionDetails.then(() => {
        n >= this._list.length || t !== this._list.element(n) || (this._ignoreFocusEvents = !0, this._list.splice(n, 1, [t]), this._list.setFocus([n]), this._ignoreFocusEvents = !1, this._isDetailsVisible() ? this._showDetails(!1, !1) : this.element.domNode.classList.remove("docs-side"), this.editor.setAriaOptions({
          activeDescendant: this._list.getElementID(n)
        }));
      }).catch(Vr)), this._onDidFocus.fire({
        item: t,
        index: n,
        model: this._completionModel
      });
    }
    _setState(e) {
      if (this._state !== e) switch (this._state = e, this.element.domNode.classList.toggle("frozen", e === 4), this.element.domNode.classList.remove("message"), e) {
        case 0:
          xp(this._messageElement, this._listElement, this._status.element), this._details.hide(!0), this._status.hide(), this._contentWidget.hide(), this._ctxSuggestWidgetVisible.reset(), this._ctxSuggestWidgetMultipleSuggestions.reset(), this._ctxSuggestWidgetHasFocusedSuggestion.reset(), this._showTimeout.cancel(), this.element.domNode.classList.remove("visible"), this._list.splice(0, this._list.length), this._focusedItem = void 0, this._cappedHeight = void 0, this._explainMode = !1;
          break;
        case 1:
          this.element.domNode.classList.add("message"), this._messageElement.textContent = qHe.LOADING_MESSAGE, xp(this._listElement, this._status.element), Jg(this._messageElement), this._details.hide(), this._show(), this._focusedItem = void 0, _x(qHe.LOADING_MESSAGE);
          break;
        case 2:
          this.element.domNode.classList.add("message"), this._messageElement.textContent = qHe.NO_SUGGESTIONS_MESSAGE, xp(this._listElement, this._status.element), Jg(this._messageElement), this._details.hide(), this._show(), this._focusedItem = void 0, _x(qHe.NO_SUGGESTIONS_MESSAGE);
          break;
        case 3:
          xp(this._messageElement), Jg(this._listElement, this._status.element), this._show();
          break;
        case 4:
          xp(this._messageElement), Jg(this._listElement, this._status.element), this._show();
          break;
        case 5:
          xp(this._messageElement), Jg(this._listElement, this._status.element), this._details.show(), this._show(), this._details.widget.focus();
          break;
      }
    }
    _show() {
      this._status.show(), this._contentWidget.show(), this._layout(this._persistedSize.restore()), this._ctxSuggestWidgetVisible.set(!0), this._showTimeout.cancelAndSet(() => {
        this.element.domNode.classList.add("visible"), this._onDidShow.fire(this);
      }, 100);
    }
    showTriggered(e, t) {
      this._state === 0 && (this._contentWidget.setPosition(this.editor.getPosition()), this._isAuto = !!e, this._isAuto || (this._loadingTimeout.value = nl(() => this._setState(1), t)));
    }
    showSuggestions(e, t, n, i, r) {
      if (this._contentWidget.setPosition(this.editor.getPosition()), this._loadingTimeout.clear(), this._currentSuggestionDetails?.cancel(), this._currentSuggestionDetails = void 0, this._completionModel !== e && (this._completionModel = e), n && this._state !== 2 && this._state !== 0) {
        this._setState(4);
        return;
      }
      const s = this._completionModel.items.length,
        o = s === 0;
      if (this._ctxSuggestWidgetMultipleSuggestions.set(s > 1), o) {
        this._setState(i ? 0 : 2), this._completionModel = void 0;
        return;
      }
      this._focusedItem = void 0, this._onDidFocus.pause(), this._onDidSelect.pause();
      try {
        this._list.splice(0, this._list.length, this._completionModel.items), this._setState(n ? 4 : 3), this._list.reveal(t, 0, t === 0 ? 0 : this.getLayoutInfo().itemHeight * .33), this._list.setFocus(r ? [] : [t]);
      } finally {
        this._onDidFocus.resume(), this._onDidSelect.resume();
      }
      this._pendingLayout.value = w9e(Ii(this.element.domNode), () => {
        this._pendingLayout.clear(), this._layout(this.element.size), this._details.widget.domNode.classList.remove("focused");
      });
    }
    focusSelected() {
      this._list.length > 0 && this._list.setFocus([0]);
    }
    selectNextPage() {
      switch (this._state) {
        case 0:
          return !1;
        case 5:
          return this._details.widget.pageDown(), !0;
        case 1:
          return !this._isAuto;
        default:
          return this._list.focusNextPage(), !0;
      }
    }
    selectNext() {
      switch (this._state) {
        case 0:
          return !1;
        case 1:
          return !this._isAuto;
        default:
          return this._list.focusNext(1, !0), !0;
      }
    }
    selectLast() {
      switch (this._state) {
        case 0:
          return !1;
        case 5:
          return this._details.widget.scrollBottom(), !0;
        case 1:
          return !this._isAuto;
        default:
          return this._list.focusLast(), !0;
      }
    }
    selectPreviousPage() {
      switch (this._state) {
        case 0:
          return !1;
        case 5:
          return this._details.widget.pageUp(), !0;
        case 1:
          return !this._isAuto;
        default:
          return this._list.focusPreviousPage(), !0;
      }
    }
    selectPrevious() {
      switch (this._state) {
        case 0:
          return !1;
        case 1:
          return !this._isAuto;
        default:
          return this._list.focusPrevious(1, !0), !1;
      }
    }
    selectFirst() {
      switch (this._state) {
        case 0:
          return !1;
        case 5:
          return this._details.widget.scrollTop(), !0;
        case 1:
          return !this._isAuto;
        default:
          return this._list.focusFirst(), !0;
      }
    }
    getFocusedItem() {
      if (this._state !== 0 && this._state !== 2 && this._state !== 1 && this._completionModel && this._list.getFocus().length > 0) return {
        item: this._list.getFocusedElements()[0],
        index: this._list.getFocus()[0],
        model: this._completionModel
      };
    }
    getAllSuggestions() {
      if (this._state !== 0 && this._state !== 2 && this._state !== 1 && this._completionModel) return this._completionModel.items;
    }
    toggleDetailsFocus() {
      this._state === 5 ? (this._list.setFocus(this._list.getFocus()), this._setState(3)) : this._state === 3 && (this._setState(5), this._isDetailsVisible() ? this._details.widget.focus() : this.toggleDetails(!0));
    }
    toggleDetails(e = !1) {
      this._isDetailsVisible() ? (this._pendingShowDetails.clear(), this._ctxSuggestWidgetDetailsVisible.set(!1), this._setDetailsVisible(!1), this._details.hide(), this.element.domNode.classList.remove("shows-details")) : (Qqo(this._list.getFocusedElements()[0]) || this._explainMode) && (this._state === 3 || this._state === 5 || this._state === 4) && (this._ctxSuggestWidgetDetailsVisible.set(!0), this._setDetailsVisible(!0), this._showDetails(!1, e));
    }
    _showDetails(e, t) {
      this._pendingShowDetails.value = w9e(Ii(this.element.domNode), () => {
        this._pendingShowDetails.clear(), this._details.show();
        let n = !1;
        e ? this._details.widget.renderLoading() : this._details.widget.renderItem(this._list.getFocusedElements()[0], this._explainMode), this._details.widget.isEmpty ? this._details.hide() : (this._positionDetails(), this.element.domNode.classList.add("shows-details"), t && (this._details.widget.focus(), n = !0)), n || this.editor.focus();
      });
    }
    toggleExplainMode() {
      this._list.getFocusedElements()[0] && (this._explainMode = !this._explainMode, this._isDetailsVisible() ? this._showDetails(!1, !1) : this.toggleDetails());
    }
    resetPersistedSize() {
      this._persistedSize.reset();
    }
    hideWidget() {
      this._pendingLayout.clear(), this._pendingShowDetails.clear(), this._loadingTimeout.clear(), this._setState(0), this._onDidHide.fire(this), this.element.clearSashHoverState();
      const e = this._persistedSize.restore(),
        t = Math.ceil(this.getLayoutInfo().itemHeight * 4.3);
      e && e.height < t && this._persistedSize.store(e.with(void 0, t));
    }
    isFrozen() {
      return this._state === 4;
    }
    _afterRender(e) {
      if (e === null) {
        this._isDetailsVisible() && this._details.hide();
        return;
      }
      this._state === 2 || this._state === 1 || (this._isDetailsVisible() && !this._details.widget.isEmpty && this._details.show(), this._positionDetails());
    }
    _layout(e) {
      if (!this.editor.hasModel() || !this.editor.getDomNode()) return;
      const t = wV(this.element.domNode.ownerDocument.body),
        n = this.getLayoutInfo();
      e || (e = n.defaultSize);
      let i = e.height,
        r = e.width;
      if (this._status.element.style.height = `${n.itemHeight}px`, this._state === 2 || this._state === 1) i = n.itemHeight + n.borderHeight, r = n.defaultSize.width / 2, this.element.enableSashes(!1, !1, !1, !1), this.element.minSize = this.element.maxSize = new Pc(r, i), this._contentWidget.setPreference(2);else {
        const s = t.width - n.borderHeight - 2 * n.horizontalPadding;
        r > s && (r = s);
        const o = this._completionModel ? this._completionModel.stats.pLabelLen * n.typicalHalfwidthCharacterWidth : r,
          a = n.statusBarHeight + this._list.contentHeight + n.borderHeight,
          c = n.itemHeight + n.statusBarHeight,
          l = Nk(this.editor.getDomNode()),
          u = this.editor.getScrolledVisiblePosition(this.editor.getPosition()),
          h = l.top + u.top + u.height,
          p = Math.min(t.height - h - n.verticalPadding, a),
          g = l.top + u.top - n.verticalPadding,
          f = Math.min(g, a);
        let v = Math.min(Math.max(f, p) + n.borderHeight, a);
        i === this._cappedHeight?.capped && (i = this._cappedHeight.wanted), i < c && (i = c), i > v && (i = v), i > p || this._forceRenderingAbove && g > 150 ? (this._contentWidget.setPreference(1), this.element.enableSashes(!0, !0, !1, !1), v = f) : (this._contentWidget.setPreference(2), this.element.enableSashes(!1, !0, !0, !1), v = p), this.element.preferredSize = new Pc(o, n.defaultSize.height), this.element.maxSize = new Pc(s, v), this.element.minSize = new Pc(220, c), this._cappedHeight = i === a ? {
          wanted: this._cappedHeight?.wanted ?? e.height,
          capped: i
        } : void 0;
      }
      this._resize(r, i);
    }
    _resize(e, t) {
      const {
        width: n,
        height: i
      } = this.element.maxSize;
      e = Math.min(n, e), t = Math.min(i, t);
      const {
        statusBarHeight: r
      } = this.getLayoutInfo();
      this._list.layout(t - r, e), this._listElement.style.height = `${t - r}px`, this.element.layout(t, e), this._contentWidget.layout(), this._positionDetails();
    }
    _positionDetails() {
      this._isDetailsVisible() && this._details.placeAtAnchor(this.element.domNode, this._contentWidget.getPosition()?.preference[0] === 2);
    }
    getLayoutInfo() {
      const e = this.editor.getOption(52),
        t = H_(this.editor.getOption(125) || e.lineHeight, 8, 1e3),
        n = !this.editor.getOption(123).showStatusBar || this._state === 2 || this._state === 1 ? 0 : t,
        i = this._details.widget.borderWidth,
        r = 2 * i;
      return {
        itemHeight: t,
        statusBarHeight: n,
        borderWidth: i,
        borderHeight: r,
        typicalHalfwidthCharacterWidth: e.typicalHalfwidthCharacterWidth,
        verticalPadding: 22,
        horizontalPadding: 14,
        defaultSize: new Pc(430, n + 12 * t)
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
qHe.LOADING_MESSAGE = k(1616, null), qHe.NO_SUGGESTIONS_MESSAGE = k(1617, null), qHe = re([C(1, _n), C(2, Tn), C(3, Gr), C(4, wt)], qHe);
var bIb = class {
  constructor(e, t) {
    this._widget = e, this._editor = t, this.allowEditorOverflow = !0, this.suppressMouseDown = !1, this._preferenceLocked = !1, this._added = !1, this._hidden = !1;
  }
  dispose() {
    this._added && (this._added = !1, this._editor.removeContentWidget(this));
  }
  getId() {
    return "editor.widget.suggestWidget";
  }
  getDomNode() {
    return this._widget.element.domNode;
  }
  show() {
    this._hidden = !1, this._added || (this._added = !0, this._editor.addContentWidget(this));
  }
  hide() {
    this._hidden || (this._hidden = !0, this.layout());
  }
  layout() {
    this._editor.layoutContentWidget(this);
  }
  getPosition() {
    return this._hidden || !this._position || !this._preference ? null : {
      position: this._position,
      preference: [this._preference]
    };
  }
  beforeRender() {
    const {
        height: e,
        width: t
      } = this._widget.element.size,
      {
        borderWidth: n,
        horizontalPadding: i
      } = this._widget.getLayoutInfo();
    return new Pc(t + 2 * n + i, e + 2 * n);
  }
  afterRender(e) {
    this._widget._afterRender(e);
  }
  setPreference(e) {
    this._preferenceLocked || (this._preference = e);
  }
  lockPreference() {
    this._preferenceLocked = !0;
  }
  unlockPreference() {
    this._preferenceLocked = !1;
  }
  setPosition(e) {
    this._position = e;
  }
};
ap(), Jt(), Av(), Na();