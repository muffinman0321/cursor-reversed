var A4 = class {
    constructor(e = []) {
      this.stickyNodes = e;
    }
    get count() {
      return this.stickyNodes.length;
    }
    equal(e) {
      return vs(this.stickyNodes, e.stickyNodes, T4);
    }
    contains(e) {
      return this.stickyNodes.some(t => t.node.element === e.element);
    }
    lastNodePartiallyVisible() {
      if (this.count === 0) return !1;
      const e = this.stickyNodes[this.count - 1];
      if (this.count === 1) return e.position !== 0;
      const t = this.stickyNodes[this.count - 2];
      return t.position + t.height !== e.position;
    }
    animationStateChanged(e) {
      if (!vs(this.stickyNodes, e.stickyNodes, nu) || this.count === 0) return !1;
      const t = this.stickyNodes[this.count - 1],
        i = e.stickyNodes[e.count - 1];
      return t.position !== i.position;
    }
  },
  x4 = class {
    constrainStickyScrollNodes(e, t, i) {
      for (let s = 0; s < e.length; s++) {
        const n = e[s];
        if (n.position + n.height > i || s >= t) return e.slice(0, s);
      }
      return e;
    }
  },
  ru = class extends ee {
    constructor(e, t, i, s, n, r = {}) {
      super(), this.tree = e, this.model = t, this.view = i, this.treeDelegate = n, this.maxWidgetViewRatio = .4;
      const o = this.validateStickySettings(r);
      this.stickyScrollMaxItemCount = o.stickyScrollMaxItemCount, this.stickyScrollDelegate = r.stickyScrollDelegate ?? new x4(), this.paddingTop = r.paddingTop ?? 0, this._widget = this._register(new N4(i.getScrollableElement(), i, e, s, n, r.accessibilityProvider)), this.onDidChangeHasFocus = this._widget.onDidChangeHasFocus, this.onContextMenu = this._widget.onContextMenu, this._register(i.onDidScroll(() => this.update())), this._register(i.onDidChangeContentHeight(() => this.update())), this._register(e.onDidChangeCollapseState(() => this.update())), this._register(t.onDidSpliceRenderedNodes(a => {
        const c = this._widget.state;
        if (!c) return;
        if (a.deleteCount > 0 && c.stickyNodes.some(u => !this.model.has(this.model.getNodeLocation(u.node)))) {
          this.update();
          return;
        }
        c.stickyNodes.some(u => {
          const f = this.model.getListIndex(this.model.getNodeLocation(u.node));
          return f >= a.start && f < a.start + a.deleteCount && c.contains(u.node);
        }) && this._widget.rerender();
      })), this.update();
    }
    get height() {
      return this._widget.height;
    }
    get count() {
      return this._widget.count;
    }
    getNode(e) {
      return this._widget.getNode(e);
    }
    getNodeAtHeight(e) {
      let t;
      if (e === 0 ? t = this.view.firstVisibleIndex : t = this.view.indexAt(e + this.view.scrollTop), !(t < 0 || t >= this.view.length)) return this.view.element(t);
    }
    update() {
      const e = this.getNodeAtHeight(this.paddingTop);
      if (!e || this.tree.scrollTop <= this.paddingTop) {
        this._widget.setState(void 0);
        return;
      }
      const t = this.findStickyState(e);
      this._widget.setState(t);
    }
    findStickyState(e) {
      const t = [];
      let i = e,
        s = 0,
        n = this.getNextStickyNode(i, void 0, s);
      for (; n && (t.push(n), s += n.height, !(t.length <= this.stickyScrollMaxItemCount && (i = this.getNextVisibleNode(n), !i)));) n = this.getNextStickyNode(i, n.node, s);
      const r = this.constrainStickyNodes(t);
      return r.length ? new A4(r) : void 0;
    }
    getNextVisibleNode(e) {
      return this.getNodeAtHeight(e.position + e.height);
    }
    getNextStickyNode(e, t, i) {
      const s = this.getAncestorUnderPrevious(e, t);
      if (s && !(s === e && (!this.nodeIsUncollapsedParent(e) || this.nodeTopAlignsWithStickyNodesBottom(e, i)))) return this.createStickyScrollNode(s, i);
    }
    nodeTopAlignsWithStickyNodesBottom(e, t) {
      const i = this.getNodeIndex(e),
        s = this.view.getElementTop(i),
        n = t;
      return this.view.scrollTop === s - n;
    }
    createStickyScrollNode(e, t) {
      const i = this.treeDelegate.getHeight(e),
        {
          startIndex: s,
          endIndex: n
        } = this.getNodeRange(e),
        r = this.calculateStickyNodePosition(n, t, i);
      return {
        node: e,
        position: r,
        height: i,
        startIndex: s,
        endIndex: n
      };
    }
    getAncestorUnderPrevious(e, t = void 0) {
      let i = e,
        s = this.getParentNode(i);
      for (; s;) {
        if (s === t) return i;
        i = s, s = this.getParentNode(i);
      }
      if (t === void 0) return i;
    }
    calculateStickyNodePosition(e, t, i) {
      let s = this.view.getRelativeTop(e);
      if (s === null && this.view.firstVisibleIndex === e && e + 1 < this.view.length) {
        const c = this.treeDelegate.getHeight(this.view.element(e)),
          h = this.view.getRelativeTop(e + 1);
        s = h ? h - c / this.view.renderHeight : null;
      }
      if (s === null) return t;
      const n = this.view.element(e),
        r = this.treeDelegate.getHeight(n),
        a = s * this.view.renderHeight + r;
      return t + i > a && t <= a ? a - i : t;
    }
    constrainStickyNodes(e) {
      if (e.length === 0) return [];
      const t = this.view.renderHeight * this.maxWidgetViewRatio,
        i = e[e.length - 1];
      if (e.length <= this.stickyScrollMaxItemCount && i.position + i.height <= t) return e;
      const s = this.stickyScrollDelegate.constrainStickyScrollNodes(e, this.stickyScrollMaxItemCount, t);
      if (!s.length) return [];
      const n = s[s.length - 1];
      if (s.length > this.stickyScrollMaxItemCount || n.position + n.height > t) throw new Error("stickyScrollDelegate violates constraints");
      return s;
    }
    getParentNode(e) {
      const t = this.model.getNodeLocation(e),
        i = this.model.getParentNodeLocation(t);
      return i ? this.model.getNode(i) : void 0;
    }
    nodeIsUncollapsedParent(e) {
      const t = this.model.getNodeLocation(e);
      return this.model.getListRenderCount(t) > 1;
    }
    getNodeIndex(e) {
      const t = this.model.getNodeLocation(e);
      return this.model.getListIndex(t);
    }
    getNodeRange(e) {
      const t = this.model.getNodeLocation(e),
        i = this.model.getListIndex(t);
      if (i < 0) throw new Error("Node not found in tree");
      const s = this.model.getListRenderCount(t),
        n = i + s - 1;
      return {
        startIndex: i,
        endIndex: n
      };
    }
    nodePositionTopBelowWidget(e) {
      const t = [];
      let i = this.getParentNode(e);
      for (; i;) t.push(i), i = this.getParentNode(i);
      let s = 0;
      for (let n = 0; n < t.length && n < this.stickyScrollMaxItemCount; n++) s += this.treeDelegate.getHeight(t[n]);
      return s;
    }
    getFocus() {
      return this._widget.getFocus();
    }
    domFocus() {
      this._widget.domFocus();
    }
    focusedLast() {
      return this._widget.focusedLast();
    }
    updateOptions(e = {}) {
      if (e.paddingTop !== void 0 && (this.paddingTop = e.paddingTop), e.stickyScrollMaxItemCount !== void 0) {
        const t = this.validateStickySettings(e);
        this.stickyScrollMaxItemCount !== t.stickyScrollMaxItemCount && (this.stickyScrollMaxItemCount = t.stickyScrollMaxItemCount, this.update());
      }
    }
    validateStickySettings(e) {
      let t = 7;
      return typeof e.stickyScrollMaxItemCount == "number" && (t = Math.max(e.stickyScrollMaxItemCount, 1)), {
        stickyScrollMaxItemCount: t
      };
    }
    setModel(e) {
      this.model = e;
    }
  },
  N4 = class {
    constructor(e, t, i, s, n, r) {
      this.view = t, this.tree = i, this.treeRenderers = s, this.treeDelegate = n, this.accessibilityProvider = r, this._previousElements = [], this._previousStateDisposables = new q(), this._rootDomNode = ie(".monaco-tree-sticky-container.empty"), e.appendChild(this._rootDomNode);
      const o = ie(".monaco-tree-sticky-container-shadow");
      this._rootDomNode.appendChild(o), this.stickyScrollFocus = new I4(this._rootDomNode, t), this.onDidChangeHasFocus = this.stickyScrollFocus.onDidChangeHasFocus, this.onContextMenu = this.stickyScrollFocus.onContextMenu;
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
        i = !!e && e.count > 0;
      if (!t && !i || t && i && this._previousState.equal(e)) return;
      if (t !== i && this.setVisible(i), !i) {
        this._previousState = void 0, this._previousElements = [], this._previousStateDisposables.clear();
        return;
      }
      const s = e.stickyNodes[e.count - 1];
      this._previousState && e.animationStateChanged(this._previousState) ? this._previousElements[this._previousState.count - 1].style.top = `${s.position}px` : this.renderState(e), this._previousState = e, this._rootDomNode.style.height = `${s.position + s.height}px`;
    }
    renderState(e) {
      this._previousStateDisposables.clear();
      const t = Array(e.count);
      for (let i = e.count - 1; i >= 0; i--) {
        const s = e.stickyNodes[i],
          {
            element: n,
            disposable: r
          } = this.createElement(s, i, e.count);
        t[i] = n, this._rootDomNode.appendChild(n), this._previousStateDisposables.add(r);
      }
      this.stickyScrollFocus.updateElements(t, e), this._previousElements = t;
    }
    rerender() {
      this._previousState && this.renderState(this._previousState);
    }
    createElement(e, t, i) {
      const s = e.startIndex,
        n = document.createElement("div");
      n.style.top = `${e.position}px`, this.tree.options.setRowHeight !== !1 && (n.style.height = `${e.height}px`), this.tree.options.setRowLineHeight !== !1 && (n.style.lineHeight = `${e.height}px`), n.classList.add("monaco-tree-sticky-row"), n.classList.add("monaco-list-row"), n.setAttribute("data-index", `${s}`), n.setAttribute("data-parity", s % 2 === 0 ? "even" : "odd"), n.setAttribute("id", this.view.getElementID(s));
      const r = this.setAccessibilityAttributes(n, e.node.element, t, i),
        o = this.treeDelegate.getTemplateId(e.node),
        a = this.treeRenderers.find(u => u.templateId === o);
      if (!a) throw new Error(`No renderer found for template id ${o}`);
      let c = e.node;
      c === this.tree.getNode(this.tree.getNodeLocation(e.node)) && (c = new Proxy(e.node, {}));
      const h = a.renderTemplate(n);
      a.renderElement(c, e.startIndex, h, e.height);
      const d = re(() => {
        r.dispose(), a.disposeElement(c, e.startIndex, h, e.height), a.disposeTemplate(h), n.remove();
      });
      return {
        element: n,
        disposable: d
      };
    }
    setAccessibilityAttributes(e, t, i, s) {
      if (!this.accessibilityProvider) return ee.None;
      this.accessibilityProvider.getSetSize && e.setAttribute("aria-setsize", String(this.accessibilityProvider.getSetSize(t, i, s))), this.accessibilityProvider.getPosInSet && e.setAttribute("aria-posinset", String(this.accessibilityProvider.getPosInSet(t, i))), this.accessibilityProvider.getRole && e.setAttribute("role", this.accessibilityProvider.getRole(t) ?? "treeitem");
      const n = this.accessibilityProvider.getAriaLabel(t),
        r = n && typeof n != "string" ? n : ph(n),
        o = $n(c => {
          const h = c.readObservable(r);
          h ? e.setAttribute("aria-label", h) : e.removeAttribute("aria-label");
        });
      typeof n == "string" || n && e.setAttribute("aria-label", n.get());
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
  },
  I4 = class extends ee {
    constructor(e, t) {
      super(), this.container = e, this.view = t, this.focusedIndex = -1, this.elements = [], this._onDidChangeHasFocus = this._register(new L()), this.onDidChangeHasFocus = this._onDidChangeHasFocus.event, this._onContextMenu = this._register(new L()), this.onContextMenu = this._onContextMenu.event, this._domHasFocus = !1, this._register(O(this.container, "focus", () => this.onFocus())), this._register(O(this.container, "blur", () => this.onBlur())), this._register(this.view.onDidFocus(() => this.toggleStickyScrollFocused(!1))), this._register(this.view.onKeyDown(i => this.onKeyDown(i))), this._register(this.view.onMouseDown(i => this.onMouseDown(i))), this._register(this.view.onContextMenu(i => this.handleContextMenu(i)));
    }
    get domHasFocus() {
      return this._domHasFocus;
    }
    set domHasFocus(e) {
      e !== this._domHasFocus && (this._onDidChangeHasFocus.fire(e), this._domHasFocus = e);
    }
    handleContextMenu(e) {
      const t = e.browserEvent.target;
      if (!Ys(t) && !Ks(t)) {
        this.focusedLast() && this.view.domFocus();
        return;
      }
      if (!gi(e.browserEvent)) {
        if (!this.state) throw new Error("Context menu should not be triggered when state is undefined");
        const r = this.state.stickyNodes.findIndex(o => o.node.element === e.element?.element);
        if (r === -1) throw new Error("Context menu should not be triggered when element is not in sticky scroll widget");
        this.container.focus(), this.setFocus(r);
        return;
      }
      if (!this.state || this.focusedIndex < 0) throw new Error("Context menu key should not be triggered when focus is not in sticky scroll widget");
      const s = this.state.stickyNodes[this.focusedIndex].node.element,
        n = this.elements[this.focusedIndex];
      this._onContextMenu.fire({
        element: s,
        anchor: n,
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
      !Ys(t) && !Ks(t) || (e.browserEvent.preventDefault(), e.browserEvent.stopPropagation());
    }
    updateElements(e, t) {
      if (t && t.count === 0) throw new Error("Sticky scroll state must be undefined when there are no sticky nodes");
      if (t && t.count !== e.length) throw new Error("Sticky scroll focus received illigel state");
      const i = this.focusedIndex;
      if (this.removeFocus(), this.elements = e, this.state = t, t) {
        const s = Un(i, 0, t.count - 1);
        this.setFocus(s);
      } else this.domHasFocus && this.view.domFocus();
      this.container.tabIndex = t ? 0 : -1;
    }
    setFocusedElement(e) {
      const t = this.state;
      if (!t) throw new Error("Cannot set focus when state is undefined");
      if (this.setFocus(e), !(e < t.count - 1) && t.lastNodePartiallyVisible()) {
        const i = t.stickyNodes[e];
        this.scrollNodeUnderWidget(i.endIndex + 1, t);
      }
    }
    scrollNodeUnderWidget(e, t) {
      const i = t.stickyNodes[t.count - 1],
        s = t.count > 1 ? t.stickyNodes[t.count - 2] : void 0,
        n = this.view.getElementTop(e),
        r = s ? s.position + s.height + i.height : i.height;
      this.view.scrollTop = n - r;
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
  };
function os(e) {
  let t = ss.Unknown;
  return Oo(e.browserEvent.target, "monaco-tl-twistie", "monaco-tl-row") ? t = ss.Twistie : Oo(e.browserEvent.target, "monaco-tl-contents", "monaco-tl-row") ? t = ss.Element : Oo(e.browserEvent.target, "monaco-tree-type-filter", "monaco-list") && (t = ss.Filter), {
    browserEvent: e.browserEvent,
    element: e.element ? e.element.element : null,
    target: t
  };
}
function L4(e) {
  const t = Ys(e.browserEvent.target);
  return {
    element: e.element ? e.element.element : null,
    browserEvent: e.browserEvent,
    anchor: e.anchor,
    isStickyScroll: t
  };
}
function ur(e, t) {
  t(e), e.children.forEach(i => ur(i, t));
}