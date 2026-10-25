class en {
    static #sl = {
      maxDim: 512,
      sigmaSFactor: .02,
      sigmaR: 25,
      kernelSize: 16
    };
    static #nl(t, e, i, s) {
      return s -= e, 0 == (i -= t) ? s > 0 ? 0 : 4 : 1 === i ? s + 6 : 2 - s;
    }
    static #rl = new Int32Array([0, 1, -1, 1, -1, 0, -1, -1, 0, -1, 1, -1, 1, 0, 1, 1]);
    static #al(t, e, i, s, n, r, a) {
      const o = this.#nl(i, s, n, r);
      for (let n = 0; n < 8; n++) {
        const r = (-n + o - a + 16) % 8;
        if (0 !== t[(i + this.#rl[2 * r]) * e + (s + this.#rl[2 * r + 1])]) return r;
      }
      return -1;
    }
    static #ol(t, e, i, s, n, r, a) {
      const o = this.#nl(i, s, n, r);
      for (let n = 0; n < 8; n++) {
        const r = (n + o + a + 16) % 8;
        if (0 !== t[(i + this.#rl[2 * r]) * e + (s + this.#rl[2 * r + 1])]) return r;
      }
      return -1;
    }
    static #ll(t, e, i, s) {
      const n = t.length,
        r = new Int32Array(n);
      for (let e = 0; e < n; e++) r[e] = t[e] <= s ? 1 : 0;
      for (let t = 1; t < i - 1; t++) r[t * e] = r[t * e + e - 1] = 0;
      for (let t = 0; t < e; t++) r[t] = r[e * i - 1 - t] = 0;
      let a,
        o = 1;
      const l = [];
      for (let t = 1; t < i - 1; t++) {
        a = 1;
        for (let i = 1; i < e - 1; i++) {
          const s = t * e + i,
            n = r[s];
          if (0 === n) continue;
          let h = t,
            c = i;
          if (1 === n && 0 === r[s - 1]) o += 1, c -= 1;else {
            if (!(n >= 1 && 0 === r[s + 1])) {
              1 !== n && (a = Math.abs(n));
              continue;
            }
            o += 1, c += 1, n > 1 && (a = n);
          }
          const d = [i, t],
            u = c === i + 1,
            p = {
              isHole: u,
              points: d,
              id: o,
              parent: 0
            };
          let g;
          l.push(p);
          for (const t of l) if (t.id === a) {
            g = t;
            break;
          }
          g ? g.isHole ? p.parent = u ? g.parent : a : p.parent = u ? a : g.parent : p.parent = u ? a : 0;
          const m = this.#al(r, e, t, i, h, c, 0);
          if (-1 === m) {
            r[s] = -o, 1 !== r[s] && (a = Math.abs(r[s]));
            continue;
          }
          let f = this.#rl[2 * m],
            b = this.#rl[2 * m + 1];
          const v = t + f,
            y = i + b;
          h = v, c = y;
          let w = t,
            x = i;
          for (;;) {
            const n = this.#ol(r, e, w, x, h, c, 1);
            f = this.#rl[2 * n], b = this.#rl[2 * n + 1];
            const l = w + f,
              u = x + b;
            d.push(u, l);
            const p = w * e + x;
            if (0 === r[p + 1] ? r[p] = -o : 1 === r[p] && (r[p] = o), l === t && u === i && w === v && x === y) {
              1 !== r[s] && (a = Math.abs(r[s]));
              break;
            }
            h = w, c = x, w = l, x = u;
          }
        }
      }
      return l;
    }
    static #hl(t, e, i, s) {
      if (i - e <= 4) {
        for (let n = e; n < i - 2; n += 2) s.push(t[n], t[n + 1]);
        return;
      }
      const n = t[e],
        r = t[e + 1],
        a = t[i - 4] - n,
        o = t[i - 3] - r,
        l = Math.hypot(a, o),
        h = a / l,
        c = o / l,
        d = h * r - c * n,
        u = o / a,
        p = 1 / l,
        g = Math.atan(u),
        m = Math.cos(g),
        f = Math.sin(g),
        b = p * (Math.abs(m) + Math.abs(f)),
        v = p * (1 - b + b ** 2),
        y = Math.max(Math.atan(Math.abs(f + m) * v), Math.atan(Math.abs(f - m) * v));
      let w = 0,
        x = e;
      for (let s = e + 2; s < i - 2; s += 2) {
        const e = Math.abs(d - h * t[s + 1] + c * t[s]);
        e > w && (x = s, w = e);
      }
      w > (l * y) ** 2 ? (this.#hl(t, e, x + 2, s), this.#hl(t, x, i, s)) : s.push(n, r);
    }
    static #cl(t) {
      const e = [],
        i = t.length;
      return this.#hl(t, 0, i, e), e.push(t[i - 2], t[i - 1]), e.length <= 4 ? null : e;
    }
    static #dl(t, e, i, s, n, r) {
      const a = new Float32Array(r ** 2),
        o = -2 * s ** 2,
        l = r >> 1;
      for (let t = 0; t < r; t++) {
        const e = (t - l) ** 2;
        for (let i = 0; i < r; i++) a[t * r + i] = Math.exp((e + (i - l) ** 2) / o);
      }
      const h = new Float32Array(256),
        c = -2 * n ** 2;
      for (let t = 0; t < 256; t++) h[t] = Math.exp(t ** 2 / c);
      const d = t.length,
        u = new Uint8Array(d),
        p = new Uint32Array(256);
      for (let s = 0; s < i; s++) for (let n = 0; n < e; n++) {
        const o = s * e + n,
          c = t[o];
        let d = 0,
          g = 0;
        for (let o = 0; o < r; o++) {
          const u = s + o - l;
          if (!(u < 0 || u >= i)) for (let i = 0; i < r; i++) {
            const s = n + i - l;
            if (s < 0 || s >= e) continue;
            const p = t[u * e + s],
              m = a[o * r + i] * h[Math.abs(p - c)];
            d += p * m, g += m;
          }
        }
        p[u[o] = Math.round(d / g)]++;
      }
      return [u, p];
    }
    static #ul(t) {
      const e = new Uint32Array(256);
      for (const i of t) e[i]++;
      return e;
    }
    static #pl(t) {
      const e = t.length,
        i = new Uint8ClampedArray(e >> 2);
      let s = -1 / 0,
        n = 1 / 0;
      for (let e = 0, r = i.length; e < r; e++) {
        const r = i[e] = t[e << 2];
        s = Math.max(s, r), n = Math.min(n, r);
      }
      const r = 255 / (s - n);
      for (let t = 0, e = i.length; t < e; t++) i[t] = (i[t] - n) * r;
      return i;
    }
    static #gl(t) {
      let e,
        i = -1 / 0,
        s = -1 / 0;
      const n = t.findIndex(t => 0 !== t);
      let r = n,
        a = n;
      for (e = n; e < 256; e++) {
        const n = t[e];
        n > i && (e - r > s && (s = e - r, a = e - 1), i = n, r = e);
      }
      for (e = a - 1; e >= 0 && !(t[e] > t[e + 1]); e--);
      return e;
    }
    static #ml(t) {
      const e = t,
        {
          width: i,
          height: s
        } = t,
        {
          maxDim: n
        } = this.#sl;
      let r = i,
        a = s;
      if (i > n || s > n) {
        let o = i,
          l = s,
          h = Math.log2(Math.max(i, s) / n);
        const c = Math.floor(h);
        h = h === c ? c - 1 : c;
        for (let i = 0; i < h; i++) {
          r = Math.ceil(o / 2), a = Math.ceil(l / 2);
          const i = new OffscreenCanvas(r, a);
          i.getContext("2d").drawImage(t, 0, 0, o, l, 0, 0, r, a), o = r, l = a, t !== e && t.close(), t = i.transferToImageBitmap();
        }
        const d = Math.min(n / r, n / a);
        r = Math.round(r * d), a = Math.round(a * d);
      }
      const o = new OffscreenCanvas(r, a).getContext("2d", {
        willReadFrequently: !0
      });
      o.fillStyle = "white", o.fillRect(0, 0, r, a), o.filter = "grayscale(1)", o.drawImage(t, 0, 0, t.width, t.height, 0, 0, r, a);
      const l = o.getImageData(0, 0, r, a).data;
      return [this.#pl(l), r, a];
    }
    static extractContoursFromText(t, {
      fontFamily: e,
      fontStyle: i,
      fontWeight: s
    }, n, r, a, o) {
      let l = new OffscreenCanvas(1, 1),
        h = l.getContext("2d", {
          alpha: !1
        });
      const c = h.font = `${i} ${s} 200px ${e}`,
        {
          actualBoundingBoxLeft: d,
          actualBoundingBoxRight: u,
          actualBoundingBoxAscent: p,
          actualBoundingBoxDescent: g,
          fontBoundingBoxAscent: m,
          fontBoundingBoxDescent: f,
          width: b
        } = h.measureText(t),
        v = Math.ceil(1.5 * Math.max(Math.abs(d) + Math.abs(u) || 0, b)),
        y = Math.ceil(1.5 * Math.max(Math.abs(p) + Math.abs(g) || 200, Math.abs(m) + Math.abs(f) || 200));
      l = new OffscreenCanvas(v, y), h = l.getContext("2d", {
        alpha: !0,
        willReadFrequently: !0
      }), h.font = c, h.filter = "grayscale(1)", h.fillStyle = "white", h.fillRect(0, 0, v, y), h.fillStyle = "black", h.fillText(t, .5 * v / 2, 1.5 * y / 2);
      const w = this.#pl(h.getImageData(0, 0, v, y).data),
        x = this.#ul(w),
        A = this.#gl(x),
        _ = this.#ll(w, v, y, A);
      return this.processDrawnLines({
        lines: {
          curves: _,
          width: v,
          height: y
        },
        pageWidth: n,
        pageHeight: r,
        rotation: a,
        innerMargin: o,
        mustSmooth: !0,
        areContours: !0
      });
    }
    static process(t, e, i, s, n) {
      const [r, a, o] = this.#ml(t),
        [l, h] = this.#dl(r, a, o, Math.hypot(a, o) * this.#sl.sigmaSFactor, this.#sl.sigmaR, this.#sl.kernelSize),
        c = this.#gl(h),
        d = this.#ll(l, a, o, c);
      return this.processDrawnLines({
        lines: {
          curves: d,
          width: a,
          height: o
        },
        pageWidth: e,
        pageHeight: i,
        rotation: s,
        innerMargin: n,
        mustSmooth: !0,
        areContours: !0
      });
    }
    static processDrawnLines({
      lines: t,
      pageWidth: e,
      pageHeight: i,
      rotation: s,
      innerMargin: n,
      mustSmooth: r,
      areContours: a
    }) {
      s % 180 != 0 && ([e, i] = [i, e]);
      const {
          curves: o,
          width: l,
          height: h
        } = t,
        c = t.thickness ?? 0,
        d = [],
        u = Math.min(e / l, i / h),
        p = u / e,
        g = u / i,
        m = [];
      for (const {
        points: t
      } of o) {
        const e = r ? this.#cl(t) : t;
        if (!e) continue;
        m.push(e);
        const i = e.length,
          s = new Float32Array(i),
          n = new Float32Array(3 * (2 === i ? 2 : i - 2));
        if (d.push({
          line: n,
          points: s
        }), 2 === i) {
          s[0] = e[0] * p, s[1] = e[1] * g, n.set([NaN, NaN, NaN, NaN, s[0], s[1]], 0);
          continue;
        }
        let [a, o, l, h] = e;
        a *= p, o *= g, l *= p, h *= g, s.set([a, o, l, h], 0), n.set([NaN, NaN, NaN, NaN, a, o], 0);
        for (let t = 4; t < i; t += 2) {
          const i = s[t] = e[t] * p,
            r = s[t + 1] = e[t + 1] * g;
          n.set(zs.createBezierPoints(a, o, l, h, i, r), 3 * (t - 2)), [a, o, l, h] = [l, h, i, r];
        }
      }
      if (0 === d.length) return null;
      const f = a ? new tn() : new Qs();
      return f.build(d, e, i, 1, s, a ? 0 : c, n), {
        outline: f,
        newCurves: m,
        areContours: a,
        thickness: c,
        width: l,
        height: h
      };
    }
    static async compressSignature({
      outlines: t,
      areContours: e,
      thickness: i,
      width: s,
      height: n
    }) {
      let r,
        a = 1 / 0,
        o = -1 / 0,
        l = 0;
      for (const e of t) {
        l += e.length;
        for (let t = 2, i = e.length; t < i; t++) {
          const i = e[t] - e[t - 2];
          a = Math.min(a, i), o = Math.max(o, i);
        }
      }
      r = a >= -128 && o <= 127 ? Int8Array : a >= -32768 && o <= 32767 ? Int16Array : Int32Array;
      const h = t.length,
        c = 8 + 3 * h,
        d = new Uint32Array(c);
      let u = 0;
      d[u++] = c * Uint32Array.BYTES_PER_ELEMENT + (l - 2 * h) * r.BYTES_PER_ELEMENT, d[u++] = 0, d[u++] = s, d[u++] = n, d[u++] = e ? 0 : 1, d[u++] = Math.max(0, Math.floor(i ?? 0)), d[u++] = h, d[u++] = r.BYTES_PER_ELEMENT;
      for (const e of t) d[u++] = e.length - 2, d[u++] = e[0], d[u++] = e[1];
      const p = new CompressionStream("deflate-raw"),
        g = p.writable.getWriter();
      await g.ready, g.write(d);
      const m = r.prototype.constructor;
      for (const e of t) {
        const t = new m(e.length - 2);
        for (let i = 2, s = e.length; i < s; i++) t[i - 2] = e[i] - e[i - 2];
        g.write(t);
      }
      g.close();
      const f = await new Response(p.readable).arrayBuffer();
      return q(new Uint8Array(f));
    }
    static async decompressSignature(t) {
      try {
        const i = (e = t, Uint8Array.fromBase64 ? Uint8Array.fromBase64(e) : O(atob(e))),
          {
            readable: s,
            writable: n
          } = new DecompressionStream("deflate-raw"),
          r = n.getWriter();
        await r.ready, r.write(i).then(async () => {
          await r.ready, await r.close();
        }).catch(() => {});
        let a = null,
          o = 0;
        for await (const t of s) a ||= new Uint8Array(new Uint32Array(t.buffer, 0, 4)[0]), a.set(t, o), o += t.length;
        const l = new Uint32Array(a.buffer, 0, a.length >> 2),
          h = l[1];
        if (0 !== h) throw new Error(`Invalid version: ${h}`);
        const c = l[2],
          d = l[3],
          u = 0 === l[4],
          p = l[5],
          g = l[6],
          m = l[7],
          f = [],
          b = (8 + 3 * g) * Uint32Array.BYTES_PER_ELEMENT;
        let v;
        switch (m) {
          case Int8Array.BYTES_PER_ELEMENT:
            v = new Int8Array(a.buffer, b);
            break;
          case Int16Array.BYTES_PER_ELEMENT:
            v = new Int16Array(a.buffer, b);
            break;
          case Int32Array.BYTES_PER_ELEMENT:
            v = new Int32Array(a.buffer, b);
        }
        o = 0;
        for (let t = 0; t < g; t++) {
          const e = l[3 * t + 8],
            i = new Float32Array(e + 2);
          f.push(i);
          for (let e = 0; e < 2; e++) i[e] = l[3 * t + 8 + e + 1];
          for (let t = 0; t < e; t++) i[t + 2] = i[t] + v[o++];
        }
        return {
          areContours: u,
          thickness: p,
          outlines: f,
          width: c,
          height: d
        };
      } catch (t) {
        return _(`decompressSignature: ${t}`), null;
      }
      var e;
    }
  }
  class sn extends Xs {
    constructor() {
      super(), super.updateProperties({
        fill: Ut._defaultLineColor,
        "stroke-width": 0
      });
    }
    clone() {
      const t = new sn();
      return t.updateAll(this), t;
    }
  }
  class nn extends Js {
    constructor(t) {
      super(t), super.updateProperties({
        stroke: Ut._defaultLineColor,
        "stroke-width": 1
      });
    }
    clone() {
      const t = new nn(this._viewParameters);
      return t.updateAll(this), t;
    }
  }
  class rn extends Ys {
    #fl = !1;
    #bl = null;
    #vl = null;
    #yl = null;
    static _type = "signature";
    static _editorType = d.SIGNATURE;
    static _defaultDrawingOptions = null;
    constructor(t) {
      super({
        ...t,
        mustBeCommitted: !0,
        name: "signatureEditor"
      }), this._willKeepAspectRatio = !0, this.#vl = t.signatureData || null, this.#bl = null, this.defaultL10nId = "pdfjs-editor-signature-editor1";
    }
    static initialize(t, e) {
      Ut.initialize(t, e), this._defaultDrawingOptions = new sn(), this._defaultDrawnSignatureOptions = new nn(e.viewParameters);
    }
    static getDefaultDrawingOptions(t) {
      const e = this._defaultDrawingOptions.clone();
      return e.updateProperties(t), e;
    }
    static get supportMultipleDrawings() {
      return !1;
    }
    static get typesMap() {
      return M(this, "typesMap", new Map());
    }
    static get isDrawer() {
      return !1;
    }
    get telemetryFinalData() {
      return {
        type: "signature",
        hasDescription: !!this.#bl
      };
    }
    static computeTelemetryFinalData(t) {
      const e = t.get("hasDescription");
      return {
        hasAltText: e.get(!0) ?? 0,
        hasNoAltText: e.get(!1) ?? 0
      };
    }
    get isResizable() {
      return !0;
    }
    onScaleChanging() {
      null !== this._drawId && super.onScaleChanging();
    }
    render() {
      if (this.div) return this.div;
      let t, e;
      const {
        _isCopy: i
      } = this;
      if (i && (this._isCopy = !1, t = this.x, e = this.y), super.render(), null === this._drawId) {
        if (this.#vl) {
          const {
              lines: t,
              mustSmooth: e,
              areContours: i,
              description: s,
              uuid: n,
              heightInPage: r
            } = this.#vl,
            {
              rawDims: {
                pageWidth: a,
                pageHeight: o
              },
              rotation: l
            } = this.parent.viewport,
            h = en.processDrawnLines({
              lines: t,
              pageWidth: a,
              pageHeight: o,
              rotation: l,
              innerMargin: rn._INNER_MARGIN,
              mustSmooth: e,
              areContours: i
            });
          this.addSignature(h, r, s, n);
        } else this.div.setAttribute("data-l10n-args", JSON.stringify({
          description: ""
        })), this.div.hidden = !0, this._uiManager.getSignature(this);
      } else this.div.setAttribute("data-l10n-args", JSON.stringify({
        description: this.#bl || ""
      }));
      return i && (this._isCopy = !0, this._moveAfterPaste(t, e)), this.div;
    }
    setUuid(t) {
      this.#yl = t, this.addEditToolbar();
    }
    getUuid() {
      return this.#yl;
    }
    get description() {
      return this.#bl;
    }
    set description(t) {
      this.#bl = t, this.div && (this.div.setAttribute("data-l10n-args", JSON.stringify({
        description: t
      })), super.addEditToolbar().then(e => {
        e?.updateEditSignatureButton(t);
      }));
    }
    getSignaturePreview() {
      const {
          newCurves: t,
          areContours: e,
          thickness: i,
          width: s,
          height: n
        } = this.#vl,
        r = Math.max(s, n);
      return {
        areContours: e,
        outline: en.processDrawnLines({
          lines: {
            curves: t.map(t => ({
              points: t
            })),
            thickness: i,
            width: s,
            height: n
          },
          pageWidth: r,
          pageHeight: r,
          rotation: 0,
          innerMargin: 0,
          mustSmooth: !1,
          areContours: e
        }).outline
      };
    }
    get toolbarButtons() {
      return this._uiManager.signatureManager ? [["editSignature", this._uiManager.signatureManager]] : super.toolbarButtons;
    }
    addSignature(t, e, i, s) {
      const {
          x: n,
          y: r
        } = this,
        {
          outline: a
        } = this.#vl = t;
      let o;
      this.#fl = a instanceof tn, this.description = i, this.#fl ? o = rn.getDefaultDrawingOptions() : (o = rn._defaultDrawnSignatureOptions.clone(), o.updateProperties({
        "stroke-width": a.thickness
      })), this._addOutlines({
        drawOutlines: a,
        drawingOptions: o
      });
      const [, l] = this.pageDimensions;
      let h = e / l;
      h = h >= 1 ? .5 : h, this.width *= h / this.height, this.width >= 1 && (h *= .9 / this.width, this.width = .9), this.height = h, this.setDims(), this.x = n, this.y = r, this.center(), this._onResized(), this.onScaleChanging(), this.rotate(), this._uiManager.addToAnnotationStorage(this), this.setUuid(s), this._reportTelemetry({
        action: "pdfjs.signature.inserted",
        data: {
          hasBeenSaved: !!s,
          hasDescription: !!i
        }
      }), this.div.hidden = !1;
    }
    getFromImage(t) {
      const {
        rawDims: {
          pageWidth: e,
          pageHeight: i
        },
        rotation: s
      } = this.parent.viewport;
      return en.process(t, e, i, s, rn._INNER_MARGIN);
    }
    getFromText(t, e) {
      const {
        rawDims: {
          pageWidth: i,
          pageHeight: s
        },
        rotation: n
      } = this.parent.viewport;
      return en.extractContoursFromText(t, e, i, s, n, rn._INNER_MARGIN);
    }
    getDrawnSignature(t) {
      const {
        rawDims: {
          pageWidth: e,
          pageHeight: i
        },
        rotation: s
      } = this.parent.viewport;
      return en.processDrawnLines({
        lines: t,
        pageWidth: e,
        pageHeight: i,
        rotation: s,
        innerMargin: rn._INNER_MARGIN,
        mustSmooth: !1,
        areContours: !1
      });
    }
    createDrawingOptions({
      areContours: t,
      thickness: e
    }) {
      t ? this._drawingOptions = rn.getDefaultDrawingOptions() : (this._drawingOptions = rn._defaultDrawnSignatureOptions.clone(), this._drawingOptions.updateProperties({
        "stroke-width": e
      }));
    }
    serialize(t = !1) {
      if (this.isEmpty()) return null;
      const {
          lines: e,
          points: i
        } = this.serializeDraw(t),
        {
          _drawingOptions: {
            "stroke-width": s
          }
        } = this,
        n = Object.assign(super.serialize(t), {
          isSignature: !0,
          areContours: this.#fl,
          color: [0, 0, 0],
          thickness: this.#fl ? 0 : s
        });
      return this.addComment(n), t ? (n.paths = {
        lines: e,
        points: i
      }, n.uuid = this.#yl, n.isCopy = !0) : n.lines = e, this.#bl && (n.accessibilityData = {
        type: "Figure",
        alt: this.#bl
      }), n;
    }
    static deserializeDraw(t, e, i, s, n, r) {
      return r.areContours ? tn.deserialize(t, e, i, s, n, r) : Qs.deserialize(t, e, i, s, n, r);
    }
    static async deserialize(t, e, i) {
      const s = await super.deserialize(t, e, i);
      return s.#fl = t.areContours, s.description = t.accessibilityData?.alt || "", s.#yl = t.uuid, s;
    }
  }
  class an extends Ut {
    #wl = null;
    #xl = null;
    #Al = null;
    #_l = null;
    #Sl = null;
    #El = "";
    #Cl = null;
    #Tl = !1;
    #Ml = null;
    #kl = !1;
    #Dl = !1;
    static _type = "stamp";
    static _editorType = d.STAMP;
    constructor(t) {
      super({
        ...t,
        name: "stampEditor"
      }), this.#_l = t.bitmapUrl, this.#Sl = t.bitmapFile, this.defaultL10nId = "pdfjs-editor-stamp-editor";
    }
    static initialize(t, e) {
      Ut.initialize(t, e);
    }
    static isHandlingMimeForPasting(t) {
      return ft.includes(t);
    }
    static paste(t, e) {
      e.pasteEditor({
        mode: d.STAMP
      }, {
        bitmapFile: t.getAsFile()
      });
    }
    altTextFinish() {
      this._uiManager.useNewAltTextFlow && (this.div.hidden = !1), super.altTextFinish();
    }
    get telemetryFinalData() {
      return {
        type: "stamp",
        hasAltText: !!this.altTextData?.altText
      };
    }
    static computeTelemetryFinalData(t) {
      const e = t.get("hasAltText");
      return {
        hasAltText: e.get(!0) ?? 0,
        hasNoAltText: e.get(!1) ?? 0
      };
    }
    #Pl(t, e = !1) {
      t ? (this.#wl = t.bitmap, e || (this.#xl = t.id, this.#kl = t.isSvg), t.file && (this.#El = t.file.name), this.#Il()) : this.remove();
    }
    #Rl() {
      if (this.#Al = null, this._uiManager.enableWaiting(!1), this.#Cl) if (this._uiManager.useNewAltTextWhenAddingImage && this._uiManager.useNewAltTextFlow && this.#wl) this.addEditToolbar().then(() => {
        this._editToolbar.hide(), this._uiManager.editAltText(this, !0);
      });else {
        if (!this._uiManager.useNewAltTextWhenAddingImage && this._uiManager.useNewAltTextFlow && this.#wl) {
          this._reportTelemetry({
            action: "pdfjs.image.image_added",
            data: {
              alt_text_modal: !1,
              alt_text_type: "empty"
            }
          });
          try {
            this.mlGuessAltText();
          } catch {}
        }
        this.div.focus();
      }
    }
    async mlGuessAltText(t = null, e = !0) {
      if (this.hasAltTextData()) return null;
      const {
        mlManager: i
      } = this._uiManager;
      if (!i) throw new Error("No ML.");
      if (!(await i.isEnabledFor("altText"))) throw new Error("ML isn't enabled for alt text.");
      const {
          data: s,
          width: n,
          height: r
        } = t || this.copyCanvas(null, null, !0).imageData,
        a = await i.guess({
          name: "altText",
          request: {
            data: s,
            width: n,
            height: r,
            channels: s.length / (n * r)
          }
        });
      if (!a) throw new Error("No response from the AI service.");
      if (a.error) throw new Error("Error from the AI service.");
      if (a.cancel) return null;
      if (!a.output) throw new Error("No valid response from the AI service.");
      const o = a.output;
      return await this.setGuessedAltText(o), e && !this.hasAltTextData() && (this.altTextData = {
        alt: o,
        decorative: !1
      }), o;
    }
    #Ll() {
      if (this.#xl) return this._uiManager.enableWaiting(!0), void this._uiManager.imageManager.getFromId(this.#xl).then(t => this.#Pl(t, !0)).finally(() => this.#Rl());
      if (this.#_l) {
        const t = this.#_l;
        return this.#_l = null, this._uiManager.enableWaiting(!0), void (this.#Al = this._uiManager.imageManager.getFromUrl(t).then(t => this.#Pl(t)).finally(() => this.#Rl()));
      }
      if (this.#Sl) {
        const t = this.#Sl;
        return this.#Sl = null, this._uiManager.enableWaiting(!0), void (this.#Al = this._uiManager.imageManager.getFromFile(t).then(t => this.#Pl(t)).finally(() => this.#Rl()));
      }
      const t = document.createElement("input");
      t.type = "file", t.accept = ft.join(",");
      const e = this._uiManager._signal;
      this.#Al = new Promise(i => {
        t.addEventListener("change", async () => {
          if (t.files && 0 !== t.files.length) {
            this._uiManager.enableWaiting(!0);
            const e = await this._uiManager.imageManager.getFromFile(t.files[0]);
            this._reportTelemetry({
              action: "pdfjs.image.image_selected",
              data: {
                alt_text_modal: this._uiManager.useNewAltTextFlow
              }
            }), this.#Pl(e);
          } else this.remove();
          i();
        }, {
          signal: e
        }), t.addEventListener("cancel", () => {
          this.remove(), i();
        }, {
          signal: e
        });
      }).finally(() => this.#Rl()), t.click();
    }
    remove() {
      this.#xl && (this.#wl = null, this._uiManager.imageManager.deleteId(this.#xl), this.#Cl?.remove(), this.#Cl = null, this.#Ml && (clearTimeout(this.#Ml), this.#Ml = null)), super.remove();
    }
    rebuild() {
      this.parent ? (super.rebuild(), null !== this.div && (this.#xl && null === this.#Cl && this.#Ll(), this.isAttachedToDOM || this.parent.add(this))) : this.#xl && this.#Ll();
    }
    onceAdded(t) {
      this._isDraggable = !0, t && this.div.focus();
    }
    isEmpty() {
      return !(this.#Al || this.#wl || this.#_l || this.#Sl || this.#xl || this.#Tl);
    }
    get toolbarButtons() {
      return [["altText", this.createAltText()]];
    }
    get isResizable() {
      return !0;
    }
    render() {
      if (this.div) return this.div;
      let t, e;
      return this._isCopy && (t = this.x, e = this.y), super.render(), this.div.hidden = !0, this.createAltText(), this.#Tl || (this.#wl ? this.#Il() : this.#Ll()), this._isCopy && this._moveAfterPaste(t, e), this._uiManager.addShouldRescale(this), this.div;
    }
    setCanvas(t, e) {
      const {
        id: i,
        bitmap: s
      } = this._uiManager.imageManager.getFromCanvas(t, e);
      e.remove(), i && this._uiManager.imageManager.isValidId(i) && (this.#xl = i, s && (this.#wl = s), this.#Tl = !1, this.#Il());
    }
    _onResized() {
      this.onScaleChanging();
    }
    onScaleChanging() {
      this.parent && (null !== this.#Ml && clearTimeout(this.#Ml), this.#Ml = setTimeout(() => {
        this.#Ml = null, this.#Bl();
      }, 200));
    }
    #Il() {
      const {
        div: t
      } = this;
      let {
        width: e,
        height: i
      } = this.#wl;
      const [s, n] = this.pageDimensions,
        r = .75;
      if (this.width) e = this.width * s, i = this.height * n;else if (e > r * s || i > r * n) {
        const t = Math.min(r * s / e, r * n / i);
        e *= t, i *= t;
      }
      this._uiManager.enableWaiting(!1);
      const a = this.#Cl = document.createElement("canvas");
      a.setAttribute("role", "img"), this.addContainer(a), this.width = e / s, this.height = i / n, this.setDims(), this._initialOptions?.isCentered ? this.center() : this.fixAndSetPosition(), this._initialOptions = null, this._uiManager.useNewAltTextWhenAddingImage && this._uiManager.useNewAltTextFlow && !this.annotationElementId || (t.hidden = !1), this.#Bl(), this.#Dl || (this.parent.addUndoableEditor(this), this.#Dl = !0), this._reportTelemetry({
        action: "inserted_image"
      }), this.#El && this.div.setAttribute("aria-description", this.#El), this.annotationElementId || this._uiManager.a11yAlert("pdfjs-editor-stamp-added-alert");
    }
    copyCanvas(t, e, i = !1) {
      t || (t = 224);
      const {
          width: s,
          height: n
        } = this.#wl,
        r = new mt();
      let a = this.#wl,
        o = s,
        l = n,
        h = null;
      if (e) {
        if (s > e || n > e) {
          const t = Math.min(e / s, e / n);
          o = Math.floor(s * t), l = Math.floor(n * t);
        }
        h = document.createElement("canvas");
        const t = h.width = Math.ceil(o * r.sx),
          i = h.height = Math.ceil(l * r.sy);
        this.#kl || (a = this.#Fl(t, i));
        const c = h.getContext("2d");
        c.filter = this._uiManager.hcmFilter;
        let d = "white",
          u = "#cfcfd8";
        "none" !== this._uiManager.hcmFilter ? u = "black" : bt.isDarkMode && (d = "#8f8f9d", u = "#42414d");
        const p = 15,
          g = p * r.sx,
          m = p * r.sy,
          f = new OffscreenCanvas(2 * g, 2 * m),
          b = f.getContext("2d");
        b.fillStyle = d, b.fillRect(0, 0, 2 * g, 2 * m), b.fillStyle = u, b.fillRect(0, 0, g, m), b.fillRect(g, m, g, m), c.fillStyle = c.createPattern(f, "repeat"), c.fillRect(0, 0, t, i), c.drawImage(a, 0, 0, a.width, a.height, 0, 0, t, i);
      }
      let c = null;
      if (i) {
        let e, i;
        if (r.symmetric && a.width < t && a.height < t) e = a.width, i = a.height;else if (a = this.#wl, s > t || n > t) {
          const r = Math.min(t / s, t / n);
          e = Math.floor(s * r), i = Math.floor(n * r), this.#kl || (a = this.#Fl(e, i));
        }
        const o = new OffscreenCanvas(e, i).getContext("2d", {
          willReadFrequently: !0
        });
        o.drawImage(a, 0, 0, a.width, a.height, 0, 0, e, i), c = {
          width: e,
          height: i,
          data: o.getImageData(0, 0, e, i).data
        };
      }
      return {
        canvas: h,
        width: o,
        height: l,
        imageData: c
      };
    }
    #Fl(t, e) {
      const {
        width: i,
        height: s
      } = this.#wl;
      let n = i,
        r = s,
        a = this.#wl;
      for (; n > 2 * t || r > 2 * e;) {
        const i = n,
          s = r;
        n > 2 * t && (n = n >= 16384 ? Math.floor(n / 2) - 1 : Math.ceil(n / 2)), r > 2 * e && (r = r >= 16384 ? Math.floor(r / 2) - 1 : Math.ceil(r / 2));
        const o = new OffscreenCanvas(n, r);
        o.getContext("2d").drawImage(a, 0, 0, i, s, 0, 0, n, r), a = o.transferToImageBitmap();
      }
      return a;
    }
    #Bl() {
      const [t, e] = this.parentDimensions,
        {
          width: i,
          height: s
        } = this,
        n = new mt(),
        r = Math.ceil(i * t * n.sx),
        a = Math.ceil(s * e * n.sy),
        o = this.#Cl;
      if (!o || o.width === r && o.height === a) return;
      o.width = r, o.height = a;
      const l = this.#kl ? this.#wl : this.#Fl(r, a),
        h = o.getContext("2d");
      h.filter = this._uiManager.hcmFilter, h.drawImage(l, 0, 0, l.width, l.height, 0, 0, r, a);
    }
    #Ol(t) {
      if (t) {
        if (this.#kl) {
          const t = this._uiManager.imageManager.getSvgUrl(this.#xl);
          if (t) return t;
        }
        const t = document.createElement("canvas");
        return {
          width: t.width,
          height: t.height
        } = this.#wl, t.getContext("2d").drawImage(this.#wl, 0, 0), t.toDataURL();
      }
      if (this.#kl) {
        const [t, e] = this.pageDimensions,
          i = Math.round(this.width * t * Q.PDF_TO_CSS_UNITS),
          s = Math.round(this.height * e * Q.PDF_TO_CSS_UNITS),
          n = new OffscreenCanvas(i, s);
        return n.getContext("2d").drawImage(this.#wl, 0, 0, this.#wl.width, this.#wl.height, 0, 0, i, s), n.transferToImageBitmap();
      }
      return structuredClone(this.#wl);
    }
    static async deserialize(t, e, i) {
      let s = null,
        n = !1;
      if (t instanceof Bs) {
        const {
          data: {
            rect: r,
            rotation: a,
            id: o,
            structParent: l,
            popupRef: h,
            richText: c,
            contentsObj: u,
            creationDate: p,
            modificationDate: g
          },
          container: m,
          parent: {
            page: {
              pageNumber: f
            }
          },
          canvas: b
        } = t;
        let v, y;
        b ? (delete t.canvas, {
          id: v,
          bitmap: y
        } = i.imageManager.getFromCanvas(m.id, b), b.remove()) : (n = !0, t._hasNoCanvas = !0);
        const w = (await e._structTree.getAriaAttributes(`${G}${o}`))?.get("aria-label") || "";
        s = t = {
          annotationType: d.STAMP,
          bitmapId: v,
          bitmap: y,
          pageIndex: f - 1,
          rect: r.slice(0),
          rotation: a,
          annotationElementId: o,
          id: o,
          deleted: !1,
          accessibilityData: {
            decorative: !1,
            altText: w
          },
          isSvg: !1,
          structParent: l,
          popupRef: h,
          richText: c,
          comment: u?.str || null,
          creationDate: p,
          modificationDate: g
        };
      }
      const r = await super.deserialize(t, e, i),
        {
          rect: a,
          bitmap: o,
          bitmapUrl: l,
          bitmapId: h,
          isSvg: c,
          accessibilityData: u
        } = t;
      n ? (i.addMissingCanvas(t.id, r), r.#Tl = !0) : h && i.imageManager.isValidId(h) ? (r.#xl = h, o && (r.#wl = o)) : r.#_l = l, r.#kl = c;
      const [p, g] = r.pageDimensions;
      return r.width = (a[2] - a[0]) / p, r.height = (a[3] - a[1]) / g, u && (r.altTextData = u), r._initialData = s, t.comment && r.setCommentData(t), r.#Dl = !!s, r;
    }
    serialize(t = !1, e = null) {
      if (this.isEmpty()) return null;
      if (this.deleted) return this.serializeDeleted();
      const i = Object.assign(super.serialize(t), {
        bitmapId: this.#xl,
        isSvg: this.#kl
      });
      if (this.addComment(i), t) return i.bitmapUrl = this.#Ol(!0), i.accessibilityData = this.serializeAltText(!0), i.isCopy = !0, i;
      const {
        decorative: s,
        altText: n
      } = this.serializeAltText(!1);
      if (!s && n && (i.accessibilityData = {
        type: "Figure",
        alt: n
      }), this.annotationElementId) {
        const t = this.#xa(i);
        return t.isSame ? null : (t.isSameAltText ? delete i.accessibilityData : i.accessibilityData.structParent = this._initialData.structParent ?? -1, i.id = this.annotationElementId, delete i.bitmapId, i);
      }
      if (null === e) return i;
      e.stamps ||= new Map();
      const r = this.#kl ? (i.rect[2] - i.rect[0]) * (i.rect[3] - i.rect[1]) : null;
      if (e.stamps.has(this.#xl)) {
        if (this.#kl) {
          const t = e.stamps.get(this.#xl);
          r > t.area && (t.area = r, t.serialized.bitmap.close(), t.serialized.bitmap = this.#Ol(!1));
        }
      } else e.stamps.set(this.#xl, {
        area: r,
        serialized: i
      }), i.bitmap = this.#Ol(!1);
      return i;
    }
    #xa(t) {
      const {
          pageIndex: e,
          accessibilityData: {
            altText: i
          }
        } = this._initialData,
        s = t.pageIndex === e,
        n = (t.accessibilityData?.alt || "") === i;
      return {
        isSame: !this.hasEditedComment && !this._hasBeenMoved && !this._hasBeenResized && s && n,
        isSameAltText: n
      };
    }
    renderAnnotationElement(t) {
      return this.deleted ? (t.hide(), null) : (t.updateEdited({
        rect: this.getPDFRect(),
        popup: this.comment
      }), null);
    }
  }