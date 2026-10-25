Machine = class _Machine {
      static fromRE2(re22) {
        const m2 = new _Machine();
        m2.prog = re22.prog;
        m2.re2 = re22;
        m2.q0 = new Queue(m2.prog.numInst());
        m2.q1 = new Queue(m2.prog.numInst());
        m2.pool = [];
        m2.poolSize = 0;
        m2.matched = false;
        m2.matchcap = Array(m2.prog.numCap < 2 ? 2 : m2.prog.numCap).fill(0);
        m2.ncap = 0;
        return m2;
      }
      static fromMachine(machine) {
        const m2 = new _Machine();
        m2.re2 = machine.re2;
        m2.prog = machine.prog;
        m2.q0 = machine.q0;
        m2.q1 = machine.q1;
        m2.pool = machine.pool;
        m2.poolSize = machine.poolSize;
        m2.matched = machine.matched;
        m2.matchcap = machine.matchcap;
        m2.ncap = machine.ncap;
        return m2;
      }
      init(ncap) {
        this.ncap = ncap;
        if (ncap > this.matchcap.length) {
          this.initNewCap(ncap);
        } else {
          this.resetCap(ncap);
        }
      }
      resetCap(ncap) {
        for (let i = 0; i < this.poolSize; i++) {
          const t = this.pool[i];
          t.cap = Array(ncap).fill(0);
        }
      }
      initNewCap(ncap) {
        for (let i = 0; i < this.poolSize; i++) {
          const t = this.pool[i];
          t.cap = Array(ncap).fill(0);
        }
        this.matchcap = Array(ncap).fill(0);
      }
      submatches() {
        if (this.ncap === 0) {
          return Utils.emptyInts();
        }
        return this.matchcap.slice(0, this.ncap);
      }
      alloc(inst) {
        let t;
        if (this.poolSize > 0) {
          this.poolSize--;
          t = this.pool[this.poolSize];
        } else {
          t = new Thread();
        }
        t.inst = inst;
        return t;
      }
      freeQueue(queue, from2 = 0) {
        const numberOfThread = queue.size - from2;
        const requiredPoolLength = this.poolSize + numberOfThread;
        if (this.pool.length < requiredPoolLength) {
          this.pool = this.pool.slice(0, Math.max(this.pool.length * 2, requiredPoolLength));
        }
        for (let i = from2; i < queue.size; i++) {
          const t = queue.denseThreads[i];
          if (t !== null) {
            this.pool[this.poolSize] = t;
            this.poolSize++;
          }
        }
        queue.clear();
      }
      freeThread(t) {
        if (this.pool.length <= this.poolSize) {
          this.pool = this.pool.slice(0, this.pool.length * 2);
        }
        this.pool[this.poolSize] = t;
        this.poolSize++;
      }
      match(input, pos, anchor) {
        const startCond = this.re2.cond;
        if (startCond === Utils.EMPTY_ALL) {
          return false;
        }
        if ((anchor === RE2Flags.ANCHOR_START || anchor === RE2Flags.ANCHOR_BOTH) && pos !== 0) {
          return false;
        }
        this.matched = false;
        this.matchcap = Array(this.prog.numCap).fill(-1);
        let runq = this.q0;
        let nextq = this.q1;
        let r = input.step(pos);
        let rune = r >> 3;
        let width = r & 7;
        let rune1 = -1;
        let width1 = 0;
        if (r !== MachineInputBase.EOF()) {
          r = input.step(pos + width);
          rune1 = r >> 3;
          width1 = r & 7;
        }
        let flag;
        if (pos === 0) {
          flag = Utils.emptyOpContext(-1, rune);
        } else {
          flag = input.context(pos);
        }
        while (true) {
          if (runq.isEmpty()) {
            if ((startCond & Utils.EMPTY_BEGIN_TEXT) !== 0 && pos !== 0) {
              break;
            }
            if (this.matched) {
              break;
            }
            if (!(this.re2.prefix.length === 0) && rune1 !== this.re2.prefixRune && input.canCheckPrefix()) {
              const advance = input.index(this.re2, pos);
              if (advance < 0) {
                break;
              }
              pos += advance;
              r = input.step(pos);
              rune = r >> 3;
              width = r & 7;
              r = input.step(pos + width);
              rune1 = r >> 3;
              width1 = r & 7;
            }
          }
          if (!this.matched && (pos === 0 || anchor === RE2Flags.UNANCHORED)) {
            if (this.ncap > 0) {
              this.matchcap[0] = pos;
            }
            this.add(runq, this.prog.start, pos, this.matchcap, flag, null);
          }
          const nextPos = pos + width;
          flag = input.context(nextPos);
          this.step(runq, nextq, pos, nextPos, rune, flag, anchor, pos === input.endPos());
          if (width === 0) {
            break;
          }
          if (this.ncap === 0 && this.matched) {
            break;
          }
          pos += width;
          rune = rune1;
          width = width1;
          if (rune !== -1) {
            r = input.step(pos + width);
            rune1 = r >> 3;
            width1 = r & 7;
          }
          const tmpq = runq;
          runq = nextq;
          nextq = tmpq;
        }
        this.freeQueue(nextq);
        return this.matched;
      }
      step(runq, nextq, pos, nextPos, c, nextCond, anchor, atEnd) {
        const longest = this.re2.longest;
        for (let j2 = 0; j2 < runq.size; j2++) {
          let t = runq.denseThreads[j2];
          if (t === null) {
            continue;
          }
          if (longest && this.matched && this.ncap > 0 && this.matchcap[0] < t.cap[0]) {
            this.freeThread(t);
            continue;
          }
          const i = t.inst;
          let add2 = false;
          switch (i.op) {
            case Inst.MATCH:
              if (anchor === RE2Flags.ANCHOR_BOTH && !atEnd) {
                break;
              }
              if (this.ncap > 0 && (!longest || !this.matched || this.matchcap[1] < pos)) {
                t.cap[1] = pos;
                this.matchcap = t.cap.slice(0, this.ncap);
              }
              if (!longest) {
                this.freeQueue(runq, j2 + 1);
              }
              this.matched = true;
              break;
            case Inst.RUNE:
              add2 = i.matchRune(c);
              break;
            case Inst.RUNE1:
              add2 = c === i.runes[0];
              break;
            case Inst.RUNE_ANY:
              add2 = true;
              break;
            case Inst.RUNE_ANY_NOT_NL:
              add2 = c !== Codepoint.CODES.get("\n");
              break;
            default:
              throw new Error("bad inst");
          }
          if (add2) {
            t = this.add(nextq, i.out, nextPos, t.cap, nextCond, t);
          }
          if (t !== null) {
            this.freeThread(t);
            runq.denseThreads[j2] = null;
          }
        }
        runq.clear();
      }
      add(q2, pc, pos, cap, cond, t) {
        if (pc === 0) {
          return t;
        }
        if (q2.contains(pc)) {
          return t;
        }
        const d = q2.add(pc);
        const inst = this.prog.inst[pc];
        switch (inst.op) {
          case Inst.FAIL:
            break;
          case Inst.ALT:
          case Inst.ALT_MATCH:
            t = this.add(q2, inst.out, pos, cap, cond, t);
            t = this.add(q2, inst.arg, pos, cap, cond, t);
            break;
          case Inst.EMPTY_WIDTH:
            if ((inst.arg & ~cond) === 0) {
              t = this.add(q2, inst.out, pos, cap, cond, t);
            }
            break;
          case Inst.NOP:
            t = this.add(q2, inst.out, pos, cap, cond, t);
            break;
          case Inst.CAPTURE:
            if (inst.arg < this.ncap) {
              const opos = cap[inst.arg];
              cap[inst.arg] = pos;
              this.add(q2, inst.out, pos, cap, cond, null);
              cap[inst.arg] = opos;
            } else {
              t = this.add(q2, inst.out, pos, cap, cond, t);
            }
            break;
          case Inst.MATCH:
          case Inst.RUNE:
          case Inst.RUNE1:
          case Inst.RUNE_ANY:
          case Inst.RUNE_ANY_NOT_NL:
            if (t === null) {
              t = this.alloc(inst);
            } else {
              t.inst = inst;
            }
            if (this.ncap > 0 && t.cap !== cap) {
              t.cap = cap.slice(0, this.ncap);
            }
            q2.denseThreads[d] = t;
            t = null;
            break;
          default:
            throw new Error("unhandled");
        }
        return t;
      }
    };
    Regexp = class _Regexp {
      static Op = createEnum(["NO_MATCH", "EMPTY_MATCH", "LITERAL", "CHAR_CLASS", "ANY_CHAR_NOT_NL", "ANY_CHAR", "BEGIN_LINE", "END_LINE", "BEGIN_TEXT", "END_TEXT", "WORD_BOUNDARY", "NO_WORD_BOUNDARY", "CAPTURE", "STAR", "PLUS", "QUEST", "REPEAT", "CONCAT", "ALTERNATE", "LEFT_PAREN", "VERTICAL_BAR"]);
      static isPseudoOp(op) {
        return op >= _Regexp.Op.LEFT_PAREN;
      }
      static emptySubs() {
        return [];
      }
      static quoteIfHyphen(rune) {
        if (rune === Codepoint.CODES.get("-")) {
          return "\\";
        }
        return "";
      }
      static fromRegexp(re3) {
        const regex = new _Regexp(re3.op);
        regex.flags = re3.flags;
        regex.subs = re3.subs;
        regex.runes = re3.runes;
        regex.cap = re3.cap;
        regex.min = re3.min;
        regex.max = re3.max;
        regex.name = re3.name;
        regex.namedGroups = re3.namedGroups;
        return regex;
      }
      constructor(op) {
        this.op = op;
        this.flags = 0;
        this.subs = _Regexp.emptySubs();
        this.runes = [];
        this.min = 0;
        this.max = 0;
        this.cap = 0;
        this.name = null;
        this.namedGroups = {};
      }
      reinit() {
        this.flags = 0;
        this.subs = _Regexp.emptySubs();
        this.runes = [];
        this.cap = 0;
        this.min = 0;
        this.max = 0;
        this.name = null;
        this.namedGroups = {};
      }
      toString() {
        return this.appendTo();
      }
      appendTo() {
        let out = "";
        switch (this.op) {
          case _Regexp.Op.NO_MATCH:
            out += "[^\\x00-\\x{10FFFF}]";
            break;
          case _Regexp.Op.EMPTY_MATCH:
            out += "(?:)";
            break;
          case _Regexp.Op.STAR:
          case _Regexp.Op.PLUS:
          case _Regexp.Op.QUEST:
          case _Regexp.Op.REPEAT:
            {
              const sub = this.subs[0];
              if (sub.op > _Regexp.Op.CAPTURE || sub.op === _Regexp.Op.LITERAL && sub.runes.length > 1) {
                out += `(?:${sub.appendTo()})`;
              } else {
                out += sub.appendTo();
              }
              switch (this.op) {
                case _Regexp.Op.STAR:
                  out += "*";
                  break;
                case _Regexp.Op.PLUS:
                  out += "+";
                  break;
                case _Regexp.Op.QUEST:
                  out += "?";
                  break;
                case _Regexp.Op.REPEAT:
                  out += `{${this.min}`;
                  if (this.min !== this.max) {
                    out += ",";
                    if (this.max >= 0) {
                      out += this.max;
                    }
                  }
                  out += "}";
                  break;
              }
              if ((this.flags & RE2Flags.NON_GREEDY) !== 0) {
                out += "?";
              }
              break;
            }
          case _Regexp.Op.CONCAT:
            {
              for (let sub of this.subs) {
                if (sub.op === _Regexp.Op.ALTERNATE) {
                  out += `(?:${sub.appendTo()})`;
                } else {
                  out += sub.appendTo();
                }
              }
              break;
            }
          case _Regexp.Op.ALTERNATE:
            {
              let sep12 = "";
              for (let sub of this.subs) {
                out += sep12;
                sep12 = "|";
                out += sub.appendTo();
              }
              break;
            }
          case _Regexp.Op.LITERAL:
            if ((this.flags & RE2Flags.FOLD_CASE) !== 0) {
              out += "(?i:";
            }
            for (let rune of this.runes) {
              out += Utils.escapeRune(rune);
            }
            if ((this.flags & RE2Flags.FOLD_CASE) !== 0) {
              out += ")";
            }
            break;
          case _Regexp.Op.ANY_CHAR_NOT_NL:
            out += "(?-s:.)";
            break;
          case _Regexp.Op.ANY_CHAR:
            out += "(?s:.)";
            break;
          case _Regexp.Op.CAPTURE:
            if (this.name === null || this.name.length === 0) {
              out += "(";
            } else {
              out += `(?P<${this.name}>`;
            }
            if (this.subs[0].op !== _Regexp.Op.EMPTY_MATCH) {
              out += this.subs[0].appendTo();
            }
            out += ")";
            break;
          case _Regexp.Op.BEGIN_TEXT:
            out += "\\A";
            break;
          case _Regexp.Op.END_TEXT:
            if ((this.flags & RE2Flags.WAS_DOLLAR) !== 0) {
              out += "(?-m:$)";
            } else {
              out += "\\z";
            }
            break;
          case _Regexp.Op.BEGIN_LINE:
            out += "^";
            break;
          case _Regexp.Op.END_LINE:
            out += "$";
            break;
          case _Regexp.Op.WORD_BOUNDARY:
            out += "\\b";
            break;
          case _Regexp.Op.NO_WORD_BOUNDARY:
            out += "\\B";
            break;
          case _Regexp.Op.CHAR_CLASS:
            if (this.runes.length % 2 !== 0) {
              out += "[invalid char class]";
              break;
            }
            out += "[";
            if (this.runes.length === 0) {
              out += "^\\x00-\\x{10FFFF}";
            } else if (this.runes[0] === 0 && this.runes[this.runes.length - 1] === Unicode.MAX_RUNE) {
              out += "^";
              for (let i = 1; i < this.runes.length - 1; i += 2) {
                const lo2 = this.runes[i] + 1;
                const hi2 = this.runes[i + 1] - 1;
                out += _Regexp.quoteIfHyphen(lo2);
                out += Utils.escapeRune(lo2);
                if (lo2 !== hi2) {
                  out += "-";
                  out += _Regexp.quoteIfHyphen(hi2);
                  out += Utils.escapeRune(hi2);
                }
              }
            } else {
              for (let i = 0; i < this.runes.length; i += 2) {
                const lo2 = this.runes[i];
                const hi2 = this.runes[i + 1];
                out += _Regexp.quoteIfHyphen(lo2);
                out += Utils.escapeRune(lo2);
                if (lo2 !== hi2) {
                  out += "-";
                  out += _Regexp.quoteIfHyphen(hi2);
                  out += Utils.escapeRune(hi2);
                }
              }
            }
            out += "]";
            break;
          default:
            out += this.op;
            break;
        }
        return out;
      }
      maxCap() {
        let m2 = 0;
        if (this.op === _Regexp.Op.CAPTURE) {
          m2 = this.cap;
        }
        if (this.subs !== null) {
          for (let sub of this.subs) {
            const n = sub.maxCap();
            if (m2 < n) {
              m2 = n;
            }
          }
        }
        return m2;
      }
      equals(that) {
        if (!(that !== null && that instanceof _Regexp)) {
          return false;
        }
        if (this.op !== that.op) {
          return false;
        }
        switch (this.op) {
          case _Regexp.Op.END_TEXT:
            {
              if ((this.flags & RE2Flags.WAS_DOLLAR) !== (that.flags & RE2Flags.WAS_DOLLAR)) {
                return false;
              }
              break;
            }
          case _Regexp.Op.LITERAL:
          case _Regexp.Op.CHAR_CLASS:
            {
              if (this.runes === null && that.runes === null) {
                break;
              }
              if (this.runes === null || that.runes === null) {
                return false;
              }
              if (this.runes.length !== that.runes.length) {
                return false;
              }
              for (let i = 0; i < this.runes.length; i++) {
                if (this.runes[i] !== that.runes[i]) {
                  return false;
                }
              }
              break;
            }
          case _Regexp.Op.ALTERNATE:
          case _Regexp.Op.CONCAT:
            {
              if (this.subs.length !== that.subs.length) {
                return false;
              }
              for (let i = 0; i < this.subs.length; ++i) {
                if (!this.subs[i].equals(that.subs[i])) {
                  return false;
                }
              }
              break;
            }
          case _Regexp.Op.STAR:
          case _Regexp.Op.PLUS:
          case _Regexp.Op.QUEST:
            {
              if ((this.flags & RE2Flags.NON_GREEDY) !== (that.flags & RE2Flags.NON_GREEDY) || !this.subs[0].equals(that.subs[0])) {
                return false;
              }
              break;
            }
          case _Regexp.Op.REPEAT:
            {
              if ((this.flags & RE2Flags.NON_GREEDY) !== (that.flags & RE2Flags.NON_GREEDY) || this.min !== that.min || this.max !== that.max || !this.subs[0].equals(that.subs[0])) {
                return false;
              }
              break;
            }
          case _Regexp.Op.CAPTURE:
            {
              if (this.cap !== that.cap || (this.name === null ? that.name !== null : this.name !== that.name) || !this.subs[0].equals(that.subs[0])) {
                return false;
              }
              break;
            }
        }
        return true;
      }
    };
    Prog = class {
      constructor() {
        this.inst = [];
        this.start = 0;
        this.numCap = 2;
      }
      getInst(pc) {
        return this.inst[pc];
      }
      numInst() {
        return this.inst.length;
      }
      addInst(op) {
        this.inst.push(new Inst(op));
      }
      skipNop(pc) {
        let i = this.inst[pc];
        while (i.op === Inst.NOP || i.op === Inst.CAPTURE) {
          i = this.inst[pc];
          pc = i.out;
        }
        return i;
      }
      prefix() {
        let prefix = "";
        let i = this.skipNop(this.start);
        if (!Inst.isRuneOp(i.op) || i.runes.length !== 1) {
          return [i.op === Inst.MATCH, prefix];
        }
        while (Inst.isRuneOp(i.op) && i.runes.length === 1 && (i.arg & RE2Flags.FOLD_CASE) === 0) {
          prefix += String.fromCodePoint(i.runes[0]);
          i = this.skipNop(i.out);
        }
        return [i.op === Inst.MATCH, prefix];
      }
      startCond() {
        let flag = 0;
        let pc = this.start;
        loop: for (;;) {
          const i = this.inst[pc];
          switch (i.op) {
            case Inst.EMPTY_WIDTH:
              flag |= i.arg;
              break;
            case Inst.FAIL:
              return -1;
            case Inst.CAPTURE:
            case Inst.NOP:
              break;
            default:
              break loop;
          }
          pc = i.out;
        }
        return flag;
      }
      next(l) {
        const i = this.inst[l >> 1];
        if ((l & 1) === 0) {
          return i.out;
        }
        return i.arg;
      }
      patch(l, val) {
        while (l !== 0) {
          const i = this.inst[l >> 1];
          if ((l & 1) === 0) {
            l = i.out;
            i.out = val;
          } else {
            l = i.arg;
            i.arg = val;
          }
        }
      }
      append(l1, l2) {
        if (l1 === 0) {
          return l2;
        }
        if (l2 === 0) {
          return l1;
        }
        let last = l1;
        for (;;) {
          const next = this.next(last);
          if (next === 0) {
            break;
          }
          last = next;
        }
        const i = this.inst[last >> 1];
        if ((last & 1) === 0) {
          i.out = l2;
        } else {
          i.arg = l2;
        }
        return l1;
      }
      toString() {
        let out = "";
        for (let pc = 0; pc < this.inst.length; pc++) {
          const len = out.length;
          out += pc;
          if (pc === this.start) {
            out += "*";
          }
          out += "        ".substring(out.length - len);
          out += this.inst[pc];
          out += "\n";
        }
        return out;
      }
    };
    Frag = class {
      constructor(i = 0, out = 0, nullable2 = false) {
        this.i = i;
        this.out = out;
        this.nullable = nullable2;
      }
    };
    Compiler = class _Compiler {
      static ANY_RUNE_NOT_NL() {
        return [0, Codepoint.CODES.get("\n") - 1, Codepoint.CODES.get("\n") + 1, Unicode.MAX_RUNE];
      }
      static ANY_RUNE() {
        return [0, Unicode.MAX_RUNE];
      }
      static compileRegexp(re3) {
        const c = new _Compiler();
        const f2 = c.compile(re3);
        c.prog.patch(f2.out, c.newInst(Inst.MATCH).i);
        c.prog.start = f2.i;
        return c.prog;
      }
      constructor() {
        this.prog = new Prog();
        this.newInst(Inst.FAIL);
      }
      newInst(op) {
        this.prog.addInst(op);
        return new Frag(this.prog.numInst() - 1, 0, true);
      }
      nop() {
        const f2 = this.newInst(Inst.NOP);
        f2.out = f2.i << 1;
        return f2;
      }
      fail() {
        return new Frag();
      }
      cap(arg) {
        const f2 = this.newInst(Inst.CAPTURE);
        f2.out = f2.i << 1;
        this.prog.getInst(f2.i).arg = arg;
        if (this.prog.numCap < arg + 1) {
          this.prog.numCap = arg + 1;
        }
        return f2;
      }
      cat(f1, f2) {
        if (f1.i === 0 || f2.i === 0) {
          return this.fail();
        }
        this.prog.patch(f1.out, f2.i);
        return new Frag(f1.i, f2.out, f1.nullable && f2.nullable);
      }
      alt(f1, f2) {
        if (f1.i === 0) {
          return f2;
        }
        if (f2.i === 0) {
          return f1;
        }
        const f3 = this.newInst(Inst.ALT);
        const i = this.prog.getInst(f3.i);
        i.out = f1.i;
        i.arg = f2.i;
        f3.out = this.prog.append(f1.out, f2.out);
        f3.nullable = f1.nullable || f2.nullable;
        return f3;
      }
      loop(f1, nongreedy) {
        const f2 = this.newInst(Inst.ALT);
        const i = this.prog.getInst(f2.i);
        if (nongreedy) {
          i.arg = f1.i;
          f2.out = f2.i << 1;
        } else {
          i.out = f1.i;
          f2.out = f2.i << 1 | 1;
        }
        this.prog.patch(f1.out, f2.i);
        return f2;
      }
      quest(f1, nongreedy) {
        const f2 = this.newInst(Inst.ALT);
        const i = this.prog.getInst(f2.i);
        if (nongreedy) {
          i.arg = f1.i;
          f2.out = f2.i << 1;
        } else {
          i.out = f1.i;
          f2.out = f2.i << 1 | 1;
        }
        f2.out = this.prog.append(f2.out, f1.out);
        return f2;
      }
      star(f1, nongreedy) {
        if (f1.nullable) {
          return this.quest(this.plus(f1, nongreedy), nongreedy);
        }
        return this.loop(f1, nongreedy);
      }
      plus(f1, nongreedy) {
        return new Frag(f1.i, this.loop(f1, nongreedy).out, f1.nullable);
      }
      empty(op) {
        const f2 = this.newInst(Inst.EMPTY_WIDTH);
        this.prog.getInst(f2.i).arg = op;
        f2.out = f2.i << 1;
        return f2;
      }
      rune(runes, flags) {
        const f2 = this.newInst(Inst.RUNE);
        f2.nullable = false;
        const i = this.prog.getInst(f2.i);
        i.runes = runes;
        flags &= RE2Flags.FOLD_CASE;
        if (runes.length !== 1 || Unicode.simpleFold(runes[0]) === runes[0]) {
          flags &= -2;
        }
        i.arg = flags;
        f2.out = f2.i << 1;
        if ((flags & RE2Flags.FOLD_CASE) === 0 && runes.length === 1 || runes.length === 2 && runes[0] === runes[1]) {
          i.op = Inst.RUNE1;
        } else if (runes.length === 2 && runes[0] === 0 && runes[1] === Unicode.MAX_RUNE) {
          i.op = Inst.RUNE_ANY;
        } else if (runes.length === 4 && runes[0] === 0 && runes[1] === Codepoint.CODES.get("\n") - 1 && runes[2] === Codepoint.CODES.get("\n") + 1 && runes[3] === Unicode.MAX_RUNE) {
          i.op = Inst.RUNE_ANY_NOT_NL;
        }
        return f2;
      }
      compile(re3) {
        switch (re3.op) {
          case Regexp.Op.NO_MATCH:
            return this.fail();
          case Regexp.Op.EMPTY_MATCH:
            return this.nop();
          case Regexp.Op.LITERAL:
            if (re3.runes.length === 0) {
              return this.nop();
            } else {
              let f2 = null;
              for (let r of re3.runes) {
                const f1 = this.rune([r], re3.flags);
                f2 = f2 === null ? f1 : this.cat(f2, f1);
              }
              return f2;
            }
          case Regexp.Op.CHAR_CLASS:
            return this.rune(re3.runes, re3.flags);
          case Regexp.Op.ANY_CHAR_NOT_NL:
            return this.rune(_Compiler.ANY_RUNE_NOT_NL(), 0);
          case Regexp.Op.ANY_CHAR:
            return this.rune(_Compiler.ANY_RUNE(), 0);
          case Regexp.Op.BEGIN_LINE:
            return this.empty(Utils.EMPTY_BEGIN_LINE);
          case Regexp.Op.END_LINE:
            return this.empty(Utils.EMPTY_END_LINE);
          case Regexp.Op.BEGIN_TEXT:
            return this.empty(Utils.EMPTY_BEGIN_TEXT);
          case Regexp.Op.END_TEXT:
            return this.empty(Utils.EMPTY_END_TEXT);
          case Regexp.Op.WORD_BOUNDARY:
            return this.empty(Utils.EMPTY_WORD_BOUNDARY);
          case Regexp.Op.NO_WORD_BOUNDARY:
            return this.empty(Utils.EMPTY_NO_WORD_BOUNDARY);
          case Regexp.Op.CAPTURE:
            {
              const bra = this.cap(re3.cap << 1);
              const sub = this.compile(re3.subs[0]);
              const ket = this.cap(re3.cap << 1 | 1);
              return this.cat(this.cat(bra, sub), ket);
            }
          case Regexp.Op.STAR:
            return this.star(this.compile(re3.subs[0]), (re3.flags & RE2Flags.NON_GREEDY) !== 0);
          case Regexp.Op.PLUS:
            return this.plus(this.compile(re3.subs[0]), (re3.flags & RE2Flags.NON_GREEDY) !== 0);
          case Regexp.Op.QUEST:
            return this.quest(this.compile(re3.subs[0]), (re3.flags & RE2Flags.NON_GREEDY) !== 0);
          case Regexp.Op.CONCAT:
            {
              if (re3.subs.length === 0) {
                return this.nop();
              } else {
                let f2 = null;
                for (let sub of re3.subs) {
                  const f1 = this.compile(sub);
                  f2 = f2 === null ? f1 : this.cat(f2, f1);
                }
                return f2;
              }
            }
          case Regexp.Op.ALTERNATE:
            {
              if (re3.subs.length === 0) {
                return this.nop();
              } else {
                let f2 = null;
                for (let sub of re3.subs) {
                  const f1 = this.compile(sub);
                  f2 = f2 === null ? f1 : this.alt(f2, f1);
                }
                return f2;
              }
            }
          default:
            throw new RE2JSCompileException("regexp: unhandled case in compile");
        }
      }
    };
    Simplify = class _Simplify {
      static simplify(re3) {
        if (re3 === null) {
          return null;
        }
        switch (re3.op) {
          case Regexp.Op.CAPTURE:
          case Regexp.Op.CONCAT:
          case Regexp.Op.ALTERNATE:
            {
              let nre = re3;
              for (let i = 0; i < re3.subs.length; i++) {
                const sub = re3.subs[i];
                const nsub = _Simplify.simplify(sub);
                if (nre === re3 && nsub !== sub) {
                  nre = Regexp.fromRegexp(re3);
                  nre.runes = [];
                  nre.subs = re3.subs.slice(0, re3.subs.length);
                }
                if (nre !== re3) {
                  nre.subs[i] = nsub;
                }
              }
              return nre;
            }
          case Regexp.Op.STAR:
          case Regexp.Op.PLUS:
          case Regexp.Op.QUEST:
            {
              const sub = _Simplify.simplify(re3.subs[0]);
              return _Simplify.simplify1(re3.op, re3.flags, sub, re3);
            }
          case Regexp.Op.REPEAT:
            {
              if (re3.min === 0 && re3.max === 0) {
                return new Regexp(Regexp.Op.EMPTY_MATCH);
              }
              const sub = _Simplify.simplify(re3.subs[0]);
              if (re3.max === -1) {
                if (re3.min === 0) {
                  return _Simplify.simplify1(Regexp.Op.STAR, re3.flags, sub, null);
                }
                if (re3.min === 1) {
                  return _Simplify.simplify1(Regexp.Op.PLUS, re3.flags, sub, null);
                }
                const nre = new Regexp(Regexp.Op.CONCAT);
                const subs = [];
                for (let i = 0; i < re3.min - 1; i++) {
                  subs.push(sub);
                }
                subs.push(_Simplify.simplify1(Regexp.Op.PLUS, re3.flags, sub, null));
                nre.subs = subs.slice(0);
                return nre;
              }
              if (re3.min === 1 && re3.max === 1) {
                return sub;
              }
              let prefixSubs = null;
              if (re3.min > 0) {
                prefixSubs = [];
                for (let i = 0; i < re3.min; i++) {
                  prefixSubs.push(sub);
                }
              }
              if (re3.max > re3.min) {
                let suffix = _Simplify.simplify1(Regexp.Op.QUEST, re3.flags, sub, null);
                for (let i = re3.min + 1; i < re3.max; i++) {
                  const nre2 = new Regexp(Regexp.Op.CONCAT);
                  nre2.subs = [sub, suffix];
                  suffix = _Simplify.simplify1(Regexp.Op.QUEST, re3.flags, nre2, null);
                }
                if (prefixSubs === null) {
                  return suffix;
                }
                prefixSubs.push(suffix);
              }
              if (prefixSubs !== null) {
                const prefix = new Regexp(Regexp.Op.CONCAT);
                prefix.subs = prefixSubs.slice(0);
                return prefix;
              }
              return new Regexp(Regexp.Op.NO_MATCH);
            }
        }
        return re3;
      }
      static simplify1(op, flags, sub, re3) {
        if (sub.op === Regexp.Op.EMPTY_MATCH) {
          return sub;
        }
        if (op === sub.op && (flags & RE2Flags.NON_GREEDY) === (sub.flags & RE2Flags.NON_GREEDY)) {
          return sub;
        }
        if (re3 !== null && re3.op === op && (re3.flags & RE2Flags.NON_GREEDY) === (flags & RE2Flags.NON_GREEDY) && sub === re3.subs[0]) {
          return re3;
        }
        re3 = new Regexp(op);
        re3.flags = flags;
        re3.subs = [sub];
        return re3;
      }
    };
    CharGroup = class {
      constructor(sign, cls) {
        this.sign = sign;
        this.cls = cls;
      }
    };
    code1 = [48, 57];
    code2 = [9, 10, 12, 13, 32, 32];
    code3 = [48, 57, 65, 90, 95, 95, 97, 122];
    PERL_GROUPS = new Map([["\\d", new CharGroup(1, code1)], ["\\D", new CharGroup(-1, code1)], ["\\s", new CharGroup(1, code2)], ["\\S", new CharGroup(-1, code2)], ["\\w", new CharGroup(1, code3)], ["\\W", new CharGroup(-1, code3)]]);
    code4 = [48, 57, 65, 90, 97, 122];
    code5 = [65, 90, 97, 122];
    code6 = [0, 127];
    code7 = [9, 9, 32, 32];
    code8 = [0, 31, 127, 127];
    code9 = [48, 57];
    code10 = [33, 126];
    code11 = [97, 122];
    code12 = [32, 126];
    code13 = [33, 47, 58, 64, 91, 96, 123, 126];
    code14 = [9, 13, 32, 32];
    code15 = [65, 90];
    code16 = [48, 57, 65, 90, 95, 95, 97, 122];
    code17 = [48, 57, 65, 70, 97, 102];
    POSIX_GROUPS = new Map([["[:alnum:]", new CharGroup(1, code4)], ["[:^alnum:]", new CharGroup(-1, code4)], ["[:alpha:]", new CharGroup(1, code5)], ["[:^alpha:]", new CharGroup(-1, code5)], ["[:ascii:]", new CharGroup(1, code6)], ["[:^ascii:]", new CharGroup(-1, code6)], ["[:blank:]", new CharGroup(1, code7)], ["[:^blank:]", new CharGroup(-1, code7)], ["[:cntrl:]", new CharGroup(1, code8)], ["[:^cntrl:]", new CharGroup(-1, code8)], ["[:digit:]", new CharGroup(1, code9)], ["[:^digit:]", new CharGroup(-1, code9)], ["[:graph:]", new CharGroup(1, code10)], ["[:^graph:]", new CharGroup(-1, code10)], ["[:lower:]", new CharGroup(1, code11)], ["[:^lower:]", new CharGroup(-1, code11)], ["[:print:]", new CharGroup(1, code12)], ["[:^print:]", new CharGroup(-1, code12)], ["[:punct:]", new CharGroup(1, code13)], ["[:^punct:]", new CharGroup(-1, code13)], ["[:space:]", new CharGroup(1, code14)], ["[:^space:]", new CharGroup(-1, code14)], ["[:upper:]", new CharGroup(1, code15)], ["[:^upper:]", new CharGroup(-1, code15)], ["[:word:]", new CharGroup(1, code16)], ["[:^word:]", new CharGroup(-1, code16)], ["[:xdigit:]", new CharGroup(1, code17)], ["[:^xdigit:]", new CharGroup(-1, code17)]]);