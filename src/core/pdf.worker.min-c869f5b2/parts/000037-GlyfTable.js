class GlyfTable {
  constructor({
    glyfTable: e,
    isGlyphLocationsLong: t,
    locaTable: a,
    numGlyphs: r
  }) {
    this.glyphs = [];
    const i = new DataView(a.buffer, a.byteOffset, a.byteLength),
      n = new DataView(e.buffer, e.byteOffset, e.byteLength),
      s = t ? 4 : 2;
    let o = t ? i.getUint32(0) : 2 * i.getUint16(0),
      c = 0;
    for (let e = 0; e < r; e++) {
      c += s;
      const e = t ? i.getUint32(c) : 2 * i.getUint16(c);
      if (e === o) {
        this.glyphs.push(new Glyph({}));
        continue;
      }
      const a = Glyph.parse(o, n);
      this.glyphs.push(a);
      o = e;
    }
  }
  getSize() {
    return Math.sumPrecise(this.glyphs.map(e => e.getSize() + 3 & -4));
  }
  write() {
    const e = this.getSize(),
      t = new DataView(new ArrayBuffer(e)),
      a = e > 131070,
      r = a ? 4 : 2,
      i = new DataView(new ArrayBuffer((this.glyphs.length + 1) * r));
    a ? i.setUint32(0, 0) : i.setUint16(0, 0);
    let n = 0,
      s = 0;
    for (const e of this.glyphs) {
      n += e.write(n, t);
      n = n + 3 & -4;
      s += r;
      a ? i.setUint32(s, n) : i.setUint16(s, n >> 1);
    }
    return {
      isLocationLong: a,
      loca: new Uint8Array(i.buffer),
      glyf: new Uint8Array(t.buffer)
    };
  }
  scale(e) {
    for (let t = 0, a = this.glyphs.length; t < a; t++) this.glyphs[t].scale(e[t]);
  }
}
class Glyph {
  constructor({
    header: e = null,
    simple: t = null,
    composites: a = null
  }) {
    this.header = e;
    this.simple = t;
    this.composites = a;
  }
  static parse(e, t) {
    const [a, r] = GlyphHeader.parse(e, t);
    e += a;
    if (r.numberOfContours < 0) {
      const a = [];
      for (;;) {
        const [r, i] = CompositeGlyph.parse(e, t);
        e += r;
        a.push(i);
        if (!(32 & i.flags)) break;
      }
      return new Glyph({
        header: r,
        composites: a
      });
    }
    const i = SimpleGlyph.parse(e, t, r.numberOfContours);
    return new Glyph({
      header: r,
      simple: i
    });
  }
  getSize() {
    if (!this.header) return 0;
    const e = this.simple ? this.simple.getSize() : Math.sumPrecise(this.composites.map(e => e.getSize()));
    return this.header.getSize() + e;
  }
  write(e, t) {
    if (!this.header) return 0;
    const a = e;
    e += this.header.write(e, t);
    if (this.simple) e += this.simple.write(e, t);else for (const a of this.composites) e += a.write(e, t);
    return e - a;
  }
  scale(e) {
    if (!this.header) return;
    const t = (this.header.xMin + this.header.xMax) / 2;
    this.header.scale(t, e);
    if (this.simple) this.simple.scale(t, e);else for (const a of this.composites) a.scale(t, e);
  }
}
class GlyphHeader {
  constructor({
    numberOfContours: e,
    xMin: t,
    yMin: a,
    xMax: r,
    yMax: i
  }) {
    this.numberOfContours = e;
    this.xMin = t;
    this.yMin = a;
    this.xMax = r;
    this.yMax = i;
  }
  static parse(e, t) {
    return [10, new GlyphHeader({
      numberOfContours: t.getInt16(e),
      xMin: t.getInt16(e + 2),
      yMin: t.getInt16(e + 4),
      xMax: t.getInt16(e + 6),
      yMax: t.getInt16(e + 8)
    })];
  }
  getSize() {
    return 10;
  }
  write(e, t) {
    t.setInt16(e, this.numberOfContours);
    t.setInt16(e + 2, this.xMin);
    t.setInt16(e + 4, this.yMin);
    t.setInt16(e + 6, this.xMax);
    t.setInt16(e + 8, this.yMax);
    return 10;
  }
  scale(e, t) {
    this.xMin = Math.round(e + (this.xMin - e) * t);
    this.xMax = Math.round(e + (this.xMax - e) * t);
  }
}
class Contour {
  constructor({
    flags: e,
    xCoordinates: t,
    yCoordinates: a
  }) {
    this.xCoordinates = t;
    this.yCoordinates = a;
    this.flags = e;
  }
}
class SimpleGlyph {
  constructor({
    contours: e,
    instructions: t
  }) {
    this.contours = e;
    this.instructions = t;
  }
  static parse(e, t, a) {
    const r = [];
    for (let i = 0; i < a; i++) {
      const a = t.getUint16(e);
      e += 2;
      r.push(a);
    }
    const i = r[a - 1] + 1,
      n = t.getUint16(e);
    e += 2;
    const s = new Uint8Array(t).slice(e, e + n);
    e += n;
    const o = [];
    for (let a = 0; a < i; e++, a++) {
      let r = t.getUint8(e);
      o.push(r);
      if (8 & r) {
        const i = t.getUint8(++e);
        r ^= 8;
        for (let e = 0; e < i; e++) o.push(r);
        a += i;
      }
    }
    const c = [];
    let l = [],
      h = [],
      u = [];
    const d = [];
    let f = 0,
      g = 0;
    for (let a = 0; a < i; a++) {
      const i = o[a];
      if (2 & i) {
        const a = t.getUint8(e++);
        g += 16 & i ? a : -a;
        l.push(g);
      } else if (16 & i) l.push(g);else {
        g += t.getInt16(e);
        e += 2;
        l.push(g);
      }
      if (r[f] === a) {
        f++;
        c.push(l);
        l = [];
      }
    }
    g = 0;
    f = 0;
    for (let a = 0; a < i; a++) {
      const i = o[a];
      if (4 & i) {
        const a = t.getUint8(e++);
        g += 32 & i ? a : -a;
        h.push(g);
      } else if (32 & i) h.push(g);else {
        g += t.getInt16(e);
        e += 2;
        h.push(g);
      }
      u.push(1 & i | 64 & i);
      if (r[f] === a) {
        l = c[f];
        f++;
        d.push(new Contour({
          flags: u,
          xCoordinates: l,
          yCoordinates: h
        }));
        h = [];
        u = [];
      }
    }
    return new SimpleGlyph({
      contours: d,
      instructions: s
    });
  }
  getSize() {
    let e = 2 * this.contours.length + 2 + this.instructions.length,
      t = 0,
      a = 0;
    for (const r of this.contours) {
      e += r.flags.length;
      for (let i = 0, n = r.xCoordinates.length; i < n; i++) {
        const n = r.xCoordinates[i],
          s = r.yCoordinates[i];
        let o = Math.abs(n - t);
        o > 255 ? e += 2 : o > 0 && (e += 1);
        t = n;
        o = Math.abs(s - a);
        o > 255 ? e += 2 : o > 0 && (e += 1);
        a = s;
      }
    }
    return e;
  }
  write(e, t) {
    const a = e,
      r = [],
      i = [],
      n = [];
    let s = 0,
      o = 0;
    for (const a of this.contours) {
      for (let e = 0, t = a.xCoordinates.length; e < t; e++) {
        let t = a.flags[e];
        const c = a.xCoordinates[e];
        let l = c - s;
        if (0 === l) {
          t |= 16;
          r.push(0);
        } else {
          const e = Math.abs(l);
          if (e <= 255) {
            t |= l >= 0 ? 18 : 2;
            r.push(e);
          } else r.push(l);
        }
        s = c;
        const h = a.yCoordinates[e];
        l = h - o;
        if (0 === l) {
          t |= 32;
          i.push(0);
        } else {
          const e = Math.abs(l);
          if (e <= 255) {
            t |= l >= 0 ? 36 : 4;
            i.push(e);
          } else i.push(l);
        }
        o = h;
        n.push(t);
      }
      t.setUint16(e, r.length - 1);
      e += 2;
    }
    t.setUint16(e, this.instructions.length);
    e += 2;
    if (this.instructions.length) {
      new Uint8Array(t.buffer, 0, t.buffer.byteLength).set(this.instructions, e);
      e += this.instructions.length;
    }
    for (const a of n) t.setUint8(e++, a);
    for (let a = 0, i = r.length; a < i; a++) {
      const i = r[a],
        s = n[a];
      if (2 & s) t.setUint8(e++, i);else if (!(16 & s)) {
        t.setInt16(e, i);
        e += 2;
      }
    }
    for (let a = 0, r = i.length; a < r; a++) {
      const r = i[a],
        s = n[a];
      if (4 & s) t.setUint8(e++, r);else if (!(32 & s)) {
        t.setInt16(e, r);
        e += 2;
      }
    }
    return e - a;
  }
  scale(e, t) {
    for (const a of this.contours) if (0 !== a.xCoordinates.length) for (let r = 0, i = a.xCoordinates.length; r < i; r++) a.xCoordinates[r] = Math.round(e + (a.xCoordinates[r] - e) * t);
  }
}
class CompositeGlyph {
  constructor({
    flags: e,
    glyphIndex: t,
    argument1: a,
    argument2: r,
    transf: i,
    instructions: n
  }) {
    this.flags = e;
    this.glyphIndex = t;
    this.argument1 = a;
    this.argument2 = r;
    this.transf = i;
    this.instructions = n;
  }
  static parse(e, t) {
    const a = e,
      r = [];
    let i = t.getUint16(e);
    const n = t.getUint16(e + 2);
    e += 4;
    let s, o;
    if (1 & i) {
      if (2 & i) {
        s = t.getInt16(e);
        o = t.getInt16(e + 2);
      } else {
        s = t.getUint16(e);
        o = t.getUint16(e + 2);
      }
      e += 4;
      i ^= 1;
    } else {
      if (2 & i) {
        s = t.getInt8(e);
        o = t.getInt8(e + 1);
      } else {
        s = t.getUint8(e);
        o = t.getUint8(e + 1);
      }
      e += 2;
    }
    if (8 & i) {
      r.push(t.getUint16(e));
      e += 2;
    } else if (64 & i) {
      r.push(t.getUint16(e), t.getUint16(e + 2));
      e += 4;
    } else if (128 & i) {
      r.push(t.getUint16(e), t.getUint16(e + 2), t.getUint16(e + 4), t.getUint16(e + 6));
      e += 8;
    }
    let c = null;
    if (256 & i) {
      const a = t.getUint16(e);
      e += 2;
      c = new Uint8Array(t).slice(e, e + a);
      e += a;
    }
    return [e - a, new CompositeGlyph({
      flags: i,
      glyphIndex: n,
      argument1: s,
      argument2: o,
      transf: r,
      instructions: c
    })];
  }
  getSize() {
    let e = 4 + 2 * this.transf.length;
    256 & this.flags && (e += 2 + this.instructions.length);
    e += 2;
    2 & this.flags ? this.argument1 >= -128 && this.argument1 <= 127 && this.argument2 >= -128 && this.argument2 <= 127 || (e += 2) : this.argument1 >= 0 && this.argument1 <= 255 && this.argument2 >= 0 && this.argument2 <= 255 || (e += 2);
    return e;
  }
  write(e, t) {
    const a = e;
    2 & this.flags ? this.argument1 >= -128 && this.argument1 <= 127 && this.argument2 >= -128 && this.argument2 <= 127 || (this.flags |= 1) : this.argument1 >= 0 && this.argument1 <= 255 && this.argument2 >= 0 && this.argument2 <= 255 || (this.flags |= 1);
    t.setUint16(e, this.flags);
    t.setUint16(e + 2, this.glyphIndex);
    e += 4;
    if (1 & this.flags) {
      if (2 & this.flags) {
        t.setInt16(e, this.argument1);
        t.setInt16(e + 2, this.argument2);
      } else {
        t.setUint16(e, this.argument1);
        t.setUint16(e + 2, this.argument2);
      }
      e += 4;
    } else {
      t.setUint8(e, this.argument1);
      t.setUint8(e + 1, this.argument2);
      e += 2;
    }
    if (256 & this.flags) {
      t.setUint16(e, this.instructions.length);
      e += 2;
      if (this.instructions.length) {
        new Uint8Array(t.buffer, 0, t.buffer.byteLength).set(this.instructions, e);
        e += this.instructions.length;
      }
    }
    return e - a;
  }
  scale(e, t) {}
}
function writeInt16(e, t, a) {
  e[t] = a >> 8 & 255;
  e[t + 1] = 255 & a;
}
function writeInt32(e, t, a) {
  e[t] = a >> 24 & 255;
  e[t + 1] = a >> 16 & 255;
  e[t + 2] = a >> 8 & 255;
  e[t + 3] = 255 & a;
}
function writeData(e, t, a) {
  if (a instanceof Uint8Array) e.set(a, t);else if ("string" == typeof a) for (let r = 0, i = a.length; r < i; r++) e[t++] = 255 & a.charCodeAt(r);else for (const r of a) e[t++] = 255 & r;
}
class OpenTypeFileBuilder {
  constructor(e) {
    this.sfnt = e;
    this.tables = Object.create(null);
  }
  static getSearchParams(e, t) {
    let a = 1,
      r = 0;
    for (; (a ^ e) > a;) {
      a <<= 1;
      r++;
    }
    const i = a * t;
    return {
      range: i,
      entry: r,
      rangeShift: t * e - i
    };
  }
  toArray() {
    let e = this.sfnt;
    const t = this.tables,
      a = Object.keys(t);
    a.sort();
    const r = a.length;
    let i,
      n,
      s,
      o,
      c,
      l = 12 + 16 * r;
    const h = [l];
    for (i = 0; i < r; i++) {
      o = t[a[i]];
      l += (o.length + 3 & -4) >>> 0;
      h.push(l);
    }
    const u = new Uint8Array(l);
    for (i = 0; i < r; i++) {
      o = t[a[i]];
      writeData(u, h[i], o);
    }
    "true" === e && (e = string32(65536));
    u[0] = 255 & e.charCodeAt(0);
    u[1] = 255 & e.charCodeAt(1);
    u[2] = 255 & e.charCodeAt(2);
    u[3] = 255 & e.charCodeAt(3);
    writeInt16(u, 4, r);
    const d = OpenTypeFileBuilder.getSearchParams(r, 16);
    writeInt16(u, 6, d.range);
    writeInt16(u, 8, d.entry);
    writeInt16(u, 10, d.rangeShift);
    l = 12;
    for (i = 0; i < r; i++) {
      c = a[i];
      u[l] = 255 & c.charCodeAt(0);
      u[l + 1] = 255 & c.charCodeAt(1);
      u[l + 2] = 255 & c.charCodeAt(2);
      u[l + 3] = 255 & c.charCodeAt(3);
      let e = 0;
      for (n = h[i], s = h[i + 1]; n < s; n += 4) {
        e = e + readUint32(u, n) >>> 0;
      }
      writeInt32(u, l + 4, e);
      writeInt32(u, l + 8, h[i]);
      writeInt32(u, l + 12, t[c].length);
      l += 16;
    }
    return u;
  }
  addTable(e, t) {
    if (e in this.tables) throw new Error("Table " + e + " already exists");
    this.tables[e] = t;
  }
}
const Hr = [4],
  Wr = [5],
  zr = [6],
  $r = [7],
  Gr = [8],
  Vr = [12, 35],
  Kr = [14],
  Jr = [21],
  Yr = [22],
  Zr = [30],
  Qr = [31];
class Type1CharString {
  constructor() {
    this.width = 0;
    this.lsb = 0;
    this.flexing = !1;
    this.output = [];
    this.stack = [];
  }
  convert(e, t, a) {
    const r = e.length;
    let i,
      n,
      s,
      o = !1;
    for (let c = 0; c < r; c++) {
      let r = e[c];
      if (r < 32) {
        12 === r && (r = (r << 8) + e[++c]);
        switch (r) {
          case 1:
          case 3:
          case 9:
          case 3072:
          case 3073:
          case 3074:
          case 3105:
            this.stack = [];
            break;
          case 4:
            if (this.flexing) {
              if (this.stack.length < 1) {
                o = !0;
                break;
              }
              const e = this.stack.pop();
              this.stack.push(0, e);
              break;
            }
            o = this.executeCommand(1, Hr);
            break;
          case 5:
            o = this.executeCommand(2, Wr);
            break;
          case 6:
            o = this.executeCommand(1, zr);
            break;
          case 7:
            o = this.executeCommand(1, $r);
            break;
          case 8:
            o = this.executeCommand(6, Gr);
            break;
          case 10:
            if (this.stack.length < 1) {
              o = !0;
              break;
            }
            s = this.stack.pop();
            if (!t[s]) {
              o = !0;
              break;
            }
            o = this.convert(t[s], t, a);
            break;
          case 11:
            return o;
          case 13:
            if (this.stack.length < 2) {
              o = !0;
              break;
            }
            i = this.stack.pop();
            n = this.stack.pop();
            this.lsb = n;
            this.width = i;
            this.stack.push(i, n);
            o = this.executeCommand(2, Yr);
            break;
          case 14:
            this.output.push(Kr[0]);
            break;
          case 21:
            if (this.flexing) break;
            o = this.executeCommand(2, Jr);
            break;
          case 22:
            if (this.flexing) {
              this.stack.push(0);
              break;
            }
            o = this.executeCommand(1, Yr);
            break;
          case 30:
            o = this.executeCommand(4, Zr);
            break;
          case 31:
            o = this.executeCommand(4, Qr);
            break;
          case 3078:
            if (a) {
              const e = this.stack.at(-5);
              this.seac = this.stack.splice(-4, 4);
              this.seac[0] += this.lsb - e;
              o = this.executeCommand(0, Kr);
            } else o = this.executeCommand(4, Kr);
            break;
          case 3079:
            if (this.stack.length < 4) {
              o = !0;
              break;
            }
            this.stack.pop();
            i = this.stack.pop();
            const e = this.stack.pop();
            n = this.stack.pop();
            this.lsb = n;
            this.width = i;
            this.stack.push(i, n, e);
            o = this.executeCommand(3, Jr);
            break;
          case 3084:
            if (this.stack.length < 2) {
              o = !0;
              break;
            }
            const c = this.stack.pop(),
              l = this.stack.pop();
            this.stack.push(l / c);
            break;
          case 3088:
            if (this.stack.length < 2) {
              o = !0;
              break;
            }
            s = this.stack.pop();
            const h = this.stack.pop();
            if (0 === s && 3 === h) {
              const e = this.stack.splice(-17, 17);
              this.stack.push(e[2] + e[0], e[3] + e[1], e[4], e[5], e[6], e[7], e[8], e[9], e[10], e[11], e[12], e[13], e[14]);
              o = this.executeCommand(13, Vr, !0);
              this.flexing = !1;
              this.stack.push(e[15], e[16]);
            } else 1 === s && 0 === h && (this.flexing = !0);
            break;
          case 3089:
            break;
          default:
            warn('Unknown type 1 charstring command of "' + r + '"');
        }
        if (o) break;
      } else {
        r <= 246 ? r -= 139 : r = r <= 250 ? 256 * (r - 247) + e[++c] + 108 : r <= 254 ? -256 * (r - 251) - e[++c] - 108 : (255 & e[++c]) << 24 | (255 & e[++c]) << 16 | (255 & e[++c]) << 8 | 255 & e[++c];
        this.stack.push(r);
      }
    }
    return o;
  }
  executeCommand(e, t, a) {
    const r = this.stack.length;
    if (e > r) return !0;
    const i = r - e;
    for (let e = i; e < r; e++) {
      let t = this.stack[e];
      if (Number.isInteger(t)) this.output.push(28, t >> 8 & 255, 255 & t);else {
        t = 65536 * t | 0;
        this.output.push(255, t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, 255 & t);
      }
    }
    this.output.push(...t);
    a ? this.stack.splice(i, e) : this.stack.length = 0;
    return !1;
  }
}
function isHexDigit(e) {
  return e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102;
}
function decrypt(e, t, a) {
  if (a >= e.length) return new Uint8Array(0);
  let r,
    i,
    n = 0 | t;
  for (r = 0; r < a; r++) n = 52845 * (e[r] + n) + 22719 & 65535;
  const s = e.length - a,
    o = new Uint8Array(s);
  for (r = a, i = 0; i < s; r++, i++) {
    const t = e[r];
    o[i] = t ^ n >> 8;
    n = 52845 * (t + n) + 22719 & 65535;
  }
  return o;
}
function isSpecial(e) {
  return 47 === e || 91 === e || 93 === e || 123 === e || 125 === e || 40 === e || 41 === e;
}
class Type1Parser {
  constructor(e, t, a) {
    if (t) {
      const t = e.getBytes(),
        a = !((isHexDigit(t[0]) || isWhiteSpace(t[0])) && isHexDigit(t[1]) && isHexDigit(t[2]) && isHexDigit(t[3]) && isHexDigit(t[4]) && isHexDigit(t[5]) && isHexDigit(t[6]) && isHexDigit(t[7]));
      e = new Stream(a ? decrypt(t, 55665, 4) : function decryptAscii(e, t, a) {
        let r = 0 | t;
        const i = e.length,
          n = new Uint8Array(i >>> 1);
        let s, o;
        for (s = 0, o = 0; s < i; s++) {
          const t = e[s];
          if (!isHexDigit(t)) continue;
          s++;
          let a;
          for (; s < i && !isHexDigit(a = e[s]);) s++;
          if (s < i) {
            const e = parseInt(String.fromCharCode(t, a), 16);
            n[o++] = e ^ r >> 8;
            r = 52845 * (e + r) + 22719 & 65535;
          }
        }
        return n.slice(a, o);
      }(t, 55665, 4));
    }
    this.seacAnalysisEnabled = !!a;
    this.stream = e;
    this.nextChar();
  }
  readNumberArray() {
    this.getToken();
    const e = [];
    for (;;) {
      const t = this.getToken();
      if (null === t || "]" === t || "}" === t) break;
      e.push(parseFloat(t || 0));
    }
    return e;
  }
  readNumber() {
    const e = this.getToken();
    return parseFloat(e || 0);
  }
  readInt() {
    const e = this.getToken();
    return 0 | parseInt(e || 0, 10);
  }
  readBoolean() {
    return "true" === this.getToken() ? 1 : 0;
  }
  nextChar() {
    return this.currentChar = this.stream.getByte();
  }
  prevChar() {
    this.stream.skip(-2);
    return this.currentChar = this.stream.getByte();
  }
  getToken() {
    let e = !1,
      t = this.currentChar;
    for (;;) {
      if (-1 === t) return null;
      if (e) 10 !== t && 13 !== t || (e = !1);else if (37 === t) e = !0;else if (!isWhiteSpace(t)) break;
      t = this.nextChar();
    }
    if (isSpecial(t)) {
      this.nextChar();
      return String.fromCharCode(t);
    }
    let a = "";
    do {
      a += String.fromCharCode(t);
      t = this.nextChar();
    } while (t >= 0 && !isWhiteSpace(t) && !isSpecial(t));
    return a;
  }
  readCharStrings(e, t) {
    return -1 === t ? e : decrypt(e, 4330, t);
  }
  extractFontProgram(e) {
    const t = this.stream,
      a = [],
      r = [],
      i = Object.create(null);
    i.lenIV = 4;
    const n = {
      subrs: [],
      charstrings: [],
      properties: {
        privateData: i
      }
    };
    let s, o, c, l;
    for (; null !== (s = this.getToken());) if ("/" === s) {
      s = this.getToken();
      switch (s) {
        case "CharStrings":
          this.getToken();
          this.getToken();
          this.getToken();
          this.getToken();
          for (;;) {
            s = this.getToken();
            if (null === s || "end" === s) break;
            if ("/" !== s) continue;
            const e = this.getToken();
            o = this.readInt();
            this.getToken();
            c = o > 0 ? t.getBytes(o) : new Uint8Array(0);
            l = n.properties.privateData.lenIV;
            const a = this.readCharStrings(c, l);
            this.nextChar();
            s = this.getToken();
            "noaccess" === s ? this.getToken() : "/" === s && this.prevChar();
            r.push({
              glyph: e,
              encoded: a
            });
          }
          break;
        case "Subrs":
          this.readInt();
          this.getToken();
          for (; "dup" === this.getToken();) {
            const e = this.readInt();
            o = this.readInt();
            this.getToken();
            c = o > 0 ? t.getBytes(o) : new Uint8Array(0);
            l = n.properties.privateData.lenIV;
            const r = this.readCharStrings(c, l);
            this.nextChar();
            s = this.getToken();
            "noaccess" === s && this.getToken();
            a[e] = r;
          }
          break;
        case "BlueValues":
        case "OtherBlues":
        case "FamilyBlues":
        case "FamilyOtherBlues":
          const e = this.readNumberArray();
          e.length > 0 && e.length, 0;
          break;
        case "StemSnapH":
        case "StemSnapV":
          n.properties.privateData[s] = this.readNumberArray();
          break;
        case "StdHW":
        case "StdVW":
          n.properties.privateData[s] = this.readNumberArray()[0];
          break;
        case "BlueShift":
        case "lenIV":
        case "BlueFuzz":
        case "BlueScale":
        case "LanguageGroup":
          n.properties.privateData[s] = this.readNumber();
          break;
        case "ExpansionFactor":
          n.properties.privateData[s] = this.readNumber() || .06;
          break;
        case "ForceBold":
          n.properties.privateData[s] = this.readBoolean();
      }
    }
    for (const {
      encoded: t,
      glyph: i
    } of r) {
      const r = new Type1CharString(),
        s = r.convert(t, a, this.seacAnalysisEnabled);
      let o = r.output;
      s && (o = [14]);
      const c = {
        glyphName: i,
        charstring: o,
        width: r.width,
        lsb: r.lsb,
        seac: r.seac
      };
      ".notdef" === i ? n.charstrings.unshift(c) : n.charstrings.push(c);
      if (e.builtInEncoding) {
        const t = e.builtInEncoding.indexOf(i);
        t > -1 && void 0 === e.widths[t] && t >= e.firstChar && t <= e.lastChar && (e.widths[t] = r.width);
      }
    }
    return n;
  }
  extractFontHeader(e) {
    let t;
    for (; null !== (t = this.getToken());) if ("/" === t) {
      t = this.getToken();
      switch (t) {
        case "FontMatrix":
          const a = this.readNumberArray();
          e.fontMatrix = a;
          break;
        case "Encoding":
          const r = this.getToken();
          let i;
          if (/^\d+$/.test(r)) {
            i = [];
            const e = 0 | parseInt(r, 10);
            this.getToken();
            for (let a = 0; a < e; a++) {
              t = this.getToken();
              for (; "dup" !== t && "def" !== t;) {
                t = this.getToken();
                if (null === t) return;
              }
              if ("def" === t) break;
              const e = this.readInt();
              this.getToken();
              const a = this.getToken();
              i[e] = a;
              this.getToken();
            }
          } else i = getEncoding(r);
          e.builtInEncoding = i;
          break;
        case "FontBBox":
          const n = this.readNumberArray();
          e.ascent = Math.max(n[3], n[1]);
          e.descent = Math.min(n[1], n[3]);
          e.ascentScaled = !0;
      }
    }
  }
}
function findBlock(e, t, a) {
  const r = e.length,
    i = t.length,
    n = r - i;
  let s = a,
    o = !1;
  for (; s < n;) {
    let a = 0;
    for (; a < i && e[s + a] === t[a];) a++;
    if (a >= i) {
      s += a;
      for (; s < r && isWhiteSpace(e[s]);) s++;
      o = !0;
      break;
    }
    s++;
  }
  return {
    found: o,
    length: s
  };
}
class Type1Font {
  constructor(e, t, a) {
    let r = a.length1,
      i = a.length2,
      n = t.peekBytes(6);
    const s = 128 === n[0] && 1 === n[1];
    if (s) {
      t.skip(6);
      r = n[5] << 24 | n[4] << 16 | n[3] << 8 | n[2];
    }
    const o = function getHeaderBlock(e, t) {
      const a = [101, 101, 120, 101, 99],
        r = e.pos;
      let i, n, s, o;
      try {
        i = e.getBytes(t);
        n = i.length;
      } catch {}
      if (n === t) {
        s = findBlock(i, a, t - 2 * a.length);
        if (s.found && s.length === t) return {
          stream: new Stream(i),
          length: t
        };
      }
      warn('Invalid "Length1" property in Type1 font -- trying to recover.');
      e.pos = r;
      for (;;) {
        s = findBlock(e.peekBytes(2048), a, 0);
        if (0 === s.length) break;
        e.pos += s.length;
        if (s.found) {
          o = e.pos - r;
          break;
        }
      }
      e.pos = r;
      if (o) return {
        stream: new Stream(e.getBytes(o)),
        length: o
      };
      warn('Unable to recover "Length1" property in Type1 font -- using as is.');
      return {
        stream: new Stream(e.getBytes(t)),
        length: t
      };
    }(t, r);
    new Type1Parser(o.stream, !1, pr).extractFontHeader(a);
    if (s) {
      n = t.getBytes(6);
      i = n[5] << 24 | n[4] << 16 | n[3] << 8 | n[2];
    }
    const c = function getEexecBlock(e, t) {
        const a = e.getBytes();
        if (0 === a.length) throw new FormatError("getEexecBlock - no font program found.");
        return {
          stream: new Stream(a),
          length: a.length
        };
      }(t),
      l = new Type1Parser(c.stream, !0, pr).extractFontProgram(a);
    for (const e in l.properties) a[e] = l.properties[e];
    const h = l.charstrings,
      u = this.getType2Charstrings(h),
      d = this.getType2Subrs(l.subrs);
    this.charstrings = h;
    this.data = this.wrap(e, u, this.charstrings, d, a);
    this.seacs = this.getSeacs(l.charstrings);
  }
  get numGlyphs() {
    return this.charstrings.length + 1;
  }
  getCharset() {
    const e = [".notdef"];
    for (const {
      glyphName: t
    } of this.charstrings) e.push(t);
    return e;
  }
  getGlyphMapping(e) {
    const t = this.charstrings;
    if (e.composite) {
      const a = Object.create(null);
      for (let r = 0, i = t.length; r < i; r++) {
        a[e.cMap.charCodeOf(r)] = r + 1;
      }
      return a;
    }
    const a = [".notdef"];
    let r, i;
    for (i = 0; i < t.length; i++) a.push(t[i].glyphName);
    const n = e.builtInEncoding;
    if (n) {
      r = Object.create(null);
      for (const e in n) {
        i = a.indexOf(n[e]);
        i >= 0 && (r[e] = i);
      }
    }
    return type1FontGlyphMapping(e, r, a);
  }
  hasGlyphId(e) {
    if (e < 0 || e >= this.numGlyphs) return !1;
    if (0 === e) return !0;
    return this.charstrings[e - 1].charstring.length > 0;
  }
  getSeacs(e) {
    const t = [];
    for (let a = 0, r = e.length; a < r; a++) {
      const r = e[a];
      r.seac && (t[a + 1] = r.seac);
    }
    return t;
  }
  getType2Charstrings(e) {
    const t = [];
    for (const a of e) t.push(a.charstring);
    return t;
  }
  getType2Subrs(e) {
    let t = 0;
    const a = e.length;
    t = a < 1133 ? 107 : a < 33769 ? 1131 : 32768;
    const r = [];
    let i;
    for (i = 0; i < t; i++) r.push([11]);
    for (i = 0; i < a; i++) r.push(e[i]);
    return r;
  }
  wrap(e, t, a, r, i) {
    const n = new CFF();
    n.header = new CFFHeader(1, 0, 4, 4);
    n.names = [e];
    const s = new CFFTopDict();
    s.setByName("version", 391);
    s.setByName("Notice", 392);
    s.setByName("FullName", 393);
    s.setByName("FamilyName", 394);
    s.setByName("Weight", 395);
    s.setByName("Encoding", null);
    s.setByName("FontMatrix", i.fontMatrix);
    s.setByName("FontBBox", i.bbox);
    s.setByName("charset", null);
    s.setByName("CharStrings", null);
    s.setByName("Private", null);
    n.topDict = s;
    const o = new CFFStrings();
    o.add("Version 0.11");
    o.add("See original notice");
    o.add(e);
    o.add(e);
    o.add("Medium");
    n.strings = o;
    n.globalSubrIndex = new CFFIndex();
    const c = t.length,
      l = [".notdef"];
    let h, u;
    for (h = 0; h < c; h++) {
      const e = a[h].glyphName;
      -1 === vr.indexOf(e) && o.add(e);
      l.push(e);
    }
    n.charset = new CFFCharset(!1, 0, l);
    const d = new CFFIndex();
    d.add([139, 14]);
    for (h = 0; h < c; h++) d.add(t[h]);
    n.charStrings = d;
    const f = new CFFPrivateDict();
    f.setByName("Subrs", null);
    const g = ["BlueValues", "OtherBlues", "FamilyBlues", "FamilyOtherBlues", "StemSnapH", "StemSnapV", "BlueShift", "BlueFuzz", "BlueScale", "LanguageGroup", "ExpansionFactor", "ForceBold", "StdHW", "StdVW"];
    for (h = 0, u = g.length; h < u; h++) {
      const e = g[h];
      if (!(e in i.privateData)) continue;
      const t = i.privateData[e];
      if (Array.isArray(t)) for (let e = t.length - 1; e > 0; e--) t[e] -= t[e - 1];
      f.setByName(e, t);
    }
    n.topDict.privateDict = f;
    const p = new CFFIndex();
    for (h = 0, u = r.length; h < u; h++) p.add(r[h]);
    f.subrsIndex = p;
    return new CFFCompiler(n).compile();
  }
}
const ei = [[57344, 63743], [1048576, 1114109]],
  ti = 1e3,
  ai = ["ascent", "bbox", "black", "bold", "charProcOperatorList", "cssFontInfo", "data", "defaultVMetrics", "defaultWidth", "descent", "disableFontFace", "fallbackName", "fontExtraProperties", "fontMatrix", "isInvalidPDFjsFont", "isType3Font", "italic", "loadedName", "mimetype", "missingFile", "name", "remeasure", "systemFontInfo", "vertical"],
  ri = ["cMap", "composite", "defaultEncoding", "differences", "isMonospace", "isSerifFont", "isSymbolicFont", "seacMap", "subtype", "toFontChar", "toUnicode", "type", "vmetrics", "widths"];
function adjustWidths(e) {
  if (!e.fontMatrix) return;
  if (e.fontMatrix[0] === t[0]) return;
  const a = .001 / e.fontMatrix[0],
    r = e.widths;
  for (const e in r) r[e] *= a;
  e.defaultWidth *= a;
}
function amendFallbackToUnicode(e) {
  if (!e.fallbackToUnicode) return;
  if (e.toUnicode instanceof IdentityToUnicodeMap) return;
  const t = [];
  for (const a in e.fallbackToUnicode) e.toUnicode.has(a) || (t[a] = e.fallbackToUnicode[a]);
  t.length > 0 && e.toUnicode.amend(t);
}
class fonts_Glyph {
  constructor(e, t, a, r, i, n, s, o, c) {
    this.originalCharCode = e;
    this.fontChar = t;
    this.unicode = a;
    this.accent = r;
    this.width = i;
    this.vmetric = n;
    this.operatorListId = s;
    this.isSpace = o;
    this.isInFont = c;
  }
  get category() {
    return shadow(this, "category", function getCharUnicodeCategory(e) {
      const t = gr.get(e);
      if (t) return t;
      const a = e.match(fr),
        r = {
          isWhitespace: !!a?.[1],
          isZeroWidthDiacritic: !!a?.[2],
          isInvisibleFormatMark: !!a?.[3]
        };
      gr.set(e, r);
      return r;
    }(this.unicode), !0);
  }
}
function int16(e, t) {
  return (e << 8) + t;
}
function writeSignedInt16(e, t, a) {
  e[t + 1] = a;
  e[t] = a >>> 8;
}
function signedInt16(e, t) {
  const a = (e << 8) + t;
  return 32768 & a ? a - 65536 : a;
}
function string16(e) {
  return String.fromCharCode(e >> 8 & 255, 255 & e);
}
function safeString16(e) {
  e > 32767 ? e = 32767 : e < -32768 && (e = -32768);
  return String.fromCharCode(e >> 8 & 255, 255 & e);
}
function isTrueTypeCollectionFile(e) {
  return "ttcf" === bytesToString(e.peekBytes(4));
}
function getFontFileType(e, {
  type: t,
  subtype: a,
  composite: r
}) {
  let i, n;
  if (function isTrueTypeFile(e) {
    const t = e.peekBytes(4);
    return 65536 === readUint32(t, 0) || "true" === bytesToString(t);
  }(e) || isTrueTypeCollectionFile(e)) i = r ? "CIDFontType2" : "TrueType";else if (function isOpenTypeFile(e) {
    return "OTTO" === bytesToString(e.peekBytes(4));
  }(e)) i = r ? "CIDFontType2" : "OpenType";else if (function isType1File(e) {
    const t = e.peekBytes(2);
    return 37 === t[0] && 33 === t[1] || 128 === t[0] && 1 === t[1];
  }(e)) i = r ? "CIDFontType0" : "MMType1" === t ? "MMType1" : "Type1";else if (function isCFFFile(e) {
    const t = e.peekBytes(4);
    return t[0] >= 1 && t[3] >= 1 && t[3] <= 4;
  }(e)) {
    if (r) {
      i = "CIDFontType0";
      n = "CIDFontType0C";
    } else {
      i = "MMType1" === t ? "MMType1" : "Type1";
      n = "Type1C";
    }
  } else {
    warn("getFontFileType: Unable to detect correct font file Type/Subtype.");
    i = t;
    n = a;
  }
  return [i, n];
}
function applyStandardFontGlyphMap(e, t) {
  for (const a in t) e[+a] = t[a];
}
function buildToFontChar(e, t, a) {
  const r = [];
  let i;
  for (let a = 0, n = e.length; a < n; a++) {
    i = getUnicodeForGlyph(e[a], t);
    -1 !== i && (r[a] = i);
  }
  for (const e in a) {
    i = getUnicodeForGlyph(a[e], t);
    -1 !== i && (r[+e] = i);
  }
  return r;
}
function isMacNameRecord(e) {
  return 1 === e.platform && 0 === e.encoding && 0 === e.language;
}
function isWinNameRecord(e) {
  return 3 === e.platform && 1 === e.encoding && 1033 === e.language;
}
function convertCidString(e, t, a = !1) {
  switch (t.length) {
    case 1:
      return t.charCodeAt(0);
    case 2:
      return t.charCodeAt(0) << 8 | t.charCodeAt(1);
  }
  const r = `Unsupported CID string (charCode ${e}): "${t}".`;
  if (a) throw new FormatError(r);
  warn(r);
  return t;
}
function adjustMapping(e, t, a, r) {
  const i = Object.create(null),
    n = new Map(),
    s = [],
    o = new Set();
  let c = 0;
  let l = ei[c][0],
    h = ei[c][1];
  const isInPrivateArea = e => ei[0][0] <= e && e <= ei[0][1] || ei[1][0] <= e && e <= ei[1][1];
  let u = null;
  for (const d in e) {
    let f = e[d];
    if (!t(f)) continue;
    if (l > h) {
      c++;
      if (c >= ei.length) {
        warn("Ran out of space in font private use area.");
        break;
      }
      l = ei[c][0];
      h = ei[c][1];
    }
    const g = l++;
    0 === f && (f = a);
    let p = r.get(d);
    if ("string" == typeof p) if (1 === p.length) p = p.codePointAt(0);else {
      if (!u) {
        u = new Map();
        for (let e = 64256; e <= 64335; e++) {
          const t = String.fromCharCode(e).normalize("NFKD");
          t.length > 1 && u.set(t, e);
        }
      }
      p = u.get(p) || p.codePointAt(0);
    }
    if (p && !isInPrivateArea(p) && !o.has(f)) {
      n.set(p, f);
      o.add(f);
    }
    i[g] = f;
    s[d] = g;
  }
  return {
    toFontChar: s,
    charCodeToGlyphId: i,
    toUnicodeExtraMap: n,
    nextAvailableFontCharCode: l
  };
}