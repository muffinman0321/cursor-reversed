function Li(t, e, i, s, n, r, a, o, l, h) {
      const [c, d, u, p, g, m] = Ft(t);
      if (0 === d && 0 === u) {
        const f = a * c + g,
          b = Math.round(f),
          v = o * p + m,
          y = Math.round(v),
          w = (a + l) * c + g,
          x = Math.abs(Math.round(w) - b) || 1,
          A = (o + h) * p + m,
          _ = Math.abs(Math.round(A) - y) || 1;
        return t.setTransform(Math.sign(c), 0, 0, Math.sign(p), b, y), t.drawImage(e, i, s, n, r, 0, 0, x, _), t.setTransform(c, d, u, p, g, m), [x, _];
      }
      if (0 === c && 0 === p) {
        const f = o * u + g,
          b = Math.round(f),
          v = a * d + m,
          y = Math.round(v),
          w = (o + h) * u + g,
          x = Math.abs(Math.round(w) - b) || 1,
          A = (a + l) * d + m,
          _ = Math.abs(Math.round(A) - y) || 1;
        return t.setTransform(0, Math.sign(d), Math.sign(u), 0, b, y), t.drawImage(e, i, s, n, r, 0, 0, _, x), t.setTransform(c, d, u, p, g, m), [_, x];
      }
      t.drawImage(e, i, s, n, r, a, o, l, h);
      return [Math.hypot(c, d) * l, Math.hypot(u, p) * h];
    }
    class Bi {
      alphaIsShape = !1;
      fontSize = 0;
      fontSizeScale = 1;
      textMatrix = null;
      textMatrixScale = 1;
      fontMatrix = l;
      leading = 0;
      x = 0;
      y = 0;
      lineX = 0;
      lineY = 0;
      charSpacing = 0;
      wordSpacing = 0;
      textHScale = 1;
      textRenderingMode = _;
      textRise = 0;
      fillColor = "#000000";
      strokeColor = "#000000";
      patternFill = !1;
      patternStroke = !1;
      fillAlpha = 1;
      strokeAlpha = 1;
      lineWidth = 1;
      activeSMask = null;
      transferMaps = "none";
      constructor(t, e, i) {
        i?.(this), this.clipBox = new Float32Array([0, 0, t, e]), this.minMax = Ii.slice();
      }
      clone() {
        const t = Object.create(this);
        return t.clipBox = this.clipBox.slice(), t.minMax = this.minMax.slice(), t;
      }
      getPathBoundingBox(t = mi, e = null) {
        const i = this.minMax.slice();
        if (t === fi) {
          e || X("Stroke bounding box must include transform."), ct.singularValueDecompose2dScale(e, Pi);
          const t = Pi[0] * this.lineWidth / 2,
            s = Pi[1] * this.lineWidth / 2;
          i[0] -= t, i[1] -= s, i[2] += t, i[3] += s;
        }
        return i;
      }
      updateClipFromPath() {
        const t = ct.intersect(this.clipBox, this.getPathBoundingBox());
        this.startNewPathAndClipBox(t || [0, 0, 0, 0]);
      }
      isEmptyClip() {
        return this.minMax[0] === 1 / 0;
      }
      startNewPathAndClipBox(t) {
        this.clipBox.set(t, 0), this.minMax.set(Ii, 0);
      }
      getClippedPathBoundingBox(t = mi, e = null) {
        return ct.intersect(this.clipBox, this.getPathBoundingBox(t, e));
      }
    }
    function Fi(t, e) {
      if (e instanceof ImageData) return void t.putImageData(e, 0, 0);
      const i = e.height,
        s = e.width,
        n = i % ki,
        r = (i - n) / ki,
        a = 0 === n ? r : r + 1,
        o = t.createImageData(s, ki);
      let l,
        h = 0;
      const c = e.data,
        d = o.data;
      let u, p, g, m;
      if (e.kind === k.GRAYSCALE_1BPP) {
        const e = c.byteLength,
          i = new Uint32Array(d.buffer, 0, d.byteLength >> 2),
          m = i.length,
          f = s + 7 >> 3,
          b = 4294967295,
          v = lt.isLittleEndian ? 4278190080 : 255;
        for (u = 0; u < a; u++) {
          for (g = u < r ? ki : n, l = 0, p = 0; p < g; p++) {
            const t = e - h;
            let n = 0;
            const r = t > f ? s : 8 * t - 7,
              a = -8 & r;
            let o = 0,
              d = 0;
            for (; n < a; n += 8) d = c[h++], i[l++] = 128 & d ? b : v, i[l++] = 64 & d ? b : v, i[l++] = 32 & d ? b : v, i[l++] = 16 & d ? b : v, i[l++] = 8 & d ? b : v, i[l++] = 4 & d ? b : v, i[l++] = 2 & d ? b : v, i[l++] = 1 & d ? b : v;
            for (; n < r; n++) 0 === o && (d = c[h++], o = 128), i[l++] = d & o ? b : v, o >>= 1;
          }
          for (; l < m;) i[l++] = 0;
          t.putImageData(o, 0, u * ki);
        }
      } else if (e.kind === k.RGBA_32BPP) {
        for (p = 0, m = s * ki * 4, u = 0; u < r; u++) d.set(c.subarray(h, h + m)), h += m, t.putImageData(o, 0, p), p += ki;
        u < a && (m = s * n * 4, d.set(c.subarray(h, h + m)), t.putImageData(o, 0, p));
      } else {
        if (e.kind !== k.RGB_24BPP) throw new Error(`bad image kind: ${e.kind}`);
        for (g = ki, m = s * g, u = 0; u < a; u++) {
          for (u >= r && (g = n, m = s * g), l = 0, p = m; p--;) d[l++] = c[h++], d[l++] = c[h++], d[l++] = c[h++], d[l++] = 255;
          t.putImageData(o, 0, u * ki);
        }
      }
    }
    function Oi(t, e) {
      if (e.bitmap) return void t.drawImage(e.bitmap, 0, 0);
      const i = e.height,
        s = e.width,
        n = i % ki,
        r = (i - n) / ki,
        a = 0 === n ? r : r + 1,
        o = t.createImageData(s, ki);
      let l = 0;
      const h = e.data,
        c = o.data;
      for (let e = 0; e < a; e++) {
        const i = e < r ? ki : n;
        ({
          srcPos: l
        } = Mi({
          src: h,
          srcPos: l,
          dest: c,
          width: s,
          height: i,
          nonBlackColor: 0
        })), t.putImageData(o, 0, e * ki);
      }
    }
    function Ni(t, e) {
      const i = ["strokeStyle", "fillStyle", "fillRule", "globalAlpha", "lineWidth", "lineCap", "lineJoin", "miterLimit", "globalCompositeOperation", "font", "filter"];
      for (const s of i) void 0 !== t[s] && (e[s] = t[s]);
      void 0 !== t.setLineDash && (e.setLineDash(t.getLineDash()), e.lineDashOffset = t.lineDashOffset);
    }
    function Ui(t) {
      t.strokeStyle = t.fillStyle = "#000000", t.fillRule = "nonzero", t.globalAlpha = 1, t.lineWidth = 1, t.lineCap = "butt", t.lineJoin = "miter", t.miterLimit = 10, t.globalCompositeOperation = "source-over", t.font = "10px sans-serif", void 0 !== t.setLineDash && (t.setLineDash([]), t.lineDashOffset = 0);
      const {
        filter: e
      } = t;
      "none" !== e && "" !== e && (t.filter = "none");
    }
    function zi(t, e) {
      if (e) return !0;
      ct.singularValueDecompose2dScale(t, Pi);
      const i = Math.fround(Ut.pixelRatio * xt.PDF_TO_CSS_UNITS);
      return Pi[0] <= i && Pi[1] <= i;
    }
    const Hi = ["butt", "round", "square"],
      ji = ["miter", "round", "bevel"],
      $i = {},
      Vi = {};