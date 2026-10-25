var M8 = tt,
  fj = class {
    static is32(e, a) {
      let s = 0,
        l = e.length;
      for (; s < l;) {
        const u = s + Math.floor((l - s) / 2),
          p = e.getLo(u),
          m = e.getHi(u);
        if (p <= a && a <= m) {
          const b = e.getStride(u);
          return (a - p) % b === 0;
        }
        a < p ? l = u : s = u + 1;
      }
      return !1;
    }
    static is(e, a) {
      if (a <= this.MAX_LATIN1) {
        for (let s = 0; s < e.length; s++) {
          const l = e.getHi(s);
          if (a > l) continue;
          const u = e.getLo(s);
          if (a < u) return !1;
          const p = e.getStride(s);
          return (a - u) % p === 0;
        }
        return !1;
      }
      return e.length > 0 && a >= e.getLo(0) && this.is32(e, a);
    }
    static isUpper(e) {
      if (e <= this.MAX_LATIN1) {
        const a = String.fromCodePoint(e);
        return a.toUpperCase() === a && a.toLowerCase() !== a;
      }
      return this.is(M8.Upper, e);
    }
    static isPrint(e) {
      return e <= this.MAX_LATIN1 ? e >= 32 && e < this.MAX_ASCII || e >= 161 && e !== 173 : this.is(M8.Print, e);
    }
    static simpleFold(e) {
      if (M8.CASE_ORBIT.has(e)) return M8.CASE_ORBIT.get(e);
      const a = dr.toLowerCase(e);
      return a !== e ? a : dr.toUpperCase(e);
    }
    static equalsIgnoreCase(e, a) {
      if (e < 0 || a < 0 || e === a) return !0;
      if (e <= this.MAX_ASCII && a <= this.MAX_ASCII) return dr.CODES.get("A") <= e && e <= dr.CODES.get("Z") && (e |= 32), dr.CODES.get("A") <= a && a <= dr.CODES.get("Z") && (a |= 32), e === a;
      for (let s = this.simpleFold(e); s !== e; s = this.simpleFold(s)) if (s === a) return !0;
      return !1;
    }
  };
i(fj, "Unicode"), Ye(fj, "MAX_RUNE", 1114111), Ye(fj, "MAX_ASCII", 127), Ye(fj, "MAX_LATIN1", 255), Ye(fj, "MAX_BMP", 65535), Ye(fj, "MIN_FOLD", 65), Ye(fj, "MAX_FOLD", 125251);
var Lc = fj,
  P8 = class {
    static emptyInts() {
      return [];
    }
    static isalnum(e) {
      return dr.CODES.get("0") <= e && e <= dr.CODES.get("9") || dr.CODES.get("a") <= e && e <= dr.CODES.get("z") || dr.CODES.get("A") <= e && e <= dr.CODES.get("Z");
    }
    static unhex(e) {
      return dr.CODES.get("0") <= e && e <= dr.CODES.get("9") ? e - dr.CODES.get("0") : dr.CODES.get("a") <= e && e <= dr.CODES.get("f") ? e - dr.CODES.get("a") + 10 : dr.CODES.get("A") <= e && e <= dr.CODES.get("F") ? e - dr.CODES.get("A") + 10 : -1;
    }
    static escapeRune(e) {
      let a = "";
      if (Lc.isPrint(e)) this.METACHARACTERS.indexOf(String.fromCodePoint(e)) >= 0 && (a += "\\"), a += String.fromCodePoint(e);else switch (e) {
        case dr.CODES.get('"'):
          a += '\\"';
          break;
        case dr.CODES.get("\\"):
          a += "\\\\";
          break;
        case dr.CODES.get("	"):
          a += "\\t";
          break;
        case dr.CODES.get(`
`):
          a += "\\n";
          break;
        case dr.CODES.get("\r"):
          a += "\\r";
          break;
        case dr.CODES.get("\b"):
          a += "\\b";
          break;
        case dr.CODES.get("\f"):
          a += "\\f";
          break;
        default:
          {
            let s = e.toString(16);
            e < 256 ? (a += "\\x", s.length === 1 && (a += "0"), a += s) : a += `\\x{${s}}`;
            break;
          }
      }
      return a;
    }
    static stringToRunes(e) {
      return String(e).split("").map(a => a.codePointAt(0));
    }
    static runeToString(e) {
      return String.fromCodePoint(e);
    }
    static isWordRune(e) {
      return dr.CODES.get("a") <= e && e <= dr.CODES.get("z") || dr.CODES.get("A") <= e && e <= dr.CODES.get("Z") || dr.CODES.get("0") <= e && e <= dr.CODES.get("9") || e === dr.CODES.get("_");
    }
    static emptyOpContext(e, a) {
      let s = 0;
      return e < 0 && (s |= this.EMPTY_BEGIN_TEXT | this.EMPTY_BEGIN_LINE), e === dr.CODES.get(`
`) && (s |= this.EMPTY_BEGIN_LINE), a < 0 && (s |= this.EMPTY_END_TEXT | this.EMPTY_END_LINE), a === dr.CODES.get(`
`) && (s |= this.EMPTY_END_LINE), this.isWordRune(e) !== this.isWordRune(a) ? s |= this.EMPTY_WORD_BOUNDARY : s |= this.EMPTY_NO_WORD_BOUNDARY, s;
    }
    static quoteMeta(e) {
      return e.split("").map(a => this.METACHARACTERS.indexOf(a) >= 0 ? `\\${a}` : a).join("");
    }
    static charCount(e) {
      return e > Lc.MAX_BMP ? 2 : 1;
    }
    static stringToUtf8ByteArray(e) {
      if (globalThis.TextEncoder) return Array.from(new TextEncoder().encode(e));
      {
        let a = [],
          s = 0;
        for (let l = 0; l < e.length; l++) {
          let u = e.charCodeAt(l);
          u < 128 ? a[s++] = u : u < 2048 ? (a[s++] = u >> 6 | 192, a[s++] = u & 63 | 128) : (u & 64512) === 55296 && l + 1 < e.length && (e.charCodeAt(l + 1) & 64512) === 56320 ? (u = 65536 + ((u & 1023) << 10) + (e.charCodeAt(++l) & 1023), a[s++] = u >> 18 | 240, a[s++] = u >> 12 & 63 | 128, a[s++] = u >> 6 & 63 | 128, a[s++] = u & 63 | 128) : (a[s++] = u >> 12 | 224, a[s++] = u >> 6 & 63 | 128, a[s++] = u & 63 | 128);
        }
        return a;
      }
    }
    static utf8ByteArrayToString(e) {
      if (globalThis.TextDecoder) return new TextDecoder("utf-8").decode(new Uint8Array(e));
      {
        let a = [],
          s = 0,
          l = 0;
        for (; s < e.length;) {
          let u = e[s++];
          if (u < 128) a[l++] = String.fromCharCode(u);else if (u > 191 && u < 224) {
            let p = e[s++];
            a[l++] = String.fromCharCode((u & 31) << 6 | p & 63);
          } else if (u > 239 && u < 365) {
            let p = e[s++],
              m = e[s++],
              b = e[s++],
              g = ((u & 7) << 18 | (p & 63) << 12 | (m & 63) << 6 | b & 63) - 65536;
            a[l++] = String.fromCharCode(55296 + (g >> 10)), a[l++] = String.fromCharCode(56320 + (g & 1023));
          } else {
            let p = e[s++],
              m = e[s++];
            a[l++] = String.fromCharCode((u & 15) << 12 | (p & 63) << 6 | m & 63);
          }
        }
        return a.join("");
      }
    }
  };
i(P8, "Utils"), Ye(P8, "METACHARACTERS", "\\.+*?()|[]{}^$"), Ye(P8, "EMPTY_BEGIN_LINE", 1), Ye(P8, "EMPTY_END_LINE", 2), Ye(P8, "EMPTY_BEGIN_TEXT", 4), Ye(P8, "EMPTY_END_TEXT", 8), Ye(P8, "EMPTY_WORD_BOUNDARY", 16), Ye(P8, "EMPTY_NO_WORD_BOUNDARY", 32), Ye(P8, "EMPTY_ALL", -1);
var cu = P8,
  vei = i((r = [], e = 0) => {
    const a = {};
    for (let s = 0; s < r.length; s++) {
      const l = r[s],
        u = e + s;
      a[l] = u, a[u] = l;
    }
    return Object.freeze(a);
  }, "createEnum"),
  Tnn = class kon {
    getEncoding() {
      throw Error("not implemented");
    }
    isUTF8Encoding() {
      return this.getEncoding() === kon.Encoding.UTF_8;
    }
    isUTF16Encoding() {
      return this.getEncoding() === kon.Encoding.UTF_16;
    }
  };
i(Tnn, "MatcherInputBase"), Ye(Tnn, "Encoding", vei(["UTF_16", "UTF_8"]));
var Dee = Tnn,
  kei = class extends Dee {
    constructor(e = null) {
      super(), this.bytes = e;
    }
    getEncoding() {
      return Dee.Encoding.UTF_8;
    }
    asCharSequence() {
      return cu.utf8ByteArrayToString(this.bytes);
    }
    asBytes() {
      return this.bytes;
    }
    length() {
      return this.bytes.length;
    }
  };
i(kei, "Utf8MatcherInput");
var xei = kei,
  Cei = class extends Dee {
    constructor(e = null) {
      super(), this.charSequence = e;
    }
    getEncoding() {
      return Dee.Encoding.UTF_16;
    }
    asCharSequence() {
      return this.charSequence;
    }
    asBytes() {
      return this.charSequence.toString().split("").map(e => e.codePointAt(0));
    }
    length() {
      return this.charSequence.length;
    }
  };
i(Cei, "Utf16MatcherInput");
var yLi = Cei,
  Sei = class {
    static utf16(e) {
      return new yLi(e);
    }
    static utf8(e) {
      return Array.isArray(e) ? new xei(e) : new xei(cu.stringToUtf8ByteArray(e));
    }
  };
i(Sei, "MatcherInput");
var Sze = Sei,
  Eei = class extends Error {
    constructor(e) {
      super(e), this.name = "RE2JSException";
    }
  };
i(Eei, "RE2JSException");
var Eze = Eei,
  Aei = class extends Eze {
    constructor(e, a = null) {
      let s = `error parsing regexp: ${e}`;
      a && (s += `: \`${a}\``), super(s), this.name = "RE2JSSyntaxException", this.message = s, this.error = e, this.input = a;
    }
    getDescription() {
      return this.error;
    }
    getPattern() {
      return this.input;
    }
  };
i(Aei, "RE2JSSyntaxException");
var gm = Aei,
  Tei = class extends Eze {
    constructor(e) {
      super(e), this.name = "RE2JSCompileException";
    }
  };
i(Tei, "RE2JSCompileException");
var wLi = Tei,
  $ei = class extends Eze {
    constructor(e) {
      super(e), this.name = "RE2JSGroupException";
    }
  };
i($ei, "RE2JSGroupException");
var Y$ = $ei,
  Iei = class extends Eze {
    constructor(e) {
      super(e), this.name = "RE2JSFlagsException";
    }
  };
i(Iei, "RE2JSFlagsException");
var _Li = Iei,
  Nei = class {
    static quoteReplacement(e) {
      return e.indexOf("\\") < 0 && e.indexOf("$") < 0 ? e : e.split("").map(a => {
        const s = a.codePointAt(0);
        return s === dr.CODES["\\"] || s === dr.CODES.$ ? `\\${a}` : a;
      }).join("");
    }
    constructor(e, a) {
      if (e === null) throw new Error("pattern is null");
      this.patternInput = e;
      const s = this.patternInput.re2();
      this.patternGroupCount = s.numberOfCapturingGroups(), this.groups = [], this.namedGroups = s.namedGroups, this.numberOfInstructions = s.numberOfInstructions(), a instanceof Dee ? this.resetMatcherInput(a) : Array.isArray(a) ? this.resetMatcherInput(Sze.utf8(a)) : this.resetMatcherInput(Sze.utf16(a));
    }
    pattern() {
      return this.patternInput;
    }
    reset() {
      return this.matcherInputLength = this.matcherInput.length(), this.appendPos = 0, this.hasMatch = !1, this.hasGroups = !1, this.anchorFlag = 0, this;
    }
    resetMatcherInput(e) {
      if (e === null) throw new Error("input is null");
      return this.matcherInput = e, this.reset(), this;
    }
    start(e = 0) {
      if (typeof e == "string") {
        const a = this.namedGroups[e];
        if (!Number.isFinite(a)) throw new Y$(`group '${e}' not found`);
        e = a;
      }
      return this.loadGroup(e), this.groups[2 * e];
    }
    end(e = 0) {
      if (typeof e == "string") {
        const a = this.namedGroups[e];
        if (!Number.isFinite(a)) throw new Y$(`group '${e}' not found`);
        e = a;
      }
      return this.loadGroup(e), this.groups[2 * e + 1];
    }
    programSize() {
      return this.numberOfInstructions;
    }
    group(e = 0) {
      if (typeof e == "string") {
        const l = this.namedGroups[e];
        if (!Number.isFinite(l)) throw new Y$(`group '${e}' not found`);
        e = l;
      }
      const a = this.start(e),
        s = this.end(e);
      return a < 0 && s < 0 ? null : this.substring(a, s);
    }
    groupCount() {
      return this.patternGroupCount;
    }
    loadGroup(e) {
      if (e < 0 || e > this.patternGroupCount) throw new Y$(`Group index out of bounds: ${e}`);
      if (!this.hasMatch) throw new Y$("perhaps no match attempted");
      if (e === 0 || this.hasGroups) return;
      let a = this.groups[1] + 1;
      a > this.matcherInputLength && (a = this.matcherInputLength);
      const s = this.patternInput.re2().matchMachineInput(this.matcherInput, this.groups[0], a, this.anchorFlag, 1 + this.patternGroupCount);
      if (!s[0]) throw new Y$("inconsistency in matching group data");
      this.groups = s[1], this.hasGroups = !0;
    }
    matches() {
      return this.genMatch(0, Ia.ANCHOR_BOTH);
    }
    lookingAt() {
      return this.genMatch(0, Ia.ANCHOR_START);
    }
    find(e = null) {
      if (e !== null) {
        if (e < 0 || e > this.matcherInputLength) throw new Y$(`start index out of bounds: ${e}`);
        return this.reset(), this.genMatch(e, 0);
      }
      return e = 0, this.hasMatch && (e = this.groups[1], this.groups[0] === this.groups[1] && e++), this.genMatch(e, Ia.UNANCHORED);
    }
    genMatch(e, a) {
      const s = this.patternInput.re2().matchMachineInput(this.matcherInput, e, this.matcherInputLength, a, 1);
      return s[0] ? (this.groups = s[1], this.hasMatch = !0, this.hasGroups = !1, this.anchorFlag = a, !0) : !1;
    }
    substring(e, a) {
      return this.matcherInput.isUTF8Encoding() ? cu.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e, a)) : this.matcherInput.asCharSequence().substring(e, a).toString();
    }
    inputLength() {
      return this.matcherInputLength;
    }
    appendReplacement(e, a = !1) {
      let s = "";
      const l = this.start(),
        u = this.end();
      return this.appendPos < l && (s += this.substring(this.appendPos, l)), this.appendPos = u, s += a ? this.appendReplacementInternalPerl(e) : this.appendReplacementInternal(e), s;
    }
    appendReplacementInternal(e) {
      let a = "",
        s = 0;
      const l = e.length;
      for (let u = 0; u < l - 1; u++) {
        if (e.codePointAt(u) === dr.CODES.get("\\")) {
          s < u && (a += e.substring(s, u)), u++, s = u;
          continue;
        }
        if (e.codePointAt(u) === dr.CODES.get("$")) {
          let p = e.codePointAt(u + 1);
          if (dr.CODES.get("0") <= p && p <= dr.CODES.get("9")) {
            let m = p - dr.CODES.get("0");
            for (s < u && (a += e.substring(s, u)), u += 2; u < l && (p = e.codePointAt(u), !(p < dr.CODES.get("0") || p > dr.CODES.get("9") || m * 10 + p - dr.CODES.get("0") > this.patternGroupCount)); u++) m = m * 10 + p - dr.CODES.get("0");
            if (m > this.patternGroupCount) throw new Y$(`n > number of groups: ${m}`);
            const b = this.group(m);
            b !== null && (a += b), s = u, u--;
            continue;
          } else if (p === dr.CODES.get("{")) {
            s < u && (a += e.substring(s, u)), u++;
            let m = u + 1;
            for (; m < e.length && e.codePointAt(m) !== dr.CODES.get("}") && e.codePointAt(m) !== dr.CODES.get(" ");) m++;
            if (m === e.length || e.codePointAt(m) !== dr.CODES.get("}")) throw new Y$("named capture group is missing trailing '}'");
            const b = e.substring(u + 1, m);
            a += this.group(b), s = m + 1;
          }
        }
      }
      return s < l && (a += e.substring(s, l)), a;
    }
    appendReplacementInternalPerl(e) {
      let a = "",
        s = 0;
      const l = e.length;
      for (let u = 0; u < l - 1; u++) if (e.codePointAt(u) === dr.CODES.get("$")) {
        let p = e.codePointAt(u + 1);
        if (dr.CODES.get("$") === p) {
          s < u && (a += e.substring(s, u)), a += "$", u++, s = u + 1;
          continue;
        } else if (dr.CODES.get("&") === p) {
          s < u && (a += e.substring(s, u));
          const m = this.group(0);
          m !== null ? a += m : a += "$&", u++, s = u + 1;
          continue;
        } else if (dr.CODES.get("1") <= p && p <= dr.CODES.get("9")) {
          let m = p - dr.CODES.get("0");
          for (s < u && (a += e.substring(s, u)), u += 2; u < l && (p = e.codePointAt(u), !(p < dr.CODES.get("0") || p > dr.CODES.get("9") || m * 10 + p - dr.CODES.get("0") > this.patternGroupCount)); u++) m = m * 10 + p - dr.CODES.get("0");
          if (m > this.patternGroupCount) {
            a += `$${m}`, s = u, u--;
            continue;
          }
          const b = this.group(m);
          b !== null && (a += b), s = u, u--;
          continue;
        } else if (p === dr.CODES.get("<")) {
          s < u && (a += e.substring(s, u)), u++;
          let m = u + 1;
          for (; m < e.length && e.codePointAt(m) !== dr.CODES.get(">") && e.codePointAt(m) !== dr.CODES.get(" ");) m++;
          if (m === e.length || e.codePointAt(m) !== dr.CODES.get(">")) {
            a += e.substring(u - 1, m + 1), s = m + 1;
            continue;
          }
          const b = e.substring(u + 1, m);
          Object.prototype.hasOwnProperty.call(this.namedGroups, b) ? a += this.group(b) : a += `$<${b}>`, s = m + 1;
        }
      }
      return s < l && (a += e.substring(s, l)), a;
    }
    appendTail() {
      return this.substring(this.appendPos, this.matcherInputLength);
    }
    replaceAll(e, a = !1) {
      return this.replace(e, !0, a);
    }
    replaceFirst(e, a = !1) {
      return this.replace(e, !1, a);
    }
    replace(e, a = !0, s = !1) {
      let l = "";
      for (this.reset(); this.find() && (l += this.appendReplacement(e, s), !!a););
      return l += this.appendTail(), l;
    }
  };
i(Nei, "Matcher");
var vLi = Nei,
  Rei = class {
    static EOF() {
      return -8;
    }
    canCheckPrefix() {
      return !0;
    }
    endPos() {
      return this.end;
    }
  };
i(Rei, "MachineInputBase");
var hj = Rei,
  Mei = class extends hj {
    constructor(e, a = 0, s = e.length) {
      super(), this.bytes = e, this.start = a, this.end = s;
    }
    step(e) {
      if (e += this.start, e >= this.end) return hj.EOF();
      let a = this.bytes[e++] & 255;
      return (a & 128) === 0 ? a << 3 | 1 : (a & 224) === 192 ? (a = a & 31, e >= this.end ? hj.EOF() : (a = a << 6 | this.bytes[e++] & 63, a << 3 | 2)) : (a & 240) === 224 ? (a = a & 15, e + 1 >= this.end ? hj.EOF() : (a = a << 6 | this.bytes[e++] & 63, a = a << 6 | this.bytes[e++] & 63, a << 3 | 3)) : (a = a & 7, e + 2 >= this.end ? hj.EOF() : (a = a << 6 | this.bytes[e++] & 63, a = a << 6 | this.bytes[e++] & 63, a = a << 6 | this.bytes[e++] & 63, a << 3 | 4));
    }
    index(e, a) {
      a += this.start;
      const s = this.indexOf(this.bytes, e.prefixUTF8, a);
      return s < 0 ? s : s - a;
    }
    context(e) {
      e += this.start;
      let a = -1;
      if (e > this.start && e <= this.end) {
        let l = e - 1;
        if (a = this.bytes[l--], a >= 128) {
          let u = e - 4;
          for (u < this.start && (u = this.start); l >= u && (this.bytes[l] & 192) === 128;) l--;
          l < this.start && (l = this.start), a = this.step(l) >> 3;
        }
      }
      const s = e < this.end ? this.step(e) >> 3 : -1;
      return cu.emptyOpContext(a, s);
    }
    indexOf(e, a, s = 0) {
      let l = a.length;
      if (l === 0) return -1;
      let u = e.length;
      for (let p = s; p <= u - l; p++) for (let m = 0; m < l && e[p + m] === a[m]; m++) if (m === l - 1) return p;
      return -1;
    }
  };
i(Mei, "MachineUTF8Input");
var kLi = Mei,
  Pei = class extends hj {
    constructor(e, a = 0, s = e.length) {
      super(), this.charSequence = e, this.start = a, this.end = s;
    }
    step(e) {
      if (e += this.start, e < this.end) {
        const a = this.charSequence.codePointAt(e);
        return a << 3 | cu.charCount(a);
      } else return hj.EOF();
    }
    index(e, a) {
      a += this.start;
      const s = this.charSequence.indexOf(e.prefix, a);
      return s < 0 ? s : s - a;
    }
    context(e) {
      e += this.start;
      const a = e > 0 && e <= this.charSequence.length ? this.charSequence.codePointAt(e - 1) : -1,
        s = e < this.charSequence.length ? this.charSequence.codePointAt(e) : -1;
      return cu.emptyOpContext(a, s);
    }
  };
i(Pei, "MachineUTF16Input");
var xLi = Pei,
  jei = class {
    static fromUTF8(e, a = 0, s = e.length) {
      return new kLi(e, a, s);
    }
    static fromUTF16(e, a = 0, s = e.length) {
      return new xLi(e, a, s);
    }
  };
i(jei, "MachineInput");
var ig = jei,
  T3 = class n2 {
    static isRuneOp(e) {
      return n2.RUNE <= e && e <= n2.RUNE_ANY_NOT_NL;
    }
    static escapeRunes(e) {
      let a = '"';
      for (let s of e) a += cu.escapeRune(s);
      return a += '"', a;
    }
    constructor(e) {
      this.op = e, this.out = 0, this.arg = 0, this.runes = [];
    }
    matchRune(e) {
      if (this.runes.length === 1) {
        const l = this.runes[0];
        return (this.arg & Ia.FOLD_CASE) !== 0 ? Lc.equalsIgnoreCase(l, e) : e === l;
      }
      for (let l = 0; l < this.runes.length && l <= 8; l += 2) {
        if (e < this.runes[l]) return !1;
        if (e <= this.runes[l + 1]) return !0;
      }
      let a = 0,
        s = this.runes.length / 2 | 0;
      for (; a < s;) {
        const l = a + ((s - a) / 2 | 0);
        if (this.runes[2 * l] <= e) {
          if (e <= this.runes[2 * l + 1]) return !0;
          a = l + 1;
        } else s = l;
      }
      return !1;
    }
    toString() {
      switch (this.op) {
        case n2.ALT:
          return `alt -> ${this.out}, ${this.arg}`;
        case n2.ALT_MATCH:
          return `altmatch -> ${this.out}, ${this.arg}`;
        case n2.CAPTURE:
          return `cap ${this.arg} -> ${this.out}`;
        case n2.EMPTY_WIDTH:
          return `empty ${this.arg} -> ${this.out}`;
        case n2.MATCH:
          return "match";
        case n2.FAIL:
          return "fail";
        case n2.NOP:
          return `nop -> ${this.out}`;
        case n2.RUNE:
          return this.runes === null ? "rune <null>" : ["rune ", n2.escapeRunes(this.runes), (this.arg & Ia.FOLD_CASE) !== 0 ? "/i" : "", " -> ", this.out].join("");
        case n2.RUNE1:
          return `rune1 ${n2.escapeRunes(this.runes)} -> ${this.out}`;
        case n2.RUNE_ANY:
          return `any -> ${this.out}`;
        case n2.RUNE_ANY_NOT_NL:
          return `anynotnl -> ${this.out}`;
        default:
          throw new Error("unhandled case in Inst.toString");
      }
    }
  };
i(T3, "Inst"), Ye(T3, "ALT", 1), Ye(T3, "ALT_MATCH", 2), Ye(T3, "CAPTURE", 3), Ye(T3, "EMPTY_WIDTH", 4), Ye(T3, "FAIL", 5), Ye(T3, "MATCH", 6), Ye(T3, "NOP", 7), Ye(T3, "RUNE", 8), Ye(T3, "RUNE1", 9), Ye(T3, "RUNE_ANY", 10), Ye(T3, "RUNE_ANY_NOT_NL", 11);
var sl = T3,
  Lei = class {
    constructor() {
      this.inst = null, this.cap = [];
    }
  };
i(Lei, "Thread");
var CLi = Lei,
  Dei = class {
    constructor() {
      this.sparse = [], this.densePcs = [], this.denseThreads = [], this.size = 0;
    }
    contains(e) {
      const a = this.sparse[e];
      return a < this.size && this.densePcs[a] === e;
    }
    isEmpty() {
      return this.size === 0;
    }
    add(e) {
      const a = this.size++;
      return this.sparse[e] = a, this.denseThreads[a] = null, this.densePcs[a] = e, a;
    }
    clear() {
      this.sparse = [], this.densePcs = [], this.denseThreads = [], this.size = 0;
    }
    toString() {
      let e = "{";
      for (let a = 0; a < this.size; a++) a !== 0 && (e += ", "), e += this.densePcs[a];
      return e += "}", e;
    }
  };
i(Dei, "Queue");
var Fei = Dei,
  Oei = class xon {
    static fromRE2(e) {
      const a = new xon();
      return a.prog = e.prog, a.re2 = e, a.q0 = new Fei(a.prog.numInst()), a.q1 = new Fei(a.prog.numInst()), a.pool = [], a.poolSize = 0, a.matched = !1, a.matchcap = Array(a.prog.numCap < 2 ? 2 : a.prog.numCap).fill(0), a.ncap = 0, a;
    }
    static fromMachine(e) {
      const a = new xon();
      return a.re2 = e.re2, a.prog = e.prog, a.q0 = e.q0, a.q1 = e.q1, a.pool = e.pool, a.poolSize = e.poolSize, a.matched = e.matched, a.matchcap = e.matchcap, a.ncap = e.ncap, a;
    }
    init(e) {
      this.ncap = e, e > this.matchcap.length ? this.initNewCap(e) : this.resetCap(e);
    }
    resetCap(e) {
      for (let a = 0; a < this.poolSize; a++) {
        const s = this.pool[a];
        s.cap = Array(e).fill(0);
      }
    }
    initNewCap(e) {
      for (let a = 0; a < this.poolSize; a++) {
        const s = this.pool[a];
        s.cap = Array(e).fill(0);
      }
      this.matchcap = Array(e).fill(0);
    }
    submatches() {
      return this.ncap === 0 ? cu.emptyInts() : this.matchcap.slice(0, this.ncap);
    }
    alloc(e) {
      let a;
      return this.poolSize > 0 ? (this.poolSize--, a = this.pool[this.poolSize]) : a = new CLi(), a.inst = e, a;
    }
    freeQueue(e, a = 0) {
      const s = e.size - a,
        l = this.poolSize + s;
      this.pool.length < l && (this.pool = this.pool.slice(0, Math.max(this.pool.length * 2, l)));
      for (let u = a; u < e.size; u++) {
        const p = e.denseThreads[u];
        p !== null && (this.pool[this.poolSize] = p, this.poolSize++);
      }
      e.clear();
    }
    freeThread(e) {
      this.pool.length <= this.poolSize && (this.pool = this.pool.slice(0, this.pool.length * 2)), this.pool[this.poolSize] = e, this.poolSize++;
    }
    match(e, a, s) {
      const l = this.re2.cond;
      if (l === cu.EMPTY_ALL || (s === Ia.ANCHOR_START || s === Ia.ANCHOR_BOTH) && a !== 0) return !1;
      this.matched = !1, this.matchcap = Array(this.prog.numCap).fill(-1);
      let u = this.q0,
        p = this.q1,
        m = e.step(a),
        b = m >> 3,
        g = m & 7,
        _ = -1,
        k = 0;
      m !== hj.EOF() && (m = e.step(a + g), _ = m >> 3, k = m & 7);
      let x;
      for (a === 0 ? x = cu.emptyOpContext(-1, b) : x = e.context(a);;) {
        if (u.isEmpty()) {
          if ((l & cu.EMPTY_BEGIN_TEXT) !== 0 && a !== 0 || this.matched) break;
          if (this.re2.prefix.length !== 0 && _ !== this.re2.prefixRune && e.canCheckPrefix()) {
            const A = e.index(this.re2, a);
            if (A < 0) break;
            a += A, m = e.step(a), b = m >> 3, g = m & 7, m = e.step(a + g), _ = m >> 3, k = m & 7;
          }
        }
        !this.matched && (a === 0 || s === Ia.UNANCHORED) && (this.ncap > 0 && (this.matchcap[0] = a), this.add(u, this.prog.start, a, this.matchcap, x, null));
        const C = a + g;
        if (x = e.context(C), this.step(u, p, a, C, b, x, s, a === e.endPos()), g === 0 || this.ncap === 0 && this.matched) break;
        a += g, b = _, g = k, b !== -1 && (m = e.step(a + g), _ = m >> 3, k = m & 7);
        const E = u;
        u = p, p = E;
      }
      return this.freeQueue(p), this.matched;
    }
    step(e, a, s, l, u, p, m, b) {
      const g = this.re2.longest;
      for (let _ = 0; _ < e.size; _++) {
        let k = e.denseThreads[_];
        if (k === null) continue;
        if (g && this.matched && this.ncap > 0 && this.matchcap[0] < k.cap[0]) {
          this.freeThread(k);
          continue;
        }
        const x = k.inst;
        let C = !1;
        switch (x.op) {
          case sl.MATCH:
            if (m === Ia.ANCHOR_BOTH && !b) break;
            this.ncap > 0 && (!g || !this.matched || this.matchcap[1] < s) && (k.cap[1] = s, this.matchcap = k.cap.slice(0, this.ncap)), g || this.freeQueue(e, _ + 1), this.matched = !0;
            break;
          case sl.RUNE:
            C = x.matchRune(u);
            break;
          case sl.RUNE1:
            C = u === x.runes[0];
            break;
          case sl.RUNE_ANY:
            C = !0;
            break;
          case sl.RUNE_ANY_NOT_NL:
            C = u !== dr.CODES.get(`
`);
            break;
          default:
            throw new Error("bad inst");
        }
        C && (k = this.add(a, x.out, l, k.cap, p, k)), k !== null && (this.freeThread(k), e.denseThreads[_] = null);
      }
      e.clear();
    }
    add(e, a, s, l, u, p) {
      if (a === 0 || e.contains(a)) return p;
      const m = e.add(a),
        b = this.prog.inst[a];
      switch (b.op) {
        case sl.FAIL:
          break;
        case sl.ALT:
        case sl.ALT_MATCH:
          p = this.add(e, b.out, s, l, u, p), p = this.add(e, b.arg, s, l, u, p);
          break;
        case sl.EMPTY_WIDTH:
          (b.arg & ~u) === 0 && (p = this.add(e, b.out, s, l, u, p));
          break;
        case sl.NOP:
          p = this.add(e, b.out, s, l, u, p);
          break;
        case sl.CAPTURE:
          if (b.arg < this.ncap) {
            const g = l[b.arg];
            l[b.arg] = s, this.add(e, b.out, s, l, u, null), l[b.arg] = g;
          } else p = this.add(e, b.out, s, l, u, p);
          break;
        case sl.MATCH:
        case sl.RUNE:
        case sl.RUNE1:
        case sl.RUNE_ANY:
        case sl.RUNE_ANY_NOT_NL:
          p === null ? p = this.alloc(b) : p.inst = b, this.ncap > 0 && p.cap !== l && (p.cap = l.slice(0, this.ncap)), e.denseThreads[m] = p, p = null;
          break;
        default:
          throw new Error("unhandled");
      }
      return p;
    }
  };
i(Oei, "Machine");
var $nn = Oei,
  Inn = class Os {
    static isPseudoOp(e) {
      return e >= Os.Op.LEFT_PAREN;
    }
    static emptySubs() {
      return [];
    }
    static quoteIfHyphen(e) {
      return e === dr.CODES.get("-") ? "\\" : "";
    }
    static fromRegexp(e) {
      const a = new Os(e.op);
      return a.flags = e.flags, a.subs = e.subs, a.runes = e.runes, a.cap = e.cap, a.min = e.min, a.max = e.max, a.name = e.name, a.namedGroups = e.namedGroups, a;
    }
    constructor(e) {
      this.op = e, this.flags = 0, this.subs = Os.emptySubs(), this.runes = [], this.min = 0, this.max = 0, this.cap = 0, this.name = null, this.namedGroups = {};
    }
    reinit() {
      this.flags = 0, this.subs = Os.emptySubs(), this.runes = [], this.cap = 0, this.min = 0, this.max = 0, this.name = null, this.namedGroups = {};
    }
    toString() {
      return this.appendTo();
    }
    appendTo() {
      let e = "";
      switch (this.op) {
        case Os.Op.NO_MATCH:
          e += "[^\\x00-\\x{10FFFF}]";
          break;
        case Os.Op.EMPTY_MATCH:
          e += "(?:)";
          break;
        case Os.Op.STAR:
        case Os.Op.PLUS:
        case Os.Op.QUEST:
        case Os.Op.REPEAT:
          {
            const a = this.subs[0];
            switch (a.op > Os.Op.CAPTURE || a.op === Os.Op.LITERAL && a.runes.length > 1 ? e += `(?:${a.appendTo()})` : e += a.appendTo(), this.op) {
              case Os.Op.STAR:
                e += "*";
                break;
              case Os.Op.PLUS:
                e += "+";
                break;
              case Os.Op.QUEST:
                e += "?";
                break;
              case Os.Op.REPEAT:
                e += `{${this.min}`, this.min !== this.max && (e += ",", this.max >= 0 && (e += this.max)), e += "}";
                break;
            }
            (this.flags & Ia.NON_GREEDY) !== 0 && (e += "?");
            break;
          }
        case Os.Op.CONCAT:
          {
            for (let a of this.subs) a.op === Os.Op.ALTERNATE ? e += `(?:${a.appendTo()})` : e += a.appendTo();
            break;
          }
        case Os.Op.ALTERNATE:
          {
            let a = "";
            for (let s of this.subs) e += a, a = "|", e += s.appendTo();
            break;
          }
        case Os.Op.LITERAL:
          (this.flags & Ia.FOLD_CASE) !== 0 && (e += "(?i:");
          for (let a of this.runes) e += cu.escapeRune(a);
          (this.flags & Ia.FOLD_CASE) !== 0 && (e += ")");
          break;
        case Os.Op.ANY_CHAR_NOT_NL:
          e += "(?-s:.)";
          break;
        case Os.Op.ANY_CHAR:
          e += "(?s:.)";
          break;
        case Os.Op.CAPTURE:
          this.name === null || this.name.length === 0 ? e += "(" : e += `(?P<${this.name}>`, this.subs[0].op !== Os.Op.EMPTY_MATCH && (e += this.subs[0].appendTo()), e += ")";
          break;
        case Os.Op.BEGIN_TEXT:
          e += "\\A";
          break;
        case Os.Op.END_TEXT:
          (this.flags & Ia.WAS_DOLLAR) !== 0 ? e += "(?-m:$)" : e += "\\z";
          break;
        case Os.Op.BEGIN_LINE:
          e += "^";
          break;
        case Os.Op.END_LINE:
          e += "$";
          break;
        case Os.Op.WORD_BOUNDARY:
          e += "\\b";
          break;
        case Os.Op.NO_WORD_BOUNDARY:
          e += "\\B";
          break;
        case Os.Op.CHAR_CLASS:
          if (this.runes.length % 2 !== 0) {
            e += "[invalid char class]";
            break;
          }
          if (e += "[", this.runes.length === 0) e += "^\\x00-\\x{10FFFF}";else if (this.runes[0] === 0 && this.runes[this.runes.length - 1] === Lc.MAX_RUNE) {
            e += "^";
            for (let a = 1; a < this.runes.length - 1; a += 2) {
              const s = this.runes[a] + 1,
                l = this.runes[a + 1] - 1;
              e += Os.quoteIfHyphen(s), e += cu.escapeRune(s), s !== l && (e += "-", e += Os.quoteIfHyphen(l), e += cu.escapeRune(l));
            }
          } else for (let a = 0; a < this.runes.length; a += 2) {
            const s = this.runes[a],
              l = this.runes[a + 1];
            e += Os.quoteIfHyphen(s), e += cu.escapeRune(s), s !== l && (e += "-", e += Os.quoteIfHyphen(l), e += cu.escapeRune(l));
          }
          e += "]";
          break;
        default:
          e += this.op;
          break;
      }
      return e;
    }
    maxCap() {
      let e = 0;
      if (this.op === Os.Op.CAPTURE && (e = this.cap), this.subs !== null) for (let a of this.subs) {
        const s = a.maxCap();
        e < s && (e = s);
      }
      return e;
    }
    equals(e) {
      if (!(e !== null && e instanceof Os) || this.op !== e.op) return !1;
      switch (this.op) {
        case Os.Op.END_TEXT:
          {
            if ((this.flags & Ia.WAS_DOLLAR) !== (e.flags & Ia.WAS_DOLLAR)) return !1;
            break;
          }
        case Os.Op.LITERAL:
        case Os.Op.CHAR_CLASS:
          {
            if (this.runes === null && e.runes === null) break;
            if (this.runes === null || e.runes === null || this.runes.length !== e.runes.length) return !1;
            for (let a = 0; a < this.runes.length; a++) if (this.runes[a] !== e.runes[a]) return !1;
            break;
          }
        case Os.Op.ALTERNATE:
        case Os.Op.CONCAT:
          {
            if (this.subs.length !== e.subs.length) return !1;
            for (let a = 0; a < this.subs.length; ++a) if (!this.subs[a].equals(e.subs[a])) return !1;
            break;
          }
        case Os.Op.STAR:
        case Os.Op.PLUS:
        case Os.Op.QUEST:
          {
            if ((this.flags & Ia.NON_GREEDY) !== (e.flags & Ia.NON_GREEDY) || !this.subs[0].equals(e.subs[0])) return !1;
            break;
          }
        case Os.Op.REPEAT:
          {
            if ((this.flags & Ia.NON_GREEDY) !== (e.flags & Ia.NON_GREEDY) || this.min !== e.min || this.max !== e.max || !this.subs[0].equals(e.subs[0])) return !1;
            break;
          }
        case Os.Op.CAPTURE:
          {
            if (this.cap !== e.cap || (this.name === null ? e.name !== null : this.name !== e.name) || !this.subs[0].equals(e.subs[0])) return !1;
            break;
          }
      }
      return !0;
    }
  };
i(Inn, "Regexp"), Ye(Inn, "Op", vei(["NO_MATCH", "EMPTY_MATCH", "LITERAL", "CHAR_CLASS", "ANY_CHAR_NOT_NL", "ANY_CHAR", "BEGIN_LINE", "END_LINE", "BEGIN_TEXT", "END_TEXT", "WORD_BOUNDARY", "NO_WORD_BOUNDARY", "CAPTURE", "STAR", "PLUS", "QUEST", "REPEAT", "CONCAT", "ALTERNATE", "LEFT_PAREN", "VERTICAL_BAR"]));
var _r = Inn,
  zei = class {
    constructor() {
      this.inst = [], this.start = 0, this.numCap = 2;
    }
    getInst(e) {
      return this.inst[e];
    }
    numInst() {
      return this.inst.length;
    }
    addInst(e) {
      this.inst.push(new sl(e));
    }
    skipNop(e) {
      let a = this.inst[e];
      for (; a.op === sl.NOP || a.op === sl.CAPTURE;) a = this.inst[e], e = a.out;
      return a;
    }
    prefix() {
      let e = "",
        a = this.skipNop(this.start);
      if (!sl.isRuneOp(a.op) || a.runes.length !== 1) return [a.op === sl.MATCH, e];
      for (; sl.isRuneOp(a.op) && a.runes.length === 1 && (a.arg & Ia.FOLD_CASE) === 0;) e += String.fromCodePoint(a.runes[0]), a = this.skipNop(a.out);
      return [a.op === sl.MATCH, e];
    }
    startCond() {
      let e = 0,
        a = this.start;
      e: for (;;) {
        const s = this.inst[a];
        switch (s.op) {
          case sl.EMPTY_WIDTH:
            e |= s.arg;
            break;
          case sl.FAIL:
            return -1;
          case sl.CAPTURE:
          case sl.NOP:
            break;
          default:
            break e;
        }
        a = s.out;
      }
      return e;
    }
    next(e) {
      const a = this.inst[e >> 1];
      return (e & 1) === 0 ? a.out : a.arg;
    }
    patch(e, a) {
      for (; e !== 0;) {
        const s = this.inst[e >> 1];
        (e & 1) === 0 ? (e = s.out, s.out = a) : (e = s.arg, s.arg = a);
      }
    }
    append(e, a) {
      if (e === 0) return a;
      if (a === 0) return e;
      let s = e;
      for (;;) {
        const u = this.next(s);
        if (u === 0) break;
        s = u;
      }
      const l = this.inst[s >> 1];
      return (s & 1) === 0 ? l.out = a : l.arg = a, e;
    }
    toString() {
      let e = "";
      for (let a = 0; a < this.inst.length; a++) {
        const s = e.length;
        e += a, a === this.start && (e += "*"), e += "        ".substring(e.length - s), e += this.inst[a], e += `
`;
      }
      return e;
    }
  };
i(zei, "Prog");