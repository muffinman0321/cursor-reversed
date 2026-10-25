Parser = class _Parser {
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
      static ANY_TABLE = new UnicodeRangeTable(new Uint32Array([0, Unicode.MAX_RUNE, 1]));
      static unicodeTable(name17) {
        if (name17 === "Any") {
          return Pair.of(_Parser.ANY_TABLE, _Parser.ANY_TABLE);
        }
        if (UnicodeTables.CATEGORIES.has(name17)) {
          return Pair.of(UnicodeTables.CATEGORIES.get(name17), UnicodeTables.FOLD_CATEGORIES.get(name17));
        }
        if (UnicodeTables.SCRIPTS.has(name17)) {
          return Pair.of(UnicodeTables.SCRIPTS.get(name17), UnicodeTables.FOLD_SCRIPT.get(name17));
        }
        return null;
      }
      static minFoldRune(r) {
        if (r < Unicode.MIN_FOLD || r > Unicode.MAX_FOLD) {
          return r;
        }
        let min = r;
        const r0 = r;
        for (r = Unicode.simpleFold(r); r !== r0; r = Unicode.simpleFold(r)) {
          if (min > r) {
            min = r;
          }
        }
        return min;
      }
      static leadingRegexp(re3) {
        if (re3.op === Regexp.Op.EMPTY_MATCH) {
          return null;
        }
        if (re3.op === Regexp.Op.CONCAT && re3.subs.length > 0) {
          const sub = re3.subs[0];
          if (sub.op === Regexp.Op.EMPTY_MATCH) {
            return null;
          }
          return sub;
        }
        return re3;
      }
      static literalRegexp(s3, flags) {
        const re3 = new Regexp(Regexp.Op.LITERAL);
        re3.flags = flags;
        re3.runes = Utils.stringToRunes(s3);
        return re3;
      }
      static parse(pattern, flags) {
        return new _Parser(pattern, flags).parseInternal();
      }
      static parseRepeat(t) {
        const start = t.pos();
        if (!t.more() || !t.lookingAt("{")) {
          return -1;
        }
        t.skip(1);
        const min = _Parser.parseInt(t);
        if (min === -1) {
          return -1;
        }
        if (!t.more()) {
          return -1;
        }
        let max;
        if (!t.lookingAt(",")) {
          max = min;
        } else {
          t.skip(1);
          if (!t.more()) {
            return -1;
          }
          if (t.lookingAt("}")) {
            max = -1;
          } else if ((max = _Parser.parseInt(t)) === -1) {
            return -1;
          }
        }
        if (!t.more() || !t.lookingAt("}")) {
          return -1;
        }
        t.skip(1);
        if (min < 0 || min > 1e3 || max === -2 || max > 1e3 || max >= 0 && min > max) {
          throw new RE2JSSyntaxException(_Parser.ERR_INVALID_REPEAT_SIZE, t.from(start));
        }
        return min << 16 | max & Unicode.MAX_BMP;
      }
      static isValidCaptureName(name17) {
        if (name17.length === 0) {
          return false;
        }
        for (let i = 0; i < name17.length; i++) {
          const c = name17.codePointAt(i);
          if (c !== Codepoint.CODES.get("_") && !Utils.isalnum(c)) {
            return false;
          }
        }
        return true;
      }
      static parseInt(t) {
        const start = t.pos();
        while (t.more() && t.peek() >= Codepoint.CODES.get("0") && t.peek() <= Codepoint.CODES.get("9")) {
          t.skip(1);
        }
        const n = t.from(start);
        if (n.length === 0 || n.length > 1 && n.codePointAt(0) === Codepoint.CODES.get("0")) {
          return -1;
        }
        if (n.length > 8) {
          return -2;
        }
        return parseFloat(n, 10);
      }
      static isCharClass(re3) {
        return re3.op === Regexp.Op.LITERAL && re3.runes.length === 1 || re3.op === Regexp.Op.CHAR_CLASS || re3.op === Regexp.Op.ANY_CHAR_NOT_NL || re3.op === Regexp.Op.ANY_CHAR;
      }
      static matchRune(re3, r) {
        switch (re3.op) {
          case Regexp.Op.LITERAL:
            return re3.runes.length === 1 && re3.runes[0] === r;
          case Regexp.Op.CHAR_CLASS:
            for (let i = 0; i < re3.runes.length; i += 2) {
              if (re3.runes[i] <= r && r <= re3.runes[i + 1]) {
                return true;
              }
            }
            return false;
          case Regexp.Op.ANY_CHAR_NOT_NL:
            return r !== Codepoint.CODES.get("\n");
          case Regexp.Op.ANY_CHAR:
            return true;
        }
        return false;
      }
      static mergeCharClass(dst, src) {
        switch (dst.op) {
          case Regexp.Op.ANY_CHAR:
            break;
          case Regexp.Op.ANY_CHAR_NOT_NL:
            if (_Parser.matchRune(src, Codepoint.CODES.get("\n"))) {
              dst.op = Regexp.Op.ANY_CHAR;
            }
            break;
          case Regexp.Op.CHAR_CLASS:
            if (src.op === Regexp.Op.LITERAL) {
              dst.runes = new CharClass(dst.runes).appendLiteral(src.runes[0], src.flags).toArray();
            } else {
              dst.runes = new CharClass(dst.runes).appendClass(src.runes).toArray();
            }
            break;
          case Regexp.Op.LITERAL:
            if (src.runes[0] === dst.runes[0] && src.flags === dst.flags) {
              break;
            }
            dst.op = Regexp.Op.CHAR_CLASS;
            dst.runes = new CharClass().appendLiteral(dst.runes[0], dst.flags).appendLiteral(src.runes[0], src.flags).toArray();
            break;
        }
      }
      static parseEscape(t) {
        const startPos = t.pos();
        t.skip(1);
        if (!t.more()) {
          throw new RE2JSSyntaxException(_Parser.ERR_TRAILING_BACKSLASH);
        }
        let c = t.pop();
        bigswitch: switch (c) {
          case Codepoint.CODES.get("1"):
          case Codepoint.CODES.get("2"):
          case Codepoint.CODES.get("3"):
          case Codepoint.CODES.get("4"):
          case Codepoint.CODES.get("5"):
          case Codepoint.CODES.get("6"):
          case Codepoint.CODES.get("7"):
            {
              if (!t.more() || t.peek() < Codepoint.CODES.get("0") || t.peek() > Codepoint.CODES.get("7")) {
                break;
              }
            }
          case Codepoint.CODES.get("0"):
            {
              let r = c - Codepoint.CODES.get("0");
              for (let i = 1; i < 3; i++) {
                if (!t.more() || t.peek() < Codepoint.CODES.get("0") || t.peek() > Codepoint.CODES.get("7")) {
                  break;
                }
                r = r * 8 + t.peek() - Codepoint.CODES.get("0");
                t.skip(1);
              }
              return r;
            }
          case Codepoint.CODES.get("x"):
            {
              if (!t.more()) {
                break;
              }
              c = t.pop();
              if (c === Codepoint.CODES.get("{")) {
                let nhex = 0;
                let r = 0;
                while (true) {
                  if (!t.more()) {
                    break bigswitch;
                  }
                  c = t.pop();
                  if (c === Codepoint.CODES.get("}")) {
                    break;
                  }
                  const v2 = Utils.unhex(c);
                  if (v2 < 0) {
                    break bigswitch;
                  }
                  r = r * 16 + v2;
                  if (r > Unicode.MAX_RUNE) {
                    break bigswitch;
                  }
                  nhex++;
                }
                if (nhex === 0) {
                  break bigswitch;
                }
                return r;
              }
              const x = Utils.unhex(c);
              if (!t.more()) {
                break;
              }
              c = t.pop();
              const y = Utils.unhex(c);
              if (x < 0 || y < 0) {
                break;
              }
              return x * 16 + y;
            }
          case Codepoint.CODES.get("a"):
            return Codepoint.CODES.get("\x07");
          case Codepoint.CODES.get("f"):
            return Codepoint.CODES.get("\f");
          case Codepoint.CODES.get("n"):
            return Codepoint.CODES.get("\n");
          case Codepoint.CODES.get("r"):
            return Codepoint.CODES.get("\r");
          case Codepoint.CODES.get("t"):
            return Codepoint.CODES.get("	");
          case Codepoint.CODES.get("v"):
            return Codepoint.CODES.get("\v");
          default:
            if (c <= Unicode.MAX_ASCII && !Utils.isalnum(c)) {
              return c;
            }
            break;
        }
        throw new RE2JSSyntaxException(_Parser.ERR_INVALID_ESCAPE, t.from(startPos));
      }
      static parseClassChar(t, wholeClassPos) {
        if (!t.more()) {
          throw new RE2JSSyntaxException(_Parser.ERR_MISSING_BRACKET, t.from(wholeClassPos));
        }
        if (t.lookingAt("\\")) {
          return _Parser.parseEscape(t);
        }
        return t.pop();
      }
      static concatRunes(x, y) {
        return [...x, ...y];
      }
      constructor(wholeRegexp, flags = 0) {
        this.wholeRegexp = wholeRegexp;
        this.flags = flags;
        this.numCap = 0;
        this.namedGroups = {};
        this.stack = [];
        this.free = null;
        this.numRegexp = 0;
        this.numRunes = 0;
        this.repeats = 0;
        this.height = null;
        this.size = null;
      }
      newRegexp(op) {
        let re3 = this.free;
        if (re3 !== null && re3.subs !== null && re3.subs.length > 0) {
          this.free = re3.subs[0];
          re3.reinit();
          re3.op = op;
        } else {
          re3 = new Regexp(op);
          this.numRegexp += 1;
        }
        return re3;
      }
      reuse(re3) {
        if (this.height !== null && Object.prototype.hasOwnProperty.call(this.height, re3)) {
          delete this.height[re3];
        }
        if (re3.subs !== null && re3.subs.length > 0) {
          re3.subs[0] = this.free;
        }
        this.free = re3;
      }
      checkLimits(re3) {
        if (this.numRunes > _Parser.MAX_RUNES) {
          throw new RE2JSSyntaxException(_Parser.ERR_LARGE);
        }
        this.checkSize(re3);
        this.checkHeight(re3);
      }
      checkSize(re3) {
        if (this.size === null) {
          if (this.repeats === 0) {
            this.repeats = 1;
          }
          if (re3.op === Regexp.Op.REPEAT) {
            let n = re3.max;
            if (n === -1) {
              n = re3.min;
            }
            if (n <= 0) {
              n = 1;
            }
            if (n > _Parser.MAX_SIZE / this.repeats) {
              this.repeats = _Parser.MAX_SIZE;
            } else {
              this.repeats *= n;
            }
          }
          if (this.numRegexp < _Parser.MAX_SIZE / this.repeats) {
            return;
          }
          this.size = {};
          for (let reEx of this.stack) {
            this.checkSize(reEx);
          }
        }
        if (this.calcSize(re3, true) > _Parser.MAX_SIZE) {
          throw new RE2JSSyntaxException(_Parser.ERR_LARGE);
        }
      }
      calcSize(re3, force = false) {
        if (!force) {
          if (Object.prototype.hasOwnProperty.call(this.size, re3)) {
            return this.size[re3];
          }
        }
        let size = 0;
        switch (re3.op) {
          case Regexp.Op.LITERAL:
            {
              size = re3.runes.length;
              break;
            }
          case Regexp.Op.CAPTURE:
          case Regexp.Op.STAR:
            {
              size = 2 + this.calcSize(re3.subs[0]);
              break;
            }
          case Regexp.Op.PLUS:
          case Regexp.Op.QUEST:
            {
              size = 1 + this.calcSize(re3.subs[0]);
              break;
            }
          case Regexp.Op.CONCAT:
            {
              for (let sub of re3.subs) {
                size = size + this.calcSize(sub);
              }
              break;
            }
          case Regexp.Op.ALTERNATE:
            {
              for (let sub of re3.subs) {
                size = size + this.calcSize(sub);
              }
              if (re3.subs.length > 1) {
                size = size + re3.subs.length - 1;
              }
              break;
            }
          case Regexp.Op.REPEAT:
            {
              let sub = this.calcSize(re3.subs[0]);
              if (re3.max === -1) {
                if (re3.min === 0) {
                  size = 2 + sub;
                } else {
                  size = 1 + re3.min * sub;
                }
                break;
              }
              size = re3.max * sub + (re3.max - re3.min);
              break;
            }
        }
        size = Math.max(1, size);
        this.size[re3] = size;
        return size;
      }
      checkHeight(re3) {
        if (this.numRegexp < _Parser.MAX_HEIGHT) {
          return;
        }
        if (this.height === null) {
          this.height = {};
          for (let reEx of this.stack) {
            this.checkHeight(reEx);
          }
        }
        if (this.calcHeight(re3, true) > _Parser.MAX_HEIGHT) {
          throw new RE2JSSyntaxException(_Parser.ERR_NESTING_DEPTH);
        }
      }
      calcHeight(re3, force = false) {
        if (!force) {
          if (Object.prototype.hasOwnProperty.call(this.height, re3)) {
            return this.height[re3];
          }
        }
        let h = 1;
        for (let sub of re3.subs) {
          const hsub = this.calcHeight(sub);
          if (h < 1 + hsub) {
            h = 1 + hsub;
          }
        }
        this.height[re3] = h;
        return h;
      }
      pop() {
        return this.stack.pop();
      }
      popToPseudo() {
        const n = this.stack.length;
        let i = n;
        while (i > 0 && !Regexp.isPseudoOp(this.stack[i - 1].op)) {
          i--;
        }
        const r = this.stack.slice(i, n);
        this.stack = this.stack.slice(0, i);
        return r;
      }
      push(re3) {
        this.numRunes += re3.runes.length;
        if (re3.op === Regexp.Op.CHAR_CLASS && re3.runes.length === 2 && re3.runes[0] === re3.runes[1]) {
          if (this.maybeConcat(re3.runes[0], this.flags & -2)) {
            return null;
          }
          re3.op = Regexp.Op.LITERAL;
          re3.runes = [re3.runes[0]];
          re3.flags = this.flags & -2;
        } else if (re3.op === Regexp.Op.CHAR_CLASS && re3.runes.length === 4 && re3.runes[0] === re3.runes[1] && re3.runes[2] === re3.runes[3] && Unicode.simpleFold(re3.runes[0]) === re3.runes[2] && Unicode.simpleFold(re3.runes[2]) === re3.runes[0] || re3.op === Regexp.Op.CHAR_CLASS && re3.runes.length === 2 && re3.runes[0] + 1 === re3.runes[1] && Unicode.simpleFold(re3.runes[0]) === re3.runes[1] && Unicode.simpleFold(re3.runes[1]) === re3.runes[0]) {
          if (this.maybeConcat(re3.runes[0], this.flags | RE2Flags.FOLD_CASE)) {
            return null;
          }
          re3.op = Regexp.Op.LITERAL;
          re3.runes = [re3.runes[0]];
          re3.flags = this.flags | RE2Flags.FOLD_CASE;
        } else {
          this.maybeConcat(-1, 0);
        }
        this.stack.push(re3);
        this.checkLimits(re3);
        return re3;
      }
      maybeConcat(r, flags) {
        const n = this.stack.length;
        if (n < 2) {
          return false;
        }
        const re1 = this.stack[n - 1];
        const re22 = this.stack[n - 2];
        if (re1.op !== Regexp.Op.LITERAL || re22.op !== Regexp.Op.LITERAL || (re1.flags & RE2Flags.FOLD_CASE) !== (re22.flags & RE2Flags.FOLD_CASE)) {
          return false;
        }
        re22.runes = _Parser.concatRunes(re22.runes, re1.runes);
        if (r >= 0) {
          re1.runes = [r];
          re1.flags = flags;
          return true;
        }
        this.pop();
        this.reuse(re1);
        return false;
      }
      newLiteral(r, flags) {
        const re3 = this.newRegexp(Regexp.Op.LITERAL);
        re3.flags = flags;
        if ((flags & RE2Flags.FOLD_CASE) !== 0) {
          r = _Parser.minFoldRune(r);
        }
        re3.runes = [r];
        return re3;
      }
      literal(r) {
        this.push(this.newLiteral(r, this.flags));
      }
      op(op) {
        const re3 = this.newRegexp(op);
        re3.flags = this.flags;
        return this.push(re3);
      }
      repeat(op, min, max, beforePos, t, lastRepeatPos) {
        let flags = this.flags;
        if ((flags & RE2Flags.PERL_X) !== 0) {
          if (t.more() && t.lookingAt("?")) {
            t.skip(1);
            flags ^= RE2Flags.NON_GREEDY;
          }
          if (lastRepeatPos !== -1) {
            throw new RE2JSSyntaxException(_Parser.ERR_INVALID_REPEAT_OP, t.from(lastRepeatPos));
          }
        }
        const n = this.stack.length;
        if (n === 0) {
          throw new RE2JSSyntaxException(_Parser.ERR_MISSING_REPEAT_ARGUMENT, t.from(beforePos));
        }
        const sub = this.stack[n - 1];
        if (Regexp.isPseudoOp(sub.op)) {
          throw new RE2JSSyntaxException(_Parser.ERR_MISSING_REPEAT_ARGUMENT, t.from(beforePos));
        }
        const re3 = this.newRegexp(op);
        re3.min = min;
        re3.max = max;
        re3.flags = flags;
        re3.subs = [sub];
        this.stack[n - 1] = re3;
        this.checkLimits(re3);
        if (op === Regexp.Op.REPEAT && (min >= 2 || max >= 2) && !this.repeatIsValid(re3, 1e3)) {
          throw new RE2JSSyntaxException(_Parser.ERR_INVALID_REPEAT_SIZE, t.from(beforePos));
        }
      }
      repeatIsValid(re3, n) {
        if (re3.op === Regexp.Op.REPEAT) {
          let m2 = re3.max;
          if (m2 === 0) {
            return true;
          }
          if (m2 < 0) {
            m2 = re3.min;
          }
          if (m2 > n) {
            return false;
          }
          if (m2 > 0) {
            n = Math.trunc(n / m2);
          }
        }
        for (let sub of re3.subs) {
          if (!this.repeatIsValid(sub, n)) {
            return false;
          }
        }
        return true;
      }
      concat() {
        this.maybeConcat(-1, 0);
        const subs = this.popToPseudo();
        if (subs.length === 0) {
          return this.push(this.newRegexp(Regexp.Op.EMPTY_MATCH));
        }
        return this.push(this.collapse(subs, Regexp.Op.CONCAT));
      }
      alternate() {
        const subs = this.popToPseudo();
        if (subs.length > 0) {
          this.cleanAlt(subs[subs.length - 1]);
        }
        if (subs.length === 0) {
          return this.push(this.newRegexp(Regexp.Op.NO_MATCH));
        }
        return this.push(this.collapse(subs, Regexp.Op.ALTERNATE));
      }
      cleanAlt(re3) {
        if (re3.op === Regexp.Op.CHAR_CLASS) {
          re3.runes = new CharClass(re3.runes).cleanClass().toArray();
          if (re3.runes.length === 2 && re3.runes[0] === 0 && re3.runes[1] === Unicode.MAX_RUNE) {
            re3.runes = [];
            re3.op = Regexp.Op.ANY_CHAR;
          } else if (re3.runes.length === 4 && re3.runes[0] === 0 && re3.runes[1] === Codepoint.CODES.get("\n") - 1 && re3.runes[2] === Codepoint.CODES.get("\n") + 1 && re3.runes[3] === Unicode.MAX_RUNE) {
            re3.runes = [];
            re3.op = Regexp.Op.ANY_CHAR_NOT_NL;
          }
        }
      }
      collapse(subs, op) {
        if (subs.length === 1) {
          return subs[0];
        }
        let len = 0;
        for (let sub of subs) {
          len += sub.op === op ? sub.subs.length : 1;
        }
        let newsubs = new Array(len).fill(null);
        let i = 0;
        for (let sub of subs) {
          if (sub.op === op) {
            newsubs.splice(i, sub.subs.length, ...sub.subs);
            i += sub.subs.length;
            this.reuse(sub);
          } else {
            newsubs[i++] = sub;
          }
        }
        let re3 = this.newRegexp(op);
        re3.subs = newsubs;
        if (op === Regexp.Op.ALTERNATE) {
          re3.subs = this.factor(re3.subs);
          if (re3.subs.length === 1) {
            const old = re3;
            re3 = re3.subs[0];
            this.reuse(old);
          }
        }
        return re3;
      }
      factor(array3) {
        if (array3.length < 2) {
          return array3;
        }
        let s3 = 0;
        let lensub = array3.length;
        let lenout = 0;
        let str3 = null;
        let strlen = 0;
        let strflags = 0;
        let start = 0;
        for (let i = 0; i <= lensub; i++) {
          let istr = null;
          let istrlen = 0;
          let iflags = 0;
          if (i < lensub) {
            let re3 = array3[s3 + i];
            if (re3.op === Regexp.Op.CONCAT && re3.subs.length > 0) {
              re3 = re3.subs[0];
            }
            if (re3.op === Regexp.Op.LITERAL) {
              istr = re3.runes;
              istrlen = re3.runes.length;
              iflags = re3.flags & RE2Flags.FOLD_CASE;
            }
            if (iflags === strflags) {
              let same = 0;
              while (same < strlen && same < istrlen && str3[same] === istr[same]) {
                same++;
              }
              if (same > 0) {
                strlen = same;
                continue;
              }
            }
          }
          if (i === start) ;else if (i === start + 1) {
            array3[lenout++] = array3[s3 + start];
          } else {
            const prefix = this.newRegexp(Regexp.Op.LITERAL);
            prefix.flags = strflags;
            prefix.runes = str3.slice(0, strlen);
            for (let j2 = start; j2 < i; j2++) {
              array3[s3 + j2] = this.removeLeadingString(array3[s3 + j2], strlen);
              this.checkLimits(array3[s3 + j2]);
            }
            const suffix = this.collapse(array3.slice(s3 + start, s3 + i), Regexp.Op.ALTERNATE);
            const re3 = this.newRegexp(Regexp.Op.CONCAT);
            re3.subs = [prefix, suffix];
            array3[lenout++] = re3;
          }
          start = i;
          str3 = istr;
          strlen = istrlen;
          strflags = iflags;
        }
        lensub = lenout;
        s3 = 0;
        start = 0;
        lenout = 0;
        let first = null;
        for (let i = 0; i <= lensub; i++) {
          let ifirst = null;
          if (i < lensub) {
            ifirst = _Parser.leadingRegexp(array3[s3 + i]);
            if (first !== null && first.equals(ifirst) && (_Parser.isCharClass(first) || first.op === Regexp.Op.REPEAT && first.min === first.max && _Parser.isCharClass(first.subs[0]))) {
              continue;
            }
          }
          if (i === start) ;else if (i === start + 1) {
            array3[lenout++] = array3[s3 + start];
          } else {
            const prefix = first;
            for (let j2 = start; j2 < i; j2++) {
              const reuse = j2 !== start;
              array3[s3 + j2] = this.removeLeadingRegexp(array3[s3 + j2], reuse);
              this.checkLimits(array3[s3 + j2]);
            }
            const suffix = this.collapse(array3.slice(s3 + start, s3 + i), Regexp.Op.ALTERNATE);
            const re3 = this.newRegexp(Regexp.Op.CONCAT);
            re3.subs = [prefix, suffix];
            array3[lenout++] = re3;
          }
          start = i;
          first = ifirst;
        }
        lensub = lenout;
        s3 = 0;
        start = 0;
        lenout = 0;
        for (let i = 0; i <= lensub; i++) {
          if (i < lensub && _Parser.isCharClass(array3[s3 + i])) {
            continue;
          }
          if (i === start) ;else if (i === start + 1) {
            array3[lenout++] = array3[s3 + start];
          } else {
            let max = start;
            for (let j2 = start + 1; j2 < i; j2++) {
              const subMax = array3[s3 + max];
              const subJ = array3[s3 + j2];
              if (subMax.op < subJ.op || subMax.op === subJ.op && (subMax.runes !== null ? subMax.runes.length : 0) < (subJ.runes !== null ? subJ.runes.length : 0)) {
                max = j2;
              }
            }
            const tmp = array3[s3 + start];
            array3[s3 + start] = array3[s3 + max];
            array3[s3 + max] = tmp;
            for (let j2 = start + 1; j2 < i; j2++) {
              _Parser.mergeCharClass(array3[s3 + start], array3[s3 + j2]);
              this.reuse(array3[s3 + j2]);
            }
            this.cleanAlt(array3[s3 + start]);
            array3[lenout++] = array3[s3 + start];
          }
          if (i < lensub) {
            array3[lenout++] = array3[s3 + i];
          }
          start = i + 1;
        }
        lensub = lenout;
        s3 = 0;
        start = 0;
        lenout = 0;
        for (let i = 0; i < lensub; ++i) {
          if (i + 1 < lensub && array3[s3 + i].op === Regexp.Op.EMPTY_MATCH && array3[s3 + i + 1].op === Regexp.Op.EMPTY_MATCH) {
            continue;
          }
          array3[lenout++] = array3[s3 + i];
        }
        lensub = lenout;
        s3 = 0;
        return array3.slice(s3, lensub);
      }
      removeLeadingString(re3, n) {
        if (re3.op === Regexp.Op.CONCAT && re3.subs.length > 0) {
          const sub = this.removeLeadingString(re3.subs[0], n);
          re3.subs[0] = sub;
          if (sub.op === Regexp.Op.EMPTY_MATCH) {
            this.reuse(sub);
            switch (re3.subs.length) {
              case 0:
              case 1:
                re3.op = Regexp.Op.EMPTY_MATCH;
                re3.subs = null;
                break;
              case 2:
                {
                  const old = re3;
                  re3 = re3.subs[1];
                  this.reuse(old);
                  break;
                }
              default:
                re3.subs = re3.subs.slice(1, re3.subs.length);
                break;
            }
          }
          return re3;
        }
        if (re3.op === Regexp.Op.LITERAL) {
          re3.runes = re3.runes.slice(n, re3.runes.length);
          if (re3.runes.length === 0) {
            re3.op = Regexp.Op.EMPTY_MATCH;
          }
        }
        return re3;
      }
      removeLeadingRegexp(re3, reuse) {
        if (re3.op === Regexp.Op.CONCAT && re3.subs.length > 0) {
          if (reuse) {
            this.reuse(re3.subs[0]);
          }
          re3.subs = re3.subs.slice(1, re3.subs.length);
          switch (re3.subs.length) {
            case 0:
              {
                re3.op = Regexp.Op.EMPTY_MATCH;
                re3.subs = Regexp.emptySubs();
                break;
              }
            case 1:
              {
                const old = re3;
                re3 = re3.subs[0];
                this.reuse(old);
                break;
              }
          }
          return re3;
        }
        if (reuse) {
          this.reuse(re3);
        }
        return this.newRegexp(Regexp.Op.EMPTY_MATCH);
      }
      parseInternal() {
        if ((this.flags & RE2Flags.LITERAL) !== 0) {
          return _Parser.literalRegexp(this.wholeRegexp, this.flags);
        }
        let lastRepeatPos = -1;
        let min = -1;
        let max = -1;
        const t = new StringIterator(this.wholeRegexp);
        while (t.more()) {
          {
            let repeatPos = -1;
            bigswitch: switch (t.peek()) {
              case Codepoint.CODES.get("("):
                if ((this.flags & RE2Flags.PERL_X) !== 0 && t.lookingAt("(?")) {
                  this.parsePerlFlags(t);
                  break;
                }
                this.op(Regexp.Op.LEFT_PAREN).cap = ++this.numCap;
                t.skip(1);
                break;
              case Codepoint.CODES.get("|"):
                this.parseVerticalBar();
                t.skip(1);
                break;
              case Codepoint.CODES.get(")"):
                this.parseRightParen();
                t.skip(1);
                break;
              case Codepoint.CODES.get("^"):
                if ((this.flags & RE2Flags.ONE_LINE) !== 0) {
                  this.op(Regexp.Op.BEGIN_TEXT);
                } else {
                  this.op(Regexp.Op.BEGIN_LINE);
                }
                t.skip(1);
                break;
              case Codepoint.CODES.get("$"):
                if ((this.flags & RE2Flags.ONE_LINE) !== 0) {
                  this.op(Regexp.Op.END_TEXT).flags |= RE2Flags.WAS_DOLLAR;
                } else {
                  this.op(Regexp.Op.END_LINE);
                }
                t.skip(1);
                break;
              case Codepoint.CODES.get("."):
                if ((this.flags & RE2Flags.DOT_NL) !== 0) {
                  this.op(Regexp.Op.ANY_CHAR);
                } else {
                  this.op(Regexp.Op.ANY_CHAR_NOT_NL);
                }
                t.skip(1);
                break;
              case Codepoint.CODES.get("["):
                this.parseClass(t);
                break;
              case Codepoint.CODES.get("*"):
              case Codepoint.CODES.get("+"):
              case Codepoint.CODES.get("?"):
                {
                  repeatPos = t.pos();
                  let op = null;
                  switch (t.pop()) {
                    case Codepoint.CODES.get("*"):
                      op = Regexp.Op.STAR;
                      break;
                    case Codepoint.CODES.get("+"):
                      op = Regexp.Op.PLUS;
                      break;
                    case Codepoint.CODES.get("?"):
                      op = Regexp.Op.QUEST;
                      break;
                  }
                  this.repeat(op, min, max, repeatPos, t, lastRepeatPos);
                  break;
                }
              case Codepoint.CODES.get("{"):
                {
                  repeatPos = t.pos();
                  const minMax = _Parser.parseRepeat(t);
                  if (minMax < 0) {
                    t.rewindTo(repeatPos);
                    this.literal(t.pop());
                    break;
                  }
                  min = minMax >> 16;
                  max = (minMax & Unicode.MAX_BMP) << 16 >> 16;
                  this.repeat(Regexp.Op.REPEAT, min, max, repeatPos, t, lastRepeatPos);
                  break;
                }
              case Codepoint.CODES.get("\\"):
                {
                  const savedPos = t.pos();
                  t.skip(1);
                  if ((this.flags & RE2Flags.PERL_X) !== 0 && t.more()) {
                    const c = t.pop();
                    switch (c) {
                      case Codepoint.CODES.get("A"):
                        this.op(Regexp.Op.BEGIN_TEXT);
                        break bigswitch;
                      case Codepoint.CODES.get("b"):
                        this.op(Regexp.Op.WORD_BOUNDARY);
                        break bigswitch;
                      case Codepoint.CODES.get("B"):
                        this.op(Regexp.Op.NO_WORD_BOUNDARY);
                        break bigswitch;
                      case Codepoint.CODES.get("C"):
                        throw new RE2JSSyntaxException(_Parser.ERR_INVALID_ESCAPE, "\\C");
                      case Codepoint.CODES.get("Q"):
                        {
                          let lit = t.rest();
                          const i = lit.indexOf("\\E");
                          if (i >= 0) {
                            lit = lit.substring(0, i);
                          }
                          t.skipString(lit);
                          t.skipString("\\E");
                          let j2 = 0;
                          while (j2 < lit.length) {
                            const codepoint = lit.codePointAt(j2);
                            this.literal(codepoint);
                            j2 += Utils.charCount(codepoint);
                          }
                          break bigswitch;
                        }
                      case Codepoint.CODES.get("z"):
                        this.op(Regexp.Op.END_TEXT);
                        break bigswitch;
                      default:
                        t.rewindTo(savedPos);
                        break;
                    }
                  }
                  const re3 = this.newRegexp(Regexp.Op.CHAR_CLASS);
                  re3.flags = this.flags;
                  if (t.lookingAt("\\p") || t.lookingAt("\\P")) {
                    const cc2 = new CharClass();
                    if (this.parseUnicodeClass(t, cc2)) {
                      re3.runes = cc2.toArray();
                      this.push(re3);
                      break bigswitch;
                    }
                  }
                  const cc = new CharClass();
                  if (this.parsePerlClassEscape(t, cc)) {
                    re3.runes = cc.toArray();
                    this.push(re3);
                    break bigswitch;
                  }
                  t.rewindTo(savedPos);
                  this.reuse(re3);
                  this.literal(_Parser.parseEscape(t));
                  break;
                }
              default:
                this.literal(t.pop());
                break;
            }
            lastRepeatPos = repeatPos;
          }
        }
        this.concat();
        if (this.swapVerticalBar()) {
          this.pop();
        }
        this.alternate();
        const n = this.stack.length;
        if (n !== 1) {
          throw new RE2JSSyntaxException(_Parser.ERR_MISSING_PAREN, this.wholeRegexp);
        }
        this.stack[0].namedGroups = this.namedGroups;
        return this.stack[0];
      }
      parsePerlFlags(t) {
        const startPos = t.pos();
        const s3 = t.rest();
        if (s3.startsWith("(?P<") || s3.startsWith("(?<")) {
          const begin = s3.charAt(2) === "P" ? 4 : 3;
          const end = s3.indexOf(">");
          if (end < 0) {
            throw new RE2JSSyntaxException(_Parser.ERR_INVALID_NAMED_CAPTURE, s3);
          }
          const name17 = s3.substring(begin, end);
          t.skipString(name17);
          t.skip(begin + 1);
          if (!_Parser.isValidCaptureName(name17)) {
            throw new RE2JSSyntaxException(_Parser.ERR_INVALID_NAMED_CAPTURE, s3.substring(0, end + 1));
          }
          const re3 = this.op(Regexp.Op.LEFT_PAREN);
          re3.cap = ++this.numCap;
          if (this.namedGroups[name17]) {
            throw new RE2JSSyntaxException(_Parser.ERR_DUPLICATE_NAMED_CAPTURE, name17);
          }
          this.namedGroups[name17] = this.numCap;
          re3.name = name17;
          return;
        }
        t.skip(2);
        let flags = this.flags;
        let sign = 1;
        let sawFlag = false;
        loop: while (t.more()) {
          {
            const c = t.pop();
            switch (c) {
              case Codepoint.CODES.get("i"):
                flags |= RE2Flags.FOLD_CASE;
                sawFlag = true;
                break;
              case Codepoint.CODES.get("m"):
                flags &= -17;
                sawFlag = true;
                break;
              case Codepoint.CODES.get("s"):
                flags |= RE2Flags.DOT_NL;
                sawFlag = true;
                break;
              case Codepoint.CODES.get("U"):
                flags |= RE2Flags.NON_GREEDY;
                sawFlag = true;
                break;
              case Codepoint.CODES.get("-"):
                if (sign < 0) {
                  break loop;
                }
                sign = -1;
                flags = ~flags;
                sawFlag = false;
                break;
              case Codepoint.CODES.get(":"):
              case Codepoint.CODES.get(")"):
                if (sign < 0) {
                  if (!sawFlag) {
                    break loop;
                  }
                  flags = ~flags;
                }
                if (c === Codepoint.CODES.get(":")) {
                  this.op(Regexp.Op.LEFT_PAREN);
                }
                this.flags = flags;
                return;
              default:
                break loop;
            }
          }
        }
        throw new RE2JSSyntaxException(_Parser.ERR_INVALID_PERL_OP, t.from(startPos));
      }
      parseVerticalBar() {
        this.concat();
        if (!this.swapVerticalBar()) {
          this.op(Regexp.Op.VERTICAL_BAR);
        }
      }
      swapVerticalBar() {
        const n = this.stack.length;
        if (n >= 3 && this.stack[n - 2].op === Regexp.Op.VERTICAL_BAR && _Parser.isCharClass(this.stack[n - 1]) && _Parser.isCharClass(this.stack[n - 3])) {
          let re1 = this.stack[n - 1];
          let re3 = this.stack[n - 3];
          if (re1.op > re3.op) {
            const tmp = re3;
            re3 = re1;
            re1 = tmp;
            this.stack[n - 3] = re3;
          }
          _Parser.mergeCharClass(re3, re1);
          this.reuse(re1);
          this.pop();
          return true;
        }
        if (n >= 2) {
          const re1 = this.stack[n - 1];
          const re22 = this.stack[n - 2];
          if (re22.op === Regexp.Op.VERTICAL_BAR) {
            if (n >= 3) {
              this.cleanAlt(this.stack[n - 3]);
            }
            this.stack[n - 2] = re1;
            this.stack[n - 1] = re22;
            return true;
          }
        }
        return false;
      }
      parseRightParen() {
        this.concat();
        if (this.swapVerticalBar()) {
          this.pop();
        }
        this.alternate();
        const n = this.stack.length;
        if (n < 2) {
          throw new RE2JSSyntaxException(_Parser.ERR_UNEXPECTED_PAREN, this.wholeRegexp);
        }
        const re1 = this.pop();
        const re22 = this.pop();
        if (re22.op !== Regexp.Op.LEFT_PAREN) {
          throw new RE2JSSyntaxException(_Parser.ERR_UNEXPECTED_PAREN, this.wholeRegexp);
        }
        this.flags = re22.flags;
        if (re22.cap === 0) {
          this.push(re1);
        } else {
          re22.op = Regexp.Op.CAPTURE;
          re22.subs = [re1];
          this.push(re22);
        }
      }
      parsePerlClassEscape(t, cc) {
        const beforePos = t.pos();
        if ((this.flags & RE2Flags.PERL_X) === 0 || !t.more() || t.pop() !== Codepoint.CODES.get("\\") || !t.more()) {
          return false;
        }
        t.pop();
        const p2 = t.from(beforePos);
        const g2 = PERL_GROUPS.has(p2) ? PERL_GROUPS.get(p2) : null;
        if (g2 === null) {
          return false;
        }
        cc.appendGroup(g2, (this.flags & RE2Flags.FOLD_CASE) !== 0);
        return true;
      }
      parseNamedClass(t, cc) {
        const cls = t.rest();
        const i = cls.indexOf(":]");
        if (i < 0) {
          return false;
        }
        const name17 = cls.substring(0, i + 2);
        t.skipString(name17);
        const g2 = POSIX_GROUPS.has(name17) ? POSIX_GROUPS.get(name17) : null;
        if (g2 === null) {
          throw new RE2JSSyntaxException(_Parser.ERR_INVALID_CHAR_RANGE, name17);
        }
        cc.appendGroup(g2, (this.flags & RE2Flags.FOLD_CASE) !== 0);
        return true;
      }
      parseUnicodeClass(t, cc) {
        const startPos = t.pos();
        if ((this.flags & RE2Flags.UNICODE_GROUPS) === 0 || !t.lookingAt("\\p") && !t.lookingAt("\\P")) {
          return false;
        }
        t.skip(1);
        let sign = 1;
        let c = t.pop();
        if (c === Codepoint.CODES.get("P")) {
          sign = -1;
        }
        if (!t.more()) {
          t.rewindTo(startPos);
          throw new RE2JSSyntaxException(_Parser.ERR_INVALID_CHAR_RANGE, t.rest());
        }
        c = t.pop();
        let name17;
        if (c !== Codepoint.CODES.get("{")) {
          name17 = Utils.runeToString(c);
        } else {
          const rest = t.rest();
          const end = rest.indexOf("}");
          if (end < 0) {
            t.rewindTo(startPos);
            throw new RE2JSSyntaxException(_Parser.ERR_INVALID_CHAR_RANGE, t.rest());
          }
          name17 = rest.substring(0, end);
          t.skipString(name17);
          t.skip(1);
        }
        if (!(name17.length === 0) && name17.codePointAt(0) === Codepoint.CODES.get("^")) {
          sign = 0 - sign;
          name17 = name17.substring(1);
        }
        const pair = _Parser.unicodeTable(name17);
        if (pair === null) {
          throw new RE2JSSyntaxException(_Parser.ERR_INVALID_CHAR_RANGE, t.from(startPos));
        }
        const tab = pair.first;
        const fold = pair.second;
        if ((this.flags & RE2Flags.FOLD_CASE) === 0 || fold === null) {
          cc.appendTableWithSign(tab, sign);
        } else {
          const tmp = new CharClass().appendTable(tab).appendTable(fold).cleanClass().toArray();
          cc.appendClassWithSign(tmp, sign);
        }
        return true;
      }
      parseClass(t) {
        const startPos = t.pos();
        t.skip(1);
        const re3 = this.newRegexp(Regexp.Op.CHAR_CLASS);
        re3.flags = this.flags;
        const cc = new CharClass();
        let sign = 1;
        if (t.more() && t.lookingAt("^")) {
          sign = -1;
          t.skip(1);
          if ((this.flags & RE2Flags.CLASS_NL) === 0) {
            cc.appendRange(Codepoint.CODES.get("\n"), Codepoint.CODES.get("\n"));
          }
        }
        let first = true;
        while (!t.more() || t.peek() !== Codepoint.CODES.get("]") || first) {
          if (t.more() && t.lookingAt("-") && (this.flags & RE2Flags.PERL_X) === 0 && !first) {
            const s3 = t.rest();
            if (s3 === "-" || !s3.startsWith("-]")) {
              t.rewindTo(startPos);
              throw new RE2JSSyntaxException(_Parser.ERR_INVALID_CHAR_RANGE, t.rest());
            }
          }
          first = false;
          const beforePos = t.pos();
          if (t.lookingAt("[:")) {
            if (this.parseNamedClass(t, cc)) {
              continue;
            }
            t.rewindTo(beforePos);
          }
          if (this.parseUnicodeClass(t, cc)) {
            continue;
          }
          if (this.parsePerlClassEscape(t, cc)) {
            continue;
          }
          t.rewindTo(beforePos);
          const lo2 = _Parser.parseClassChar(t, startPos);
          let hi2 = lo2;
          if (t.more() && t.lookingAt("-")) {
            t.skip(1);
            if (t.more() && t.lookingAt("]")) {
              t.skip(-1);
            } else {
              hi2 = _Parser.parseClassChar(t, startPos);
              if (hi2 < lo2) {
                throw new RE2JSSyntaxException(_Parser.ERR_INVALID_CHAR_RANGE, t.from(beforePos));
              }
            }
          }
          if ((this.flags & RE2Flags.FOLD_CASE) === 0) {
            cc.appendRange(lo2, hi2);
          } else {
            cc.appendFoldedRange(lo2, hi2);
          }
        }
        t.skip(1);
        cc.cleanClass();
        if (sign < 0) {
          cc.negateClass();
        }
        re3.runes = cc.toArray();
        this.push(re3);
      }
    };