var Dhs,
  WY,
  kKg = W({
    "contentHoverWidget.js"() {
      "use strict";

      I(), Jt(), ao(), SKg(), dn(), Sn(), Hp(), wd(), Rb(), Ct(), Dhs = 30, WY = class extends oil {
        constructor(e, t, n, i, r) {
          const s = e.getOption(68) + 8,
            o = 150,
            a = new Pc(o, s);
          super(e, a), this._configurationService = n, this._accessibilityService = i, this._keybindingService = r, this._hover = this._register(new g1i(!0)), this._onDidResize = this._register(new be()), this.onDidResize = this._onDidResize.event, this._onDidScroll = this._register(new be()), this.onDidScroll = this._onDidScroll.event, this._minimumSize = a, this._hoverVisibleKey = mn.hoverVisible.bindTo(t), this._hoverFocusedKey = mn.hoverFocused.bindTo(t), Ze(this._resizableNode.domNode, this._hover.containerDomNode), this._resizableNode.domNode.style.zIndex = "50", this._resizableNode.domNode.className = "monaco-resizable-hover", this._register(this._editor.onDidLayoutChange(() => {
            this.isVisible && this._updateMaxDimensions();
          })), this._register(this._editor.onDidChangeConfiguration(l => {
            l.hasChanged(52) && this._updateFont();
          }));
          const c = this._register(uw(this._resizableNode.domNode));
          this._register(c.onDidFocus(() => {
            this._hoverFocusedKey.set(!0);
          })), this._register(c.onDidBlur(() => {
            this._hoverFocusedKey.set(!1);
          })), this._register(this._hover.scrollbar.onScroll(l => {
            this._onDidScroll.fire(l);
          })), this._setRenderedHover(void 0), this._editor.addContentWidget(this);
        }
        get isVisibleFromKeyboard() {
          return this._renderedHover?.source === 2;
        }
        get isVisible() {
          return this._hoverVisibleKey.get() ?? !1;
        }
        get isFocused() {
          return this._hoverFocusedKey.get() ?? !1;
        }
        dispose() {
          super.dispose(), this._renderedHover?.dispose(), this._editor.removeContentWidget(this);
        }
        getId() {
          return WY.ID;
        }
        static _applyDimensions(e, t, n) {
          const i = typeof t == "number" ? `${t}px` : t,
            r = typeof n == "number" ? `${n}px` : n;
          e.style.width = i, e.style.height = r;
        }
        _setContentsDomNodeDimensions(e, t) {
          const n = this._hover.contentsDomNode;
          return WY._applyDimensions(n, e, t);
        }
        _setContainerDomNodeDimensions(e, t) {
          const n = this._hover.containerDomNode;
          return WY._applyDimensions(n, e, t);
        }
        _setScrollableElementDimensions(e, t) {
          const n = this._hover.scrollbar.getDomNode();
          return WY._applyDimensions(n, e, t);
        }
        _setHoverWidgetDimensions(e, t) {
          this._setContainerDomNodeDimensions(e, t), this._setScrollableElementDimensions(e, t), this._setContentsDomNodeDimensions(e, t), this._layoutContentWidget();
        }
        static _applyMaxDimensions(e, t, n) {
          const i = typeof t == "number" ? `${t}px` : t,
            r = typeof n == "number" ? `${n}px` : n;
          e.style.maxWidth = i, e.style.maxHeight = r;
        }
        _setHoverWidgetMaxDimensions(e, t) {
          WY._applyMaxDimensions(this._hover.contentsDomNode, e, t), WY._applyMaxDimensions(this._hover.scrollbar.getDomNode(), e, t), WY._applyMaxDimensions(this._hover.containerDomNode, e, t), this._hover.containerDomNode.style.setProperty("--vscode-hover-maxWidth", typeof e == "number" ? `${e}px` : e), this._layoutContentWidget();
        }
        _setAdjustedHoverWidgetDimensions(e) {
          this._setHoverWidgetMaxDimensions("none", "none"), this._setHoverWidgetDimensions(e.width, e.height);
        }
        _updateResizableNodeMaxDimensions() {
          const e = this._findMaximumRenderingWidth() ?? 1 / 0,
            t = this._findMaximumRenderingHeight() ?? 1 / 0;
          this._resizableNode.maxSize = new Pc(e, t), this._setHoverWidgetMaxDimensions(e, t);
        }
        _resize(e) {
          WY._lastDimensions = new Pc(e.width, e.height), this._setAdjustedHoverWidgetDimensions(e), this._resizableNode.layout(e.height, e.width), this._updateResizableNodeMaxDimensions(), this._hover.scrollbar.scanDomNode(), this._editor.layoutContentWidget(this), this._onDidResize.fire();
        }
        _findAvailableSpaceVertically() {
          const e = this._renderedHover?.showAtPosition;
          if (e) return this._positionPreference === 1 ? this._availableVerticalSpaceAbove(e) : this._availableVerticalSpaceBelow(e);
        }
        _findMaximumRenderingHeight() {
          const e = this._findAvailableSpaceVertically();
          if (!e) return;
          let n = this._hover.contentsDomNode.children.length - 1;
          return Array.from(this._hover.contentsDomNode.children).forEach(i => {
            n += i.clientHeight;
          }), Math.min(e, n);
        }
        _isHoverTextOverflowing() {
          this._hover.containerDomNode.style.setProperty("--vscode-hover-whiteSpace", "nowrap"), this._hover.containerDomNode.style.setProperty("--vscode-hover-sourceWhiteSpace", "nowrap");
          const e = Array.from(this._hover.contentsDomNode.children).some(t => t.scrollWidth > t.clientWidth);
          return this._hover.containerDomNode.style.removeProperty("--vscode-hover-whiteSpace"), this._hover.containerDomNode.style.removeProperty("--vscode-hover-sourceWhiteSpace"), e;
        }
        _findMaximumRenderingWidth() {
          if (!this._editor || !this._editor.hasModel()) return;
          const e = this._isHoverTextOverflowing(),
            t = typeof this._contentWidth > "u" ? 0 : this._contentWidth;
          return e || this._hover.containerDomNode.clientWidth < t ? wV(this._hover.containerDomNode.ownerDocument.body).width - 14 : this._hover.containerDomNode.clientWidth;
        }
        isMouseGettingCloser(e, t) {
          if (!this._renderedHover) return !1;
          if (this._renderedHover.initialMousePosX === void 0 || this._renderedHover.initialMousePosY === void 0) return this._renderedHover.initialMousePosX = e, this._renderedHover.initialMousePosY = t, !1;
          const n = Nk(this.getDomNode());
          this._renderedHover.closestMouseDistance === void 0 && (this._renderedHover.closestMouseDistance = ail(this._renderedHover.initialMousePosX, this._renderedHover.initialMousePosY, n.left, n.top, n.width, n.height));
          const i = ail(e, t, n.left, n.top, n.width, n.height);
          return i > this._renderedHover.closestMouseDistance + 4 ? !1 : (this._renderedHover.closestMouseDistance = Math.min(this._renderedHover.closestMouseDistance, i), !0);
        }
        _setRenderedHover(e) {
          this._renderedHover?.dispose(), this._renderedHover = e, this._hoverVisibleKey.set(!!e), this._hover.containerDomNode.classList.toggle("hidden", !e);
        }
        _updateFont() {
          const {
              fontSize: e,
              lineHeight: t
            } = this._editor.getOption(52),
            n = this._hover.contentsDomNode;
          n.style.fontSize = `${e}px`, n.style.lineHeight = `${t / e}`, Array.prototype.slice.call(this._hover.contentsDomNode.getElementsByClassName("code")).forEach(r => this._editor.applyFontInfo(r));
        }
        _updateContent(e) {
          const t = this._hover.contentsDomNode;
          t.style.paddingBottom = "", t.textContent = "", t.appendChild(e);
        }
        _layoutContentWidget() {
          this._editor.layoutContentWidget(this), this._hover.onContentsChanged();
        }
        _updateMaxDimensions() {
          const e = Math.max(this._editor.getLayoutInfo().height / 4, 250, WY._lastDimensions.height),
            t = Math.max(this._editor.getLayoutInfo().width * .66, 750, WY._lastDimensions.width);
          this._resizableNode.maxSize = new Pc(t, e), this._setHoverWidgetMaxDimensions(t, e);
        }
        _render(e) {
          this._setRenderedHover(e), this._updateFont(), this._updateContent(e.domNode), this.onContentsChanged(), this._editor.render();
        }
        getPosition() {
          return this._renderedHover ? {
            position: this._renderedHover.showAtPosition,
            secondaryPosition: this._renderedHover.showAtSecondaryPosition,
            positionAffinity: this._renderedHover.shouldAppearBeforeContent ? 3 : void 0,
            preference: [this._positionPreference ?? 1]
          } : null;
        }
        show(e) {
          if (!this._editor || !this._editor.hasModel()) return;
          this._render(e);
          const t = uee(this._hover.containerDomNode),
            n = e.showAtPosition;
          this._positionPreference = this._findPositionPreference(t, n) ?? 1, this.onContentsChanged(), e.shouldFocus && this._hover.containerDomNode.focus(), this._onDidResize.fire();
          const r = this._hover.containerDomNode.ownerDocument.activeElement === this._hover.containerDomNode && qtl(this._configurationService.getValue("accessibility.verbosity.hover") === !0 && this._accessibilityService.isScreenReaderOptimized(), this._keybindingService.lookupKeybinding("editor.action.accessibleView")?.getAriaLabel() ?? "");
          r && (this._hover.contentsDomNode.ariaLabel = this._hover.contentsDomNode.textContent + ", " + r);
        }
        hide() {
          if (!this._renderedHover) return;
          const e = this._renderedHover.shouldFocus || this._hoverFocusedKey.get();
          this._setRenderedHover(void 0), this._resizableNode.maxSize = new Pc(1 / 0, 1 / 0), this._resizableNode.clearSashHoverState(), this._hoverFocusedKey.set(!1), this._editor.layoutContentWidget(this), e && this._editor.focus();
        }
        _removeConstraintsRenderNormally() {
          const e = this._editor.getLayoutInfo();
          this._resizableNode.layout(e.height, e.width), this._setHoverWidgetDimensions("auto", "auto"), this._updateMaxDimensions();
        }
        setMinimumDimensions(e) {
          this._minimumSize = new Pc(Math.max(this._minimumSize.width, e.width), Math.max(this._minimumSize.height, e.height)), this._updateMinimumWidth();
        }
        _updateMinimumWidth() {
          const e = typeof this._contentWidth > "u" ? this._minimumSize.width : Math.min(this._contentWidth, this._minimumSize.width);
          this._resizableNode.minSize = new Pc(e, this._minimumSize.height);
        }
        onContentsChanged() {
          this._removeConstraintsRenderNormally();
          const e = this._hover.contentsDomNode;
          let t = uee(e),
            n = $P(e) + 2;
          if (this._resizableNode.layout(t, n), this._setHoverWidgetDimensions(n, t), t = uee(e), n = $P(e), this._contentWidth = n, this._updateMinimumWidth(), this._resizableNode.layout(t, n), this._renderedHover?.showAtPosition) {
            const i = uee(this._hover.containerDomNode);
            this._positionPreference = this._findPositionPreference(i, this._renderedHover.showAtPosition);
          }
          this._layoutContentWidget();
        }
        focus() {
          this._hover.containerDomNode.focus();
        }
        scrollUp() {
          const e = this._hover.scrollbar.getScrollPosition().scrollTop,
            t = this._editor.getOption(52);
          this._hover.scrollbar.setScrollPosition({
            scrollTop: e - t.lineHeight
          });
        }
        scrollDown() {
          const e = this._hover.scrollbar.getScrollPosition().scrollTop,
            t = this._editor.getOption(52);
          this._hover.scrollbar.setScrollPosition({
            scrollTop: e + t.lineHeight
          });
        }
        scrollLeft() {
          const e = this._hover.scrollbar.getScrollPosition().scrollLeft;
          this._hover.scrollbar.setScrollPosition({
            scrollLeft: e - Dhs
          });
        }
        scrollRight() {
          const e = this._hover.scrollbar.getScrollPosition().scrollLeft;
          this._hover.scrollbar.setScrollPosition({
            scrollLeft: e + Dhs
          });
        }
        pageUp() {
          const e = this._hover.scrollbar.getScrollPosition().scrollTop,
            t = this._hover.scrollbar.getScrollDimensions().height;
          this._hover.scrollbar.setScrollPosition({
            scrollTop: e - t
          });
        }
        pageDown() {
          const e = this._hover.scrollbar.getScrollPosition().scrollTop,
            t = this._hover.scrollbar.getScrollDimensions().height;
          this._hover.scrollbar.setScrollPosition({
            scrollTop: e + t
          });
        }
        goToTop() {
          this._hover.scrollbar.setScrollPosition({
            scrollTop: 0
          });
        }
        goToBottom() {
          this._hover.scrollbar.setScrollPosition({
            scrollTop: this._hover.scrollbar.getScrollDimensions().scrollHeight
          });
        }
      }, WY.ID = "editor.contrib.resizableContentHoverWidget", WY._lastDimensions = new Pc(0, 0), WY = re([C(1, Tn), C(2, qt), C(3, Cm), C(4, Yr)], WY);
    }
  }),
  cil,
  wKg = W({
    "contentHoverComputer.js"() {
      "use strict";

      I(), br(), gn(), cil = class pUa {
        constructor(t, n) {
          this._editor = t, this._participants = n;
        }
        static _getLineDecorations(t, n) {
          if (n.type !== 1 && !n.supportsMarkerHover) return [];
          const i = t.getModel(),
            r = n.range.startLineNumber;
          if (r > i.getLineCount()) return [];
          const s = i.getLineMaxColumn(r);
          return t.getLineDecorations(r).filter(o => {
            if (o.options.isWholeLine) return !0;
            const a = o.range.startLineNumber === r ? o.range.startColumn : 1,
              c = o.range.endLineNumber === r ? o.range.endColumn : s;
            if (o.options.showIfCollapsed) {
              if (a > n.range.startColumn + 1 || n.range.endColumn - 1 > c) return !1;
            } else if (a > n.range.startColumn || n.range.endColumn > c) return !1;
            return !0;
          });
        }
        computeAsync(t, n) {
          const i = t.anchor;
          if (!this._editor.hasModel() || !i) return NW.EMPTY;
          const r = pUa._getLineDecorations(this._editor, i);
          return NW.merge(this._participants.map(s => s.computeAsync ? s.computeAsync(i, r, t.source, n) : NW.EMPTY));
        }
        computeSync(t) {
          if (!this._editor.hasModel()) return [];
          const n = t.anchor,
            i = pUa._getLineDecorations(this._editor, n);
          let r = [];
          for (const s of this._participants) r = r.concat(s.computeSync(n, i, t.source));
          return id(r);
        }
      };
    }
  }),
  Phs,
  lil,
  CKg = W({
    "contentHoverTypes.js"() {
      "use strict";

      I(), Phs = class {
        constructor(e, t, n) {
          this.hoverParts = e, this.isComplete = t, this.options = n;
        }
        filter(e) {
          const t = this.hoverParts.filter(n => n.isValidForHoverAnchor(e));
          return t.length === this.hoverParts.length ? this : new lil(this, t, this.isComplete, this.options);
        }
      }, lil = class extends Phs {
        constructor(e, t, n, i) {
          super(t, n, i), this.original = e;
        }
        filter(e) {
          return this.original.filter(e);
        }
      };
    }
  }),
  Lhs,
  akn,
  uil = W({
    "contentHoverStatusBar.js"() {
      "use strict";

      I(), Jt(), Rb(), we(), ao(), yu(), Ff(), Lhs = ze, akn = class extends Ee {
        constructor(e, t) {
          super(), this._keybindingService = e, this._hoverService = t, this.actions = [], this._hasContent = !1, this.hoverElement = Lhs("div.hover-row.status-bar"), this.hoverElement.tabIndex = 0, this.actionsElement = Ze(this.hoverElement, Lhs("div.actions"));
        }
        get hasContent() {
          return this._hasContent;
        }
        addAction(e) {
          const t = this._keybindingService.lookupKeybinding(e.commandId),
            n = t ? t.getLabel() : null;
          this._hasContent = !0;
          const i = this._register(qds.render(this.actionsElement, e, n));
          return this._register(this._hoverService.setupManagedHover(dh("element"), i.actionContainer, i.actionRenderedLabel)), this.actions.push(i), i;
        }
        append(e) {
          const t = Ze(this.actionsElement, e);
          return this._hasContent = !0, t;
        }
      }, akn = re([C(0, Yr), C(1, _a)], akn);
    }
  });
async function TKg(e, t, n, i, r) {
  const s = await Promise.resolve(e.provideHover(n, i, r)).catch(s1);
  if (!(!s || !EKg(s))) return new hil(e, s, t);
}
function Nhs(e, t, n, i, r = !1) {
  const o = e.ordered(t, r).map((a, c) => TKg(a, c, t, n, i));
  return NW.fromPromisesResolveOrder(o).coalesce();
}
function dil(e, t, n, i, r = !1) {
  return Nhs(e, t, n, i, r).map(s => s.hover).toPromise();
}
function EKg(e) {
  const t = typeof e.range < "u",
    n = typeof e.contents < "u" && e.contents && e.contents.length > 0;
  return t && n;
}
var hil,
  pil = W({
    "getHover.js"() {
      "use strict";

      I(), gn(), Lr(), ii(), Cc(), Ih(), hil = class {
        constructor(e, t, n) {
          this.provider = e, this.hover = t, this.ordinal = n;
        }
      }, yY("_executeHoverProvider", (e, t, n) => {
        const i = e.get(sl);
        return dil(i.hoverProvider, t, n, ur.None);
      }), yY("_executeHoverProvider_recursive", (e, t, n) => {
        const i = e.get(sl);
        return dil(i.hoverProvider, t, n, ur.None, !0);
      });
    }
  });
function IKg(e, t, n, i, r) {
  t.sort(OP(o => o.ordinal, b5));
  const s = [];
  for (const o of t) s.push(mil(n, o, i, r, e.onContentsChanged));
  return new AXe(s);
}
function mil(e, t, n, i, r) {
  const s = new We(),
    o = y6e("div.hover-row"),
    a = y6e("div.hover-row-contents");
  o.appendChild(a);
  const c = t.contents;
  for (const u of c) {
    if (T5t(u)) continue;
    const h = y6e("div.markdown-hover"),
      p = Ze(h, y6e("div.hover-contents")),
      g = new b2({
        editor: e
      }, n, i),
      f = s.add(g.render(u, {
        asyncRenderCallback: () => {
          p.className = "hover-contents code-hover-contents", r();
        }
      }));
    p.appendChild(f.element), a.appendChild(h);
  }
  return {
    hoverPart: t,
    hoverElement: o,
    dispose() {
      s.dispose();
    }
  };
}
function gil(e, t) {
  switch (t) {
    case H3.Increase:
      {
        const n = e.lookupKeybinding(cvt);
        return n ? k(1277, null, n.getLabel()) : k(1278, null);
      }
    case H3.Decrease:
      {
        const n = e.lookupKeybinding(lvt);
        return n ? k(1279, null, n.getLabel()) : k(1280, null);
      }
  }
}