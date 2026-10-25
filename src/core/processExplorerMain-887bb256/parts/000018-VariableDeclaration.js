var A2 = class {
    constructor(e) {
      e?.getSetSize ? this.getSetSize = e.getSetSize.bind(e) : this.getSetSize = (t, i, s) => s, e?.getPosInSet ? this.getPosInSet = e.getPosInSet.bind(e) : this.getPosInSet = (t, i) => i + 1, e?.getRole ? this.getRole = e.getRole.bind(e) : this.getRole = t => "listitem", e?.isChecked ? this.isChecked = e.isChecked.bind(e) : this.isChecked = t => {};
    }
  },
  it = class Bu {
    constructor(t, i, s, n = wt) {
      if (this.virtualDelegate = i, this.domId = `list_id_${++Bu.InstanceCount}`, this.renderers = new Map(), this.renderWidth = 0, this._scrollHeight = 0, this.disposables = new q(), this.scrollableElementUpdateDisposable = this.disposables.add(new De()), this.scrollableElementWidthDelayer = new co(50), this.splicing = !1, this.dragOverAnimationDisposable = this.disposables.add(new De()), this.dragOverAnimationStopDisposable = this.disposables.add(new De()), this.dragOverMouseY = 0, this.canDrop = !1, this.currentDragFeedbackDisposable = this.disposables.add(new De()), this.onDragLeaveTimeout = this.disposables.add(new De()), this.currentSelectionDisposable = this.disposables.add(new De()), this._onDidChangeContentHeight = new L(), this._onDidChangeContentWidth = new L(), this.onDidChangeContentHeight = x.latch(this._onDidChangeContentHeight.event, void 0, this.disposables), this.onDidChangeContentWidth = x.latch(this._onDidChangeContentWidth.event, void 0, this.disposables), this._horizontalScrolling = !1, n.horizontalScrolling && n.supportDynamicHeights) throw new Error("Horizontal scrolling and dynamic heights not supported simultaneously");
      this.items = [], this.itemId = 0, this.rangeMap = this.createRangeMap(n.paddingTop ?? 0);
      for (const o of s) this.renderers.set(o.templateId, o);
      if (this.cache = this.disposables.add(new C2(this.renderers)), this.lastRenderTop = 0, this.lastRenderHeight = 0, this.domNode = document.createElement("div"), this.domNode.className = "monaco-list", this.domNode.classList.add(this.domId), this.domNode.tabIndex = 0, this.domNode.classList.toggle("mouse-support", typeof n.mouseSupport == "boolean" ? n.mouseSupport : !0), this._horizontalScrolling = n.horizontalScrolling ?? wt.horizontalScrolling, this.domNode.classList.toggle("horizontal-scrolling", this._horizontalScrolling), this.paddingBottom = typeof n.paddingBottom > "u" ? 0 : n.paddingBottom, this.itemGap = typeof n.itemGap > "u" ? 0 : n.itemGap, this.accessibilityProvider = new A2(n.accessibilityProvider), this.rowsContainer = document.createElement("div"), this.rowsContainer.className = "monaco-list-rows", (n.transformOptimization ?? wt.transformOptimization) && (this.rowsContainer.style.transform = "translate3d(0px, 0px, 0px)", this.rowsContainer.style.overflow = "hidden", this.rowsContainer.style.contain = "strict"), this.disposables.add(qn.addTarget(this.rowsContainer)), this.scrollable = this.disposables.add(new Fd({
        forceIntegerValues: !0,
        smoothScrollDuration: n.smoothScrolling ?? !1 ? 125 : 0,
        scheduleAtNextAnimationFrame: o => Vt(oe(this.domNode), o)
      })), this.scrollableElement = this.disposables.add(new b2(this.rowsContainer, {
        alwaysConsumeMouseWheel: n.alwaysConsumeMouseWheel ?? wt.alwaysConsumeMouseWheel,
        horizontal: 1,
        vertical: n.verticalScrollMode ?? wt.verticalScrollMode,
        useShadows: n.useShadows ?? wt.useShadows,
        mouseWheelScrollSensitivity: n.mouseWheelScrollSensitivity,
        fastScrollSensitivity: n.fastScrollSensitivity,
        scrollByPage: n.scrollByPage
      }, this.scrollable)), this.domNode.appendChild(this.scrollableElement.getDomNode()), t.appendChild(this.domNode), this.scrollableElement.onScroll(this.onScroll, this, this.disposables), this.disposables.add(O(this.rowsContainer, Ve.Change, o => this.onTouchChange(o))), this.disposables.add(O(this.scrollableElement.getDomNode(), "scroll", o => {
        const a = o.target,
          c = a.scrollTop;
        a.scrollTop = 0, n.scrollToActiveElement && this.setScrollTop(this.scrollTop + c);
      })), this.disposables.add(O(this.domNode, "dragover", o => this.onDragOver(this.toDragEvent(o)))), this.disposables.add(O(this.domNode, "drop", o => this.onDrop(this.toDragEvent(o)))), this.disposables.add(O(this.domNode, "dragleave", o => this.onDragLeave(this.toDragEvent(o)))), this.disposables.add(O(this.domNode, "dragend", o => this.onDragEnd(o))), n.userSelection) {
        if (n.dnd) throw new Error("DND and user selection cannot be used simultaneously");
        this.disposables.add(O(this.domNode, "mousedown", o => this.onPotentialSelectionStart(o)));
      }
      this.setRowLineHeight = n.setRowLineHeight ?? wt.setRowLineHeight, this.setRowHeight = n.setRowHeight ?? wt.setRowHeight, this.supportDynamicHeights = n.supportDynamicHeights ?? wt.supportDynamicHeights, this.dnd = n.dnd ?? this.disposables.add(wt.dnd), this.layout(n.initialSize?.height, n.initialSize?.width), n.scrollToActiveElement && this._setupFocusObserver(t);
    }
    get contentHeight() {
      return this.rangeMap.size;
    }
    get contentWidth() {
      return this.scrollWidth ?? 0;
    }
    get onDidScroll() {
      return this.scrollableElement.onScroll;
    }
    get onWillScroll() {
      return this.scrollableElement.onWillScroll;
    }
    get containerDomNode() {
      return this.rowsContainer;
    }
    get scrollableElementDomNode() {
      return this.scrollableElement.getDomNode();
    }
    get horizontalScrolling() {
      return this._horizontalScrolling;
    }
    set horizontalScrolling(t) {
      if (t !== this._horizontalScrolling) {
        if (t && this.supportDynamicHeights) throw new Error("Horizontal scrolling and dynamic heights not supported simultaneously");
        if (this._horizontalScrolling = t, this.domNode.classList.toggle("horizontal-scrolling", this._horizontalScrolling), this._horizontalScrolling) {
          for (const i of this.items) this.measureItemWidth(i);
          this.updateScrollWidth(), this.scrollableElement.setScrollDimensions({
            width: Po(this.domNode)
          }), this.rowsContainer.style.width = `${Math.max(this.scrollWidth || 0, this.renderWidth)}px`;
        } else this.scrollableElementWidthDelayer.cancel(), this.scrollableElement.setScrollDimensions({
          width: this.renderWidth,
          scrollWidth: this.renderWidth
        }), this.rowsContainer.style.width = "";
      }
    }
    _setupFocusObserver(t) {
      this.disposables.add(O(t, "focus", () => {
        const i = Qi();
        this.activeElement !== i && i !== null && (this.activeElement = i, this._scrollToActiveElement(this.activeElement, t));
      }, !0));
    }
    _scrollToActiveElement(t, i) {
      const s = i.getBoundingClientRect(),
        r = t.getBoundingClientRect().top - s.top;
      r < 0 && this.setScrollTop(this.scrollTop + r);
    }
    updateOptions(t) {
      if (t.paddingBottom !== void 0 && (this.paddingBottom = t.paddingBottom, this.scrollableElement.setScrollDimensions({
        scrollHeight: this.scrollHeight
      })), t.smoothScrolling !== void 0 && this.scrollable.setSmoothScrollDuration(t.smoothScrolling ? 125 : 0), t.horizontalScrolling !== void 0 && (this.horizontalScrolling = t.horizontalScrolling), t.itemGap !== void 0 && t.itemGap !== this.itemGap) {
        this.itemGap = t.itemGap;
        const s = this.items.slice();
        this.rangeMap = this.createRangeMap(this.rangeMap.paddingTop), this._splice(0, s.length, s.map(n => n.element));
      }
      let i;
      if (t.scrollByPage !== void 0 && (i = {
        ...(i ?? {}),
        scrollByPage: t.scrollByPage
      }), t.mouseWheelScrollSensitivity !== void 0 && (i = {
        ...(i ?? {}),
        mouseWheelScrollSensitivity: t.mouseWheelScrollSensitivity
      }), t.fastScrollSensitivity !== void 0 && (i = {
        ...(i ?? {}),
        fastScrollSensitivity: t.fastScrollSensitivity
      }), i && this.scrollableElement.updateOptions(i), t.paddingTop !== void 0 && t.paddingTop !== this.rangeMap.paddingTop) {
        const s = this.getRenderRange(this.lastRenderTop, this.lastRenderHeight),
          n = t.paddingTop - this.rangeMap.paddingTop;
        this.rangeMap.paddingTop = t.paddingTop, this.render(s, Math.max(0, this.lastRenderTop + n), this.lastRenderHeight, void 0, void 0, !0), this.setScrollTop(this.lastRenderTop), this.eventuallyUpdateScrollDimensions(), this.supportDynamicHeights && this._rerender(this.lastRenderTop, this.lastRenderHeight);
      }
    }
    delegateScrollFromMouseWheelEvent(t) {
      this.scrollableElement.delegateScrollFromMouseWheelEvent(t);
    }
    delegateVerticalScrollbarPointerDown(t) {
      this.scrollableElement.delegateVerticalScrollbarPointerDown(t);
    }
    updateElementHeight(t, i, s) {
      if (t < 0 || t >= this.items.length) return;
      const n = this.items[t].size;
      if (typeof i > "u") {
        if (!this.supportDynamicHeights) {
          console.warn("Dynamic heights not supported", new Error().stack);
          return;
        }
        this.items[t].lastDynamicHeightWidth = void 0, i = n + this.probeDynamicHeight(t);
      }
      if (n === i) return;
      const r = this.getRenderRange(this.lastRenderTop, this.lastRenderHeight);
      let o = 0;
      t < r.start || s !== null && s > t && s < r.end ? o = i - n : o = 0;
      const a = this.itemGap > 0 ? i + this.itemGap : i;
      this.rangeMap.splice(t, 1, [{
        size: a
      }]), this.items[t].size = i, this.render(r, Math.max(0, this.lastRenderTop + o), this.lastRenderHeight, void 0, void 0, !0), this.setScrollTop(this.lastRenderTop), this.eventuallyUpdateScrollDimensions(), this.supportDynamicHeights ? this._rerender(this.lastRenderTop, this.lastRenderHeight) : this._onDidChangeContentHeight.fire(this.contentHeight);
    }
    createRangeMap(t) {
      return new S2(t);
    }
    splice(t, i, s = []) {
      if (this.splicing) throw new Error("Can't run recursive splices.");
      this.splicing = !0;
      try {
        return this._splice(t, i, s);
      } finally {
        this.splicing = !1, this._onDidChangeContentHeight.fire(this.contentHeight);
      }
    }
    _splice(t, i, s = []) {
      const n = this.getRenderRange(this.lastRenderTop, this.lastRenderHeight),
        r = {
          start: t,
          end: t + i
        },
        o = Ge.intersect(n, r),
        a = new Map();
      for (let w = o.end - 1; w >= o.start; w--) {
        const S = this.items[w];
        if (S.dragStartDisposable.dispose(), S.checkedDisposable.dispose(), S.row) {
          let I = a.get(S.templateId);
          I || (I = [], a.set(S.templateId, I));
          const P = this.renderers.get(S.templateId);
          P && P.disposeElement && P.disposeElement(S.element, w, S.row.templateData, S.size), I.unshift(S.row);
        }
        S.row = null, S.stale = !0;
      }
      const c = {
          start: t + i,
          end: this.items.length
        },
        h = Ge.intersect(c, n),
        d = Ge.relativeComplement(c, n),
        u = s.map(w => ({
          id: String(this.itemId++),
          element: w,
          templateId: this.virtualDelegate.getTemplateId(w),
          size: this.virtualDelegate.getHeight(w),
          width: void 0,
          hasDynamicHeight: !!this.virtualDelegate.hasDynamicHeight && this.virtualDelegate.hasDynamicHeight(w),
          lastDynamicHeightWidth: void 0,
          row: null,
          uri: void 0,
          dropTarget: !1,
          dragStartDisposable: ee.None,
          checkedDisposable: ee.None,
          stale: !1
        }));
      let f;
      if (t === 0 && i >= this.items.length) {
        if (this.rangeMap = this.createRangeMap(this.rangeMap.paddingTop), this.itemGap > 0) {
          const w = u.map(S => ({
            ...S,
            size: S.size + this.itemGap
          }));
          if (w.length > 0) {
            const S = w[w.length - 1];
            w[w.length - 1] = {
              ...S,
              size: S.size - this.itemGap
            };
          }
          this.rangeMap.splice(0, 0, w);
        } else this.rangeMap.splice(0, 0, u);
        f = this.items, this.items = u;
      } else {
        if (this.itemGap > 0) {
          const w = u.map(S => ({
            ...S,
            size: S.size + this.itemGap
          }));
          if (w.length > 0 && t + w.length === this.items.length + w.length) {
            const S = w[w.length - 1];
            w[w.length - 1] = {
              ...S,
              size: S.size - this.itemGap
            };
          }
          this.rangeMap.splice(t, i, w);
        } else this.rangeMap.splice(t, i, u);
        f = Rr(this.items, t, i, u);
      }
      const p = s.length - i,
        m = this.getRenderRange(this.lastRenderTop, this.lastRenderHeight),
        _ = ma(h, p),
        v = Ge.intersect(m, _);
      for (let w = v.start; w < v.end; w++) this.updateItemInDOM(this.items[w], w);
      const y = Ge.relativeComplement(_, m);
      for (const w of y) for (let S = w.start; S < w.end; S++) this.removeItemFromDOM(S);
      const C = d.map(w => ma(w, p)),
        E = [{
          start: t,
          end: t + s.length
        }, ...C].map(w => Ge.intersect(m, w)).reverse();
      for (const w of E) for (let S = w.end - 1; S >= w.start; S--) {
        const I = this.items[S],
          j = a.get(I.templateId)?.pop();
        this.insertItemInDOM(S, j);
      }
      for (const w of a.values()) for (const S of w) this.cache.release(S);
      return this.eventuallyUpdateScrollDimensions(), this.supportDynamicHeights && this._rerender(this.scrollTop, this.renderHeight), f.map(w => w.element);
    }
    eventuallyUpdateScrollDimensions() {
      this._scrollHeight = this.contentHeight, this.rowsContainer.style.height = `${this._scrollHeight}px`, this.scrollableElementUpdateDisposable.value || (this.scrollableElementUpdateDisposable.value = Vt(oe(this.domNode), () => {
        this.scrollableElement.setScrollDimensions({
          scrollHeight: this.scrollHeight
        }), this.updateScrollWidth(), this.scrollableElementUpdateDisposable.clear();
      }));
    }
    eventuallyUpdateScrollWidth() {
      if (!this.horizontalScrolling) {
        this.scrollableElementWidthDelayer.cancel();
        return;
      }
      this.scrollableElementWidthDelayer.trigger(() => this.updateScrollWidth());
    }
    updateScrollWidth() {
      if (!this.horizontalScrolling) return;
      let t = 0;
      for (const i of this.items) typeof i.width < "u" && (t = Math.max(t, i.width));
      this.scrollWidth = t, this.scrollableElement.setScrollDimensions({
        scrollWidth: t === 0 ? 0 : t + 10
      }), this._onDidChangeContentWidth.fire(this.scrollWidth);
    }
    updateWidth(t) {
      if (!this.horizontalScrolling || typeof this.scrollWidth > "u") return;
      const i = this.items[t];
      this.measureItemWidth(i), typeof i.width < "u" && i.width > this.scrollWidth && (this.scrollWidth = i.width, this.scrollableElement.setScrollDimensions({
        scrollWidth: this.scrollWidth + 10
      }), this._onDidChangeContentWidth.fire(this.scrollWidth));
    }
    rerender() {
      if (this.supportDynamicHeights) {
        for (const t of this.items) t.lastDynamicHeightWidth = void 0;
        this._rerender(this.lastRenderTop, this.lastRenderHeight);
      }
    }
    get length() {
      return this.items.length;
    }
    get renderHeight() {
      return this.scrollableElement.getScrollDimensions().height;
    }
    get firstVisibleIndex() {
      return this.getVisibleRange(this.lastRenderTop, this.lastRenderHeight).start;
    }
    get firstMostlyVisibleIndex() {
      const t = this.firstVisibleIndex,
        i = this.rangeMap.positionAt(t),
        s = this.rangeMap.positionAt(t + 1);
      return s !== -1 && (s - i) / 2 + i < this.scrollTop ? t + 1 : t;
    }
    get lastVisibleIndex() {
      return this.getRenderRange(this.lastRenderTop, this.lastRenderHeight).end - 1;
    }
    element(t) {
      return this.items[t].element;
    }
    indexOf(t) {
      return this.items.findIndex(i => i.element === t);
    }
    domElement(t) {
      const i = this.items[t].row;
      return i && i.domNode;
    }
    elementHeight(t) {
      return this.items[t].size;
    }
    elementTop(t) {
      return this.rangeMap.positionAt(t);
    }
    indexAt(t) {
      return this.rangeMap.indexAt(t);
    }
    indexAfter(t) {
      return this.rangeMap.indexAfter(t);
    }
    layout(t, i) {
      const s = {
        height: typeof t == "number" ? t : J0(this.domNode)
      };
      this.scrollableElementUpdateDisposable.value && (this.scrollableElementUpdateDisposable.clear(), s.scrollHeight = this.scrollHeight), this.scrollableElement.setScrollDimensions(s), typeof i < "u" && (this.renderWidth = i, this.supportDynamicHeights && this._rerender(this.scrollTop, this.renderHeight)), this.horizontalScrolling && this.scrollableElement.setScrollDimensions({
        width: typeof i == "number" ? i : Po(this.domNode)
      });
    }
    render(t, i, s, n, r, o = !1) {
      const a = this.getRenderRange(i, s),
        c = Ge.relativeComplement(a, t).reverse(),
        h = Ge.relativeComplement(t, a);
      if (o) {
        const d = Ge.intersect(t, a);
        for (let u = d.start; u < d.end; u++) this.updateItemInDOM(this.items[u], u);
      }
      this.cache.transact(() => {
        for (const d of h) for (let u = d.start; u < d.end; u++) this.removeItemFromDOM(u);
        for (const d of c) for (let u = d.end - 1; u >= d.start; u--) this.insertItemInDOM(u);
      }), n !== void 0 && (this.rowsContainer.style.left = `-${n}px`), this.rowsContainer.style.top = `-${i}px`, this.horizontalScrolling && r !== void 0 && (this.rowsContainer.style.width = `${Math.max(r, this.renderWidth)}px`), this.lastRenderTop = i, this.lastRenderHeight = s;
    }
    insertItemInDOM(t, i) {
      const s = this.items[t];
      if (!s.row) if (i) s.row = i, s.stale = !0;else {
        const c = this.cache.alloc(s.templateId);
        s.row = c.row, s.stale ||= c.isReusingConnectedDomNode;
      }
      const n = this.accessibilityProvider.getRole(s.element) || "listitem";
      s.row.domNode.setAttribute("role", n);
      const r = this.accessibilityProvider.isChecked(s.element);
      if (typeof r == "boolean") s.row.domNode.setAttribute("aria-checked", String(!!r));else if (r) {
        const c = h => s.row.domNode.setAttribute("aria-checked", String(!!h));
        c(r.value), s.checkedDisposable = r.onDidChange(() => c(r.value));
      }
      if (s.stale || !s.row.domNode.parentElement) {
        const c = this.items.at(t + 1)?.row?.domNode ?? null;
        (s.row.domNode.parentElement !== this.rowsContainer || s.row.domNode.nextElementSibling !== c) && this.rowsContainer.insertBefore(s.row.domNode, c), s.stale = !1;
      }
      this.updateItemInDOM(s, t);
      const o = this.renderers.get(s.templateId);
      if (!o) throw new Error(`No renderer found for template id ${s.templateId}`);
      o?.renderElement(s.element, t, s.row.templateData, s.size);
      const a = this.dnd.getDragURI(s.element);
      s.dragStartDisposable.dispose(), s.row.domNode.draggable = !!a, a && (s.dragStartDisposable = O(s.row.domNode, "dragstart", c => this.onDragStart(s.element, a, c))), this.horizontalScrolling && (this.measureItemWidth(s), this.eventuallyUpdateScrollWidth());
    }
    measureItemWidth(t) {
      if (!t.row || !t.row.domNode) return;
      t.row.domNode.style.width = "fit-content", t.width = Po(t.row.domNode);
      const i = oe(t.row.domNode).getComputedStyle(t.row.domNode);
      i.paddingLeft && (t.width += parseFloat(i.paddingLeft)), i.paddingRight && (t.width += parseFloat(i.paddingRight)), t.row.domNode.style.width = "";
    }
    updateItemInDOM(t, i) {
      t.row.domNode.style.top = `${this.elementTop(i)}px`, this.setRowHeight && (t.row.domNode.style.height = `${t.size}px`), this.setRowLineHeight && (t.row.domNode.style.lineHeight = `${t.size}px`), t.row.domNode.setAttribute("data-index", `${i}`), t.row.domNode.setAttribute("data-last-element", i === this.length - 1 ? "true" : "false"), t.row.domNode.setAttribute("data-parity", i % 2 === 0 ? "even" : "odd"), t.row.domNode.setAttribute("aria-setsize", String(this.accessibilityProvider.getSetSize(t.element, i, this.length))), t.row.domNode.setAttribute("aria-posinset", String(this.accessibilityProvider.getPosInSet(t.element, i))), t.row.domNode.setAttribute("id", this.getElementDomId(i)), t.row.domNode.classList.toggle("drop-target", t.dropTarget);
    }
    removeItemFromDOM(t) {
      const i = this.items[t];
      if (i.dragStartDisposable.dispose(), i.checkedDisposable.dispose(), i.row) {
        const s = this.renderers.get(i.templateId);
        s && s.disposeElement && s.disposeElement(i.element, t, i.row.templateData, i.size), this.cache.release(i.row), i.row = null;
      }
      this.horizontalScrolling && this.eventuallyUpdateScrollWidth();
    }
    getScrollTop() {
      return this.scrollableElement.getScrollPosition().scrollTop;
    }
    setScrollTop(t, i) {
      this.scrollableElementUpdateDisposable.value && (this.scrollableElementUpdateDisposable.clear(), this.scrollableElement.setScrollDimensions({
        scrollHeight: this.scrollHeight
      })), this.scrollableElement.setScrollPosition({
        scrollTop: t,
        reuseAnimation: i
      });
    }
    getScrollLeft() {
      return this.scrollableElement.getScrollPosition().scrollLeft;
    }
    setScrollLeft(t) {
      this.scrollableElementUpdateDisposable.value && (this.scrollableElementUpdateDisposable.clear(), this.scrollableElement.setScrollDimensions({
        scrollWidth: this.scrollWidth
      })), this.scrollableElement.setScrollPosition({
        scrollLeft: t
      });
    }
    get scrollTop() {
      return this.getScrollTop();
    }
    set scrollTop(t) {
      this.setScrollTop(t);
    }
    get scrollHeight() {
      return this._scrollHeight + (this.horizontalScrolling ? 10 : 0) + this.paddingBottom;
    }
    get onMouseClick() {
      return x.map(this.disposables.add(new ce(this.domNode, "click")).event, t => this.toMouseEvent(t), this.disposables);
    }
    get onMouseDblClick() {
      return x.map(this.disposables.add(new ce(this.domNode, "dblclick")).event, t => this.toMouseEvent(t), this.disposables);
    }
    get onMouseMiddleClick() {
      return x.filter(x.map(this.disposables.add(new ce(this.domNode, "auxclick")).event, t => this.toMouseEvent(t), this.disposables), t => t.browserEvent.button === 1, this.disposables);
    }
    get onMouseUp() {
      return x.map(this.disposables.add(new ce(this.domNode, "mouseup")).event, t => this.toMouseEvent(t), this.disposables);
    }
    get onMouseDown() {
      return x.map(this.disposables.add(new ce(this.domNode, "mousedown")).event, t => this.toMouseEvent(t), this.disposables);
    }
    get onMouseOver() {
      return x.map(this.disposables.add(new ce(this.domNode, "mouseover")).event, t => this.toMouseEvent(t), this.disposables);
    }
    get onMouseMove() {
      return x.map(this.disposables.add(new ce(this.domNode, "mousemove")).event, t => this.toMouseEvent(t), this.disposables);
    }
    get onMouseOut() {
      return x.map(this.disposables.add(new ce(this.domNode, "mouseout")).event, t => this.toMouseEvent(t), this.disposables);
    }
    get onContextMenu() {
      return x.any(x.map(this.disposables.add(new ce(this.domNode, "contextmenu")).event, t => this.toMouseEvent(t), this.disposables), x.map(this.disposables.add(new ce(this.domNode, Ve.Contextmenu)).event, t => this.toGestureEvent(t), this.disposables));
    }
    get onTouchStart() {
      return x.map(this.disposables.add(new ce(this.domNode, "touchstart")).event, t => this.toTouchEvent(t), this.disposables);
    }
    get onTap() {
      return x.map(this.disposables.add(new ce(this.rowsContainer, Ve.Tap)).event, t => this.toGestureEvent(t), this.disposables);
    }
    toMouseEvent(t) {
      const i = this.getItemIndexFromEventTarget(t.target || null),
        s = typeof i > "u" ? void 0 : this.items[i],
        n = s && s.element;
      return {
        browserEvent: t,
        index: i,
        element: n
      };
    }
    toTouchEvent(t) {
      const i = this.getItemIndexFromEventTarget(t.target || null),
        s = typeof i > "u" ? void 0 : this.items[i],
        n = s && s.element;
      return {
        browserEvent: t,
        index: i,
        element: n
      };
    }
    toGestureEvent(t) {
      const i = this.getItemIndexFromEventTarget(t.initialTarget || null),
        s = typeof i > "u" ? void 0 : this.items[i],
        n = s && s.element;
      return {
        browserEvent: t,
        index: i,
        element: n
      };
    }
    toDragEvent(t) {
      const i = this.getItemIndexFromEventTarget(t.target || null),
        s = typeof i > "u" ? void 0 : this.items[i],
        n = s && s.element,
        r = this.getTargetSector(t, i);
      return {
        browserEvent: t,
        index: i,
        element: n,
        sector: r
      };
    }
    onScroll(t) {
      try {
        const i = this.getRenderRange(this.lastRenderTop, this.lastRenderHeight);
        this.render(i, t.scrollTop, t.height, t.scrollLeft, t.scrollWidth), this.supportDynamicHeights && this._rerender(t.scrollTop, t.height, t.inSmoothScrolling);
      } catch (i) {
        throw console.error("Got bad scroll event:", t), i;
      }
    }
    onTouchChange(t) {
      t.preventDefault(), t.stopPropagation(), this.scrollTop -= t.translationY;
    }
    onDragStart(t, i, s) {
      if (!s.dataTransfer) return;
      const n = this.dnd.getDragElements(t);
      s.dataTransfer.effectAllowed = "copyMove", s.dataTransfer.setData(qh.TEXT, i);
      let r;
      this.dnd.getDragLabel && (r = this.dnd.getDragLabel(n, s)), typeof r > "u" && (r = String(n.length)), D2(s, this.domNode, r, [this.domId]), this.domNode.classList.add("dragging"), this.currentDragData = new va(n), Si.CurrentDragAndDropData = new E2(n), this.dnd.onDragStart?.(this.currentDragData, s);
    }
    onPotentialSelectionStart(t) {
      const i = W0(this.domNode),
        s = new q();
      this.currentSelectionDisposable.value = s;
      const n = s.add(new q());
      n.add(O(this.domNode, "selectstart", () => {
        n.add(O(i, "mousemove", r => {
          i.getSelection()?.isCollapsed === !1 && this.setupDragAndDropScrollTopAnimation(r);
        })), s.add(re(() => {
          const r = this.getRenderRange(this.lastRenderTop, this.lastRenderHeight);
          this.currentSelectionBounds = void 0, this.render(r, this.lastRenderTop, this.lastRenderHeight, void 0, void 0);
        })), s.add(O(i, "selectionchange", () => {
          const r = i.getSelection();
          if (!r || r.isCollapsed) {
            n.isDisposed && s.dispose();
            return;
          }
          let o = this.getIndexOfListElement(r.anchorNode),
            a = this.getIndexOfListElement(r.focusNode);
          o !== void 0 && a !== void 0 && (a < o && ([o, a] = [a, o]), this.currentSelectionBounds = {
            start: o,
            end: a
          });
        }));
      })), n.add(O(i, "mouseup", () => {
        n.dispose(), this.teardownDragAndDropScrollTopAnimation(), i.getSelection()?.isCollapsed !== !1 && s.dispose();
      }));
    }
    getIndexOfListElement(t) {
      if (!(!t || !this.domNode.contains(t))) for (; t && t !== this.domNode;) {
        if (t.dataset?.index) return Number(t.dataset.index);
        t = t.parentElement;
      }
    }
    onDragOver(t) {
      if (t.browserEvent.preventDefault(), this.onDragLeaveTimeout.clear(), Si.CurrentDragAndDropData && Si.CurrentDragAndDropData.getData() === "vscode-ui" || (this.setupDragAndDropScrollTopAnimation(t.browserEvent), !t.browserEvent.dataTransfer)) return !1;
      if (!this.currentDragData) if (Si.CurrentDragAndDropData) this.currentDragData = Si.CurrentDragAndDropData;else {
        if (!t.browserEvent.dataTransfer.types) return !1;
        this.currentDragData = new k2();
      }
      const i = this.dnd.onDragOver(this.currentDragData, t.element, t.index, t.sector, t.browserEvent);
      if (this.canDrop = typeof i == "boolean" ? i : i.accept, !this.canDrop) return this.currentDragFeedback = void 0, this.currentDragFeedbackDisposable.clear(), !1;
      t.browserEvent.dataTransfer.dropEffect = typeof i != "boolean" && i.effect?.type === 0 ? "copy" : "move";
      let s;
      typeof i != "boolean" && i.feedback ? s = i.feedback : typeof t.index > "u" ? s = [-1] : s = [t.index], s = Ir(s).filter(r => r >= -1 && r < this.length).sort((r, o) => r - o), s = s[0] === -1 ? [-1] : s;
      let n = typeof i != "boolean" && i.effect && i.effect.position ? i.effect.position : "drop-target";
      if (T2(this.currentDragFeedback, s) && this.currentDragFeedbackPosition === n) return !0;
      if (this.currentDragFeedback = s, this.currentDragFeedbackPosition = n, this.currentDragFeedbackDisposable.clear(), s[0] === -1) this.domNode.classList.add(n), this.rowsContainer.classList.add(n), this.currentDragFeedbackDisposable.value = re(() => {
        this.domNode.classList.remove(n), this.rowsContainer.classList.remove(n);
      });else {
        if (s.length > 1 && n !== "drop-target") throw new Error("Can't use multiple feedbacks with position different than 'over'");
        n === "drop-target-after" && s[0] < this.length - 1 && (s[0] += 1, n = "drop-target-before");
        for (const r of s) {
          const o = this.items[r];
          o.dropTarget = !0, o.row?.domNode.classList.add(n);
        }
        this.currentDragFeedbackDisposable.value = re(() => {
          for (const r of s) {
            const o = this.items[r];
            o.dropTarget = !1, o.row?.domNode.classList.remove(n);
          }
        });
      }
      return !0;
    }
    onDragLeave(t) {
      this.onDragLeaveTimeout.value = On(() => this.clearDragOverFeedback(), 100), this.currentDragData && this.dnd.onDragLeave?.(this.currentDragData, t.element, t.index, t.browserEvent);
    }
    onDrop(t) {
      if (!this.canDrop) return;
      const i = this.currentDragData;
      this.teardownDragAndDropScrollTopAnimation(), this.clearDragOverFeedback(), this.domNode.classList.remove("dragging"), this.currentDragData = void 0, Si.CurrentDragAndDropData = void 0, !(!i || !t.browserEvent.dataTransfer) && (t.browserEvent.preventDefault(), i.update(t.browserEvent.dataTransfer), this.dnd.drop(i, t.element, t.index, t.sector, t.browserEvent));
    }
    onDragEnd(t) {
      this.canDrop = !1, this.teardownDragAndDropScrollTopAnimation(), this.clearDragOverFeedback(), this.domNode.classList.remove("dragging"), this.currentDragData = void 0, Si.CurrentDragAndDropData = void 0, this.dnd.onDragEnd?.(t);
    }
    clearDragOverFeedback() {
      this.currentDragFeedback = void 0, this.currentDragFeedbackPosition = void 0, this.currentDragFeedbackDisposable.clear();
    }
    setupDragAndDropScrollTopAnimation(t) {
      if (!this.dragOverAnimationDisposable.value) {
        const i = Q0(this.domNode).top;
        this.dragOverAnimationDisposable.value = og(oe(this.domNode), this.animateDragAndDropScrollTop.bind(this, i));
      }
      this.dragOverAnimationStopDisposable.value = On(() => {
        this.dragOverAnimationDisposable.clear();
      }, 1e3), this.dragOverMouseY = t.pageY;
    }
    animateDragAndDropScrollTop(t) {
      if (this.dragOverMouseY === void 0) return;
      const i = this.dragOverMouseY - t,
        s = this.renderHeight - 35;
      i < 35 ? this.scrollTop += Math.max(-14, Math.floor(.3 * (i - 35))) : i > s && (this.scrollTop += Math.min(14, Math.floor(.3 * (i - s))));
    }
    teardownDragAndDropScrollTopAnimation() {
      this.dragOverAnimationStopDisposable.clear(), this.dragOverAnimationDisposable.clear();
    }
    getTargetSector(t, i) {
      if (i === void 0) return;
      const s = t.offsetY / this.items[i].size,
        n = Math.floor(s / .25);
      return Un(n, 0, 3);
    }
    getItemIndexFromEventTarget(t) {
      const i = this.scrollableElement.getDomNode();
      let s = t;
      for (; (Mt(s) || $h(s)) && s !== this.rowsContainer && i.contains(s);) {
        const n = s.getAttribute("data-index");
        if (n) {
          const r = Number(n);
          if (!isNaN(r)) return r;
        }
        s = s.parentElement;
      }
    }
    getVisibleRange(t, i) {
      return {
        start: this.rangeMap.indexAt(t),
        end: this.rangeMap.indexAfter(t + i - 1)
      };
    }
    getRenderRange(t, i) {
      const s = this.getVisibleRange(t, i);
      if (this.currentSelectionBounds) {
        const n = this.rangeMap.count;
        s.start = Math.min(s.start, this.currentSelectionBounds.start, n), s.end = Math.min(Math.max(s.end, this.currentSelectionBounds.end + 1), n);
      }
      return s;
    }
    _rerender(t, i, s) {
      const n = this.getRenderRange(t, i);
      let r, o;
      t === this.elementTop(n.start) ? (r = n.start, o = 0) : n.end - n.start > 1 && (r = n.start + 1, o = this.elementTop(r) - t);
      let a = 0;
      for (;;) {
        const c = this.getRenderRange(t, i);
        let h = !1;
        for (let d = c.start; d < c.end; d++) {
          const u = this.probeDynamicHeight(d);
          u !== 0 && this.rangeMap.splice(d, 1, [this.items[d]]), a += u, h = h || u !== 0;
        }
        if (!h) {
          a !== 0 && this.eventuallyUpdateScrollDimensions();
          const d = Ge.relativeComplement(n, c);
          for (const f of d) for (let p = f.start; p < f.end; p++) this.items[p].row && this.removeItemFromDOM(p);
          const u = Ge.relativeComplement(c, n).reverse();
          for (const f of u) for (let p = f.end - 1; p >= f.start; p--) this.insertItemInDOM(p);
          for (let f = c.start; f < c.end; f++) this.items[f].row && this.updateItemInDOM(this.items[f], f);
          if (typeof r == "number") {
            const f = this.scrollable.getFutureScrollPosition().scrollTop - t,
              p = this.elementTop(r) - o + f;
            this.setScrollTop(p, s);
          }
          this._onDidChangeContentHeight.fire(this.contentHeight);
          return;
        }
      }
    }
    probeDynamicHeight(t) {
      const i = this.items[t],
        s = this.probeDynamicHeightForItem(i, t);
      return s > 0 && this.virtualDelegate.setDynamicHeight?.(i.element, i.size), s;
    }
    probeDynamicHeightForItem(t, i) {
      if (this.virtualDelegate.getDynamicHeight) {
        const o = this.virtualDelegate.getDynamicHeight(t.element);
        if (o !== null) {
          const a = t.size;
          return t.size = o, t.lastDynamicHeightWidth = this.renderWidth, o - a;
        }
      }
      if (!t.hasDynamicHeight || t.lastDynamicHeightWidth === this.renderWidth || this.virtualDelegate.hasDynamicHeight && !this.virtualDelegate.hasDynamicHeight(t.element)) return 0;
      const s = t.size;
      if (t.row) return t.row.domNode.style.height = "", t.size = t.row.domNode.offsetHeight, t.size === 0 && !Zi(t.row.domNode, oe(t.row.domNode).document.body) && console.warn("Measuring item node that is not in DOM! Add ListView to the DOM before measuring row height!", new Error().stack), t.lastDynamicHeightWidth = this.renderWidth, t.size - s;
      const {
        row: n
      } = this.cache.alloc(t.templateId);
      n.domNode.style.height = "", this.rowsContainer.appendChild(n.domNode);
      const r = this.renderers.get(t.templateId);
      if (!r) throw new st("Missing renderer for templateId: " + t.templateId);
      return r.renderElement(t.element, i, n.templateData, void 0), t.size = n.domNode.offsetHeight, r.disposeElement?.(t.element, i, n.templateData, void 0), t.lastDynamicHeightWidth = this.renderWidth, n.domNode.remove(), this.cache.release(n), t.size - s;
    }
    getElementDomId(t) {
      return `${this.domId}_${t}`;
    }
    dispose() {
      this.currentSelectionDisposable.clear(), this.currentDragFeedbackDisposable.clear();
      for (const t of this.items) if (t.dragStartDisposable.dispose(), t.checkedDisposable.dispose(), t.row) {
        const i = this.renderers.get(t.row.templateId);
        i && (i.disposeElement?.(t.element, -1, t.row.templateData, void 0), i.disposeTemplate(t.row.templateData));
      }
      this.items = [], this.domNode?.remove(), this.disposables.dispose();
    }
  };