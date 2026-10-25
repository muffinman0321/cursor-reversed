class a {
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
            const s = r + Math.floor((n - r) / 2),
              o = e.getLo(s),
              i = e.getHi(s);
            if (o <= t && t <= i) {
              return (t - o) % e.getStride(s) == 0;
            }
            t < o ? n = s : r = s + 1;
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
          return this.is(i.Upper, e);
        }
        static isPrint(e) {
          return e <= this.MAX_LATIN1 ? e >= 32 && e < this.MAX_ASCII || e >= 161 && 173 !== e : this.is(i.Print, e);
        }
        static simpleFold(e) {
          if (i.CASE_ORBIT.has(e)) return i.CASE_ORBIT.get(e);
          const t = s.toLowerCase(e);
          return t !== e ? t : s.toUpperCase(e);
        }
        static equalsIgnoreCase(e, t) {
          if (e < 0 || t < 0 || e === t) return !0;
          if (e <= this.MAX_ASCII && t <= this.MAX_ASCII) return s.CODES.get("A") <= e && e <= s.CODES.get("Z") && (e |= 32), s.CODES.get("A") <= t && t <= s.CODES.get("Z") && (t |= 32), e === t;
          for (let r = this.simpleFold(e); r !== e; r = this.simpleFold(r)) if (r === t) return !0;
          return !1;
        }
      }
      class c {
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
          return s.CODES.get("0") <= e && e <= s.CODES.get("9") || s.CODES.get("a") <= e && e <= s.CODES.get("z") || s.CODES.get("A") <= e && e <= s.CODES.get("Z");
        }
        static unhex(e) {
          return s.CODES.get("0") <= e && e <= s.CODES.get("9") ? e - s.CODES.get("0") : s.CODES.get("a") <= e && e <= s.CODES.get("f") ? e - s.CODES.get("a") + 10 : s.CODES.get("A") <= e && e <= s.CODES.get("F") ? e - s.CODES.get("A") + 10 : -1;
        }
        static escapeRune(e) {
          let t = "";
          if (a.isPrint(e)) this.METACHARACTERS.indexOf(String.fromCodePoint(e)) >= 0 && (t += "\\"), t += String.fromCodePoint(e);else switch (e) {
            case s.CODES.get('"'):
              t += '\\"';
              break;
            case s.CODES.get("\\"):
              t += "\\\\";
              break;
            case s.CODES.get("\t"):
              t += "\\t";
              break;
            case s.CODES.get("\n"):
              t += "\\n";
              break;
            case s.CODES.get("\r"):
              t += "\\r";
              break;
            case s.CODES.get("\b"):
              t += "\\b";
              break;
            case s.CODES.get("\f"):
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
          return s.CODES.get("a") <= e && e <= s.CODES.get("z") || s.CODES.get("A") <= e && e <= s.CODES.get("Z") || s.CODES.get("0") <= e && e <= s.CODES.get("9") || e === s.CODES.get("_");
        }
        static emptyOpContext(e, t) {
          let r = 0;
          return e < 0 && (r |= this.EMPTY_BEGIN_TEXT | this.EMPTY_BEGIN_LINE), e === s.CODES.get("\n") && (r |= this.EMPTY_BEGIN_LINE), t < 0 && (r |= this.EMPTY_END_TEXT | this.EMPTY_END_LINE), t === s.CODES.get("\n") && (r |= this.EMPTY_END_LINE), this.isWordRune(e) !== this.isWordRune(t) ? r |= this.EMPTY_WORD_BOUNDARY : r |= this.EMPTY_NO_WORD_BOUNDARY, r;
        }
        static quoteMeta(e) {
          return e.split("").map(e => this.METACHARACTERS.indexOf(e) >= 0 ? `\\${e}` : e).join("");
        }
        static charCount(e) {
          return e > a.MAX_BMP ? 2 : 1;
        }
        static stringToUtf8ByteArray(e) {
          if (globalThis.TextEncoder) return Array.from(new TextEncoder().encode(e));
          {
            let t = [],
              r = 0;
            for (let n = 0; n < e.length; n++) {
              let s = e.charCodeAt(n);
              s < 128 ? t[r++] = s : s < 2048 ? (t[r++] = s >> 6 | 192, t[r++] = 63 & s | 128) : 55296 == (64512 & s) && n + 1 < e.length && 56320 == (64512 & e.charCodeAt(n + 1)) ? (s = 65536 + ((1023 & s) << 10) + (1023 & e.charCodeAt(++n)), t[r++] = s >> 18 | 240, t[r++] = s >> 12 & 63 | 128, t[r++] = s >> 6 & 63 | 128, t[r++] = 63 & s | 128) : (t[r++] = s >> 12 | 224, t[r++] = s >> 6 & 63 | 128, t[r++] = 63 & s | 128);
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
              let s = e[r++];
              if (s < 128) t[n++] = String.fromCharCode(s);else if (s > 191 && s < 224) {
                let o = e[r++];
                t[n++] = String.fromCharCode((31 & s) << 6 | 63 & o);
              } else if (s > 239 && s < 365) {
                let o = ((7 & s) << 18 | (63 & e[r++]) << 12 | (63 & e[r++]) << 6 | 63 & e[r++]) - 65536;
                t[n++] = String.fromCharCode(55296 + (o >> 10)), t[n++] = String.fromCharCode(56320 + (1023 & o));
              } else {
                let o = e[r++],
                  i = e[r++];
                t[n++] = String.fromCharCode((15 & s) << 12 | (63 & o) << 6 | 63 & i);
              }
            }
            return t.join("");
          }
        }
      }
      const l = (e = [], t = 0) => {
        const r = {};
        for (let n = 0; n < e.length; n++) {
          const s = e[n],
            o = t + n;
          r[s] = o, r[o] = s;
        }
        return Object.freeze(r);
      };
      class u {
        static Encoding = l(["UTF_16", "UTF_8"]);
        getEncoding() {
          throw Error("not implemented");
        }
        isUTF8Encoding() {
          return this.getEncoding() === u.Encoding.UTF_8;
        }
        isUTF16Encoding() {
          return this.getEncoding() === u.Encoding.UTF_16;
        }
      }
      class d extends u {
        constructor(e = null) {
          super(), this.bytes = e;
        }
        getEncoding() {
          return u.Encoding.UTF_8;
        }
        asCharSequence() {
          return c.utf8ByteArrayToString(this.bytes);
        }
        asBytes() {
          return this.bytes;
        }
        length() {
          return this.bytes.length;
        }
      }
      class p extends u {
        constructor(e = null) {
          super(), this.charSequence = e;
        }
        getEncoding() {
          return u.Encoding.UTF_16;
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
      class m {
        static utf16(e) {
          return new p(e);
        }
        static utf8(e) {
          return Array.isArray(e) ? new d(e) : new d(c.stringToUtf8ByteArray(e));
        }
      }
      class h extends Error {
        constructor(e) {
          super(e), this.name = "RE2JSException";
        }
      }
      class f extends h {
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
      class g extends h {
        constructor(e) {
          super(e), this.name = "RE2JSCompileException";
        }
      }
      class y extends h {
        constructor(e) {
          super(e), this.name = "RE2JSGroupException";
        }
      }
      class w extends h {
        constructor(e) {
          super(e), this.name = "RE2JSFlagsException";
        }
      }
      class v {
        static quoteReplacement(e) {
          return e.indexOf("\\") < 0 && e.indexOf("$") < 0 ? e : e.split("").map(e => {
            const t = e.codePointAt(0);
            return t === s.CODES["\\"] || t === s.CODES.$ ? `\\${e}` : e;
          }).join("");
        }
        constructor(e, t) {
          if (null === e) throw new Error("pattern is null");
          this.patternInput = e;
          const r = this.patternInput.re2();
          this.patternGroupCount = r.numberOfCapturingGroups(), this.groups = [], this.namedGroups = r.namedGroups, this.numberOfInstructions = r.numberOfInstructions(), t instanceof u ? this.resetMatcherInput(t) : Array.isArray(t) ? this.resetMatcherInput(m.utf8(t)) : this.resetMatcherInput(m.utf16(t));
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
            if (!Number.isFinite(t)) throw new y(`group '${e}' not found`);
            e = t;
          }
          return this.loadGroup(e), this.groups[2 * e];
        }
        end(e = 0) {
          if ("string" == typeof e) {
            const t = this.namedGroups[e];
            if (!Number.isFinite(t)) throw new y(`group '${e}' not found`);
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
            if (!Number.isFinite(t)) throw new y(`group '${e}' not found`);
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
          if (e < 0 || e > this.patternGroupCount) throw new y(`Group index out of bounds: ${e}`);
          if (!this.hasMatch) throw new y("perhaps no match attempted");
          if (0 === e || this.hasGroups) return;
          let t = this.groups[1] + 1;
          t > this.matcherInputLength && (t = this.matcherInputLength);
          const r = this.patternInput.re2().matchMachineInput(this.matcherInput, this.groups[0], t, this.anchorFlag, 1 + this.patternGroupCount);
          if (!r[0]) throw new y("inconsistency in matching group data");
          this.groups = r[1], this.hasGroups = !0;
        }
        matches() {
          return this.genMatch(0, n.ANCHOR_BOTH);
        }
        lookingAt() {
          return this.genMatch(0, n.ANCHOR_START);
        }
        find(e = null) {
          if (null !== e) {
            if (e < 0 || e > this.matcherInputLength) throw new y(`start index out of bounds: ${e}`);
            return this.reset(), this.genMatch(e, 0);
          }
          return e = 0, this.hasMatch && (e = this.groups[1], this.groups[0] === this.groups[1] && e++), this.genMatch(e, n.UNANCHORED);
        }
        genMatch(e, t) {
          const r = this.patternInput.re2().matchMachineInput(this.matcherInput, e, this.matcherInputLength, t, 1);
          return !!r[0] && (this.groups = r[1], this.hasMatch = !0, this.hasGroups = !1, this.anchorFlag = t, !0);
        }
        substring(e, t) {
          return this.matcherInput.isUTF8Encoding() ? c.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e, t)) : this.matcherInput.asCharSequence().substring(e, t).toString();
        }
        inputLength() {
          return this.matcherInputLength;
        }
        appendReplacement(e, t = !1) {
          let r = "";
          const n = this.start(),
            s = this.end();
          return this.appendPos < n && (r += this.substring(this.appendPos, n)), this.appendPos = s, r += t ? this.appendReplacementInternalPerl(e) : this.appendReplacementInternal(e), r;
        }
        appendReplacementInternal(e) {
          let t = "",
            r = 0;
          const n = e.length;
          for (let o = 0; o < n - 1; o++) if (e.codePointAt(o) !== s.CODES.get("\\")) {
            if (e.codePointAt(o) === s.CODES.get("$")) {
              let i = e.codePointAt(o + 1);
              if (s.CODES.get("0") <= i && i <= s.CODES.get("9")) {
                let a = i - s.CODES.get("0");
                for (r < o && (t += e.substring(r, o)), o += 2; o < n && (i = e.codePointAt(o), !(i < s.CODES.get("0") || i > s.CODES.get("9") || 10 * a + i - s.CODES.get("0") > this.patternGroupCount)); o++) a = 10 * a + i - s.CODES.get("0");
                if (a > this.patternGroupCount) throw new y(`n > number of groups: ${a}`);
                const c = this.group(a);
                null !== c && (t += c), r = o, o--;
                continue;
              }
              if (i === s.CODES.get("{")) {
                r < o && (t += e.substring(r, o)), o++;
                let n = o + 1;
                for (; n < e.length && e.codePointAt(n) !== s.CODES.get("}") && e.codePointAt(n) !== s.CODES.get(" ");) n++;
                if (n === e.length || e.codePointAt(n) !== s.CODES.get("}")) throw new y("named capture group is missing trailing '}'");
                const i = e.substring(o + 1, n);
                t += this.group(i), r = n + 1;
              }
            }
          } else r < o && (t += e.substring(r, o)), o++, r = o;
          return r < n && (t += e.substring(r, n)), t;
        }
        appendReplacementInternalPerl(e) {
          let t = "",
            r = 0;
          const n = e.length;
          for (let o = 0; o < n - 1; o++) if (e.codePointAt(o) === s.CODES.get("$")) {
            let i = e.codePointAt(o + 1);
            if (s.CODES.get("$") === i) {
              r < o && (t += e.substring(r, o)), t += "$", o++, r = o + 1;
              continue;
            }
            if (s.CODES.get("&") === i) {
              r < o && (t += e.substring(r, o));
              const n = this.group(0);
              t += null !== n ? n : "$&", o++, r = o + 1;
              continue;
            }
            if (s.CODES.get("1") <= i && i <= s.CODES.get("9")) {
              let a = i - s.CODES.get("0");
              for (r < o && (t += e.substring(r, o)), o += 2; o < n && (i = e.codePointAt(o), !(i < s.CODES.get("0") || i > s.CODES.get("9") || 10 * a + i - s.CODES.get("0") > this.patternGroupCount)); o++) a = 10 * a + i - s.CODES.get("0");
              if (a > this.patternGroupCount) {
                t += `$${a}`, r = o, o--;
                continue;
              }
              const c = this.group(a);
              null !== c && (t += c), r = o, o--;
              continue;
            }
            if (i === s.CODES.get("<")) {
              r < o && (t += e.substring(r, o)), o++;
              let n = o + 1;
              for (; n < e.length && e.codePointAt(n) !== s.CODES.get(">") && e.codePointAt(n) !== s.CODES.get(" ");) n++;
              if (n === e.length || e.codePointAt(n) !== s.CODES.get(">")) {
                t += e.substring(o - 1, n + 1), r = n + 1;
                continue;
              }
              const i = e.substring(o + 1, n);
              Object.prototype.hasOwnProperty.call(this.namedGroups, i) ? t += this.group(i) : t += `$<${i}>`, r = n + 1;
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
      class _ {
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
      class b extends _ {
        constructor(e, t = 0, r = e.length) {
          super(), this.bytes = e, this.start = t, this.end = r;
        }
        step(e) {
          if ((e += this.start) >= this.end) return _.EOF();
          let t = 255 & this.bytes[e++];
          return 128 & t ? 192 == (224 & t) ? (t &= 31, e >= this.end ? _.EOF() : (t = t << 6 | 63 & this.bytes[e++], t << 3 | 2)) : 224 == (240 & t) ? (t &= 15, e + 1 >= this.end ? _.EOF() : (t = t << 6 | 63 & this.bytes[e++], t = t << 6 | 63 & this.bytes[e++], t << 3 | 3)) : (t &= 7, e + 2 >= this.end ? _.EOF() : (t = t << 6 | 63 & this.bytes[e++], t = t << 6 | 63 & this.bytes[e++], t = t << 6 | 63 & this.bytes[e++], t << 3 | 4)) : t << 3 | 1;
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
          return c.emptyOpContext(t, r);
        }
        indexOf(e, t, r = 0) {
          let n = t.length;
          if (0 === n) return -1;
          let s = e.length;
          for (let o = r; o <= s - n; o++) for (let r = 0; r < n && e[o + r] === t[r]; r++) if (r === n - 1) return o;
          return -1;
        }
      }
      class S extends _ {
        constructor(e, t = 0, r = e.length) {
          super(), this.charSequence = e, this.start = t, this.end = r;
        }
        step(e) {
          if ((e += this.start) < this.end) {
            const t = this.charSequence.codePointAt(e);
            return t << 3 | c.charCount(t);
          }
          return _.EOF();
        }
        index(e, t) {
          t += this.start;
          const r = this.charSequence.indexOf(e.prefix, t);
          return r < 0 ? r : r - t;
        }
        context(e) {
          const t = (e += this.start) > 0 && e <= this.charSequence.length ? this.charSequence.codePointAt(e - 1) : -1,
            r = e < this.charSequence.length ? this.charSequence.codePointAt(e) : -1;
          return c.emptyOpContext(t, r);
        }
      }
      class k {
        static fromUTF8(e, t = 0, r = e.length) {
          return new b(e, t, r);
        }
        static fromUTF16(e, t = 0, r = e.length) {
          return new S(e, t, r);
        }
      }
      class x {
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
          return x.RUNE <= e && e <= x.RUNE_ANY_NOT_NL;
        }
        static escapeRunes(e) {
          let t = '"';
          for (let r of e) t += c.escapeRune(r);
          return t += '"', t;
        }
        constructor(e) {
          this.op = e, this.out = 0, this.arg = 0, this.runes = [];
        }
        matchRune(e) {
          if (1 === this.runes.length) {
            const t = this.runes[0];
            return this.arg & n.FOLD_CASE ? a.equalsIgnoreCase(t, e) : e === t;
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
            case x.ALT:
              return `alt -> ${this.out}, ${this.arg}`;
            case x.ALT_MATCH:
              return `altmatch -> ${this.out}, ${this.arg}`;
            case x.CAPTURE:
              return `cap ${this.arg} -> ${this.out}`;
            case x.EMPTY_WIDTH:
              return `empty ${this.arg} -> ${this.out}`;
            case x.MATCH:
              return "match";
            case x.FAIL:
              return "fail";
            case x.NOP:
              return `nop -> ${this.out}`;
            case x.RUNE:
              return null === this.runes ? "rune <null>" : ["rune ", x.escapeRunes(this.runes), this.arg & n.FOLD_CASE ? "/i" : "", " -> ", this.out].join("");
            case x.RUNE1:
              return `rune1 ${x.escapeRunes(this.runes)} -> ${this.out}`;
            case x.RUNE_ANY:
              return `any -> ${this.out}`;
            case x.RUNE_ANY_NOT_NL:
              return `anynotnl -> ${this.out}`;
            default:
              throw new Error("unhandled case in Inst.toString");
          }
        }
      }
      class E {
        constructor() {
          this.inst = null, this.cap = [];
        }
      }
      class I {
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
      class T {
        static fromRE2(e) {
          const t = new T();
          return t.prog = e.prog, t.re2 = e, t.q0 = new I(t.prog.numInst()), t.q1 = new I(t.prog.numInst()), t.pool = [], t.poolSize = 0, t.matched = !1, t.matchcap = Array(t.prog.numCap < 2 ? 2 : t.prog.numCap).fill(0), t.ncap = 0, t;
        }
        static fromMachine(e) {
          const t = new T();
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
          return 0 === this.ncap ? c.emptyInts() : this.matchcap.slice(0, this.ncap);
        }
        alloc(e) {
          let t;
          return this.poolSize > 0 ? (this.poolSize--, t = this.pool[this.poolSize]) : t = new E(), t.inst = e, t;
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
          const s = this.re2.cond;
          if (s === c.EMPTY_ALL) return !1;
          if ((r === n.ANCHOR_START || r === n.ANCHOR_BOTH) && 0 !== t) return !1;
          this.matched = !1, this.matchcap = Array(this.prog.numCap).fill(-1);
          let o,
            i = this.q0,
            a = this.q1,
            l = e.step(t),
            u = l >> 3,
            d = 7 & l,
            p = -1,
            m = 0;
          for (l !== _.EOF() && (l = e.step(t + d), p = l >> 3, m = 7 & l), o = 0 === t ? c.emptyOpContext(-1, u) : e.context(t);;) {
            if (i.isEmpty()) {
              if (s & c.EMPTY_BEGIN_TEXT && 0 !== t) break;
              if (this.matched) break;
              if (0 !== this.re2.prefix.length && p !== this.re2.prefixRune && e.canCheckPrefix()) {
                const r = e.index(this.re2, t);
                if (r < 0) break;
                t += r, l = e.step(t), u = l >> 3, d = 7 & l, l = e.step(t + d), p = l >> 3, m = 7 & l;
              }
            }
            this.matched || 0 !== t && r !== n.UNANCHORED || (this.ncap > 0 && (this.matchcap[0] = t), this.add(i, this.prog.start, t, this.matchcap, o, null));
            const h = t + d;
            if (o = e.context(h), this.step(i, a, t, h, u, o, r, t === e.endPos()), 0 === d) break;
            if (0 === this.ncap && this.matched) break;
            t += d, u = p, d = m, -1 !== u && (l = e.step(t + d), p = l >> 3, m = 7 & l);
            const f = i;
            i = a, a = f;
          }
          return this.freeQueue(a), this.matched;
        }
        step(e, t, r, o, i, a, c, l) {
          const u = this.re2.longest;
          for (let d = 0; d < e.size; d++) {
            let p = e.denseThreads[d];
            if (null === p) continue;
            if (u && this.matched && this.ncap > 0 && this.matchcap[0] < p.cap[0]) {
              this.freeThread(p);
              continue;
            }
            const m = p.inst;
            let h = !1;
            switch (m.op) {
              case x.MATCH:
                if (c === n.ANCHOR_BOTH && !l) break;
                this.ncap > 0 && (!u || !this.matched || this.matchcap[1] < r) && (p.cap[1] = r, this.matchcap = p.cap.slice(0, this.ncap)), u || this.freeQueue(e, d + 1), this.matched = !0;
                break;
              case x.RUNE:
                h = m.matchRune(i);
                break;
              case x.RUNE1:
                h = i === m.runes[0];
                break;
              case x.RUNE_ANY:
                h = !0;
                break;
              case x.RUNE_ANY_NOT_NL:
                h = i !== s.CODES.get("\n");
                break;
              default:
                throw new Error("bad inst");
            }
            h && (p = this.add(t, m.out, o, p.cap, a, p)), null !== p && (this.freeThread(p), e.denseThreads[d] = null);
          }
          e.clear();
        }
        add(e, t, r, n, s, o) {
          if (0 === t) return o;
          if (e.contains(t)) return o;
          const i = e.add(t),
            a = this.prog.inst[t];
          switch (a.op) {
            case x.FAIL:
              break;
            case x.ALT:
            case x.ALT_MATCH:
              o = this.add(e, a.out, r, n, s, o), o = this.add(e, a.arg, r, n, s, o);
              break;
            case x.EMPTY_WIDTH:
              a.arg & ~s || (o = this.add(e, a.out, r, n, s, o));
              break;
            case x.NOP:
              o = this.add(e, a.out, r, n, s, o);
              break;
            case x.CAPTURE:
              if (a.arg < this.ncap) {
                const t = n[a.arg];
                n[a.arg] = r, this.add(e, a.out, r, n, s, null), n[a.arg] = t;
              } else o = this.add(e, a.out, r, n, s, o);
              break;
            case x.MATCH:
            case x.RUNE:
            case x.RUNE1:
            case x.RUNE_ANY:
            case x.RUNE_ANY_NOT_NL:
              null === o ? o = this.alloc(a) : o.inst = a, this.ncap > 0 && o.cap !== n && (o.cap = n.slice(0, this.ncap)), e.denseThreads[i] = o, o = null;
              break;
            default:
              throw new Error("unhandled");
          }
          return o;
        }
      }
      class C {
        static Op = l(["NO_MATCH", "EMPTY_MATCH", "LITERAL", "CHAR_CLASS", "ANY_CHAR_NOT_NL", "ANY_CHAR", "BEGIN_LINE", "END_LINE", "BEGIN_TEXT", "END_TEXT", "WORD_BOUNDARY", "NO_WORD_BOUNDARY", "CAPTURE", "STAR", "PLUS", "QUEST", "REPEAT", "CONCAT", "ALTERNATE", "LEFT_PAREN", "VERTICAL_BAR"]);
        static isPseudoOp(e) {
          return e >= C.Op.LEFT_PAREN;
        }
        static emptySubs() {
          return [];
        }
        static quoteIfHyphen(e) {
          return e === s.CODES.get("-") ? "\\" : "";
        }
        static fromRegexp(e) {
          const t = new C(e.op);
          return t.flags = e.flags, t.subs = e.subs, t.runes = e.runes, t.cap = e.cap, t.min = e.min, t.max = e.max, t.name = e.name, t.namedGroups = e.namedGroups, t;
        }
        constructor(e) {
          this.op = e, this.flags = 0, this.subs = C.emptySubs(), this.runes = [], this.min = 0, this.max = 0, this.cap = 0, this.name = null, this.namedGroups = {};
        }
        reinit() {
          this.flags = 0, this.subs = C.emptySubs(), this.runes = [], this.cap = 0, this.min = 0, this.max = 0, this.name = null, this.namedGroups = {};
        }
        toString() {
          return this.appendTo();
        }
        appendTo() {
          let e = "";
          switch (this.op) {
            case C.Op.NO_MATCH:
              e += "[^\\x00-\\x{10FFFF}]";
              break;
            case C.Op.EMPTY_MATCH:
              e += "(?:)";
              break;
            case C.Op.STAR:
            case C.Op.PLUS:
            case C.Op.QUEST:
            case C.Op.REPEAT:
              {
                const t = this.subs[0];
                switch (t.op > C.Op.CAPTURE || t.op === C.Op.LITERAL && t.runes.length > 1 ? e += `(?:${t.appendTo()})` : e += t.appendTo(), this.op) {
                  case C.Op.STAR:
                    e += "*";
                    break;
                  case C.Op.PLUS:
                    e += "+";
                    break;
                  case C.Op.QUEST:
                    e += "?";
                    break;
                  case C.Op.REPEAT:
                    e += `{${this.min}`, this.min !== this.max && (e += ",", this.max >= 0 && (e += this.max)), e += "}";
                }
                this.flags & n.NON_GREEDY && (e += "?");
                break;
              }
            case C.Op.CONCAT:
              for (let t of this.subs) t.op === C.Op.ALTERNATE ? e += `(?:${t.appendTo()})` : e += t.appendTo();
              break;
            case C.Op.ALTERNATE:
              {
                let t = "";
                for (let r of this.subs) e += t, t = "|", e += r.appendTo();
                break;
              }
            case C.Op.LITERAL:
              this.flags & n.FOLD_CASE && (e += "(?i:");
              for (let t of this.runes) e += c.escapeRune(t);
              this.flags & n.FOLD_CASE && (e += ")");
              break;
            case C.Op.ANY_CHAR_NOT_NL:
              e += "(?-s:.)";
              break;
            case C.Op.ANY_CHAR:
              e += "(?s:.)";
              break;
            case C.Op.CAPTURE:
              null === this.name || 0 === this.name.length ? e += "(" : e += `(?P<${this.name}>`, this.subs[0].op !== C.Op.EMPTY_MATCH && (e += this.subs[0].appendTo()), e += ")";
              break;
            case C.Op.BEGIN_TEXT:
              e += "\\A";
              break;
            case C.Op.END_TEXT:
              this.flags & n.WAS_DOLLAR ? e += "(?-m:$)" : e += "\\z";
              break;
            case C.Op.BEGIN_LINE:
              e += "^";
              break;
            case C.Op.END_LINE:
              e += "$";
              break;
            case C.Op.WORD_BOUNDARY:
              e += "\\b";
              break;
            case C.Op.NO_WORD_BOUNDARY:
              e += "\\B";
              break;
            case C.Op.CHAR_CLASS:
              if (this.runes.length % 2 != 0) {
                e += "[invalid char class]";
                break;
              }
              if (e += "[", 0 === this.runes.length) e += "^\\x00-\\x{10FFFF}";else if (0 === this.runes[0] && this.runes[this.runes.length - 1] === a.MAX_RUNE) {
                e += "^";
                for (let t = 1; t < this.runes.length - 1; t += 2) {
                  const r = this.runes[t] + 1,
                    n = this.runes[t + 1] - 1;
                  e += C.quoteIfHyphen(r), e += c.escapeRune(r), r !== n && (e += "-", e += C.quoteIfHyphen(n), e += c.escapeRune(n));
                }
              } else for (let t = 0; t < this.runes.length; t += 2) {
                const r = this.runes[t],
                  n = this.runes[t + 1];
                e += C.quoteIfHyphen(r), e += c.escapeRune(r), r !== n && (e += "-", e += C.quoteIfHyphen(n), e += c.escapeRune(n));
              }
              e += "]";
              break;
            default:
              e += this.op;
          }
          return e;
        }
        maxCap() {
          let e = 0;
          if (this.op === C.Op.CAPTURE && (e = this.cap), null !== this.subs) for (let t of this.subs) {
            const r = t.maxCap();
            e < r && (e = r);
          }
          return e;
        }
        equals(e) {
          if (!(null !== e && e instanceof C)) return !1;
          if (this.op !== e.op) return !1;
          switch (this.op) {
            case C.Op.END_TEXT:
              if ((this.flags & n.WAS_DOLLAR) != (e.flags & n.WAS_DOLLAR)) return !1;
              break;
            case C.Op.LITERAL:
            case C.Op.CHAR_CLASS:
              if (null === this.runes && null === e.runes) break;
              if (null === this.runes || null === e.runes) return !1;
              if (this.runes.length !== e.runes.length) return !1;
              for (let t = 0; t < this.runes.length; t++) if (this.runes[t] !== e.runes[t]) return !1;
              break;
            case C.Op.ALTERNATE:
            case C.Op.CONCAT:
              if (this.subs.length !== e.subs.length) return !1;
              for (let t = 0; t < this.subs.length; ++t) if (!this.subs[t].equals(e.subs[t])) return !1;
              break;
            case C.Op.STAR:
            case C.Op.PLUS:
            case C.Op.QUEST:
              if ((this.flags & n.NON_GREEDY) != (e.flags & n.NON_GREEDY) || !this.subs[0].equals(e.subs[0])) return !1;
              break;
            case C.Op.REPEAT:
              if ((this.flags & n.NON_GREEDY) != (e.flags & n.NON_GREEDY) || this.min !== e.min || this.max !== e.max || !this.subs[0].equals(e.subs[0])) return !1;
              break;
            case C.Op.CAPTURE:
              if (this.cap !== e.cap || (null === this.name ? null !== e.name : this.name !== e.name) || !this.subs[0].equals(e.subs[0])) return !1;
          }
          return !0;
        }
      }