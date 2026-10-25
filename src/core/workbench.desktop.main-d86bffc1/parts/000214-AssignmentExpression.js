fvt = class {
        constructor(e, t, n, i, r = {}) {
          this._user = e, this._options = r, this.eventBufferer = new wFt(), this.onDidChangeFindOpenState = It.None, this.onDidChangeStickyScrollFocused = It.None, this.disposables = new We(), this.onDidSwapModel = this.disposables.add(new be()), this.onDidChangeModelRelay = this.disposables.add(new v6()), this.onDidSpliceModelRelay = this.disposables.add(new v6()), this.onDidChangeCollapseStateRelay = this.disposables.add(new v6()), this.onDidChangeRenderNodeCountRelay = this.disposables.add(new v6()), this.onDidChangeActiveNodesRelay = this.disposables.add(new v6()), this._onWillRefilter = new be(), this.onWillRefilter = this._onWillRefilter.event, this._onDidUpdateOptions = new be(), this.onDidUpdateOptions = this._onDidUpdateOptions.event, this.modelDisposables = new We(), r.keyboardNavigationLabelProvider && (r.findWidgetEnabled ?? !0) && (this.findFilter = new mps(r.keyboardNavigationLabelProvider, r.filter, r.defaultFindVisibility), r = {
            ...r,
            filter: this.findFilter
          }, this.disposables.add(this.findFilter)), this.model = this.createModel(e, r), this.treeDelegate = new Z1i(n);
          const s = this.disposables.add(new drl(this.onDidChangeActiveNodesRelay.event)),
            o = new _Ft();
          this.renderers = i.map(a => new hrl(a, this.model, this.onDidChangeCollapseStateRelay.event, s, o, r));
          for (const a of this.renderers) this.disposables.add(a);
          if (this.focus = new Q1i(() => this.view.getFocusedElements()[0], r.identityProvider), this.selection = new Q1i(() => this.view.getSelectedElements()[0], r.identityProvider), this.anchor = new Q1i(() => this.view.getAnchorElement(), r.identityProvider), this.view = new wrl(e, t, this.treeDelegate, this.renderers, this.focus, this.selection, this.anchor, {
            ...rYg(() => this.model, this.disposables, r),
            tree: this,
            stickyScrollProvider: () => this.stickyScrollController
          }), this.setupModel(this.model), r.keyboardSupport !== !1) {
            const a = It.chain(this.view.onKeyDown, c => c.filter(l => !C5(l.target)).map(l => new Cu(l)));
            It.chain(a, c => c.filter(l => l.keyCode === 15))(this.onLeftArrow, this, this.disposables), It.chain(a, c => c.filter(l => l.keyCode === 17))(this.onRightArrow, this, this.disposables), It.chain(a, c => c.filter(l => l.keyCode === 10))(this.onSpace, this, this.disposables);
          }
          if ((r.findWidgetEnabled ?? !0) && r.keyboardNavigationLabelProvider && r.contextViewProvider) {
            const a = {
              styles: r.findWidgetStyles,
              defaultFindMode: r.defaultFindMode,
              defaultFindMatchType: r.defaultFindMatchType,
              showNotFoundMessage: r.showNotFoundMessage
            };
            this.findController = this.disposables.add(new gps(this, this.findFilter, r.contextViewProvider, a)), this.focusNavigationFilter = c => this.findController.shouldAllowFocus(c), this.onDidChangeFindOpenState = this.findController.onDidChangeOpenState, this.onDidChangeFindMode = this.findController.onDidChangeMode, this.onDidChangeFindMatchType = this.findController.onDidChangeMatchType;
          } else this.onDidChangeFindMode = It.None, this.onDidChangeFindMatchType = It.None;
          r.enableStickyScroll && (this.stickyScrollController = new fps(this, this.model, this.view, this.renderers, this.treeDelegate, r), this.onDidChangeStickyScrollFocused = this.stickyScrollController.onDidChangeHasFocus), this.styleElement = pS(this.view.getHTMLElement()), this.getHTMLElement().classList.toggle("always", this._options.renderIndentGuides === "always");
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
          return It.map(this.view.onMouseClick, v9t);
        }
        get onMouseDblClick() {
          return It.filter(It.map(this.view.onMouseDblClick, v9t), e => e.target !== k6e.Filter);
        }
        get onMouseOver() {
          return It.map(this.view.onMouseOver, v9t);
        }
        get onMouseOut() {
          return It.map(this.view.onMouseOut, v9t);
        }
        get onContextMenu() {
          return It.any(It.filter(It.map(this.view.onContextMenu, aYg), e => !e.isStickyScroll), this.stickyScrollController?.onContextMenu ?? It.None);
        }
        get onTap() {
          return It.map(this.view.onTap, v9t);
        }
        get onPointer() {
          return It.map(this.view.onPointer, v9t);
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
          return It.any(this.onDidChangeModelRelay.event, this.onDidSwapModel.event);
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
          return this.findController ? this.findController.onDidChangePattern : It.None;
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
          !this.stickyScrollController && this._options.enableStickyScroll ? (this.stickyScrollController = new fps(this, this.model, this.view, this.renderers, this.treeDelegate, this._options), this.onDidChangeStickyScrollFocused = this.stickyScrollController.onDidChangeHasFocus) : this.stickyScrollController && !this._options.enableStickyScroll && (this.onDidChangeStickyScrollFocused = It.None, this.stickyScrollController.dispose(), this.stickyScrollController = void 0), this.stickyScrollController?.updateOptions(e);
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
          return yD(this.getHTMLElement());
        }
        layout(e, t) {
          this.view.layout(e, t);
        }
        style(e) {
          const t = `.${this.view.domId}`,
            n = [];
          e.treeIndentGuidesStroke && (n.push(`.monaco-list${t}:hover .monaco-tl-indent > .indent-guide, .monaco-list${t}.always .monaco-tl-indent > .indent-guide  { border-color: ${e.treeInactiveIndentGuidesStroke}; }`), n.push(`.monaco-list${t} .monaco-tl-indent > .indent-guide.active { border-color: ${e.treeIndentGuidesStroke}; }`));
          const i = e.treeStickyScrollBackground ?? e.listBackground;
          i && (n.push(`.monaco-list${t} .monaco-scrollable-element .monaco-tree-sticky-container { background-color: ${i}; }`), n.push(`.monaco-list${t} .monaco-scrollable-element .monaco-tree-sticky-container .monaco-tree-sticky-row { background-color: ${i}; }`)), e.treeStickyScrollBorder && n.push(`.monaco-list${t} .monaco-scrollable-element .monaco-tree-sticky-container { border-bottom: 1px solid ${e.treeStickyScrollBorder}; }`), e.treeStickyScrollShadow && n.push(`.monaco-list${t} .monaco-scrollable-element .monaco-tree-sticky-container .monaco-tree-sticky-container-shadow { box-shadow: ${e.treeStickyScrollShadow} 0 6px 6px -6px inset; height: 3px; }`), e.listFocusForeground && (n.push(`.monaco-list${t}.sticky-scroll-focused .monaco-scrollable-element .monaco-tree-sticky-container:focus .monaco-list-row.focused { color: ${e.listFocusForeground}; }`), n.push(`.monaco-list${t}:not(.sticky-scroll-focused) .monaco-scrollable-element .monaco-tree-sticky-container .monaco-list-row.focused { color: inherit; }`));
          const r = UMe(e.listFocusAndSelectionOutline, UMe(e.listSelectionOutline, e.listFocusOutline ?? ""));
          r && (n.push(`.monaco-list${t}.sticky-scroll-focused .monaco-scrollable-element .monaco-tree-sticky-container:focus .monaco-list-row.focused.selected { outline: 1px solid ${r}; outline-offset: -1px;}`), n.push(`.monaco-list${t}:not(.sticky-scroll-focused) .monaco-scrollable-element .monaco-tree-sticky-container .monaco-list-row.focused.selected { outline: inherit;}`)), e.listFocusOutline && (n.push(`.monaco-list${t}.sticky-scroll-focused .monaco-scrollable-element .monaco-tree-sticky-container:focus .monaco-list-row.focused { outline: 1px solid ${e.listFocusOutline}; outline-offset: -1px; }`), n.push(`.monaco-list${t}:not(.sticky-scroll-focused) .monaco-scrollable-element .monaco-tree-sticky-container .monaco-list-row.focused { outline: inherit; }`), n.push(`.monaco-workbench.context-menu-visible .monaco-list${t}.last-focused.sticky-scroll-focused .monaco-scrollable-element .monaco-tree-sticky-container .monaco-list-row.passive-focused { outline: 1px solid ${e.listFocusOutline}; outline-offset: -1px; }`), n.push(`.monaco-workbench.context-menu-visible .monaco-list${t}.last-focused.sticky-scroll-focused .monaco-list-rows .monaco-list-row.focused { outline: inherit; }`), n.push(`.monaco-workbench.context-menu-visible .monaco-list${t}.last-focused:not(.sticky-scroll-focused) .monaco-tree-sticky-container .monaco-list-rows .monaco-list-row.focused { outline: inherit; }`)), this.styleElement.textContent = n.join(`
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
            const n = this.model.getListIndex(e);
            n > -1 && this.view.setAnchor(n, !0);
          });
        }
        getAnchor() {
          return this.anchor.get().at(0);
        }
        setSelection(e, t) {
          this.eventBufferer.bufferEvents(() => {
            const n = e.map(r => this.model.getNode(r));
            this.selection.set(n, t);
            const i = e.map(r => this.model.getListIndex(r)).filter(r => r > -1);
            this.view.setSelection(i, t, !0);
          });
        }
        getSelection() {
          return this.selection.get();
        }
        setFocus(e, t) {
          this.eventBufferer.bufferEvents(() => {
            const n = e.map(r => this.model.getNode(r));
            this.focus.set(n, t);
            const i = e.map(r => this.model.getListIndex(r)).filter(r => r > -1);
            this.view.setFocus(i, t, !0);
          });
        }
        focusNext(e = 1, t = !1, n, i = CV(n) && n.altKey ? void 0 : this.focusNavigationFilter) {
          this.view.focusNext(e, t, n, i);
        }
        focusPrevious(e = 1, t = !1, n, i = CV(n) && n.altKey ? void 0 : this.focusNavigationFilter) {
          this.view.focusPrevious(e, t, n, i);
        }
        focusNextPage(e, t = CV(e) && e.altKey ? void 0 : this.focusNavigationFilter) {
          return this.view.focusNextPage(e, t);
        }
        focusPreviousPage(e, t = CV(e) && e.altKey ? void 0 : this.focusNavigationFilter) {
          return this.view.focusPreviousPage(e, t, () => this.stickyScrollController?.height ?? 0);
        }
        focusLast(e, t = CV(e) && e.altKey ? void 0 : this.focusNavigationFilter) {
          this.view.focusLast(e, t);
        }
        focusFirst(e, t = CV(e) && e.altKey ? void 0 : this.focusNavigationFilter) {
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
          const n = this.model.getListIndex(e);
          if (n !== -1) if (!this.stickyScrollController) this.view.reveal(n, t);else {
            const i = this.stickyScrollController.nodePositionTopBelowWidget(this.getNode(e));
            this.view.reveal(n, t, i);
          }
        }
        getRelativeTop(e) {
          const t = this.model.getListIndex(e);
          if (t === -1) return null;
          const n = this.stickyScrollController?.getNode(this.getNode(e));
          return this.view.getRelativeTop(t, n?.position ?? this.stickyScrollController?.height);
        }
        getViewState(e = this.options.identityProvider) {
          if (!e) throw new WU(this._user, "Can't get tree view state without an identity provider");
          const t = s => e.getId(s).toString(),
            n = hps.empty(this.scrollTop);
          for (const s of this.getFocus()) n.focus.add(t(s));
          for (const s of this.getSelection()) n.selection.add(t(s));
          const i = this.model.getNode(),
            r = [i];
          for (; r.length > 0;) {
            const s = r.pop();
            s !== i && s.collapsible && (n.expanded[t(s.element)] = s.collapsed ? 0 : 1), Ybi(r, r.length, s.children);
          }
          return n;
        }
        onLeftArrow(e) {
          e.preventDefault(), e.stopPropagation();
          const t = this.view.getFocusedElements();
          if (t.length === 0) return;
          const n = t[0],
            i = this.model.getNodeLocation(n);
          if (!this.model.setCollapsed(i, !0)) {
            const s = this.model.getParentNodeLocation(i);
            if (!s) return;
            const o = this.model.getListIndex(s);
            this.view.reveal(o), this.view.setFocus([o]);
          }
        }
        onRightArrow(e) {
          e.preventDefault(), e.stopPropagation();
          const t = this.view.getFocusedElements();
          if (t.length === 0) return;
          const n = t[0],
            i = this.model.getNodeLocation(n);
          if (!this.model.setCollapsed(i, !1)) {
            if (!n.children.some(a => a.visible)) return;
            const [s] = this.view.getFocus(),
              o = s + 1;
            this.view.reveal(o), this.view.setFocus([o]);
          }
        }
        onSpace(e) {
          e.preventDefault(), e.stopPropagation();
          const t = this.view.getFocusedElements();
          if (t.length === 0) return;
          const n = t[0],
            i = this.model.getNodeLocation(n),
            r = e.browserEvent.altKey;
          this.model.setCollapsed(i, void 0, r);
        }
        setupModel(e) {
          this.modelDisposables.clear(), this.modelDisposables.add(e.onDidSpliceRenderedNodes(({
            start: r,
            deleteCount: s,
            elements: o
          }) => this.view.splice(r, s, o)));
          const t = It.forEach(e.onDidSpliceModel, r => {
            this.eventBufferer.bufferEvents(() => {
              this.focus.onDidModelSplice(r), this.selection.onDidModelSplice(r);
            });
          }, this.modelDisposables);
          t(() => null, null, this.modelDisposables);
          const n = this.modelDisposables.add(new be()),
            i = this.modelDisposables.add(new bg(0));
          this.modelDisposables.add(It.any(t, this.focus.onDidChange, this.selection.onDidChange)(() => {
            i.trigger(() => {
              const r = new Set();
              for (const s of this.focus.getNodes()) r.add(s);
              for (const s of this.selection.getNodes()) r.add(s);
              n.fire([...r.values()]);
            });
          })), this.onDidChangeActiveNodesRelay.input = n.event, this.onDidChangeModelRelay.input = It.signal(e.onDidSpliceModel), this.onDidChangeCollapseStateRelay.input = e.onDidChangeCollapseState, this.onDidChangeRenderNodeCountRelay.input = e.onDidChangeRenderNodeCount, this.onDidSpliceModelRelay.input = e.onDidSpliceModel;
        }
        navigate(e) {
          return new Crl(this.view, this.model, e);
        }
        dispose() {
          Oo(this.disposables), this.stickyScrollController?.dispose(), this.view.dispose(), this.modelDisposables.dispose();
        }
      }, Crl = class {
        constructor(e, t, n) {
          this.view = e, this.model = t, n ? this.index = this.model.getListIndex(n) : this.index = -1;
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