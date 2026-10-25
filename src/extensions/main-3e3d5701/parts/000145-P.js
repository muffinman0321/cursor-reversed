class P {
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
          this.inst.push(new x(e));
        }
        skipNop(e) {
          let t = this.inst[e];
          for (; t.op === x.NOP || t.op === x.CAPTURE;) t = this.inst[e], e = t.out;
          return t;
        }
        prefix() {
          let e = "",
            t = this.skipNop(this.start);
          if (!x.isRuneOp(t.op) || 1 !== t.runes.length) return [t.op === x.MATCH, e];
          for (; x.isRuneOp(t.op) && 1 === t.runes.length && !(t.arg & n.FOLD_CASE);) e += String.fromCodePoint(t.runes[0]), t = this.skipNop(t.out);
          return [t.op === x.MATCH, e];
        }
        startCond() {
          let e = 0,
            t = this.start;
          e: for (;;) {
            const r = this.inst[t];
            switch (r.op) {
              case x.EMPTY_WIDTH:
                e |= r.arg;
                break;
              case x.FAIL:
                return -1;
              case x.CAPTURE:
              case x.NOP:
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
      class A {
        constructor(e = 0, t = 0, r = !1) {
          this.i = e, this.out = t, this.nullable = r;
        }
      }
      class R {
        static ANY_RUNE_NOT_NL() {
          return [0, s.CODES.get("\n") - 1, s.CODES.get("\n") + 1, a.MAX_RUNE];
        }
        static ANY_RUNE() {
          return [0, a.MAX_RUNE];
        }
        static compileRegexp(e) {
          const t = new R(),
            r = t.compile(e);
          return t.prog.patch(r.out, t.newInst(x.MATCH).i), t.prog.start = r.i, t.prog;
        }
        constructor() {
          this.prog = new P(), this.newInst(x.FAIL);
        }
        newInst(e) {
          return this.prog.addInst(e), new A(this.prog.numInst() - 1, 0, !0);
        }
        nop() {
          const e = this.newInst(x.NOP);
          return e.out = e.i << 1, e;
        }
        fail() {
          return new A();
        }
        cap(e) {
          const t = this.newInst(x.CAPTURE);
          return t.out = t.i << 1, this.prog.getInst(t.i).arg = e, this.prog.numCap < e + 1 && (this.prog.numCap = e + 1), t;
        }
        cat(e, t) {
          return 0 === e.i || 0 === t.i ? this.fail() : (this.prog.patch(e.out, t.i), new A(e.i, t.out, e.nullable && t.nullable));
        }
        alt(e, t) {
          if (0 === e.i) return t;
          if (0 === t.i) return e;
          const r = this.newInst(x.ALT),
            n = this.prog.getInst(r.i);
          return n.out = e.i, n.arg = t.i, r.out = this.prog.append(e.out, t.out), r.nullable = e.nullable || t.nullable, r;
        }
        loop(e, t) {
          const r = this.newInst(x.ALT),
            n = this.prog.getInst(r.i);
          return t ? (n.arg = e.i, r.out = r.i << 1) : (n.out = e.i, r.out = r.i << 1 | 1), this.prog.patch(e.out, r.i), r;
        }
        quest(e, t) {
          const r = this.newInst(x.ALT),
            n = this.prog.getInst(r.i);
          return t ? (n.arg = e.i, r.out = r.i << 1) : (n.out = e.i, r.out = r.i << 1 | 1), r.out = this.prog.append(r.out, e.out), r;
        }
        star(e, t) {
          return e.nullable ? this.quest(this.plus(e, t), t) : this.loop(e, t);
        }
        plus(e, t) {
          return new A(e.i, this.loop(e, t).out, e.nullable);
        }
        empty(e) {
          const t = this.newInst(x.EMPTY_WIDTH);
          return this.prog.getInst(t.i).arg = e, t.out = t.i << 1, t;
        }
        rune(e, t) {
          const r = this.newInst(x.RUNE);
          r.nullable = !1;
          const o = this.prog.getInst(r.i);
          return o.runes = e, t &= n.FOLD_CASE, 1 === e.length && a.simpleFold(e[0]) !== e[0] || (t &= -2), o.arg = t, r.out = r.i << 1, !(t & n.FOLD_CASE) && 1 === e.length || 2 === e.length && e[0] === e[1] ? o.op = x.RUNE1 : 2 === e.length && 0 === e[0] && e[1] === a.MAX_RUNE ? o.op = x.RUNE_ANY : 4 === e.length && 0 === e[0] && e[1] === s.CODES.get("\n") - 1 && e[2] === s.CODES.get("\n") + 1 && e[3] === a.MAX_RUNE && (o.op = x.RUNE_ANY_NOT_NL), r;
        }
        compile(e) {
          switch (e.op) {
            case C.Op.NO_MATCH:
              return this.fail();
            case C.Op.EMPTY_MATCH:
              return this.nop();
            case C.Op.LITERAL:
              if (0 === e.runes.length) return this.nop();
              {
                let t = null;
                for (let r of e.runes) {
                  const n = this.rune([r], e.flags);
                  t = null === t ? n : this.cat(t, n);
                }
                return t;
              }
            case C.Op.CHAR_CLASS:
              return this.rune(e.runes, e.flags);
            case C.Op.ANY_CHAR_NOT_NL:
              return this.rune(R.ANY_RUNE_NOT_NL(), 0);
            case C.Op.ANY_CHAR:
              return this.rune(R.ANY_RUNE(), 0);
            case C.Op.BEGIN_LINE:
              return this.empty(c.EMPTY_BEGIN_LINE);
            case C.Op.END_LINE:
              return this.empty(c.EMPTY_END_LINE);
            case C.Op.BEGIN_TEXT:
              return this.empty(c.EMPTY_BEGIN_TEXT);
            case C.Op.END_TEXT:
              return this.empty(c.EMPTY_END_TEXT);
            case C.Op.WORD_BOUNDARY:
              return this.empty(c.EMPTY_WORD_BOUNDARY);
            case C.Op.NO_WORD_BOUNDARY:
              return this.empty(c.EMPTY_NO_WORD_BOUNDARY);
            case C.Op.CAPTURE:
              {
                const t = this.cap(e.cap << 1),
                  r = this.compile(e.subs[0]),
                  n = this.cap(e.cap << 1 | 1);
                return this.cat(this.cat(t, r), n);
              }
            case C.Op.STAR:
              return this.star(this.compile(e.subs[0]), !!(e.flags & n.NON_GREEDY));
            case C.Op.PLUS:
              return this.plus(this.compile(e.subs[0]), !!(e.flags & n.NON_GREEDY));
            case C.Op.QUEST:
              return this.quest(this.compile(e.subs[0]), !!(e.flags & n.NON_GREEDY));
            case C.Op.CONCAT:
              if (0 === e.subs.length) return this.nop();
              {
                let t = null;
                for (let r of e.subs) {
                  const e = this.compile(r);
                  t = null === t ? e : this.cat(t, e);
                }
                return t;
              }
            case C.Op.ALTERNATE:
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
              throw new g("regexp: unhandled case in compile");
          }
        }
      }
      class M {
        static simplify(e) {
          if (null === e) return null;
          switch (e.op) {
            case C.Op.CAPTURE:
            case C.Op.CONCAT:
            case C.Op.ALTERNATE:
              {
                let t = e;
                for (let r = 0; r < e.subs.length; r++) {
                  const n = e.subs[r],
                    s = M.simplify(n);
                  t === e && s !== n && (t = C.fromRegexp(e), t.runes = [], t.subs = e.subs.slice(0, e.subs.length)), t !== e && (t.subs[r] = s);
                }
                return t;
              }
            case C.Op.STAR:
            case C.Op.PLUS:
            case C.Op.QUEST:
              {
                const t = M.simplify(e.subs[0]);
                return M.simplify1(e.op, e.flags, t, e);
              }
            case C.Op.REPEAT:
              {
                if (0 === e.min && 0 === e.max) return new C(C.Op.EMPTY_MATCH);
                const t = M.simplify(e.subs[0]);
                if (-1 === e.max) {
                  if (0 === e.min) return M.simplify1(C.Op.STAR, e.flags, t, null);
                  if (1 === e.min) return M.simplify1(C.Op.PLUS, e.flags, t, null);
                  const r = new C(C.Op.CONCAT),
                    n = [];
                  for (let r = 0; r < e.min - 1; r++) n.push(t);
                  return n.push(M.simplify1(C.Op.PLUS, e.flags, t, null)), r.subs = n.slice(0), r;
                }
                if (1 === e.min && 1 === e.max) return t;
                let r = null;
                if (e.min > 0) {
                  r = [];
                  for (let n = 0; n < e.min; n++) r.push(t);
                }
                if (e.max > e.min) {
                  let n = M.simplify1(C.Op.QUEST, e.flags, t, null);
                  for (let r = e.min + 1; r < e.max; r++) {
                    const r = new C(C.Op.CONCAT);
                    r.subs = [t, n], n = M.simplify1(C.Op.QUEST, e.flags, r, null);
                  }
                  if (null === r) return n;
                  r.push(n);
                }
                if (null !== r) {
                  const e = new C(C.Op.CONCAT);
                  return e.subs = r.slice(0), e;
                }
                return new C(C.Op.NO_MATCH);
              }
          }
          return e;
        }
        static simplify1(e, t, r, s) {
          return r.op === C.Op.EMPTY_MATCH || e === r.op && (t & n.NON_GREEDY) == (r.flags & n.NON_GREEDY) ? r : (null !== s && s.op === e && (s.flags & n.NON_GREEDY) == (t & n.NON_GREEDY) && r === s.subs[0] || ((s = new C(e)).flags = t, s.subs = [r]), s);
        }
      }
      class J {
        constructor(e, t) {
          this.sign = e, this.cls = t;
        }
      }
      const O = [48, 57],
        B = [9, 10, 12, 13, 32, 32],
        D = [48, 57, 65, 90, 95, 95, 97, 122],
        q = new Map([["\\d", new J(1, O)], ["\\D", new J(-1, O)], ["\\s", new J(1, B)], ["\\S", new J(-1, B)], ["\\w", new J(1, D)], ["\\W", new J(-1, D)]]),
        N = [48, 57, 65, 90, 97, 122],
        F = [65, 90, 97, 122],
        U = [0, 127],
        L = [9, 9, 32, 32],
        $ = [0, 31, 127, 127],
        j = [48, 57],
        G = [33, 126],
        z = [97, 122],
        W = [32, 126],
        H = [33, 47, 58, 64, 91, 96, 123, 126],
        K = [9, 13, 32, 32],
        V = [65, 90],
        Y = [48, 57, 65, 90, 95, 95, 97, 122],
        Q = [48, 57, 65, 70, 97, 102],
        X = new Map([["[:alnum:]", new J(1, N)], ["[:^alnum:]", new J(-1, N)], ["[:alpha:]", new J(1, F)], ["[:^alpha:]", new J(-1, F)], ["[:ascii:]", new J(1, U)], ["[:^ascii:]", new J(-1, U)], ["[:blank:]", new J(1, L)], ["[:^blank:]", new J(-1, L)], ["[:cntrl:]", new J(1, $)], ["[:^cntrl:]", new J(-1, $)], ["[:digit:]", new J(1, j)], ["[:^digit:]", new J(-1, j)], ["[:graph:]", new J(1, G)], ["[:^graph:]", new J(-1, G)], ["[:lower:]", new J(1, z)], ["[:^lower:]", new J(-1, z)], ["[:print:]", new J(1, W)], ["[:^print:]", new J(-1, W)], ["[:punct:]", new J(1, H)], ["[:^punct:]", new J(-1, H)], ["[:space:]", new J(1, K)], ["[:^space:]", new J(-1, K)], ["[:upper:]", new J(1, V)], ["[:^upper:]", new J(-1, V)], ["[:word:]", new J(1, Y)], ["[:^word:]", new J(-1, Y)], ["[:xdigit:]", new J(1, Q)], ["[:^xdigit:]", new J(-1, Q)]]);
      class Z {
        static charClassToString(e, t) {
          let r = "[";
          for (let n = 0; n < t; n += 2) {
            n > 0 && (r += " ");
            const t = e[n],
              s = e[n + 1];
            r += t === s ? `0x${t.toString(16)}` : `0x${t.toString(16)}-0x${s.toString(16)}`;
          }
          return r += "]", r;
        }
        static cmp(e, t, r, n) {
          const s = e[t] - r;
          return 0 !== s ? s : n - e[t + 1];
        }
        static qsortIntPair(e, t, r) {
          const n = (t + r) / 2 & -2,
            s = e[n],
            o = e[n + 1];
          let i = t,
            a = r;
          for (; i <= a;) {
            for (; i < r && Z.cmp(e, i, s, o) < 0;) i += 2;
            for (; a > t && Z.cmp(e, a, s, o) > 0;) a -= 2;
            if (i <= a) {
              if (i !== a) {
                let t = e[i];
                e[i] = e[a], e[a] = t, t = e[i + 1], e[i + 1] = e[a + 1], e[a + 1] = t;
              }
              i += 2, a -= 2;
            }
          }
          t < a && Z.qsortIntPair(e, t, a), i < r && Z.qsortIntPair(e, i, r);
        }
        constructor(e = c.emptyInts()) {
          this.r = e, this.len = e.length;
        }
        toArray() {
          return this.len === this.r.length ? this.r : this.r.slice(0, this.len);
        }
        cleanClass() {
          if (this.len < 4) return this;
          Z.qsortIntPair(this.r, 0, this.len - 2);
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
          return t & n.FOLD_CASE ? this.appendFoldedRange(e, e) : this.appendRange(e, e);
        }
        appendRange(e, t) {
          if (this.len > 0) for (let r = 2; r <= 4; r += 2) if (this.len >= r) {
            const n = this.r[this.len - r],
              s = this.r[this.len - r + 1];
            if (e <= s + 1 && n <= t + 1) return e < n && (this.r[this.len - r] = e), t > s && (this.r[this.len - r + 1] = t), this;
          }
          return this.r[this.len++] = e, this.r[this.len++] = t, this;
        }
        appendFoldedRange(e, t) {
          if (e <= a.MIN_FOLD && t >= a.MAX_FOLD) return this.appendRange(e, t);
          if (t < a.MIN_FOLD || e > a.MAX_FOLD) return this.appendRange(e, t);
          e < a.MIN_FOLD && (this.appendRange(e, a.MIN_FOLD - 1), e = a.MIN_FOLD), t > a.MAX_FOLD && (this.appendRange(a.MAX_FOLD + 1, t), t = a.MAX_FOLD);
          for (let r = e; r <= t; r++) {
            this.appendRange(r, r);
            for (let e = a.simpleFold(r); e !== r; e = a.simpleFold(e)) this.appendRange(e, e);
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
              s = e[r + 1];
            t <= n - 1 && this.appendRange(t, n - 1), t = s + 1;
          }
          return t <= a.MAX_RUNE && this.appendRange(t, a.MAX_RUNE), this;
        }
        appendTable(e) {
          for (let t = 0; t < e.length; ++t) {
            const r = e.getLo(t),
              n = e.getHi(t),
              s = e.getStride(t);
            if (1 !== s) for (let e = r; e <= n; e += s) this.appendRange(e, e);else this.appendRange(r, n);
          }
          return this;
        }
        appendNegatedTable(e) {
          let t = 0;
          for (let r = 0; r < e.length; ++r) {
            const n = e.getLo(r),
              s = e.getHi(r),
              o = e.getStride(r);
            if (1 !== o) for (let e = n; e <= s; e += o) t <= e - 1 && this.appendRange(t, e - 1), t = e + 1;else t <= n - 1 && this.appendRange(t, n - 1), t = s + 1;
          }
          return t <= a.MAX_RUNE && this.appendRange(t, a.MAX_RUNE), this;
        }
        appendTableWithSign(e, t) {
          return t < 0 ? this.appendNegatedTable(e) : this.appendTable(e);
        }
        negateClass() {
          let e = 0,
            t = 0;
          for (let r = 0; r < this.len; r += 2) {
            const n = this.r[r],
              s = this.r[r + 1];
            e <= n - 1 && (this.r[t] = e, this.r[t + 1] = n - 1, t += 2), e = s + 1;
          }
          return this.len = t, e <= a.MAX_RUNE && (this.r[this.len++] = e, this.r[this.len++] = a.MAX_RUNE), this;
        }
        appendClassWithSign(e, t) {
          return t < 0 ? this.appendNegatedClass(e) : this.appendClass(e);
        }
        appendGroup(e, t) {
          let r = e.cls;
          return t && (r = new Z().appendFoldedClass(r).cleanClass().toArray()), this.appendClassWithSign(r, e.sign);
        }
        toString() {
          return Z.charClassToString(this.r, this.len);
        }
      }
      class ee {
        static of(e, t) {
          return new ee(e, t);
        }
        constructor(e, t) {
          this.first = e, this.second = t;
        }
      }
      class te {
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
          return this.position += c.charCount(e), e;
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