Njg = W({
    "linesDecorations.js"() {
      "use strict";

      I(), Ljg(), Dls(), pZc = class extends Mls {
        constructor(e) {
          super(), this._context = e;
          const n = this._context.configuration.options.get(151);
          this._decorationsLeft = n.decorationsLeft, this._decorationsWidth = n.decorationsWidth, this._renderResult = null, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), this._renderResult = null, super.dispose();
        }
        onConfigurationChanged(e) {
          const n = this._context.configuration.options.get(151);
          return this._decorationsLeft = n.decorationsLeft, this._decorationsWidth = n.decorationsWidth, !0;
        }
        onDecorationsChanged(e) {
          return !0;
        }
        onFlushed(e) {
          return !0;
        }
        onLinesChanged(e) {
          return !0;
        }
        onLinesDeleted(e) {
          return !0;
        }
        onLinesInserted(e) {
          return !0;
        }
        onScrollChanged(e) {
          return e.scrollTopChanged;
        }
        onZonesChanged(e) {
          return !0;
        }
        _getDecorations(e) {
          const t = e.getDecorationsInViewport(),
            n = [];
          let i = 0;
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r],
              a = o.options.linesDecorationsClassName,
              c = o.options.zIndex;
            a && (n[i++] = new zCi(o.range.startLineNumber, o.range.endLineNumber, a, o.options.linesDecorationsTooltip ?? null, c));
            const l = o.options.firstLineDecorationClassName;
            l && (n[i++] = new zCi(o.range.startLineNumber, o.range.startLineNumber, l, o.options.linesDecorationsTooltip ?? null, c));
          }
          return n;
        }
        prepareRender(e) {
          const t = e.visibleRange.startLineNumber,
            n = e.visibleRange.endLineNumber,
            i = this._render(t, n, this._getDecorations(e)),
            r = this._decorationsLeft.toString(),
            s = this._decorationsWidth.toString(),
            o = '" style="left:' + r + "px;width:" + s + 'px;"></div>',
            a = [];
          for (let c = t; c <= n; c++) {
            const l = c - t,
              u = i[l].getDecorations();
            let h = "";
            for (const p of u) {
              let g = '<div class="cldr ' + p.className;
              p.tooltip !== null && (g += '" title="' + p.tooltip), g += o, h += g;
            }
            a[l] = h;
          }
          this._renderResult = a;
        }
        render(e, t) {
          return this._renderResult ? this._renderResult[t - e] : "";
        }
      };
    }
  }),
  Ojg = W({
    "margin.css"() {}
  }),
  YCi,
  Fls,
  mZc = W({
    "margin.js"() {
      "use strict";

      I(), Ojg(), II(), OU(), YCi = class tUa extends YW {
        constructor(t) {
          super(t);
          const n = this._context.configuration.options,
            i = n.get(151);
          this._canUseLayerHinting = !n.get(32), this._contentLeft = i.contentLeft, this._glyphMarginLeft = i.glyphMarginLeft, this._glyphMarginWidth = i.glyphMarginWidth, this._domNode = x_(document.createElement("div")), this._domNode.setClassName(tUa.OUTER_CLASS_NAME), this._domNode.setPosition("absolute"), this._domNode.setAttribute("role", "presentation"), this._domNode.setAttribute("aria-hidden", "true"), this._glyphMarginBackgroundDomNode = x_(document.createElement("div")), this._glyphMarginBackgroundDomNode.setClassName(tUa.CLASS_NAME), this._domNode.appendChild(this._glyphMarginBackgroundDomNode);
        }
        dispose() {
          super.dispose();
        }
        getDomNode() {
          return this._domNode;
        }
        onConfigurationChanged(t) {
          const n = this._context.configuration.options,
            i = n.get(151);
          return this._canUseLayerHinting = !n.get(32), this._contentLeft = i.contentLeft, this._glyphMarginLeft = i.glyphMarginLeft, this._glyphMarginWidth = i.glyphMarginWidth, !0;
        }
        onScrollChanged(t) {
          return super.onScrollChanged(t) || t.scrollTopChanged;
        }
        prepareRender(t) {}
        render(t) {
          this._domNode.setLayerHinting(this._canUseLayerHinting), this._domNode.setContain("strict");
          const n = t.scrollTop - t.bigNumbersDelta;
          this._domNode.setTop(-n);
          const i = Math.min(t.scrollHeight, 1e6);
          this._domNode.setHeight(i), this._domNode.setWidth(this._contentLeft), this._glyphMarginBackgroundDomNode.setLeft(this._glyphMarginLeft), this._glyphMarginBackgroundDomNode.setWidth(this._glyphMarginWidth), this._glyphMarginBackgroundDomNode.setHeight(i);
        }
      }, YCi.CLASS_NAME = "glyph-margin", YCi.OUTER_CLASS_NAME = "margin", Fls = YCi;
    }
  }),
  Fjg = W({
    "marginDecorations.css"() {}
  }),
  gZc,
  Bjg = W({
    "marginDecorations.js"() {
      "use strict";

      I(), Fjg(), Dls(), gZc = class extends Mls {
        constructor(e) {
          super(), this._context = e, this._renderResult = null, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), this._renderResult = null, super.dispose();
        }
        onConfigurationChanged(e) {
          return !0;
        }
        onDecorationsChanged(e) {
          return !0;
        }
        onFlushed(e) {
          return !0;
        }
        onLinesChanged(e) {
          return !0;
        }
        onLinesDeleted(e) {
          return !0;
        }
        onLinesInserted(e) {
          return !0;
        }
        onScrollChanged(e) {
          return e.scrollTopChanged;
        }
        onZonesChanged(e) {
          return !0;
        }
        _getDecorations(e) {
          const t = e.getDecorationsInViewport(),
            n = [];
          let i = 0;
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r],
              a = o.options.marginClassName,
              c = o.options.zIndex;
            a && (n[i++] = new zCi(o.range.startLineNumber, o.range.endLineNumber, a, null, c));
          }
          return n;
        }
        prepareRender(e) {
          const t = e.visibleRange.startLineNumber,
            n = e.visibleRange.endLineNumber,
            i = this._render(t, n, this._getDecorations(e)),
            r = [];
          for (let s = t; s <= n; s++) {
            const o = s - t,
              a = i[o].getDecorations();
            let c = "";
            for (const l of a) c += '<div class="cmdr ' + l.className + '" style=""></div>';
            r[o] = c;
          }
          this._renderResult = r;
        }
        render(e, t) {
          return this._renderResult ? this._renderResult[t - e] : "";
        }
      };
    }
  }),
  Ujg = W({
    "minimap.css"() {}
  }),
  fZc,
  vZc,
  _Zc = W({
    "minimapCharSheet.js"() {
      "use strict";

      I(), fZc = (() => {
        const e = [];
        for (let t = 32; t <= 126; t++) e.push(t);
        return e.push(65533), e;
      })(), vZc = (e, t) => (e -= 32, e < 0 || e > 96 ? t <= 2 ? (e + 96) % 96 : 95 : e);
    }
  }),
  Bls,
  $jg = W({
    "minimapCharRenderer.js"() {
      "use strict";

      I(), _Zc(), aN(), Bls = class nUa {
        constructor(t, n) {
          this.scale = n, this._minimapCharRendererBrand = void 0, this.charDataNormal = nUa.soften(t, 12 / 15), this.charDataLight = nUa.soften(t, 50 / 60);
        }
        static soften(t, n) {
          const i = new Uint8ClampedArray(t.length);
          for (let r = 0, s = t.length; r < s; r++) i[r] = mki(t[r] * n);
          return i;
        }
        renderChar(t, n, i, r, s, o, a, c, l, u, h) {
          const p = 1 * this.scale,
            g = 2 * this.scale,
            f = h ? 1 : g;
          if (n + p > t.width || i + f > t.height) {
            console.warn("bad render request outside image data");
            return;
          }
          const v = u ? this.charDataLight : this.charDataNormal,
            b = vZc(r, l),
            y = t.width * 4,
            w = a.r,
            E = a.g,
            x = a.b,
            A = s.r - w,
            M = s.g - E,
            D = s.b - x,
            L = Math.max(o, c),
            O = t.data;
          let F = b * p * g,
            H = i * y + n * 4;
          for (let B = 0; B < f; B++) {
            let G = H;
            for (let j = 0; j < p; j++) {
              const q = v[F++] / 255 * (o / 255);
              O[G++] = w + A * q, O[G++] = E + M * q, O[G++] = x + D * q, O[G++] = L;
            }
            H += y;
          }
        }
        blockRenderChar(t, n, i, r, s, o, a, c) {
          const l = 1 * this.scale,
            u = 2 * this.scale,
            h = c ? 1 : u;
          if (n + l > t.width || i + h > t.height) {
            console.warn("bad render request outside image data");
            return;
          }
          const p = t.width * 4,
            g = .5 * (s / 255),
            f = o.r,
            v = o.g,
            b = o.b,
            y = r.r - f,
            w = r.g - v,
            E = r.b - b,
            x = f + y * g,
            A = v + w * g,
            M = b + E * g,
            D = Math.max(s, a),
            L = t.data;
          let O = i * p + n * 4;
          for (let F = 0; F < h; F++) {
            let H = O;
            for (let B = 0; B < l; B++) L[H++] = x, L[H++] = A, L[H++] = M, L[H++] = D;
            O += p;
          }
        }
      };
    }
  }),
  Uls,
  $ls,
  Hls,
  Hjg = W({
    "minimapPreBaked.js"() {
      "use strict";

      I(), r$(), Uls = {
        0: 0,
        1: 1,
        2: 2,
        3: 3,
        4: 4,
        5: 5,
        6: 6,
        7: 7,
        8: 8,
        9: 9,
        A: 10,
        B: 11,
        C: 12,
        D: 13,
        E: 14,
        F: 15
      }, $ls = e => {
        const t = new Uint8ClampedArray(e.length / 2);
        for (let n = 0; n < e.length; n += 2) t[n >> 1] = Uls[e[n]] << 4 | Uls[e[n + 1]] & 15;
        return t;
      }, Hls = {
        1: f6(() => $ls("0000511D6300CF609C709645A78432005642574171487021003C451900274D35D762755E8B629C5BA856AF57BA649530C167D1512A272A3F6038604460398526BCA2A968DB6F8957C768BE5FBE2FB467CF5D8D5B795DC7625B5DFF50DE64C466DB2FC47CD860A65E9A2EB96CB54CE06DA763AB2EA26860524D3763536601005116008177A8705E53AB738E6A982F88BAA35B5F5B626D9C636B449B737E5B7B678598869A662F6B5B8542706C704C80736A607578685B70594A49715A4522E792")),
        2: f6(() => $ls("000000000000000055394F383D2800008B8B1F210002000081B1CBCBCC820000847AAF6B9AAF2119BE08B8881AD60000A44FD07DCCF107015338130C00000000385972265F390B406E2437634B4B48031B12B8A0847000001E15B29A402F0000000000004B33460B00007A752C2A0000000000004D3900000084394B82013400ABA5CFC7AD9C0302A45A3E5A98AB000089A43382D97900008BA54AA087A70A0248A6A7AE6DBE0000BF6F94987EA40A01A06DCFA7A7A9030496C32F77891D0000A99FB1A0AFA80603B29AB9CA75930D010C0948354D3900000C0948354F37460D0028BE673D8400000000AF9D7B6E00002B007AA8933400007AA642675C2700007984CFB9C3985B768772A8A6B7B20000CAAECAAFC4B700009F94A6009F840009D09F9BA4CA9C0000CC8FC76DC87F0000C991C472A2000000A894A48CA7B501079BA2C9C69BA20000B19A5D3FA89000005CA6009DA2960901B0A7F0669FB200009D009E00B7890000DAD0F5D092820000D294D4C48BD10000B5A7A4A3B1A50402CAB6CBA6A2000000B5A7A4A3B1A8044FCDADD19D9CB00000B7778F7B8AAE0803C9AB5D3F5D3F00009EA09EA0BAB006039EA0989A8C7900009B9EF4D6B7C00000A9A7816CACA80000ABAC84705D3F000096DA635CDC8C00006F486F266F263D4784006124097B00374F6D2D6D2D6D4A3A95872322000000030000000000008D8939130000000000002E22A5C9CBC70600AB25C0B5C9B400061A2DB04CA67001082AA6BEBEBFC606002321DACBC19E03087AA08B6768380000282FBAC0B8CA7A88AD25BBA5A29900004C396C5894A6000040485A6E356E9442A32CD17EADA70000B4237923628600003E2DE9C1D7B500002F25BBA5A2990000231DB6AFB4A804023025C0B5CAB588062B2CBDBEC0C706882435A75CA20000002326BD6A82A908048B4B9A5A668000002423A09CB4BB060025259C9D8A7900001C1FCAB2C7C700002A2A9387ABA200002626A4A47D6E9D14333163A0C87500004B6F9C2D643A257049364936493647358A34438355497F1A0000A24C1D590000D38DFFBDD4CD3126"))
      };
    }
  }),
  bZc,
  Wjg = W({
    "minimapCharRendererFactory.js"() {
      "use strict";

      I(), $jg(), _Zc(), Hjg(), aN(), bZc = class aPr {
        static create(t, n) {
          if (this.lastCreated && t === this.lastCreated.scale && n === this.lastFontFamily) return this.lastCreated;
          let i;
          return Hls[t] ? i = new Bls(Hls[t](), t) : i = aPr.createFromSampleData(aPr.createSampleData(n).data, t), this.lastFontFamily = n, this.lastCreated = i, i;
        }
        static createSampleData(t) {
          const n = document.createElement("canvas"),
            i = n.getContext("2d");
          n.style.height = "16px", n.height = 16, n.width = 960, n.style.width = "960px", i.fillStyle = "#ffffff", i.font = `bold 16px ${t}`, i.textBaseline = "middle";
          let r = 0;
          for (const s of fZc) i.fillText(String.fromCharCode(s), r, 16 / 2), r += 10;
          return i.getImageData(0, 0, 960, 16);
        }
        static createFromSampleData(t, n) {
          if (t.length !== 61440) throw new Error("Unexpected source in MinimapCharRenderer");
          const r = aPr._downsample(t, n);
          return new Bls(r, n);
        }
        static _downsampleChar(t, n, i, r, s) {
          const o = 1 * s,
            a = 2 * s;
          let c = r,
            l = 0;
          for (let u = 0; u < a; u++) {
            const h = u / a * 16,
              p = (u + 1) / a * 16;
            for (let g = 0; g < o; g++) {
              const f = g / o * 10,
                v = (g + 1) / o * 10;
              let b = 0,
                y = 0;
              for (let E = h; E < p; E++) {
                const x = n + Math.floor(E) * 3840,
                  A = 1 - (E - Math.floor(E));
                for (let M = f; M < v; M++) {
                  const D = 1 - (M - Math.floor(M)),
                    L = x + Math.floor(M) * 4,
                    O = D * A;
                  y += O, b += t[L] * t[L + 3] / 255 * O;
                }
              }
              const w = b / y;
              l = Math.max(l, w), i[c++] = mki(w);
            }
          }
          return l;
        }
        static _downsample(t, n) {
          const i = 2 * n * 1 * n,
            r = i * 96,
            s = new Uint8ClampedArray(r);
          let o = 0,
            a = 0,
            c = 0;
          for (let l = 0; l < 96; l++) c = Math.max(c, this._downsampleChar(t, a, s, o, n)), o += i, a += 40;
          if (c > 0) {
            const l = 255 / c;
            for (let u = 0; u < r; u++) s[u] *= l;
          }
          return s;
        }
      };
    }
  }),
  m5t,
  yZc,
  Wls,
  $ft = W({
    "fonts.js"() {
      "use strict";

      I(), ro(), qn(), m5t = Ho ? '"Segoe WPC", "Segoe UI", sans-serif' : Di ? "-apple-system, BlinkMacSystemFont, sans-serif" : 'system-ui, "Ubuntu", "Droid Sans", sans-serif', yZc = async () => {
        try {
          return [...(await rn.queryLocalFonts())].map(i => i.family);
        } catch (e) {
          return console.error(`Failed to query fonts: ${e}`), [];
        }
      }, Wls = async () => IFt ? (await yZc()).map(n => ({
        body: `${n}`
      })) : [];
    }
  }),
  SZc,
  kZc,
  Gls,
  wZc,
  XCi,
  jls,
  Vls,
  CZc,
  qls,
  TZc,
  EZc,
  zls