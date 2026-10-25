var wRr,
  CRr,
  Sah,
  kah,
  Km1 = L({
    "view.js"() {
      "use strict";

      E(), qn(), uF(), SQo(), bi(), Ve(), vsh(), kp1(), z_n(), wp1(), Cp1(), Ez(), qsh(), Ep1(), Ip1(), Ap1(), Pp1(), Mp1(), nZo(), Lp1(), ooh(), jp1(), Hp1(), hoh(), qp1(), Xp1(), Zp1(), Jp1(), em1(), nm1(), rm1(), lm1(), dm1(), pm1(), fm1(), qc(), Js(), wy(), Jw(), i8t(), gm1(), _m1(), kt(), jl(), gRr(), Om1(), Um1(), Gm1(), qm1(), Vm1(), qt(), wRr = class extends T1t {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(), this._instantiationService = l, this._shouldRecomputeGlyphMarginLanes = !1, this._renderAnimationFrame = this._register(new ei()), this._ownerID = e, this._widgetFocusTracker = this._register(new kah(t, a)), this._register(this._widgetFocusTracker.onChange(() => {
            this._context.viewModel.setHasWidgetFocus(this._widgetFocusTracker.hasFocus());
          })), this._selections = [new _u(1, 1, 1, 1)], this._overflowGuardContainer = I0(document.createElement("div")), aRe.write(this._overflowGuardContainer, 3), this._overflowGuardContainer.setClassName("overflow-guard"), this._viewController = new jsh(i, s, o, n), this._context = new joh(i, r, s), this._context.addEventHandler(this), this._viewParts = [], this._experimentalEditContextEnabled = this._context.configuration.options.get(157), this._accessibilitySupport = this._context.configuration.options.get(2), this._editContext = this._instantiateEditContext(), this._viewParts.push(this._editContext), this._linesContent = I0(document.createElement("div")), this._linesContent.setClassName("lines-content monaco-editor-background"), this._linesContent.setPosition("absolute"), this.domNode = I0(document.createElement("div")), this.domNode.setClassName(this._getEditorClassName()), this.domNode.setAttribute("role", "code"), this._context.configuration.options.get(39) === "on" && (this._viewGpuContext = this._instantiationService.createInstance(kD, this._context)), this._scrollbar = new Zsh(this._context, this._linesContent, this.domNode, this._overflowGuardContainer), this._viewParts.push(this._scrollbar), this._viewLines = new uoh(this._context, this._viewGpuContext, this._linesContent), this._viewGpuContext && (this._viewLinesGpu = this._instantiationService.createInstance(bRr, this._context, this._viewGpuContext)), this._viewZones = new Ooh(this._context), this._viewParts.push(this._viewZones);
          const c = new Eoh(this._context);
          this._viewParts.push(c);
          const u = new Poh(this._context);
          this._viewParts.push(u);
          const d = new Wsh(this._context);
          this._viewParts.push(d), d.addDynamicOverlay(new Ysh(this._context)), d.addDynamicOverlay(new Noh(this._context)), d.addDynamicOverlay(new soh(this._context)), d.addDynamicOverlay(new Qsh(this._context)), d.addDynamicOverlay(new Foh(this._context));
          const h = new Gsh(this._context);
          this._viewParts.push(h), h.addDynamicOverlay(new Xsh(this._context)), h.addDynamicOverlay(new poh(this._context)), h.addDynamicOverlay(new doh(this._context)), h.addDynamicOverlay(new rZo(this._context)), this._viewGpuContext && h.addDynamicOverlay(new yah(this._context, this._viewGpuContext)), this._glyphMarginWidgets = new toh(this._context), this._viewParts.push(this._glyphMarginWidgets);
          const p = new lZo(this._context);
          p.getDomNode().appendChild(this._viewZones.marginDomNode), p.getDomNode().appendChild(h.getDomNode()), p.getDomNode().appendChild(this._glyphMarginWidgets.domNode), this._viewParts.push(p), this._contentWidgets = new Vsh(this._context, this.domNode), this._viewParts.push(this._contentWidgets), this._viewCursors = new Loh(this._context), this._viewParts.push(this._viewCursors), this._overlayWidgets = new Coh(this._context, this.domNode), this._viewParts.push(this._overlayWidgets);
          const f = this._viewGpuContext ? new bah(this._context, this._viewGpuContext) : new Roh(this._context);
          this._viewParts.push(f);
          const g = new zsh(this._context);
          this._viewParts.push(g);
          const _ = new koh(this._context);
          if (this._viewParts.push(_), c) {
            const b = this._scrollbar.getOverviewRulerLayoutInfo();
            b.parent.insertBefore(c.getDomNode(), b.insertBefore);
          }
          this._linesContent.appendChild(d.getDomNode()), "domNode" in f && this._linesContent.appendChild(f.domNode), this._linesContent.appendChild(this._viewZones.domNode), this._linesContent.appendChild(this._viewLines.getDomNode()), this._linesContent.appendChild(this._contentWidgets.domNode), this._linesContent.appendChild(this._viewCursors.getDomNode()), this._overflowGuardContainer.appendChild(p.getDomNode()), this._overflowGuardContainer.appendChild(this._scrollbar.getDomNode()), this._viewGpuContext && this._overflowGuardContainer.appendChild(this._viewGpuContext.canvas), this._overflowGuardContainer.appendChild(u.getDomNode()), this._overflowGuardContainer.appendChild(this._overlayWidgets.getDomNode()), this._overflowGuardContainer.appendChild(_.getDomNode()), this._overflowGuardContainer.appendChild(g.domNode), this.domNode.appendChild(this._overflowGuardContainer), a ? (a.appendChild(this._contentWidgets.overflowingContentWidgetsDomNode.domNode), a.appendChild(this._overlayWidgets.overflowingOverlayWidgetsDomNode.domNode)) : (this.domNode.appendChild(this._contentWidgets.overflowingContentWidgetsDomNode), this.domNode.appendChild(this._overlayWidgets.overflowingOverlayWidgetsDomNode)), this._applyLayout(), this._pointerHandler = this._register(new Ush(this._context, this._viewController, this._createPointerHandlerHelper()));
        }
        _instantiateEditContext() {
          return this._context.configuration.options.get(157) ? this._instantiationService.createInstance(eci, this._ownerID, this._context, this._overflowGuardContainer, this._viewController, this._createTextAreaHandlerHelper()) : this._instantiationService.createInstance(SRr, this._context, this._overflowGuardContainer, this._viewController, this._createTextAreaHandlerHelper());
        }
        _updateEditContext() {
          const t = this._context.configuration.options.get(157),
            e = this._context.configuration.options.get(2);
          if (this._experimentalEditContextEnabled === t && this._accessibilitySupport === e) return;
          this._experimentalEditContextEnabled = t, this._accessibilitySupport = e;
          const n = this._editContext.isFocused(),
            i = this._viewParts.indexOf(this._editContext);
          this._editContext.dispose(), this._editContext = this._instantiateEditContext(), n && this._editContext.focus(), i !== -1 && this._viewParts.splice(i, 1, this._editContext);
        }
        _computeGlyphMarginLanes() {
          const t = this._context.viewModel.model,
            e = this._context.viewModel.glyphLanes;
          let n = [],
            i = 0;
          n = n.concat(t.getAllMarginDecorations().map(r => {
            const s = r.options.glyphMargin?.position ?? che.Center;
            return i = Math.max(i, r.range.endLineNumber), {
              range: r.range,
              lane: s,
              persist: r.options.glyphMargin?.persistLane
            };
          })), n = n.concat(this._glyphMarginWidgets.getWidgets().map(r => {
            const s = t.validateRange(r.preference.range);
            return i = Math.max(i, s.endLineNumber), {
              range: s,
              lane: r.preference.lane
            };
          })), n.sort((r, s) => zt.compareRangesUsingStarts(r.range, s.range)), e.reset(i);
          for (const r of n) e.push(r.lane, r.range, r.persist);
          return e;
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
            dispatchTextAreaEvent: t => {
              this._editContext.domNode.domNode.dispatchEvent(t);
            },
            getLastRenderData: () => {
              const t = this._viewCursors.getLastRenderData() || [],
                e = this._editContext.getLastRenderData();
              return new psh(t, e);
            },
            renderNow: () => {
              this.render(!0, !1);
            },
            shouldSuppressMouseDownOnViewZone: t => this._viewZones.shouldSuppressMouseDownOnViewZone(t),
            shouldSuppressMouseDownOnWidget: t => this._contentWidgets.shouldSuppressMouseDownOnWidget(t),
            getPositionFromDOMInfo: (t, e) => (this._flushAccumulatedAndRenderNow(), this._viewLines.getPositionFromDOMInfo(t, e)),
            visibleRangeForPosition: (t, e) => {
              this._flushAccumulatedAndRenderNow();
              const n = new rr(t, e);
              return this._viewLines.visibleRangeForPosition(n) ?? this._viewLinesGpu?.visibleRangeForPosition(n) ?? null;
            },
            getLineWidth: t => {
              if (this._flushAccumulatedAndRenderNow(), this._viewLinesGpu) {
                const e = this._viewLinesGpu.getLineWidth(t);
                if (e !== void 0) return e;
              }
              return this._viewLines.getLineWidth(t);
            }
          };
        }
        _createTextAreaHandlerHelper() {
          return {
            visibleRangeForPosition: t => (this._flushAccumulatedAndRenderNow(), this._viewLines.visibleRangeForPosition(t)),
            linesVisibleRangesForRange: (t, e) => (this._flushAccumulatedAndRenderNow(), this._viewLines.linesVisibleRangesForRange(t, e))
          };
        }
        _applyLayout() {
          const e = this._context.configuration.options.get(151);
          this.domNode.setWidth(e.width), this.domNode.setHeight(e.height), this._overflowGuardContainer.setWidth(e.width), this._overflowGuardContainer.setHeight(e.height), this._linesContent.setWidth(16777216), this._linesContent.setHeight(16777216);
        }
        _getEditorClassName() {
          const t = this._editContext.isFocused() ? " focused" : "";
          return this._context.configuration.options.get(148) + " " + qai(this._context.theme.type) + t;
        }
        handleEvents(t) {
          super.handleEvents(t), this._scheduleRender();
        }
        onConfigurationChanged(t) {
          return this.domNode.setClassName(this._getEditorClassName()), this._updateEditContext(), this._applyLayout(), !1;
        }
        onCursorStateChanged(t) {
          return this._selections = t.selections, !1;
        }
        onDecorationsChanged(t) {
          return t.affectsGlyphMargin && (this._shouldRecomputeGlyphMarginLanes = !0), !1;
        }
        onFocusChanged(t) {
          return this.domNode.setClassName(this._getEditorClassName()), !1;
        }
        onThemeChanged(t) {
          return this._context.theme.update(t.theme), this.domNode.setClassName(this._getEditorClassName()), !1;
        }
        dispose() {
          this._renderAnimationFrame.clear(), this._contentWidgets.overflowingContentWidgetsDomNode.domNode.remove(), this._overlayWidgets.overflowingOverlayWidgetsDomNode.domNode.remove(), this._context.removeEventHandler(this), this._viewGpuContext?.dispose(), this._viewLines.dispose(), this._viewLinesGpu?.dispose();
          for (const t of this._viewParts) t.dispose();
          super.dispose();
        }
        _scheduleRender() {
          if (this._store.isDisposed) throw new Ph();
          if (!this._renderAnimationFrame.value) {
            this._editContext instanceof eci && this._editContext.setEditContextOnDomNode();
            const t = this._createCoordinatedRendering();
            this._renderAnimationFrame.value = Sah.INSTANCE.scheduleCoordinatedRendering({
              window: Qr(this.domNode?.domNode),
              prepareRenderText: () => {
                if (this._store.isDisposed) throw new Ph();
                try {
                  return t.prepareRenderText();
                } finally {
                  this._renderAnimationFrame.clear();
                }
              },
              renderText: () => {
                if (this._store.isDisposed) throw new Ph();
                return t.renderText();
              },
              prepareRender: (e, n) => {
                if (this._store.isDisposed) throw new Ph();
                return t.prepareRender(e, n);
              },
              render: (e, n) => {
                if (this._store.isDisposed) throw new Ph();
                return t.render(e, n);
              }
            });
          }
        }
        _flushAccumulatedAndRenderNow() {
          const t = this._createCoordinatedRendering();
          M1t(() => t.prepareRenderText());
          const e = M1t(() => t.renderText());
          if (e) {
            const [n, i] = e;
            M1t(() => t.prepareRender(n, i)), M1t(() => t.render(n, i));
          }
        }
        _getViewPartsToRender() {
          const t = [];
          let e = 0;
          for (const n of this._viewParts) n.shouldRender() && (t[e++] = n);
          return t;
        }
        _createCoordinatedRendering() {
          return {
            prepareRenderText: () => {
              if (this._shouldRecomputeGlyphMarginLanes) {
                this._shouldRecomputeGlyphMarginLanes = !1;
                const t = this._computeGlyphMarginLanes();
                this._context.configuration.setGlyphMarginDecorationLaneCount(t.requiredLanes);
              }
              T6e.onRenderStart();
            },
            renderText: () => {
              if (!this.domNode?.domNode.isConnected) return null;
              let t = this._getViewPartsToRender();
              if (!this._viewLines.shouldRender() && t.length === 0) return null;
              const e = this._context.viewLayout.getLinesViewportData();
              this._context.viewModel.setViewport(e.startLineNumber, e.endLineNumber, e.centeredLineNumber);
              const n = new Boh(this._selections, e, this._context.viewLayout.getWhitespaceViewportData(), this._context.viewModel);
              return this._contentWidgets.shouldRender() && this._contentWidgets.onBeforeRender(n), this._viewLines.shouldRender() && (this._viewLines.renderText(n), this._viewLines.onDidRender(), t = this._getViewPartsToRender()), this._viewLinesGpu?.shouldRender() && (this._viewLinesGpu.renderText(n), this._viewLinesGpu.onDidRender()), [t, new ssh(this._context.viewLayout, n, this._viewLines, this._viewLinesGpu)];
            },
            prepareRender: (t, e) => {
              for (const n of t) n.prepareRender(e);
            },
            render: (t, e) => {
              for (const n of t) n.render(e), n.onDidRender();
            }
          };
        }
        delegateVerticalScrollbarPointerDown(t) {
          this._scrollbar.delegateVerticalScrollbarPointerDown(t);
        }
        delegateScrollFromMouseWheelEvent(t) {
          this._scrollbar.delegateScrollFromMouseWheelEvent(t);
        }
        restoreState(t) {
          this._context.viewModel.viewLayout.setScrollPosition({
            scrollTop: t.scrollTop,
            scrollLeft: t.scrollLeft
          }, 1), this._context.viewModel.visibleLinesStabilized();
        }
        getOffsetForColumn(t, e) {
          const n = this._context.viewModel.model.validatePosition({
              lineNumber: t,
              column: e
            }),
            i = this._context.viewModel.coordinatesConverter.convertModelPositionToViewPosition(n);
          this._flushAccumulatedAndRenderNow();
          const r = this._viewLines.visibleRangeForPosition(new rr(i.lineNumber, i.column));
          return r ? r.left : -1;
        }
        getTargetAtClientPoint(t, e) {
          const n = this._pointerHandler.getTargetAtClientPoint(t, e);
          return n ? QQo.convertViewToModelMouseTarget(n, this._context.viewModel.coordinatesConverter) : null;
        }
        createOverviewRuler(t) {
          return new Aoh(this._context, t);
        }
        change(t) {
          this._viewZones.changeViewZones(t), this._scheduleRender();
        }
        render(t, e) {
          if (e) {
            this._viewLines.forceShouldRender();
            for (const n of this._viewParts) n.forceShouldRender();
          }
          t ? this._flushAccumulatedAndRenderNow() : this._scheduleRender();
        }
        writeScreenReaderContent(t) {
          this._editContext.writeScreenReaderContent(t);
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
        setAriaOptions(t) {
          this._editContext.setAriaOptions(t);
        }
        addContentWidget(t) {
          this._contentWidgets.addWidget(t.widget), this.layoutContentWidget(t), this._scheduleRender();
        }
        layoutContentWidget(t) {
          this._contentWidgets.setWidgetPosition(t.widget, t.position?.position ?? null, t.position?.secondaryPosition ?? null, t.position?.preference ?? null, t.position?.positionAffinity ?? null), this._scheduleRender();
        }
        removeContentWidget(t) {
          this._contentWidgets.removeWidget(t.widget), this._scheduleRender();
        }
        addOverlayWidget(t) {
          this._overlayWidgets.addWidget(t.widget), this.layoutOverlayWidget(t), this._scheduleRender();
        }
        layoutOverlayWidget(t) {
          this._overlayWidgets.setWidgetPosition(t.widget, t.position) && this._scheduleRender();
        }
        removeOverlayWidget(t) {
          this._overlayWidgets.removeWidget(t.widget), this._scheduleRender();
        }
        addGlyphMarginWidget(t) {
          this._glyphMarginWidgets.addWidget(t.widget), this._shouldRecomputeGlyphMarginLanes = !0, this._scheduleRender();
        }
        layoutGlyphMarginWidget(t) {
          const e = t.position;
          this._glyphMarginWidgets.setWidgetPosition(t.widget, e) && (this._shouldRecomputeGlyphMarginLanes = !0, this._scheduleRender());
        }
        removeGlyphMarginWidget(t) {
          this._glyphMarginWidgets.removeWidget(t.widget), this._shouldRecomputeGlyphMarginLanes = !0, this._scheduleRender();
        }
      }, wRr = Ae([F(8, _n)], wRr), CRr = class {
        constructor() {
          this._coordinatedRenderings = [], this._animationFrameRunners = new Map();
        }
        scheduleCoordinatedRendering(e) {
          return this._coordinatedRenderings.push(e), this._scheduleRender(e.window), {
            dispose: () => {
              const n = this._coordinatedRenderings.indexOf(e);
              if (n !== -1 && (this._coordinatedRenderings.splice(n, 1), this._coordinatedRenderings.length === 0)) {
                for (const [i, r] of this._animationFrameRunners) r.dispose();
                this._animationFrameRunners.clear();
              }
            }
          };
        }
        _scheduleRender(e) {
          if (!this._animationFrameRunners.has(e)) {
            const n = () => {
              this._animationFrameRunners.delete(e), this._onRenderScheduled();
            };
            this._animationFrameRunners.set(e, _7t(e, n, 100));
          }
        }
        _onRenderScheduled() {
          const e = this._coordinatedRenderings.slice(0);
          this._coordinatedRenderings = [];
          for (const i of e) M1t(() => i.prepareRenderText());
          const n = [];
          for (let i = 0, r = e.length; i < r; i++) {
            const s = e[i];
            n[i] = M1t(() => s.renderText());
          }
          for (let i = 0, r = e.length; i < r; i++) {
            const s = e[i],
              o = n[i];
            if (!o) continue;
            const [a, l] = o;
            M1t(() => s.prepareRender(a, l));
          }
          for (let i = 0, r = e.length; i < r; i++) {
            const s = e[i],
              o = n[i];
            if (!o) continue;
            const [a, l] = o;
            M1t(() => s.render(a, l));
          }
        }
      }, CRr.INSTANCE = new CRr(), Sah = CRr, kah = class extends at {
        constructor(t, e) {
          super(), this._onChange = this._register(new Ze()), this.onChange = this._onChange.event, this._hadFocus = void 0, this._hasDomElementFocus = !1, this._domFocusTracker = this._register(U3(t)), this._overflowWidgetsDomNodeHasFocus = !1, this._register(this._domFocusTracker.onDidFocus(() => {
            this._hasDomElementFocus = !0, this._update();
          })), this._register(this._domFocusTracker.onDidBlur(() => {
            this._hasDomElementFocus = !1, this._update();
          })), e && (this._overflowWidgetsDomNode = this._register(U3(e)), this._register(this._overflowWidgetsDomNode.onDidFocus(() => {
            this._overflowWidgetsDomNodeHasFocus = !0, this._update();
          })), this._register(this._overflowWidgetsDomNode.onDidBlur(() => {
            this._overflowWidgetsDomNodeHasFocus = !1, this._update();
          })));
        }
        _update() {
          const t = this._hasDomElementFocus || this._overflowWidgetsDomNodeHasFocus;
          this._hadFocus !== t && (this._hadFocus = t, this._onChange.fire(void 0));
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
function Ym1(t) {
  let e = WZo.get(t);
  return e || (e = t.document.createElement("div"), e.className = "line-breaks-computer-measurement-root", e.style.position = "fixed", e.style.top = "0", e.style.left = "0", e.style.width = "0", e.style.height = "0", e.style.overflow = "visible", e.style.visibility = "hidden", e.style.pointerEvents = "none", e.style.contain = "strict", WZo.set(t, e)), e.isConnected || t.document.body.appendChild(e), e;
}
function Xm1(t, e, n, i, r, s, o, a) {
  function l(P) {
    const M = a[P];
    if (M) {
      const N = Ant.applyInjectedText(e[P], M),
        O = M.map(j => j.options),
        U = M.map(j => j.column - 1);
      return new F_n(U, O, [N.length], [], 0);
    } else return null;
  }
  if (r === -1) {
    const P = [];
    for (let M = 0, N = e.length; M < N; M++) P[M] = l(M);
    return P;
  }
  const c = Math.round(r * n.typicalHalfwidthCharacterWidth),
    d = Math.round(i * (s === 3 ? 2 : s === 2 ? 1 : 0)),
    h = Math.ceil(n.spaceWidth * d),
    p = t.document.createElement("div");
  oB(p, n);
  const f = new nHe(1e4),
    g = [],
    _ = [],
    b = [],
    y = [],
    S = [];
  for (let P = 0; P < e.length; P++) {
    const M = Ant.applyInjectedText(e[P], a[P]);
    let N = 0,
      O = 0,
      U = c;
    if (s !== 0) if (N = vY(M), N === -1) N = 0;else {
      for (let W = 0; W < N; W++) {
        const z = M.charCodeAt(W) === li.Tab ? i - O % i : 1;
        O += z;
      }
      const H = Math.ceil(n.spaceWidth * O);
      H + n.typicalFullwidthCharacterWidth > c ? (N = 0, O = 0) : U = c - H;
    }
    const j = M.substr(N),
      $ = Qm1(j, O, i, U, f, h);
    g[P] = N, _[P] = O, b[P] = j, y[P] = $[0], S[P] = $[1];
  }
  const k = f.build(),
    w = wah?.createHTML(k) ?? k;
  p.innerHTML = w, p.style.position = "absolute", p.style.top = "10000", o === "keepAll" ? (p.style.wordBreak = "keep-all", p.style.overflowWrap = "anywhere") : (p.style.wordBreak = "inherit", p.style.overflowWrap = "break-word"), Ym1(t).appendChild(p);
  const T = t.document.createRange(),
    I = Array.prototype.slice.call(p.children, 0),
    A = [];
  try {
    for (let P = 0; P < e.length; P++) {
      const M = I[P],
        N = Zm1(T, M, b[P], y[P]);
      if (N === null) {
        A[P] = l(P);
        continue;
      }
      const O = g[P],
        U = _[P] + d,
        j = S[P],
        $ = [];
      for (let K = 0, G = N.length; K < G; K++) $[K] = j[N[K]];
      if (O !== 0) for (let K = 0, G = N.length; K < G; K++) N[K] += O;
      let H, W;
      const z = a[P];
      z ? (H = z.map(K => K.options), W = z.map(K => K.column - 1)) : (H = null, W = null), A[P] = new F_n(W, H, N, $, U);
    }
  } finally {
    p.remove();
  }
  return A;
}
function Qm1(t, e, n, i, r, s) {
  if (s !== 0) {
    const h = String(s);
    r.appendString('<div style="text-indent: -'), r.appendString(h), r.appendString("px; padding-left: "), r.appendString(h), r.appendString("px; box-sizing: border-box; width:");
  } else r.appendString('<div style="width:');
  r.appendString(String(i)), r.appendString('px;">');
  const o = t.length;
  let a = e,
    l = 0;
  const c = [],
    u = [];
  let d = 0 < o ? t.charCodeAt(0) : li.Null;
  r.appendString("<span>");
  for (let h = 0; h < o; h++) {
    h !== 0 && h % 16384 === 0 && r.appendString("</span><span>"), c[h] = l, u[h] = a;
    const p = d;
    d = h + 1 < o ? t.charCodeAt(h + 1) : li.Null;
    let f = 1,
      g = 1;
    switch (p) {
      case li.Tab:
        f = n - a % n, g = f;
        for (let _ = 1; _ <= f; _++) _ < f ? r.appendCharCode(160) : r.appendASCIICharCode(li.Space);
        break;
      case li.Space:
        d === li.Space ? r.appendCharCode(160) : r.appendASCIICharCode(li.Space);
        break;
      case li.LessThan:
        r.appendString("&lt;");
        break;
      case li.GreaterThan:
        r.appendString("&gt;");
        break;
      case li.Ampersand:
        r.appendString("&amp;");
        break;
      case li.Null:
        r.appendString("&#00;");
        break;
      case li.UTF8_BOM:
      case li.LINE_SEPARATOR:
      case li.PARAGRAPH_SEPARATOR:
      case li.NEXT_LINE:
        r.appendCharCode(65533);
        break;
      default:
        Z_t(p) && g++, p < 32 ? r.appendCharCode(9216 + p) : r.appendCharCode(p);
    }
    l += f, a += g;
  }
  return r.appendString("</span>"), c[t.length] = l, u[t.length] = a, r.appendString("</div>"), [c, u];
}
function Zm1(t, e, n, i) {
  if (n.length <= 1) return null;
  const r = Array.prototype.slice.call(e.children, 0),
    s = [];
  try {
    $Zo(t, r, i, 0, null, n.length - 1, null, s);
  } catch (o) {
    return console.log(o), null;
  }
  return s.length === 0 ? null : (s.push(n.length), s);
}
function $Zo(t, e, n, i, r, s, o, a) {
  if (i === s || (r = r || HZo(t, e, n[i], n[i + 1]), o = o || HZo(t, e, n[s], n[s + 1]), Math.abs(r[0].top - o[0].top) <= .1)) return;
  if (i + 1 === s) {
    a.push(s);
    return;
  }
  const l = i + (s - i) / 2 | 0,
    c = HZo(t, e, n[l], n[l + 1]);
  $Zo(t, e, n, i, r, l, c, a), $Zo(t, e, n, l, c, s, o, a);
}
function HZo(t, e, n, i) {
  return t.setStart(e[n / 16384 | 0].firstChild, n % 16384), t.setEnd(e[i / 16384 | 0].firstChild, i % 16384), t.getClientRects();
}
var wah,
  WZo,
  Cah,
  Jm1 = L({
    "domLineBreaksComputer.js"() {
      "use strict";

      E(), Nnt(), T0(), Da(), Eo(), dhe(), iHe(), Aih(), Q7t(), wah = Dnt("domLineBreaksComputer", {
        createHTML: t => t
      }), WZo = new WeakMap(), Cah = class Mcy {
        constructor(e) {
          this.targetWindow = e;
        }
        static create(e) {
          return new Mcy(new WeakRef(e));
        }
        createLineBreaksComputer(e, n, i, r, s) {
          const o = [],
            a = [];
          return {
            addRequest: (l, c, u) => {
              o.push(l), a.push(c);
            },
            finalize: () => Xm1(Pd(this.targetWindow.deref()), o, e, n, i, r, s, a)
          };
        }
      };
    }
  }),
  Tah,
  ef1 = L({
    "codeEditorContributions.js"() {
      "use strict";

      E(), qn(), bi(), Ve(), Tah = class extends at {
        constructor() {
          super(), this._editor = null, this._instantiationService = null, this._instances = this._register(new ua()), this._pending = new Map(), this._finishedInstantiation = [], this._finishedInstantiation[0] = !1, this._finishedInstantiation[1] = !1, this._finishedInstantiation[2] = !1, this._finishedInstantiation[3] = !1;
        }
        initialize(t, e, n) {
          this._editor = t, this._instantiationService = n;
          for (const i of e) {
            if (this._pending.has(i.id)) {
              Sr(new Error(`Cannot have two contributions with the same id ${i.id}`));
              continue;
            }
            this._pending.set(i.id, i);
          }
          this._instantiateSome(0), this._register(_4(Qr(this._editor.getDomNode()), () => {
            this._instantiateSome(1);
          })), this._register(_4(Qr(this._editor.getDomNode()), () => {
            this._instantiateSome(2);
          })), this._register(_4(Qr(this._editor.getDomNode()), () => {
            this._instantiateSome(3);
          }, 5e3));
        }
        saveViewState() {
          const t = {};
          for (const [e, n] of this._instances) typeof n.saveViewState == "function" && (t[e] = n.saveViewState());
          return t;
        }
        restoreViewState(t) {
          for (const [e, n] of this._instances) typeof n.restoreViewState == "function" && n.restoreViewState(t[e]);
        }
        get(t) {
          return this._instantiateById(t), this._instances.get(t) || null;
        }
        set(t, e) {
          this._instances.set(t, e);
        }
        onBeforeInteractionEvent() {
          this._instantiateSome(2);
        }
        onAfterModelAttached() {
          return _4(Qr(this._editor?.getDomNode()), () => {
            this._instantiateSome(1);
          }, 50);
        }
        _instantiateSome(t) {
          if (this._finishedInstantiation[t]) return;
          this._finishedInstantiation[t] = !0;
          const e = this._findPendingContributionsByInstantiation(t);
          for (const n of e) this._instantiateById(n.id);
        }
        _findPendingContributionsByInstantiation(t) {
          const e = [];
          for (const [, n] of this._pending) n.instantiation === t && e.push(n);
          return e;
        }
        _instantiateById(t) {
          if (this._store.isDisposed) return;
          const e = this._pending.get(t);
          if (e) {
            if (this._pending.delete(t), !this._instantiationService || !this._editor) throw new Error("Cannot instantiate contributions before being initialized!");
            try {
              const n = this._instantiationService.createInstance(e.ctor, this._editor);
              this._instances.set(e.id, n), typeof n.restoreViewState == "function" && e.instantiation !== 0 && console.warn(`Editor contribution '${e.id}' should be eager instantiated because it uses saveViewState / restoreViewState.`);
            } catch (n) {
              Sr(n);
            }
          }
        }
      };
    }
  }),
  tf1 = L({
    "editor.css"() {}
  });
function d8t(t) {
  return Mah + encodeURIComponent(t.toString()) + Dah;
}
function Eah(t) {
  return Nah + encodeURIComponent(t.toString()) + Lah;
}