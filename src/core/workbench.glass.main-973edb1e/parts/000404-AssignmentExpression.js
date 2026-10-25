Zph = class {
        constructor(t, e, n, i, r, s) {
          this.view = e, this.tree = n, this.treeRenderers = i, this.treeDelegate = r, this.accessibilityProvider = s, this._previousElements = [], this._previousStateDisposables = new Pt(), this._rootDomNode = wi(".monaco-tree-sticky-container.empty"), t.appendChild(this._rootDomNode);
          const o = wi(".monaco-tree-sticky-container-shadow");
          this._rootDomNode.appendChild(o), this.stickyScrollFocus = new Jph(this._rootDomNode, e), this.onDidChangeHasFocus = this.stickyScrollFocus.onDidChangeHasFocus, this.onContextMenu = this.stickyScrollFocus.onContextMenu;
        }
        get state() {
          return this._previousState;
        }
        get height() {
          if (!this._previousState) return 0;
          const t = this._previousState.stickyNodes[this._previousState.count - 1];
          return t.position + t.height;
        }
        get count() {
          return this._previousState?.count ?? 0;
        }
        getNode(t) {
          return this._previousState?.stickyNodes.find(e => e.node === t);
        }
        setState(t) {
          const e = !!this._previousState && this._previousState.count > 0,
            n = !!t && t.count > 0;
          if (!e && !n || e && n && this._previousState.equal(t)) return;
          if (e !== n && this.setVisible(n), !n) {
            this._previousState = void 0, this._previousElements = [], this._previousStateDisposables.clear();
            return;
          }
          const i = t.stickyNodes[t.count - 1];
          this._previousState && t.animationStateChanged(this._previousState) ? this._previousElements[this._previousState.count - 1].style.top = `${i.position}px` : this.renderState(t), this._previousState = t, this._rootDomNode.style.height = `${i.position + i.height}px`;
        }
        renderState(t) {
          this._previousStateDisposables.clear();
          const e = Array(t.count);
          for (let n = t.count - 1; n >= 0; n--) {
            const i = t.stickyNodes[n],
              {
                element: r,
                disposable: s
              } = this.createElement(i, n, t.count);
            e[n] = r, this._rootDomNode.appendChild(r), this._previousStateDisposables.add(s);
          }
          this.stickyScrollFocus.updateElements(e, t), this._previousElements = e;
        }
        rerender() {
          this._previousState && this.renderState(this._previousState);
        }
        createElement(t, e, n) {
          const i = t.startIndex,
            r = document.createElement("div");
          r.style.top = `${t.position}px`, this.tree.options.setRowHeight !== !1 && (r.style.height = `${t.height}px`), this.tree.options.setRowLineHeight !== !1 && (r.style.lineHeight = `${t.height}px`), r.classList.add("monaco-tree-sticky-row"), r.classList.add("monaco-list-row"), r.setAttribute("data-index", `${i}`), r.setAttribute("data-parity", i % 2 === 0 ? "even" : "odd"), r.setAttribute("id", this.view.getElementID(i));
          const s = this.setAccessibilityAttributes(r, t.node.element, e, n),
            o = this.treeDelegate.getTemplateId(t.node),
            a = this.treeRenderers.find(d => d.templateId === o);
          if (!a) throw new Error(`No renderer found for template id ${o}`);
          let l = t.node;
          l === this.tree.getNode(this.tree.getNodeLocation(t.node)) && (l = new Proxy(t.node, {}));
          const c = a.renderTemplate(r);
          a.renderElement(l, t.startIndex, c, t.height);
          const u = On(() => {
            s.dispose(), a.disposeElement(l, t.startIndex, c, t.height), a.disposeTemplate(c), r.remove();
          });
          return {
            element: r,
            disposable: u
          };
        }
        setAccessibilityAttributes(t, e, n, i) {
          if (!this.accessibilityProvider) return at.None;
          this.accessibilityProvider.getSetSize && t.setAttribute("aria-setsize", String(this.accessibilityProvider.getSetSize(e, n, i))), this.accessibilityProvider.getPosInSet && t.setAttribute("aria-posinset", String(this.accessibilityProvider.getPosInSet(e, n))), this.accessibilityProvider.getRole && t.setAttribute("role", this.accessibilityProvider.getRole(e) ?? "treeitem");
          const r = this.accessibilityProvider.getAriaLabel(e),
            s = r && typeof r != "string" ? r : _E(r),
            o = eh(l => {
              const c = l.readObservable(s);
              c ? t.setAttribute("aria-label", c) : t.removeAttribute("aria-label");
            });
          typeof r == "string" || r && t.setAttribute("aria-label", r.get());
          const a = this.accessibilityProvider.getAriaLevel && this.accessibilityProvider.getAriaLevel(e);
          return typeof a == "number" && t.setAttribute("aria-level", `${a}`), t.setAttribute("aria-selected", String(!1)), o;
        }
        setVisible(t) {
          this._rootDomNode.classList.toggle("empty", !t), t || this.stickyScrollFocus.updateElements([], void 0);
        }
        getFocus() {
          return this.stickyScrollFocus.getFocus();
        }
        domFocus() {
          this.stickyScrollFocus.domFocus();
        }
        focusedLast() {
          return this.stickyScrollFocus.focusedLast();
        }
        dispose() {
          this.stickyScrollFocus.dispose(), this._previousStateDisposables.dispose(), this._rootDomNode.remove();
        }
      }, Jph = class extends at {
        constructor(t, e) {
          super(), this.container = t, this.view = e, this.focusedIndex = -1, this.elements = [], this._onDidChangeHasFocus = this._register(new Ze()), this.onDidChangeHasFocus = this._onDidChangeHasFocus.event, this._onContextMenu = this._register(new Ze()), this.onContextMenu = this._onContextMenu.event, this._domHasFocus = !1, this._register(si(this.container, "focus", () => this.onFocus())), this._register(si(this.container, "blur", () => this.onBlur())), this._register(this.view.onDidFocus(() => this.toggleStickyScrollFocused(!1))), this._register(this.view.onKeyDown(n => this.onKeyDown(n))), this._register(this.view.onMouseDown(n => this.onMouseDown(n))), this._register(this.view.onContextMenu(n => this.handleContextMenu(n)));
        }
        get domHasFocus() {
          return this._domHasFocus;
        }
        set domHasFocus(t) {
          t !== this._domHasFocus && (this._onDidChangeHasFocus.fire(t), this._domHasFocus = t);
        }
        handleContextMenu(t) {
          const e = t.browserEvent.target;
          if (!_ci(e) && !vci(e)) {
            this.focusedLast() && this.view.domFocus();
            return;
          }
          if (!r0e(t.browserEvent)) {
            if (!this.state) throw new Error("Context menu should not be triggered when state is undefined");
            const s = this.state.stickyNodes.findIndex(o => o.node.element === t.element?.element);
            if (s === -1) throw new Error("Context menu should not be triggered when element is not in sticky scroll widget");
            this.container.focus(), this.setFocus(s);
            return;
          }
          if (!this.state || this.focusedIndex < 0) throw new Error("Context menu key should not be triggered when focus is not in sticky scroll widget");
          const i = this.state.stickyNodes[this.focusedIndex].node.element,
            r = this.elements[this.focusedIndex];
          this._onContextMenu.fire({
            element: i,
            anchor: r,
            browserEvent: t.browserEvent,
            isStickyScroll: !0
          });
        }
        onKeyDown(t) {
          if (this.domHasFocus && this.state) {
            if (t.key === "ArrowUp") this.setFocusedElement(Math.max(0, this.focusedIndex - 1)), t.preventDefault(), t.stopPropagation();else if (t.key === "ArrowDown" || t.key === "ArrowRight") {
              if (this.focusedIndex >= this.state.count - 1) {
                const e = this.state.stickyNodes[this.state.count - 1].startIndex + 1;
                this.view.domFocus(), this.view.setFocus([e]), this.scrollNodeUnderWidget(e, this.state);
              } else this.setFocusedElement(this.focusedIndex + 1);
              t.preventDefault(), t.stopPropagation();
            }
          }
        }
        onMouseDown(t) {
          const e = t.browserEvent.target;
          !_ci(e) && !vci(e) || (t.browserEvent.preventDefault(), t.browserEvent.stopPropagation());
        }
        updateElements(t, e) {
          if (e && e.count === 0) throw new Error("Sticky scroll state must be undefined when there are no sticky nodes");
          if (e && e.count !== t.length) throw new Error("Sticky scroll focus received illigel state");
          const n = this.focusedIndex;
          if (this.removeFocus(), this.elements = t, this.state = e, e) {
            const i = R1(n, 0, e.count - 1);
            this.setFocus(i);
          } else this.domHasFocus && this.view.domFocus();
          this.container.tabIndex = e ? 0 : -1;
        }
        setFocusedElement(t) {
          const e = this.state;
          if (!e) throw new Error("Cannot set focus when state is undefined");
          if (this.setFocus(t), !(t < e.count - 1) && e.lastNodePartiallyVisible()) {
            const n = e.stickyNodes[t];
            this.scrollNodeUnderWidget(n.endIndex + 1, e);
          }
        }
        scrollNodeUnderWidget(t, e) {
          const n = e.stickyNodes[e.count - 1],
            i = e.count > 1 ? e.stickyNodes[e.count - 2] : void 0,
            r = this.view.getElementTop(t),
            s = i ? i.position + i.height + n.height : n.height;
          this.view.scrollTop = r - s;
        }
        getFocus() {
          if (!(!this.state || this.focusedIndex === -1)) return this.state.stickyNodes[this.focusedIndex].node.element;
        }
        domFocus() {
          if (!this.state) throw new Error("Cannot focus when state is undefined");
          this.container.focus();
        }
        focusedLast() {
          return this.state ? this.view.getHTMLElement().classList.contains("sticky-scroll-focused") : !1;
        }
        removeFocus() {
          this.focusedIndex !== -1 && (this.toggleElementFocus(this.elements[this.focusedIndex], !1), this.focusedIndex = -1);
        }
        setFocus(t) {
          if (0 > t) throw new Error("addFocus() can not remove focus");
          if (!this.state && t >= 0) throw new Error("Cannot set focus index when state is undefined");
          if (this.state && t >= this.state.count) throw new Error("Cannot set focus index to an index that does not exist");
          const e = this.focusedIndex;
          e >= 0 && this.toggleElementFocus(this.elements[e], !1), t >= 0 && this.toggleElementFocus(this.elements[t], !0), this.focusedIndex = t;
        }
        toggleElementFocus(t, e) {
          this.toggleElementActiveFocus(t, e && this.domHasFocus), this.toggleElementPassiveFocus(t, e);
        }
        toggleCurrentElementActiveFocus(t) {
          this.focusedIndex !== -1 && this.toggleElementActiveFocus(this.elements[this.focusedIndex], t);
        }
        toggleElementActiveFocus(t, e) {
          t.classList.toggle("focused", e);
        }
        toggleElementPassiveFocus(t, e) {
          t.classList.toggle("passive-focused", e);
        }
        toggleStickyScrollFocused(t) {
          this.view.getHTMLElement().classList.toggle("sticky-scroll-focused", t);
        }
        onFocus() {
          if (!this.state || this.elements.length === 0) throw new Error("Cannot focus when state is undefined or elements are empty");
          this.domHasFocus = !0, this.toggleStickyScrollFocused(!0), this.toggleCurrentElementActiveFocus(!0), this.focusedIndex === -1 && this.setFocus(0);
        }
        onBlur() {
          this.domHasFocus = !1, this.toggleCurrentElementActiveFocus(!1);
        }
        dispose() {
          this.toggleStickyScrollFocused(!1), this._onDidChangeHasFocus.fire(!1), super.dispose();
        }
      }, UPr = class {
        constructor(t, e) {
          this.getFirstViewElementWithTrait = t, this.identityProvider = e, this.nodes = [], this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event;
        }
        get nodeSet() {
          return this._nodeSet || (this._nodeSet = this.createNodeSet()), this._nodeSet;
        }
        set(t, e) {
          !e?.__forceEvent && dm(this.nodes, t) || this._set(t, !1, e);
        }
        _set(t, e, n) {
          if (this.nodes = [...t], this.elements = void 0, this._nodeSet = void 0, !e) {
            const i = this;
            this._onDidChange.fire({
              get elements() {
                return i.get();
              },
              browserEvent: n
            });
          }
        }
        get() {
          return this.elements || (this.elements = this.nodes.map(t => t.element)), [...this.elements];
        }
        getNodes() {
          return this.nodes;
        }
        has(t) {
          return this.nodeSet.has(t);
        }
        onDidModelSplice({
          insertedNodes: t,
          deletedNodes: e
        }) {
          if (!this.identityProvider) {
            const a = this.createNodeSet(),
              l = c => a.delete(c);
            e.forEach(c => FPr(c, l)), this.set([...a.values()]);
            return;
          }
          const n = new Set(),
            i = a => n.add(this.identityProvider.getId(a.element).toString());
          e.forEach(a => FPr(a, i));
          const r = new Map(),
            s = a => r.set(this.identityProvider.getId(a.element).toString(), a);
          t.forEach(a => FPr(a, s));
          const o = [];
          for (const a of this.nodes) {
            const l = this.identityProvider.getId(a.element).toString();
            if (!n.has(l)) o.push(a);else {
              const u = r.get(l);
              u && u.visible && o.push(u);
            }
          }
          if (this.nodes.length > 0 && o.length === 0) {
            const a = this.getFirstViewElementWithTrait();
            a && o.push(a);
          }
          this._set(o, !0);
        }
        createNodeSet() {
          const t = new Set();
          for (const e of this.nodes) t.add(e);
          return t;
        }
      }, emh = class extends DJo {
        constructor(t, e, n) {
          super(t), this.tree = e, this.stickyScrollProvider = n;
        }
        onViewPointer(t) {
          if (Mch(t.browserEvent.target) || Gte(t.browserEvent.target) || gci(t.browserEvent.target) || t.browserEvent.isHandledByList) return;
          const e = t.element;
          if (!e) return super.onViewPointer(t);
          if (this.isSelectionRangeChangeEvent(t) || this.isSelectionSingleChangeEvent(t)) return super.onViewPointer(t);
          const n = t.browserEvent.target,
            i = n.classList.contains("monaco-tl-twistie") || n.classList.contains("monaco-icon-label") && n.classList.contains("folder-icon") && t.browserEvent.offsetX < 16,
            r = vci(t.browserEvent.target);
          let s = !1;
          if (r ? s = !0 : typeof this.tree.expandOnlyOnTwistieClick == "function" ? s = this.tree.expandOnlyOnTwistieClick(e.element) : s = !!this.tree.expandOnlyOnTwistieClick, r) this.handleStickyScrollMouseEvent(t, e);else {
            if (s && !i && t.browserEvent.detail !== 2) return super.onViewPointer(t);
            if (!this.tree.expandOnDoubleClick && t.browserEvent.detail === 2) return super.onViewPointer(t);
          }
          if (e.collapsible && (!r || i)) {
            const o = this.tree.getNodeLocation(e),
              a = t.browserEvent.altKey;
            if (this.tree.setFocus([o]), this.tree.toggleCollapsed(o, a), i) {
              t.browserEvent.isHandledByList = !0;
              return;
            }
          }
          r || super.onViewPointer(t);
        }
        handleStickyScrollMouseEvent(t, e) {
          if (dg1(t.browserEvent.target) || hg1(t.browserEvent.target)) return;
          const n = this.stickyScrollProvider();
          if (!n) throw new Error("Sticky scroll controller not found");
          const i = this.list.indexOf(e),
            r = this.list.getElementTop(i),
            s = n.nodePositionTopBelowWidget(e);
          this.tree.scrollTop = r - s, this.list.domFocus(), this.list.setFocus([i]), this.list.setSelection([i]);
        }
        onDoubleClick(t) {
          t.browserEvent.target.classList.contains("monaco-tl-twistie") || !this.tree.expandOnDoubleClick || t.browserEvent.isHandledByList || super.onDoubleClick(t);
        }
        onMouseDown(t) {
          const e = t.browserEvent.target;
          if (!_ci(e) && !vci(e)) {
            super.onMouseDown(t);
            return;
          }
        }
        onContextMenu(t) {
          const e = t.browserEvent.target;
          if (!_ci(e) && !vci(e)) {
            super.onContextMenu(t);
            return;
          }
        }
      }, tmh = class extends F6 {
        constructor(t, e, n, i, r, s, o, a) {
          super(t, e, n, i, a), this.focusTrait = r, this.selectionTrait = s, this.anchorTrait = o;
        }
        createMouseController(t) {
          return new emh(this, t.tree, t.stickyScrollProvider);
        }
        splice(t, e, n = []) {
          if (super.splice(t, e, n), n.length === 0) return;
          const i = [],
            r = [];
          let s;
          n.forEach((o, a) => {
            this.focusTrait.has(o) && i.push(t + a), this.selectionTrait.has(o) && r.push(t + a), this.anchorTrait.has(o) && (s = t + a);
          }), i.length > 0 && super.setFocus(Tk([...super.getFocus(), ...i])), r.length > 0 && super.setSelection(Tk([...super.getSelection(), ...r])), typeof s == "number" && super.setAnchor(s);
        }
        setFocus(t, e, n = !1) {
          super.setFocus(t, e), n || this.focusTrait.set(t.map(i => this.element(i)), e);
        }
        setSelection(t, e, n = !1) {
          super.setSelection(t, e), n || this.selectionTrait.set(t.map(i => this.element(i)), e);
        }
        setAnchor(t, e = !1) {
          super.setAnchor(t), e || (typeof t > "u" ? this.anchorTrait.set([]) : this.anchorTrait.set([this.element(t)]));
        }
      }