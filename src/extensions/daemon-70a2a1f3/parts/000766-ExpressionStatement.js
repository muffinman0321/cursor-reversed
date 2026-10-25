AtomicReference = class {
      constructor(initialValue) {
        this.value = initialValue;
      }
      get() {
        return this.value;
      }
      set(newValue) {
        this.value = newValue;
      }
      compareAndSet(expect, update) {
        if (this.value === expect) {
          this.value = update;
          return true;
        }
        return false;
      }
    };
    RE2 = class _RE2 {
      static initTest(expr) {
        const re22 = _RE2.compile(expr);
        const res = new _RE2(re22.expr, re22.prog, re22.numSubexp, re22.longest);
        res.cond = re22.cond;
        res.prefix = re22.prefix;
        res.prefixUTF8 = re22.prefixUTF8;
        res.prefixComplete = re22.prefixComplete;
        res.prefixRune = re22.prefixRune;
        return res;
      }
      static compile(expr) {
        return _RE2.compileImpl(expr, RE2Flags.PERL, false);
      }
      static compilePOSIX(expr) {
        return _RE2.compileImpl(expr, RE2Flags.POSIX, true);
      }
      static compileImpl(expr, mode, longest) {
        let re3 = Parser.parse(expr, mode);
        const maxCap = re3.maxCap();
        re3 = Simplify.simplify(re3);
        const prog = Compiler.compileRegexp(re3);
        const re22 = new _RE2(expr, prog, maxCap, longest);
        const [prefixCompl, prefixStr] = prog.prefix();
        re22.prefixComplete = prefixCompl;
        re22.prefix = prefixStr;
        re22.prefixUTF8 = Utils.stringToUtf8ByteArray(re22.prefix);
        if (re22.prefix.length > 0) {
          re22.prefixRune = re22.prefix.codePointAt(0);
        }
        re22.namedGroups = re3.namedGroups;
        return re22;
      }
      static match(pattern, s3) {
        return _RE2.compile(pattern).match(s3);
      }
      constructor(expr, prog, numSubexp = 0, longest = 0) {
        this.expr = expr;
        this.prog = prog;
        this.numSubexp = numSubexp;
        this.longest = longest;
        this.cond = prog.startCond();
        this.prefix = null;
        this.prefixUTF8 = null;
        this.prefixComplete = false;
        this.prefixRune = 0;
        this.pooled = new AtomicReference();
      }
      numberOfCapturingGroups() {
        return this.numSubexp;
      }
      numberOfInstructions() {
        return this.prog.numInst();
      }
      get() {
        let head;
        do {
          head = this.pooled.get();
        } while (head && !this.pooled.compareAndSet(head, head.next));
        return head;
      }
      reset() {
        this.pooled.set(null);
      }
      put(m2, isNew) {
        let head = this.pooled.get();
        do {
          head = this.pooled.get();
          if (!isNew && head) {
            m2 = Machine.fromMachine(m2);
            isNew = true;
          }
          if (m2.next !== head) {
            m2.next = head;
          }
        } while (!this.pooled.compareAndSet(head, m2));
      }
      toString() {
        return this.expr;
      }
      doExecute(input, pos, anchor, ncap) {
        let m2 = this.get();
        let isNew = false;
        if (!m2) {
          m2 = Machine.fromRE2(this);
          isNew = true;
        } else if (m2.next !== null) {
          m2 = Machine.fromMachine(m2);
          isNew = true;
        }
        m2.init(ncap);
        const cap = m2.match(input, pos, anchor) ? m2.submatches() : null;
        this.put(m2, isNew);
        return cap;
      }
      match(s3) {
        return this.doExecute(MachineInput.fromUTF16(s3), 0, RE2Flags.UNANCHORED, 0) !== null;
      }
      matchWithGroup(input, start, end, anchor, ngroup) {
        if (!(input instanceof MatcherInputBase)) {
          input = MatcherInput.utf16(input);
        }
        return this.matchMachineInput(input, start, end, anchor, ngroup);
      }
      matchMachineInput(input, start, end, anchor, ngroup) {
        if (start > end) {
          return [false, null];
        }
        const machineInput = input.isUTF16Encoding() ? MachineInput.fromUTF16(input.asCharSequence(), 0, end) : MachineInput.fromUTF8(input.asBytes(), 0, end);
        const groupMatch = this.doExecute(machineInput, start, anchor, 2 * ngroup);
        if (groupMatch === null) {
          return [false, null];
        }
        return [true, groupMatch];
      }
      matchUTF8(b2) {
        return this.doExecute(MachineInput.fromUTF8(b2), 0, RE2Flags.UNANCHORED, 0) !== null;
      }
      replaceAll(src, repl) {
        return this.replaceAllFunc(src, () => repl, 2 * src.length + 1);
      }
      replaceFirst(src, repl) {
        return this.replaceAllFunc(src, () => repl, 1);
      }
      replaceAllFunc(src, replFunc, maxReplaces) {
        let lastMatchEnd = 0;
        let searchPos = 0;
        let out = "";
        const input = MachineInput.fromUTF16(src);
        let numReplaces = 0;
        while (searchPos <= src.length) {
          const a = this.doExecute(input, searchPos, RE2Flags.UNANCHORED, 2);
          if (a === null || a.length === 0) {
            break;
          }
          out += src.substring(lastMatchEnd, a[0]);
          if (a[1] > lastMatchEnd || a[0] === 0) {
            out += replFunc(src.substring(a[0], a[1]));
            numReplaces++;
          }
          lastMatchEnd = a[1];
          const width = input.step(searchPos) & 7;
          if (searchPos + width > a[1]) {
            searchPos += width;
          } else if (searchPos + 1 > a[1]) {
            searchPos++;
          } else {
            searchPos = a[1];
          }
          if (numReplaces >= maxReplaces) {
            break;
          }
        }
        out += src.substring(lastMatchEnd);
        return out;
      }
      pad(a) {
        if (a === null) {
          return null;
        }
        let n = (1 + this.numSubexp) * 2;
        if (a.length < n) {
          let a2 = new Array(n).fill(-1);
          for (let i = 0; i < a.length; i++) {
            a2[i] = a[i];
          }
          a = a2;
        }
        return a;
      }
      allMatches(input, n, deliverFun = v2 => v2) {
        let result = [];
        const end = input.endPos();
        if (n < 0) {
          n = end + 1;
        }
        let pos = 0;
        let i = 0;
        let prevMatchEnd = -1;
        while (i < n && pos <= end) {
          const matches = this.doExecute(input, pos, RE2Flags.UNANCHORED, this.prog.numCap);
          if (matches === null || matches.length === 0) {
            break;
          }
          let accept = true;
          if (matches[1] === pos) {
            if (matches[0] === prevMatchEnd) {
              accept = false;
            }
            const r = input.step(pos);
            if (r < 0) {
              pos = end + 1;
            } else {
              pos += r & 7;
            }
          } else {
            pos = matches[1];
          }
          prevMatchEnd = matches[1];
          if (accept) {
            result.push(deliverFun(this.pad(matches)));
            i++;
          }
        }
        return result;
      }
      findUTF8(b2) {
        const a = this.doExecute(MachineInput.fromUTF8(b2), 0, RE2Flags.UNANCHORED, 2);
        if (a === null) {
          return null;
        }
        return b2.slice(a[0], a[1]);
      }
      findUTF8Index(b2) {
        const a = this.doExecute(MachineInput.fromUTF8(b2), 0, RE2Flags.UNANCHORED, 2);
        if (a === null) {
          return null;
        }
        return a.slice(0, 2);
      }
      find(s3) {
        const a = this.doExecute(MachineInput.fromUTF16(s3), 0, RE2Flags.UNANCHORED, 2);
        if (a === null) {
          return "";
        }
        return s3.substring(a[0], a[1]);
      }
      findIndex(s3) {
        return this.doExecute(MachineInput.fromUTF16(s3), 0, RE2Flags.UNANCHORED, 2);
      }
      findUTF8Submatch(b2) {
        const a = this.doExecute(MachineInput.fromUTF8(b2), 0, RE2Flags.UNANCHORED, this.prog.numCap);
        if (a === null) {
          return null;
        }
        const ret = new Array(1 + this.numSubexp).fill(null);
        for (let i = 0; i < ret.length; i++) {
          if (2 * i < a.length && a[2 * i] >= 0) {
            ret[i] = b2.slice(a[2 * i], a[2 * i + 1]);
          }
        }
        return ret;
      }
      findUTF8SubmatchIndex(b2) {
        return this.pad(this.doExecute(MachineInput.fromUTF8(b2), 0, RE2Flags.UNANCHORED, this.prog.numCap));
      }
      findSubmatch(s3) {
        const a = this.doExecute(MachineInput.fromUTF16(s3), 0, RE2Flags.UNANCHORED, this.prog.numCap);
        if (a === null) {
          return null;
        }
        const ret = new Array(1 + this.numSubexp).fill(null);
        for (let i = 0; i < ret.length; i++) {
          if (2 * i < a.length && a[2 * i] >= 0) {
            ret[i] = s3.substring(a[2 * i], a[2 * i + 1]);
          }
        }
        return ret;
      }
      findSubmatchIndex(s3) {
        return this.pad(this.doExecute(MachineInput.fromUTF16(s3), 0, RE2Flags.UNANCHORED, this.prog.numCap));
      }
      findAllUTF8(b2, n) {
        const result = this.allMatches(MachineInput.fromUTF8(b2), n, match2 => b2.slice(match2[0], match2[1]));
        if (result.length === 0) {
          return null;
        }
        return result;
      }
      findAllUTF8Index(b2, n) {
        const result = this.allMatches(MachineInput.fromUTF8(b2), n, match2 => match2.slice(0, 2));
        if (result.length === 0) {
          return null;
        }
        return result;
      }
      findAll(s3, n) {
        const result = this.allMatches(MachineInput.fromUTF16(s3), n, match2 => s3.substring(match2[0], match2[1]));
        if (result.length === 0) {
          return null;
        }
        return result;
      }
      findAllIndex(s3, n) {
        const result = this.allMatches(MachineInput.fromUTF16(s3), n, match2 => match2.slice(0, 2));
        if (result.length === 0) {
          return null;
        }
        return result;
      }
      findAllUTF8Submatch(b2, n) {
        const result = this.allMatches(MachineInput.fromUTF8(b2), n, match2 => {
          let slice = new Array(match2.length / 2 | 0).fill(null);
          for (let j2 = 0; j2 < slice.length; j2++) {
            if (match2[2 * j2] >= 0) {
              slice[j2] = b2.slice(match2[2 * j2], match2[2 * j2 + 1]);
            }
          }
          return slice;
        });
        if (result.length === 0) {
          return null;
        }
        return result;
      }
      findAllUTF8SubmatchIndex(b2, n) {
        const result = this.allMatches(MachineInput.fromUTF8(b2), n);
        if (result.length === 0) {
          return null;
        }
        return result;
      }
      findAllSubmatch(s3, n) {
        const result = this.allMatches(MachineInput.fromUTF16(s3), n, match2 => {
          let slice = new Array(match2.length / 2 | 0).fill(null);
          for (let j2 = 0; j2 < slice.length; j2++) {
            if (match2[2 * j2] >= 0) {
              slice[j2] = s3.substring(match2[2 * j2], match2[2 * j2 + 1]);
            }
          }
          return slice;
        });
        if (result.length === 0) {
          return null;
        }
        return result;
      }
      findAllSubmatchIndex(s3, n) {
        const result = this.allMatches(MachineInput.fromUTF16(s3), n);
        if (result.length === 0) {
          return null;
        }
        return result;
      }
    };
    TranslateRegExpString = class _TranslateRegExpString {
      static isUpperCaseAlpha(ch) {
        return "A" <= ch && ch <= "Z";
      }
      static isHexadecimal(ch) {
        return "0" <= ch && ch <= "9" || "A" <= ch && ch <= "F" || "a" <= ch && ch <= "f";
      }
      static getUtf8CharSize(ch) {
        const code = ch.charCodeAt(0);
        if (code < 128) return 1;
        if (code < 2048) return 2;
        if (code < 65536) return 3;
        return 4;
      }
      static translate(data) {
        if (typeof data !== "string") {
          return data;
        }
        let result = "";
        let changed = false;
        let size = data.length;
        if (size === 0) {
          result = "(?:)";
          changed = true;
        }
        let i = 0;
        while (i < size) {
          let ch = data[i];
          if (ch === "\\") {
            if (i + 1 < size) {
              ch = data[i + 1];
              switch (ch) {
                case "\\":
                  {
                    result += "\\\\";
                    i += 2;
                    continue;
                  }
                case "c":
                  {
                    if (i + 2 < size) {
                      let nextCh = data[i + 2];
                      if (_TranslateRegExpString.isUpperCaseAlpha(nextCh)) {
                        result += "\\x";
                        result += (nextCh.charCodeAt(0) - 64 >> 4).toString(16).toUpperCase();
                        result += (nextCh.charCodeAt(0) - 64 & 15).toString(16).toUpperCase();
                        i += 3;
                        changed = true;
                        continue;
                      }
                    }
                    result += "\\c";
                    i += 2;
                    continue;
                  }
                case "u":
                  {
                    if (i + 2 < size) {
                      let nextCh = data[i + 2];
                      if (_TranslateRegExpString.isHexadecimal(nextCh)) {
                        result += "\\x{" + nextCh;
                        i += 3;
                        for (let j2 = 0; j2 < 3 && i < size; ++i, ++j2) {
                          nextCh = data[i];
                          if (!_TranslateRegExpString.isHexadecimal(nextCh)) {
                            break;
                          }
                          result += nextCh;
                        }
                        result += "}";
                        changed = true;
                        continue;
                      } else if (nextCh === "{") {
                        result += "\\x";
                        i += 2;
                        changed = true;
                        continue;
                      }
                    }
                    result += "\\u";
                    i += 2;
                    continue;
                  }
                default:
                  {
                    result += "\\";
                    let symSize2 = _TranslateRegExpString.getUtf8CharSize(ch);
                    result += data.substring(i + 1, i + 1 + symSize2);
                    i += symSize2 + 1;
                    continue;
                  }
              }
            }
          } else if (ch === "/") {
            result += "\\/";
            i += 1;
            changed = true;
            continue;
          } else if (ch === "(" && i + 2 < size && data[i + 1] === "?" && data[i + 2] === "<") {
            if (i + 3 >= size || data[i + 3] !== "=" && data[i + 3] !== "!") {
              result += "(?P<";
              i += 3;
              changed = true;
              continue;
            }
          }
          let symSize = _TranslateRegExpString.getUtf8CharSize(ch);
          result += data.substring(i, i + symSize);
          i += symSize;
        }
        return changed ? result : data;
      }
    };
    RE2JS = class _RE2JS {
      static CASE_INSENSITIVE = 1;
      static DOTALL = 2;
      static MULTILINE = 4;
      static DISABLE_UNICODE_GROUPS = 8;
      static LONGEST_MATCH = 16;
      static quote(str3) {
        return Utils.quoteMeta(str3);
      }
      static translateRegExp(expr) {
        return TranslateRegExpString.translate(expr);
      }
      static compile(regex, flags = 0) {
        let fregex = regex;
        if ((flags & _RE2JS.CASE_INSENSITIVE) !== 0) {
          fregex = `(?i)${fregex}`;
        }
        if ((flags & _RE2JS.DOTALL) !== 0) {
          fregex = `(?s)${fregex}`;
        }
        if ((flags & _RE2JS.MULTILINE) !== 0) {
          fregex = `(?m)${fregex}`;
        }
        if ((flags & ~(_RE2JS.MULTILINE | _RE2JS.DOTALL | _RE2JS.CASE_INSENSITIVE | _RE2JS.DISABLE_UNICODE_GROUPS | _RE2JS.LONGEST_MATCH)) !== 0) {
          throw new RE2JSFlagsException("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH");
        }
        let re2Flags = RE2Flags.PERL;
        if ((flags & _RE2JS.DISABLE_UNICODE_GROUPS) !== 0) {
          re2Flags &= -129;
        }
        const p2 = new _RE2JS(regex, flags);
        p2.re2Input = RE2.compileImpl(fregex, re2Flags, (flags & _RE2JS.LONGEST_MATCH) !== 0);
        return p2;
      }
      static matches(regex, input) {
        return _RE2JS.compile(regex).matcher(input).matches();
      }
      static initTest(pattern, flags, re22) {
        if (pattern == null) {
          throw new Error("pattern is null");
        }
        if (re22 == null) {
          throw new Error("re2 is null");
        }
        const p2 = new _RE2JS(pattern, flags);
        p2.re2Input = re22;
        return p2;
      }
      constructor(pattern, flags) {
        this.patternInput = pattern;
        this.flagsInput = flags;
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
      matches(input) {
        return this.matcher(input).matches();
      }
      matcher(input) {
        if (Array.isArray(input)) {
          input = MatcherInput.utf8(input);
        }
        return new Matcher(this, input);
      }
      split(input, limit = 0) {
        const m2 = this.matcher(input);
        const result = [];
        let emptiesSkipped = 0;
        let last = 0;
        while (m2.find()) {
          if (last === 0 && m2.end() === 0) {
            last = m2.end();
            continue;
          }
          if (limit > 0 && result.length === limit - 1) {
            break;
          }
          if (last === m2.start()) {
            if (limit === 0) {
              emptiesSkipped += 1;
              last = m2.end();
              continue;
            }
          } else {
            while (emptiesSkipped > 0) {
              result.push("");
              emptiesSkipped -= 1;
            }
          }
          result.push(m2.substring(last, m2.start()));
          last = m2.end();
        }
        if (limit === 0 && last !== m2.inputLength()) {
          while (emptiesSkipped > 0) {
            result.push("");
            emptiesSkipped -= 1;
          }
          result.push(m2.substring(last, m2.inputLength()));
        }
        if (limit !== 0 || result.length === 0) {
          result.push(m2.substring(last, m2.inputLength()));
        }
        return result;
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
      equals(other) {
        if (this === other) {
          return true;
        }
        if (other === null || this.constructor !== other.constructor) {
          return false;
        }
        return this.flagsInput === other.flagsInput && this.patternInput === other.patternInput;
      }
    };