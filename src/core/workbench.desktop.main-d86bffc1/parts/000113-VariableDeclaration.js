var Jyn,
  ZYc,
  QYc,
  JBt,
  JYc = W({
    "editorConfiguration.js"() {
      "use strict";

      I(), e_(), br(), Ct(), we(), bu(), qn(), UYc(), Mft(), KYc(), Qyn(), d1(), ACi(), e0e(), Hp(), Jt(), yee(), dki(), Jyn = class extends Ee {
        constructor(e, t, n, i, r, s = !1, o = void 0) {
          super(), this._accessibilityService = r, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._onDidChangeFast = this._register(new be()), this.onDidChangeFast = this._onDidChangeFast.event, this._isDominatedByLongLines = !1, this._viewLineCount = 1, this._lineNumbersDigitCount = 1, this._reservedHeight = 0, this._glyphMarginDecorationLaneCount = 1, this._computeOptionsMemory = new jos(), this.isSimpleWidget = e, this.isChatCodeblock = s, this.cursorCodeBlockType = o, this.contextMenuId = t, this._containerObserver = this._register(new zcs(i, n.dimension)), this._targetWindowId = Ii(i).vscodeWindowId, this._rawOptions = XYc(n), this._validatedOptions = JBt.validateOptions(this._rawOptions), this.options = this._computeOptions(), (this.options.get(13) || this.options.get(156)) && this._containerObserver.startObserving(this.options.get(156)), this._register(Cue.onDidChangeZoomLevel(() => this._recomputeOptions())), this._register(t0e.onDidChangeTabFocus(() => this._recomputeOptions())), this._register(this._containerObserver.onDidChange(() => this._recomputeOptions())), this._register(hve.onDidChange(() => this._recomputeOptions())), this._register(M5.getInstance(Ii(i)).onDidChange(() => this._recomputeOptions())), this._register(this._accessibilityService.onDidChangeScreenReaderOptimized(() => this._recomputeOptions())), this._register(dYe.onDidChangeInputMode(() => this._recomputeOptions()));
        }
        _recomputeOptions() {
          const e = this._computeOptions(),
            t = JBt.checkEquals(this.options, e);
          t !== null && (this.options = e, this._onDidChangeFast.fire(t), this._onDidChange.fire(t));
        }
        _computeOptions() {
          const e = this._readEnvConfiguration(),
            t = Tue.createFromValidatedSettings(this._validatedOptions, e.pixelRatio, this.isSimpleWidget && this.cursorCodeBlockType !== "cppPreviewBox"),
            n = this._readFontInfo(t),
            i = {
              memory: this._computeOptionsMemory,
              outerWidth: e.outerWidth,
              outerHeight: e.outerHeight - this._reservedHeight,
              fontInfo: n,
              extraEditorClassName: e.extraEditorClassName,
              isDominatedByLongLines: this._isDominatedByLongLines,
              viewLineCount: this._viewLineCount,
              lineNumbersDigitCount: this._lineNumbersDigitCount,
              emptySelectionClipboard: e.emptySelectionClipboard,
              pixelRatio: e.pixelRatio,
              tabFocusMode: t0e.getTabFocusMode(),
              inputMode: dYe.getInputMode(),
              accessibilitySupport: e.accessibilitySupport,
              glyphMarginDecorationLaneCount: this._glyphMarginDecorationLaneCount
            };
          return JBt.computeOptions(this._validatedOptions, i);
        }
        _readEnvConfiguration() {
          return {
            extraEditorClassName: jGg(),
            outerWidth: this._containerObserver.getWidth(),
            outerHeight: this._containerObserver.getHeight(),
            emptySelectionClipboard: nYe || w5,
            pixelRatio: M5.getInstance(dee(this._targetWindowId, !0).window).value,
            accessibilitySupport: this._accessibilityService.isScreenReaderOptimized() ? 2 : this._accessibilityService.getAccessibilitySupport()
          };
        }
        _readFontInfo(e) {
          return hve.readFontInfo(dee(this._targetWindowId, !0).window, e);
        }
        getRawOptions() {
          return this._rawOptions;
        }
        updateOptions(e) {
          const t = XYc(e);
          JBt.applyUpdate(this._rawOptions, t) && (this._validatedOptions = JBt.validateOptions(this._rawOptions), this._recomputeOptions());
        }
        observeContainer(e) {
          this._containerObserver.observe(e);
        }
        setIsDominatedByLongLines(e) {
          this._isDominatedByLongLines !== e && (this._isDominatedByLongLines = e, this._recomputeOptions());
        }
        setModelLineCount(e) {
          const t = GGg(e);
          this._lineNumbersDigitCount !== t && (this._lineNumbersDigitCount = t, this._recomputeOptions());
        }
        setViewLineCount(e) {
          this._viewLineCount !== e && (this._viewLineCount = e, this._recomputeOptions());
        }
        setReservedHeight(e) {
          this._reservedHeight !== e && (this._reservedHeight = e, this._recomputeOptions());
        }
        setGlyphMarginDecorationLaneCount(e) {
          this._glyphMarginDecorationLaneCount !== e && (this._glyphMarginDecorationLaneCount = e, this._recomputeOptions());
        }
      }, Jyn = re([C(4, Cm)], Jyn), ZYc = class {
        constructor() {
          this._values = [];
        }
        _read(e) {
          return this._values[e];
        }
        get(e) {
          return this._values[e];
        }
        _write(e, t) {
          this._values[e] = t;
        }
      }, QYc = class {
        constructor() {
          this._values = [];
        }
        _read(e) {
          if (e >= this._values.length) throw new Error("Cannot read uninitialized value");
          return this._values[e];
        }
        get(e) {
          return this._read(e);
        }
        _write(e, t) {
          this._values[e] = t;
        }
      }, JBt = class X4a {
        static validateOptions(t) {
          const n = new ZYc();
          for (const i of MYe) {
            const r = i.name === "_never_" ? void 0 : t[i.name];
            n._write(i.id, i.validate(r));
          }
          return n;
        }
        static computeOptions(t, n) {
          const i = new QYc();
          for (const r of MYe) i._write(r.id, r.compute(n, i, t._read(r.id)));
          return i;
        }
        static _deepEquals(t, n) {
          if (typeof t != "object" || typeof n != "object" || !t || !n) return t === n;
          if (Array.isArray(t) || Array.isArray(n)) return Array.isArray(t) && Array.isArray(n) ? nh(t, n) : !1;
          if (Object.keys(t).length !== Object.keys(n).length) return !1;
          for (const i in t) if (!X4a._deepEquals(t[i], n[i])) return !1;
          return !0;
        }
        static checkEquals(t, n) {
          const i = [];
          let r = !1;
          for (const s of MYe) {
            const o = !X4a._deepEquals(t._read(s.id), n._read(s.id));
            i[s.id] = o, o && (r = !0);
          }
          return r ? new eVc(i) : null;
        }
        static applyUpdate(t, n) {
          let i = !1;
          for (const r of MYe) if (n.hasOwnProperty(r.name)) {
            const s = r.applyUpdate(t[r.name], n[r.name]);
            t[r.name] = s.newValue, i = i || s.didChange;
          }
          return i;
        }
      };
    }
  }),
  e5t,
  eSn = W({
    "markerDecorations.js"() {
      "use strict";

      I(), nt(), e5t = vn("markerDecorationsService");
    }
  }),
  t5t,
  VGg = W({
    "markerDecorations.js"() {
      "use strict";

      I(), eSn(), Cc(), t5t = class {
        constructor(e, t) {}
        dispose() {}
      }, t5t.ID = "editor.contrib.markerDecorations", t5t = re([C(1, e5t)], t5t), vp(t5t.ID, t5t, 0);
    }
  }),
  n0e,
  Zcs = W({
    "performance.js"() {
      "use strict";

      I(), (e => {
        const t = {
            total: 0,
            min: Number.MAX_VALUE,
            max: 0
          },
          n = {
            ...t
          },
          i = {
            ...t
          },
          r = {
            ...t
          };
        let s = 0,
          o;
        (L => {
          L[L.Before = 0] = "Before", L[L.InProgress = 1] = "InProgress", L[L.Finished = 2] = "Finished";
        })(o || (o = {}));
        const a = {
          keydown: 0,
          input: 0,
          render: 0
        };
        function c() {
          w(), (a.keydown !== 0 || a.input !== 0 || a.render !== 0) && x(), performance.mark("inputlatency/start"), performance.mark("keydown/start"), a.keydown = 1, queueMicrotask(l);
        }
        e.onKeyDown = c;
        function l() {
          a.keydown === 1 && (performance.mark("keydown/end"), a.keydown = 2);
        }
        function u() {
          performance.mark("input/start"), a.input = 1, y();
        }
        e.onBeforeInput = u;
        function h() {
          a.input === 0 && u(), queueMicrotask(p);
        }
        e.onInput = h;
        function p() {
          a.input === 1 && (performance.mark("input/end"), a.input = 2);
        }
        function g() {
          w();
        }
        e.onKeyUp = g;
        function f() {
          w();
        }
        e.onSelectionChange = f;
        function v() {
          a.keydown === 2 && a.input === 2 && a.render === 0 && (performance.mark("render/start"), a.render = 1, queueMicrotask(b), y());
        }
        e.onRenderStart = v;
        function b() {
          a.render === 1 && (performance.mark("render/end"), a.render = 2);
        }
        function y() {
          setTimeout(w);
        }
        function w() {
          a.keydown === 2 && a.input === 2 && a.render === 2 && (performance.mark("inputlatency/end"), performance.measure("keydown", "keydown/start", "keydown/end"), performance.measure("input", "input/start", "input/end"), performance.measure("render", "render/start", "render/end"), performance.measure("inputlatency", "inputlatency/start", "inputlatency/end"), E("keydown", t), E("input", n), E("render", i), E("inputlatency", r), s++, x());
        }
        function E(L, O) {
          const F = performance.getEntriesByName(L)[0].duration;
          O.total += F, O.min = Math.min(O.min, F), O.max = Math.max(O.max, F);
        }
        function x() {
          performance.clearMarks("keydown/start"), performance.clearMarks("keydown/end"), performance.clearMarks("input/start"), performance.clearMarks("input/end"), performance.clearMarks("render/start"), performance.clearMarks("render/end"), performance.clearMarks("inputlatency/start"), performance.clearMarks("inputlatency/end"), performance.clearMeasures("keydown"), performance.clearMeasures("input"), performance.clearMeasures("render"), performance.clearMeasures("inputlatency"), a.keydown = 0, a.input = 0, a.render = 0;
        }
        function A() {
          if (s === 0) return;
          const L = {
            keydown: M(t),
            input: M(n),
            render: M(i),
            total: M(r),
            sampleCount: s
          };
          return D(t), D(n), D(i), D(r), s = 0, L;
        }
        e.getAndClearMeasurements = A;
        function M(L) {
          return {
            average: L.total / s,
            max: L.max,
            min: L.min
          };
        }
        function D(L) {
          L.total = 0, L.min = Number.MAX_VALUE, L.max = 0;
        }
      })(n0e || (n0e = {}));
    }
  }),
  Dft,
  n5t = W({
    "globalPointerMoveMonitor.js"() {
      "use strict";

      I(), Jt(), we(), Dft = class {
        constructor() {
          this._hooks = new We(), this._pointerMoveCallback = null, this._onStopCallback = null;
        }
        dispose() {
          this.stopMonitoring(!1), this._hooks.dispose();
        }
        stopMonitoring(e, t) {
          if (!this.isMonitoring()) return;
          this._hooks.clear(), this._pointerMoveCallback = null;
          const n = this._onStopCallback;
          this._onStopCallback = null, e && n && n(t);
        }
        isMonitoring() {
          return !!this._pointerMoveCallback;
        }
        startMonitoring(e, t, n, i, r) {
          this.isMonitoring() && this.stopMonitoring(!1), this._pointerMoveCallback = i, this._onStopCallback = r;
          let s = e;
          try {
            e.setPointerCapture(t), this._hooks.add(en(() => {
              try {
                e.releasePointerCapture(t);
              } catch {}
            }));
          } catch {
            s = Ii(e);
          }
          this._hooks.add(Yt(s, On.POINTER_MOVE, o => {
            if (o.buttons !== n) {
              this.stopMonitoring(!0);
              return;
            }
            o.preventDefault(), this._pointerMoveCallback(o);
          })), this._hooks.add(Yt(s, On.POINTER_UP, o => this.stopMonitoring(!0)));
        }
      };
    }
  });
function Qcs(e) {
  const t = Nk(e);
  return new eXc(t.left, t.top, t.width, t.height);
}
function Jcs(e, t, n) {
  const i = t.width / e.offsetWidth,
    r = t.height / e.offsetHeight,
    s = (n.x - t.x) / i,
    o = (n.y - t.y) / r;
  return new tXc(s, o);
}
function qGg(e) {
  return e.replace(/(^[A-Z])/, ([t]) => t.toLowerCase()).replace(/([A-Z])/g, ([t]) => `-${t.toLowerCase()}`);
}
var tSn,
  els,
  eXc,
  tXc,
  FMe,
  nXc,
  iXc,
  rXc,
  tls,
  nls,
  sXc,
  i5t = W({
    "editorDom.js"() {
      "use strict";

      I(), Jt(), cw(), n5t(), ow(), gn(), we(), oc(), tSn = class {
        constructor(e, t) {
          this.x = e, this.y = t, this._pageCoordinatesBrand = void 0;
        }
        toClientCoordinates(e) {
          return new els(this.x - e.scrollX, this.y - e.scrollY);
        }
      }, els = class {
        constructor(e, t) {
          this.clientX = e, this.clientY = t, this._clientCoordinatesBrand = void 0;
        }
        toPageCoordinates(e) {
          return new tSn(this.clientX + e.scrollX, this.clientY + e.scrollY);
        }
      }, eXc = class {
        constructor(e, t, n, i) {
          this.x = e, this.y = t, this.width = n, this.height = i, this._editorPagePositionBrand = void 0;
        }
      }, tXc = class {
        constructor(e, t) {
          this.x = e, this.y = t, this._positionRelativeToEditorBrand = void 0;
        }
      }, FMe = class extends sb {
        constructor(e, t, n) {
          super(Ii(n), e), this._editorMouseEventBrand = void 0, this.isFromPointerCapture = t, this.pos = new tSn(this.posx, this.posy), this.editorPos = Qcs(n), this.relativePos = Jcs(n, this.editorPos, this.pos);
        }
      }, nXc = class {
        constructor(e) {
          this._editorViewDomNode = e;
        }
        _create(e) {
          return new FMe(e, !1, this._editorViewDomNode);
        }
        onContextMenu(e, t) {
          return Yt(e, On.CONTEXT_MENU, n => {
            t(this._create(n));
          });
        }
        onMouseUp(e, t) {
          return Yt(e, On.MOUSE_UP, n => {
            t(this._create(n));
          });
        }
        onMouseDown(e, t) {
          return Yt(e, On.MOUSE_DOWN, n => {
            t(this._create(n));
          });
        }
        onPointerDown(e, t) {
          return Yt(e, On.POINTER_DOWN, n => {
            t(this._create(n), n.pointerId);
          });
        }
        onMouseLeave(e, t) {
          return Yt(e, On.MOUSE_LEAVE, n => {
            t(this._create(n));
          });
        }
        onMouseMove(e, t) {
          return Yt(e, On.MOUSE_MOVE, n => t(this._create(n)));
        }
      }, iXc = class {
        constructor(e) {
          this._editorViewDomNode = e;
        }
        _create(e) {
          return new FMe(e, !1, this._editorViewDomNode);
        }
        onPointerUp(e, t) {
          return Yt(e, "pointerup", n => {
            t(this._create(n));
          });
        }
        onPointerDown(e, t) {
          return Yt(e, On.POINTER_DOWN, n => {
            t(this._create(n), n.pointerId);
          });
        }
        onPointerLeave(e, t) {
          return Yt(e, On.POINTER_LEAVE, n => {
            t(this._create(n));
          });
        }
        onPointerMove(e, t) {
          return Yt(e, "pointermove", n => t(this._create(n)));
        }
      }, rXc = class extends Ee {
        constructor(e) {
          super(), this._keydownListener = this._register(new on()), this._editorViewDomNode = e, this._globalPointerMoveMonitor = this._register(new Dft());
        }
        startMonitoring(e, t, n, i, r) {
          this._keydownListener.value = Xp(e.ownerDocument, "keydown", s => {
            s.toKeyCodeChord().isModifierKey() || this._globalPointerMoveMonitor.stopMonitoring(!0, s.browserEvent);
          }, !0), this._globalPointerMoveMonitor.startMonitoring(e, t, n, s => {
            i(new FMe(s, !0, this._editorViewDomNode));
          }, s => {
            this._keydownListener.clear(), r(s);
          });
        }
        stopMonitoring() {
          this._globalPointerMoveMonitor.stopMonitoring(!0);
        }
      }, tls = class lYm {
        constructor(t) {
          this._editor = t, this._instanceId = ++lYm._idPool, this._counter = 0, this._rules = new Map(), this._garbageCollectionScheduler = new sc(() => this.garbageCollect(), 1e3);
        }
        createClassNameRef(t) {
          const n = this.getOrCreateRule(t);
          return n.increaseRefCount(), {
            className: n.className,
            dispose: () => {
              n.decreaseRefCount(), this._garbageCollectionScheduler.schedule();
            }
          };
        }
        getOrCreateRule(t) {
          const n = this.computeUniqueKey(t);
          let i = this._rules.get(n);
          if (!i) {
            const r = this._counter++;
            i = new sXc(n, `dyn-rule-${this._instanceId}-${r}`, q_n(this._editor.getContainerDomNode()) ? this._editor.getContainerDomNode() : void 0, t), this._rules.set(n, i);
          }
          return i;
        }
        computeUniqueKey(t) {
          return JSON.stringify(t);
        }
        garbageCollect() {
          for (const t of this._rules.values()) t.hasReferences() || (this._rules.delete(t.key), t.dispose());
        }
      }, tls._idPool = 0, nls = tls, sXc = class {
        constructor(e, t, n, i) {
          this.key = e, this.className = t, this.properties = i, this._referenceCount = 0, this._styleElementDisposables = new We(), this._styleElement = pS(n, void 0, this._styleElementDisposables), this._styleElement.textContent = this.getCssText(this.className, this.properties);
        }
        getCssText(e, t) {
          let n = `.${e} {`;
          for (const i in t) {
            const r = t[i];
            let s;
            typeof r == "object" ? s = Ps(r.id) : s = r;
            const o = qGg(i);
            n += `
	${o}: ${s};`;
          }
          return n += `
}`, n;
        }
        dispose() {
          this._styleElementDisposables.dispose(), this._styleElement = void 0;
        }
        increaseRefCount() {
          this._referenceCount++;
        }
        decreaseRefCount() {
          this._referenceCount--;
        }
        hasReferences() {
          return this._referenceCount > 0;
        }
      };
    }
  }),
  eXe,
  Pft = W({
    "viewEventHandler.js"() {
      "use strict";

      I(), we(), xft(), eXe = class extends Ee {
        constructor() {
          super(), this._shouldRender = !0;
        }
        shouldRender() {
          return this._shouldRender;
        }
        forceShouldRender() {
          this._shouldRender = !0;
        }
        setShouldRender() {
          this._shouldRender = !0;
        }
        onDidRender() {
          this._shouldRender = !1;
        }
        onCompositionStart(e) {
          return !1;
        }
        onCompositionEnd(e) {
          return !1;
        }
        onConfigurationChanged(e) {
          return !1;
        }
        onCursorStateChanged(e) {
          return !1;
        }
        onDecorationsChanged(e) {
          return !1;
        }
        onFlushed(e) {
          return !1;
        }
        onFocusChanged(e) {
          return !1;
        }
        onLanguageConfigurationChanged(e) {
          return !1;
        }
        onLineMappingChanged(e) {
          return !1;
        }
        onLinesChanged(e) {
          return !1;
        }
        onLinesDeleted(e) {
          return !1;
        }
        onLinesInserted(e) {
          return !1;
        }
        onRevealRangeRequest(e) {
          return !1;
        }
        onScrollChanged(e) {
          return !1;
        }
        onThemeChanged(e) {
          return !1;
        }
        onTokensChanged(e) {
          return !1;
        }
        onTokensColorsChanged(e) {
          return !1;
        }
        onZonesChanged(e) {
          return !1;
        }
        handleEvents(e) {
          let t = !1;
          for (let n = 0, i = e.length; n < i; n++) {
            const r = e[n];
            switch (r.type) {
              case NU.ViewCompositionStart:
                this.onCompositionStart(r) && (t = !0);
                break;
              case NU.ViewCompositionEnd:
                this.onCompositionEnd(r) && (t = !0);
                break;
              case NU.ViewConfigurationChanged:
                this.onConfigurationChanged(r) && (t = !0);
                break;
              case NU.ViewCursorStateChanged:
                this.onCursorStateChanged(r) && (t = !0);
                break;
              case NU.ViewDecorationsChanged:
                this.onDecorationsChanged(r) && (t = !0);
                break;
              case NU.ViewFlushed:
                this.onFlushed(r) && (t = !0);
                break;
              case NU.ViewFocusChanged:
                this.onFocusChanged(r) && (t = !0);
                break;
              case NU.ViewLanguageConfigurationChanged:
                this.onLanguageConfigurationChanged(r) && (t = !0);
                break;
              case NU.ViewLineMappingChanged:
                this.onLineMappingChanged(r) && (t = !0);
                break;
              case NU.ViewLinesChanged:
                this.onLinesChanged(r) && (t = !0);
                break;
              case NU.ViewLinesDeleted:
                this.onLinesDeleted(r) && (t = !0);
                break;
              case NU.ViewLinesInserted:
                this.onLinesInserted(r) && (t = !0);
                break;
              case NU.ViewRevealRangeRequest:
                this.onRevealRangeRequest(r) && (t = !0);
                break;
              case NU.ViewScrollChanged:
                this.onScrollChanged(r) && (t = !0);
                break;
              case NU.ViewTokensChanged:
                this.onTokensChanged(r) && (t = !0);
                break;
              case NU.ViewThemeChanged:
                this.onThemeChanged(r) && (t = !0);
                break;
              case NU.ViewTokensColorsChanged:
                this.onTokensColorsChanged(r) && (t = !0);
                break;
              case NU.ViewZonesChanged:
                this.onZonesChanged(r) && (t = !0);
                break;
              default:
                console.info("View received unknown event: "), console.info(r);
            }
          }
          t && (this._shouldRender = !0);
        }
      };
    }
  }),
  YW,
  mve,
  OU = W({
    "viewPart.js"() {
      "use strict";

      I(), Pft(), YW = class extends eXe {
        constructor(e) {
          super(), this._context = e, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), super.dispose();
        }
      }, mve = class {
        static write(e, t) {
          e.setAttribute("data-mprt", String(t));
        }
        static read(e) {
          const t = e.getAttribute("data-mprt");
          return t === null ? 0 : parseInt(t, 10);
        }
        static collect(e, t) {
          const n = [];
          let i = 0;
          for (; e && e !== e.ownerDocument.body && e !== t;) e.nodeType === e.ELEMENT_NODE && (n[i++] = this.read(e)), e = e.parentElement;
          const r = new Uint8Array(i);
          for (let s = 0; s < i; s++) r[s] = n[i - s - 1];
          return r;
        }
      };
    }
  }),
  oXc,
  aXc,
  ils,
  MCi,
  n6e,
  rls,
  DCi,
  r5t = W({
    "renderingContext.js"() {
      "use strict";

      I(), oXc = class {
        constructor(e, t) {
          this._restrictedRenderingContextBrand = void 0, this._viewLayout = e, this.viewportData = t, this.scrollWidth = this._viewLayout.getScrollWidth(), this.scrollHeight = this._viewLayout.getScrollHeight(), this.visibleRange = this.viewportData.visibleRange, this.bigNumbersDelta = this.viewportData.bigNumbersDelta;
          const n = this._viewLayout.getCurrentViewport();
          this.scrollTop = n.top, this.scrollLeft = n.left, this.viewportWidth = n.width, this.viewportHeight = n.height;
        }
        getScrolledTopFromAbsoluteTop(e) {
          return e - this.scrollTop;
        }
        getVerticalOffsetForLineNumber(e, t) {
          return this._viewLayout.getVerticalOffsetForLineNumber(e, t);
        }
        getVerticalOffsetAfterLineNumber(e, t) {
          return this._viewLayout.getVerticalOffsetAfterLineNumber(e, t);
        }
        getDecorationsInViewport() {
          return this.viewportData.getDecorationsInViewport();
        }
      }, aXc = class extends oXc {
        constructor(e, t, n, i) {
          super(e, t), this._renderingContextBrand = void 0, this._viewLines = n, this._viewLinesGpu = i;
        }
        linesVisibleRangesForRange(e, t) {
          const n = this._viewLines.linesVisibleRangesForRange(e, t);
          if (!this._viewLinesGpu) return n ?? null;
          const i = this._viewLinesGpu.linesVisibleRangesForRange(e, t);
          return n ? i ? n.concat(i).sort((r, s) => r.lineNumber - s.lineNumber) : n : i;
        }
        visibleRangeForPosition(e) {
          return this._viewLines.visibleRangeForPosition(e) ?? this._viewLinesGpu?.visibleRangeForPosition(e) ?? null;
        }
      }, ils = class {
        constructor(e, t, n, i) {
          this.outsideRenderedLine = e, this.lineNumber = t, this.ranges = n, this.continuesOnNextLine = i;
        }
        static firstLine(e) {
          if (!e) return null;
          let t = null;
          for (const n of e) (!t || n.lineNumber < t.lineNumber) && (t = n);
          return t;
        }
        static lastLine(e) {
          if (!e) return null;
          let t = null;
          for (const n of e) (!t || n.lineNumber > t.lineNumber) && (t = n);
          return t;
        }
      }, MCi = class uYm {
        constructor(t, n) {
          this._horizontalRangeBrand = void 0, this.left = Math.round(t), this.width = Math.round(n);
        }
        static from(t) {
          const n = new Array(t.length);
          for (let i = 0, r = t.length; i < r; i++) {
            const s = t[i];
            n[i] = new uYm(s.left, s.width);
          }
          return n;
        }
        toString() {
          return `[${this.left},${this.width}]`;
        }
      }, n6e = class {
        constructor(e, t) {
          this._floatHorizontalRangeBrand = void 0, this.left = e, this.width = t;
        }
        toString() {
          return `[${this.left},${this.width}]`;
        }
        static compare(e, t) {
          return e.left - t.left;
        }
      }, rls = class {
        constructor(e, t) {
          this.outsideRenderedLine = e, this.originalLeft = t, this.left = Math.round(this.originalLeft);
        }
      }, DCi = class {
        constructor(e, t) {
          this.outsideRenderedLine = e, this.ranges = t;
        }
      };
    }
  }),
  nSn,
  zGg = W({
    "rangeUtil.js"() {
      "use strict";

      I(), aN(), r5t(), nSn = class {
        static _createRange() {
          return this._handyReadyRange || (this._handyReadyRange = document.createRange()), this._handyReadyRange;
        }
        static _detachRange(e, t) {
          e.selectNodeContents(t);
        }
        static _readClientRects(e, t, n, i, r) {
          const s = this._createRange();
          try {
            return s.setStart(e, t), s.setEnd(n, i), s.getClientRects();
          } catch {
            return null;
          } finally {
            this._detachRange(s, r);
          }
        }
        static _mergeAdjacentRanges(e) {
          if (e.length === 1) return e;
          e.sort(n6e.compare);
          const t = [];
          let n = 0,
            i = e[0];
          for (let r = 1, s = e.length; r < s; r++) {
            const o = e[r];
            i.left + i.width + .9 >= o.left ? i.width = Math.max(i.width, o.left + o.width - i.left) : (t[n++] = i, i = o);
          }
          return t[n++] = i, t;
        }
        static _createHorizontalRangesFromClientRects(e, t, n) {
          if (!e || e.length === 0) return null;
          const i = [];
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r];
            i[r] = new n6e(Math.max(0, (o.left - t) / n), o.width / n);
          }
          return this._mergeAdjacentRanges(i);
        }
        static readHorizontalRanges(e, t, n, i, r, s) {
          const a = e.children.length - 1;
          if (0 > a) return null;
          if (t = Math.min(a, Math.max(0, t)), i = Math.min(a, Math.max(0, i)), t === i && n === r && n === 0 && !e.children[t].firstChild) {
            const h = e.children[t].getClientRects();
            return s.markDidDomLayout(), this._createHorizontalRangesFromClientRects(h, s.clientRectDeltaLeft, s.clientRectScale);
          }
          t !== i && i > 0 && r === 0 && (i--, r = Sy.MAX_SAFE_SMALL_INTEGER);
          let c = e.children[t].firstChild,
            l = e.children[i].firstChild;
          if ((!c || !l) && (!c && n === 0 && t > 0 && (c = e.children[t - 1].firstChild, n = Sy.MAX_SAFE_SMALL_INTEGER), !l && r === 0 && i > 0 && (l = e.children[i - 1].firstChild, r = Sy.MAX_SAFE_SMALL_INTEGER)), !c || !l) return null;
          n = Math.min(c.textContent.length, Math.max(0, n)), r = Math.min(l.textContent.length, Math.max(0, r));
          const u = this._readClientRects(c, n, l, r, s.endNode);
          return s.markDidDomLayout(), this._createHorizontalRangesFromClientRects(u, s.clientRectDeltaLeft, s.clientRectScale);
        }
      };
    }
  }),
  XW,
  sls,
  cXc,
  lXc,
  tXe = W({
    "lineDecorations.js"() {
      "use strict";

      I(), Ls(), aN(), XW = class Yni {
        constructor(t, n, i, r) {
          this.startColumn = t, this.endColumn = n, this.className = i, this.type = r, this._lineDecorationBrand = void 0;
        }
        static _equals(t, n) {
          return t.startColumn === n.startColumn && t.endColumn === n.endColumn && t.className === n.className && t.type === n.type;
        }
        static equalsArr(t, n) {
          const i = t.length,
            r = n.length;
          if (i !== r) return !1;
          for (let s = 0; s < i; s++) if (!Yni._equals(t[s], n[s])) return !1;
          return !0;
        }
        static extractWrapped(t, n, i) {
          if (t.length === 0) return t;
          const r = n + 1,
            s = i + 1,
            o = i - n,
            a = [];
          let c = 0;
          for (const l of t) l.endColumn <= r || l.startColumn >= s || (a[c++] = new Yni(Math.max(1, l.startColumn - r + 1), Math.min(o + 1, l.endColumn - r + 1), l.className, l.type));
          return a;
        }
        static filter(t, n, i, r) {
          if (t.length === 0) return [];
          const s = [];
          let o = 0;
          for (let a = 0, c = t.length; a < c; a++) {
            const l = t[a],
              u = l.range;
            if (u.endLineNumber < n || u.startLineNumber > n || u.isEmpty() && (l.type === 0 || l.type === 3)) continue;
            const h = u.startLineNumber === n ? u.startColumn : i,
              p = u.endLineNumber === n ? u.endColumn : r;
            s[o++] = new Yni(h, p, l.inlineClassName, l.type);
          }
          return s;
        }
        static _typeCompare(t, n) {
          const i = [2, 0, 1, 3];
          return i[t] - i[n];
        }
        static compare(t, n) {
          if (t.startColumn !== n.startColumn) return t.startColumn - n.startColumn;
          if (t.endColumn !== n.endColumn) return t.endColumn - n.endColumn;
          const i = Yni._typeCompare(t.type, n.type);
          return i !== 0 ? i : t.className !== n.className ? t.className < n.className ? -1 : 1 : 0;
        }
      }, sls = class {
        constructor(e, t, n, i) {
          this.startOffset = e, this.endOffset = t, this.className = n, this.metadata = i;
        }
      }, cXc = class Z4a {
        constructor() {
          this.stopOffsets = [], this.classNames = [], this.metadata = [], this.count = 0;
        }
        static _metadata(t) {
          let n = 0;
          for (let i = 0, r = t.length; i < r; i++) n |= t[i];
          return n;
        }
        consumeLowerThan(t, n, i) {
          for (; this.count > 0 && this.stopOffsets[0] < t;) {
            let r = 0;
            for (; r + 1 < this.count && this.stopOffsets[r] === this.stopOffsets[r + 1];) r++;
            i.push(new sls(n, this.stopOffsets[r], this.classNames.join(" "), Z4a._metadata(this.metadata))), n = this.stopOffsets[r] + 1, this.stopOffsets.splice(0, r + 1), this.classNames.splice(0, r + 1), this.metadata.splice(0, r + 1), this.count -= r + 1;
          }
          return this.count > 0 && n < t && (i.push(new sls(n, t - 1, this.classNames.join(" "), Z4a._metadata(this.metadata))), n = t), n;
        }
        insert(t, n, i) {
          if (this.count === 0 || this.stopOffsets[this.count - 1] <= t) this.stopOffsets.push(t), this.classNames.push(n), this.metadata.push(i);else for (let r = 0; r < this.count; r++) if (this.stopOffsets[r] >= t) {
            this.stopOffsets.splice(r, 0, t), this.classNames.splice(r, 0, n), this.metadata.splice(r, 0, i);
            break;
          }
          this.count++;
        }
      }, lXc = class {
        static normalize(e, t) {
          if (t.length === 0) return [];
          const n = [],
            i = new cXc();
          let r = 0;
          for (let s = 0, o = t.length; s < o; s++) {
            const a = t[s];
            let c = a.startColumn,
              l = a.endColumn;
            const u = a.className,
              h = a.type === 1 ? 2 : a.type === 2 ? 4 : 0;
            if (c > 1) {
              const f = e.charCodeAt(c - 2);
              jO(f) && c--;
            }
            if (l > 1) {
              const f = e.charCodeAt(l - 2);
              jO(f) && l--;
            }
            const p = c - 1,
              g = l - 2;
            r = i.consumeLowerThan(p, r, n), i.count === 0 && (r = p), i.insert(g, u, h);
          }
          return i.consumeLowerThan(Sy.MAX_SAFE_SMALL_INTEGER, r, n), n;
        }
      };
    }
  }),
  W3,
  KGg = W({
    "linePart.js"() {
      "use strict";

      I(), W3 = class {
        constructor(e, t, n, i) {
          this.endIndex = e, this.type = t, this.metadata = n, this.containsRTL = i, this._linePartBrand = void 0;
        }
        isWhitespace() {
          return !!(this.metadata & 1);
        }
        isPseudoAfter() {
          return !!(this.metadata & 4);
        }
      };
    }
  });
function Lft(e, t) {
  if (e.lineContent.length === 0) {
    if (e.lineDecorations.length > 0) {
      t.appendString("<span>");
      let n = 0,
        i = 0,
        r = 0;
      for (const o of e.lineDecorations) (o.type === 1 || o.type === 2) && (t.appendString('<span class="'), t.appendString(o.className), t.appendString('"></span>'), o.type === 1 && (r |= 1, n++), o.type === 2 && (r |= 2, i++));
      t.appendString("</span>");
      const s = new PCi(1, n + i);
      return s.setColumnInfo(1, n, 0, 0), new LCi(s, !1, r);
    }
    return t.appendString("<span><span></span></span>"), new LCi(new PCi(0, 0), !1, 0);
  }
  return njg(XGg(e), t);
}
function YGg(e) {
  const t = new Jfe(1e4),
    n = Lft(e, t);
  return new dXc(n.characterMapping, t.build(), n.containsRTL, n.containsForeignElements);
}