var Nrl,
  Orl,
  Frl,
  Brl,
  Url,
  $rl,
  jU,
  Hrl,
  Wrl,
  Grl,
  jrl,
  Tps = W({
    "asyncDataTree.js"() {
      "use strict";

      I(), gXe(), Bue(), Y1i(), yps(), GU(), gn(), Si(), Ar(), ii(), Ct(), Ag(), we(), Ir(), Lr(), Ky(), br(), ut(), Nrl = class HYm {
        constructor(t) {
          this.node = t;
        }
        get element() {
          return this.node.element.element;
        }
        get children() {
          return this.node.children.map(t => new HYm(t));
        }
        get depth() {
          return this.node.depth;
        }
        get visibleChildrenCount() {
          return this.node.visibleChildrenCount;
        }
        get visibleChildIndex() {
          return this.node.visibleChildIndex;
        }
        get collapsible() {
          return this.node.collapsible;
        }
        get collapsed() {
          return this.node.collapsed;
        }
        get visible() {
          return this.node.visible;
        }
        get filterData() {
          return this.node.filterData;
        }
      }, Orl = class {
        constructor(e, t, n) {
          this.renderer = e, this.nodeMapper = t, this.onDidChangeTwistieState = n, this.renderedNodes = new Map(), this.templateId = e.templateId;
        }
        renderTemplate(e) {
          return {
            templateData: this.renderer.renderTemplate(e)
          };
        }
        renderElement(e, t, n, i) {
          this.renderer.renderElement(this.nodeMapper.map(e), t, n.templateData, i);
        }
        renderTwistie(e, t) {
          return e.slow ? (t.classList.add(...Ft.asClassNameArray(Oe.treeItemLoading)), !0) : (t.classList.remove(...Ft.asClassNameArray(Oe.treeItemLoading)), !1);
        }
        disposeElement(e, t, n, i) {
          this.renderer.disposeElement?.(this.nodeMapper.map(e), t, n.templateData, i);
        }
        disposeTemplate(e) {
          this.renderer.disposeTemplate(e.templateData);
        }
        dispose() {
          this.renderedNodes.clear();
        }
      }, Frl = class extends vve {
        constructor(e) {
          super(e.elements.map(t => t.element)), this.data = e;
        }
        set context(e) {
          this.data.context = e;
        }
        get context() {
          return this.data.context;
        }
      }, Brl = class {
        constructor(e) {
          this.dnd = e;
        }
        getDragURI(e) {
          return this.dnd.getDragURI(e.element);
        }
        getDragLabel(e, t) {
          if (this.dnd.getDragLabel) return this.dnd.getDragLabel(e.map(n => n.element), t);
        }
        onDragStart(e, t) {
          this.dnd.onDragStart?.(wps(e), t);
        }
        onDragOver(e, t, n, i, r, s = !0) {
          return this.dnd.onDragOver(wps(e), t && t.element, n, i, r);
        }
        drop(e, t, n, i, r) {
          this.dnd.drop(wps(e), t && t.element, n, i, r);
        }
        onDragEnd(e) {
          this.dnd.onDragEnd?.(e);
        }
        dispose() {
          this.dnd.dispose();
        }
      }, Url = class extends mps {
        constructor(e, t, n) {
          super(t, n), this.findProvider = e, this.isFindSessionActive = !1;
        }
        filter(e, t) {
          const n = super.filter(e, t);
          if (!this.isFindSessionActive || this.findMode === D6.Highlight || !this.findProvider.isVisible) return n;
          const i = _kn(n) ? n.visibility : n;
          return mvt(i) === 0 ? 0 : this.findProvider.isVisible(e) ? n : 0;
        }
      }, $rl = class extends gps {
        constructor(e, t, n, i, r) {
          super(e, n, i, r), this.findProvider = t, this.filter = n, this.activeSession = !1, this.asyncWorkInProgress = !1, this.taskQueue = new qO(250), this.disposables.add(en(async () => {
            this.activeSession && (await this.findProvider.endSession?.());
          }));
        }
        applyPattern(e) {
          this.renderMessage(!1), this.activeTokenSource?.cancel(), this.activeTokenSource = new So(), this.taskQueue.trigger(() => this.applyPatternAsync());
        }
        async applyPatternAsync() {
          const e = this.activeTokenSource?.token;
          if (!e || e.isCancellationRequested) return;
          const t = this.pattern;
          if (t === "") {
            this.activeSession && (this.asyncWorkInProgress = !0, await this.deactivateFindSession(), this.asyncWorkInProgress = !1, e.isCancellationRequested || (this.filter.reset(), super.applyPattern("")));
            return;
          }
          this.activeSession || this.activateFindSession(), this.asyncWorkInProgress = !0, this.activeFindMetadata = void 0;
          const n = await this.findProvider.find(t, {
            matchType: this.matchType,
            findMode: this.mode
          }, e);
          e.isCancellationRequested || n === void 0 || (this.asyncWorkInProgress = !1, this.activeFindMetadata = n, this.filter.reset(), super.applyPattern(t), n.warningMessage && this.renderMessage(!0, n.warningMessage));
        }
        activateFindSession() {
          this.activeSession = !0, this.filter.isFindSessionActive = !0, this.findProvider.startSession?.();
        }
        async deactivateFindSession() {
          this.activeSession = !1, this.filter.isFindSessionActive = !1, await this.findProvider.endSession?.();
        }
        render() {
          if (this.asyncWorkInProgress || !this.activeFindMetadata) return;
          const e = this.activeFindMetadata.matchCount === 0 && this.pattern.length > 0;
          this.renderMessage(e), this.pattern.length && this.alertResults(this.activeFindMetadata.matchCount);
        }
        onDidToggleChange(e) {
          this.toggles.set(e.id, e.isChecked), this.filter.findMode = this.mode, this.filter.findMatchType = this.matchType, this.placeholder = this.mode === D6.Filter ? k(41, null) : k(42, null), this.applyPattern(this.pattern);
        }
        shouldAllowFocus(e) {
          return this.shouldFocusWhenNavigating(e);
        }
        shouldFocusWhenNavigating(e) {
          if (!this.activeSession || !this.activeFindMetadata) return !0;
          const t = e.element?.element;
          return t && this.activeFindMetadata.isMatch(t) ? !0 : !LV.isDefault(e.filterData);
        }
      }, jU = class {
        constructor(e, t, n, i, r, s = {}) {
          this.user = e, this.dataSource = r, this.nodes = new Map(), this.subTreeRefreshPromises = new Map(), this.refreshPromises = new Map(), this._onDidRender = new be(), this._onDidChangeNodeSlowState = new be(), this.nodeMapper = new K1i(c => new Nrl(c)), this.disposables = new We(), this.identityProvider = s.identityProvider, this.autoExpandSingleChildren = typeof s.autoExpandSingleChildren > "u" ? !1 : s.autoExpandSingleChildren, this.sorter = s.sorter, this.getDefaultCollapseState = c => s.collapseByDefault ? s.collapseByDefault(c) ? HU.PreserveOrCollapsed : HU.PreserveOrExpanded : void 0;
          let o = !1,
            a;
          if (s.findProvider && (s.findWidgetEnabled ?? !0) && s.keyboardNavigationLabelProvider && s.contextViewProvider && (o = !0, a = new Url(s.findProvider, s.keyboardNavigationLabelProvider, s.filter)), this.tree = this.createTree(e, t, n, i, {
            ...s,
            findWidgetEnabled: !o,
            filter: a ?? s.filter
          }), this.root = Sps({
            element: void 0,
            parent: null,
            hasChildren: !0,
            defaultCollapseState: void 0
          }), this.identityProvider && (this.root = {
            ...this.root,
            id: null
          }), this.nodes.set(null, this.root), this.tree.onDidChangeCollapseState(this._onDidChangeCollapseState, this, this.disposables), o) {
            const c = {
              styles: s.findWidgetStyles,
              showNotFoundMessage: s.showNotFoundMessage,
              defaultFindMatchType: s.defaultFindMatchType,
              defaultFindMode: s.defaultFindMode
            };
            this.findController = this.disposables.add(new $rl(this.tree, s.findProvider, a, this.tree.options.contextViewProvider, c)), this.focusNavigationFilter = l => this.findController.shouldFocusWhenNavigating(l), this.onDidChangeFindOpenState = this.findController.onDidChangeOpenState, this.onDidChangeFindMode = this.findController.onDidChangeMode, this.onDidChangeFindMatchType = this.findController.onDidChangeMatchType;
          } else this.onDidChangeFindOpenState = this.tree.onDidChangeFindOpenState, this.onDidChangeFindMode = this.tree.onDidChangeFindMode, this.onDidChangeFindMatchType = this.tree.onDidChangeFindMatchType;
        }
        get onDidScroll() {
          return this.tree.onDidScroll;
        }
        get onDidChangeFocus() {
          return It.map(this.tree.onDidChangeFocus, Prl);
        }
        get onDidChangeSelection() {
          return It.map(this.tree.onDidChangeSelection, Prl);
        }
        get onKeyDown() {
          return this.tree.onKeyDown;
        }
        get onMouseClick() {
          return It.map(this.tree.onMouseClick, iTi);
        }
        get onMouseDblClick() {
          return It.map(this.tree.onMouseDblClick, iTi);
        }
        get onContextMenu() {
          return It.map(this.tree.onContextMenu, hYg);
        }
        get onTap() {
          return It.map(this.tree.onTap, iTi);
        }
        get onPointer() {
          return It.map(this.tree.onPointer, iTi);
        }
        get onDidFocus() {
          return this.tree.onDidFocus;
        }
        get onDidBlur() {
          return this.tree.onDidBlur;
        }
        get onDidChangeModel() {
          return this.tree.onDidChangeModel;
        }
        get onDidChangeCollapseState() {
          return this.tree.onDidChangeCollapseState;
        }
        get onDidUpdateOptions() {
          return this.tree.onDidUpdateOptions;
        }
        get onDidChangeStickyScrollFocused() {
          return this.tree.onDidChangeStickyScrollFocused;
        }
        get findMode() {
          return this.findController ? this.findController.mode : this.tree.findMode;
        }
        set findMode(e) {
          this.findController ? this.findController.mode = e : this.tree.findMode = e;
        }
        get findMatchType() {
          return this.findController ? this.findController.matchType : this.tree.findMatchType;
        }
        set findMatchType(e) {
          this.findController ? this.findController.matchType = e : this.tree.findMatchType = e;
        }
        get expandOnlyOnTwistieClick() {
          if (typeof this.tree.expandOnlyOnTwistieClick == "boolean") return this.tree.expandOnlyOnTwistieClick;
          const e = this.tree.expandOnlyOnTwistieClick;
          return t => e(this.nodes.get(t === this.root.element ? null : t) || null);
        }
        get onDidDispose() {
          return this.tree.onDidDispose;
        }
        createTree(e, t, n, i, r) {
          const s = new Z1i(n),
            o = i.map(c => new Orl(c, this.nodeMapper, this._onDidChangeNodeSlowState.event)),
            a = Lrl(r) || {};
          return new Tee(e, t, s, o, a);
        }
        updateOptions(e = {}) {
          this.findController && (e.defaultFindMode !== void 0 && (this.findController.mode = e.defaultFindMode), e.defaultFindMatchType !== void 0 && (this.findController.matchType = e.defaultFindMatchType)), this.tree.updateOptions(e);
        }
        get options() {
          return this.tree.options;
        }
        getHTMLElement() {
          return this.tree.getHTMLElement();
        }
        get contentHeight() {
          return this.tree.contentHeight;
        }
        get contentWidth() {
          return this.tree.contentWidth;
        }
        get onDidChangeContentHeight() {
          return this.tree.onDidChangeContentHeight;
        }
        get onDidChangeContentWidth() {
          return this.tree.onDidChangeContentWidth;
        }
        get scrollTop() {
          return this.tree.scrollTop;
        }
        set scrollTop(e) {
          this.tree.scrollTop = e;
        }
        get scrollLeft() {
          return this.tree.scrollLeft;
        }
        set scrollLeft(e) {
          this.tree.scrollLeft = e;
        }
        get scrollHeight() {
          return this.tree.scrollHeight;
        }
        get renderHeight() {
          return this.tree.renderHeight;
        }
        get lastVisibleElement() {
          return this.tree.lastVisibleElement.element;
        }
        get ariaLabel() {
          return this.tree.ariaLabel;
        }
        set ariaLabel(e) {
          this.tree.ariaLabel = e;
        }
        domFocus() {
          this.tree.domFocus();
        }
        isDOMFocused() {
          return this.tree.isDOMFocused();
        }
        navigate(e) {
          let t;
          return e && (t = this.getDataNode(e)), new jrl(this.tree.navigate(t));
        }
        layout(e, t) {
          this.tree.layout(e, t);
        }
        style(e) {
          this.tree.style(e);
        }
        getInput() {
          return this.root.element;
        }
        async setInput(e, t) {
          this.refreshPromises.forEach(i => i.cancel()), this.refreshPromises.clear(), this.root.element = e;
          const n = t && {
            viewState: t,
            focus: [],
            selection: []
          };
          await this._updateChildren(e, !0, !1, n), n && (this.tree.setFocus(n.focus), this.tree.setSelection(n.selection)), t && typeof t.scrollTop == "number" && (this.scrollTop = t.scrollTop);
        }
        async updateChildren(e = this.root.element, t = !0, n = !1, i) {
          await this._updateChildren(e, t, n, void 0, i);
        }
        async _updateChildren(e = this.root.element, t = !0, n = !1, i, r) {
          if (typeof this.root.element > "u") throw new WU(this.user, "Tree input not set");
          this.root.refreshPromise && (await this.root.refreshPromise, await It.toPromise(this._onDidRender.event));
          const s = this.getDataNode(e);
          if (await this.refreshAndRenderNode(s, t, i, r), n) try {
            this.tree.rerender(s);
          } catch {}
        }
        resort(e = this.root.element, t = !0) {
          this.tree.resort(this.getDataNode(e), t);
        }
        hasNode(e) {
          return e === this.root.element || this.nodes.has(e);
        }
        rerender(e) {
          if (e === void 0 || e === this.root.element) {
            this.tree.rerender();
            return;
          }
          const t = this.getDataNode(e);
          this.tree.rerender(t);
        }
        updateElementHeight(e, t) {
          const n = this.getDataNode(e);
          this.tree.updateElementHeight(n, t);
        }
        updateWidth(e) {
          const t = this.getDataNode(e);
          this.tree.updateWidth(t);
        }
        getNode(e = this.root.element) {
          const t = this.getDataNode(e),
            n = this.tree.getNode(t === this.root ? null : t);
          return this.nodeMapper.map(n);
        }
        collapse(e, t = !1) {
          const n = this.getDataNode(e);
          return this.tree.collapse(n === this.root ? null : n, t);
        }
        async expand(e, t = !1) {
          if (typeof this.root.element > "u") throw new WU(this.user, "Tree input not set");
          this.root.refreshPromise && (await this.root.refreshPromise, await It.toPromise(this._onDidRender.event));
          const n = this.getDataNode(e);
          if (this.tree.hasElement(n) && !this.tree.isCollapsible(n) || (n.refreshPromise && (await this.root.refreshPromise, await It.toPromise(this._onDidRender.event)), n !== this.root && !n.refreshPromise && !this.tree.isCollapsed(n))) return !1;
          const i = this.tree.expand(n === this.root ? null : n, t);
          return n.refreshPromise && (await this.root.refreshPromise, await It.toPromise(this._onDidRender.event)), i;
        }
        toggleCollapsed(e, t = !1) {
          return this.tree.toggleCollapsed(this.getDataNode(e), t);
        }
        expandAll() {
          this.tree.expandAll();
        }
        async expandTo(e) {
          if (!this.dataSource.getParent) throw new Error("Can't expand to element without getParent method");
          const t = [];
          for (; !this.hasNode(e);) e = this.dataSource.getParent(e), e !== this.root.element && t.push(e);
          for (const n of ba.reverse(t)) await this.expand(n);
          this.tree.expandTo(this.getDataNode(e));
        }
        collapseAll() {
          this.tree.collapseAll();
        }
        isCollapsible(e) {
          return this.tree.isCollapsible(this.getDataNode(e));
        }
        isCollapsed(e) {
          return this.tree.isCollapsed(this.getDataNode(e));
        }
        triggerTypeNavigation() {
          this.tree.triggerTypeNavigation();
        }
        openFind() {
          this.findController ? this.findController.open() : this.tree.openFind();
        }
        closeFind() {
          this.findController ? this.findController.close() : this.tree.closeFind();
        }
        refilter() {
          this.tree.refilter();
        }
        setAnchor(e) {
          this.tree.setAnchor(typeof e > "u" ? void 0 : this.getDataNode(e));
        }
        getAnchor() {
          return this.tree.getAnchor()?.element;
        }
        setSelection(e, t) {
          const n = e.map(i => this.getDataNode(i));
          this.tree.setSelection(n, t);
        }
        getSelection() {
          return this.tree.getSelection().map(t => t.element);
        }
        setFocus(e, t) {
          const n = e.map(i => this.getDataNode(i));
          this.tree.setFocus(n, t);
        }
        focusNext(e = 1, t = !1, n) {
          this.tree.focusNext(e, t, n, this.focusNavigationFilter);
        }
        focusPrevious(e = 1, t = !1, n) {
          this.tree.focusPrevious(e, t, n, this.focusNavigationFilter);
        }
        focusNextPage(e) {
          return this.tree.focusNextPage(e, this.focusNavigationFilter);
        }
        focusPreviousPage(e) {
          return this.tree.focusPreviousPage(e, this.focusNavigationFilter);
        }
        focusLast(e) {
          this.tree.focusLast(e, this.focusNavigationFilter);
        }
        focusFirst(e) {
          this.tree.focusFirst(e, this.focusNavigationFilter);
        }
        getFocus() {
          return this.tree.getFocus().map(t => t.element);
        }
        getStickyScrollFocus() {
          return this.tree.getStickyScrollFocus().map(t => t.element);
        }
        getFocusedPart() {
          return this.tree.getFocusedPart();
        }
        reveal(e, t) {
          this.tree.reveal(this.getDataNode(e), t);
        }
        getRelativeTop(e) {
          return this.tree.getRelativeTop(this.getDataNode(e));
        }
        getParentElement(e) {
          const t = this.tree.getParentElement(this.getDataNode(e));
          return t && t.element;
        }
        getFirstElementChild(e = this.root.element) {
          const t = this.getDataNode(e),
            n = this.tree.getFirstElementChild(t === this.root ? null : t);
          return n && n.element;
        }
        getDataNode(e) {
          const t = this.nodes.get(e === this.root.element ? null : e);
          if (!t) {
            const n = this.identityProvider?.getId(e).toString();
            throw new WU(this.user, `Data tree node not found${n ? `: ${n}` : ""}`);
          }
          return t;
        }
        async refreshAndRenderNode(e, t, n, i) {
          this.disposables.isDisposed || (await this.refreshNode(e, t, n), !this.disposables.isDisposed && this.render(e, n, i));
        }
        async refreshNode(e, t, n) {
          let i;
          if (this.subTreeRefreshPromises.forEach((r, s) => {
            !i && dYg(s, e) && (i = r.then(() => this.refreshNode(e, t, n)));
          }), i) return i;
          if (e !== this.root && this.tree.getNode(e).collapsed) {
            e.hasChildren = !!this.dataSource.hasChildren(e.element), e.stale = !0, this.setChildren(e, [], t, n);
            return;
          }
          return this.doRefreshSubTree(e, t, n);
        }
        async doRefreshSubTree(e, t, n) {
          let i;
          e.refreshPromise = new Promise(r => i = r), this.subTreeRefreshPromises.set(e, e.refreshPromise), e.refreshPromise.finally(() => {
            e.refreshPromise = void 0, this.subTreeRefreshPromises.delete(e);
          });
          try {
            const r = await this.doRefreshNode(e, t, n);
            e.stale = !1, await Lm.settled(r.map(s => this.doRefreshSubTree(s, t, n)));
          } finally {
            i();
          }
        }
        async doRefreshNode(e, t, n) {
          e.hasChildren = !!this.dataSource.hasChildren(e.element);
          let i;
          if (!e.hasChildren) i = Promise.resolve(ba.empty());else {
            const r = this.doGetChildren(e);
            if (Zes(r)) i = Promise.resolve(r);else {
              const s = $l(800);
              s.then(() => {
                e.slow = !0, this._onDidChangeNodeSlowState.fire(e);
              }, o => null), i = r.finally(() => s.cancel());
            }
          }
          try {
            const r = await i;
            return this.setChildren(e, r, t, n);
          } catch (r) {
            if (e !== this.root && this.tree.hasElement(e) && this.tree.collapse(e), Ia(r)) return [];
            throw r;
          } finally {
            e.slow && (e.slow = !1, this._onDidChangeNodeSlowState.fire(e));
          }
        }
        doGetChildren(e) {
          let t = this.refreshPromises.get(e);
          if (t) return t;
          const n = this.dataSource.getChildren(e.element);
          return Zes(n) ? this.processChildren(n) : (t = Vb(async () => this.processChildren(await n)), this.refreshPromises.set(e, t), t.finally(() => {
            this.refreshPromises.delete(e);
          }));
        }
        _onDidChangeCollapseState({
          node: e,
          deep: t
        }) {
          e.element !== null && !e.collapsed && e.element.stale && (t ? this.collapse(e.element.element) : this.refreshAndRenderNode(e.element, !1).catch(Vr));
        }
        setChildren(e, t, n, i) {
          const r = [...t];
          if (e.children.length === 0 && r.length === 0) return [];
          const s = new Map(),
            o = new Map();
          for (const l of e.children) s.set(l.element, l), this.identityProvider && o.set(l.id, {
            node: l,
            collapsed: this.tree.hasElement(l) && this.tree.isCollapsed(l)
          });
          const a = [],
            c = r.map(l => {
              const u = !!this.dataSource.hasChildren(l);
              if (!this.identityProvider) {
                const f = Sps({
                  element: l,
                  parent: e,
                  hasChildren: u,
                  defaultCollapseState: this.getDefaultCollapseState(l)
                });
                return u && f.defaultCollapseState === HU.PreserveOrExpanded && a.push(f), f;
              }
              const h = this.identityProvider.getId(l).toString(),
                p = o.get(h);
              if (p) {
                const f = p.node;
                return s.delete(f.element), this.nodes.delete(f.element), this.nodes.set(l, f), f.element = l, f.hasChildren = u, n ? p.collapsed ? (f.children.forEach(v => Cps(v, b => this.nodes.delete(b.element))), f.children.splice(0, f.children.length), f.stale = !0) : a.push(f) : u && !p.collapsed && a.push(f), f;
              }
              const g = Sps({
                element: l,
                parent: e,
                id: h,
                hasChildren: u,
                defaultCollapseState: this.getDefaultCollapseState(l)
              });
              return i && i.viewState.focus && i.viewState.focus.indexOf(h) > -1 && i.focus.push(g), i && i.viewState.selection && i.viewState.selection.indexOf(h) > -1 && i.selection.push(g), (i && i.viewState.expanded && i.viewState.expanded.indexOf(h) > -1 || u && g.defaultCollapseState === HU.PreserveOrExpanded) && a.push(g), g;
            });
          for (const l of s.values()) Cps(l, u => this.nodes.delete(u.element));
          for (const l of c) this.nodes.set(l.element, l);
          return Xbi(e.children, 0, e.children.length, c), e !== this.root && this.autoExpandSingleChildren && c.length === 1 && a.length === 0 && (c[0].forceExpanded = !0, a.push(c[0])), a;
        }
        render(e, t, n) {
          const i = e.children.map(s => this.asTreeElement(s, t)),
            r = n && {
              ...n,
              diffIdentityProvider: n.diffIdentityProvider && {
                getId(s) {
                  return n.diffIdentityProvider.getId(s.element);
                }
              }
            };
          this.tree.setChildren(e === this.root ? null : e, i, r), e !== this.root && this.tree.setCollapsible(e, e.hasChildren), this._onDidRender.fire();
        }
        asTreeElement(e, t) {
          if (e.stale) return {
            element: e,
            collapsible: e.hasChildren,
            collapsed: !0
          };
          let n;
          return t && t.viewState.expanded && e.id && t.viewState.expanded.indexOf(e.id) > -1 ? n = !1 : e.forceExpanded ? (n = !1, e.forceExpanded = !1) : n = e.defaultCollapseState, {
            element: e,
            children: e.hasChildren ? ba.map(e.children, i => this.asTreeElement(i, t)) : [],
            collapsible: e.hasChildren,
            collapsed: n
          };
        }
        processChildren(e) {
          return this.sorter && (e = [...e].sort(this.sorter.compare.bind(this.sorter))), e;
        }
        getViewState() {
          if (!this.identityProvider) throw new WU(this.user, "Can't get tree view state without an identity provider");
          const e = o => this.identityProvider.getId(o).toString(),
            t = this.getFocus().map(e),
            n = this.getSelection().map(e),
            i = [],
            r = this.tree.getNode(),
            s = [r];
          for (; s.length > 0;) {
            const o = s.pop();
            o !== r && o.collapsible && !o.collapsed && i.push(e(o.element.element)), Ybi(s, s.length, o.children);
          }
          return {
            focus: t,
            selection: n,
            expanded: i,
            scrollTop: this.scrollTop
          };
        }
        dispose() {
          this.disposables.dispose(), this.tree.dispose();
        }
      }, Hrl = class WYm {
        constructor(t) {
          this.node = t;
        }
        get element() {
          return {
            elements: this.node.element.elements.map(t => t.element),
            incompressible: this.node.element.incompressible
          };
        }
        get children() {
          return this.node.children.map(t => new WYm(t));
        }
        get depth() {
          return this.node.depth;
        }
        get visibleChildrenCount() {
          return this.node.visibleChildrenCount;
        }
        get visibleChildIndex() {
          return this.node.visibleChildIndex;
        }
        get collapsible() {
          return this.node.collapsible;
        }
        get collapsed() {
          return this.node.collapsed;
        }
        get visible() {
          return this.node.visible;
        }
        get filterData() {
          return this.node.filterData;
        }
      }, Wrl = class {
        constructor(e, t, n, i) {
          this.renderer = e, this.nodeMapper = t, this.compressibleNodeMapperProvider = n, this.onDidChangeTwistieState = i, this.renderedNodes = new Map(), this.templateId = e.templateId;
        }
        renderTemplate(e) {
          return {
            templateData: this.renderer.renderTemplate(e)
          };
        }
        renderElement(e, t, n, i) {
          this.renderer.renderElement(this.nodeMapper.map(e), t, n.templateData, i);
        }
        renderCompressedElements(e, t, n, i) {
          this.renderer.renderCompressedElements(this.compressibleNodeMapperProvider().map(e), t, n.templateData, i);
        }
        renderTwistie(e, t) {
          return e.slow ? (t.classList.add(...Ft.asClassNameArray(Oe.treeItemLoading)), !0) : (t.classList.remove(...Ft.asClassNameArray(Oe.treeItemLoading)), !1);
        }
        disposeElement(e, t, n, i) {
          this.renderer.disposeElement?.(this.nodeMapper.map(e), t, n.templateData, i);
        }
        disposeCompressedElements(e, t, n, i) {
          this.renderer.disposeCompressedElements?.(this.compressibleNodeMapperProvider().map(e), t, n.templateData, i);
        }
        disposeTemplate(e) {
          this.renderer.disposeTemplate(e.templateData);
        }
        dispose() {
          this.renderedNodes.clear();
        }
      }, Grl = class extends jU {
        constructor(e, t, n, i, r, s, o = {}) {
          super(e, t, n, r, s, o), this.compressionDelegate = i, this.compressibleNodeMapper = new K1i(a => new Hrl(a)), this.filter = o.filter;
        }
        getCompressedTreeNode(e) {
          const t = this.getDataNode(e);
          return this.tree.getCompressedTreeNode(t).element;
        }
        createTree(e, t, n, i, r) {
          const s = new Z1i(n),
            o = i.map(c => new Wrl(c, this.nodeMapper, () => this.compressibleNodeMapper, this._onDidChangeNodeSlowState.event)),
            a = pYg(r) || {};
          return new bps(e, t, s, o, a);
        }
        asTreeElement(e, t) {
          return {
            incompressible: this.compressionDelegate.isIncompressible(e.element),
            ...super.asTreeElement(e, t)
          };
        }
        getViewState() {
          if (!this.identityProvider) throw new WU(this.user, "Can't get tree view state without an identity provider");
          const e = o => this.identityProvider.getId(o).toString(),
            t = this.getFocus().map(e),
            n = this.getSelection().map(e),
            i = [],
            r = this.tree.getCompressedTreeNode(),
            s = [r];
          for (; s.length > 0;) {
            const o = s.pop();
            if (o !== r && o.collapsible && !o.collapsed) for (const a of o.element.elements) i.push(e(a.element));
            s.push(...o.children);
          }
          return {
            focus: t,
            selection: n,
            expanded: i,
            scrollTop: this.scrollTop
          };
        }
        render(e, t, n) {
          if (!this.identityProvider) return super.render(e, t);
          const i = p => this.identityProvider.getId(p).toString(),
            r = p => {
              const g = new Set();
              for (const f of p) {
                const v = this.tree.getCompressedTreeNode(f === this.root ? null : f);
                if (v.element) for (const b of v.element.elements) g.add(i(b.element));
              }
              return g;
            },
            s = r(this.tree.getSelection()),
            o = r(this.tree.getFocus());
          super.render(e, t, n);
          const a = this.getSelection();
          let c = !1;
          const l = this.getFocus();
          let u = !1;
          const h = p => {
            const g = p.element;
            if (g) for (let f = 0; f < g.elements.length; f++) {
              const v = i(g.elements[f].element),
                b = g.elements[g.elements.length - 1].element;
              s.has(v) && a.indexOf(b) === -1 && (a.push(b), c = !0), o.has(v) && l.indexOf(b) === -1 && (l.push(b), u = !0);
            }
            p.children.forEach(h);
          };
          h(this.tree.getCompressedTreeNode(e === this.root ? null : e)), c && this.setSelection(a), u && this.setFocus(l);
        }
        processChildren(e) {
          return this.filter && (e = ba.filter(e, t => {
            const n = this.filter.filter(t, 1),
              i = mYg(n);
            if (i === 2) throw new Error("Recursive tree visibility not supported in async data compressed trees");
            return i === 1;
          })), super.processChildren(e);
        }
        navigate(e) {
          return super.navigate(e);
        }
      }, jrl = class {
        constructor(e) {
          this.navigator = e;
        }
        current() {
          const e = this.navigator.current();
          return e === null ? null : e.element;
        }
        previous() {
          return this.navigator.previous(), this.current();
        }
        first() {
          return this.navigator.first(), this.current();
        }
        last() {
          return this.navigator.last(), this.current();
        }
        next() {
          return this.navigator.next(), this.current();
        }
      };
    }
  }),
  Uue,
  Vrl = W({
    "dataTree.js"() {
      "use strict";

      I(), Bue(), eTi(), GU(), Ag(), Uue = class extends fvt {
        constructor(e, t, n, i, r, s = {}) {
          super(e, t, n, i, s), this.user = e, this.dataSource = r, this.nodesByIdentity = new Map(), this.identityProvider = s.identityProvider;
        }
        getInput() {
          return this.input;
        }
        setInput(e, t) {
          if (t && !this.identityProvider) throw new WU(this.user, "Can't restore tree view state without an identity provider");
          if (this.input = e, !e) {
            this.nodesByIdentity.clear(), this.model.setChildren(null, ba.empty());
            return;
          }
          if (!t) {
            this._refresh(e);
            return;
          }
          const n = [],
            i = [],
            r = o => {
              const a = this.identityProvider.getId(o).toString();
              return !t.expanded[a];
            },
            s = o => {
              const a = this.identityProvider.getId(o.element).toString();
              t.focus.has(a) && n.push(o.element), t.selection.has(a) && i.push(o.element);
            };
          this._refresh(e, r, s), this.setFocus(n), this.setSelection(i), t && typeof t.scrollTop == "number" && (this.scrollTop = t.scrollTop);
        }
        updateChildren(e = this.input) {
          if (typeof this.input > "u") throw new WU(this.user, "Tree input not set");
          let t;
          this.identityProvider && (t = n => {
            const i = this.identityProvider.getId(n).toString(),
              r = this.nodesByIdentity.get(i);
            if (r) return r.collapsed;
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
        _refresh(e, t, n) {
          let i;
          if (this.identityProvider) {
            const r = new Set(),
              s = n;
            n = o => {
              const a = this.identityProvider.getId(o.element).toString();
              r.add(a), this.nodesByIdentity.set(a, o), s?.(o);
            }, i = o => {
              const a = this.identityProvider.getId(o.element).toString();
              r.has(a) || this.nodesByIdentity.delete(a);
            };
          }
          this.model.setChildren(e === this.input ? null : e, this.iterate(e, t).elements, {
            onDidCreateNode: n,
            onDidDeleteNode: i
          });
        }
        iterate(e, t) {
          const n = [...this.dataSource.getChildren(e)];
          return {
            elements: ba.map(n, r => {
              const {
                  elements: s,
                  size: o
                } = this.iterate(r, t),
                a = this.dataSource.hasChildren ? this.dataSource.hasChildren(r) : void 0,
                c = o === 0 ? void 0 : t && t(r);
              return {
                element: r,
                children: s,
                collapsible: a,
                collapsed: c
              };
            }),
            size: n.length
          };
        }
        createModel(e, t) {
          return new bkn(e, t);
        }
      };
    }
  }),
  Eps,
  Ips,
  xve,
  HV,
  Ave,
  xps,
  qrl,
  wg,
  sy,
  zrl,
  QP,
  VU,
  sf = W({
    "contextkeys.js"() {
      "use strict";

      I(), qn(), ut(), dn(), Eps = new Mt("isMac", Di, k(1829, null)), Ips = new Mt("isLinux", ff, k(1830, null)), xve = new Mt("isWindows", Ho, k(1831, null)), HV = new Mt("isWeb", Fl, k(1832, null)), Ave = new Mt("isMacNative", Di && !Fl, k(1833, null)), xps = new Mt("isIOS", tN, k(1834, null)), qrl = new Mt("isMobile", Sts, k(1835, null)), wg = new Mt("isDevelopment", !1, !0), sy = new Mt("isDevUser", !1, k(1836, null)), zrl = new Mt("productQualityType", "", k(1837, null)), QP = "inputFocus", VU = new Mt(QP, !1, k(1838, null));
    }
  });
function rTi(e, t) {
  const n = e.createScoped(t.getHTMLElement());
  return Skn.bindTo(n), n;
}