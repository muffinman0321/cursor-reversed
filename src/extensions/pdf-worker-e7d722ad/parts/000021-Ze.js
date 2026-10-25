class Ze {
    alphaIsShape = !1;
    fontSize = 0;
    fontSizeScale = 1;
    textMatrix = null;
    textMatrixScale = 1;
    fontMatrix = o;
    leading = 0;
    x = 0;
    y = 0;
    lineX = 0;
    lineY = 0;
    charSpacing = 0;
    wordSpacing = 0;
    textHScale = 1;
    textRenderingMode = 0;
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
      i?.(this), this.clipBox = new Float32Array([0, 0, t, e]), this.minMax = Ke.slice();
    }
    clone() {
      const t = Object.create(this);
      return t.clipBox = this.clipBox.slice(), t.minMax = this.minMax.slice(), t;
    }
    getPathBoundingBox(t = Be, e = null) {
      const i = this.minMax.slice();
      if (t === Fe) {
        e || S("Stroke bounding box must include transform."), z.singularValueDecompose2dScale(e, Ye);
        const t = Ye[0] * this.lineWidth / 2,
          s = Ye[1] * this.lineWidth / 2;
        i[0] -= t, i[1] -= s, i[2] += t, i[3] += s;
      }
      return i;
    }
    updateClipFromPath() {
      const t = z.intersect(this.clipBox, this.getPathBoundingBox());
      this.startNewPathAndClipBox(t || [0, 0, 0, 0]);
    }
    isEmptyClip() {
      return this.minMax[0] === 1 / 0;
    }
    startNewPathAndClipBox(t) {
      this.clipBox.set(t, 0), this.minMax.set(Ke, 0);
    }
    getClippedPathBoundingBox(t = Be, e = null) {
      return z.intersect(this.clipBox, this.getPathBoundingBox(t, e));
    }
  }
  function ti(t, e) {
    if (e instanceof ImageData) return void t.putImageData(e, 0, 0);
    const i = e.height,
      s = e.width,
      n = i % qe,
      r = (i - n) / qe,
      a = 0 === n ? r : r + 1,
      o = t.createImageData(s, qe);
    let l,
      h = 0;
    const c = e.data,
      d = o.data;
    let u, p, m, f;
    if (e.kind === g.GRAYSCALE_1BPP) {
      const e = c.byteLength,
        i = new Uint32Array(d.buffer, 0, d.byteLength >> 2),
        g = i.length,
        f = s + 7 >> 3,
        b = 4294967295,
        v = N.isLittleEndian ? 4278190080 : 255;
      for (u = 0; u < a; u++) {
        for (m = u < r ? qe : n, l = 0, p = 0; p < m; p++) {
          const t = e - h;
          let n = 0;
          const r = t > f ? s : 8 * t - 7,
            a = -8 & r;
          let o = 0,
            d = 0;
          for (; n < a; n += 8) d = c[h++], i[l++] = 128 & d ? b : v, i[l++] = 64 & d ? b : v, i[l++] = 32 & d ? b : v, i[l++] = 16 & d ? b : v, i[l++] = 8 & d ? b : v, i[l++] = 4 & d ? b : v, i[l++] = 2 & d ? b : v, i[l++] = 1 & d ? b : v;
          for (; n < r; n++) 0 === o && (d = c[h++], o = 128), i[l++] = d & o ? b : v, o >>= 1;
        }
        for (; l < g;) i[l++] = 0;
        t.putImageData(o, 0, u * qe);
      }
    } else if (e.kind === g.RGBA_32BPP) {
      for (p = 0, f = s * qe * 4, u = 0; u < r; u++) d.set(c.subarray(h, h + f)), h += f, t.putImageData(o, 0, p), p += qe;
      u < a && (f = s * n * 4, d.set(c.subarray(h, h + f)), t.putImageData(o, 0, p));
    } else {
      if (e.kind !== g.RGB_24BPP) throw new Error(`bad image kind: ${e.kind}`);
      for (m = qe, f = s * m, u = 0; u < a; u++) {
        for (u >= r && (m = n, f = s * m), l = 0, p = f; p--;) d[l++] = c[h++], d[l++] = c[h++], d[l++] = c[h++], d[l++] = 255;
        t.putImageData(o, 0, u * qe);
      }
    }
  }
  function ei(t, e) {
    if (e.bitmap) return void t.drawImage(e.bitmap, 0, 0);
    const i = e.height,
      s = e.width,
      n = i % qe,
      r = (i - n) / qe,
      a = 0 === n ? r : r + 1,
      o = t.createImageData(s, qe);
    let l = 0;
    const h = e.data,
      c = o.data;
    for (let e = 0; e < a; e++) {
      const i = e < r ? qe : n;
      ({
        srcPos: l
      } = We({
        src: h,
        srcPos: l,
        dest: c,
        width: s,
        height: i,
        nonBlackColor: 0
      })), t.putImageData(o, 0, e * qe);
    }
  }
  function ii(t, e) {
    const i = ["strokeStyle", "fillStyle", "fillRule", "globalAlpha", "lineWidth", "lineCap", "lineJoin", "miterLimit", "globalCompositeOperation", "font", "filter"];
    for (const s of i) void 0 !== t[s] && (e[s] = t[s]);
    void 0 !== t.setLineDash && (e.setLineDash(t.getLineDash()), e.lineDashOffset = t.lineDashOffset);
  }
  function si(t) {
    t.strokeStyle = t.fillStyle = "#000000", t.fillRule = "nonzero", t.globalAlpha = 1, t.lineWidth = 1, t.lineCap = "butt", t.lineJoin = "miter", t.miterLimit = 10, t.globalCompositeOperation = "source-over", t.font = "10px sans-serif", void 0 !== t.setLineDash && (t.setLineDash([]), t.lineDashOffset = 0);
    const {
      filter: e
    } = t;
    "none" !== e && "" !== e && (t.filter = "none");
  }
  function ni(t, e) {
    if (e) return !0;
    z.singularValueDecompose2dScale(t, Ye);
    const i = Math.fround(mt.pixelRatio * Q.PDF_TO_CSS_UNITS);
    return Ye[0] <= i && Ye[1] <= i;
  }
  const ri = ["butt", "round", "square"],
    ai = ["miter", "round", "bevel"],
    oi = {},
    li = {};