var pmh,
  mmh,
  fmh,
  gmh,
  vmh,
  _mh,
  Mz,
  bmh,
  ymh,
  Smh,
  kmh,
  Cna = L({
    "asyncDataTree.js"() {
      "use strict";

      E(), n2r(), tyn(), OPr(), bna(), DHe(), Xn(), vs(), na(), bi(), qt(), PT(), Ve(), Eo(), fo(), hF(), ho(), Lt(), pmh = class huy {
        constructor(e) {
          this.node = e;
        }
        get element() {
          return this.node.element.element;
        }
        get children() {
          return this.node.children.map(e => new huy(e));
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
      }, mmh = class {
        constructor(t, e, n) {
          this.renderer = t, this.nodeMapper = e, this.onDidChangeTwistieState = n, this.renderedNodes = new Map(), this.templateId = t.templateId;
        }
        renderTemplate(t) {
          return {
            templateData: this.renderer.renderTemplate(t)
          };
        }
        renderElement(t, e, n, i) {
          this.renderer.renderElement(this.nodeMapper.map(t), e, n.templateData, i);
        }
        renderTwistie(t, e) {
          return t.slow ? (e.classList.add(...ni.asClassNameArray(yt.treeItemLoading)), !0) : (e.classList.remove(...ni.asClassNameArray(yt.treeItemLoading)), !1);
        }
        disposeElement(t, e, n, i) {
          this.renderer.disposeElement?.(this.nodeMapper.map(t), e, n.templateData, i);
        }
        disposeTemplate(t) {
          this.renderer.disposeTemplate(t.templateData);
        }
        dispose() {
          this.renderedNodes.clear();
        }
      }, fmh = class extends H1t {
        constructor(t) {
          super(t.elements.map(e => e.element)), this.data = t;
        }
        set context(t) {
          this.data.context = t;
        }
        get context() {
          return this.data.context;
        }
      }, gmh = class {
        constructor(t) {
          this.dnd = t;
        }
        getDragURI(t) {
          return this.dnd.getDragURI(t.element);
        }
        getDragLabel(t, e) {
          if (this.dnd.getDragLabel) return this.dnd.getDragLabel(t.map(n => n.element), e);
        }
        onDragStart(t, e) {
          this.dnd.onDragStart?.(kna(t), e);
        }
        onDragOver(t, e, n, i, r, s = !0) {
          return this.dnd.onDragOver(kna(t), e && e.element, n, i, r);
        }
        drop(t, e, n, i, r) {
          this.dnd.drop(kna(t), e && e.element, n, i, r);
        }
        onDragEnd(t) {
          this.dnd.onDragEnd?.(t);
        }
        dispose() {
          this.dnd.dispose();
        }
      }, vmh = class extends hna {
        constructor(t, e, n) {
          super(e, n), this.findProvider = t, this.isFindSessionActive = !1;
        }
        filter(t, e) {
          const n = super.filter(t, e);
          if (!this.isFindSessionActive || this.findMode === L6e.Highlight || !this.findProvider.isVisible) return n;
          const i = fui(n) ? n.visibility : n;
          return H8t(i) === 0 ? 0 : this.findProvider.isVisible(t) ? n : 0;
        }
      }, _mh = class extends pna {
        constructor(t, e, n, i, r) {
          super(t, n, i, r), this.findProvider = e, this.filter = n, this.activeSession = !1, this.asyncWorkInProgress = !1, this.taskQueue = new lW(250), this.disposables.add(On(async () => {
            this.activeSession && (await this.findProvider.endSession?.());
          }));
        }
        applyPattern(t) {
          this.renderMessage(!1), this.activeTokenSource?.cancel(), this.activeTokenSource = new Al(), this.taskQueue.trigger(() => this.applyPatternAsync());
        }
        async applyPatternAsync() {
          const t = this.activeTokenSource?.token;
          if (!t || t.isCancellationRequested) return;
          const e = this.pattern;
          if (e === "") {
            this.activeSession && (this.asyncWorkInProgress = !0, await this.deactivateFindSession(), this.asyncWorkInProgress = !1, t.isCancellationRequested || (this.filter.reset(), super.applyPattern("")));
            return;
          }
          this.activeSession || this.activateFindSession(), this.asyncWorkInProgress = !0, this.activeFindMetadata = void 0;
          const n = await this.findProvider.find(e, {
            matchType: this.matchType,
            findMode: this.mode
          }, t);
          t.isCancellationRequested || n === void 0 || (this.asyncWorkInProgress = !1, this.activeFindMetadata = n, this.filter.reset(), super.applyPattern(e), n.warningMessage && this.renderMessage(!0, n.warningMessage));
        }
        activateFindSession() {
          this.activeSession = !0, this.filter.isFindSessionActive = !0, this.findProvider.startSession?.();
        }
        async deactivateFindSession() {
          this.activeSession = !1, this.filter.isFindSessionActive = !1, await this.findProvider.endSession?.();
        }
        render() {
          if (this.asyncWorkInProgress || !this.activeFindMetadata) return;
          const t = this.activeFindMetadata.matchCount === 0 && this.pattern.length > 0;
          this.renderMessage(t), this.pattern.length && this.alertResults(this.activeFindMetadata.matchCount);
        }
        onDidToggleChange(t) {
          this.toggles.set(t.id, t.isChecked), this.filter.findMode = this.mode, this.filter.findMatchType = this.matchType, this.placeholder = this.mode === L6e.Filter ? D(41, null) : D(42, null), this.applyPattern(this.pattern);
        }
        shouldAllowFocus(t) {
          return this.shouldFocusWhenNavigating(t);
        }
        shouldFocusWhenNavigating(t) {
          if (!this.activeSession || !this.activeFindMetadata) return !0;
          const e = t.element?.element;
          return e && this.activeFindMetadata.isMatch(e) ? !0 : !ene.isDefault(t.filterData);
        }
      }, Mz = class {
        constructor(t, e, n, i, r, s = {}) {
          this.user = t, this.dataSource = r, this.nodes = new Map(), this.subTreeRefreshPromises = new Map(), this.refreshPromises = new Map(), this._onDidRender = new Ze(), this._onDidChangeNodeSlowState = new Ze(), this.nodeMapper = new LPr(l => new pmh(l)), this.disposables = new Pt(), this.identityProvider = s.identityProvider, this.autoExpandSingleChildren = typeof s.autoExpandSingleChildren > "u" ? !1 : s.autoExpandSingleChildren, this.sorter = s.sorter, this.getDefaultCollapseState = l => s.collapseByDefault ? s.collapseByDefault(l) ? Xve.PreserveOrCollapsed : Xve.PreserveOrExpanded : void 0;
          let o = !1,
            a;
          if (s.findProvider && (s.findWidgetEnabled ?? !0) && s.keyboardNavigationLabelProvider && s.contextViewProvider && (o = !0, a = new vmh(s.findProvider, s.keyboardNavigationLabelProvider, s.filter)), this.tree = this.createTree(t, e, n, i, {
            ...s,
            findWidgetEnabled: !o,
            filter: a ?? s.filter
          }), this.root = yna({
            element: void 0,
            parent: null,
            hasChildren: !0,
            defaultCollapseState: void 0
          }), this.identityProvider && (this.root = {
            ...this.root,
            id: null
          }), this.nodes.set(null, this.root), this.tree.onDidChangeCollapseState(this._onDidChangeCollapseState, this, this.disposables), o) {
            const l = {
              styles: s.findWidgetStyles,
              showNotFoundMessage: s.showNotFoundMessage,
              defaultFindMatchType: s.defaultFindMatchType,
              defaultFindMode: s.defaultFindMode
            };
            this.findController = this.disposables.add(new _mh(this.tree, s.findProvider, a, this.tree.options.contextViewProvider, l)), this.focusNavigationFilter = c => this.findController.shouldFocusWhenNavigating(c), this.onDidChangeFindOpenState = this.findController.onDidChangeOpenState, this.onDidChangeFindMode = this.findController.onDidChangeMode, this.onDidChangeFindMatchType = this.findController.onDidChangeMatchType;
          } else this.onDidChangeFindOpenState = this.tree.onDidChangeFindOpenState, this.onDidChangeFindMode = this.tree.onDidChangeFindMode, this.onDidChangeFindMatchType = this.tree.onDidChangeFindMatchType;
        }
        get onDidScroll() {
          return this.tree.onDidScroll;
        }
        get onDidChangeFocus() {
          return sn.map(this.tree.onDidChangeFocus, dmh);
        }
        get onDidChangeSelection() {
          return sn.map(this.tree.onDidChangeSelection, dmh);
        }
        get onKeyDown() {
          return this.tree.onKeyDown;
        }
        get onMouseClick() {
          return sn.map(this.tree.onMouseClick, WPr);
        }
        get onMouseDblClick() {
          return sn.map(this.tree.onMouseDblClick, WPr);
        }
        get onContextMenu() {
          return sn.map(this.tree.onContextMenu, ab1);
        }
        get onTap() {
          return sn.map(this.tree.onTap, WPr);
        }
        get onPointer() {
          return sn.map(this.tree.onPointer, WPr);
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
        set findMode(t) {
          this.findController ? this.findController.mode = t : this.tree.findMode = t;
        }
        get findMatchType() {
          return this.findController ? this.findController.matchType : this.tree.findMatchType;
        }
        set findMatchType(t) {
          this.findController ? this.findController.matchType = t : this.tree.findMatchType = t;
        }
        get expandOnlyOnTwistieClick() {
          if (typeof this.tree.expandOnlyOnTwistieClick == "boolean") return this.tree.expandOnlyOnTwistieClick;
          const t = this.tree.expandOnlyOnTwistieClick;
          return e => t(this.nodes.get(e === this.root.element ? null : e) || null);
        }
        get onDidDispose() {
          return this.tree.onDidDispose;
        }
        createTree(t, e, n, i, r) {
          const s = new BPr(n),
            o = i.map(l => new mmh(l, this.nodeMapper, this._onDidChangeNodeSlowState.event)),
            a = hmh(r) || {};
          return new ghe(t, e, s, o, a);
        }
        updateOptions(t = {}) {
          this.findController && (t.defaultFindMode !== void 0 && (this.findController.mode = t.defaultFindMode), t.defaultFindMatchType !== void 0 && (this.findController.matchType = t.defaultFindMatchType)), this.tree.updateOptions(t);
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
        set scrollTop(t) {
          this.tree.scrollTop = t;
        }
        get scrollLeft() {
          return this.tree.scrollLeft;
        }
        set scrollLeft(t) {
          this.tree.scrollLeft = t;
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
        set ariaLabel(t) {
          this.tree.ariaLabel = t;
        }
        domFocus() {
          this.tree.domFocus();
        }
        isDOMFocused() {
          return this.tree.isDOMFocused();
        }
        navigate(t) {
          let e;
          return t && (e = this.getDataNode(t)), new kmh(this.tree.navigate(e));
        }
        layout(t, e) {
          this.tree.layout(t, e);
        }
        style(t) {
          this.tree.style(t);
        }
        getInput() {
          return this.root.element;
        }
        async setInput(t, e) {
          this.refreshPromises.forEach(i => i.cancel()), this.refreshPromises.clear(), this.root.element = t;
          const n = e && {
            viewState: e,
            focus: [],
            selection: []
          };
          await this._updateChildren(t, !0, !1, n), n && (this.tree.setFocus(n.focus), this.tree.setSelection(n.selection)), e && typeof e.scrollTop == "number" && (this.scrollTop = e.scrollTop);
        }
        async updateChildren(t = this.root.element, e = !0, n = !1, i) {
          await this._updateChildren(t, e, n, void 0, i);
        }
        async _updateChildren(t = this.root.element, e = !0, n = !1, i, r) {
          if (typeof this.root.element > "u") throw new Pz(this.user, "Tree input not set");
          this.root.refreshPromise && (await this.root.refreshPromise, await sn.toPromise(this._onDidRender.event));
          const s = this.getDataNode(t);
          if (await this.refreshAndRenderNode(s, e, i, r), n) try {
            this.tree.rerender(s);
          } catch {}
        }
        resort(t = this.root.element, e = !0) {
          this.tree.resort(this.getDataNode(t), e);
        }
        hasNode(t) {
          return t === this.root.element || this.nodes.has(t);
        }
        rerender(t) {
          if (t === void 0 || t === this.root.element) {
            this.tree.rerender();
            return;
          }
          const e = this.getDataNode(t);
          this.tree.rerender(e);
        }
        updateElementHeight(t, e) {
          const n = this.getDataNode(t);
          this.tree.updateElementHeight(n, e);
        }
        updateWidth(t) {
          const e = this.getDataNode(t);
          this.tree.updateWidth(e);
        }
        getNode(t = this.root.element) {
          const e = this.getDataNode(t),
            n = this.tree.getNode(e === this.root ? null : e);
          return this.nodeMapper.map(n);
        }
        collapse(t, e = !1) {
          const n = this.getDataNode(t);
          return this.tree.collapse(n === this.root ? null : n, e);
        }
        async expand(t, e = !1) {
          if (typeof this.root.element > "u") throw new Pz(this.user, "Tree input not set");
          this.root.refreshPromise && (await this.root.refreshPromise, await sn.toPromise(this._onDidRender.event));
          const n = this.getDataNode(t);
          if (this.tree.hasElement(n) && !this.tree.isCollapsible(n) || (n.refreshPromise && (await this.root.refreshPromise, await sn.toPromise(this._onDidRender.event)), n !== this.root && !n.refreshPromise && !this.tree.isCollapsed(n))) return !1;
          const i = this.tree.expand(n === this.root ? null : n, e);
          return n.refreshPromise && (await this.root.refreshPromise, await sn.toPromise(this._onDidRender.event)), i;
        }
        toggleCollapsed(t, e = !1) {
          return this.tree.toggleCollapsed(this.getDataNode(t), e);
        }
        expandAll() {
          this.tree.expandAll();
        }
        async expandTo(t) {
          if (!this.dataSource.getParent) throw new Error("Can't expand to element without getParent method");
          const e = [];
          for (; !this.hasNode(t);) t = this.dataSource.getParent(t), t !== this.root.element && e.push(t);
          for (const n of ip.reverse(e)) await this.expand(n);
          this.tree.expandTo(this.getDataNode(t));
        }
        collapseAll() {
          this.tree.collapseAll();
        }
        isCollapsible(t) {
          return this.tree.isCollapsible(this.getDataNode(t));
        }
        isCollapsed(t) {
          return this.tree.isCollapsed(this.getDataNode(t));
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
        setAnchor(t) {
          this.tree.setAnchor(typeof t > "u" ? void 0 : this.getDataNode(t));
        }
        getAnchor() {
          return this.tree.getAnchor()?.element;
        }
        setSelection(t, e) {
          const n = t.map(i => this.getDataNode(i));
          this.tree.setSelection(n, e);
        }
        getSelection() {
          return this.tree.getSelection().map(e => e.element);
        }
        setFocus(t, e) {
          const n = t.map(i => this.getDataNode(i));
          this.tree.setFocus(n, e);
        }
        focusNext(t = 1, e = !1, n) {
          this.tree.focusNext(t, e, n, this.focusNavigationFilter);
        }
        focusPrevious(t = 1, e = !1, n) {
          this.tree.focusPrevious(t, e, n, this.focusNavigationFilter);
        }
        focusNextPage(t) {
          return this.tree.focusNextPage(t, this.focusNavigationFilter);
        }
        focusPreviousPage(t) {
          return this.tree.focusPreviousPage(t, this.focusNavigationFilter);
        }
        focusLast(t) {
          this.tree.focusLast(t, this.focusNavigationFilter);
        }
        focusFirst(t) {
          this.tree.focusFirst(t, this.focusNavigationFilter);
        }
        getFocus() {
          return this.tree.getFocus().map(e => e.element);
        }
        getStickyScrollFocus() {
          return this.tree.getStickyScrollFocus().map(e => e.element);
        }
        getFocusedPart() {
          return this.tree.getFocusedPart();
        }
        reveal(t, e) {
          this.tree.reveal(this.getDataNode(t), e);
        }
        getRelativeTop(t) {
          return this.tree.getRelativeTop(this.getDataNode(t));
        }
        getParentElement(t) {
          const e = this.tree.getParentElement(this.getDataNode(t));
          return e && e.element;
        }
        getFirstElementChild(t = this.root.element) {
          const e = this.getDataNode(t),
            n = this.tree.getFirstElementChild(e === this.root ? null : e);
          return n && n.element;
        }
        getDataNode(t) {
          const e = this.nodes.get(t === this.root.element ? null : t);
          if (!e) {
            const n = this.identityProvider?.getId(t).toString();
            throw new Pz(this.user, `Data tree node not found${n ? `: ${n}` : ""}`);
          }
          return e;
        }
        async refreshAndRenderNode(t, e, n, i) {
          this.disposables.isDisposed || (await this.refreshNode(t, e, n), !this.disposables.isDisposed && this.render(t, n, i));
        }
        async refreshNode(t, e, n) {
          let i;
          if (this.subTreeRefreshPromises.forEach((r, s) => {
            !i && ob1(s, t) && (i = r.then(() => this.refreshNode(t, e, n)));
          }), i) return i;
          if (t !== this.root && this.tree.getNode(t).collapsed) {
            t.hasChildren = !!this.dataSource.hasChildren(t.element), t.stale = !0, this.setChildren(t, [], e, n);
            return;
          }
          return this.doRefreshSubTree(t, e, n);
        }
        async doRefreshSubTree(t, e, n) {
          let i;
          t.refreshPromise = new Promise(r => i = r), this.subTreeRefreshPromises.set(t, t.refreshPromise), t.refreshPromise.finally(() => {
            t.refreshPromise = void 0, this.subTreeRefreshPromises.delete(t);
          });
          try {
            const r = await this.doRefreshNode(t, e, n);
            t.stale = !1, await x_.settled(r.map(s => this.doRefreshSubTree(s, e, n)));
          } finally {
            i();
          }
        }
        async doRefreshNode(t, e, n) {
          t.hasChildren = !!this.dataSource.hasChildren(t.element);
          let i;
          if (!t.hasChildren) i = Promise.resolve(ip.empty());else {
            const r = this.doGetChildren(t);
            if (qPo(r)) i = Promise.resolve(r);else {
              const s = pd(800);
              s.then(() => {
                t.slow = !0, this._onDidChangeNodeSlowState.fire(t);
              }, o => null), i = r.finally(() => s.cancel());
            }
          }
          try {
            const r = await i;
            return this.setChildren(t, r, e, n);
          } catch (r) {
            if (t !== this.root && this.tree.hasElement(t) && this.tree.collapse(t), Ra(r)) return [];
            throw r;
          } finally {
            t.slow && (t.slow = !1, this._onDidChangeNodeSlowState.fire(t));
          }
        }
        doGetChildren(t) {
          let e = this.refreshPromises.get(t);
          if (e) return e;
          const n = this.dataSource.getChildren(t.element);
          return qPo(n) ? this.processChildren(n) : (e = XE(async () => this.processChildren(await n)), this.refreshPromises.set(t, e), e.finally(() => {
            this.refreshPromises.delete(t);
          }));
        }
        _onDidChangeCollapseState({
          node: t,
          deep: e
        }) {
          t.element !== null && !t.collapsed && t.element.stale && (e ? this.collapse(t.element.element) : this.refreshAndRenderNode(t.element, !1).catch(Sr));
        }
        setChildren(t, e, n, i) {
          const r = [...e];
          if (t.children.length === 0 && r.length === 0) return [];
          const s = new Map(),
            o = new Map();
          for (const c of t.children) s.set(c.element, c), this.identityProvider && o.set(c.id, {
            node: c,
            collapsed: this.tree.hasElement(c) && this.tree.isCollapsed(c)
          });
          const a = [],
            l = r.map(c => {
              const u = !!this.dataSource.hasChildren(c);
              if (!this.identityProvider) {
                const f = yna({
                  element: c,
                  parent: t,
                  hasChildren: u,
                  defaultCollapseState: this.getDefaultCollapseState(c)
                });
                return u && f.defaultCollapseState === Xve.PreserveOrExpanded && a.push(f), f;
              }
              const d = this.identityProvider.getId(c).toString(),
                h = o.get(d);
              if (h) {
                const f = h.node;
                return s.delete(f.element), this.nodes.delete(f.element), this.nodes.set(c, f), f.element = c, f.hasChildren = u, n ? h.collapsed ? (f.children.forEach(g => wna(g, _ => this.nodes.delete(_.element))), f.children.splice(0, f.children.length), f.stale = !0) : a.push(f) : u && !h.collapsed && a.push(f), f;
              }
              const p = yna({
                element: c,
                parent: t,
                id: d,
                hasChildren: u,
                defaultCollapseState: this.getDefaultCollapseState(c)
              });
              return i && i.viewState.focus && i.viewState.focus.indexOf(d) > -1 && i.focus.push(p), i && i.viewState.selection && i.viewState.selection.indexOf(d) > -1 && i.selection.push(p), (i && i.viewState.expanded && i.viewState.expanded.indexOf(d) > -1 || u && p.defaultCollapseState === Xve.PreserveOrExpanded) && a.push(p), p;
            });
          for (const c of s.values()) wna(c, u => this.nodes.delete(u.element));
          for (const c of l) this.nodes.set(c.element, c);
          return Nbr(t.children, 0, t.children.length, l), t !== this.root && this.autoExpandSingleChildren && l.length === 1 && a.length === 0 && (l[0].forceExpanded = !0, a.push(l[0])), a;
        }
        render(t, e, n) {
          const i = t.children.map(s => this.asTreeElement(s, e)),
            r = n && {
              ...n,
              diffIdentityProvider: n.diffIdentityProvider && {
                getId(s) {
                  return n.diffIdentityProvider.getId(s.element);
                }
              }
            };
          this.tree.setChildren(t === this.root ? null : t, i, r), t !== this.root && this.tree.setCollapsible(t, t.hasChildren), this._onDidRender.fire();
        }
        asTreeElement(t, e) {
          if (t.stale) return {
            element: t,
            collapsible: t.hasChildren,
            collapsed: !0
          };
          let n;
          return e && e.viewState.expanded && t.id && e.viewState.expanded.indexOf(t.id) > -1 ? n = !1 : t.forceExpanded ? (n = !1, t.forceExpanded = !1) : n = t.defaultCollapseState, {
            element: t,
            children: t.hasChildren ? ip.map(t.children, i => this.asTreeElement(i, e)) : [],
            collapsible: t.hasChildren,
            collapsed: n
          };
        }
        processChildren(t) {
          return this.sorter && (t = [...t].sort(this.sorter.compare.bind(this.sorter))), t;
        }
        getViewState() {
          if (!this.identityProvider) throw new Pz(this.user, "Can't get tree view state without an identity provider");
          const t = o => this.identityProvider.getId(o).toString(),
            e = this.getFocus().map(t),
            n = this.getSelection().map(t),
            i = [],
            r = this.tree.getNode(),
            s = [r];
          for (; s.length > 0;) {
            const o = s.pop();
            o !== r && o.collapsible && !o.collapsed && i.push(t(o.element.element)), Dbr(s, s.length, o.children);
          }
          return {
            focus: e,
            selection: n,
            expanded: i,
            scrollTop: this.scrollTop
          };
        }
        dispose() {
          this.disposables.dispose(), this.tree.dispose();
        }
      }, bmh = class puy {
        constructor(e) {
          this.node = e;
        }
        get element() {
          return {
            elements: this.node.element.elements.map(e => e.element),
            incompressible: this.node.element.incompressible
          };
        }
        get children() {
          return this.node.children.map(e => new puy(e));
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
      }, ymh = class {
        constructor(t, e, n, i) {
          this.renderer = t, this.nodeMapper = e, this.compressibleNodeMapperProvider = n, this.onDidChangeTwistieState = i, this.renderedNodes = new Map(), this.templateId = t.templateId;
        }
        renderTemplate(t) {
          return {
            templateData: this.renderer.renderTemplate(t)
          };
        }
        renderElement(t, e, n, i) {
          this.renderer.renderElement(this.nodeMapper.map(t), e, n.templateData, i);
        }
        renderCompressedElements(t, e, n, i) {
          this.renderer.renderCompressedElements(this.compressibleNodeMapperProvider().map(t), e, n.templateData, i);
        }
        renderTwistie(t, e) {
          return t.slow ? (e.classList.add(...ni.asClassNameArray(yt.treeItemLoading)), !0) : (e.classList.remove(...ni.asClassNameArray(yt.treeItemLoading)), !1);
        }
        disposeElement(t, e, n, i) {
          this.renderer.disposeElement?.(this.nodeMapper.map(t), e, n.templateData, i);
        }
        disposeCompressedElements(t, e, n, i) {
          this.renderer.disposeCompressedElements?.(this.compressibleNodeMapperProvider().map(t), e, n.templateData, i);
        }
        disposeTemplate(t) {
          this.renderer.disposeTemplate(t.templateData);
        }
        dispose() {
          this.renderedNodes.clear();
        }
      }, Smh = class extends Mz {
        constructor(t, e, n, i, r, s, o = {}) {
          super(t, e, n, r, s, o), this.compressionDelegate = i, this.compressibleNodeMapper = new LPr(a => new bmh(a)), this.filter = o.filter;
        }
        getCompressedTreeNode(t) {
          const e = this.getDataNode(t);
          return this.tree.getCompressedTreeNode(e).element;
        }
        createTree(t, e, n, i, r) {
          const s = new BPr(n),
            o = i.map(l => new ymh(l, this.nodeMapper, () => this.compressibleNodeMapper, this._onDidChangeNodeSlowState.event)),
            a = lb1(r) || {};
          return new _na(t, e, s, o, a);
        }
        asTreeElement(t, e) {
          return {
            incompressible: this.compressionDelegate.isIncompressible(t.element),
            ...super.asTreeElement(t, e)
          };
        }
        getViewState() {
          if (!this.identityProvider) throw new Pz(this.user, "Can't get tree view state without an identity provider");
          const t = o => this.identityProvider.getId(o).toString(),
            e = this.getFocus().map(t),
            n = this.getSelection().map(t),
            i = [],
            r = this.tree.getCompressedTreeNode(),
            s = [r];
          for (; s.length > 0;) {
            const o = s.pop();
            if (o !== r && o.collapsible && !o.collapsed) for (const a of o.element.elements) i.push(t(a.element));
            s.push(...o.children);
          }
          return {
            focus: e,
            selection: n,
            expanded: i,
            scrollTop: this.scrollTop
          };
        }
        render(t, e, n) {
          if (!this.identityProvider) return super.render(t, e);
          const i = h => this.identityProvider.getId(h).toString(),
            r = h => {
              const p = new Set();
              for (const f of h) {
                const g = this.tree.getCompressedTreeNode(f === this.root ? null : f);
                if (g.element) for (const _ of g.element.elements) p.add(i(_.element));
              }
              return p;
            },
            s = r(this.tree.getSelection()),
            o = r(this.tree.getFocus());
          super.render(t, e, n);
          const a = this.getSelection();
          let l = !1;
          const c = this.getFocus();
          let u = !1;
          const d = h => {
            const p = h.element;
            if (p) for (let f = 0; f < p.elements.length; f++) {
              const g = i(p.elements[f].element),
                _ = p.elements[p.elements.length - 1].element;
              s.has(g) && a.indexOf(_) === -1 && (a.push(_), l = !0), o.has(g) && c.indexOf(_) === -1 && (c.push(_), u = !0);
            }
            h.children.forEach(d);
          };
          d(this.tree.getCompressedTreeNode(t === this.root ? null : t)), l && this.setSelection(a), u && this.setFocus(c);
        }
        processChildren(t) {
          return this.filter && (t = ip.filter(t, e => {
            const n = this.filter.filter(e, 1),
              i = cb1(n);
            if (i === 2) throw new Error("Recursive tree visibility not supported in async data compressed trees");
            return i === 1;
          })), super.processChildren(t);
        }
        navigate(t) {
          return super.navigate(t);
        }
      }, kmh = class {
        constructor(t) {
          this.navigator = t;
        }
        current() {
          const t = this.navigator.current();
          return t === null ? null : t.element;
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
  R0e,
  wmh = L({
    "dataTree.js"() {
      "use strict";

      E(), tyn(), fna(), DHe(), PT(), R0e = class extends G8t {
        constructor(t, e, n, i, r, s = {}) {
          super(t, e, n, i, s), this.user = t, this.dataSource = r, this.nodesByIdentity = new Map(), this.identityProvider = s.identityProvider;
        }
        getInput() {
          return this.input;
        }
        setInput(t, e) {
          if (e && !this.identityProvider) throw new Pz(this.user, "Can't restore tree view state without an identity provider");
          if (this.input = t, !t) {
            this.nodesByIdentity.clear(), this.model.setChildren(null, ip.empty());
            return;
          }
          if (!e) {
            this._refresh(t);
            return;
          }
          const n = [],
            i = [],
            r = o => {
              const a = this.identityProvider.getId(o).toString();
              return !e.expanded[a];
            },
            s = o => {
              const a = this.identityProvider.getId(o.element).toString();
              e.focus.has(a) && n.push(o.element), e.selection.has(a) && i.push(o.element);
            };
          this._refresh(t, r, s), this.setFocus(n), this.setSelection(i), e && typeof e.scrollTop == "number" && (this.scrollTop = e.scrollTop);
        }
        updateChildren(t = this.input) {
          if (typeof this.input > "u") throw new Pz(this.user, "Tree input not set");
          let e;
          this.identityProvider && (e = n => {
            const i = this.identityProvider.getId(n).toString(),
              r = this.nodesByIdentity.get(i);
            if (r) return r.collapsed;
          }), this._refresh(t, e);
        }
        resort(t = this.input, e = !0) {
          this.model.resort(t === this.input ? null : t, e);
        }
        refresh(t) {
          if (t === void 0) {
            this.view.rerender();
            return;
          }
          this.model.rerender(t);
        }
        _refresh(t, e, n) {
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
          this.model.setChildren(t === this.input ? null : t, this.iterate(t, e).elements, {
            onDidCreateNode: n,
            onDidDeleteNode: i
          });
        }
        iterate(t, e) {
          const n = [...this.dataSource.getChildren(t)];
          return {
            elements: ip.map(n, r => {
              const {
                  elements: s,
                  size: o
                } = this.iterate(r, e),
                a = this.dataSource.hasChildren ? this.dataSource.hasChildren(r) : void 0,
                l = o === 0 ? void 0 : e && e(r);
              return {
                element: r,
                children: s,
                collapsible: a,
                collapsed: l
              };
            }),
            size: n.length
          };
        }
        createModel(t, e) {
          return new jPr(t, e);
        }
      };
    }
  });
function GPr(t, e) {
  const n = t.createScoped(e.getHTMLElement());
  return vui.bindTo(n), n;
}
function qPr(t, e) {
  const n = nyn.bindTo(t),
    i = () => {
      const r = e.scrollTop === 0,
        s = e.scrollHeight - e.renderHeight - e.scrollTop < 1;
      r && s ? n.set("both") : r ? n.set("top") : s ? n.set("bottom") : n.set("none");
    };
  return i(), e.onDidScroll(i);
}
function NHe(t) {
  return t.getValue(lSt) === "alt";
}