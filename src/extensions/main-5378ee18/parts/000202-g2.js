class g2 {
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
        static ANY_TABLE = new w1(new Uint32Array([0, _1.MAX_RUNE, 1]));
        static unicodeTable(e) {
          return "Any" === e ? m2.of(g2.ANY_TABLE, g2.ANY_TABLE) : b1.CATEGORIES.has(e) ? m2.of(b1.CATEGORIES.get(e), b1.FOLD_CATEGORIES.get(e)) : b1.SCRIPTS.has(e) ? m2.of(b1.SCRIPTS.get(e), b1.FOLD_SCRIPT.get(e)) : null;
        }
        static minFoldRune(e) {
          if (e < _1.MIN_FOLD || e > _1.MAX_FOLD) return e;
          let t = e;
          const r = e;
          for (e = _1.simpleFold(e); e !== r; e = _1.simpleFold(e)) t > e && (t = e);
          return t;
        }
        static leadingRegexp(e) {
          if (e.op === j1.Op.EMPTY_MATCH) return null;
          if (e.op === j1.Op.CONCAT && e.subs.length > 0) {
            const t = e.subs[0];
            return t.op === j1.Op.EMPTY_MATCH ? null : t;
          }
          return e;
        }
        static literalRegexp(e, t) {
          const r = new j1(j1.Op.LITERAL);
          return r.flags = t, r.runes = S1.stringToRunes(e), r;
        }
        static parse(e, t) {
          return new g2(e, t).parseInternal();
        }
        static parseRepeat(e) {
          const t = e.pos();
          if (!e.more() || !e.lookingAt("{")) return -1;
          e.skip(1);
          const r = g2.parseInt(e);
          if (-1 === r) return -1;
          if (!e.more()) return -1;
          let n;
          if (e.lookingAt(",")) {
            if (e.skip(1), !e.more()) return -1;
            if (e.lookingAt("}")) n = -1;else if (-1 === (n = g2.parseInt(e))) return -1;
          } else n = r;
          if (!e.more() || !e.lookingAt("}")) return -1;
          if (e.skip(1), r < 0 || r > 1e3 || -2 === n || n > 1e3 || n >= 0 && r > n) throw new A1(g2.ERR_INVALID_REPEAT_SIZE, e.from(t));
          return r << 16 | n & _1.MAX_BMP;
        }
        static isValidCaptureName(e) {
          if (0 === e.length) return !1;
          for (let t = 0; t < e.length; t++) {
            const r = e.codePointAt(t);
            if (r !== v1.CODES.get("_") && !S1.isalnum(r)) return !1;
          }
          return !0;
        }
        static parseInt(e) {
          const t = e.pos();
          for (; e.more() && e.peek() >= v1.CODES.get("0") && e.peek() <= v1.CODES.get("9");) e.skip(1);
          const r = e.from(t);
          return 0 === r.length || r.length > 1 && r.codePointAt(0) === v1.CODES.get("0") ? -1 : r.length > 8 ? -2 : parseFloat(r, 10);
        }
        static isCharClass(e) {
          return e.op === j1.Op.LITERAL && 1 === e.runes.length || e.op === j1.Op.CHAR_CLASS || e.op === j1.Op.ANY_CHAR_NOT_NL || e.op === j1.Op.ANY_CHAR;
        }
        static matchRune(e, t) {
          switch (e.op) {
            case j1.Op.LITERAL:
              return 1 === e.runes.length && e.runes[0] === t;
            case j1.Op.CHAR_CLASS:
              for (let r = 0; r < e.runes.length; r += 2) if (e.runes[r] <= t && t <= e.runes[r + 1]) return !0;
              return !1;
            case j1.Op.ANY_CHAR_NOT_NL:
              return t !== v1.CODES.get("\n");
            case j1.Op.ANY_CHAR:
              return !0;
          }
          return !1;
        }
        static mergeCharClass(e, t) {
          switch (e.op) {
            case j1.Op.ANY_CHAR:
              break;
            case j1.Op.ANY_CHAR_NOT_NL:
              g2.matchRune(t, v1.CODES.get("\n")) && (e.op = j1.Op.ANY_CHAR);
              break;
            case j1.Op.CHAR_CLASS:
              t.op === j1.Op.LITERAL ? e.runes = new h2(e.runes).appendLiteral(t.runes[0], t.flags).toArray() : e.runes = new h2(e.runes).appendClass(t.runes).toArray();
              break;
            case j1.Op.LITERAL:
              if (t.runes[0] === e.runes[0] && t.flags === e.flags) break;
              e.op = j1.Op.CHAR_CLASS, e.runes = new h2().appendLiteral(e.runes[0], e.flags).appendLiteral(t.runes[0], t.flags).toArray();
          }
        }
        static parseEscape(e) {
          const t = e.pos();
          if (e.skip(1), !e.more()) throw new A1(g2.ERR_TRAILING_BACKSLASH);
          let r = e.pop();
          e: switch (r) {
            case v1.CODES.get("1"):
            case v1.CODES.get("2"):
            case v1.CODES.get("3"):
            case v1.CODES.get("4"):
            case v1.CODES.get("5"):
            case v1.CODES.get("6"):
            case v1.CODES.get("7"):
              if (!e.more() || e.peek() < v1.CODES.get("0") || e.peek() > v1.CODES.get("7")) break;
            case v1.CODES.get("0"):
              {
                let t = r - v1.CODES.get("0");
                for (let r = 1; r < 3 && !(!e.more() || e.peek() < v1.CODES.get("0") || e.peek() > v1.CODES.get("7")); r++) t = 8 * t + e.peek() - v1.CODES.get("0"), e.skip(1);
                return t;
              }
            case v1.CODES.get("x"):
              {
                if (!e.more()) break;
                if (r = e.pop(), r === v1.CODES.get("{")) {
                  let t = 0,
                    n = 0;
                  for (;;) {
                    if (!e.more()) break e;
                    if (r = e.pop(), r === v1.CODES.get("}")) break;
                    const o = S1.unhex(r);
                    if (o < 0) break e;
                    if (n = 16 * n + o, n > _1.MAX_RUNE) break e;
                    t++;
                  }
                  if (0 === t) break e;
                  return n;
                }
                const t = S1.unhex(r);
                if (!e.more()) break;
                r = e.pop();
                const n = S1.unhex(r);
                if (t < 0 || n < 0) break;
                return 16 * t + n;
              }
            case v1.CODES.get("a"):
              return v1.CODES.get("");
            case v1.CODES.get("f"):
              return v1.CODES.get("\f");
            case v1.CODES.get("n"):
              return v1.CODES.get("\n");
            case v1.CODES.get("r"):
              return v1.CODES.get("\r");
            case v1.CODES.get("t"):
              return v1.CODES.get("\t");
            case v1.CODES.get("v"):
              return v1.CODES.get("\v");
            default:
              if (r <= _1.MAX_ASCII && !S1.isalnum(r)) return r;
          }
          throw new A1(g2.ERR_INVALID_ESCAPE, e.from(t));
        }
        static parseClassChar(e, t) {
          if (!e.more()) throw new A1(g2.ERR_MISSING_BRACKET, e.from(t));
          return e.lookingAt("\\") ? g2.parseEscape(e) : e.pop();
        }
        static concatRunes(e, t) {
          return [...e, ...t];
        }
        constructor(e, t = 0) {
          this.wholeRegexp = e, this.flags = t, this.numCap = 0, this.namedGroups = {}, this.stack = [], this.free = null, this.numRegexp = 0, this.numRunes = 0, this.repeats = 0, this.height = null, this.size = null;
        }
        newRegexp(e) {
          let t = this.free;
          return null !== t && null !== t.subs && t.subs.length > 0 ? (this.free = t.subs[0], t.reinit(), t.op = e) : (t = new j1(e), this.numRegexp += 1), t;
        }
        reuse(e) {
          null !== this.height && Object.prototype.hasOwnProperty.call(this.height, e) && delete this.height[e], null !== e.subs && e.subs.length > 0 && (e.subs[0] = this.free), this.free = e;
        }
        checkLimits(e) {
          if (this.numRunes > g2.MAX_RUNES) throw new A1(g2.ERR_LARGE);
          this.checkSize(e), this.checkHeight(e);
        }
        checkSize(e) {
          if (null === this.size) {
            if (0 === this.repeats && (this.repeats = 1), e.op === j1.Op.REPEAT) {
              let t = e.max;
              -1 === t && (t = e.min), t <= 0 && (t = 1), t > g2.MAX_SIZE / this.repeats ? this.repeats = g2.MAX_SIZE : this.repeats *= t;
            }
            if (this.numRegexp < g2.MAX_SIZE / this.repeats) return;
            this.size = {};
            for (let e of this.stack) this.checkSize(e);
          }
          if (this.calcSize(e, !0) > g2.MAX_SIZE) throw new A1(g2.ERR_LARGE);
        }
        calcSize(e, t = !1) {
          if (!t && Object.prototype.hasOwnProperty.call(this.size, e)) return this.size[e];
          let r = 0;
          switch (e.op) {
            case j1.Op.LITERAL:
              r = e.runes.length;
              break;
            case j1.Op.CAPTURE:
            case j1.Op.STAR:
              r = 2 + this.calcSize(e.subs[0]);
              break;
            case j1.Op.PLUS:
            case j1.Op.QUEST:
              r = 1 + this.calcSize(e.subs[0]);
              break;
            case j1.Op.CONCAT:
              for (let t of e.subs) r += this.calcSize(t);
              break;
            case j1.Op.ALTERNATE:
              for (let t of e.subs) r += this.calcSize(t);
              e.subs.length > 1 && (r = r + e.subs.length - 1);
              break;
            case j1.Op.REPEAT:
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
          if (!(this.numRegexp < g2.MAX_HEIGHT)) {
            if (null === this.height) {
              this.height = {};
              for (let e of this.stack) this.checkHeight(e);
            }
            if (this.calcHeight(e, !0) > g2.MAX_HEIGHT) throw new A1(g2.ERR_NESTING_DEPTH);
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
          for (; t > 0 && !j1.isPseudoOp(this.stack[t - 1].op);) t--;
          const r = this.stack.slice(t, e);
          return this.stack = this.stack.slice(0, t), r;
        }
        push(e) {
          if (this.numRunes += e.runes.length, e.op === j1.Op.CHAR_CLASS && 2 === e.runes.length && e.runes[0] === e.runes[1]) {
            if (this.maybeConcat(e.runes[0], -2 & this.flags)) return null;
            e.op = j1.Op.LITERAL, e.runes = [e.runes[0]], e.flags = -2 & this.flags;
          } else if (e.op === j1.Op.CHAR_CLASS && 4 === e.runes.length && e.runes[0] === e.runes[1] && e.runes[2] === e.runes[3] && _1.simpleFold(e.runes[0]) === e.runes[2] && _1.simpleFold(e.runes[2]) === e.runes[0] || e.op === j1.Op.CHAR_CLASS && 2 === e.runes.length && e.runes[0] + 1 === e.runes[1] && _1.simpleFold(e.runes[0]) === e.runes[1] && _1.simpleFold(e.runes[1]) === e.runes[0]) {
            if (this.maybeConcat(e.runes[0], this.flags | y1.FOLD_CASE)) return null;
            e.op = j1.Op.LITERAL, e.runes = [e.runes[0]], e.flags = this.flags | y1.FOLD_CASE;
          } else this.maybeConcat(-1, 0);
          return this.stack.push(e), this.checkLimits(e), e;
        }
        maybeConcat(e, t) {
          const r = this.stack.length;
          if (r < 2) return !1;
          const n = this.stack[r - 1],
            o = this.stack[r - 2];
          return n.op === j1.Op.LITERAL && o.op === j1.Op.LITERAL && (n.flags & y1.FOLD_CASE) == (o.flags & y1.FOLD_CASE) && (o.runes = g2.concatRunes(o.runes, n.runes), e >= 0 ? (n.runes = [e], n.flags = t, !0) : (this.pop(), this.reuse(n), !1));
        }
        newLiteral(e, t) {
          const r = this.newRegexp(j1.Op.LITERAL);
          return r.flags = t, t & y1.FOLD_CASE && (e = g2.minFoldRune(e)), r.runes = [e], r;
        }
        literal(e) {
          this.push(this.newLiteral(e, this.flags));
        }
        op(e) {
          const t = this.newRegexp(e);
          return t.flags = this.flags, this.push(t);
        }
        repeat(e, t, r, n, o, s) {
          let i = this.flags;
          if (i & y1.PERL_X && (o.more() && o.lookingAt("?") && (o.skip(1), i ^= y1.NON_GREEDY), -1 !== s)) throw new A1(g2.ERR_INVALID_REPEAT_OP, o.from(s));
          const a = this.stack.length;
          if (0 === a) throw new A1(g2.ERR_MISSING_REPEAT_ARGUMENT, o.from(n));
          const l = this.stack[a - 1];
          if (j1.isPseudoOp(l.op)) throw new A1(g2.ERR_MISSING_REPEAT_ARGUMENT, o.from(n));
          const c = this.newRegexp(e);
          if (c.min = t, c.max = r, c.flags = i, c.subs = [l], this.stack[a - 1] = c, this.checkLimits(c), e === j1.Op.REPEAT && (t >= 2 || r >= 2) && !this.repeatIsValid(c, 1e3)) throw new A1(g2.ERR_INVALID_REPEAT_SIZE, o.from(n));
        }
        repeatIsValid(e, t) {
          if (e.op === j1.Op.REPEAT) {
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
          return 0 === e.length ? this.push(this.newRegexp(j1.Op.EMPTY_MATCH)) : this.push(this.collapse(e, j1.Op.CONCAT));
        }
        alternate() {
          const e = this.popToPseudo();
          return e.length > 0 && this.cleanAlt(e[e.length - 1]), 0 === e.length ? this.push(this.newRegexp(j1.Op.NO_MATCH)) : this.push(this.collapse(e, j1.Op.ALTERNATE));
        }
        cleanAlt(e) {
          e.op === j1.Op.CHAR_CLASS && (e.runes = new h2(e.runes).cleanClass().toArray(), 2 === e.runes.length && 0 === e.runes[0] && e.runes[1] === _1.MAX_RUNE ? (e.runes = [], e.op = j1.Op.ANY_CHAR) : 4 === e.runes.length && 0 === e.runes[0] && e.runes[1] === v1.CODES.get("\n") - 1 && e.runes[2] === v1.CODES.get("\n") + 1 && e.runes[3] === _1.MAX_RUNE && (e.runes = [], e.op = j1.Op.ANY_CHAR_NOT_NL));
        }
        collapse(e, t) {
          if (1 === e.length) return e[0];
          let r = 0;
          for (let n of e) r += n.op === t ? n.subs.length : 1;
          let n = new Array(r).fill(null),
            o = 0;
          for (let r of e) r.op === t ? (n.splice(o, r.subs.length, ...r.subs), o += r.subs.length, this.reuse(r)) : n[o++] = r;
          let s = this.newRegexp(t);
          if (s.subs = n, t === j1.Op.ALTERNATE && (s.subs = this.factor(s.subs), 1 === s.subs.length)) {
            const e = s;
            s = s.subs[0], this.reuse(e);
          }
          return s;
        }
        factor(e) {
          if (e.length < 2) return e;
          let t = 0,
            r = e.length,
            n = 0,
            o = null,
            s = 0,
            i = 0,
            a = 0;
          for (let l = 0; l <= r; l++) {
            let c = null,
              u = 0,
              d = 0;
            if (l < r) {
              let r = e[t + l];
              if (r.op === j1.Op.CONCAT && r.subs.length > 0 && (r = r.subs[0]), r.op === j1.Op.LITERAL && (c = r.runes, u = r.runes.length, d = r.flags & y1.FOLD_CASE), d === i) {
                let e = 0;
                for (; e < s && e < u && o[e] === c[e];) e++;
                if (e > 0) {
                  s = e;
                  continue;
                }
              }
            }
            if (l === a) ;else if (l === a + 1) e[n++] = e[t + a];else {
              const r = this.newRegexp(j1.Op.LITERAL);
              r.flags = i, r.runes = o.slice(0, s);
              for (let r = a; r < l; r++) e[t + r] = this.removeLeadingString(e[t + r], s), this.checkLimits(e[t + r]);
              const c = this.collapse(e.slice(t + a, t + l), j1.Op.ALTERNATE),
                u = this.newRegexp(j1.Op.CONCAT);
              u.subs = [r, c], e[n++] = u;
            }
            a = l, o = c, s = u, i = d;
          }
          r = n, t = 0, a = 0, n = 0;
          let l = null;
          for (let o = 0; o <= r; o++) {
            let s = null;
            if (!(o < r && (s = g2.leadingRegexp(e[t + o]), null !== l && l.equals(s) && (g2.isCharClass(l) || l.op === j1.Op.REPEAT && l.min === l.max && g2.isCharClass(l.subs[0]))))) {
              if (o === a) ;else if (o === a + 1) e[n++] = e[t + a];else {
                const r = l;
                for (let r = a; r < o; r++) {
                  const n = r !== a;
                  e[t + r] = this.removeLeadingRegexp(e[t + r], n), this.checkLimits(e[t + r]);
                }
                const s = this.collapse(e.slice(t + a, t + o), j1.Op.ALTERNATE),
                  i = this.newRegexp(j1.Op.CONCAT);
                i.subs = [r, s], e[n++] = i;
              }
              a = o, l = s;
            }
          }
          r = n, t = 0, a = 0, n = 0;
          for (let o = 0; o <= r; o++) if (!(o < r && g2.isCharClass(e[t + o]))) {
            if (o === a) ;else if (o === a + 1) e[n++] = e[t + a];else {
              let r = a;
              for (let n = a + 1; n < o; n++) {
                const o = e[t + r],
                  s = e[t + n];
                (o.op < s.op || o.op === s.op && (null !== o.runes ? o.runes.length : 0) < (null !== s.runes ? s.runes.length : 0)) && (r = n);
              }
              const s = e[t + a];
              e[t + a] = e[t + r], e[t + r] = s;
              for (let r = a + 1; r < o; r++) g2.mergeCharClass(e[t + a], e[t + r]), this.reuse(e[t + r]);
              this.cleanAlt(e[t + a]), e[n++] = e[t + a];
            }
            o < r && (e[n++] = e[t + o]), a = o + 1;
          }
          r = n, t = 0, a = 0, n = 0;
          for (let o = 0; o < r; ++o) o + 1 < r && e[t + o].op === j1.Op.EMPTY_MATCH && e[t + o + 1].op === j1.Op.EMPTY_MATCH || (e[n++] = e[t + o]);
          return r = n, t = 0, e.slice(t, r);
        }
        removeLeadingString(e, t) {
          if (e.op === j1.Op.CONCAT && e.subs.length > 0) {
            const r = this.removeLeadingString(e.subs[0], t);
            if (e.subs[0] = r, r.op === j1.Op.EMPTY_MATCH) switch (this.reuse(r), e.subs.length) {
              case 0:
              case 1:
                e.op = j1.Op.EMPTY_MATCH, e.subs = null;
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
          return e.op === j1.Op.LITERAL && (e.runes = e.runes.slice(t, e.runes.length), 0 === e.runes.length && (e.op = j1.Op.EMPTY_MATCH)), e;
        }
        removeLeadingRegexp(e, t) {
          if (e.op === j1.Op.CONCAT && e.subs.length > 0) {
            switch (t && this.reuse(e.subs[0]), e.subs = e.subs.slice(1, e.subs.length), e.subs.length) {
              case 0:
                e.op = j1.Op.EMPTY_MATCH, e.subs = j1.emptySubs();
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
          return t && this.reuse(e), this.newRegexp(j1.Op.EMPTY_MATCH);
        }
        parseInternal() {
          if (this.flags & y1.LITERAL) return g2.literalRegexp(this.wholeRegexp, this.flags);
          let e = -1,
            t = -1,
            r = -1;
          const n = new f2(this.wholeRegexp);
          for (; n.more();) {
            let o = -1;
            e: switch (n.peek()) {
              case v1.CODES.get("("):
                if (this.flags & y1.PERL_X && n.lookingAt("(?")) {
                  this.parsePerlFlags(n);
                  break;
                }
                this.op(j1.Op.LEFT_PAREN).cap = ++this.numCap, n.skip(1);
                break;
              case v1.CODES.get("|"):
                this.parseVerticalBar(), n.skip(1);
                break;
              case v1.CODES.get(")"):
                this.parseRightParen(), n.skip(1);
                break;
              case v1.CODES.get("^"):
                this.flags & y1.ONE_LINE ? this.op(j1.Op.BEGIN_TEXT) : this.op(j1.Op.BEGIN_LINE), n.skip(1);
                break;
              case v1.CODES.get("$"):
                this.flags & y1.ONE_LINE ? this.op(j1.Op.END_TEXT).flags |= y1.WAS_DOLLAR : this.op(j1.Op.END_LINE), n.skip(1);
                break;
              case v1.CODES.get("."):
                this.flags & y1.DOT_NL ? this.op(j1.Op.ANY_CHAR) : this.op(j1.Op.ANY_CHAR_NOT_NL), n.skip(1);
                break;
              case v1.CODES.get("["):
                this.parseClass(n);
                break;
              case v1.CODES.get("*"):
              case v1.CODES.get("+"):
              case v1.CODES.get("?"):
                {
                  o = n.pos();
                  let s = null;
                  switch (n.pop()) {
                    case v1.CODES.get("*"):
                      s = j1.Op.STAR;
                      break;
                    case v1.CODES.get("+"):
                      s = j1.Op.PLUS;
                      break;
                    case v1.CODES.get("?"):
                      s = j1.Op.QUEST;
                  }
                  this.repeat(s, t, r, o, n, e);
                  break;
                }
              case v1.CODES.get("{"):
                {
                  o = n.pos();
                  const s = g2.parseRepeat(n);
                  if (s < 0) {
                    n.rewindTo(o), this.literal(n.pop());
                    break;
                  }
                  t = s >> 16, r = (s & _1.MAX_BMP) << 16 >> 16, this.repeat(j1.Op.REPEAT, t, r, o, n, e);
                  break;
                }
              case v1.CODES.get("\\"):
                {
                  const e = n.pos();
                  if (n.skip(1), this.flags & y1.PERL_X && n.more()) {
                    switch (n.pop()) {
                      case v1.CODES.get("A"):
                        this.op(j1.Op.BEGIN_TEXT);
                        break e;
                      case v1.CODES.get("b"):
                        this.op(j1.Op.WORD_BOUNDARY);
                        break e;
                      case v1.CODES.get("B"):
                        this.op(j1.Op.NO_WORD_BOUNDARY);
                        break e;
                      case v1.CODES.get("C"):
                        throw new A1(g2.ERR_INVALID_ESCAPE, "\\C");
                      case v1.CODES.get("Q"):
                        {
                          let e = n.rest();
                          const t = e.indexOf("\\E");
                          t >= 0 && (e = e.substring(0, t)), n.skipString(e), n.skipString("\\E");
                          let r = 0;
                          for (; r < e.length;) {
                            const t = e.codePointAt(r);
                            this.literal(t), r += S1.charCount(t);
                          }
                          break e;
                        }
                      case v1.CODES.get("z"):
                        this.op(j1.Op.END_TEXT);
                        break e;
                      default:
                        n.rewindTo(e);
                    }
                  }
                  const t = this.newRegexp(j1.Op.CHAR_CLASS);
                  if (t.flags = this.flags, n.lookingAt("\\p") || n.lookingAt("\\P")) {
                    const e = new h2();
                    if (this.parseUnicodeClass(n, e)) {
                      t.runes = e.toArray(), this.push(t);
                      break e;
                    }
                  }
                  const r = new h2();
                  if (this.parsePerlClassEscape(n, r)) {
                    t.runes = r.toArray(), this.push(t);
                    break e;
                  }
                  n.rewindTo(e), this.reuse(t), this.literal(g2.parseEscape(n));
                  break;
                }
              default:
                this.literal(n.pop());
            }
            e = o;
          }
          this.concat(), this.swapVerticalBar() && this.pop(), this.alternate();
          if (1 !== this.stack.length) throw new A1(g2.ERR_MISSING_PAREN, this.wholeRegexp);
          return this.stack[0].namedGroups = this.namedGroups, this.stack[0];
        }
        parsePerlFlags(e) {
          const t = e.pos(),
            r = e.rest();
          if (r.startsWith("(?P<") || r.startsWith("(?<")) {
            const t = "P" === r.charAt(2) ? 4 : 3,
              n = r.indexOf(">");
            if (n < 0) throw new A1(g2.ERR_INVALID_NAMED_CAPTURE, r);
            const o = r.substring(t, n);
            if (e.skipString(o), e.skip(t + 1), !g2.isValidCaptureName(o)) throw new A1(g2.ERR_INVALID_NAMED_CAPTURE, r.substring(0, n + 1));
            const s = this.op(j1.Op.LEFT_PAREN);
            if (s.cap = ++this.numCap, this.namedGroups[o]) throw new A1(g2.ERR_DUPLICATE_NAMED_CAPTURE, o);
            return this.namedGroups[o] = this.numCap, void (s.name = o);
          }
          e.skip(2);
          let n = this.flags,
            o = 1,
            s = !1;
          e: for (; e.more();) {
            const t = e.pop();
            switch (t) {
              case v1.CODES.get("i"):
                n |= y1.FOLD_CASE, s = !0;
                break;
              case v1.CODES.get("m"):
                n &= -17, s = !0;
                break;
              case v1.CODES.get("s"):
                n |= y1.DOT_NL, s = !0;
                break;
              case v1.CODES.get("U"):
                n |= y1.NON_GREEDY, s = !0;
                break;
              case v1.CODES.get("-"):
                if (o < 0) break e;
                o = -1, n = ~n, s = !1;
                break;
              case v1.CODES.get(":"):
              case v1.CODES.get(")"):
                if (o < 0) {
                  if (!s) break e;
                  n = ~n;
                }
                return t === v1.CODES.get(":") && this.op(j1.Op.LEFT_PAREN), void (this.flags = n);
              default:
                break e;
            }
          }
          throw new A1(g2.ERR_INVALID_PERL_OP, e.from(t));
        }
        parseVerticalBar() {
          this.concat(), this.swapVerticalBar() || this.op(j1.Op.VERTICAL_BAR);
        }
        swapVerticalBar() {
          const e = this.stack.length;
          if (e >= 3 && this.stack[e - 2].op === j1.Op.VERTICAL_BAR && g2.isCharClass(this.stack[e - 1]) && g2.isCharClass(this.stack[e - 3])) {
            let t = this.stack[e - 1],
              r = this.stack[e - 3];
            if (t.op > r.op) {
              const n = r;
              r = t, t = n, this.stack[e - 3] = r;
            }
            return g2.mergeCharClass(r, t), this.reuse(t), this.pop(), !0;
          }
          if (e >= 2) {
            const t = this.stack[e - 1],
              r = this.stack[e - 2];
            if (r.op === j1.Op.VERTICAL_BAR) return e >= 3 && this.cleanAlt(this.stack[e - 3]), this.stack[e - 2] = t, this.stack[e - 1] = r, !0;
          }
          return !1;
        }
        parseRightParen() {
          this.concat(), this.swapVerticalBar() && this.pop(), this.alternate();
          if (this.stack.length < 2) throw new A1(g2.ERR_UNEXPECTED_PAREN, this.wholeRegexp);
          const e = this.pop(),
            t = this.pop();
          if (t.op !== j1.Op.LEFT_PAREN) throw new A1(g2.ERR_UNEXPECTED_PAREN, this.wholeRegexp);
          this.flags = t.flags, 0 === t.cap ? this.push(e) : (t.op = j1.Op.CAPTURE, t.subs = [e], this.push(t));
        }
        parsePerlClassEscape(e, t) {
          const r = e.pos();
          if (!(this.flags & y1.PERL_X && e.more() && e.pop() === v1.CODES.get("\\") && e.more())) return !1;
          e.pop();
          const n = e.from(r),
            o = Z1.has(n) ? Z1.get(n) : null;
          return null !== o && (t.appendGroup(o, !!(this.flags & y1.FOLD_CASE)), !0);
        }
        parseNamedClass(e, t) {
          const r = e.rest(),
            n = r.indexOf(":]");
          if (n < 0) return !1;
          const o = r.substring(0, n + 2);
          e.skipString(o);
          const s = p2.has(o) ? p2.get(o) : null;
          if (null === s) throw new A1(g2.ERR_INVALID_CHAR_RANGE, o);
          return t.appendGroup(s, !!(this.flags & y1.FOLD_CASE)), !0;
        }
        parseUnicodeClass(e, t) {
          const r = e.pos();
          if (!(this.flags & y1.UNICODE_GROUPS) || !e.lookingAt("\\p") && !e.lookingAt("\\P")) return !1;
          e.skip(1);
          let n,
            o = 1,
            s = e.pop();
          if (s === v1.CODES.get("P") && (o = -1), !e.more()) throw e.rewindTo(r), new A1(g2.ERR_INVALID_CHAR_RANGE, e.rest());
          if (s = e.pop(), s !== v1.CODES.get("{")) n = S1.runeToString(s);else {
            const t = e.rest(),
              o = t.indexOf("}");
            if (o < 0) throw e.rewindTo(r), new A1(g2.ERR_INVALID_CHAR_RANGE, e.rest());
            n = t.substring(0, o), e.skipString(n), e.skip(1);
          }
          0 !== n.length && n.codePointAt(0) === v1.CODES.get("^") && (o = 0 - o, n = n.substring(1));
          const i = g2.unicodeTable(n);
          if (null === i) throw new A1(g2.ERR_INVALID_CHAR_RANGE, e.from(r));
          const a = i.first,
            l = i.second;
          if (this.flags & y1.FOLD_CASE && null !== l) {
            const e = new h2().appendTable(a).appendTable(l).cleanClass().toArray();
            t.appendClassWithSign(e, o);
          } else t.appendTableWithSign(a, o);
          return !0;
        }
        parseClass(e) {
          const t = e.pos();
          e.skip(1);
          const r = this.newRegexp(j1.Op.CHAR_CLASS);
          r.flags = this.flags;
          const n = new h2();
          let o = 1;
          e.more() && e.lookingAt("^") && (o = -1, e.skip(1), this.flags & y1.CLASS_NL || n.appendRange(v1.CODES.get("\n"), v1.CODES.get("\n")));
          let s = !0;
          for (; !e.more() || e.peek() !== v1.CODES.get("]") || s;) {
            if (e.more() && e.lookingAt("-") && !(this.flags & y1.PERL_X) && !s) {
              const r = e.rest();
              if ("-" === r || !r.startsWith("-]")) throw e.rewindTo(t), new A1(g2.ERR_INVALID_CHAR_RANGE, e.rest());
            }
            s = !1;
            const r = e.pos();
            if (e.lookingAt("[:")) {
              if (this.parseNamedClass(e, n)) continue;
              e.rewindTo(r);
            }
            if (this.parseUnicodeClass(e, n)) continue;
            if (this.parsePerlClassEscape(e, n)) continue;
            e.rewindTo(r);
            const o = g2.parseClassChar(e, t);
            let i = o;
            if (e.more() && e.lookingAt("-")) if (e.skip(1), e.more() && e.lookingAt("]")) e.skip(-1);else if (i = g2.parseClassChar(e, t), i < o) throw new A1(g2.ERR_INVALID_CHAR_RANGE, e.from(r));
            this.flags & y1.FOLD_CASE ? n.appendFoldedRange(o, i) : n.appendRange(o, i);
          }
          e.skip(1), n.cleanClass(), o < 0 && n.negateClass(), r.runes = n.toArray(), this.push(r);
        }
      }
      class y2 {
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