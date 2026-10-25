RE2Flags = class _RE2Flags {
      static FOLD_CASE = 1;
      static LITERAL = 2;
      static CLASS_NL = 4;
      static DOT_NL = 8;
      static ONE_LINE = 16;
      static NON_GREEDY = 32;
      static PERL_X = 64;
      static UNICODE_GROUPS = 128;
      static WAS_DOLLAR = 256;
      static MATCH_NL = _RE2Flags.CLASS_NL | _RE2Flags.DOT_NL;
      static PERL = _RE2Flags.CLASS_NL | _RE2Flags.ONE_LINE | _RE2Flags.PERL_X | _RE2Flags.UNICODE_GROUPS;
      static POSIX = 0;
      static UNANCHORED = 0;
      static ANCHOR_START = 1;
      static ANCHOR_BOTH = 2;
    };
    Codepoint = class {
      static CODES = new Map([["\x07", 7], ["\b", 8], ["	", 9], ["\n", 10], ["\v", 11], ["\f", 12], ["\r", 13], [" ", 32], ['"', 34], ["$", 36], ["&", 38], ["(", 40], [")", 41], ["*", 42], ["+", 43], ["-", 45], [".", 46], ["0", 48], ["1", 49], ["2", 50], ["3", 51], ["4", 52], ["5", 53], ["6", 54], ["7", 55], ["8", 56], ["9", 57], [":", 58], ["<", 60], [">", 62], ["?", 63], ["A", 65], ["B", 66], ["C", 67], ["F", 70], ["P", 80], ["Q", 81], ["U", 85], ["Z", 90], ["[", 91], ["\\", 92], ["]", 93], ["^", 94], ["_", 95], ["a", 97], ["b", 98], ["f", 102], ["i", 105], ["m", 109], ["n", 110], ["r", 114], ["s", 115], ["t", 116], ["v", 118], ["x", 120], ["z", 122], ["{", 123], ["|", 124], ["}", 125]]);
      static toUpperCase(codepoint) {
        const s3 = String.fromCodePoint(codepoint).toUpperCase();
        if (s3.length > 1) {
          return codepoint;
        }
        const sOrigin = String.fromCodePoint(s3.codePointAt(0)).toLowerCase();
        if (sOrigin.length > 1 || sOrigin.codePointAt(0) !== codepoint) {
          return codepoint;
        }
        return s3.codePointAt(0);
      }
      static toLowerCase(codepoint) {
        const s3 = String.fromCodePoint(codepoint).toLowerCase();
        if (s3.length > 1) {
          return codepoint;
        }
        const sOrigin = String.fromCodePoint(s3.codePointAt(0)).toUpperCase();
        if (sOrigin.length > 1 || sOrigin.codePointAt(0) !== codepoint) {
          return codepoint;
        }
        return s3.codePointAt(0);
      }
    };
    UnicodeRangeTable = class {
      SIZE = 3;
      constructor(data) {
        this.data = data;
      }
      getLo(index) {
        return this.data[index * this.SIZE];
      }
      getHi(index) {
        return this.data[index * this.SIZE + 1];
      }
      getStride(index) {
        return this.data[index * this.SIZE + 2];
      }
      get(index) {
        const i = index * this.SIZE;
        return [this.data[i], this.data[i + 1], this.data[i + 2]];
      }
      get length() {
        return this.data.length / this.SIZE;
      }
    };