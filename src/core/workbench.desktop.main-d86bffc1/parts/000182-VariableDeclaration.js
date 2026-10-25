var Utl,
  h1i,
  Ap,
  Qft,
  $ds,
  Hds,
  Wds,
  Gds,
  p1i,
  m1i,
  qSn,
  zSn,
  bve,
  UY = W({
    "sash.js"() {
      "use strict";

      I(), Jt(), cw(), f$(), xI(), gn(), dw(), Ct(), we(), qn(), zzg(), Utl = !1, h1i = (e => (e.North = "north", e.South = "south", e.East = "east", e.West = "west", e))(h1i || {}), Ap = (e => (e[e.VERTICAL = 0] = "VERTICAL", e[e.HORIZONTAL = 1] = "HORIZONTAL", e))(Ap || {}), Qft = (e => (e[e.Disabled = 0] = "Disabled", e[e.AtMinimum = 1] = "AtMinimum", e[e.AtMaximum = 2] = "AtMaximum", e[e.Enabled = 3] = "Enabled", e))(Qft || {}), $ds = 4, Hds = new be(), Wds = 300, Gds = new be(), p1i = class {
        constructor(e) {
          this.el = e, this.disposables = new We();
        }
        get onPointerMove() {
          return this.disposables.add(new _p(Ii(this.el), "mousemove")).event;
        }
        get onPointerUp() {
          return this.disposables.add(new _p(Ii(this.el), "mouseup")).event;
        }
        dispose() {
          this.disposables.dispose();
        }
      }, re([Po], p1i.prototype, "onPointerMove", null), re([Po], p1i.prototype, "onPointerUp", null), m1i = class {
        constructor(e) {
          this.el = e, this.disposables = new We();
        }
        get onPointerMove() {
          return this.disposables.add(new _p(this.el, sv.Change)).event;
        }
        get onPointerUp() {
          return this.disposables.add(new _p(this.el, sv.End)).event;
        }
        dispose() {
          this.disposables.dispose();
        }
      }, re([Po], m1i.prototype, "onPointerMove", null), re([Po], m1i.prototype, "onPointerUp", null), qSn = class {
        constructor(e) {
          this.factory = e;
        }
        get onPointerMove() {
          return this.factory.onPointerMove;
        }
        get onPointerUp() {
          return this.factory.onPointerUp;
        }
        dispose() {}
      }, re([Po], qSn.prototype, "onPointerMove", null), re([Po], qSn.prototype, "onPointerUp", null), zSn = "pointer-events-disabled", bve = class g3e extends Ee {
        constructor(t, n, i) {
          super(), this.hoverDelay = Wds, this.hoverDelayer = this._register(new bg(this.hoverDelay)), this._state = 3, this.onDidEnablementChange = this._register(new be()), this._onDidStart = this._register(new be()), this._onDidChange = this._register(new be()), this._onDidReset = this._register(new be()), this._onDidEnd = this._register(new be()), this.orthogonalStartSashDisposables = this._register(new We()), this.orthogonalStartDragHandleDisposables = this._register(new We()), this.orthogonalEndSashDisposables = this._register(new We()), this.orthogonalEndDragHandleDisposables = this._register(new We()), this.onDidStart = this._onDidStart.event, this.onDidChange = this._onDidChange.event, this.onDidReset = this._onDidReset.event, this.onDidEnd = this._onDidEnd.event, this.linkedSash = void 0, this.el = Ze(t, ze(".monaco-sash")), i.orthogonalEdge && this.el.classList.add(`orthogonal-edge-${i.orthogonalEdge}`), Di && this.el.classList.add("mac");
          const r = this._register(new _p(this.el, "mousedown")).event;
          this._register(r(h => this.onPointerStart(h, new p1i(t)), this));
          const s = this._register(new _p(this.el, "dblclick")).event;
          this._register(s(this.onPointerDoublePress, this));
          const o = this._register(new _p(this.el, "mouseenter")).event;
          this._register(o(() => g3e.onMouseEnter(this)));
          const a = this._register(new _p(this.el, "mouseleave")).event;
          this._register(a(() => g3e.onMouseLeave(this))), this._register(ZT.addTarget(this.el));
          const c = this._register(new _p(this.el, sv.Start)).event;
          this._register(c(h => this.onPointerStart(h, new m1i(this.el)), this));
          const l = this._register(new _p(this.el, sv.Tap)).event;
          let u;
          this._register(l(h => {
            if (u) {
              clearTimeout(u), u = void 0, this.onPointerDoublePress(h);
              return;
            }
            clearTimeout(u), u = setTimeout(() => u = void 0, 250);
          }, this)), typeof i.size == "number" ? (this.size = i.size, i.orientation === 0 ? this.el.style.width = `${this.size}px` : this.el.style.height = `${this.size}px`) : (this.size = $ds, this._register(Hds.event(h => {
            this.size = h, this.layout();
          }))), this._register(Gds.event(h => this.hoverDelay = h)), this.layoutProvider = n, this.orthogonalStartSash = i.orthogonalStartSash, this.orthogonalEndSash = i.orthogonalEndSash, this.orientation = i.orientation || 0, this.orientation === 1 ? (this.el.classList.add("horizontal"), this.el.classList.remove("vertical")) : (this.el.classList.remove("horizontal"), this.el.classList.add("vertical")), this.el.classList.toggle("debug", Utl), this.layout();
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
        set state(t) {
          this._state !== t && (this.el.classList.toggle("disabled", t === 0), this.el.classList.toggle("minimum", t === 1), this.el.classList.toggle("maximum", t === 2), this._state = t, this.onDidEnablementChange.fire(t));
        }
        set orthogonalStartSash(t) {
          if (this._orthogonalStartSash !== t) {
            if (this.orthogonalStartDragHandleDisposables.clear(), this.orthogonalStartSashDisposables.clear(), t) {
              const n = i => {
                this.orthogonalStartDragHandleDisposables.clear(), i !== 0 && (this._orthogonalStartDragHandle = Ze(this.el, ze(".orthogonal-drag-handle.start")), this.orthogonalStartDragHandleDisposables.add(en(() => this._orthogonalStartDragHandle.remove())), this.orthogonalStartDragHandleDisposables.add(new _p(this._orthogonalStartDragHandle, "mouseenter")).event(() => g3e.onMouseEnter(t), void 0, this.orthogonalStartDragHandleDisposables), this.orthogonalStartDragHandleDisposables.add(new _p(this._orthogonalStartDragHandle, "mouseleave")).event(() => g3e.onMouseLeave(t), void 0, this.orthogonalStartDragHandleDisposables));
              };
              this.orthogonalStartSashDisposables.add(t.onDidEnablementChange.event(n, this)), n(t.state);
            }
            this._orthogonalStartSash = t;
          }
        }
        set orthogonalEndSash(t) {
          if (this._orthogonalEndSash !== t) {
            if (this.orthogonalEndDragHandleDisposables.clear(), this.orthogonalEndSashDisposables.clear(), t) {
              const n = i => {
                this.orthogonalEndDragHandleDisposables.clear(), i !== 0 && (this._orthogonalEndDragHandle = Ze(this.el, ze(".orthogonal-drag-handle.end")), this.orthogonalEndDragHandleDisposables.add(en(() => this._orthogonalEndDragHandle.remove())), this.orthogonalEndDragHandleDisposables.add(new _p(this._orthogonalEndDragHandle, "mouseenter")).event(() => g3e.onMouseEnter(t), void 0, this.orthogonalEndDragHandleDisposables), this.orthogonalEndDragHandleDisposables.add(new _p(this._orthogonalEndDragHandle, "mouseleave")).event(() => g3e.onMouseLeave(t), void 0, this.orthogonalEndDragHandleDisposables));
              };
              this.orthogonalEndSashDisposables.add(t.onDidEnablementChange.event(n, this)), n(t.state);
            }
            this._orthogonalEndSash = t;
          }
        }
        onPointerStart(t, n) {
          Xc.stop(t);
          let i = !1;
          if (!t.__orthogonalSashEvent) {
            const v = this.getOrthogonalSash(t);
            v && (i = !0, t.__orthogonalSashEvent = !0, v.onPointerStart(t, new qSn(n)));
          }
          if (this.linkedSash && !t.__linkedSashEvent && (t.__linkedSashEvent = !0, this.linkedSash.onPointerStart(t, new qSn(n))), !this.state) return;
          const r = this.el.ownerDocument.getElementsByTagName("iframe");
          for (const v of r) v.classList.add(zSn);
          const s = this.el.ownerDocument.getElementsByTagName("webview");
          for (const v of s) v.classList.add(zSn);
          const o = t.pageX,
            a = t.pageY,
            c = t.altKey,
            l = {
              startX: o,
              currentX: o,
              startY: a,
              currentY: a,
              altKey: c
            };
          this.el.classList.add("active"), this._onDidStart.fire(l);
          const u = pS(this.el),
            h = () => {
              let v = "";
              i ? v = "all-scroll" : this.orientation === 1 ? this.state === 1 ? v = "s-resize" : this.state === 2 ? v = "n-resize" : v = Di ? "row-resize" : "ns-resize" : this.state === 1 ? v = "e-resize" : this.state === 2 ? v = "w-resize" : v = Di ? "col-resize" : "ew-resize", u.textContent = `* { cursor: ${v} !important; }`;
            },
            p = new We();
          h(), i || this.onDidEnablementChange.event(h, null, p);
          const g = v => {
              Xc.stop(v, !1);
              const b = {
                startX: o,
                currentX: v.pageX,
                startY: a,
                currentY: v.pageY,
                altKey: c
              };
              this._onDidChange.fire(b);
            },
            f = v => {
              Xc.stop(v, !1), u.remove(), this.el.classList.remove("active"), this._onDidEnd.fire(), p.dispose();
              for (const b of r) b.classList.remove(zSn);
              for (const b of s) b.classList.remove(zSn);
            };
          n.onPointerMove(g, null, p), n.onPointerUp(f, null, p), p.add(n);
        }
        onPointerDoublePress(t) {
          const n = this.getOrthogonalSash(t);
          n && n._onDidReset.fire(), this.linkedSash && this.linkedSash._onDidReset.fire(), this._onDidReset.fire();
        }
        static onMouseEnter(t, n = !1) {
          t.el.classList.contains("active") ? (t.hoverDelayer.cancel(), t.el.classList.add("hover")) : t.hoverDelayer.trigger(() => t.el.classList.add("hover"), t.hoverDelay).then(void 0, () => {}), !n && t.linkedSash && g3e.onMouseEnter(t.linkedSash, !0);
        }
        static onMouseLeave(t, n = !1) {
          t.hoverDelayer.cancel(), t.el.classList.remove("hover"), !n && t.linkedSash && g3e.onMouseLeave(t.linkedSash, !0);
        }
        clearSashHoverState() {
          g3e.onMouseLeave(this);
        }
        layout() {
          if (this.orientation === 0) {
            const t = this.layoutProvider,
              n = t.getVerticalSashLeft(this) - this.size / 2,
              i = t.getVerticalSashTop?.(this) ?? 0;
            this.el.style.transform = `translate3d(${n}px, ${i}px, 0)`, t.getVerticalSashHeight && (this.el.style.height = t.getVerticalSashHeight(this) + "px");
          } else {
            const t = this.layoutProvider,
              n = t.getHorizontalSashTop(this) - this.size / 2,
              i = t.getHorizontalSashLeft?.(this) ?? 0;
            this.el.style.transform = `translate3d(${i}px, ${n}px, 0)`, t.getHorizontalSashWidth && (this.el.style.width = t.getHorizontalSashWidth(this) + "px");
          }
        }
        getOrthogonalSash(t) {
          const n = t.initialTarget ?? t.target;
          if (!(!n || !cu(n)) && n.classList.contains("orthogonal-drag-handle")) return n.classList.contains("start") ? this.orthogonalStartSash : this.orthogonalEndSash;
        }
        dispose() {
          super.dispose(), this.el.remove();
        }
      };
    }
  }),
  $tl,
  jds,
  Htl = W({
    "diffEditorSash.js"() {
      "use strict";

      I(), UY(), we(), Ya(), $tl = class {
        constructor(e, t) {
          this._options = e, this.dimensions = t, this.sashLeft = Qis(this, n => {
            const i = this._sashRatio.read(n) ?? this._options.splitViewDefaultRatio.read(n);
            return this._computeSashLeft(i, n);
          }, (n, i) => {
            const r = this.dimensions.width.get();
            this._sashRatio.set(n / r, i);
          }), this._sashRatio = Qo(this, void 0);
        }
        resetSash() {
          this._sashRatio.set(void 0, void 0);
        }
        _computeSashLeft(e, t) {
          const n = this.dimensions.width.read(t),
            i = Math.floor(this._options.splitViewDefaultRatio.read(t) * n),
            r = this._options.enableSplitViewResizing.read(t) ? Math.floor(e * n) : i,
            s = 100;
          return n <= s * 2 ? i : r < s ? s : r > n - s ? n - s : r;
        }
      }, jds = class extends Ee {
        constructor(e, t, n, i, r, s) {
          super(), this._domNode = e, this._dimensions = t, this._enabled = n, this._boundarySashes = i, this.sashLeft = r, this._resetSash = s, this._sash = this._register(new bve(this._domNode, {
            getVerticalSashTop: o => 0,
            getVerticalSashLeft: o => this.sashLeft.get(),
            getVerticalSashHeight: o => this._dimensions.height.get()
          }, {
            orientation: Ap.VERTICAL
          })), this._startSashPosition = void 0, this._register(this._sash.onDidStart(() => {
            this._startSashPosition = this.sashLeft.get();
          })), this._register(this._sash.onDidChange(o => {
            this.sashLeft.set(this._startSashPosition + (o.currentX - o.startX), void 0);
          })), this._register(this._sash.onDidEnd(() => this._sash.layout())), this._register(this._sash.onDidReset(() => this._resetSash())), this._register(Kc(o => {
            const a = this._boundarySashes.read(o);
            a && (this._sash.orthogonalEndSash = a.bottom);
          })), this._register(Kc(o => {
            const a = this._enabled.read(o);
            this._sash.state = a ? Qft.Enabled : Qft.Disabled, this.sashLeft.read(o), this._dimensions.height.read(o), this._sash.layout();
          }));
        }
      };
    }
  }),
  Vds,
  Wtl,
  Xzg = W({
    "delegatingEditorImpl.js"() {
      "use strict";

      I(), Ct(), we(), Vds = class EYm extends Ee {
        constructor() {
          super(...arguments), this._id = ++EYm.idCounter, this._onDidDispose = this._register(new be()), this.onDidDispose = this._onDidDispose.event;
        }
        getId() {
          return this.getEditorType() + ":v2:" + this._id;
        }
        getVisibleColumnFromPosition(t) {
          return this._targetEditor.getVisibleColumnFromPosition(t);
        }
        getStatusbarColumn(t) {
          return this._targetEditor.getStatusbarColumn(t);
        }
        getPosition() {
          return this._targetEditor.getPosition();
        }
        setPosition(t, n = "api") {
          this._targetEditor.setPosition(t, n);
        }
        revealLine(t, n = 0) {
          this._targetEditor.revealLine(t, n);
        }
        revealLineInCenter(t, n = 0) {
          this._targetEditor.revealLineInCenter(t, n);
        }
        revealLineInCenterIfOutsideViewport(t, n = 0) {
          this._targetEditor.revealLineInCenterIfOutsideViewport(t, n);
        }
        revealLineNearTop(t, n = 0) {
          this._targetEditor.revealLineNearTop(t, n);
        }
        revealPosition(t, n = 0) {
          this._targetEditor.revealPosition(t, n);
        }
        revealPositionInCenter(t, n = 0) {
          this._targetEditor.revealPositionInCenter(t, n);
        }
        revealPositionInCenterIfOutsideViewport(t, n = 0) {
          this._targetEditor.revealPositionInCenterIfOutsideViewport(t, n);
        }
        revealPositionNearTop(t, n = 0) {
          this._targetEditor.revealPositionNearTop(t, n);
        }
        getSelection() {
          return this._targetEditor.getSelection();
        }
        getSelections() {
          return this._targetEditor.getSelections();
        }
        setSelection(t, n = "api") {
          this._targetEditor.setSelection(t, n);
        }
        setSelections(t, n = "api") {
          this._targetEditor.setSelections(t, n);
        }
        revealLines(t, n, i = 0) {
          this._targetEditor.revealLines(t, n, i);
        }
        revealLinesInCenter(t, n, i = 0) {
          this._targetEditor.revealLinesInCenter(t, n, i);
        }
        revealLinesInCenterIfOutsideViewport(t, n, i = 0) {
          this._targetEditor.revealLinesInCenterIfOutsideViewport(t, n, i);
        }
        revealLinesNearTop(t, n, i = 0) {
          this._targetEditor.revealLinesNearTop(t, n, i);
        }
        revealRange(t, n = 0, i = !1, r = !0) {
          this._targetEditor.revealRange(t, n, i, r);
        }
        revealRangeInCenter(t, n = 0) {
          this._targetEditor.revealRangeInCenter(t, n);
        }
        revealRangeInCenterIfOutsideViewport(t, n = 0) {
          this._targetEditor.revealRangeInCenterIfOutsideViewport(t, n);
        }
        revealRangeNearTop(t, n = 0) {
          this._targetEditor.revealRangeNearTop(t, n);
        }
        revealRangeNearTopIfOutsideViewport(t, n = 0) {
          this._targetEditor.revealRangeNearTopIfOutsideViewport(t, n);
        }
        revealRangeAtTop(t, n = 0) {
          this._targetEditor.revealRangeAtTop(t, n);
        }
        getSupportedActions() {
          return this._targetEditor.getSupportedActions();
        }
        focus() {
          this._targetEditor.focus();
        }
        trigger(t, n, i) {
          this._targetEditor.trigger(t, n, i);
        }
        createDecorationsCollection(t) {
          return this._targetEditor.createDecorationsCollection(t);
        }
        changeDecorations(t) {
          return this._targetEditor.changeDecorations(t);
        }
      }, Vds.idCounter = 0, Wtl = Vds;
    }
  }),
  R6,
  Gtl = W({
    "diffEditor.js"() {
      "use strict";

      I(), R6 = {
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
function Zzg(e, t) {
  return e.mappings.every(n => Qzg(n.lineRangeMapping) || Jzg(n.lineRangeMapping) || t && Ods(n.lineRangeMapping));
}
function Qzg(e) {
  return e.original.length === 0;
}
function Jzg(e) {
  return e.modified.length === 0;
}
function jtl(e, t) {
  return {
    enableSplitViewResizing: Ld(e.enableSplitViewResizing, t.enableSplitViewResizing),
    splitViewDefaultRatio: XHg(e.splitViewDefaultRatio, .5, .1, .9),
    renderSideBySide: Ld(e.renderSideBySide, t.renderSideBySide),
    renderMarginRevertIcon: Ld(e.renderMarginRevertIcon, t.renderMarginRevertIcon),
    maxComputationTime: uft(e.maxComputationTime, t.maxComputationTime, 0, Sy.MAX_SAFE_SMALL_INTEGER),
    maxFileSize: uft(e.maxFileSize, t.maxFileSize, 0, Sy.MAX_SAFE_SMALL_INTEGER),
    ignoreTrimWhitespace: Ld(e.ignoreTrimWhitespace, t.ignoreTrimWhitespace),
    renderIndicators: Ld(e.renderIndicators, t.renderIndicators),
    originalEditable: Ld(e.originalEditable, t.originalEditable),
    diffCodeLens: Ld(e.diffCodeLens, t.diffCodeLens),
    renderOverviewRuler: Ld(e.renderOverviewRuler, t.renderOverviewRuler),
    diffWordWrap: TI(e.diffWordWrap, t.diffWordWrap, ["off", "on", "inherit"]),
    diffAlgorithm: TI(e.diffAlgorithm, t.diffAlgorithm, ["legacy", "advanced"], {
      smart: "legacy",
      experimental: "advanced"
    }),
    accessibilityVerbose: Ld(e.accessibilityVerbose, t.accessibilityVerbose),
    experimental: {
      showMoves: Ld(e.experimental?.showMoves, t.experimental.showMoves),
      showEmptyDecorations: Ld(e.experimental?.showEmptyDecorations, t.experimental.showEmptyDecorations),
      useTrueInlineView: Ld(e.experimental?.useTrueInlineView, t.experimental.useTrueInlineView)
    },
    hideUnchangedRegions: {
      enabled: Ld(e.hideUnchangedRegions?.enabled ?? e.experimental?.collapseUnchangedRegions, t.hideUnchangedRegions.enabled),
      contextLineCount: uft(e.hideUnchangedRegions?.contextLineCount, t.hideUnchangedRegions.contextLineCount, 0, Sy.MAX_SAFE_SMALL_INTEGER),
      minimumLineCount: uft(e.hideUnchangedRegions?.minimumLineCount, t.hideUnchangedRegions.minimumLineCount, 0, Sy.MAX_SAFE_SMALL_INTEGER),
      revealLineCount: uft(e.hideUnchangedRegions?.revealLineCount, t.hideUnchangedRegions.revealLineCount, 0, Sy.MAX_SAFE_SMALL_INTEGER)
    },
    isInEmbeddedEditor: Ld(e.isInEmbeddedEditor, t.isInEmbeddedEditor),
    onlyShowAccessibleDiffViewer: Ld(e.onlyShowAccessibleDiffViewer, t.onlyShowAccessibleDiffViewer),
    renderSideBySideInlineBreakpoint: uft(e.renderSideBySideInlineBreakpoint, t.renderSideBySideInlineBreakpoint, 0, Sy.MAX_SAFE_SMALL_INTEGER),
    useInlineViewWhenSpaceIsLimited: Ld(e.useInlineViewWhenSpaceIsLimited, t.useInlineViewWhenSpaceIsLimited),
    renderGutterMenu: Ld(e.renderGutterMenu, t.renderGutterMenu),
    compactMode: Ld(e.compactMode, t.compactMode)
  };
}
var KSn,
  Vtl = W({
    "diffEditorOptions.js"() {
      "use strict";

      I(), Ya(), aN(), Hp(), Gtl(), d1(), u1i(), KSn = class {
        constructor(e, t) {
          this._accessibilityService = t, this._diffEditorWidth = Qo(this, 0), this._screenReaderMode = Yp(this, this._accessibilityService.onDidChangeScreenReaderOptimized, () => this._accessibilityService.isScreenReaderOptimized()), this.couldShowInlineViewBecauseOfSize = Os(this, i => this._options.read(i).renderSideBySide && this._diffEditorWidth.read(i) <= this._options.read(i).renderSideBySideInlineBreakpoint), this.renderOverviewRuler = Os(this, i => this._options.read(i).renderOverviewRuler), this.renderSideBySide = Os(this, i => this.compactMode.read(i) && this.shouldRenderInlineViewInSmartMode.read(i) ? !1 : this._options.read(i).renderSideBySide && !(this._options.read(i).useInlineViewWhenSpaceIsLimited && this.couldShowInlineViewBecauseOfSize.read(i) && !this._screenReaderMode.read(i))), this.readOnly = Os(this, i => this._options.read(i).readOnly), this.shouldRenderOldRevertArrows = Os(this, i => !(!this._options.read(i).renderMarginRevertIcon || !this.renderSideBySide.read(i) || this.readOnly.read(i) || this.shouldRenderGutterMenu.read(i))), this.shouldRenderGutterMenu = Os(this, i => this._options.read(i).renderGutterMenu), this.renderIndicators = Os(this, i => this._options.read(i).renderIndicators), this.enableSplitViewResizing = Os(this, i => this._options.read(i).enableSplitViewResizing), this.splitViewDefaultRatio = Os(this, i => this._options.read(i).splitViewDefaultRatio), this.ignoreTrimWhitespace = Os(this, i => this._options.read(i).ignoreTrimWhitespace), this.maxComputationTimeMs = Os(this, i => this._options.read(i).maxComputationTime), this.showMoves = Os(this, i => this._options.read(i).experimental.showMoves && this.renderSideBySide.read(i)), this.isInEmbeddedEditor = Os(this, i => this._options.read(i).isInEmbeddedEditor), this.diffWordWrap = Os(this, i => this._options.read(i).diffWordWrap), this.originalEditable = Os(this, i => this._options.read(i).originalEditable), this.diffCodeLens = Os(this, i => this._options.read(i).diffCodeLens), this.accessibilityVerbose = Os(this, i => this._options.read(i).accessibilityVerbose), this.diffAlgorithm = Os(this, i => this._options.read(i).diffAlgorithm), this.showEmptyDecorations = Os(this, i => this._options.read(i).experimental.showEmptyDecorations), this.onlyShowAccessibleDiffViewer = Os(this, i => this._options.read(i).onlyShowAccessibleDiffViewer), this.compactMode = Os(this, i => this._options.read(i).compactMode), this.trueInlineDiffRenderingEnabled = Os(this, i => this._options.read(i).experimental.useTrueInlineView), this.useTrueInlineDiffRendering = Os(this, i => !this.renderSideBySide.read(i) && this.trueInlineDiffRenderingEnabled.read(i)), this.hideUnchangedRegions = Os(this, i => this._options.read(i).hideUnchangedRegions.enabled), this.hideUnchangedRegionsRevealLineCount = Os(this, i => this._options.read(i).hideUnchangedRegions.revealLineCount), this.hideUnchangedRegionsContextLineCount = Os(this, i => this._options.read(i).hideUnchangedRegions.contextLineCount), this.hideUnchangedRegionsMinimumLineCount = Os(this, i => this._options.read(i).hideUnchangedRegions.minimumLineCount), this._model = Qo(this, void 0), this.shouldRenderInlineViewInSmartMode = this._model.map(this, i => $8g(this, r => {
            const s = i?.diff.read(r);
            return s ? Zzg(s, this.trueInlineDiffRenderingEnabled.read(r)) : void 0;
          })).flatten().map(this, i => !!i), this.inlineViewHideOriginalLineNumbers = this.compactMode;
          const n = {
            ...e,
            ...jtl(e, R6)
          };
          this._options = Qo(this, n);
        }
        get editorOptions() {
          return this._options;
        }
        updateOptions(e) {
          const t = jtl(e, this._options.get()),
            n = {
              ...this._options.get(),
              ...e,
              ...t
            };
          this._options.set(n, void 0, {
            changedOptions: e
          });
        }
        setWidth(e) {
          this._diffEditorWidth.set(e, void 0);
        }
        setModel(e) {
          this._model.set(e, void 0);
        }
      }, KSn = re([C(1, Cm)], KSn);
    }
  }),
  eKg = W({
    "hoverWidget.css"() {}
  });
function qtl(e, t) {
  return e && t ? k(15, null, t) : e ? k(16, null) : "";
}
var YSn,
  Al,
  g1i,
  qds,
  zds,
  Kds,
  Rb = W({
    "hoverWidget.js"() {
      "use strict";

      I(), Jt(), jg(), kx(), we(), eKg(), ut(), YSn = ze, Al = (e => (e[e.LEFT = 0] = "LEFT", e[e.RIGHT = 1] = "RIGHT", e[e.BELOW = 2] = "BELOW", e[e.ABOVE = 3] = "ABOVE", e))(Al || {}), g1i = class extends Ee {
        constructor(e) {
          super(), this.containerDomNode = document.createElement("div"), this.containerDomNode.className = "monaco-hover", this.containerDomNode.classList.toggle("fade-in", !!e), this.containerDomNode.tabIndex = 0, this.containerDomNode.setAttribute("role", "tooltip"), this.contentsDomNode = document.createElement("div"), this.contentsDomNode.className = "monaco-hover-content", this.scrollbar = this._register(new JO(this.contentsDomNode, {
            consumeMouseWheelIfScrollbarIsNeeded: !0
          })), this.containerDomNode.appendChild(this.scrollbar.getDomNode());
        }
        onContentsChanged() {
          this.scrollbar.scanDomNode();
        }
      }, qds = class IYm extends Ee {
        static render(t, n, i) {
          return new IYm(t, n, i);
        }
        constructor(t, n, i) {
          super(), this.actionLabel = n.label, this.actionKeybindingLabel = i, this.actionContainer = Ze(t, YSn("div.action-container")), this.actionContainer.setAttribute("tabindex", "0"), this.action = Ze(this.actionContainer, YSn("a.action")), this.action.setAttribute("role", "button"), n.iconClass && Ze(this.action, YSn(`span.icon.${n.iconClass}`)), this.actionRenderedLabel = i ? `${n.label} (${i})` : n.label;
          const r = Ze(this.action, YSn("span"));
          r.textContent = this.actionRenderedLabel, this._store.add(new zds(this.actionContainer, n.run)), this._store.add(new Kds(this.actionContainer, n.run, [3, 10])), this.setEnabled(!0);
        }
        setEnabled(t) {
          t ? (this.actionContainer.classList.remove("disabled"), this.actionContainer.removeAttribute("aria-disabled")) : (this.actionContainer.classList.add("disabled"), this.actionContainer.setAttribute("aria-disabled", "true"));
        }
      }, zds = class extends Ee {
        constructor(e, t) {
          super(), this._register(Yt(e, On.CLICK, n => {
            n.stopPropagation(), n.preventDefault(), t(e);
          }));
        }
      }, Kds = class extends Ee {
        constructor(e, t, n) {
          super(), this._register(Yt(e, On.KEY_DOWN, i => {
            const r = new Cu(i);
            n.some(s => r.equals(s)) && (i.stopPropagation(), i.preventDefault(), t(e));
          }));
        }
      };
    }
  }),
  ztl = W({
    "dropdown.css"() {}
  });
function tKg(e) {
  return typeof e?.getActions == "function";
}