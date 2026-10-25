var KW,
  II = W({
    "fastDomNode.js"() {
      "use strict";

      I(), KW = class {
        constructor(e) {
          this.domNode = e, this._maxWidth = "", this._width = "", this._height = "", this._top = "", this._left = "", this._bottom = "", this._right = "", this._paddingTop = "", this._paddingLeft = "", this._paddingBottom = "", this._paddingRight = "", this._fontFamily = "", this._fontWeight = "", this._fontSize = "", this._fontStyle = "", this._fontFeatureSettings = "", this._fontVariationSettings = "", this._textDecoration = "", this._lineHeight = "", this._letterSpacing = "", this._className = "", this._display = "", this._position = "", this._visibility = "", this._color = "", this._backgroundColor = "", this._layerHint = !1, this._contain = "none", this._boxShadow = "";
        }
        focus() {
          this.domNode.focus();
        }
        setMaxWidth(e) {
          const t = mse(e);
          this._maxWidth !== t && (this._maxWidth = t, this.domNode.style.maxWidth = this._maxWidth);
        }
        setWidth(e) {
          const t = mse(e);
          this._width !== t && (this._width = t, this.domNode.style.width = this._width);
        }
        setHeight(e) {
          const t = mse(e);
          this._height !== t && (this._height = t, this.domNode.style.height = this._height);
        }
        setTop(e) {
          const t = mse(e);
          this._top !== t && (this._top = t, this.domNode.style.top = this._top);
        }
        setLeft(e) {
          const t = mse(e);
          this._left !== t && (this._left = t, this.domNode.style.left = this._left);
        }
        setBottom(e) {
          const t = mse(e);
          this._bottom !== t && (this._bottom = t, this.domNode.style.bottom = this._bottom);
        }
        setRight(e) {
          const t = mse(e);
          this._right !== t && (this._right = t, this.domNode.style.right = this._right);
        }
        setPaddingTop(e) {
          const t = mse(e);
          this._paddingTop !== t && (this._paddingTop = t, this.domNode.style.paddingTop = this._paddingTop);
        }
        setPaddingLeft(e) {
          const t = mse(e);
          this._paddingLeft !== t && (this._paddingLeft = t, this.domNode.style.paddingLeft = this._paddingLeft);
        }
        setPaddingBottom(e) {
          const t = mse(e);
          this._paddingBottom !== t && (this._paddingBottom = t, this.domNode.style.paddingBottom = this._paddingBottom);
        }
        setPaddingRight(e) {
          const t = mse(e);
          this._paddingRight !== t && (this._paddingRight = t, this.domNode.style.paddingRight = this._paddingRight);
        }
        setFontFamily(e) {
          this._fontFamily !== e && (this._fontFamily = e, this.domNode.style.fontFamily = this._fontFamily);
        }
        setFontWeight(e) {
          this._fontWeight !== e && (this._fontWeight = e, this.domNode.style.fontWeight = this._fontWeight);
        }
        setFontSize(e) {
          const t = mse(e);
          this._fontSize !== t && (this._fontSize = t, this.domNode.style.fontSize = this._fontSize);
        }
        setFontStyle(e) {
          this._fontStyle !== e && (this._fontStyle = e, this.domNode.style.fontStyle = this._fontStyle);
        }
        setFontFeatureSettings(e) {
          this._fontFeatureSettings !== e && (this._fontFeatureSettings = e, this.domNode.style.fontFeatureSettings = this._fontFeatureSettings);
        }
        setFontVariationSettings(e) {
          this._fontVariationSettings !== e && (this._fontVariationSettings = e, this.domNode.style.fontVariationSettings = this._fontVariationSettings);
        }
        setTextDecoration(e) {
          this._textDecoration !== e && (this._textDecoration = e, this.domNode.style.textDecoration = this._textDecoration);
        }
        setLineHeight(e) {
          const t = mse(e);
          this._lineHeight !== t && (this._lineHeight = t, this.domNode.style.lineHeight = this._lineHeight);
        }
        setLetterSpacing(e) {
          const t = mse(e);
          this._letterSpacing !== t && (this._letterSpacing = t, this.domNode.style.letterSpacing = this._letterSpacing);
        }
        setClassName(e) {
          this._className !== e && (this._className = e, this.domNode.className = this._className);
        }
        toggleClassName(e, t) {
          this.domNode.classList.toggle(e, t), this._className = this.domNode.className;
        }
        setDisplay(e) {
          this._display !== e && (this._display = e, this.domNode.style.display = this._display);
        }
        setPosition(e) {
          this._position !== e && (this._position = e, this.domNode.style.position = this._position);
        }
        setVisibility(e) {
          this._visibility !== e && (this._visibility = e, this.domNode.style.visibility = this._visibility);
        }
        setColor(e) {
          this._color !== e && (this._color = e, this.domNode.style.color = this._color);
        }
        setBackgroundColor(e) {
          this._backgroundColor !== e && (this._backgroundColor = e, this.domNode.style.backgroundColor = this._backgroundColor);
        }
        setLayerHinting(e) {
          this._layerHint !== e && (this._layerHint = e, this.domNode.style.transform = this._layerHint ? "translate3d(0px, 0px, 0px)" : "");
        }
        setBoxShadow(e) {
          this._boxShadow !== e && (this._boxShadow = e, this.domNode.style.boxShadow = e);
        }
        setContain(e) {
          this._contain !== e && (this._contain = e, this.domNode.style.contain = this._contain);
        }
        setAttribute(e, t) {
          this.domNode.setAttribute(e, t);
        }
        removeAttribute(e) {
          this.domNode.removeAttribute(e);
        }
        appendChild(e) {
          this.domNode.appendChild(e.domNode);
        }
        removeChild(e) {
          this.domNode.removeChild(e.domNode);
        }
      };
    }
  });
function v2(e, t) {
  e instanceof KW ? (e.setFontFamily(t.getMassagedFontFamily()), e.setFontWeight(t.fontWeight), e.setFontSize(t.fontSize), e.setFontFeatureSettings(t.fontFeatureSettings), e.setFontVariationSettings(t.fontVariationSettings), e.setLineHeight(t.lineHeight), e.setLetterSpacing(t.letterSpacing)) : (e.style.fontFamily = t.getMassagedFontFamily(), e.style.fontWeight = t.fontWeight, e.style.fontSize = t.fontSize + "px", e.style.fontFeatureSettings = t.fontFeatureSettings, e.style.fontVariationSettings = t.fontVariationSettings, e.style.lineHeight = t.lineHeight + "px", e.style.letterSpacing = t.letterSpacing + "px");
}
var NY = W({
    "domFontInfo.js"() {
      "use strict";

      I(), II();
    }
  }),
  zcs,
  UYc = W({
    "elementSizeObserver.js"() {
      "use strict";

      I(), we(), Ct(), Jt(), zcs = class extends Ee {
        constructor(e, t) {
          super(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._referenceDomElement = e, this._width = -1, this._height = -1, this._resizeObserver = null, this.measureReferenceDomElement(!1, t);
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
        startObserving(e = !1) {
          if (!this._resizeObserver && this._referenceDomElement) {
            let t = null;
            const n = () => {
              t ? this.observe({
                width: t.width,
                height: t.height
              }, e) : this.observe(void 0, e);
            };
            let i = !1,
              r = !1;
            const s = () => {
                if (i && !r) try {
                  i = !1, r = !0, n();
                } finally {
                  E_(Ii(this._referenceDomElement), () => {
                    r = !1, s();
                  });
                }
              },
              o = Ii(this._referenceDomElement)?.ResizeObserver;
            this._resizeObserver = new o(a => {
              a && a[0] && a[0].contentRect ? t = {
                width: a[0].contentRect.width,
                height: a[0].contentRect.height
              } : t = null, i = !0, s();
            }), this._resizeObserver.observe(this._referenceDomElement);
          }
        }
        stopObserving() {
          this._resizeObserver && (this._resizeObserver.disconnect(), this._resizeObserver = null);
        }
        observe(e, t = !1) {
          this.measureReferenceDomElement(!0, e, t);
        }
        measureReferenceDomElement(e, t, n = !1) {
          let i = 0,
            r = 0;
          t ? (i = t.width, r = t.height) : this._referenceDomElement && (i = this._referenceDomElement.clientWidth, r = this._referenceDomElement.clientHeight), i = Math.max(5, i), r = Math.max(5, r), (this._width !== i || this._height !== r) && (this._width = i, n ? this._height = Math.max(r, this._referenceDomElement.clientHeight) : this._height = r, e && this._onDidChange.fire());
        }
      };
    }
  }),
  $Yc,
  HYc,
  WYc,
  M5,
  yee = W({
    "pixelRatio.js"() {
      "use strict";

      I(), Jt(), Ct(), we(), $Yc = class extends Ee {
        constructor(e) {
          super(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._listener = () => this._handleChange(e, !0), this._mediaQueryList = null, this._handleChange(e, !1);
        }
        _handleChange(e, t) {
          this._mediaQueryList?.removeEventListener("change", this._listener), this._mediaQueryList = e.matchMedia(`(resolution: ${e.devicePixelRatio}dppx)`), this._mediaQueryList.addEventListener("change", this._listener), t && this._onDidChange.fire();
        }
      }, HYc = class extends Ee {
        constructor(e) {
          super(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._value = this._getPixelRatio(e);
          const t = this._register(new $Yc(e));
          this._register(t.onDidChange(() => {
            this._value = this._getPixelRatio(e), this._onDidChange.fire(this._value);
          }));
        }
        get value() {
          return this._value;
        }
        _getPixelRatio(e) {
          const t = document.createElement("canvas").getContext("2d"),
            n = e.devicePixelRatio || 1,
            i = t.webkitBackingStorePixelRatio || t.mozBackingStorePixelRatio || t.msBackingStorePixelRatio || t.oBackingStorePixelRatio || t.backingStorePixelRatio || 1;
          return n / i;
        }
      }, WYc = class {
        constructor() {
          this.mapWindowIdToPixelRatioMonitor = new Map();
        }
        _getOrCreatePixelRatioMonitor(e) {
          const t = CU(e);
          let n = this.mapWindowIdToPixelRatioMonitor.get(t);
          if (!n) {
            n = $O(new HYc(e)), this.mapWindowIdToPixelRatioMonitor.set(t, n);
            const i = $O(WSi(({
              vscodeWindowId: r
            }) => {
              r === t && (i.dispose(), n?.dispose(), this.mapWindowIdToPixelRatioMonitor.delete(t));
            }));
          }
          return n;
        }
        getInstance(e) {
          return this._getOrCreatePixelRatioMonitor(e);
        }
      }, M5 = new WYc();
    }
  });
function $Gg(e, t, n) {
  new jYc(t, n).read(e);
}
var GYc,
  jYc,
  HGg = W({
    "charWidthReader.js"() {
      "use strict";

      I(), NY(), GYc = class {
        constructor(e, t) {
          this.chr = e, this.type = t, this.width = 0;
        }
        fulfill(e) {
          this.width = e;
        }
      }, jYc = class cYm {
        constructor(t, n) {
          this._bareFontInfo = t, this._requests = n, this._container = null, this._testElements = null;
        }
        read(t) {
          this._createDomElements(), t.document.body.appendChild(this._container), this._readFromDomElements(), this._container?.remove(), this._container = null, this._testElements = null;
        }
        _createDomElements() {
          const t = document.createElement("div");
          t.style.position = "absolute", t.style.top = "-50000px", t.style.width = "50000px";
          const n = document.createElement("div");
          v2(n, this._bareFontInfo), t.appendChild(n);
          const i = document.createElement("div");
          v2(i, this._bareFontInfo), i.style.fontWeight = "bold", t.appendChild(i);
          const r = document.createElement("div");
          v2(r, this._bareFontInfo), r.style.fontStyle = "italic", t.appendChild(r);
          const s = [];
          for (const o of this._requests) {
            let a;
            o.type === 0 && (a = n), o.type === 2 && (a = i), o.type === 1 && (a = r), a.appendChild(document.createElement("br"));
            const c = document.createElement("span");
            cYm._render(c, o), a.appendChild(c), s.push(c);
          }
          this._container = t, this._testElements = s;
        }
        static _render(t, n) {
          if (n.chr === " ") {
            let i = "\xA0";
            for (let r = 0; r < 8; r++) i += i;
            t.innerText = i;
          } else {
            let i = n.chr;
            for (let r = 0; r < 8; r++) i += i;
            t.textContent = i;
          }
        }
        _readFromDomElements() {
          for (let t = 0, n = this._requests.length; t < n; t++) {
            const i = this._requests[t],
              r = this._testElements[t];
            i.fulfill(r.offsetWidth / 256);
          }
        }
      };
    }
  }),
  Cue,
  ACi = W({
    "editorZoom.js"() {
      "use strict";

      I(), Ct(), Cue = new class {
        constructor() {
          this._zoomLevel = 0, this._onDidChangeZoomLevel = new be(), this.onDidChangeZoomLevel = this._onDidChangeZoomLevel.event;
        }
        getZoomLevel() {
          return this._zoomLevel;
        }
        setZoomLevel(e) {
          e = Math.min(Math.max(-5, e), 20), this._zoomLevel !== e && (this._zoomLevel = e, this._onDidChangeZoomLevel.fire(this._zoomLevel));
        }
      }();
    }
  }),
  Kcs,
  Rft,
  Tue,
  Ycs,
  RCi,
  e0e = W({
    "fontInfo.js"() {
      "use strict";

      I(), qn(), d1(), ACi(), Kcs = Di ? 1.5 : 1.35, Rft = 8, Tue = class Kni {
        constructor(t) {
          this._bareFontInfoBrand = void 0, this.pixelRatio = t.pixelRatio, this.fontFamily = String(t.fontFamily), this.fontWeight = String(t.fontWeight), this.fontSize = t.fontSize, this.fontFeatureSettings = t.fontFeatureSettings, this.fontVariationSettings = t.fontVariationSettings, this.lineHeight = t.lineHeight | 0, this.letterSpacing = t.letterSpacing;
        }
        static createFromValidatedSettings(t, n, i) {
          const r = t.get(51),
            s = t.get(55),
            o = t.get(54),
            a = t.get(53),
            c = t.get(56),
            l = t.get(68),
            u = t.get(65);
          return Kni._create(r, s, o, a, c, l, u, n, i);
        }
        static createFromRawSettings(t, n, i = !1) {
          const r = xY.fontFamily.validate(t.fontFamily),
            s = xY.fontWeight.validate(t.fontWeight),
            o = xY.fontSize.validate(t.fontSize),
            a = xY.fontLigatures2.validate(t.fontLigatures),
            c = xY.fontVariations.validate(t.fontVariations),
            l = xY.lineHeight.validate(t.lineHeight),
            u = xY.letterSpacing.validate(t.letterSpacing);
          return Kni._create(r, s, o, a, c, l, u, n, i);
        }
        static _create(t, n, i, r, s, o, a, c, l) {
          o === 0 ? o = Kcs * i : o < Rft && (o = o * i), o = Math.round(o), o < Rft && (o = Rft);
          const u = 1 + (l ? 0 : Cue.getZoomLevel() * .1);
          return i *= u, o *= u, s === ywi.TRANSLATE && (n === "normal" || n === "bold" ? s = ywi.OFF : (s = `'wght' ${parseInt(n, 10)}`, n = "normal")), new Kni({
            pixelRatio: c,
            fontFamily: t,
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
          const t = _A.fontFamily,
            n = Kni._wrapInQuotes(this.fontFamily);
          return t && this.fontFamily !== t ? `${n}, ${t}` : n;
        }
        static _wrapInQuotes(t) {
          return /[,"']/.test(t) ? t : /[+ ]/.test(t) ? `"${t}"` : t;
        }
      }, Ycs = 2, RCi = class extends Tue {
        constructor(e, t) {
          super(e), this._editorStylingBrand = void 0, this.version = Ycs, this.isTrusted = t, this.isMonospace = e.isMonospace, this.typicalHalfwidthCharacterWidth = e.typicalHalfwidthCharacterWidth, this.typicalFullwidthCharacterWidth = e.typicalFullwidthCharacterWidth, this.canUseHalfwidthRightwardsArrow = e.canUseHalfwidthRightwardsArrow, this.spaceWidth = e.spaceWidth, this.middotWidth = e.middotWidth, this.wsmiddotWidth = e.wsmiddotWidth, this.maxDigitWidth = e.maxDigitWidth;
        }
        equals(e) {
          return this.fontFamily === e.fontFamily && this.fontWeight === e.fontWeight && this.fontSize === e.fontSize && this.fontFeatureSettings === e.fontFeatureSettings && this.fontVariationSettings === e.fontVariationSettings && this.lineHeight === e.lineHeight && this.letterSpacing === e.letterSpacing && this.typicalHalfwidthCharacterWidth === e.typicalHalfwidthCharacterWidth && this.typicalFullwidthCharacterWidth === e.typicalFullwidthCharacterWidth && this.canUseHalfwidthRightwardsArrow === e.canUseHalfwidthRightwardsArrow && this.spaceWidth === e.spaceWidth && this.middotWidth === e.middotWidth && this.wsmiddotWidth === e.wsmiddotWidth && this.maxDigitWidth === e.maxDigitWidth;
        }
      };
    }
  }),
  VYc,
  qYc,
  hve,
  Mft = W({
    "fontMeasurements.js"() {
      "use strict";

      I(), Jt(), yee(), Ct(), we(), HGg(), d1(), e0e(), VYc = class extends Ee {
        constructor() {
          super(...arguments), this._cache = new Map(), this._evictUntrustedReadingsTimeout = -1, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event;
        }
        dispose() {
          this._evictUntrustedReadingsTimeout !== -1 && (clearTimeout(this._evictUntrustedReadingsTimeout), this._evictUntrustedReadingsTimeout = -1), super.dispose();
        }
        clearAllFontInfos() {
          this._cache.clear(), this._onDidChange.fire();
        }
        _ensureCache(e) {
          const t = CU(e);
          let n = this._cache.get(t);
          return n || (n = new qYc(), this._cache.set(t, n)), n;
        }
        _writeToCache(e, t, n) {
          this._ensureCache(e).put(t, n), !n.isTrusted && this._evictUntrustedReadingsTimeout === -1 && (this._evictUntrustedReadingsTimeout = e.setTimeout(() => {
            this._evictUntrustedReadingsTimeout = -1, this._evictUntrustedReadings(e);
          }, 5e3));
        }
        _evictUntrustedReadings(e) {
          const t = this._ensureCache(e),
            n = t.getValues();
          let i = !1;
          for (const r of n) r.isTrusted || (i = !0, t.remove(r));
          i && this._onDidChange.fire();
        }
        serializeFontInfo(e) {
          return this._ensureCache(e).getValues().filter(n => n.isTrusted);
        }
        restoreFontInfo(e, t) {
          for (const n of t) {
            if (n.version !== Ycs) continue;
            const i = new RCi(n, !1);
            this._writeToCache(e, i, i);
          }
        }
        readFontInfo(e, t) {
          const n = this._ensureCache(e);
          if (!n.has(t)) {
            let i = this._actualReadFontInfo(e, t);
            (i.typicalHalfwidthCharacterWidth <= 2 || i.typicalFullwidthCharacterWidth <= 2 || i.spaceWidth <= 2 || i.maxDigitWidth <= 2) && (i = new RCi({
              pixelRatio: M5.getInstance(e).value,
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
            }, !1)), this._writeToCache(e, t, i);
          }
          return n.get(t);
        }
        _createRequest(e, t, n, i) {
          const r = new GYc(e, t);
          return n.push(r), i?.push(r), r;
        }
        _actualReadFontInfo(e, t) {
          const n = [],
            i = [],
            r = this._createRequest("n", 0, n, i),
            s = this._createRequest("\uFF4D", 0, n, null),
            o = this._createRequest(" ", 0, n, i),
            a = this._createRequest("0", 0, n, i),
            c = this._createRequest("1", 0, n, i),
            l = this._createRequest("2", 0, n, i),
            u = this._createRequest("3", 0, n, i),
            h = this._createRequest("4", 0, n, i),
            p = this._createRequest("5", 0, n, i),
            g = this._createRequest("6", 0, n, i),
            f = this._createRequest("7", 0, n, i),
            v = this._createRequest("8", 0, n, i),
            b = this._createRequest("9", 0, n, i),
            y = this._createRequest("\u2192", 0, n, i),
            w = this._createRequest("\uFFEB", 0, n, null),
            E = this._createRequest("\xB7", 0, n, i),
            x = this._createRequest("\u2E31", 0, n, null),
            A = "|/-_ilm%";
          for (let F = 0, H = A.length; F < H; F++) this._createRequest(A.charAt(F), 0, n, i), this._createRequest(A.charAt(F), 1, n, i), this._createRequest(A.charAt(F), 2, n, i);
          $Gg(e, t, n);
          const M = Math.max(a.width, c.width, l.width, u.width, h.width, p.width, g.width, f.width, v.width, b.width);
          let D = t.fontFeatureSettings === H9e.OFF;
          const L = i[0].width;
          for (let F = 1, H = i.length; D && F < H; F++) {
            const B = L - i[F].width;
            if (B < -.001 || B > .001) {
              D = !1;
              break;
            }
          }
          let O = !0;
          return D && w.width !== L && (O = !1), w.width > y.width && (O = !1), new RCi({
            pixelRatio: M5.getInstance(e).value,
            fontFamily: t.fontFamily,
            fontWeight: t.fontWeight,
            fontSize: t.fontSize,
            fontFeatureSettings: t.fontFeatureSettings,
            fontVariationSettings: t.fontVariationSettings,
            lineHeight: t.lineHeight,
            letterSpacing: t.letterSpacing,
            isMonospace: D,
            typicalHalfwidthCharacterWidth: r.width,
            typicalFullwidthCharacterWidth: s.width,
            canUseHalfwidthRightwardsArrow: O,
            spaceWidth: o.width,
            middotWidth: E.width,
            wsmiddotWidth: x.width,
            maxDigitWidth: M
          }, !0);
        }
      }, qYc = class {
        constructor() {
          this._keys = Object.create(null), this._values = Object.create(null);
        }
        has(e) {
          const t = e.getId();
          return !!this._values[t];
        }
        get(e) {
          const t = e.getId();
          return this._values[t];
        }
        put(e, t) {
          const n = e.getId();
          this._keys[n] = e, this._values[n] = t;
        }
        remove(e) {
          const t = e.getId();
          delete this._keys[t], delete this._values[t];
        }
        getValues() {
          return Object.keys(this._keys).map(e => this._values[e]);
        }
      }, hve = new VYc();
    }
  });
function pve(e, t) {
  Zyn.items.push(new Zyn(e, t));
}
function OY(e, t) {
  pve(e, (n, i, r) => {
    if (typeof n < "u") {
      for (const [s, o] of t) if (n === s) {
        r(e, o);
        return;
      }
    }
  });
}
function WGg(e) {
  Zyn.items.forEach(t => t.apply(e));
}
var Xcs,
  Zyn,
  zYc,
  KYc = W({
    "migrateOptions.js"() {
      "use strict";

      I(), Xcs = class sPr {
        constructor(t, n) {
          this.key = t, this.migrate = n;
        }
        apply(t) {
          const n = sPr._read(t, this.key),
            i = s => sPr._read(t, s),
            r = (s, o) => sPr._write(t, s, o);
          this.migrate(n, i, r);
        }
        static _read(t, n) {
          if (typeof t > "u") return;
          const i = n.indexOf(".");
          if (i >= 0) {
            const r = n.substring(0, i);
            return this._read(t[r], n.substring(i + 1));
          }
          return t[n];
        }
        static _write(t, n, i) {
          const r = n.indexOf(".");
          if (r >= 0) {
            const s = n.substring(0, r);
            t[s] = t[s] || {}, this._write(t[s], n.substring(r + 1), i);
            return;
          }
          t[n] = i;
        }
      }, Xcs.items = [], Zyn = Xcs, OY("wordWrap", [[!0, "on"], [!1, "off"]]), OY("lineNumbers", [[!0, "on"], [!1, "off"]]), OY("cursorBlinking", [["visible", "solid"]]), OY("renderWhitespace", [[!0, "boundary"], [!1, "none"]]), OY("renderLineHighlight", [[!0, "line"], [!1, "none"]]), OY("acceptSuggestionOnEnter", [[!0, "on"], [!1, "off"]]), OY("tabCompletion", [[!1, "off"], [!0, "onlySnippets"]]), OY("hover", [[!0, {
        enabled: !0
      }], [!1, {
        enabled: !1
      }]]), OY("parameterHints", [[!0, {
        enabled: !0
      }], [!1, {
        enabled: !1
      }]]), OY("autoIndent", [[!1, "advanced"], [!0, "full"]]), OY("matchBrackets", [[!0, "always"], [!1, "never"]]), OY("renderFinalNewline", [[!0, "on"], [!1, "off"]]), OY("cursorSmoothCaretAnimation", [[!0, "on"], [!1, "off"]]), OY("occurrencesHighlight", [[!0, "singleFile"], [!1, "off"]]), OY("wordBasedSuggestions", [[!0, "matchingDocuments"], [!1, "off"]]), OY("defaultColorDecorators", [[!0, "auto"], [!1, "never"]]), pve("autoClosingBrackets", (e, t, n) => {
        e === !1 && (n("autoClosingBrackets", "never"), typeof t("autoClosingQuotes") > "u" && n("autoClosingQuotes", "never"), typeof t("autoSurround") > "u" && n("autoSurround", "never"));
      }), pve("renderIndentGuides", (e, t, n) => {
        typeof e < "u" && (n("renderIndentGuides", void 0), typeof t("guides.indentation") > "u" && n("guides.indentation", !!e));
      }), pve("highlightActiveIndentGuide", (e, t, n) => {
        typeof e < "u" && (n("highlightActiveIndentGuide", void 0), typeof t("guides.highlightActiveIndentation") > "u" && n("guides.highlightActiveIndentation", !!e));
      }), zYc = {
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
      }, pve("suggest.filteredTypes", (e, t, n) => {
        if (e && typeof e == "object") {
          for (const i of Object.entries(zYc)) e[i[0]] === !1 && typeof t(`suggest.${i[1]}`) > "u" && n(`suggest.${i[1]}`, !1);
          n("suggest.filteredTypes", void 0);
        }
      }), pve("quickSuggestions", (e, t, n) => {
        if (typeof e == "boolean") {
          const i = e ? "on" : "off";
          n("quickSuggestions", {
            comments: i,
            strings: i,
            other: i
          });
        }
      }), pve("experimental.stickyScroll.enabled", (e, t, n) => {
        typeof e == "boolean" && (n("experimental.stickyScroll.enabled", void 0), typeof t("stickyScroll.enabled") > "u" && n("stickyScroll.enabled", e));
      }), pve("experimental.stickyScroll.maxLineCount", (e, t, n) => {
        typeof e == "number" && (n("experimental.stickyScroll.maxLineCount", void 0), typeof t("stickyScroll.maxLineCount") > "u" && n("stickyScroll.maxLineCount", e));
      }), pve("codeActionsOnSave", (e, t, n) => {
        if (e && typeof e == "object") {
          let i = !1;
          const r = {};
          for (const s of Object.entries(e)) typeof s[1] == "boolean" ? (i = !0, r[s[0]] = s[1] ? "explicit" : "never") : r[s[0]] = s[1];
          i && n("codeActionsOnSave", r);
        }
      }), pve("codeActionWidget.includeNearbyQuickfixes", (e, t, n) => {
        typeof e == "boolean" && (n("codeActionWidget.includeNearbyQuickfixes", void 0), typeof t("codeActionWidget.includeNearbyQuickFixes") > "u" && n("codeActionWidget.includeNearbyQuickFixes", e));
      }), pve("lightbulb.enabled", (e, t, n) => {
        typeof e == "boolean" && n("lightbulb.enabled", e ? void 0 : "off");
      }), pve("inlineSuggest.edits.codeShifting", (e, t, n) => {
        typeof e == "boolean" && (n("inlineSuggest.edits.codeShifting", void 0), n("inlineSuggest.edits.allowCodeShifting", e ? "always" : "never"));
      });
    }
  }),
  YYc,
  t0e,
  Qyn = W({
    "tabFocus.js"() {
      "use strict";

      I(), Ct(), YYc = class {
        constructor() {
          this._tabFocus = !1, this._onDidChangeTabFocus = new be(), this.onDidChangeTabFocus = this._onDidChangeTabFocus.event;
        }
        getTabFocusMode() {
          return this._tabFocus;
        }
        setTabFocusMode(e) {
          this._tabFocus = e, this._onDidChangeTabFocus.fire(this._tabFocus);
        }
      }, t0e = new YYc();
    }
  });
function GGg(e) {
  let t = 0;
  for (; e;) e = Math.floor(e / 10), t++;
  return t || 1;
}
function jGg() {
  let e = "";
  return !rue && !LUc && (e += "no-user-select "), rue && (e += "no-minimap-shadow ", e += "enable-user-select "), Di && (e += "mac "), e;
}
function XYc(e) {
  const t = lu(e);
  return WGg(t), t;
}