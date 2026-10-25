class se {
        static initTest(e) {
          const t = se.compile(e),
            r = new se(t.expr, t.prog, t.numSubexp, t.longest);
          return r.cond = t.cond, r.prefix = t.prefix, r.prefixUTF8 = t.prefixUTF8, r.prefixComplete = t.prefixComplete, r.prefixRune = t.prefixRune, r;
        }
        static compile(e) {
          return se.compileImpl(e, n.PERL, !1);
        }
        static compilePOSIX(e) {
          return se.compileImpl(e, n.POSIX, !0);
        }
        static compileImpl(e, t, r) {
          let n = re.parse(e, t);
          const s = n.maxCap();
          n = R.simplify(n);
          const o = J.compileRegexp(n),
            i = new se(e, o, s, r),
            [a, l] = o.prefix();
          return i.prefixComplete = a, i.prefix = l, i.prefixUTF8 = c.stringToUtf8ByteArray(i.prefix), i.prefix.length > 0 && (i.prefixRune = i.prefix.codePointAt(0)), i.namedGroups = n.namedGroups, i;
        }
        static match(e, t) {
          return se.compile(e).match(t);
        }
        constructor(e, t, r = 0, n = 0) {
          this.expr = e, this.prog = t, this.numSubexp = r, this.longest = n, this.cond = t.startCond(), this.prefix = null, this.prefixUTF8 = null, this.prefixComplete = !1, this.prefixRune = 0, this.pooled = new ne();
        }
        numberOfCapturingGroups() {
          return this.numSubexp;
        }
        numberOfInstructions() {
          return this.prog.numInst();
        }
        get() {
          let e;
          do {
            e = this.pooled.get();
          } while (e && !this.pooled.compareAndSet(e, e.next));
          return e;
        }
        reset() {
          this.pooled.set(null);
        }
        put(e, t) {
          let r = this.pooled.get();
          do {
            r = this.pooled.get(), !t && r && (e = C.fromMachine(e), t = !0), e.next !== r && (e.next = r);
          } while (!this.pooled.compareAndSet(r, e));
        }
        toString() {
          return this.expr;
        }
        doExecute(e, t, r, n) {
          let s = this.get(),
            o = !1;
          s ? null !== s.next && (s = C.fromMachine(s), o = !0) : (s = C.fromRE2(this), o = !0), s.init(n);
          const i = s.match(e, t, r) ? s.submatches() : null;
          return this.put(s, o), i;
        }
        match(e) {
          return null !== this.doExecute(k.fromUTF16(e), 0, n.UNANCHORED, 0);
        }
        matchWithGroup(e, t, r, n, s) {
          return e instanceof u || (e = m.utf16(e)), this.matchMachineInput(e, t, r, n, s);
        }
        matchMachineInput(e, t, r, n, s) {
          if (t > r) return [!1, null];
          const o = e.isUTF16Encoding() ? k.fromUTF16(e.asCharSequence(), 0, r) : k.fromUTF8(e.asBytes(), 0, r),
            i = this.doExecute(o, t, n, 2 * s);
          return null === i ? [!1, null] : [!0, i];
        }
        matchUTF8(e) {
          return null !== this.doExecute(k.fromUTF8(e), 0, n.UNANCHORED, 0);
        }
        replaceAll(e, t) {
          return this.replaceAllFunc(e, () => t, 2 * e.length + 1);
        }
        replaceFirst(e, t) {
          return this.replaceAllFunc(e, () => t, 1);
        }
        replaceAllFunc(e, t, r) {
          let s = 0,
            o = 0,
            i = "";
          const a = k.fromUTF16(e);
          let c = 0;
          for (; o <= e.length;) {
            const l = this.doExecute(a, o, n.UNANCHORED, 2);
            if (null === l || 0 === l.length) break;
            i += e.substring(s, l[0]), (l[1] > s || 0 === l[0]) && (i += t(e.substring(l[0], l[1])), c++), s = l[1];
            const u = 7 & a.step(o);
            if (o + u > l[1] ? o += u : o + 1 > l[1] ? o++ : o = l[1], c >= r) break;
          }
          return i += e.substring(s), i;
        }
        pad(e) {
          if (null === e) return null;
          let t = 2 * (1 + this.numSubexp);
          if (e.length < t) {
            let r = new Array(t).fill(-1);
            for (let t = 0; t < e.length; t++) r[t] = e[t];
            e = r;
          }
          return e;
        }
        allMatches(e, t, r = e => e) {
          let s = [];
          const o = e.endPos();
          t < 0 && (t = o + 1);
          let i = 0,
            a = 0,
            c = -1;
          for (; a < t && i <= o;) {
            const t = this.doExecute(e, i, n.UNANCHORED, this.prog.numCap);
            if (null === t || 0 === t.length) break;
            let l = !0;
            if (t[1] === i) {
              t[0] === c && (l = !1);
              const r = e.step(i);
              r < 0 ? i = o + 1 : i += 7 & r;
            } else i = t[1];
            c = t[1], l && (s.push(r(this.pad(t))), a++);
          }
          return s;
        }
        findUTF8(e) {
          const t = this.doExecute(k.fromUTF8(e), 0, n.UNANCHORED, 2);
          return null === t ? null : e.slice(t[0], t[1]);
        }
        findUTF8Index(e) {
          const t = this.doExecute(k.fromUTF8(e), 0, n.UNANCHORED, 2);
          return null === t ? null : t.slice(0, 2);
        }
        find(e) {
          const t = this.doExecute(k.fromUTF16(e), 0, n.UNANCHORED, 2);
          return null === t ? "" : e.substring(t[0], t[1]);
        }
        findIndex(e) {
          return this.doExecute(k.fromUTF16(e), 0, n.UNANCHORED, 2);
        }
        findUTF8Submatch(e) {
          const t = this.doExecute(k.fromUTF8(e), 0, n.UNANCHORED, this.prog.numCap);
          if (null === t) return null;
          const r = new Array(1 + this.numSubexp).fill(null);
          for (let n = 0; n < r.length; n++) 2 * n < t.length && t[2 * n] >= 0 && (r[n] = e.slice(t[2 * n], t[2 * n + 1]));
          return r;
        }
        findUTF8SubmatchIndex(e) {
          return this.pad(this.doExecute(k.fromUTF8(e), 0, n.UNANCHORED, this.prog.numCap));
        }
        findSubmatch(e) {
          const t = this.doExecute(k.fromUTF16(e), 0, n.UNANCHORED, this.prog.numCap);
          if (null === t) return null;
          const r = new Array(1 + this.numSubexp).fill(null);
          for (let n = 0; n < r.length; n++) 2 * n < t.length && t[2 * n] >= 0 && (r[n] = e.substring(t[2 * n], t[2 * n + 1]));
          return r;
        }
        findSubmatchIndex(e) {
          return this.pad(this.doExecute(k.fromUTF16(e), 0, n.UNANCHORED, this.prog.numCap));
        }
        findAllUTF8(e, t) {
          const r = this.allMatches(k.fromUTF8(e), t, t => e.slice(t[0], t[1]));
          return 0 === r.length ? null : r;
        }
        findAllUTF8Index(e, t) {
          const r = this.allMatches(k.fromUTF8(e), t, e => e.slice(0, 2));
          return 0 === r.length ? null : r;
        }
        findAll(e, t) {
          const r = this.allMatches(k.fromUTF16(e), t, t => e.substring(t[0], t[1]));
          return 0 === r.length ? null : r;
        }
        findAllIndex(e, t) {
          const r = this.allMatches(k.fromUTF16(e), t, e => e.slice(0, 2));
          return 0 === r.length ? null : r;
        }
        findAllUTF8Submatch(e, t) {
          const r = this.allMatches(k.fromUTF8(e), t, t => {
            let r = new Array(t.length / 2 | 0).fill(null);
            for (let n = 0; n < r.length; n++) t[2 * n] >= 0 && (r[n] = e.slice(t[2 * n], t[2 * n + 1]));
            return r;
          });
          return 0 === r.length ? null : r;
        }
        findAllUTF8SubmatchIndex(e, t) {
          const r = this.allMatches(k.fromUTF8(e), t);
          return 0 === r.length ? null : r;
        }
        findAllSubmatch(e, t) {
          const r = this.allMatches(k.fromUTF16(e), t, t => {
            let r = new Array(t.length / 2 | 0).fill(null);
            for (let n = 0; n < r.length; n++) t[2 * n] >= 0 && (r[n] = e.substring(t[2 * n], t[2 * n + 1]));
            return r;
          });
          return 0 === r.length ? null : r;
        }
        findAllSubmatchIndex(e, t) {
          const r = this.allMatches(k.fromUTF16(e), t);
          return 0 === r.length ? null : r;
        }
      }
      class oe {
        static isUpperCaseAlpha(e) {
          return "A" <= e && e <= "Z";
        }
        static isHexadecimal(e) {
          return "0" <= e && e <= "9" || "A" <= e && e <= "F" || "a" <= e && e <= "f";
        }
        static getUtf8CharSize(e) {
          const t = e.charCodeAt(0);
          return t < 128 ? 1 : t < 2048 ? 2 : t < 65536 ? 3 : 4;
        }
        static translate(e) {
          if ("string" != typeof e) return e;
          let t = "",
            r = !1,
            n = e.length;
          0 === n && (t = "(?:)", r = !0);
          let s = 0;
          for (; s < n;) {
            let o = e[s];
            if ("\\" === o) {
              if (s + 1 < n) switch (o = e[s + 1], o) {
                case "\\":
                  t += "\\\\", s += 2;
                  continue;
                case "c":
                  if (s + 2 < n) {
                    let n = e[s + 2];
                    if (oe.isUpperCaseAlpha(n)) {
                      t += "\\x", t += (n.charCodeAt(0) - 64 >> 4).toString(16).toUpperCase(), t += (n.charCodeAt(0) - 64 & 15).toString(16).toUpperCase(), s += 3, r = !0;
                      continue;
                    }
                  }
                  t += "\\c", s += 2;
                  continue;
                case "u":
                  if (s + 2 < n) {
                    let o = e[s + 2];
                    if (oe.isHexadecimal(o)) {
                      t += "\\x{" + o, s += 3;
                      for (let r = 0; r < 3 && s < n && (o = e[s], oe.isHexadecimal(o)); ++s, ++r) t += o;
                      t += "}", r = !0;
                      continue;
                    }
                    if ("{" === o) {
                      t += "\\x", s += 2, r = !0;
                      continue;
                    }
                  }
                  t += "\\u", s += 2;
                  continue;
                default:
                  {
                    t += "\\";
                    let r = oe.getUtf8CharSize(o);
                    t += e.substring(s + 1, s + 1 + r), s += r + 1;
                    continue;
                  }
              }
            } else {
              if ("/" === o) {
                t += "\\/", s += 1, r = !0;
                continue;
              }
              if ("(" === o && s + 2 < n && "?" === e[s + 1] && "<" === e[s + 2] && (s + 3 >= n || "=" !== e[s + 3] && "!" !== e[s + 3])) {
                t += "(?P<", s += 3, r = !0;
                continue;
              }
            }
            let i = oe.getUtf8CharSize(o);
            t += e.substring(s, s + i), s += i;
          }
          return r ? t : e;
        }
      }
      class ie {
        static CASE_INSENSITIVE = 1;
        static DOTALL = 2;
        static MULTILINE = 4;
        static DISABLE_UNICODE_GROUPS = 8;
        static LONGEST_MATCH = 16;
        static quote(e) {
          return c.quoteMeta(e);
        }
        static translateRegExp(e) {
          return oe.translate(e);
        }
        static compile(e, t = 0) {
          let r = e;
          if (t & ie.CASE_INSENSITIVE && (r = `(?i)${r}`), t & ie.DOTALL && (r = `(?s)${r}`), t & ie.MULTILINE && (r = `(?m)${r}`), t & ~(ie.MULTILINE | ie.DOTALL | ie.CASE_INSENSITIVE | ie.DISABLE_UNICODE_GROUPS | ie.LONGEST_MATCH)) throw new w("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH");
          let s = n.PERL;
          t & ie.DISABLE_UNICODE_GROUPS && (s &= -129);
          const o = new ie(e, t);
          return o.re2Input = se.compileImpl(r, s, !!(t & ie.LONGEST_MATCH)), o;
        }
        static matches(e, t) {
          return ie.compile(e).matcher(t).matches();
        }
        static initTest(e, t, r) {
          if (null == e) throw new Error("pattern is null");
          if (null == r) throw new Error("re2 is null");
          const n = new ie(e, t);
          return n.re2Input = r, n;
        }
        constructor(e, t) {
          this.patternInput = e, this.flagsInput = t;
        }
        reset() {
          this.re2Input.reset();
        }
        flags() {
          return this.flagsInput;
        }
        pattern() {
          return this.patternInput;
        }
        re2() {
          return this.re2Input;
        }
        matches(e) {
          return this.matcher(e).matches();
        }
        matcher(e) {
          return Array.isArray(e) && (e = m.utf8(e)), new v(this, e);
        }
        split(e, t = 0) {
          const r = this.matcher(e),
            n = [];
          let s = 0,
            o = 0;
          for (; r.find();) if (0 !== o || 0 !== r.end()) {
            if (t > 0 && n.length === t - 1) break;
            if (o === r.start()) {
              if (0 === t) {
                s += 1, o = r.end();
                continue;
              }
            } else for (; s > 0;) n.push(""), s -= 1;
            n.push(r.substring(o, r.start())), o = r.end();
          } else o = r.end();
          if (0 === t && o !== r.inputLength()) {
            for (; s > 0;) n.push(""), s -= 1;
            n.push(r.substring(o, r.inputLength()));
          }
          return 0 === t && 0 !== n.length || n.push(r.substring(o, r.inputLength())), n;
        }
        toString() {
          return this.patternInput;
        }
        programSize() {
          return this.re2Input.numberOfInstructions();
        }
        groupCount() {
          return this.re2Input.numberOfCapturingGroups();
        }
        namedGroups() {
          return this.re2Input.namedGroups;
        }
        equals(e) {
          return this === e || null !== e && this.constructor === e.constructor && this.flagsInput === e.flagsInput && this.patternInput === e.patternInput;
        }
      }