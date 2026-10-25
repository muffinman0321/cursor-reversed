class j1 {
        static Op = x1(["NO_MATCH", "EMPTY_MATCH", "LITERAL", "CHAR_CLASS", "ANY_CHAR_NOT_NL", "ANY_CHAR", "BEGIN_LINE", "END_LINE", "BEGIN_TEXT", "END_TEXT", "WORD_BOUNDARY", "NO_WORD_BOUNDARY", "CAPTURE", "STAR", "PLUS", "QUEST", "REPEAT", "CONCAT", "ALTERNATE", "LEFT_PAREN", "VERTICAL_BAR"]);
        static isPseudoOp(e) {
          return e >= j1.Op.LEFT_PAREN;
        }
        static emptySubs() {
          return [];
        }
        static quoteIfHyphen(e) {
          return e === v1.CODES.get("-") ? "\\" : "";
        }
        static fromRegexp(e) {
          const t = new j1(e.op);
          return t.flags = e.flags, t.subs = e.subs, t.runes = e.runes, t.cap = e.cap, t.min = e.min, t.max = e.max, t.name = e.name, t.namedGroups = e.namedGroups, t;
        }
        constructor(e) {
          this.op = e, this.flags = 0, this.subs = j1.emptySubs(), this.runes = [], this.min = 0, this.max = 0, this.cap = 0, this.name = null, this.namedGroups = {};
        }
        reinit() {
          this.flags = 0, this.subs = j1.emptySubs(), this.runes = [], this.cap = 0, this.min = 0, this.max = 0, this.name = null, this.namedGroups = {};
        }
        toString() {
          return this.appendTo();
        }
        appendTo() {
          let e = "";
          switch (this.op) {
            case j1.Op.NO_MATCH:
              e += "[^\\x00-\\x{10FFFF}]";
              break;
            case j1.Op.EMPTY_MATCH:
              e += "(?:)";
              break;
            case j1.Op.STAR:
            case j1.Op.PLUS:
            case j1.Op.QUEST:
            case j1.Op.REPEAT:
              {
                const t = this.subs[0];
                switch (t.op > j1.Op.CAPTURE || t.op === j1.Op.LITERAL && t.runes.length > 1 ? e += `(?:${t.appendTo()})` : e += t.appendTo(), this.op) {
                  case j1.Op.STAR:
                    e += "*";
                    break;
                  case j1.Op.PLUS:
                    e += "+";
                    break;
                  case j1.Op.QUEST:
                    e += "?";
                    break;
                  case j1.Op.REPEAT:
                    e += `{${this.min}`, this.min !== this.max && (e += ",", this.max >= 0 && (e += this.max)), e += "}";
                }
                this.flags & y1.NON_GREEDY && (e += "?");
                break;
              }
            case j1.Op.CONCAT:
              for (let t of this.subs) t.op === j1.Op.ALTERNATE ? e += `(?:${t.appendTo()})` : e += t.appendTo();
              break;
            case j1.Op.ALTERNATE:
              {
                let t = "";
                for (let r of this.subs) e += t, t = "|", e += r.appendTo();
                break;
              }
            case j1.Op.LITERAL:
              this.flags & y1.FOLD_CASE && (e += "(?i:");
              for (let t of this.runes) e += S1.escapeRune(t);
              this.flags & y1.FOLD_CASE && (e += ")");
              break;
            case j1.Op.ANY_CHAR_NOT_NL:
              e += "(?-s:.)";
              break;
            case j1.Op.ANY_CHAR:
              e += "(?s:.)";
              break;
            case j1.Op.CAPTURE:
              null === this.name || 0 === this.name.length ? e += "(" : e += `(?P<${this.name}>`, this.subs[0].op !== j1.Op.EMPTY_MATCH && (e += this.subs[0].appendTo()), e += ")";
              break;
            case j1.Op.BEGIN_TEXT:
              e += "\\A";
              break;
            case j1.Op.END_TEXT:
              this.flags & y1.WAS_DOLLAR ? e += "(?-m:$)" : e += "\\z";
              break;
            case j1.Op.BEGIN_LINE:
              e += "^";
              break;
            case j1.Op.END_LINE:
              e += "$";
              break;
            case j1.Op.WORD_BOUNDARY:
              e += "\\b";
              break;
            case j1.Op.NO_WORD_BOUNDARY:
              e += "\\B";
              break;
            case j1.Op.CHAR_CLASS:
              if (this.runes.length % 2 != 0) {
                e += "[invalid char class]";
                break;
              }
              if (e += "[", 0 === this.runes.length) e += "^\\x00-\\x{10FFFF}";else if (0 === this.runes[0] && this.runes[this.runes.length - 1] === _1.MAX_RUNE) {
                e += "^";
                for (let t = 1; t < this.runes.length - 1; t += 2) {
                  const r = this.runes[t] + 1,
                    n = this.runes[t + 1] - 1;
                  e += j1.quoteIfHyphen(r), e += S1.escapeRune(r), r !== n && (e += "-", e += j1.quoteIfHyphen(n), e += S1.escapeRune(n));
                }
              } else for (let t = 0; t < this.runes.length; t += 2) {
                const r = this.runes[t],
                  n = this.runes[t + 1];
                e += j1.quoteIfHyphen(r), e += S1.escapeRune(r), r !== n && (e += "-", e += j1.quoteIfHyphen(n), e += S1.escapeRune(n));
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
          if (this.op === j1.Op.CAPTURE && (e = this.cap), null !== this.subs) for (let t of this.subs) {
            const r = t.maxCap();
            e < r && (e = r);
          }
          return e;
        }
        equals(e) {
          if (!(null !== e && e instanceof j1)) return !1;
          if (this.op !== e.op) return !1;
          switch (this.op) {
            case j1.Op.END_TEXT:
              if ((this.flags & y1.WAS_DOLLAR) != (e.flags & y1.WAS_DOLLAR)) return !1;
              break;
            case j1.Op.LITERAL:
            case j1.Op.CHAR_CLASS:
              if (null === this.runes && null === e.runes) break;
              if (null === this.runes || null === e.runes) return !1;
              if (this.runes.length !== e.runes.length) return !1;
              for (let t = 0; t < this.runes.length; t++) if (this.runes[t] !== e.runes[t]) return !1;
              break;
            case j1.Op.ALTERNATE:
            case j1.Op.CONCAT:
              if (this.subs.length !== e.subs.length) return !1;
              for (let t = 0; t < this.subs.length; ++t) if (!this.subs[t].equals(e.subs[t])) return !1;
              break;
            case j1.Op.STAR:
            case j1.Op.PLUS:
            case j1.Op.QUEST:
              if ((this.flags & y1.NON_GREEDY) != (e.flags & y1.NON_GREEDY) || !this.subs[0].equals(e.subs[0])) return !1;
              break;
            case j1.Op.REPEAT:
              if ((this.flags & y1.NON_GREEDY) != (e.flags & y1.NON_GREEDY) || this.min !== e.min || this.max !== e.max || !this.subs[0].equals(e.subs[0])) return !1;
              break;
            case j1.Op.CAPTURE:
              if (this.cap !== e.cap || (null === this.name ? null !== e.name : this.name !== e.name) || !this.subs[0].equals(e.subs[0])) return !1;
          }
          return !0;
        }
      }
      class J1 {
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
          this.inst.push(new U1(e));
        }
        skipNop(e) {
          let t = this.inst[e];
          for (; t.op === U1.NOP || t.op === U1.CAPTURE;) t = this.inst[e], e = t.out;
          return t;
        }
        prefix() {
          let e = "",
            t = this.skipNop(this.start);
          if (!U1.isRuneOp(t.op) || 1 !== t.runes.length) return [t.op === U1.MATCH, e];
          for (; U1.isRuneOp(t.op) && 1 === t.runes.length && !(t.arg & y1.FOLD_CASE);) e += String.fromCodePoint(t.runes[0]), t = this.skipNop(t.out);
          return [t.op === U1.MATCH, e];
        }
        startCond() {
          let e = 0,
            t = this.start;
          e: for (;;) {
            const r = this.inst[t];
            switch (r.op) {
              case U1.EMPTY_WIDTH:
                e |= r.arg;
                break;
              case U1.FAIL:
                return -1;
              case U1.CAPTURE:
              case U1.NOP:
                break;
              default:
                break e;
            }
            t = r.out;
          }
          return e;
        }
        next(e) {
          const t = this.inst[e >> 1];
          return 1 & e ? t.arg : t.out;
        }
        patch(e, t) {
          for (; 0 !== e;) {
            const r = this.inst[e >> 1];
            1 & e ? (e = r.arg, r.arg = t) : (e = r.out, r.out = t);
          }
        }
        append(e, t) {
          if (0 === e) return t;
          if (0 === t) return e;
          let r = e;
          for (;;) {
            const e = this.next(r);
            if (0 === e) break;
            r = e;
          }
          const n = this.inst[r >> 1];
          return 1 & r ? n.arg = t : n.out = t, e;
        }
        toString() {
          let e = "";
          for (let t = 0; t < this.inst.length; t++) {
            const r = e.length;
            e += t, t === this.start && (e += "*"), e += "        ".substring(e.length - r), e += this.inst[t], e += "\n";
          }
          return e;
        }
      }
      class z1 {
        constructor(e = 0, t = 0, r = !1) {
          this.i = e, this.out = t, this.nullable = r;
        }
      }
      class H1 {
        static ANY_RUNE_NOT_NL() {
          return [0, v1.CODES.get("\n") - 1, v1.CODES.get("\n") + 1, _1.MAX_RUNE];
        }
        static ANY_RUNE() {
          return [0, _1.MAX_RUNE];
        }
        static compileRegexp(e) {
          const t = new H1(),
            r = t.compile(e);
          return t.prog.patch(r.out, t.newInst(U1.MATCH).i), t.prog.start = r.i, t.prog;
        }
        constructor() {
          this.prog = new J1(), this.newInst(U1.FAIL);
        }
        newInst(e) {
          return this.prog.addInst(e), new z1(this.prog.numInst() - 1, 0, !0);
        }
        nop() {
          const e = this.newInst(U1.NOP);
          return e.out = e.i << 1, e;
        }
        fail() {
          return new z1();
        }
        cap(e) {
          const t = this.newInst(U1.CAPTURE);
          return t.out = t.i << 1, this.prog.getInst(t.i).arg = e, this.prog.numCap < e + 1 && (this.prog.numCap = e + 1), t;
        }
        cat(e, t) {
          return 0 === e.i || 0 === t.i ? this.fail() : (this.prog.patch(e.out, t.i), new z1(e.i, t.out, e.nullable && t.nullable));
        }
        alt(e, t) {
          if (0 === e.i) return t;
          if (0 === t.i) return e;
          const r = this.newInst(U1.ALT),
            n = this.prog.getInst(r.i);
          return n.out = e.i, n.arg = t.i, r.out = this.prog.append(e.out, t.out), r.nullable = e.nullable || t.nullable, r;
        }
        loop(e, t) {
          const r = this.newInst(U1.ALT),
            n = this.prog.getInst(r.i);
          return t ? (n.arg = e.i, r.out = r.i << 1) : (n.out = e.i, r.out = r.i << 1 | 1), this.prog.patch(e.out, r.i), r;
        }
        quest(e, t) {
          const r = this.newInst(U1.ALT),
            n = this.prog.getInst(r.i);
          return t ? (n.arg = e.i, r.out = r.i << 1) : (n.out = e.i, r.out = r.i << 1 | 1), r.out = this.prog.append(r.out, e.out), r;
        }
        star(e, t) {
          return e.nullable ? this.quest(this.plus(e, t), t) : this.loop(e, t);
        }
        plus(e, t) {
          return new z1(e.i, this.loop(e, t).out, e.nullable);
        }
        empty(e) {
          const t = this.newInst(U1.EMPTY_WIDTH);
          return this.prog.getInst(t.i).arg = e, t.out = t.i << 1, t;
        }
        rune(e, t) {
          const r = this.newInst(U1.RUNE);
          r.nullable = !1;
          const n = this.prog.getInst(r.i);
          return n.runes = e, t &= y1.FOLD_CASE, 1 === e.length && _1.simpleFold(e[0]) !== e[0] || (t &= -2), n.arg = t, r.out = r.i << 1, !(t & y1.FOLD_CASE) && 1 === e.length || 2 === e.length && e[0] === e[1] ? n.op = U1.RUNE1 : 2 === e.length && 0 === e[0] && e[1] === _1.MAX_RUNE ? n.op = U1.RUNE_ANY : 4 === e.length && 0 === e[0] && e[1] === v1.CODES.get("\n") - 1 && e[2] === v1.CODES.get("\n") + 1 && e[3] === _1.MAX_RUNE && (n.op = U1.RUNE_ANY_NOT_NL), r;
        }
        compile(e) {
          switch (e.op) {
            case j1.Op.NO_MATCH:
              return this.fail();
            case j1.Op.EMPTY_MATCH:
              return this.nop();
            case j1.Op.LITERAL:
              if (0 === e.runes.length) return this.nop();
              {
                let t = null;
                for (let r of e.runes) {
                  const n = this.rune([r], e.flags);
                  t = null === t ? n : this.cat(t, n);
                }
                return t;
              }
            case j1.Op.CHAR_CLASS:
              return this.rune(e.runes, e.flags);
            case j1.Op.ANY_CHAR_NOT_NL:
              return this.rune(H1.ANY_RUNE_NOT_NL(), 0);
            case j1.Op.ANY_CHAR:
              return this.rune(H1.ANY_RUNE(), 0);
            case j1.Op.BEGIN_LINE:
              return this.empty(S1.EMPTY_BEGIN_LINE);
            case j1.Op.END_LINE:
              return this.empty(S1.EMPTY_END_LINE);
            case j1.Op.BEGIN_TEXT:
              return this.empty(S1.EMPTY_BEGIN_TEXT);
            case j1.Op.END_TEXT:
              return this.empty(S1.EMPTY_END_TEXT);
            case j1.Op.WORD_BOUNDARY:
              return this.empty(S1.EMPTY_WORD_BOUNDARY);
            case j1.Op.NO_WORD_BOUNDARY:
              return this.empty(S1.EMPTY_NO_WORD_BOUNDARY);
            case j1.Op.CAPTURE:
              {
                const t = this.cap(e.cap << 1),
                  r = this.compile(e.subs[0]),
                  n = this.cap(e.cap << 1 | 1);
                return this.cat(this.cat(t, r), n);
              }
            case j1.Op.STAR:
              return this.star(this.compile(e.subs[0]), !!(e.flags & y1.NON_GREEDY));
            case j1.Op.PLUS:
              return this.plus(this.compile(e.subs[0]), !!(e.flags & y1.NON_GREEDY));
            case j1.Op.QUEST:
              return this.quest(this.compile(e.subs[0]), !!(e.flags & y1.NON_GREEDY));
            case j1.Op.CONCAT:
              if (0 === e.subs.length) return this.nop();
              {
                let t = null;
                for (let r of e.subs) {
                  const e = this.compile(r);
                  t = null === t ? e : this.cat(t, e);
                }
                return t;
              }
            case j1.Op.ALTERNATE:
              if (0 === e.subs.length) return this.nop();
              {
                let t = null;
                for (let r of e.subs) {
                  const e = this.compile(r);
                  t = null === t ? e : this.alt(t, e);
                }
                return t;
              }
            default:
              throw new P1("regexp: unhandled case in compile");
          }
        }
      }
      class W1 {
        static simplify(e) {
          if (null === e) return null;
          switch (e.op) {
            case j1.Op.CAPTURE:
            case j1.Op.CONCAT:
            case j1.Op.ALTERNATE:
              {
                let t = e;
                for (let r = 0; r < e.subs.length; r++) {
                  const n = e.subs[r],
                    o = W1.simplify(n);
                  t === e && o !== n && (t = j1.fromRegexp(e), t.runes = [], t.subs = e.subs.slice(0, e.subs.length)), t !== e && (t.subs[r] = o);
                }
                return t;
              }
            case j1.Op.STAR:
            case j1.Op.PLUS:
            case j1.Op.QUEST:
              {
                const t = W1.simplify(e.subs[0]);
                return W1.simplify1(e.op, e.flags, t, e);
              }
            case j1.Op.REPEAT:
              {
                if (0 === e.min && 0 === e.max) return new j1(j1.Op.EMPTY_MATCH);
                const t = W1.simplify(e.subs[0]);
                if (-1 === e.max) {
                  if (0 === e.min) return W1.simplify1(j1.Op.STAR, e.flags, t, null);
                  if (1 === e.min) return W1.simplify1(j1.Op.PLUS, e.flags, t, null);
                  const r = new j1(j1.Op.CONCAT),
                    n = [];
                  for (let r = 0; r < e.min - 1; r++) n.push(t);
                  return n.push(W1.simplify1(j1.Op.PLUS, e.flags, t, null)), r.subs = n.slice(0), r;
                }
                if (1 === e.min && 1 === e.max) return t;
                let r = null;
                if (e.min > 0) {
                  r = [];
                  for (let n = 0; n < e.min; n++) r.push(t);
                }
                if (e.max > e.min) {
                  let n = W1.simplify1(j1.Op.QUEST, e.flags, t, null);
                  for (let r = e.min + 1; r < e.max; r++) {
                    const r = new j1(j1.Op.CONCAT);
                    r.subs = [t, n], n = W1.simplify1(j1.Op.QUEST, e.flags, r, null);
                  }
                  if (null === r) return n;
                  r.push(n);
                }
                if (null !== r) {
                  const e = new j1(j1.Op.CONCAT);
                  return e.subs = r.slice(0), e;
                }
                return new j1(j1.Op.NO_MATCH);
              }
          }
          return e;
        }
        static simplify1(e, t, r, n) {
          return r.op === j1.Op.EMPTY_MATCH || e === r.op && (t & y1.NON_GREEDY) == (r.flags & y1.NON_GREEDY) ? r : (null !== n && n.op === e && (n.flags & y1.NON_GREEDY) == (t & y1.NON_GREEDY) && r === n.subs[0] || ((n = new j1(e)).flags = t, n.subs = [r]), n);
        }
      }
      class G1 {
        constructor(e, t) {
          this.sign = e, this.cls = t;
        }
      }
      const Y1 = [48, 57],
        V1 = [9, 10, 12, 13, 32, 32],
        K1 = [48, 57, 65, 90, 95, 95, 97, 122],
        Z1 = new Map([["\\d", new G1(1, Y1)], ["\\D", new G1(-1, Y1)], ["\\s", new G1(1, V1)], ["\\S", new G1(-1, V1)], ["\\w", new G1(1, K1)], ["\\W", new G1(-1, K1)]]),
        X1 = [48, 57, 65, 90, 97, 122],
        Q1 = [65, 90, 97, 122],
        e2 = [0, 127],
        t2 = [9, 9, 32, 32],
        r2 = [0, 31, 127, 127],
        n2 = [48, 57],
        o2 = [33, 126],
        s2 = [97, 122],
        i2 = [32, 126],
        a2 = [33, 47, 58, 64, 91, 96, 123, 126],
        l2 = [9, 13, 32, 32],
        c2 = [65, 90],
        u2 = [48, 57, 65, 90, 95, 95, 97, 122],
        d2 = [48, 57, 65, 70, 97, 102],
        p2 = new Map([["[:alnum:]", new G1(1, X1)], ["[:^alnum:]", new G1(-1, X1)], ["[:alpha:]", new G1(1, Q1)], ["[:^alpha:]", new G1(-1, Q1)], ["[:ascii:]", new G1(1, e2)], ["[:^ascii:]", new G1(-1, e2)], ["[:blank:]", new G1(1, t2)], ["[:^blank:]", new G1(-1, t2)], ["[:cntrl:]", new G1(1, r2)], ["[:^cntrl:]", new G1(-1, r2)], ["[:digit:]", new G1(1, n2)], ["[:^digit:]", new G1(-1, n2)], ["[:graph:]", new G1(1, o2)], ["[:^graph:]", new G1(-1, o2)], ["[:lower:]", new G1(1, s2)], ["[:^lower:]", new G1(-1, s2)], ["[:print:]", new G1(1, i2)], ["[:^print:]", new G1(-1, i2)], ["[:punct:]", new G1(1, a2)], ["[:^punct:]", new G1(-1, a2)], ["[:space:]", new G1(1, l2)], ["[:^space:]", new G1(-1, l2)], ["[:upper:]", new G1(1, c2)], ["[:^upper:]", new G1(-1, c2)], ["[:word:]", new G1(1, u2)], ["[:^word:]", new G1(-1, u2)], ["[:xdigit:]", new G1(1, d2)], ["[:^xdigit:]", new G1(-1, d2)]]);
      class h2 {
        static charClassToString(e, t) {
          let r = "[";
          for (let n = 0; n < t; n += 2) {
            n > 0 && (r += " ");
            const t = e[n],
              o = e[n + 1];
            r += t === o ? `0x${t.toString(16)}` : `0x${t.toString(16)}-0x${o.toString(16)}`;
          }
          return r += "]", r;
        }
        static cmp(e, t, r, n) {
          const o = e[t] - r;
          return 0 !== o ? o : n - e[t + 1];
        }
        static qsortIntPair(e, t, r) {
          const n = (t + r) / 2 & -2,
            o = e[n],
            s = e[n + 1];
          let i = t,
            a = r;
          for (; i <= a;) {
            for (; i < r && h2.cmp(e, i, o, s) < 0;) i += 2;
            for (; a > t && h2.cmp(e, a, o, s) > 0;) a -= 2;
            if (i <= a) {
              if (i !== a) {
                let t = e[i];
                e[i] = e[a], e[a] = t, t = e[i + 1], e[i + 1] = e[a + 1], e[a + 1] = t;
              }
              i += 2, a -= 2;
            }
          }
          t < a && h2.qsortIntPair(e, t, a), i < r && h2.qsortIntPair(e, i, r);
        }
        constructor(e = S1.emptyInts()) {
          this.r = e, this.len = e.length;
        }
        toArray() {
          return this.len === this.r.length ? this.r : this.r.slice(0, this.len);
        }
        cleanClass() {
          if (this.len < 4) return this;
          h2.qsortIntPair(this.r, 0, this.len - 2);
          let e = 2;
          for (let t = 2; t < this.len; t += 2) {
            const r = this.r[t],
              n = this.r[t + 1];
            if (r <= this.r[e - 1] + 1) {
              n > this.r[e - 1] && (this.r[e - 1] = n);
              continue;
            }
            this.r[e] = r, this.r[e + 1] = n, e += 2;
          }
          return this.len = e, this;
        }
        appendLiteral(e, t) {
          return t & y1.FOLD_CASE ? this.appendFoldedRange(e, e) : this.appendRange(e, e);
        }
        appendRange(e, t) {
          if (this.len > 0) for (let r = 2; r <= 4; r += 2) if (this.len >= r) {
            const n = this.r[this.len - r],
              o = this.r[this.len - r + 1];
            if (e <= o + 1 && n <= t + 1) return e < n && (this.r[this.len - r] = e), t > o && (this.r[this.len - r + 1] = t), this;
          }
          return this.r[this.len++] = e, this.r[this.len++] = t, this;
        }
        appendFoldedRange(e, t) {
          if (e <= _1.MIN_FOLD && t >= _1.MAX_FOLD) return this.appendRange(e, t);
          if (t < _1.MIN_FOLD || e > _1.MAX_FOLD) return this.appendRange(e, t);
          e < _1.MIN_FOLD && (this.appendRange(e, _1.MIN_FOLD - 1), e = _1.MIN_FOLD), t > _1.MAX_FOLD && (this.appendRange(_1.MAX_FOLD + 1, t), t = _1.MAX_FOLD);
          for (let r = e; r <= t; r++) {
            this.appendRange(r, r);
            for (let e = _1.simpleFold(r); e !== r; e = _1.simpleFold(e)) this.appendRange(e, e);
          }
          return this;
        }
        appendClass(e) {
          for (let t = 0; t < e.length; t += 2) this.appendRange(e[t], e[t + 1]);
          return this;
        }
        appendFoldedClass(e) {
          for (let t = 0; t < e.length; t += 2) this.appendFoldedRange(e[t], e[t + 1]);
          return this;
        }
        appendNegatedClass(e) {
          let t = 0;
          for (let r = 0; r < e.length; r += 2) {
            const n = e[r],
              o = e[r + 1];
            t <= n - 1 && this.appendRange(t, n - 1), t = o + 1;
          }
          return t <= _1.MAX_RUNE && this.appendRange(t, _1.MAX_RUNE), this;
        }
        appendTable(e) {
          for (let t = 0; t < e.length; ++t) {
            const r = e.getLo(t),
              n = e.getHi(t),
              o = e.getStride(t);
            if (1 !== o) for (let e = r; e <= n; e += o) this.appendRange(e, e);else this.appendRange(r, n);
          }
          return this;
        }
        appendNegatedTable(e) {
          let t = 0;
          for (let r = 0; r < e.length; ++r) {
            const n = e.getLo(r),
              o = e.getHi(r),
              s = e.getStride(r);
            if (1 !== s) for (let e = n; e <= o; e += s) t <= e - 1 && this.appendRange(t, e - 1), t = e + 1;else t <= n - 1 && this.appendRange(t, n - 1), t = o + 1;
          }
          return t <= _1.MAX_RUNE && this.appendRange(t, _1.MAX_RUNE), this;
        }
        appendTableWithSign(e, t) {
          return t < 0 ? this.appendNegatedTable(e) : this.appendTable(e);
        }
        negateClass() {
          let e = 0,
            t = 0;
          for (let r = 0; r < this.len; r += 2) {
            const n = this.r[r],
              o = this.r[r + 1];
            e <= n - 1 && (this.r[t] = e, this.r[t + 1] = n - 1, t += 2), e = o + 1;
          }
          return this.len = t, e <= _1.MAX_RUNE && (this.r[this.len++] = e, this.r[this.len++] = _1.MAX_RUNE), this;
        }
        appendClassWithSign(e, t) {
          return t < 0 ? this.appendNegatedClass(e) : this.appendClass(e);
        }
        appendGroup(e, t) {
          let r = e.cls;
          return t && (r = new h2().appendFoldedClass(r).cleanClass().toArray()), this.appendClassWithSign(r, e.sign);
        }
        toString() {
          return h2.charClassToString(this.r, this.len);
        }
      }
      class m2 {
        static of(e, t) {
          return new m2(e, t);
        }
        constructor(e, t) {
          this.first = e, this.second = t;
        }
      }
      class f2 {
        constructor(e) {
          this.str = e, this.position = 0;
        }
        pos() {
          return this.position;
        }
        rewindTo(e) {
          this.position = e;
        }
        more() {
          return this.position < this.str.length;
        }
        peek() {
          return this.str.codePointAt(this.position);
        }
        skip(e) {
          this.position += e;
        }
        skipString(e) {
          this.position += e.length;
        }
        pop() {
          const e = this.str.codePointAt(this.position);
          return this.position += S1.charCount(e), e;
        }
        lookingAt(e) {
          return this.rest().startsWith(e);
        }
        rest() {
          return this.str.substring(this.position);
        }
        from(e) {
          return this.str.substring(e, this.position);
        }
        toString() {
          return this.rest();
        }
      }