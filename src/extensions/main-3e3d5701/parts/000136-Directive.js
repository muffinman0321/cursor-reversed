"use strict";

      r.d(t, {
        L3: () => ie,
        pB: () => f
      });
      class n {
        static FOLD_CASE = 1;
        static LITERAL = 2;
        static CLASS_NL = 4;
        static DOT_NL = 8;
        static ONE_LINE = 16;
        static NON_GREEDY = 32;
        static PERL_X = 64;
        static UNICODE_GROUPS = 128;
        static WAS_DOLLAR = 256;
        static MATCH_NL = n.CLASS_NL | n.DOT_NL;
        static PERL = n.CLASS_NL | n.ONE_LINE | n.PERL_X | n.UNICODE_GROUPS;
        static POSIX = 0;
        static UNANCHORED = 0;
        static ANCHOR_START = 1;
        static ANCHOR_BOTH = 2;
      }
      class s {
        static CODES = new Map([["", 7], ["\b", 8], ["\t", 9], ["\n", 10], ["\v", 11], ["\f", 12], ["\r", 13], [" ", 32], ['"', 34], ["$", 36], ["&", 38], ["(", 40], [")", 41], ["*", 42], ["+", 43], ["-", 45], [".", 46], ["0", 48], ["1", 49], ["2", 50], ["3", 51], ["4", 52], ["5", 53], ["6", 54], ["7", 55], ["8", 56], ["9", 57], [":", 58], ["<", 60], [">", 62], ["?", 63], ["A", 65], ["B", 66], ["C", 67], ["F", 70], ["P", 80], ["Q", 81], ["U", 85], ["Z", 90], ["[", 91], ["\\", 92], ["]", 93], ["^", 94], ["_", 95], ["a", 97], ["b", 98], ["f", 102], ["i", 105], ["m", 109], ["n", 110], ["r", 114], ["s", 115], ["t", 116], ["v", 118], ["x", 120], ["z", 122], ["{", 123], ["|", 124], ["}", 125]]);
        static toUpperCase(e) {
          const t = String.fromCodePoint(e).toUpperCase();
          if (t.length > 1) return e;
          const r = String.fromCodePoint(t.codePointAt(0)).toLowerCase();
          return r.length > 1 || r.codePointAt(0) !== e ? e : t.codePointAt(0);
        }
        static toLowerCase(e) {
          const t = String.fromCodePoint(e).toLowerCase();
          if (t.length > 1) return e;
          const r = String.fromCodePoint(t.codePointAt(0)).toUpperCase();
          return r.length > 1 || r.codePointAt(0) !== e ? e : t.codePointAt(0);
        }
      }
      class o {
        SIZE = 3;
        constructor(e) {
          this.data = e;
        }
        getLo(e) {
          return this.data[e * this.SIZE];
        }
        getHi(e) {
          return this.data[e * this.SIZE + 1];
        }
        getStride(e) {
          return this.data[e * this.SIZE + 2];
        }
        get(e) {
          const t = e * this.SIZE;
          return [this.data[t], this.data[t + 1], this.data[t + 2]];
        }
        get length() {
          return this.data.length / this.SIZE;
        }
      }