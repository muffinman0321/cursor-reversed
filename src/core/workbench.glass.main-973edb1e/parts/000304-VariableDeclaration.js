var VAr,
  Xrh,
  Qrh,
  $_n,
  Qh1 = L({
    "editorConfiguration.js"() {
      "use strict";

      E(), R_(), ho(), qt(), Ve(), sp(), Ri(), GAr(), bQo(), Vrh(), t8t(), u2(), gQo(), zAr(), Cy(), qn(), Fli(), GIr(), VAr = class extends at {
        constructor(t, e, n, i, r, s = !1, o = void 0) {
          super(), this._accessibilityService = r, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._onDidChangeFast = this._register(new Ze()), this.onDidChangeFast = this._onDidChangeFast.event, this._isDominatedByLongLines = !1, this._viewLineCount = 1, this._lineNumbersDigitCount = 1, this._reservedHeight = 0, this._glyphMarginDecorationLaneCount = 1, this._computeOptionsMemory = new SYo(), this.isSimpleWidget = t, this.isChatCodeblock = s, this.cursorCodeBlockType = o, this.contextMenuId = e, this._containerObserver = this._register(new WAr(i, n.dimension)), this._targetWindowId = Qr(i).vscodeWindowId, this._rawOptions = Yrh(n), this._validatedOptions = $_n.validateOptions(this._rawOptions), this.options = this._computeOptions(), (this.options.get(13) || this.options.get(156)) && this._containerObserver.startObserving(this.options.get(156)), this._register(w1t.onDidChangeZoomLevel(() => this._recomputeOptions())), this._register(oRe.onDidChangeTabFocus(() => this._recomputeOptions())), this._register(this._containerObserver.onDidChange(() => this._recomputeOptions())), this._register(C1t.onDidChange(() => this._recomputeOptions())), this._register(Rnt.getInstance(Qr(i)).onDidChange(() => this._recomputeOptions())), this._register(this._accessibilityService.onDidChangeScreenReaderOptimized(() => this._recomputeOptions())), this._register(Uyt.onDidChangeInputMode(() => this._recomputeOptions()));
        }
        _recomputeOptions() {
          const t = this._computeOptions(),
            e = $_n.checkEquals(this.options, t);
          e !== null && (this.options = t, this._onDidChangeFast.fire(e), this._onDidChange.fire(e));
        }
        _computeOptions() {
          const t = this._readEnvConfiguration(),
            e = Bli.createFromValidatedSettings(this._validatedOptions, t.pixelRatio, this.isSimpleWidget && this.cursorCodeBlockType !== "cppPreviewBox"),
            n = this._readFontInfo(e),
            i = {
              memory: this._computeOptionsMemory,
              outerWidth: t.outerWidth,
              outerHeight: t.outerHeight - this._reservedHeight,
              fontInfo: n,
              extraEditorClassName: t.extraEditorClassName,
              isDominatedByLongLines: this._isDominatedByLongLines,
              viewLineCount: this._viewLineCount,
              lineNumbersDigitCount: this._lineNumbersDigitCount,
              emptySelectionClipboard: t.emptySelectionClipboard,
              pixelRatio: t.pixelRatio,
              tabFocusMode: oRe.getTabFocusMode(),
              inputMode: Uyt.getInputMode(),
              accessibilitySupport: t.accessibilitySupport,
              glyphMarginDecorationLaneCount: this._glyphMarginDecorationLaneCount
            };
          return $_n.computeOptions(this._validatedOptions, i);
        }
        _readEnvConfiguration() {
          return {
            extraEditorClassName: Xh1(),
            outerWidth: this._containerObserver.getWidth(),
            outerHeight: this._containerObserver.getHeight(),
            emptySelectionClipboard: Cyt || I8,
            pixelRatio: Rnt.getInstance(the(this._targetWindowId, !0).window).value,
            accessibilitySupport: this._accessibilityService.isScreenReaderOptimized() ? 2 : this._accessibilityService.getAccessibilitySupport()
          };
        }
        _readFontInfo(t) {
          return C1t.readFontInfo(the(this._targetWindowId, !0).window, t);
        }
        getRawOptions() {
          return this._rawOptions;
        }
        updateOptions(t) {
          const e = Yrh(t);
          $_n.applyUpdate(this._rawOptions, e) && (this._validatedOptions = $_n.validateOptions(this._rawOptions), this._recomputeOptions());
        }
        observeContainer(t) {
          this._containerObserver.observe(t);
        }
        setIsDominatedByLongLines(t) {
          this._isDominatedByLongLines !== t && (this._isDominatedByLongLines = t, this._recomputeOptions());
        }
        setModelLineCount(t) {
          const e = Yh1(t);
          this._lineNumbersDigitCount !== e && (this._lineNumbersDigitCount = e, this._recomputeOptions());
        }
        setViewLineCount(t) {
          this._viewLineCount !== t && (this._viewLineCount = t, this._recomputeOptions());
        }
        setReservedHeight(t) {
          this._reservedHeight !== t && (this._reservedHeight = t, this._recomputeOptions());
        }
        setGlyphMarginDecorationLaneCount(t) {
          this._glyphMarginDecorationLaneCount !== t && (this._glyphMarginDecorationLaneCount = t, this._recomputeOptions());
        }
      }, VAr = Ae([F(4, Q1)], VAr), Xrh = class {
        constructor() {
          this._values = [];
        }
        _read(t) {
          return this._values[t];
        }
        get(t) {
          return this._values[t];
        }
        _write(t, e) {
          this._values[t] = e;
        }
      }, Qrh = class {
        constructor() {
          this._values = [];
        }
        _read(t) {
          if (t >= this._values.length) throw new Error("Cannot read uninitialized value");
          return this._values[t];
        }
        get(t) {
          return this._read(t);
        }
        _write(t, e) {
          this._values[t] = e;
        }
      }, $_n = class Bgu {
        static validateOptions(e) {
          const n = new Xrh();
          for (const i of t1t) {
            const r = i.name === "_never_" ? void 0 : e[i.name];
            n._write(i.id, i.validate(r));
          }
          return n;
        }
        static computeOptions(e, n) {
          const i = new Qrh();
          for (const r of t1t) i._write(r.id, r.compute(n, i, e._read(r.id)));
          return i;
        }
        static _deepEquals(e, n) {
          if (typeof e != "object" || typeof n != "object" || !e || !n) return e === n;
          if (Array.isArray(e) || Array.isArray(n)) return Array.isArray(e) && Array.isArray(n) ? dm(e, n) : !1;
          if (Object.keys(e).length !== Object.keys(n).length) return !1;
          for (const i in e) if (!Bgu._deepEquals(e[i], n[i])) return !1;
          return !0;
        }
        static checkEquals(e, n) {
          const i = [];
          let r = !1;
          for (const s of t1t) {
            const o = !Bgu._deepEquals(e._read(s.id), n._read(s.id));
            i[s.id] = o, o && (r = !0);
          }
          return r ? new peh(i) : null;
        }
        static applyUpdate(e, n) {
          let i = !1;
          for (const r of t1t) if (n.hasOwnProperty(r.name)) {
            const s = r.applyUpdate(e[r.name], n[r.name]);
            e[r.name] = s.newValue, i = i || s.didChange;
          }
          return i;
        }
      };
    }
  }),
  H_n,
  jli = L({
    "markerDecorations.js"() {
      "use strict";

      E(), kt(), H_n = Qn("markerDecorationsService");
    }
  }),
  W_n,
  Zh1 = L({
    "markerDecorations.js"() {
      "use strict";

      E(), jli(), Fd(), W_n = class {
        constructor(t, e) {}
        dispose() {}
      }, W_n.ID = "editor.contrib.markerDecorations", W_n = Ae([F(1, H_n)], W_n), nv(W_n.ID, W_n, 0);
    }
  }),
  T6e,
  SQo = L({
    "performance.js"() {
      "use strict";

      E(), (t => {
        const e = {
            total: 0,
            min: Number.MAX_VALUE,
            max: 0
          },
          n = {
            ...e
          },
          i = {
            ...e
          },
          r = {
            ...e
          };
        let s = 0,
          o;
        (A => {
          A[A.Before = 0] = "Before", A[A.InProgress = 1] = "InProgress", A[A.Finished = 2] = "Finished";
        })(o || (o = {}));
        const a = {
          keydown: 0,
          input: 0,
          render: 0
        };
        function l() {
          y(), (a.keydown !== 0 || a.input !== 0 || a.render !== 0) && k(), performance.mark("inputlatency/start"), performance.mark("keydown/start"), a.keydown = 1, queueMicrotask(c);
        }
        t.onKeyDown = l;
        function c() {
          a.keydown === 1 && (performance.mark("keydown/end"), a.keydown = 2);
        }
        function u() {
          performance.mark("input/start"), a.input = 1, b();
        }
        t.onBeforeInput = u;
        function d() {
          a.input === 0 && u(), queueMicrotask(h);
        }
        t.onInput = d;
        function h() {
          a.input === 1 && (performance.mark("input/end"), a.input = 2);
        }
        function p() {
          y();
        }
        t.onKeyUp = p;
        function f() {
          y();
        }
        t.onSelectionChange = f;
        function g() {
          a.keydown === 2 && a.input === 2 && a.render === 0 && (performance.mark("render/start"), a.render = 1, queueMicrotask(_), b());
        }
        t.onRenderStart = g;
        function _() {
          a.render === 1 && (performance.mark("render/end"), a.render = 2);
        }
        function b() {
          setTimeout(y);
        }
        function y() {
          a.keydown === 2 && a.input === 2 && a.render === 2 && (performance.mark("inputlatency/end"), performance.measure("keydown", "keydown/start", "keydown/end"), performance.measure("input", "input/start", "input/end"), performance.measure("render", "render/start", "render/end"), performance.measure("inputlatency", "inputlatency/start", "inputlatency/end"), S("keydown", e), S("input", n), S("render", i), S("inputlatency", r), s++, k());
        }
        function S(A, P) {
          const M = performance.getEntriesByName(A)[0].duration;
          P.total += M, P.min = Math.min(P.min, M), P.max = Math.max(P.max, M);
        }
        function k() {
          performance.clearMarks("keydown/start"), performance.clearMarks("keydown/end"), performance.clearMarks("input/start"), performance.clearMarks("input/end"), performance.clearMarks("render/start"), performance.clearMarks("render/end"), performance.clearMarks("inputlatency/start"), performance.clearMarks("inputlatency/end"), performance.clearMeasures("keydown"), performance.clearMeasures("input"), performance.clearMeasures("render"), performance.clearMeasures("inputlatency"), a.keydown = 0, a.input = 0, a.render = 0;
        }
        function w() {
          if (s === 0) return;
          const A = {
            keydown: T(e),
            input: T(n),
            render: T(i),
            total: T(r),
            sampleCount: s
          };
          return I(e), I(n), I(i), I(r), s = 0, A;
        }
        t.getAndClearMeasurements = w;
        function T(A) {
          return {
            average: A.total / s,
            max: A.max,
            min: A.min
          };
        }
        function I(A) {
          A.total = 0, A.min = Number.MAX_VALUE, A.max = 0;
        }
      })(T6e || (T6e = {}));
    }
  }),
  n8t,
  G_n = L({
    "globalPointerMoveMonitor.js"() {
      "use strict";

      E(), qn(), Ve(), n8t = class {
        constructor() {
          this._hooks = new Pt(), this._pointerMoveCallback = null, this._onStopCallback = null;
        }
        dispose() {
          this.stopMonitoring(!1), this._hooks.dispose();
        }
        stopMonitoring(t, e) {
          if (!this.isMonitoring()) return;
          this._hooks.clear(), this._pointerMoveCallback = null;
          const n = this._onStopCallback;
          this._onStopCallback = null, t && n && n(e);
        }
        isMonitoring() {
          return !!this._pointerMoveCallback;
        }
        startMonitoring(t, e, n, i, r) {
          this.isMonitoring() && this.stopMonitoring(!1), this._pointerMoveCallback = i, this._onStopCallback = r;
          let s = t;
          try {
            t.setPointerCapture(e), this._hooks.add(On(() => {
              try {
                t.releasePointerCapture(e);
              } catch {}
            }));
          } catch {
            s = Qr(t);
          }
          this._hooks.add(si(s, Mr.POINTER_MOVE, o => {
            if (o.buttons !== n) {
              this.stopMonitoring(!0);
              return;
            }
            o.preventDefault(), this._pointerMoveCallback(o);
          })), this._hooks.add(si(s, Mr.POINTER_UP, o => this.stopMonitoring(!0)));
        }
      };
    }
  });
function kQo(t) {
  const e = Ox(t);
  return new Zrh(e.left, e.top, e.width, e.height);
}
function wQo(t, e, n) {
  const i = e.width / t.offsetWidth,
    r = e.height / t.offsetHeight,
    s = (n.x - e.x) / i,
    o = (n.y - e.y) / r;
  return new Jrh(s, o);
}
function Jh1(t) {
  return t.replace(/(^[A-Z])/, ([e]) => e.toLowerCase()).replace(/([A-Z])/g, ([e]) => `-${e.toLowerCase()}`);
}
var $li,
  CQo,
  Zrh,
  Jrh,
  _He,
  esh,
  tsh,
  nsh,
  TQo,
  EQo,
  ish,
  q_n = L({
    "editorDom.js"() {
      "use strict";

      E(), qn(), B3(), G_n(), l2(), Xn(), Ve(), Ip(), $li = class {
        constructor(t, e) {
          this.x = t, this.y = e, this._pageCoordinatesBrand = void 0;
        }
        toClientCoordinates(t) {
          return new CQo(this.x - t.scrollX, this.y - t.scrollY);
        }
      }, CQo = class {
        constructor(t, e) {
          this.clientX = t, this.clientY = e, this._clientCoordinatesBrand = void 0;
        }
        toPageCoordinates(t) {
          return new $li(this.clientX + t.scrollX, this.clientY + t.scrollY);
        }
      }, Zrh = class {
        constructor(t, e, n, i) {
          this.x = t, this.y = e, this.width = n, this.height = i, this._editorPagePositionBrand = void 0;
        }
      }, Jrh = class {
        constructor(t, e) {
          this.x = t, this.y = e, this._positionRelativeToEditorBrand = void 0;
        }
      }, _He = class extends rT {
        constructor(t, e, n) {
          super(Qr(n), t), this._editorMouseEventBrand = void 0, this.isFromPointerCapture = e, this.pos = new $li(this.posx, this.posy), this.editorPos = kQo(n), this.relativePos = wQo(n, this.editorPos, this.pos);
        }
      }, esh = class {
        constructor(t) {
          this._editorViewDomNode = t;
        }
        _create(t) {
          return new _He(t, !1, this._editorViewDomNode);
        }
        onContextMenu(t, e) {
          return si(t, Mr.CONTEXT_MENU, n => {
            e(this._create(n));
          });
        }
        onMouseUp(t, e) {
          return si(t, Mr.MOUSE_UP, n => {
            e(this._create(n));
          });
        }
        onMouseDown(t, e) {
          return si(t, Mr.MOUSE_DOWN, n => {
            e(this._create(n));
          });
        }
        onPointerDown(t, e) {
          return si(t, Mr.POINTER_DOWN, n => {
            e(this._create(n), n.pointerId);
          });
        }
        onMouseLeave(t, e) {
          return si(t, Mr.MOUSE_LEAVE, n => {
            e(this._create(n));
          });
        }
        onMouseMove(t, e) {
          return si(t, Mr.MOUSE_MOVE, n => e(this._create(n)));
        }
      }, tsh = class {
        constructor(t) {
          this._editorViewDomNode = t;
        }
        _create(t) {
          return new _He(t, !1, this._editorViewDomNode);
        }
        onPointerUp(t, e) {
          return si(t, "pointerup", n => {
            e(this._create(n));
          });
        }
        onPointerDown(t, e) {
          return si(t, Mr.POINTER_DOWN, n => {
            e(this._create(n), n.pointerId);
          });
        }
        onPointerLeave(t, e) {
          return si(t, Mr.POINTER_LEAVE, n => {
            e(this._create(n));
          });
        }
        onPointerMove(t, e) {
          return si(t, "pointermove", n => e(this._create(n)));
        }
      }, nsh = class extends at {
        constructor(t) {
          super(), this._keydownListener = this._register(new ei()), this._editorViewDomNode = t, this._globalPointerMoveMonitor = this._register(new n8t());
        }
        startMonitoring(t, e, n, i, r) {
          this._keydownListener.value = X0(t.ownerDocument, "keydown", s => {
            s.toKeyCodeChord().isModifierKey() || this._globalPointerMoveMonitor.stopMonitoring(!0, s.browserEvent);
          }, !0), this._globalPointerMoveMonitor.startMonitoring(t, e, n, s => {
            i(new _He(s, !0, this._editorViewDomNode));
          }, s => {
            this._keydownListener.clear(), r(s);
          });
        }
        stopMonitoring() {
          this._globalPointerMoveMonitor.stopMonitoring(!0);
        }
      }, TQo = class Ccy {
        constructor(e) {
          this._editor = e, this._instanceId = ++Ccy._idPool, this._counter = 0, this._rules = new Map(), this._garbageCollectionScheduler = new Wu(() => this.garbageCollect(), 1e3);
        }
        createClassNameRef(e) {
          const n = this.getOrCreateRule(e);
          return n.increaseRefCount(), {
            className: n.className,
            dispose: () => {
              n.decreaseRefCount(), this._garbageCollectionScheduler.schedule();
            }
          };
        }
        getOrCreateRule(e) {
          const n = this.computeUniqueKey(e);
          let i = this._rules.get(n);
          if (!i) {
            const r = this._counter++;
            i = new ish(n, `dyn-rule-${this._instanceId}-${r}`, Zoi(this._editor.getContainerDomNode()) ? this._editor.getContainerDomNode() : void 0, e), this._rules.set(n, i);
          }
          return i;
        }
        computeUniqueKey(e) {
          return JSON.stringify(e);
        }
        garbageCollect() {
          for (const e of this._rules.values()) e.hasReferences() || (this._rules.delete(e.key), e.dispose());
        }
      }, TQo._idPool = 0, EQo = TQo, ish = class {
        constructor(t, e, n, i) {
          this.key = t, this.className = e, this.properties = i, this._referenceCount = 0, this._styleElementDisposables = new Pt(), this._styleElement = mP(n, void 0, this._styleElementDisposables), this._styleElement.textContent = this.getCssText(this.className, this.properties);
        }
        getCssText(t, e) {
          let n = `.${t} {`;
          for (const i in e) {
            const r = e[i];
            let s;
            typeof r == "object" ? s = tl(r.id) : s = r;
            const o = Jh1(i);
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
  T1t,
  i8t = L({
    "viewEventHandler.js"() {
      "use strict";

      E(), Ve(), J7t(), T1t = class extends at {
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
        onCompositionStart(t) {
          return !1;
        }
        onCompositionEnd(t) {
          return !1;
        }
        onConfigurationChanged(t) {
          return !1;
        }
        onCursorStateChanged(t) {
          return !1;
        }
        onDecorationsChanged(t) {
          return !1;
        }
        onFlushed(t) {
          return !1;
        }
        onFocusChanged(t) {
          return !1;
        }
        onLanguageConfigurationChanged(t) {
          return !1;
        }
        onLineMappingChanged(t) {
          return !1;
        }
        onLinesChanged(t) {
          return !1;
        }
        onLinesDeleted(t) {
          return !1;
        }
        onLinesInserted(t) {
          return !1;
        }
        onRevealRangeRequest(t) {
          return !1;
        }
        onScrollChanged(t) {
          return !1;
        }
        onThemeChanged(t) {
          return !1;
        }
        onTokensChanged(t) {
          return !1;
        }
        onTokensColorsChanged(t) {
          return !1;
        }
        onZonesChanged(t) {
          return !1;
        }
        handleEvents(t) {
          let e = !1;
          for (let n = 0, i = t.length; n < i; n++) {
            const r = t[n];
            switch (r.type) {
              case Tz.ViewCompositionStart:
                this.onCompositionStart(r) && (e = !0);
                break;
              case Tz.ViewCompositionEnd:
                this.onCompositionEnd(r) && (e = !0);
                break;
              case Tz.ViewConfigurationChanged:
                this.onConfigurationChanged(r) && (e = !0);
                break;
              case Tz.ViewCursorStateChanged:
                this.onCursorStateChanged(r) && (e = !0);
                break;
              case Tz.ViewDecorationsChanged:
                this.onDecorationsChanged(r) && (e = !0);
                break;
              case Tz.ViewFlushed:
                this.onFlushed(r) && (e = !0);
                break;
              case Tz.ViewFocusChanged:
                this.onFocusChanged(r) && (e = !0);
                break;
              case Tz.ViewLanguageConfigurationChanged:
                this.onLanguageConfigurationChanged(r) && (e = !0);
                break;
              case Tz.ViewLineMappingChanged:
                this.onLineMappingChanged(r) && (e = !0);
                break;
              case Tz.ViewLinesChanged:
                this.onLinesChanged(r) && (e = !0);
                break;
              case Tz.ViewLinesDeleted:
                this.onLinesDeleted(r) && (e = !0);
                break;
              case Tz.ViewLinesInserted:
                this.onLinesInserted(r) && (e = !0);
                break;
              case Tz.ViewRevealRangeRequest:
                this.onRevealRangeRequest(r) && (e = !0);
                break;
              case Tz.ViewScrollChanged:
                this.onScrollChanged(r) && (e = !0);
                break;
              case Tz.ViewTokensChanged:
                this.onTokensChanged(r) && (e = !0);
                break;
              case Tz.ViewThemeChanged:
                this.onThemeChanged(r) && (e = !0);
                break;
              case Tz.ViewTokensColorsChanged:
                this.onTokensColorsChanged(r) && (e = !0);
                break;
              case Tz.ViewZonesChanged:
                this.onZonesChanged(r) && (e = !0);
                break;
              default:
                console.info("View received unknown event: "), console.info(r);
            }
          }
          e && (this._shouldRender = !0);
        }
      };
    }
  }),
  SZ,
  aRe,
  Ez = L({
    "viewPart.js"() {
      "use strict";

      E(), i8t(), SZ = class extends T1t {
        constructor(t) {
          super(), this._context = t, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), super.dispose();
        }
      }, aRe = class {
        static write(t, e) {
          t.setAttribute("data-mprt", String(e));
        }
        static read(t) {
          const e = t.getAttribute("data-mprt");
          return e === null ? 0 : parseInt(e, 10);
        }
        static collect(t, e) {
          const n = [];
          let i = 0;
          for (; t && t !== t.ownerDocument.body && t !== e;) t.nodeType === t.ELEMENT_NODE && (n[i++] = this.read(t)), t = t.parentElement;
          const r = new Uint8Array(i);
          for (let s = 0; s < i; s++) r[s] = n[i - s - 1];
          return r;
        }
      };
    }
  }),
  rsh,
  ssh,
  IQo,
  KAr,
  Pnt,
  xQo,
  YAr,
  z_n = L({
    "renderingContext.js"() {
      "use strict";

      E(), rsh = class {
        constructor(t, e) {
          this._restrictedRenderingContextBrand = void 0, this._viewLayout = t, this.viewportData = e, this.scrollWidth = this._viewLayout.getScrollWidth(), this.scrollHeight = this._viewLayout.getScrollHeight(), this.visibleRange = this.viewportData.visibleRange, this.bigNumbersDelta = this.viewportData.bigNumbersDelta;
          const n = this._viewLayout.getCurrentViewport();
          this.scrollTop = n.top, this.scrollLeft = n.left, this.viewportWidth = n.width, this.viewportHeight = n.height;
        }
        getScrolledTopFromAbsoluteTop(t) {
          return t - this.scrollTop;
        }
        getVerticalOffsetForLineNumber(t, e) {
          return this._viewLayout.getVerticalOffsetForLineNumber(t, e);
        }
        getVerticalOffsetAfterLineNumber(t, e) {
          return this._viewLayout.getVerticalOffsetAfterLineNumber(t, e);
        }
        getDecorationsInViewport() {
          return this.viewportData.getDecorationsInViewport();
        }
      }, ssh = class extends rsh {
        constructor(t, e, n, i) {
          super(t, e), this._renderingContextBrand = void 0, this._viewLines = n, this._viewLinesGpu = i;
        }
        linesVisibleRangesForRange(t, e) {
          const n = this._viewLines.linesVisibleRangesForRange(t, e);
          if (!this._viewLinesGpu) return n ?? null;
          const i = this._viewLinesGpu.linesVisibleRangesForRange(t, e);
          return n ? i ? n.concat(i).sort((r, s) => r.lineNumber - s.lineNumber) : n : i;
        }
        visibleRangeForPosition(t) {
          return this._viewLines.visibleRangeForPosition(t) ?? this._viewLinesGpu?.visibleRangeForPosition(t) ?? null;
        }
      }, IQo = class {
        constructor(t, e, n, i) {
          this.outsideRenderedLine = t, this.lineNumber = e, this.ranges = n, this.continuesOnNextLine = i;
        }
        static firstLine(t) {
          if (!t) return null;
          let e = null;
          for (const n of t) (!e || n.lineNumber < e.lineNumber) && (e = n);
          return e;
        }
        static lastLine(t) {
          if (!t) return null;
          let e = null;
          for (const n of t) (!e || n.lineNumber > e.lineNumber) && (e = n);
          return e;
        }
      }, KAr = class Tcy {
        constructor(e, n) {
          this._horizontalRangeBrand = void 0, this.left = Math.round(e), this.width = Math.round(n);
        }
        static from(e) {
          const n = new Array(e.length);
          for (let i = 0, r = e.length; i < r; i++) {
            const s = e[i];
            n[i] = new Tcy(s.left, s.width);
          }
          return n;
        }
        toString() {
          return `[${this.left},${this.width}]`;
        }
      }, Pnt = class {
        constructor(t, e) {
          this._floatHorizontalRangeBrand = void 0, this.left = t, this.width = e;
        }
        toString() {
          return `[${this.left},${this.width}]`;
        }
        static compare(t, e) {
          return t.left - e.left;
        }
      }, xQo = class {
        constructor(t, e) {
          this.outsideRenderedLine = t, this.originalLeft = e, this.left = Math.round(this.originalLeft);
        }
      }, YAr = class {
        constructor(t, e) {
          this.outsideRenderedLine = t, this.ranges = e;
        }
      };
    }
  }),
  Hli,
  ep1 = L({
    "rangeUtil.js"() {
      "use strict";

      E(), Sz(), z_n(), Hli = class {
        static _createRange() {
          return this._handyReadyRange || (this._handyReadyRange = document.createRange()), this._handyReadyRange;
        }
        static _detachRange(t, e) {
          t.selectNodeContents(e);
        }
        static _readClientRects(t, e, n, i, r) {
          const s = this._createRange();
          try {
            return s.setStart(t, e), s.setEnd(n, i), s.getClientRects();
          } catch {
            return null;
          } finally {
            this._detachRange(s, r);
          }
        }
        static _mergeAdjacentRanges(t) {
          if (t.length === 1) return t;
          t.sort(Pnt.compare);
          const e = [];
          let n = 0,
            i = t[0];
          for (let r = 1, s = t.length; r < s; r++) {
            const o = t[r];
            i.left + i.width + .9 >= o.left ? i.width = Math.max(i.width, o.left + o.width - i.left) : (e[n++] = i, i = o);
          }
          return e[n++] = i, e;
        }
        static _createHorizontalRangesFromClientRects(t, e, n) {
          if (!t || t.length === 0) return null;
          const i = [];
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r];
            i[r] = new Pnt(Math.max(0, (o.left - e) / n), o.width / n);
          }
          return this._mergeAdjacentRanges(i);
        }
        static readHorizontalRanges(t, e, n, i, r, s) {
          const a = t.children.length - 1;
          if (0 > a) return null;
          if (e = Math.min(a, Math.max(0, e)), i = Math.min(a, Math.max(0, i)), e === i && n === r && n === 0 && !t.children[e].firstChild) {
            const d = t.children[e].getClientRects();
            return s.markDidDomLayout(), this._createHorizontalRangesFromClientRects(d, s.clientRectDeltaLeft, s.clientRectScale);
          }
          e !== i && i > 0 && r === 0 && (i--, r = rI.MAX_SAFE_SMALL_INTEGER);
          let l = t.children[e].firstChild,
            c = t.children[i].firstChild;
          if ((!l || !c) && (!l && n === 0 && e > 0 && (l = t.children[e - 1].firstChild, n = rI.MAX_SAFE_SMALL_INTEGER), !c && r === 0 && i > 0 && (c = t.children[i - 1].firstChild, r = rI.MAX_SAFE_SMALL_INTEGER)), !l || !c) return null;
          n = Math.min(l.textContent.length, Math.max(0, n)), r = Math.min(c.textContent.length, Math.max(0, r));
          const u = this._readClientRects(l, n, c, r, s.endNode);
          return s.markDidDomLayout(), this._createHorizontalRangesFromClientRects(u, s.clientRectDeltaLeft, s.clientRectScale);
        }
      };
    }
  }),
  kZ,
  AQo,
  osh,
  ash,
  E1t = L({
    "lineDecorations.js"() {
      "use strict";

      E(), Da(), Sz(), kZ = class Sir {
        constructor(e, n, i, r) {
          this.startColumn = e, this.endColumn = n, this.className = i, this.type = r, this._lineDecorationBrand = void 0;
        }
        static _equals(e, n) {
          return e.startColumn === n.startColumn && e.endColumn === n.endColumn && e.className === n.className && e.type === n.type;
        }
        static equalsArr(e, n) {
          const i = e.length,
            r = n.length;
          if (i !== r) return !1;
          for (let s = 0; s < i; s++) if (!Sir._equals(e[s], n[s])) return !1;
          return !0;
        }
        static extractWrapped(e, n, i) {
          if (e.length === 0) return e;
          const r = n + 1,
            s = i + 1,
            o = i - n,
            a = [];
          let l = 0;
          for (const c of e) c.endColumn <= r || c.startColumn >= s || (a[l++] = new Sir(Math.max(1, c.startColumn - r + 1), Math.min(o + 1, c.endColumn - r + 1), c.className, c.type));
          return a;
        }
        static filter(e, n, i, r) {
          if (e.length === 0) return [];
          const s = [];
          let o = 0;
          for (let a = 0, l = e.length; a < l; a++) {
            const c = e[a],
              u = c.range;
            if (u.endLineNumber < n || u.startLineNumber > n || u.isEmpty() && (c.type === 0 || c.type === 3)) continue;
            const d = u.startLineNumber === n ? u.startColumn : i,
              h = u.endLineNumber === n ? u.endColumn : r;
            s[o++] = new Sir(d, h, c.inlineClassName, c.type);
          }
          return s;
        }
        static _typeCompare(e, n) {
          const i = [2, 0, 1, 3];
          return i[e] - i[n];
        }
        static compare(e, n) {
          if (e.startColumn !== n.startColumn) return e.startColumn - n.startColumn;
          if (e.endColumn !== n.endColumn) return e.endColumn - n.endColumn;
          const i = Sir._typeCompare(e.type, n.type);
          return i !== 0 ? i : e.className !== n.className ? e.className < n.className ? -1 : 1 : 0;
        }
      }, AQo = class {
        constructor(t, e, n, i) {
          this.startOffset = t, this.endOffset = e, this.className = n, this.metadata = i;
        }
      }, osh = class Ugu {
        constructor() {
          this.stopOffsets = [], this.classNames = [], this.metadata = [], this.count = 0;
        }
        static _metadata(e) {
          let n = 0;
          for (let i = 0, r = e.length; i < r; i++) n |= e[i];
          return n;
        }
        consumeLowerThan(e, n, i) {
          for (; this.count > 0 && this.stopOffsets[0] < e;) {
            let r = 0;
            for (; r + 1 < this.count && this.stopOffsets[r] === this.stopOffsets[r + 1];) r++;
            i.push(new AQo(n, this.stopOffsets[r], this.classNames.join(" "), Ugu._metadata(this.metadata))), n = this.stopOffsets[r] + 1, this.stopOffsets.splice(0, r + 1), this.classNames.splice(0, r + 1), this.metadata.splice(0, r + 1), this.count -= r + 1;
          }
          return this.count > 0 && n < e && (i.push(new AQo(n, e - 1, this.classNames.join(" "), Ugu._metadata(this.metadata))), n = e), n;
        }
        insert(e, n, i) {
          if (this.count === 0 || this.stopOffsets[this.count - 1] <= e) this.stopOffsets.push(e), this.classNames.push(n), this.metadata.push(i);else for (let r = 0; r < this.count; r++) if (this.stopOffsets[r] >= e) {
            this.stopOffsets.splice(r, 0, e), this.classNames.splice(r, 0, n), this.metadata.splice(r, 0, i);
            break;
          }
          this.count++;
        }
      }, ash = class {
        static normalize(t, e) {
          if (e.length === 0) return [];
          const n = [],
            i = new osh();
          let r = 0;
          for (let s = 0, o = e.length; s < o; s++) {
            const a = e[s];
            let l = a.startColumn,
              c = a.endColumn;
            const u = a.className,
              d = a.type === 1 ? 2 : a.type === 2 ? 4 : 0;
            if (l > 1) {
              const f = t.charCodeAt(l - 2);
              K9(f) && l--;
            }
            if (c > 1) {
              const f = t.charCodeAt(c - 2);
              K9(f) && c--;
            }
            const h = l - 1,
              p = c - 2;
            r = i.consumeLowerThan(h, r, n), i.count === 0 && (r = h), i.insert(p, u, d);
          }
          return i.consumeLowerThan(rI.MAX_SAFE_SMALL_INTEGER, r, n), n;
        }
      };
    }
  }),
  L8,
  tp1 = L({
    "linePart.js"() {
      "use strict";

      E(), L8 = class {
        constructor(t, e, n, i) {
          this.endIndex = t, this.type = e, this.metadata = n, this.containsRTL = i, this._linePartBrand = void 0;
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
function r8t(t, e) {
  if (t.lineContent.length === 0) {
    if (t.lineDecorations.length > 0) {
      e.appendString("<span>");
      let n = 0,
        i = 0,
        r = 0;
      for (const o of t.lineDecorations) (o.type === 1 || o.type === 2) && (e.appendString('<span class="'), e.appendString(o.className), e.appendString('"></span>'), o.type === 1 && (r |= 1, n++), o.type === 2 && (r |= 2, i++));
      e.appendString("</span>");
      const s = new XAr(1, n + i);
      return s.setColumnInfo(1, n, 0, 0), new QAr(s, !1, r);
    }
    return e.appendString("<span><span></span></span>"), new QAr(new XAr(0, 0), !1, 0);
  }
  return cp1(ip1(t), e);
}
function np1(t) {
  const e = new nHe(1e4),
    n = r8t(t, e);
  return new csh(n.characterMapping, e.build(), n.containsRTL, n.containsForeignElements);
}