yrl = class {
        constructor(e, t, n, i, r, s) {
          this.view = t, this.tree = n, this.treeRenderers = i, this.treeDelegate = r, this.accessibilityProvider = s, this._previousElements = [], this._previousStateDisposables = new We(), this._rootDomNode = ze(".monaco-tree-sticky-container.empty"), e.appendChild(this._rootDomNode);
          const o = ze(".monaco-tree-sticky-container-shadow");
          this._rootDomNode.appendChild(o), this.stickyScrollFocus = new Srl(this._rootDomNode, t), this.onDidChangeHasFocus = this.stickyScrollFocus.onDidChangeHasFocus, this.onContextMenu = this.stickyScrollFocus.onContextMenu;
        }
        get state() {
          return this._previousState;
        }
        get height() {
          if (!this._previousState) return 0;
          const e = this._previousState.stickyNodes[this._previousState.count - 1];
          return e.position + e.height;
        }
        get count() {
          return this._previousState?.count ?? 0;
        }
        getNode(e) {
          return this._previousState?.stickyNodes.find(t => t.node === e);
        }
        setState(e) {
          const t = !!this._previousState && this._previousState.count > 0,
            n = !!e && e.count > 0;
          if (!t && !n || t && n && this._previousState.equal(e)) return;
          if (t !== n && this.setVisible(n), !n) {
            this._previousState = void 0, this._previousElements = [], this._previousStateDisposables.clear();
            return;
          }
          const i = e.stickyNodes[e.count - 1];
          this._previousState && e.animationStateChanged(this._previousState) ? this._previousElements[this._previousState.count - 1].style.top = `${i.position}px` : this.renderState(e), this._previousState = e, this._rootDomNode.style.height = `${i.position + i.height}px`;
        }
        renderState(e) {
          this._previousStateDisposables.clear();
          const t = Array(e.count);
          for (let n = e.count - 1; n >= 0; n--) {
            const i = e.stickyNodes[n],
              {
                element: r,
                disposable: s
              } = this.createElement(i, n, e.count);
            t[n] = r, this._rootDomNode.appendChild(r), this._previousStateDisposables.add(s);
          }
          this.stickyScrollFocus.updateElements(t, e), this._previousElements = t;
        }
        rerender() {
          this._previousState && this.renderState(this._previousState);
        }
        createElement(e, t, n) {
          const i = e.startIndex,
            r = document.createElement("div");
          r.style.top = `${e.position}px`, this.tree.options.setRowHeight !== !1 && (r.style.height = `${e.height}px`), this.tree.options.setRowLineHeight !== !1 && (r.style.lineHeight = `${e.height}px`), r.classList.add("monaco-tree-sticky-row"), r.classList.add("monaco-list-row"), r.setAttribute("data-index", `${i}`), r.setAttribute("data-parity", i % 2 === 0 ? "even" : "odd"), r.setAttribute("id", this.view.getElementID(i));
          const s = this.setAccessibilityAttributes(r, e.node.element, t, n),
            o = this.treeDelegate.getTemplateId(e.node),
            a = this.treeRenderers.find(h => h.templateId === o);
          if (!a) throw new Error(`No renderer found for template id ${o}`);
          let c = e.node;
          c === this.tree.getNode(this.tree.getNodeLocation(e.node)) && (c = new Proxy(e.node, {}));
          const l = a.renderTemplate(r);
          a.renderElement(c, e.startIndex, l, e.height);
          const u = en(() => {
            s.dispose(), a.disposeElement(c, e.startIndex, l, e.height), a.disposeTemplate(l), r.remove();
          });
          return {
            element: r,
            disposable: u
          };
        }
        setAccessibilityAttributes(e, t, n, i) {
          if (!this.accessibilityProvider) return Ee.None;
          this.accessibilityProvider.getSetSize && e.setAttribute("aria-setsize", String(this.accessibilityProvider.getSetSize(t, n, i))), this.accessibilityProvider.getPosInSet && e.setAttribute("aria-posinset", String(this.accessibilityProvider.getPosInSet(t, n))), this.accessibilityProvider.getRole && e.setAttribute("role", this.accessibilityProvider.getRole(t) ?? "treeitem");
          const r = this.accessibilityProvider.getAriaLabel(t),
            s = r && typeof r != "string" ? r : Nw(r),
            o = Kc(c => {
              const l = c.readObservable(s);
              l ? e.setAttribute("aria-label", l) : e.removeAttribute("aria-label");
            });
          typeof r == "string" || r && e.setAttribute("aria-label", r.get());
          const a = this.accessibilityProvider.getAriaLevel && this.accessibilityProvider.getAriaLevel(t);
          return typeof a == "number" && e.setAttribute("aria-level", `${a}`), e.setAttribute("aria-selected", String(!1)), o;
        }
        setVisible(e) {
          this._rootDomNode.classList.toggle("empty", !e), e || this.stickyScrollFocus.updateElements([], void 0);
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
      }, Srl = class extends Ee {
        constructor(e, t) {
          super(), this.container = e, this.view = t, this.focusedIndex = -1, this.elements = [], this._onDidChangeHasFocus = this._register(new be()), this.onDidChangeHasFocus = this._onDidChangeHasFocus.event, this._onContextMenu = this._register(new be()), this.onContextMenu = this._onContextMenu.event, this._domHasFocus = !1, this._register(Yt(this.container, "focus", () => this.onFocus())), this._register(Yt(this.container, "blur", () => this.onBlur())), this._register(this.view.onDidFocus(() => this.toggleStickyScrollFocused(!1))), this._register(this.view.onKeyDown(n => this.onKeyDown(n))), this._register(this.view.onMouseDown(n => this.onMouseDown(n))), this._register(this.view.onContextMenu(n => this.handleContextMenu(n)));
        }
        get domHasFocus() {
          return this._domHasFocus;
        }
        set domHasFocus(e) {
          e !== this._domHasFocus && (this._onDidChangeHasFocus.fire(e), this._domHasFocus = e);
        }
        handleContextMenu(e) {
          const t = e.browserEvent.target;
          if (!xSn(t) && !ISn(t)) {
            this.focusedLast() && this.view.domFocus();
            return;
          }
          if (!CV(e.browserEvent)) {
            if (!this.state) throw new Error("Context menu should not be triggered when state is undefined");
            const s = this.state.stickyNodes.findIndex(o => o.node.element === e.element?.element);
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
            browserEvent: e.browserEvent,
            isStickyScroll: !0
          });
        }
        onKeyDown(e) {
          if (this.domHasFocus && this.state) {
            if (e.key === "ArrowUp") this.setFocusedElement(Math.max(0, this.focusedIndex - 1)), e.preventDefault(), e.stopPropagation();else if (e.key === "ArrowDown" || e.key === "ArrowRight") {
              if (this.focusedIndex >= this.state.count - 1) {
                const t = this.state.stickyNodes[this.state.count - 1].startIndex + 1;
                this.view.domFocus(), this.view.setFocus([t]), this.scrollNodeUnderWidget(t, this.state);
              } else this.setFocusedElement(this.focusedIndex + 1);
              e.preventDefault(), e.stopPropagation();
            }
          }
        }
        onMouseDown(e) {
          const t = e.browserEvent.target;
          !xSn(t) && !ISn(t) || (e.browserEvent.preventDefault(), e.browserEvent.stopPropagation());
        }
        updateElements(e, t) {
          if (t && t.count === 0) throw new Error("Sticky scroll state must be undefined when there are no sticky nodes");
          if (t && t.count !== e.length) throw new Error("Sticky scroll focus received illigel state");
          const n = this.focusedIndex;
          if (this.removeFocus(), this.elements = e, this.state = t, t) {
            const i = H_(n, 0, t.count - 1);
            this.setFocus(i);
          } else this.domHasFocus && this.view.domFocus();
          this.container.tabIndex = t ? 0 : -1;
        }
        setFocusedElement(e) {
          const t = this.state;
          if (!t) throw new Error("Cannot set focus when state is undefined");
          if (this.setFocus(e), !(e < t.count - 1) && t.lastNodePartiallyVisible()) {
            const n = t.stickyNodes[e];
            this.scrollNodeUnderWidget(n.endIndex + 1, t);
          }
        }
        scrollNodeUnderWidget(e, t) {
          const n = t.stickyNodes[t.count - 1],
            i = t.count > 1 ? t.stickyNodes[t.count - 2] : void 0,
            r = this.view.getElementTop(e),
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
        setFocus(e) {
          if (0 > e) throw new Error("addFocus() can not remove focus");
          if (!this.state && e >= 0) throw new Error("Cannot set focus index when state is undefined");
          if (this.state && e >= this.state.count) throw new Error("Cannot set focus index to an index that does not exist");
          const t = this.focusedIndex;
          t >= 0 && this.toggleElementFocus(this.elements[t], !1), e >= 0 && this.toggleElementFocus(this.elements[e], !0), this.focusedIndex = e;
        }
        toggleElementFocus(e, t) {
          this.toggleElementActiveFocus(e, t && this.domHasFocus), this.toggleElementPassiveFocus(e, t);
        }
        toggleCurrentElementActiveFocus(e) {
          this.focusedIndex !== -1 && this.toggleElementActiveFocus(this.elements[this.focusedIndex], e);
        }
        toggleElementActiveFocus(e, t) {
          e.classList.toggle("focused", t);
        }
        toggleElementPassiveFocus(e, t) {
          e.classList.toggle("passive-focused", t);
        }
        toggleStickyScrollFocused(e) {
          this.view.getHTMLElement().classList.toggle("sticky-scroll-focused", e);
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
      }, Q1i = class {
        constructor(e, t) {
          this.getFirstViewElementWithTrait = e, this.identityProvider = t, this.nodes = [], this._onDidChange = new be(), this.onDidChange = this._onDidChange.event;
        }
        get nodeSet() {
          return this._nodeSet || (this._nodeSet = this.createNodeSet()), this._nodeSet;
        }
        set(e, t) {
          !t?.__forceEvent && nh(this.nodes, e) || this._set(e, !1, t);
        }
        _set(e, t, n) {
          if (this.nodes = [...e], this.elements = void 0, this._nodeSet = void 0, !t) {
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
              c = l => a.delete(l);
            t.forEach(l => X1i(l, c)), this.set([...a.values()]);
            return;
          }
          const n = new Set(),
            i = a => n.add(this.identityProvider.getId(a.element).toString());
          t.forEach(a => X1i(a, i));
          const r = new Map(),
            s = a => r.set(this.identityProvider.getId(a.element).toString(), a);
          e.forEach(a => X1i(a, s));
          const o = [];
          for (const a of this.nodes) {
            const c = this.identityProvider.getId(a.element).toString();
            if (!n.has(c)) o.push(a);else {
              const u = r.get(c);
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
          const e = new Set();
          for (const t of this.nodes) e.add(t);
          return e;
        }
      }, krl = class extends $0i {
        constructor(e, t, n) {
          super(e), this.tree = t, this.stickyScrollProvider = n;
        }
        onViewPointer(e) {
          if (wel(e.browserEvent.target) || C5(e.browserEvent.target) || N5t(e.browserEvent.target) || e.browserEvent.isHandledByList) return;
          const t = e.element;
          if (!t) return super.onViewPointer(e);
          if (this.isSelectionRangeChangeEvent(e) || this.isSelectionSingleChangeEvent(e)) return super.onViewPointer(e);
          const n = e.browserEvent.target,
            i = n.classList.contains("monaco-tl-twistie") || n.classList.contains("monaco-icon-label") && n.classList.contains("folder-icon") && e.browserEvent.offsetX < 16,
            r = ISn(e.browserEvent.target);
          let s = !1;
          if (r ? s = !0 : typeof this.tree.expandOnlyOnTwistieClick == "function" ? s = this.tree.expandOnlyOnTwistieClick(t.element) : s = !!this.tree.expandOnlyOnTwistieClick, r) this.handleStickyScrollMouseEvent(e, t);else {
            if (s && !i && e.browserEvent.detail !== 2) return super.onViewPointer(e);
            if (!this.tree.expandOnDoubleClick && e.browserEvent.detail === 2) return super.onViewPointer(e);
          }
          if (t.collapsible && (!r || i)) {
            const o = this.tree.getNodeLocation(t),
              a = e.browserEvent.altKey;
            if (this.tree.setFocus([o]), this.tree.toggleCollapsed(o, a), i) {
              e.browserEvent.isHandledByList = !0;
              return;
            }
          }
          r || super.onViewPointer(e);
        }
        handleStickyScrollMouseEvent(e, t) {
          if (rzg(e.browserEvent.target) || szg(e.browserEvent.target)) return;
          const n = this.stickyScrollProvider();
          if (!n) throw new Error("Sticky scroll controller not found");
          const i = this.list.indexOf(t),
            r = this.list.getElementTop(i),
            s = n.nodePositionTopBelowWidget(t);
          this.tree.scrollTop = r - s, this.list.domFocus(), this.list.setFocus([i]), this.list.setSelection([i]);
        }
        onDoubleClick(e) {
          e.browserEvent.target.classList.contains("monaco-tl-twistie") || !this.tree.expandOnDoubleClick || e.browserEvent.isHandledByList || super.onDoubleClick(e);
        }
        onMouseDown(e) {
          const t = e.browserEvent.target;
          if (!xSn(t) && !ISn(t)) {
            super.onMouseDown(e);
            return;
          }
        }
        onContextMenu(e) {
          const t = e.browserEvent.target;
          if (!xSn(t) && !ISn(t)) {
            super.onContextMenu(e);
            return;
          }
        }
      }, wrl = class extends gR {
        constructor(e, t, n, i, r, s, o, a) {
          super(e, t, n, i, a), this.focusTrait = r, this.selectionTrait = s, this.anchorTrait = o;
        }
        createMouseController(e) {
          return new krl(this, e.tree, e.stickyScrollProvider);
        }
        splice(e, t, n = []) {
          if (super.splice(e, t, n), n.length === 0) return;
          const i = [],
            r = [];
          let s;
          n.forEach((o, a) => {
            this.focusTrait.has(o) && i.push(e + a), this.selectionTrait.has(o) && r.push(e + a), this.anchorTrait.has(o) && (s = e + a);
          }), i.length > 0 && super.setFocus(eg([...super.getFocus(), ...i])), r.length > 0 && super.setSelection(eg([...super.getSelection(), ...r])), typeof s == "number" && super.setAnchor(s);
        }
        setFocus(e, t, n = !1) {
          super.setFocus(e, t), n || this.focusTrait.set(e.map(i => this.element(i)), t);
        }
        setSelection(e, t, n = !1) {
          super.setSelection(e, t), n || this.selectionTrait.set(e.map(i => this.element(i)), t);
        }
        setAnchor(e, t = !1) {
          super.setAnchor(e), t || (typeof e > "u" ? this.anchorTrait.set([]) : this.anchorTrait.set([this.element(e)]));
        }
      }, J1i = (e => (e[e.Tree = 0] = "Tree", e[e.StickyScroll = 1] = "StickyScroll", e))(J1i || {})