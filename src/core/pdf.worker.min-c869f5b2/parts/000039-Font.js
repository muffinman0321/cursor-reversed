class Font {
  constructor(e, t, a, r) {
    this.name = e;
    this.psName = null;
    this.mimetype = null;
    this.disableFontFace = r.disableFontFace;
    this.fontExtraProperties = r.fontExtraProperties;
    this.loadedName = a.loadedName;
    this.isType3Font = a.isType3Font;
    this.missingFile = !1;
    this.cssFontInfo = a.cssFontInfo;
    this._charsCache = Object.create(null);
    this._glyphCache = Object.create(null);
    let i = !!(a.flags & br);
    if (!i && !a.isSimulatedFlags) {
      const t = Rr(),
        a = Er(),
        r = Pr();
      for (const n of e.split("+")) {
        let e = n.replaceAll(/[,_]/g, "-");
        e = t[e] || a[e] || e;
        e = e.split("-", 1)[0];
        if (r[e]) {
          i = !0;
          break;
        }
      }
    }
    this.isSerifFont = i;
    this.isSymbolicFont = !!(a.flags & yr);
    this.isMonospace = !!(a.flags & mr);
    let {
      type: n,
      subtype: s
    } = a;
    this.type = n;
    this.subtype = s;
    this.systemFontInfo = a.systemFontInfo;
    const o = e.match(/^InvalidPDFjsFont_(.*)_\d+$/);
    this.isInvalidPDFjsFont = !!o;
    this.isInvalidPDFjsFont ? this.fallbackName = o[1] : this.isMonospace ? this.fallbackName = "monospace" : this.isSerifFont ? this.fallbackName = "serif" : this.fallbackName = "sans-serif";
    if (this.systemFontInfo?.guessFallback) {
      this.systemFontInfo.guessFallback = !1;
      this.systemFontInfo.css += `,${this.fallbackName}`;
    }
    this.differences = a.differences;
    this.widths = a.widths;
    this.defaultWidth = a.defaultWidth;
    this.composite = a.composite;
    this.cMap = a.cMap;
    this.capHeight = a.capHeight / ti;
    this.ascent = a.ascent / ti;
    this.descent = a.descent / ti;
    this.lineHeight = this.ascent - this.descent;
    this.fontMatrix = a.fontMatrix;
    this.bbox = a.bbox;
    this.defaultEncoding = a.defaultEncoding;
    this.toUnicode = a.toUnicode;
    this.toFontChar = [];
    if ("Type3" === a.type) {
      for (let e = 0; e < 256; e++) this.toFontChar[e] = this.differences[e] || a.defaultEncoding[e];
      return;
    }
    this.cidEncoding = a.cidEncoding || "";
    this.vertical = !!a.vertical;
    if (this.vertical) {
      this.vmetrics = a.vmetrics;
      this.defaultVMetrics = a.defaultVMetrics;
    }
    if (!t || t.isEmpty) {
      t && warn('Font file is empty in "' + e + '" (' + this.loadedName + ")");
      this.fallbackToSystemFont(a);
      return;
    }
    [n, s] = getFontFileType(t, a);
    n === this.type && s === this.subtype || info(`Inconsistent font file Type/SubType, expected: ${this.type}/${this.subtype} but found: ${n}/${s}.`);
    let c;
    try {
      switch (n) {
        case "MMType1":
          info("MMType1 font (" + e + "), falling back to Type1.");
        case "Type1":
        case "CIDFontType0":
          this.mimetype = "font/opentype";
          const r = "Type1C" === s || "CIDFontType0C" === s ? new CFFFont(t, a) : new Type1Font(e, t, a);
          adjustWidths(a);
          c = this.convert(e, r, a);
          break;
        case "OpenType":
        case "TrueType":
        case "CIDFontType2":
          this.mimetype = "font/opentype";
          c = this.checkAndRepair(e, t, a);
          adjustWidths(a);
          this.isOpenType && (n = "OpenType");
          break;
        default:
          throw new FormatError(`Font ${n} is not supported`);
      }
    } catch (e) {
      warn(e);
      this.fallbackToSystemFont(a);
      return;
    }
    amendFallbackToUnicode(a);
    this.data = c;
    this.type = n;
    this.subtype = s;
    this.fontMatrix = a.fontMatrix;
    this.widths = a.widths;
    this.defaultWidth = a.defaultWidth;
    this.toUnicode = a.toUnicode;
    this.seacMap = a.seacMap;
  }
  get renderer() {
    return shadow(this, "renderer", FontRendererFactory.create(this, pr));
  }
  exportData() {
    const e = Object.create(null);
    for (const t of ai) {
      const a = this[t];
      void 0 !== a && (e[t] = a);
    }
    if (!this.fontExtraProperties) return {
      data: e
    };
    const t = Object.create(null);
    for (const e of ri) {
      const a = this[e];
      void 0 !== a && (t[e] = a);
    }
    return {
      data: e,
      extra: t
    };
  }
  fallbackToSystemFont(e) {
    this.missingFile = !0;
    const {
      name: t,
      type: a
    } = this;
    let r = normalizeFontName(t);
    const i = Rr(),
      n = Er(),
      s = !!i[r],
      o = !(!n[r] || !i[n[r]]);
    r = i[r] || n[r] || r;
    const c = qr()[r];
    if (c) {
      isNaN(this.ascent) && (this.ascent = c.ascent / ti);
      isNaN(this.descent) && (this.descent = c.descent / ti);
      isNaN(this.capHeight) && (this.capHeight = c.capHeight / ti);
    }
    this.bold = /bold/gi.test(r);
    this.italic = /oblique|italic/gi.test(r);
    this.black = /Black/g.test(t);
    const l = /Narrow/g.test(t);
    this.remeasure = (!s || l) && Object.keys(this.widths).length > 0;
    if ((s || o) && "CIDFontType2" === a && this.cidEncoding.startsWith("Identity-")) {
      const a = e.cidToGidMap,
        r = [];
      applyStandardFontGlyphMap(r, _r());
      /Arial-?Black/i.test(t) ? applyStandardFontGlyphMap(r, jr()) : /Calibri/i.test(t) && applyStandardFontGlyphMap(r, Ur());
      if (a) {
        for (const e in r) {
          const t = r[e];
          void 0 !== a[t] && (r[+e] = a[t]);
        }
        a.length !== this.toUnicode.length && e.hasIncludedToUnicodeMap && this.toUnicode instanceof IdentityToUnicodeMap && this.toUnicode.forEach(function (e, t) {
          const i = r[e];
          void 0 === a[i] && (r[+e] = t);
        });
      }
      this.toUnicode instanceof IdentityToUnicodeMap || this.toUnicode.forEach(function (e, t) {
        r[+e] = t;
      });
      this.toFontChar = r;
      this.toUnicode = new ToUnicodeMap(r);
    } else if (/Symbol/i.test(r)) this.toFontChar = buildToFontChar(or, lr(), this.differences);else if (/Dingbats/i.test(r)) this.toFontChar = buildToFontChar(cr, hr(), this.differences);else if (s || o) {
      const e = buildToFontChar(this.defaultEncoding, lr(), this.differences);
      "CIDFontType2" !== a || this.cidEncoding.startsWith("Identity-") || this.toUnicode instanceof IdentityToUnicodeMap || this.toUnicode.forEach(function (t, a) {
        e[+t] = a;
      });
      this.toFontChar = e;
    } else {
      const e = lr(),
        a = [];
      this.toUnicode.forEach((t, r) => {
        if (!this.composite) {
          const a = getUnicodeForGlyph(this.differences[t] || this.defaultEncoding[t], e);
          -1 !== a && (r = a);
        }
        a[+t] = r;
      });
      this.composite && this.toUnicode instanceof IdentityToUnicodeMap && /Tahoma|Verdana/i.test(t) && applyStandardFontGlyphMap(a, _r());
      this.toFontChar = a;
    }
    amendFallbackToUnicode(e);
    this.loadedName = r.split("-", 1)[0];
  }
  checkAndRepair(e, t, a) {
    const r = ["OS/2", "cmap", "head", "hhea", "hmtx", "maxp", "name", "post", "loca", "glyf", "fpgm", "prep", "cvt ", "CFF "];
    function readTables(e, t) {
      const a = Object.create(null);
      a["OS/2"] = null;
      a.cmap = null;
      a.head = null;
      a.hhea = null;
      a.hmtx = null;
      a.maxp = null;
      a.name = null;
      a.post = null;
      for (let i = 0; i < t; i++) {
        const t = readTableEntry(e);
        r.includes(t.tag) && 0 !== t.length && (a[t.tag] = t);
      }
      return a;
    }
    function readTableEntry(e) {
      const t = e.getString(4),
        a = e.getInt32() >>> 0,
        r = e.getInt32() >>> 0,
        i = e.getInt32() >>> 0,
        n = e.pos;
      e.pos = e.start || 0;
      e.skip(r);
      const s = e.getBytes(i);
      e.pos = n;
      if ("head" === t) {
        s[8] = s[9] = s[10] = s[11] = 0;
        s[17] |= 32;
      }
      return {
        tag: t,
        checksum: a,
        length: i,
        offset: r,
        data: s
      };
    }
    function readOpenTypeHeader(e) {
      return {
        version: e.getString(4),
        numTables: e.getUint16(),
        searchRange: e.getUint16(),
        entrySelector: e.getUint16(),
        rangeShift: e.getUint16()
      };
    }
    function sanitizeGlyph(e, t, a, r, i, n) {
      const s = {
        length: 0,
        sizeOfInstructions: 0
      };
      if (t < 0 || t >= e.length || a > e.length || a - t <= 12) return s;
      const o = e.subarray(t, a),
        c = signedInt16(o[2], o[3]),
        l = signedInt16(o[4], o[5]),
        h = signedInt16(o[6], o[7]),
        u = signedInt16(o[8], o[9]);
      if (c > h) {
        writeSignedInt16(o, 2, h);
        writeSignedInt16(o, 6, c);
      }
      if (l > u) {
        writeSignedInt16(o, 4, u);
        writeSignedInt16(o, 8, l);
      }
      const d = signedInt16(o[0], o[1]);
      if (d < 0) {
        if (d < -1) return s;
        r.set(o, i);
        s.length = o.length;
        return s;
      }
      let f,
        g = 10,
        p = 0;
      for (f = 0; f < d; f++) {
        p = (o[g] << 8 | o[g + 1]) + 1;
        g += 2;
      }
      const m = g,
        b = o[g] << 8 | o[g + 1];
      s.sizeOfInstructions = b;
      g += 2 + b;
      const y = g;
      let w = 0;
      for (f = 0; f < p; f++) {
        const e = o[g++];
        192 & e && (o[g - 1] = 63 & e);
        let t = 2;
        2 & e ? t = 1 : 16 & e && (t = 0);
        let a = 2;
        4 & e ? a = 1 : 32 & e && (a = 0);
        const r = t + a;
        w += r;
        if (8 & e) {
          const e = o[g++];
          0 === e && (o[g - 1] ^= 8);
          f += e;
          w += e * r;
        }
      }
      if (0 === w) return s;
      let x = g + w;
      if (x > o.length) return s;
      if (!n && b > 0) {
        r.set(o.subarray(0, m), i);
        r.set([0, 0], i + m);
        r.set(o.subarray(y, x), i + m + 2);
        x -= b;
        o.length - x > 3 && (x = x + 3 & -4);
        s.length = x;
        return s;
      }
      if (o.length - x > 3) {
        x = x + 3 & -4;
        r.set(o.subarray(0, x), i);
        s.length = x;
        return s;
      }
      r.set(o, i);
      s.length = o.length;
      return s;
    }
    function readNameTable(e) {
      const a = (t.start || 0) + e.offset;
      t.pos = a;
      const r = [[], []],
        i = [],
        n = e.length,
        s = a + n;
      if (0 !== t.getUint16() || n < 6) return [r, i];
      const o = t.getUint16(),
        c = t.getUint16();
      let l, h;
      for (l = 0; l < o && t.pos + 12 <= s; l++) {
        const e = {
          platform: t.getUint16(),
          encoding: t.getUint16(),
          language: t.getUint16(),
          name: t.getUint16(),
          length: t.getUint16(),
          offset: t.getUint16()
        };
        (isMacNameRecord(e) || isWinNameRecord(e)) && i.push(e);
      }
      for (l = 0, h = i.length; l < h; l++) {
        const e = i[l];
        if (e.length <= 0) continue;
        const n = a + c + e.offset;
        if (n + e.length > s) continue;
        t.pos = n;
        const o = e.name;
        if (e.encoding) {
          let a = "";
          for (let r = 0, i = e.length; r < i; r += 2) a += String.fromCharCode(t.getUint16());
          r[1][o] = a;
        } else r[0][o] = t.getString(e.length);
      }
      return [r, i];
    }
    const i = [0, 0, 0, 0, 0, 0, 0, 0, -2, -2, -2, -2, 0, 0, -2, -5, -1, -1, -1, -1, -1, -1, -1, -1, 0, 0, -1, 0, -1, -1, -1, -1, 1, -1, -999, 0, 1, 0, -1, -2, 0, -1, -2, -1, -1, 0, -1, -1, 0, 0, -999, -999, -1, -1, -1, -1, -2, -999, -2, -2, -999, 0, -2, -2, 0, 0, -2, 0, -2, 0, 0, 0, -2, -1, -1, 1, 1, 0, 0, -1, -1, -1, -1, -1, -1, -1, 0, 0, -1, 0, -1, -1, 0, -999, -1, -1, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -2, -999, -999, -999, -999, -999, -1, -1, -2, -2, 0, 0, 0, 0, -1, -1, -999, -2, -2, 0, 0, -1, -2, -2, 0, 0, 0, -1, -1, -1, -2];
    function sanitizeTTProgram(e, t) {
      let a,
        r,
        n,
        s,
        o,
        c = e.data,
        l = 0,
        h = 0,
        u = 0;
      const d = [],
        f = [],
        g = [];
      let p = t.tooComplexToFollowFunctions,
        m = !1,
        b = 0,
        y = 0;
      for (let e = c.length; l < e;) {
        const e = c[l++];
        if (64 === e) {
          r = c[l++];
          if (m || y) l += r;else for (a = 0; a < r; a++) d.push(c[l++]);
        } else if (65 === e) {
          r = c[l++];
          if (m || y) l += 2 * r;else for (a = 0; a < r; a++) {
            n = c[l++];
            d.push(n << 8 | c[l++]);
          }
        } else if (176 == (248 & e)) {
          r = e - 176 + 1;
          if (m || y) l += r;else for (a = 0; a < r; a++) d.push(c[l++]);
        } else if (184 == (248 & e)) {
          r = e - 184 + 1;
          if (m || y) l += 2 * r;else for (a = 0; a < r; a++) {
            n = c[l++];
            d.push(signedInt16(n, c[l++]));
          }
        } else if (43 !== e || p) {
          if (44 !== e || p) {
            if (45 === e) {
              if (m) {
                m = !1;
                h = l;
              } else {
                o = f.pop();
                if (!o) {
                  warn("TT: ENDF bad stack");
                  t.hintsValid = !1;
                  return;
                }
                s = g.pop();
                c = o.data;
                l = o.i;
                t.functionsStackDeltas[s] = d.length - o.stackTop;
              }
            } else if (137 === e) {
              if (m || y) {
                warn("TT: nested IDEFs not allowed");
                p = !0;
              }
              m = !0;
              u = l;
            } else if (88 === e) ++b;else if (27 === e) y = b;else if (89 === e) {
              y === b && (y = 0);
              --b;
            } else if (28 === e && !m && !y) {
              const e = d.at(-1);
              e > 0 && (l += e - 1);
            }
          } else {
            if (m || y) {
              warn("TT: nested FDEFs not allowed");
              p = !0;
            }
            m = !0;
            u = l;
            s = d.pop();
            t.functionsDefined[s] = {
              data: c,
              i: l
            };
          }
        } else if (!m && !y) {
          s = d.at(-1);
          if (isNaN(s)) info("TT: CALL empty stack (or invalid entry).");else {
            t.functionsUsed[s] = !0;
            if (s in t.functionsStackDeltas) {
              const e = d.length + t.functionsStackDeltas[s];
              if (e < 0) {
                warn("TT: CALL invalid functions stack delta.");
                t.hintsValid = !1;
                return;
              }
              d.length = e;
            } else if (s in t.functionsDefined && !g.includes(s)) {
              f.push({
                data: c,
                i: l,
                stackTop: d.length - 1
              });
              g.push(s);
              o = t.functionsDefined[s];
              if (!o) {
                warn("TT: CALL non-existent function");
                t.hintsValid = !1;
                return;
              }
              c = o.data;
              l = o.i;
            }
          }
        }
        if (!m && !y) {
          let t = 0;
          e <= 142 ? t = i[e] : e >= 192 && e <= 223 ? t = -1 : e >= 224 && (t = -2);
          if (e >= 113 && e <= 117) {
            r = d.pop();
            isNaN(r) || (t = 2 * -r);
          }
          for (; t < 0 && d.length > 0;) {
            d.pop();
            t++;
          }
          for (; t > 0;) {
            d.push(NaN);
            t--;
          }
        }
      }
      t.tooComplexToFollowFunctions = p;
      const w = [c];
      l > c.length && w.push(new Uint8Array(l - c.length));
      if (u > h) {
        warn("TT: complementing a missing function tail");
        w.push(new Uint8Array([34, 45]));
      }
      !function foldTTTable(e, t) {
        if (t.length > 1) {
          let a,
            r,
            i = 0;
          for (a = 0, r = t.length; a < r; a++) i += t[a].length;
          i = i + 3 & -4;
          const n = new Uint8Array(i);
          let s = 0;
          for (a = 0, r = t.length; a < r; a++) {
            n.set(t[a], s);
            s += t[a].length;
          }
          e.data = n;
          e.length = i;
        }
      }(e, w);
    }
    let n, s, o, c;
    if (isTrueTypeCollectionFile(t = new Stream(new Uint8Array(t.getBytes())))) {
      const e = function readTrueTypeCollectionData(e, t) {
        const {
            numFonts: a,
            offsetTable: r
          } = function readTrueTypeCollectionHeader(e) {
            const t = e.getString(4);
            assert("ttcf" === t, "Must be a TrueType Collection font.");
            const a = e.getUint16(),
              r = e.getUint16(),
              i = e.getInt32() >>> 0,
              n = [];
            for (let t = 0; t < i; t++) n.push(e.getInt32() >>> 0);
            const s = {
              ttcTag: t,
              majorVersion: a,
              minorVersion: r,
              numFonts: i,
              offsetTable: n
            };
            switch (a) {
              case 1:
                return s;
              case 2:
                s.dsigTag = e.getInt32() >>> 0;
                s.dsigLength = e.getInt32() >>> 0;
                s.dsigOffset = e.getInt32() >>> 0;
                return s;
            }
            throw new FormatError(`Invalid TrueType Collection majorVersion: ${a}.`);
          }(e),
          i = t.split("+");
        let n;
        for (let s = 0; s < a; s++) {
          e.pos = (e.start || 0) + r[s];
          const a = readOpenTypeHeader(e),
            o = readTables(e, a.numTables);
          if (!o.name) throw new FormatError('TrueType Collection font must contain a "name" table.');
          const [c] = readNameTable(o.name);
          for (let e = 0, r = c.length; e < r; e++) for (let r = 0, s = c[e].length; r < s; r++) {
            const s = c[e][r]?.replaceAll(/\s/g, "");
            if (s) {
              if (s === t) return {
                header: a,
                tables: o
              };
              if (!(i.length < 2)) for (const e of i) s === e && (n = {
                name: e,
                header: a,
                tables: o
              });
            }
          }
        }
        if (n) {
          warn(`TrueType Collection does not contain "${t}" font, falling back to "${n.name}" font instead.`);
          return {
            header: n.header,
            tables: n.tables
          };
        }
        throw new FormatError(`TrueType Collection does not contain "${t}" font.`);
      }(t, this.name);
      n = e.header;
      s = e.tables;
    } else {
      n = readOpenTypeHeader(t);
      s = readTables(t, n.numTables);
    }
    const l = !s["CFF "];
    if (l) {
      if (!s.loca) throw new FormatError('Required "loca" table is not found');
      if (!s.glyf) {
        warn('Required "glyf" table is not found -- trying to recover.');
        s.glyf = {
          tag: "glyf",
          data: new Uint8Array(0)
        };
      }
      this.isOpenType = !1;
    } else {
      const t = a.composite && (a.cidToGidMap?.length > 0 || !(a.cMap instanceof IdentityCMap));
      if ("OTTO" === n.version && !t || !s.head || !s.hhea || !s.maxp || !s.post) {
        c = new Stream(s["CFF "].data);
        o = new CFFFont(c, a);
        return this.convert(e, o, a);
      }
      delete s.glyf;
      delete s.loca;
      delete s.fpgm;
      delete s.prep;
      delete s["cvt "];
      this.isOpenType = !0;
    }
    if (!s.maxp) throw new FormatError('Required "maxp" table is not found');
    t.pos = (t.start || 0) + s.maxp.offset;
    let h = t.getInt32();
    const u = t.getUint16();
    if (65536 !== h && 20480 !== h) {
      if (6 === s.maxp.length) h = 20480;else {
        if (!(s.maxp.length >= 32)) throw new FormatError('"maxp" table has a wrong version number');
        h = 65536;
      }
      !function writeUint32(e, t, a) {
        e[t + 3] = 255 & a;
        e[t + 2] = a >>> 8;
        e[t + 1] = a >>> 16;
        e[t] = a >>> 24;
      }(s.maxp.data, 0, h);
    }
    if (a.scaleFactors?.length === u && l) {
      const {
          scaleFactors: e
        } = a,
        t = int16(s.head.data[50], s.head.data[51]),
        r = new GlyfTable({
          glyfTable: s.glyf.data,
          isGlyphLocationsLong: t,
          locaTable: s.loca.data,
          numGlyphs: u
        });
      r.scale(e);
      const {
        glyf: i,
        loca: n,
        isLocationLong: o
      } = r.write();
      s.glyf.data = i;
      s.loca.data = n;
      if (o !== !!t) {
        s.head.data[50] = 0;
        s.head.data[51] = o ? 1 : 0;
      }
      const c = s.hmtx.data;
      for (let t = 0; t < u; t++) {
        const a = 4 * t,
          r = Math.round(e[t] * int16(c[a], c[a + 1]));
        c[a] = r >> 8 & 255;
        c[a + 1] = 255 & r;
        writeSignedInt16(c, a + 2, Math.round(e[t] * signedInt16(c[a + 2], c[a + 3])));
      }
    }
    let d = u + 1,
      f = !0;
    if (d > 65535) {
      f = !1;
      d = u;
      warn("Not enough space in glyfs to duplicate first glyph.");
    }
    let g = 0,
      p = 0;
    if (h >= 65536 && s.maxp.length >= 32) {
      t.pos += 8;
      if (t.getUint16() > 2) {
        s.maxp.data[14] = 0;
        s.maxp.data[15] = 2;
      }
      t.pos += 4;
      g = t.getUint16();
      t.pos += 4;
      p = t.getUint16();
    }
    s.maxp.data[4] = d >> 8;
    s.maxp.data[5] = 255 & d;
    const m = function sanitizeTTPrograms(e, t, a, r) {
      const i = {
        functionsDefined: [],
        functionsUsed: [],
        functionsStackDeltas: [],
        tooComplexToFollowFunctions: !1,
        hintsValid: !0
      };
      e && sanitizeTTProgram(e, i);
      t && sanitizeTTProgram(t, i);
      e && function checkInvalidFunctions(e, t) {
        if (!e.tooComplexToFollowFunctions) if (e.functionsDefined.length > t) {
          warn("TT: more functions defined than expected");
          e.hintsValid = !1;
        } else for (let a = 0, r = e.functionsUsed.length; a < r; a++) {
          if (a > t) {
            warn("TT: invalid function id: " + a);
            e.hintsValid = !1;
            return;
          }
          if (e.functionsUsed[a] && !e.functionsDefined[a]) {
            warn("TT: undefined function: " + a);
            e.hintsValid = !1;
            return;
          }
        }
      }(i, r);
      if (a && 1 & a.length) {
        const e = new Uint8Array(a.length + 1);
        e.set(a.data);
        a.data = e;
      }
      return i.hintsValid;
    }(s.fpgm, s.prep, s["cvt "], g);
    if (!m) {
      delete s.fpgm;
      delete s.prep;
      delete s["cvt "];
    }
    !function sanitizeMetrics(e, t, a, r, i, n) {
      if (!t) {
        a && (a.data = null);
        return;
      }
      e.pos = (e.start || 0) + t.offset;
      e.pos += 4;
      e.pos += 2;
      e.pos += 2;
      e.pos += 2;
      e.pos += 2;
      e.pos += 2;
      e.pos += 2;
      e.pos += 2;
      e.pos += 2;
      e.pos += 2;
      const s = e.getUint16();
      e.pos += 8;
      e.pos += 2;
      let o = e.getUint16();
      if (0 !== s) {
        if (!(2 & int16(r.data[44], r.data[45]))) {
          t.data[22] = 0;
          t.data[23] = 0;
        }
      }
      if (o > i) {
        info(`The numOfMetrics (${o}) should not be greater than the numGlyphs (${i}).`);
        o = i;
        t.data[34] = (65280 & o) >> 8;
        t.data[35] = 255 & o;
      }
      const c = i - o - (a.length - 4 * o >> 1);
      if (c > 0) {
        const e = new Uint8Array(a.length + 2 * c);
        e.set(a.data);
        if (n) {
          e[a.length] = a.data[2];
          e[a.length + 1] = a.data[3];
        }
        a.data = e;
      }
    }(t, s.hhea, s.hmtx, s.head, d, f);
    if (!s.head) throw new FormatError('Required "head" table is not found');
    !function sanitizeHead(e, t, a) {
      const r = e.data,
        i = function int32(e, t, a, r) {
          return (e << 24) + (t << 16) + (a << 8) + r;
        }(r[0], r[1], r[2], r[3]);
      if (i >> 16 != 1) {
        info("Attempting to fix invalid version in head table: " + i);
        r[0] = 0;
        r[1] = 1;
        r[2] = 0;
        r[3] = 0;
      }
      const n = int16(r[50], r[51]);
      if (n < 0 || n > 1) {
        info("Attempting to fix invalid indexToLocFormat in head table: " + n);
        const e = t + 1;
        if (a === e << 1) {
          r[50] = 0;
          r[51] = 0;
        } else {
          if (a !== e << 2) throw new FormatError("Could not fix indexToLocFormat: " + n);
          r[50] = 0;
          r[51] = 1;
        }
      }
    }(s.head, u, l ? s.loca.length : 0);
    let b = Object.create(null);
    if (l) {
      const e = int16(s.head.data[50], s.head.data[51]),
        t = function sanitizeGlyphLocations(e, t, a, r, i, n, s) {
          let o, c, l;
          if (r) {
            o = 4;
            c = function fontItemDecodeLong(e, t) {
              return e[t] << 24 | e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3];
            };
            l = function fontItemEncodeLong(e, t, a) {
              e[t] = a >>> 24 & 255;
              e[t + 1] = a >> 16 & 255;
              e[t + 2] = a >> 8 & 255;
              e[t + 3] = 255 & a;
            };
          } else {
            o = 2;
            c = function fontItemDecode(e, t) {
              return e[t] << 9 | e[t + 1] << 1;
            };
            l = function fontItemEncode(e, t, a) {
              e[t] = a >> 9 & 255;
              e[t + 1] = a >> 1 & 255;
            };
          }
          const h = n ? a + 1 : a,
            u = o * (1 + h),
            d = new Uint8Array(u);
          d.set(e.data.subarray(0, u));
          e.data = d;
          const f = t.data,
            g = f.length,
            p = new Uint8Array(g);
          let m, b;
          const y = [];
          for (m = 0, b = 0; m < a + 1; m++, b += o) {
            let e = c(d, b);
            e > g && (e = g);
            y.push({
              index: m,
              offset: e,
              endOffset: 0
            });
          }
          y.sort((e, t) => e.offset - t.offset);
          for (m = 0; m < a; m++) y[m].endOffset = y[m + 1].offset;
          y.sort((e, t) => e.index - t.index);
          for (m = 0; m < a; m++) {
            const {
              offset: e,
              endOffset: t
            } = y[m];
            if (0 !== e || 0 !== t) break;
            const a = y[m + 1].offset;
            if (0 !== a) {
              y[m].endOffset = a;
              break;
            }
          }
          const w = y.at(-2);
          0 !== w.offset && 0 === w.endOffset && (w.endOffset = g);
          const x = Object.create(null);
          let S = 0;
          l(d, 0, S);
          for (m = 0, b = o; m < a; m++, b += o) {
            const e = sanitizeGlyph(f, y[m].offset, y[m].endOffset, p, S, i),
              t = e.length;
            0 === t && (x[m] = !0);
            e.sizeOfInstructions > s && (s = e.sizeOfInstructions);
            S += t;
            l(d, b, S);
          }
          if (0 === S) {
            const e = new Uint8Array([0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 49, 0]);
            for (m = 0, b = o; m < h; m++, b += o) l(d, b, e.length);
            t.data = e;
          } else if (n) {
            const a = c(d, o);
            if (p.length > a + S) t.data = p.subarray(0, a + S);else {
              t.data = new Uint8Array(a + S);
              t.data.set(p.subarray(0, S));
            }
            t.data.set(p.subarray(0, a), S);
            l(e.data, d.length - o, S + a);
          } else t.data = p.subarray(0, S);
          return {
            missingGlyphs: x,
            maxSizeOfInstructions: s
          };
        }(s.loca, s.glyf, u, e, m, f, p);
      b = t.missingGlyphs;
      if (h >= 65536 && s.maxp.length >= 32) {
        s.maxp.data[26] = t.maxSizeOfInstructions >> 8;
        s.maxp.data[27] = 255 & t.maxSizeOfInstructions;
      }
    }
    if (!s.hhea) throw new FormatError('Required "hhea" table is not found');
    if (0 === s.hhea.data[10] && 0 === s.hhea.data[11]) {
      s.hhea.data[10] = 255;
      s.hhea.data[11] = 255;
    }
    const y = {
      unitsPerEm: int16(s.head.data[18], s.head.data[19]),
      yMax: signedInt16(s.head.data[42], s.head.data[43]),
      yMin: signedInt16(s.head.data[38], s.head.data[39]),
      ascent: signedInt16(s.hhea.data[4], s.hhea.data[5]),
      descent: signedInt16(s.hhea.data[6], s.hhea.data[7]),
      lineGap: signedInt16(s.hhea.data[8], s.hhea.data[9])
    };
    this.ascent = y.ascent / y.unitsPerEm;
    this.descent = y.descent / y.unitsPerEm;
    this.lineGap = y.lineGap / y.unitsPerEm;
    if (this.cssFontInfo?.lineHeight) {
      this.lineHeight = this.cssFontInfo.metrics.lineHeight;
      this.lineGap = this.cssFontInfo.metrics.lineGap;
    } else this.lineHeight = this.ascent - this.descent + this.lineGap;
    s.post && function readPostScriptTable(e, a, r) {
      const i = (t.start || 0) + e.offset;
      t.pos = i;
      const n = i + e.length,
        s = t.getInt32();
      t.skip(28);
      let o,
        c,
        l = !0;
      switch (s) {
        case 65536:
          o = xr;
          break;
        case 131072:
          const e = t.getUint16();
          if (e !== r) {
            l = !1;
            break;
          }
          const i = [];
          for (c = 0; c < e; ++c) {
            const e = t.getUint16();
            if (e >= 32768) {
              l = !1;
              break;
            }
            i.push(e);
          }
          if (!l) break;
          const h = [],
            u = [];
          for (; t.pos < n;) {
            const e = t.getByte();
            u.length = e;
            for (c = 0; c < e; ++c) u[c] = String.fromCharCode(t.getByte());
            h.push(u.join(""));
          }
          o = [];
          for (c = 0; c < e; ++c) {
            const e = i[c];
            e < 258 ? o.push(xr[e]) : o.push(h[e - 258]);
          }
          break;
        case 196608:
          break;
        default:
          warn("Unknown/unsupported post table version " + s);
          l = !1;
          a.defaultEncoding && (o = a.defaultEncoding);
      }
      a.glyphNames = o;
      return l;
    }(s.post, a, u);
    s.post = {
      tag: "post",
      data: createPostTable(a)
    };
    const w = Object.create(null);
    function hasGlyph(e) {
      return !b[e];
    }
    if (a.composite) {
      const e = a.cidToGidMap || [],
        t = 0 === e.length;
      a.cMap.forEach(function (a, r) {
        "string" == typeof r && (r = convertCidString(a, r, !0));
        if (r > 65535) throw new FormatError("Max size of CID is 65,535");
        let i = -1;
        t ? i = r : void 0 !== e[r] && (i = e[r]);
        i >= 0 && i < u && hasGlyph(i) && (w[a] = i);
      });
    } else {
      const e = function readCmapTable(e, t, a, r) {
          if (!e) {
            warn("No cmap table available.");
            return {
              platformId: -1,
              encodingId: -1,
              mappings: [],
              hasShortCmap: !1
            };
          }
          let i,
            n = (t.start || 0) + e.offset;
          t.pos = n;
          t.skip(2);
          const s = t.getUint16();
          let o,
            c = !1;
          for (let e = 0; e < s; e++) {
            const i = t.getUint16(),
              n = t.getUint16(),
              l = t.getInt32() >>> 0;
            let h = !1;
            if (o?.platformId !== i || o?.encodingId !== n) {
              if (0 !== i || 0 !== n && 1 !== n && 3 !== n) {
                if (1 === i && 0 === n) h = !0;else if (3 !== i || 1 !== n || !r && o) {
                  if (a && 3 === i && 0 === n) {
                    h = !0;
                    let a = !0;
                    if (e < s - 1) {
                      const e = t.peekBytes(2);
                      int16(e[0], e[1]) < i && (a = !1);
                    }
                    a && (c = !0);
                  }
                } else {
                  h = !0;
                  a || (c = !0);
                }
              } else h = !0;
              h && (o = {
                platformId: i,
                encodingId: n,
                offset: l
              });
              if (c) break;
            }
          }
          o && (t.pos = n + o.offset);
          if (!o || -1 === t.peekByte()) {
            warn("Could not find a preferred cmap table.");
            return {
              platformId: -1,
              encodingId: -1,
              mappings: [],
              hasShortCmap: !1
            };
          }
          const l = t.getUint16();
          let h = !1;
          const u = [];
          let d, f;
          if (0 === l) {
            t.skip(4);
            for (d = 0; d < 256; d++) {
              const e = t.getByte();
              e && u.push({
                charCode: d,
                glyphId: e
              });
            }
            h = !0;
          } else if (2 === l) {
            t.skip(4);
            const e = [];
            let a = 0;
            for (let r = 0; r < 256; r++) {
              const r = t.getUint16() >> 3;
              e.push(r);
              a = Math.max(r, a);
            }
            const r = [];
            for (let e = 0; e <= a; e++) r.push({
              firstCode: t.getUint16(),
              entryCount: t.getUint16(),
              idDelta: signedInt16(t.getByte(), t.getByte()),
              idRangePos: t.pos + t.getUint16()
            });
            for (let a = 0; a < 256; a++) if (0 === e[a]) {
              t.pos = r[0].idRangePos + 2 * a;
              f = t.getUint16();
              u.push({
                charCode: a,
                glyphId: f
              });
            } else {
              const i = r[e[a]];
              for (d = 0; d < i.entryCount; d++) {
                const e = (a << 8) + d + i.firstCode;
                t.pos = i.idRangePos + 2 * d;
                f = t.getUint16();
                0 !== f && (f = (f + i.idDelta) % 65536);
                u.push({
                  charCode: e,
                  glyphId: f
                });
              }
            }
          } else if (4 === l) {
            t.skip(4);
            const e = t.getUint16() >> 1;
            t.skip(6);
            const a = [];
            let r;
            for (r = 0; r < e; r++) a.push({
              end: t.getUint16()
            });
            t.skip(2);
            for (r = 0; r < e; r++) a[r].start = t.getUint16();
            for (r = 0; r < e; r++) a[r].delta = t.getUint16();
            let s,
              o = 0;
            for (r = 0; r < e; r++) {
              i = a[r];
              const n = t.getUint16();
              if (n) {
                s = (n >> 1) - (e - r);
                i.offsetIndex = s;
                o = Math.max(o, s + i.end - i.start + 1);
              } else i.offsetIndex = -1;
            }
            const c = [];
            for (d = 0; d < o; d++) c.push(t.getUint16());
            for (r = 0; r < e; r++) {
              i = a[r];
              n = i.start;
              const e = i.end,
                t = i.delta;
              s = i.offsetIndex;
              for (d = n; d <= e; d++) if (65535 !== d) {
                f = s < 0 ? d : c[s + d - n];
                f = f + t & 65535;
                u.push({
                  charCode: d,
                  glyphId: f
                });
              }
            }
          } else if (6 === l) {
            t.skip(4);
            const e = t.getUint16(),
              a = t.getUint16();
            for (d = 0; d < a; d++) {
              f = t.getUint16();
              const a = e + d;
              u.push({
                charCode: a,
                glyphId: f
              });
            }
          } else {
            if (12 !== l) {
              warn("cmap table has unsupported format: " + l);
              return {
                platformId: -1,
                encodingId: -1,
                mappings: [],
                hasShortCmap: !1
              };
            }
            {
              t.skip(10);
              const e = t.getInt32() >>> 0;
              for (d = 0; d < e; d++) {
                const e = t.getInt32() >>> 0,
                  a = t.getInt32() >>> 0;
                let r = t.getInt32() >>> 0;
                for (let t = e; t <= a; t++) u.push({
                  charCode: t,
                  glyphId: r++
                });
              }
            }
          }
          u.sort((e, t) => e.charCode - t.charCode);
          const g = [],
            p = new Set();
          for (const e of u) {
            const {
              charCode: t
            } = e;
            if (!p.has(t)) {
              p.add(t);
              g.push(e);
            }
          }
          return {
            platformId: o.platformId,
            encodingId: o.encodingId,
            mappings: g,
            hasShortCmap: h
          };
        }(s.cmap, t, this.isSymbolicFont, a.hasEncoding),
        r = e.platformId,
        i = e.encodingId,
        n = e.mappings;
      let o = [],
        c = !1;
      !a.hasEncoding || "MacRomanEncoding" !== a.baseEncodingName && "WinAnsiEncoding" !== a.baseEncodingName || (o = getEncoding(a.baseEncodingName));
      if (a.hasEncoding && !this.isSymbolicFont && (3 === r && 1 === i || 1 === r && 0 === i)) {
        const e = lr();
        for (let t = 0; t < 256; t++) {
          let s;
          s = void 0 !== this.differences[t] ? this.differences[t] : o.length && "" !== o[t] ? o[t] : nr[t];
          if (!s) continue;
          const c = recoverGlyphName(s, e);
          let l;
          3 === r && 1 === i ? l = e[c] : 1 === r && 0 === i && (l = ir.indexOf(c));
          if (void 0 === l) {
            if (!a.glyphNames && a.hasIncludedToUnicodeMap && !(this.toUnicode instanceof IdentityToUnicodeMap)) {
              const e = this.toUnicode.get(t);
              e && (l = e.codePointAt(0));
            }
            if (void 0 === l) continue;
          }
          for (const e of n) if (e.charCode === l) {
            w[t] = e.glyphId;
            break;
          }
        }
      } else if (0 === r) {
        for (const e of n) w[e.charCode] = e.glyphId;
        c = !0;
      } else if (3 === r && 0 === i) for (const e of n) {
        let t = e.charCode;
        t >= 61440 && t <= 61695 && (t &= 255);
        w[t] = e.glyphId;
      } else for (const e of n) w[e.charCode] = e.glyphId;
      if (a.glyphNames && (o.length || this.differences.length)) for (let e = 0; e < 256; ++e) {
        if (!c && void 0 !== w[e]) continue;
        const t = this.differences[e] || o[e];
        if (!t) continue;
        const r = a.glyphNames.indexOf(t);
        r > 0 && hasGlyph(r) && (w[e] = r);
      }
    }
    0 === w.length && (w[0] = 0);
    let x = d - 1;
    f || (x = 0);
    if (!a.cssFontInfo) {
      const e = adjustMapping(w, hasGlyph, x, this.toUnicode);
      this.toFontChar = e.toFontChar;
      s.cmap = {
        tag: "cmap",
        data: createCmapTable(e.charCodeToGlyphId, e.toUnicodeExtraMap, d)
      };
      s["OS/2"] && function validateOS2Table(e, t) {
        t.pos = (t.start || 0) + e.offset;
        const a = t.getUint16();
        t.skip(60);
        const r = t.getUint16();
        if (a < 4 && 768 & r) return !1;
        if (t.getUint16() > t.getUint16()) return !1;
        t.skip(6);
        if (0 === t.getUint16()) return !1;
        e.data[8] = e.data[9] = 0;
        return !0;
      }(s["OS/2"], t) || (s["OS/2"] = {
        tag: "OS/2",
        data: createOS2Table(a, e.charCodeToGlyphId, y)
      });
    }
    if (!l) try {
      c = new Stream(s["CFF "].data);
      o = new CFFParser(c, a, pr).parse();
      o.duplicateFirstGlyph();
      const e = new CFFCompiler(o);
      s["CFF "].data = e.compile();
    } catch {
      warn("Failed to compile font " + a.loadedName);
    }
    if (s.name) {
      const [t, r] = readNameTable(s.name);
      s.name.data = createNameTable(e, t);
      this.psName = t[0][6] || null;
      a.composite || function adjustTrueTypeToUnicode(e, t, a) {
        if (e.isInternalFont) return;
        if (e.hasIncludedToUnicodeMap) return;
        if (e.hasEncoding) return;
        if (e.toUnicode instanceof IdentityToUnicodeMap) return;
        if (!t) return;
        if (0 === a.length) return;
        if (e.defaultEncoding === sr) return;
        for (const e of a) if (!isWinNameRecord(e)) return;
        const r = sr,
          i = [],
          n = lr();
        for (const e in r) {
          const t = r[e];
          if ("" === t) continue;
          const a = n[t];
          void 0 !== a && (i[e] = String.fromCharCode(a));
        }
        i.length > 0 && e.toUnicode.amend(i);
      }(a, this.isSymbolicFont, r);
    } else s.name = {
      tag: "name",
      data: createNameTable(this.name)
    };
    const S = new OpenTypeFileBuilder(n.version);
    for (const e in s) S.addTable(e, s[e].data);
    return S.toArray();
  }
  convert(e, a, r) {
    r.fixedPitch = !1;
    r.builtInEncoding && function adjustType1ToUnicode(e, t) {
      if (e.isInternalFont) return;
      if (e.hasIncludedToUnicodeMap) return;
      if (t === e.defaultEncoding) return;
      if (e.toUnicode instanceof IdentityToUnicodeMap) return;
      const a = [],
        r = lr();
      for (const i in t) {
        if (e.hasEncoding && (e.baseEncodingName || void 0 !== e.differences[i])) continue;
        const n = getUnicodeForGlyph(t[i], r);
        -1 !== n && (a[i] = String.fromCharCode(n));
      }
      a.length > 0 && e.toUnicode.amend(a);
    }(r, r.builtInEncoding);
    let i = 1;
    a instanceof CFFFont && (i = a.numGlyphs - 1);
    const n = a.getGlyphMapping(r);
    let s = null,
      o = n,
      c = null;
    if (!r.cssFontInfo) {
      s = adjustMapping(n, a.hasGlyphId.bind(a), i, this.toUnicode);
      this.toFontChar = s.toFontChar;
      o = s.charCodeToGlyphId;
      c = s.toUnicodeExtraMap;
    }
    const l = a.numGlyphs;
    function getCharCodes(e, t) {
      let a = null;
      for (const r in e) t === e[r] && (a ||= []).push(0 | r);
      return a;
    }
    function createCharCode(e, t) {
      for (const a in e) if (t === e[a]) return 0 | a;
      s.charCodeToGlyphId[s.nextAvailableFontCharCode] = t;
      return s.nextAvailableFontCharCode++;
    }
    const h = a.seacs;
    if (s && h?.length) {
      const e = r.fontMatrix || t,
        i = a.getCharset(),
        o = Object.create(null);
      for (let t in h) {
        t |= 0;
        const a = h[t],
          r = nr[a[2]],
          c = nr[a[3]],
          l = i.indexOf(r),
          u = i.indexOf(c);
        if (l < 0 || u < 0) continue;
        const d = {
            x: a[0] * e[0] + a[1] * e[2] + e[4],
            y: a[0] * e[1] + a[1] * e[3] + e[5]
          },
          f = getCharCodes(n, t);
        if (f) for (const e of f) {
          const t = s.charCodeToGlyphId,
            a = createCharCode(t, l),
            r = createCharCode(t, u);
          o[e] = {
            baseFontCharCode: a,
            accentFontCharCode: r,
            accentOffset: d
          };
        }
      }
      r.seacMap = o;
    }
    const u = r.fontMatrix ? 1 / Math.max(...r.fontMatrix.slice(0, 4).map(Math.abs)) : 1e3,
      d = new OpenTypeFileBuilder("OTTO");
    d.addTable("CFF ", a.data);
    d.addTable("OS/2", createOS2Table(r, o));
    d.addTable("cmap", createCmapTable(o, c, l));
    d.addTable("head", "\0\0\0\0\0\0\0\0\0\0_<õ\0\0" + safeString16(u) + "\0\0\0\0\v~'\0\0\0\0\v~'\0\0" + safeString16(r.descent) + "ÿ" + safeString16(r.ascent) + string16(r.italicAngle ? 2 : 0) + "\0\0\0\0\0\0\0");
    d.addTable("hhea", "\0\0\0" + safeString16(r.ascent) + safeString16(r.descent) + "\0\0ÿÿ\0\0\0\0\0\0" + safeString16(r.capHeight) + safeString16(Math.tan(r.italicAngle) * r.xHeight) + "\0\0\0\0\0\0\0\0\0\0\0\0" + string16(l));
    d.addTable("hmtx", function fontFieldsHmtx() {
      const e = a.charstrings,
        t = a.cff ? a.cff.widths : null;
      let r = "\0\0\0\0";
      for (let a = 1, i = l; a < i; a++) {
        let i = 0;
        if (e) {
          const t = e[a - 1];
          i = "width" in t ? t.width : 0;
        } else t && (i = Math.ceil(t[a] || 0));
        r += string16(i) + string16(0);
      }
      return r;
    }());
    d.addTable("maxp", "\0\0P\0" + string16(l));
    d.addTable("name", createNameTable(e));
    d.addTable("post", createPostTable(r));
    return d.toArray();
  }
  get _spaceWidth() {
    const e = ["space", "minus", "one", "i", "I"];
    let t;
    for (const a of e) {
      if (a in this.widths) {
        t = this.widths[a];
        break;
      }
      const e = lr()[a];
      let r = 0;
      if (this.composite && this.cMap.contains(e)) {
        r = this.cMap.lookup(e);
        "string" == typeof r && (r = convertCidString(e, r));
      }
      !r && this.toUnicode && (r = this.toUnicode.charCodeOf(e));
      r <= 0 && (r = e);
      t = this.widths[r];
      if (t) break;
    }
    return shadow(this, "_spaceWidth", t || this.defaultWidth);
  }
  _charToGlyph(e, t = !1) {
    let a,
      r,
      i,
      n = this._glyphCache[e];
    if (n?.isSpace === t) return n;
    let s = e;
    if (this.cMap?.contains(e)) {
      s = this.cMap.lookup(e);
      "string" == typeof s && (s = convertCidString(e, s));
    }
    r = this.widths[s];
    "number" != typeof r && (r = this.defaultWidth);
    const o = this.vmetrics?.[s];
    let c = this.toUnicode.get(e) || e;
    "number" == typeof c && (c = String.fromCharCode(c));
    let l = void 0 !== this.toFontChar[e];
    a = this.toFontChar[e] || e;
    if (this.missingFile) {
      const t = this.differences[e] || this.defaultEncoding[e];
      if ((".notdef" === t || "" === t) && "Type1" === this.type) {
        a = 32;
        if ("" === t) {
          r ||= this._spaceWidth;
          c = String.fromCharCode(a);
        }
      }
      a = function mapSpecialUnicodeValues(e) {
        return e >= 65520 && e <= 65535 ? 0 : e >= 62976 && e <= 63743 ? ur()[e] || e : 173 === e ? 45 : e;
      }(a);
    }
    this.isType3Font && (i = a);
    let h = null;
    if (this.seacMap?.[e]) {
      l = !0;
      const t = this.seacMap[e];
      a = t.baseFontCharCode;
      h = {
        fontChar: String.fromCodePoint(t.accentFontCharCode),
        offset: t.accentOffset
      };
    }
    let u = "";
    "number" == typeof a && (a <= 1114111 ? u = String.fromCodePoint(a) : warn(`charToGlyph - invalid fontCharCode: ${a}`));
    if (this.missingFile && this.vertical && 1 === u.length) {
      const e = Sr()[u.charCodeAt(0)];
      e && (u = c = String.fromCharCode(e));
    }
    n = new fonts_Glyph(e, u, c, h, r, o, i, t, l);
    return this._glyphCache[e] = n;
  }
  charsToGlyphs(e) {
    let t = this._charsCache[e];
    if (t) return t;
    t = [];
    if (this.cMap) {
      const a = Object.create(null),
        r = e.length;
      let i = 0;
      for (; i < r;) {
        this.cMap.readCharCode(e, i, a);
        const {
          charcode: r,
          length: n
        } = a;
        i += n;
        const s = this._charToGlyph(r, 1 === n && 32 === e.charCodeAt(i - 1));
        t.push(s);
      }
    } else for (let a = 0, r = e.length; a < r; ++a) {
      const r = e.charCodeAt(a),
        i = this._charToGlyph(r, 32 === r);
      t.push(i);
    }
    return this._charsCache[e] = t;
  }
  getCharPositions(e) {
    const t = [];
    if (this.cMap) {
      const a = Object.create(null);
      let r = 0;
      for (; r < e.length;) {
        this.cMap.readCharCode(e, r, a);
        const i = a.length;
        t.push([r, r + i]);
        r += i;
      }
    } else for (let a = 0, r = e.length; a < r; ++a) t.push([a, a + 1]);
    return t;
  }
  get glyphCacheValues() {
    return Object.values(this._glyphCache);
  }
  encodeString(e) {
    const t = [],
      a = [],
      hasCurrentBufErrors = () => t.length % 2 == 1,
      r = this.toUnicode instanceof IdentityToUnicodeMap ? e => this.toUnicode.charCodeOf(e) : e => this.toUnicode.charCodeOf(String.fromCodePoint(e));
    for (let i = 0, n = e.length; i < n; i++) {
      const n = e.codePointAt(i);
      n > 55295 && (n < 57344 || n > 65533) && i++;
      if (this.toUnicode) {
        const e = r(n);
        if (-1 !== e) {
          if (hasCurrentBufErrors()) {
            t.push(a.join(""));
            a.length = 0;
          }
          for (let t = (this.cMap ? this.cMap.getCharCodeLength(e) : 1) - 1; t >= 0; t--) a.push(String.fromCharCode(e >> 8 * t & 255));
          continue;
        }
      }
      if (!hasCurrentBufErrors()) {
        t.push(a.join(""));
        a.length = 0;
      }
      a.push(String.fromCodePoint(n));
    }
    t.push(a.join(""));
    return t;
  }
}