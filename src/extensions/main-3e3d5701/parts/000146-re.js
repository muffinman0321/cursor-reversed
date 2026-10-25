class re {
        static ERR_INTERNAL_ERROR = "regexp/syntax: internal error";
        static ERR_INVALID_CHAR_RANGE = "invalid character class range";
        static ERR_INVALID_ESCAPE = "invalid escape sequence";
        static ERR_INVALID_NAMED_CAPTURE = "invalid named capture";
        static ERR_INVALID_PERL_OP = "invalid or unsupported Perl syntax";
        static ERR_INVALID_REPEAT_OP = "invalid nested repetition operator";
        static ERR_INVALID_REPEAT_SIZE = "invalid repeat count";
        static ERR_MISSING_BRACKET = "missing closing ]";
        static ERR_MISSING_PAREN = "missing closing )";
        static ERR_MISSING_REPEAT_ARGUMENT = "missing argument to repetition operator";
        static ERR_TRAILING_BACKSLASH = "trailing backslash at end of expression";
        static ERR_DUPLICATE_NAMED_CAPTURE = "duplicate capture group name";
        static ERR_UNEXPECTED_PAREN = "unexpected )";
        static ERR_NESTING_DEPTH = "expression nests too deeply";
        static ERR_LARGE = "expression too large";
        static MAX_HEIGHT = 1e3;
        static MAX_SIZE = 3355443;
        static MAX_RUNES = 33554432;
        static ANY_TABLE = new o(new Uint32Array([0, a.MAX_RUNE, 1]));
        static unicodeTable(e) {
          return "Any" === e ? ee.of(re.ANY_TABLE, re.ANY_TABLE) : i.CATEGORIES.has(e) ? ee.of(i.CATEGORIES.get(e), i.FOLD_CATEGORIES.get(e)) : i.SCRIPTS.has(e) ? ee.of(i.SCRIPTS.get(e), i.FOLD_SCRIPT.get(e)) : null;
        }
        static minFoldRune(e) {
          if (e < a.MIN_FOLD || e > a.MAX_FOLD) return e;
          let t = e;
          const r = e;
          for (e = a.simpleFold(e); e !== r; e = a.simpleFold(e)) t > e && (t = e);
          return t;
        }
        static leadingRegexp(e) {
          if (e.op === C.Op.EMPTY_MATCH) return null;
          if (e.op === C.Op.CONCAT && e.subs.length > 0) {
            const t = e.subs[0];
            return t.op === C.Op.EMPTY_MATCH ? null : t;
          }
          return e;
        }
        static literalRegexp(e, t) {
          const r = new C(C.Op.LITERAL);
          return r.flags = t, r.runes = c.stringToRunes(e), r;
        }
        static parse(e, t) {
          return new re(e, t).parseInternal();
        }
        static parseRepeat(e) {
          const t = e.pos();
          if (!e.more() || !e.lookingAt("{")) return -1;
          e.skip(1);
          const r = re.parseInt(e);
          if (-1 === r) return -1;
          if (!e.more()) return -1;
          let n;
          if (e.lookingAt(",")) {
            if (e.skip(1), !e.more()) return -1;
            if (e.lookingAt("}")) n = -1;else if (-1 === (n = re.parseInt(e))) return -1;
          } else n = r;
          if (!e.more() || !e.lookingAt("}")) return -1;
          if (e.skip(1), r < 0 || r > 1e3 || -2 === n || n > 1e3 || n >= 0 && r > n) throw new f(re.ERR_INVALID_REPEAT_SIZE, e.from(t));
          return r << 16 | n & a.MAX_BMP;
        }
        static isValidCaptureName(e) {
          if (0 === e.length) return !1;
          for (let t = 0; t < e.length; t++) {
            const r = e.codePointAt(t);
            if (r !== s.CODES.get("_") && !c.isalnum(r)) return !1;
          }
          return !0;
        }
        static parseInt(e) {
          const t = e.pos();
          for (; e.more() && e.peek() >= s.CODES.get("0") && e.peek() <= s.CODES.get("9");) e.skip(1);
          const r = e.from(t);
          return 0 === r.length || r.length > 1 && r.codePointAt(0) === s.CODES.get("0") ? -1 : r.length > 8 ? -2 : parseFloat(r, 10);
        }
        static isCharClass(e) {
          return e.op === C.Op.LITERAL && 1 === e.runes.length || e.op === C.Op.CHAR_CLASS || e.op === C.Op.ANY_CHAR_NOT_NL || e.op === C.Op.ANY_CHAR;
        }
        static matchRune(e, t) {
          switch (e.op) {
            case C.Op.LITERAL:
              return 1 === e.runes.length && e.runes[0] === t;
            case C.Op.CHAR_CLASS:
              for (let r = 0; r < e.runes.length; r += 2) if (e.runes[r] <= t && t <= e.runes[r + 1]) return !0;
              return !1;
            case C.Op.ANY_CHAR_NOT_NL:
              return t !== s.CODES.get("\n");
            case C.Op.ANY_CHAR:
              return !0;
          }
          return !1;
        }
        static mergeCharClass(e, t) {
          switch (e.op) {
            case C.Op.ANY_CHAR:
              break;
            case C.Op.ANY_CHAR_NOT_NL:
              re.matchRune(t, s.CODES.get("\n")) && (e.op = C.Op.ANY_CHAR);
              break;
            case C.Op.CHAR_CLASS:
              t.op === C.Op.LITERAL ? e.runes = new Z(e.runes).appendLiteral(t.runes[0], t.flags).toArray() : e.runes = new Z(e.runes).appendClass(t.runes).toArray();
              break;
            case C.Op.LITERAL:
              if (t.runes[0] === e.runes[0] && t.flags === e.flags) break;
              e.op = C.Op.CHAR_CLASS, e.runes = new Z().appendLiteral(e.runes[0], e.flags).appendLiteral(t.runes[0], t.flags).toArray();
          }
        }
        static parseEscape(e) {
          const t = e.pos();
          if (e.skip(1), !e.more()) throw new f(re.ERR_TRAILING_BACKSLASH);
          let r = e.pop();
          e: switch (r) {
            case s.CODES.get("1"):
            case s.CODES.get("2"):
            case s.CODES.get("3"):
            case s.CODES.get("4"):
            case s.CODES.get("5"):
            case s.CODES.get("6"):
            case s.CODES.get("7"):
              if (!e.more() || e.peek() < s.CODES.get("0") || e.peek() > s.CODES.get("7")) break;
            case s.CODES.get("0"):
              {
                let t = r - s.CODES.get("0");
                for (let r = 1; r < 3 && !(!e.more() || e.peek() < s.CODES.get("0") || e.peek() > s.CODES.get("7")); r++) t = 8 * t + e.peek() - s.CODES.get("0"), e.skip(1);
                return t;
              }
            case s.CODES.get("x"):
              {
                if (!e.more()) break;
                if (r = e.pop(), r === s.CODES.get("{")) {
                  let t = 0,
                    n = 0;
                  for (;;) {
                    if (!e.more()) break e;
                    if (r = e.pop(), r === s.CODES.get("}")) break;
                    const o = c.unhex(r);
                    if (o < 0) break e;
                    if (n = 16 * n + o, n > a.MAX_RUNE) break e;
                    t++;
                  }
                  if (0 === t) break e;
                  return n;
                }
                const t = c.unhex(r);
                if (!e.more()) break;
                r = e.pop();
                const n = c.unhex(r);
                if (t < 0 || n < 0) break;
                return 16 * t + n;
              }
            case s.CODES.get("a"):
              return s.CODES.get("");
            case s.CODES.get("f"):
              return s.CODES.get("\f");
            case s.CODES.get("n"):
              return s.CODES.get("\n");
            case s.CODES.get("r"):
              return s.CODES.get("\r");
            case s.CODES.get("t"):
              return s.CODES.get("\t");
            case s.CODES.get("v"):
              return s.CODES.get("\v");
            default:
              if (r <= a.MAX_ASCII && !c.isalnum(r)) return r;
          }
          throw new f(re.ERR_INVALID_ESCAPE, e.from(t));
        }
        static parseClassChar(e, t) {
          if (!e.more()) throw new f(re.ERR_MISSING_BRACKET, e.from(t));
          return e.lookingAt("\\") ? re.parseEscape(e) : e.pop();
        }
        static concatRunes(e, t) {
          return [...e, ...t];
        }
        constructor(e, t = 0) {
          this.wholeRegexp = e, this.flags = t, this.numCap = 0, this.namedGroups = {}, this.stack = [], this.free = null, this.numRegexp = 0, this.numRunes = 0, this.repeats = 0, this.height = null, this.size = null;
        }
        newRegexp(e) {
          let t = this.free;
          return null !== t && null !== t.subs && t.subs.length > 0 ? (this.free = t.subs[0], t.reinit(), t.op = e) : (t = new C(e), this.numRegexp += 1), t;
        }
        reuse(e) {
          null !== this.height && Object.prototype.hasOwnProperty.call(this.height, e) && delete this.height[e], null !== e.subs && e.subs.length > 0 && (e.subs[0] = this.free), this.free = e;
        }
        checkLimits(e) {
          if (this.numRunes > re.MAX_RUNES) throw new f(re.ERR_LARGE);
          this.checkSize(e), this.checkHeight(e);
        }
        checkSize(e) {
          if (null === this.size) {
            if (0 === this.repeats && (this.repeats = 1), e.op === C.Op.REPEAT) {
              let t = e.max;
              -1 === t && (t = e.min), t <= 0 && (t = 1), t > re.MAX_SIZE / this.repeats ? this.repeats = re.MAX_SIZE : this.repeats *= t;
            }
            if (this.numRegexp < re.MAX_SIZE / this.repeats) return;
            this.size = {};
            for (let e of this.stack) this.checkSize(e);
          }
          if (this.calcSize(e, !0) > re.MAX_SIZE) throw new f(re.ERR_LARGE);
        }
        calcSize(e, t = !1) {
          if (!t && Object.prototype.hasOwnProperty.call(this.size, e)) return this.size[e];
          let r = 0;
          switch (e.op) {
            case C.Op.LITERAL:
              r = e.runes.length;
              break;
            case C.Op.CAPTURE:
            case C.Op.STAR:
              r = 2 + this.calcSize(e.subs[0]);
              break;
            case C.Op.PLUS:
            case C.Op.QUEST:
              r = 1 + this.calcSize(e.subs[0]);
              break;
            case C.Op.CONCAT:
              for (let t of e.subs) r += this.calcSize(t);
              break;
            case C.Op.ALTERNATE:
              for (let t of e.subs) r += this.calcSize(t);
              e.subs.length > 1 && (r = r + e.subs.length - 1);
              break;
            case C.Op.REPEAT:
              {
                let t = this.calcSize(e.subs[0]);
                if (-1 === e.max) {
                  r = 0 === e.min ? 2 + t : 1 + e.min * t;
                  break;
                }
                r = e.max * t + (e.max - e.min);
                break;
              }
          }
          return r = Math.max(1, r), this.size[e] = r, r;
        }
        checkHeight(e) {
          if (!(this.numRegexp < re.MAX_HEIGHT)) {
            if (null === this.height) {
              this.height = {};
              for (let e of this.stack) this.checkHeight(e);
            }
            if (this.calcHeight(e, !0) > re.MAX_HEIGHT) throw new f(re.ERR_NESTING_DEPTH);
          }
        }
        calcHeight(e, t = !1) {
          if (!t && Object.prototype.hasOwnProperty.call(this.height, e)) return this.height[e];
          let r = 1;
          for (let t of e.subs) {
            const e = this.calcHeight(t);
            r < 1 + e && (r = 1 + e);
          }
          return this.height[e] = r, r;
        }
        pop() {
          return this.stack.pop();
        }
        popToPseudo() {
          const e = this.stack.length;
          let t = e;
          for (; t > 0 && !C.isPseudoOp(this.stack[t - 1].op);) t--;
          const r = this.stack.slice(t, e);
          return this.stack = this.stack.slice(0, t), r;
        }
        push(e) {
          if (this.numRunes += e.runes.length, e.op === C.Op.CHAR_CLASS && 2 === e.runes.length && e.runes[0] === e.runes[1]) {
            if (this.maybeConcat(e.runes[0], -2 & this.flags)) return null;
            e.op = C.Op.LITERAL, e.runes = [e.runes[0]], e.flags = -2 & this.flags;
          } else if (e.op === C.Op.CHAR_CLASS && 4 === e.runes.length && e.runes[0] === e.runes[1] && e.runes[2] === e.runes[3] && a.simpleFold(e.runes[0]) === e.runes[2] && a.simpleFold(e.runes[2]) === e.runes[0] || e.op === C.Op.CHAR_CLASS && 2 === e.runes.length && e.runes[0] + 1 === e.runes[1] && a.simpleFold(e.runes[0]) === e.runes[1] && a.simpleFold(e.runes[1]) === e.runes[0]) {
            if (this.maybeConcat(e.runes[0], this.flags | n.FOLD_CASE)) return null;
            e.op = C.Op.LITERAL, e.runes = [e.runes[0]], e.flags = this.flags | n.FOLD_CASE;
          } else this.maybeConcat(-1, 0);
          return this.stack.push(e), this.checkLimits(e), e;
        }
        maybeConcat(e, t) {
          const r = this.stack.length;
          if (r < 2) return !1;
          const s = this.stack[r - 1],
            o = this.stack[r - 2];
          return s.op === C.Op.LITERAL && o.op === C.Op.LITERAL && (s.flags & n.FOLD_CASE) == (o.flags & n.FOLD_CASE) && (o.runes = re.concatRunes(o.runes, s.runes), e >= 0 ? (s.runes = [e], s.flags = t, !0) : (this.pop(), this.reuse(s), !1));
        }
        newLiteral(e, t) {
          const r = this.newRegexp(C.Op.LITERAL);
          return r.flags = t, t & n.FOLD_CASE && (e = re.minFoldRune(e)), r.runes = [e], r;
        }
        literal(e) {
          this.push(this.newLiteral(e, this.flags));
        }
        op(e) {
          const t = this.newRegexp(e);
          return t.flags = this.flags, this.push(t);
        }
        repeat(e, t, r, s, o, i) {
          let a = this.flags;
          if (a & n.PERL_X && (o.more() && o.lookingAt("?") && (o.skip(1), a ^= n.NON_GREEDY), -1 !== i)) throw new f(re.ERR_INVALID_REPEAT_OP, o.from(i));
          const c = this.stack.length;
          if (0 === c) throw new f(re.ERR_MISSING_REPEAT_ARGUMENT, o.from(s));
          const l = this.stack[c - 1];
          if (C.isPseudoOp(l.op)) throw new f(re.ERR_MISSING_REPEAT_ARGUMENT, o.from(s));
          const u = this.newRegexp(e);
          if (u.min = t, u.max = r, u.flags = a, u.subs = [l], this.stack[c - 1] = u, this.checkLimits(u), e === C.Op.REPEAT && (t >= 2 || r >= 2) && !this.repeatIsValid(u, 1e3)) throw new f(re.ERR_INVALID_REPEAT_SIZE, o.from(s));
        }
        repeatIsValid(e, t) {
          if (e.op === C.Op.REPEAT) {
            let r = e.max;
            if (0 === r) return !0;
            if (r < 0 && (r = e.min), r > t) return !1;
            r > 0 && (t = Math.trunc(t / r));
          }
          for (let r of e.subs) if (!this.repeatIsValid(r, t)) return !1;
          return !0;
        }
        concat() {
          this.maybeConcat(-1, 0);
          const e = this.popToPseudo();
          return 0 === e.length ? this.push(this.newRegexp(C.Op.EMPTY_MATCH)) : this.push(this.collapse(e, C.Op.CONCAT));
        }
        alternate() {
          const e = this.popToPseudo();
          return e.length > 0 && this.cleanAlt(e[e.length - 1]), 0 === e.length ? this.push(this.newRegexp(C.Op.NO_MATCH)) : this.push(this.collapse(e, C.Op.ALTERNATE));
        }
        cleanAlt(e) {
          e.op === C.Op.CHAR_CLASS && (e.runes = new Z(e.runes).cleanClass().toArray(), 2 === e.runes.length && 0 === e.runes[0] && e.runes[1] === a.MAX_RUNE ? (e.runes = [], e.op = C.Op.ANY_CHAR) : 4 === e.runes.length && 0 === e.runes[0] && e.runes[1] === s.CODES.get("\n") - 1 && e.runes[2] === s.CODES.get("\n") + 1 && e.runes[3] === a.MAX_RUNE && (e.runes = [], e.op = C.Op.ANY_CHAR_NOT_NL));
        }
        collapse(e, t) {
          if (1 === e.length) return e[0];
          let r = 0;
          for (let n of e) r += n.op === t ? n.subs.length : 1;
          let n = new Array(r).fill(null),
            s = 0;
          for (let r of e) r.op === t ? (n.splice(s, r.subs.length, ...r.subs), s += r.subs.length, this.reuse(r)) : n[s++] = r;
          let o = this.newRegexp(t);
          if (o.subs = n, t === C.Op.ALTERNATE && (o.subs = this.factor(o.subs), 1 === o.subs.length)) {
            const e = o;
            o = o.subs[0], this.reuse(e);
          }
          return o;
        }
        factor(e) {
          if (e.length < 2) return e;
          let t = 0,
            r = e.length,
            s = 0,
            o = null,
            i = 0,
            a = 0,
            c = 0;
          for (let l = 0; l <= r; l++) {
            let u = null,
              d = 0,
              p = 0;
            if (l < r) {
              let r = e[t + l];
              if (r.op === C.Op.CONCAT && r.subs.length > 0 && (r = r.subs[0]), r.op === C.Op.LITERAL && (u = r.runes, d = r.runes.length, p = r.flags & n.FOLD_CASE), p === a) {
                let e = 0;
                for (; e < i && e < d && o[e] === u[e];) e++;
                if (e > 0) {
                  i = e;
                  continue;
                }
              }
            }
            if (l === c) ;else if (l === c + 1) e[s++] = e[t + c];else {
              const r = this.newRegexp(C.Op.LITERAL);
              r.flags = a, r.runes = o.slice(0, i);
              for (let r = c; r < l; r++) e[t + r] = this.removeLeadingString(e[t + r], i), this.checkLimits(e[t + r]);
              const n = this.collapse(e.slice(t + c, t + l), C.Op.ALTERNATE),
                u = this.newRegexp(C.Op.CONCAT);
              u.subs = [r, n], e[s++] = u;
            }
            c = l, o = u, i = d, a = p;
          }
          r = s, t = 0, c = 0, s = 0;
          let l = null;
          for (let n = 0; n <= r; n++) {
            let o = null;
            if (!(n < r && (o = re.leadingRegexp(e[t + n]), null !== l && l.equals(o) && (re.isCharClass(l) || l.op === C.Op.REPEAT && l.min === l.max && re.isCharClass(l.subs[0]))))) {
              if (n === c) ;else if (n === c + 1) e[s++] = e[t + c];else {
                const r = l;
                for (let r = c; r < n; r++) {
                  const n = r !== c;
                  e[t + r] = this.removeLeadingRegexp(e[t + r], n), this.checkLimits(e[t + r]);
                }
                const o = this.collapse(e.slice(t + c, t + n), C.Op.ALTERNATE),
                  i = this.newRegexp(C.Op.CONCAT);
                i.subs = [r, o], e[s++] = i;
              }
              c = n, l = o;
            }
          }
          r = s, t = 0, c = 0, s = 0;
          for (let n = 0; n <= r; n++) if (!(n < r && re.isCharClass(e[t + n]))) {
            if (n === c) ;else if (n === c + 1) e[s++] = e[t + c];else {
              let r = c;
              for (let s = c + 1; s < n; s++) {
                const n = e[t + r],
                  o = e[t + s];
                (n.op < o.op || n.op === o.op && (null !== n.runes ? n.runes.length : 0) < (null !== o.runes ? o.runes.length : 0)) && (r = s);
              }
              const o = e[t + c];
              e[t + c] = e[t + r], e[t + r] = o;
              for (let r = c + 1; r < n; r++) re.mergeCharClass(e[t + c], e[t + r]), this.reuse(e[t + r]);
              this.cleanAlt(e[t + c]), e[s++] = e[t + c];
            }
            n < r && (e[s++] = e[t + n]), c = n + 1;
          }
          r = s, t = 0, c = 0, s = 0;
          for (let n = 0; n < r; ++n) n + 1 < r && e[t + n].op === C.Op.EMPTY_MATCH && e[t + n + 1].op === C.Op.EMPTY_MATCH || (e[s++] = e[t + n]);
          return r = s, t = 0, e.slice(t, r);
        }
        removeLeadingString(e, t) {
          if (e.op === C.Op.CONCAT && e.subs.length > 0) {
            const r = this.removeLeadingString(e.subs[0], t);
            if (e.subs[0] = r, r.op === C.Op.EMPTY_MATCH) switch (this.reuse(r), e.subs.length) {
              case 0:
              case 1:
                e.op = C.Op.EMPTY_MATCH, e.subs = null;
                break;
              case 2:
                {
                  const t = e;
                  e = e.subs[1], this.reuse(t);
                  break;
                }
              default:
                e.subs = e.subs.slice(1, e.subs.length);
            }
            return e;
          }
          return e.op === C.Op.LITERAL && (e.runes = e.runes.slice(t, e.runes.length), 0 === e.runes.length && (e.op = C.Op.EMPTY_MATCH)), e;
        }
        removeLeadingRegexp(e, t) {
          if (e.op === C.Op.CONCAT && e.subs.length > 0) {
            switch (t && this.reuse(e.subs[0]), e.subs = e.subs.slice(1, e.subs.length), e.subs.length) {
              case 0:
                e.op = C.Op.EMPTY_MATCH, e.subs = C.emptySubs();
                break;
              case 1:
                {
                  const t = e;
                  e = e.subs[0], this.reuse(t);
                  break;
                }
            }
            return e;
          }
          return t && this.reuse(e), this.newRegexp(C.Op.EMPTY_MATCH);
        }
        parseInternal() {
          if (this.flags & n.LITERAL) return re.literalRegexp(this.wholeRegexp, this.flags);
          let e = -1,
            t = -1,
            r = -1;
          const o = new te(this.wholeRegexp);
          for (; o.more();) {
            let i = -1;
            e: switch (o.peek()) {
              case s.CODES.get("("):
                if (this.flags & n.PERL_X && o.lookingAt("(?")) {
                  this.parsePerlFlags(o);
                  break;
                }
                this.op(C.Op.LEFT_PAREN).cap = ++this.numCap, o.skip(1);
                break;
              case s.CODES.get("|"):
                this.parseVerticalBar(), o.skip(1);
                break;
              case s.CODES.get(")"):
                this.parseRightParen(), o.skip(1);
                break;
              case s.CODES.get("^"):
                this.flags & n.ONE_LINE ? this.op(C.Op.BEGIN_TEXT) : this.op(C.Op.BEGIN_LINE), o.skip(1);
                break;
              case s.CODES.get("$"):
                this.flags & n.ONE_LINE ? this.op(C.Op.END_TEXT).flags |= n.WAS_DOLLAR : this.op(C.Op.END_LINE), o.skip(1);
                break;
              case s.CODES.get("."):
                this.flags & n.DOT_NL ? this.op(C.Op.ANY_CHAR) : this.op(C.Op.ANY_CHAR_NOT_NL), o.skip(1);
                break;
              case s.CODES.get("["):
                this.parseClass(o);
                break;
              case s.CODES.get("*"):
              case s.CODES.get("+"):
              case s.CODES.get("?"):
                {
                  i = o.pos();
                  let n = null;
                  switch (o.pop()) {
                    case s.CODES.get("*"):
                      n = C.Op.STAR;
                      break;
                    case s.CODES.get("+"):
                      n = C.Op.PLUS;
                      break;
                    case s.CODES.get("?"):
                      n = C.Op.QUEST;
                  }
                  this.repeat(n, t, r, i, o, e);
                  break;
                }
              case s.CODES.get("{"):
                {
                  i = o.pos();
                  const n = re.parseRepeat(o);
                  if (n < 0) {
                    o.rewindTo(i), this.literal(o.pop());
                    break;
                  }
                  t = n >> 16, r = (n & a.MAX_BMP) << 16 >> 16, this.repeat(C.Op.REPEAT, t, r, i, o, e);
                  break;
                }
              case s.CODES.get("\\"):
                {
                  const e = o.pos();
                  if (o.skip(1), this.flags & n.PERL_X && o.more()) {
                    switch (o.pop()) {
                      case s.CODES.get("A"):
                        this.op(C.Op.BEGIN_TEXT);
                        break e;
                      case s.CODES.get("b"):
                        this.op(C.Op.WORD_BOUNDARY);
                        break e;
                      case s.CODES.get("B"):
                        this.op(C.Op.NO_WORD_BOUNDARY);
                        break e;
                      case s.CODES.get("C"):
                        throw new f(re.ERR_INVALID_ESCAPE, "\\C");
                      case s.CODES.get("Q"):
                        {
                          let e = o.rest();
                          const t = e.indexOf("\\E");
                          t >= 0 && (e = e.substring(0, t)), o.skipString(e), o.skipString("\\E");
                          let r = 0;
                          for (; r < e.length;) {
                            const t = e.codePointAt(r);
                            this.literal(t), r += c.charCount(t);
                          }
                          break e;
                        }
                      case s.CODES.get("z"):
                        this.op(C.Op.END_TEXT);
                        break e;
                      default:
                        o.rewindTo(e);
                    }
                  }
                  const t = this.newRegexp(C.Op.CHAR_CLASS);
                  if (t.flags = this.flags, o.lookingAt("\\p") || o.lookingAt("\\P")) {
                    const e = new Z();
                    if (this.parseUnicodeClass(o, e)) {
                      t.runes = e.toArray(), this.push(t);
                      break e;
                    }
                  }
                  const r = new Z();
                  if (this.parsePerlClassEscape(o, r)) {
                    t.runes = r.toArray(), this.push(t);
                    break e;
                  }
                  o.rewindTo(e), this.reuse(t), this.literal(re.parseEscape(o));
                  break;
                }
              default:
                this.literal(o.pop());
            }
            e = i;
          }
          this.concat(), this.swapVerticalBar() && this.pop(), this.alternate();
          if (1 !== this.stack.length) throw new f(re.ERR_MISSING_PAREN, this.wholeRegexp);
          return this.stack[0].namedGroups = this.namedGroups, this.stack[0];
        }
        parsePerlFlags(e) {
          const t = e.pos(),
            r = e.rest();
          if (r.startsWith("(?P<") || r.startsWith("(?<")) {
            const t = "P" === r.charAt(2) ? 4 : 3,
              n = r.indexOf(">");
            if (n < 0) throw new f(re.ERR_INVALID_NAMED_CAPTURE, r);
            const s = r.substring(t, n);
            if (e.skipString(s), e.skip(t + 1), !re.isValidCaptureName(s)) throw new f(re.ERR_INVALID_NAMED_CAPTURE, r.substring(0, n + 1));
            const o = this.op(C.Op.LEFT_PAREN);
            if (o.cap = ++this.numCap, this.namedGroups[s]) throw new f(re.ERR_DUPLICATE_NAMED_CAPTURE, s);
            return this.namedGroups[s] = this.numCap, void (o.name = s);
          }
          e.skip(2);
          let o = this.flags,
            i = 1,
            a = !1;
          e: for (; e.more();) {
            const t = e.pop();
            switch (t) {
              case s.CODES.get("i"):
                o |= n.FOLD_CASE, a = !0;
                break;
              case s.CODES.get("m"):
                o &= -17, a = !0;
                break;
              case s.CODES.get("s"):
                o |= n.DOT_NL, a = !0;
                break;
              case s.CODES.get("U"):
                o |= n.NON_GREEDY, a = !0;
                break;
              case s.CODES.get("-"):
                if (i < 0) break e;
                i = -1, o = ~o, a = !1;
                break;
              case s.CODES.get(":"):
              case s.CODES.get(")"):
                if (i < 0) {
                  if (!a) break e;
                  o = ~o;
                }
                return t === s.CODES.get(":") && this.op(C.Op.LEFT_PAREN), void (this.flags = o);
              default:
                break e;
            }
          }
          throw new f(re.ERR_INVALID_PERL_OP, e.from(t));
        }
        parseVerticalBar() {
          this.concat(), this.swapVerticalBar() || this.op(C.Op.VERTICAL_BAR);
        }
        swapVerticalBar() {
          const e = this.stack.length;
          if (e >= 3 && this.stack[e - 2].op === C.Op.VERTICAL_BAR && re.isCharClass(this.stack[e - 1]) && re.isCharClass(this.stack[e - 3])) {
            let t = this.stack[e - 1],
              r = this.stack[e - 3];
            if (t.op > r.op) {
              const n = r;
              r = t, t = n, this.stack[e - 3] = r;
            }
            return re.mergeCharClass(r, t), this.reuse(t), this.pop(), !0;
          }
          if (e >= 2) {
            const t = this.stack[e - 1],
              r = this.stack[e - 2];
            if (r.op === C.Op.VERTICAL_BAR) return e >= 3 && this.cleanAlt(this.stack[e - 3]), this.stack[e - 2] = t, this.stack[e - 1] = r, !0;
          }
          return !1;
        }
        parseRightParen() {
          this.concat(), this.swapVerticalBar() && this.pop(), this.alternate();
          if (this.stack.length < 2) throw new f(re.ERR_UNEXPECTED_PAREN, this.wholeRegexp);
          const e = this.pop(),
            t = this.pop();
          if (t.op !== C.Op.LEFT_PAREN) throw new f(re.ERR_UNEXPECTED_PAREN, this.wholeRegexp);
          this.flags = t.flags, 0 === t.cap ? this.push(e) : (t.op = C.Op.CAPTURE, t.subs = [e], this.push(t));
        }
        parsePerlClassEscape(e, t) {
          const r = e.pos();
          if (!(this.flags & n.PERL_X && e.more() && e.pop() === s.CODES.get("\\") && e.more())) return !1;
          e.pop();
          const o = e.from(r),
            i = q.has(o) ? q.get(o) : null;
          return null !== i && (t.appendGroup(i, !!(this.flags & n.FOLD_CASE)), !0);
        }
        parseNamedClass(e, t) {
          const r = e.rest(),
            s = r.indexOf(":]");
          if (s < 0) return !1;
          const o = r.substring(0, s + 2);
          e.skipString(o);
          const i = X.has(o) ? X.get(o) : null;
          if (null === i) throw new f(re.ERR_INVALID_CHAR_RANGE, o);
          return t.appendGroup(i, !!(this.flags & n.FOLD_CASE)), !0;
        }
        parseUnicodeClass(e, t) {
          const r = e.pos();
          if (!(this.flags & n.UNICODE_GROUPS) || !e.lookingAt("\\p") && !e.lookingAt("\\P")) return !1;
          e.skip(1);
          let o,
            i = 1,
            a = e.pop();
          if (a === s.CODES.get("P") && (i = -1), !e.more()) throw e.rewindTo(r), new f(re.ERR_INVALID_CHAR_RANGE, e.rest());
          if (a = e.pop(), a !== s.CODES.get("{")) o = c.runeToString(a);else {
            const t = e.rest(),
              n = t.indexOf("}");
            if (n < 0) throw e.rewindTo(r), new f(re.ERR_INVALID_CHAR_RANGE, e.rest());
            o = t.substring(0, n), e.skipString(o), e.skip(1);
          }
          0 !== o.length && o.codePointAt(0) === s.CODES.get("^") && (i = 0 - i, o = o.substring(1));
          const l = re.unicodeTable(o);
          if (null === l) throw new f(re.ERR_INVALID_CHAR_RANGE, e.from(r));
          const u = l.first,
            d = l.second;
          if (this.flags & n.FOLD_CASE && null !== d) {
            const e = new Z().appendTable(u).appendTable(d).cleanClass().toArray();
            t.appendClassWithSign(e, i);
          } else t.appendTableWithSign(u, i);
          return !0;
        }
        parseClass(e) {
          const t = e.pos();
          e.skip(1);
          const r = this.newRegexp(C.Op.CHAR_CLASS);
          r.flags = this.flags;
          const o = new Z();
          let i = 1;
          e.more() && e.lookingAt("^") && (i = -1, e.skip(1), this.flags & n.CLASS_NL || o.appendRange(s.CODES.get("\n"), s.CODES.get("\n")));
          let a = !0;
          for (; !e.more() || e.peek() !== s.CODES.get("]") || a;) {
            if (e.more() && e.lookingAt("-") && !(this.flags & n.PERL_X) && !a) {
              const r = e.rest();
              if ("-" === r || !r.startsWith("-]")) throw e.rewindTo(t), new f(re.ERR_INVALID_CHAR_RANGE, e.rest());
            }
            a = !1;
            const r = e.pos();
            if (e.lookingAt("[:")) {
              if (this.parseNamedClass(e, o)) continue;
              e.rewindTo(r);
            }
            if (this.parseUnicodeClass(e, o)) continue;
            if (this.parsePerlClassEscape(e, o)) continue;
            e.rewindTo(r);
            const s = re.parseClassChar(e, t);
            let i = s;
            if (e.more() && e.lookingAt("-")) if (e.skip(1), e.more() && e.lookingAt("]")) e.skip(-1);else if (i = re.parseClassChar(e, t), i < s) throw new f(re.ERR_INVALID_CHAR_RANGE, e.from(r));
            this.flags & n.FOLD_CASE ? o.appendFoldedRange(s, i) : o.appendRange(s, i);
          }
          e.skip(1), o.cleanClass(), i < 0 && o.negateClass(), r.runes = o.toArray(), this.push(r);
        }
      }
      class ne {
        constructor(e) {
          this.value = e;
        }
        get() {
          return this.value;
        }
        set(e) {
          this.value = e;
        }
        compareAndSet(e, t) {
          return this.value === e && (this.value = t, !0);
        }
      }