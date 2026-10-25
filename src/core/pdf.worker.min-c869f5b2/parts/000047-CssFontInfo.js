class CssFontInfo {
  #E;
  #$;
  #G;
  static strings = ["fontFamily", "fontWeight", "italicAngle"];
  static write(e) {
    const t = new TextEncoder(),
      a = {};
    let r = 0;
    for (const i of CssFontInfo.strings) {
      const n = t.encode(e[i]);
      a[i] = n;
      r += 4 + n.length;
    }
    const i = new ArrayBuffer(r),
      n = new Uint8Array(i),
      s = new DataView(i);
    let o = 0;
    for (const e of CssFontInfo.strings) {
      const t = a[e],
        r = t.length;
      s.setUint32(o, r);
      n.set(t, o + 4);
      o += 4 + r;
    }
    assert(o === i.byteLength, "CssFontInfo.write: Buffer overflow");
    return i;
  }
  constructor(e) {
    this.#E = e;
    this.#$ = new DataView(this.#E);
    this.#G = new TextDecoder();
  }
  #V(e) {
    assert(e < CssFontInfo.strings.length, "Invalid string index");
    let t = 0;
    for (let a = 0; a < e; a++) t += this.#$.getUint32(t) + 4;
    const a = this.#$.getUint32(t);
    return this.#G.decode(new Uint8Array(this.#E, t + 4, a));
  }
  get fontFamily() {
    return this.#V(0);
  }
  get fontWeight() {
    return this.#V(1);
  }
  get italicAngle() {
    return this.#V(2);
  }
}
class SystemFontInfo {
  #E;
  #$;
  #G;
  static strings = ["css", "loadedName", "baseFontName", "src"];
  static write(e) {
    const t = new TextEncoder(),
      a = {};
    let r = 0;
    for (const i of SystemFontInfo.strings) {
      const n = t.encode(e[i]);
      a[i] = n;
      r += 4 + n.length;
    }
    r += 4;
    let i,
      n,
      s = 1 + r;
    if (e.style) {
      i = t.encode(e.style.style);
      n = t.encode(e.style.weight);
      s += 4 + i.length + 4 + n.length;
    }
    const o = new ArrayBuffer(s),
      c = new Uint8Array(o),
      l = new DataView(o);
    let h = 0;
    l.setUint8(h++, e.guessFallback ? 1 : 0);
    l.setUint32(h, 0);
    h += 4;
    r = 0;
    for (const e of SystemFontInfo.strings) {
      const t = a[e],
        i = t.length;
      r += 4 + i;
      l.setUint32(h, i);
      c.set(t, h + 4);
      h += 4 + i;
    }
    l.setUint32(h - r - 4, r);
    if (e.style) {
      l.setUint32(h, i.length);
      c.set(i, h + 4);
      h += 4 + i.length;
      l.setUint32(h, n.length);
      c.set(n, h + 4);
      h += 4 + n.length;
    }
    assert(h <= o.byteLength, "SubstitionInfo.write: Buffer overflow");
    return o.transferToFixedLength(h);
  }
  constructor(e) {
    this.#E = e;
    this.#$ = new DataView(this.#E);
    this.#G = new TextDecoder();
  }
  get guessFallback() {
    return 0 !== this.#$.getUint8(0);
  }
  #V(e) {
    assert(e < SystemFontInfo.strings.length, "Invalid string index");
    let t = 5;
    for (let a = 0; a < e; a++) t += this.#$.getUint32(t) + 4;
    const a = this.#$.getUint32(t);
    return this.#G.decode(new Uint8Array(this.#E, t + 4, a));
  }
  get css() {
    return this.#V(0);
  }
  get loadedName() {
    return this.#V(1);
  }
  get baseFontName() {
    return this.#V(2);
  }
  get src() {
    return this.#V(3);
  }
  get style() {
    let e = 1;
    e += 4 + this.#$.getUint32(e);
    const t = this.#$.getUint32(e),
      a = this.#G.decode(new Uint8Array(this.#E, e + 4, t));
    e += 4 + t;
    const r = this.#$.getUint32(e);
    return {
      style: a,
      weight: this.#G.decode(new Uint8Array(this.#E, e + 4, r))
    };
  }
}
class FontInfo {
  static bools = ["black", "bold", "disableFontFace", "fontExtraProperties", "isInvalidPDFjsFont", "isType3Font", "italic", "missingFile", "remeasure", "vertical"];
  static numbers = ["ascent", "defaultWidth", "descent"];
  static strings = ["fallbackName", "loadedName", "mimetype", "name"];
  static #K = Math.ceil(2 * this.bools.length / 8);
  static #J = this.#K + 8 * this.numbers.length;
  static #Y = this.#J + 1 + 8;
  static #Z = this.#Y + 1 + 48;
  static #Q = this.#Z + 1 + 6;
  #E;
  #G;
  #$;
  constructor({
    data: e,
    extra: t
  }) {
    this.#E = e;
    this.#G = new TextDecoder();
    this.#$ = new DataView(this.#E);
    t && Object.assign(this, t);
  }
  #ee(e) {
    assert(e < FontInfo.bools.length, "Invalid boolean index");
    const t = Math.floor(e / 4),
      a = 2 * e % 8,
      r = this.#$.getUint8(t) >> a & 3;
    return 0 === r ? void 0 : 2 === r;
  }
  get black() {
    return this.#ee(0);
  }
  get bold() {
    return this.#ee(1);
  }
  get disableFontFace() {
    return this.#ee(2);
  }
  get fontExtraProperties() {
    return this.#ee(3);
  }
  get isInvalidPDFjsFont() {
    return this.#ee(4);
  }
  get isType3Font() {
    return this.#ee(5);
  }
  get italic() {
    return this.#ee(6);
  }
  get missingFile() {
    return this.#ee(7);
  }
  get remeasure() {
    return this.#ee(8);
  }
  get vertical() {
    return this.#ee(9);
  }
  #te(e) {
    assert(e < FontInfo.numbers.length, "Invalid number index");
    return this.#$.getFloat64(FontInfo.#K + 8 * e);
  }
  get ascent() {
    return this.#te(0);
  }
  get defaultWidth() {
    return this.#te(1);
  }
  get descent() {
    return this.#te(2);
  }
  get bbox() {
    let e = FontInfo.#J;
    if (0 === this.#$.getUint8(e)) return;
    e += 1;
    const t = [];
    for (let a = 0; a < 4; a++) {
      t.push(this.#$.getInt16(e, !0));
      e += 2;
    }
    return t;
  }
  get fontMatrix() {
    let e = FontInfo.#Y;
    if (0 === this.#$.getUint8(e)) return;
    e += 1;
    const t = [];
    for (let a = 0; a < 6; a++) {
      t.push(this.#$.getFloat64(e, !0));
      e += 8;
    }
    return t;
  }
  get defaultVMetrics() {
    let e = FontInfo.#Z;
    if (0 === this.#$.getUint8(e)) return;
    e += 1;
    const t = [];
    for (let a = 0; a < 3; a++) {
      t.push(this.#$.getInt16(e, !0));
      e += 2;
    }
    return t;
  }
  #V(e) {
    assert(e < FontInfo.strings.length, "Invalid string index");
    let t = FontInfo.#Q + 4;
    for (let a = 0; a < e; a++) t += this.#$.getUint32(t) + 4;
    const a = this.#$.getUint32(t),
      r = new Uint8Array(a);
    r.set(new Uint8Array(this.#E, t + 4, a));
    return this.#G.decode(r);
  }
  get fallbackName() {
    return this.#V(0);
  }
  get loadedName() {
    return this.#V(1);
  }
  get mimetype() {
    return this.#V(2);
  }
  get name() {
    return this.#V(3);
  }
  get data() {
    let e = FontInfo.#Q;
    e += 4 + this.#$.getUint32(e);
    e += 4 + this.#$.getUint32(e);
    e += 4 + this.#$.getUint32(e);
    const t = this.#$.getUint32(e);
    if (0 !== t) return new Uint8Array(this.#E, e + 4, t);
  }
  clearData() {
    let e = FontInfo.#Q;
    e += 4 + this.#$.getUint32(e);
    e += 4 + this.#$.getUint32(e);
    e += 4 + this.#$.getUint32(e);
    const t = this.#$.getUint32(e);
    new Uint8Array(this.#E, e + 4, t).fill(0);
    this.#$.setUint32(e, 0);
  }
  get cssFontInfo() {
    let e = FontInfo.#Q;
    e += 4 + this.#$.getUint32(e);
    e += 4 + this.#$.getUint32(e);
    const t = this.#$.getUint32(e);
    if (0 === t) return null;
    const a = new Uint8Array(t);
    a.set(new Uint8Array(this.#E, e + 4, t));
    return new CssFontInfo(a.buffer);
  }
  get systemFontInfo() {
    let e = FontInfo.#Q;
    e += 4 + this.#$.getUint32(e);
    const t = this.#$.getUint32(e);
    if (0 === t) return null;
    const a = new Uint8Array(t);
    a.set(new Uint8Array(this.#E, e + 4, t));
    return new SystemFontInfo(a.buffer);
  }
  static write(e) {
    const t = e.systemFontInfo ? SystemFontInfo.write(e.systemFontInfo) : null,
      a = e.cssFontInfo ? CssFontInfo.write(e.cssFontInfo) : null,
      r = new TextEncoder(),
      i = {};
    let n = 0;
    for (const t of FontInfo.strings) {
      i[t] = r.encode(e[t]);
      n += 4 + i[t].length;
    }
    const s = FontInfo.#Q + 4 + n + 4 + (t ? t.byteLength : 0) + 4 + (a ? a.byteLength : 0) + 4 + (e.data ? e.data.length : 0),
      o = new ArrayBuffer(s),
      c = new Uint8Array(o),
      l = new DataView(o);
    let h = 0;
    const u = FontInfo.bools.length;
    let d = 0,
      f = 0;
    for (let t = 0; t < u; t++) {
      const a = e[FontInfo.bools[t]];
      d |= (void 0 === a ? 0 : a ? 2 : 1) << f;
      f += 2;
      if (8 === f || t === u - 1) {
        l.setUint8(h++, d);
        d = 0;
        f = 0;
      }
    }
    assert(h === FontInfo.#K, "FontInfo.write: Boolean properties offset mismatch");
    for (const t of FontInfo.numbers) {
      l.setFloat64(h, e[t]);
      h += 8;
    }
    assert(h === FontInfo.#J, "FontInfo.write: Number properties offset mismatch");
    if (e.bbox) {
      l.setUint8(h++, 4);
      for (const t of e.bbox) {
        l.setInt16(h, t, !0);
        h += 2;
      }
    } else {
      l.setUint8(h++, 0);
      h += 8;
    }
    assert(h === FontInfo.#Y, "FontInfo.write: BBox properties offset mismatch");
    if (e.fontMatrix) {
      l.setUint8(h++, 6);
      for (const t of e.fontMatrix) {
        l.setFloat64(h, t, !0);
        h += 8;
      }
    } else {
      l.setUint8(h++, 0);
      h += 48;
    }
    assert(h === FontInfo.#Z, "FontInfo.write: FontMatrix properties offset mismatch");
    if (e.defaultVMetrics) {
      l.setUint8(h++, 1);
      for (const t of e.defaultVMetrics) {
        l.setInt16(h, t, !0);
        h += 2;
      }
    } else {
      l.setUint8(h++, 0);
      h += 6;
    }
    assert(h === FontInfo.#Q, "FontInfo.write: DefaultVMetrics properties offset mismatch");
    l.setUint32(FontInfo.#Q, 0);
    h += 4;
    for (const e of FontInfo.strings) {
      const t = i[e],
        a = t.length;
      l.setUint32(h, a);
      c.set(t, h + 4);
      h += 4 + a;
    }
    l.setUint32(FontInfo.#Q, h - FontInfo.#Q - 4);
    if (t) {
      const e = t.byteLength;
      l.setUint32(h, e);
      assert(h + 4 + e <= o.byteLength, "FontInfo.write: Buffer overflow at systemFontInfo");
      c.set(new Uint8Array(t), h + 4);
      h += 4 + e;
    } else {
      l.setUint32(h, 0);
      h += 4;
    }
    if (a) {
      const e = a.byteLength;
      l.setUint32(h, e);
      assert(h + 4 + e <= o.byteLength, "FontInfo.write: Buffer overflow at cssFontInfo");
      c.set(new Uint8Array(a), h + 4);
      h += 4 + e;
    } else {
      l.setUint32(h, 0);
      h += 4;
    }
    if (void 0 === e.data) {
      l.setUint32(h, 0);
      h += 4;
    } else {
      l.setUint32(h, e.data.length);
      c.set(e.data, h + 4);
      h += 4 + e.data.length;
    }
    assert(h <= o.byteLength, "FontInfo.write: Buffer overflow");
    return o.transferToFixedLength(h);
  }
}
const sn = {
    style: "normal",
    weight: "normal"
  },
  on = {
    style: "normal",
    weight: "bold"
  },
  cn = {
    style: "italic",
    weight: "normal"
  },
  ln = {
    style: "italic",
    weight: "bold"
  },
  hn = new Map([["Times-Roman", {
    local: ["Times New Roman", "Times-Roman", "Times", "Liberation Serif", "Nimbus Roman", "Nimbus Roman L", "Tinos", "Thorndale", "TeX Gyre Termes", "FreeSerif", "Linux Libertine O", "Libertinus Serif", "DejaVu Serif", "Bitstream Vera Serif", "Ubuntu"],
    style: sn,
    ultimate: "serif"
  }], ["Times-Bold", {
    alias: "Times-Roman",
    style: on,
    ultimate: "serif"
  }], ["Times-Italic", {
    alias: "Times-Roman",
    style: cn,
    ultimate: "serif"
  }], ["Times-BoldItalic", {
    alias: "Times-Roman",
    style: ln,
    ultimate: "serif"
  }], ["Helvetica", {
    local: ["Helvetica", "Helvetica Neue", "Arial", "Arial Nova", "Liberation Sans", "Arimo", "Nimbus Sans", "Nimbus Sans L", "A030", "TeX Gyre Heros", "FreeSans", "DejaVu Sans", "Albany", "Bitstream Vera Sans", "Arial Unicode MS", "Microsoft Sans Serif", "Apple Symbols", "Cantarell"],
    path: "LiberationSans-Regular.ttf",
    style: sn,
    ultimate: "sans-serif"
  }], ["Helvetica-Bold", {
    alias: "Helvetica",
    path: "LiberationSans-Bold.ttf",
    style: on,
    ultimate: "sans-serif"
  }], ["Helvetica-Oblique", {
    alias: "Helvetica",
    path: "LiberationSans-Italic.ttf",
    style: cn,
    ultimate: "sans-serif"
  }], ["Helvetica-BoldOblique", {
    alias: "Helvetica",
    path: "LiberationSans-BoldItalic.ttf",
    style: ln,
    ultimate: "sans-serif"
  }], ["Courier", {
    local: ["Courier", "Courier New", "Liberation Mono", "Nimbus Mono", "Nimbus Mono L", "Cousine", "Cumberland", "TeX Gyre Cursor", "FreeMono", "Linux Libertine Mono O", "Libertinus Mono"],
    style: sn,
    ultimate: "monospace"
  }], ["Courier-Bold", {
    alias: "Courier",
    style: on,
    ultimate: "monospace"
  }], ["Courier-Oblique", {
    alias: "Courier",
    style: cn,
    ultimate: "monospace"
  }], ["Courier-BoldOblique", {
    alias: "Courier",
    style: ln,
    ultimate: "monospace"
  }], ["ArialBlack", {
    local: ["Arial Black"],
    style: {
      style: "normal",
      weight: "900"
    },
    fallback: "Helvetica-Bold"
  }], ["ArialBlack-Bold", {
    alias: "ArialBlack"
  }], ["ArialBlack-Italic", {
    alias: "ArialBlack",
    style: {
      style: "italic",
      weight: "900"
    },
    fallback: "Helvetica-BoldOblique"
  }], ["ArialBlack-BoldItalic", {
    alias: "ArialBlack-Italic"
  }], ["ArialNarrow", {
    local: ["Arial Narrow", "Liberation Sans Narrow", "Helvetica Condensed", "Nimbus Sans Narrow", "TeX Gyre Heros Cn"],
    style: sn,
    fallback: "Helvetica"
  }], ["ArialNarrow-Bold", {
    alias: "ArialNarrow",
    style: on,
    fallback: "Helvetica-Bold"
  }], ["ArialNarrow-Italic", {
    alias: "ArialNarrow",
    style: cn,
    fallback: "Helvetica-Oblique"
  }], ["ArialNarrow-BoldItalic", {
    alias: "ArialNarrow",
    style: ln,
    fallback: "Helvetica-BoldOblique"
  }], ["Calibri", {
    local: ["Calibri", "Carlito"],
    style: sn,
    fallback: "Helvetica"
  }], ["Calibri-Bold", {
    alias: "Calibri",
    style: on,
    fallback: "Helvetica-Bold"
  }], ["Calibri-Italic", {
    alias: "Calibri",
    style: cn,
    fallback: "Helvetica-Oblique"
  }], ["Calibri-BoldItalic", {
    alias: "Calibri",
    style: ln,
    fallback: "Helvetica-BoldOblique"
  }], ["Wingdings", {
    local: ["Wingdings", "URW Dingbats"],
    style: sn
  }], ["Wingdings-Regular", {
    alias: "Wingdings"
  }], ["Wingdings-Bold", {
    alias: "Wingdings"
  }]]),
  un = new Map([["Arial-Black", "ArialBlack"]]);
function getFamilyName(e) {
  const t = new Set(["thin", "extralight", "ultralight", "demilight", "semilight", "light", "book", "regular", "normal", "medium", "demibold", "semibold", "bold", "extrabold", "ultrabold", "black", "heavy", "extrablack", "ultrablack", "roman", "italic", "oblique", "ultracondensed", "extracondensed", "condensed", "semicondensed", "normal", "semiexpanded", "expanded", "extraexpanded", "ultraexpanded", "bolditalic"]);
  return e.split(/[- ,+]+/g).filter(e => !t.has(e.toLowerCase())).join(" ");
}
function generateFont({
  alias: e,
  local: t,
  path: a,
  fallback: r,
  style: i,
  ultimate: n
}, s, o, c = !0, l = !0, h = "") {
  const u = {
    style: null,
    ultimate: null
  };
  if (t) {
    const e = h ? ` ${h}` : "";
    for (const a of t) s.push(`local(${a}${e})`);
  }
  if (e) {
    const t = hn.get(e),
      n = h || function getStyleToAppend(e) {
        switch (e) {
          case on:
            return "Bold";
          case cn:
            return "Italic";
          case ln:
            return "Bold Italic";
          default:
            if ("bold" === e?.weight) return "Bold";
            if ("italic" === e?.style) return "Italic";
        }
        return "";
      }(i);
    Object.assign(u, generateFont(t, s, o, c && !r, l && !a, n));
  }
  i && (u.style = i);
  n && (u.ultimate = n);
  if (c && r) {
    const e = hn.get(r),
      {
        ultimate: t
      } = generateFont(e, s, o, c, l && !a, h);
    u.ultimate ||= t;
  }
  l && a && o && s.push(`url(${o}${a})`);
  return u;
}
function getFontSubstitution(e, t, a, r, i, n) {
  if (r.startsWith("InvalidPDFjsFont_")) return null;
  "TrueType" !== n && "Type1" !== n || !/^[A-Z]{6}\+/.test(r) || (r = r.slice(7));
  const s = r = normalizeFontName(r);
  let o = e.get(s);
  if (o) return o;
  let c = hn.get(r);
  if (!c) for (const [e, t] of un) if (r.startsWith(e)) {
    r = `${t}${r.substring(e.length)}`;
    c = hn.get(r);
    break;
  }
  let l = !1;
  if (!c) {
    c = hn.get(i);
    l = !0;
  }
  const h = `${t.getDocId()}_s${t.createFontId()}`;
  if (!c) {
    if (!validateFontName(r)) {
      warn(`Cannot substitute the font because of its name: ${r}`);
      e.set(s, null);
      return null;
    }
    const t = /bold/gi.test(r),
      a = /oblique|italic/gi.test(r),
      i = t && a && ln || t && on || a && cn || sn;
    o = {
      css: `"${getFamilyName(r)}",${h}`,
      guessFallback: !0,
      loadedName: h,
      baseFontName: r,
      src: `local(${r})`,
      style: i
    };
    e.set(s, o);
    return o;
  }
  const u = [];
  l && validateFontName(r) && u.push(`local(${r})`);
  const {
      style: d,
      ultimate: f
    } = generateFont(c, u, a),
    g = null === f,
    p = g ? "" : `,${f}`;
  o = {
    css: `"${getFamilyName(r)}",${h}${p}`,
    guessFallback: g,
    loadedName: h,
    baseFontName: r,
    src: u.join(","),
    style: d
  };
  e.set(s, o);
  return o;
}
const dn = 3285377520,
  fn = 4294901760,
  gn = 65535;
class MurmurHash3_64 {
  constructor(e) {
    this.h1 = e ? 4294967295 & e : dn;
    this.h2 = e ? 4294967295 & e : dn;
  }
  update(e) {
    let t, a;
    if ("string" == typeof e) {
      t = new Uint8Array(2 * e.length);
      a = 0;
      for (let r = 0, i = e.length; r < i; r++) {
        const i = e.charCodeAt(r);
        if (i <= 255) t[a++] = i;else {
          t[a++] = i >>> 8;
          t[a++] = 255 & i;
        }
      }
    } else {
      if (!ArrayBuffer.isView(e)) throw new Error("Invalid data format, must be a string or TypedArray.");
      t = e.slice();
      a = t.byteLength;
    }
    const r = a >> 2,
      i = a - 4 * r,
      n = new Uint32Array(t.buffer, 0, r);
    let s = 0,
      o = 0,
      c = this.h1,
      l = this.h2;
    const h = 3432918353,
      u = 461845907,
      d = 11601,
      f = 13715;
    for (let e = 0; e < r; e++) if (1 & e) {
      s = n[e];
      s = s * h & fn | s * d & gn;
      s = s << 15 | s >>> 17;
      s = s * u & fn | s * f & gn;
      c ^= s;
      c = c << 13 | c >>> 19;
      c = 5 * c + 3864292196;
    } else {
      o = n[e];
      o = o * h & fn | o * d & gn;
      o = o << 15 | o >>> 17;
      o = o * u & fn | o * f & gn;
      l ^= o;
      l = l << 13 | l >>> 19;
      l = 5 * l + 3864292196;
    }
    s = 0;
    switch (i) {
      case 3:
        s ^= t[4 * r + 2] << 16;
      case 2:
        s ^= t[4 * r + 1] << 8;
      case 1:
        s ^= t[4 * r];
        s = s * h & fn | s * d & gn;
        s = s << 15 | s >>> 17;
        s = s * u & fn | s * f & gn;
        1 & r ? c ^= s : l ^= s;
    }
    this.h1 = c;
    this.h2 = l;
  }
  hexdigest() {
    let e = this.h1,
      t = this.h2;
    e ^= t >>> 1;
    e = 3981806797 * e & fn | 36045 * e & gn;
    t = 4283543511 * t & fn | (2950163797 * (t << 16 | e >>> 16) & fn) >>> 16;
    e ^= t >>> 1;
    e = 444984403 * e & fn | 60499 * e & gn;
    t = 3301882366 * t & fn | (3120437893 * (t << 16 | e >>> 16) & fn) >>> 16;
    e ^= t >>> 1;
    return (e >>> 0).toString(16).padStart(8, "0") + (t >>> 0).toString(16).padStart(8, "0");
  }
}
function resizeImageMask(e, t, a, r, i, n) {
  const s = i * n;
  let o;
  o = t <= 8 ? new Uint8Array(s) : t <= 16 ? new Uint16Array(s) : new Uint32Array(s);
  const c = a / i,
    l = r / n;
  let h,
    u,
    d,
    f,
    g = 0;
  const p = new Uint16Array(i),
    m = a;
  for (h = 0; h < i; h++) p[h] = Math.floor(h * c);
  for (h = 0; h < n; h++) {
    d = Math.floor(h * l) * m;
    for (u = 0; u < i; u++) {
      f = d + p[u];
      o[g++] = e[f];
    }
  }
  return o;
}