G8t = class {
        constructor(t, e, n, i, r = {}) {
          this._user = t, this._options = r, this.eventBufferer = new Ppn(), this.onDidChangeFindOpenState = sn.None, this.onDidChangeStickyScrollFocused = sn.None, this.disposables = new Pt(), this.onDidSwapModel = this.disposables.add(new Ze()), this.onDidChangeModelRelay = this.disposables.add(new hY()), this.onDidSpliceModelRelay = this.disposables.add(new hY()), this.onDidChangeCollapseStateRelay = this.disposables.add(new hY()), this.onDidChangeRenderNodeCountRelay = this.disposables.add(new hY()), this.onDidChangeActiveNodesRelay = this.disposables.add(new hY()), this._onWillRefilter = new Ze(), this.onWillRefilter = this._onWillRefilter.event, this._onDidUpdateOptions = new Ze(), this.onDidUpdateOptions = this._onDidUpdateOptions.event, this.modelDisposables = new Pt(), r.keyboardNavigationLabelProvider && (r.findWidgetEnabled ?? !0) && (this.findFilter = new hna(r.keyboardNavigationLabelProvider, r.filter, r.defaultFindVisibility), r = {
            ...r,
            filter: this.findFilter
          }, this.disposables.add(this.findFilter)), this.model = this.createModel(t, r), this.treeDelegate = new BPr(n);
          const s = this.disposables.add(new Wph(this.onDidChangeActiveNodesRelay.event)),
            o = new Epn();
          this.renderers = i.map(a => new Gph(a, this.model, this.onDidChangeCollapseStateRelay.event, s, o, r));
          for (const a of this.renderers) this.disposables.add(a);
          if (this.focus = new UPr(() => this.view.getFocusedElements()[0], r.identityProvider), this.selection = new UPr(() => this.view.getSelectedElements()[0], r.identityProvider), this.anchor = new UPr(() => this.view.getAnchorElement(), r.identityProvider), this.view = new tmh(t, e, this.treeDelegate, this.renderers, this.focus, this.selection, this.anchor, {
            ...J_1(() => this.model, this.disposables, r),
            tree: this,
            stickyScrollProvider: () => this.stickyScrollController
          }), this.setupModel(this.model), r.keyboardSupport !== !1) {
            const a = sn.chain(this.view.onKeyDown, l => l.filter(c => !Gte(c.target)).map(c => new tv(c)));
            sn.chain(a, l => l.filter(c => c.keyCode === 15))(this.onLeftArrow, this, this.disposables), sn.chain(a, l => l.filter(c => c.keyCode === 17))(this.onRightArrow, this, this.disposables), sn.chain(a, l => l.filter(c => c.keyCode === 10))(this.onSpace, this, this.disposables);
          }
          if ((r.findWidgetEnabled ?? !0) && r.keyboardNavigationLabelProvider && r.contextViewProvider) {
            const a = {
              styles: r.findWidgetStyles,
              defaultFindMode: r.defaultFindMode,
              defaultFindMatchType: r.defaultFindMatchType,
              showNotFoundMessage: r.showNotFoundMessage
            };
            this.findController = this.disposables.add(new pna(this, this.findFilter, r.contextViewProvider, a)), this.focusNavigationFilter = l => this.findController.shouldAllowFocus(l), this.onDidChangeFindOpenState = this.findController.onDidChangeOpenState, this.onDidChangeFindMode = this.findController.onDidChangeMode, this.onDidChangeFindMatchType = this.findController.onDidChangeMatchType;
          } else this.onDidChangeFindMode = sn.None, this.onDidChangeFindMatchType = sn.None;
          r.enableStickyScroll && (this.stickyScrollController = new mna(this, this.model, this.view, this.renderers, this.treeDelegate, r), this.onDidChangeStickyScrollFocused = this.stickyScrollController.onDidChangeHasFocus), this.styleElement = mP(this.view.getHTMLElement()), this.getHTMLElement().classList.toggle("always", this._options.renderIndentGuides === "always");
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
          return sn.map(this.view.onMouseClick, eyn);
        }
        get onMouseDblClick() {
          return sn.filter(sn.map(this.view.onMouseDblClick, eyn), t => t.target !== eit.Filter);
        }
        get onMouseOver() {
          return sn.map(this.view.onMouseOver, eyn);
        }
        get onMouseOut() {
          return sn.map(this.view.onMouseOut, eyn);
        }
        get onContextMenu() {
          return sn.any(sn.filter(sn.map(this.view.onContextMenu, nb1), t => !t.isStickyScroll), this.stickyScrollController?.onContextMenu ?? sn.None);
        }
        get onTap() {
          return sn.map(this.view.onTap, eyn);
        }
        get onPointer() {
          return sn.map(this.view.onPointer, eyn);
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
          return sn.any(this.onDidChangeModelRelay.event, this.onDidSwapModel.event);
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
        set findMode(t) {
          this.findController && (this.findController.mode = t);
        }
        get findMatchType() {
          return this.findController?.matchType ?? 0;
        }
        set findMatchType(t) {
          this.findController && (this.findController.matchType = t);
        }
        get onDidChangeFindPattern() {
          return this.findController ? this.findController.onDidChangePattern : sn.None;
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
        updateOptions(t = {}) {
          this._options = {
            ...this._options,
            ...t
          };
          for (const e of this.renderers) e.updateOptions(t);
          this.view.updateOptions(this._options), this.findController?.updateOptions(t), this.updateStickyScroll(t), this._onDidUpdateOptions.fire(this._options), this.getHTMLElement().classList.toggle("always", this._options.renderIndentGuides === "always");
        }
        get options() {
          return this._options;
        }
        updateStickyScroll(t) {
          !this.stickyScrollController && this._options.enableStickyScroll ? (this.stickyScrollController = new mna(this, this.model, this.view, this.renderers, this.treeDelegate, this._options), this.onDidChangeStickyScrollFocused = this.stickyScrollController.onDidChangeHasFocus) : this.stickyScrollController && !this._options.enableStickyScroll && (this.onDidChangeStickyScrollFocused = sn.None, this.stickyScrollController.dispose(), this.stickyScrollController = void 0), this.stickyScrollController?.updateOptions(t);
        }
        updateWidth(t) {
          const e = this.model.getListIndex(t);
          e !== -1 && this.view.updateWidth(e);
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
        set scrollTop(t) {
          this.view.scrollTop = t;
        }
        get scrollLeft() {
          return this.view.scrollLeft;
        }
        set scrollLeft(t) {
          this.view.scrollLeft = t;
        }
        get scrollHeight() {
          return this.view.scrollHeight;
        }
        get renderHeight() {
          return this.view.renderHeight;
        }
        get firstVisibleElement() {
          let t = this.view.firstVisibleIndex;
          return this.stickyScrollController && (t += this.stickyScrollController.count), t < 0 || t >= this.view.length ? void 0 : this.view.element(t).element;
        }
        get lastVisibleElement() {
          const t = this.view.lastVisibleIndex;
          return this.view.element(t).element;
        }
        get ariaLabel() {
          return this.view.ariaLabel;
        }
        set ariaLabel(t) {
          this.view.ariaLabel = t;
        }
        get selectionSize() {
          return this.selection.getNodes().length;
        }
        domFocus() {
          this.stickyScrollController?.focusedLast() ? this.stickyScrollController.domFocus() : this.view.domFocus();
        }
        isDOMFocused() {
          return Hte(this.getHTMLElement());
        }
        layout(t, e) {
          this.view.layout(t, e);
        }
        style(t) {
          const e = `.${this.view.domId}`,
            n = [];
          t.treeIndentGuidesStroke && (n.push(`.monaco-list${e}:hover .monaco-tl-indent > .indent-guide, .monaco-list${e}.always .monaco-tl-indent > .indent-guide  { border-color: ${t.treeInactiveIndentGuidesStroke}; }`), n.push(`.monaco-list${e} .monaco-tl-indent > .indent-guide.active { border-color: ${t.treeIndentGuidesStroke}; }`));
          const i = t.treeStickyScrollBackground ?? t.listBackground;
          i && (n.push(`.monaco-list${e} .monaco-scrollable-element .monaco-tree-sticky-container { background-color: ${i}; }`), n.push(`.monaco-list${e} .monaco-scrollable-element .monaco-tree-sticky-container .monaco-tree-sticky-row { background-color: ${i}; }`)), t.treeStickyScrollBorder && n.push(`.monaco-list${e} .monaco-scrollable-element .monaco-tree-sticky-container { border-bottom: 1px solid ${t.treeStickyScrollBorder}; }`), t.treeStickyScrollShadow && n.push(`.monaco-list${e} .monaco-scrollable-element .monaco-tree-sticky-container .monaco-tree-sticky-container-shadow { box-shadow: ${t.treeStickyScrollShadow} 0 6px 6px -6px inset; height: 3px; }`), t.listFocusForeground && (n.push(`.monaco-list${e}.sticky-scroll-focused .monaco-scrollable-element .monaco-tree-sticky-container:focus .monaco-list-row.focused { color: ${t.listFocusForeground}; }`), n.push(`.monaco-list${e}:not(.sticky-scroll-focused) .monaco-scrollable-element .monaco-tree-sticky-container .monaco-list-row.focused { color: inherit; }`));
          const r = SHe(t.listFocusAndSelectionOutline, SHe(t.listSelectionOutline, t.listFocusOutline ?? ""));
          r && (n.push(`.monaco-list${e}.sticky-scroll-focused .monaco-scrollable-element .monaco-tree-sticky-container:focus .monaco-list-row.focused.selected { outline: 1px solid ${r}; outline-offset: -1px;}`), n.push(`.monaco-list${e}:not(.sticky-scroll-focused) .monaco-scrollable-element .monaco-tree-sticky-container .monaco-list-row.focused.selected { outline: inherit;}`)), t.listFocusOutline && (n.push(`.monaco-list${e}.sticky-scroll-focused .monaco-scrollable-element .monaco-tree-sticky-container:focus .monaco-list-row.focused { outline: 1px solid ${t.listFocusOutline}; outline-offset: -1px; }`), n.push(`.monaco-list${e}:not(.sticky-scroll-focused) .monaco-scrollable-element .monaco-tree-sticky-container .monaco-list-row.focused { outline: inherit; }`), n.push(`.monaco-workbench.context-menu-visible .monaco-list${e}.last-focused.sticky-scroll-focused .monaco-scrollable-element .monaco-tree-sticky-container .monaco-list-row.passive-focused { outline: 1px solid ${t.listFocusOutline}; outline-offset: -1px; }`), n.push(`.monaco-workbench.context-menu-visible .monaco-list${e}.last-focused.sticky-scroll-focused .monaco-list-rows .monaco-list-row.focused { outline: inherit; }`), n.push(`.monaco-workbench.context-menu-visible .monaco-list${e}.last-focused:not(.sticky-scroll-focused) .monaco-tree-sticky-container .monaco-list-rows .monaco-list-row.focused { outline: inherit; }`)), this.styleElement.textContent = n.join(`
`), this.view.style(t);
        }
        getParentElement(t) {
          const e = this.model.getParentNodeLocation(t);
          return this.model.getNode(e).element;
        }
        getFirstElementChild(t) {
          return this.model.getFirstElementChild(t);
        }
        getNode(t) {
          return this.model.getNode(t);
        }
        getNodeLocation(t) {
          return this.model.getNodeLocation(t);
        }
        collapse(t, e = !1) {
          return this.model.setCollapsed(t, !0, e);
        }
        expand(t, e = !1) {
          return this.model.setCollapsed(t, !1, e);
        }
        toggleCollapsed(t, e = !1) {
          return this.model.setCollapsed(t, void 0, e);
        }
        expandAll() {
          this.model.setCollapsed(this.model.rootRef, !1, !0);
        }
        collapseAll() {
          this.model.setCollapsed(this.model.rootRef, !0, !0);
        }
        isCollapsible(t) {
          return this.model.isCollapsible(t);
        }
        setCollapsible(t, e) {
          return this.model.setCollapsible(t, e);
        }
        isCollapsed(t) {
          return this.model.isCollapsed(t);
        }
        expandTo(t) {
          this.model.expandTo(t);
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
        setAnchor(t) {
          if (typeof t > "u") return this.view.setAnchor(void 0);
          this.eventBufferer.bufferEvents(() => {
            const e = this.model.getNode(t);
            this.anchor.set([e]);
            const n = this.model.getListIndex(t);
            n > -1 && this.view.setAnchor(n, !0);
          });
        }
        getAnchor() {
          return this.anchor.get().at(0);
        }
        setSelection(t, e) {
          this.eventBufferer.bufferEvents(() => {
            const n = t.map(r => this.model.getNode(r));
            this.selection.set(n, e);
            const i = t.map(r => this.model.getListIndex(r)).filter(r => r > -1);
            this.view.setSelection(i, e, !0);
          });
        }
        getSelection() {
          return this.selection.get();
        }
        setFocus(t, e) {
          this.eventBufferer.bufferEvents(() => {
            const n = t.map(r => this.model.getNode(r));
            this.focus.set(n, e);
            const i = t.map(r => this.model.getListIndex(r)).filter(r => r > -1);
            this.view.setFocus(i, e, !0);
          });
        }
        focusNext(t = 1, e = !1, n, i = r0e(n) && n.altKey ? void 0 : this.focusNavigationFilter) {
          this.view.focusNext(t, e, n, i);
        }
        focusPrevious(t = 1, e = !1, n, i = r0e(n) && n.altKey ? void 0 : this.focusNavigationFilter) {
          this.view.focusPrevious(t, e, n, i);
        }
        focusNextPage(t, e = r0e(t) && t.altKey ? void 0 : this.focusNavigationFilter) {
          return this.view.focusNextPage(t, e);
        }
        focusPreviousPage(t, e = r0e(t) && t.altKey ? void 0 : this.focusNavigationFilter) {
          return this.view.focusPreviousPage(t, e, () => this.stickyScrollController?.height ?? 0);
        }
        focusLast(t, e = r0e(t) && t.altKey ? void 0 : this.focusNavigationFilter) {
          this.view.focusLast(t, e);
        }
        focusFirst(t, e = r0e(t) && t.altKey ? void 0 : this.focusNavigationFilter) {
          this.view.focusFirst(t, e);
        }
        getFocus() {
          return this.focus.get();
        }
        getStickyScrollFocus() {
          const t = this.stickyScrollController?.getFocus();
          return t !== void 0 ? [t] : [];
        }
        getFocusedPart() {
          return this.stickyScrollController?.focusedLast() ? 1 : 0;
        }
        reveal(t, e) {
          this.model.expandTo(t);
          const n = this.model.getListIndex(t);
          if (n !== -1) if (!this.stickyScrollController) this.view.reveal(n, e);else {
            const i = this.stickyScrollController.nodePositionTopBelowWidget(this.getNode(t));
            this.view.reveal(n, e, i);
          }
        }
        getRelativeTop(t) {
          const e = this.model.getListIndex(t);
          if (e === -1) return null;
          const n = this.stickyScrollController?.getNode(this.getNode(t));
          return this.view.getRelativeTop(e, n?.position ?? this.stickyScrollController?.height);
        }
        getViewState(t = this.options.identityProvider) {
          if (!t) throw new Pz(this._user, "Can't get tree view state without an identity provider");
          const e = s => t.getId(s).toString(),
            n = Hph.empty(this.scrollTop);
          for (const s of this.getFocus()) n.focus.add(e(s));
          for (const s of this.getSelection()) n.selection.add(e(s));
          const i = this.model.getNode(),
            r = [i];
          for (; r.length > 0;) {
            const s = r.pop();
            s !== i && s.collapsible && (n.expanded[e(s.element)] = s.collapsed ? 0 : 1), Dbr(r, r.length, s.children);
          }
          return n;
        }
        onLeftArrow(t) {
          t.preventDefault(), t.stopPropagation();
          const e = this.view.getFocusedElements();
          if (e.length === 0) return;
          const n = e[0],
            i = this.model.getNodeLocation(n);
          if (!this.model.setCollapsed(i, !0)) {
            const s = this.model.getParentNodeLocation(i);
            if (!s) return;
            const o = this.model.getListIndex(s);
            this.view.reveal(o), this.view.setFocus([o]);
          }
        }
        onRightArrow(t) {
          t.preventDefault(), t.stopPropagation();
          const e = this.view.getFocusedElements();
          if (e.length === 0) return;
          const n = e[0],
            i = this.model.getNodeLocation(n);
          if (!this.model.setCollapsed(i, !1)) {
            if (!n.children.some(a => a.visible)) return;
            const [s] = this.view.getFocus(),
              o = s + 1;
            this.view.reveal(o), this.view.setFocus([o]);
          }
        }
        onSpace(t) {
          t.preventDefault(), t.stopPropagation();
          const e = this.view.getFocusedElements();
          if (e.length === 0) return;
          const n = e[0],
            i = this.model.getNodeLocation(n),
            r = t.browserEvent.altKey;
          this.model.setCollapsed(i, void 0, r);
        }
        setupModel(t) {
          this.modelDisposables.clear(), this.modelDisposables.add(t.onDidSpliceRenderedNodes(({
            start: r,
            deleteCount: s,
            elements: o
          }) => this.view.splice(r, s, o)));
          const e = sn.forEach(t.onDidSpliceModel, r => {
            this.eventBufferer.bufferEvents(() => {
              this.focus.onDidModelSplice(r), this.selection.onDidModelSplice(r);
            });
          }, this.modelDisposables);
          e(() => null, null, this.modelDisposables);
          const n = this.modelDisposables.add(new Ze()),
            i = this.modelDisposables.add(new OI(0));
          this.modelDisposables.add(sn.any(e, this.focus.onDidChange, this.selection.onDidChange)(() => {
            i.trigger(() => {
              const r = new Set();
              for (const s of this.focus.getNodes()) r.add(s);
              for (const s of this.selection.getNodes()) r.add(s);
              n.fire([...r.values()]);
            });
          })), this.onDidChangeActiveNodesRelay.input = n.event, this.onDidChangeModelRelay.input = sn.signal(t.onDidSpliceModel), this.onDidChangeCollapseStateRelay.input = t.onDidChangeCollapseState, this.onDidChangeRenderNodeCountRelay.input = t.onDidChangeRenderNodeCount, this.onDidSpliceModelRelay.input = t.onDidSpliceModel;
        }
        navigate(t) {
          return new nmh(this.view, this.model, t);
        }
        dispose() {
          Bc(this.disposables), this.stickyScrollController?.dispose(), this.view.dispose(), this.modelDisposables.dispose();
        }
      }, nmh = class {
        constructor(t, e, n) {
          this.view = t, this.model = e, n ? this.index = this.model.getListIndex(n) : this.index = -1;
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
      }