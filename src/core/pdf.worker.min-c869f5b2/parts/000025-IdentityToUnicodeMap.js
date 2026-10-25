class IdentityToUnicodeMap {
  constructor(e, t) {
    this.firstChar = e;
    this.lastChar = t;
  }
  get length() {
    return this.lastChar + 1 - this.firstChar;
  }
  forEach(e) {
    for (let t = this.firstChar, a = this.lastChar; t <= a; t++) e(t, t);
  }
  has(e) {
    return this.firstChar <= e && e <= this.lastChar;
  }
  get(e) {
    if (this.firstChar <= e && e <= this.lastChar) return String.fromCharCode(e);
  }
  charCodeOf(e) {
    return Number.isInteger(e) && e >= this.firstChar && e <= this.lastChar ? e : -1;
  }
  amend(e) {
    unreachable("Should not call amend()");
  }
}
class CFFFont {
  constructor(e, t) {
    this.properties = t;
    const a = new CFFParser(e, t, pr);
    this.cff = a.parse();
    this.cff.duplicateFirstGlyph();
    const r = new CFFCompiler(this.cff);
    this.seacs = this.cff.seacs;
    try {
      this.data = r.compile();
    } catch {
      warn("Failed to compile font " + t.loadedName);
      this.data = e;
    }
    this._createBuiltInEncoding();
  }
  get numGlyphs() {
    return this.cff.charStrings.count;
  }
  getCharset() {
    return this.cff.charset.charset;
  }
  getGlyphMapping() {
    const e = this.cff,
      t = this.properties,
      {
        cidToGidMap: a,
        cMap: r
      } = t,
      i = e.charset.charset;
    let n, s;
    if (t.composite) {
      let t, o;
      if (a?.length > 0) {
        t = Object.create(null);
        for (let e = 0, r = a.length; e < r; e++) {
          const r = a[e];
          void 0 !== r && (t[r] = e);
        }
      }
      n = Object.create(null);
      if (e.isCIDFont) for (s = 0; s < i.length; s++) {
        const e = i[s];
        o = r.charCodeOf(e);
        void 0 !== t?.[o] && (o = t[o]);
        n[o] = s;
      } else for (s = 0; s < e.charStrings.count; s++) {
        o = r.charCodeOf(s);
        n[o] = s;
      }
      return n;
    }
    let o = e.encoding ? e.encoding.encoding : null;
    t.isInternalFont && (o = t.defaultEncoding);
    n = type1FontGlyphMapping(t, o, i);
    return n;
  }
  hasGlyphId(e) {
    return this.cff.hasGlyphId(e);
  }
  _createBuiltInEncoding() {
    const {
      charset: e,
      encoding: t
    } = this.cff;
    if (!e || !t) return;
    const a = e.charset,
      r = t.encoding,
      i = [];
    for (const e in r) {
      const t = r[e];
      if (t >= 0) {
        const r = a[t];
        r && (i[e] = r);
      }
    }
    i.length > 0 && (this.properties.builtInEncoding = i);
  }
}
function getFloat214(e, t) {
  return readInt16(e, t) / 16384;
}
function getSubroutineBias(e) {
  const t = e.length;
  let a = 32768;
  t < 1240 ? a = 107 : t < 33900 && (a = 1131);
  return a;
}
function parseCmap(e, t, a) {
  const r = 1 === readUint16(e, t + 2) ? readUint32(e, t + 8) : readUint32(e, t + 16),
    i = readUint16(e, t + r);
  let n, s, o;
  if (4 === i) {
    readUint16(e, t + r + 2);
    const a = readUint16(e, t + r + 6) >> 1;
    s = t + r + 14;
    n = [];
    for (o = 0; o < a; o++, s += 2) n[o] = {
      end: readUint16(e, s)
    };
    s += 2;
    for (o = 0; o < a; o++, s += 2) n[o].start = readUint16(e, s);
    for (o = 0; o < a; o++, s += 2) n[o].idDelta = readUint16(e, s);
    for (o = 0; o < a; o++, s += 2) {
      let t = readUint16(e, s);
      if (0 !== t) {
        n[o].ids = [];
        for (let a = 0, r = n[o].end - n[o].start + 1; a < r; a++) {
          n[o].ids[a] = readUint16(e, s + t);
          t += 2;
        }
      }
    }
    return n;
  }
  if (12 === i) {
    const a = readUint32(e, t + r + 12);
    s = t + r + 16;
    n = [];
    for (o = 0; o < a; o++) {
      t = readUint32(e, s);
      n.push({
        start: t,
        end: readUint32(e, s + 4),
        idDelta: readUint32(e, s + 8) - t
      });
      s += 12;
    }
    return n;
  }
  throw new FormatError(`unsupported cmap: ${i}`);
}
function parseCff(e, t, a, r) {
  const i = new CFFParser(new Stream(e, t, a - t), {}, r).parse();
  return {
    glyphs: i.charStrings.objects,
    subrs: i.topDict.privateDict?.subrsIndex?.objects,
    gsubrs: i.globalSubrIndex?.objects,
    isCFFCIDFont: i.isCIDFont,
    fdSelect: i.fdSelect,
    fdArray: i.fdArray
  };
}
function lookupCmap(e, t) {
  const a = t.codePointAt(0);
  let r = 0,
    i = 0,
    n = e.length - 1;
  for (; i < n;) {
    const t = i + n + 1 >> 1;
    a < e[t].start ? n = t - 1 : i = t;
  }
  e[i].start <= a && a <= e[i].end && (r = e[i].idDelta + (e[i].ids ? e[i].ids[a - e[i].start] : a) & 65535);
  return {
    charCode: a,
    glyphId: r
  };
}
function compileGlyf(e, t, a) {
  function moveTo(e, a) {
    s && t.add("L", s);
    s = [e, a];
    t.add("M", [e, a]);
  }
  function lineTo(e, a) {
    t.add("L", [e, a]);
  }
  function quadraticCurveTo(e, a, r, i) {
    t.add("Q", [e, a, r, i]);
  }
  let r = 0;
  const i = readInt16(e, r);
  let n,
    s = null,
    o = 0,
    c = 0;
  r += 10;
  if (i < 0) do {
    n = readUint16(e, r);
    const i = readUint16(e, r + 2);
    r += 4;
    let s, l;
    if (1 & n) {
      if (2 & n) {
        s = readInt16(e, r);
        l = readInt16(e, r + 2);
      } else {
        s = readUint16(e, r);
        l = readUint16(e, r + 2);
      }
      r += 4;
    } else if (2 & n) {
      s = readInt8(e, r++);
      l = readInt8(e, r++);
    } else {
      s = e[r++];
      l = e[r++];
    }
    if (2 & n) {
      o = s;
      c = l;
    } else {
      o = 0;
      c = 0;
    }
    let h = 1,
      u = 1,
      d = 0,
      f = 0;
    if (8 & n) {
      h = u = getFloat214(e, r);
      r += 2;
    } else if (64 & n) {
      h = getFloat214(e, r);
      u = getFloat214(e, r + 2);
      r += 4;
    } else if (128 & n) {
      h = getFloat214(e, r);
      d = getFloat214(e, r + 2);
      f = getFloat214(e, r + 4);
      u = getFloat214(e, r + 6);
      r += 8;
    }
    const g = a.glyphs[i];
    if (g) {
      t.save();
      t.transform([h, d, f, u, o, c]);
      compileGlyf(g, t, a);
      t.restore();
    }
  } while (32 & n);else {
    const t = [];
    let a, s;
    for (a = 0; a < i; a++) {
      t.push(readUint16(e, r));
      r += 2;
    }
    r += 2 + readUint16(e, r);
    const l = t.at(-1) + 1,
      h = [];
    for (; h.length < l;) {
      n = e[r++];
      let t = 1;
      8 & n && (t += e[r++]);
      for (; t-- > 0;) h.push({
        flags: n
      });
    }
    for (a = 0; a < l; a++) {
      switch (18 & h[a].flags) {
        case 0:
          o += readInt16(e, r);
          r += 2;
          break;
        case 2:
          o -= e[r++];
          break;
        case 18:
          o += e[r++];
      }
      h[a].x = o;
    }
    for (a = 0; a < l; a++) {
      switch (36 & h[a].flags) {
        case 0:
          c += readInt16(e, r);
          r += 2;
          break;
        case 4:
          c -= e[r++];
          break;
        case 36:
          c += e[r++];
      }
      h[a].y = c;
    }
    let u = 0;
    for (r = 0; r < i; r++) {
      const e = t[r],
        i = h.slice(u, e + 1);
      if (1 & i[0].flags) i.push(i[0]);else if (1 & i.at(-1).flags) i.unshift(i.at(-1));else {
        const e = {
          flags: 1,
          x: (i[0].x + i.at(-1).x) / 2,
          y: (i[0].y + i.at(-1).y) / 2
        };
        i.unshift(e);
        i.push(e);
      }
      moveTo(i[0].x, i[0].y);
      for (a = 1, s = i.length; a < s; a++) if (1 & i[a].flags) lineTo(i[a].x, i[a].y);else if (1 & i[a + 1].flags) {
        quadraticCurveTo(i[a].x, i[a].y, i[a + 1].x, i[a + 1].y);
        a++;
      } else quadraticCurveTo(i[a].x, i[a].y, (i[a].x + i[a + 1].x) / 2, (i[a].y + i[a + 1].y) / 2);
      u = e + 1;
    }
  }
}
function compileCharString(e, t, a, r) {
  function moveTo(e, a) {
    c && t.add("L", c);
    c = [e, a];
    t.add("M", [e, a]);
  }
  function lineTo(e, a) {
    t.add("L", [e, a]);
  }
  function bezierCurveTo(e, a, r, i, n, s) {
    t.add("C", [e, a, r, i, n, s]);
  }
  const i = [];
  let n = 0,
    s = 0,
    o = 0,
    c = null;
  !function parse(e) {
    let c = 0;
    for (; c < e.length;) {
      let l,
        h,
        u,
        d,
        f,
        g,
        p,
        m,
        b,
        y = !1,
        w = e[c++];
      switch (w) {
        case 1:
        case 3:
        case 18:
        case 23:
          o += i.length >> 1;
          y = !0;
          break;
        case 4:
          s += i.pop();
          moveTo(n, s);
          y = !0;
          break;
        case 5:
          for (; i.length > 0;) {
            n += i.shift();
            s += i.shift();
            lineTo(n, s);
          }
          break;
        case 6:
          for (; i.length > 0;) {
            n += i.shift();
            lineTo(n, s);
            if (0 === i.length) break;
            s += i.shift();
            lineTo(n, s);
          }
          break;
        case 7:
          for (; i.length > 0;) {
            s += i.shift();
            lineTo(n, s);
            if (0 === i.length) break;
            n += i.shift();
            lineTo(n, s);
          }
          break;
        case 8:
          for (; i.length > 0;) {
            l = n + i.shift();
            u = s + i.shift();
            h = l + i.shift();
            d = u + i.shift();
            n = h + i.shift();
            s = d + i.shift();
            bezierCurveTo(l, u, h, d, n, s);
          }
          break;
        case 10:
          m = i.pop();
          b = null;
          if (a.isCFFCIDFont) {
            const e = a.fdSelect.getFDIndex(r);
            if (e >= 0 && e < a.fdArray.length) {
              const t = a.fdArray[e];
              let r;
              t.privateDict?.subrsIndex && (r = t.privateDict.subrsIndex.objects);
              if (r) {
                m += getSubroutineBias(r);
                b = r[m];
              }
            } else warn("Invalid fd index for glyph index.");
          } else b = a.subrs[m + a.subrsBias];
          b && parse(b);
          break;
        case 11:
          return;
        case 12:
          w = e[c++];
          switch (w) {
            case 34:
              l = n + i.shift();
              h = l + i.shift();
              f = s + i.shift();
              n = h + i.shift();
              bezierCurveTo(l, s, h, f, n, f);
              l = n + i.shift();
              h = l + i.shift();
              n = h + i.shift();
              bezierCurveTo(l, f, h, s, n, s);
              break;
            case 35:
              l = n + i.shift();
              u = s + i.shift();
              h = l + i.shift();
              d = u + i.shift();
              n = h + i.shift();
              s = d + i.shift();
              bezierCurveTo(l, u, h, d, n, s);
              l = n + i.shift();
              u = s + i.shift();
              h = l + i.shift();
              d = u + i.shift();
              n = h + i.shift();
              s = d + i.shift();
              bezierCurveTo(l, u, h, d, n, s);
              i.pop();
              break;
            case 36:
              l = n + i.shift();
              f = s + i.shift();
              h = l + i.shift();
              g = f + i.shift();
              n = h + i.shift();
              bezierCurveTo(l, f, h, g, n, g);
              l = n + i.shift();
              h = l + i.shift();
              p = g + i.shift();
              n = h + i.shift();
              bezierCurveTo(l, g, h, p, n, s);
              break;
            case 37:
              const e = n,
                t = s;
              l = n + i.shift();
              u = s + i.shift();
              h = l + i.shift();
              d = u + i.shift();
              n = h + i.shift();
              s = d + i.shift();
              bezierCurveTo(l, u, h, d, n, s);
              l = n + i.shift();
              u = s + i.shift();
              h = l + i.shift();
              d = u + i.shift();
              n = h;
              s = d;
              Math.abs(n - e) > Math.abs(s - t) ? n += i.shift() : s += i.shift();
              bezierCurveTo(l, u, h, d, n, s);
              break;
            default:
              throw new FormatError(`unknown operator: 12 ${w}`);
          }
          break;
        case 14:
          if (i.length >= 4) {
            const e = i.pop(),
              r = i.pop();
            s = i.pop();
            n = i.pop();
            t.save();
            t.translate(n, s);
            let o = lookupCmap(a.cmap, String.fromCharCode(a.glyphNameMap[nr[e]]));
            compileCharString(a.glyphs[o.glyphId], t, a, o.glyphId);
            t.restore();
            o = lookupCmap(a.cmap, String.fromCharCode(a.glyphNameMap[nr[r]]));
            compileCharString(a.glyphs[o.glyphId], t, a, o.glyphId);
          }
          return;
        case 19:
        case 20:
          o += i.length >> 1;
          c += o + 7 >> 3;
          y = !0;
          break;
        case 21:
          s += i.pop();
          n += i.pop();
          moveTo(n, s);
          y = !0;
          break;
        case 22:
          n += i.pop();
          moveTo(n, s);
          y = !0;
          break;
        case 24:
          for (; i.length > 2;) {
            l = n + i.shift();
            u = s + i.shift();
            h = l + i.shift();
            d = u + i.shift();
            n = h + i.shift();
            s = d + i.shift();
            bezierCurveTo(l, u, h, d, n, s);
          }
          n += i.shift();
          s += i.shift();
          lineTo(n, s);
          break;
        case 25:
          for (; i.length > 6;) {
            n += i.shift();
            s += i.shift();
            lineTo(n, s);
          }
          l = n + i.shift();
          u = s + i.shift();
          h = l + i.shift();
          d = u + i.shift();
          n = h + i.shift();
          s = d + i.shift();
          bezierCurveTo(l, u, h, d, n, s);
          break;
        case 26:
          i.length % 2 && (n += i.shift());
          for (; i.length > 0;) {
            l = n;
            u = s + i.shift();
            h = l + i.shift();
            d = u + i.shift();
            n = h;
            s = d + i.shift();
            bezierCurveTo(l, u, h, d, n, s);
          }
          break;
        case 27:
          i.length % 2 && (s += i.shift());
          for (; i.length > 0;) {
            l = n + i.shift();
            u = s;
            h = l + i.shift();
            d = u + i.shift();
            n = h + i.shift();
            s = d;
            bezierCurveTo(l, u, h, d, n, s);
          }
          break;
        case 28:
          i.push(readInt16(e, c));
          c += 2;
          break;
        case 29:
          m = i.pop() + a.gsubrsBias;
          b = a.gsubrs[m];
          b && parse(b);
          break;
        case 30:
          for (; i.length > 0;) {
            l = n;
            u = s + i.shift();
            h = l + i.shift();
            d = u + i.shift();
            n = h + i.shift();
            s = d + (1 === i.length ? i.shift() : 0);
            bezierCurveTo(l, u, h, d, n, s);
            if (0 === i.length) break;
            l = n + i.shift();
            u = s;
            h = l + i.shift();
            d = u + i.shift();
            s = d + i.shift();
            n = h + (1 === i.length ? i.shift() : 0);
            bezierCurveTo(l, u, h, d, n, s);
          }
          break;
        case 31:
          for (; i.length > 0;) {
            l = n + i.shift();
            u = s;
            h = l + i.shift();
            d = u + i.shift();
            s = d + i.shift();
            n = h + (1 === i.length ? i.shift() : 0);
            bezierCurveTo(l, u, h, d, n, s);
            if (0 === i.length) break;
            l = n;
            u = s + i.shift();
            h = l + i.shift();
            d = u + i.shift();
            n = h + i.shift();
            s = d + (1 === i.length ? i.shift() : 0);
            bezierCurveTo(l, u, h, d, n, s);
          }
          break;
        default:
          if (w < 32) throw new FormatError(`unknown operator: ${w}`);
          if (w < 247) i.push(w - 139);else if (w < 251) i.push(256 * (w - 247) + e[c++] + 108);else if (w < 255) i.push(256 * -(w - 251) - e[c++] - 108);else {
            i.push((e[c] << 24 | e[c + 1] << 16 | e[c + 2] << 8 | e[c + 3]) / 65536);
            c += 4;
          }
      }
      y && (i.length = 0);
    }
  }(e);
}
class Commands {
  cmds = [];
  transformStack = [];
  currentTransform = [1, 0, 0, 1, 0, 0];
  add(e, t) {
    if (t) {
      const {
        currentTransform: a
      } = this;
      for (let e = 0, r = t.length; e < r; e += 2) Util.applyTransform(t, a, e);
      this.cmds.push(`${e}${t.join(" ")}`);
    } else this.cmds.push(e);
  }
  transform(e) {
    this.currentTransform = Util.transform(this.currentTransform, e);
  }
  translate(e, t) {
    this.transform([1, 0, 0, 1, e, t]);
  }
  save() {
    this.transformStack.push(this.currentTransform.slice());
  }
  restore() {
    this.currentTransform = this.transformStack.pop() || [1, 0, 0, 1, 0, 0];
  }
  getSVG() {
    return this.cmds.join("");
  }
}
class CompiledFont {
  constructor(e) {
    this.fontMatrix = e;
    this.compiledGlyphs = Object.create(null);
    this.compiledCharCodeToGlyphId = Object.create(null);
  }
  getPathJs(e) {
    const {
      charCode: t,
      glyphId: a
    } = lookupCmap(this.cmap, e);
    let r,
      i = this.compiledGlyphs[a];
    if (void 0 === i) {
      try {
        i = this.compileGlyph(this.glyphs[a], a);
      } catch (e) {
        i = "";
        r = e;
      }
      this.compiledGlyphs[a] = i;
    }
    this.compiledCharCodeToGlyphId[t] ??= a;
    if (r) throw r;
    return i;
  }
  compileGlyph(e, a) {
    if (!e?.length || 14 === e[0]) return "";
    let r = this.fontMatrix;
    if (this.isCFFCIDFont) {
      const e = this.fdSelect.getFDIndex(a);
      if (e >= 0 && e < this.fdArray.length) {
        r = this.fdArray[e].getByName("FontMatrix") || t;
      } else warn("Invalid fd index for glyph index.");
    }
    assert(isNumberArray(r, 6), "Expected a valid fontMatrix.");
    const i = new Commands();
    i.transform(r.slice());
    this.compileGlyphImpl(e, i, a);
    i.add("Z");
    return i.getSVG();
  }
  compileGlyphImpl() {
    unreachable("Children classes should implement this.");
  }
  hasBuiltPath(e) {
    const {
      charCode: t,
      glyphId: a
    } = lookupCmap(this.cmap, e);
    return void 0 !== this.compiledGlyphs[a] && void 0 !== this.compiledCharCodeToGlyphId[t];
  }
}
class TrueTypeCompiled extends CompiledFont {
  constructor(e, t, a) {
    super(a || [488e-6, 0, 0, 488e-6, 0, 0]);
    this.glyphs = e;
    this.cmap = t;
  }
  compileGlyphImpl(e, t) {
    compileGlyf(e, t, this);
  }
}
class Type2Compiled extends CompiledFont {
  constructor(e, t, a) {
    super(a || [.001, 0, 0, .001, 0, 0]);
    this.glyphs = e.glyphs;
    this.gsubrs = e.gsubrs || [];
    this.subrs = e.subrs || [];
    this.cmap = t;
    this.glyphNameMap = lr();
    this.gsubrsBias = getSubroutineBias(this.gsubrs);
    this.subrsBias = getSubroutineBias(this.subrs);
    this.isCFFCIDFont = e.isCFFCIDFont;
    this.fdSelect = e.fdSelect;
    this.fdArray = e.fdArray;
  }
  compileGlyphImpl(e, t, a) {
    compileCharString(e, t, this, a);
  }
}
class FontRendererFactory {
  static create(e, t) {
    const a = new Uint8Array(e.data);
    let r, i, n, s, o, c;
    const l = readUint16(a, 4);
    for (let e = 0, h = 12; e < l; e++, h += 16) {
      const e = bytesToString(a.subarray(h, h + 4)),
        l = readUint32(a, h + 8),
        u = readUint32(a, h + 12);
      switch (e) {
        case "cmap":
          r = parseCmap(a, l);
          break;
        case "glyf":
          i = a.subarray(l, l + u);
          break;
        case "loca":
          n = a.subarray(l, l + u);
          break;
        case "head":
          c = readUint16(a, l + 18);
          o = readUint16(a, l + 50);
          break;
        case "CFF ":
          s = parseCff(a, l, l + u, t);
      }
    }
    if (i) {
      const t = c ? [1 / c, 0, 0, 1 / c, 0, 0] : e.fontMatrix;
      return new TrueTypeCompiled(function parseGlyfTable(e, t, a) {
        let r, i;
        if (a) {
          r = 4;
          i = readUint32;
        } else {
          r = 2;
          i = (e, t) => 2 * readUint16(e, t);
        }
        const n = [];
        let s = i(t, 0);
        for (let a = r; a < t.length; a += r) {
          const r = i(t, a);
          n.push(e.subarray(s, r));
          s = r;
        }
        return n;
      }(i, n, o), r, t);
    }
    return new Type2Compiled(s, r, e.fontMatrix);
  }
}