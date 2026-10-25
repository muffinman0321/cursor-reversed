class Parser {
  constructor({
    lexer: e,
    xref: t,
    allowStreams: a = !1,
    recoveryMode: r = !1
  }) {
    this.lexer = e;
    this.xref = t;
    this.allowStreams = a;
    this.recoveryMode = r;
    this.imageCache = Object.create(null);
    this._imageId = 0;
    this.refill();
  }
  refill() {
    this.buf1 = this.lexer.getObj();
    this.buf2 = this.lexer.getObj();
  }
  shift() {
    if (this.buf2 instanceof Cmd && "ID" === this.buf2.cmd) {
      this.buf1 = this.buf2;
      this.buf2 = null;
    } else {
      this.buf1 = this.buf2;
      this.buf2 = this.lexer.getObj();
    }
  }
  tryShift() {
    try {
      this.shift();
      return !0;
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      return !1;
    }
  }
  getObj(e = null) {
    const t = this.buf1;
    this.shift();
    if (t instanceof Cmd) switch (t.cmd) {
      case "BI":
        return this.makeInlineImage(e);
      case "[":
        const a = [];
        for (; !isCmd(this.buf1, "]") && this.buf1 !== aa;) a.push(this.getObj(e));
        if (this.buf1 === aa) {
          if (this.recoveryMode) return a;
          throw new ParserEOFException("End of file inside array.");
        }
        this.shift();
        return a;
      case "<<":
        const r = new Dict(this.xref);
        for (; !isCmd(this.buf1, ">>") && this.buf1 !== aa;) {
          if (!(this.buf1 instanceof Name)) {
            info("Malformed dictionary: key must be a name object");
            this.shift();
            continue;
          }
          const t = this.buf1.name;
          this.shift();
          if (this.buf1 === aa) break;
          r.set(t, this.getObj(e));
        }
        if (this.buf1 === aa) {
          if (this.recoveryMode) return r;
          throw new ParserEOFException("End of file inside dictionary.");
        }
        if (isCmd(this.buf2, "stream")) return this.allowStreams ? this.makeStream(r, e) : r;
        this.shift();
        return r;
      default:
        return t;
    }
    if (Number.isInteger(t)) {
      if (Number.isInteger(this.buf1) && isCmd(this.buf2, "R")) {
        const e = Ref.get(t, this.buf1);
        this.shift();
        this.shift();
        return e;
      }
      return t;
    }
    return "string" == typeof t && e ? e.decryptString(t) : t;
  }
  findDefaultInlineStreamEnd(e) {
    const {
        knownCommands: t
      } = this.lexer,
      a = e.pos;
    let r,
      i,
      n = 0;
    for (; -1 !== (r = e.getByte());) if (0 === n) n = 69 === r ? 1 : 0;else if (1 === n) n = 73 === r ? 2 : 0;else if (32 === r || 10 === r || 13 === r) {
      i = e.pos;
      const a = e.peekBytes(15),
        s = a.length;
      if (0 === s) break;
      for (let e = 0; e < s; e++) {
        r = a[e];
        if ((0 !== r || 0 === a[e + 1]) && 10 !== r && 13 !== r && (r < 32 || r > 127)) {
          n = 0;
          break;
        }
      }
      if (2 !== n) continue;
      if (!t) {
        warn("findDefaultInlineStreamEnd - `lexer.knownCommands` is undefined.");
        continue;
      }
      const o = new Lexer(new Stream(e.peekBytes(75)), t);
      o._hexStringWarn = () => {};
      let c = 0;
      for (;;) {
        const e = o.getObj();
        if (e === aa) {
          n = 0;
          break;
        }
        if (e instanceof Cmd) {
          const a = t[e.cmd];
          if (!a) {
            n = 0;
            break;
          }
          if (a.variableArgs ? c <= a.numArgs : c === a.numArgs) break;
          c = 0;
          continue;
        }
        c++;
      }
      if (2 === n) break;
    } else n = 0;
    if (-1 === r) {
      warn("findDefaultInlineStreamEnd: Reached the end of the stream without finding a valid EI marker");
      if (i) {
        warn('... trying to recover by using the last "EI" occurrence.');
        e.skip(-(e.pos - i));
      }
    }
    let s = 4;
    e.skip(-s);
    r = e.peekByte();
    e.skip(s);
    isWhiteSpace(r) || s--;
    return e.pos - s - a;
  }
  findDCTDecodeInlineStreamEnd(e) {
    const t = e.pos;
    let a,
      r,
      i = !1;
    for (; -1 !== (a = e.getByte());) if (255 === a) {
      switch (e.getByte()) {
        case 0:
          break;
        case 255:
          e.skip(-1);
          break;
        case 217:
          i = !0;
          break;
        case 192:
        case 193:
        case 194:
        case 195:
        case 197:
        case 198:
        case 199:
        case 201:
        case 202:
        case 203:
        case 205:
        case 206:
        case 207:
        case 196:
        case 204:
        case 218:
        case 219:
        case 220:
        case 221:
        case 222:
        case 223:
        case 224:
        case 225:
        case 226:
        case 227:
        case 228:
        case 229:
        case 230:
        case 231:
        case 232:
        case 233:
        case 234:
        case 235:
        case 236:
        case 237:
        case 238:
        case 239:
        case 254:
          r = e.getUint16();
          r > 2 ? e.skip(r - 2) : e.skip(-2);
      }
      if (i) break;
    }
    const n = e.pos - t;
    if (-1 === a) {
      warn("Inline DCTDecode image stream: EOI marker not found, searching for /EI/ instead.");
      e.skip(-n);
      return this.findDefaultInlineStreamEnd(e);
    }
    this.inlineStreamSkipEI(e);
    return n;
  }
  findASCII85DecodeInlineStreamEnd(e) {
    const t = e.pos;
    let a;
    for (; -1 !== (a = e.getByte());) if (126 === a) {
      const t = e.pos;
      a = e.peekByte();
      for (; isWhiteSpace(a);) {
        e.skip();
        a = e.peekByte();
      }
      if (62 === a) {
        e.skip();
        break;
      }
      if (e.pos > t) {
        const t = e.peekBytes(2);
        if (69 === t[0] && 73 === t[1]) break;
      }
    }
    const r = e.pos - t;
    if (-1 === a) {
      warn("Inline ASCII85Decode image stream: EOD marker not found, searching for /EI/ instead.");
      e.skip(-r);
      return this.findDefaultInlineStreamEnd(e);
    }
    this.inlineStreamSkipEI(e);
    return r;
  }
  findASCIIHexDecodeInlineStreamEnd(e) {
    const t = e.pos;
    let a;
    for (; -1 !== (a = e.getByte()) && 62 !== a;);
    const r = e.pos - t;
    if (-1 === a) {
      warn("Inline ASCIIHexDecode image stream: EOD marker not found, searching for /EI/ instead.");
      e.skip(-r);
      return this.findDefaultInlineStreamEnd(e);
    }
    this.inlineStreamSkipEI(e);
    return r;
  }
  inlineStreamSkipEI(e) {
    let t,
      a = 0;
    for (; -1 !== (t = e.getByte());) if (0 === a) a = 69 === t ? 1 : 0;else if (1 === a) a = 73 === t ? 2 : 0;else if (2 === a) break;
  }
  makeInlineImage(e) {
    const t = this.lexer,
      a = t.stream,
      r = Object.create(null);
    let i;
    for (; !isCmd(this.buf1, "ID") && this.buf1 !== aa;) {
      if (!(this.buf1 instanceof Name)) throw new FormatError("Dictionary key must be a name object");
      const t = this.buf1.name;
      this.shift();
      if (this.buf1 === aa) break;
      r[t] = this.getObj(e);
    }
    -1 !== t.beginInlineImagePos && (i = a.pos - t.beginInlineImagePos);
    const n = this.xref.fetchIfRef(r.F || r.Filter);
    let s;
    if (n instanceof Name) s = n.name;else if (Array.isArray(n)) {
      const e = this.xref.fetchIfRef(n[0]);
      e instanceof Name && (s = e.name);
    }
    const o = a.pos;
    let c, l;
    switch (s) {
      case "DCT":
      case "DCTDecode":
        c = this.findDCTDecodeInlineStreamEnd(a);
        break;
      case "A85":
      case "ASCII85Decode":
        c = this.findASCII85DecodeInlineStreamEnd(a);
        break;
      case "AHx":
      case "ASCIIHexDecode":
        c = this.findASCIIHexDecodeInlineStreamEnd(a);
        break;
      default:
        c = this.findDefaultInlineStreamEnd(a);
    }
    if (c < 1e3 && i > 0) {
      const e = a.pos;
      a.pos = t.beginInlineImagePos;
      l = function getInlineImageCacheKey(e) {
        const t = [],
          a = e.length;
        let r = 0;
        for (; r < a - 1;) t.push(e[r++] << 8 | e[r++]);
        r < a && t.push(e[r]);
        return a + "_" + String.fromCharCode.apply(null, t);
      }(a.getBytes(i + c));
      a.pos = e;
      const r = this.imageCache[l];
      if (void 0 !== r) {
        this.buf2 = Cmd.get("EI");
        this.shift();
        r.reset();
        return r;
      }
    }
    const h = new Dict(this.xref);
    for (const e in r) h.set(e, r[e]);
    let u = a.makeSubStream(o, c, h);
    e && (u = e.createStream(u, c));
    u = this.filter(u, h, c);
    u.dict = h;
    if (void 0 !== l) {
      u.cacheKey = "inline_img_" + ++this._imageId;
      this.imageCache[l] = u;
    }
    this.buf2 = Cmd.get("EI");
    this.shift();
    return u;
  }
  #q(e) {
    const {
      stream: t
    } = this.lexer;
    t.pos = e;
    const a = new Uint8Array([101, 110, 100]),
      r = a.length,
      i = [new Uint8Array([115, 116, 114, 101, 97, 109]), new Uint8Array([115, 116, 101, 97, 109]), new Uint8Array([115, 116, 114, 101, 97])],
      n = 9 - r;
    for (; t.pos < t.end;) {
      const s = t.peekBytes(2048),
        o = s.length - 9;
      if (o <= 0) break;
      let c = 0;
      for (; c < o;) {
        let o = 0;
        for (; o < r && s[c + o] === a[o];) o++;
        if (o >= r) {
          let r = !1;
          for (const e of i) {
            const t = e.length;
            let i = 0;
            for (; i < t && s[c + o + i] === e[i];) i++;
            if (i >= n) {
              r = !0;
              break;
            }
            if (i >= t) {
              if (isWhiteSpace(s[c + o + i])) {
                info(`Found "${bytesToString([...a, ...e])}" when searching for endstream command.`);
                r = !0;
              }
              break;
            }
          }
          if (r) {
            t.pos += c;
            return t.pos - e;
          }
        }
        c++;
      }
      t.pos += o;
    }
    return -1;
  }
  makeStream(e, t) {
    const a = this.lexer;
    let r = a.stream;
    a.skipToNextLine();
    const i = r.pos - 1;
    let n = e.get("Length");
    if (!Number.isInteger(n)) {
      info(`Bad length "${n && n.toString()}" in stream.`);
      n = 0;
    }
    r.pos = i + n;
    a.nextChar();
    if (this.tryShift() && isCmd(this.buf2, "endstream")) this.shift();else {
      n = this.#q(i);
      if (n < 0) throw new FormatError("Missing endstream command.");
      a.nextChar();
      this.shift();
      this.shift();
    }
    this.shift();
    r = r.makeSubStream(i, n, e);
    t && (r = t.createStream(r, n));
    r = this.filter(r, e, n);
    r.dict = e;
    return r;
  }
  filter(e, t, a) {
    let r = t.get("F", "Filter"),
      i = t.get("DP", "DecodeParms");
    if (r instanceof Name) {
      Array.isArray(i) && warn("/DecodeParms should not be an Array, when /Filter is a Name.");
      return this.makeFilter(e, r.name, a, i);
    }
    let n = a;
    if (Array.isArray(r)) {
      const t = r,
        a = i;
      for (let s = 0, o = t.length; s < o; ++s) {
        r = this.xref.fetchIfRef(t[s]);
        if (!(r instanceof Name)) throw new FormatError(`Bad filter name "${r}"`);
        i = null;
        Array.isArray(a) && s in a && (i = this.xref.fetchIfRef(a[s]));
        e = this.makeFilter(e, r.name, n, i);
        n = null;
      }
    }
    return e;
  }
  makeFilter(e, t, a, r) {
    if (0 === a) {
      warn(`Empty "${t}" stream.`);
      return new NullStream();
    }
    try {
      switch (t) {
        case "Fl":
        case "FlateDecode":
          return r ? new PredictorStream(new FlateStream(e, a), a, r) : new FlateStream(e, a);
        case "LZW":
        case "LZWDecode":
          let t = 1;
          if (r) {
            r.has("EarlyChange") && (t = r.get("EarlyChange"));
            return new PredictorStream(new LZWStream(e, a, t), a, r);
          }
          return new LZWStream(e, a, t);
        case "DCT":
        case "DCTDecode":
          return new JpegStream(e, a, r);
        case "JPX":
        case "JPXDecode":
          return new JpxStream(e, a, r);
        case "A85":
        case "ASCII85Decode":
          return new Ascii85Stream(e, a);
        case "AHx":
        case "ASCIIHexDecode":
          return new AsciiHexStream(e, a);
        case "CCF":
        case "CCITTFaxDecode":
          return new CCITTFaxStream(e, a, r);
        case "RL":
        case "RunLengthDecode":
          return new RunLengthStream(e, a);
        case "JBIG2Decode":
          return new Jbig2Stream(e, a, r);
      }
      warn(`Filter "${t}" is not supported.`);
      return e;
    } catch (e) {
      if (e instanceof MissingDataException) throw e;
      warn(`Invalid stream: "${e}"`);
      return new NullStream();
    }
  }
}
const Qa = [1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 2, 0, 0, 2, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
function toHexDigit(e) {
  return e >= 48 && e <= 57 ? 15 & e : e >= 65 && e <= 70 || e >= 97 && e <= 102 ? 9 + (15 & e) : -1;
}
class Lexer {
  constructor(e, t = null) {
    this.stream = e;
    this.nextChar();
    this.strBuf = [];
    this.knownCommands = t;
    this._hexStringNumWarn = 0;
    this.beginInlineImagePos = -1;
  }
  nextChar() {
    return this.currentChar = this.stream.getByte();
  }
  peekChar() {
    return this.stream.peekByte();
  }
  getNumber() {
    let e = this.currentChar,
      t = !1,
      a = 0,
      r = 1;
    if (45 === e) {
      r = -1;
      e = this.nextChar();
      45 === e && (e = this.nextChar());
    } else 43 === e && (e = this.nextChar());
    if (10 === e || 13 === e) do {
      e = this.nextChar();
    } while (10 === e || 13 === e);
    if (46 === e) {
      a = 10;
      e = this.nextChar();
    }
    if (e < 48 || e > 57) {
      const t = `Invalid number: ${String.fromCharCode(e)} (charCode ${e})`;
      if (isWhiteSpace(e) || 40 === e || 60 === e || -1 === e) {
        info(`Lexer.getNumber - "${t}".`);
        return 0;
      }
      throw new FormatError(t);
    }
    let i = e - 48,
      n = 0,
      s = 1;
    for (; (e = this.nextChar()) >= 0;) if (e >= 48 && e <= 57) {
      const r = e - 48;
      if (t) n = 10 * n + r;else {
        0 !== a && (a *= 10);
        i = 10 * i + r;
      }
    } else if (46 === e) {
      if (0 !== a) break;
      a = 1;
    } else if (45 === e) warn("Badly formatted number: minus sign in the middle");else {
      if (69 !== e && 101 !== e) break;
      e = this.peekChar();
      if (43 === e || 45 === e) {
        s = 45 === e ? -1 : 1;
        this.nextChar();
      } else if (e < 48 || e > 57) break;
      t = !0;
    }
    0 !== a && (i /= a);
    t && (i *= 10 ** (s * n));
    return r * i;
  }
  getString() {
    let e = 1,
      t = !1;
    const a = this.strBuf;
    a.length = 0;
    let r = this.nextChar();
    for (;;) {
      let i = !1;
      switch (0 | r) {
        case -1:
          warn("Unterminated string");
          t = !0;
          break;
        case 40:
          ++e;
          a.push("(");
          break;
        case 41:
          if (0 === --e) {
            this.nextChar();
            t = !0;
          } else a.push(")");
          break;
        case 92:
          r = this.nextChar();
          switch (r) {
            case -1:
              warn("Unterminated string");
              t = !0;
              break;
            case 110:
              a.push("\n");
              break;
            case 114:
              a.push("\r");
              break;
            case 116:
              a.push("\t");
              break;
            case 98:
              a.push("\b");
              break;
            case 102:
              a.push("\f");
              break;
            case 92:
            case 40:
            case 41:
              a.push(String.fromCharCode(r));
              break;
            case 48:
            case 49:
            case 50:
            case 51:
            case 52:
            case 53:
            case 54:
            case 55:
              let e = 15 & r;
              r = this.nextChar();
              i = !0;
              if (r >= 48 && r <= 55) {
                e = (e << 3) + (15 & r);
                r = this.nextChar();
                if (r >= 48 && r <= 55) {
                  i = !1;
                  e = (e << 3) + (15 & r);
                }
              }
              a.push(String.fromCharCode(e));
              break;
            case 13:
              10 === this.peekChar() && this.nextChar();
              break;
            case 10:
              break;
            default:
              a.push(String.fromCharCode(r));
          }
          break;
        default:
          a.push(String.fromCharCode(r));
      }
      if (t) break;
      i || (r = this.nextChar());
    }
    return a.join("");
  }
  getName() {
    let e, t;
    const a = this.strBuf;
    a.length = 0;
    for (; (e = this.nextChar()) >= 0 && !Qa[e];) if (35 === e) {
      e = this.nextChar();
      if (Qa[e]) {
        warn("Lexer_getName: NUMBER SIGN (#) should be followed by a hexadecimal number.");
        a.push("#");
        break;
      }
      const r = toHexDigit(e);
      if (-1 !== r) {
        t = e;
        e = this.nextChar();
        const i = toHexDigit(e);
        if (-1 === i) {
          warn(`Lexer_getName: Illegal digit (${String.fromCharCode(e)}) in hexadecimal number.`);
          a.push("#", String.fromCharCode(t));
          if (Qa[e]) break;
          a.push(String.fromCharCode(e));
          continue;
        }
        a.push(String.fromCharCode(r << 4 | i));
      } else a.push("#", String.fromCharCode(e));
    } else a.push(String.fromCharCode(e));
    a.length > 127 && warn(`Name token is longer than allowed by the spec: ${a.length}`);
    return Name.get(a.join(""));
  }
  _hexStringWarn(e) {
    5 !== this._hexStringNumWarn++ ? this._hexStringNumWarn > 5 || warn(`getHexString - ignoring invalid character: ${e}`) : warn("getHexString - ignoring additional invalid characters.");
  }
  getHexString() {
    const e = this.strBuf;
    e.length = 0;
    let t = this.currentChar,
      a = -1,
      r = -1;
    this._hexStringNumWarn = 0;
    for (;;) {
      if (t < 0) {
        warn("Unterminated hex string");
        break;
      }
      if (62 === t) {
        this.nextChar();
        break;
      }
      if (1 !== Qa[t]) {
        r = toHexDigit(t);
        if (-1 === r) this._hexStringWarn(t);else if (-1 === a) a = r;else {
          e.push(String.fromCharCode(a << 4 | r));
          a = -1;
        }
        t = this.nextChar();
      } else t = this.nextChar();
    }
    -1 !== a && e.push(String.fromCharCode(a << 4));
    return e.join("");
  }
  getObj() {
    let e = !1,
      t = this.currentChar;
    for (;;) {
      if (t < 0) return aa;
      if (e) 10 !== t && 13 !== t || (e = !1);else if (37 === t) e = !0;else if (1 !== Qa[t]) break;
      t = this.nextChar();
    }
    switch (0 | t) {
      case 48:
      case 49:
      case 50:
      case 51:
      case 52:
      case 53:
      case 54:
      case 55:
      case 56:
      case 57:
      case 43:
      case 45:
      case 46:
        return this.getNumber();
      case 40:
        return this.getString();
      case 47:
        return this.getName();
      case 91:
        this.nextChar();
        return Cmd.get("[");
      case 93:
        this.nextChar();
        return Cmd.get("]");
      case 60:
        t = this.nextChar();
        if (60 === t) {
          this.nextChar();
          return Cmd.get("<<");
        }
        return this.getHexString();
      case 62:
        t = this.nextChar();
        if (62 === t) {
          this.nextChar();
          return Cmd.get(">>");
        }
        return Cmd.get(">");
      case 123:
        this.nextChar();
        return Cmd.get("{");
      case 125:
        this.nextChar();
        return Cmd.get("}");
      case 41:
        this.nextChar();
        throw new FormatError(`Illegal character: ${t}`);
    }
    let a = String.fromCharCode(t);
    if (t < 32 || t > 127) {
      const e = this.peekChar();
      if (e >= 32 && e <= 127) {
        this.nextChar();
        return Cmd.get(a);
      }
    }
    const r = this.knownCommands;
    let i = void 0 !== r?.[a];
    for (; (t = this.nextChar()) >= 0 && !Qa[t];) {
      const e = a + String.fromCharCode(t);
      if (i && void 0 === r[e]) break;
      if (128 === a.length) throw new FormatError(`Command token too long: ${a.length}`);
      a = e;
      i = void 0 !== r?.[a];
    }
    if ("true" === a) return !0;
    if ("false" === a) return !1;
    if ("null" === a) return null;
    "BI" === a && (this.beginInlineImagePos = this.stream.pos);
    return Cmd.get(a);
  }
  skipToNextLine() {
    let e = this.currentChar;
    for (; e >= 0;) {
      if (13 === e) {
        e = this.nextChar();
        10 === e && this.nextChar();
        break;
      }
      if (10 === e) {
        this.nextChar();
        break;
      }
      e = this.nextChar();
    }
  }
}
class Linearization {
  static create(e) {
    function getInt(e, t, a = !1) {
      const r = e.get(t);
      if (Number.isInteger(r) && (a ? r >= 0 : r > 0)) return r;
      throw new Error(`The "${t}" parameter in the linearization dictionary is invalid.`);
    }
    const t = new Parser({
        lexer: new Lexer(e),
        xref: null
      }),
      a = t.getObj(),
      r = t.getObj(),
      i = t.getObj(),
      n = t.getObj();
    let s, o;
    if (!(Number.isInteger(a) && Number.isInteger(r) && isCmd(i, "obj") && n instanceof Dict && "number" == typeof (s = n.get("Linearized")) && s > 0)) return null;
    if ((o = getInt(n, "L")) !== e.length) throw new Error('The "L" parameter in the linearization dictionary does not equal the stream length.');
    return {
      length: o,
      hints: function getHints(e) {
        const t = e.get("H");
        let a;
        if (Array.isArray(t) && (2 === (a = t.length) || 4 === a)) {
          for (let e = 0; e < a; e++) {
            const a = t[e];
            if (!(Number.isInteger(a) && a > 0)) throw new Error(`Hint (${e}) in the linearization dictionary is invalid.`);
          }
          return t;
        }
        throw new Error("Hint array in the linearization dictionary is invalid.");
      }(n),
      objectNumberFirst: getInt(n, "O"),
      endFirst: getInt(n, "E"),
      numPages: getInt(n, "N"),
      mainXRefEntriesOffset: getInt(n, "T"),
      pageFirst: n.has("P") ? getInt(n, "P", !0) : 0
    };
  }
}
const er = ["Adobe-GB1-UCS2", "Adobe-CNS1-UCS2", "Adobe-Japan1-UCS2", "Adobe-Korea1-UCS2", "78-EUC-H", "78-EUC-V", "78-H", "78-RKSJ-H", "78-RKSJ-V", "78-V", "78ms-RKSJ-H", "78ms-RKSJ-V", "83pv-RKSJ-H", "90ms-RKSJ-H", "90ms-RKSJ-V", "90msp-RKSJ-H", "90msp-RKSJ-V", "90pv-RKSJ-H", "90pv-RKSJ-V", "Add-H", "Add-RKSJ-H", "Add-RKSJ-V", "Add-V", "Adobe-CNS1-0", "Adobe-CNS1-1", "Adobe-CNS1-2", "Adobe-CNS1-3", "Adobe-CNS1-4", "Adobe-CNS1-5", "Adobe-CNS1-6", "Adobe-GB1-0", "Adobe-GB1-1", "Adobe-GB1-2", "Adobe-GB1-3", "Adobe-GB1-4", "Adobe-GB1-5", "Adobe-Japan1-0", "Adobe-Japan1-1", "Adobe-Japan1-2", "Adobe-Japan1-3", "Adobe-Japan1-4", "Adobe-Japan1-5", "Adobe-Japan1-6", "Adobe-Korea1-0", "Adobe-Korea1-1", "Adobe-Korea1-2", "B5-H", "B5-V", "B5pc-H", "B5pc-V", "CNS-EUC-H", "CNS-EUC-V", "CNS1-H", "CNS1-V", "CNS2-H", "CNS2-V", "ETHK-B5-H", "ETHK-B5-V", "ETen-B5-H", "ETen-B5-V", "ETenms-B5-H", "ETenms-B5-V", "EUC-H", "EUC-V", "Ext-H", "Ext-RKSJ-H", "Ext-RKSJ-V", "Ext-V", "GB-EUC-H", "GB-EUC-V", "GB-H", "GB-V", "GBK-EUC-H", "GBK-EUC-V", "GBK2K-H", "GBK2K-V", "GBKp-EUC-H", "GBKp-EUC-V", "GBT-EUC-H", "GBT-EUC-V", "GBT-H", "GBT-V", "GBTpc-EUC-H", "GBTpc-EUC-V", "GBpc-EUC-H", "GBpc-EUC-V", "H", "HKdla-B5-H", "HKdla-B5-V", "HKdlb-B5-H", "HKdlb-B5-V", "HKgccs-B5-H", "HKgccs-B5-V", "HKm314-B5-H", "HKm314-B5-V", "HKm471-B5-H", "HKm471-B5-V", "HKscs-B5-H", "HKscs-B5-V", "Hankaku", "Hiragana", "KSC-EUC-H", "KSC-EUC-V", "KSC-H", "KSC-Johab-H", "KSC-Johab-V", "KSC-V", "KSCms-UHC-H", "KSCms-UHC-HW-H", "KSCms-UHC-HW-V", "KSCms-UHC-V", "KSCpc-EUC-H", "KSCpc-EUC-V", "Katakana", "NWP-H", "NWP-V", "RKSJ-H", "RKSJ-V", "Roman", "UniCNS-UCS2-H", "UniCNS-UCS2-V", "UniCNS-UTF16-H", "UniCNS-UTF16-V", "UniCNS-UTF32-H", "UniCNS-UTF32-V", "UniCNS-UTF8-H", "UniCNS-UTF8-V", "UniGB-UCS2-H", "UniGB-UCS2-V", "UniGB-UTF16-H", "UniGB-UTF16-V", "UniGB-UTF32-H", "UniGB-UTF32-V", "UniGB-UTF8-H", "UniGB-UTF8-V", "UniJIS-UCS2-H", "UniJIS-UCS2-HW-H", "UniJIS-UCS2-HW-V", "UniJIS-UCS2-V", "UniJIS-UTF16-H", "UniJIS-UTF16-V", "UniJIS-UTF32-H", "UniJIS-UTF32-V", "UniJIS-UTF8-H", "UniJIS-UTF8-V", "UniJIS2004-UTF16-H", "UniJIS2004-UTF16-V", "UniJIS2004-UTF32-H", "UniJIS2004-UTF32-V", "UniJIS2004-UTF8-H", "UniJIS2004-UTF8-V", "UniJISPro-UCS2-HW-V", "UniJISPro-UCS2-V", "UniJISPro-UTF8-V", "UniJISX0213-UTF32-H", "UniJISX0213-UTF32-V", "UniJISX02132004-UTF32-H", "UniJISX02132004-UTF32-V", "UniKS-UCS2-H", "UniKS-UCS2-V", "UniKS-UTF16-H", "UniKS-UTF16-V", "UniKS-UTF32-H", "UniKS-UTF32-V", "UniKS-UTF8-H", "UniKS-UTF8-V", "V", "WP-Symbol"],
  tr = 2 ** 24 - 1;
class CMap {
  constructor(e = !1) {
    this.codespaceRanges = [[], [], [], []];
    this.numCodespaceRanges = 0;
    this._map = [];
    this.name = "";
    this.vertical = !1;
    this.useCMap = null;
    this.builtInCMap = e;
  }
  addCodespaceRange(e, t, a) {
    this.codespaceRanges[e - 1].push(t, a);
    this.numCodespaceRanges++;
  }
  mapCidRange(e, t, a) {
    if (t - e > tr) throw new Error("mapCidRange - ignoring data above MAX_MAP_RANGE.");
    for (; e <= t;) this._map[e++] = a++;
  }
  mapBfRange(e, t, a) {
    if (t - e > tr) throw new Error("mapBfRange - ignoring data above MAX_MAP_RANGE.");
    const r = a.length - 1;
    for (; e <= t;) {
      this._map[e++] = a;
      const t = a.charCodeAt(r) + 1;
      t > 255 ? a = a.substring(0, r - 1) + String.fromCharCode(a.charCodeAt(r - 1) + 1) + "\0" : a = a.substring(0, r) + String.fromCharCode(t);
    }
  }
  mapBfRangeToArray(e, t, a) {
    if (t - e > tr) throw new Error("mapBfRangeToArray - ignoring data above MAX_MAP_RANGE.");
    const r = a.length;
    let i = 0;
    for (; e <= t && i < r;) {
      this._map[e] = a[i++];
      ++e;
    }
  }
  mapOne(e, t) {
    this._map[e] = t;
  }
  lookup(e) {
    return this._map[e];
  }
  contains(e) {
    return void 0 !== this._map[e];
  }
  forEach(e) {
    const t = this._map,
      a = t.length;
    if (a <= 65536) for (let r = 0; r < a; r++) void 0 !== t[r] && e(r, t[r]);else for (const a in t) e(a, t[a]);
  }
  charCodeOf(e) {
    const t = this._map;
    if (t.length <= 65536) return t.indexOf(e);
    for (const a in t) if (t[a] === e) return 0 | a;
    return -1;
  }
  getMap() {
    return this._map;
  }
  readCharCode(e, t, a) {
    let r = 0;
    const i = this.codespaceRanges;
    for (let n = 0, s = i.length; n < s; n++) {
      r = (r << 8 | e.charCodeAt(t + n)) >>> 0;
      const s = i[n];
      for (let e = 0, t = s.length; e < t;) {
        const t = s[e++],
          i = s[e++];
        if (r >= t && r <= i) {
          a.charcode = r;
          a.length = n + 1;
          return;
        }
      }
    }
    a.charcode = 0;
    a.length = 1;
  }
  getCharCodeLength(e) {
    const t = this.codespaceRanges;
    for (let a = 0, r = t.length; a < r; a++) {
      const r = t[a];
      for (let t = 0, i = r.length; t < i;) {
        const i = r[t++],
          n = r[t++];
        if (e >= i && e <= n) return a + 1;
      }
    }
    return 1;
  }
  get length() {
    return this._map.length;
  }
  get isIdentityCMap() {
    if ("Identity-H" !== this.name && "Identity-V" !== this.name) return !1;
    if (65536 !== this._map.length) return !1;
    for (let e = 0; e < 65536; e++) if (this._map[e] !== e) return !1;
    return !0;
  }
}
class IdentityCMap extends CMap {
  constructor(e, t) {
    super();
    this.vertical = e;
    this.addCodespaceRange(t, 0, 65535);
  }
  mapCidRange(e, t, a) {
    unreachable("should not call mapCidRange");
  }
  mapBfRange(e, t, a) {
    unreachable("should not call mapBfRange");
  }
  mapBfRangeToArray(e, t, a) {
    unreachable("should not call mapBfRangeToArray");
  }
  mapOne(e, t) {
    unreachable("should not call mapCidOne");
  }
  lookup(e) {
    return Number.isInteger(e) && e <= 65535 ? e : void 0;
  }
  contains(e) {
    return Number.isInteger(e) && e <= 65535;
  }
  forEach(e) {
    for (let t = 0; t <= 65535; t++) e(t, t);
  }
  charCodeOf(e) {
    return Number.isInteger(e) && e <= 65535 ? e : -1;
  }
  getMap() {
    const e = new Array(65536);
    for (let t = 0; t <= 65535; t++) e[t] = t;
    return e;
  }
  get length() {
    return 65536;
  }
  get isIdentityCMap() {
    unreachable("should not access .isIdentityCMap");
  }
}
function strToInt(e) {
  let t = 0;
  for (let a = 0; a < e.length; a++) t = t << 8 | e.charCodeAt(a);
  return t >>> 0;
}
function expectString(e) {
  if ("string" != typeof e) throw new FormatError("Malformed CMap: expected string.");
}
function expectInt(e) {
  if (!Number.isInteger(e)) throw new FormatError("Malformed CMap: expected int.");
}
function parseBfChar(e, t) {
  for (;;) {
    let a = t.getObj();
    if (a === aa) break;
    if (isCmd(a, "endbfchar")) return;
    expectString(a);
    const r = strToInt(a);
    a = t.getObj();
    expectString(a);
    const i = a;
    e.mapOne(r, i);
  }
}
function parseBfRange(e, t) {
  for (;;) {
    let a = t.getObj();
    if (a === aa) break;
    if (isCmd(a, "endbfrange")) return;
    expectString(a);
    const r = strToInt(a);
    a = t.getObj();
    expectString(a);
    const i = strToInt(a);
    a = t.getObj();
    if (Number.isInteger(a) || "string" == typeof a) {
      const t = Number.isInteger(a) ? String.fromCharCode(a) : a;
      e.mapBfRange(r, i, t);
    } else {
      if (!isCmd(a, "[")) break;
      {
        a = t.getObj();
        const n = [];
        for (; !isCmd(a, "]") && a !== aa;) {
          n.push(a);
          a = t.getObj();
        }
        e.mapBfRangeToArray(r, i, n);
      }
    }
  }
  throw new FormatError("Invalid bf range.");
}
function parseCidChar(e, t) {
  for (;;) {
    let a = t.getObj();
    if (a === aa) break;
    if (isCmd(a, "endcidchar")) return;
    expectString(a);
    const r = strToInt(a);
    a = t.getObj();
    expectInt(a);
    const i = a;
    e.mapOne(r, i);
  }
}
function parseCidRange(e, t) {
  for (;;) {
    let a = t.getObj();
    if (a === aa) break;
    if (isCmd(a, "endcidrange")) return;
    expectString(a);
    const r = strToInt(a);
    a = t.getObj();
    expectString(a);
    const i = strToInt(a);
    a = t.getObj();
    expectInt(a);
    const n = a;
    e.mapCidRange(r, i, n);
  }
}
function parseCodespaceRange(e, t) {
  for (;;) {
    let a = t.getObj();
    if (a === aa) break;
    if (isCmd(a, "endcodespacerange")) return;
    if ("string" != typeof a) break;
    const r = strToInt(a);
    a = t.getObj();
    if ("string" != typeof a) break;
    const i = strToInt(a);
    e.addCodespaceRange(a.length, r, i);
  }
  throw new FormatError("Invalid codespace range.");
}
function parseWMode(e, t) {
  const a = t.getObj();
  Number.isInteger(a) && (e.vertical = !!a);
}
function parseCMapName(e, t) {
  const a = t.getObj();
  a instanceof Name && (e.name = a.name);
}
async function parseCMap(e, t, a, r) {
  let i, n;
  e: for (;;) try {
    const a = t.getObj();
    if (a === aa) break;
    if (a instanceof Name) {
      "WMode" === a.name ? parseWMode(e, t) : "CMapName" === a.name && parseCMapName(e, t);
      i = a;
    } else if (a instanceof Cmd) switch (a.cmd) {
      case "endcmap":
        break e;
      case "usecmap":
        i instanceof Name && (n = i.name);
        break;
      case "begincodespacerange":
        parseCodespaceRange(e, t);
        break;
      case "beginbfchar":
        parseBfChar(e, t);
        break;
      case "begincidchar":
        parseCidChar(e, t);
        break;
      case "beginbfrange":
        parseBfRange(e, t);
        break;
      case "begincidrange":
        parseCidRange(e, t);
    }
  } catch (e) {
    if (e instanceof MissingDataException) throw e;
    warn("Invalid cMap data: " + e);
    continue;
  }
  !r && n && (r = n);
  return r ? extendCMap(e, a, r) : e;
}
async function extendCMap(e, t, a) {
  e.useCMap = await createBuiltInCMap(a, t);
  if (0 === e.numCodespaceRanges) {
    const t = e.useCMap.codespaceRanges;
    for (let a = 0; a < t.length; a++) e.codespaceRanges[a] = t[a].slice();
    e.numCodespaceRanges = e.useCMap.numCodespaceRanges;
  }
  e.useCMap.forEach(function (t, a) {
    e.contains(t) || e.mapOne(t, a);
  });
  return e;
}
async function createBuiltInCMap(e, t) {
  if ("Identity-H" === e) return new IdentityCMap(!1, 2);
  if ("Identity-V" === e) return new IdentityCMap(!0, 2);
  if (!er.includes(e)) throw new Error("Unknown CMap name: " + e);
  if (!t) throw new Error("Built-in CMap parameters are not provided.");
  const {
      cMapData: a,
      isCompressed: r
    } = await t(e),
    i = new CMap(!0);
  if (r) return new BinaryCMapReader().process(a, i, e => extendCMap(i, t, e));
  const n = new Lexer(new Stream(a));
  return parseCMap(i, n, t, null);
}
class CMapFactory {
  static async create({
    encoding: e,
    fetchBuiltInCMap: t,
    useCMap: a
  }) {
    if (e instanceof Name) return createBuiltInCMap(e.name, t);
    if (e instanceof BaseStream) {
      const r = await parseCMap(new CMap(), new Lexer(e), t, a);
      return r.isIdentityCMap ? createBuiltInCMap(r.name, t) : r;
    }
    throw new Error("Encoding required.");
  }
}