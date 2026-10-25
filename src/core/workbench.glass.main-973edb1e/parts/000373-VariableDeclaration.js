var Quh,
  D2r,
  D_,
  y8t,
  hea,
  pea,
  mea,
  fea,
  N2r,
  L2r,
  Dci,
  Nci,
  A6e,
  w0e = L({
    "sash.js"() {
      "use strict";

      E(), qn(), B3(), voe(), lO(), Xn(), uM(), qt(), Ve(), Ri(), tv1(), Quh = !1, D2r = (t => (t.North = "north", t.South = "south", t.East = "east", t.West = "west", t))(D2r || {}), D_ = (t => (t[t.VERTICAL = 0] = "VERTICAL", t[t.HORIZONTAL = 1] = "HORIZONTAL", t))(D_ || {}), y8t = (t => (t[t.Disabled = 0] = "Disabled", t[t.AtMinimum = 1] = "AtMinimum", t[t.AtMaximum = 2] = "AtMaximum", t[t.Enabled = 3] = "Enabled", t))(y8t || {}), hea = 4, pea = new Ze(), mea = 300, fea = new Ze(), N2r = class {
        constructor(t) {
          this.el = t, this.disposables = new Pt();
        }
        get onPointerMove() {
          return this.disposables.add(new Yf(Qr(this.el), "mousemove")).event;
        }
        get onPointerUp() {
          return this.disposables.add(new Yf(Qr(this.el), "mouseup")).event;
        }
        dispose() {
          this.disposables.dispose();
        }
      }, Ae([cl], N2r.prototype, "onPointerMove", null), Ae([cl], N2r.prototype, "onPointerUp", null), L2r = class {
        constructor(t) {
          this.el = t, this.disposables = new Pt();
        }
        get onPointerMove() {
          return this.disposables.add(new Yf(this.el, m1.Change)).event;
        }
        get onPointerUp() {
          return this.disposables.add(new Yf(this.el, m1.End)).event;
        }
        dispose() {
          this.disposables.dispose();
        }
      }, Ae([cl], L2r.prototype, "onPointerMove", null), Ae([cl], L2r.prototype, "onPointerUp", null), Dci = class {
        constructor(t) {
          this.factory = t;
        }
        get onPointerMove() {
          return this.factory.onPointerMove;
        }
        get onPointerUp() {
          return this.factory.onPointerUp;
        }
        dispose() {}
      }, Ae([cl], Dci.prototype, "onPointerMove", null), Ae([cl], Dci.prototype, "onPointerUp", null), Nci = "pointer-events-disabled", A6e = class gZe extends at {
        constructor(e, n, i) {
          super(), this.hoverDelay = mea, this.hoverDelayer = this._register(new OI(this.hoverDelay)), this._state = 3, this.onDidEnablementChange = this._register(new Ze()), this._onDidStart = this._register(new Ze()), this._onDidChange = this._register(new Ze()), this._onDidReset = this._register(new Ze()), this._onDidEnd = this._register(new Ze()), this.orthogonalStartSashDisposables = this._register(new Pt()), this.orthogonalStartDragHandleDisposables = this._register(new Pt()), this.orthogonalEndSashDisposables = this._register(new Pt()), this.orthogonalEndDragHandleDisposables = this._register(new Pt()), this.onDidStart = this._onDidStart.event, this.onDidChange = this._onDidChange.event, this.onDidReset = this._onDidReset.event, this.onDidEnd = this._onDidEnd.event, this.linkedSash = void 0, this.el = gr(e, wi(".monaco-sash")), i.orthogonalEdge && this.el.classList.add(`orthogonal-edge-${i.orthogonalEdge}`), vr && this.el.classList.add("mac");
          const r = this._register(new Yf(this.el, "mousedown")).event;
          this._register(r(d => this.onPointerStart(d, new N2r(e)), this));
          const s = this._register(new Yf(this.el, "dblclick")).event;
          this._register(s(this.onPointerDoublePress, this));
          const o = this._register(new Yf(this.el, "mouseenter")).event;
          this._register(o(() => gZe.onMouseEnter(this)));
          const a = this._register(new Yf(this.el, "mouseleave")).event;
          this._register(a(() => gZe.onMouseLeave(this))), this._register(dM.addTarget(this.el));
          const l = this._register(new Yf(this.el, m1.Start)).event;
          this._register(l(d => this.onPointerStart(d, new L2r(this.el)), this));
          const c = this._register(new Yf(this.el, m1.Tap)).event;
          let u;
          this._register(c(d => {
            if (u) {
              clearTimeout(u), u = void 0, this.onPointerDoublePress(d);
              return;
            }
            clearTimeout(u), u = setTimeout(() => u = void 0, 250);
          }, this)), typeof i.size == "number" ? (this.size = i.size, i.orientation === 0 ? this.el.style.width = `${this.size}px` : this.el.style.height = `${this.size}px`) : (this.size = hea, this._register(pea.event(d => {
            this.size = d, this.layout();
          }))), this._register(fea.event(d => this.hoverDelay = d)), this.layoutProvider = n, this.orthogonalStartSash = i.orthogonalStartSash, this.orthogonalEndSash = i.orthogonalEndSash, this.orientation = i.orientation || 0, this.orientation === 1 ? (this.el.classList.add("horizontal"), this.el.classList.remove("vertical")) : (this.el.classList.remove("horizontal"), this.el.classList.add("vertical")), this.el.classList.toggle("debug", Quh), this.layout();
        }
        get state() {
          return this._state;
        }
        get orthogonalStartSash() {
          return this._orthogonalStartSash;
        }
        get orthogonalEndSash() {
          return this._orthogonalEndSash;
        }
        set state(e) {
          this._state !== e && (this.el.classList.toggle("disabled", e === 0), this.el.classList.toggle("minimum", e === 1), this.el.classList.toggle("maximum", e === 2), this._state = e, this.onDidEnablementChange.fire(e));
        }
        set orthogonalStartSash(e) {
          if (this._orthogonalStartSash !== e) {
            if (this.orthogonalStartDragHandleDisposables.clear(), this.orthogonalStartSashDisposables.clear(), e) {
              const n = i => {
                this.orthogonalStartDragHandleDisposables.clear(), i !== 0 && (this._orthogonalStartDragHandle = gr(this.el, wi(".orthogonal-drag-handle.start")), this.orthogonalStartDragHandleDisposables.add(On(() => this._orthogonalStartDragHandle.remove())), this.orthogonalStartDragHandleDisposables.add(new Yf(this._orthogonalStartDragHandle, "mouseenter")).event(() => gZe.onMouseEnter(e), void 0, this.orthogonalStartDragHandleDisposables), this.orthogonalStartDragHandleDisposables.add(new Yf(this._orthogonalStartDragHandle, "mouseleave")).event(() => gZe.onMouseLeave(e), void 0, this.orthogonalStartDragHandleDisposables));
              };
              this.orthogonalStartSashDisposables.add(e.onDidEnablementChange.event(n, this)), n(e.state);
            }
            this._orthogonalStartSash = e;
          }
        }
        set orthogonalEndSash(e) {
          if (this._orthogonalEndSash !== e) {
            if (this.orthogonalEndDragHandleDisposables.clear(), this.orthogonalEndSashDisposables.clear(), e) {
              const n = i => {
                this.orthogonalEndDragHandleDisposables.clear(), i !== 0 && (this._orthogonalEndDragHandle = gr(this.el, wi(".orthogonal-drag-handle.end")), this.orthogonalEndDragHandleDisposables.add(On(() => this._orthogonalEndDragHandle.remove())), this.orthogonalEndDragHandleDisposables.add(new Yf(this._orthogonalEndDragHandle, "mouseenter")).event(() => gZe.onMouseEnter(e), void 0, this.orthogonalEndDragHandleDisposables), this.orthogonalEndDragHandleDisposables.add(new Yf(this._orthogonalEndDragHandle, "mouseleave")).event(() => gZe.onMouseLeave(e), void 0, this.orthogonalEndDragHandleDisposables));
              };
              this.orthogonalEndSashDisposables.add(e.onDidEnablementChange.event(n, this)), n(e.state);
            }
            this._orthogonalEndSash = e;
          }
        }
        onPointerStart(e, n) {
          Md.stop(e);
          let i = !1;
          if (!e.__orthogonalSashEvent) {
            const g = this.getOrthogonalSash(e);
            g && (i = !0, e.__orthogonalSashEvent = !0, g.onPointerStart(e, new Dci(n)));
          }
          if (this.linkedSash && !e.__linkedSashEvent && (e.__linkedSashEvent = !0, this.linkedSash.onPointerStart(e, new Dci(n))), !this.state) return;
          const r = this.el.ownerDocument.getElementsByTagName("iframe");
          for (const g of r) g.classList.add(Nci);
          const s = this.el.ownerDocument.getElementsByTagName("webview");
          for (const g of s) g.classList.add(Nci);
          const o = e.pageX,
            a = e.pageY,
            l = e.altKey,
            c = {
              startX: o,
              currentX: o,
              startY: a,
              currentY: a,
              altKey: l
            };
          this.el.classList.add("active"), this._onDidStart.fire(c);
          const u = mP(this.el),
            d = () => {
              let g = "";
              i ? g = "all-scroll" : this.orientation === 1 ? this.state === 1 ? g = "s-resize" : this.state === 2 ? g = "n-resize" : g = vr ? "row-resize" : "ns-resize" : this.state === 1 ? g = "e-resize" : this.state === 2 ? g = "w-resize" : g = vr ? "col-resize" : "ew-resize", u.textContent = `* { cursor: ${g} !important; }`;
            },
            h = new Pt();
          d(), i || this.onDidEnablementChange.event(d, null, h);
          const p = g => {
              Md.stop(g, !1);
              const _ = {
                startX: o,
                currentX: g.pageX,
                startY: a,
                currentY: g.pageY,
                altKey: l
              };
              this._onDidChange.fire(_);
            },
            f = g => {
              Md.stop(g, !1), u.remove(), this.el.classList.remove("active"), this._onDidEnd.fire(), h.dispose();
              for (const _ of r) _.classList.remove(Nci);
              for (const _ of s) _.classList.remove(Nci);
            };
          n.onPointerMove(p, null, h), n.onPointerUp(f, null, h), h.add(n);
        }
        onPointerDoublePress(e) {
          const n = this.getOrthogonalSash(e);
          n && n._onDidReset.fire(), this.linkedSash && this.linkedSash._onDidReset.fire(), this._onDidReset.fire();
        }
        static onMouseEnter(e, n = !1) {
          e.el.classList.contains("active") ? (e.hoverDelayer.cancel(), e.el.classList.add("hover")) : e.hoverDelayer.trigger(() => e.el.classList.add("hover"), e.hoverDelay).then(void 0, () => {}), !n && e.linkedSash && gZe.onMouseEnter(e.linkedSash, !0);
        }
        static onMouseLeave(e, n = !1) {
          e.hoverDelayer.cancel(), e.el.classList.remove("hover"), !n && e.linkedSash && gZe.onMouseLeave(e.linkedSash, !0);
        }
        clearSashHoverState() {
          gZe.onMouseLeave(this);
        }
        layout() {
          if (this.orientation === 0) {
            const e = this.layoutProvider,
              n = e.getVerticalSashLeft(this) - this.size / 2,
              i = e.getVerticalSashTop?.(this) ?? 0;
            this.el.style.transform = `translate3d(${n}px, ${i}px, 0)`, e.getVerticalSashHeight && (this.el.style.height = e.getVerticalSashHeight(this) + "px");
          } else {
            const e = this.layoutProvider,
              n = e.getHorizontalSashTop(this) - this.size / 2,
              i = e.getHorizontalSashLeft?.(this) ?? 0;
            this.el.style.transform = `translate3d(${i}px, ${n}px, 0)`, e.getHorizontalSashWidth && (this.el.style.width = e.getHorizontalSashWidth(this) + "px");
          }
        }
        getOrthogonalSash(e) {
          const n = e.initialTarget ?? e.target;
          if (!(!n || !Vc(n)) && n.classList.contains("orthogonal-drag-handle")) return n.classList.contains("start") ? this.orthogonalStartSash : this.orthogonalEndSash;
        }
        dispose() {
          super.dispose(), this.el.remove();
        }
      };
    }
  }),
  Zuh,
  gea,
  Juh = L({
    "diffEditorSash.js"() {
      "use strict";

      E(), w0e(), Ve(), Qc(), Zuh = class {
        constructor(t, e) {
          this._options = t, this.dimensions = e, this.sashLeft = PVo(this, n => {
            const i = this._sashRatio.read(n) ?? this._options.splitViewDefaultRatio.read(n);
            return this._computeSashLeft(i, n);
          }, (n, i) => {
            const r = this.dimensions.width.get();
            this._sashRatio.set(n / r, i);
          }), this._sashRatio = Sc(this, void 0);
        }
        resetSash() {
          this._sashRatio.set(void 0, void 0);
        }
        _computeSashLeft(t, e) {
          const n = this.dimensions.width.read(e),
            i = Math.floor(this._options.splitViewDefaultRatio.read(e) * n),
            r = this._options.enableSplitViewResizing.read(e) ? Math.floor(t * n) : i,
            s = 100;
          return n <= s * 2 ? i : r < s ? s : r > n - s ? n - s : r;
        }
      }, gea = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this._domNode = t, this._dimensions = e, this._enabled = n, this._boundarySashes = i, this.sashLeft = r, this._resetSash = s, this._sash = this._register(new A6e(this._domNode, {
            getVerticalSashTop: o => 0,
            getVerticalSashLeft: o => this.sashLeft.get(),
            getVerticalSashHeight: o => this._dimensions.height.get()
          }, {
            orientation: D_.VERTICAL
          })), this._startSashPosition = void 0, this._register(this._sash.onDidStart(() => {
            this._startSashPosition = this.sashLeft.get();
          })), this._register(this._sash.onDidChange(o => {
            this.sashLeft.set(this._startSashPosition + (o.currentX - o.startX), void 0);
          })), this._register(this._sash.onDidEnd(() => this._sash.layout())), this._register(this._sash.onDidReset(() => this._resetSash())), this._register(eh(o => {
            const a = this._boundarySashes.read(o);
            a && (this._sash.orthogonalEndSash = a.bottom);
          })), this._register(eh(o => {
            const a = this._enabled.read(o);
            this._sash.state = a ? y8t.Enabled : y8t.Disabled, this.sashLeft.read(o), this._dimensions.height.read(o), this._sash.layout();
          }));
        }
      };
    }
  }),
  vea,
  edh,
  rv1 = L({
    "delegatingEditorImpl.js"() {
      "use strict";

      E(), qt(), Ve(), vea = class $cy extends at {
        constructor() {
          super(...arguments), this._id = ++$cy.idCounter, this._onDidDispose = this._register(new Ze()), this.onDidDispose = this._onDidDispose.event;
        }
        getId() {
          return this.getEditorType() + ":v2:" + this._id;
        }
        getVisibleColumnFromPosition(e) {
          return this._targetEditor.getVisibleColumnFromPosition(e);
        }
        getStatusbarColumn(e) {
          return this._targetEditor.getStatusbarColumn(e);
        }
        getPosition() {
          return this._targetEditor.getPosition();
        }
        setPosition(e, n = "api") {
          this._targetEditor.setPosition(e, n);
        }
        revealLine(e, n = 0) {
          this._targetEditor.revealLine(e, n);
        }
        revealLineInCenter(e, n = 0) {
          this._targetEditor.revealLineInCenter(e, n);
        }
        revealLineInCenterIfOutsideViewport(e, n = 0) {
          this._targetEditor.revealLineInCenterIfOutsideViewport(e, n);
        }
        revealLineNearTop(e, n = 0) {
          this._targetEditor.revealLineNearTop(e, n);
        }
        revealPosition(e, n = 0) {
          this._targetEditor.revealPosition(e, n);
        }
        revealPositionInCenter(e, n = 0) {
          this._targetEditor.revealPositionInCenter(e, n);
        }
        revealPositionInCenterIfOutsideViewport(e, n = 0) {
          this._targetEditor.revealPositionInCenterIfOutsideViewport(e, n);
        }
        revealPositionNearTop(e, n = 0) {
          this._targetEditor.revealPositionNearTop(e, n);
        }
        getSelection() {
          return this._targetEditor.getSelection();
        }
        getSelections() {
          return this._targetEditor.getSelections();
        }
        setSelection(e, n = "api") {
          this._targetEditor.setSelection(e, n);
        }
        setSelections(e, n = "api") {
          this._targetEditor.setSelections(e, n);
        }
        revealLines(e, n, i = 0) {
          this._targetEditor.revealLines(e, n, i);
        }
        revealLinesInCenter(e, n, i = 0) {
          this._targetEditor.revealLinesInCenter(e, n, i);
        }
        revealLinesInCenterIfOutsideViewport(e, n, i = 0) {
          this._targetEditor.revealLinesInCenterIfOutsideViewport(e, n, i);
        }
        revealLinesNearTop(e, n, i = 0) {
          this._targetEditor.revealLinesNearTop(e, n, i);
        }
        revealRange(e, n = 0, i = !1, r = !0) {
          this._targetEditor.revealRange(e, n, i, r);
        }
        revealRangeInCenter(e, n = 0) {
          this._targetEditor.revealRangeInCenter(e, n);
        }
        revealRangeInCenterIfOutsideViewport(e, n = 0) {
          this._targetEditor.revealRangeInCenterIfOutsideViewport(e, n);
        }
        revealRangeNearTop(e, n = 0) {
          this._targetEditor.revealRangeNearTop(e, n);
        }
        revealRangeNearTopIfOutsideViewport(e, n = 0) {
          this._targetEditor.revealRangeNearTopIfOutsideViewport(e, n);
        }
        revealRangeAtTop(e, n = 0) {
          this._targetEditor.revealRangeAtTop(e, n);
        }
        getSupportedActions() {
          return this._targetEditor.getSupportedActions();
        }
        focus() {
          this._targetEditor.focus();
        }
        trigger(e, n, i) {
          this._targetEditor.trigger(e, n, i);
        }
        createDecorationsCollection(e) {
          return this._targetEditor.createDecorationsCollection(e);
        }
        changeDecorations(e) {
          return this._targetEditor.changeDecorations(e);
        }
      }, vea.idCounter = 0, edh = vea;
    }
  }),
  MW,
  tdh = L({
    "diffEditor.js"() {
      "use strict";

      E(), MW = {
        enableSplitViewResizing: !0,
        splitViewDefaultRatio: .5,
        renderSideBySide: !0,
        renderMarginRevertIcon: !0,
        renderGutterMenu: !0,
        maxComputationTime: 5e3,
        maxFileSize: 50,
        ignoreTrimWhitespace: !0,
        renderIndicators: !0,
        originalEditable: !1,
        diffCodeLens: !1,
        renderOverviewRuler: !0,
        diffWordWrap: "inherit",
        diffAlgorithm: "advanced",
        accessibilityVerbose: !1,
        experimental: {
          showMoves: !1,
          showEmptyDecorations: !0,
          useTrueInlineView: !1
        },
        hideUnchangedRegions: {
          enabled: !1,
          contextLineCount: 3,
          minimumLineCount: 3,
          revealLineCount: 20
        },
        isInEmbeddedEditor: !1,
        onlyShowAccessibleDiffViewer: !1,
        renderSideBySideInlineBreakpoint: 900,
        useInlineViewWhenSpaceIsLimited: !0,
        compactMode: !1
      };
    }
  });
function sv1(t, e) {
  return t.mappings.every(n => ov1(n.lineRangeMapping) || av1(n.lineRangeMapping) || e && lea(n.lineRangeMapping));
}
function ov1(t) {
  return t.original.length === 0;
}
function av1(t) {
  return t.modified.length === 0;
}
function ndh(t, e) {
  return {
    enableSplitViewResizing: bp(t.enableSplitViewResizing, e.enableSplitViewResizing),
    splitViewDefaultRatio: dd1(t.splitViewDefaultRatio, .5, .1, .9),
    renderSideBySide: bp(t.renderSideBySide, e.renderSideBySide),
    renderMarginRevertIcon: bp(t.renderMarginRevertIcon, e.renderMarginRevertIcon),
    maxComputationTime: H7t(t.maxComputationTime, e.maxComputationTime, 0, rI.MAX_SAFE_SMALL_INTEGER),
    maxFileSize: H7t(t.maxFileSize, e.maxFileSize, 0, rI.MAX_SAFE_SMALL_INTEGER),
    ignoreTrimWhitespace: bp(t.ignoreTrimWhitespace, e.ignoreTrimWhitespace),
    renderIndicators: bp(t.renderIndicators, e.renderIndicators),
    originalEditable: bp(t.originalEditable, e.originalEditable),
    diffCodeLens: bp(t.diffCodeLens, e.diffCodeLens),
    renderOverviewRuler: bp(t.renderOverviewRuler, e.renderOverviewRuler),
    diffWordWrap: gP(t.diffWordWrap, e.diffWordWrap, ["off", "on", "inherit"]),
    diffAlgorithm: gP(t.diffAlgorithm, e.diffAlgorithm, ["legacy", "advanced"], {
      smart: "legacy",
      experimental: "advanced"
    }),
    accessibilityVerbose: bp(t.accessibilityVerbose, e.accessibilityVerbose),
    experimental: {
      showMoves: bp(t.experimental?.showMoves, e.experimental.showMoves),
      showEmptyDecorations: bp(t.experimental?.showEmptyDecorations, e.experimental.showEmptyDecorations),
      useTrueInlineView: bp(t.experimental?.useTrueInlineView, e.experimental.useTrueInlineView)
    },
    hideUnchangedRegions: {
      enabled: bp(t.hideUnchangedRegions?.enabled ?? t.experimental?.collapseUnchangedRegions, e.hideUnchangedRegions.enabled),
      contextLineCount: H7t(t.hideUnchangedRegions?.contextLineCount, e.hideUnchangedRegions.contextLineCount, 0, rI.MAX_SAFE_SMALL_INTEGER),
      minimumLineCount: H7t(t.hideUnchangedRegions?.minimumLineCount, e.hideUnchangedRegions.minimumLineCount, 0, rI.MAX_SAFE_SMALL_INTEGER),
      revealLineCount: H7t(t.hideUnchangedRegions?.revealLineCount, e.hideUnchangedRegions.revealLineCount, 0, rI.MAX_SAFE_SMALL_INTEGER)
    },
    isInEmbeddedEditor: bp(t.isInEmbeddedEditor, e.isInEmbeddedEditor),
    onlyShowAccessibleDiffViewer: bp(t.onlyShowAccessibleDiffViewer, e.onlyShowAccessibleDiffViewer),
    renderSideBySideInlineBreakpoint: H7t(t.renderSideBySideInlineBreakpoint, e.renderSideBySideInlineBreakpoint, 0, rI.MAX_SAFE_SMALL_INTEGER),
    useInlineViewWhenSpaceIsLimited: bp(t.useInlineViewWhenSpaceIsLimited, e.useInlineViewWhenSpaceIsLimited),
    renderGutterMenu: bp(t.renderGutterMenu, e.renderGutterMenu),
    compactMode: bp(t.compactMode, e.compactMode)
  };
}
var Lci,
  idh = L({
    "diffEditorOptions.js"() {
      "use strict";

      E(), Qc(), Sz(), Cy(), tdh(), u2(), P2r(), Lci = class {
        constructor(t, e) {
          this._accessibilityService = e, this._diffEditorWidth = Sc(this, 0), this._screenReaderMode = qv(this, this._accessibilityService.onDidChangeScreenReaderOptimized, () => this._accessibilityService.isScreenReaderOptimized()), this.couldShowInlineViewBecauseOfSize = ea(this, i => this._options.read(i).renderSideBySide && this._diffEditorWidth.read(i) <= this._options.read(i).renderSideBySideInlineBreakpoint), this.renderOverviewRuler = ea(this, i => this._options.read(i).renderOverviewRuler), this.renderSideBySide = ea(this, i => this.compactMode.read(i) && this.shouldRenderInlineViewInSmartMode.read(i) ? !1 : this._options.read(i).renderSideBySide && !(this._options.read(i).useInlineViewWhenSpaceIsLimited && this.couldShowInlineViewBecauseOfSize.read(i) && !this._screenReaderMode.read(i))), this.readOnly = ea(this, i => this._options.read(i).readOnly), this.shouldRenderOldRevertArrows = ea(this, i => !(!this._options.read(i).renderMarginRevertIcon || !this.renderSideBySide.read(i) || this.readOnly.read(i) || this.shouldRenderGutterMenu.read(i))), this.shouldRenderGutterMenu = ea(this, i => this._options.read(i).renderGutterMenu), this.renderIndicators = ea(this, i => this._options.read(i).renderIndicators), this.enableSplitViewResizing = ea(this, i => this._options.read(i).enableSplitViewResizing), this.splitViewDefaultRatio = ea(this, i => this._options.read(i).splitViewDefaultRatio), this.ignoreTrimWhitespace = ea(this, i => this._options.read(i).ignoreTrimWhitespace), this.maxComputationTimeMs = ea(this, i => this._options.read(i).maxComputationTime), this.showMoves = ea(this, i => this._options.read(i).experimental.showMoves && this.renderSideBySide.read(i)), this.isInEmbeddedEditor = ea(this, i => this._options.read(i).isInEmbeddedEditor), this.diffWordWrap = ea(this, i => this._options.read(i).diffWordWrap), this.originalEditable = ea(this, i => this._options.read(i).originalEditable), this.diffCodeLens = ea(this, i => this._options.read(i).diffCodeLens), this.accessibilityVerbose = ea(this, i => this._options.read(i).accessibilityVerbose), this.diffAlgorithm = ea(this, i => this._options.read(i).diffAlgorithm), this.showEmptyDecorations = ea(this, i => this._options.read(i).experimental.showEmptyDecorations), this.onlyShowAccessibleDiffViewer = ea(this, i => this._options.read(i).onlyShowAccessibleDiffViewer), this.compactMode = ea(this, i => this._options.read(i).compactMode), this.trueInlineDiffRenderingEnabled = ea(this, i => this._options.read(i).experimental.useTrueInlineView), this.useTrueInlineDiffRendering = ea(this, i => !this.renderSideBySide.read(i) && this.trueInlineDiffRenderingEnabled.read(i)), this.hideUnchangedRegions = ea(this, i => this._options.read(i).hideUnchangedRegions.enabled), this.hideUnchangedRegionsRevealLineCount = ea(this, i => this._options.read(i).hideUnchangedRegions.revealLineCount), this.hideUnchangedRegionsContextLineCount = ea(this, i => this._options.read(i).hideUnchangedRegions.contextLineCount), this.hideUnchangedRegionsMinimumLineCount = ea(this, i => this._options.read(i).hideUnchangedRegions.minimumLineCount), this._model = Sc(this, void 0), this.shouldRenderInlineViewInSmartMode = this._model.map(this, i => pl1(this, r => {
            const s = i?.diff.read(r);
            return s ? sv1(s, this.trueInlineDiffRenderingEnabled.read(r)) : void 0;
          })).flatten().map(this, i => !!i), this.inlineViewHideOriginalLineNumbers = this.compactMode;
          const n = {
            ...t,
            ...ndh(t, MW)
          };
          this._options = Sc(this, n);
        }
        get editorOptions() {
          return this._options;
        }
        updateOptions(t) {
          const e = ndh(t, this._options.get()),
            n = {
              ...this._options.get(),
              ...t,
              ...e
            };
          this._options.set(n, void 0, {
            changedOptions: t
          });
        }
        setWidth(t) {
          this._diffEditorWidth.set(t, void 0);
        }
        setModel(t) {
          this._model.set(t, void 0);
        }
      }, Lci = Ae([F(1, Q1)], Lci);
    }
  }),
  lv1 = L({
    "hoverWidget.css"() {}
  });
function rdh(t, e) {
  return t && e ? D(15, null, e) : t ? D(16, null) : "";
}
var Oci,
  $u,
  O2r,
  _ea,
  bea,
  yea,
  x0 = L({
    "hoverWidget.js"() {
      "use strict";

      E(), qn(), iT(), aB(), Ve(), lv1(), Lt(), Oci = wi, $u = (t => (t[t.LEFT = 0] = "LEFT", t[t.RIGHT = 1] = "RIGHT", t[t.BELOW = 2] = "BELOW", t[t.ABOVE = 3] = "ABOVE", t))($u || {}), O2r = class extends at {
        constructor(t) {
          super(), this.containerDomNode = document.createElement("div"), this.containerDomNode.className = "monaco-hover", this.containerDomNode.classList.toggle("fade-in", !!t), this.containerDomNode.tabIndex = 0, this.containerDomNode.setAttribute("role", "tooltip"), this.contentsDomNode = document.createElement("div"), this.contentsDomNode.className = "monaco-hover-content", this.scrollbar = this._register(new f0e(this.contentsDomNode, {
            consumeMouseWheelIfScrollbarIsNeeded: !0
          })), this.containerDomNode.appendChild(this.scrollbar.getDomNode());
        }
        onContentsChanged() {
          this.scrollbar.scanDomNode();
        }
      }, _ea = class Hcy extends at {
        static render(e, n, i) {
          return new Hcy(e, n, i);
        }
        constructor(e, n, i) {
          super(), this.actionLabel = n.label, this.actionKeybindingLabel = i, this.actionContainer = gr(e, Oci("div.action-container")), this.actionContainer.setAttribute("tabindex", "0"), this.action = gr(this.actionContainer, Oci("a.action")), this.action.setAttribute("role", "button"), n.iconClass && gr(this.action, Oci(`span.icon.${n.iconClass}`)), this.actionRenderedLabel = i ? `${n.label} (${i})` : n.label;
          const r = gr(this.action, Oci("span"));
          r.textContent = this.actionRenderedLabel, this._store.add(new bea(this.actionContainer, n.run)), this._store.add(new yea(this.actionContainer, n.run, [3, 10])), this.setEnabled(!0);
        }
        setEnabled(e) {
          e ? (this.actionContainer.classList.remove("disabled"), this.actionContainer.removeAttribute("aria-disabled")) : (this.actionContainer.classList.add("disabled"), this.actionContainer.setAttribute("aria-disabled", "true"));
        }
      }, bea = class extends at {
        constructor(t, e) {
          super(), this._register(si(t, Mr.CLICK, n => {
            n.stopPropagation(), n.preventDefault(), e(t);
          }));
        }
      }, yea = class extends at {
        constructor(t, e, n) {
          super(), this._register(si(t, Mr.KEY_DOWN, i => {
            const r = new tv(i);
            n.some(s => r.equals(s)) && (i.stopPropagation(), i.preventDefault(), e(t));
          }));
        }
      };
    }
  }),
  sdh = L({
    "dropdown.css"() {}
  });
function cv1(t) {
  return typeof t?.getActions == "function";
}