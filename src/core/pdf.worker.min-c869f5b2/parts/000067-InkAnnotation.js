class InkAnnotation extends MarkupAnnotation {
  constructor(e) {
    super(e);
    this.data.hasOwnCanvas = this.data.noRotate;
    this.data.noHTML = !1;
    const {
      dict: t,
      xref: a
    } = e;
    this.data.annotationType = F.INK;
    this.data.inkLists = [];
    this.data.isEditable = !this.data.noHTML;
    this.data.noHTML = !1;
    this.data.opacity = t.get("CA") || 1;
    const r = t.getArray("InkList");
    if (Array.isArray(r)) {
      for (let e = 0, t = r.length; e < t; ++e) {
        if (!Array.isArray(r[e])) continue;
        const t = new Float32Array(r[e].length);
        this.data.inkLists.push(t);
        for (let i = 0, n = r[e].length; i < n; i += 2) {
          const n = a.fetchIfRef(r[e][i]),
            s = a.fetchIfRef(r[e][i + 1]);
          if ("number" == typeof n && "number" == typeof s) {
            t[i] = n;
            t[i + 1] = s;
          }
        }
      }
      if (!this.appearance) {
        const e = getPdfColorArray(this.color, [0, 0, 0]),
          r = t.get("CA"),
          i = this.borderStyle.width || 1,
          n = 2 * i,
          s = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
        for (const e of this.data.inkLists) for (let t = 0, a = e.length; t < a; t += 2) Util.rectBoundingBox(e[t] - n, e[t + 1] - n, e[t] + n, e[t + 1] + n, s);
        Util.intersect(this.rectangle, s) || (this.rectangle = s);
        this._setDefaultAppearance({
          xref: a,
          extra: `${i} w`,
          strokeColor: e,
          strokeAlpha: r,
          pointsCallback: (e, t) => {
            for (const t of this.data.inkLists) {
              for (let a = 0, r = t.length; a < r; a += 2) e.push(`${t[a]} ${t[a + 1]} ${0 === a ? "m" : "l"}`);
              e.push("S");
            }
            return [t[0], t[7], t[2], t[3]];
          }
        });
      }
    }
  }
  static createNewDict(e, t, {
    apRef: a,
    ap: r
  }) {
    const {
        oldAnnotation: i,
        color: n,
        date: s,
        opacity: o,
        paths: c,
        outlines: l,
        rect: h,
        rotation: u,
        thickness: d,
        user: f
      } = e,
      g = i || new Dict(t);
    g.setIfNotExists("Type", Name.get("Annot"));
    g.setIfNotExists("Subtype", Name.get("Ink"));
    g.set(i ? "M" : "CreationDate", `D:${getModificationDate(s)}`);
    g.setIfArray("Rect", h);
    g.setIfArray("InkList", l?.points || c?.points);
    g.setIfNotExists("F", 4);
    g.setIfNumber("Rotate", u);
    g.setIfDefined("T", stringToAsciiOrUTF16BE(f));
    l && g.setIfName("IT", "InkHighlight");
    if (d > 0) {
      const e = new Dict(t);
      g.set("BS", e);
      e.set("W", d);
    }
    g.setIfArray("C", getPdfColorArray(n));
    g.setIfNumber("CA", o);
    if (r || a) {
      const e = new Dict(t);
      g.set("AP", e);
      e.set("N", a || r);
    }
    return g;
  }
  static async createNewAppearanceStream(e, t, a) {
    if (e.outlines) return this.createNewAppearanceStreamForHighlight(e, t, a);
    const {
      color: r,
      rect: i,
      paths: n,
      thickness: s,
      opacity: o
    } = e;
    if (!r) return null;
    const c = [`${s} w 1 J 1 j`, `${getPdfColor(r, !1)}`];
    1 !== o && c.push("/R0 gs");
    for (const e of n.lines) {
      c.push(`${numberToString(e[4])} ${numberToString(e[5])} m`);
      for (let t = 6, a = e.length; t < a; t += 6) if (isNaN(e[t])) c.push(`${numberToString(e[t + 4])} ${numberToString(e[t + 5])} l`);else {
        const [a, r, i, n, s, o] = e.slice(t, t + 6);
        c.push([a, r, i, n, s, o].map(numberToString).join(" ") + " c");
      }
      6 === e.length && c.push(`${numberToString(e[4])} ${numberToString(e[5])} l`);
    }
    c.push("S");
    const l = c.join("\n"),
      h = new Dict(t);
    h.set("FormType", 1);
    h.setIfName("Subtype", "Form");
    h.setIfName("Type", "XObject");
    h.set("BBox", i);
    h.set("Length", l.length);
    if (1 !== o) {
      const e = new Dict(t),
        a = new Dict(t),
        r = new Dict(t);
      r.set("CA", o);
      r.setIfName("Type", "ExtGState");
      a.set("R0", r);
      e.set("ExtGState", a);
      h.set("Resources", e);
    }
    const u = new StringStream(l);
    u.dict = h;
    return u;
  }
  static async createNewAppearanceStreamForHighlight(e, t, a) {
    const {
      color: r,
      rect: i,
      outlines: {
        outline: n
      },
      opacity: s
    } = e;
    if (!r) return null;
    const o = [`${getPdfColor(r, !0)}`, "/R0 gs"];
    o.push(`${numberToString(n[4])} ${numberToString(n[5])} m`);
    for (let e = 6, t = n.length; e < t; e += 6) if (isNaN(n[e])) o.push(`${numberToString(n[e + 4])} ${numberToString(n[e + 5])} l`);else {
      const [t, a, r, i, s, c] = n.slice(e, e + 6);
      o.push([t, a, r, i, s, c].map(numberToString).join(" ") + " c");
    }
    o.push("h f");
    const c = o.join("\n"),
      l = new Dict(t);
    l.set("FormType", 1);
    l.setIfName("Subtype", "Form");
    l.setIfName("Type", "XObject");
    l.set("BBox", i);
    l.set("Length", c.length);
    const h = new Dict(t),
      u = new Dict(t);
    h.set("ExtGState", u);
    l.set("Resources", h);
    const d = new Dict(t);
    u.set("R0", d);
    d.setIfName("BM", "Multiply");
    if (1 !== s) {
      d.set("ca", s);
      d.setIfName("Type", "ExtGState");
    }
    const f = new StringStream(c);
    f.dict = l;
    return f;
  }
}
class HighlightAnnotation extends MarkupAnnotation {
  constructor(e) {
    super(e);
    const {
      dict: t,
      xref: a
    } = e;
    this.data.annotationType = F.HIGHLIGHT;
    this.data.isEditable = !this.data.noHTML;
    this.data.noHTML = !1;
    this.data.opacity = t.get("CA") || 1;
    if (this.data.quadPoints = getQuadPoints(t, null)) {
      const e = this.appearance?.dict.get("Resources");
      if (!this.appearance || !e?.has("ExtGState")) {
        this.appearance && warn("HighlightAnnotation - ignoring built-in appearance stream.");
        const e = getPdfColorArray(this.color, [1, 1, 0]),
          r = t.get("CA");
        this._setDefaultAppearance({
          xref: a,
          fillColor: e,
          blendMode: "Multiply",
          fillAlpha: r,
          pointsCallback: (e, t) => {
            e.push(`${t[0]} ${t[1]} m`, `${t[2]} ${t[3]} l`, `${t[6]} ${t[7]} l`, `${t[4]} ${t[5]} l`, "f");
            return [t[0], t[7], t[2], t[3]];
          }
        });
      }
    } else this.data.popupRef = null;
  }
  get overlaysTextContent() {
    return !0;
  }
  static createNewDict(e, t, {
    apRef: a,
    ap: r
  }) {
    const {
        color: i,
        date: n,
        oldAnnotation: s,
        opacity: o,
        rect: c,
        rotation: l,
        user: h,
        quadPoints: u
      } = e,
      d = s || new Dict(t);
    d.setIfNotExists("Type", Name.get("Annot"));
    d.setIfNotExists("Subtype", Name.get("Highlight"));
    d.set(s ? "M" : "CreationDate", `D:${getModificationDate(n)}`);
    d.setIfArray("Rect", c);
    d.setIfNotExists("F", 4);
    d.setIfNotExists("Border", [0, 0, 0]);
    d.setIfNumber("Rotate", l);
    d.setIfArray("QuadPoints", u);
    d.setIfArray("C", getPdfColorArray(i));
    d.setIfNumber("CA", o);
    d.setIfDefined("T", stringToAsciiOrUTF16BE(h));
    if (a || r) {
      const e = new Dict(t);
      d.set("AP", e);
      e.set("N", a || r);
    }
    return d;
  }
  static async createNewAppearanceStream(e, t, a) {
    const {
      color: r,
      rect: i,
      outlines: n,
      opacity: s
    } = e;
    if (!r) return null;
    const o = [`${getPdfColor(r, !0)}`, "/R0 gs"],
      c = [];
    for (const e of n) {
      c.length = 0;
      c.push(`${numberToString(e[0])} ${numberToString(e[1])} m`);
      for (let t = 2, a = e.length; t < a; t += 2) c.push(`${numberToString(e[t])} ${numberToString(e[t + 1])} l`);
      c.push("h");
      o.push(c.join("\n"));
    }
    o.push("f*");
    const l = o.join("\n"),
      h = new Dict(t);
    h.set("FormType", 1);
    h.setIfName("Subtype", "Form");
    h.setIfName("Type", "XObject");
    h.set("BBox", i);
    h.set("Length", l.length);
    const u = new Dict(t),
      d = new Dict(t);
    u.set("ExtGState", d);
    h.set("Resources", u);
    const f = new Dict(t);
    d.set("R0", f);
    f.setIfName("BM", "Multiply");
    if (1 !== s) {
      f.set("ca", s);
      f.setIfName("Type", "ExtGState");
    }
    const g = new StringStream(l);
    g.dict = h;
    return g;
  }
}
class UnderlineAnnotation extends MarkupAnnotation {
  constructor(e) {
    super(e);
    const {
      dict: t,
      xref: a
    } = e;
    this.data.annotationType = F.UNDERLINE;
    if (this.data.quadPoints = getQuadPoints(t, null)) {
      if (!this.appearance) {
        const e = getPdfColorArray(this.color, [0, 0, 0]),
          r = t.get("CA");
        this._setDefaultAppearance({
          xref: a,
          extra: "[] 0 d 0.571 w",
          strokeColor: e,
          strokeAlpha: r,
          pointsCallback: (e, t) => {
            e.push(`${t[4]} ${t[5] + 1.3} m`, `${t[6]} ${t[7] + 1.3} l`, "S");
            return [t[0], t[7], t[2], t[3]];
          }
        });
      }
    } else this.data.popupRef = null;
  }
  get overlaysTextContent() {
    return !0;
  }
}
class SquigglyAnnotation extends MarkupAnnotation {
  constructor(e) {
    super(e);
    const {
      dict: t,
      xref: a
    } = e;
    this.data.annotationType = F.SQUIGGLY;
    if (this.data.quadPoints = getQuadPoints(t, null)) {
      if (!this.appearance) {
        const e = getPdfColorArray(this.color, [0, 0, 0]),
          r = t.get("CA");
        this._setDefaultAppearance({
          xref: a,
          extra: "[] 0 d 1 w",
          strokeColor: e,
          strokeAlpha: r,
          pointsCallback: (e, t) => {
            const a = (t[1] - t[5]) / 6;
            let r = a,
              i = t[4];
            const n = t[5],
              s = t[6];
            e.push(`${i} ${n + r} m`);
            do {
              i += 2;
              r = 0 === r ? a : 0;
              e.push(`${i} ${n + r} l`);
            } while (i < s);
            e.push("S");
            return [t[4], n - 2 * a, s, n + 2 * a];
          }
        });
      }
    } else this.data.popupRef = null;
  }
  get overlaysTextContent() {
    return !0;
  }
}
class StrikeOutAnnotation extends MarkupAnnotation {
  constructor(e) {
    super(e);
    const {
      dict: t,
      xref: a
    } = e;
    this.data.annotationType = F.STRIKEOUT;
    if (this.data.quadPoints = getQuadPoints(t, null)) {
      if (!this.appearance) {
        const e = getPdfColorArray(this.color, [0, 0, 0]),
          r = t.get("CA");
        this._setDefaultAppearance({
          xref: a,
          extra: "[] 0 d 1 w",
          strokeColor: e,
          strokeAlpha: r,
          pointsCallback: (e, t) => {
            e.push((t[0] + t[4]) / 2 + " " + (t[1] + t[5]) / 2 + " m", (t[2] + t[6]) / 2 + " " + (t[3] + t[7]) / 2 + " l", "S");
            return [t[0], t[7], t[2], t[3]];
          }
        });
      }
    } else this.data.popupRef = null;
  }
  get overlaysTextContent() {
    return !0;
  }
}
class StampAnnotation extends MarkupAnnotation {
  #ve = null;
  constructor(e) {
    super(e);
    this.data.annotationType = F.STAMP;
    this.data.hasOwnCanvas = this.data.noRotate;
    this.data.isEditable = !this.data.noHTML;
    this.data.noHTML = !1;
  }
  mustBeViewedWhenEditing(e, t = null) {
    if (e) {
      if (!this.data.isEditable) return !0;
      this.#ve ??= this.data.hasOwnCanvas;
      this.data.hasOwnCanvas = !0;
      return !0;
    }
    if (null !== this.#ve) {
      this.data.hasOwnCanvas = this.#ve;
      this.#ve = null;
    }
    return !t?.has(this.data.id);
  }
  static async createImage(e, t) {
    const {
        width: a,
        height: r
      } = e,
      i = new OffscreenCanvas(a, r),
      n = i.getContext("2d", {
        alpha: !0
      });
    n.drawImage(e, 0, 0);
    const s = n.getImageData(0, 0, a, r).data,
      o = new Uint32Array(s.buffer),
      c = o.some(FeatureTest.isLittleEndian ? e => e >>> 24 != 255 : e => !!(255 & ~e));
    if (c) {
      n.fillStyle = "white";
      n.fillRect(0, 0, a, r);
      n.drawImage(e, 0, 0);
    }
    const l = i.convertToBlob({
        type: "image/jpeg",
        quality: 1
      }).then(e => e.arrayBuffer()),
      h = Name.get("XObject"),
      u = Name.get("Image"),
      d = new Dict(t);
    d.set("Type", h);
    d.set("Subtype", u);
    d.set("BitsPerComponent", 8);
    d.setIfName("ColorSpace", "DeviceRGB");
    d.setIfName("Filter", "DCTDecode");
    d.set("BBox", [0, 0, a, r]);
    d.set("Width", a);
    d.set("Height", r);
    let f = null;
    if (c) {
      const e = new Uint8Array(o.length);
      if (FeatureTest.isLittleEndian) for (let t = 0, a = o.length; t < a; t++) e[t] = o[t] >>> 24;else for (let t = 0, a = o.length; t < a; t++) e[t] = 255 & o[t];
      const i = new Dict(t);
      i.set("Type", h);
      i.set("Subtype", u);
      i.set("BitsPerComponent", 8);
      i.setIfName("ColorSpace", "DeviceGray");
      i.set("Width", a);
      i.set("Height", r);
      f = new Stream(e, 0, 0, i);
    }
    return {
      imageStream: new Stream(await l, 0, 0, d),
      smaskStream: f,
      width: a,
      height: r
    };
  }
  static createNewDict(e, t, {
    apRef: a,
    ap: r
  }) {
    const {
        date: i,
        oldAnnotation: n,
        rect: s,
        rotation: o,
        user: c
      } = e,
      l = n || new Dict(t);
    l.setIfNotExists("Type", Name.get("Annot"));
    l.setIfNotExists("Subtype", Name.get("Stamp"));
    l.set(n ? "M" : "CreationDate", `D:${getModificationDate(i)}`);
    l.setIfArray("Rect", s);
    l.setIfNotExists("F", 4);
    l.setIfNotExists("Border", [0, 0, 0]);
    l.setIfNumber("Rotate", o);
    l.setIfDefined("T", stringToAsciiOrUTF16BE(c));
    if (a || r) {
      const e = new Dict(t);
      l.set("AP", e);
      e.set("N", a || r);
    }
    return l;
  }
  static async #Fe(e, t) {
    const {
      areContours: a,
      color: r,
      rect: i,
      lines: n,
      thickness: s
    } = e;
    if (!r) return null;
    const o = [`${s} w 1 J 1 j`, `${getPdfColor(r, a)}`];
    for (const e of n) {
      o.push(`${numberToString(e[4])} ${numberToString(e[5])} m`);
      for (let t = 6, a = e.length; t < a; t += 6) if (isNaN(e[t])) o.push(`${numberToString(e[t + 4])} ${numberToString(e[t + 5])} l`);else {
        const [a, r, i, n, s, c] = e.slice(t, t + 6);
        o.push([a, r, i, n, s, c].map(numberToString).join(" ") + " c");
      }
      6 === e.length && o.push(`${numberToString(e[4])} ${numberToString(e[5])} l`);
    }
    o.push(a ? "F" : "S");
    const c = o.join("\n"),
      l = new Dict(t);
    l.set("FormType", 1);
    l.setIfName("Subtype", "Form");
    l.setIfName("Type", "XObject");
    l.set("BBox", i);
    l.set("Length", c.length);
    const h = new StringStream(c);
    h.dict = l;
    return h;
  }
  static async createNewAppearanceStream(e, t, a) {
    if (e.oldAnnotation) return null;
    if (e.isSignature) return this.#Fe(e, t);
    const {
        rotation: r
      } = e,
      {
        imageRef: i,
        width: n,
        height: s
      } = a.image,
      o = new Dict(t),
      c = new Dict(t);
    o.set("XObject", c);
    c.set("Im0", i);
    const l = `q ${n} 0 0 ${s} 0 0 cm /Im0 Do Q`,
      h = new Dict(t);
    h.set("FormType", 1);
    h.setIfName("Subtype", "Form");
    h.setIfName("Type", "XObject");
    h.set("BBox", [0, 0, n, s]);
    h.set("Resources", o);
    if (r) {
      const e = getRotationMatrix(r, n, s);
      h.set("Matrix", e);
    }
    const u = new StringStream(l);
    u.dict = h;
    return u;
  }
}
class FileAttachmentAnnotation extends MarkupAnnotation {
  constructor(e) {
    super(e);
    const {
        dict: t,
        xref: a
      } = e,
      r = new FileSpec(t.get("FS"), a);
    this.data.annotationType = F.FILEATTACHMENT;
    this.data.hasOwnCanvas = this.data.noRotate;
    this.data.noHTML = !1;
    this.data.file = r.serializable;
    const i = t.get("Name");
    this.data.name = i instanceof Name ? stringToPDFString(i.name) : "PushPin";
    const n = t.get("ca");
    this.data.fillAlpha = "number" == typeof n && n >= 0 && n <= 1 ? n : null;
  }
}
const Zo = {
  get r() {
    return shadow(this, "r", new Uint8Array([7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21]));
  },
  get k() {
    return shadow(this, "k", new Int32Array([-680876936, -389564586, 606105819, -1044525330, -176418897, 1200080426, -1473231341, -45705983, 1770035416, -1958414417, -42063, -1990404162, 1804603682, -40341101, -1502002290, 1236535329, -165796510, -1069501632, 643717713, -373897302, -701558691, 38016083, -660478335, -405537848, 568446438, -1019803690, -187363961, 1163531501, -1444681467, -51403784, 1735328473, -1926607734, -378558, -2022574463, 1839030562, -35309556, -1530992060, 1272893353, -155497632, -1094730640, 681279174, -358537222, -722521979, 76029189, -640364487, -421815835, 530742520, -995338651, -198630844, 1126891415, -1416354905, -57434055, 1700485571, -1894986606, -1051523, -2054922799, 1873313359, -30611744, -1560198380, 1309151649, -145523070, -1120210379, 718787259, -343485551]));
  }
};
function calculateMD5(e, t, a) {
  let r = 1732584193,
    i = -271733879,
    n = -1732584194,
    s = 271733878;
  const o = a + 72 & -64,
    c = new Uint8Array(o);
  let l, h;
  for (l = 0; l < a; ++l) c[l] = e[t++];
  c[l++] = 128;
  const u = o - 8;
  l < u && (l = u);
  c[l++] = a << 3 & 255;
  c[l++] = a >> 5 & 255;
  c[l++] = a >> 13 & 255;
  c[l++] = a >> 21 & 255;
  c[l++] = a >>> 29 & 255;
  l += 3;
  const d = new Int32Array(16),
    {
      k: f,
      r: g
    } = Zo;
  for (l = 0; l < o;) {
    for (h = 0; h < 16; ++h, l += 4) d[h] = c[l] | c[l + 1] << 8 | c[l + 2] << 16 | c[l + 3] << 24;
    let e,
      t,
      a = r,
      o = i,
      u = n,
      p = s;
    for (h = 0; h < 64; ++h) {
      if (h < 16) {
        e = o & u | ~o & p;
        t = h;
      } else if (h < 32) {
        e = p & o | ~p & u;
        t = 5 * h + 1 & 15;
      } else if (h < 48) {
        e = o ^ u ^ p;
        t = 3 * h + 5 & 15;
      } else {
        e = u ^ (o | ~p);
        t = 7 * h & 15;
      }
      const r = p,
        i = a + e + f[h] + d[t] | 0,
        n = g[h];
      p = u;
      u = o;
      o = o + (i << n | i >>> 32 - n) | 0;
      a = r;
    }
    r = r + a | 0;
    i = i + o | 0;
    n = n + u | 0;
    s = s + p | 0;
  }
  return new Uint8Array([255 & r, r >> 8 & 255, r >> 16 & 255, r >>> 24 & 255, 255 & i, i >> 8 & 255, i >> 16 & 255, i >>> 24 & 255, 255 & n, n >> 8 & 255, n >> 16 & 255, n >>> 24 & 255, 255 & s, s >> 8 & 255, s >> 16 & 255, s >>> 24 & 255]);
}
function decodeString(e) {
  try {
    return stringToUTF8String(e);
  } catch (t) {
    warn(`UTF-8 decoding failed: "${t}".`);
    return e;
  }
}
class DatasetXMLParser extends SimpleXMLParser {
  constructor(e) {
    super(e);
    this.node = null;
  }
  onEndElement(e) {
    const t = super.onEndElement(e);
    if (t && "xfa:datasets" === e) {
      this.node = t;
      throw new Error("Aborting DatasetXMLParser.");
    }
  }
}
class DatasetReader {
  constructor(e) {
    if (e.datasets) this.node = new SimpleXMLParser({
      hasAttributes: !0
    }).parseFromString(e.datasets).documentElement;else {
      const t = new DatasetXMLParser({
        hasAttributes: !0
      });
      try {
        t.parseFromString(e["xdp:xdp"]);
      } catch {}
      this.node = t.node;
    }
  }
  getValue(e) {
    if (!this.node || !e) return "";
    const t = this.node.searchNode(parseXFAPath(e), 0);
    if (!t) return "";
    const a = t.firstChild;
    return "value" === a?.nodeName ? t.children.map(e => decodeString(e.textContent)) : decodeString(t.textContent);
  }
}
class SingleIntersector {
  #Ie;
  #Te = 1 / 0;
  #Oe = 1 / 0;
  #Me = -1 / 0;
  #De = -1 / 0;
  #Be = null;
  #Re = [];
  #Ne = [];
  #Ee = -1;
  #Pe = !1;
  constructor(e) {
    this.#Ie = e;
    const t = e.data.quadPoints;
    if (t) {
      for (let e = 0, a = t.length; e < a; e += 8) {
        this.#Te = Math.min(this.#Te, t[e]);
        this.#Me = Math.max(this.#Me, t[e + 2]);
        this.#Oe = Math.min(this.#Oe, t[e + 5]);
        this.#De = Math.max(this.#De, t[e + 1]);
      }
      t.length > 8 && (this.#Be = t);
    } else [this.#Te, this.#Oe, this.#Me, this.#De] = e.data.rect;
  }
  overlaps(e) {
    return !(this.#Te >= e.#Me || this.#Me <= e.#Te || this.#Oe >= e.#De || this.#De <= e.#Oe);
  }
  #Le(e, t) {
    if (this.#Te >= e || this.#Me <= e || this.#Oe >= t || this.#De <= t) return !1;
    const a = this.#Be;
    if (!a) return !0;
    if (this.#Ee >= 0) {
      const r = this.#Ee;
      if (!(a[r] >= e || a[r + 2] <= e || a[r + 5] >= t || a[r + 1] <= t)) return !0;
      this.#Ee = -1;
    }
    for (let r = 0, i = a.length; r < i; r += 8) if (!(a[r] >= e || a[r + 2] <= e || a[r + 5] >= t || a[r + 1] <= t)) {
      this.#Ee = r;
      return !0;
    }
    return !1;
  }
  addGlyph(e, t, a) {
    if (!this.#Le(e, t)) {
      this.disableExtraChars();
      return !1;
    }
    if (this.#Ne.length > 0) {
      this.#Re.push(this.#Ne.join(""));
      this.#Ne.length = 0;
    }
    this.#Re.push(a);
    this.#Pe = !0;
    return !0;
  }
  addExtraChar(e) {
    this.#Pe && this.#Ne.push(e);
  }
  disableExtraChars() {
    if (this.#Pe) {
      this.#Pe = !1;
      this.#Ne.length = 0;
    }
  }
  setText() {
    this.#Ie.data.overlaidText = this.#Re.join("");
  }
}
class Intersector {
  #_e = new Map();
  constructor(e) {
    for (const t of e) {
      if (!t.data.quadPoints && !t.data.rect) continue;
      const e = new SingleIntersector(t);
      for (const [t, a] of this.#_e) t.overlaps(e) && (a ? a.add(e) : this.#_e.set(t, new Set([e])));
      this.#_e.set(e, null);
    }
  }
  addGlyph(e, t, a, r) {
    const i = e[4] + t / 2,
      n = e[5] + a / 2;
    let s;
    for (const [e, t] of this.#_e) s ? s.has(e) ? e.addGlyph(i, n, r) : e.disableExtraChars() : e.addGlyph(i, n, r) && (s = t);
  }
  addExtraChar(e) {
    for (const t of this.#_e.keys()) t.addExtraChar(e);
  }
  setText() {
    for (const e of this.#_e.keys()) e.setText();
  }
}
class Word64 {
  constructor(e, t) {
    this.high = 0 | e;
    this.low = 0 | t;
  }
  and(e) {
    this.high &= e.high;
    this.low &= e.low;
  }
  xor(e) {
    this.high ^= e.high;
    this.low ^= e.low;
  }
  shiftRight(e) {
    if (e >= 32) {
      this.low = this.high >>> e - 32 | 0;
      this.high = 0;
    } else {
      this.low = this.low >>> e | this.high << 32 - e;
      this.high = this.high >>> e | 0;
    }
  }
  rotateRight(e) {
    let t, a;
    if (32 & e) {
      a = this.low;
      t = this.high;
    } else {
      t = this.low;
      a = this.high;
    }
    e &= 31;
    this.low = t >>> e | a << 32 - e;
    this.high = a >>> e | t << 32 - e;
  }
  not() {
    this.high = ~this.high;
    this.low = ~this.low;
  }
  add(e) {
    const t = (this.low >>> 0) + (e.low >>> 0);
    let a = (this.high >>> 0) + (e.high >>> 0);
    t > 4294967295 && (a += 1);
    this.low = 0 | t;
    this.high = 0 | a;
  }
  copyTo(e, t) {
    e[t] = this.high >>> 24 & 255;
    e[t + 1] = this.high >> 16 & 255;
    e[t + 2] = this.high >> 8 & 255;
    e[t + 3] = 255 & this.high;
    e[t + 4] = this.low >>> 24 & 255;
    e[t + 5] = this.low >> 16 & 255;
    e[t + 6] = this.low >> 8 & 255;
    e[t + 7] = 255 & this.low;
  }
  assign(e) {
    this.high = e.high;
    this.low = e.low;
  }
}
const Qo = {
  get k() {
    return shadow(this, "k", [new Word64(1116352408, 3609767458), new Word64(1899447441, 602891725), new Word64(3049323471, 3964484399), new Word64(3921009573, 2173295548), new Word64(961987163, 4081628472), new Word64(1508970993, 3053834265), new Word64(2453635748, 2937671579), new Word64(2870763221, 3664609560), new Word64(3624381080, 2734883394), new Word64(310598401, 1164996542), new Word64(607225278, 1323610764), new Word64(1426881987, 3590304994), new Word64(1925078388, 4068182383), new Word64(2162078206, 991336113), new Word64(2614888103, 633803317), new Word64(3248222580, 3479774868), new Word64(3835390401, 2666613458), new Word64(4022224774, 944711139), new Word64(264347078, 2341262773), new Word64(604807628, 2007800933), new Word64(770255983, 1495990901), new Word64(1249150122, 1856431235), new Word64(1555081692, 3175218132), new Word64(1996064986, 2198950837), new Word64(2554220882, 3999719339), new Word64(2821834349, 766784016), new Word64(2952996808, 2566594879), new Word64(3210313671, 3203337956), new Word64(3336571891, 1034457026), new Word64(3584528711, 2466948901), new Word64(113926993, 3758326383), new Word64(338241895, 168717936), new Word64(666307205, 1188179964), new Word64(773529912, 1546045734), new Word64(1294757372, 1522805485), new Word64(1396182291, 2643833823), new Word64(1695183700, 2343527390), new Word64(1986661051, 1014477480), new Word64(2177026350, 1206759142), new Word64(2456956037, 344077627), new Word64(2730485921, 1290863460), new Word64(2820302411, 3158454273), new Word64(3259730800, 3505952657), new Word64(3345764771, 106217008), new Word64(3516065817, 3606008344), new Word64(3600352804, 1432725776), new Word64(4094571909, 1467031594), new Word64(275423344, 851169720), new Word64(430227734, 3100823752), new Word64(506948616, 1363258195), new Word64(659060556, 3750685593), new Word64(883997877, 3785050280), new Word64(958139571, 3318307427), new Word64(1322822218, 3812723403), new Word64(1537002063, 2003034995), new Word64(1747873779, 3602036899), new Word64(1955562222, 1575990012), new Word64(2024104815, 1125592928), new Word64(2227730452, 2716904306), new Word64(2361852424, 442776044), new Word64(2428436474, 593698344), new Word64(2756734187, 3733110249), new Word64(3204031479, 2999351573), new Word64(3329325298, 3815920427), new Word64(3391569614, 3928383900), new Word64(3515267271, 566280711), new Word64(3940187606, 3454069534), new Word64(4118630271, 4000239992), new Word64(116418474, 1914138554), new Word64(174292421, 2731055270), new Word64(289380356, 3203993006), new Word64(460393269, 320620315), new Word64(685471733, 587496836), new Word64(852142971, 1086792851), new Word64(1017036298, 365543100), new Word64(1126000580, 2618297676), new Word64(1288033470, 3409855158), new Word64(1501505948, 4234509866), new Word64(1607167915, 987167468), new Word64(1816402316, 1246189591)]);
  }
};
function ch(e, t, a, r, i) {
  e.assign(t);
  e.and(a);
  i.assign(t);
  i.not();
  i.and(r);
  e.xor(i);
}
function maj(e, t, a, r, i) {
  e.assign(t);
  e.and(a);
  i.assign(t);
  i.and(r);
  e.xor(i);
  i.assign(a);
  i.and(r);
  e.xor(i);
}
function sigma(e, t, a) {
  e.assign(t);
  e.rotateRight(28);
  a.assign(t);
  a.rotateRight(34);
  e.xor(a);
  a.assign(t);
  a.rotateRight(39);
  e.xor(a);
}
function sigmaPrime(e, t, a) {
  e.assign(t);
  e.rotateRight(14);
  a.assign(t);
  a.rotateRight(18);
  e.xor(a);
  a.assign(t);
  a.rotateRight(41);
  e.xor(a);
}
function littleSigma(e, t, a) {
  e.assign(t);
  e.rotateRight(1);
  a.assign(t);
  a.rotateRight(8);
  e.xor(a);
  a.assign(t);
  a.shiftRight(7);
  e.xor(a);
}
function littleSigmaPrime(e, t, a) {
  e.assign(t);
  e.rotateRight(19);
  a.assign(t);
  a.rotateRight(61);
  e.xor(a);
  a.assign(t);
  a.shiftRight(6);
  e.xor(a);
}
function calculateSHA512(e, t, a, r = !1) {
  let i, n, s, o, c, l, h, u;
  if (r) {
    i = new Word64(3418070365, 3238371032);
    n = new Word64(1654270250, 914150663);
    s = new Word64(2438529370, 812702999);
    o = new Word64(355462360, 4144912697);
    c = new Word64(1731405415, 4290775857);
    l = new Word64(2394180231, 1750603025);
    h = new Word64(3675008525, 1694076839);
    u = new Word64(1203062813, 3204075428);
  } else {
    i = new Word64(1779033703, 4089235720);
    n = new Word64(3144134277, 2227873595);
    s = new Word64(1013904242, 4271175723);
    o = new Word64(2773480762, 1595750129);
    c = new Word64(1359893119, 2917565137);
    l = new Word64(2600822924, 725511199);
    h = new Word64(528734635, 4215389547);
    u = new Word64(1541459225, 327033209);
  }
  const d = 128 * Math.ceil((a + 17) / 128),
    f = new Uint8Array(d);
  let g, p;
  for (g = 0; g < a; ++g) f[g] = e[t++];
  f[g++] = 128;
  const m = d - 16;
  g < m && (g = m);
  g += 11;
  f[g++] = a >>> 29 & 255;
  f[g++] = a >> 21 & 255;
  f[g++] = a >> 13 & 255;
  f[g++] = a >> 5 & 255;
  f[g++] = a << 3 & 255;
  const b = new Array(80);
  for (g = 0; g < 80; g++) b[g] = new Word64(0, 0);
  const {
    k: y
  } = Qo;
  let w = new Word64(0, 0),
    x = new Word64(0, 0),
    S = new Word64(0, 0),
    k = new Word64(0, 0),
    C = new Word64(0, 0),
    v = new Word64(0, 0),
    F = new Word64(0, 0),
    T = new Word64(0, 0);
  const O = new Word64(0, 0),
    M = new Word64(0, 0),
    D = new Word64(0, 0),
    R = new Word64(0, 0);
  let N, E;
  for (g = 0; g < d;) {
    for (p = 0; p < 16; ++p) {
      b[p].high = f[g] << 24 | f[g + 1] << 16 | f[g + 2] << 8 | f[g + 3];
      b[p].low = f[g + 4] << 24 | f[g + 5] << 16 | f[g + 6] << 8 | f[g + 7];
      g += 8;
    }
    for (p = 16; p < 80; ++p) {
      N = b[p];
      littleSigmaPrime(N, b[p - 2], R);
      N.add(b[p - 7]);
      littleSigma(D, b[p - 15], R);
      N.add(D);
      N.add(b[p - 16]);
    }
    w.assign(i);
    x.assign(n);
    S.assign(s);
    k.assign(o);
    C.assign(c);
    v.assign(l);
    F.assign(h);
    T.assign(u);
    for (p = 0; p < 80; ++p) {
      O.assign(T);
      sigmaPrime(D, C, R);
      O.add(D);
      ch(D, C, v, F, R);
      O.add(D);
      O.add(y[p]);
      O.add(b[p]);
      sigma(M, w, R);
      maj(D, w, x, S, R);
      M.add(D);
      N = T;
      T = F;
      F = v;
      v = C;
      k.add(O);
      C = k;
      k = S;
      S = x;
      x = w;
      N.assign(O);
      N.add(M);
      w = N;
    }
    i.add(w);
    n.add(x);
    s.add(S);
    o.add(k);
    c.add(C);
    l.add(v);
    h.add(F);
    u.add(T);
  }
  if (r) {
    E = new Uint8Array(48);
    i.copyTo(E, 0);
    n.copyTo(E, 8);
    s.copyTo(E, 16);
    o.copyTo(E, 24);
    c.copyTo(E, 32);
    l.copyTo(E, 40);
  } else {
    E = new Uint8Array(64);
    i.copyTo(E, 0);
    n.copyTo(E, 8);
    s.copyTo(E, 16);
    o.copyTo(E, 24);
    c.copyTo(E, 32);
    l.copyTo(E, 40);
    h.copyTo(E, 48);
    u.copyTo(E, 56);
  }
  return E;
}
function calculateSHA384(e, t, a) {
  return calculateSHA512(e, t, a, !0);
}
const ec = {
  get k() {
    return shadow(this, "k", [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298]);
  }
};
function rotr(e, t) {
  return e >>> t | e << 32 - t;
}
function calculate_sha256_ch(e, t, a) {
  return e & t ^ ~e & a;
}
function calculate_sha256_maj(e, t, a) {
  return e & t ^ e & a ^ t & a;
}
function calculate_sha256_sigma(e) {
  return rotr(e, 2) ^ rotr(e, 13) ^ rotr(e, 22);
}
function calculate_sha256_sigmaPrime(e) {
  return rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
}
function calculate_sha256_littleSigma(e) {
  return rotr(e, 7) ^ rotr(e, 18) ^ e >>> 3;
}
function calculate_sha256_littleSigmaPrime(e) {
  return rotr(e, 17) ^ rotr(e, 19) ^ e >>> 10;
}
function calculateSHA256(e, t, a) {
  let r = 1779033703,
    i = 3144134277,
    n = 1013904242,
    s = 2773480762,
    o = 1359893119,
    c = 2600822924,
    l = 528734635,
    h = 1541459225;
  const u = 64 * Math.ceil((a + 9) / 64),
    d = new Uint8Array(u);
  let f, g;
  for (f = 0; f < a; ++f) d[f] = e[t++];
  d[f++] = 128;
  const p = u - 8;
  f < p && (f = p);
  f += 3;
  d[f++] = a >>> 29 & 255;
  d[f++] = a >> 21 & 255;
  d[f++] = a >> 13 & 255;
  d[f++] = a >> 5 & 255;
  d[f++] = a << 3 & 255;
  const m = new Uint32Array(64),
    {
      k: b
    } = ec;
  for (f = 0; f < u;) {
    for (g = 0; g < 16; ++g) {
      m[g] = d[f] << 24 | d[f + 1] << 16 | d[f + 2] << 8 | d[f + 3];
      f += 4;
    }
    for (g = 16; g < 64; ++g) m[g] = calculate_sha256_littleSigmaPrime(m[g - 2]) + m[g - 7] + calculate_sha256_littleSigma(m[g - 15]) + m[g - 16] | 0;
    let e,
      t,
      a = r,
      u = i,
      p = n,
      y = s,
      w = o,
      x = c,
      S = l,
      k = h;
    for (g = 0; g < 64; ++g) {
      e = k + calculate_sha256_sigmaPrime(w) + calculate_sha256_ch(w, x, S) + b[g] + m[g];
      t = calculate_sha256_sigma(a) + calculate_sha256_maj(a, u, p);
      k = S;
      S = x;
      x = w;
      w = y + e | 0;
      y = p;
      p = u;
      u = a;
      a = e + t | 0;
    }
    r = r + a | 0;
    i = i + u | 0;
    n = n + p | 0;
    s = s + y | 0;
    o = o + w | 0;
    c = c + x | 0;
    l = l + S | 0;
    h = h + k | 0;
  }
  return new Uint8Array([r >> 24 & 255, r >> 16 & 255, r >> 8 & 255, 255 & r, i >> 24 & 255, i >> 16 & 255, i >> 8 & 255, 255 & i, n >> 24 & 255, n >> 16 & 255, n >> 8 & 255, 255 & n, s >> 24 & 255, s >> 16 & 255, s >> 8 & 255, 255 & s, o >> 24 & 255, o >> 16 & 255, o >> 8 & 255, 255 & o, c >> 24 & 255, c >> 16 & 255, c >> 8 & 255, 255 & c, l >> 24 & 255, l >> 16 & 255, l >> 8 & 255, 255 & l, h >> 24 & 255, h >> 16 & 255, h >> 8 & 255, 255 & h]);
}
class DecryptStream extends DecodeStream {
  constructor(e, t, a) {
    super(t);
    this.str = e;
    this.dict = e.dict;
    this.decrypt = a;
    this.nextChunk = null;
    this.initialized = !1;
  }
  readBlock() {
    let e;
    if (this.initialized) e = this.nextChunk;else {
      e = this.str.getBytes(512);
      this.initialized = !0;
    }
    if (!e?.length) {
      this.eof = !0;
      return;
    }
    this.nextChunk = this.str.getBytes(512);
    const t = this.nextChunk?.length > 0;
    e = (0, this.decrypt)(e, !t);
    const a = this.bufferLength,
      r = a + e.length;
    this.ensureBuffer(r).set(e, a);
    this.bufferLength = r;
  }
}
class ARCFourCipher {
  constructor(e) {
    this.a = 0;
    this.b = 0;
    const t = new Uint8Array(256),
      a = e.length;
    for (let e = 0; e < 256; ++e) t[e] = e;
    for (let r = 0, i = 0; r < 256; ++r) {
      const n = t[r];
      i = i + n + e[r % a] & 255;
      t[r] = t[i];
      t[i] = n;
    }
    this.s = t;
  }
  encryptBlock(e) {
    let t = this.a,
      a = this.b;
    const r = this.s,
      i = e.length,
      n = new Uint8Array(i);
    for (let s = 0; s < i; ++s) {
      t = t + 1 & 255;
      const i = r[t];
      a = a + i & 255;
      const o = r[a];
      r[t] = o;
      r[a] = i;
      n[s] = e[s] ^ r[i + o & 255];
    }
    this.a = t;
    this.b = a;
    return n;
  }
  decryptBlock(e) {
    return this.encryptBlock(e);
  }
  encrypt(e) {
    return this.encryptBlock(e);
  }
}
class NullCipher {
  decryptBlock(e) {
    return e;
  }
  encrypt(e) {
    return e;
  }
}