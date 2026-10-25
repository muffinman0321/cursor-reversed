var Oli,
  uF = L({
    "fastDomNode.js"() {
      "use strict";

      E(), Oli = class {
        constructor(t) {
          this.domNode = t, this._maxWidth = "", this._width = "", this._height = "", this._top = "", this._left = "", this._bottom = "", this._right = "", this._paddingTop = "", this._paddingLeft = "", this._paddingBottom = "", this._paddingRight = "", this._fontFamily = "", this._fontWeight = "", this._fontSize = "", this._fontStyle = "", this._fontFeatureSettings = "", this._fontVariationSettings = "", this._textDecoration = "", this._lineHeight = "", this._letterSpacing = "", this._className = "", this._display = "", this._position = "", this._visibility = "", this._color = "", this._backgroundColor = "", this._layerHint = !1, this._contain = "none", this._boxShadow = "";
        }
        focus() {
          this.domNode.focus();
        }
        setMaxWidth(t) {
          const e = Uve(t);
          this._maxWidth !== e && (this._maxWidth = e, this.domNode.style.maxWidth = this._maxWidth);
        }
        setWidth(t) {
          const e = Uve(t);
          this._width !== e && (this._width = e, this.domNode.style.width = this._width);
        }
        setHeight(t) {
          const e = Uve(t);
          this._height !== e && (this._height = e, this.domNode.style.height = this._height);
        }
        setTop(t) {
          const e = Uve(t);
          this._top !== e && (this._top = e, this.domNode.style.top = this._top);
        }
        setLeft(t) {
          const e = Uve(t);
          this._left !== e && (this._left = e, this.domNode.style.left = this._left);
        }
        setBottom(t) {
          const e = Uve(t);
          this._bottom !== e && (this._bottom = e, this.domNode.style.bottom = this._bottom);
        }
        setRight(t) {
          const e = Uve(t);
          this._right !== e && (this._right = e, this.domNode.style.right = this._right);
        }
        setPaddingTop(t) {
          const e = Uve(t);
          this._paddingTop !== e && (this._paddingTop = e, this.domNode.style.paddingTop = this._paddingTop);
        }
        setPaddingLeft(t) {
          const e = Uve(t);
          this._paddingLeft !== e && (this._paddingLeft = e, this.domNode.style.paddingLeft = this._paddingLeft);
        }
        setPaddingBottom(t) {
          const e = Uve(t);
          this._paddingBottom !== e && (this._paddingBottom = e, this.domNode.style.paddingBottom = this._paddingBottom);
        }
        setPaddingRight(t) {
          const e = Uve(t);
          this._paddingRight !== e && (this._paddingRight = e, this.domNode.style.paddingRight = this._paddingRight);
        }
        setFontFamily(t) {
          this._fontFamily !== t && (this._fontFamily = t, this.domNode.style.fontFamily = this._fontFamily);
        }
        setFontWeight(t) {
          this._fontWeight !== t && (this._fontWeight = t, this.domNode.style.fontWeight = this._fontWeight);
        }
        setFontSize(t) {
          const e = Uve(t);
          this._fontSize !== e && (this._fontSize = e, this.domNode.style.fontSize = this._fontSize);
        }
        setFontStyle(t) {
          this._fontStyle !== t && (this._fontStyle = t, this.domNode.style.fontStyle = this._fontStyle);
        }
        setFontFeatureSettings(t) {
          this._fontFeatureSettings !== t && (this._fontFeatureSettings = t, this.domNode.style.fontFeatureSettings = this._fontFeatureSettings);
        }
        setFontVariationSettings(t) {
          this._fontVariationSettings !== t && (this._fontVariationSettings = t, this.domNode.style.fontVariationSettings = this._fontVariationSettings);
        }
        setTextDecoration(t) {
          this._textDecoration !== t && (this._textDecoration = t, this.domNode.style.textDecoration = this._textDecoration);
        }
        setLineHeight(t) {
          const e = Uve(t);
          this._lineHeight !== e && (this._lineHeight = e, this.domNode.style.lineHeight = this._lineHeight);
        }
        setLetterSpacing(t) {
          const e = Uve(t);
          this._letterSpacing !== e && (this._letterSpacing = e, this.domNode.style.letterSpacing = this._letterSpacing);
        }
        setClassName(t) {
          this._className !== t && (this._className = t, this.domNode.className = this._className);
        }
        toggleClassName(t, e) {
          this.domNode.classList.toggle(t, e), this._className = this.domNode.className;
        }
        setDisplay(t) {
          this._display !== t && (this._display = t, this.domNode.style.display = this._display);
        }
        setPosition(t) {
          this._position !== t && (this._position = t, this.domNode.style.position = this._position);
        }
        setVisibility(t) {
          this._visibility !== t && (this._visibility = t, this.domNode.style.visibility = this._visibility);
        }
        setColor(t) {
          this._color !== t && (this._color = t, this.domNode.style.color = this._color);
        }
        setBackgroundColor(t) {
          this._backgroundColor !== t && (this._backgroundColor = t, this.domNode.style.backgroundColor = this._backgroundColor);
        }
        setLayerHinting(t) {
          this._layerHint !== t && (this._layerHint = t, this.domNode.style.transform = this._layerHint ? "translate3d(0px, 0px, 0px)" : "");
        }
        setBoxShadow(t) {
          this._boxShadow !== t && (this._boxShadow = t, this.domNode.style.boxShadow = t);
        }
        setContain(t) {
          this._contain !== t && (this._contain = t, this.domNode.style.contain = this._contain);
        }
        setAttribute(t, e) {
          this.domNode.setAttribute(t, e);
        }
        removeAttribute(t) {
          this.domNode.removeAttribute(t);
        }
        appendChild(t) {
          this.domNode.appendChild(t.domNode);
        }
        removeChild(t) {
          this.domNode.removeChild(t.domNode);
        }
      };
    }
  });
function oB(t, e) {
  t instanceof Oli ? (t.setFontFamily(e.getMassagedFontFamily()), t.setFontWeight(e.fontWeight), t.setFontSize(e.fontSize), t.setFontFeatureSettings(e.fontFeatureSettings), t.setFontVariationSettings(e.fontVariationSettings), t.setLineHeight(e.lineHeight), t.setLetterSpacing(e.letterSpacing)) : (t.style.fontFamily = e.getMassagedFontFamily(), t.style.fontWeight = e.fontWeight, t.style.fontSize = e.fontSize + "px", t.style.fontFeatureSettings = e.fontFeatureSettings, t.style.fontVariationSettings = e.fontVariationSettings, t.style.lineHeight = e.lineHeight + "px", t.style.letterSpacing = e.letterSpacing + "px");
}
var dhe = L({
    "domFontInfo.js"() {
      "use strict";

      E(), uF();
    }
  }),
  WAr,
  GAr = L({
    "elementSizeObserver.js"() {
      "use strict";

      E(), Ve(), qt(), qn(), WAr = class extends at {
        constructor(t, e) {
          super(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._referenceDomElement = t, this._width = -1, this._height = -1, this._resizeObserver = null, this.measureReferenceDomElement(!1, e);
        }
        dispose() {
          this.stopObserving(), super.dispose();
        }
        getWidth() {
          return this._width;
        }
        getHeight() {
          return this._height;
        }
        startObserving(t = !1) {
          if (!this._resizeObserver && this._referenceDomElement) {
            let e = null;
            const n = () => {
              e ? this.observe({
                width: e.width,
                height: e.height
              }, t) : this.observe(void 0, t);
            };
            let i = !1,
              r = !1;
            const s = () => {
                if (i && !r) try {
                  i = !1, r = !0, n();
                } finally {
                  sT(Qr(this._referenceDomElement), () => {
                    r = !1, s();
                  });
                }
              },
              o = Qr(this._referenceDomElement)?.ResizeObserver;
            this._resizeObserver = new o(a => {
              a && a[0] && a[0].contentRect ? e = {
                width: a[0].contentRect.width,
                height: a[0].contentRect.height
              } : e = null, i = !0, s();
            }), this._resizeObserver.observe(this._referenceDomElement);
          }
        }
        stopObserving() {
          this._resizeObserver && (this._resizeObserver.disconnect(), this._resizeObserver = null);
        }
        observe(t, e = !1) {
          this.measureReferenceDomElement(!0, t, e);
        }
        measureReferenceDomElement(t, e, n = !1) {
          let i = 0,
            r = 0;
          e ? (i = e.width, r = e.height) : this._referenceDomElement && (i = this._referenceDomElement.clientWidth, r = this._referenceDomElement.clientHeight), i = Math.max(5, i), r = Math.max(5, r), (this._width !== i || this._height !== r) && (this._width = i, n ? this._height = Math.max(r, this._referenceDomElement.clientHeight) : this._height = r, t && this._onDidChange.fire());
        }
      };
    }
  }),
  Urh,
  jrh,
  $rh,
  Rnt,
  Fli = L({
    "pixelRatio.js"() {
      "use strict";

      E(), qn(), qt(), Ve(), Urh = class extends at {
        constructor(t) {
          super(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._listener = () => this._handleChange(t, !0), this._mediaQueryList = null, this._handleChange(t, !1);
        }
        _handleChange(t, e) {
          this._mediaQueryList?.removeEventListener("change", this._listener), this._mediaQueryList = t.matchMedia(`(resolution: ${t.devicePixelRatio}dppx)`), this._mediaQueryList.addEventListener("change", this._listener), e && this._onDidChange.fire();
        }
      }, jrh = class extends at {
        constructor(t) {
          super(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._value = this._getPixelRatio(t);
          const e = this._register(new Urh(t));
          this._register(e.onDidChange(() => {
            this._value = this._getPixelRatio(t), this._onDidChange.fire(this._value);
          }));
        }
        get value() {
          return this._value;
        }
        _getPixelRatio(t) {
          const e = document.createElement("canvas").getContext("2d"),
            n = t.devicePixelRatio || 1,
            i = e.webkitBackingStorePixelRatio || e.mozBackingStorePixelRatio || e.msBackingStorePixelRatio || e.oBackingStorePixelRatio || e.backingStorePixelRatio || 1;
          return n / i;
        }
      }, $rh = class {
        constructor() {
          this.mapWindowIdToPixelRatioMonitor = new Map();
        }
        _getOrCreatePixelRatioMonitor(t) {
          const e = fD(t);
          let n = this.mapWindowIdToPixelRatioMonitor.get(e);
          if (!n) {
            n = nF(new jrh(t)), this.mapWindowIdToPixelRatioMonitor.set(e, n);
            const i = nF(NIr(({
              vscodeWindowId: r
            }) => {
              r === e && (i.dispose(), n?.dispose(), this.mapWindowIdToPixelRatioMonitor.delete(e));
            }));
          }
          return n;
        }
        getInstance(t) {
          return this._getOrCreatePixelRatioMonitor(t);
        }
      }, Rnt = new $rh();
    }
  });
function zh1(t, e, n) {
  new Wrh(e, n).read(t);
}
var Hrh,
  Wrh,
  Vh1 = L({
    "charWidthReader.js"() {
      "use strict";

      E(), dhe(), Hrh = class {
        constructor(t, e) {
          this.chr = t, this.type = e, this.width = 0;
        }
        fulfill(t) {
          this.width = t;
        }
      }, Wrh = class wcy {
        constructor(e, n) {
          this._bareFontInfo = e, this._requests = n, this._container = null, this._testElements = null;
        }
        read(e) {
          this._createDomElements(), e.document.body.appendChild(this._container), this._readFromDomElements(), this._container?.remove(), this._container = null, this._testElements = null;
        }
        _createDomElements() {
          const e = document.createElement("div");
          e.style.position = "absolute", e.style.top = "-50000px", e.style.width = "50000px";
          const n = document.createElement("div");
          oB(n, this._bareFontInfo), e.appendChild(n);
          const i = document.createElement("div");
          oB(i, this._bareFontInfo), i.style.fontWeight = "bold", e.appendChild(i);
          const r = document.createElement("div");
          oB(r, this._bareFontInfo), r.style.fontStyle = "italic", e.appendChild(r);
          const s = [];
          for (const o of this._requests) {
            let a;
            o.type === 0 && (a = n), o.type === 2 && (a = i), o.type === 1 && (a = r), a.appendChild(document.createElement("br"));
            const l = document.createElement("span");
            wcy._render(l, o), a.appendChild(l), s.push(l);
          }
          this._container = e, this._testElements = s;
        }
        static _render(e, n) {
          if (n.chr === " ") {
            let i = "\xA0";
            for (let r = 0; r < 8; r++) i += i;
            e.innerText = i;
          } else {
            let i = n.chr;
            for (let r = 0; r < 8; r++) i += i;
            e.textContent = i;
          }
        }
        _readFromDomElements() {
          for (let e = 0, n = this._requests.length; e < n; e++) {
            const i = this._requests[e],
              r = this._testElements[e];
            i.fulfill(r.offsetWidth / 256);
          }
        }
      };
    }
  }),
  w1t,
  gQo = L({
    "editorZoom.js"() {
      "use strict";

      E(), qt(), w1t = new class {
        constructor() {
          this._zoomLevel = 0, this._onDidChangeZoomLevel = new Ze(), this.onDidChangeZoomLevel = this._onDidChangeZoomLevel.event;
        }
        getZoomLevel() {
          return this._zoomLevel;
        }
        setZoomLevel(t) {
          t = Math.min(Math.max(-5, t), 20), this._zoomLevel !== t && (this._zoomLevel = t, this._onDidChangeZoomLevel.fire(this._zoomLevel));
        }
      }();
    }
  }),
  vQo,
  e8t,
  Bli,
  _Qo,
  qAr,
  zAr = L({
    "fontInfo.js"() {
      "use strict";

      E(), Ri(), u2(), gQo(), vQo = vr ? 1.5 : 1.35, e8t = 8, Bli = class yir {
        constructor(e) {
          this._bareFontInfoBrand = void 0, this.pixelRatio = e.pixelRatio, this.fontFamily = String(e.fontFamily), this.fontWeight = String(e.fontWeight), this.fontSize = e.fontSize, this.fontFeatureSettings = e.fontFeatureSettings, this.fontVariationSettings = e.fontVariationSettings, this.lineHeight = e.lineHeight | 0, this.letterSpacing = e.letterSpacing;
        }
        static createFromValidatedSettings(e, n, i) {
          const r = e.get(51),
            s = e.get(55),
            o = e.get(54),
            a = e.get(53),
            l = e.get(56),
            c = e.get(68),
            u = e.get(65);
          return yir._create(r, s, o, a, l, c, u, n, i);
        }
        static createFromRawSettings(e, n, i = !1) {
          const r = Nve.fontFamily.validate(e.fontFamily),
            s = Nve.fontWeight.validate(e.fontWeight),
            o = Nve.fontSize.validate(e.fontSize),
            a = Nve.fontLigatures2.validate(e.fontLigatures),
            l = Nve.fontVariations.validate(e.fontVariations),
            c = Nve.lineHeight.validate(e.lineHeight),
            u = Nve.letterSpacing.validate(e.letterSpacing);
          return yir._create(r, s, o, a, l, c, u, n, i);
        }
        static _create(e, n, i, r, s, o, a, l, c) {
          o === 0 ? o = vQo * i : o < e8t && (o = o * i), o = Math.round(o), o < e8t && (o = e8t);
          const u = 1 + (c ? 0 : w1t.getZoomLevel() * .1);
          return i *= u, o *= u, s === Yxr.TRANSLATE && (n === "normal" || n === "bold" ? s = Yxr.OFF : (s = `'wght' ${parseInt(n, 10)}`, n = "normal")), new yir({
            pixelRatio: l,
            fontFamily: e,
            fontWeight: n,
            fontSize: i,
            fontFeatureSettings: r,
            fontVariationSettings: s,
            lineHeight: o,
            letterSpacing: a
          });
        }
        getId() {
          return `${this.pixelRatio}-${this.fontFamily}-${this.fontWeight}-${this.fontSize}-${this.fontFeatureSettings}-${this.fontVariationSettings}-${this.lineHeight}-${this.letterSpacing}`;
        }
        getMassagedFontFamily() {
          const e = W3.fontFamily,
            n = yir._wrapInQuotes(this.fontFamily);
          return e && this.fontFamily !== e ? `${n}, ${e}` : n;
        }
        static _wrapInQuotes(e) {
          return /[,"']/.test(e) ? e : /[+ ]/.test(e) ? `"${e}"` : e;
        }
      }, _Qo = 2, qAr = class extends Bli {
        constructor(t, e) {
          super(t), this._editorStylingBrand = void 0, this.version = _Qo, this.isTrusted = e, this.isMonospace = t.isMonospace, this.typicalHalfwidthCharacterWidth = t.typicalHalfwidthCharacterWidth, this.typicalFullwidthCharacterWidth = t.typicalFullwidthCharacterWidth, this.canUseHalfwidthRightwardsArrow = t.canUseHalfwidthRightwardsArrow, this.spaceWidth = t.spaceWidth, this.middotWidth = t.middotWidth, this.wsmiddotWidth = t.wsmiddotWidth, this.maxDigitWidth = t.maxDigitWidth;
        }
        equals(t) {
          return this.fontFamily === t.fontFamily && this.fontWeight === t.fontWeight && this.fontSize === t.fontSize && this.fontFeatureSettings === t.fontFeatureSettings && this.fontVariationSettings === t.fontVariationSettings && this.lineHeight === t.lineHeight && this.letterSpacing === t.letterSpacing && this.typicalHalfwidthCharacterWidth === t.typicalHalfwidthCharacterWidth && this.typicalFullwidthCharacterWidth === t.typicalFullwidthCharacterWidth && this.canUseHalfwidthRightwardsArrow === t.canUseHalfwidthRightwardsArrow && this.spaceWidth === t.spaceWidth && this.middotWidth === t.middotWidth && this.wsmiddotWidth === t.wsmiddotWidth && this.maxDigitWidth === t.maxDigitWidth;
        }
      };
    }
  }),
  Grh,
  qrh,
  C1t,
  bQo = L({
    "fontMeasurements.js"() {
      "use strict";

      E(), qn(), Fli(), qt(), Ve(), Vh1(), u2(), zAr(), Grh = class extends at {
        constructor() {
          super(...arguments), this._cache = new Map(), this._evictUntrustedReadingsTimeout = -1, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event;
        }
        dispose() {
          this._evictUntrustedReadingsTimeout !== -1 && (clearTimeout(this._evictUntrustedReadingsTimeout), this._evictUntrustedReadingsTimeout = -1), super.dispose();
        }
        clearAllFontInfos() {
          this._cache.clear(), this._onDidChange.fire();
        }
        _ensureCache(t) {
          const e = fD(t);
          let n = this._cache.get(e);
          return n || (n = new qrh(), this._cache.set(e, n)), n;
        }
        _writeToCache(t, e, n) {
          this._ensureCache(t).put(e, n), !n.isTrusted && this._evictUntrustedReadingsTimeout === -1 && (this._evictUntrustedReadingsTimeout = t.setTimeout(() => {
            this._evictUntrustedReadingsTimeout = -1, this._evictUntrustedReadings(t);
          }, 5e3));
        }
        _evictUntrustedReadings(t) {
          const e = this._ensureCache(t),
            n = e.getValues();
          let i = !1;
          for (const r of n) r.isTrusted || (i = !0, e.remove(r));
          i && this._onDidChange.fire();
        }
        serializeFontInfo(t) {
          return this._ensureCache(t).getValues().filter(n => n.isTrusted);
        }
        restoreFontInfo(t, e) {
          for (const n of e) {
            if (n.version !== _Qo) continue;
            const i = new qAr(n, !1);
            this._writeToCache(t, i, i);
          }
        }
        readFontInfo(t, e) {
          const n = this._ensureCache(t);
          if (!n.has(e)) {
            let i = this._actualReadFontInfo(t, e);
            (i.typicalHalfwidthCharacterWidth <= 2 || i.typicalFullwidthCharacterWidth <= 2 || i.spaceWidth <= 2 || i.maxDigitWidth <= 2) && (i = new qAr({
              pixelRatio: Rnt.getInstance(t).value,
              fontFamily: i.fontFamily,
              fontWeight: i.fontWeight,
              fontSize: i.fontSize,
              fontFeatureSettings: i.fontFeatureSettings,
              fontVariationSettings: i.fontVariationSettings,
              lineHeight: i.lineHeight,
              letterSpacing: i.letterSpacing,
              isMonospace: i.isMonospace,
              typicalHalfwidthCharacterWidth: Math.max(i.typicalHalfwidthCharacterWidth, 5),
              typicalFullwidthCharacterWidth: Math.max(i.typicalFullwidthCharacterWidth, 5),
              canUseHalfwidthRightwardsArrow: i.canUseHalfwidthRightwardsArrow,
              spaceWidth: Math.max(i.spaceWidth, 5),
              middotWidth: Math.max(i.middotWidth, 5),
              wsmiddotWidth: Math.max(i.wsmiddotWidth, 5),
              maxDigitWidth: Math.max(i.maxDigitWidth, 5)
            }, !1)), this._writeToCache(t, e, i);
          }
          return n.get(e);
        }
        _createRequest(t, e, n, i) {
          const r = new Hrh(t, e);
          return n.push(r), i?.push(r), r;
        }
        _actualReadFontInfo(t, e) {
          const n = [],
            i = [],
            r = this._createRequest("n", 0, n, i),
            s = this._createRequest("\uFF4D", 0, n, null),
            o = this._createRequest(" ", 0, n, i),
            a = this._createRequest("0", 0, n, i),
            l = this._createRequest("1", 0, n, i),
            c = this._createRequest("2", 0, n, i),
            u = this._createRequest("3", 0, n, i),
            d = this._createRequest("4", 0, n, i),
            h = this._createRequest("5", 0, n, i),
            p = this._createRequest("6", 0, n, i),
            f = this._createRequest("7", 0, n, i),
            g = this._createRequest("8", 0, n, i),
            _ = this._createRequest("9", 0, n, i),
            b = this._createRequest("\u2192", 0, n, i),
            y = this._createRequest("\uFFEB", 0, n, null),
            S = this._createRequest("\xB7", 0, n, i),
            k = this._createRequest("\u2E31", 0, n, null),
            w = "|/-_ilm%";
          for (let M = 0, N = w.length; M < N; M++) this._createRequest(w.charAt(M), 0, n, i), this._createRequest(w.charAt(M), 1, n, i), this._createRequest(w.charAt(M), 2, n, i);
          zh1(t, e, n);
          const T = Math.max(a.width, l.width, c.width, u.width, d.width, h.width, p.width, f.width, g.width, _.width);
          let I = e.fontFeatureSettings === _nt.OFF;
          const A = i[0].width;
          for (let M = 1, N = i.length; I && M < N; M++) {
            const O = A - i[M].width;
            if (O < -.001 || O > .001) {
              I = !1;
              break;
            }
          }
          let P = !0;
          return I && y.width !== A && (P = !1), y.width > b.width && (P = !1), new qAr({
            pixelRatio: Rnt.getInstance(t).value,
            fontFamily: e.fontFamily,
            fontWeight: e.fontWeight,
            fontSize: e.fontSize,
            fontFeatureSettings: e.fontFeatureSettings,
            fontVariationSettings: e.fontVariationSettings,
            lineHeight: e.lineHeight,
            letterSpacing: e.letterSpacing,
            isMonospace: I,
            typicalHalfwidthCharacterWidth: r.width,
            typicalFullwidthCharacterWidth: s.width,
            canUseHalfwidthRightwardsArrow: P,
            spaceWidth: o.width,
            middotWidth: S.width,
            wsmiddotWidth: k.width,
            maxDigitWidth: T
          }, !0);
        }
      }, qrh = class {
        constructor() {
          this._keys = Object.create(null), this._values = Object.create(null);
        }
        has(t) {
          const e = t.getId();
          return !!this._values[e];
        }
        get(t) {
          const e = t.getId();
          return this._values[e];
        }
        put(t, e) {
          const n = t.getId();
          this._keys[n] = t, this._values[n] = e;
        }
        remove(t) {
          const e = t.getId();
          delete this._keys[e], delete this._values[e];
        }
        getValues() {
          return Object.keys(this._keys).map(t => this._values[t]);
        }
      }, C1t = new Grh();
    }
  });
function sRe(t, e) {
  Uli.items.push(new Uli(t, e));
}
function goe(t, e) {
  sRe(t, (n, i, r) => {
    if (typeof n < "u") {
      for (const [s, o] of e) if (n === s) {
        r(t, o);
        return;
      }
    }
  });
}
function Kh1(t) {
  Uli.items.forEach(e => e.apply(t));
}
var yQo,
  Uli,
  zrh,
  Vrh = L({
    "migrateOptions.js"() {
      "use strict";

      E(), yQo = class Xro {
        constructor(e, n) {
          this.key = e, this.migrate = n;
        }
        apply(e) {
          const n = Xro._read(e, this.key),
            i = s => Xro._read(e, s),
            r = (s, o) => Xro._write(e, s, o);
          this.migrate(n, i, r);
        }
        static _read(e, n) {
          if (typeof e > "u") return;
          const i = n.indexOf(".");
          if (i >= 0) {
            const r = n.substring(0, i);
            return this._read(e[r], n.substring(i + 1));
          }
          return e[n];
        }
        static _write(e, n, i) {
          const r = n.indexOf(".");
          if (r >= 0) {
            const s = n.substring(0, r);
            e[s] = e[s] || {}, this._write(e[s], n.substring(r + 1), i);
            return;
          }
          e[n] = i;
        }
      }, yQo.items = [], Uli = yQo, goe("wordWrap", [[!0, "on"], [!1, "off"]]), goe("lineNumbers", [[!0, "on"], [!1, "off"]]), goe("cursorBlinking", [["visible", "solid"]]), goe("renderWhitespace", [[!0, "boundary"], [!1, "none"]]), goe("renderLineHighlight", [[!0, "line"], [!1, "none"]]), goe("acceptSuggestionOnEnter", [[!0, "on"], [!1, "off"]]), goe("tabCompletion", [[!1, "off"], [!0, "onlySnippets"]]), goe("hover", [[!0, {
        enabled: !0
      }], [!1, {
        enabled: !1
      }]]), goe("parameterHints", [[!0, {
        enabled: !0
      }], [!1, {
        enabled: !1
      }]]), goe("autoIndent", [[!1, "advanced"], [!0, "full"]]), goe("matchBrackets", [[!0, "always"], [!1, "never"]]), goe("renderFinalNewline", [[!0, "on"], [!1, "off"]]), goe("cursorSmoothCaretAnimation", [[!0, "on"], [!1, "off"]]), goe("occurrencesHighlight", [[!0, "singleFile"], [!1, "off"]]), goe("wordBasedSuggestions", [[!0, "matchingDocuments"], [!1, "off"]]), goe("defaultColorDecorators", [[!0, "auto"], [!1, "never"]]), sRe("autoClosingBrackets", (t, e, n) => {
        t === !1 && (n("autoClosingBrackets", "never"), typeof e("autoClosingQuotes") > "u" && n("autoClosingQuotes", "never"), typeof e("autoSurround") > "u" && n("autoSurround", "never"));
      }), sRe("renderIndentGuides", (t, e, n) => {
        typeof t < "u" && (n("renderIndentGuides", void 0), typeof e("guides.indentation") > "u" && n("guides.indentation", !!t));
      }), sRe("highlightActiveIndentGuide", (t, e, n) => {
        typeof t < "u" && (n("highlightActiveIndentGuide", void 0), typeof e("guides.highlightActiveIndentation") > "u" && n("guides.highlightActiveIndentation", !!t));
      }), zrh = {
        method: "showMethods",
        function: "showFunctions",
        constructor: "showConstructors",
        deprecated: "showDeprecated",
        field: "showFields",
        variable: "showVariables",
        class: "showClasses",
        struct: "showStructs",
        interface: "showInterfaces",
        module: "showModules",
        property: "showProperties",
        event: "showEvents",
        operator: "showOperators",
        unit: "showUnits",
        value: "showValues",
        constant: "showConstants",
        enum: "showEnums",
        enumMember: "showEnumMembers",
        keyword: "showKeywords",
        text: "showWords",
        color: "showColors",
        file: "showFiles",
        reference: "showReferences",
        folder: "showFolders",
        typeParameter: "showTypeParameters",
        snippet: "showSnippets"
      }, sRe("suggest.filteredTypes", (t, e, n) => {
        if (t && typeof t == "object") {
          for (const i of Object.entries(zrh)) t[i[0]] === !1 && typeof e(`suggest.${i[1]}`) > "u" && n(`suggest.${i[1]}`, !1);
          n("suggest.filteredTypes", void 0);
        }
      }), sRe("quickSuggestions", (t, e, n) => {
        if (typeof t == "boolean") {
          const i = t ? "on" : "off";
          n("quickSuggestions", {
            comments: i,
            strings: i,
            other: i
          });
        }
      }), sRe("experimental.stickyScroll.enabled", (t, e, n) => {
        typeof t == "boolean" && (n("experimental.stickyScroll.enabled", void 0), typeof e("stickyScroll.enabled") > "u" && n("stickyScroll.enabled", t));
      }), sRe("experimental.stickyScroll.maxLineCount", (t, e, n) => {
        typeof t == "number" && (n("experimental.stickyScroll.maxLineCount", void 0), typeof e("stickyScroll.maxLineCount") > "u" && n("stickyScroll.maxLineCount", t));
      }), sRe("codeActionsOnSave", (t, e, n) => {
        if (t && typeof t == "object") {
          let i = !1;
          const r = {};
          for (const s of Object.entries(t)) typeof s[1] == "boolean" ? (i = !0, r[s[0]] = s[1] ? "explicit" : "never") : r[s[0]] = s[1];
          i && n("codeActionsOnSave", r);
        }
      }), sRe("codeActionWidget.includeNearbyQuickfixes", (t, e, n) => {
        typeof t == "boolean" && (n("codeActionWidget.includeNearbyQuickfixes", void 0), typeof e("codeActionWidget.includeNearbyQuickFixes") > "u" && n("codeActionWidget.includeNearbyQuickFixes", t));
      }), sRe("lightbulb.enabled", (t, e, n) => {
        typeof t == "boolean" && n("lightbulb.enabled", t ? void 0 : "off");
      }), sRe("inlineSuggest.edits.codeShifting", (t, e, n) => {
        typeof t == "boolean" && (n("inlineSuggest.edits.codeShifting", void 0), n("inlineSuggest.edits.allowCodeShifting", t ? "always" : "never"));
      });
    }
  }),
  Krh,
  oRe,
  t8t = L({
    "tabFocus.js"() {
      "use strict";

      E(), qt(), Krh = class {
        constructor() {
          this._tabFocus = !1, this._onDidChangeTabFocus = new Ze(), this.onDidChangeTabFocus = this._onDidChangeTabFocus.event;
        }
        getTabFocusMode() {
          return this._tabFocus;
        }
        setTabFocusMode(t) {
          this._tabFocus = t, this._onDidChangeTabFocus.fire(this._tabFocus);
        }
      }, oRe = new Krh();
    }
  });
function Yh1(t) {
  let e = 0;
  for (; t;) t = Math.floor(t / 10), e++;
  return e || 1;
}
function Xh1() {
  let t = "";
  return !Zke && !dYd && (t += "no-user-select "), Zke && (t += "no-minimap-shadow ", t += "enable-user-select "), vr && (t += "mac "), t;
}
function Yrh(t) {
  const e = Zh(t);
  return Kh1(e), e;
}