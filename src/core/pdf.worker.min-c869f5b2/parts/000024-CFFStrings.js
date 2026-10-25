class CFFStrings {
  constructor() {
    this.strings = [];
  }
  get(e) {
    return e >= 0 && e <= 390 ? vr[e] : e - Fr <= this.strings.length ? this.strings[e - Fr] : vr[0];
  }
  getSID(e) {
    let t = vr.indexOf(e);
    if (-1 !== t) return t;
    t = this.strings.indexOf(e);
    return -1 !== t ? t + Fr : -1;
  }
  add(e) {
    this.strings.push(e);
  }
  get count() {
    return this.strings.length;
  }
}
class CFFIndex {
  constructor() {
    this.objects = [];
    this.length = 0;
  }
  add(e) {
    this.length += e.length;
    this.objects.push(e);
  }
  set(e, t) {
    this.length += t.length - this.objects[e].length;
    this.objects[e] = t;
  }
  get(e) {
    return this.objects[e];
  }
  get count() {
    return this.objects.length;
  }
}
class CFFDict {
  constructor(e, t) {
    this.keyToNameMap = e.keyToNameMap;
    this.nameToKeyMap = e.nameToKeyMap;
    this.defaults = e.defaults;
    this.types = e.types;
    this.opcodes = e.opcodes;
    this.order = e.order;
    this.strings = t;
    this.values = Object.create(null);
  }
  setByKey(e, t) {
    if (!(e in this.keyToNameMap)) return !1;
    if (0 === t.length) return !0;
    for (const a of t) if (isNaN(a)) {
      warn(`Invalid CFFDict value: "${t}" for key "${e}".`);
      return !0;
    }
    const a = this.types[e];
    "num" !== a && "sid" !== a && "offset" !== a || (t = t[0]);
    this.values[e] = t;
    return !0;
  }
  setByName(e, t) {
    if (!(e in this.nameToKeyMap)) throw new FormatError(`Invalid dictionary name "${e}"`);
    this.values[this.nameToKeyMap[e]] = t;
  }
  hasName(e) {
    return this.nameToKeyMap[e] in this.values;
  }
  getByName(e) {
    if (!(e in this.nameToKeyMap)) throw new FormatError(`Invalid dictionary name ${e}"`);
    const t = this.nameToKeyMap[e];
    return t in this.values ? this.values[t] : this.defaults[t];
  }
  removeByName(e) {
    delete this.values[this.nameToKeyMap[e]];
  }
  static createTables(e) {
    const t = {
      keyToNameMap: {},
      nameToKeyMap: {},
      defaults: {},
      types: {},
      opcodes: {},
      order: []
    };
    for (const a of e) {
      const e = Array.isArray(a[0]) ? (a[0][0] << 8) + a[0][1] : a[0];
      t.keyToNameMap[e] = a[1];
      t.nameToKeyMap[a[1]] = e;
      t.types[e] = a[2];
      t.defaults[e] = a[3];
      t.opcodes[e] = Array.isArray(a[0]) ? a[0] : [a[0]];
      t.order.push(e);
    }
    return t;
  }
}
const Or = [[[12, 30], "ROS", ["sid", "sid", "num"], null], [[12, 20], "SyntheticBase", "num", null], [0, "version", "sid", null], [1, "Notice", "sid", null], [[12, 0], "Copyright", "sid", null], [2, "FullName", "sid", null], [3, "FamilyName", "sid", null], [4, "Weight", "sid", null], [[12, 1], "isFixedPitch", "num", 0], [[12, 2], "ItalicAngle", "num", 0], [[12, 3], "UnderlinePosition", "num", -100], [[12, 4], "UnderlineThickness", "num", 50], [[12, 5], "PaintType", "num", 0], [[12, 6], "CharstringType", "num", 2], [[12, 7], "FontMatrix", ["num", "num", "num", "num", "num", "num"], [.001, 0, 0, .001, 0, 0]], [13, "UniqueID", "num", null], [5, "FontBBox", ["num", "num", "num", "num"], [0, 0, 0, 0]], [[12, 8], "StrokeWidth", "num", 0], [14, "XUID", "array", null], [15, "charset", "offset", 0], [16, "Encoding", "offset", 0], [17, "CharStrings", "offset", 0], [18, "Private", ["offset", "offset"], null], [[12, 21], "PostScript", "sid", null], [[12, 22], "BaseFontName", "sid", null], [[12, 23], "BaseFontBlend", "delta", null], [[12, 31], "CIDFontVersion", "num", 0], [[12, 32], "CIDFontRevision", "num", 0], [[12, 33], "CIDFontType", "num", 0], [[12, 34], "CIDCount", "num", 8720], [[12, 35], "UIDBase", "num", null], [[12, 37], "FDSelect", "offset", null], [[12, 36], "FDArray", "offset", null], [[12, 38], "FontName", "sid", null]];
class CFFTopDict extends CFFDict {
  static get tables() {
    return shadow(this, "tables", this.createTables(Or));
  }
  constructor(e) {
    super(CFFTopDict.tables, e);
    this.privateDict = null;
  }
}
const Mr = [[6, "BlueValues", "delta", null], [7, "OtherBlues", "delta", null], [8, "FamilyBlues", "delta", null], [9, "FamilyOtherBlues", "delta", null], [[12, 9], "BlueScale", "num", .039625], [[12, 10], "BlueShift", "num", 7], [[12, 11], "BlueFuzz", "num", 1], [10, "StdHW", "num", null], [11, "StdVW", "num", null], [[12, 12], "StemSnapH", "delta", null], [[12, 13], "StemSnapV", "delta", null], [[12, 14], "ForceBold", "num", 0], [[12, 17], "LanguageGroup", "num", 0], [[12, 18], "ExpansionFactor", "num", .06], [[12, 19], "initialRandomSeed", "num", 0], [20, "defaultWidthX", "num", 0], [21, "nominalWidthX", "num", 0], [19, "Subrs", "offset", null]];
class CFFPrivateDict extends CFFDict {
  static get tables() {
    return shadow(this, "tables", this.createTables(Mr));
  }
  constructor(e) {
    super(CFFPrivateDict.tables, e);
    this.subrsIndex = null;
  }
}
const Dr = {
  ISO_ADOBE: 0,
  EXPERT: 1,
  EXPERT_SUBSET: 2
};
class CFFCharset {
  constructor(e, t, a, r) {
    this.predefined = e;
    this.format = t;
    this.charset = a;
    this.raw = r;
  }
}
class CFFEncoding {
  constructor(e, t, a, r) {
    this.predefined = e;
    this.format = t;
    this.encoding = a;
    this.raw = r;
  }
}
class CFFFDSelect {
  constructor(e, t) {
    this.format = e;
    this.fdSelect = t;
  }
  getFDIndex(e) {
    return e < 0 || e >= this.fdSelect.length ? -1 : this.fdSelect[e];
  }
}
class CFFOffsetTracker {
  constructor() {
    this.offsets = Object.create(null);
  }
  isTracking(e) {
    return e in this.offsets;
  }
  track(e, t) {
    if (e in this.offsets) throw new FormatError(`Already tracking location of ${e}`);
    this.offsets[e] = t;
  }
  offset(e) {
    for (const t in this.offsets) this.offsets[t] += e;
  }
  setEntryLocation(e, t, a) {
    if (!(e in this.offsets)) throw new FormatError(`Not tracking location of ${e}`);
    const r = a.data,
      i = this.offsets[e];
    for (let e = 0, a = t.length; e < a; ++e) {
      const a = 5 * e + i,
        n = a + 1,
        s = a + 2,
        o = a + 3,
        c = a + 4;
      if (29 !== r[a] || 0 !== r[n] || 0 !== r[s] || 0 !== r[o] || 0 !== r[c]) throw new FormatError("writing to an offset that is not empty");
      const l = t[e];
      r[a] = 29;
      r[n] = l >> 24 & 255;
      r[s] = l >> 16 & 255;
      r[o] = l >> 8 & 255;
      r[c] = 255 & l;
    }
  }
}
class CFFCompiler {
  constructor(e) {
    this.cff = e;
  }
  compile() {
    const e = this.cff,
      t = {
        data: [],
        length: 0,
        add(e) {
          try {
            this.data.push(...e);
          } catch {
            this.data = this.data.concat(e);
          }
          this.length = this.data.length;
        }
      },
      a = this.compileHeader(e.header);
    t.add(a);
    const r = this.compileNameIndex(e.names);
    t.add(r);
    if (e.isCIDFont && e.topDict.hasName("FontMatrix")) {
      const t = e.topDict.getByName("FontMatrix");
      e.topDict.removeByName("FontMatrix");
      for (const a of e.fdArray) {
        let e = t.slice(0);
        a.hasName("FontMatrix") && (e = Util.transform(e, a.getByName("FontMatrix")));
        a.setByName("FontMatrix", e);
      }
    }
    const i = e.topDict.getByName("XUID");
    i?.length > 16 && e.topDict.removeByName("XUID");
    e.topDict.setByName("charset", 0);
    let n = this.compileTopDicts([e.topDict], t.length, e.isCIDFont);
    t.add(n.output);
    const s = n.trackers[0],
      o = this.compileStringIndex(e.strings.strings);
    t.add(o);
    const c = this.compileIndex(e.globalSubrIndex);
    t.add(c);
    if (e.encoding && e.topDict.hasName("Encoding")) if (e.encoding.predefined) s.setEntryLocation("Encoding", [e.encoding.format], t);else {
      const a = this.compileEncoding(e.encoding);
      s.setEntryLocation("Encoding", [t.length], t);
      t.add(a);
    }
    const l = this.compileCharset(e.charset, e.charStrings.count, e.strings, e.isCIDFont);
    s.setEntryLocation("charset", [t.length], t);
    t.add(l);
    const h = this.compileCharStrings(e.charStrings);
    s.setEntryLocation("CharStrings", [t.length], t);
    t.add(h);
    if (e.isCIDFont) {
      s.setEntryLocation("FDSelect", [t.length], t);
      const a = this.compileFDSelect(e.fdSelect);
      t.add(a);
      n = this.compileTopDicts(e.fdArray, t.length, !0);
      s.setEntryLocation("FDArray", [t.length], t);
      t.add(n.output);
      const r = n.trackers;
      this.compilePrivateDicts(e.fdArray, r, t);
    }
    this.compilePrivateDicts([e.topDict], [s], t);
    t.add([0]);
    return t.data;
  }
  encodeNumber(e) {
    return Number.isInteger(e) ? this.encodeInteger(e) : this.encodeFloat(e);
  }
  static get EncodeFloatRegExp() {
    return shadow(this, "EncodeFloatRegExp", /\.(\d*?)(?:9{5,20}|0{5,20})\d{0,2}(?:e(.+)|$)/);
  }
  encodeFloat(e) {
    let t = e.toString();
    const a = CFFCompiler.EncodeFloatRegExp.exec(t);
    if (a) {
      const r = parseFloat("1e" + ((a[2] ? +a[2] : 0) + a[1].length));
      t = (Math.round(e * r) / r).toString();
    }
    let r,
      i,
      n = "";
    for (r = 0, i = t.length; r < i; ++r) {
      const e = t[r];
      n += "e" === e ? "-" === t[++r] ? "c" : "b" : "." === e ? "a" : "-" === e ? "e" : e;
    }
    n += 1 & n.length ? "f" : "ff";
    const s = [30];
    for (r = 0, i = n.length; r < i; r += 2) s.push(parseInt(n.substring(r, r + 2), 16));
    return s;
  }
  encodeInteger(e) {
    let t;
    t = e >= -107 && e <= 107 ? [e + 139] : e >= 108 && e <= 1131 ? [247 + ((e -= 108) >> 8), 255 & e] : e >= -1131 && e <= -108 ? [251 + ((e = -e - 108) >> 8), 255 & e] : e >= -32768 && e <= 32767 ? [28, e >> 8 & 255, 255 & e] : [29, e >> 24 & 255, e >> 16 & 255, e >> 8 & 255, 255 & e];
    return t;
  }
  compileHeader(e) {
    return [e.major, e.minor, 4, e.offSize];
  }
  compileNameIndex(e) {
    const t = new CFFIndex();
    for (const a of e) {
      const e = Math.min(a.length, 127);
      let r = new Array(e);
      for (let t = 0; t < e; t++) {
        let e = a[t];
        (e < "!" || e > "~" || "[" === e || "]" === e || "(" === e || ")" === e || "{" === e || "}" === e || "<" === e || ">" === e || "/" === e || "%" === e) && (e = "_");
        r[t] = e;
      }
      r = r.join("");
      "" === r && (r = "Bad_Font_Name");
      t.add(stringToBytes(r));
    }
    return this.compileIndex(t);
  }
  compileTopDicts(e, t, a) {
    const r = [];
    let i = new CFFIndex();
    for (const n of e) {
      if (a) {
        n.removeByName("CIDFontVersion");
        n.removeByName("CIDFontRevision");
        n.removeByName("CIDFontType");
        n.removeByName("CIDCount");
        n.removeByName("UIDBase");
      }
      const e = new CFFOffsetTracker(),
        s = this.compileDict(n, e);
      r.push(e);
      i.add(s);
      e.offset(t);
    }
    i = this.compileIndex(i, r);
    return {
      trackers: r,
      output: i
    };
  }
  compilePrivateDicts(e, t, a) {
    for (let r = 0, i = e.length; r < i; ++r) {
      const i = e[r],
        n = i.privateDict;
      if (!n || !i.hasName("Private")) throw new FormatError("There must be a private dictionary.");
      const s = new CFFOffsetTracker(),
        o = this.compileDict(n, s);
      let c = a.length;
      s.offset(c);
      o.length || (c = 0);
      t[r].setEntryLocation("Private", [o.length, c], a);
      a.add(o);
      if (n.subrsIndex && n.hasName("Subrs")) {
        const e = this.compileIndex(n.subrsIndex);
        s.setEntryLocation("Subrs", [o.length], a);
        a.add(e);
      }
    }
  }
  compileDict(e, t) {
    const a = [];
    for (const r of e.order) {
      if (!(r in e.values)) continue;
      let i = e.values[r],
        n = e.types[r];
      Array.isArray(n) || (n = [n]);
      Array.isArray(i) || (i = [i]);
      if (0 !== i.length) {
        for (let s = 0, o = n.length; s < o; ++s) {
          const o = n[s],
            c = i[s];
          switch (o) {
            case "num":
            case "sid":
              a.push(...this.encodeNumber(c));
              break;
            case "offset":
              const n = e.keyToNameMap[r];
              t.isTracking(n) || t.track(n, a.length);
              a.push(29, 0, 0, 0, 0);
              break;
            case "array":
            case "delta":
              a.push(...this.encodeNumber(c));
              for (let e = 1, t = i.length; e < t; ++e) a.push(...this.encodeNumber(i[e]));
              break;
            default:
              throw new FormatError(`Unknown data type of ${o}`);
          }
        }
        a.push(...e.opcodes[r]);
      }
    }
    return a;
  }
  compileStringIndex(e) {
    const t = new CFFIndex();
    for (const a of e) t.add(stringToBytes(a));
    return this.compileIndex(t);
  }
  compileCharStrings(e) {
    const t = new CFFIndex();
    for (let a = 0; a < e.count; a++) {
      const r = e.get(a);
      0 !== r.length ? t.add(r) : t.add(new Uint8Array([139, 14]));
    }
    return this.compileIndex(t);
  }
  compileCharset(e, t, a, r) {
    let i;
    const n = t - 1;
    if (r) {
      const e = n - 1;
      i = new Uint8Array([2, 0, 1, e >> 8 & 255, 255 & e]);
    } else {
      i = new Uint8Array(1 + 2 * n);
      i[0] = 0;
      let t = 0;
      const r = e.charset.length;
      let s = !1;
      for (let n = 1; n < i.length; n += 2) {
        let o = 0;
        if (t < r) {
          const r = e.charset[t++];
          o = a.getSID(r);
          if (-1 === o) {
            o = 0;
            if (!s) {
              s = !0;
              warn(`Couldn't find ${r} in CFF strings`);
            }
          }
        }
        i[n] = o >> 8 & 255;
        i[n + 1] = 255 & o;
      }
    }
    return this.compileTypedArray(i);
  }
  compileEncoding(e) {
    return this.compileTypedArray(e.raw);
  }
  compileFDSelect(e) {
    const t = e.format;
    let a, r;
    switch (t) {
      case 0:
        a = new Uint8Array(1 + e.fdSelect.length);
        a[0] = t;
        for (r = 0; r < e.fdSelect.length; r++) a[r + 1] = e.fdSelect[r];
        break;
      case 3:
        const i = 0;
        let n = e.fdSelect[0];
        const s = [t, 0, 0, i >> 8 & 255, 255 & i, n];
        for (r = 1; r < e.fdSelect.length; r++) {
          const t = e.fdSelect[r];
          if (t !== n) {
            s.push(r >> 8 & 255, 255 & r, t);
            n = t;
          }
        }
        const o = (s.length - 3) / 3;
        s[1] = o >> 8 & 255;
        s[2] = 255 & o;
        s.push(r >> 8 & 255, 255 & r);
        a = new Uint8Array(s);
    }
    return this.compileTypedArray(a);
  }
  compileTypedArray(e) {
    return Array.from(e);
  }
  compileIndex(e, t = []) {
    const a = e.objects,
      r = a.length;
    if (0 === r) return [0, 0];
    const i = [r >> 8 & 255, 255 & r];
    let n,
      s,
      o = 1;
    for (n = 0; n < r; ++n) o += a[n].length;
    s = o < 256 ? 1 : o < 65536 ? 2 : o < 16777216 ? 3 : 4;
    i.push(s);
    let c = 1;
    for (n = 0; n < r + 1; n++) {
      1 === s ? i.push(255 & c) : 2 === s ? i.push(c >> 8 & 255, 255 & c) : 3 === s ? i.push(c >> 16 & 255, c >> 8 & 255, 255 & c) : i.push(c >>> 24 & 255, c >> 16 & 255, c >> 8 & 255, 255 & c);
      a[n] && (c += a[n].length);
    }
    for (n = 0; n < r; n++) {
      t[n] && t[n].offset(i.length);
      i.push(...a[n]);
    }
    return i;
  }
}
const Rr = getLookupTableFactory(function (e) {
    e["Times-Roman"] = "Times-Roman";
    e.Helvetica = "Helvetica";
    e.Courier = "Courier";
    e.Symbol = "Symbol";
    e["Times-Bold"] = "Times-Bold";
    e["Helvetica-Bold"] = "Helvetica-Bold";
    e["Courier-Bold"] = "Courier-Bold";
    e.ZapfDingbats = "ZapfDingbats";
    e["Times-Italic"] = "Times-Italic";
    e["Helvetica-Oblique"] = "Helvetica-Oblique";
    e["Courier-Oblique"] = "Courier-Oblique";
    e["Times-BoldItalic"] = "Times-BoldItalic";
    e["Helvetica-BoldOblique"] = "Helvetica-BoldOblique";
    e["Courier-BoldOblique"] = "Courier-BoldOblique";
    e.ArialNarrow = "Helvetica";
    e["ArialNarrow-Bold"] = "Helvetica-Bold";
    e["ArialNarrow-BoldItalic"] = "Helvetica-BoldOblique";
    e["ArialNarrow-Italic"] = "Helvetica-Oblique";
    e.ArialBlack = "Helvetica";
    e["ArialBlack-Bold"] = "Helvetica-Bold";
    e["ArialBlack-BoldItalic"] = "Helvetica-BoldOblique";
    e["ArialBlack-Italic"] = "Helvetica-Oblique";
    e["Arial-Black"] = "Helvetica";
    e["Arial-Black-Bold"] = "Helvetica-Bold";
    e["Arial-Black-BoldItalic"] = "Helvetica-BoldOblique";
    e["Arial-Black-Italic"] = "Helvetica-Oblique";
    e.Arial = "Helvetica";
    e["Arial-Bold"] = "Helvetica-Bold";
    e["Arial-BoldItalic"] = "Helvetica-BoldOblique";
    e["Arial-Italic"] = "Helvetica-Oblique";
    e.ArialMT = "Helvetica";
    e["Arial-BoldItalicMT"] = "Helvetica-BoldOblique";
    e["Arial-BoldMT"] = "Helvetica-Bold";
    e["Arial-ItalicMT"] = "Helvetica-Oblique";
    e["Arial-BoldItalicMT-BoldItalic"] = "Helvetica-BoldOblique";
    e["Arial-BoldMT-Bold"] = "Helvetica-Bold";
    e["Arial-ItalicMT-Italic"] = "Helvetica-Oblique";
    e.ArialUnicodeMS = "Helvetica";
    e["ArialUnicodeMS-Bold"] = "Helvetica-Bold";
    e["ArialUnicodeMS-BoldItalic"] = "Helvetica-BoldOblique";
    e["ArialUnicodeMS-Italic"] = "Helvetica-Oblique";
    e["Courier-BoldItalic"] = "Courier-BoldOblique";
    e["Courier-Italic"] = "Courier-Oblique";
    e.CourierNew = "Courier";
    e["CourierNew-Bold"] = "Courier-Bold";
    e["CourierNew-BoldItalic"] = "Courier-BoldOblique";
    e["CourierNew-Italic"] = "Courier-Oblique";
    e["CourierNewPS-BoldItalicMT"] = "Courier-BoldOblique";
    e["CourierNewPS-BoldMT"] = "Courier-Bold";
    e["CourierNewPS-ItalicMT"] = "Courier-Oblique";
    e.CourierNewPSMT = "Courier";
    e["Helvetica-BoldItalic"] = "Helvetica-BoldOblique";
    e["Helvetica-Italic"] = "Helvetica-Oblique";
    e["HelveticaLTStd-Bold"] = "Helvetica-Bold";
    e["Symbol-Bold"] = "Symbol";
    e["Symbol-BoldItalic"] = "Symbol";
    e["Symbol-Italic"] = "Symbol";
    e.TimesNewRoman = "Times-Roman";
    e["TimesNewRoman-Bold"] = "Times-Bold";
    e["TimesNewRoman-BoldItalic"] = "Times-BoldItalic";
    e["TimesNewRoman-Italic"] = "Times-Italic";
    e.TimesNewRomanPS = "Times-Roman";
    e["TimesNewRomanPS-Bold"] = "Times-Bold";
    e["TimesNewRomanPS-BoldItalic"] = "Times-BoldItalic";
    e["TimesNewRomanPS-BoldItalicMT"] = "Times-BoldItalic";
    e["TimesNewRomanPS-BoldMT"] = "Times-Bold";
    e["TimesNewRomanPS-Italic"] = "Times-Italic";
    e["TimesNewRomanPS-ItalicMT"] = "Times-Italic";
    e.TimesNewRomanPSMT = "Times-Roman";
    e["TimesNewRomanPSMT-Bold"] = "Times-Bold";
    e["TimesNewRomanPSMT-BoldItalic"] = "Times-BoldItalic";
    e["TimesNewRomanPSMT-Italic"] = "Times-Italic";
  }),
  Nr = getLookupTableFactory(function (e) {
    e.Courier = "FoxitFixed.pfb";
    e["Courier-Bold"] = "FoxitFixedBold.pfb";
    e["Courier-BoldOblique"] = "FoxitFixedBoldItalic.pfb";
    e["Courier-Oblique"] = "FoxitFixedItalic.pfb";
    e.Helvetica = "LiberationSans-Regular.ttf";
    e["Helvetica-Bold"] = "LiberationSans-Bold.ttf";
    e["Helvetica-BoldOblique"] = "LiberationSans-BoldItalic.ttf";
    e["Helvetica-Oblique"] = "LiberationSans-Italic.ttf";
    e["Times-Roman"] = "FoxitSerif.pfb";
    e["Times-Bold"] = "FoxitSerifBold.pfb";
    e["Times-BoldItalic"] = "FoxitSerifBoldItalic.pfb";
    e["Times-Italic"] = "FoxitSerifItalic.pfb";
    e.Symbol = "FoxitSymbol.pfb";
    e.ZapfDingbats = "FoxitDingbats.pfb";
    e["LiberationSans-Regular"] = "LiberationSans-Regular.ttf";
    e["LiberationSans-Bold"] = "LiberationSans-Bold.ttf";
    e["LiberationSans-Italic"] = "LiberationSans-Italic.ttf";
    e["LiberationSans-BoldItalic"] = "LiberationSans-BoldItalic.ttf";
  }),
  Er = getLookupTableFactory(function (e) {
    e.Calibri = "Helvetica";
    e["Calibri-Bold"] = "Helvetica-Bold";
    e["Calibri-BoldItalic"] = "Helvetica-BoldOblique";
    e["Calibri-Italic"] = "Helvetica-Oblique";
    e.CenturyGothic = "Helvetica";
    e["CenturyGothic-Bold"] = "Helvetica-Bold";
    e["CenturyGothic-BoldItalic"] = "Helvetica-BoldOblique";
    e["CenturyGothic-Italic"] = "Helvetica-Oblique";
    e.ComicSansMS = "Comic Sans MS";
    e["ComicSansMS-Bold"] = "Comic Sans MS-Bold";
    e["ComicSansMS-BoldItalic"] = "Comic Sans MS-BoldItalic";
    e["ComicSansMS-Italic"] = "Comic Sans MS-Italic";
    e.GillSansMT = "Helvetica";
    e["GillSansMT-Bold"] = "Helvetica-Bold";
    e["GillSansMT-BoldItalic"] = "Helvetica-BoldOblique";
    e["GillSansMT-Italic"] = "Helvetica-Oblique";
    e.Impact = "Helvetica";
    e["ItcSymbol-Bold"] = "Helvetica-Bold";
    e["ItcSymbol-BoldItalic"] = "Helvetica-BoldOblique";
    e["ItcSymbol-Book"] = "Helvetica";
    e["ItcSymbol-BookItalic"] = "Helvetica-Oblique";
    e["ItcSymbol-Medium"] = "Helvetica";
    e["ItcSymbol-MediumItalic"] = "Helvetica-Oblique";
    e.LucidaConsole = "Courier";
    e["LucidaConsole-Bold"] = "Courier-Bold";
    e["LucidaConsole-BoldItalic"] = "Courier-BoldOblique";
    e["LucidaConsole-Italic"] = "Courier-Oblique";
    e["LucidaSans-Demi"] = "Helvetica-Bold";
    e["MS-Gothic"] = "MS Gothic";
    e["MS-Gothic-Bold"] = "MS Gothic-Bold";
    e["MS-Gothic-BoldItalic"] = "MS Gothic-BoldItalic";
    e["MS-Gothic-Italic"] = "MS Gothic-Italic";
    e["MS-Mincho"] = "MS Mincho";
    e["MS-Mincho-Bold"] = "MS Mincho-Bold";
    e["MS-Mincho-BoldItalic"] = "MS Mincho-BoldItalic";
    e["MS-Mincho-Italic"] = "MS Mincho-Italic";
    e["MS-PGothic"] = "MS PGothic";
    e["MS-PGothic-Bold"] = "MS PGothic-Bold";
    e["MS-PGothic-BoldItalic"] = "MS PGothic-BoldItalic";
    e["MS-PGothic-Italic"] = "MS PGothic-Italic";
    e["MS-PMincho"] = "MS PMincho";
    e["MS-PMincho-Bold"] = "MS PMincho-Bold";
    e["MS-PMincho-BoldItalic"] = "MS PMincho-BoldItalic";
    e["MS-PMincho-Italic"] = "MS PMincho-Italic";
    e.NuptialScript = "Times-Italic";
    e.SegoeUISymbol = "Helvetica";
  }),
  Pr = getLookupTableFactory(function (e) {
    e["Adobe Jenson"] = !0;
    e["Adobe Text"] = !0;
    e.Albertus = !0;
    e.Aldus = !0;
    e.Alexandria = !0;
    e.Algerian = !0;
    e["American Typewriter"] = !0;
    e.Antiqua = !0;
    e.Apex = !0;
    e.Arno = !0;
    e.Aster = !0;
    e.Aurora = !0;
    e.Baskerville = !0;
    e.Bell = !0;
    e.Bembo = !0;
    e["Bembo Schoolbook"] = !0;
    e.Benguiat = !0;
    e["Berkeley Old Style"] = !0;
    e["Bernhard Modern"] = !0;
    e["Berthold City"] = !0;
    e.Bodoni = !0;
    e["Bauer Bodoni"] = !0;
    e["Book Antiqua"] = !0;
    e.Bookman = !0;
    e["Bordeaux Roman"] = !0;
    e["Californian FB"] = !0;
    e.Calisto = !0;
    e.Calvert = !0;
    e.Capitals = !0;
    e.Cambria = !0;
    e.Cartier = !0;
    e.Caslon = !0;
    e.Catull = !0;
    e.Centaur = !0;
    e["Century Old Style"] = !0;
    e["Century Schoolbook"] = !0;
    e.Chaparral = !0;
    e["Charis SIL"] = !0;
    e.Cheltenham = !0;
    e["Cholla Slab"] = !0;
    e.Clarendon = !0;
    e.Clearface = !0;
    e.Cochin = !0;
    e.Colonna = !0;
    e["Computer Modern"] = !0;
    e["Concrete Roman"] = !0;
    e.Constantia = !0;
    e["Cooper Black"] = !0;
    e.Corona = !0;
    e.Ecotype = !0;
    e.Egyptienne = !0;
    e.Elephant = !0;
    e.Excelsior = !0;
    e.Fairfield = !0;
    e["FF Scala"] = !0;
    e.Folkard = !0;
    e.Footlight = !0;
    e.FreeSerif = !0;
    e["Friz Quadrata"] = !0;
    e.Garamond = !0;
    e.Gentium = !0;
    e.Georgia = !0;
    e.Gloucester = !0;
    e["Goudy Old Style"] = !0;
    e["Goudy Schoolbook"] = !0;
    e["Goudy Pro Font"] = !0;
    e.Granjon = !0;
    e["Guardian Egyptian"] = !0;
    e.Heather = !0;
    e.Hercules = !0;
    e["High Tower Text"] = !0;
    e.Hiroshige = !0;
    e["Hoefler Text"] = !0;
    e["Humana Serif"] = !0;
    e.Imprint = !0;
    e["Ionic No. 5"] = !0;
    e.Janson = !0;
    e.Joanna = !0;
    e.Korinna = !0;
    e.Lexicon = !0;
    e.LiberationSerif = !0;
    e["Liberation Serif"] = !0;
    e["Linux Libertine"] = !0;
    e.Literaturnaya = !0;
    e.Lucida = !0;
    e["Lucida Bright"] = !0;
    e.Melior = !0;
    e.Memphis = !0;
    e.Miller = !0;
    e.Minion = !0;
    e.Modern = !0;
    e["Mona Lisa"] = !0;
    e["Mrs Eaves"] = !0;
    e["MS Serif"] = !0;
    e["Museo Slab"] = !0;
    e["New York"] = !0;
    e["Nimbus Roman"] = !0;
    e["NPS Rawlinson Roadway"] = !0;
    e.NuptialScript = !0;
    e.Palatino = !0;
    e.Perpetua = !0;
    e.Plantin = !0;
    e["Plantin Schoolbook"] = !0;
    e.Playbill = !0;
    e["Poor Richard"] = !0;
    e["Rawlinson Roadway"] = !0;
    e.Renault = !0;
    e.Requiem = !0;
    e.Rockwell = !0;
    e.Roman = !0;
    e["Rotis Serif"] = !0;
    e.Sabon = !0;
    e.Scala = !0;
    e.Seagull = !0;
    e.Sistina = !0;
    e.Souvenir = !0;
    e.STIX = !0;
    e["Stone Informal"] = !0;
    e["Stone Serif"] = !0;
    e.Sylfaen = !0;
    e.Times = !0;
    e.Trajan = !0;
    e["Trinité"] = !0;
    e["Trump Mediaeval"] = !0;
    e.Utopia = !0;
    e["Vale Type"] = !0;
    e["Bitstream Vera"] = !0;
    e["Vera Serif"] = !0;
    e.Versailles = !0;
    e.Wanted = !0;
    e.Weiss = !0;
    e["Wide Latin"] = !0;
    e.Windsor = !0;
    e.XITS = !0;
  }),
  Lr = getLookupTableFactory(function (e) {
    e.Dingbats = !0;
    e.Symbol = !0;
    e.ZapfDingbats = !0;
    e.Wingdings = !0;
    e["Wingdings-Bold"] = !0;
    e["Wingdings-Regular"] = !0;
  }),
  _r = getLookupTableFactory(function (e) {
    e[2] = 10;
    e[3] = 32;
    e[4] = 33;
    e[5] = 34;
    e[6] = 35;
    e[7] = 36;
    e[8] = 37;
    e[9] = 38;
    e[10] = 39;
    e[11] = 40;
    e[12] = 41;
    e[13] = 42;
    e[14] = 43;
    e[15] = 44;
    e[16] = 45;
    e[17] = 46;
    e[18] = 47;
    e[19] = 48;
    e[20] = 49;
    e[21] = 50;
    e[22] = 51;
    e[23] = 52;
    e[24] = 53;
    e[25] = 54;
    e[26] = 55;
    e[27] = 56;
    e[28] = 57;
    e[29] = 58;
    e[30] = 894;
    e[31] = 60;
    e[32] = 61;
    e[33] = 62;
    e[34] = 63;
    e[35] = 64;
    e[36] = 65;
    e[37] = 66;
    e[38] = 67;
    e[39] = 68;
    e[40] = 69;
    e[41] = 70;
    e[42] = 71;
    e[43] = 72;
    e[44] = 73;
    e[45] = 74;
    e[46] = 75;
    e[47] = 76;
    e[48] = 77;
    e[49] = 78;
    e[50] = 79;
    e[51] = 80;
    e[52] = 81;
    e[53] = 82;
    e[54] = 83;
    e[55] = 84;
    e[56] = 85;
    e[57] = 86;
    e[58] = 87;
    e[59] = 88;
    e[60] = 89;
    e[61] = 90;
    e[62] = 91;
    e[63] = 92;
    e[64] = 93;
    e[65] = 94;
    e[66] = 95;
    e[67] = 96;
    e[68] = 97;
    e[69] = 98;
    e[70] = 99;
    e[71] = 100;
    e[72] = 101;
    e[73] = 102;
    e[74] = 103;
    e[75] = 104;
    e[76] = 105;
    e[77] = 106;
    e[78] = 107;
    e[79] = 108;
    e[80] = 109;
    e[81] = 110;
    e[82] = 111;
    e[83] = 112;
    e[84] = 113;
    e[85] = 114;
    e[86] = 115;
    e[87] = 116;
    e[88] = 117;
    e[89] = 118;
    e[90] = 119;
    e[91] = 120;
    e[92] = 121;
    e[93] = 122;
    e[94] = 123;
    e[95] = 124;
    e[96] = 125;
    e[97] = 126;
    e[98] = 196;
    e[99] = 197;
    e[100] = 199;
    e[101] = 201;
    e[102] = 209;
    e[103] = 214;
    e[104] = 220;
    e[105] = 225;
    e[106] = 224;
    e[107] = 226;
    e[108] = 228;
    e[109] = 227;
    e[110] = 229;
    e[111] = 231;
    e[112] = 233;
    e[113] = 232;
    e[114] = 234;
    e[115] = 235;
    e[116] = 237;
    e[117] = 236;
    e[118] = 238;
    e[119] = 239;
    e[120] = 241;
    e[121] = 243;
    e[122] = 242;
    e[123] = 244;
    e[124] = 246;
    e[125] = 245;
    e[126] = 250;
    e[127] = 249;
    e[128] = 251;
    e[129] = 252;
    e[130] = 8224;
    e[131] = 176;
    e[132] = 162;
    e[133] = 163;
    e[134] = 167;
    e[135] = 8226;
    e[136] = 182;
    e[137] = 223;
    e[138] = 174;
    e[139] = 169;
    e[140] = 8482;
    e[141] = 180;
    e[142] = 168;
    e[143] = 8800;
    e[144] = 198;
    e[145] = 216;
    e[146] = 8734;
    e[147] = 177;
    e[148] = 8804;
    e[149] = 8805;
    e[150] = 165;
    e[151] = 181;
    e[152] = 8706;
    e[153] = 8721;
    e[154] = 8719;
    e[156] = 8747;
    e[157] = 170;
    e[158] = 186;
    e[159] = 8486;
    e[160] = 230;
    e[161] = 248;
    e[162] = 191;
    e[163] = 161;
    e[164] = 172;
    e[165] = 8730;
    e[166] = 402;
    e[167] = 8776;
    e[168] = 8710;
    e[169] = 171;
    e[170] = 187;
    e[171] = 8230;
    e[179] = 8220;
    e[180] = 8221;
    e[181] = 8216;
    e[182] = 8217;
    e[200] = 193;
    e[203] = 205;
    e[207] = 211;
    e[210] = 218;
    e[223] = 711;
    e[224] = 321;
    e[225] = 322;
    e[226] = 352;
    e[227] = 353;
    e[228] = 381;
    e[229] = 382;
    e[233] = 221;
    e[234] = 253;
    e[252] = 263;
    e[253] = 268;
    e[254] = 269;
    e[258] = 258;
    e[260] = 260;
    e[261] = 261;
    e[265] = 280;
    e[266] = 281;
    e[267] = 282;
    e[268] = 283;
    e[269] = 313;
    e[275] = 323;
    e[276] = 324;
    e[278] = 328;
    e[283] = 344;
    e[284] = 345;
    e[285] = 346;
    e[286] = 347;
    e[292] = 367;
    e[295] = 377;
    e[296] = 378;
    e[298] = 380;
    e[305] = 963;
    e[306] = 964;
    e[307] = 966;
    e[308] = 8215;
    e[309] = 8252;
    e[310] = 8319;
    e[311] = 8359;
    e[312] = 8592;
    e[313] = 8593;
    e[337] = 9552;
    e[493] = 1039;
    e[494] = 1040;
    e[570] = 1040;
    e[571] = 1041;
    e[572] = 1042;
    e[573] = 1043;
    e[574] = 1044;
    e[575] = 1045;
    e[576] = 1046;
    e[577] = 1047;
    e[578] = 1048;
    e[579] = 1049;
    e[580] = 1050;
    e[581] = 1051;
    e[582] = 1052;
    e[583] = 1053;
    e[584] = 1054;
    e[585] = 1055;
    e[586] = 1056;
    e[587] = 1057;
    e[588] = 1058;
    e[589] = 1059;
    e[590] = 1060;
    e[591] = 1061;
    e[592] = 1062;
    e[593] = 1063;
    e[594] = 1064;
    e[595] = 1065;
    e[596] = 1066;
    e[597] = 1067;
    e[598] = 1068;
    e[599] = 1069;
    e[600] = 1070;
    e[672] = 1488;
    e[673] = 1489;
    e[674] = 1490;
    e[675] = 1491;
    e[676] = 1492;
    e[677] = 1493;
    e[678] = 1494;
    e[679] = 1495;
    e[680] = 1496;
    e[681] = 1497;
    e[682] = 1498;
    e[683] = 1499;
    e[684] = 1500;
    e[685] = 1501;
    e[686] = 1502;
    e[687] = 1503;
    e[688] = 1504;
    e[689] = 1505;
    e[690] = 1506;
    e[691] = 1507;
    e[692] = 1508;
    e[693] = 1509;
    e[694] = 1510;
    e[695] = 1511;
    e[696] = 1512;
    e[697] = 1513;
    e[698] = 1514;
    e[705] = 1524;
    e[706] = 8362;
    e[710] = 64288;
    e[711] = 64298;
    e[759] = 1617;
    e[761] = 1776;
    e[763] = 1778;
    e[775] = 1652;
    e[777] = 1764;
    e[778] = 1780;
    e[779] = 1781;
    e[780] = 1782;
    e[782] = 771;
    e[783] = 64726;
    e[786] = 8363;
    e[788] = 8532;
    e[790] = 768;
    e[791] = 769;
    e[792] = 768;
    e[795] = 803;
    e[797] = 64336;
    e[798] = 64337;
    e[799] = 64342;
    e[800] = 64343;
    e[801] = 64344;
    e[802] = 64345;
    e[803] = 64362;
    e[804] = 64363;
    e[805] = 64364;
    e[2424] = 7821;
    e[2425] = 7822;
    e[2426] = 7823;
    e[2427] = 7824;
    e[2428] = 7825;
    e[2429] = 7826;
    e[2430] = 7827;
    e[2433] = 7682;
    e[2678] = 8045;
    e[2679] = 8046;
    e[2830] = 1552;
    e[2838] = 686;
    e[2840] = 751;
    e[2842] = 753;
    e[2843] = 754;
    e[2844] = 755;
    e[2846] = 757;
    e[2856] = 767;
    e[2857] = 848;
    e[2858] = 849;
    e[2862] = 853;
    e[2863] = 854;
    e[2864] = 855;
    e[2865] = 861;
    e[2866] = 862;
    e[2906] = 7460;
    e[2908] = 7462;
    e[2909] = 7463;
    e[2910] = 7464;
    e[2912] = 7466;
    e[2913] = 7467;
    e[2914] = 7468;
    e[2916] = 7470;
    e[2917] = 7471;
    e[2918] = 7472;
    e[2920] = 7474;
    e[2921] = 7475;
    e[2922] = 7476;
    e[2924] = 7478;
    e[2925] = 7479;
    e[2926] = 7480;
    e[2928] = 7482;
    e[2929] = 7483;
    e[2930] = 7484;
    e[2932] = 7486;
    e[2933] = 7487;
    e[2934] = 7488;
    e[2936] = 7490;
    e[2937] = 7491;
    e[2938] = 7492;
    e[2940] = 7494;
    e[2941] = 7495;
    e[2942] = 7496;
    e[2944] = 7498;
    e[2946] = 7500;
    e[2948] = 7502;
    e[2950] = 7504;
    e[2951] = 7505;
    e[2952] = 7506;
    e[2954] = 7508;
    e[2955] = 7509;
    e[2956] = 7510;
    e[2958] = 7512;
    e[2959] = 7513;
    e[2960] = 7514;
    e[2962] = 7516;
    e[2963] = 7517;
    e[2964] = 7518;
    e[2966] = 7520;
    e[2967] = 7521;
    e[2968] = 7522;
    e[2970] = 7524;
    e[2971] = 7525;
    e[2972] = 7526;
    e[2974] = 7528;
    e[2975] = 7529;
    e[2976] = 7530;
    e[2978] = 1537;
    e[2979] = 1538;
    e[2980] = 1539;
    e[2982] = 1549;
    e[2983] = 1551;
    e[2984] = 1552;
    e[2986] = 1554;
    e[2987] = 1555;
    e[2988] = 1556;
    e[2990] = 1623;
    e[2991] = 1624;
    e[2995] = 1775;
    e[2999] = 1791;
    e[3002] = 64290;
    e[3003] = 64291;
    e[3004] = 64292;
    e[3006] = 64294;
    e[3007] = 64295;
    e[3008] = 64296;
    e[3011] = 1900;
    e[3014] = 8223;
    e[3015] = 8244;
    e[3017] = 7532;
    e[3018] = 7533;
    e[3019] = 7534;
    e[3075] = 7590;
    e[3076] = 7591;
    e[3079] = 7594;
    e[3080] = 7595;
    e[3083] = 7598;
    e[3084] = 7599;
    e[3087] = 7602;
    e[3088] = 7603;
    e[3091] = 7606;
    e[3092] = 7607;
    e[3095] = 7610;
    e[3096] = 7611;
    e[3099] = 7614;
    e[3100] = 7615;
    e[3103] = 7618;
    e[3104] = 7619;
    e[3107] = 8337;
    e[3108] = 8338;
    e[3116] = 1884;
    e[3119] = 1885;
    e[3120] = 1885;
    e[3123] = 1886;
    e[3124] = 1886;
    e[3127] = 1887;
    e[3128] = 1887;
    e[3131] = 1888;
    e[3132] = 1888;
    e[3135] = 1889;
    e[3136] = 1889;
    e[3139] = 1890;
    e[3140] = 1890;
    e[3143] = 1891;
    e[3144] = 1891;
    e[3147] = 1892;
    e[3148] = 1892;
    e[3153] = 580;
    e[3154] = 581;
    e[3157] = 584;
    e[3158] = 585;
    e[3161] = 588;
    e[3162] = 589;
    e[3165] = 891;
    e[3166] = 892;
    e[3169] = 1274;
    e[3170] = 1275;
    e[3173] = 1278;
    e[3174] = 1279;
    e[3181] = 7622;
    e[3182] = 7623;
    e[3282] = 11799;
    e[3316] = 578;
    e[3379] = 42785;
    e[3393] = 1159;
    e[3416] = 8377;
  }),
  jr = getLookupTableFactory(function (e) {
    e[227] = 322;
    e[264] = 261;
    e[291] = 346;
  }),
  Ur = getLookupTableFactory(function (e) {
    e[1] = 32;
    e[4] = 65;
    e[5] = 192;
    e[6] = 193;
    e[9] = 196;
    e[17] = 66;
    e[18] = 67;
    e[21] = 268;
    e[24] = 68;
    e[28] = 69;
    e[29] = 200;
    e[30] = 201;
    e[32] = 282;
    e[38] = 70;
    e[39] = 71;
    e[44] = 72;
    e[47] = 73;
    e[48] = 204;
    e[49] = 205;
    e[58] = 74;
    e[60] = 75;
    e[62] = 76;
    e[68] = 77;
    e[69] = 78;
    e[75] = 79;
    e[76] = 210;
    e[80] = 214;
    e[87] = 80;
    e[89] = 81;
    e[90] = 82;
    e[92] = 344;
    e[94] = 83;
    e[97] = 352;
    e[100] = 84;
    e[104] = 85;
    e[109] = 220;
    e[115] = 86;
    e[116] = 87;
    e[121] = 88;
    e[122] = 89;
    e[124] = 221;
    e[127] = 90;
    e[129] = 381;
    e[258] = 97;
    e[259] = 224;
    e[260] = 225;
    e[263] = 228;
    e[268] = 261;
    e[271] = 98;
    e[272] = 99;
    e[273] = 263;
    e[275] = 269;
    e[282] = 100;
    e[286] = 101;
    e[287] = 232;
    e[288] = 233;
    e[290] = 283;
    e[295] = 281;
    e[296] = 102;
    e[336] = 103;
    e[346] = 104;
    e[349] = 105;
    e[350] = 236;
    e[351] = 237;
    e[361] = 106;
    e[364] = 107;
    e[367] = 108;
    e[371] = 322;
    e[373] = 109;
    e[374] = 110;
    e[381] = 111;
    e[382] = 242;
    e[383] = 243;
    e[386] = 246;
    e[393] = 112;
    e[395] = 113;
    e[396] = 114;
    e[398] = 345;
    e[400] = 115;
    e[401] = 347;
    e[403] = 353;
    e[410] = 116;
    e[437] = 117;
    e[442] = 252;
    e[448] = 118;
    e[449] = 119;
    e[454] = 120;
    e[455] = 121;
    e[457] = 253;
    e[460] = 122;
    e[462] = 382;
    e[463] = 380;
    e[853] = 44;
    e[855] = 58;
    e[856] = 46;
    e[876] = 47;
    e[878] = 45;
    e[882] = 45;
    e[894] = 40;
    e[895] = 41;
    e[896] = 91;
    e[897] = 93;
    e[923] = 64;
    e[940] = 163;
    e[1004] = 48;
    e[1005] = 49;
    e[1006] = 50;
    e[1007] = 51;
    e[1008] = 52;
    e[1009] = 53;
    e[1010] = 54;
    e[1011] = 55;
    e[1012] = 56;
    e[1013] = 57;
    e[1081] = 37;
    e[1085] = 43;
    e[1086] = 45;
  });
function getStandardFontName(e) {
  const t = normalizeFontName(e);
  return Rr()[t];
}
function isKnownFontName(e) {
  const t = normalizeFontName(e);
  return !!(Rr()[t] || Er()[t] || Pr()[t] || Lr()[t]);
}
class ToUnicodeMap {
  constructor(e = []) {
    this._map = e;
  }
  get length() {
    return this._map.length;
  }
  forEach(e) {
    for (const t in this._map) e(t, this._map[t].codePointAt(0));
  }
  has(e) {
    return void 0 !== this._map[e];
  }
  get(e) {
    return this._map[e];
  }
  charCodeOf(e) {
    const t = this._map;
    if (t.length <= 65536) return t.indexOf(e);
    for (const a in t) if (t[a] === e) return 0 | a;
    return -1;
  }
  amend(e) {
    for (const t in e) this._map[t] = e[t];
  }
}