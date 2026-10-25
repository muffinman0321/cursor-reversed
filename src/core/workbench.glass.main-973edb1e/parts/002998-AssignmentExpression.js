p0_ = class dpy extends gwc {
        static _type = "ink";
        static _editorType = Fw.INK;
        static _defaultDrawingOptions = null;
        constructor(e) {
          super({
            ...e,
            name: "inkEditor"
          }), this._willKeepAspectRatio = !0, this.defaultL10nId = "pdfjs-editor-ink-editor";
        }
        static initialize(e, n) {
          u9.initialize(e, n), this._defaultDrawingOptions = new vwc(n.viewParameters);
        }
        static getDefaultDrawingOptions(e) {
          const n = this._defaultDrawingOptions.clone();
          return n.updateProperties(e), n;
        }
        static get supportMultipleDrawings() {
          return !0;
        }
        static get typesMap() {
          return nE(this, "typesMap", new Map([[Jx.INK_THICKNESS, "stroke-width"], [Jx.INK_COLOR, "stroke"], [Jx.INK_OPACITY, "stroke-opacity"]]));
        }
        static createDrawerInstance(e, n, i, r, s) {
          return new h0_(e, n, i, r, s, this._defaultDrawingOptions["stroke-width"]);
        }
        static deserializeDraw(e, n, i, r, s, o) {
          return D9n.deserialize(e, n, i, r, s, o);
        }
        static async deserialize(e, n, i) {
          let r = null;
          if (e instanceof ZBs) {
            const {
              data: {
                inkLists: o,
                rect: a,
                rotation: l,
                id: c,
                color: u,
                opacity: d,
                borderStyle: {
                  rawWidth: h
                },
                popupRef: p,
                richText: f,
                contentsObj: g,
                creationDate: _,
                modificationDate: b
              },
              parent: {
                page: {
                  pageNumber: y
                }
              }
            } = e;
            r = e = {
              annotationType: Fw.INK,
              color: Array.from(u),
              thickness: h,
              opacity: d,
              paths: {
                points: o
              },
              boxes: null,
              pageIndex: y - 1,
              rect: a.slice(0),
              rotation: l,
              annotationElementId: c,
              id: c,
              deleted: !1,
              popupRef: p,
              richText: f,
              comment: g?.str || null,
              creationDate: _,
              modificationDate: b
            };
          }
          const s = await super.deserialize(e, n, i);
          return s._initialData = r, e.comment && s.setCommentData(e), s;
        }
        get toolbarButtons() {
          return this._colorPicker ||= new iwc(this), [["colorPicker", this._colorPicker]];
        }
        get colorType() {
          return Jx.INK_COLOR;
        }
        get color() {
          return this._drawingOptions.stroke;
        }
        get opacity() {
          return this._drawingOptions["stroke-opacity"];
        }
        onScaleChanging() {
          if (!this.parent) return;
          super.onScaleChanging();
          const {
            _drawId: e,
            _drawingOptions: n,
            parent: i
          } = this;
          n.updateSVGProperty("stroke-width"), i.drawLayer.updateProperties(e, n.toSVGProperties());
        }
        static onScaleChangingWhenDrawing() {
          const e = this._currentParent;
          e && (super.onScaleChangingWhenDrawing(), this._defaultDrawingOptions.updateSVGProperty("stroke-width"), e.drawLayer.updateProperties(this._currentDrawId, this._defaultDrawingOptions.toSVGProperties()));
        }
        createDrawingOptions({
          color: e,
          thickness: n,
          opacity: i
        }) {
          this._drawingOptions = dpy.getDefaultDrawingOptions({
            stroke: u_.makeHexColor(...e),
            "stroke-width": n,
            "stroke-opacity": i
          });
        }
        serialize(e = !1) {
          if (this.isEmpty()) return null;
          if (this.deleted) return this.serializeDeleted();
          const {
              lines: n,
              points: i
            } = this.serializeDraw(e),
            {
              _drawingOptions: {
                stroke: r,
                "stroke-opacity": s,
                "stroke-width": o
              }
            } = this,
            a = Object.assign(super.serialize(e), {
              color: u9._colorManager.convert(r),
              opacity: s,
              thickness: o,
              paths: {
                lines: n,
                points: i
              }
            });
          return this.addComment(a), e ? (a.isCopy = !0, a) : this.annotationElementId && !this.#e(a) ? null : (a.id = this.annotationElementId, a);
        }
        #e(e) {
          const {
            color: n,
            thickness: i,
            opacity: r,
            pageIndex: s
          } = this._initialData;
          return this.hasEditedComment || this._hasBeenMoved || this._hasBeenResized || e.color.some((o, a) => o !== n[a]) || e.thickness !== i || e.opacity !== r || e.pageIndex !== s;
        }
        renderAnnotationElement(e) {
          if (this.deleted) return e.hide(), null;
          const {
            points: n,
            rect: i
          } = this.serializeDraw(!1);
          return e.updateEdited({
            rect: i,
            thickness: this._drawingOptions["stroke-width"],
            points: n,
            popup: this.comment
          }), null;
        }
      }, t7s = class extends D9n {
        toSVGPath() {
          let t = super.toSVGPath();
          return t.endsWith("Z") || (t += "Z"), t;
        }
      }, IMt = class {
        static #e = {
          maxDim: 512,
          sigmaSFactor: .02,
          sigmaR: 25,
          kernelSize: 16
        };
        static #t(t, e, n, i) {
          return i -= e, (n -= t) === 0 ? i > 0 ? 0 : 4 : n === 1 ? i + 6 : 2 - i;
        }
        static #i = new Int32Array([0, 1, -1, 1, -1, 0, -1, -1, 0, -1, 1, -1, 1, 0, 1, 1]);
        static #n(t, e, n, i, r, s, o) {
          const a = this.#t(n, i, r, s);
          for (let l = 0; l < 8; l++) {
            const c = (-l + a - o + 16) % 8;
            if (t[(n + this.#i[2 * c]) * e + (i + this.#i[2 * c + 1])] !== 0) return c;
          }
          return -1;
        }
        static #r(t, e, n, i, r, s, o) {
          const a = this.#t(n, i, r, s);
          for (let l = 0; l < 8; l++) {
            const c = (l + a + o + 16) % 8;
            if (t[(n + this.#i[2 * c]) * e + (i + this.#i[2 * c + 1])] !== 0) return c;
          }
          return -1;
        }
        static #s(t, e, n, i) {
          const r = t.length,
            s = new Int32Array(r);
          for (let c = 0; c < r; c++) s[c] = t[c] <= i ? 1 : 0;
          for (let c = 1; c < n - 1; c++) s[c * e] = s[c * e + e - 1] = 0;
          for (let c = 0; c < e; c++) s[c] = s[e * n - 1 - c] = 0;
          let o,
            a = 1;
          const l = [];
          for (let c = 1; c < n - 1; c++) {
            o = 1;
            for (let u = 1; u < e - 1; u++) {
              const d = c * e + u,
                h = s[d];
              if (h === 0) continue;
              let p = c,
                f = u;
              if (h === 1 && s[d - 1] === 0) a += 1, f -= 1;else {
                if (!(h >= 1 && s[d + 1] === 0)) {
                  h !== 1 && (o = Math.abs(h));
                  continue;
                }
                a += 1, f += 1, h > 1 && (o = h);
              }
              const g = [u, c],
                _ = f === u + 1,
                b = {
                  isHole: _,
                  points: g,
                  id: a,
                  parent: 0
                };
              l.push(b);
              let y;
              for (const M of l) if (M.id === o) {
                y = M;
                break;
              }
              y ? y.isHole ? b.parent = _ ? y.parent : o : b.parent = _ ? o : y.parent : b.parent = _ ? o : 0;
              const S = this.#n(s, e, c, u, p, f, 0);
              if (S === -1) {
                s[d] = -a, s[d] !== 1 && (o = Math.abs(s[d]));
                continue;
              }
              let k = this.#i[2 * S],
                w = this.#i[2 * S + 1];
              const T = c + k,
                I = u + w;
              p = T, f = I;
              let A = c,
                P = u;
              for (;;) {
                const M = this.#r(s, e, A, P, p, f, 1);
                k = this.#i[2 * M], w = this.#i[2 * M + 1];
                const N = A + k,
                  O = P + w;
                g.push(O, N);
                const U = A * e + P;
                if (s[U + 1] === 0 ? s[U] = -a : s[U] === 1 && (s[U] = a), N === c && O === u && A === T && P === I) {
                  s[d] !== 1 && (o = Math.abs(s[d]));
                  break;
                }
                p = A, f = P, A = N, P = O;
              }
            }
          }
          return l;
        }
        static #o(t, e, n, i) {
          if (n - e <= 4) {
            for (let T = e; T < n - 2; T += 2) i.push(t[T], t[T + 1]);
            return;
          }
          const r = t[e],
            s = t[e + 1],
            o = t[n - 4] - r,
            a = t[n - 3] - s,
            l = Math.hypot(o, a),
            c = o / l,
            u = a / l,
            d = c * s - u * r,
            h = a / o,
            p = 1 / l,
            f = Math.atan(h),
            g = Math.cos(f),
            _ = Math.sin(f),
            b = p * (Math.abs(g) + Math.abs(_)),
            y = p * (1 - b + b ** 2),
            S = Math.max(Math.atan(Math.abs(_ + g) * y), Math.atan(Math.abs(_ - g) * y));
          let k = 0,
            w = e;
          for (let T = e + 2; T < n - 2; T += 2) {
            const I = Math.abs(d - c * t[T + 1] + u * t[T]);
            I > k && (w = T, k = I);
          }
          k > (l * S) ** 2 ? (this.#o(t, e, w + 2, i), this.#o(t, w, n, i)) : i.push(r, s);
        }
        static #a(t) {
          const e = [],
            n = t.length;
          return this.#o(t, 0, n, e), e.push(t[n - 2], t[n - 1]), e.length <= 4 ? null : e;
        }
        static #c(t, e, n, i, r, s) {
          const o = new Float32Array(s ** 2),
            a = -2 * i ** 2,
            l = s >> 1;
          for (let f = 0; f < s; f++) {
            const g = (f - l) ** 2;
            for (let _ = 0; _ < s; _++) o[f * s + _] = Math.exp((g + (_ - l) ** 2) / a);
          }
          const c = new Float32Array(256),
            u = -2 * r ** 2;
          for (let f = 0; f < 256; f++) c[f] = Math.exp(f ** 2 / u);
          const d = t.length,
            h = new Uint8Array(d),
            p = new Uint32Array(256);
          for (let f = 0; f < n; f++) for (let g = 0; g < e; g++) {
            const _ = f * e + g,
              b = t[_];
            let y = 0,
              S = 0;
            for (let k = 0; k < s; k++) {
              const w = f + k - l;
              if (!(w < 0 || w >= n)) for (let T = 0; T < s; T++) {
                const I = g + T - l;
                if (I < 0 || I >= e) continue;
                const A = t[w * e + I],
                  P = o[k * s + T] * c[Math.abs(A - b)];
                y += A * P, S += P;
              }
            }
            p[h[_] = Math.round(y / S)]++;
          }
          return [h, p];
        }
        static #l(t) {
          const e = new Uint32Array(256);
          for (const n of t) e[n]++;
          return e;
        }
        static #h(t) {
          const e = t.length,
            n = new Uint8ClampedArray(e >> 2);
          let i = -1 / 0,
            r = 1 / 0;
          for (let o = 0, a = n.length; o < a; o++) {
            const l = n[o] = t[o << 2];
            i = Math.max(i, l), r = Math.min(r, l);
          }
          const s = 255 / (i - r);
          for (let o = 0, a = n.length; o < a; o++) n[o] = (n[o] - r) * s;
          return n;
        }
        static #d(t) {
          let e,
            n = -1 / 0,
            i = -1 / 0;
          const r = t.findIndex(a => a !== 0);
          let s = r,
            o = r;
          for (e = r; e < 256; e++) {
            const a = t[e];
            a > n && (e - s > i && (i = e - s, o = e - 1), n = a, s = e);
          }
          for (e = o - 1; e >= 0 && !(t[e] > t[e + 1]); e--);
          return e;
        }
        static #p(t) {
          const e = t,
            {
              width: n,
              height: i
            } = t,
            {
              maxDim: r
            } = this.#e;
          let s = n,
            o = i;
          if (n > r || i > r) {
            let c = n,
              u = i,
              d = Math.log2(Math.max(n, i) / r);
            const h = Math.floor(d);
            d = d === h ? h - 1 : h;
            for (let f = 0; f < d; f++) {
              s = Math.ceil(c / 2), o = Math.ceil(u / 2);
              const g = new OffscreenCanvas(s, o);
              g.getContext("2d").drawImage(t, 0, 0, c, u, 0, 0, s, o), c = s, u = o, t !== e && t.close(), t = g.transferToImageBitmap();
            }
            const p = Math.min(r / s, r / o);
            s = Math.round(s * p), o = Math.round(o * p);
          }
          const a = new OffscreenCanvas(s, o).getContext("2d", {
            willReadFrequently: !0
          });
          a.fillStyle = "white", a.fillRect(0, 0, s, o), a.filter = "grayscale(1)", a.drawImage(t, 0, 0, t.width, t.height, 0, 0, s, o);
          const l = a.getImageData(0, 0, s, o).data;
          return [this.#h(l), s, o];
        }
        static extractContoursFromText(t, {
          fontFamily: e,
          fontStyle: n,
          fontWeight: i
        }, r, s, o, a) {
          let l = new OffscreenCanvas(1, 1),
            c = l.getContext("2d", {
              alpha: !1
            });
          const u = c.font = `${n} ${i} 200px ${e}`,
            {
              actualBoundingBoxLeft: d,
              actualBoundingBoxRight: h,
              actualBoundingBoxAscent: p,
              actualBoundingBoxDescent: f,
              fontBoundingBoxAscent: g,
              fontBoundingBoxDescent: _,
              width: b
            } = c.measureText(t),
            y = 1.5,
            S = Math.ceil(Math.max(Math.abs(d) + Math.abs(h) || 0, b) * y),
            k = Math.ceil(Math.max(Math.abs(p) + Math.abs(f) || 200, Math.abs(g) + Math.abs(_) || 200) * y);
          l = new OffscreenCanvas(S, k), c = l.getContext("2d", {
            alpha: !0,
            willReadFrequently: !0
          }), c.font = u, c.filter = "grayscale(1)", c.fillStyle = "white", c.fillRect(0, 0, S, k), c.fillStyle = "black", c.fillText(t, .5 * S / 2, 1.5 * k / 2);
          const w = this.#h(c.getImageData(0, 0, S, k).data),
            T = this.#l(w),
            I = this.#d(T),
            A = this.#s(w, S, k, I);
          return this.processDrawnLines({
            lines: {
              curves: A,
              width: S,
              height: k
            },
            pageWidth: r,
            pageHeight: s,
            rotation: o,
            innerMargin: a,
            mustSmooth: !0,
            areContours: !0
          });
        }
        static process(t, e, n, i, r) {
          const [s, o, a] = this.#p(t),
            [l, c] = this.#c(s, o, a, Math.hypot(o, a) * this.#e.sigmaSFactor, this.#e.sigmaR, this.#e.kernelSize),
            u = this.#d(c),
            d = this.#s(l, o, a, u);
          return this.processDrawnLines({
            lines: {
              curves: d,
              width: o,
              height: a
            },
            pageWidth: e,
            pageHeight: n,
            rotation: i,
            innerMargin: r,
            mustSmooth: !0,
            areContours: !0
          });
        }
        static processDrawnLines({
          lines: t,
          pageWidth: e,
          pageHeight: n,
          rotation: i,
          innerMargin: r,
          mustSmooth: s,
          areContours: o
        }) {
          i % 180 != 0 && ([e, n] = [n, e]);
          const {
              curves: a,
              width: l,
              height: c
            } = t,
            u = t.thickness ?? 0,
            d = [],
            h = Math.min(e / l, n / c),
            p = h / e,
            f = h / n,
            g = [];
          for (const {
            points: b
          } of a) {
            const y = s ? this.#a(b) : b;
            if (!y) continue;
            g.push(y);
            const S = y.length,
              k = new Float32Array(S),
              w = new Float32Array(3 * (S === 2 ? 2 : S - 2));
            if (d.push({
              line: w,
              points: k
            }), S === 2) {
              k[0] = y[0] * p, k[1] = y[1] * f, w.set([NaN, NaN, NaN, NaN, k[0], k[1]], 0);
              continue;
            }
            let [T, I, A, P] = y;
            T *= p, I *= f, A *= p, P *= f, k.set([T, I, A, P], 0), w.set([NaN, NaN, NaN, NaN, T, I], 0);
            for (let M = 4; M < S; M += 2) {
              const N = k[M] = y[M] * p,
                O = k[M + 1] = y[M + 1] * f;
              w.set(d_.createBezierPoints(T, I, A, P, N, O), 3 * (M - 2)), [T, I, A, P] = [A, P, N, O];
            }
          }
          if (d.length === 0) return null;
          const _ = o ? new t7s() : new D9n();
          return _.build(d, e, n, 1, i, o ? 0 : u, r), {
            outline: _,
            newCurves: g,
            areContours: o,
            thickness: u,
            width: l,
            height: c
          };
        }
        static async compressSignature({
          outlines: t,
          areContours: e,
          thickness: n,
          width: i,
          height: r
        }) {
          let s,
            o = 1 / 0,
            a = -1 / 0,
            l = 0;
          for (const b of t) {
            l += b.length;
            for (let y = 2, S = b.length; y < S; y++) {
              const k = b[y] - b[y - 2];
              o = Math.min(o, k), a = Math.max(a, k);
            }
          }
          s = o >= -128 && a <= 127 ? Int8Array : o >= -32768 && a <= 32767 ? Int16Array : Int32Array;
          const c = t.length,
            u = 8 + 3 * c,
            d = new Uint32Array(u);
          let h = 0;
          d[h++] = u * Uint32Array.BYTES_PER_ELEMENT + (l - 2 * c) * s.BYTES_PER_ELEMENT, d[h++] = 0, d[h++] = i, d[h++] = r, d[h++] = e ? 0 : 1, d[h++] = Math.max(0, Math.floor(n ?? 0)), d[h++] = c, d[h++] = s.BYTES_PER_ELEMENT;
          for (const b of t) d[h++] = b.length - 2, d[h++] = b[0], d[h++] = b[1];
          const p = new CompressionStream("deflate-raw"),
            f = p.writable.getWriter();
          await f.ready, f.write(d);
          const g = s.prototype.constructor;
          for (const b of t) {
            const y = new g(b.length - 2);
            for (let S = 2, k = b.length; S < k; S++) y[S - 2] = b[S] - b[S - 2];
            f.write(y);
          }
          f.close();
          const _ = await new Response(p.readable).arrayBuffer();
          return nS_(new Uint8Array(_));
        }
        static async decompressSignature(t) {
          try {
            const e = (function (S) {
                return Uint8Array.fromBase64 ? Uint8Array.fromBase64(S) : kji(atob(S));
              })(t),
              {
                readable: n,
                writable: i
              } = new DecompressionStream("deflate-raw"),
              r = i.getWriter();
            await r.ready, r.write(e).then(async () => {
              await r.ready, await r.close();
            }).catch(() => {});
            let s = null,
              o = 0;
            for await (const y of n) s ||= new Uint8Array(new Uint32Array(y.buffer, 0, 4)[0]), s.set(y, o), o += y.length;
            const a = new Uint32Array(s.buffer, 0, s.length >> 2),
              l = a[1];
            if (l !== 0) throw new Error(`Invalid version: ${l}`);
            const c = a[2],
              u = a[3],
              d = a[4] === 0,
              h = a[5],
              p = a[6],
              f = a[7],
              g = [],
              _ = (8 + 3 * p) * Uint32Array.BYTES_PER_ELEMENT;
            let b;
            switch (f) {
              case Int8Array.BYTES_PER_ELEMENT:
                b = new Int8Array(s.buffer, _);
                break;
              case Int16Array.BYTES_PER_ELEMENT:
                b = new Int16Array(s.buffer, _);
                break;
              case Int32Array.BYTES_PER_ELEMENT:
                b = new Int32Array(s.buffer, _);
            }
            o = 0;
            for (let y = 0; y < p; y++) {
              const S = a[3 * y + 8],
                k = new Float32Array(S + 2);
              g.push(k);
              for (let w = 0; w < 2; w++) k[w] = a[3 * y + 8 + w + 1];
              for (let w = 0; w < S; w++) k[w + 2] = k[w] + b[o++];
            }
            return {
              areContours: d,
              thickness: h,
              outlines: g,
              width: c,
              height: u
            };
          } catch (e) {
            return SC(`decompressSignature: ${e}`), null;
          }
        }
      }, m0_ = class hpy extends fwc {
        constructor() {
          super(), super.updateProperties({
            fill: u9._defaultLineColor,
            "stroke-width": 0
          });
        }
        clone() {
          const e = new hpy();
          return e.updateAll(this), e;
        }
      }, f0_ = class ppy extends vwc {
        constructor(e) {
          super(e), super.updateProperties({
            stroke: u9._defaultLineColor,
            "stroke-width": 1
          });
        }
        clone() {
          const e = new ppy(this._viewParameters);
          return e.updateAll(this), e;
        }
      }, g0_ = class Eft extends gwc {
        #e = !1;
        #t = null;
        #i = null;
        #n = null;
        static _type = "signature";
        static _editorType = Fw.SIGNATURE;
        static _defaultDrawingOptions = null;
        constructor(e) {
          super({
            ...e,
            mustBeCommitted: !0,
            name: "signatureEditor"
          }), this._willKeepAspectRatio = !0, this.#i = e.signatureData || null, this.#t = null, this.defaultL10nId = "pdfjs-editor-signature-editor1";
        }
        static initialize(e, n) {
          u9.initialize(e, n), this._defaultDrawingOptions = new m0_(), this._defaultDrawnSignatureOptions = new f0_(n.viewParameters);
        }
        static getDefaultDrawingOptions(e) {
          const n = this._defaultDrawingOptions.clone();
          return n.updateProperties(e), n;
        }
        static get supportMultipleDrawings() {
          return !1;
        }
        static get typesMap() {
          return nE(this, "typesMap", new Map());
        }
        static get isDrawer() {
          return !1;
        }
        get telemetryFinalData() {
          return {
            type: "signature",
            hasDescription: !!this.#t
          };
        }
        static computeTelemetryFinalData(e) {
          const n = e.get("hasDescription");
          return {
            hasAltText: n.get(!0) ?? 0,
            hasNoAltText: n.get(!1) ?? 0
          };
        }
        get isResizable() {
          return !0;
        }
        onScaleChanging() {
          this._drawId !== null && super.onScaleChanging();
        }
        render() {
          if (this.div) return this.div;
          let e, n;
          const {
            _isCopy: i
          } = this;
          if (i && (this._isCopy = !1, e = this.x, n = this.y), super.render(), this._drawId === null) {
            if (this.#i) {
              const {
                  lines: r,
                  mustSmooth: s,
                  areContours: o,
                  description: a,
                  uuid: l,
                  heightInPage: c
                } = this.#i,
                {
                  rawDims: {
                    pageWidth: u,
                    pageHeight: d
                  },
                  rotation: h
                } = this.parent.viewport,
                p = IMt.processDrawnLines({
                  lines: r,
                  pageWidth: u,
                  pageHeight: d,
                  rotation: h,
                  innerMargin: Eft._INNER_MARGIN,
                  mustSmooth: s,
                  areContours: o
                });
              this.addSignature(p, c, a, l);
            } else this.div.setAttribute("data-l10n-args", JSON.stringify({
              description: ""
            })), this.div.hidden = !0, this._uiManager.getSignature(this);
          } else this.div.setAttribute("data-l10n-args", JSON.stringify({
            description: this.#t || ""
          }));
          return i && (this._isCopy = !0, this._moveAfterPaste(e, n)), this.div;
        }
        setUuid(e) {
          this.#n = e, this.addEditToolbar();
        }
        getUuid() {
          return this.#n;
        }
        get description() {
          return this.#t;
        }
        set description(e) {
          this.#t = e, this.div && (this.div.setAttribute("data-l10n-args", JSON.stringify({
            description: e
          })), super.addEditToolbar().then(n => {
            n?.updateEditSignatureButton(e);
          }));
        }
        getSignaturePreview() {
          const {
              newCurves: e,
              areContours: n,
              thickness: i,
              width: r,
              height: s
            } = this.#i,
            o = Math.max(r, s);
          return {
            areContours: n,
            outline: IMt.processDrawnLines({
              lines: {
                curves: e.map(a => ({
                  points: a
                })),
                thickness: i,
                width: r,
                height: s
              },
              pageWidth: o,
              pageHeight: o,
              rotation: 0,
              innerMargin: 0,
              mustSmooth: !1,
              areContours: n
            }).outline
          };
        }
        get toolbarButtons() {
          return this._uiManager.signatureManager ? [["editSignature", this._uiManager.signatureManager]] : super.toolbarButtons;
        }
        addSignature(e, n, i, r) {
          const {
              x: s,
              y: o
            } = this,
            {
              outline: a
            } = this.#i = e;
          this.#e = a instanceof t7s, this.description = i;
          let l;
          this.#e ? l = Eft.getDefaultDrawingOptions() : (l = Eft._defaultDrawnSignatureOptions.clone(), l.updateProperties({
            "stroke-width": a.thickness
          })), this._addOutlines({
            drawOutlines: a,
            drawingOptions: l
          });
          const [, c] = this.pageDimensions;
          let u = n / c;
          u = u >= 1 ? .5 : u, this.width *= u / this.height, this.width >= 1 && (u *= .9 / this.width, this.width = .9), this.height = u, this.setDims(), this.x = s, this.y = o, this.center(), this._onResized(), this.onScaleChanging(), this.rotate(), this._uiManager.addToAnnotationStorage(this), this.setUuid(r), this._reportTelemetry({
            action: "pdfjs.signature.inserted",
            data: {
              hasBeenSaved: !!r,
              hasDescription: !!i
            }
          }), this.div.hidden = !1;
        }
        getFromImage(e) {
          const {
            rawDims: {
              pageWidth: n,
              pageHeight: i
            },
            rotation: r
          } = this.parent.viewport;
          return IMt.process(e, n, i, r, Eft._INNER_MARGIN);
        }
        getFromText(e, n) {
          const {
            rawDims: {
              pageWidth: i,
              pageHeight: r
            },
            rotation: s
          } = this.parent.viewport;
          return IMt.extractContoursFromText(e, n, i, r, s, Eft._INNER_MARGIN);
        }
        getDrawnSignature(e) {
          const {
            rawDims: {
              pageWidth: n,
              pageHeight: i
            },
            rotation: r
          } = this.parent.viewport;
          return IMt.processDrawnLines({
            lines: e,
            pageWidth: n,
            pageHeight: i,
            rotation: r,
            innerMargin: Eft._INNER_MARGIN,
            mustSmooth: !1,
            areContours: !1
          });
        }
        createDrawingOptions({
          areContours: e,
          thickness: n
        }) {
          e ? this._drawingOptions = Eft.getDefaultDrawingOptions() : (this._drawingOptions = Eft._defaultDrawnSignatureOptions.clone(), this._drawingOptions.updateProperties({
            "stroke-width": n
          }));
        }
        serialize(e = !1) {
          if (this.isEmpty()) return null;
          const {
              lines: n,
              points: i
            } = this.serializeDraw(e),
            {
              _drawingOptions: {
                "stroke-width": r
              }
            } = this,
            s = Object.assign(super.serialize(e), {
              isSignature: !0,
              areContours: this.#e,
              color: [0, 0, 0],
              thickness: this.#e ? 0 : r
            });
          return this.addComment(s), e ? (s.paths = {
            lines: n,
            points: i
          }, s.uuid = this.#n, s.isCopy = !0) : s.lines = n, this.#t && (s.accessibilityData = {
            type: "Figure",
            alt: this.#t
          }), s;
        }
        static deserializeDraw(e, n, i, r, s, o) {
          return o.areContours ? t7s.deserialize(e, n, i, r, s, o) : D9n.deserialize(e, n, i, r, s, o);
        }
        static async deserialize(e, n, i) {
          const r = await super.deserialize(e, n, i);
          return r.#e = e.areContours, r.description = e.accessibilityData?.alt || "", r.#n = e.uuid, r;
        }
      }