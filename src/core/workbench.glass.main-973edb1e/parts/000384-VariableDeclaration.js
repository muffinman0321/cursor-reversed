var Eta,
  Toe,
  v_1 = L({
    "contentHoverWidget.js"() {
      "use strict";

      E(), qn(), nu(), g_1(), Vi(), ur(), Cy(), hf(), x0(), qt(), Eta = 30, Toe = class extends Ohh {
        constructor(t, e, n, i, r) {
          const s = t.getOption(68) + 8,
            o = 150,
            a = new ed(o, s);
          super(t, a), this._configurationService = n, this._accessibilityService = i, this._keybindingService = r, this._hover = this._register(new O2r(!0)), this._onDidResize = this._register(new Ze()), this.onDidResize = this._onDidResize.event, this._onDidScroll = this._register(new Ze()), this.onDidScroll = this._onDidScroll.event, this._minimumSize = a, this._hoverVisibleKey = ui.hoverVisible.bindTo(e), this._hoverFocusedKey = ui.hoverFocused.bindTo(e), gr(this._resizableNode.domNode, this._hover.containerDomNode), this._resizableNode.domNode.style.zIndex = "50", this._resizableNode.domNode.className = "monaco-resizable-hover", this._register(this._editor.onDidLayoutChange(() => {
            this.isVisible && this._updateMaxDimensions();
          })), this._register(this._editor.onDidChangeConfiguration(c => {
            c.hasChanged(52) && this._updateFont();
          }));
          const l = this._register(U3(this._resizableNode.domNode));
          this._register(l.onDidFocus(() => {
            this._hoverFocusedKey.set(!0);
          })), this._register(l.onDidBlur(() => {
            this._hoverFocusedKey.set(!1);
          })), this._register(this._hover.scrollbar.onScroll(c => {
            this._onDidScroll.fire(c);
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
          return Toe.ID;
        }
        static _applyDimensions(t, e, n) {
          const i = typeof e == "number" ? `${e}px` : e,
            r = typeof n == "number" ? `${n}px` : n;
          t.style.width = i, t.style.height = r;
        }
        _setContentsDomNodeDimensions(t, e) {
          const n = this._hover.contentsDomNode;
          return Toe._applyDimensions(n, t, e);
        }
        _setContainerDomNodeDimensions(t, e) {
          const n = this._hover.containerDomNode;
          return Toe._applyDimensions(n, t, e);
        }
        _setScrollableElementDimensions(t, e) {
          const n = this._hover.scrollbar.getDomNode();
          return Toe._applyDimensions(n, t, e);
        }
        _setHoverWidgetDimensions(t, e) {
          this._setContainerDomNodeDimensions(t, e), this._setScrollableElementDimensions(t, e), this._setContentsDomNodeDimensions(t, e), this._layoutContentWidget();
        }
        static _applyMaxDimensions(t, e, n) {
          const i = typeof e == "number" ? `${e}px` : e,
            r = typeof n == "number" ? `${n}px` : n;
          t.style.maxWidth = i, t.style.maxHeight = r;
        }
        _setHoverWidgetMaxDimensions(t, e) {
          Toe._applyMaxDimensions(this._hover.contentsDomNode, t, e), Toe._applyMaxDimensions(this._hover.scrollbar.getDomNode(), t, e), Toe._applyMaxDimensions(this._hover.containerDomNode, t, e), this._hover.containerDomNode.style.setProperty("--vscode-hover-maxWidth", typeof t == "number" ? `${t}px` : t), this._layoutContentWidget();
        }
        _setAdjustedHoverWidgetDimensions(t) {
          this._setHoverWidgetMaxDimensions("none", "none"), this._setHoverWidgetDimensions(t.width, t.height);
        }
        _updateResizableNodeMaxDimensions() {
          const t = this._findMaximumRenderingWidth() ?? 1 / 0,
            e = this._findMaximumRenderingHeight() ?? 1 / 0;
          this._resizableNode.maxSize = new ed(t, e), this._setHoverWidgetMaxDimensions(t, e);
        }
        _resize(t) {
          Toe._lastDimensions = new ed(t.width, t.height), this._setAdjustedHoverWidgetDimensions(t), this._resizableNode.layout(t.height, t.width), this._updateResizableNodeMaxDimensions(), this._hover.scrollbar.scanDomNode(), this._editor.layoutContentWidget(this), this._onDidResize.fire();
        }
        _findAvailableSpaceVertically() {
          const t = this._renderedHover?.showAtPosition;
          if (t) return this._positionPreference === 1 ? this._availableVerticalSpaceAbove(t) : this._availableVerticalSpaceBelow(t);
        }
        _findMaximumRenderingHeight() {
          const t = this._findAvailableSpaceVertically();
          if (!t) return;
          let n = this._hover.contentsDomNode.children.length - 1;
          return Array.from(this._hover.contentsDomNode.children).forEach(i => {
            n += i.clientHeight;
          }), Math.min(t, n);
        }
        _isHoverTextOverflowing() {
          this._hover.containerDomNode.style.setProperty("--vscode-hover-whiteSpace", "nowrap"), this._hover.containerDomNode.style.setProperty("--vscode-hover-sourceWhiteSpace", "nowrap");
          const t = Array.from(this._hover.contentsDomNode.children).some(e => e.scrollWidth > e.clientWidth);
          return this._hover.containerDomNode.style.removeProperty("--vscode-hover-whiteSpace"), this._hover.containerDomNode.style.removeProperty("--vscode-hover-sourceWhiteSpace"), t;
        }
        _findMaximumRenderingWidth() {
          if (!this._editor || !this._editor.hasModel()) return;
          const t = this._isHoverTextOverflowing(),
            e = typeof this._contentWidth > "u" ? 0 : this._contentWidth;
          return t || this._hover.containerDomNode.clientWidth < e ? ehe(this._hover.containerDomNode.ownerDocument.body).width - 14 : this._hover.containerDomNode.clientWidth;
        }
        isMouseGettingCloser(t, e) {
          if (!this._renderedHover) return !1;
          if (this._renderedHover.initialMousePosX === void 0 || this._renderedHover.initialMousePosY === void 0) return this._renderedHover.initialMousePosX = t, this._renderedHover.initialMousePosY = e, !1;
          const n = Ox(this.getDomNode());
          this._renderedHover.closestMouseDistance === void 0 && (this._renderedHover.closestMouseDistance = Fhh(this._renderedHover.initialMousePosX, this._renderedHover.initialMousePosY, n.left, n.top, n.width, n.height));
          const i = Fhh(t, e, n.left, n.top, n.width, n.height);
          return i > this._renderedHover.closestMouseDistance + 4 ? !1 : (this._renderedHover.closestMouseDistance = Math.min(this._renderedHover.closestMouseDistance, i), !0);
        }
        _setRenderedHover(t) {
          this._renderedHover?.dispose(), this._renderedHover = t, this._hoverVisibleKey.set(!!t), this._hover.containerDomNode.classList.toggle("hidden", !t);
        }
        _updateFont() {
          const {
              fontSize: t,
              lineHeight: e
            } = this._editor.getOption(52),
            n = this._hover.contentsDomNode;
          n.style.fontSize = `${t}px`, n.style.lineHeight = `${e / t}`, Array.prototype.slice.call(this._hover.contentsDomNode.getElementsByClassName("code")).forEach(r => this._editor.applyFontInfo(r));
        }
        _updateContent(t) {
          const e = this._hover.contentsDomNode;
          e.style.paddingBottom = "", e.textContent = "", e.appendChild(t);
        }
        _layoutContentWidget() {
          this._editor.layoutContentWidget(this), this._hover.onContentsChanged();
        }
        _updateMaxDimensions() {
          const t = Math.max(this._editor.getLayoutInfo().height / 4, 250, Toe._lastDimensions.height),
            e = Math.max(this._editor.getLayoutInfo().width * .66, 750, Toe._lastDimensions.width);
          this._resizableNode.maxSize = new ed(e, t), this._setHoverWidgetMaxDimensions(e, t);
        }
        _render(t) {
          this._setRenderedHover(t), this._updateFont(), this._updateContent(t.domNode), this.onContentsChanged(), this._editor.render();
        }
        getPosition() {
          return this._renderedHover ? {
            position: this._renderedHover.showAtPosition,
            secondaryPosition: this._renderedHover.showAtSecondaryPosition,
            positionAffinity: this._renderedHover.shouldAppearBeforeContent ? 3 : void 0,
            preference: [this._positionPreference ?? 1]
          } : null;
        }
        show(t) {
          if (!this._editor || !this._editor.hasModel()) return;
          this._render(t);
          const e = YAe(this._hover.containerDomNode),
            n = t.showAtPosition;
          this._positionPreference = this._findPositionPreference(e, n) ?? 1, this.onContentsChanged(), t.shouldFocus && this._hover.containerDomNode.focus(), this._onDidResize.fire();
          const r = this._hover.containerDomNode.ownerDocument.activeElement === this._hover.containerDomNode && rdh(this._configurationService.getValue("accessibility.verbosity.hover") === !0 && this._accessibilityService.isScreenReaderOptimized(), this._keybindingService.lookupKeybinding("editor.action.accessibleView")?.getAriaLabel() ?? "");
          r && (this._hover.contentsDomNode.ariaLabel = this._hover.contentsDomNode.textContent + ", " + r);
        }
        hide() {
          if (!this._renderedHover) return;
          const t = this._renderedHover.shouldFocus || this._hoverFocusedKey.get();
          this._setRenderedHover(void 0), this._resizableNode.maxSize = new ed(1 / 0, 1 / 0), this._resizableNode.clearSashHoverState(), this._hoverFocusedKey.set(!1), this._editor.layoutContentWidget(this), t && this._editor.focus();
        }
        _removeConstraintsRenderNormally() {
          const t = this._editor.getLayoutInfo();
          this._resizableNode.layout(t.height, t.width), this._setHoverWidgetDimensions("auto", "auto"), this._updateMaxDimensions();
        }
        setMinimumDimensions(t) {
          this._minimumSize = new ed(Math.max(this._minimumSize.width, t.width), Math.max(this._minimumSize.height, t.height)), this._updateMinimumWidth();
        }
        _updateMinimumWidth() {
          const t = typeof this._contentWidth > "u" ? this._minimumSize.width : Math.min(this._contentWidth, this._minimumSize.width);
          this._resizableNode.minSize = new ed(t, this._minimumSize.height);
        }
        onContentsChanged() {
          this._removeConstraintsRenderNormally();
          const t = this._hover.contentsDomNode;
          let e = YAe(t),
            n = Bj(t) + 2;
          if (this._resizableNode.layout(e, n), this._setHoverWidgetDimensions(n, e), e = YAe(t), n = Bj(t), this._contentWidth = n, this._updateMinimumWidth(), this._resizableNode.layout(e, n), this._renderedHover?.showAtPosition) {
            const i = YAe(this._hover.containerDomNode);
            this._positionPreference = this._findPositionPreference(i, this._renderedHover.showAtPosition);
          }
          this._layoutContentWidget();
        }
        focus() {
          this._hover.containerDomNode.focus();
        }
        scrollUp() {
          const t = this._hover.scrollbar.getScrollPosition().scrollTop,
            e = this._editor.getOption(52);
          this._hover.scrollbar.setScrollPosition({
            scrollTop: t - e.lineHeight
          });
        }
        scrollDown() {
          const t = this._hover.scrollbar.getScrollPosition().scrollTop,
            e = this._editor.getOption(52);
          this._hover.scrollbar.setScrollPosition({
            scrollTop: t + e.lineHeight
          });
        }
        scrollLeft() {
          const t = this._hover.scrollbar.getScrollPosition().scrollLeft;
          this._hover.scrollbar.setScrollPosition({
            scrollLeft: t - Eta
          });
        }
        scrollRight() {
          const t = this._hover.scrollbar.getScrollPosition().scrollLeft;
          this._hover.scrollbar.setScrollPosition({
            scrollLeft: t + Eta
          });
        }
        pageUp() {
          const t = this._hover.scrollbar.getScrollPosition().scrollTop,
            e = this._hover.scrollbar.getScrollDimensions().height;
          this._hover.scrollbar.setScrollPosition({
            scrollTop: t - e
          });
        }
        pageDown() {
          const t = this._hover.scrollbar.getScrollPosition().scrollTop,
            e = this._hover.scrollbar.getScrollDimensions().height;
          this._hover.scrollbar.setScrollPosition({
            scrollTop: t + e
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
      }, Toe.ID = "editor.contrib.resizableContentHoverWidget", Toe._lastDimensions = new ed(0, 0), Toe = Ae([F(1, Dr), F(2, fi), F(3, Q1), F(4, Nl)], Toe);
    }
  }),
  Bhh,
  __1 = L({
    "contentHoverComputer.js"() {
      "use strict";

      E(), ho(), Xn(), Bhh = class nvu {
        constructor(e, n) {
          this._editor = e, this._participants = n;
        }
        static _getLineDecorations(e, n) {
          if (n.type !== 1 && !n.supportsMarkerHover) return [];
          const i = e.getModel(),
            r = n.range.startLineNumber;
          if (r > i.getLineCount()) return [];
          const s = i.getLineMaxColumn(r);
          return e.getLineDecorations(r).filter(o => {
            if (o.options.isWholeLine) return !0;
            const a = o.range.startLineNumber === r ? o.range.startColumn : 1,
              l = o.range.endLineNumber === r ? o.range.endColumn : s;
            if (o.options.showIfCollapsed) {
              if (a > n.range.startColumn + 1 || n.range.endColumn - 1 > l) return !1;
            } else if (a > n.range.startColumn || n.range.endColumn > l) return !1;
            return !0;
          });
        }
        computeAsync(e, n) {
          const i = e.anchor;
          if (!this._editor.hasModel() || !i) return Ite.EMPTY;
          const r = nvu._getLineDecorations(this._editor, i);
          return Ite.merge(this._participants.map(s => s.computeAsync ? s.computeAsync(i, r, e.source, n) : Ite.EMPTY));
        }
        computeSync(e) {
          if (!this._editor.hasModel()) return [];
          const n = e.anchor,
            i = nvu._getLineDecorations(this._editor, n);
          let r = [];
          for (const s of this._participants) r = r.concat(s.computeSync(n, i, e.source));
          return xm(r);
        }
      };
    }
  }),
  Ita,
  Uhh,
  b_1 = L({
    "contentHoverTypes.js"() {
      "use strict";

      E(), Ita = class {
        constructor(t, e, n) {
          this.hoverParts = t, this.isComplete = e, this.options = n;
        }
        filter(t) {
          const e = this.hoverParts.filter(n => n.isValidForHoverAnchor(t));
          return e.length === this.hoverParts.length ? this : new Uhh(this, e, this.isComplete, this.options);
        }
      }, Uhh = class extends Ita {
        constructor(t, e, n, i) {
          super(e, n, i), this.original = t;
        }
        filter(t) {
          return this.original.filter(t);
        }
      };
    }
  }),
  xta,
  sui,
  jhh = L({
    "contentHoverStatusBar.js"() {
      "use strict";

      E(), qn(), x0(), Ve(), nu(), f1(), lR(), xta = wi, sui = class extends at {
        constructor(t, e) {
          super(), this._keybindingService = t, this._hoverService = e, this.actions = [], this._hasContent = !1, this.hoverElement = xta("div.hover-row.status-bar"), this.hoverElement.tabIndex = 0, this.actionsElement = gr(this.hoverElement, xta("div.actions"));
        }
        get hasContent() {
          return this._hasContent;
        }
        addAction(t) {
          const e = this._keybindingService.lookupKeybinding(t.commandId),
            n = e ? e.getLabel() : null;
          this._hasContent = !0;
          const i = this._register(_ea.render(this.actionsElement, t, n));
          return this._register(this._hoverService.setupManagedHover(m2("element"), i.actionContainer, i.actionRenderedLabel)), this.actions.push(i), i;
        }
        append(t) {
          const e = gr(this.actionsElement, t);
          return this._hasContent = !0, e;
        }
      }, sui = Ae([F(0, Nl), F(1, iv)], sui);
    }
  });
async function y_1(t, e, n, i, r) {
  const s = await Promise.resolve(t.provideHover(n, i, r)).catch(aP);
  if (!(!s || !S_1(s))) return new Hhh(t, s, e);
}
function Ata(t, e, n, i, r = !1) {
  const o = t.ordered(e, r).map((a, l) => y_1(a, l, e, n, i));
  return Ite.fromPromisesResolveOrder(o).coalesce();
}
function $hh(t, e, n, i, r = !1) {
  return Ata(t, e, n, i, r).map(s => s.hover).toPromise();
}
function S_1(t) {
  const e = typeof t.range < "u",
    n = typeof t.contents < "u" && t.contents && t.contents.length > 0;
  return e && n;
}
var Hhh,
  Whh = L({
    "getHover.js"() {
      "use strict";

      E(), Xn(), fo(), bi(), Fd(), Bf(), Hhh = class {
        constructor(t, e, n) {
          this.provider = t, this.hover = e, this.ordinal = n;
        }
      }, ihe("_executeHoverProvider", (t, e, n) => {
        const i = t.get(Dd);
        return $hh(i.hoverProvider, e, n, Qs.None);
      }), ihe("_executeHoverProvider_recursive", (t, e, n) => {
        const i = t.get(Dd);
        return $hh(i.hoverProvider, e, n, Qs.None, !0);
      });
    }
  });
function k_1(t, e, n, i, r) {
  e.sort(x6(o => o.ordinal, Ij));
  const s = [];
  for (const o of e) s.push(Ghh(n, o, i, r, t.onContentsChanged));
  return new iSt(s);
}
function Ghh(t, e, n, i, r) {
  const s = new Pt(),
    o = Qnt("div.hover-row"),
    a = Qnt("div.hover-row-contents");
  o.appendChild(a);
  const l = e.contents;
  for (const u of l) {
    if (dbn(u)) continue;
    const d = Qnt("div.markdown-hover"),
      h = gr(d, Qnt("div.hover-contents")),
      p = new FY({
        editor: t
      }, n, i),
      f = s.add(p.render(u, {
        asyncRenderCallback: () => {
          h.className = "hover-contents code-hover-contents", r();
        }
      }));
    h.appendChild(f.element), a.appendChild(d);
  }
  return {
    hoverPart: e,
    hoverElement: o,
    dispose() {
      s.dispose();
    }
  };
}
function qhh(t, e) {
  switch (e) {
    case D8.Increase:
      {
        const n = t.lookupKeybinding(D8t);
        return n ? D(1277, null, n.getLabel()) : D(1278, null);
      }
    case D8.Decrease:
      {
        const n = t.lookupKeybinding(N8t);
        return n ? D(1279, null, n.getLabel()) : D(1280, null);
      }
  }
}