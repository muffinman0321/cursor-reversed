var s0i,
  o0i,
  wQc,
  CQc,
  HVg = W({
    "view.js"() {
      "use strict";

      I(), Jt(), II(), Zcs(), ii(), we(), bXc(), gjg(), r5t(), fjg(), vjg(), OU(), zXc(), bjg(), yjg(), kjg(), Cjg(), Tjg(), Dls(), xjg(), cZc(), Pjg(), Njg(), mZc(), Bjg(), Gjg(), Vjg(), qjg(), zjg(), Yjg(), Zjg(), tVg(), rVg(), oVg(), cVg(), ya(), rr(), vf(), Ab(), Pft(), lVg(), dVg(), nt(), us(), lSn(), AVg(), DVg(), FVg(), BVg(), $Vg(), Ct(), s0i = class extends eXe {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(), this._instantiationService = c, this._shouldRecomputeGlyphMarginLanes = !1, this._renderAnimationFrame = this._register(new on()), this._ownerID = t, this._widgetFocusTracker = this._register(new CQc(e, a)), this._register(this._widgetFocusTracker.onChange(() => {
            this._context.viewModel.setHasWidgetFocus(this._widgetFocusTracker.hasFocus());
          })), this._selections = [new Ja(1, 1, 1, 1)], this._overflowGuardContainer = x_(document.createElement("div")), mve.write(this._overflowGuardContainer, 3), this._overflowGuardContainer.setClassName("overflow-guard"), this._viewController = new WXc(i, s, o, n), this._context = new GZc(i, r, s), this._context.addEventHandler(this), this._viewParts = [], this._experimentalEditContextEnabled = this._context.configuration.options.get(157), this._accessibilitySupport = this._context.configuration.options.get(2), this._editContext = this._instantiateEditContext(), this._viewParts.push(this._editContext), this._linesContent = x_(document.createElement("div")), this._linesContent.setClassName("lines-content monaco-editor-background"), this._linesContent.setPosition("absolute"), this.domNode = x_(document.createElement("div")), this.domNode.setClassName(this._getEditorClassName()), this.domNode.setAttribute("role", "code"), this._context.configuration.options.get(39) === "on" && (this._viewGpuContext = this._instantiationService.createInstance(eT, this._context)), this._scrollbar = new eZc(this._context, this._linesContent, this.domNode, this._overflowGuardContainer), this._viewParts.push(this._scrollbar), this._viewLines = new hZc(this._context, this._viewGpuContext, this._linesContent), this._viewGpuContext && (this._viewLinesGpu = this._instantiationService.createInstance(t0i, this._context, this._viewGpuContext)), this._viewZones = new UZc(this._context), this._viewParts.push(this._viewZones);
          const l = new AZc(this._context);
          this._viewParts.push(l);
          const u = new LZc(this._context);
          this._viewParts.push(u);
          const h = new VXc(this._context);
          this._viewParts.push(h), h.addDynamicOverlay(new ZXc(this._context)), h.addDynamicOverlay(new FZc(this._context)), h.addDynamicOverlay(new aZc(this._context)), h.addDynamicOverlay(new JXc(this._context)), h.addDynamicOverlay(new $Zc(this._context));
          const p = new qXc(this._context);
          this._viewParts.push(p), p.addDynamicOverlay(new QXc(this._context)), p.addDynamicOverlay(new gZc(this._context)), p.addDynamicOverlay(new pZc(this._context)), p.addDynamicOverlay(new Lls(this._context)), this._viewGpuContext && p.addDynamicOverlay(new kQc(this._context, this._viewGpuContext)), this._glyphMarginWidgets = new iZc(this._context), this._viewParts.push(this._glyphMarginWidgets);
          const g = new Fls(this._context);
          g.getDomNode().appendChild(this._viewZones.marginDomNode), g.getDomNode().appendChild(p.getDomNode()), g.getDomNode().appendChild(this._glyphMarginWidgets.domNode), this._viewParts.push(g), this._contentWidgets = new YXc(this._context, this.domNode), this._viewParts.push(this._contentWidgets), this._viewCursors = new BZc(this._context), this._viewParts.push(this._viewCursors), this._overlayWidgets = new IZc(this._context, this.domNode), this._viewParts.push(this._overlayWidgets);
          const f = this._viewGpuContext ? new SQc(this._context, this._viewGpuContext) : new PZc(this._context);
          this._viewParts.push(f);
          const v = new KXc(this._context);
          this._viewParts.push(v);
          const b = new TZc(this._context);
          if (this._viewParts.push(b), l) {
            const y = this._scrollbar.getOverviewRulerLayoutInfo();
            y.parent.insertBefore(l.getDomNode(), y.insertBefore);
          }
          this._linesContent.appendChild(h.getDomNode()), "domNode" in f && this._linesContent.appendChild(f.domNode), this._linesContent.appendChild(this._viewZones.domNode), this._linesContent.appendChild(this._viewLines.getDomNode()), this._linesContent.appendChild(this._contentWidgets.domNode), this._linesContent.appendChild(this._viewCursors.getDomNode()), this._overflowGuardContainer.appendChild(g.getDomNode()), this._overflowGuardContainer.appendChild(this._scrollbar.getDomNode()), this._viewGpuContext && this._overflowGuardContainer.appendChild(this._viewGpuContext.canvas), this._overflowGuardContainer.appendChild(u.getDomNode()), this._overflowGuardContainer.appendChild(this._overlayWidgets.getDomNode()), this._overflowGuardContainer.appendChild(b.getDomNode()), this._overflowGuardContainer.appendChild(v.domNode), this.domNode.appendChild(this._overflowGuardContainer), a ? (a.appendChild(this._contentWidgets.overflowingContentWidgetsDomNode.domNode), a.appendChild(this._overlayWidgets.overflowingOverlayWidgetsDomNode.domNode)) : (this.domNode.appendChild(this._contentWidgets.overflowingContentWidgetsDomNode), this.domNode.appendChild(this._overlayWidgets.overflowingOverlayWidgetsDomNode)), this._applyLayout(), this._pointerHandler = this._register(new HXc(this._context, this._viewController, this._createPointerHandlerHelper()));
        }
        _instantiateEditContext() {
          return this._context.configuration.options.get(157) ? this._instantiationService.createInstance(dSn, this._ownerID, this._context, this._overflowGuardContainer, this._viewController, this._createTextAreaHandlerHelper()) : this._instantiationService.createInstance(i0i, this._context, this._overflowGuardContainer, this._viewController, this._createTextAreaHandlerHelper());
        }
        _updateEditContext() {
          const e = this._context.configuration.options.get(157),
            t = this._context.configuration.options.get(2);
          if (this._experimentalEditContextEnabled === e && this._accessibilitySupport === t) return;
          this._experimentalEditContextEnabled = e, this._accessibilitySupport = t;
          const n = this._editContext.isFocused(),
            i = this._viewParts.indexOf(this._editContext);
          this._editContext.dispose(), this._editContext = this._instantiateEditContext(), n && this._editContext.focus(), i !== -1 && this._viewParts.splice(i, 1, this._editContext);
        }
        _computeGlyphMarginLanes() {
          const e = this._context.viewModel.model,
            t = this._context.viewModel.glyphLanes;
          let n = [],
            i = 0;
          n = n.concat(e.getAllMarginDecorations().map(r => {
            const s = r.options.glyphMargin?.position ?? MU.Center;
            return i = Math.max(i, r.range.endLineNumber), {
              range: r.range,
              lane: s,
              persist: r.options.glyphMargin?.persistLane
            };
          })), n = n.concat(this._glyphMarginWidgets.getWidgets().map(r => {
            const s = e.validateRange(r.preference.range);
            return i = Math.max(i, s.endLineNumber), {
              range: s,
              lane: r.preference.lane
            };
          })), n.sort((r, s) => _t.compareRangesUsingStarts(r.range, s.range)), t.reset(i);
          for (const r of n) t.push(r.lane, r.range, r.persist);
          return t;
        }
        _createPointerHandlerHelper() {
          return {
            viewDomNode: this.domNode.domNode,
            linesContentDomNode: this._linesContent.domNode,
            viewLinesDomNode: this._viewLines.getDomNode().domNode,
            viewLinesGpu: this._viewLinesGpu,
            focusTextArea: () => {
              this.focus();
            },
            dispatchTextAreaEvent: e => {
              this._editContext.domNode.domNode.dispatchEvent(e);
            },
            getLastRenderData: () => {
              const e = this._viewCursors.getLastRenderData() || [],
                t = this._editContext.getLastRenderData();
              return new gXc(e, t);
            },
            renderNow: () => {
              this.render(!0, !1);
            },
            shouldSuppressMouseDownOnViewZone: e => this._viewZones.shouldSuppressMouseDownOnViewZone(e),
            shouldSuppressMouseDownOnWidget: e => this._contentWidgets.shouldSuppressMouseDownOnWidget(e),
            getPositionFromDOMInfo: (e, t) => (this._flushAccumulatedAndRenderNow(), this._viewLines.getPositionFromDOMInfo(e, t)),
            visibleRangeForPosition: (e, t) => {
              this._flushAccumulatedAndRenderNow();
              const n = new Yn(e, t);
              return this._viewLines.visibleRangeForPosition(n) ?? this._viewLinesGpu?.visibleRangeForPosition(n) ?? null;
            },
            getLineWidth: e => {
              if (this._flushAccumulatedAndRenderNow(), this._viewLinesGpu) {
                const t = this._viewLinesGpu.getLineWidth(e);
                if (t !== void 0) return t;
              }
              return this._viewLines.getLineWidth(e);
            }
          };
        }
        _createTextAreaHandlerHelper() {
          return {
            visibleRangeForPosition: e => (this._flushAccumulatedAndRenderNow(), this._viewLines.visibleRangeForPosition(e)),
            linesVisibleRangesForRange: (e, t) => (this._flushAccumulatedAndRenderNow(), this._viewLines.linesVisibleRangesForRange(e, t))
          };
        }
        _applyLayout() {
          const t = this._context.configuration.options.get(151);
          this.domNode.setWidth(t.width), this.domNode.setHeight(t.height), this._overflowGuardContainer.setWidth(t.width), this._overflowGuardContainer.setHeight(t.height), this._linesContent.setWidth(16777216), this._linesContent.setHeight(16777216);
        }
        _getEditorClassName() {
          const e = this._editContext.isFocused() ? " focused" : "";
          return this._context.configuration.options.get(148) + " " + Gbn(this._context.theme.type) + e;
        }
        handleEvents(e) {
          super.handleEvents(e), this._scheduleRender();
        }
        onConfigurationChanged(e) {
          return this.domNode.setClassName(this._getEditorClassName()), this._updateEditContext(), this._applyLayout(), !1;
        }
        onCursorStateChanged(e) {
          return this._selections = e.selections, !1;
        }
        onDecorationsChanged(e) {
          return e.affectsGlyphMargin && (this._shouldRecomputeGlyphMarginLanes = !0), !1;
        }
        onFocusChanged(e) {
          return this.domNode.setClassName(this._getEditorClassName()), !1;
        }
        onThemeChanged(e) {
          return this._context.theme.update(e.theme), this.domNode.setClassName(this._getEditorClassName()), !1;
        }
        dispose() {
          this._renderAnimationFrame.clear(), this._contentWidgets.overflowingContentWidgetsDomNode.domNode.remove(), this._overlayWidgets.overflowingOverlayWidgetsDomNode.domNode.remove(), this._context.removeEventHandler(this), this._viewGpuContext?.dispose(), this._viewLines.dispose(), this._viewLinesGpu?.dispose();
          for (const e of this._viewParts) e.dispose();
          super.dispose();
        }
        _scheduleRender() {
          if (this._store.isDisposed) throw new ld();
          if (!this._renderAnimationFrame.value) {
            this._editContext instanceof dSn && this._editContext.setEditContextOnDomNode();
            const e = this._createCoordinatedRendering();
            this._renderAnimationFrame.value = wQc.INSTANCE.scheduleCoordinatedRendering({
              window: Ii(this.domNode?.domNode),
              prepareRenderText: () => {
                if (this._store.isDisposed) throw new ld();
                try {
                  return e.prepareRenderText();
                } finally {
                  this._renderAnimationFrame.clear();
                }
              },
              renderText: () => {
                if (this._store.isDisposed) throw new ld();
                return e.renderText();
              },
              prepareRender: (t, n) => {
                if (this._store.isDisposed) throw new ld();
                return e.prepareRender(t, n);
              },
              render: (t, n) => {
                if (this._store.isDisposed) throw new ld();
                return e.render(t, n);
              }
            });
          }
        }
        _flushAccumulatedAndRenderNow() {
          const e = this._createCoordinatedRendering();
          oXe(() => e.prepareRenderText());
          const t = oXe(() => e.renderText());
          if (t) {
            const [n, i] = t;
            oXe(() => e.prepareRender(n, i)), oXe(() => e.render(n, i));
          }
        }
        _getViewPartsToRender() {
          const e = [];
          let t = 0;
          for (const n of this._viewParts) n.shouldRender() && (e[t++] = n);
          return e;
        }
        _createCoordinatedRendering() {
          return {
            prepareRenderText: () => {
              if (this._shouldRecomputeGlyphMarginLanes) {
                this._shouldRecomputeGlyphMarginLanes = !1;
                const e = this._computeGlyphMarginLanes();
                this._context.configuration.setGlyphMarginDecorationLaneCount(e.requiredLanes);
              }
              n0e.onRenderStart();
            },
            renderText: () => {
              if (!this.domNode?.domNode.isConnected) return null;
              let e = this._getViewPartsToRender();
              if (!this._viewLines.shouldRender() && e.length === 0) return null;
              const t = this._context.viewLayout.getLinesViewportData();
              this._context.viewModel.setViewport(t.startLineNumber, t.endLineNumber, t.centeredLineNumber);
              const n = new HZc(this._selections, t, this._context.viewLayout.getWhitespaceViewportData(), this._context.viewModel);
              return this._contentWidgets.shouldRender() && this._contentWidgets.onBeforeRender(n), this._viewLines.shouldRender() && (this._viewLines.renderText(n), this._viewLines.onDidRender(), e = this._getViewPartsToRender()), this._viewLinesGpu?.shouldRender() && (this._viewLinesGpu.renderText(n), this._viewLinesGpu.onDidRender()), [e, new aXc(this._context.viewLayout, n, this._viewLines, this._viewLinesGpu)];
            },
            prepareRender: (e, t) => {
              for (const n of e) n.prepareRender(t);
            },
            render: (e, t) => {
              for (const n of e) n.render(t), n.onDidRender();
            }
          };
        }
        delegateVerticalScrollbarPointerDown(e) {
          this._scrollbar.delegateVerticalScrollbarPointerDown(e);
        }
        delegateScrollFromMouseWheelEvent(e) {
          this._scrollbar.delegateScrollFromMouseWheelEvent(e);
        }
        restoreState(e) {
          this._context.viewModel.viewLayout.setScrollPosition({
            scrollTop: e.scrollTop,
            scrollLeft: e.scrollLeft
          }, 1), this._context.viewModel.visibleLinesStabilized();
        }
        getOffsetForColumn(e, t) {
          const n = this._context.viewModel.model.validatePosition({
              lineNumber: e,
              column: t
            }),
            i = this._context.viewModel.coordinatesConverter.convertModelPositionToViewPosition(n);
          this._flushAccumulatedAndRenderNow();
          const r = this._viewLines.visibleRangeForPosition(new Yn(i.lineNumber, i.column));
          return r ? r.left : -1;
        }
        getTargetAtClientPoint(e, t) {
          const n = this._pointerHandler.getTargetAtClientPoint(e, t);
          return n ? Ils.convertViewToModelMouseTarget(n, this._context.viewModel.coordinatesConverter) : null;
        }
        createOverviewRuler(e) {
          return new DZc(this._context, e);
        }
        change(e) {
          this._viewZones.changeViewZones(e), this._scheduleRender();
        }
        render(e, t) {
          if (t) {
            this._viewLines.forceShouldRender();
            for (const n of this._viewParts) n.forceShouldRender();
          }
          e ? this._flushAccumulatedAndRenderNow() : this._scheduleRender();
        }
        writeScreenReaderContent(e) {
          this._editContext.writeScreenReaderContent(e);
        }
        focus() {
          this._editContext.focus();
        }
        isFocused() {
          return this._editContext.isFocused();
        }
        isWidgetFocused() {
          return this._widgetFocusTracker.hasFocus();
        }
        refreshFocusState() {
          this._editContext.refreshFocusState(), this._widgetFocusTracker.refreshState();
        }
        setAriaOptions(e) {
          this._editContext.setAriaOptions(e);
        }
        addContentWidget(e) {
          this._contentWidgets.addWidget(e.widget), this.layoutContentWidget(e), this._scheduleRender();
        }
        layoutContentWidget(e) {
          this._contentWidgets.setWidgetPosition(e.widget, e.position?.position ?? null, e.position?.secondaryPosition ?? null, e.position?.preference ?? null, e.position?.positionAffinity ?? null), this._scheduleRender();
        }
        removeContentWidget(e) {
          this._contentWidgets.removeWidget(e.widget), this._scheduleRender();
        }
        addOverlayWidget(e) {
          this._overlayWidgets.addWidget(e.widget), this.layoutOverlayWidget(e), this._scheduleRender();
        }
        layoutOverlayWidget(e) {
          this._overlayWidgets.setWidgetPosition(e.widget, e.position) && this._scheduleRender();
        }
        removeOverlayWidget(e) {
          this._overlayWidgets.removeWidget(e.widget), this._scheduleRender();
        }
        addGlyphMarginWidget(e) {
          this._glyphMarginWidgets.addWidget(e.widget), this._shouldRecomputeGlyphMarginLanes = !0, this._scheduleRender();
        }
        layoutGlyphMarginWidget(e) {
          const t = e.position;
          this._glyphMarginWidgets.setWidgetPosition(e.widget, t) && (this._shouldRecomputeGlyphMarginLanes = !0, this._scheduleRender());
        }
        removeGlyphMarginWidget(e) {
          this._glyphMarginWidgets.removeWidget(e.widget), this._shouldRecomputeGlyphMarginLanes = !0, this._scheduleRender();
        }
      }, s0i = re([C(8, wt)], s0i), o0i = class {
        constructor() {
          this._coordinatedRenderings = [], this._animationFrameRunners = new Map();
        }
        scheduleCoordinatedRendering(t) {
          return this._coordinatedRenderings.push(t), this._scheduleRender(t.window), {
            dispose: () => {
              const n = this._coordinatedRenderings.indexOf(t);
              if (n !== -1 && (this._coordinatedRenderings.splice(n, 1), this._coordinatedRenderings.length === 0)) {
                for (const [i, r] of this._animationFrameRunners) r.dispose();
                this._animationFrameRunners.clear();
              }
            }
          };
        }
        _scheduleRender(t) {
          if (!this._animationFrameRunners.has(t)) {
            const n = () => {
              this._animationFrameRunners.delete(t), this._onRenderScheduled();
            };
            this._animationFrameRunners.set(t, w9e(t, n, 100));
          }
        }
        _onRenderScheduled() {
          const t = this._coordinatedRenderings.slice(0);
          this._coordinatedRenderings = [];
          for (const i of t) oXe(() => i.prepareRenderText());
          const n = [];
          for (let i = 0, r = t.length; i < r; i++) {
            const s = t[i];
            n[i] = oXe(() => s.renderText());
          }
          for (let i = 0, r = t.length; i < r; i++) {
            const s = t[i],
              o = n[i];
            if (!o) continue;
            const [a, c] = o;
            oXe(() => s.prepareRender(a, c));
          }
          for (let i = 0, r = t.length; i < r; i++) {
            const s = t[i],
              o = n[i];
            if (!o) continue;
            const [a, c] = o;
            oXe(() => s.render(a, c));
          }
        }
      }, o0i.INSTANCE = new o0i(), wQc = o0i, CQc = class extends Ee {
        constructor(e, t) {
          super(), this._onChange = this._register(new be()), this.onChange = this._onChange.event, this._hadFocus = void 0, this._hasDomElementFocus = !1, this._domFocusTracker = this._register(uw(e)), this._overflowWidgetsDomNodeHasFocus = !1, this._register(this._domFocusTracker.onDidFocus(() => {
            this._hasDomElementFocus = !0, this._update();
          })), this._register(this._domFocusTracker.onDidBlur(() => {
            this._hasDomElementFocus = !1, this._update();
          })), t && (this._overflowWidgetsDomNode = this._register(uw(t)), this._register(this._overflowWidgetsDomNode.onDidFocus(() => {
            this._overflowWidgetsDomNodeHasFocus = !0, this._update();
          })), this._register(this._overflowWidgetsDomNode.onDidBlur(() => {
            this._overflowWidgetsDomNodeHasFocus = !1, this._update();
          })));
        }
        _update() {
          const e = this._hasDomElementFocus || this._overflowWidgetsDomNodeHasFocus;
          this._hadFocus !== e && (this._hadFocus = e, this._onChange.fire(void 0));
        }
        hasFocus() {
          return this._hadFocus ?? !1;
        }
        refreshState() {
          this._domFocusTracker.refreshState(), this._overflowWidgetsDomNode?.refreshState?.();
        }
      };
    }
  });
function WVg(e) {
  let t = _us.get(e);
  return t || (t = e.document.createElement("div"), t.className = "line-breaks-computer-measurement-root", t.style.position = "fixed", t.style.top = "0", t.style.left = "0", t.style.width = "0", t.style.height = "0", t.style.overflow = "visible", t.style.visibility = "hidden", t.style.pointerEvents = "none", t.style.contain = "strict", _us.set(e, t)), t.isConnected || e.document.body.appendChild(t), t;
}
function GVg(e, t, n, i, r, s, o, a) {
  function c(O) {
    const F = a[O];
    if (F) {
      const H = e6e.applyInjectedText(t[O], F),
        B = F.map(j => j.options),
        G = F.map(j => j.column - 1);
      return new KBt(G, B, [H.length], [], 0);
    } else return null;
  }
  if (r === -1) {
    const O = [];
    for (let F = 0, H = t.length; F < H; F++) O[F] = c(F);
    return O;
  }
  const l = Math.round(r * n.typicalHalfwidthCharacterWidth),
    h = Math.round(i * (s === 3 ? 2 : s === 2 ? 1 : 0)),
    p = Math.ceil(n.spaceWidth * h),
    g = e.document.createElement("div");
  v2(g, n);
  const f = new Jfe(1e4),
    v = [],
    b = [],
    y = [],
    w = [],
    E = [];
  for (let O = 0; O < t.length; O++) {
    const F = e6e.applyInjectedText(t[O], a[O]);
    let H = 0,
      B = 0,
      G = l;
    if (s !== 0) if (H = c$(F), H === -1) H = 0;else {
      for (let Y = 0; Y < H; Y++) {
        const Z = F.charCodeAt(Y) === Cn.Tab ? i - B % i : 1;
        B += Z;
      }
      const z = Math.ceil(n.spaceWidth * B);
      z + n.typicalFullwidthCharacterWidth > l ? (H = 0, B = 0) : G = l - z;
    }
    const j = F.substr(H),
      q = jVg(j, B, i, G, f, p);
    v[O] = H, b[O] = B, y[O] = j, w[O] = q[0], E[O] = q[1];
  }
  const x = f.build(),
    A = TQc?.createHTML(x) ?? x;
  g.innerHTML = A, g.style.position = "absolute", g.style.top = "10000", o === "keepAll" ? (g.style.wordBreak = "keep-all", g.style.overflowWrap = "anywhere") : (g.style.wordBreak = "inherit", g.style.overflowWrap = "break-word"), WVg(e).appendChild(g);
  const M = e.document.createRange(),
    D = Array.prototype.slice.call(g.children, 0),
    L = [];
  try {
    for (let O = 0; O < t.length; O++) {
      const F = D[O],
        H = VVg(M, F, y[O], w[O]);
      if (H === null) {
        L[O] = c(O);
        continue;
      }
      const B = v[O],
        G = b[O] + h,
        j = E[O],
        q = [];
      for (let X = 0, K = H.length; X < K; X++) q[X] = j[H[X]];
      if (B !== 0) for (let X = 0, K = H.length; X < K; X++) H[X] += B;
      let z, Y;
      const Z = a[O];
      Z ? (z = Z.map(X => X.options), Y = Z.map(X => X.column - 1)) : (z = null, Y = null), L[O] = new KBt(Y, z, H, q, G);
    }
  } finally {
    g.remove();
  }
  return L;
}
function jVg(e, t, n, i, r, s) {
  if (s !== 0) {
    const p = String(s);
    r.appendString('<div style="text-indent: -'), r.appendString(p), r.appendString("px; padding-left: "), r.appendString(p), r.appendString("px; box-sizing: border-box; width:");
  } else r.appendString('<div style="width:');
  r.appendString(String(i)), r.appendString('px;">');
  const o = e.length;
  let a = t,
    c = 0;
  const l = [],
    u = [];
  let h = 0 < o ? e.charCodeAt(0) : Cn.Null;
  r.appendString("<span>");
  for (let p = 0; p < o; p++) {
    p !== 0 && p % 16384 === 0 && r.appendString("</span><span>"), l[p] = c, u[p] = a;
    const g = h;
    h = p + 1 < o ? e.charCodeAt(p + 1) : Cn.Null;
    let f = 1,
      v = 1;
    switch (g) {
      case Cn.Tab:
        f = n - a % n, v = f;
        for (let b = 1; b <= f; b++) b < f ? r.appendCharCode(160) : r.appendASCIICharCode(Cn.Space);
        break;
      case Cn.Space:
        h === Cn.Space ? r.appendCharCode(160) : r.appendASCIICharCode(Cn.Space);
        break;
      case Cn.LessThan:
        r.appendString("&lt;");
        break;
      case Cn.GreaterThan:
        r.appendString("&gt;");
        break;
      case Cn.Ampersand:
        r.appendString("&amp;");
        break;
      case Cn.Null:
        r.appendString("&#00;");
        break;
      case Cn.UTF8_BOM:
      case Cn.LINE_SEPARATOR:
      case Cn.PARAGRAPH_SEPARATOR:
      case Cn.NEXT_LINE:
        r.appendCharCode(65533);
        break;
      default:
        VKe(g) && v++, g < 32 ? r.appendCharCode(9216 + g) : r.appendCharCode(g);
    }
    c += f, a += v;
  }
  return r.appendString("</span>"), l[e.length] = c, u[e.length] = a, r.appendString("</div>"), [l, u];
}
function VVg(e, t, n, i) {
  if (n.length <= 1) return null;
  const r = Array.prototype.slice.call(t.children, 0),
    s = [];
  try {
    fus(e, r, i, 0, null, n.length - 1, null, s);
  } catch (o) {
    return console.log(o), null;
  }
  return s.length === 0 ? null : (s.push(n.length), s);
}
function fus(e, t, n, i, r, s, o, a) {
  if (i === s || (r = r || vus(e, t, n[i], n[i + 1]), o = o || vus(e, t, n[s], n[s + 1]), Math.abs(r[0].top - o[0].top) <= .1)) return;
  if (i + 1 === s) {
    a.push(s);
    return;
  }
  const c = i + (s - i) / 2 | 0,
    l = vus(e, t, n[c], n[c + 1]);
  fus(e, t, n, i, r, c, l, a), fus(e, t, n, c, l, s, o, a);
}
function vus(e, t, n, i) {
  return e.setStart(t[n / 16384 | 0].firstChild, n % 16384), e.setEnd(t[i / 16384 | 0].firstChild, i % 16384), e.getClientRects();
}
var TQc,
  _us,
  EQc,
  qVg = W({
    "domLineBreaksComputer.js"() {
      "use strict";

      I(), r0e(), jy(), Ls(), Ir(), NY(), HCe(), PKc(), yft(), TQc = i0e("domLineBreaksComputer", {
        createHTML: e => e
      }), _us = new WeakMap(), EQc = class vYm {
        constructor(t) {
          this.targetWindow = t;
        }
        static create(t) {
          return new vYm(new WeakRef(t));
        }
        createLineBreaksComputer(t, n, i, r, s) {
          const o = [],
            a = [];
          return {
            addRequest: (c, l, u) => {
              o.push(c), a.push(l);
            },
            finalize: () => GVg(al(this.targetWindow.deref()), o, t, n, i, r, s, a)
          };
        }
      };
    }
  }),
  IQc,
  zVg = W({
    "codeEditorContributions.js"() {
      "use strict";

      I(), Jt(), ii(), we(), IQc = class extends Ee {
        constructor() {
          super(), this._editor = null, this._instantiationService = null, this._instances = this._register(new fo()), this._pending = new Map(), this._finishedInstantiation = [], this._finishedInstantiation[0] = !1, this._finishedInstantiation[1] = !1, this._finishedInstantiation[2] = !1, this._finishedInstantiation[3] = !1;
        }
        initialize(e, t, n) {
          this._editor = e, this._instantiationService = n;
          for (const i of t) {
            if (this._pending.has(i.id)) {
              Vr(new Error(`Cannot have two contributions with the same id ${i.id}`));
              continue;
            }
            this._pending.set(i.id, i);
          }
          this._instantiateSome(0), this._register(YO(Ii(this._editor.getDomNode()), () => {
            this._instantiateSome(1);
          })), this._register(YO(Ii(this._editor.getDomNode()), () => {
            this._instantiateSome(2);
          })), this._register(YO(Ii(this._editor.getDomNode()), () => {
            this._instantiateSome(3);
          }, 5e3));
        }
        saveViewState() {
          const e = {};
          for (const [t, n] of this._instances) typeof n.saveViewState == "function" && (e[t] = n.saveViewState());
          return e;
        }
        restoreViewState(e) {
          for (const [t, n] of this._instances) typeof n.restoreViewState == "function" && n.restoreViewState(e[t]);
        }
        get(e) {
          return this._instantiateById(e), this._instances.get(e) || null;
        }
        set(e, t) {
          this._instances.set(e, t);
        }
        onBeforeInteractionEvent() {
          this._instantiateSome(2);
        }
        onAfterModelAttached() {
          return YO(Ii(this._editor?.getDomNode()), () => {
            this._instantiateSome(1);
          }, 50);
        }
        _instantiateSome(e) {
          if (this._finishedInstantiation[e]) return;
          this._finishedInstantiation[e] = !0;
          const t = this._findPendingContributionsByInstantiation(e);
          for (const n of t) this._instantiateById(n.id);
        }
        _findPendingContributionsByInstantiation(e) {
          const t = [];
          for (const [, n] of this._pending) n.instantiation === e && t.push(n);
          return t;
        }
        _instantiateById(e) {
          if (this._store.isDisposed) return;
          const t = this._pending.get(e);
          if (t) {
            if (this._pending.delete(e), !this._instantiationService || !this._editor) throw new Error("Cannot instantiate contributions before being initialized!");
            try {
              const n = this._instantiationService.createInstance(t.ctor, this._editor);
              this._instances.set(t.id, n), typeof n.restoreViewState == "function" && t.instantiation !== 0 && console.warn(`Editor contribution '${t.id}' should be eager instantiated because it uses saveViewState / restoreViewState.`);
            } catch (n) {
              Vr(n);
            }
          }
        }
      };
    }
  }),
  KVg = W({
    "editor.css"() {}
  });
function Wft(e) {
  return LQc + encodeURIComponent(e.toString()) + NQc;
}
function xQc(e) {
  return OQc + encodeURIComponent(e.toString()) + FQc;
}