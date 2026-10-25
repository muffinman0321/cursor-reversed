async extractDataStructures(e, t) {
    const a = this.xref;
    let r;
    const i = this.readToUnicode(t.toUnicode);
    if (t.composite) {
      const a = e.get("CIDSystemInfo");
      a instanceof Dict && (t.cidSystemInfo = {
        registry: stringToPDFString(a.get("Registry")),
        ordering: stringToPDFString(a.get("Ordering")),
        supplement: a.get("Supplement")
      });
      try {
        const t = e.get("CIDToGIDMap");
        t instanceof BaseStream && (r = t.getBytes());
      } catch (e) {
        if (!this.options.ignoreErrors) throw e;
        warn(`extractDataStructures - ignoring CIDToGIDMap data: "${e}".`);
      }
    }
    const n = [];
    let s,
      o = null;
    if (e.has("Encoding")) {
      s = e.get("Encoding");
      if (s instanceof Dict) {
        o = s.get("BaseEncoding");
        o = o instanceof Name ? o.name : null;
        if (s.has("Differences")) {
          const e = s.get("Differences");
          let t = 0;
          for (const r of e) {
            const e = a.fetchIfRef(r);
            if ("number" == typeof e) t = e;else {
              if (!(e instanceof Name)) throw new FormatError(`Invalid entry in 'Differences' array: ${e}`);
              n[t++] = e.name;
            }
          }
        }
      } else if (s instanceof Name) o = s.name;else {
        const e = "Encoding is not a Name nor a Dict";
        if (!this.options.ignoreErrors) throw new FormatError(e);
        warn(e);
      }
      "MacRomanEncoding" !== o && "MacExpertEncoding" !== o && "WinAnsiEncoding" !== o && (o = null);
    }
    const c = !t.file || t.isInternalFont,
      l = Lr()[t.name];
    o && c && l && (o = null);
    if (o) t.defaultEncoding = getEncoding(o);else {
      let e = !!(t.flags & yr);
      const a = !!(t.flags & wr);
      if ("TrueType" === t.type && e && a && 0 !== n.length) {
        t.flags &= ~yr;
        e = !1;
      }
      s = nr;
      "TrueType" !== t.type || a || (s = sr);
      if (e || l) {
        s = ir;
        c && (/Symbol/i.test(t.name) ? s = or : /Dingbats/i.test(t.name) ? s = cr : /Wingdings/i.test(t.name) && (s = sr));
      }
      t.defaultEncoding = s;
    }
    t.differences = n;
    t.baseEncodingName = o;
    t.hasEncoding = !!o || n.length > 0;
    t.dict = e;
    t.toUnicode = await i;
    const h = await this.buildToUnicode(t);
    t.toUnicode = h;
    r && (t.cidToGidMap = this.readCidToGidMap(r, h));
    return t;
  }
  _simpleFontToUnicode(e, t = !1) {
    assert(!e.composite, "Must be a simple font.");
    const a = [],
      r = e.defaultEncoding.slice(),
      i = e.baseEncodingName,
      n = e.differences;
    for (const e in n) {
      const t = n[e];
      ".notdef" !== t && (r[e] = t);
    }
    const s = lr();
    for (const n in r) {
      let o = r[n];
      if ("" === o) continue;
      let c = s[o];
      if (void 0 !== c) {
        a[n] = String.fromCharCode(c);
        continue;
      }
      let l = 0;
      switch (o[0]) {
        case "G":
          3 === o.length && (l = parseInt(o.substring(1), 16));
          break;
        case "g":
          5 === o.length && (l = parseInt(o.substring(1), 16));
          break;
        case "C":
        case "c":
          if (o.length >= 3 && o.length <= 4) {
            const a = o.substring(1);
            if (t) {
              l = parseInt(a, 16);
              break;
            }
            l = +a;
            if (Number.isNaN(l) && Number.isInteger(parseInt(a, 16))) return this._simpleFontToUnicode(e, !0);
          }
          break;
        case "u":
          c = getUnicodeForGlyph(o, s);
          -1 !== c && (l = c);
          break;
        default:
          switch (o) {
            case "f_h":
            case "f_t":
            case "T_h":
              a[n] = o.replaceAll("_", "");
              continue;
          }
      }
      if (l > 0 && l <= 1114111 && Number.isInteger(l)) {
        if (i && l === +n) {
          const e = getEncoding(i);
          if (e && (o = e[n])) {
            a[n] = String.fromCharCode(s[o]);
            continue;
          }
        }
        a[n] = String.fromCodePoint(l);
      }
    }
    return a;
  }
  async buildToUnicode(e) {
    e.hasIncludedToUnicodeMap = e.toUnicode?.length > 0;
    if (e.hasIncludedToUnicodeMap) {
      !e.composite && e.hasEncoding && (e.fallbackToUnicode = this._simpleFontToUnicode(e));
      return e.toUnicode;
    }
    if (!e.composite) return new ToUnicodeMap(this._simpleFontToUnicode(e));
    if (e.composite && (e.cMap.builtInCMap && !(e.cMap instanceof IdentityCMap) || "Adobe" === e.cidSystemInfo?.registry && ("GB1" === e.cidSystemInfo.ordering || "CNS1" === e.cidSystemInfo.ordering || "Japan1" === e.cidSystemInfo.ordering || "Korea1" === e.cidSystemInfo.ordering))) {
      const {
          registry: t,
          ordering: a
        } = e.cidSystemInfo,
        r = Name.get(`${t}-${a}-UCS2`),
        i = await CMapFactory.create({
          encoding: r,
          fetchBuiltInCMap: this._fetchBuiltInCMapBound,
          useCMap: null
        }),
        n = [],
        s = [];
      e.cMap.forEach(function (e, t) {
        if (t > 65535) throw new FormatError("Max size of CID is 65,535");
        const a = i.lookup(t);
        if (a) {
          s.length = 0;
          for (let e = 0, t = a.length; e < t; e += 2) s.push((a.charCodeAt(e) << 8) + a.charCodeAt(e + 1));
          n[e] = String.fromCharCode(...s);
        }
      });
      return new ToUnicodeMap(n);
    }
    return new IdentityToUnicodeMap(e.firstChar, e.lastChar);
  }
  async readToUnicode(e) {
    if (!e) return null;
    if (e instanceof Name) {
      const t = await CMapFactory.create({
        encoding: e,
        fetchBuiltInCMap: this._fetchBuiltInCMapBound,
        useCMap: null
      });
      return t instanceof IdentityCMap ? new IdentityToUnicodeMap(0, 65535) : new ToUnicodeMap(t.getMap());
    }
    if (e instanceof BaseStream) try {
      const t = await CMapFactory.create({
        encoding: e,
        fetchBuiltInCMap: this._fetchBuiltInCMapBound,
        useCMap: null
      });
      if (t instanceof IdentityCMap) return new IdentityToUnicodeMap(0, 65535);
      const a = new Array(t.length);
      t.forEach(function (e, t) {
        if ("number" == typeof t) {
          a[e] = String.fromCodePoint(t);
          return;
        }
        t.length % 2 != 0 && (t = "\0" + t);
        const r = [];
        for (let e = 0; e < t.length; e += 2) {
          const a = t.charCodeAt(e) << 8 | t.charCodeAt(e + 1);
          if (55296 != (63488 & a)) {
            r.push(a);
            continue;
          }
          e += 2;
          const i = t.charCodeAt(e) << 8 | t.charCodeAt(e + 1);
          r.push(((1023 & a) << 10) + (1023 & i) + 65536);
        }
        a[e] = String.fromCodePoint(...r);
      });
      return new ToUnicodeMap(a);
    } catch (e) {
      if (e instanceof AbortException) return null;
      if (this.options.ignoreErrors) {
        warn(`readToUnicode - ignoring ToUnicode data: "${e}".`);
        return null;
      }
      throw e;
    }
    return null;
  }
  readCidToGidMap(e, t) {
    const a = [];
    for (let r = 0, i = e.length; r < i; r++) {
      const i = e[r++] << 8 | e[r],
        n = r >> 1;
      (0 !== i || t.has(n)) && (a[n] = i);
    }
    return a;
  }
  extractWidths(e, t, a) {
    const r = this.xref;
    let i = [],
      n = 0;
    const s = [];
    let o;
    if (a.composite) {
      const t = e.get("DW");
      n = "number" == typeof t ? Math.ceil(t) : 1e3;
      const c = e.get("W");
      if (Array.isArray(c)) for (let e = 0, t = c.length; e < t; e++) {
        let t = r.fetchIfRef(c[e++]);
        if (!Number.isInteger(t)) break;
        const a = r.fetchIfRef(c[e]);
        if (Array.isArray(a)) for (const e of a) {
          const a = r.fetchIfRef(e);
          "number" == typeof a && (i[t] = a);
          t++;
        } else {
          if (!Number.isInteger(a)) break;
          {
            const n = r.fetchIfRef(c[++e]);
            if ("number" != typeof n) continue;
            for (let e = t; e <= a; e++) i[e] = n;
          }
        }
      }
      if (a.vertical) {
        const t = e.getArray("DW2");
        let a = isNumberArray(t, 2) ? t : [880, -1e3];
        o = [a[1], .5 * n, a[0]];
        a = e.get("W2");
        if (Array.isArray(a)) for (let e = 0, t = a.length; e < t; e++) {
          let t = r.fetchIfRef(a[e++]);
          if (!Number.isInteger(t)) break;
          const i = r.fetchIfRef(a[e]);
          if (Array.isArray(i)) for (let e = 0, a = i.length; e < a; e++) {
            const a = [r.fetchIfRef(i[e++]), r.fetchIfRef(i[e++]), r.fetchIfRef(i[e])];
            isNumberArray(a, null) && (s[t] = a);
            t++;
          } else {
            if (!Number.isInteger(i)) break;
            {
              const n = [r.fetchIfRef(a[++e]), r.fetchIfRef(a[++e]), r.fetchIfRef(a[++e])];
              if (!isNumberArray(n, null)) continue;
              for (let e = t; e <= i; e++) s[e] = n;
            }
          }
        }
      }
    } else {
      const s = e.get("Widths");
      if (Array.isArray(s)) {
        let e = a.firstChar;
        for (const t of s) {
          const a = r.fetchIfRef(t);
          "number" == typeof a && (i[e] = a);
          e++;
        }
        const o = t.get("MissingWidth");
        n = "number" == typeof o ? o : 0;
      } else {
        const t = e.get("BaseFont");
        if (t instanceof Name) {
          const e = this.getBaseFontMetrics(t.name);
          i = this.buildCharCodeToWidth(e.widths, a);
          n = e.defaultWidth;
        }
      }
    }
    let c = !0,
      l = n;
    for (const e in i) {
      const t = i[e];
      if (t) if (l) {
        if (l !== t) {
          c = !1;
          break;
        }
      } else l = t;
    }
    c ? a.flags |= mr : a.flags &= ~mr;
    a.defaultWidth = n;
    a.widths = i;
    a.defaultVMetrics = o;
    a.vmetrics = s;
  }
  isSerifFont(e) {
    const t = e.split("-", 1)[0];
    return t in Pr() || /serif/gi.test(t);
  }
  getBaseFontMetrics(e) {
    let t = 0,
      a = Object.create(null),
      r = !1;
    let i = Rr()[e] || e;
    const n = Xr();
    i in n || (i = this.isSerifFont(e) ? "Times-Roman" : "Helvetica");
    const s = n[i];
    if ("number" == typeof s) {
      t = s;
      r = !0;
    } else a = s();
    return {
      defaultWidth: t,
      monospace: r,
      widths: a
    };
  }
  buildCharCodeToWidth(e, t) {
    const a = Object.create(null),
      r = t.differences,
      i = t.defaultEncoding;
    for (let t = 0; t < 256; t++) t in r && e[r[t]] ? a[t] = e[r[t]] : t in i && e[i[t]] && (a[t] = e[i[t]]);
    return a;
  }
  preEvaluateFont(e) {
    const t = e;
    let a = e.get("Subtype");
    if (!(a instanceof Name)) throw new FormatError("invalid font Subtype");
    let r,
      i = !1;
    if ("Type0" === a.name) {
      const t = e.get("DescendantFonts");
      if (!t) throw new FormatError("Descendant fonts are not specified");
      if (!((e = Array.isArray(t) ? this.xref.fetchIfRef(t[0]) : t) instanceof Dict)) throw new FormatError("Descendant font is not a dictionary.");
      a = e.get("Subtype");
      if (!(a instanceof Name)) throw new FormatError("invalid font Subtype");
      i = !0;
    }
    let n = e.get("FirstChar");
    Number.isInteger(n) || (n = 0);
    let s = e.get("LastChar");
    Number.isInteger(s) || (s = i ? 65535 : 255);
    const o = e.get("FontDescriptor"),
      c = e.get("ToUnicode") || t.get("ToUnicode");
    if (o) {
      r = new MurmurHash3_64();
      const a = t.getRaw("Encoding");
      if (a instanceof Name) r.update(a.name);else if (a instanceof Ref) r.update(a.toString());else if (a instanceof Dict) for (const e of a.getRawValues()) if (e instanceof Name) r.update(e.name);else if (e instanceof Ref) r.update(e.toString());else if (Array.isArray(e)) {
        const t = e.length,
          a = new Array(t);
        for (let r = 0; r < t; r++) {
          const t = e[r];
          t instanceof Name ? a[r] = t.name : ("number" == typeof t || t instanceof Ref) && (a[r] = t.toString());
        }
        r.update(a.join());
      }
      r.update(`${n}-${s}`);
      if (c instanceof BaseStream) {
        const e = c.str || c,
          t = e.buffer ? new Uint8Array(e.buffer.buffer, 0, e.bufferLength) : new Uint8Array(e.bytes.buffer, e.start, e.end - e.start);
        r.update(t);
      } else c instanceof Name && r.update(c.name);
      const o = e.get("Widths") || t.get("Widths");
      if (Array.isArray(o)) {
        const e = [];
        for (const t of o) ("number" == typeof t || t instanceof Ref) && e.push(t.toString());
        r.update(e.join());
      }
      if (i) {
        r.update("compositeFont");
        const a = e.get("W") || t.get("W");
        if (Array.isArray(a)) {
          const e = [];
          for (const t of a) if ("number" == typeof t || t instanceof Ref) e.push(t.toString());else if (Array.isArray(t)) {
            const a = [];
            for (const e of t) ("number" == typeof e || e instanceof Ref) && a.push(e.toString());
            e.push(`[${a.join()}]`);
          }
          r.update(e.join());
        }
        const i = e.getRaw("CIDToGIDMap") || t.getRaw("CIDToGIDMap");
        i instanceof Name ? r.update(i.name) : i instanceof Ref ? r.update(i.toString()) : i instanceof BaseStream && r.update(i.peekBytes());
      }
    }
    return {
      descriptor: o,
      dict: e,
      baseDict: t,
      composite: i,
      type: a.name,
      firstChar: n,
      lastChar: s,
      toUnicode: c,
      hash: r ? r.hexdigest() : ""
    };
  }
  async translateFont({
    descriptor: e,
    dict: a,
    baseDict: r,
    composite: i,
    type: n,
    firstChar: s,
    lastChar: o,
    toUnicode: c,
    cssFontInfo: l
  }) {
    const h = "Type3" === n;
    if (!e) {
      if (!h) {
        let e = a.get("BaseFont");
        if (!(e instanceof Name)) throw new FormatError("Base font is not specified");
        e = e.name.replaceAll(/[,_]/g, "-");
        const t = this.getBaseFontMetrics(e),
          i = e.split("-", 1)[0],
          l = (this.isSerifFont(i) ? br : 0) | (t.monospace ? mr : 0) | (Lr()[i] ? yr : wr),
          u = {
            type: n,
            name: e,
            loadedName: r.loadedName,
            systemFontInfo: null,
            widths: t.widths,
            defaultWidth: t.defaultWidth,
            isSimulatedFlags: !0,
            flags: l,
            firstChar: s,
            lastChar: o,
            toUnicode: c,
            xHeight: 0,
            capHeight: 0,
            italicAngle: 0,
            isType3Font: h
          },
          d = a.get("Widths"),
          f = getStandardFontName(e);
        let g = null;
        if (f) {
          g = await this.fetchStandardFontData(f);
          u.isInternalFont = !!g;
        }
        !u.isInternalFont && this.options.useSystemFonts && (u.systemFontInfo = getFontSubstitution(this.systemFontCache, this.idFactory, this.options.standardFontDataUrl, e, f, n));
        const p = await this.extractDataStructures(a, u);
        if (Array.isArray(d)) {
          const e = [];
          let t = s;
          for (const a of d) {
            const r = this.xref.fetchIfRef(a);
            "number" == typeof r && (e[t] = r);
            t++;
          }
          p.widths = e;
        } else p.widths = this.buildCharCodeToWidth(t.widths, p);
        return new Font(e, g, p, this.options);
      }
      e = Dict.empty;
    }
    let u = e.get("FontName"),
      d = a.get("BaseFont");
    "string" == typeof u && (u = Name.get(u));
    "string" == typeof d && (d = Name.get(d));
    const f = u?.name,
      g = d?.name;
    if (h) f || (u = Name.get(n));else if (f !== g) {
      info(`The FontDescriptor's FontName is "${f}" but should be the same as the Font's BaseFont "${g}".`);
      f && g && (g.startsWith(f) || !isKnownFontName(f) && isKnownFontName(g)) && (u = null);
      u ||= d;
    }
    if (!(u instanceof Name)) throw new FormatError("invalid font name");
    let p, m, b, y, w;
    try {
      p = e.get("FontFile", "FontFile2", "FontFile3");
      if (p) {
        if (!(p instanceof BaseStream)) throw new FormatError("FontFile should be a stream");
        if (p.isEmpty) throw new FormatError("FontFile is empty");
      }
    } catch (e) {
      if (!this.options.ignoreErrors) throw e;
      warn(`translateFont - fetching "${u.name}" font file: "${e}".`);
      p = null;
    }
    let x = !1,
      S = null,
      k = null;
    if (p) {
      if (p.dict) {
        const e = p.dict.get("Subtype");
        e instanceof Name && (m = e.name);
        b = p.dict.get("Length1");
        y = p.dict.get("Length2");
        w = p.dict.get("Length3");
      }
    } else if (l) {
      const e = getXfaFontName(u.name);
      if (e) {
        l.fontFamily = `${l.fontFamily}-PdfJS-XFA`;
        l.metrics = e.metrics || null;
        S = e.factors || null;
        p = await this.fetchStandardFontData(e.name);
        x = !!p;
        r = a = getXfaFontDict(u.name);
        i = !0;
      }
    } else if (!h) {
      const e = getStandardFontName(u.name);
      if (e) {
        p = await this.fetchStandardFontData(e);
        x = !!p;
      }
      !x && this.options.useSystemFonts && (k = getFontSubstitution(this.systemFontCache, this.idFactory, this.options.standardFontDataUrl, u.name, e, n));
    }
    const C = lookupMatrix(a.getArray("FontMatrix"), t),
      v = lookupNormalRect(e.getArray("FontBBox") || a.getArray("FontBBox"), h ? [0, 0, 0, 0] : void 0);
    let F = e.get("Ascent");
    "number" != typeof F && (F = void 0);
    let T = e.get("Descent");
    "number" != typeof T && (T = void 0);
    let O = e.get("XHeight");
    "number" != typeof O && (O = 0);
    let M = e.get("CapHeight");
    "number" != typeof M && (M = 0);
    let D = e.get("Flags");
    Number.isInteger(D) || (D = 0);
    let R = e.get("ItalicAngle");
    "number" != typeof R && (R = 0);
    const N = {
      type: n,
      name: u.name,
      subtype: m,
      file: p,
      length1: b,
      length2: y,
      length3: w,
      isInternalFont: x,
      loadedName: r.loadedName,
      composite: i,
      fixedPitch: !1,
      fontMatrix: C,
      firstChar: s,
      lastChar: o,
      toUnicode: c,
      bbox: v,
      ascent: F,
      descent: T,
      xHeight: O,
      capHeight: M,
      flags: D,
      italicAngle: R,
      isType3Font: h,
      cssFontInfo: l,
      scaleFactors: S,
      systemFontInfo: k
    };
    if (i) {
      const e = r.get("Encoding");
      e instanceof Name && (N.cidEncoding = e.name);
      const t = await CMapFactory.create({
        encoding: e,
        fetchBuiltInCMap: this._fetchBuiltInCMapBound,
        useCMap: null
      });
      N.cMap = t;
      N.vertical = N.cMap.vertical;
    }
    const E = await this.extractDataStructures(a, N);
    this.extractWidths(a, e, E);
    return new Font(u.name, p, E, this.options);
  }
  static buildFontPaths(e, t, a, r) {
    function buildPath(t) {
      const i = `${e.loadedName}_path_${t}`;
      try {
        if (e.renderer.hasBuiltPath(t)) return;
        a.send("commonobj", [i, "FontPath", e.renderer.getPathJs(t)]);
      } catch (e) {
        if (r.ignoreErrors) {
          warn(`buildFontPaths - ignoring ${i} glyph: "${e}".`);
          return;
        }
        throw e;
      }
    }
    for (const e of t) {
      buildPath(e.fontChar);
      const t = e.accent;
      t?.fontChar && buildPath(t.fontChar);
    }
  }
  static get fallbackFontDict() {
    const e = new Dict();
    e.set("BaseFont", Name.get("Helvetica"));
    e.set("Type", Name.get("FallbackType"));
    e.set("Subtype", Name.get("FallbackType"));
    e.set("Encoding", Name.get("WinAnsiEncoding"));
    return shadow(this, "fallbackFontDict", e);
  }