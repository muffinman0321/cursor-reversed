var jil,
  Vil,
  uvt,
  qil = W({
    "listPaging.js"() {
      "use strict";

      I(), br(), Lr(), Ct(), we(), _el(), NV(), Jt(), jil = class {
        constructor(e, t) {
          this.renderer = e, this.modelProvider = t;
        }
        get templateId() {
          return this.renderer.templateId;
        }
        renderTemplate(e) {
          return {
            data: this.renderer.renderTemplate(e),
            disposable: Ee.None
          };
        }
        renderElement(e, t, n, i) {
          if (n.disposable?.dispose(), !n.data) return;
          const r = this.modelProvider();
          if (r.isResolved(e)) return this.renderer.renderElement(r.get(e), e, n.data, i);
          const s = new So(),
            o = r.resolve(e, s.token);
          n.disposable = {
            dispose: () => s.cancel()
          }, this.renderer.renderPlaceholder(e, n.data), o.then(a => this.renderer.renderElement(a, e, n.data, i));
        }
        disposeTemplate(e) {
          e.disposable && (e.disposable.dispose(), e.disposable = void 0), e.data && (this.renderer.disposeTemplate(e.data), e.data = void 0);
        }
      }, Vil = class {
        constructor(e, t) {
          this.modelProvider = e, this.accessibilityProvider = t;
        }
        getWidgetAriaLabel() {
          return this.accessibilityProvider.getWidgetAriaLabel();
        }
        getAriaLabel(e) {
          const t = this.modelProvider();
          return t.isResolved(e) ? this.accessibilityProvider.getAriaLabel(t.get(e)) : null;
        }
      }, uvt = class {
        constructor(e, t, n, i, r = {}) {
          const s = () => this.model,
            o = i.map(a => new jil(a, s));
          this.list = new gR(e, t, n, o, zKg(s, r));
        }
        updateOptions(e) {
          this.list.updateOptions(e);
        }
        getHTMLElement() {
          return this.list.getHTMLElement();
        }
        isDOMFocused() {
          return yD(this.getHTMLElement());
        }
        domFocus() {
          this.list.domFocus();
        }
        get onDidFocus() {
          return this.list.onDidFocus;
        }
        get onDidBlur() {
          return this.list.onDidBlur;
        }
        get widget() {
          return this.list;
        }
        get onDidDispose() {
          return this.list.onDidDispose;
        }
        get onMouseClick() {
          return It.map(this.list.onMouseClick, ({
            element: e,
            index: t,
            browserEvent: n
          }) => ({
            element: e === void 0 ? void 0 : this._model.get(e),
            index: t,
            browserEvent: n
          }));
        }
        get onMouseDblClick() {
          return It.map(this.list.onMouseDblClick, ({
            element: e,
            index: t,
            browserEvent: n
          }) => ({
            element: e === void 0 ? void 0 : this._model.get(e),
            index: t,
            browserEvent: n
          }));
        }
        get onTap() {
          return It.map(this.list.onTap, ({
            element: e,
            index: t,
            browserEvent: n
          }) => ({
            element: e === void 0 ? void 0 : this._model.get(e),
            index: t,
            browserEvent: n
          }));
        }
        get onPointer() {
          return It.map(this.list.onPointer, ({
            element: e,
            index: t,
            browserEvent: n
          }) => ({
            element: e === void 0 ? void 0 : this._model.get(e),
            index: t,
            browserEvent: n
          }));
        }
        get onDidChangeFocus() {
          return It.map(this.list.onDidChangeFocus, ({
            elements: e,
            indexes: t,
            browserEvent: n
          }) => ({
            elements: e.map(i => this._model.get(i)),
            indexes: t,
            browserEvent: n
          }));
        }
        get onDidChangeSelection() {
          return It.map(this.list.onDidChangeSelection, ({
            elements: e,
            indexes: t,
            browserEvent: n
          }) => ({
            elements: e.map(i => this._model.get(i)),
            indexes: t,
            browserEvent: n
          }));
        }
        get onContextMenu() {
          return It.map(this.list.onContextMenu, ({
            element: e,
            index: t,
            anchor: n,
            browserEvent: i
          }) => typeof e > "u" ? {
            element: e,
            index: t,
            anchor: n,
            browserEvent: i
          } : {
            element: this._model.get(e),
            index: t,
            anchor: n,
            browserEvent: i
          });
        }
        get model() {
          return this._model;
        }
        set model(e) {
          this._model = e, this.list.splice(0, this.list.length, s$(e.length));
        }
        get length() {
          return this.list.length;
        }
        get scrollTop() {
          return this.list.scrollTop;
        }
        set scrollTop(e) {
          this.list.scrollTop = e;
        }
        get scrollLeft() {
          return this.list.scrollLeft;
        }
        set scrollLeft(e) {
          this.list.scrollLeft = e;
        }
        setAnchor(e) {
          this.list.setAnchor(e);
        }
        getAnchor() {
          return this.list.getAnchor();
        }
        setFocus(e) {
          this.list.setFocus(e);
        }
        focusNext(e, t) {
          this.list.focusNext(e, t);
        }
        focusPrevious(e, t) {
          this.list.focusPrevious(e, t);
        }
        focusNextPage() {
          return this.list.focusNextPage();
        }
        focusPreviousPage() {
          return this.list.focusPreviousPage();
        }
        focusLast() {
          this.list.focusLast();
        }
        focusFirst() {
          this.list.focusFirst();
        }
        getFocus() {
          return this.list.getFocus();
        }
        setSelection(e, t) {
          this.list.setSelection(e, t);
        }
        getSelection() {
          return this.list.getSelection();
        }
        getSelectedElements() {
          return this.getSelection().map(e => this.model.get(e));
        }
        layout(e, t) {
          this.list.layout(e, t);
        }
        triggerTypeNavigation() {
          this.list.triggerTypeNavigation();
        }
        reveal(e, t) {
          this.list.reveal(e, t);
        }
        style(e) {
          this.list.style(e);
        }
        dispose() {
          this.list.dispose();
        }
      };
    }
  }),
  KKg = W({
    "splitview.css"() {}
  }),
  zil,
  j1i,
  S6e,
  Jhs,
  Kil,
  Yil,
  _R,
  $V,
  I$ = W({
    "splitview.js"() {
      "use strict";

      I(), Jt(), f$(), UY(), kx(), br(), Tm(), Ct(), we(), mA(), A5(), Ir(), KKg(), UY(), zil = {
        separatorBorder: Ri.transparent
      }, j1i = 0, S6e = (e => (e[e.Normal = 0] = "Normal", e[e.Low = 1] = "Low", e[e.High = 2] = "High", e))(S6e || {}), Jhs = class {
        constructor(e, t, n, i) {
          this.container = e, this.view = t, this.disposable = i, this._cachedVisibleSize = void 0, typeof n == "number" ? (this._size = n, this._cachedVisibleSize = void 0, e.classList.add("visible")) : (this._size = 0, this._cachedVisibleSize = n.cachedVisibleSize);
        }
        set size(e) {
          this._size = e;
        }
        get size() {
          return this._size;
        }
        get cachedVisibleSize() {
          return this._cachedVisibleSize;
        }
        get visible() {
          return typeof this._cachedVisibleSize > "u";
        }
        setVisible(e, t) {
          if (e !== this.visible) {
            e ? (this.size = H_(this._cachedVisibleSize, this.viewMinimumSize, this.viewMaximumSize), this._cachedVisibleSize = void 0) : (this._cachedVisibleSize = typeof t == "number" ? t : this.size, this.size = 0), this.container.classList.toggle("visible", e);
            try {
              this.view.setVisible?.(e);
            } catch (n) {
              console.error("Splitview: Failed to set visible view"), console.error(n);
            }
          }
        }
        get minimumSize() {
          return this.visible ? this.view.minimumSize : 0;
        }
        get viewMinimumSize() {
          return this.view.minimumSize;
        }
        get maximumSize() {
          return this.visible ? this.view.maximumSize : 0;
        }
        get viewMaximumSize() {
          return this.view.maximumSize;
        }
        get priority() {
          return this.view.priority;
        }
        get proportionalLayout() {
          return this.view.proportionalLayout ?? !0;
        }
        get snap() {
          return !!this.view.snap;
        }
        set enabled(e) {
          this.container.style.pointerEvents = e ? "" : "none";
        }
        layout(e, t) {
          this.layoutContainer(e);
          try {
            this.view.layout(this.size, e, t);
          } catch (n) {
            console.error("Splitview: Failed to layout view"), console.error(n);
          }
        }
        dispose() {
          this.disposable.dispose();
        }
      }, Kil = class extends Jhs {
        layoutContainer(e) {
          this.container.style.top = `${e}px`, this.container.style.height = `${this.size}px`;
        }
      }, Yil = class extends Jhs {
        layoutContainer(e) {
          this.container.style.left = `${e}px`, this.container.style.width = `${this.size}px`;
        }
      }, (e => {
        e.Distribute = {
          type: "distribute"
        };
        function t(r) {
          return {
            type: "split",
            index: r
          };
        }
        e.Split = t;
        function n(r) {
          return {
            type: "auto",
            index: r
          };
        }
        e.Auto = n;
        function i(r) {
          return {
            type: "invisible",
            cachedVisibleSize: r
          };
        }
        e.Invisible = i;
      })(_R || (_R = {})), $V = class extends Ee {
        constructor(e, t = {}) {
          super(), this.size = 0, this._contentSize = 0, this.proportions = void 0, this.viewItems = [], this.sashItems = [], this.state = 0, this._onDidSashChange = this._register(new be()), this._onDidSashReset = this._register(new be()), this._startSnappingEnabled = !0, this._endSnappingEnabled = !0, this.onDidSashChange = this._onDidSashChange.event, this.onDidSashReset = this._onDidSashReset.event, this.orientation = t.orientation ?? 0, this.inverseAltBehavior = t.inverseAltBehavior ?? !1, this.proportionalLayout = t.proportionalLayout ?? !0, this.getSashOrthogonalSize = t.getSashOrthogonalSize, this.el = document.createElement("div"), this.el.classList.add("monaco-split-view2"), this.el.classList.add(this.orientation === 0 ? "vertical" : "horizontal"), e.appendChild(this.el), this.sashContainer = Ze(this.el, ze(".sash-container")), this.viewContainer = ze(".split-view-container"), this.scrollable = this._register(new cve({
            forceIntegerValues: !0,
            smoothScrollDuration: 125,
            scheduleAtNextAnimationFrame: i => E_(Ii(this.el), i)
          })), this.scrollableElement = this._register(new a5t(this.viewContainer, {
            vertical: this.orientation === 0 ? t.scrollbarVisibility ?? 1 : 2,
            horizontal: this.orientation === 1 ? t.scrollbarVisibility ?? 1 : 2
          }, this.scrollable));
          const n = this._register(new _p(this.viewContainer, "scroll")).event;
          this._register(n(i => {
            const r = this.scrollableElement.getScrollPosition(),
              s = Math.abs(this.viewContainer.scrollLeft - r.scrollLeft) <= 1 ? void 0 : this.viewContainer.scrollLeft,
              o = Math.abs(this.viewContainer.scrollTop - r.scrollTop) <= 1 ? void 0 : this.viewContainer.scrollTop;
            (s !== void 0 || o !== void 0) && this.scrollableElement.setScrollPosition({
              scrollLeft: s,
              scrollTop: o
            });
          })), this.onDidScroll = this.scrollableElement.onScroll, this._register(this.onDidScroll(i => {
            i.scrollTopChanged && (this.viewContainer.scrollTop = i.scrollTop), i.scrollLeftChanged && (this.viewContainer.scrollLeft = i.scrollLeft);
          })), Ze(this.el, this.scrollableElement.getDomNode()), this.style(t.styles || zil), t.descriptor && (this.size = t.descriptor.size, t.descriptor.views.forEach((i, r) => {
            const s = dm(i.visible) || i.visible ? i.size : {
                type: "invisible",
                cachedVisibleSize: i.size
              },
              o = i.view;
            this.doAddView(o, s, r, !0);
          }), this._contentSize = this.viewItems.reduce((i, r) => i + r.size, 0), this.saveProportions());
        }
        get contentSize() {
          return this._contentSize;
        }
        get length() {
          return this.viewItems.length;
        }
        get minimumSize() {
          return this.viewItems.reduce((e, t) => e + t.minimumSize, 0);
        }
        get maximumSize() {
          return this.length === 0 ? Number.POSITIVE_INFINITY : this.viewItems.reduce((e, t) => e + t.maximumSize, 0);
        }
        get orthogonalStartSash() {
          return this._orthogonalStartSash;
        }
        get orthogonalEndSash() {
          return this._orthogonalEndSash;
        }
        get startSnappingEnabled() {
          return this._startSnappingEnabled;
        }
        get endSnappingEnabled() {
          return this._endSnappingEnabled;
        }
        set orthogonalStartSash(e) {
          for (const t of this.sashItems) t.sash.orthogonalStartSash = e;
          this._orthogonalStartSash = e;
        }
        set orthogonalEndSash(e) {
          for (const t of this.sashItems) t.sash.orthogonalEndSash = e;
          this._orthogonalEndSash = e;
        }
        get sashes() {
          return this.sashItems.map(e => e.sash);
        }
        set startSnappingEnabled(e) {
          this._startSnappingEnabled !== e && (this._startSnappingEnabled = e, this.updateSashEnablement());
        }
        set endSnappingEnabled(e) {
          this._endSnappingEnabled !== e && (this._endSnappingEnabled = e, this.updateSashEnablement());
        }
        style(e) {
          e.separatorBorder.isTransparent() ? (this.el.classList.remove("separator-border"), this.el.style.removeProperty("--separator-border")) : (this.el.classList.add("separator-border"), this.el.style.setProperty("--separator-border", e.separatorBorder.toString()));
        }
        addView(e, t, n = this.viewItems.length, i) {
          this.doAddView(e, t, n, i);
        }
        removeView(e, t) {
          if (e < 0 || e >= this.viewItems.length) throw new Error("Index out of bounds");
          if (this.state !== 0) throw new Error("Cant modify splitview");
          this.state = 1;
          try {
            t?.type === "auto" && (this.areViewsDistributed() ? t = {
              type: "distribute"
            } : t = {
              type: "split",
              index: t.index
            });
            const n = t?.type === "split" ? this.viewItems[t.index] : void 0,
              i = this.viewItems.splice(e, 1)[0];
            if (n && (n.size += i.size), this.viewItems.length >= 1) {
              const s = Math.max(e - 1, 0);
              this.sashItems.splice(s, 1)[0].disposable.dispose();
            }
            this.relayout(), t?.type === "distribute" && this.distributeViewSizes();
            const r = i.view;
            return i.dispose(), r;
          } finally {
            this.state = 0;
          }
        }
        removeAllViews() {
          if (this.state !== 0) throw new Error("Cant modify splitview");
          this.state = 1;
          try {
            const e = this.viewItems.splice(0, this.viewItems.length);
            for (const n of e) n.dispose();
            const t = this.sashItems.splice(0, this.sashItems.length);
            for (const n of t) n.disposable.dispose();
            return this.relayout(), e.map(n => n.view);
          } finally {
            this.state = 0;
          }
        }
        moveView(e, t) {
          if (this.state !== 0) throw new Error("Cant modify splitview");
          const n = this.getViewCachedVisibleSize(e),
            i = typeof n > "u" ? this.getViewSize(e) : _R.Invisible(n),
            r = this.removeView(e);
          this.addView(r, i, t);
        }
        swapViews(e, t) {
          if (this.state !== 0) throw new Error("Cant modify splitview");
          if (e > t) return this.swapViews(t, e);
          const n = this.getViewSize(e),
            i = this.getViewSize(t),
            r = this.removeView(t),
            s = this.removeView(e);
          this.addView(r, n, e), this.addView(s, i, t);
        }
        isViewVisible(e) {
          if (e < 0 || e >= this.viewItems.length) throw new Error("Index out of bounds");
          return this.viewItems[e].visible;
        }
        setViewVisible(e, t) {
          if (e < 0 || e >= this.viewItems.length) throw new Error("Index out of bounds");
          this.viewItems[e].setVisible(t), this.distributeEmptySpace(e), this.layoutViews(), this.saveProportions();
        }
        getViewCachedVisibleSize(e) {
          if (e < 0 || e >= this.viewItems.length) throw new Error("Index out of bounds");
          return this.viewItems[e].cachedVisibleSize;
        }
        layout(e, t) {
          const n = Math.max(this.size, this._contentSize);
          if (this.size = e, this.layoutContext = t, this.proportions) {
            let i = 0;
            for (let r = 0; r < this.viewItems.length; r++) {
              const s = this.viewItems[r],
                o = this.proportions[r];
              typeof o == "number" ? i += o : e -= s.size;
            }
            for (let r = 0; r < this.viewItems.length; r++) {
              const s = this.viewItems[r],
                o = this.proportions[r];
              typeof o == "number" && i > 0 && (s.size = H_(Math.round(o * e / i), s.minimumSize, s.maximumSize));
            }
          } else {
            const i = s$(this.viewItems.length),
              r = i.filter(o => this.viewItems[o].priority === 1),
              s = i.filter(o => this.viewItems[o].priority === 2);
            this.resize(this.viewItems.length - 1, e - n, void 0, r, s);
          }
          this.distributeEmptySpace(), this.layoutViews();
        }
        saveProportions() {
          this.proportionalLayout && this._contentSize > 0 && (this.proportions = this.viewItems.map(e => e.proportionalLayout && e.visible ? e.size / this._contentSize : void 0));
        }
        onSashStart({
          sash: e,
          start: t,
          alt: n
        }) {
          j1i++;
          for (const o of this.viewItems) o.enabled = !1;
          const i = this.sashItems.findIndex(o => o.sash === e),
            r = T_(Yt(this.el.ownerDocument.body, "keydown", o => s(this.sashDragState.current, o.altKey)), Yt(this.el.ownerDocument.body, "keyup", () => s(this.sashDragState.current, !1))),
            s = (o, a) => {
              const c = this.viewItems.map(g => g.size);
              let l = Number.NEGATIVE_INFINITY,
                u = Number.POSITIVE_INFINITY;
              if (this.inverseAltBehavior && (a = !a), a) if (i === this.sashItems.length - 1) {
                const f = this.viewItems[i];
                l = (f.minimumSize - f.size) / 2, u = (f.maximumSize - f.size) / 2;
              } else {
                const f = this.viewItems[i + 1];
                l = (f.size - f.maximumSize) / 2, u = (f.size - f.minimumSize) / 2;
              }
              let h, p;
              if (!a) {
                const g = s$(i, -1),
                  f = s$(i + 1, this.viewItems.length),
                  v = g.reduce((D, L) => D + (this.viewItems[L].minimumSize - c[L]), 0),
                  b = g.reduce((D, L) => D + (this.viewItems[L].viewMaximumSize - c[L]), 0),
                  y = f.length === 0 ? Number.POSITIVE_INFINITY : f.reduce((D, L) => D + (c[L] - this.viewItems[L].minimumSize), 0),
                  w = f.length === 0 ? Number.NEGATIVE_INFINITY : f.reduce((D, L) => D + (c[L] - this.viewItems[L].viewMaximumSize), 0),
                  E = Math.max(v, w),
                  x = Math.min(y, b),
                  A = this.findFirstSnapIndex(g),
                  M = this.findFirstSnapIndex(f);
                if (typeof A == "number") {
                  const D = this.viewItems[A],
                    L = Math.floor(D.viewMinimumSize / 2);
                  h = {
                    index: A,
                    limitDelta: D.visible ? E - L : E + L,
                    size: D.size
                  };
                }
                if (typeof M == "number") {
                  const D = this.viewItems[M],
                    L = Math.floor(D.viewMinimumSize / 2);
                  p = {
                    index: M,
                    limitDelta: D.visible ? x + L : x - L,
                    size: D.size
                  };
                }
              }
              this.sashDragState = {
                start: o,
                current: o,
                index: i,
                sizes: c,
                minDelta: l,
                maxDelta: u,
                alt: a,
                snapBefore: h,
                snapAfter: p,
                disposable: r
              };
            };
          s(t, n);
        }
        onSashChange({
          current: e
        }) {
          const {
            index: t,
            start: n,
            sizes: i,
            alt: r,
            minDelta: s,
            maxDelta: o,
            snapBefore: a,
            snapAfter: c
          } = this.sashDragState;
          this.sashDragState.current = e;
          const l = e - n,
            u = this.resize(t, l, i, void 0, void 0, s, o, a, c);
          if (r) {
            const h = t === this.sashItems.length - 1,
              p = this.viewItems.map(w => w.size),
              g = h ? t : t + 1,
              f = this.viewItems[g],
              v = f.size - f.maximumSize,
              b = f.size - f.minimumSize,
              y = h ? t - 1 : t + 1;
            this.resize(y, -u, p, void 0, void 0, v, b);
          }
          this.distributeEmptySpace(), this.layoutViews();
        }
        onSashEnd(e) {
          j1i--, this._onDidSashChange.fire(e), this.sashDragState.disposable.dispose(), this.sashDragState = void 0, this.saveProportions(), this.updateScrollableElement();
          for (const t of this.viewItems) t.enabled = !0;
        }
        onViewChange(e, t) {
          const n = this.viewItems.indexOf(e);
          n < 0 || n >= this.viewItems.length || (t = typeof t == "number" ? t : e.size, t = H_(t, e.minimumSize, e.maximumSize), this.inverseAltBehavior && n > 0 ? (this.resize(n - 1, Math.floor((e.size - t) / 2)), this.distributeEmptySpace(), this.layoutViews()) : (e.size = t, this.relayout([n], void 0)));
        }
        resizeView(e, t) {
          if (!(e < 0 || e >= this.viewItems.length)) {
            if (this.state !== 0) throw new Error("Cant modify splitview");
            this.state = 1;
            try {
              const n = s$(this.viewItems.length).filter(o => o !== e),
                i = [...n.filter(o => this.viewItems[o].priority === 1), e],
                r = n.filter(o => this.viewItems[o].priority === 2),
                s = this.viewItems[e];
              t = Math.round(t), t = H_(t, s.minimumSize, Math.min(s.maximumSize, this.size)), s.size = t, this.relayout(i, r);
            } finally {
              this.state = 0;
            }
          }
        }
        isViewExpanded(e) {
          if (e < 0 || e >= this.viewItems.length) return !1;
          for (const t of this.viewItems) if (t !== this.viewItems[e] && t.size > t.minimumSize) return !1;
          return !0;
        }
        distributeViewSizes() {
          const e = [];
          let t = 0;
          for (const o of this.viewItems) o.maximumSize - o.minimumSize > 0 && (e.push(o), t += o.size);
          const n = Math.floor(t / e.length);
          for (const o of e) o.size = H_(n, o.minimumSize, o.maximumSize);
          const i = s$(this.viewItems.length),
            r = i.filter(o => this.viewItems[o].priority === 1),
            s = i.filter(o => this.viewItems[o].priority === 2);
          this.relayout(r, s);
        }
        getViewSize(e) {
          return e < 0 || e >= this.viewItems.length ? -1 : this.viewItems[e].size;
        }
        doAddView(e, t, n = this.viewItems.length, i) {
          if (this.state !== 0) throw new Error("Cant modify splitview");
          this.state = 1;
          try {
            const r = ze(".split-view-view");
            n === this.viewItems.length ? this.viewContainer.appendChild(r) : this.viewContainer.insertBefore(r, this.viewContainer.children.item(n));
            const s = e.onDidChange(h => this.onViewChange(l, h)),
              o = en(() => r.remove()),
              a = T_(s, o);
            let c;
            typeof t == "number" ? c = t : (t.type === "auto" && (this.areViewsDistributed() ? t = {
              type: "distribute"
            } : t = {
              type: "split",
              index: t.index
            }), t.type === "split" ? c = this.getViewSize(t.index) / 2 : t.type === "invisible" ? c = {
              cachedVisibleSize: t.cachedVisibleSize
            } : c = e.minimumSize);
            const l = this.orientation === 0 ? new Kil(r, e, c, a) : new Yil(r, e, c, a);
            if (this.viewItems.splice(n, 0, l), this.viewItems.length > 1) {
              const h = {
                  orthogonalStartSash: this.orthogonalStartSash,
                  orthogonalEndSash: this.orthogonalEndSash
                },
                p = this.orientation === 0 ? new bve(this.sashContainer, {
                  getHorizontalSashTop: D => this.getSashPosition(D),
                  getHorizontalSashWidth: this.getSashOrthogonalSize
                }, {
                  ...h,
                  orientation: 1
                }) : new bve(this.sashContainer, {
                  getVerticalSashLeft: D => this.getSashPosition(D),
                  getVerticalSashHeight: this.getSashOrthogonalSize
                }, {
                  ...h,
                  orientation: 0
                }),
                g = this.orientation === 0 ? D => ({
                  sash: p,
                  start: D.startY,
                  current: D.currentY,
                  alt: D.altKey
                }) : D => ({
                  sash: p,
                  start: D.startX,
                  current: D.currentX,
                  alt: D.altKey
                }),
                v = It.map(p.onDidStart, g)(this.onSashStart, this),
                y = It.map(p.onDidChange, g)(this.onSashChange, this),
                E = It.map(p.onDidEnd, () => this.sashItems.findIndex(D => D.sash === p))(this.onSashEnd, this),
                x = p.onDidReset(() => {
                  const D = this.sashItems.findIndex(B => B.sash === p),
                    L = s$(D, -1),
                    O = s$(D + 1, this.viewItems.length),
                    F = this.findFirstSnapIndex(L),
                    H = this.findFirstSnapIndex(O);
                  typeof F == "number" && !this.viewItems[F].visible || typeof H == "number" && !this.viewItems[H].visible || this._onDidSashReset.fire(D);
                }),
                A = T_(v, y, E, x, p),
                M = {
                  sash: p,
                  disposable: A
                };
              this.sashItems.splice(n - 1, 0, M);
            }
            r.appendChild(e.element);
            let u;
            typeof t != "number" && t.type === "split" && (u = [t.index]), i || this.relayout([n], u), !i && typeof t != "number" && t.type === "distribute" && this.distributeViewSizes();
          } finally {
            this.state = 0;
          }
        }
        relayout(e, t) {
          const n = this.viewItems.reduce((i, r) => i + r.size, 0);
          this.resize(this.viewItems.length - 1, this.size - n, void 0, e, t), this.distributeEmptySpace(), this.layoutViews(), this.saveProportions();
        }
        resize(e, t, n = this.viewItems.map(l => l.size), i, r, s = Number.NEGATIVE_INFINITY, o = Number.POSITIVE_INFINITY, a, c) {
          if (e < 0 || e >= this.viewItems.length) return 0;
          const l = s$(e, -1),
            u = s$(e + 1, this.viewItems.length);
          if (r) for (const M of r) qes(l, M), qes(u, M);
          if (i) for (const M of i) Kbi(l, M), Kbi(u, M);
          const h = l.map(M => this.viewItems[M]),
            p = l.map(M => n[M]),
            g = u.map(M => this.viewItems[M]),
            f = u.map(M => n[M]),
            v = l.reduce((M, D) => M + (this.viewItems[D].minimumSize - n[D]), 0),
            b = l.reduce((M, D) => M + (this.viewItems[D].maximumSize - n[D]), 0),
            y = u.length === 0 ? Number.POSITIVE_INFINITY : u.reduce((M, D) => M + (n[D] - this.viewItems[D].minimumSize), 0),
            w = u.length === 0 ? Number.NEGATIVE_INFINITY : u.reduce((M, D) => M + (n[D] - this.viewItems[D].maximumSize), 0),
            E = Math.max(v, w, s),
            x = Math.min(y, b, o);
          let A = !1;
          if (a) {
            const M = this.viewItems[a.index],
              D = t >= a.limitDelta;
            A = D !== M.visible, M.setVisible(D, a.size);
          }
          if (!A && c) {
            const M = this.viewItems[c.index],
              D = t < c.limitDelta;
            A = D !== M.visible, M.setVisible(D, c.size);
          }
          if (A) return this.resize(e, t, n, i, r, s, o);
          t = H_(t, E, x);
          for (let M = 0, D = t; M < h.length; M++) {
            const L = h[M],
              O = H_(p[M] + D, L.minimumSize, L.maximumSize),
              F = O - p[M];
            D -= F, L.size = O;
          }
          for (let M = 0, D = t; M < g.length; M++) {
            const L = g[M],
              O = H_(f[M] - D, L.minimumSize, L.maximumSize),
              F = O - f[M];
            D += F, L.size = O;
          }
          return t;
        }
        distributeEmptySpace(e) {
          const t = this.viewItems.reduce((o, a) => o + a.size, 0);
          let n = this.size - t;
          const i = s$(this.viewItems.length - 1, -1),
            r = i.filter(o => this.viewItems[o].priority === 1),
            s = i.filter(o => this.viewItems[o].priority === 2);
          for (const o of s) qes(i, o);
          for (const o of r) Kbi(i, o);
          typeof e == "number" && Kbi(i, e);
          for (let o = 0; n !== 0 && o < i.length; o++) {
            const a = this.viewItems[i[o]],
              c = H_(a.size + n, a.minimumSize, a.maximumSize),
              l = c - a.size;
            n -= l, a.size = c;
          }
        }
        layoutViews() {
          this._contentSize = this.viewItems.reduce((t, n) => t + n.size, 0);
          let e = 0;
          for (const t of this.viewItems) t.layout(e, this.layoutContext), e += t.size;
          this.sashItems.forEach(t => t.sash.layout()), this.updateSashEnablement(), j1i === 0 && this.updateScrollableElement();
        }
        updateScrollableElement() {
          this.orientation === 0 ? this.scrollableElement.setScrollDimensions({
            height: this.size,
            scrollHeight: this._contentSize
          }) : this.scrollableElement.setScrollDimensions({
            width: this.size,
            scrollWidth: this._contentSize
          });
        }
        updateSashEnablement() {
          let e = !1;
          const t = this.viewItems.map(a => e = a.size - a.minimumSize > 0 || e);
          e = !1;
          const n = this.viewItems.map(a => e = a.maximumSize - a.size > 0 || e),
            i = [...this.viewItems].reverse();
          e = !1;
          const r = i.map(a => e = a.size - a.minimumSize > 0 || e).reverse();
          e = !1;
          const s = i.map(a => e = a.maximumSize - a.size > 0 || e).reverse();
          let o = 0;
          for (let a = 0; a < this.sashItems.length; a++) {
            const {
                sash: c
              } = this.sashItems[a],
              l = this.viewItems[a];
            o += l.size;
            const u = !(t[a] && s[a + 1]),
              h = !(n[a] && r[a + 1]);
            if (u && h) {
              const p = s$(a, -1),
                g = s$(a + 1, this.viewItems.length),
                f = this.findFirstSnapIndex(p),
                v = this.findFirstSnapIndex(g),
                b = typeof f == "number" && !this.viewItems[f].visible,
                y = typeof v == "number" && !this.viewItems[v].visible;
              b && r[a] && (o > 0 || this.startSnappingEnabled) ? c.state = 1 : y && t[a] && (o < this._contentSize || this.endSnappingEnabled) ? c.state = 2 : c.state = 0;
            } else u && !h ? c.state = 1 : !u && h ? c.state = 2 : c.state = 3;
          }
        }
        getSashPosition(e) {
          let t = 0;
          for (let n = 0; n < this.sashItems.length; n++) if (t += this.viewItems[n].size, this.sashItems[n].sash === e) return t;
          return 0;
        }
        findFirstSnapIndex(e) {
          for (const t of e) {
            const n = this.viewItems[t];
            if (n.visible && n.snap) return t;
          }
          for (const t of e) {
            const n = this.viewItems[t];
            if (n.visible && n.maximumSize - n.minimumSize > 0) return;
            if (!n.visible && n.snap) return t;
          }
        }
        areViewsDistributed() {
          let e, t;
          for (const n of this.viewItems) if (e = e === void 0 ? n.size : Math.min(e, n.size), t = t === void 0 ? n.size : Math.max(t, n.size), t - e > 2) return !1;
          return !0;
        }
        dispose() {
          this.sashDragState?.disposable.dispose(), Oo(this.viewItems), this.viewItems = [], this.sashItems.forEach(e => e.disposable.dispose()), this.sashItems = [], super.dispose();
        }
      };
    }
  }),
  YKg = W({
    "table.css"() {}
  });
function XKg(e) {
  return {
    getHeight(t) {
      return e.getHeight(t);
    },
    getTemplateId() {
      return tps.TemplateId;
    }
  };
}