var Yd = (e, t) => e - t,
  V2 = class {
    constructor(e, t) {
      this._templateId = e, this.renderers = t;
    }
    get templateId() {
      return this._templateId;
    }
    renderTemplate(e) {
      return this.renderers.map(t => t.renderTemplate(e));
    }
    renderElement(e, t, i, s) {
      let n = 0;
      for (const r of this.renderers) r.renderElement(e, t, i[n++], s);
    }
    disposeElement(e, t, i, s) {
      let n = 0;
      for (const r of this.renderers) r.disposeElement?.(e, t, i[n], s), n += 1;
    }
    disposeTemplate(e) {
      let t = 0;
      for (const i of this.renderers) i.disposeTemplate(e[t++]);
    }
  },
  G2 = class {
    constructor(e) {
      this.accessibilityProvider = e, this.templateId = "a18n";
    }
    renderTemplate(e) {
      return {
        container: e,
        disposables: new q()
      };
    }
    renderElement(e, t, i) {
      const s = this.accessibilityProvider.getAriaLabel(e),
        n = s && typeof s != "string" ? s : ph(s);
      i.disposables.add($n(o => {
        this.setAriaLabel(o.readObservable(n), i.container);
      }));
      const r = this.accessibilityProvider.getAriaLevel && this.accessibilityProvider.getAriaLevel(e);
      typeof r == "number" ? i.container.setAttribute("aria-level", `${r}`) : i.container.removeAttribute("aria-level");
    }
    setAriaLabel(e, t) {
      e ? t.setAttribute("aria-label", e) : t.removeAttribute("aria-label");
    }
    disposeElement(e, t, i, s) {
      i.disposables.clear();
    }
    disposeTemplate(e) {
      e.disposables.dispose();
    }
  },
  q2 = class {
    constructor(e, t) {
      this.list = e, this.dnd = t;
    }
    getDragElements(e) {
      const t = this.list.getSelectedElements();
      return t.indexOf(e) > -1 ? t : [e];
    }
    getDragURI(e) {
      return this.dnd.getDragURI(e);
    }
    getDragLabel(e, t) {
      if (this.dnd.getDragLabel) return this.dnd.getDragLabel(e, t);
    }
    onDragStart(e, t) {
      this.dnd.onDragStart?.(e, t);
    }
    onDragOver(e, t, i, s, n) {
      return this.dnd.onDragOver(e, t, i, s, n);
    }
    onDragLeave(e, t, i, s) {
      this.dnd.onDragLeave?.(e, t, i, s);
    }
    onDragEnd(e) {
      this.dnd.onDragEnd?.(e);
    }
    drop(e, t, i, s, n) {
      this.dnd.drop(e, t, i, s, n);
    }
    dispose() {
      this.dnd.dispose();
    }
  },
  _t = class {
    constructor(e, t, i, s, n = $2) {
      this.user = e, this._options = n, this.focus = new hr("focused"), this.anchor = new hr("anchor"), this.eventBufferer = new Wr(), this._ariaLabel = "", this.disposables = new q(), this._onDidDispose = new L(), this.onDidDispose = this._onDidDispose.event;
      const r = this._options.accessibilityProvider && this._options.accessibilityProvider.getWidgetRole ? this._options.accessibilityProvider?.getWidgetRole() : "list";
      this.selection = new I2(r !== "listbox");
      const o = [this.focus.renderer, this.selection.renderer];
      this.accessibilityProvider = n.accessibilityProvider, this.accessibilityProvider && (o.push(new G2(this.accessibilityProvider)), this.accessibilityProvider.onDidChangeActiveDescendant?.(this.onDidChangeActiveDescendant, this, this.disposables)), s = s.map(c => new V2(c.templateId, [...o, c]));
      const a = {
        ...n,
        dnd: n.dnd && new q2(this, n.dnd)
      };
      if (this.view = this.createListView(t, i, s, a), this.view.domNode.setAttribute("role", r), n.styleController) this.styleController = n.styleController(this.view.domId);else {
        const c = Ns(this.view.domNode);
        this.styleController = new U2(c, this.view.domId);
      }
      if (this.spliceable = new i2([new ba(this.focus, this.view, n.identityProvider), new ba(this.selection, this.view, n.identityProvider), new ba(this.anchor, this.view, n.identityProvider), this.view]), this.disposables.add(this.focus), this.disposables.add(this.selection), this.disposables.add(this.anchor), this.disposables.add(this.view), this.disposables.add(this._onDidDispose), this.disposables.add(new O2(this, this.view)), (typeof n.keyboardSupport != "boolean" || n.keyboardSupport) && (this.keyboardController = new Gd(this, this.view, n), this.disposables.add(this.keyboardController)), n.keyboardNavigationLabelProvider) {
        const c = n.keyboardNavigationDelegate || M2;
        this.typeNavigationController = new P2(this, this.view, n.keyboardNavigationLabelProvider, n.keyboardNavigationEventFilter ?? (() => !0), c), this.disposables.add(this.typeNavigationController);
      }
      this.mouseController = this.createMouseController(n), this.disposables.add(this.mouseController), this.onDidChangeFocus(this._onFocusChange, this, this.disposables), this.onDidChangeSelection(this._onSelectionChange, this, this.disposables), this.accessibilityProvider && (this.ariaLabel = this.accessibilityProvider.getWidgetAriaLabel()), this._options.multipleSelectionSupport !== !1 && this.view.domNode.setAttribute("aria-multiselectable", "true");
    }
    get onDidChangeFocus() {
      return x.map(this.eventBufferer.wrapEvent(this.focus.onChange), e => this.toListEvent(e), this.disposables);
    }
    get onDidChangeSelection() {
      return x.map(this.eventBufferer.wrapEvent(this.selection.onChange), e => this.toListEvent(e), this.disposables);
    }
    get domId() {
      return this.view.domId;
    }
    get onDidScroll() {
      return this.view.onDidScroll;
    }
    get onMouseClick() {
      return this.view.onMouseClick;
    }
    get onMouseDblClick() {
      return this.view.onMouseDblClick;
    }
    get onMouseMiddleClick() {
      return this.view.onMouseMiddleClick;
    }
    get onPointer() {
      return this.mouseController.onPointer;
    }
    get onMouseUp() {
      return this.view.onMouseUp;
    }
    get onMouseDown() {
      return this.view.onMouseDown;
    }
    get onMouseOver() {
      return this.view.onMouseOver;
    }
    get onMouseMove() {
      return this.view.onMouseMove;
    }
    get onMouseOut() {
      return this.view.onMouseOut;
    }
    get onTouchStart() {
      return this.view.onTouchStart;
    }
    get onTap() {
      return this.view.onTap;
    }
    get onContextMenu() {
      let e = !1;
      const t = x.chain(this.disposables.add(new ce(this.view.domNode, "keydown")).event, n => n.map(r => new Oe(r)).filter(r => e = r.keyCode === 58 || r.shiftKey && r.keyCode === 68).map(r => fe.stop(r, !0)).filter(() => !1)),
        i = x.chain(this.disposables.add(new ce(this.view.domNode, "keyup")).event, n => n.forEach(() => e = !1).map(r => new Oe(r)).filter(r => r.keyCode === 58 || r.shiftKey && r.keyCode === 68).map(r => fe.stop(r, !0)).map(({
          browserEvent: r
        }) => {
          const o = this.getFocus(),
            a = o.length ? o[0] : void 0,
            c = typeof a < "u" ? this.view.element(a) : void 0,
            h = typeof a < "u" ? this.view.domElement(a) : this.view.domNode;
          return {
            index: a,
            element: c,
            anchor: h,
            browserEvent: r
          };
        })),
        s = x.chain(this.view.onContextMenu, n => n.filter(r => !e).map(({
          element: r,
          index: o,
          browserEvent: a
        }) => ({
          element: r,
          index: o,
          anchor: new ri(oe(this.view.domNode), a),
          browserEvent: a
        })));
      return x.any(t, i, s);
    }
    get onKeyDown() {
      return this.disposables.add(new ce(this.view.domNode, "keydown")).event;
    }
    get onKeyUp() {
      return this.disposables.add(new ce(this.view.domNode, "keyup")).event;
    }
    get onKeyPress() {
      return this.disposables.add(new ce(this.view.domNode, "keypress")).event;
    }
    get onDidFocus() {
      return x.signal(this.disposables.add(new ce(this.view.domNode, "focus", !0)).event);
    }
    get onDidBlur() {
      return x.signal(this.disposables.add(new ce(this.view.domNode, "blur", !0)).event);
    }
    createListView(e, t, i, s) {
      return new x2(e, t, i, s);
    }
    createMouseController(e) {
      return new Kd(this);
    }
    updateOptions(e = {}) {
      this._options = {
        ...this._options,
        ...e
      }, this.typeNavigationController?.updateOptions(this._options), this._options.multipleSelectionController !== void 0 && (this._options.multipleSelectionSupport ? this.view.domNode.setAttribute("aria-multiselectable", "true") : this.view.domNode.removeAttribute("aria-multiselectable")), this.mouseController.updateOptions(e), this.keyboardController?.updateOptions(e), this.view.updateOptions(e);
    }
    get options() {
      return this._options;
    }
    splice(e, t, i = []) {
      if (e < 0 || e > this.view.length) throw new wi(this.user, `Invalid start index: ${e}`);
      if (t < 0) throw new wi(this.user, `Invalid delete count: ${t}`);
      t === 0 && i.length === 0 || this.eventBufferer.bufferEvents(() => this.spliceable.splice(e, t, i));
    }
    updateWidth(e) {
      this.view.updateWidth(e);
    }
    updateElementHeight(e, t) {
      this.view.updateElementHeight(e, t, null);
    }
    rerender() {
      this.view.rerender();
    }
    element(e) {
      return this.view.element(e);
    }
    indexOf(e) {
      return this.view.indexOf(e);
    }
    indexAt(e) {
      return this.view.indexAt(e);
    }
    get length() {
      return this.view.length;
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
      return this.view.getScrollTop();
    }
    set scrollTop(e) {
      this.view.setScrollTop(e);
    }
    get scrollLeft() {
      return this.view.getScrollLeft();
    }
    set scrollLeft(e) {
      this.view.setScrollLeft(e);
    }
    get scrollHeight() {
      return this.view.scrollHeight;
    }
    get renderHeight() {
      return this.view.renderHeight;
    }
    get firstVisibleIndex() {
      return this.view.firstVisibleIndex;
    }
    get firstMostlyVisibleIndex() {
      return this.view.firstMostlyVisibleIndex;
    }
    get lastVisibleIndex() {
      return this.view.lastVisibleIndex;
    }
    get ariaLabel() {
      return this._ariaLabel;
    }
    set ariaLabel(e) {
      this._ariaLabel = e, this.view.domNode.setAttribute("aria-label", e);
    }
    domFocus() {
      this.view.domNode.focus({
        preventScroll: !0
      });
    }
    layout(e, t) {
      this.view.layout(e, t);
    }
    triggerTypeNavigation() {
      this.typeNavigationController?.trigger();
    }
    setSelection(e, t) {
      for (const i of e) if (i < 0 || i >= this.length) throw new wi(this.user, `Invalid index ${i}`);
      this.selection.set(e, t);
    }
    getSelection() {
      return this.selection.get();
    }
    getSelectedElements() {
      return this.getSelection().map(e => this.view.element(e));
    }
    setAnchor(e) {
      if (typeof e > "u") {
        this.anchor.set([]);
        return;
      }
      if (e < 0 || e >= this.length) throw new wi(this.user, `Invalid index ${e}`);
      this.anchor.set([e]);
    }
    getAnchor() {
      return this.anchor.get().at(0);
    }
    getAnchorElement() {
      const e = this.getAnchor();
      return typeof e > "u" ? void 0 : this.element(e);
    }
    setFocus(e, t) {
      for (const i of e) if (i < 0 || i >= this.length) throw new wi(this.user, `Invalid index ${i}`);
      this.focus.set(e, t);
    }
    focusNext(e = 1, t = !1, i, s) {
      if (this.length === 0) return;
      const n = this.focus.get(),
        r = this.findNextIndex(n.length > 0 ? n[0] + e : 0, t, s);
      r > -1 && this.setFocus([r], i);
    }
    focusPrevious(e = 1, t = !1, i, s) {
      if (this.length === 0) return;
      const n = this.focus.get(),
        r = this.findPreviousIndex(n.length > 0 ? n[0] - e : 0, t, s);
      r > -1 && this.setFocus([r], i);
    }
    async focusNextPage(e, t) {
      let i = this.view.indexAt(this.view.getScrollTop() + this.view.renderHeight);
      i = i === 0 ? 0 : i - 1;
      const s = this.getFocus()[0];
      if (s !== i && (s === void 0 || i > s)) {
        const n = this.findPreviousIndex(i, !1, t);
        n > -1 && s !== n ? this.setFocus([n], e) : this.setFocus([i], e);
      } else {
        const n = this.view.getScrollTop();
        let r = n + this.view.renderHeight;
        i > s && (r -= this.view.elementHeight(i)), this.view.setScrollTop(r), this.view.getScrollTop() !== n && (this.setFocus([]), await Pn(0), await this.focusNextPage(e, t));
      }
    }
    async focusPreviousPage(e, t, i = () => 0) {
      let s;
      const n = i(),
        r = this.view.getScrollTop() + n;
      r === 0 ? s = this.view.indexAt(r) : s = this.view.indexAfter(r - 1);
      const o = this.getFocus()[0];
      if (o !== s && (o === void 0 || o >= s)) {
        const a = this.findNextIndex(s, !1, t);
        a > -1 && o !== a ? this.setFocus([a], e) : this.setFocus([s], e);
      } else {
        const a = r;
        this.view.setScrollTop(r - this.view.renderHeight - n), this.view.getScrollTop() + i() !== a && (this.setFocus([]), await Pn(0), await this.focusPreviousPage(e, t, i));
      }
    }
    focusLast(e, t) {
      if (this.length === 0) return;
      const i = this.findPreviousIndex(this.length - 1, !1, t);
      i > -1 && this.setFocus([i], e);
    }
    focusFirst(e, t) {
      this.focusNth(0, e, t);
    }
    focusNth(e, t, i) {
      if (this.length === 0) return;
      const s = this.findNextIndex(e, !1, i);
      s > -1 && this.setFocus([s], t);
    }
    findNextIndex(e, t = !1, i) {
      for (let s = 0; s < this.length; s++) {
        if (e >= this.length && !t) return -1;
        if (e = e % this.length, !i || i(this.element(e))) return e;
        e++;
      }
      return -1;
    }
    findPreviousIndex(e, t = !1, i) {
      for (let s = 0; s < this.length; s++) {
        if (e < 0 && !t) return -1;
        if (e = (this.length + e % this.length) % this.length, !i || i(this.element(e))) return e;
        e--;
      }
      return -1;
    }
    getFocus() {
      return this.focus.get();
    }
    getFocusedElements() {
      return this.getFocus().map(e => this.view.element(e));
    }
    reveal(e, t, i = 0) {
      if (e < 0 || e >= this.length) throw new wi(this.user, `Invalid index ${e}`);
      const s = this.view.getScrollTop(),
        n = this.view.elementTop(e),
        r = this.view.elementHeight(e);
      if (Or(t)) {
        const o = r - this.view.renderHeight + i;
        this.view.setScrollTop(o * Un(t, 0, 1) + n - i);
      } else {
        const o = n + r,
          a = s + this.view.renderHeight;
        n < s + i && o >= a || (n < s + i || o >= a && r >= this.view.renderHeight ? this.view.setScrollTop(n - i) : o >= a && this.view.setScrollTop(o - this.view.renderHeight));
      }
    }
    getRelativeTop(e, t = 0) {
      if (e < 0 || e >= this.length) throw new wi(this.user, `Invalid index ${e}`);
      const i = this.view.getScrollTop(),
        s = this.view.elementTop(e),
        n = this.view.elementHeight(e);
      if (s < i + t || s + n > i + this.view.renderHeight) return null;
      const r = n - this.view.renderHeight + t;
      return Math.abs((i + t - s) / r);
    }
    isDOMFocused() {
      return Is(this.view.domNode);
    }
    getHTMLElement() {
      return this.view.domNode;
    }
    getScrollableElement() {
      return this.view.scrollableElementDomNode;
    }
    getElementID(e) {
      return this.view.getElementDomId(e);
    }
    getElementTop(e) {
      return this.view.elementTop(e);
    }
    style(e) {
      this.styleController.style(e);
    }
    toListEvent({
      indexes: e,
      browserEvent: t
    }) {
      return {
        indexes: e,
        elements: e.map(i => this.view.element(i)),
        browserEvent: t
      };
    }
    _onFocusChange() {
      const e = this.focus.get();
      this.view.domNode.classList.toggle("element-focused", e.length > 0), this.onDidChangeActiveDescendant();
    }
    onDidChangeActiveDescendant() {
      const e = this.focus.get();
      if (e.length > 0) {
        let t;
        this.accessibilityProvider?.getActiveDescendantId && (t = this.accessibilityProvider.getActiveDescendantId(this.view.element(e[0]))), this.view.domNode.setAttribute("aria-activedescendant", t || this.view.getElementDomId(e[0]));
      } else this.view.domNode.removeAttribute("aria-activedescendant");
    }
    _onSelectionChange() {
      const e = this.selection.get();
      this.view.domNode.classList.toggle("selection-none", e.length === 0), this.view.domNode.classList.toggle("selection-single", e.length === 1), this.view.domNode.classList.toggle("selection-multiple", e.length > 1);
    }
    dispose() {
      this._onDidDispose.fire(), this.disposables.dispose(), this._onDidDispose.dispose();
    }
  };
pe([ve], _t.prototype, "onDidChangeFocus", null), pe([ve], _t.prototype, "onDidChangeSelection", null), pe([ve], _t.prototype, "onContextMenu", null), pe([ve], _t.prototype, "onKeyDown", null), pe([ve], _t.prototype, "onKeyUp", null), pe([ve], _t.prototype, "onKeyPress", null), pe([ve], _t.prototype, "onDidFocus", null), pe([ve], _t.prototype, "onDidBlur", null);