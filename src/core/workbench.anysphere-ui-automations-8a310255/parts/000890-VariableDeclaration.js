var SLi = zei,
  Bei = class {
    constructor(e = 0, a = 0, s = !1) {
      this.i = e, this.out = a, this.nullable = s;
    }
  };
i(Bei, "Frag");
var Aze = Bei,
  qei = class YBe {
    static ANY_RUNE_NOT_NL() {
      return [0, dr.CODES.get(`
`) - 1, dr.CODES.get(`
`) + 1, Lc.MAX_RUNE];
    }
    static ANY_RUNE() {
      return [0, Lc.MAX_RUNE];
    }
    static compileRegexp(e) {
      const a = new YBe(),
        s = a.compile(e);
      return a.prog.patch(s.out, a.newInst(sl.MATCH).i), a.prog.start = s.i, a.prog;
    }
    constructor() {
      this.prog = new SLi(), this.newInst(sl.FAIL);
    }
    newInst(e) {
      return this.prog.addInst(e), new Aze(this.prog.numInst() - 1, 0, !0);
    }
    nop() {
      const e = this.newInst(sl.NOP);
      return e.out = e.i << 1, e;
    }
    fail() {
      return new Aze();
    }
    cap(e) {
      const a = this.newInst(sl.CAPTURE);
      return a.out = a.i << 1, this.prog.getInst(a.i).arg = e, this.prog.numCap < e + 1 && (this.prog.numCap = e + 1), a;
    }
    cat(e, a) {
      return e.i === 0 || a.i === 0 ? this.fail() : (this.prog.patch(e.out, a.i), new Aze(e.i, a.out, e.nullable && a.nullable));
    }
    alt(e, a) {
      if (e.i === 0) return a;
      if (a.i === 0) return e;
      const s = this.newInst(sl.ALT),
        l = this.prog.getInst(s.i);
      return l.out = e.i, l.arg = a.i, s.out = this.prog.append(e.out, a.out), s.nullable = e.nullable || a.nullable, s;
    }
    loop(e, a) {
      const s = this.newInst(sl.ALT),
        l = this.prog.getInst(s.i);
      return a ? (l.arg = e.i, s.out = s.i << 1) : (l.out = e.i, s.out = s.i << 1 | 1), this.prog.patch(e.out, s.i), s;
    }
    quest(e, a) {
      const s = this.newInst(sl.ALT),
        l = this.prog.getInst(s.i);
      return a ? (l.arg = e.i, s.out = s.i << 1) : (l.out = e.i, s.out = s.i << 1 | 1), s.out = this.prog.append(s.out, e.out), s;
    }
    star(e, a) {
      return e.nullable ? this.quest(this.plus(e, a), a) : this.loop(e, a);
    }
    plus(e, a) {
      return new Aze(e.i, this.loop(e, a).out, e.nullable);
    }
    empty(e) {
      const a = this.newInst(sl.EMPTY_WIDTH);
      return this.prog.getInst(a.i).arg = e, a.out = a.i << 1, a;
    }
    rune(e, a) {
      const s = this.newInst(sl.RUNE);
      s.nullable = !1;
      const l = this.prog.getInst(s.i);
      return l.runes = e, a &= Ia.FOLD_CASE, (e.length !== 1 || Lc.simpleFold(e[0]) === e[0]) && (a &= -2), l.arg = a, s.out = s.i << 1, (a & Ia.FOLD_CASE) === 0 && e.length === 1 || e.length === 2 && e[0] === e[1] ? l.op = sl.RUNE1 : e.length === 2 && e[0] === 0 && e[1] === Lc.MAX_RUNE ? l.op = sl.RUNE_ANY : e.length === 4 && e[0] === 0 && e[1] === dr.CODES.get(`
`) - 1 && e[2] === dr.CODES.get(`
`) + 1 && e[3] === Lc.MAX_RUNE && (l.op = sl.RUNE_ANY_NOT_NL), s;
    }
    compile(e) {
      switch (e.op) {
        case _r.Op.NO_MATCH:
          return this.fail();
        case _r.Op.EMPTY_MATCH:
          return this.nop();
        case _r.Op.LITERAL:
          if (e.runes.length === 0) return this.nop();
          {
            let a = null;
            for (let s of e.runes) {
              const l = this.rune([s], e.flags);
              a = a === null ? l : this.cat(a, l);
            }
            return a;
          }
        case _r.Op.CHAR_CLASS:
          return this.rune(e.runes, e.flags);
        case _r.Op.ANY_CHAR_NOT_NL:
          return this.rune(YBe.ANY_RUNE_NOT_NL(), 0);
        case _r.Op.ANY_CHAR:
          return this.rune(YBe.ANY_RUNE(), 0);
        case _r.Op.BEGIN_LINE:
          return this.empty(cu.EMPTY_BEGIN_LINE);
        case _r.Op.END_LINE:
          return this.empty(cu.EMPTY_END_LINE);
        case _r.Op.BEGIN_TEXT:
          return this.empty(cu.EMPTY_BEGIN_TEXT);
        case _r.Op.END_TEXT:
          return this.empty(cu.EMPTY_END_TEXT);
        case _r.Op.WORD_BOUNDARY:
          return this.empty(cu.EMPTY_WORD_BOUNDARY);
        case _r.Op.NO_WORD_BOUNDARY:
          return this.empty(cu.EMPTY_NO_WORD_BOUNDARY);
        case _r.Op.CAPTURE:
          {
            const a = this.cap(e.cap << 1),
              s = this.compile(e.subs[0]),
              l = this.cap(e.cap << 1 | 1);
            return this.cat(this.cat(a, s), l);
          }
        case _r.Op.STAR:
          return this.star(this.compile(e.subs[0]), (e.flags & Ia.NON_GREEDY) !== 0);
        case _r.Op.PLUS:
          return this.plus(this.compile(e.subs[0]), (e.flags & Ia.NON_GREEDY) !== 0);
        case _r.Op.QUEST:
          return this.quest(this.compile(e.subs[0]), (e.flags & Ia.NON_GREEDY) !== 0);
        case _r.Op.CONCAT:
          {
            if (e.subs.length === 0) return this.nop();
            {
              let a = null;
              for (let s of e.subs) {
                const l = this.compile(s);
                a = a === null ? l : this.cat(a, l);
              }
              return a;
            }
          }
        case _r.Op.ALTERNATE:
          {
            if (e.subs.length === 0) return this.nop();
            {
              let a = null;
              for (let s of e.subs) {
                const l = this.compile(s);
                a = a === null ? l : this.alt(a, l);
              }
              return a;
            }
          }
        default:
          throw new wLi("regexp: unhandled case in compile");
      }
    }
  };
i(qei, "Compiler");
var ELi = qei,
  Uei = class F8 {
    static simplify(e) {
      if (e === null) return null;
      switch (e.op) {
        case _r.Op.CAPTURE:
        case _r.Op.CONCAT:
        case _r.Op.ALTERNATE:
          {
            let a = e;
            for (let s = 0; s < e.subs.length; s++) {
              const l = e.subs[s],
                u = F8.simplify(l);
              a === e && u !== l && (a = _r.fromRegexp(e), a.runes = [], a.subs = e.subs.slice(0, e.subs.length)), a !== e && (a.subs[s] = u);
            }
            return a;
          }
        case _r.Op.STAR:
        case _r.Op.PLUS:
        case _r.Op.QUEST:
          {
            const a = F8.simplify(e.subs[0]);
            return F8.simplify1(e.op, e.flags, a, e);
          }
        case _r.Op.REPEAT:
          {
            if (e.min === 0 && e.max === 0) return new _r(_r.Op.EMPTY_MATCH);
            const a = F8.simplify(e.subs[0]);
            if (e.max === -1) {
              if (e.min === 0) return F8.simplify1(_r.Op.STAR, e.flags, a, null);
              if (e.min === 1) return F8.simplify1(_r.Op.PLUS, e.flags, a, null);
              const l = new _r(_r.Op.CONCAT),
                u = [];
              for (let p = 0; p < e.min - 1; p++) u.push(a);
              return u.push(F8.simplify1(_r.Op.PLUS, e.flags, a, null)), l.subs = u.slice(0), l;
            }
            if (e.min === 1 && e.max === 1) return a;
            let s = null;
            if (e.min > 0) {
              s = [];
              for (let l = 0; l < e.min; l++) s.push(a);
            }
            if (e.max > e.min) {
              let l = F8.simplify1(_r.Op.QUEST, e.flags, a, null);
              for (let u = e.min + 1; u < e.max; u++) {
                const p = new _r(_r.Op.CONCAT);
                p.subs = [a, l], l = F8.simplify1(_r.Op.QUEST, e.flags, p, null);
              }
              if (s === null) return l;
              s.push(l);
            }
            if (s !== null) {
              const l = new _r(_r.Op.CONCAT);
              return l.subs = s.slice(0), l;
            }
            return new _r(_r.Op.NO_MATCH);
          }
      }
      return e;
    }
    static simplify1(e, a, s, l) {
      return s.op === _r.Op.EMPTY_MATCH || e === s.op && (a & Ia.NON_GREEDY) === (s.flags & Ia.NON_GREEDY) ? s : (l !== null && l.op === e && (l.flags & Ia.NON_GREEDY) === (a & Ia.NON_GREEDY) && s === l.subs[0] || (l = new _r(e), l.flags = a, l.subs = [s]), l);
    }
  };
i(Uei, "Simplify");
var ALi = Uei,
  Gei = class {
    constructor(e, a) {
      this.sign = e, this.cls = a;
    }
  };
i(Gei, "CharGroup");
var lu = Gei,
  Wei = [48, 57],
  Hei = [9, 10, 12, 13, 32, 32],
  Vei = [48, 57, 65, 90, 95, 95, 97, 122],
  Zei = new Map([["\\d", new lu(1, Wei)], ["\\D", new lu(-1, Wei)], ["\\s", new lu(1, Hei)], ["\\S", new lu(-1, Hei)], ["\\w", new lu(1, Vei)], ["\\W", new lu(-1, Vei)]]),
  Kei = [48, 57, 65, 90, 97, 122],
  Xei = [65, 90, 97, 122],
  Yei = [0, 127],
  Jei = [9, 9, 32, 32],
  Qei = [0, 31, 127, 127],
  eti = [48, 57],
  tti = [33, 126],
  nti = [97, 122],
  rti = [32, 126],
  iti = [33, 47, 58, 64, 91, 96, 123, 126],
  ati = [9, 13, 32, 32],
  oti = [65, 90],
  sti = [48, 57, 65, 90, 95, 95, 97, 122],
  cti = [48, 57, 65, 70, 97, 102],
  lti = new Map([["[:alnum:]", new lu(1, Kei)], ["[:^alnum:]", new lu(-1, Kei)], ["[:alpha:]", new lu(1, Xei)], ["[:^alpha:]", new lu(-1, Xei)], ["[:ascii:]", new lu(1, Yei)], ["[:^ascii:]", new lu(-1, Yei)], ["[:blank:]", new lu(1, Jei)], ["[:^blank:]", new lu(-1, Jei)], ["[:cntrl:]", new lu(1, Qei)], ["[:^cntrl:]", new lu(-1, Qei)], ["[:digit:]", new lu(1, eti)], ["[:^digit:]", new lu(-1, eti)], ["[:graph:]", new lu(1, tti)], ["[:^graph:]", new lu(-1, tti)], ["[:lower:]", new lu(1, nti)], ["[:^lower:]", new lu(-1, nti)], ["[:print:]", new lu(1, rti)], ["[:^print:]", new lu(-1, rti)], ["[:punct:]", new lu(1, iti)], ["[:^punct:]", new lu(-1, iti)], ["[:space:]", new lu(1, ati)], ["[:^space:]", new lu(-1, ati)], ["[:upper:]", new lu(1, oti)], ["[:^upper:]", new lu(-1, oti)], ["[:word:]", new lu(1, sti)], ["[:^word:]", new lu(-1, sti)], ["[:xdigit:]", new lu(1, cti)], ["[:^xdigit:]", new lu(-1, cti)]]),
  uti = class kj {
    static charClassToString(e, a) {
      let s = "[";
      for (let l = 0; l < a; l += 2) {
        l > 0 && (s += " ");
        const u = e[l],
          p = e[l + 1];
        u === p ? s += `0x${u.toString(16)}` : s += `0x${u.toString(16)}-0x${p.toString(16)}`;
      }
      return s += "]", s;
    }
    static cmp(e, a, s, l) {
      const u = e[a] - s;
      return u !== 0 ? u : l - e[a + 1];
    }
    static qsortIntPair(e, a, s) {
      const l = ((a + s) / 2 | 0) & -2,
        u = e[l],
        p = e[l + 1];
      let m = a,
        b = s;
      for (; m <= b;) {
        for (; m < s && kj.cmp(e, m, u, p) < 0;) m += 2;
        for (; b > a && kj.cmp(e, b, u, p) > 0;) b -= 2;
        if (m <= b) {
          if (m !== b) {
            let g = e[m];
            e[m] = e[b], e[b] = g, g = e[m + 1], e[m + 1] = e[b + 1], e[b + 1] = g;
          }
          m += 2, b -= 2;
        }
      }
      a < b && kj.qsortIntPair(e, a, b), m < s && kj.qsortIntPair(e, m, s);
    }
    constructor(e = cu.emptyInts()) {
      this.r = e, this.len = e.length;
    }
    toArray() {
      return this.len === this.r.length ? this.r : this.r.slice(0, this.len);
    }
    cleanClass() {
      if (this.len < 4) return this;
      kj.qsortIntPair(this.r, 0, this.len - 2);
      let e = 2;
      for (let a = 2; a < this.len; a += 2) {
        const s = this.r[a],
          l = this.r[a + 1];
        if (s <= this.r[e - 1] + 1) {
          l > this.r[e - 1] && (this.r[e - 1] = l);
          continue;
        }
        this.r[e] = s, this.r[e + 1] = l, e += 2;
      }
      return this.len = e, this;
    }
    appendLiteral(e, a) {
      return (a & Ia.FOLD_CASE) !== 0 ? this.appendFoldedRange(e, e) : this.appendRange(e, e);
    }
    appendRange(e, a) {
      if (this.len > 0) {
        for (let s = 2; s <= 4; s += 2) if (this.len >= s) {
          const l = this.r[this.len - s],
            u = this.r[this.len - s + 1];
          if (e <= u + 1 && l <= a + 1) return e < l && (this.r[this.len - s] = e), a > u && (this.r[this.len - s + 1] = a), this;
        }
      }
      return this.r[this.len++] = e, this.r[this.len++] = a, this;
    }
    appendFoldedRange(e, a) {
      if (e <= Lc.MIN_FOLD && a >= Lc.MAX_FOLD) return this.appendRange(e, a);
      if (a < Lc.MIN_FOLD || e > Lc.MAX_FOLD) return this.appendRange(e, a);
      e < Lc.MIN_FOLD && (this.appendRange(e, Lc.MIN_FOLD - 1), e = Lc.MIN_FOLD), a > Lc.MAX_FOLD && (this.appendRange(Lc.MAX_FOLD + 1, a), a = Lc.MAX_FOLD);
      for (let s = e; s <= a; s++) {
        this.appendRange(s, s);
        for (let l = Lc.simpleFold(s); l !== s; l = Lc.simpleFold(l)) this.appendRange(l, l);
      }
      return this;
    }
    appendClass(e) {
      for (let a = 0; a < e.length; a += 2) this.appendRange(e[a], e[a + 1]);
      return this;
    }
    appendFoldedClass(e) {
      for (let a = 0; a < e.length; a += 2) this.appendFoldedRange(e[a], e[a + 1]);
      return this;
    }
    appendNegatedClass(e) {
      let a = 0;
      for (let s = 0; s < e.length; s += 2) {
        const l = e[s],
          u = e[s + 1];
        a <= l - 1 && this.appendRange(a, l - 1), a = u + 1;
      }
      return a <= Lc.MAX_RUNE && this.appendRange(a, Lc.MAX_RUNE), this;
    }
    appendTable(e) {
      for (let a = 0; a < e.length; ++a) {
        const s = e.getLo(a),
          l = e.getHi(a),
          u = e.getStride(a);
        if (u === 1) {
          this.appendRange(s, l);
          continue;
        }
        for (let p = s; p <= l; p += u) this.appendRange(p, p);
      }
      return this;
    }
    appendNegatedTable(e) {
      let a = 0;
      for (let s = 0; s < e.length; ++s) {
        const l = e.getLo(s),
          u = e.getHi(s),
          p = e.getStride(s);
        if (p === 1) {
          a <= l - 1 && this.appendRange(a, l - 1), a = u + 1;
          continue;
        }
        for (let m = l; m <= u; m += p) a <= m - 1 && this.appendRange(a, m - 1), a = m + 1;
      }
      return a <= Lc.MAX_RUNE && this.appendRange(a, Lc.MAX_RUNE), this;
    }
    appendTableWithSign(e, a) {
      return a < 0 ? this.appendNegatedTable(e) : this.appendTable(e);
    }
    negateClass() {
      let e = 0,
        a = 0;
      for (let s = 0; s < this.len; s += 2) {
        const l = this.r[s],
          u = this.r[s + 1];
        e <= l - 1 && (this.r[a] = e, this.r[a + 1] = l - 1, a += 2), e = u + 1;
      }
      return this.len = a, e <= Lc.MAX_RUNE && (this.r[this.len++] = e, this.r[this.len++] = Lc.MAX_RUNE), this;
    }
    appendClassWithSign(e, a) {
      return a < 0 ? this.appendNegatedClass(e) : this.appendClass(e);
    }
    appendGroup(e, a) {
      let s = e.cls;
      return a && (s = new kj().appendFoldedClass(s).cleanClass().toArray()), this.appendClassWithSign(s, e.sign);
    }
    toString() {
      return kj.charClassToString(this.r, this.len);
    }
  };
i(uti, "CharClass");
var gj = uti,
  dti = class Bdi {
    static of(e, a) {
      return new Bdi(e, a);
    }
    constructor(e, a) {
      this.first = e, this.second = a;
    }
  };
i(dti, "Pair");
var Nnn = dti,
  pti = class {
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
      return this.position += cu.charCount(e), e;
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
  };
i(pti, "StringIterator");