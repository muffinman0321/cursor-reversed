Hp1 = L({
    "linesDecorations.js"() {
      "use strict";

      E(), $p1(), nZo(), doh = class extends tZo {
        constructor(t) {
          super(), this._context = t;
          const n = this._context.configuration.options.get(151);
          this._decorationsLeft = n.decorationsLeft, this._decorationsWidth = n.decorationsWidth, this._renderResult = null, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), this._renderResult = null, super.dispose();
        }
        onConfigurationChanged(t) {
          const n = this._context.configuration.options.get(151);
          return this._decorationsLeft = n.decorationsLeft, this._decorationsWidth = n.decorationsWidth, !0;
        }
        onDecorationsChanged(t) {
          return !0;
        }
        onFlushed(t) {
          return !0;
        }
        onLinesChanged(t) {
          return !0;
        }
        onLinesDeleted(t) {
          return !0;
        }
        onLinesInserted(t) {
          return !0;
        }
        onScrollChanged(t) {
          return t.scrollTopChanged;
        }
        onZonesChanged(t) {
          return !0;
        }
        _getDecorations(t) {
          const e = t.getDecorationsInViewport(),
            n = [];
          let i = 0;
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r],
              a = o.options.linesDecorationsClassName,
              l = o.options.zIndex;
            a && (n[i++] = new uRr(o.range.startLineNumber, o.range.endLineNumber, a, o.options.linesDecorationsTooltip ?? null, l));
            const c = o.options.firstLineDecorationClassName;
            c && (n[i++] = new uRr(o.range.startLineNumber, o.range.startLineNumber, c, o.options.linesDecorationsTooltip ?? null, l));
          }
          return n;
        }
        prepareRender(t) {
          const e = t.visibleRange.startLineNumber,
            n = t.visibleRange.endLineNumber,
            i = this._render(e, n, this._getDecorations(t)),
            r = this._decorationsLeft.toString(),
            s = this._decorationsWidth.toString(),
            o = '" style="left:' + r + "px;width:" + s + 'px;"></div>',
            a = [];
          for (let l = e; l <= n; l++) {
            const c = l - e,
              u = i[c].getDecorations();
            let d = "";
            for (const h of u) {
              let p = '<div class="cldr ' + h.className;
              h.tooltip !== null && (p += '" title="' + h.tooltip), p += o, d += p;
            }
            a[c] = d;
          }
          this._renderResult = a;
        }
        render(t, e) {
          return this._renderResult ? this._renderResult[e - t] : "";
        }
      };
    }
  }),
  Wp1 = L({
    "margin.css"() {}
  }),
  hRr,
  lZo,
  hoh = L({
    "margin.js"() {
      "use strict";

      E(), Wp1(), uF(), Ez(), hRr = class Wgu extends SZ {
        constructor(e) {
          super(e);
          const n = this._context.configuration.options,
            i = n.get(151);
          this._canUseLayerHinting = !n.get(32), this._contentLeft = i.contentLeft, this._glyphMarginLeft = i.glyphMarginLeft, this._glyphMarginWidth = i.glyphMarginWidth, this._domNode = I0(document.createElement("div")), this._domNode.setClassName(Wgu.OUTER_CLASS_NAME), this._domNode.setPosition("absolute"), this._domNode.setAttribute("role", "presentation"), this._domNode.setAttribute("aria-hidden", "true"), this._glyphMarginBackgroundDomNode = I0(document.createElement("div")), this._glyphMarginBackgroundDomNode.setClassName(Wgu.CLASS_NAME), this._domNode.appendChild(this._glyphMarginBackgroundDomNode);
        }
        dispose() {
          super.dispose();
        }
        getDomNode() {
          return this._domNode;
        }
        onConfigurationChanged(e) {
          const n = this._context.configuration.options,
            i = n.get(151);
          return this._canUseLayerHinting = !n.get(32), this._contentLeft = i.contentLeft, this._glyphMarginLeft = i.glyphMarginLeft, this._glyphMarginWidth = i.glyphMarginWidth, !0;
        }
        onScrollChanged(e) {
          return super.onScrollChanged(e) || e.scrollTopChanged;
        }
        prepareRender(e) {}
        render(e) {
          this._domNode.setLayerHinting(this._canUseLayerHinting), this._domNode.setContain("strict");
          const n = e.scrollTop - e.bigNumbersDelta;
          this._domNode.setTop(-n);
          const i = Math.min(e.scrollHeight, 1e6);
          this._domNode.setHeight(i), this._domNode.setWidth(this._contentLeft), this._glyphMarginBackgroundDomNode.setLeft(this._glyphMarginLeft), this._glyphMarginBackgroundDomNode.setWidth(this._glyphMarginWidth), this._glyphMarginBackgroundDomNode.setHeight(i);
        }
      }, hRr.CLASS_NAME = "glyph-margin", hRr.OUTER_CLASS_NAME = "margin", lZo = hRr;
    }
  }),
  Gp1 = L({
    "marginDecorations.css"() {}
  }),
  poh,
  qp1 = L({
    "marginDecorations.js"() {
      "use strict";

      E(), Gp1(), nZo(), poh = class extends tZo {
        constructor(t) {
          super(), this._context = t, this._renderResult = null, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), this._renderResult = null, super.dispose();
        }
        onConfigurationChanged(t) {
          return !0;
        }
        onDecorationsChanged(t) {
          return !0;
        }
        onFlushed(t) {
          return !0;
        }
        onLinesChanged(t) {
          return !0;
        }
        onLinesDeleted(t) {
          return !0;
        }
        onLinesInserted(t) {
          return !0;
        }
        onScrollChanged(t) {
          return t.scrollTopChanged;
        }
        onZonesChanged(t) {
          return !0;
        }
        _getDecorations(t) {
          const e = t.getDecorationsInViewport(),
            n = [];
          let i = 0;
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r],
              a = o.options.marginClassName,
              l = o.options.zIndex;
            a && (n[i++] = new uRr(o.range.startLineNumber, o.range.endLineNumber, a, null, l));
          }
          return n;
        }
        prepareRender(t) {
          const e = t.visibleRange.startLineNumber,
            n = t.visibleRange.endLineNumber,
            i = this._render(e, n, this._getDecorations(t)),
            r = [];
          for (let s = e; s <= n; s++) {
            const o = s - e,
              a = i[o].getDecorations();
            let l = "";
            for (const c of a) l += '<div class="cmdr ' + c.className + '" style=""></div>';
            r[o] = l;
          }
          this._renderResult = r;
        }
        render(t, e) {
          return this._renderResult ? this._renderResult[e - t] : "";
        }
      };
    }
  }),
  zp1 = L({
    "minimap.css"() {}
  }),
  moh,
  foh,
  goh = L({
    "minimapCharSheet.js"() {
      "use strict";

      E(), moh = (() => {
        const t = [];
        for (let e = 32; e <= 126; e++) t.push(e);
        return t.push(65533), t;
      })(), foh = (t, e) => (t -= 32, t < 0 || t > 96 ? e <= 2 ? (t + 96) % 96 : 95 : t);
    }
  }),
  cZo,
  Vp1 = L({
    "minimapCharRenderer.js"() {
      "use strict";

      E(), goh(), Sz(), cZo = class Ggu {
        constructor(e, n) {
          this.scale = n, this._minimapCharRendererBrand = void 0, this.charDataNormal = Ggu.soften(e, 12 / 15), this.charDataLight = Ggu.soften(e, 50 / 60);
        }
        static soften(e, n) {
          const i = new Uint8ClampedArray(e.length);
          for (let r = 0, s = e.length; r < s; r++) i[r] = VIr(e[r] * n);
          return i;
        }
        renderChar(e, n, i, r, s, o, a, l, c, u, d) {
          const h = 1 * this.scale,
            p = 2 * this.scale,
            f = d ? 1 : p;
          if (n + h > e.width || i + f > e.height) {
            console.warn("bad render request outside image data");
            return;
          }
          const g = u ? this.charDataLight : this.charDataNormal,
            _ = foh(r, c),
            b = e.width * 4,
            y = a.r,
            S = a.g,
            k = a.b,
            w = s.r - y,
            T = s.g - S,
            I = s.b - k,
            A = Math.max(o, l),
            P = e.data;
          let M = _ * h * p,
            N = i * b + n * 4;
          for (let O = 0; O < f; O++) {
            let U = N;
            for (let j = 0; j < h; j++) {
              const $ = g[M++] / 255 * (o / 255);
              P[U++] = y + w * $, P[U++] = S + T * $, P[U++] = k + I * $, P[U++] = A;
            }
            N += b;
          }
        }
        blockRenderChar(e, n, i, r, s, o, a, l) {
          const c = 1 * this.scale,
            u = 2 * this.scale,
            d = l ? 1 : u;
          if (n + c > e.width || i + d > e.height) {
            console.warn("bad render request outside image data");
            return;
          }
          const h = e.width * 4,
            p = .5 * (s / 255),
            f = o.r,
            g = o.g,
            _ = o.b,
            b = r.r - f,
            y = r.g - g,
            S = r.b - _,
            k = f + b * p,
            w = g + y * p,
            T = _ + S * p,
            I = Math.max(s, a),
            A = e.data;
          let P = i * h + n * 4;
          for (let M = 0; M < d; M++) {
            let N = P;
            for (let O = 0; O < c; O++) A[N++] = k, A[N++] = w, A[N++] = T, A[N++] = I;
            P += h;
          }
        }
      };
    }
  }),
  uZo,
  dZo,
  hZo,
  Kp1 = L({
    "minimapPreBaked.js"() {
      "use strict";

      E(), Nse(), uZo = {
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
      }, dZo = t => {
        const e = new Uint8ClampedArray(t.length / 2);
        for (let n = 0; n < t.length; n += 2) e[n >> 1] = uZo[t[n]] << 4 | uZo[t[n + 1]] & 15;
        return e;
      }, hZo = {
        1: aZ(() => dZo("0000511D6300CF609C709645A78432005642574171487021003C451900274D35D762755E8B629C5BA856AF57BA649530C167D1512A272A3F6038604460398526BCA2A968DB6F8957C768BE5FBE2FB467CF5D8D5B795DC7625B5DFF50DE64C466DB2FC47CD860A65E9A2EB96CB54CE06DA763AB2EA26860524D3763536601005116008177A8705E53AB738E6A982F88BAA35B5F5B626D9C636B449B737E5B7B678598869A662F6B5B8542706C704C80736A607578685B70594A49715A4522E792")),
        2: aZ(() => dZo("000000000000000055394F383D2800008B8B1F210002000081B1CBCBCC820000847AAF6B9AAF2119BE08B8881AD60000A44FD07DCCF107015338130C00000000385972265F390B406E2437634B4B48031B12B8A0847000001E15B29A402F0000000000004B33460B00007A752C2A0000000000004D3900000084394B82013400ABA5CFC7AD9C0302A45A3E5A98AB000089A43382D97900008BA54AA087A70A0248A6A7AE6DBE0000BF6F94987EA40A01A06DCFA7A7A9030496C32F77891D0000A99FB1A0AFA80603B29AB9CA75930D010C0948354D3900000C0948354F37460D0028BE673D8400000000AF9D7B6E00002B007AA8933400007AA642675C2700007984CFB9C3985B768772A8A6B7B20000CAAECAAFC4B700009F94A6009F840009D09F9BA4CA9C0000CC8FC76DC87F0000C991C472A2000000A894A48CA7B501079BA2C9C69BA20000B19A5D3FA89000005CA6009DA2960901B0A7F0669FB200009D009E00B7890000DAD0F5D092820000D294D4C48BD10000B5A7A4A3B1A50402CAB6CBA6A2000000B5A7A4A3B1A8044FCDADD19D9CB00000B7778F7B8AAE0803C9AB5D3F5D3F00009EA09EA0BAB006039EA0989A8C7900009B9EF4D6B7C00000A9A7816CACA80000ABAC84705D3F000096DA635CDC8C00006F486F266F263D4784006124097B00374F6D2D6D2D6D4A3A95872322000000030000000000008D8939130000000000002E22A5C9CBC70600AB25C0B5C9B400061A2DB04CA67001082AA6BEBEBFC606002321DACBC19E03087AA08B6768380000282FBAC0B8CA7A88AD25BBA5A29900004C396C5894A6000040485A6E356E9442A32CD17EADA70000B4237923628600003E2DE9C1D7B500002F25BBA5A2990000231DB6AFB4A804023025C0B5CAB588062B2CBDBEC0C706882435A75CA20000002326BD6A82A908048B4B9A5A668000002423A09CB4BB060025259C9D8A7900001C1FCAB2C7C700002A2A9387ABA200002626A4A47D6E9D14333163A0C87500004B6F9C2D643A257049364936493647358A34438355497F1A0000A24C1D590000D38DFFBDD4CD3126"))
      };
    }
  }),
  voh,
  Yp1 = L({
    "minimapCharRendererFactory.js"() {
      "use strict";

      E(), Vp1(), goh(), Kp1(), Sz(), voh = class Zro {
        static create(e, n) {
          if (this.lastCreated && e === this.lastCreated.scale && n === this.lastFontFamily) return this.lastCreated;
          let i;
          return hZo[e] ? i = new cZo(hZo[e](), e) : i = Zro.createFromSampleData(Zro.createSampleData(n).data, e), this.lastFontFamily = n, this.lastCreated = i, i;
        }
        static createSampleData(e) {
          const n = document.createElement("canvas"),
            i = n.getContext("2d");
          n.style.height = "16px", n.height = 16, n.width = 960, n.style.width = "960px", i.fillStyle = "#ffffff", i.font = `bold 16px ${e}`, i.textBaseline = "middle";
          let r = 0;
          for (const s of moh) i.fillText(String.fromCharCode(s), r, 16 / 2), r += 10;
          return i.getImageData(0, 0, 960, 16);
        }
        static createFromSampleData(e, n) {
          if (e.length !== 61440) throw new Error("Unexpected source in MinimapCharRenderer");
          const r = Zro._downsample(e, n);
          return new cZo(r, n);
        }
        static _downsampleChar(e, n, i, r, s) {
          const o = 1 * s,
            a = 2 * s;
          let l = r,
            c = 0;
          for (let u = 0; u < a; u++) {
            const d = u / a * 16,
              h = (u + 1) / a * 16;
            for (let p = 0; p < o; p++) {
              const f = p / o * 10,
                g = (p + 1) / o * 10;
              let _ = 0,
                b = 0;
              for (let S = d; S < h; S++) {
                const k = n + Math.floor(S) * 3840,
                  w = 1 - (S - Math.floor(S));
                for (let T = f; T < g; T++) {
                  const I = 1 - (T - Math.floor(T)),
                    A = k + Math.floor(T) * 4,
                    P = I * w;
                  b += P, _ += e[A] * e[A + 3] / 255 * P;
                }
              }
              const y = _ / b;
              c = Math.max(c, y), i[l++] = VIr(y);
            }
          }
          return c;
        }
        static _downsample(e, n) {
          const i = 2 * n * 1 * n,
            r = i * 96,
            s = new Uint8ClampedArray(r);
          let o = 0,
            a = 0,
            l = 0;
          for (let c = 0; c < 96; c++) l = Math.max(l, this._downsampleChar(e, a, s, o, n)), o += i, a += 40;
          if (l > 0) {
            const c = 255 / l;
            for (let u = 0; u < r; u++) s[u] *= c;
          }
          return s;
        }
      };
    }
  }),
  Xli,
  pZo,
  mZo,
  u8t = L({
    "fonts.js"() {
      "use strict";

      E(), Ns(), Ri(), Xli = La ? '"Segoe WPC", "Segoe UI", sans-serif' : vr ? "-apple-system, BlinkMacSystemFont, sans-serif" : 'system-ui, "Ubuntu", "Droid Sans", sans-serif', pZo = async () => {
        try {
          return [...(await Ut.queryLocalFonts())].map(i => i.family);
        } catch (t) {
          return console.error(`Failed to query fonts: ${t}`), [];
        }
      }, mZo = async () => Lpn ? (await pZo()).map(n => ({
        body: `${n}`
      })) : [];
    }
  }),
  _oh,
  boh,
  fZo,
  yoh,
  pRr,
  gZo,
  vZo,
  Soh,
  _Zo,
  koh,
  woh,
  bZo