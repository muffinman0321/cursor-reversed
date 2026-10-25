var Ea = class {
    constructor(e, t) {
      this.getFirstViewElementWithTrait = e, this.identityProvider = t, this.nodes = [], this._onDidChange = new L(), this.onDidChange = this._onDidChange.event;
    }
    get nodeSet() {
      return this._nodeSet || (this._nodeSet = this.createNodeSet()), this._nodeSet;
    }
    set(e, t) {
      !t?.__forceEvent && vs(this.nodes, e) || this._set(e, !1, t);
    }
    _set(e, t, i) {
      if (this.nodes = [...e], this.elements = void 0, this._nodeSet = void 0, !t) {
        const s = this;
        this._onDidChange.fire({
          get elements() {
            return s.get();
          },
          browserEvent: i
        });
      }
    }
    get() {
      return this.elements || (this.elements = this.nodes.map(e => e.element)), [...this.elements];
    }
    getNodes() {
      return this.nodes;
    }
    has(e) {
      return this.nodeSet.has(e);
    }
    onDidModelSplice({
      insertedNodes: e,
      deletedNodes: t
    }) {
      if (!this.identityProvider) {
        const a = this.createNodeSet(),
          c = h => a.delete(h);
        t.forEach(h => ur(h, c)), this.set([...a.values()]);
        return;
      }
      const i = new Set(),
        s = a => i.add(this.identityProvider.getId(a.element).toString());
      t.forEach(a => ur(a, s));
      const n = new Map(),
        r = a => n.set(this.identityProvider.getId(a.element).toString(), a);
      e.forEach(a => ur(a, r));
      const o = [];
      for (const a of this.nodes) {
        const c = this.identityProvider.getId(a.element).toString();
        if (!i.has(c)) o.push(a);else {
          const d = n.get(c);
          d && d.visible && o.push(d);
        }
      }
      if (this.nodes.length > 0 && o.length === 0) {
        const a = this.getFirstViewElementWithTrait();
        a && o.push(a);
      }
      this._set(o, !0);
    }
    createNodeSet() {
      const e = new Set();
      for (const t of this.nodes) e.add(t);
      return e;
    }
  },
  R4 = class extends Kd {
    constructor(e, t, i) {
      super(e), this.tree = t, this.stickyScrollProvider = i;
    }
    onViewPointer(e) {
      if (Vd(e.browserEvent.target) || Gt(e.browserEvent.target) || qs(e.browserEvent.target) || e.browserEvent.isHandledByList) return;
      const t = e.element;
      if (!t) return super.onViewPointer(e);
      if (this.isSelectionRangeChangeEvent(e) || this.isSelectionSingleChangeEvent(e)) return super.onViewPointer(e);
      const i = e.browserEvent.target,
        s = i.classList.contains("monaco-tl-twistie") || i.classList.contains("monaco-icon-label") && i.classList.contains("folder-icon") && e.browserEvent.offsetX < 16,
        n = Ks(e.browserEvent.target);
      let r = !1;
      if (n ? r = !0 : typeof this.tree.expandOnlyOnTwistieClick == "function" ? r = this.tree.expandOnlyOnTwistieClick(t.element) : r = !!this.tree.expandOnlyOnTwistieClick, n) this.handleStickyScrollMouseEvent(e, t);else {
        if (r && !s && e.browserEvent.detail !== 2) return super.onViewPointer(e);
        if (!this.tree.expandOnDoubleClick && e.browserEvent.detail === 2) return super.onViewPointer(e);
      }
      if (t.collapsible && (!n || s)) {
        const o = this.tree.getNodeLocation(t),
          a = e.browserEvent.altKey;
        if (this.tree.setFocus([o]), this.tree.toggleCollapsed(o, a), s) {
          e.browserEvent.isHandledByList = !0;
          return;
        }
      }
      n || super.onViewPointer(e);
    }
    handleStickyScrollMouseEvent(e, t) {
      if (L2(e.browserEvent.target) || R2(e.browserEvent.target)) return;
      const i = this.stickyScrollProvider();
      if (!i) throw new Error("Sticky scroll controller not found");
      const s = this.list.indexOf(t),
        n = this.list.getElementTop(s),
        r = i.nodePositionTopBelowWidget(t);
      this.tree.scrollTop = n - r, this.list.domFocus(), this.list.setFocus([s]), this.list.setSelection([s]);
    }
    onDoubleClick(e) {
      e.browserEvent.target.classList.contains("monaco-tl-twistie") || !this.tree.expandOnDoubleClick || e.browserEvent.isHandledByList || super.onDoubleClick(e);
    }
    onMouseDown(e) {
      const t = e.browserEvent.target;
      if (!Ys(t) && !Ks(t)) {
        super.onMouseDown(e);
        return;
      }
    }
    onContextMenu(e) {
      const t = e.browserEvent.target;
      if (!Ys(t) && !Ks(t)) {
        super.onContextMenu(e);
        return;
      }
    }
  },
  M4 = class extends _t {
    constructor(e, t, i, s, n, r, o, a) {
      super(e, t, i, s, a), this.focusTrait = n, this.selectionTrait = r, this.anchorTrait = o;
    }
    createMouseController(e) {
      return new R4(this, e.tree, e.stickyScrollProvider);
    }
    splice(e, t, i = []) {
      if (super.splice(e, t, i), i.length === 0) return;
      const s = [],
        n = [];
      let r;
      i.forEach((o, a) => {
        this.focusTrait.has(o) && s.push(e + a), this.selectionTrait.has(o) && n.push(e + a), this.anchorTrait.has(o) && (r = e + a);
      }), s.length > 0 && super.setFocus(Ir([...super.getFocus(), ...s])), n.length > 0 && super.setSelection(Ir([...super.getSelection(), ...n])), typeof r == "number" && super.setAnchor(r);
    }
    setFocus(e, t, i = !1) {
      super.setFocus(e, t), i || this.focusTrait.set(e.map(s => this.element(s)), t);
    }
    setSelection(e, t, i = !1) {
      super.setSelection(e, t), i || this.selectionTrait.set(e.map(s => this.element(s)), t);
    }
    setAnchor(e, t = !1) {
      super.setAnchor(e), t || (typeof e > "u" ? this.anchorTrait.set([]) : this.anchorTrait.set([this.element(e)]));
    }
  },
  P4 = class {
    constructor(e, t, i, s, n = {}) {
      this._user = e, this._options = n, this.eventBufferer = new Wr(), this.onDidChangeFindOpenState = x.None, this.onDidChangeStickyScrollFocused = x.None, this.disposables = new q(), this.onDidSwapModel = this.disposables.add(new L()), this.onDidChangeModelRelay = this.disposables.add(new ws()), this.onDidSpliceModelRelay = this.disposables.add(new ws()), this.onDidChangeCollapseStateRelay = this.disposables.add(new ws()), this.onDidChangeRenderNodeCountRelay = this.disposables.add(new ws()), this.onDidChangeActiveNodesRelay = this.disposables.add(new ws()), this._onWillRefilter = new L(), this.onWillRefilter = this._onWillRefilter.event, this._onDidUpdateOptions = new L(), this.onDidUpdateOptions = this._onDidUpdateOptions.event, this.modelDisposables = new q(), n.keyboardNavigationLabelProvider && (n.findWidgetEnabled ?? !0) && (this.findFilter = new w4(n.keyboardNavigationLabelProvider, n.filter, n.defaultFindVisibility), n = {
        ...n,
        filter: this.findFilter
      }, this.disposables.add(this.findFilter)), this.model = this.createModel(e, n), this.treeDelegate = new g4(i);
      const r = this.disposables.add(new v4(this.onDidChangeActiveNodesRelay.event)),
        o = new Ul();
      this.renderers = s.map(a => new b4(a, this.model, this.onDidChangeCollapseStateRelay.event, r, o, n));
      for (const a of this.renderers) this.disposables.add(a);
      if (this.focus = new Ea(() => this.view.getFocusedElements()[0], n.identityProvider), this.selection = new Ea(() => this.view.getSelectedElements()[0], n.identityProvider), this.anchor = new Ea(() => this.view.getAnchorElement(), n.identityProvider), this.view = new M4(e, t, this.treeDelegate, this.renderers, this.focus, this.selection, this.anchor, {
        ...p4(() => this.model, this.disposables, n),
        tree: this,
        stickyScrollProvider: () => this.stickyScrollController
      }), this.setupModel(this.model), n.keyboardSupport !== !1) {
        const a = x.chain(this.view.onKeyDown, c => c.filter(h => !Gt(h.target)).map(h => new Oe(h)));
        x.chain(a, c => c.filter(h => h.keyCode === 15))(this.onLeftArrow, this, this.disposables), x.chain(a, c => c.filter(h => h.keyCode === 17))(this.onRightArrow, this, this.disposables), x.chain(a, c => c.filter(h => h.keyCode === 10))(this.onSpace, this, this.disposables);
      }
      if ((n.findWidgetEnabled ?? !0) && n.keyboardNavigationLabelProvider && n.contextViewProvider) {
        const a = {
          styles: n.findWidgetStyles,
          defaultFindMode: n.defaultFindMode,
          defaultFindMatchType: n.defaultFindMatchType,
          showNotFoundMessage: n.showNotFoundMessage
        };
        this.findController = this.disposables.add(new k4(this, this.findFilter, n.contextViewProvider, a)), this.focusNavigationFilter = c => this.findController.shouldAllowFocus(c), this.onDidChangeFindOpenState = this.findController.onDidChangeOpenState, this.onDidChangeFindMode = this.findController.onDidChangeMode, this.onDidChangeFindMatchType = this.findController.onDidChangeMatchType;
      } else this.onDidChangeFindMode = x.None, this.onDidChangeFindMatchType = x.None;
      n.enableStickyScroll && (this.stickyScrollController = new ru(this, this.model, this.view, this.renderers, this.treeDelegate, n), this.onDidChangeStickyScrollFocused = this.stickyScrollController.onDidChangeHasFocus), this.styleElement = Ns(this.view.getHTMLElement()), this.getHTMLElement().classList.toggle("always", this._options.renderIndentGuides === "always");
    }
    get onDidScroll() {
      return this.view.onDidScroll;
    }
    get onDidChangeFocus() {
      return this.eventBufferer.wrapEvent(this.focus.onDidChange);
    }
    get onDidChangeSelection() {
      return this.eventBufferer.wrapEvent(this.selection.onDidChange);
    }
    get onMouseClick() {
      return x.map(this.view.onMouseClick, os);
    }
    get onMouseDblClick() {
      return x.filter(x.map(this.view.onMouseDblClick, os), e => e.target !== ss.Filter);
    }
    get onMouseOver() {
      return x.map(this.view.onMouseOver, os);
    }
    get onMouseOut() {
      return x.map(this.view.onMouseOut, os);
    }
    get onContextMenu() {
      return x.any(x.filter(x.map(this.view.onContextMenu, L4), e => !e.isStickyScroll), this.stickyScrollController?.onContextMenu ?? x.None);
    }
    get onTap() {
      return x.map(this.view.onTap, os);
    }
    get onPointer() {
      return x.map(this.view.onPointer, os);
    }
    get onKeyDown() {
      return this.view.onKeyDown;
    }
    get onKeyUp() {
      return this.view.onKeyUp;
    }
    get onKeyPress() {
      return this.view.onKeyPress;
    }
    get onDidFocus() {
      return this.view.onDidFocus;
    }
    get onDidBlur() {
      return this.view.onDidBlur;
    }
    get onDidChangeModel() {
      return x.any(this.onDidChangeModelRelay.event, this.onDidSwapModel.event);
    }
    get onDidChangeCollapseState() {
      return this.onDidChangeCollapseStateRelay.event;
    }
    get onDidChangeRenderNodeCount() {
      return this.onDidChangeRenderNodeCountRelay.event;
    }
    get findMode() {
      return this.findController?.mode ?? 0;
    }
    set findMode(e) {
      this.findController && (this.findController.mode = e);
    }
    get findMatchType() {
      return this.findController?.matchType ?? 0;
    }
    set findMatchType(e) {
      this.findController && (this.findController.matchType = e);
    }
    get onDidChangeFindPattern() {
      return this.findController ? this.findController.onDidChangePattern : x.None;
    }
    get expandOnDoubleClick() {
      return typeof this._options.expandOnDoubleClick > "u" ? !0 : this._options.expandOnDoubleClick;
    }
    get expandOnlyOnTwistieClick() {
      return typeof this._options.expandOnlyOnTwistieClick > "u" ? !0 : this._options.expandOnlyOnTwistieClick;
    }
    get onDidDispose() {
      return this.view.onDidDispose;
    }
    updateOptions(e = {}) {
      this._options = {
        ...this._options,
        ...e
      };
      for (const t of this.renderers) t.updateOptions(e);
      this.view.updateOptions(this._options), this.findController?.updateOptions(e), this.updateStickyScroll(e), this._onDidUpdateOptions.fire(this._options), this.getHTMLElement().classList.toggle("always", this._options.renderIndentGuides === "always");
    }
    get options() {
      return this._options;
    }
    updateStickyScroll(e) {
      !this.stickyScrollController && this._options.enableStickyScroll ? (this.stickyScrollController = new ru(this, this.model, this.view, this.renderers, this.treeDelegate, this._options), this.onDidChangeStickyScrollFocused = this.stickyScrollController.onDidChangeHasFocus) : this.stickyScrollController && !this._options.enableStickyScroll && (this.onDidChangeStickyScrollFocused = x.None, this.stickyScrollController.dispose(), this.stickyScrollController = void 0), this.stickyScrollController?.updateOptions(e);
    }
    updateWidth(e) {
      const t = this.model.getListIndex(e);
      t !== -1 && this.view.updateWidth(t);
    }
    getHTMLElement() {
      return this.view.getHTMLElement();
    }
    get contentHeight() {
      return this.view.contentHeight;
    }
    get contentWidth() {
      return this.view.contentWidth;
    }
    get onDidChangeContentHeight() {
      return this.view.onDidChangeContentHeight;
    }
    get onDidChangeContentWidth() {
      return this.view.onDidChangeContentWidth;
    }
    get scrollTop() {
      return this.view.scrollTop;
    }
    set scrollTop(e) {
      this.view.scrollTop = e;
    }
    get scrollLeft() {
      return this.view.scrollLeft;
    }
    set scrollLeft(e) {
      this.view.scrollLeft = e;
    }
    get scrollHeight() {
      return this.view.scrollHeight;
    }
    get renderHeight() {
      return this.view.renderHeight;
    }
    get firstVisibleElement() {
      let e = this.view.firstVisibleIndex;
      return this.stickyScrollController && (e += this.stickyScrollController.count), e < 0 || e >= this.view.length ? void 0 : this.view.element(e).element;
    }
    get lastVisibleElement() {
      const e = this.view.lastVisibleIndex;
      return this.view.element(e).element;
    }
    get ariaLabel() {
      return this.view.ariaLabel;
    }
    set ariaLabel(e) {
      this.view.ariaLabel = e;
    }
    get selectionSize() {
      return this.selection.getNodes().length;
    }
    domFocus() {
      this.stickyScrollController?.focusedLast() ? this.stickyScrollController.domFocus() : this.view.domFocus();
    }
    isDOMFocused() {
      return Is(this.getHTMLElement());
    }
    layout(e, t) {
      this.view.layout(e, t);
    }
    style(e) {
      const t = `.${this.view.domId}`,
        i = [];
      e.treeIndentGuidesStroke && (i.push(`.monaco-list${t}:hover .monaco-tl-indent > .indent-guide, .monaco-list${t}.always .monaco-tl-indent > .indent-guide  { border-color: ${e.treeInactiveIndentGuidesStroke}; }`), i.push(`.monaco-list${t} .monaco-tl-indent > .indent-guide.active { border-color: ${e.treeIndentGuidesStroke}; }`));
      const s = e.treeStickyScrollBackground ?? e.listBackground;
      s && (i.push(`.monaco-list${t} .monaco-scrollable-element .monaco-tree-sticky-container { background-color: ${s}; }`), i.push(`.monaco-list${t} .monaco-scrollable-element .monaco-tree-sticky-container .monaco-tree-sticky-row { background-color: ${s}; }`)), e.treeStickyScrollBorder && i.push(`.monaco-list${t} .monaco-scrollable-element .monaco-tree-sticky-container { border-bottom: 1px solid ${e.treeStickyScrollBorder}; }`), e.treeStickyScrollShadow && i.push(`.monaco-list${t} .monaco-scrollable-element .monaco-tree-sticky-container .monaco-tree-sticky-container-shadow { box-shadow: ${e.treeStickyScrollShadow} 0 6px 6px -6px inset; height: 3px; }`), e.listFocusForeground && (i.push(`.monaco-list${t}.sticky-scroll-focused .monaco-scrollable-element .monaco-tree-sticky-container:focus .monaco-list-row.focused { color: ${e.listFocusForeground}; }`), i.push(`.monaco-list${t}:not(.sticky-scroll-focused) .monaco-scrollable-element .monaco-tree-sticky-container .monaco-list-row.focused { color: inherit; }`));
      const n = Pt(e.listFocusAndSelectionOutline, Pt(e.listSelectionOutline, e.listFocusOutline ?? ""));
      n && (i.push(`.monaco-list${t}.sticky-scroll-focused .monaco-scrollable-element .monaco-tree-sticky-container:focus .monaco-list-row.focused.selected { outline: 1px solid ${n}; outline-offset: -1px;}`), i.push(`.monaco-list${t}:not(.sticky-scroll-focused) .monaco-scrollable-element .monaco-tree-sticky-container .monaco-list-row.focused.selected { outline: inherit;}`)), e.listFocusOutline && (i.push(`.monaco-list${t}.sticky-scroll-focused .monaco-scrollable-element .monaco-tree-sticky-container:focus .monaco-list-row.focused { outline: 1px solid ${e.listFocusOutline}; outline-offset: -1px; }`), i.push(`.monaco-list${t}:not(.sticky-scroll-focused) .monaco-scrollable-element .monaco-tree-sticky-container .monaco-list-row.focused { outline: inherit; }`), i.push(`.monaco-workbench.context-menu-visible .monaco-list${t}.last-focused.sticky-scroll-focused .monaco-scrollable-element .monaco-tree-sticky-container .monaco-list-row.passive-focused { outline: 1px solid ${e.listFocusOutline}; outline-offset: -1px; }`), i.push(`.monaco-workbench.context-menu-visible .monaco-list${t}.last-focused.sticky-scroll-focused .monaco-list-rows .monaco-list-row.focused { outline: inherit; }`), i.push(`.monaco-workbench.context-menu-visible .monaco-list${t}.last-focused:not(.sticky-scroll-focused) .monaco-tree-sticky-container .monaco-list-rows .monaco-list-row.focused { outline: inherit; }`)), this.styleElement.textContent = i.join(`
`), this.view.style(e);
    }
    getParentElement(e) {
      const t = this.model.getParentNodeLocation(e);
      return this.model.getNode(t).element;
    }
    getFirstElementChild(e) {
      return this.model.getFirstElementChild(e);
    }
    getNode(e) {
      return this.model.getNode(e);
    }
    getNodeLocation(e) {
      return this.model.getNodeLocation(e);
    }
    collapse(e, t = !1) {
      return this.model.setCollapsed(e, !0, t);
    }
    expand(e, t = !1) {
      return this.model.setCollapsed(e, !1, t);
    }
    toggleCollapsed(e, t = !1) {
      return this.model.setCollapsed(e, void 0, t);
    }
    expandAll() {
      this.model.setCollapsed(this.model.rootRef, !1, !0);
    }
    collapseAll() {
      this.model.setCollapsed(this.model.rootRef, !0, !0);
    }
    isCollapsible(e) {
      return this.model.isCollapsible(e);
    }
    setCollapsible(e, t) {
      return this.model.setCollapsible(e, t);
    }
    isCollapsed(e) {
      return this.model.isCollapsed(e);
    }
    expandTo(e) {
      this.model.expandTo(e);
    }
    triggerTypeNavigation() {
      this.view.triggerTypeNavigation();
    }
    openFind() {
      this.findController?.open();
    }
    closeFind() {
      this.findController?.close();
    }
    refilter() {
      this._onWillRefilter.fire(void 0), this.model.refilter();
    }
    setAnchor(e) {
      if (typeof e > "u") return this.view.setAnchor(void 0);
      this.eventBufferer.bufferEvents(() => {
        const t = this.model.getNode(e);
        this.anchor.set([t]);
        const i = this.model.getListIndex(e);
        i > -1 && this.view.setAnchor(i, !0);
      });
    }
    getAnchor() {
      return this.anchor.get().at(0);
    }
    setSelection(e, t) {
      this.eventBufferer.bufferEvents(() => {
        const i = e.map(n => this.model.getNode(n));
        this.selection.set(i, t);
        const s = e.map(n => this.model.getListIndex(n)).filter(n => n > -1);
        this.view.setSelection(s, t, !0);
      });
    }
    getSelection() {
      return this.selection.get();
    }
    setFocus(e, t) {
      this.eventBufferer.bufferEvents(() => {
        const i = e.map(n => this.model.getNode(n));
        this.focus.set(i, t);
        const s = e.map(n => this.model.getListIndex(n)).filter(n => n > -1);
        this.view.setFocus(s, t, !0);
      });
    }
    focusNext(e = 1, t = !1, i, s = gi(i) && i.altKey ? void 0 : this.focusNavigationFilter) {
      this.view.focusNext(e, t, i, s);
    }
    focusPrevious(e = 1, t = !1, i, s = gi(i) && i.altKey ? void 0 : this.focusNavigationFilter) {
      this.view.focusPrevious(e, t, i, s);
    }
    focusNextPage(e, t = gi(e) && e.altKey ? void 0 : this.focusNavigationFilter) {
      return this.view.focusNextPage(e, t);
    }
    focusPreviousPage(e, t = gi(e) && e.altKey ? void 0 : this.focusNavigationFilter) {
      return this.view.focusPreviousPage(e, t, () => this.stickyScrollController?.height ?? 0);
    }
    focusLast(e, t = gi(e) && e.altKey ? void 0 : this.focusNavigationFilter) {
      this.view.focusLast(e, t);
    }
    focusFirst(e, t = gi(e) && e.altKey ? void 0 : this.focusNavigationFilter) {
      this.view.focusFirst(e, t);
    }
    getFocus() {
      return this.focus.get();
    }
    getStickyScrollFocus() {
      const e = this.stickyScrollController?.getFocus();
      return e !== void 0 ? [e] : [];
    }
    getFocusedPart() {
      return this.stickyScrollController?.focusedLast() ? 1 : 0;
    }
    reveal(e, t) {
      this.model.expandTo(e);
      const i = this.model.getListIndex(e);
      if (i !== -1) if (!this.stickyScrollController) this.view.reveal(i, t);else {
        const s = this.stickyScrollController.nodePositionTopBelowWidget(this.getNode(e));
        this.view.reveal(i, t, s);
      }
    }
    getRelativeTop(e) {
      const t = this.model.getListIndex(e);
      if (t === -1) return null;
      const i = this.stickyScrollController?.getNode(this.getNode(e));
      return this.view.getRelativeTop(t, i?.position ?? this.stickyScrollController?.height);
    }
    getViewState(e = this.options.identityProvider) {
      if (!e) throw new ct(this._user, "Can't get tree view state without an identity provider");
      const t = r => e.getId(r).toString(),
        i = m4.empty(this.scrollTop);
      for (const r of this.getFocus()) i.focus.add(t(r));
      for (const r of this.getSelection()) i.selection.add(t(r));
      const s = this.model.getNode(),
        n = [s];
      for (; n.length > 0;) {
        const r = n.pop();
        r !== s && r.collapsible && (i.expanded[t(r.element)] = r.collapsed ? 0 : 1), Ll(n, n.length, r.children);
      }
      return i;
    }
    onLeftArrow(e) {
      e.preventDefault(), e.stopPropagation();
      const t = this.view.getFocusedElements();
      if (t.length === 0) return;
      const i = t[0],
        s = this.model.getNodeLocation(i);
      if (!this.model.setCollapsed(s, !0)) {
        const r = this.model.getParentNodeLocation(s);
        if (!r) return;
        const o = this.model.getListIndex(r);
        this.view.reveal(o), this.view.setFocus([o]);
      }
    }
    onRightArrow(e) {
      e.preventDefault(), e.stopPropagation();
      const t = this.view.getFocusedElements();
      if (t.length === 0) return;
      const i = t[0],
        s = this.model.getNodeLocation(i);
      if (!this.model.setCollapsed(s, !1)) {
        if (!i.children.some(a => a.visible)) return;
        const [r] = this.view.getFocus(),
          o = r + 1;
        this.view.reveal(o), this.view.setFocus([o]);
      }
    }
    onSpace(e) {
      e.preventDefault(), e.stopPropagation();
      const t = this.view.getFocusedElements();
      if (t.length === 0) return;
      const i = t[0],
        s = this.model.getNodeLocation(i),
        n = e.browserEvent.altKey;
      this.model.setCollapsed(s, void 0, n);
    }
    setupModel(e) {
      this.modelDisposables.clear(), this.modelDisposables.add(e.onDidSpliceRenderedNodes(({
        start: n,
        deleteCount: r,
        elements: o
      }) => this.view.splice(n, r, o)));
      const t = x.forEach(e.onDidSpliceModel, n => {
        this.eventBufferer.bufferEvents(() => {
          this.focus.onDidModelSplice(n), this.selection.onDidModelSplice(n);
        });
      }, this.modelDisposables);
      t(() => null, null, this.modelDisposables);
      const i = this.modelDisposables.add(new L()),
        s = this.modelDisposables.add(new co(0));
      this.modelDisposables.add(x.any(t, this.focus.onDidChange, this.selection.onDidChange)(() => {
        s.trigger(() => {
          const n = new Set();
          for (const r of this.focus.getNodes()) n.add(r);
          for (const r of this.selection.getNodes()) n.add(r);
          i.fire([...n.values()]);
        });
      })), this.onDidChangeActiveNodesRelay.input = i.event, this.onDidChangeModelRelay.input = x.signal(e.onDidSpliceModel), this.onDidChangeCollapseStateRelay.input = e.onDidChangeCollapseState, this.onDidChangeRenderNodeCountRelay.input = e.onDidChangeRenderNodeCount, this.onDidSpliceModelRelay.input = e.onDidSpliceModel;
    }
    navigate(e) {
      return new O4(this.view, this.model, e);
    }
    dispose() {
      nt(this.disposables), this.stickyScrollController?.dispose(), this.view.dispose(), this.modelDisposables.dispose();
    }
  },
  O4 = class {
    constructor(e, t, i) {
      this.view = e, this.model = t, i ? this.index = this.model.getListIndex(i) : this.index = -1;
    }
    current() {
      return this.index < 0 || this.index >= this.view.length ? null : this.view.element(this.index).element;
    }
    previous() {
      return this.index--, this.current();
    }
    next() {
      return this.index++, this.current();
    }
    first() {
      return this.index = 0, this.current();
    }
    last() {
      return this.index = this.view.length - 1, this.current();
    }
  },
  F4 = class {
    constructor(e, t = {}) {
      this.user = e, this.rootRef = null, this.nodes = new Map(), this.nodesByIdentity = new Map(), this.model = new d4(e, null, t), this.onDidSpliceModel = this.model.onDidSpliceModel, this.onDidSpliceRenderedNodes = this.model.onDidSpliceRenderedNodes, this.onDidChangeCollapseState = this.model.onDidChangeCollapseState, this.onDidChangeRenderNodeCount = this.model.onDidChangeRenderNodeCount, t.sorter && (this.sorter = {
        compare(i, s) {
          return t.sorter.compare(i.element, s.element);
        }
      }), this.identityProvider = t.identityProvider;
    }
    get size() {
      return this.nodes.size;
    }
    setChildren(e, t = Re.empty(), i = {}) {
      const s = this.getElementLocation(e);
      this._setChildren(s, this.preserveCollapseState(t), i);
    }
    _setChildren(e, t = Re.empty(), i) {
      const s = new Set(),
        n = new Set(),
        r = a => {
          if (a.element === null) return;
          const c = a;
          if (s.add(c.element), this.nodes.set(c.element, c), this.identityProvider) {
            const h = this.identityProvider.getId(c.element).toString();
            n.add(h), this.nodesByIdentity.set(h, c);
          }
          i.onDidCreateNode?.(c);
        },
        o = a => {
          if (a.element === null) return;
          const c = a;
          if (s.has(c.element) || this.nodes.delete(c.element), this.identityProvider) {
            const h = this.identityProvider.getId(c.element).toString();
            n.has(h) || this.nodesByIdentity.delete(h);
          }
          i.onDidDeleteNode?.(c);
        };
      this.model.splice([...e, 0], Number.MAX_VALUE, t, {
        ...i,
        onDidCreateNode: r,
        onDidDeleteNode: o
      });
    }
    preserveCollapseState(e = Re.empty()) {
      return this.sorter && (e = [...e].sort(this.sorter.compare.bind(this.sorter))), Re.map(e, t => {
        let i = this.nodes.get(t.element);
        if (!i && this.identityProvider) {
          const r = this.identityProvider.getId(t.element).toString();
          i = this.nodesByIdentity.get(r);
        }
        if (!i) {
          let r;
          return typeof t.collapsed > "u" ? r = void 0 : t.collapsed === Ot.Collapsed || t.collapsed === Ot.PreserveOrCollapsed ? r = !0 : t.collapsed === Ot.Expanded || t.collapsed === Ot.PreserveOrExpanded ? r = !1 : r = !!t.collapsed, {
            ...t,
            children: this.preserveCollapseState(t.children),
            collapsed: r
          };
        }
        const s = typeof t.collapsible == "boolean" ? t.collapsible : i.collapsible;
        let n;
        return typeof t.collapsed > "u" || t.collapsed === Ot.PreserveOrCollapsed || t.collapsed === Ot.PreserveOrExpanded ? n = i.collapsed : t.collapsed === Ot.Collapsed ? n = !0 : t.collapsed === Ot.Expanded ? n = !1 : n = !!t.collapsed, {
          ...t,
          collapsible: s,
          collapsed: n,
          children: this.preserveCollapseState(t.children)
        };
      });
    }
    rerender(e) {
      const t = this.getElementLocation(e);
      this.model.rerender(t);
    }
    resort(e = null, t = !0) {
      if (!this.sorter) return;
      const i = this.getElementLocation(e),
        s = this.model.getNode(i);
      this._setChildren(i, this.resortChildren(s, t), {});
    }
    resortChildren(e, t, i = !0) {
      let s = [...e.children];
      return (t || i) && (s = s.sort(this.sorter.compare.bind(this.sorter))), Re.map(s, n => ({
        element: n.element,
        collapsible: n.collapsible,
        collapsed: n.collapsed,
        children: this.resortChildren(n, t, !1)
      }));
    }
    getFirstElementChild(e = null) {
      const t = this.getElementLocation(e);
      return this.model.getFirstElementChild(t);
    }
    getLastElementAncestor(e = null) {
      const t = this.getElementLocation(e);
      return this.model.getLastElementAncestor(t);
    }
    has(e) {
      return this.nodes.has(e);
    }
    getListIndex(e) {
      const t = this.getElementLocation(e);
      return this.model.getListIndex(t);
    }
    getListRenderCount(e) {
      const t = this.getElementLocation(e);
      return this.model.getListRenderCount(t);
    }
    isCollapsible(e) {
      const t = this.getElementLocation(e);
      return this.model.isCollapsible(t);
    }
    setCollapsible(e, t) {
      const i = this.getElementLocation(e);
      return this.model.setCollapsible(i, t);
    }
    isCollapsed(e) {
      const t = this.getElementLocation(e);
      return this.model.isCollapsed(t);
    }
    setCollapsed(e, t, i) {
      const s = this.getElementLocation(e);
      return this.model.setCollapsed(s, t, i);
    }
    expandTo(e) {
      const t = this.getElementLocation(e);
      this.model.expandTo(t);
    }
    refilter() {
      this.model.refilter();
    }
    getNode(e = null) {
      if (e === null) return this.model.getNode(this.model.rootRef);
      const t = this.nodes.get(e);
      if (!t) throw new ct(this.user, `Tree element not found: ${e}`);
      return t;
    }
    getNodeLocation(e) {
      return e.element;
    }
    getParentNodeLocation(e) {
      if (e === null) throw new ct(this.user, "Invalid getParentNodeLocation call");
      const t = this.nodes.get(e);
      if (!t) throw new ct(this.user, `Tree element not found: ${e}`);
      const i = this.model.getNodeLocation(t),
        s = this.model.getParentNodeLocation(i);
      return this.model.getNode(s).element;
    }
    getElementLocation(e) {
      if (e === null) return [];
      const t = this.nodes.get(e);
      if (!t) throw new ct(this.user, `Tree element not found: ${e}`);
      return this.model.getNodeLocation(t);
    }
  },
  B4 = class extends P4 {
    constructor(e, t, i, s, n, r = {}) {
      super(e, t, i, s, r), this.user = e, this.dataSource = n, this.nodesByIdentity = new Map(), this.identityProvider = r.identityProvider;
    }
    getInput() {
      return this.input;
    }
    setInput(e, t) {
      if (t && !this.identityProvider) throw new ct(this.user, "Can't restore tree view state without an identity provider");
      if (this.input = e, !e) {
        this.nodesByIdentity.clear(), this.model.setChildren(null, Re.empty());
        return;
      }
      if (!t) {
        this._refresh(e);
        return;
      }
      const i = [],
        s = [],
        n = o => {
          const a = this.identityProvider.getId(o).toString();
          return !t.expanded[a];
        },
        r = o => {
          const a = this.identityProvider.getId(o.element).toString();
          t.focus.has(a) && i.push(o.element), t.selection.has(a) && s.push(o.element);
        };
      this._refresh(e, n, r), this.setFocus(i), this.setSelection(s), t && typeof t.scrollTop == "number" && (this.scrollTop = t.scrollTop);
    }
    updateChildren(e = this.input) {
      if (typeof this.input > "u") throw new ct(this.user, "Tree input not set");
      let t;
      this.identityProvider && (t = i => {
        const s = this.identityProvider.getId(i).toString(),
          n = this.nodesByIdentity.get(s);
        if (n) return n.collapsed;
      }), this._refresh(e, t);
    }
    resort(e = this.input, t = !0) {
      this.model.resort(e === this.input ? null : e, t);
    }
    refresh(e) {
      if (e === void 0) {
        this.view.rerender();
        return;
      }
      this.model.rerender(e);
    }
    _refresh(e, t, i) {
      let s;
      if (this.identityProvider) {
        const n = new Set(),
          r = i;
        i = o => {
          const a = this.identityProvider.getId(o.element).toString();
          n.add(a), this.nodesByIdentity.set(a, o), r?.(o);
        }, s = o => {
          const a = this.identityProvider.getId(o.element).toString();
          n.has(a) || this.nodesByIdentity.delete(a);
        };
      }
      this.model.setChildren(e === this.input ? null : e, this.iterate(e, t).elements, {
        onDidCreateNode: i,
        onDidDeleteNode: s
      });
    }
    iterate(e, t) {
      const i = [...this.dataSource.getChildren(e)];
      return {
        elements: Re.map(i, n => {
          const {
              elements: r,
              size: o
            } = this.iterate(n, t),
            a = this.dataSource.hasChildren ? this.dataSource.hasChildren(n) : void 0,
            c = o === 0 ? void 0 : t && t(n);
          return {
            element: n,
            children: r,
            collapsible: a,
            collapsed: c
          };
        }),
        size: i.length
      };
    }
    createModel(e, t) {
      return new F4(e, t);
    }
  },
  H4 = "vscode:contextmenu",
  U4 = "vscode:onCloseContextMenu",
  as = globalThis.vscode,
  Ne = as.ipcRenderer,
  yb = as.ipcMessagePort,
  $4 = as.webFrame,
  wb = as.process,
  _b = as.context,
  Sb = as.webUtils,
  z4 = 0;
function W4(e, t, i) {
  const s = [],
    n = z4++,
    r = `vscode:onContextMenu${n}`,
    o = (a, c, h) => {
      s[c]?.click?.(h);
    };
  Ne.once(r, o), Ne.once(U4, (a, c) => {
    c === n && i?.();
  }), Ne.send(H4, n, e.map(a => ou(a, s)), r, t);
}
function ou(e, t) {
  const i = {
    id: t.length,
    label: e.label,
    type: e.type,
    accelerator: e.accelerator,
    checked: e.checked,
    enabled: typeof e.enabled == "boolean" ? e.enabled : !0,
    visible: typeof e.visible == "boolean" ? e.visible : !0
  };
  return t.push(e), Array.isArray(e.submenu) && (i.submenu = e.submenu.map(s => ou(s, t))), i;
}
var Ft;
(e => {
  e.serviceIds = new Map(), e.DI_TARGET = "$di$target", e.DI_DEPENDENCIES = "$di$dependencies";
  function t(i) {
    return i[e.DI_DEPENDENCIES] || [];
  }
  e.getServiceDependencies = t;
})(Ft || (Ft = {}));
var Cb = fr("instantiationService");
function V4(e, t, i) {
  t[Ft.DI_TARGET] === t ? t[Ft.DI_DEPENDENCIES].push({
    id: e,
    index: i
  }) : (t[Ft.DI_DEPENDENCIES] = [{
    id: e,
    index: i
  }], t[Ft.DI_TARGET] = t);
}
function fr(e) {
  if (Ft.serviceIds.has(e)) return Ft.serviceIds.get(e);
  const t = function (i, s, n) {
    if (arguments.length !== 3) throw new Error("@IServiceName-decorator can only be used to decorate a parameter");
    V4(t, i, n);
  };
  return t.toString = () => e, Ft.serviceIds.set(e, t), t;
}
var G4 = "diagnosticsService",
  Db = fr(G4);
function pr(e) {
  return !!e.hostName && !!e.errorMessage;
}