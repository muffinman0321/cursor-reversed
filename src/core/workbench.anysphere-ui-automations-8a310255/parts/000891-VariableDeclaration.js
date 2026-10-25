var TLi = pti,
  ag = class Lo {
    static unicodeTable(e) {
      return e === "Any" ? Nnn.of(Lo.ANY_TABLE, Lo.ANY_TABLE) : M8.CATEGORIES.has(e) ? Nnn.of(M8.CATEGORIES.get(e), M8.FOLD_CATEGORIES.get(e)) : M8.SCRIPTS.has(e) ? Nnn.of(M8.SCRIPTS.get(e), M8.FOLD_SCRIPT.get(e)) : null;
    }
    static minFoldRune(e) {
      if (e < Lc.MIN_FOLD || e > Lc.MAX_FOLD) return e;
      let a = e;
      const s = e;
      for (e = Lc.simpleFold(e); e !== s; e = Lc.simpleFold(e)) a > e && (a = e);
      return a;
    }
    static leadingRegexp(e) {
      if (e.op === _r.Op.EMPTY_MATCH) return null;
      if (e.op === _r.Op.CONCAT && e.subs.length > 0) {
        const a = e.subs[0];
        return a.op === _r.Op.EMPTY_MATCH ? null : a;
      }
      return e;
    }
    static literalRegexp(e, a) {
      const s = new _r(_r.Op.LITERAL);
      return s.flags = a, s.runes = cu.stringToRunes(e), s;
    }
    static parse(e, a) {
      return new Lo(e, a).parseInternal();
    }
    static parseRepeat(e) {
      const a = e.pos();
      if (!e.more() || !e.lookingAt("{")) return -1;
      e.skip(1);
      const s = Lo.parseInt(e);
      if (s === -1 || !e.more()) return -1;
      let l;
      if (!e.lookingAt(",")) l = s;else {
        if (e.skip(1), !e.more()) return -1;
        if (e.lookingAt("}")) l = -1;else if ((l = Lo.parseInt(e)) === -1) return -1;
      }
      if (!e.more() || !e.lookingAt("}")) return -1;
      if (e.skip(1), s < 0 || s > 1e3 || l === -2 || l > 1e3 || l >= 0 && s > l) throw new gm(Lo.ERR_INVALID_REPEAT_SIZE, e.from(a));
      return s << 16 | l & Lc.MAX_BMP;
    }
    static isValidCaptureName(e) {
      if (e.length === 0) return !1;
      for (let a = 0; a < e.length; a++) {
        const s = e.codePointAt(a);
        if (s !== dr.CODES.get("_") && !cu.isalnum(s)) return !1;
      }
      return !0;
    }
    static parseInt(e) {
      const a = e.pos();
      for (; e.more() && e.peek() >= dr.CODES.get("0") && e.peek() <= dr.CODES.get("9");) e.skip(1);
      const s = e.from(a);
      return s.length === 0 || s.length > 1 && s.codePointAt(0) === dr.CODES.get("0") ? -1 : s.length > 8 ? -2 : parseFloat(s, 10);
    }
    static isCharClass(e) {
      return e.op === _r.Op.LITERAL && e.runes.length === 1 || e.op === _r.Op.CHAR_CLASS || e.op === _r.Op.ANY_CHAR_NOT_NL || e.op === _r.Op.ANY_CHAR;
    }
    static matchRune(e, a) {
      switch (e.op) {
        case _r.Op.LITERAL:
          return e.runes.length === 1 && e.runes[0] === a;
        case _r.Op.CHAR_CLASS:
          for (let s = 0; s < e.runes.length; s += 2) if (e.runes[s] <= a && a <= e.runes[s + 1]) return !0;
          return !1;
        case _r.Op.ANY_CHAR_NOT_NL:
          return a !== dr.CODES.get(`
`);
        case _r.Op.ANY_CHAR:
          return !0;
      }
      return !1;
    }
    static mergeCharClass(e, a) {
      switch (e.op) {
        case _r.Op.ANY_CHAR:
          break;
        case _r.Op.ANY_CHAR_NOT_NL:
          Lo.matchRune(a, dr.CODES.get(`
`)) && (e.op = _r.Op.ANY_CHAR);
          break;
        case _r.Op.CHAR_CLASS:
          a.op === _r.Op.LITERAL ? e.runes = new gj(e.runes).appendLiteral(a.runes[0], a.flags).toArray() : e.runes = new gj(e.runes).appendClass(a.runes).toArray();
          break;
        case _r.Op.LITERAL:
          if (a.runes[0] === e.runes[0] && a.flags === e.flags) break;
          e.op = _r.Op.CHAR_CLASS, e.runes = new gj().appendLiteral(e.runes[0], e.flags).appendLiteral(a.runes[0], a.flags).toArray();
          break;
      }
    }
    static parseEscape(e) {
      const a = e.pos();
      if (e.skip(1), !e.more()) throw new gm(Lo.ERR_TRAILING_BACKSLASH);
      let s = e.pop();
      e: switch (s) {
        case dr.CODES.get("1"):
        case dr.CODES.get("2"):
        case dr.CODES.get("3"):
        case dr.CODES.get("4"):
        case dr.CODES.get("5"):
        case dr.CODES.get("6"):
        case dr.CODES.get("7"):
          if (!e.more() || e.peek() < dr.CODES.get("0") || e.peek() > dr.CODES.get("7")) break;
        case dr.CODES.get("0"):
          {
            let l = s - dr.CODES.get("0");
            for (let u = 1; u < 3 && !(!e.more() || e.peek() < dr.CODES.get("0") || e.peek() > dr.CODES.get("7")); u++) l = l * 8 + e.peek() - dr.CODES.get("0"), e.skip(1);
            return l;
          }
        case dr.CODES.get("x"):
          {
            if (!e.more()) break;
            if (s = e.pop(), s === dr.CODES.get("{")) {
              let p = 0,
                m = 0;
              for (;;) {
                if (!e.more()) break e;
                if (s = e.pop(), s === dr.CODES.get("}")) break;
                const b = cu.unhex(s);
                if (b < 0 || (m = m * 16 + b, m > Lc.MAX_RUNE)) break e;
                p++;
              }
              if (p === 0) break e;
              return m;
            }
            const l = cu.unhex(s);
            if (!e.more()) break;
            s = e.pop();
            const u = cu.unhex(s);
            if (l < 0 || u < 0) break;
            return l * 16 + u;
          }
        case dr.CODES.get("a"):
          return dr.CODES.get("\x07");
        case dr.CODES.get("f"):
          return dr.CODES.get("\f");
        case dr.CODES.get("n"):
          return dr.CODES.get(`
`);
        case dr.CODES.get("r"):
          return dr.CODES.get("\r");
        case dr.CODES.get("t"):
          return dr.CODES.get("	");
        case dr.CODES.get("v"):
          return dr.CODES.get("\v");
        default:
          if (s <= Lc.MAX_ASCII && !cu.isalnum(s)) return s;
          break;
      }
      throw new gm(Lo.ERR_INVALID_ESCAPE, e.from(a));
    }
    static parseClassChar(e, a) {
      if (!e.more()) throw new gm(Lo.ERR_MISSING_BRACKET, e.from(a));
      return e.lookingAt("\\") ? Lo.parseEscape(e) : e.pop();
    }
    static concatRunes(e, a) {
      return [...e, ...a];
    }
    constructor(e, a = 0) {
      this.wholeRegexp = e, this.flags = a, this.numCap = 0, this.namedGroups = {}, this.stack = [], this.free = null, this.numRegexp = 0, this.numRunes = 0, this.repeats = 0, this.height = null, this.size = null;
    }
    newRegexp(e) {
      let a = this.free;
      return a !== null && a.subs !== null && a.subs.length > 0 ? (this.free = a.subs[0], a.reinit(), a.op = e) : (a = new _r(e), this.numRegexp += 1), a;
    }
    reuse(e) {
      this.height !== null && Object.prototype.hasOwnProperty.call(this.height, e) && delete this.height[e], e.subs !== null && e.subs.length > 0 && (e.subs[0] = this.free), this.free = e;
    }
    checkLimits(e) {
      if (this.numRunes > Lo.MAX_RUNES) throw new gm(Lo.ERR_LARGE);
      this.checkSize(e), this.checkHeight(e);
    }
    checkSize(e) {
      if (this.size === null) {
        if (this.repeats === 0 && (this.repeats = 1), e.op === _r.Op.REPEAT) {
          let a = e.max;
          a === -1 && (a = e.min), a <= 0 && (a = 1), a > Lo.MAX_SIZE / this.repeats ? this.repeats = Lo.MAX_SIZE : this.repeats *= a;
        }
        if (this.numRegexp < Lo.MAX_SIZE / this.repeats) return;
        this.size = {};
        for (let a of this.stack) this.checkSize(a);
      }
      if (this.calcSize(e, !0) > Lo.MAX_SIZE) throw new gm(Lo.ERR_LARGE);
    }
    calcSize(e, a = !1) {
      if (!a && Object.prototype.hasOwnProperty.call(this.size, e)) return this.size[e];
      let s = 0;
      switch (e.op) {
        case _r.Op.LITERAL:
          {
            s = e.runes.length;
            break;
          }
        case _r.Op.CAPTURE:
        case _r.Op.STAR:
          {
            s = 2 + this.calcSize(e.subs[0]);
            break;
          }
        case _r.Op.PLUS:
        case _r.Op.QUEST:
          {
            s = 1 + this.calcSize(e.subs[0]);
            break;
          }
        case _r.Op.CONCAT:
          {
            for (let l of e.subs) s = s + this.calcSize(l);
            break;
          }
        case _r.Op.ALTERNATE:
          {
            for (let l of e.subs) s = s + this.calcSize(l);
            e.subs.length > 1 && (s = s + e.subs.length - 1);
            break;
          }
        case _r.Op.REPEAT:
          {
            let l = this.calcSize(e.subs[0]);
            if (e.max === -1) {
              e.min === 0 ? s = 2 + l : s = 1 + e.min * l;
              break;
            }
            s = e.max * l + (e.max - e.min);
            break;
          }
      }
      return s = Math.max(1, s), this.size[e] = s, s;
    }
    checkHeight(e) {
      if (!(this.numRegexp < Lo.MAX_HEIGHT)) {
        if (this.height === null) {
          this.height = {};
          for (let a of this.stack) this.checkHeight(a);
        }
        if (this.calcHeight(e, !0) > Lo.MAX_HEIGHT) throw new gm(Lo.ERR_NESTING_DEPTH);
      }
    }
    calcHeight(e, a = !1) {
      if (!a && Object.prototype.hasOwnProperty.call(this.height, e)) return this.height[e];
      let s = 1;
      for (let l of e.subs) {
        const u = this.calcHeight(l);
        s < 1 + u && (s = 1 + u);
      }
      return this.height[e] = s, s;
    }
    pop() {
      return this.stack.pop();
    }
    popToPseudo() {
      const e = this.stack.length;
      let a = e;
      for (; a > 0 && !_r.isPseudoOp(this.stack[a - 1].op);) a--;
      const s = this.stack.slice(a, e);
      return this.stack = this.stack.slice(0, a), s;
    }
    push(e) {
      if (this.numRunes += e.runes.length, e.op === _r.Op.CHAR_CLASS && e.runes.length === 2 && e.runes[0] === e.runes[1]) {
        if (this.maybeConcat(e.runes[0], this.flags & -2)) return null;
        e.op = _r.Op.LITERAL, e.runes = [e.runes[0]], e.flags = this.flags & -2;
      } else if (e.op === _r.Op.CHAR_CLASS && e.runes.length === 4 && e.runes[0] === e.runes[1] && e.runes[2] === e.runes[3] && Lc.simpleFold(e.runes[0]) === e.runes[2] && Lc.simpleFold(e.runes[2]) === e.runes[0] || e.op === _r.Op.CHAR_CLASS && e.runes.length === 2 && e.runes[0] + 1 === e.runes[1] && Lc.simpleFold(e.runes[0]) === e.runes[1] && Lc.simpleFold(e.runes[1]) === e.runes[0]) {
        if (this.maybeConcat(e.runes[0], this.flags | Ia.FOLD_CASE)) return null;
        e.op = _r.Op.LITERAL, e.runes = [e.runes[0]], e.flags = this.flags | Ia.FOLD_CASE;
      } else this.maybeConcat(-1, 0);
      return this.stack.push(e), this.checkLimits(e), e;
    }
    maybeConcat(e, a) {
      const s = this.stack.length;
      if (s < 2) return !1;
      const l = this.stack[s - 1],
        u = this.stack[s - 2];
      return l.op !== _r.Op.LITERAL || u.op !== _r.Op.LITERAL || (l.flags & Ia.FOLD_CASE) !== (u.flags & Ia.FOLD_CASE) ? !1 : (u.runes = Lo.concatRunes(u.runes, l.runes), e >= 0 ? (l.runes = [e], l.flags = a, !0) : (this.pop(), this.reuse(l), !1));
    }
    newLiteral(e, a) {
      const s = this.newRegexp(_r.Op.LITERAL);
      return s.flags = a, (a & Ia.FOLD_CASE) !== 0 && (e = Lo.minFoldRune(e)), s.runes = [e], s;
    }
    literal(e) {
      this.push(this.newLiteral(e, this.flags));
    }
    op(e) {
      const a = this.newRegexp(e);
      return a.flags = this.flags, this.push(a);
    }
    repeat(e, a, s, l, u, p) {
      let m = this.flags;
      if ((m & Ia.PERL_X) !== 0 && (u.more() && u.lookingAt("?") && (u.skip(1), m ^= Ia.NON_GREEDY), p !== -1)) throw new gm(Lo.ERR_INVALID_REPEAT_OP, u.from(p));
      const b = this.stack.length;
      if (b === 0) throw new gm(Lo.ERR_MISSING_REPEAT_ARGUMENT, u.from(l));
      const g = this.stack[b - 1];
      if (_r.isPseudoOp(g.op)) throw new gm(Lo.ERR_MISSING_REPEAT_ARGUMENT, u.from(l));
      const _ = this.newRegexp(e);
      if (_.min = a, _.max = s, _.flags = m, _.subs = [g], this.stack[b - 1] = _, this.checkLimits(_), e === _r.Op.REPEAT && (a >= 2 || s >= 2) && !this.repeatIsValid(_, 1e3)) throw new gm(Lo.ERR_INVALID_REPEAT_SIZE, u.from(l));
    }
    repeatIsValid(e, a) {
      if (e.op === _r.Op.REPEAT) {
        let s = e.max;
        if (s === 0) return !0;
        if (s < 0 && (s = e.min), s > a) return !1;
        s > 0 && (a = Math.trunc(a / s));
      }
      for (let s of e.subs) if (!this.repeatIsValid(s, a)) return !1;
      return !0;
    }
    concat() {
      this.maybeConcat(-1, 0);
      const e = this.popToPseudo();
      return e.length === 0 ? this.push(this.newRegexp(_r.Op.EMPTY_MATCH)) : this.push(this.collapse(e, _r.Op.CONCAT));
    }
    alternate() {
      const e = this.popToPseudo();
      return e.length > 0 && this.cleanAlt(e[e.length - 1]), e.length === 0 ? this.push(this.newRegexp(_r.Op.NO_MATCH)) : this.push(this.collapse(e, _r.Op.ALTERNATE));
    }
    cleanAlt(e) {
      e.op === _r.Op.CHAR_CLASS && (e.runes = new gj(e.runes).cleanClass().toArray(), e.runes.length === 2 && e.runes[0] === 0 && e.runes[1] === Lc.MAX_RUNE ? (e.runes = [], e.op = _r.Op.ANY_CHAR) : e.runes.length === 4 && e.runes[0] === 0 && e.runes[1] === dr.CODES.get(`
`) - 1 && e.runes[2] === dr.CODES.get(`
`) + 1 && e.runes[3] === Lc.MAX_RUNE && (e.runes = [], e.op = _r.Op.ANY_CHAR_NOT_NL));
    }
    collapse(e, a) {
      if (e.length === 1) return e[0];
      let s = 0;
      for (let m of e) s += m.op === a ? m.subs.length : 1;
      let l = new Array(s).fill(null),
        u = 0;
      for (let m of e) m.op === a ? (l.splice(u, m.subs.length, ...m.subs), u += m.subs.length, this.reuse(m)) : l[u++] = m;
      let p = this.newRegexp(a);
      if (p.subs = l, a === _r.Op.ALTERNATE && (p.subs = this.factor(p.subs), p.subs.length === 1)) {
        const m = p;
        p = p.subs[0], this.reuse(m);
      }
      return p;
    }
    factor(e) {
      if (e.length < 2) return e;
      let a = 0,
        s = e.length,
        l = 0,
        u = null,
        p = 0,
        m = 0,
        b = 0;
      for (let _ = 0; _ <= s; _++) {
        let k = null,
          x = 0,
          C = 0;
        if (_ < s) {
          let E = e[a + _];
          if (E.op === _r.Op.CONCAT && E.subs.length > 0 && (E = E.subs[0]), E.op === _r.Op.LITERAL && (k = E.runes, x = E.runes.length, C = E.flags & Ia.FOLD_CASE), C === m) {
            let A = 0;
            for (; A < p && A < x && u[A] === k[A];) A++;
            if (A > 0) {
              p = A;
              continue;
            }
          }
        }
        if (_ !== b) if (_ === b + 1) e[l++] = e[a + b];else {
          const E = this.newRegexp(_r.Op.LITERAL);
          E.flags = m, E.runes = u.slice(0, p);
          for (let I = b; I < _; I++) e[a + I] = this.removeLeadingString(e[a + I], p), this.checkLimits(e[a + I]);
          const A = this.collapse(e.slice(a + b, a + _), _r.Op.ALTERNATE),
            $ = this.newRegexp(_r.Op.CONCAT);
          $.subs = [E, A], e[l++] = $;
        }
        b = _, u = k, p = x, m = C;
      }
      s = l, a = 0, b = 0, l = 0;
      let g = null;
      for (let _ = 0; _ <= s; _++) {
        let k = null;
        if (!(_ < s && (k = Lo.leadingRegexp(e[a + _]), g !== null && g.equals(k) && (Lo.isCharClass(g) || g.op === _r.Op.REPEAT && g.min === g.max && Lo.isCharClass(g.subs[0]))))) {
          if (_ !== b) if (_ === b + 1) e[l++] = e[a + b];else {
            const x = g;
            for (let A = b; A < _; A++) {
              const $ = A !== b;
              e[a + A] = this.removeLeadingRegexp(e[a + A], $), this.checkLimits(e[a + A]);
            }
            const C = this.collapse(e.slice(a + b, a + _), _r.Op.ALTERNATE),
              E = this.newRegexp(_r.Op.CONCAT);
            E.subs = [x, C], e[l++] = E;
          }
          b = _, g = k;
        }
      }
      s = l, a = 0, b = 0, l = 0;
      for (let _ = 0; _ <= s; _++) if (!(_ < s && Lo.isCharClass(e[a + _]))) {
        if (_ !== b) if (_ === b + 1) e[l++] = e[a + b];else {
          let k = b;
          for (let C = b + 1; C < _; C++) {
            const E = e[a + k],
              A = e[a + C];
            (E.op < A.op || E.op === A.op && (E.runes !== null ? E.runes.length : 0) < (A.runes !== null ? A.runes.length : 0)) && (k = C);
          }
          const x = e[a + b];
          e[a + b] = e[a + k], e[a + k] = x;
          for (let C = b + 1; C < _; C++) Lo.mergeCharClass(e[a + b], e[a + C]), this.reuse(e[a + C]);
          this.cleanAlt(e[a + b]), e[l++] = e[a + b];
        }
        _ < s && (e[l++] = e[a + _]), b = _ + 1;
      }
      s = l, a = 0, b = 0, l = 0;
      for (let _ = 0; _ < s; ++_) _ + 1 < s && e[a + _].op === _r.Op.EMPTY_MATCH && e[a + _ + 1].op === _r.Op.EMPTY_MATCH || (e[l++] = e[a + _]);
      return s = l, a = 0, e.slice(a, s);
    }
    removeLeadingString(e, a) {
      if (e.op === _r.Op.CONCAT && e.subs.length > 0) {
        const s = this.removeLeadingString(e.subs[0], a);
        if (e.subs[0] = s, s.op === _r.Op.EMPTY_MATCH) switch (this.reuse(s), e.subs.length) {
          case 0:
          case 1:
            e.op = _r.Op.EMPTY_MATCH, e.subs = null;
            break;
          case 2:
            {
              const l = e;
              e = e.subs[1], this.reuse(l);
              break;
            }
          default:
            e.subs = e.subs.slice(1, e.subs.length);
            break;
        }
        return e;
      }
      return e.op === _r.Op.LITERAL && (e.runes = e.runes.slice(a, e.runes.length), e.runes.length === 0 && (e.op = _r.Op.EMPTY_MATCH)), e;
    }
    removeLeadingRegexp(e, a) {
      if (e.op === _r.Op.CONCAT && e.subs.length > 0) {
        switch (a && this.reuse(e.subs[0]), e.subs = e.subs.slice(1, e.subs.length), e.subs.length) {
          case 0:
            {
              e.op = _r.Op.EMPTY_MATCH, e.subs = _r.emptySubs();
              break;
            }
          case 1:
            {
              const s = e;
              e = e.subs[0], this.reuse(s);
              break;
            }
        }
        return e;
      }
      return a && this.reuse(e), this.newRegexp(_r.Op.EMPTY_MATCH);
    }
    parseInternal() {
      if ((this.flags & Ia.LITERAL) !== 0) return Lo.literalRegexp(this.wholeRegexp, this.flags);
      let e = -1,
        a = -1,
        s = -1;
      const l = new TLi(this.wholeRegexp);
      for (; l.more();) {
        let p = -1;
        e: switch (l.peek()) {
          case dr.CODES.get("("):
            if ((this.flags & Ia.PERL_X) !== 0 && l.lookingAt("(?")) {
              this.parsePerlFlags(l);
              break;
            }
            this.op(_r.Op.LEFT_PAREN).cap = ++this.numCap, l.skip(1);
            break;
          case dr.CODES.get("|"):
            this.parseVerticalBar(), l.skip(1);
            break;
          case dr.CODES.get(")"):
            this.parseRightParen(), l.skip(1);
            break;
          case dr.CODES.get("^"):
            (this.flags & Ia.ONE_LINE) !== 0 ? this.op(_r.Op.BEGIN_TEXT) : this.op(_r.Op.BEGIN_LINE), l.skip(1);
            break;
          case dr.CODES.get("$"):
            (this.flags & Ia.ONE_LINE) !== 0 ? this.op(_r.Op.END_TEXT).flags |= Ia.WAS_DOLLAR : this.op(_r.Op.END_LINE), l.skip(1);
            break;
          case dr.CODES.get("."):
            (this.flags & Ia.DOT_NL) !== 0 ? this.op(_r.Op.ANY_CHAR) : this.op(_r.Op.ANY_CHAR_NOT_NL), l.skip(1);
            break;
          case dr.CODES.get("["):
            this.parseClass(l);
            break;
          case dr.CODES.get("*"):
          case dr.CODES.get("+"):
          case dr.CODES.get("?"):
            {
              p = l.pos();
              let m = null;
              switch (l.pop()) {
                case dr.CODES.get("*"):
                  m = _r.Op.STAR;
                  break;
                case dr.CODES.get("+"):
                  m = _r.Op.PLUS;
                  break;
                case dr.CODES.get("?"):
                  m = _r.Op.QUEST;
                  break;
              }
              this.repeat(m, a, s, p, l, e);
              break;
            }
          case dr.CODES.get("{"):
            {
              p = l.pos();
              const m = Lo.parseRepeat(l);
              if (m < 0) {
                l.rewindTo(p), this.literal(l.pop());
                break;
              }
              a = m >> 16, s = (m & Lc.MAX_BMP) << 16 >> 16, this.repeat(_r.Op.REPEAT, a, s, p, l, e);
              break;
            }
          case dr.CODES.get("\\"):
            {
              const m = l.pos();
              if (l.skip(1), (this.flags & Ia.PERL_X) !== 0 && l.more()) switch (l.pop()) {
                case dr.CODES.get("A"):
                  this.op(_r.Op.BEGIN_TEXT);
                  break e;
                case dr.CODES.get("b"):
                  this.op(_r.Op.WORD_BOUNDARY);
                  break e;
                case dr.CODES.get("B"):
                  this.op(_r.Op.NO_WORD_BOUNDARY);
                  break e;
                case dr.CODES.get("C"):
                  throw new gm(Lo.ERR_INVALID_ESCAPE, "\\C");
                case dr.CODES.get("Q"):
                  {
                    let k = l.rest();
                    const x = k.indexOf("\\E");
                    x >= 0 && (k = k.substring(0, x)), l.skipString(k), l.skipString("\\E");
                    let C = 0;
                    for (; C < k.length;) {
                      const E = k.codePointAt(C);
                      this.literal(E), C += cu.charCount(E);
                    }
                    break e;
                  }
                case dr.CODES.get("z"):
                  this.op(_r.Op.END_TEXT);
                  break e;
                default:
                  l.rewindTo(m);
                  break;
              }
              const b = this.newRegexp(_r.Op.CHAR_CLASS);
              if (b.flags = this.flags, l.lookingAt("\\p") || l.lookingAt("\\P")) {
                const _ = new gj();
                if (this.parseUnicodeClass(l, _)) {
                  b.runes = _.toArray(), this.push(b);
                  break e;
                }
              }
              const g = new gj();
              if (this.parsePerlClassEscape(l, g)) {
                b.runes = g.toArray(), this.push(b);
                break e;
              }
              l.rewindTo(m), this.reuse(b), this.literal(Lo.parseEscape(l));
              break;
            }
          default:
            this.literal(l.pop());
            break;
        }
        e = p;
      }
      if (this.concat(), this.swapVerticalBar() && this.pop(), this.alternate(), this.stack.length !== 1) throw new gm(Lo.ERR_MISSING_PAREN, this.wholeRegexp);
      return this.stack[0].namedGroups = this.namedGroups, this.stack[0];
    }
    parsePerlFlags(e) {
      const a = e.pos(),
        s = e.rest();
      if (s.startsWith("(?P<") || s.startsWith("(?<")) {
        const m = s.charAt(2) === "P" ? 4 : 3,
          b = s.indexOf(">");
        if (b < 0) throw new gm(Lo.ERR_INVALID_NAMED_CAPTURE, s);
        const g = s.substring(m, b);
        if (e.skipString(g), e.skip(m + 1), !Lo.isValidCaptureName(g)) throw new gm(Lo.ERR_INVALID_NAMED_CAPTURE, s.substring(0, b + 1));
        const _ = this.op(_r.Op.LEFT_PAREN);
        if (_.cap = ++this.numCap, this.namedGroups[g]) throw new gm(Lo.ERR_DUPLICATE_NAMED_CAPTURE, g);
        this.namedGroups[g] = this.numCap, _.name = g;
        return;
      }
      e.skip(2);
      let l = this.flags,
        u = 1,
        p = !1;
      e: for (; e.more();) {
        const m = e.pop();
        switch (m) {
          case dr.CODES.get("i"):
            l |= Ia.FOLD_CASE, p = !0;
            break;
          case dr.CODES.get("m"):
            l &= -17, p = !0;
            break;
          case dr.CODES.get("s"):
            l |= Ia.DOT_NL, p = !0;
            break;
          case dr.CODES.get("U"):
            l |= Ia.NON_GREEDY, p = !0;
            break;
          case dr.CODES.get("-"):
            if (u < 0) break e;
            u = -1, l = ~l, p = !1;
            break;
          case dr.CODES.get(":"):
          case dr.CODES.get(")"):
            if (u < 0) {
              if (!p) break e;
              l = ~l;
            }
            m === dr.CODES.get(":") && this.op(_r.Op.LEFT_PAREN), this.flags = l;
            return;
          default:
            break e;
        }
      }
      throw new gm(Lo.ERR_INVALID_PERL_OP, e.from(a));
    }
    parseVerticalBar() {
      this.concat(), this.swapVerticalBar() || this.op(_r.Op.VERTICAL_BAR);
    }
    swapVerticalBar() {
      const e = this.stack.length;
      if (e >= 3 && this.stack[e - 2].op === _r.Op.VERTICAL_BAR && Lo.isCharClass(this.stack[e - 1]) && Lo.isCharClass(this.stack[e - 3])) {
        let a = this.stack[e - 1],
          s = this.stack[e - 3];
        if (a.op > s.op) {
          const l = s;
          s = a, a = l, this.stack[e - 3] = s;
        }
        return Lo.mergeCharClass(s, a), this.reuse(a), this.pop(), !0;
      }
      if (e >= 2) {
        const a = this.stack[e - 1],
          s = this.stack[e - 2];
        if (s.op === _r.Op.VERTICAL_BAR) return e >= 3 && this.cleanAlt(this.stack[e - 3]), this.stack[e - 2] = a, this.stack[e - 1] = s, !0;
      }
      return !1;
    }
    parseRightParen() {
      if (this.concat(), this.swapVerticalBar() && this.pop(), this.alternate(), this.stack.length < 2) throw new gm(Lo.ERR_UNEXPECTED_PAREN, this.wholeRegexp);
      const a = this.pop(),
        s = this.pop();
      if (s.op !== _r.Op.LEFT_PAREN) throw new gm(Lo.ERR_UNEXPECTED_PAREN, this.wholeRegexp);
      this.flags = s.flags, s.cap === 0 ? this.push(a) : (s.op = _r.Op.CAPTURE, s.subs = [a], this.push(s));
    }
    parsePerlClassEscape(e, a) {
      const s = e.pos();
      if ((this.flags & Ia.PERL_X) === 0 || !e.more() || e.pop() !== dr.CODES.get("\\") || !e.more()) return !1;
      e.pop();
      const l = e.from(s),
        u = Zei.has(l) ? Zei.get(l) : null;
      return u === null ? !1 : (a.appendGroup(u, (this.flags & Ia.FOLD_CASE) !== 0), !0);
    }
    parseNamedClass(e, a) {
      const s = e.rest(),
        l = s.indexOf(":]");
      if (l < 0) return !1;
      const u = s.substring(0, l + 2);
      e.skipString(u);
      const p = lti.has(u) ? lti.get(u) : null;
      if (p === null) throw new gm(Lo.ERR_INVALID_CHAR_RANGE, u);
      return a.appendGroup(p, (this.flags & Ia.FOLD_CASE) !== 0), !0;
    }
    parseUnicodeClass(e, a) {
      const s = e.pos();
      if ((this.flags & Ia.UNICODE_GROUPS) === 0 || !e.lookingAt("\\p") && !e.lookingAt("\\P")) return !1;
      e.skip(1);
      let l = 1,
        u = e.pop();
      if (u === dr.CODES.get("P") && (l = -1), !e.more()) throw e.rewindTo(s), new gm(Lo.ERR_INVALID_CHAR_RANGE, e.rest());
      u = e.pop();
      let p;
      if (u !== dr.CODES.get("{")) p = cu.runeToString(u);else {
        const _ = e.rest(),
          k = _.indexOf("}");
        if (k < 0) throw e.rewindTo(s), new gm(Lo.ERR_INVALID_CHAR_RANGE, e.rest());
        p = _.substring(0, k), e.skipString(p), e.skip(1);
      }
      p.length !== 0 && p.codePointAt(0) === dr.CODES.get("^") && (l = 0 - l, p = p.substring(1));
      const m = Lo.unicodeTable(p);
      if (m === null) throw new gm(Lo.ERR_INVALID_CHAR_RANGE, e.from(s));
      const b = m.first,
        g = m.second;
      if ((this.flags & Ia.FOLD_CASE) === 0 || g === null) a.appendTableWithSign(b, l);else {
        const _ = new gj().appendTable(b).appendTable(g).cleanClass().toArray();
        a.appendClassWithSign(_, l);
      }
      return !0;
    }
    parseClass(e) {
      const a = e.pos();
      e.skip(1);
      const s = this.newRegexp(_r.Op.CHAR_CLASS);
      s.flags = this.flags;
      const l = new gj();
      let u = 1;
      e.more() && e.lookingAt("^") && (u = -1, e.skip(1), (this.flags & Ia.CLASS_NL) === 0 && l.appendRange(dr.CODES.get(`
`), dr.CODES.get(`
`)));
      let p = !0;
      for (; !e.more() || e.peek() !== dr.CODES.get("]") || p;) {
        if (e.more() && e.lookingAt("-") && (this.flags & Ia.PERL_X) === 0 && !p) {
          const _ = e.rest();
          if (_ === "-" || !_.startsWith("-]")) throw e.rewindTo(a), new gm(Lo.ERR_INVALID_CHAR_RANGE, e.rest());
        }
        p = !1;
        const m = e.pos();
        if (e.lookingAt("[:")) {
          if (this.parseNamedClass(e, l)) continue;
          e.rewindTo(m);
        }
        if (this.parseUnicodeClass(e, l) || this.parsePerlClassEscape(e, l)) continue;
        e.rewindTo(m);
        const b = Lo.parseClassChar(e, a);
        let g = b;
        if (e.more() && e.lookingAt("-")) {
          if (e.skip(1), e.more() && e.lookingAt("]")) e.skip(-1);else if (g = Lo.parseClassChar(e, a), g < b) throw new gm(Lo.ERR_INVALID_CHAR_RANGE, e.from(m));
        }
        (this.flags & Ia.FOLD_CASE) === 0 ? l.appendRange(b, g) : l.appendFoldedRange(b, g);
      }
      e.skip(1), l.cleanClass(), u < 0 && l.negateClass(), s.runes = l.toArray(), this.push(s);
    }
  };
i(ag, "Parser"), Ye(ag, "ERR_INTERNAL_ERROR", "regexp/syntax: internal error"), Ye(ag, "ERR_INVALID_CHAR_RANGE", "invalid character class range"), Ye(ag, "ERR_INVALID_ESCAPE", "invalid escape sequence"), Ye(ag, "ERR_INVALID_NAMED_CAPTURE", "invalid named capture"), Ye(ag, "ERR_INVALID_PERL_OP", "invalid or unsupported Perl syntax"), Ye(ag, "ERR_INVALID_REPEAT_OP", "invalid nested repetition operator"), Ye(ag, "ERR_INVALID_REPEAT_SIZE", "invalid repeat count"), Ye(ag, "ERR_MISSING_BRACKET", "missing closing ]"), Ye(ag, "ERR_MISSING_PAREN", "missing closing )"), Ye(ag, "ERR_MISSING_REPEAT_ARGUMENT", "missing argument to repetition operator"), Ye(ag, "ERR_TRAILING_BACKSLASH", "trailing backslash at end of expression"), Ye(ag, "ERR_DUPLICATE_NAMED_CAPTURE", "duplicate capture group name"), Ye(ag, "ERR_UNEXPECTED_PAREN", "unexpected )"), Ye(ag, "ERR_NESTING_DEPTH", "expression nests too deeply"), Ye(ag, "ERR_LARGE", "expression too large"), Ye(ag, "MAX_HEIGHT", 1e3), Ye(ag, "MAX_SIZE", 3355443), Ye(ag, "MAX_RUNES", 33554432), Ye(ag, "ANY_TABLE", new pn(new Uint32Array([0, Lc.MAX_RUNE, 1])));
var $Li = ag,
  mti = class {
    constructor(e) {
      this.value = e;
    }
    get() {
      return this.value;
    }
    set(e) {
      this.value = e;
    }
    compareAndSet(e, a) {
      return this.value === e ? (this.value = a, !0) : !1;
    }
  };
i(mti, "AtomicReference");