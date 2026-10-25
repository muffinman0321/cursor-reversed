class CanvasExtraState {
  alphaIsShape = !1;
  fontSize = 0;
  fontSizeScale = 1;
  textMatrix = null;
  textMatrixScale = 1;
  fontMatrix = e;
  leading = 0;
  x = 0;
  y = 0;
  lineX = 0;
  lineY = 0;
  charSpacing = 0;
  wordSpacing = 0;
  textHScale = 1;
  textRenderingMode = f;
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
    i?.(this);
    this.clipBox = new Float32Array([0, 0, t, e]);
    this.minMax = _t.slice();
  }
  clone() {
    const t = Object.create(this);
    t.clipBox = this.clipBox.slice();
    t.minMax = this.minMax.slice();
    return t;
  }
  getPathBoundingBox(t = bt, e = null) {
    const i = this.minMax.slice();
    if (t === wt) {
      e || unreachable("Stroke bounding box must include transform.");
      Util.singularValueDecompose2dScale(e, Ct);
      const t = Ct[0] * this.lineWidth / 2,
        s = Ct[1] * this.lineWidth / 2;
      i[0] -= t;
      i[1] -= s;
      i[2] += t;
      i[3] += s;
    }
    return i;
  }
  updateClipFromPath() {
    const t = Util.intersect(this.clipBox, this.getPathBoundingBox());
    this.startNewPathAndClipBox(t || [0, 0, 0, 0]);
  }
  isEmptyClip() {
    return this.minMax[0] === 1 / 0;
  }
  startNewPathAndClipBox(t) {
    this.clipBox.set(t, 0);
    this.minMax.set(_t, 0);
  }
  getClippedPathBoundingBox(t = bt, e = null) {
    return Util.intersect(this.clipBox, this.getPathBoundingBox(t, e));
  }
}
function putBinaryImageData(t, e) {
  if (e instanceof ImageData) {
    t.putImageData(e, 0, 0);
    return;
  }
  const i = e.height,
    s = e.width,
    n = i % xt,
    r = (i - n) / xt,
    a = 0 === n ? r : r + 1,
    o = t.createImageData(s, xt);
  let l,
    h = 0;
  const d = e.data,
    c = o.data;
  let u, p, g, m;
  if (e.kind === x.GRAYSCALE_1BPP) {
    const e = d.byteLength,
      i = new Uint32Array(c.buffer, 0, c.byteLength >> 2),
      m = i.length,
      f = s + 7 >> 3,
      b = 4294967295,
      w = util_FeatureTest.isLittleEndian ? 4278190080 : 255;
    for (u = 0; u < a; u++) {
      g = u < r ? xt : n;
      l = 0;
      for (p = 0; p < g; p++) {
        const t = e - h;
        let n = 0;
        const r = t > f ? s : 8 * t - 7,
          a = -8 & r;
        let o = 0,
          c = 0;
        for (; n < a; n += 8) {
          c = d[h++];
          i[l++] = 128 & c ? b : w;
          i[l++] = 64 & c ? b : w;
          i[l++] = 32 & c ? b : w;
          i[l++] = 16 & c ? b : w;
          i[l++] = 8 & c ? b : w;
          i[l++] = 4 & c ? b : w;
          i[l++] = 2 & c ? b : w;
          i[l++] = 1 & c ? b : w;
        }
        for (; n < r; n++) {
          if (0 === o) {
            c = d[h++];
            o = 128;
          }
          i[l++] = c & o ? b : w;
          o >>= 1;
        }
      }
      for (; l < m;) i[l++] = 0;
      t.putImageData(o, 0, u * xt);
    }
  } else if (e.kind === x.RGBA_32BPP) {
    p = 0;
    m = s * xt * 4;
    for (u = 0; u < r; u++) {
      c.set(d.subarray(h, h + m));
      h += m;
      t.putImageData(o, 0, p);
      p += xt;
    }
    if (u < a) {
      m = s * n * 4;
      c.set(d.subarray(h, h + m));
      t.putImageData(o, 0, p);
    }
  } else {
    if (e.kind !== x.RGB_24BPP) throw new Error(`bad image kind: ${e.kind}`);
    g = xt;
    m = s * g;
    for (u = 0; u < a; u++) {
      if (u >= r) {
        g = n;
        m = s * g;
      }
      l = 0;
      for (p = m; p--;) {
        c[l++] = d[h++];
        c[l++] = d[h++];
        c[l++] = d[h++];
        c[l++] = 255;
      }
      t.putImageData(o, 0, u * xt);
    }
  }
}
function putBinaryImageMask(t, e) {
  if (e.bitmap) {
    t.drawImage(e.bitmap, 0, 0);
    return;
  }
  const i = e.height,
    s = e.width,
    n = i % xt,
    r = (i - n) / xt,
    a = 0 === n ? r : r + 1,
    o = t.createImageData(s, xt);
  let l = 0;
  const h = e.data,
    d = o.data;
  for (let e = 0; e < a; e++) {
    const i = e < r ? xt : n;
    ({
      srcPos: l
    } = convertBlackAndWhiteToRGBA({
      src: h,
      srcPos: l,
      dest: d,
      width: s,
      height: i,
      nonBlackColor: 0
    }));
    t.putImageData(o, 0, e * xt);
  }
}
function copyCtxState(t, e) {
  const i = ["strokeStyle", "fillStyle", "fillRule", "globalAlpha", "lineWidth", "lineCap", "lineJoin", "miterLimit", "globalCompositeOperation", "font", "filter"];
  for (const s of i) void 0 !== t[s] && (e[s] = t[s]);
  if (void 0 !== t.setLineDash) {
    e.setLineDash(t.getLineDash());
    e.lineDashOffset = t.lineDashOffset;
  }
}
function resetCtxToDefault(t) {
  t.strokeStyle = t.fillStyle = "#000000";
  t.fillRule = "nonzero";
  t.globalAlpha = 1;
  t.lineWidth = 1;
  t.lineCap = "butt";
  t.lineJoin = "miter";
  t.miterLimit = 10;
  t.globalCompositeOperation = "source-over";
  t.font = "10px sans-serif";
  if (void 0 !== t.setLineDash) {
    t.setLineDash([]);
    t.lineDashOffset = 0;
  }
  const {
    filter: e
  } = t;
  "none" !== e && "" !== e && (t.filter = "none");
}
function getImageSmoothingEnabled(t, e) {
  if (e) return !0;
  Util.singularValueDecompose2dScale(t, Ct);
  const i = Math.fround(OutputScale.pixelRatio * PixelsPerInch.PDF_TO_CSS_UNITS);
  return Ct[0] <= i && Ct[1] <= i;
}
const St = ["butt", "round", "square"],
  Tt = ["miter", "round", "bevel"],
  Dt = {},
  Mt = {};