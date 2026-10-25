Unicode = class {
      static MAX_RUNE = 1114111;
      static MAX_ASCII = 127;
      static MAX_LATIN1 = 255;
      static MAX_BMP = 65535;
      static MIN_FOLD = 65;
      static MAX_FOLD = 125251;
      static is32(ranges, r) {
        let lo2 = 0;
        let hi2 = ranges.length;
        while (lo2 < hi2) {
          const m2 = lo2 + Math.floor((hi2 - lo2) / 2);
          const rlo = ranges.getLo(m2);
          const rhi = ranges.getHi(m2);
          if (rlo <= r && r <= rhi) {
            const stride = ranges.getStride(m2);
            return (r - rlo) % stride === 0;
          }
          if (r < rlo) {
            hi2 = m2;
          } else {
            lo2 = m2 + 1;
          }
        }
        return false;
      }
      static is(ranges, r) {
        if (r <= this.MAX_LATIN1) {
          for (let i = 0; i < ranges.length; i++) {
            const rhi = ranges.getHi(i);
            if (r > rhi) {
              continue;
            }
            const rlo = ranges.getLo(i);
            if (r < rlo) {
              return false;
            }
            const stride = ranges.getStride(i);
            return (r - rlo) % stride === 0;
          }
          return false;
        }
        return ranges.length > 0 && r >= ranges.getLo(0) && this.is32(ranges, r);
      }
      static isUpper(r) {
        if (r <= this.MAX_LATIN1) {
          const s3 = String.fromCodePoint(r);
          return s3.toUpperCase() === s3 && s3.toLowerCase() !== s3;
        }
        return this.is(UnicodeTables.Upper, r);
      }
      static isPrint(r) {
        if (r <= this.MAX_LATIN1) {
          return r >= 32 && r < this.MAX_ASCII || r >= 161 && r !== 173;
        }
        return this.is(UnicodeTables.Print, r);
      }
      static simpleFold(r) {
        if (UnicodeTables.CASE_ORBIT.has(r)) {
          return UnicodeTables.CASE_ORBIT.get(r);
        }
        const l = Codepoint.toLowerCase(r);
        if (l !== r) {
          return l;
        }
        return Codepoint.toUpperCase(r);
      }
      static equalsIgnoreCase(r1, r2) {
        if (r1 < 0 || r2 < 0 || r1 === r2) {
          return true;
        }
        if (r1 <= this.MAX_ASCII && r2 <= this.MAX_ASCII) {
          if (Codepoint.CODES.get("A") <= r1 && r1 <= Codepoint.CODES.get("Z")) {
            r1 |= 32;
          }
          if (Codepoint.CODES.get("A") <= r2 && r2 <= Codepoint.CODES.get("Z")) {
            r2 |= 32;
          }
          return r1 === r2;
        }
        for (let r = this.simpleFold(r1); r !== r1; r = this.simpleFold(r)) {
          if (r === r2) {
            return true;
          }
        }
        return false;
      }
    };
    Utils = class {
      static METACHARACTERS = "\\.+*?()|[]{}^$";
      static EMPTY_BEGIN_LINE = 1;
      static EMPTY_END_LINE = 2;
      static EMPTY_BEGIN_TEXT = 4;
      static EMPTY_END_TEXT = 8;
      static EMPTY_WORD_BOUNDARY = 16;
      static EMPTY_NO_WORD_BOUNDARY = 32;
      static EMPTY_ALL = -1;
      static emptyInts() {
        return [];
      }
      static isalnum(c) {
        return Codepoint.CODES.get("0") <= c && c <= Codepoint.CODES.get("9") || Codepoint.CODES.get("a") <= c && c <= Codepoint.CODES.get("z") || Codepoint.CODES.get("A") <= c && c <= Codepoint.CODES.get("Z");
      }
      static unhex(c) {
        if (Codepoint.CODES.get("0") <= c && c <= Codepoint.CODES.get("9")) {
          return c - Codepoint.CODES.get("0");
        }
        if (Codepoint.CODES.get("a") <= c && c <= Codepoint.CODES.get("f")) {
          return c - Codepoint.CODES.get("a") + 10;
        }
        if (Codepoint.CODES.get("A") <= c && c <= Codepoint.CODES.get("F")) {
          return c - Codepoint.CODES.get("A") + 10;
        }
        return -1;
      }
      static escapeRune(rune) {
        let out = "";
        if (Unicode.isPrint(rune)) {
          if (this.METACHARACTERS.indexOf(String.fromCodePoint(rune)) >= 0) {
            out += "\\";
          }
          out += String.fromCodePoint(rune);
        } else {
          switch (rune) {
            case Codepoint.CODES.get('"'):
              out += '\\"';
              break;
            case Codepoint.CODES.get("\\"):
              out += "\\\\";
              break;
            case Codepoint.CODES.get("	"):
              out += "\\t";
              break;
            case Codepoint.CODES.get("\n"):
              out += "\\n";
              break;
            case Codepoint.CODES.get("\r"):
              out += "\\r";
              break;
            case Codepoint.CODES.get("\b"):
              out += "\\b";
              break;
            case Codepoint.CODES.get("\f"):
              out += "\\f";
              break;
            default:
              {
                let s3 = rune.toString(16);
                if (rune < 256) {
                  out += "\\x";
                  if (s3.length === 1) {
                    out += "0";
                  }
                  out += s3;
                } else {
                  out += `\\x{${s3}}`;
                }
                break;
              }
          }
        }
        return out;
      }
      static stringToRunes(str3) {
        return String(str3).split("").map(s3 => s3.codePointAt(0));
      }
      static runeToString(r) {
        return String.fromCodePoint(r);
      }
      static isWordRune(r) {
        return Codepoint.CODES.get("a") <= r && r <= Codepoint.CODES.get("z") || Codepoint.CODES.get("A") <= r && r <= Codepoint.CODES.get("Z") || Codepoint.CODES.get("0") <= r && r <= Codepoint.CODES.get("9") || r === Codepoint.CODES.get("_");
      }
      static emptyOpContext(r1, r2) {
        let op = 0;
        if (r1 < 0) {
          op |= this.EMPTY_BEGIN_TEXT | this.EMPTY_BEGIN_LINE;
        }
        if (r1 === Codepoint.CODES.get("\n")) {
          op |= this.EMPTY_BEGIN_LINE;
        }
        if (r2 < 0) {
          op |= this.EMPTY_END_TEXT | this.EMPTY_END_LINE;
        }
        if (r2 === Codepoint.CODES.get("\n")) {
          op |= this.EMPTY_END_LINE;
        }
        if (this.isWordRune(r1) !== this.isWordRune(r2)) {
          op |= this.EMPTY_WORD_BOUNDARY;
        } else {
          op |= this.EMPTY_NO_WORD_BOUNDARY;
        }
        return op;
      }
      static quoteMeta(str3) {
        return str3.split("").map(s3 => {
          if (this.METACHARACTERS.indexOf(s3) >= 0) {
            return `\\${s3}`;
          }
          return s3;
        }).join("");
      }
      static charCount(codePoint) {
        return codePoint > Unicode.MAX_BMP ? 2 : 1;
      }
      static stringToUtf8ByteArray(str3) {
        if (globalThis.TextEncoder) {
          return Array.from(new TextEncoder().encode(str3));
        } else {
          let out = [],
            p2 = 0;
          for (let i = 0; i < str3.length; i++) {
            let c = str3.charCodeAt(i);
            if (c < 128) {
              out[p2++] = c;
            } else if (c < 2048) {
              out[p2++] = c >> 6 | 192;
              out[p2++] = c & 63 | 128;
            } else if ((c & 64512) === 55296 && i + 1 < str3.length && (str3.charCodeAt(i + 1) & 64512) === 56320) {
              c = 65536 + ((c & 1023) << 10) + (str3.charCodeAt(++i) & 1023);
              out[p2++] = c >> 18 | 240;
              out[p2++] = c >> 12 & 63 | 128;
              out[p2++] = c >> 6 & 63 | 128;
              out[p2++] = c & 63 | 128;
            } else {
              out[p2++] = c >> 12 | 224;
              out[p2++] = c >> 6 & 63 | 128;
              out[p2++] = c & 63 | 128;
            }
          }
          return out;
        }
      }
      static utf8ByteArrayToString(bytes) {
        if (globalThis.TextDecoder) {
          return new TextDecoder("utf-8").decode(new Uint8Array(bytes));
        } else {
          let out = [],
            pos = 0,
            c = 0;
          while (pos < bytes.length) {
            let c1 = bytes[pos++];
            if (c1 < 128) {
              out[c++] = String.fromCharCode(c1);
            } else if (c1 > 191 && c1 < 224) {
              let c2 = bytes[pos++];
              out[c++] = String.fromCharCode((c1 & 31) << 6 | c2 & 63);
            } else if (c1 > 239 && c1 < 365) {
              let c2 = bytes[pos++];
              let c3 = bytes[pos++];
              let c4 = bytes[pos++];
              let u2 = ((c1 & 7) << 18 | (c2 & 63) << 12 | (c3 & 63) << 6 | c4 & 63) - 65536;
              out[c++] = String.fromCharCode(55296 + (u2 >> 10));
              out[c++] = String.fromCharCode(56320 + (u2 & 1023));
            } else {
              let c2 = bytes[pos++];
              let c3 = bytes[pos++];
              out[c++] = String.fromCharCode((c1 & 15) << 12 | (c2 & 63) << 6 | c3 & 63);
            }
          }
          return out.join("");
        }
      }
    };
    createEnum = (values = [], initNum = 0) => {
      const enumObject = {};
      for (let i = 0; i < values.length; i++) {
        const val = values[i];
        const keyVal = initNum + i;
        enumObject[val] = keyVal;
        enumObject[keyVal] = val;
      }
      return Object.freeze(enumObject);
    };
    MatcherInputBase = class _MatcherInputBase {
      static Encoding = createEnum(["UTF_16", "UTF_8"]);
      getEncoding() {
        throw Error("not implemented");
      }
      isUTF8Encoding() {
        return this.getEncoding() === _MatcherInputBase.Encoding.UTF_8;
      }
      isUTF16Encoding() {
        return this.getEncoding() === _MatcherInputBase.Encoding.UTF_16;
      }
    };
    Utf8MatcherInput = class extends MatcherInputBase {
      constructor(bytes = null) {
        super();
        this.bytes = bytes;
      }
      getEncoding() {
        return MatcherInputBase.Encoding.UTF_8;
      }
      asCharSequence() {
        return Utils.utf8ByteArrayToString(this.bytes);
      }
      asBytes() {
        return this.bytes;
      }
      length() {
        return this.bytes.length;
      }
    };
    Utf16MatcherInput = class extends MatcherInputBase {
      constructor(charSequence = null) {
        super();
        this.charSequence = charSequence;
      }
      getEncoding() {
        return MatcherInputBase.Encoding.UTF_16;
      }
      asCharSequence() {
        return this.charSequence;
      }
      asBytes() {
        return this.charSequence.toString().split("").map(s3 => s3.codePointAt(0));
      }
      length() {
        return this.charSequence.length;
      }
    };
    MatcherInput = class {
      static utf16(charSequence) {
        return new Utf16MatcherInput(charSequence);
      }
      static utf8(input) {
        if (Array.isArray(input)) {
          return new Utf8MatcherInput(input);
        }
        return new Utf8MatcherInput(Utils.stringToUtf8ByteArray(input));
      }
    };
    RE2JSException = class extends Error {
      constructor(message) {
        super(message);
        this.name = "RE2JSException";
      }
    };
    RE2JSSyntaxException = class extends RE2JSException {
      constructor(error3, input = null) {
        let message = `error parsing regexp: ${error3}`;
        if (input) {
          message += `: \`${input}\``;
        }
        super(message);
        this.name = "RE2JSSyntaxException";
        this.message = message;
        this.error = error3;
        this.input = input;
      }
      getDescription() {
        return this.error;
      }
      getPattern() {
        return this.input;
      }
    };
    RE2JSCompileException = class extends RE2JSException {
      constructor(message) {
        super(message);
        this.name = "RE2JSCompileException";
      }
    };
    RE2JSGroupException = class extends RE2JSException {
      constructor(message) {
        super(message);
        this.name = "RE2JSGroupException";
      }
    };
    RE2JSFlagsException = class extends RE2JSException {
      constructor(message) {
        super(message);
        this.name = "RE2JSFlagsException";
      }
    };
    Matcher = class {
      static quoteReplacement(str3) {
        if (str3.indexOf("\\") < 0 && str3.indexOf("$") < 0) {
          return str3;
        }
        return str3.split("").map(s3 => {
          const c = s3.codePointAt(0);
          if (c === Codepoint.CODES["\\"] || c === Codepoint.CODES["$"]) {
            return `\\${s3}`;
          }
          return s3;
        }).join("");
      }
      constructor(pattern, input) {
        if (pattern === null) {
          throw new Error("pattern is null");
        }
        this.patternInput = pattern;
        const re22 = this.patternInput.re2();
        this.patternGroupCount = re22.numberOfCapturingGroups();
        this.groups = [];
        this.namedGroups = re22.namedGroups;
        this.numberOfInstructions = re22.numberOfInstructions();
        if (input instanceof MatcherInputBase) {
          this.resetMatcherInput(input);
        } else if (Array.isArray(input)) {
          this.resetMatcherInput(MatcherInput.utf8(input));
        } else {
          this.resetMatcherInput(MatcherInput.utf16(input));
        }
      }
      pattern() {
        return this.patternInput;
      }
      reset() {
        this.matcherInputLength = this.matcherInput.length();
        this.appendPos = 0;
        this.hasMatch = false;
        this.hasGroups = false;
        this.anchorFlag = 0;
        return this;
      }
      resetMatcherInput(input) {
        if (input === null) {
          throw new Error("input is null");
        }
        this.matcherInput = input;
        this.reset();
        return this;
      }
      start(group = 0) {
        if (typeof group === "string") {
          const groupInt = this.namedGroups[group];
          if (!Number.isFinite(groupInt)) {
            throw new RE2JSGroupException(`group '${group}' not found`);
          }
          group = groupInt;
        }
        this.loadGroup(group);
        return this.groups[2 * group];
      }
      end(group = 0) {
        if (typeof group === "string") {
          const groupInt = this.namedGroups[group];
          if (!Number.isFinite(groupInt)) {
            throw new RE2JSGroupException(`group '${group}' not found`);
          }
          group = groupInt;
        }
        this.loadGroup(group);
        return this.groups[2 * group + 1];
      }
      programSize() {
        return this.numberOfInstructions;
      }
      group(group = 0) {
        if (typeof group === "string") {
          const groupInt = this.namedGroups[group];
          if (!Number.isFinite(groupInt)) {
            throw new RE2JSGroupException(`group '${group}' not found`);
          }
          group = groupInt;
        }
        const start = this.start(group);
        const end = this.end(group);
        if (start < 0 && end < 0) {
          return null;
        }
        return this.substring(start, end);
      }
      groupCount() {
        return this.patternGroupCount;
      }
      loadGroup(group) {
        if (group < 0 || group > this.patternGroupCount) {
          throw new RE2JSGroupException(`Group index out of bounds: ${group}`);
        }
        if (!this.hasMatch) {
          throw new RE2JSGroupException("perhaps no match attempted");
        }
        if (group === 0 || this.hasGroups) {
          return;
        }
        let end = this.groups[1] + 1;
        if (end > this.matcherInputLength) {
          end = this.matcherInputLength;
        }
        const res = this.patternInput.re2().matchMachineInput(this.matcherInput, this.groups[0], end, this.anchorFlag, 1 + this.patternGroupCount);
        const ok = res[0];
        if (!ok) {
          throw new RE2JSGroupException("inconsistency in matching group data");
        }
        this.groups = res[1];
        this.hasGroups = true;
      }
      matches() {
        return this.genMatch(0, RE2Flags.ANCHOR_BOTH);
      }
      lookingAt() {
        return this.genMatch(0, RE2Flags.ANCHOR_START);
      }
      find(start = null) {
        if (start !== null) {
          if (start < 0 || start > this.matcherInputLength) {
            throw new RE2JSGroupException(`start index out of bounds: ${start}`);
          }
          this.reset();
          return this.genMatch(start, 0);
        }
        start = 0;
        if (this.hasMatch) {
          start = this.groups[1];
          if (this.groups[0] === this.groups[1]) {
            start++;
          }
        }
        return this.genMatch(start, RE2Flags.UNANCHORED);
      }
      genMatch(startByte, anchor) {
        const res = this.patternInput.re2().matchMachineInput(this.matcherInput, startByte, this.matcherInputLength, anchor, 1);
        const ok = res[0];
        if (!ok) {
          return false;
        }
        this.groups = res[1];
        this.hasMatch = true;
        this.hasGroups = false;
        this.anchorFlag = anchor;
        return true;
      }
      substring(start, end) {
        if (this.matcherInput.isUTF8Encoding()) {
          return Utils.utf8ByteArrayToString(this.matcherInput.asBytes().slice(start, end));
        }
        return this.matcherInput.asCharSequence().substring(start, end).toString();
      }
      inputLength() {
        return this.matcherInputLength;
      }
      appendReplacement(replacement, perlMode = false) {
        let res = "";
        const s3 = this.start();
        const e = this.end();
        if (this.appendPos < s3) {
          res += this.substring(this.appendPos, s3);
        }
        this.appendPos = e;
        res += perlMode ? this.appendReplacementInternalPerl(replacement) : this.appendReplacementInternal(replacement);
        return res;
      }
      appendReplacementInternal(replacement) {
        let res = "";
        let last = 0;
        const m2 = replacement.length;
        for (let i = 0; i < m2 - 1; i++) {
          if (replacement.codePointAt(i) === Codepoint.CODES.get("\\")) {
            if (last < i) {
              res += replacement.substring(last, i);
            }
            i++;
            last = i;
            continue;
          }
          if (replacement.codePointAt(i) === Codepoint.CODES.get("$")) {
            let c = replacement.codePointAt(i + 1);
            if (Codepoint.CODES.get("0") <= c && c <= Codepoint.CODES.get("9")) {
              let n = c - Codepoint.CODES.get("0");
              if (last < i) {
                res += replacement.substring(last, i);
              }
              for (i += 2; i < m2; i++) {
                c = replacement.codePointAt(i);
                if (c < Codepoint.CODES.get("0") || c > Codepoint.CODES.get("9") || n * 10 + c - Codepoint.CODES.get("0") > this.patternGroupCount) {
                  break;
                }
                n = n * 10 + c - Codepoint.CODES.get("0");
              }
              if (n > this.patternGroupCount) {
                throw new RE2JSGroupException(`n > number of groups: ${n}`);
              }
              const group = this.group(n);
              if (group !== null) {
                res += group;
              }
              last = i;
              i--;
              continue;
            } else if (c === Codepoint.CODES.get("{")) {
              if (last < i) {
                res += replacement.substring(last, i);
              }
              i++;
              let j2 = i + 1;
              while (j2 < replacement.length && replacement.codePointAt(j2) !== Codepoint.CODES.get("}") && replacement.codePointAt(j2) !== Codepoint.CODES.get(" ")) {
                j2++;
              }
              if (j2 === replacement.length || replacement.codePointAt(j2) !== Codepoint.CODES.get("}")) {
                throw new RE2JSGroupException("named capture group is missing trailing '}'");
              }
              const groupName = replacement.substring(i + 1, j2);
              res += this.group(groupName);
              last = j2 + 1;
            }
          }
        }
        if (last < m2) {
          res += replacement.substring(last, m2);
        }
        return res;
      }
      appendReplacementInternalPerl(replacement) {
        let res = "";
        let last = 0;
        const m2 = replacement.length;
        for (let i = 0; i < m2 - 1; i++) {
          if (replacement.codePointAt(i) === Codepoint.CODES.get("$")) {
            let c = replacement.codePointAt(i + 1);
            if (Codepoint.CODES.get("$") === c) {
              if (last < i) {
                res += replacement.substring(last, i);
              }
              res += "$";
              i++;
              last = i + 1;
              continue;
            } else if (Codepoint.CODES.get("&") === c) {
              if (last < i) {
                res += replacement.substring(last, i);
              }
              const group = this.group(0);
              if (group !== null) {
                res += group;
              } else {
                res += "$&";
              }
              i++;
              last = i + 1;
              continue;
            } else if (Codepoint.CODES.get("1") <= c && c <= Codepoint.CODES.get("9")) {
              let n = c - Codepoint.CODES.get("0");
              if (last < i) {
                res += replacement.substring(last, i);
              }
              for (i += 2; i < m2; i++) {
                c = replacement.codePointAt(i);
                if (c < Codepoint.CODES.get("0") || c > Codepoint.CODES.get("9") || n * 10 + c - Codepoint.CODES.get("0") > this.patternGroupCount) {
                  break;
                }
                n = n * 10 + c - Codepoint.CODES.get("0");
              }
              if (n > this.patternGroupCount) {
                res += `$${n}`;
                last = i;
                i--;
                continue;
              }
              const group = this.group(n);
              if (group !== null) {
                res += group;
              }
              last = i;
              i--;
              continue;
            } else if (c === Codepoint.CODES.get("<")) {
              if (last < i) {
                res += replacement.substring(last, i);
              }
              i++;
              let j2 = i + 1;
              while (j2 < replacement.length && replacement.codePointAt(j2) !== Codepoint.CODES.get(">") && replacement.codePointAt(j2) !== Codepoint.CODES.get(" ")) {
                j2++;
              }
              if (j2 === replacement.length || replacement.codePointAt(j2) !== Codepoint.CODES.get(">")) {
                res += replacement.substring(i - 1, j2 + 1);
                last = j2 + 1;
                continue;
              }
              const groupName = replacement.substring(i + 1, j2);
              if (Object.prototype.hasOwnProperty.call(this.namedGroups, groupName)) {
                res += this.group(groupName);
              } else {
                res += `$<${groupName}>`;
              }
              last = j2 + 1;
            }
          }
        }
        if (last < m2) {
          res += replacement.substring(last, m2);
        }
        return res;
      }
      appendTail() {
        return this.substring(this.appendPos, this.matcherInputLength);
      }
      replaceAll(replacement, perlMode = false) {
        return this.replace(replacement, true, perlMode);
      }
      replaceFirst(replacement, perlMode = false) {
        return this.replace(replacement, false, perlMode);
      }
      replace(replacement, all = true, perlMode = false) {
        let res = "";
        this.reset();
        while (this.find()) {
          res += this.appendReplacement(replacement, perlMode);
          if (!all) {
            break;
          }
        }
        res += this.appendTail();
        return res;
      }
    };
    MachineInputBase = class {
      static EOF() {
        return -1 << 3;
      }
      canCheckPrefix() {
        return true;
      }
      endPos() {
        return this.end;
      }
    };
    MachineUTF8Input = class extends MachineInputBase {
      constructor(bytes, start = 0, end = bytes.length) {
        super();
        this.bytes = bytes;
        this.start = start;
        this.end = end;
      }
      step(i) {
        i += this.start;
        if (i >= this.end) {
          return MachineInputBase.EOF();
        }
        let x = this.bytes[i++] & 255;
        if ((x & 128) === 0) {
          return x << 3 | 1;
        } else if ((x & 224) === 192) {
          x = x & 31;
          if (i >= this.end) {
            return MachineInputBase.EOF();
          }
          x = x << 6 | this.bytes[i++] & 63;
          return x << 3 | 2;
        } else if ((x & 240) === 224) {
          x = x & 15;
          if (i + 1 >= this.end) {
            return MachineInputBase.EOF();
          }
          x = x << 6 | this.bytes[i++] & 63;
          x = x << 6 | this.bytes[i++] & 63;
          return x << 3 | 3;
        } else {
          x = x & 7;
          if (i + 2 >= this.end) {
            return MachineInputBase.EOF();
          }
          x = x << 6 | this.bytes[i++] & 63;
          x = x << 6 | this.bytes[i++] & 63;
          x = x << 6 | this.bytes[i++] & 63;
          return x << 3 | 4;
        }
      }
      index(re22, pos) {
        pos += this.start;
        const i = this.indexOf(this.bytes, re22.prefixUTF8, pos);
        return i < 0 ? i : i - pos;
      }
      context(pos) {
        pos += this.start;
        let r1 = -1;
        if (pos > this.start && pos <= this.end) {
          let start = pos - 1;
          r1 = this.bytes[start--];
          if (r1 >= 128) {
            let lim = pos - 4;
            if (lim < this.start) {
              lim = this.start;
            }
            while (start >= lim && (this.bytes[start] & 192) === 128) {
              start--;
            }
            if (start < this.start) {
              start = this.start;
            }
            r1 = this.step(start) >> 3;
          }
        }
        const r2 = pos < this.end ? this.step(pos) >> 3 : -1;
        return Utils.emptyOpContext(r1, r2);
      }
      indexOf(source, target, fromIndex = 0) {
        let targetLength = target.length;
        if (targetLength === 0) {
          return -1;
        }
        let sourceLength = source.length;
        for (let i = fromIndex; i <= sourceLength - targetLength; i++) {
          for (let j2 = 0; j2 < targetLength; j2++) {
            if (source[i + j2] !== target[j2]) {
              break;
            } else if (j2 === targetLength - 1) {
              return i;
            }
          }
        }
        return -1;
      }
    };
    MachineUTF16Input = class extends MachineInputBase {
      constructor(charSequence, start = 0, end = charSequence.length) {
        super();
        this.charSequence = charSequence;
        this.start = start;
        this.end = end;
      }
      step(pos) {
        pos += this.start;
        if (pos < this.end) {
          const rune = this.charSequence.codePointAt(pos);
          return rune << 3 | Utils.charCount(rune);
        } else {
          return MachineInputBase.EOF();
        }
      }
      index(re22, pos) {
        pos += this.start;
        const i = this.charSequence.indexOf(re22.prefix, pos);
        return i < 0 ? i : i - pos;
      }
      context(pos) {
        pos += this.start;
        const r1 = pos > 0 && pos <= this.charSequence.length ? this.charSequence.codePointAt(pos - 1) : -1;
        const r2 = pos < this.charSequence.length ? this.charSequence.codePointAt(pos) : -1;
        return Utils.emptyOpContext(r1, r2);
      }
    };
    MachineInput = class {
      static fromUTF8(bytes, start = 0, end = bytes.length) {
        return new MachineUTF8Input(bytes, start, end);
      }
      static fromUTF16(charSequence, start = 0, end = charSequence.length) {
        return new MachineUTF16Input(charSequence, start, end);
      }
    };
    Inst = class _Inst {
      static ALT = 1;
      static ALT_MATCH = 2;
      static CAPTURE = 3;
      static EMPTY_WIDTH = 4;
      static FAIL = 5;
      static MATCH = 6;
      static NOP = 7;
      static RUNE = 8;
      static RUNE1 = 9;
      static RUNE_ANY = 10;
      static RUNE_ANY_NOT_NL = 11;
      static isRuneOp(op) {
        return _Inst.RUNE <= op && op <= _Inst.RUNE_ANY_NOT_NL;
      }
      static escapeRunes(runes) {
        let out = '"';
        for (let rune of runes) {
          out += Utils.escapeRune(rune);
        }
        out += '"';
        return out;
      }
      constructor(op) {
        this.op = op;
        this.out = 0;
        this.arg = 0;
        this.runes = [];
      }
      matchRune(r) {
        if (this.runes.length === 1) {
          const r0 = this.runes[0];
          if ((this.arg & RE2Flags.FOLD_CASE) !== 0) {
            return Unicode.equalsIgnoreCase(r0, r);
          }
          return r === r0;
        }
        for (let j2 = 0; j2 < this.runes.length && j2 <= 8; j2 += 2) {
          if (r < this.runes[j2]) {
            return false;
          }
          if (r <= this.runes[j2 + 1]) {
            return true;
          }
        }
        let lo2 = 0;
        let hi2 = this.runes.length / 2 | 0;
        while (lo2 < hi2) {
          const m2 = lo2 + ((hi2 - lo2) / 2 | 0);
          const c = this.runes[2 * m2];
          if (c <= r) {
            if (r <= this.runes[2 * m2 + 1]) {
              return true;
            }
            lo2 = m2 + 1;
          } else {
            hi2 = m2;
          }
        }
        return false;
      }
      toString() {
        switch (this.op) {
          case _Inst.ALT:
            return `alt -> ${this.out}, ${this.arg}`;
          case _Inst.ALT_MATCH:
            return `altmatch -> ${this.out}, ${this.arg}`;
          case _Inst.CAPTURE:
            return `cap ${this.arg} -> ${this.out}`;
          case _Inst.EMPTY_WIDTH:
            return `empty ${this.arg} -> ${this.out}`;
          case _Inst.MATCH:
            return "match";
          case _Inst.FAIL:
            return "fail";
          case _Inst.NOP:
            return `nop -> ${this.out}`;
          case _Inst.RUNE:
            if (this.runes === null) {
              return "rune <null>";
            }
            return ["rune ", _Inst.escapeRunes(this.runes), (this.arg & RE2Flags.FOLD_CASE) !== 0 ? "/i" : "", " -> ", this.out].join("");
          case _Inst.RUNE1:
            return `rune1 ${_Inst.escapeRunes(this.runes)} -> ${this.out}`;
          case _Inst.RUNE_ANY:
            return `any -> ${this.out}`;
          case _Inst.RUNE_ANY_NOT_NL:
            return `anynotnl -> ${this.out}`;
          default:
            throw new Error("unhandled case in Inst.toString");
        }
      }
    };
    Thread = class {
      constructor() {
        this.inst = null;
        this.cap = [];
      }
    };
    Queue = class {
      constructor() {
        this.sparse = [];
        this.densePcs = [];
        this.denseThreads = [];
        this.size = 0;
      }
      contains(pc) {
        const j2 = this.sparse[pc];
        return j2 < this.size && this.densePcs[j2] === pc;
      }
      isEmpty() {
        return this.size === 0;
      }
      add(pc) {
        const j2 = this.size++;
        this.sparse[pc] = j2;
        this.denseThreads[j2] = null;
        this.densePcs[j2] = pc;
        return j2;
      }
      clear() {
        this.sparse = [];
        this.densePcs = [];
        this.denseThreads = [];
        this.size = 0;
      }
      toString() {
        let out = "{";
        for (let i = 0; i < this.size; i++) {
          if (i !== 0) {
            out += ", ";
          }
          out += this.densePcs[i];
        }
        out += "}";
        return out;
      }
    };