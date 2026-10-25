var mXe,
  G3,
  l0e,
  vve,
  sds,
  L5t,
  kel,
  _se,
  ods,
  gXe = W({
    "listView.js"() {
      "use strict";

      I(), BY(), Jt(), f$(), xI(), kx(), br(), gn(), dw(), Ct(), we(), B0i(), A5(), ezg(), tzg(), ii(), mA(), Kft(), mXe = {
        CurrentDragAndDropData: void 0
      }, G3 = (e => (e[e.TOP = 0] = "TOP", e[e.CENTER_TOP = 1] = "CENTER_TOP", e[e.CENTER_BOTTOM = 2] = "CENTER_BOTTOM", e[e.BOTTOM = 3] = "BOTTOM", e))(G3 || {}), l0e = {
        useShadows: !0,
        verticalScrollMode: 1,
        setRowLineHeight: !0,
        setRowHeight: !0,
        supportDynamicHeights: !1,
        dnd: {
          getDragElements(e) {
            return [e];
          },
          getDragURI() {
            return null;
          },
          onDragStart() {},
          onDragOver() {
            return !1;
          },
          drop() {},
          dispose() {}
        },
        horizontalScrolling: !1,
        transformOptimization: !0,
        alwaysConsumeMouseWheel: !0
      }, vve = class {
        get context() {
          return this._context;
        }
        set context(e) {
          this._context = e;
        }
        constructor(e) {
          this.elements = e;
        }
        update() {}
        getData() {
          return this.elements;
        }
      }, sds = class {
        constructor(e) {
          this.elements = e;
        }
        update() {}
        getData() {
          return this.elements;
        }
      }, L5t = class {
        constructor() {
          this.types = [], this.files = [];
        }
        update(e) {
          if (e.types && this.types.splice(0, this.types.length, ...e.types), e.files) {
            this.files.splice(0, this.files.length);
            for (let t = 0; t < e.files.length; t++) {
              const n = e.files.item(t);
              n && (n.size || n.type) && this.files.push(n);
            }
          }
        }
        getData() {
          return {
            types: this.types,
            files: this.files
          };
        }
      }, kel = class {
        constructor(e) {
          e?.getSetSize ? this.getSetSize = e.getSetSize.bind(e) : this.getSetSize = (t, n, i) => i, e?.getPosInSet ? this.getPosInSet = e.getPosInSet.bind(e) : this.getPosInSet = (t, n) => n + 1, e?.getRole ? this.getRole = e.getRole.bind(e) : this.getRole = t => "listitem", e?.isChecked ? this.isChecked = e.isChecked.bind(e) : this.isChecked = t => {};
        }
      }, _se = class yYm {
        constructor(t, n, i, r = l0e) {
          if (this.virtualDelegate = n, this.domId = `list_id_${++yYm.InstanceCount}`, this.renderers = new Map(), this.renderWidth = 0, this._scrollHeight = 0, this.disposables = new We(), this.scrollableElementUpdateDisposable = this.disposables.add(new on()), this.scrollableElementWidthDelayer = new bg(50), this.splicing = !1, this.dragOverAnimationDisposable = this.disposables.add(new on()), this.dragOverAnimationStopDisposable = this.disposables.add(new on()), this.dragOverMouseY = 0, this.canDrop = !1, this.currentDragFeedbackDisposable = this.disposables.add(new on()), this.onDragLeaveTimeout = this.disposables.add(new on()), this.currentSelectionDisposable = this.disposables.add(new on()), this._onDidChangeContentHeight = new be(), this._onDidChangeContentWidth = new be(), this.onDidChangeContentHeight = It.latch(this._onDidChangeContentHeight.event, void 0, this.disposables), this.onDidChangeContentWidth = It.latch(this._onDidChangeContentWidth.event, void 0, this.disposables), this._horizontalScrolling = !1, r.horizontalScrolling && r.supportDynamicHeights) throw new Error("Horizontal scrolling and dynamic heights not supported simultaneously");
          this.items = [], this.itemId = 0, this.rangeMap = this.createRangeMap(r.paddingTop ?? 0);
          for (const o of i) this.renderers.set(o.templateId, o);
          if (this.cache = this.disposables.add(new Sel(this.renderers)), this.lastRenderTop = 0, this.lastRenderHeight = 0, this.domNode = document.createElement("div"), this.domNode.className = "monaco-list", this.domNode.classList.add(this.domId), this.domNode.tabIndex = 0, this.domNode.classList.toggle("mouse-support", typeof r.mouseSupport == "boolean" ? r.mouseSupport : !0), this._horizontalScrolling = r.horizontalScrolling ?? l0e.horizontalScrolling, this.domNode.classList.toggle("horizontal-scrolling", this._horizontalScrolling), this.paddingBottom = typeof r.paddingBottom > "u" ? 0 : r.paddingBottom, this.itemGap = typeof r.itemGap > "u" ? 0 : r.itemGap, this.accessibilityProvider = new kel(r.accessibilityProvider), this.rowsContainer = document.createElement("div"), this.rowsContainer.className = "monaco-list-rows", (r.transformOptimization ?? l0e.transformOptimization) && (this.rowsContainer.style.transform = "translate3d(0px, 0px, 0px)", this.rowsContainer.style.overflow = "hidden", this.rowsContainer.style.contain = "strict"), this.disposables.add(ZT.addTarget(this.rowsContainer)), this.scrollable = this.disposables.add(new cve({
            forceIntegerValues: !0,
            smoothScrollDuration: r.smoothScrolling ?? !1 ? 125 : 0,
            scheduleAtNextAnimationFrame: o => E_(Ii(this.domNode), o)
          })), this.scrollableElement = this.disposables.add(new a5t(this.rowsContainer, {
            alwaysConsumeMouseWheel: r.alwaysConsumeMouseWheel ?? l0e.alwaysConsumeMouseWheel,
            horizontal: 1,
            vertical: r.verticalScrollMode ?? l0e.verticalScrollMode,
            useShadows: r.useShadows ?? l0e.useShadows,
            mouseWheelScrollSensitivity: r.mouseWheelScrollSensitivity,
            fastScrollSensitivity: r.fastScrollSensitivity,
            scrollByPage: r.scrollByPage
          }, this.scrollable)), this.domNode.appendChild(this.scrollableElement.getDomNode()), t.appendChild(this.domNode), this.scrollableElement.onScroll(this.onScroll, this, this.disposables), this.disposables.add(Yt(this.rowsContainer, sv.Change, o => this.onTouchChange(o))), this.disposables.add(Yt(this.scrollableElement.getDomNode(), "scroll", o => {
            const a = o.target,
              c = a.scrollTop;
            a.scrollTop = 0, r.scrollToActiveElement && this.setScrollTop(this.scrollTop + c);
          })), this.disposables.add(Yt(this.domNode, "dragover", o => this.onDragOver(this.toDragEvent(o)))), this.disposables.add(Yt(this.domNode, "drop", o => this.onDrop(this.toDragEvent(o)))), this.disposables.add(Yt(this.domNode, "dragleave", o => this.onDragLeave(this.toDragEvent(o)))), this.disposables.add(Yt(this.domNode, "dragend", o => this.onDragEnd(o))), r.userSelection) {
            if (r.dnd) throw new Error("DND and user selection cannot be used simultaneously");
            this.disposables.add(Yt(this.domNode, "mousedown", o => this.onPotentialSelectionStart(o)));
          }
          this.setRowLineHeight = r.setRowLineHeight ?? l0e.setRowLineHeight, this.setRowHeight = r.setRowHeight ?? l0e.setRowHeight, this.supportDynamicHeights = r.supportDynamicHeights ?? l0e.supportDynamicHeights, this.dnd = r.dnd ?? this.disposables.add(l0e.dnd), this.layout(r.initialSize?.height, r.initialSize?.width), r.scrollToActiveElement && this._setupFocusObserver(t);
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
              for (const n of this.items) this.measureItemWidth(n);
              this.updateScrollWidth(), this.scrollableElement.setScrollDimensions({
                width: y9e(this.domNode)
              }), this.rowsContainer.style.width = `${Math.max(this.scrollWidth || 0, this.renderWidth)}px`;
            } else this.scrollableElementWidthDelayer.cancel(), this.scrollableElement.setScrollDimensions({
              width: this.renderWidth,
              scrollWidth: this.renderWidth
            }), this.rowsContainer.style.width = "";
          }
        }
        _setupFocusObserver(t) {
          this.disposables.add(Yt(t, "focus", () => {
            const n = mS();
            this.activeElement !== n && n !== null && (this.activeElement = n, this._scrollToActiveElement(this.activeElement, t));
          }, !0));
        }
        _scrollToActiveElement(t, n) {
          const i = n.getBoundingClientRect(),
            s = t.getBoundingClientRect().top - i.top;
          s < 0 && this.setScrollTop(this.scrollTop + s);
        }
        updateOptions(t) {
          if (t.paddingBottom !== void 0 && (this.paddingBottom = t.paddingBottom, this.scrollableElement.setScrollDimensions({
            scrollHeight: this.scrollHeight
          })), t.smoothScrolling !== void 0 && this.scrollable.setSmoothScrollDuration(t.smoothScrolling ? 125 : 0), t.horizontalScrolling !== void 0 && (this.horizontalScrolling = t.horizontalScrolling), t.itemGap !== void 0 && t.itemGap !== this.itemGap) {
            this.itemGap = t.itemGap;
            const i = this.items.slice();
            this.rangeMap = this.createRangeMap(this.rangeMap.paddingTop), this._splice(0, i.length, i.map(r => r.element));
          }
          let n;
          if (t.scrollByPage !== void 0 && (n = {
            ...(n ?? {}),
            scrollByPage: t.scrollByPage
          }), t.mouseWheelScrollSensitivity !== void 0 && (n = {
            ...(n ?? {}),
            mouseWheelScrollSensitivity: t.mouseWheelScrollSensitivity
          }), t.fastScrollSensitivity !== void 0 && (n = {
            ...(n ?? {}),
            fastScrollSensitivity: t.fastScrollSensitivity
          }), n && this.scrollableElement.updateOptions(n), t.paddingTop !== void 0 && t.paddingTop !== this.rangeMap.paddingTop) {
            const i = this.getRenderRange(this.lastRenderTop, this.lastRenderHeight),
              r = t.paddingTop - this.rangeMap.paddingTop;
            this.rangeMap.paddingTop = t.paddingTop, this.render(i, Math.max(0, this.lastRenderTop + r), this.lastRenderHeight, void 0, void 0, !0), this.setScrollTop(this.lastRenderTop), this.eventuallyUpdateScrollDimensions(), this.supportDynamicHeights && this._rerender(this.lastRenderTop, this.lastRenderHeight);
          }
        }
        delegateScrollFromMouseWheelEvent(t) {
          this.scrollableElement.delegateScrollFromMouseWheelEvent(t);
        }
        delegateVerticalScrollbarPointerDown(t) {
          this.scrollableElement.delegateVerticalScrollbarPointerDown(t);
        }
        updateElementHeight(t, n, i) {
          if (t < 0 || t >= this.items.length) return;
          const r = this.items[t].size;
          if (typeof n > "u") {
            if (!this.supportDynamicHeights) {
              console.warn("Dynamic heights not supported", new Error().stack);
              return;
            }
            this.items[t].lastDynamicHeightWidth = void 0, n = r + this.probeDynamicHeight(t);
          }
          if (r === n) return;
          const s = this.getRenderRange(this.lastRenderTop, this.lastRenderHeight);
          let o = 0;
          t < s.start || i !== null && i > t && i < s.end ? o = n - r : o = 0;
          const a = this.itemGap > 0 ? n + this.itemGap : n;
          this.rangeMap.splice(t, 1, [{
            size: a
          }]), this.items[t].size = n, this.render(s, Math.max(0, this.lastRenderTop + o), this.lastRenderHeight, void 0, void 0, !0), this.setScrollTop(this.lastRenderTop), this.eventuallyUpdateScrollDimensions(), this.supportDynamicHeights ? this._rerender(this.lastRenderTop, this.lastRenderHeight) : this._onDidChangeContentHeight.fire(this.contentHeight);
        }
        createRangeMap(t) {
          return new yel(t);
        }
        splice(t, n, i = []) {
          if (this.splicing) throw new Error("Can't run recursive splices.");
          this.splicing = !0;
          try {
            return this._splice(t, n, i);
          } finally {
            this.splicing = !1, this._onDidChangeContentHeight.fire(this.contentHeight);
          }
        }
        _splice(t, n, i = []) {
          const r = this.getRenderRange(this.lastRenderTop, this.lastRenderHeight),
            s = {
              start: t,
              end: t + n
            },
            o = k$.intersect(r, s),
            a = new Map();
          for (let A = o.end - 1; A >= o.start; A--) {
            const M = this.items[A];
            if (M.dragStartDisposable.dispose(), M.checkedDisposable.dispose(), M.row) {
              let D = a.get(M.templateId);
              D || (D = [], a.set(M.templateId, D));
              const L = this.renderers.get(M.templateId);
              L && L.disposeElement && L.disposeElement(M.element, A, M.row.templateData, M.size), D.unshift(M.row);
            }
            M.row = null, M.stale = !0;
          }
          const c = {
              start: t + n,
              end: this.items.length
            },
            l = k$.intersect(c, r),
            u = k$.relativeComplement(c, r),
            h = i.map(A => ({
              id: String(this.itemId++),
              element: A,
              templateId: this.virtualDelegate.getTemplateId(A),
              size: this.virtualDelegate.getHeight(A),
              width: void 0,
              hasDynamicHeight: !!this.virtualDelegate.hasDynamicHeight && this.virtualDelegate.hasDynamicHeight(A),
              lastDynamicHeightWidth: void 0,
              row: null,
              uri: void 0,
              dropTarget: !1,
              dragStartDisposable: Ee.None,
              checkedDisposable: Ee.None,
              stale: !1
            }));
          let p;
          if (t === 0 && n >= this.items.length) {
            if (this.rangeMap = this.createRangeMap(this.rangeMap.paddingTop), this.itemGap > 0) {
              const A = h.map(M => ({
                ...M,
                size: M.size + this.itemGap
              }));
              if (A.length > 0) {
                const M = A[A.length - 1];
                A[A.length - 1] = {
                  ...M,
                  size: M.size - this.itemGap
                };
              }
              this.rangeMap.splice(0, 0, A);
            } else this.rangeMap.splice(0, 0, h);
            p = this.items, this.items = h;
          } else {
            if (this.itemGap > 0) {
              const A = h.map(M => ({
                ...M,
                size: M.size + this.itemGap
              }));
              if (A.length > 0 && t + A.length === this.items.length + A.length) {
                const M = A[A.length - 1];
                A[A.length - 1] = {
                  ...M,
                  size: M.size - this.itemGap
                };
              }
              this.rangeMap.splice(t, n, A);
            } else this.rangeMap.splice(t, n, h);
            p = Xbi(this.items, t, n, h);
          }
          const g = i.length - n,
            f = this.getRenderRange(this.lastRenderTop, this.lastRenderHeight),
            v = rds(l, g),
            b = k$.intersect(f, v);
          for (let A = b.start; A < b.end; A++) this.updateItemInDOM(this.items[A], A);
          const y = k$.relativeComplement(v, f);
          for (const A of y) for (let M = A.start; M < A.end; M++) this.removeItemFromDOM(M);
          const w = u.map(A => rds(A, g)),
            x = [{
              start: t,
              end: t + i.length
            }, ...w].map(A => k$.intersect(f, A)).reverse();
          for (const A of x) for (let M = A.end - 1; M >= A.start; M--) {
            const D = this.items[M],
              O = a.get(D.templateId)?.pop();
            this.insertItemInDOM(M, O);
          }
          for (const A of a.values()) for (const M of A) this.cache.release(M);
          return this.eventuallyUpdateScrollDimensions(), this.supportDynamicHeights && this._rerender(this.scrollTop, this.renderHeight), p.map(A => A.element);
        }
        eventuallyUpdateScrollDimensions() {
          this._scrollHeight = this.contentHeight, this.rowsContainer.style.height = `${this._scrollHeight}px`, this.scrollableElementUpdateDisposable.value || (this.scrollableElementUpdateDisposable.value = E_(Ii(this.domNode), () => {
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
          for (const n of this.items) typeof n.width < "u" && (t = Math.max(t, n.width));
          this.scrollWidth = t, this.scrollableElement.setScrollDimensions({
            scrollWidth: t === 0 ? 0 : t + 10
          }), this._onDidChangeContentWidth.fire(this.scrollWidth);
        }
        updateWidth(t) {
          if (!this.horizontalScrolling || typeof this.scrollWidth > "u") return;
          const n = this.items[t];
          this.measureItemWidth(n), typeof n.width < "u" && n.width > this.scrollWidth && (this.scrollWidth = n.width, this.scrollableElement.setScrollDimensions({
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
            n = this.rangeMap.positionAt(t),
            i = this.rangeMap.positionAt(t + 1);
          return i !== -1 && (i - n) / 2 + n < this.scrollTop ? t + 1 : t;
        }
        get lastVisibleIndex() {
          return this.getRenderRange(this.lastRenderTop, this.lastRenderHeight).end - 1;
        }
        element(t) {
          return this.items[t].element;
        }
        indexOf(t) {
          return this.items.findIndex(n => n.element === t);
        }
        domElement(t) {
          const n = this.items[t].row;
          return n && n.domNode;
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
        layout(t, n) {
          const i = {
            height: typeof t == "number" ? t : Pgt(this.domNode)
          };
          this.scrollableElementUpdateDisposable.value && (this.scrollableElementUpdateDisposable.clear(), i.scrollHeight = this.scrollHeight), this.scrollableElement.setScrollDimensions(i), typeof n < "u" && (this.renderWidth = n, this.supportDynamicHeights && this._rerender(this.scrollTop, this.renderHeight)), this.horizontalScrolling && this.scrollableElement.setScrollDimensions({
            width: typeof n == "number" ? n : y9e(this.domNode)
          });
        }
        render(t, n, i, r, s, o = !1) {
          const a = this.getRenderRange(n, i),
            c = k$.relativeComplement(a, t).reverse(),
            l = k$.relativeComplement(t, a);
          if (o) {
            const u = k$.intersect(t, a);
            for (let h = u.start; h < u.end; h++) this.updateItemInDOM(this.items[h], h);
          }
          this.cache.transact(() => {
            for (const u of l) for (let h = u.start; h < u.end; h++) this.removeItemFromDOM(h);
            for (const u of c) for (let h = u.end - 1; h >= u.start; h--) this.insertItemInDOM(h);
          }), r !== void 0 && (this.rowsContainer.style.left = `-${r}px`), this.rowsContainer.style.top = `-${n}px`, this.horizontalScrolling && s !== void 0 && (this.rowsContainer.style.width = `${Math.max(s, this.renderWidth)}px`), this.lastRenderTop = n, this.lastRenderHeight = i;
        }
        insertItemInDOM(t, n) {
          const i = this.items[t];
          if (!i.row) if (n) i.row = n, i.stale = !0;else {
            const c = this.cache.alloc(i.templateId);
            i.row = c.row, i.stale ||= c.isReusingConnectedDomNode;
          }
          const r = this.accessibilityProvider.getRole(i.element) || "listitem";
          i.row.domNode.setAttribute("role", r);
          const s = this.accessibilityProvider.isChecked(i.element);
          if (typeof s == "boolean") i.row.domNode.setAttribute("aria-checked", String(!!s));else if (s) {
            const c = l => i.row.domNode.setAttribute("aria-checked", String(!!l));
            c(s.value), i.checkedDisposable = s.onDidChange(() => c(s.value));
          }
          if (i.stale || !i.row.domNode.parentElement) {
            const c = this.items.at(t + 1)?.row?.domNode ?? null;
            (i.row.domNode.parentElement !== this.rowsContainer || i.row.domNode.nextElementSibling !== c) && this.rowsContainer.insertBefore(i.row.domNode, c), i.stale = !1;
          }
          this.updateItemInDOM(i, t);
          const o = this.renderers.get(i.templateId);
          if (!o) throw new Error(`No renderer found for template id ${i.templateId}`);
          o?.renderElement(i.element, t, i.row.templateData, i.size);
          const a = this.dnd.getDragURI(i.element);
          i.dragStartDisposable.dispose(), i.row.domNode.draggable = !!a, a && (i.dragStartDisposable = Yt(i.row.domNode, "dragstart", c => this.onDragStart(i.element, a, c))), this.horizontalScrolling && (this.measureItemWidth(i), this.eventuallyUpdateScrollWidth());
        }
        measureItemWidth(t) {
          if (!t.row || !t.row.domNode) return;
          t.row.domNode.style.width = "fit-content", t.width = y9e(t.row.domNode);
          const n = Ii(t.row.domNode).getComputedStyle(t.row.domNode);
          n.paddingLeft && (t.width += parseFloat(n.paddingLeft)), n.paddingRight && (t.width += parseFloat(n.paddingRight)), t.row.domNode.style.width = "";
        }
        updateItemInDOM(t, n) {
          t.row.domNode.style.top = `${this.elementTop(n)}px`, this.setRowHeight && (t.row.domNode.style.height = `${t.size}px`), this.setRowLineHeight && (t.row.domNode.style.lineHeight = `${t.size}px`), t.row.domNode.setAttribute("data-index", `${n}`), t.row.domNode.setAttribute("data-last-element", n === this.length - 1 ? "true" : "false"), t.row.domNode.setAttribute("data-parity", n % 2 === 0 ? "even" : "odd"), t.row.domNode.setAttribute("aria-setsize", String(this.accessibilityProvider.getSetSize(t.element, n, this.length))), t.row.domNode.setAttribute("aria-posinset", String(this.accessibilityProvider.getPosInSet(t.element, n))), t.row.domNode.setAttribute("id", this.getElementDomId(n)), t.row.domNode.classList.toggle("drop-target", t.dropTarget);
        }
        removeItemFromDOM(t) {
          const n = this.items[t];
          if (n.dragStartDisposable.dispose(), n.checkedDisposable.dispose(), n.row) {
            const i = this.renderers.get(n.templateId);
            i && i.disposeElement && i.disposeElement(n.element, t, n.row.templateData, n.size), this.cache.release(n.row), n.row = null;
          }
          this.horizontalScrolling && this.eventuallyUpdateScrollWidth();
        }
        getScrollTop() {
          return this.scrollableElement.getScrollPosition().scrollTop;
        }
        setScrollTop(t, n) {
          this.scrollableElementUpdateDisposable.value && (this.scrollableElementUpdateDisposable.clear(), this.scrollableElement.setScrollDimensions({
            scrollHeight: this.scrollHeight
          })), this.scrollableElement.setScrollPosition({
            scrollTop: t,
            reuseAnimation: n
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
          return It.map(this.disposables.add(new _p(this.domNode, "click")).event, t => this.toMouseEvent(t), this.disposables);
        }
        get onMouseDblClick() {
          return It.map(this.disposables.add(new _p(this.domNode, "dblclick")).event, t => this.toMouseEvent(t), this.disposables);
        }
        get onMouseMiddleClick() {
          return It.filter(It.map(this.disposables.add(new _p(this.domNode, "auxclick")).event, t => this.toMouseEvent(t), this.disposables), t => t.browserEvent.button === 1, this.disposables);
        }
        get onMouseUp() {
          return It.map(this.disposables.add(new _p(this.domNode, "mouseup")).event, t => this.toMouseEvent(t), this.disposables);
        }
        get onMouseDown() {
          return It.map(this.disposables.add(new _p(this.domNode, "mousedown")).event, t => this.toMouseEvent(t), this.disposables);
        }
        get onMouseOver() {
          return It.map(this.disposables.add(new _p(this.domNode, "mouseover")).event, t => this.toMouseEvent(t), this.disposables);
        }
        get onMouseMove() {
          return It.map(this.disposables.add(new _p(this.domNode, "mousemove")).event, t => this.toMouseEvent(t), this.disposables);
        }
        get onMouseOut() {
          return It.map(this.disposables.add(new _p(this.domNode, "mouseout")).event, t => this.toMouseEvent(t), this.disposables);
        }
        get onContextMenu() {
          return It.any(It.map(this.disposables.add(new _p(this.domNode, "contextmenu")).event, t => this.toMouseEvent(t), this.disposables), It.map(this.disposables.add(new _p(this.domNode, sv.Contextmenu)).event, t => this.toGestureEvent(t), this.disposables));
        }
        get onTouchStart() {
          return It.map(this.disposables.add(new _p(this.domNode, "touchstart")).event, t => this.toTouchEvent(t), this.disposables);
        }
        get onTap() {
          return It.map(this.disposables.add(new _p(this.rowsContainer, sv.Tap)).event, t => this.toGestureEvent(t), this.disposables);
        }
        toMouseEvent(t) {
          const n = this.getItemIndexFromEventTarget(t.target || null),
            i = typeof n > "u" ? void 0 : this.items[n],
            r = i && i.element;
          return {
            browserEvent: t,
            index: n,
            element: r
          };
        }
        toTouchEvent(t) {
          const n = this.getItemIndexFromEventTarget(t.target || null),
            i = typeof n > "u" ? void 0 : this.items[n],
            r = i && i.element;
          return {
            browserEvent: t,
            index: n,
            element: r
          };
        }
        toGestureEvent(t) {
          const n = this.getItemIndexFromEventTarget(t.initialTarget || null),
            i = typeof n > "u" ? void 0 : this.items[n],
            r = i && i.element;
          return {
            browserEvent: t,
            index: n,
            element: r
          };
        }
        toDragEvent(t) {
          const n = this.getItemIndexFromEventTarget(t.target || null),
            i = typeof n > "u" ? void 0 : this.items[n],
            r = i && i.element,
            s = this.getTargetSector(t, n);
          return {
            browserEvent: t,
            index: n,
            element: r,
            sector: s
          };
        }
        onScroll(t) {
          try {
            const n = this.getRenderRange(this.lastRenderTop, this.lastRenderHeight);
            this.render(n, t.scrollTop, t.height, t.scrollLeft, t.scrollWidth), this.supportDynamicHeights && this._rerender(t.scrollTop, t.height, t.inSmoothScrolling);
          } catch (n) {
            throw console.error("Got bad scroll event:", t), n;
          }
        }
        onTouchChange(t) {
          t.preventDefault(), t.stopPropagation(), this.scrollTop -= t.translationY;
        }
        onDragStart(t, n, i) {
          if (!i.dataTransfer) return;
          const r = this.dnd.getDragElements(t);
          i.dataTransfer.effectAllowed = "copyMove", i.dataTransfer.setData(CM.TEXT, n);
          let s;
          this.dnd.getDragLabel && (s = this.dnd.getDragLabel(r, i)), typeof s > "u" && (s = String(r.length)), zft(i, this.domNode, s, [this.domId]), this.domNode.classList.add("dragging"), this.currentDragData = new vve(r), mXe.CurrentDragAndDropData = new sds(r), this.dnd.onDragStart?.(this.currentDragData, i);
        }
        onPotentialSelectionStart(t) {
          const n = HSi(this.domNode),
            i = new We();
          this.currentSelectionDisposable.value = i;
          const r = i.add(new We());
          r.add(Yt(this.domNode, "selectstart", () => {
            r.add(Yt(n, "mousemove", s => {
              n.getSelection()?.isCollapsed === !1 && this.setupDragAndDropScrollTopAnimation(s);
            })), i.add(en(() => {
              const s = this.getRenderRange(this.lastRenderTop, this.lastRenderHeight);
              this.currentSelectionBounds = void 0, this.render(s, this.lastRenderTop, this.lastRenderHeight, void 0, void 0);
            })), i.add(Yt(n, "selectionchange", () => {
              const s = n.getSelection();
              if (!s || s.isCollapsed) {
                r.isDisposed && i.dispose();
                return;
              }
              let o = this.getIndexOfListElement(s.anchorNode),
                a = this.getIndexOfListElement(s.focusNode);
              o !== void 0 && a !== void 0 && (a < o && ([o, a] = [a, o]), this.currentSelectionBounds = {
                start: o,
                end: a
              });
            }));
          })), r.add(Yt(n, "mouseup", () => {
            r.dispose(), this.teardownDragAndDropScrollTopAnimation(), n.getSelection()?.isCollapsed !== !1 && i.dispose();
          }));
        }
        getIndexOfListElement(t) {
          if (!(!t || !this.domNode.contains(t))) for (; t && t !== this.domNode;) {
            if (t.dataset?.index) return Number(t.dataset.index);
            t = t.parentElement;
          }
        }
        onDragOver(t) {
          if (t.browserEvent.preventDefault(), this.onDragLeaveTimeout.clear(), mXe.CurrentDragAndDropData && mXe.CurrentDragAndDropData.getData() === "vscode-ui" || (this.setupDragAndDropScrollTopAnimation(t.browserEvent), !t.browserEvent.dataTransfer)) return !1;
          if (!this.currentDragData) if (mXe.CurrentDragAndDropData) this.currentDragData = mXe.CurrentDragAndDropData;else {
            if (!t.browserEvent.dataTransfer.types) return !1;
            this.currentDragData = new L5t();
          }
          const n = this.dnd.onDragOver(this.currentDragData, t.element, t.index, t.sector, t.browserEvent);
          if (this.canDrop = typeof n == "boolean" ? n : n.accept, !this.canDrop) return this.currentDragFeedback = void 0, this.currentDragFeedbackDisposable.clear(), !1;
          t.browserEvent.dataTransfer.dropEffect = typeof n != "boolean" && n.effect?.type === 0 ? "copy" : "move";
          let i;
          typeof n != "boolean" && n.feedback ? i = n.feedback : typeof t.index > "u" ? i = [-1] : i = [t.index], i = eg(i).filter(s => s >= -1 && s < this.length).sort((s, o) => s - o), i = i[0] === -1 ? [-1] : i;
          let r = typeof n != "boolean" && n.effect && n.effect.position ? n.effect.position : "drop-target";
          if (izg(this.currentDragFeedback, i) && this.currentDragFeedbackPosition === r) return !0;
          if (this.currentDragFeedback = i, this.currentDragFeedbackPosition = r, this.currentDragFeedbackDisposable.clear(), i[0] === -1) this.domNode.classList.add(r), this.rowsContainer.classList.add(r), this.currentDragFeedbackDisposable.value = en(() => {
            this.domNode.classList.remove(r), this.rowsContainer.classList.remove(r);
          });else {
            if (i.length > 1 && r !== "drop-target") throw new Error("Can't use multiple feedbacks with position different than 'over'");
            r === "drop-target-after" && i[0] < this.length - 1 && (i[0] += 1, r = "drop-target-before");
            for (const s of i) {
              const o = this.items[s];
              o.dropTarget = !0, o.row?.domNode.classList.add(r);
            }
            this.currentDragFeedbackDisposable.value = en(() => {
              for (const s of i) {
                const o = this.items[s];
                o.dropTarget = !1, o.row?.domNode.classList.remove(r);
              }
            });
          }
          return !0;
        }
        onDragLeave(t) {
          this.onDragLeaveTimeout.value = nl(() => this.clearDragOverFeedback(), 100), this.currentDragData && this.dnd.onDragLeave?.(this.currentDragData, t.element, t.index, t.browserEvent);
        }
        onDrop(t) {
          if (!this.canDrop) return;
          const n = this.currentDragData;
          this.teardownDragAndDropScrollTopAnimation(), this.clearDragOverFeedback(), this.domNode.classList.remove("dragging"), this.currentDragData = void 0, mXe.CurrentDragAndDropData = void 0, !(!n || !t.browserEvent.dataTransfer) && (t.browserEvent.preventDefault(), n.update(t.browserEvent.dataTransfer), this.dnd.drop(n, t.element, t.index, t.sector, t.browserEvent));
        }
        onDragEnd(t) {
          this.canDrop = !1, this.teardownDragAndDropScrollTopAnimation(), this.clearDragOverFeedback(), this.domNode.classList.remove("dragging"), this.currentDragData = void 0, mXe.CurrentDragAndDropData = void 0, this.dnd.onDragEnd?.(t);
        }
        clearDragOverFeedback() {
          this.currentDragFeedback = void 0, this.currentDragFeedbackPosition = void 0, this.currentDragFeedbackDisposable.clear();
        }
        setupDragAndDropScrollTopAnimation(t) {
          if (!this.dragOverAnimationDisposable.value) {
            const n = Dgt(this.domNode).top;
            this.dragOverAnimationDisposable.value = u$c(Ii(this.domNode), this.animateDragAndDropScrollTop.bind(this, n));
          }
          this.dragOverAnimationStopDisposable.value = nl(() => {
            this.dragOverAnimationDisposable.clear();
          }, 1e3), this.dragOverMouseY = t.pageY;
        }
        animateDragAndDropScrollTop(t) {
          if (this.dragOverMouseY === void 0) return;
          const n = this.dragOverMouseY - t,
            i = this.renderHeight - 35;
          n < 35 ? this.scrollTop += Math.max(-14, Math.floor(.3 * (n - 35))) : n > i && (this.scrollTop += Math.min(14, Math.floor(.3 * (n - i))));
        }
        teardownDragAndDropScrollTopAnimation() {
          this.dragOverAnimationStopDisposable.clear(), this.dragOverAnimationDisposable.clear();
        }
        getTargetSector(t, n) {
          if (n === void 0) return;
          const i = t.offsetY / this.items[n].size,
            r = Math.floor(i / .25);
          return H_(r, 0, 3);
        }
        getItemIndexFromEventTarget(t) {
          const n = this.scrollableElement.getDomNode();
          let i = t;
          for (; (cu(i) || mrs(i)) && i !== this.rowsContainer && n.contains(i);) {
            const r = i.getAttribute("data-index");
            if (r) {
              const s = Number(r);
              if (!isNaN(s)) return s;
            }
            i = i.parentElement;
          }
        }
        getVisibleRange(t, n) {
          return {
            start: this.rangeMap.indexAt(t),
            end: this.rangeMap.indexAfter(t + n - 1)
          };
        }
        getRenderRange(t, n) {
          const i = this.getVisibleRange(t, n);
          if (this.currentSelectionBounds) {
            const r = this.rangeMap.count;
            i.start = Math.min(i.start, this.currentSelectionBounds.start, r), i.end = Math.min(Math.max(i.end, this.currentSelectionBounds.end + 1), r);
          }
          return i;
        }
        _rerender(t, n, i) {
          const r = this.getRenderRange(t, n);
          let s, o;
          t === this.elementTop(r.start) ? (s = r.start, o = 0) : r.end - r.start > 1 && (s = r.start + 1, o = this.elementTop(s) - t);
          let a = 0;
          for (;;) {
            const c = this.getRenderRange(t, n);
            let l = !1;
            for (let u = c.start; u < c.end; u++) {
              const h = this.probeDynamicHeight(u);
              h !== 0 && this.rangeMap.splice(u, 1, [this.items[u]]), a += h, l = l || h !== 0;
            }
            if (!l) {
              a !== 0 && this.eventuallyUpdateScrollDimensions();
              const u = k$.relativeComplement(r, c);
              for (const p of u) for (let g = p.start; g < p.end; g++) this.items[g].row && this.removeItemFromDOM(g);
              const h = k$.relativeComplement(c, r).reverse();
              for (const p of h) for (let g = p.end - 1; g >= p.start; g--) this.insertItemInDOM(g);
              for (let p = c.start; p < c.end; p++) this.items[p].row && this.updateItemInDOM(this.items[p], p);
              if (typeof s == "number") {
                const p = this.scrollable.getFutureScrollPosition().scrollTop - t,
                  g = this.elementTop(s) - o + p;
                this.setScrollTop(g, i);
              }
              this._onDidChangeContentHeight.fire(this.contentHeight);
              return;
            }
          }
        }
        probeDynamicHeight(t) {
          const n = this.items[t],
            i = this.probeDynamicHeightForItem(n, t);
          return i > 0 && this.virtualDelegate.setDynamicHeight?.(n.element, n.size), i;
        }
        probeDynamicHeightForItem(t, n) {
          if (this.virtualDelegate.getDynamicHeight) {
            const o = this.virtualDelegate.getDynamicHeight(t.element);
            if (o !== null) {
              const a = t.size;
              return t.size = o, t.lastDynamicHeightWidth = this.renderWidth, o - a;
            }
          }
          if (!t.hasDynamicHeight || t.lastDynamicHeightWidth === this.renderWidth || this.virtualDelegate.hasDynamicHeight && !this.virtualDelegate.hasDynamicHeight(t.element)) return 0;
          const i = t.size;
          if (t.row) return t.row.domNode.style.height = "", t.size = t.row.domNode.offsetHeight, t.size === 0 && !lw(t.row.domNode, Ii(t.row.domNode).document.body) && console.warn("Measuring item node that is not in DOM! Add ListView to the DOM before measuring row height!", new Error().stack), t.lastDynamicHeightWidth = this.renderWidth, t.size - i;
          const {
            row: r
          } = this.cache.alloc(t.templateId);
          r.domNode.style.height = "", this.rowsContainer.appendChild(r.domNode);
          const s = this.renderers.get(t.templateId);
          if (!s) throw new ld("Missing renderer for templateId: " + t.templateId);
          return s.renderElement(t.element, n, r.templateData, void 0), t.size = r.domNode.offsetHeight, s.disposeElement?.(t.element, n, r.templateData, void 0), t.lastDynamicHeightWidth = this.renderWidth, r.domNode.remove(), this.cache.release(r), t.size - i;
        }
        getElementDomId(t) {
          return `${this.domId}_${t}`;
        }
        dispose() {
          this.currentSelectionDisposable.clear(), this.currentDragFeedbackDisposable.clear();
          for (const t of this.items) if (t.dragStartDisposable.dispose(), t.checkedDisposable.dispose(), t.row) {
            const n = this.renderers.get(t.row.templateId);
            n && (n.disposeElement?.(t.element, -1, t.row.templateData, void 0), n.disposeTemplate(t.row.templateData));
          }
          this.items = [], this.domNode?.remove(), this.disposables.dispose();
        }
      }, _se.InstanceCount = 0, re([Po], _se.prototype, "onMouseClick", null), re([Po], _se.prototype, "onMouseDblClick", null), re([Po], _se.prototype, "onMouseMiddleClick", null), re([Po], _se.prototype, "onMouseUp", null), re([Po], _se.prototype, "onMouseDown", null), re([Po], _se.prototype, "onMouseOver", null), re([Po], _se.prototype, "onMouseMove", null), re([Po], _se.prototype, "onMouseOut", null), re([Po], _se.prototype, "onContextMenu", null), re([Po], _se.prototype, "onTouchStart", null), re([Po], _se.prototype, "onTap", null), ods = _se;
    }
  });