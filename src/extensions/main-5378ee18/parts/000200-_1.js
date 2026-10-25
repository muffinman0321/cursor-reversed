class _1 {
        static MAX_RUNE = 1114111;
        static MAX_ASCII = 127;
        static MAX_LATIN1 = 255;
        static MAX_BMP = 65535;
        static MIN_FOLD = 65;
        static MAX_FOLD = 125251;
        static is32(e, t) {
          let r = 0,
            n = e.length;
          for (; r < n;) {
            const o = r + Math.floor((n - r) / 2),
              s = e.getLo(o),
              i = e.getHi(o);
            if (s <= t && t <= i) {
              return (t - s) % e.getStride(o) == 0;
            }
            t < s ? n = o : r = o + 1;
          }
          return !1;
        }
        static is(e, t) {
          if (t <= this.MAX_LATIN1) {
            for (let r = 0; r < e.length; r++) {
              if (t > e.getHi(r)) continue;
              const n = e.getLo(r);
              if (t < n) return !1;
              return (t - n) % e.getStride(r) == 0;
            }
            return !1;
          }
          return e.length > 0 && t >= e.getLo(0) && this.is32(e, t);
        }
        static isUpper(e) {
          if (e <= this.MAX_LATIN1) {
            const t = String.fromCodePoint(e);
            return t.toUpperCase() === t && t.toLowerCase() !== t;
          }
          return this.is(b1.Upper, e);
        }
        static isPrint(e) {
          return e <= this.MAX_LATIN1 ? e >= 32 && e < this.MAX_ASCII || e >= 161 && 173 !== e : this.is(b1.Print, e);
        }
        static simpleFold(e) {
          if (b1.CASE_ORBIT.has(e)) return b1.CASE_ORBIT.get(e);
          const t = v1.toLowerCase(e);
          return t !== e ? t : v1.toUpperCase(e);
        }
        static equalsIgnoreCase(e, t) {
          if (e < 0 || t < 0 || e === t) return !0;
          if (e <= this.MAX_ASCII && t <= this.MAX_ASCII) return v1.CODES.get("A") <= e && e <= v1.CODES.get("Z") && (e |= 32), v1.CODES.get("A") <= t && t <= v1.CODES.get("Z") && (t |= 32), e === t;
          for (let r = this.simpleFold(e); r !== e; r = this.simpleFold(r)) if (r === t) return !0;
          return !1;
        }
      }
      class S1 {
        static METACHARACTERS = "\\.+*?()|[]{}^$";
        static EMPTY_BEGIN_LINE = 1;
        static EMPTY_END_LINE = 2;
        static EMPTY_BEGIN_TEXT = 4;
        static EMPTY_END_TEXT = 8;
        static EMPTY_WORD_BOUNDARY = 16;
        static EMPTY_NO_WORD_BOUNDARY = 32;
        static EMPTY_ALL = -1;
        static emptyInts() {
          return [];
        }
        static isalnum(e) {
          return v1.CODES.get("0") <= e && e <= v1.CODES.get("9") || v1.CODES.get("a") <= e && e <= v1.CODES.get("z") || v1.CODES.get("A") <= e && e <= v1.CODES.get("Z");
        }
        static unhex(e) {
          return v1.CODES.get("0") <= e && e <= v1.CODES.get("9") ? e - v1.CODES.get("0") : v1.CODES.get("a") <= e && e <= v1.CODES.get("f") ? e - v1.CODES.get("a") + 10 : v1.CODES.get("A") <= e && e <= v1.CODES.get("F") ? e - v1.CODES.get("A") + 10 : -1;
        }
        static escapeRune(e) {
          let t = "";
          if (_1.isPrint(e)) this.METACHARACTERS.indexOf(String.fromCodePoint(e)) >= 0 && (t += "\\"), t += String.fromCodePoint(e);else switch (e) {
            case v1.CODES.get('"'):
              t += '\\"';
              break;
            case v1.CODES.get("\\"):
              t += "\\\\";
              break;
            case v1.CODES.get("\t"):
              t += "\\t";
              break;
            case v1.CODES.get("\n"):
              t += "\\n";
              break;
            case v1.CODES.get("\r"):
              t += "\\r";
              break;
            case v1.CODES.get("\b"):
              t += "\\b";
              break;
            case v1.CODES.get("\f"):
              t += "\\f";
              break;
            default:
              {
                let r = e.toString(16);
                e < 256 ? (t += "\\x", 1 === r.length && (t += "0"), t += r) : t += `\\x{${r}}`;
                break;
              }
          }
          return t;
        }
        static stringToRunes(e) {
          return String(e).split("").map(e => e.codePointAt(0));
        }
        static runeToString(e) {
          return String.fromCodePoint(e);
        }
        static isWordRune(e) {
          return v1.CODES.get("a") <= e && e <= v1.CODES.get("z") || v1.CODES.get("A") <= e && e <= v1.CODES.get("Z") || v1.CODES.get("0") <= e && e <= v1.CODES.get("9") || e === v1.CODES.get("_");
        }
        static emptyOpContext(e, t) {
          let r = 0;
          return e < 0 && (r |= this.EMPTY_BEGIN_TEXT | this.EMPTY_BEGIN_LINE), e === v1.CODES.get("\n") && (r |= this.EMPTY_BEGIN_LINE), t < 0 && (r |= this.EMPTY_END_TEXT | this.EMPTY_END_LINE), t === v1.CODES.get("\n") && (r |= this.EMPTY_END_LINE), this.isWordRune(e) !== this.isWordRune(t) ? r |= this.EMPTY_WORD_BOUNDARY : r |= this.EMPTY_NO_WORD_BOUNDARY, r;
        }
        static quoteMeta(e) {
          return e.split("").map(e => this.METACHARACTERS.indexOf(e) >= 0 ? `\\${e}` : e).join("");
        }
        static charCount(e) {
          return e > _1.MAX_BMP ? 2 : 1;
        }
        static stringToUtf8ByteArray(e) {
          if (globalThis.TextEncoder) return Array.from(new TextEncoder().encode(e));
          {
            let t = [],
              r = 0;
            for (let n = 0; n < e.length; n++) {
              let o = e.charCodeAt(n);
              o < 128 ? t[r++] = o : o < 2048 ? (t[r++] = o >> 6 | 192, t[r++] = 63 & o | 128) : 55296 == (64512 & o) && n + 1 < e.length && 56320 == (64512 & e.charCodeAt(n + 1)) ? (o = 65536 + ((1023 & o) << 10) + (1023 & e.charCodeAt(++n)), t[r++] = o >> 18 | 240, t[r++] = o >> 12 & 63 | 128, t[r++] = o >> 6 & 63 | 128, t[r++] = 63 & o | 128) : (t[r++] = o >> 12 | 224, t[r++] = o >> 6 & 63 | 128, t[r++] = 63 & o | 128);
            }
            return t;
          }
        }
        static utf8ByteArrayToString(e) {
          if (globalThis.TextDecoder) return new TextDecoder("utf-8").decode(new Uint8Array(e));
          {
            let t = [],
              r = 0,
              n = 0;
            for (; r < e.length;) {
              let o = e[r++];
              if (o < 128) t[n++] = String.fromCharCode(o);else if (o > 191 && o < 224) {
                let s = e[r++];
                t[n++] = String.fromCharCode((31 & o) << 6 | 63 & s);
              } else if (o > 239 && o < 365) {
                let s = ((7 & o) << 18 | (63 & e[r++]) << 12 | (63 & e[r++]) << 6 | 63 & e[r++]) - 65536;
                t[n++] = String.fromCharCode(55296 + (s >> 10)), t[n++] = String.fromCharCode(56320 + (1023 & s));
              } else {
                let s = e[r++],
                  i = e[r++];
                t[n++] = String.fromCharCode((15 & o) << 12 | (63 & s) << 6 | 63 & i);
              }
            }
            return t.join("");
          }
        }
      }
      const x1 = (e = [], t = 0) => {
        const r = {};
        for (let n = 0; n < e.length; n++) {
          const o = e[n],
            s = t + n;
          r[o] = s, r[s] = o;
        }
        return Object.freeze(r);
      };
      class k1 {
        static Encoding = x1(["UTF_16", "UTF_8"]);
        getEncoding() {
          throw Error("not implemented");
        }
        isUTF8Encoding() {
          return this.getEncoding() === k1.Encoding.UTF_8;
        }
        isUTF16Encoding() {
          return this.getEncoding() === k1.Encoding.UTF_16;
        }
      }
      class T1 extends k1 {
        constructor(e = null) {
          super(), this.bytes = e;
        }
        getEncoding() {
          return k1.Encoding.UTF_8;
        }
        asCharSequence() {
          return S1.utf8ByteArrayToString(this.bytes);
        }
        asBytes() {
          return this.bytes;
        }
        length() {
          return this.bytes.length;
        }
      }
      class E1 extends k1 {
        constructor(e = null) {
          super(), this.charSequence = e;
        }
        getEncoding() {
          return k1.Encoding.UTF_16;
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
      }
      class C1 {
        static utf16(e) {
          return new E1(e);
        }
        static utf8(e) {
          return Array.isArray(e) ? new T1(e) : new T1(S1.stringToUtf8ByteArray(e));
        }
      }
      class I1 extends Error {
        constructor(e) {
          super(e), this.name = "RE2JSException";
        }
      }
      class A1 extends I1 {
        constructor(e, t = null) {
          let r = `error parsing regexp: ${e}`;
          t && (r += `: \`${t}\``), super(r), this.name = "RE2JSSyntaxException", this.message = r, this.error = e, this.input = t;
        }
        getDescription() {
          return this.error;
        }
        getPattern() {
          return this.input;
        }
      }
      class P1 extends I1 {
        constructor(e) {
          super(e), this.name = "RE2JSCompileException";
        }
      }
      class M1 extends I1 {
        constructor(e) {
          super(e), this.name = "RE2JSGroupException";
        }
      }
      class R1 extends I1 {
        constructor(e) {
          super(e), this.name = "RE2JSFlagsException";
        }
      }
      class O1 {
        static quoteReplacement(e) {
          return e.indexOf("\\") < 0 && e.indexOf("$") < 0 ? e : e.split("").map(e => {
            const t = e.codePointAt(0);
            return t === v1.CODES["\\"] || t === v1.CODES.$ ? `\\${e}` : e;
          }).join("");
        }
        constructor(e, t) {
          if (null === e) throw new Error("pattern is null");
          this.patternInput = e;
          const r = this.patternInput.re2();
          this.patternGroupCount = r.numberOfCapturingGroups(), this.groups = [], this.namedGroups = r.namedGroups, this.numberOfInstructions = r.numberOfInstructions(), t instanceof k1 ? this.resetMatcherInput(t) : Array.isArray(t) ? this.resetMatcherInput(C1.utf8(t)) : this.resetMatcherInput(C1.utf16(t));
        }
        pattern() {
          return this.patternInput;
        }
        reset() {
          return this.matcherInputLength = this.matcherInput.length(), this.appendPos = 0, this.hasMatch = !1, this.hasGroups = !1, this.anchorFlag = 0, this;
        }
        resetMatcherInput(e) {
          if (null === e) throw new Error("input is null");
          return this.matcherInput = e, this.reset(), this;
        }
        start(e = 0) {
          if ("string" == typeof e) {
            const t = this.namedGroups[e];
            if (!Number.isFinite(t)) throw new M1(`group '${e}' not found`);
            e = t;
          }
          return this.loadGroup(e), this.groups[2 * e];
        }
        end(e = 0) {
          if ("string" == typeof e) {
            const t = this.namedGroups[e];
            if (!Number.isFinite(t)) throw new M1(`group '${e}' not found`);
            e = t;
          }
          return this.loadGroup(e), this.groups[2 * e + 1];
        }
        programSize() {
          return this.numberOfInstructions;
        }
        group(e = 0) {
          if ("string" == typeof e) {
            const t = this.namedGroups[e];
            if (!Number.isFinite(t)) throw new M1(`group '${e}' not found`);
            e = t;
          }
          const t = this.start(e),
            r = this.end(e);
          return t < 0 && r < 0 ? null : this.substring(t, r);
        }
        groupCount() {
          return this.patternGroupCount;
        }
        loadGroup(e) {
          if (e < 0 || e > this.patternGroupCount) throw new M1(`Group index out of bounds: ${e}`);
          if (!this.hasMatch) throw new M1("perhaps no match attempted");
          if (0 === e || this.hasGroups) return;
          let t = this.groups[1] + 1;
          t > this.matcherInputLength && (t = this.matcherInputLength);
          const r = this.patternInput.re2().matchMachineInput(this.matcherInput, this.groups[0], t, this.anchorFlag, 1 + this.patternGroupCount);
          if (!r[0]) throw new M1("inconsistency in matching group data");
          this.groups = r[1], this.hasGroups = !0;
        }
        matches() {
          return this.genMatch(0, y1.ANCHOR_BOTH);
        }
        lookingAt() {
          return this.genMatch(0, y1.ANCHOR_START);
        }
        find(e = null) {
          if (null !== e) {
            if (e < 0 || e > this.matcherInputLength) throw new M1(`start index out of bounds: ${e}`);
            return this.reset(), this.genMatch(e, 0);
          }
          return e = 0, this.hasMatch && (e = this.groups[1], this.groups[0] === this.groups[1] && e++), this.genMatch(e, y1.UNANCHORED);
        }
        genMatch(e, t) {
          const r = this.patternInput.re2().matchMachineInput(this.matcherInput, e, this.matcherInputLength, t, 1);
          return !!r[0] && (this.groups = r[1], this.hasMatch = !0, this.hasGroups = !1, this.anchorFlag = t, !0);
        }
        substring(e, t) {
          return this.matcherInput.isUTF8Encoding() ? S1.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e, t)) : this.matcherInput.asCharSequence().substring(e, t).toString();
        }
        inputLength() {
          return this.matcherInputLength;
        }
        appendReplacement(e, t = !1) {
          let r = "";
          const n = this.start(),
            o = this.end();
          return this.appendPos < n && (r += this.substring(this.appendPos, n)), this.appendPos = o, r += t ? this.appendReplacementInternalPerl(e) : this.appendReplacementInternal(e), r;
        }
        appendReplacementInternal(e) {
          let t = "",
            r = 0;
          const n = e.length;
          for (let o = 0; o < n - 1; o++) if (e.codePointAt(o) !== v1.CODES.get("\\")) {
            if (e.codePointAt(o) === v1.CODES.get("$")) {
              let s = e.codePointAt(o + 1);
              if (v1.CODES.get("0") <= s && s <= v1.CODES.get("9")) {
                let i = s - v1.CODES.get("0");
                for (r < o && (t += e.substring(r, o)), o += 2; o < n && (s = e.codePointAt(o), !(s < v1.CODES.get("0") || s > v1.CODES.get("9") || 10 * i + s - v1.CODES.get("0") > this.patternGroupCount)); o++) i = 10 * i + s - v1.CODES.get("0");
                if (i > this.patternGroupCount) throw new M1(`n > number of groups: ${i}`);
                const a = this.group(i);
                null !== a && (t += a), r = o, o--;
                continue;
              }
              if (s === v1.CODES.get("{")) {
                r < o && (t += e.substring(r, o)), o++;
                let n = o + 1;
                for (; n < e.length && e.codePointAt(n) !== v1.CODES.get("}") && e.codePointAt(n) !== v1.CODES.get(" ");) n++;
                if (n === e.length || e.codePointAt(n) !== v1.CODES.get("}")) throw new M1("named capture group is missing trailing '}'");
                const s = e.substring(o + 1, n);
                t += this.group(s), r = n + 1;
              }
            }
          } else r < o && (t += e.substring(r, o)), o++, r = o;
          return r < n && (t += e.substring(r, n)), t;
        }
        appendReplacementInternalPerl(e) {
          let t = "",
            r = 0;
          const n = e.length;
          for (let o = 0; o < n - 1; o++) if (e.codePointAt(o) === v1.CODES.get("$")) {
            let s = e.codePointAt(o + 1);
            if (v1.CODES.get("$") === s) {
              r < o && (t += e.substring(r, o)), t += "$", o++, r = o + 1;
              continue;
            }
            if (v1.CODES.get("&") === s) {
              r < o && (t += e.substring(r, o));
              const n = this.group(0);
              t += null !== n ? n : "$&", o++, r = o + 1;
              continue;
            }
            if (v1.CODES.get("1") <= s && s <= v1.CODES.get("9")) {
              let i = s - v1.CODES.get("0");
              for (r < o && (t += e.substring(r, o)), o += 2; o < n && (s = e.codePointAt(o), !(s < v1.CODES.get("0") || s > v1.CODES.get("9") || 10 * i + s - v1.CODES.get("0") > this.patternGroupCount)); o++) i = 10 * i + s - v1.CODES.get("0");
              if (i > this.patternGroupCount) {
                t += `$${i}`, r = o, o--;
                continue;
              }
              const a = this.group(i);
              null !== a && (t += a), r = o, o--;
              continue;
            }
            if (s === v1.CODES.get("<")) {
              r < o && (t += e.substring(r, o)), o++;
              let n = o + 1;
              for (; n < e.length && e.codePointAt(n) !== v1.CODES.get(">") && e.codePointAt(n) !== v1.CODES.get(" ");) n++;
              if (n === e.length || e.codePointAt(n) !== v1.CODES.get(">")) {
                t += e.substring(o - 1, n + 1), r = n + 1;
                continue;
              }
              const s = e.substring(o + 1, n);
              Object.prototype.hasOwnProperty.call(this.namedGroups, s) ? t += this.group(s) : t += `$<${s}>`, r = n + 1;
            }
          }
          return r < n && (t += e.substring(r, n)), t;
        }
        appendTail() {
          return this.substring(this.appendPos, this.matcherInputLength);
        }
        replaceAll(e, t = !1) {
          return this.replace(e, !0, t);
        }
        replaceFirst(e, t = !1) {
          return this.replace(e, !1, t);
        }
        replace(e, t = !0, r = !1) {
          let n = "";
          for (this.reset(); this.find() && (n += this.appendReplacement(e, r), t););
          return n += this.appendTail(), n;
        }
      }
      class D1 {
        static EOF() {
          return -8;
        }
        canCheckPrefix() {
          return !0;
        }
        endPos() {
          return this.end;
        }
      }
      class N1 extends D1 {
        constructor(e, t = 0, r = e.length) {
          super(), this.bytes = e, this.start = t, this.end = r;
        }
        step(e) {
          if ((e += this.start) >= this.end) return D1.EOF();
          let t = 255 & this.bytes[e++];
          return 128 & t ? 192 == (224 & t) ? (t &= 31, e >= this.end ? D1.EOF() : (t = t << 6 | 63 & this.bytes[e++], t << 3 | 2)) : 224 == (240 & t) ? (t &= 15, e + 1 >= this.end ? D1.EOF() : (t = t << 6 | 63 & this.bytes[e++], t = t << 6 | 63 & this.bytes[e++], t << 3 | 3)) : (t &= 7, e + 2 >= this.end ? D1.EOF() : (t = t << 6 | 63 & this.bytes[e++], t = t << 6 | 63 & this.bytes[e++], t = t << 6 | 63 & this.bytes[e++], t << 3 | 4)) : t << 3 | 1;
        }
        index(e, t) {
          t += this.start;
          const r = this.indexOf(this.bytes, e.prefixUTF8, t);
          return r < 0 ? r : r - t;
        }
        context(e) {
          let t = -1;
          if ((e += this.start) > this.start && e <= this.end) {
            let r = e - 1;
            if (t = this.bytes[r--], t >= 128) {
              let n = e - 4;
              for (n < this.start && (n = this.start); r >= n && 128 == (192 & this.bytes[r]);) r--;
              r < this.start && (r = this.start), t = this.step(r) >> 3;
            }
          }
          const r = e < this.end ? this.step(e) >> 3 : -1;
          return S1.emptyOpContext(t, r);
        }
        indexOf(e, t, r = 0) {
          let n = t.length;
          if (0 === n) return -1;
          let o = e.length;
          for (let s = r; s <= o - n; s++) for (let r = 0; r < n && e[s + r] === t[r]; r++) if (r === n - 1) return s;
          return -1;
        }
      }
      class F1 extends D1 {
        constructor(e, t = 0, r = e.length) {
          super(), this.charSequence = e, this.start = t, this.end = r;
        }
        step(e) {
          if ((e += this.start) < this.end) {
            const t = this.charSequence.codePointAt(e);
            return t << 3 | S1.charCount(t);
          }
          return D1.EOF();
        }
        index(e, t) {
          t += this.start;
          const r = this.charSequence.indexOf(e.prefix, t);
          return r < 0 ? r : r - t;
        }
        context(e) {
          const t = (e += this.start) > 0 && e <= this.charSequence.length ? this.charSequence.codePointAt(e - 1) : -1,
            r = e < this.charSequence.length ? this.charSequence.codePointAt(e) : -1;
          return S1.emptyOpContext(t, r);
        }
      }
      class L1 {
        static fromUTF8(e, t = 0, r = e.length) {
          return new N1(e, t, r);
        }
        static fromUTF16(e, t = 0, r = e.length) {
          return new F1(e, t, r);
        }
      }
      class U1 {
        static ALT = 1;
        static ALT_MATCH = 2;
        static CAPTURE = 3;
        static EMPTY_WIDTH = 4;
        static FAIL = 5;
        static MATCH = 6;
        static NOP = 7;
        static RUNE = 8;
        static RUNE1 = 9;
        static RUNE_ANY = 10;
        static RUNE_ANY_NOT_NL = 11;
        static isRuneOp(e) {
          return U1.RUNE <= e && e <= U1.RUNE_ANY_NOT_NL;
        }
        static escapeRunes(e) {
          let t = '"';
          for (let r of e) t += S1.escapeRune(r);
          return t += '"', t;
        }
        constructor(e) {
          this.op = e, this.out = 0, this.arg = 0, this.runes = [];
        }
        matchRune(e) {
          if (1 === this.runes.length) {
            const t = this.runes[0];
            return this.arg & y1.FOLD_CASE ? _1.equalsIgnoreCase(t, e) : e === t;
          }
          for (let t = 0; t < this.runes.length && t <= 8; t += 2) {
            if (e < this.runes[t]) return !1;
            if (e <= this.runes[t + 1]) return !0;
          }
          let t = 0,
            r = this.runes.length / 2 | 0;
          for (; t < r;) {
            const n = t + ((r - t) / 2 | 0);
            if (this.runes[2 * n] <= e) {
              if (e <= this.runes[2 * n + 1]) return !0;
              t = n + 1;
            } else r = n;
          }
          return !1;
        }
        toString() {
          switch (this.op) {
            case U1.ALT:
              return `alt -> ${this.out}, ${this.arg}`;
            case U1.ALT_MATCH:
              return `altmatch -> ${this.out}, ${this.arg}`;
            case U1.CAPTURE:
              return `cap ${this.arg} -> ${this.out}`;
            case U1.EMPTY_WIDTH:
              return `empty ${this.arg} -> ${this.out}`;
            case U1.MATCH:
              return "match";
            case U1.FAIL:
              return "fail";
            case U1.NOP:
              return `nop -> ${this.out}`;
            case U1.RUNE:
              return null === this.runes ? "rune <null>" : ["rune ", U1.escapeRunes(this.runes), this.arg & y1.FOLD_CASE ? "/i" : "", " -> ", this.out].join("");
            case U1.RUNE1:
              return `rune1 ${U1.escapeRunes(this.runes)} -> ${this.out}`;
            case U1.RUNE_ANY:
              return `any -> ${this.out}`;
            case U1.RUNE_ANY_NOT_NL:
              return `anynotnl -> ${this.out}`;
            default:
              throw new Error("unhandled case in Inst.toString");
          }
        }
      }
      class B1 {
        constructor() {
          this.inst = null, this.cap = [];
        }
      }
      class $1 {
        constructor() {
          this.sparse = [], this.densePcs = [], this.denseThreads = [], this.size = 0;
        }
        contains(e) {
          const t = this.sparse[e];
          return t < this.size && this.densePcs[t] === e;
        }
        isEmpty() {
          return 0 === this.size;
        }
        add(e) {
          const t = this.size++;
          return this.sparse[e] = t, this.denseThreads[t] = null, this.densePcs[t] = e, t;
        }
        clear() {
          this.sparse = [], this.densePcs = [], this.denseThreads = [], this.size = 0;
        }
        toString() {
          let e = "{";
          for (let t = 0; t < this.size; t++) 0 !== t && (e += ", "), e += this.densePcs[t];
          return e += "}", e;
        }
      }
      class q1 {
        static fromRE2(e) {
          const t = new q1();
          return t.prog = e.prog, t.re2 = e, t.q0 = new $1(t.prog.numInst()), t.q1 = new $1(t.prog.numInst()), t.pool = [], t.poolSize = 0, t.matched = !1, t.matchcap = Array(t.prog.numCap < 2 ? 2 : t.prog.numCap).fill(0), t.ncap = 0, t;
        }
        static fromMachine(e) {
          const t = new q1();
          return t.re2 = e.re2, t.prog = e.prog, t.q0 = e.q0, t.q1 = e.q1, t.pool = e.pool, t.poolSize = e.poolSize, t.matched = e.matched, t.matchcap = e.matchcap, t.ncap = e.ncap, t;
        }
        init(e) {
          this.ncap = e, e > this.matchcap.length ? this.initNewCap(e) : this.resetCap(e);
        }
        resetCap(e) {
          for (let t = 0; t < this.poolSize; t++) {
            this.pool[t].cap = Array(e).fill(0);
          }
        }
        initNewCap(e) {
          for (let t = 0; t < this.poolSize; t++) {
            this.pool[t].cap = Array(e).fill(0);
          }
          this.matchcap = Array(e).fill(0);
        }
        submatches() {
          return 0 === this.ncap ? S1.emptyInts() : this.matchcap.slice(0, this.ncap);
        }
        alloc(e) {
          let t;
          return this.poolSize > 0 ? (this.poolSize--, t = this.pool[this.poolSize]) : t = new B1(), t.inst = e, t;
        }
        freeQueue(e, t = 0) {
          const r = e.size - t,
            n = this.poolSize + r;
          this.pool.length < n && (this.pool = this.pool.slice(0, Math.max(2 * this.pool.length, n)));
          for (let r = t; r < e.size; r++) {
            const t = e.denseThreads[r];
            null !== t && (this.pool[this.poolSize] = t, this.poolSize++);
          }
          e.clear();
        }
        freeThread(e) {
          this.pool.length <= this.poolSize && (this.pool = this.pool.slice(0, 2 * this.pool.length)), this.pool[this.poolSize] = e, this.poolSize++;
        }
        match(e, t, r) {
          const n = this.re2.cond;
          if (n === S1.EMPTY_ALL) return !1;
          if ((r === y1.ANCHOR_START || r === y1.ANCHOR_BOTH) && 0 !== t) return !1;
          this.matched = !1, this.matchcap = Array(this.prog.numCap).fill(-1);
          let o,
            s = this.q0,
            i = this.q1,
            a = e.step(t),
            l = a >> 3,
            c = 7 & a,
            u = -1,
            d = 0;
          for (a !== D1.EOF() && (a = e.step(t + c), u = a >> 3, d = 7 & a), o = 0 === t ? S1.emptyOpContext(-1, l) : e.context(t);;) {
            if (s.isEmpty()) {
              if (n & S1.EMPTY_BEGIN_TEXT && 0 !== t) break;
              if (this.matched) break;
              if (0 !== this.re2.prefix.length && u !== this.re2.prefixRune && e.canCheckPrefix()) {
                const r = e.index(this.re2, t);
                if (r < 0) break;
                t += r, a = e.step(t), l = a >> 3, c = 7 & a, a = e.step(t + c), u = a >> 3, d = 7 & a;
              }
            }
            this.matched || 0 !== t && r !== y1.UNANCHORED || (this.ncap > 0 && (this.matchcap[0] = t), this.add(s, this.prog.start, t, this.matchcap, o, null));
            const p = t + c;
            if (o = e.context(p), this.step(s, i, t, p, l, o, r, t === e.endPos()), 0 === c) break;
            if (0 === this.ncap && this.matched) break;
            t += c, l = u, c = d, -1 !== l && (a = e.step(t + c), u = a >> 3, d = 7 & a);
            const h = s;
            s = i, i = h;
          }
          return this.freeQueue(i), this.matched;
        }
        step(e, t, r, n, o, s, i, a) {
          const l = this.re2.longest;
          for (let c = 0; c < e.size; c++) {
            let u = e.denseThreads[c];
            if (null === u) continue;
            if (l && this.matched && this.ncap > 0 && this.matchcap[0] < u.cap[0]) {
              this.freeThread(u);
              continue;
            }
            const d = u.inst;
            let p = !1;
            switch (d.op) {
              case U1.MATCH:
                if (i === y1.ANCHOR_BOTH && !a) break;
                this.ncap > 0 && (!l || !this.matched || this.matchcap[1] < r) && (u.cap[1] = r, this.matchcap = u.cap.slice(0, this.ncap)), l || this.freeQueue(e, c + 1), this.matched = !0;
                break;
              case U1.RUNE:
                p = d.matchRune(o);
                break;
              case U1.RUNE1:
                p = o === d.runes[0];
                break;
              case U1.RUNE_ANY:
                p = !0;
                break;
              case U1.RUNE_ANY_NOT_NL:
                p = o !== v1.CODES.get("\n");
                break;
              default:
                throw new Error("bad inst");
            }
            p && (u = this.add(t, d.out, n, u.cap, s, u)), null !== u && (this.freeThread(u), e.denseThreads[c] = null);
          }
          e.clear();
        }
        add(e, t, r, n, o, s) {
          if (0 === t) return s;
          if (e.contains(t)) return s;
          const i = e.add(t),
            a = this.prog.inst[t];
          switch (a.op) {
            case U1.FAIL:
              break;
            case U1.ALT:
            case U1.ALT_MATCH:
              s = this.add(e, a.out, r, n, o, s), s = this.add(e, a.arg, r, n, o, s);
              break;
            case U1.EMPTY_WIDTH:
              a.arg & ~o || (s = this.add(e, a.out, r, n, o, s));
              break;
            case U1.NOP:
              s = this.add(e, a.out, r, n, o, s);
              break;
            case U1.CAPTURE:
              if (a.arg < this.ncap) {
                const t = n[a.arg];
                n[a.arg] = r, this.add(e, a.out, r, n, o, null), n[a.arg] = t;
              } else s = this.add(e, a.out, r, n, o, s);
              break;
            case U1.MATCH:
            case U1.RUNE:
            case U1.RUNE1:
            case U1.RUNE_ANY:
            case U1.RUNE_ANY_NOT_NL:
              null === s ? s = this.alloc(a) : s.inst = a, this.ncap > 0 && s.cap !== n && (s.cap = n.slice(0, this.ncap)), e.denseThreads[i] = s, s = null;
              break;
            default:
              throw new Error("unhandled");
          }
          return s;
        }
      }