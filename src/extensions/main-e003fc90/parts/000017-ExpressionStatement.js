Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.maskEmail = t.normalizeEOL = t.InvisibleCharacters = t.AmbiguousCharacters = t.noBreakWhitespace = t.UTF8_BOM_CHARACTER = t.UNUSUAL_LINE_TERMINATORS = t.GraphemeIterator = t.CodePointIterator = void 0, t.isFalsyOrWhitespace = function (e) {
        if (!e || "string" != typeof e) return !0;
        return 0 === e.trim().length;
      }, t.coalesceTrimmedStrings = function (e) {
        if (!Array.isArray(e)) return;
        const t = [];
        for (let n = 0; n < e.length; n++) {
          const i = e[n];
          if ("string" != typeof i) continue;
          const r = i.trim();
          r.length > 0 && t.push(r);
        }
        return t.length > 0 ? t : void 0;
      }, t.format = function (e, ...t) {
        if (0 === t.length) return e;
        return e.replace(s, (function (e, n) {
          const i = parseInt(n, 10);
          return isNaN(i) || i < 0 || i >= t.length ? e : t[i];
        }));
      }, t.format2 = function (e, t) {
        if (0 === Object.keys(t).length) return e;
        return e.replace(o, (e, n) => t[n] ?? e);
      }, t.htmlAttributeEncodeValue = function (e) {
        return e.replace(/[<>"'&]/g, e => {
          switch (e) {
            case "<":
              return "&lt;";
            case ">":
              return "&gt;";
            case '"':
              return "&quot;";
            case "'":
              return "&apos;";
            case "&":
              return "&amp;";
          }
          return e;
        });
      }, t.escape = function (e) {
        return e.replace(/[<>&]/g, (function (e) {
          switch (e) {
            case "<":
              return "&lt;";
            case ">":
              return "&gt;";
            case "&":
              return "&amp;";
            default:
              return e;
          }
        }));
      }, t.escapeRegExpCharacters = a, t.count = function (e, t) {
        let n = 0,
          i = e.indexOf(t);
        for (; -1 !== i;) n++, i = e.indexOf(t, i + t.length);
        return n;
      }, t.truncate = function (e, t, n = "…") {
        if (e.length <= t) return e;
        return `${e.substr(0, t)}${n}`;
      }, t.truncateMiddle = function (e, t, n = "…") {
        if (e.length <= t) return e;
        const i = Math.ceil(t / 2) - n.length / 2,
          r = Math.floor(t / 2) - n.length / 2;
        return `${e.substr(0, i)}${n}${e.substr(e.length - r)}`;
      }, t.trim = function (e, t = " ") {
        return l(u(e, t), t);
      }, t.ltrim = u, t.rtrim = l, t.convertSimple2RegExpPattern = function (e) {
        return e.replace(/[\-\\\{\}\+\?\|\^\$\.\,\[\]\(\)\#\s]/g, "\\$&").replace(/[\*]/g, ".*");
      }, t.stripWildcards = function (e) {
        return e.replace(/\*/g, "");
      }, t.createRegExp = function (e, t, n = {}) {
        if (!e) throw new Error("Cannot create regex from empty string");
        t || (e = a(e));
        n.wholeWord && (/\B/.test(e.charAt(0)) || (e = "\\b" + e), /\B/.test(e.charAt(e.length - 1)) || (e += "\\b"));
        let i = "";
        n.global && (i += "g");
        n.matchCase || (i += "i");
        n.multiline && (i += "m");
        n.unicode && (i += "u");
        return new RegExp(e, i);
      }, t.regExpLeadsToEndlessLoop = function (e) {
        if ("^" === e.source || "^$" === e.source || "$" === e.source || "^\\s*$" === e.source) return !1;
        return !(!e.exec("") || 0 !== e.lastIndex);
      }, t.joinStrings = function (e, t) {
        return e.filter(e => null != e && !1 !== e).join(t);
      }, t.splitLines = function (e) {
        return e.split(/\r\n|\r|\n/);
      }, t.firstNonWhitespaceIndex = h, t.getLeadingWhitespace = function (e, t = 0, n = e.length) {
        for (let i = t; i < n; i++) {
          const n = e.charCodeAt(i);
          if (32 !== n && 9 !== n) return e.substring(t, i);
        }
        return e.substring(t, n);
      }, t.lastNonWhitespaceIndex = function (e, t = e.length - 1) {
        for (let n = t; n >= 0; n--) {
          const t = e.charCodeAt(n);
          if (32 !== t && 9 !== t) return n;
        }
        return -1;
      }, t.getIndentationLength = function (e) {
        const t = h(e);
        if (-1 === t) return e.length;
        return t;
      }, t.replaceAsync = function (e, t, n) {
        const i = [];
        let r = 0;
        for (const s of e.matchAll(t)) {
          if (i.push(e.slice(r, s.index)), void 0 === s.index) throw new Error("match.index should be defined");
          r = s.index + s[0].length, i.push(n(s[0], ...s.slice(1), s.index, e, s.groups));
        }
        return i.push(e.slice(r)), Promise.all(i).then(e => e.join(""));
      }, t.compare = function (e, t) {
        return e < t ? -1 : e > t ? 1 : 0;
      }, t.compareSubstring = c, t.compareIgnoreCase = function (e, t) {
        return f(e, t, 0, e.length, 0, t.length);
      }, t.compareSubstringIgnoreCase = f, t.isAsciiDigit = function (e) {
        return e >= 48 && e <= 57;
      }, t.isLowerAsciiLetter = d, t.isUpperAsciiLetter = function (e) {
        return e >= 65 && e <= 90;
      }, t.equalsIgnoreCase = function (e, t) {
        return e.length === t.length && 0 === f(e, t);
      }, t.startsWithIgnoreCase = function (e, t) {
        const n = t.length;
        if (t.length > e.length) return !1;
        return 0 === f(e, t, 0, n);
      }, t.endsWithIgnoreCase = function (e, t) {
        const n = e.length,
          i = n - t.length;
        return i >= 0 && 0 === f(e, t, i, n);
      }, t.commonPrefixLength = function (e, t) {
        const n = Math.min(e.length, t.length);
        let i;
        for (i = 0; i < n; i++) if (e.charCodeAt(i) !== t.charCodeAt(i)) return i;
        return n;
      }, t.commonSuffixLength = function (e, t) {
        const n = Math.min(e.length, t.length);
        let i;
        const r = e.length - 1,
          s = t.length - 1;
        for (i = 0; i < n; i++) if (e.charCodeAt(r - i) !== t.charCodeAt(s - i)) return i;
        return n;
      }, t.isHighSurrogate = g, t.isLowSurrogate = m, t.computeCodePoint = p, t.getNextCodePoint = b, t.nextCharLength = v, t.prevCharLength = E, t.getCharContainingOffset = function (e, t) {
        t > 0 && m(e.charCodeAt(t)) && t--;
        const n = t + v(e, t);
        return [n - E(e, n), n];
      }, t.charCount = function (e) {
        const t = new _(e);
        let n = 0;
        for (; !t.eol();) n++, t.nextGraphemeLength();
        return n;
      }, t.containsRTL = function (e) {
        w || (w = /(?:[\u05BE\u05C0\u05C3\u05C6\u05D0-\u05F4\u0608\u060B\u060D\u061B-\u064A\u066D-\u066F\u0671-\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u0710\u0712-\u072F\u074D-\u07A5\u07B1-\u07EA\u07F4\u07F5\u07FA\u07FE-\u0815\u081A\u0824\u0828\u0830-\u0858\u085E-\u088E\u08A0-\u08C9\u200F\uFB1D\uFB1F-\uFB28\uFB2A-\uFD3D\uFD50-\uFDC7\uFDF0-\uFDFC\uFE70-\uFEFC]|\uD802[\uDC00-\uDD1B\uDD20-\uDE00\uDE10-\uDE35\uDE40-\uDEE4\uDEEB-\uDF35\uDF40-\uDFFF]|\uD803[\uDC00-\uDD23\uDE80-\uDEA9\uDEAD-\uDF45\uDF51-\uDF81\uDF86-\uDFF6]|\uD83A[\uDC00-\uDCCF\uDD00-\uDD43\uDD4B-\uDFFF]|\uD83B[\uDC00-\uDEBB])/);
        return w.test(e);
      }, t.isBasicASCII = function (e) {
        return N.test(e);
      }, t.containsUnusualLineTerminators = function (e) {
        return t.UNUSUAL_LINE_TERMINATORS.test(e);
      }, t.isFullWidthCharacter = function (e) {
        return e >= 11904 && e <= 55215 || e >= 63744 && e <= 64255 || e >= 65281 && e <= 65374;
      }, t.isEmojiImprecise = R, t.lcut = function (e, t, n = "") {
        const i = e.trimStart();
        if (i.length < t) return i;
        const r = /\b/g;
        let s = 0;
        for (; r.test(i) && !(i.length - r.lastIndex < t);) s = r.lastIndex, r.lastIndex += 1;
        if (0 === s) return i;
        return n + i.substring(s).trimStart();
      }, t.rcut = function (e, t, n = "") {
        const i = e.trimEnd();
        if (i.length < t) return i;
        const r = e.split(/\b/);
        let s = "";
        for (const e of r) {
          if (s.length > 0 && s.length + e.length > t) break;
          s += e;
        }
        if (s === i) return s;
        return s.trim().replace(/b$/, "") + n;
      }, t.forAnsiStringParts = function* (e) {
        let t = 0;
        for (const n of e.matchAll(C)) t !== n.index && (yield {
          isCode: !1,
          str: e.substring(t, n.index)
        }), yield {
          isCode: !0,
          str: n[0]
        }, t = n.index + n[0].length;
        t !== e.length && (yield {
          isCode: !1,
          str: e.substring(t)
        });
      }, t.removeAnsiEscapeCodes = y, t.removeAnsiEscapeCodesFromPrompt = function (e) {
        return y(e).replace(x, "");
      }, t.startsWithUTF8BOM = S, t.stripUTF8BOM = function (e) {
        return S(e) ? e.substr(1) : e;
      }, t.fuzzyContains = function (e, t) {
        if (!e || !t) return !1;
        if (e.length < t.length) return !1;
        const n = t.length,
          i = e.toLowerCase();
        let r = 0,
          s = -1;
        for (; r < n;) {
          const e = i.indexOf(t[r], s + 1);
          if (e < 0) return !1;
          s = e, r++;
        }
        return !0;
      }, t.containsUppercaseCharacter = function (e, t = !1) {
        if (!e) return !1;
        t && (e = e.replace(/\\./g, ""));
        return e.toLowerCase() !== e;
      }, t.uppercaseFirstLetter = function (e) {
        return e.charAt(0).toUpperCase() + e.slice(1);
      }, t.getNLines = function (e, t = 1) {
        if (0 === t) return "";
        let n = -1;
        do {
          n = e.indexOf("\n", n + 1), t--;
        } while (t > 0 && n >= 0);
        if (-1 === n) return e;
        "\r" === e[n - 1] && n--;
        return e.substr(0, n);
      }, t.singleLetterHash = function (e) {
        if ((e %= 52) < 26) return String.fromCharCode(97 + e);
        return String.fromCharCode(65 + e - 26);
      }, t.getGraphemeBreakType = function (e) {
        return A.getInstance().getGraphemeBreakType(e);
      }, t.getLeftDeleteOffset = function (e, t) {
        if (0 === e) return 0;
        const n = function (e, t) {
          const n = new L(t, e);
          let i = n.prevCodePoint();
          for (; M(i) || 65039 === i || 8419 === i;) {
            if (0 === n.offset) return;
            i = n.prevCodePoint();
          }
          if (!R(i)) return;
          let r = n.offset;
          if (r > 0) {
            8205 === n.prevCodePoint() && (r = n.offset);
          }
          return r;
        }(e, t);
        if (void 0 !== n) return n;
        const i = new L(t, e);
        return i.prevCodePoint(), i.offset;
      }, t.punycodeEncode = I, t.toPunycodeACE = function (e) {
        let t = !1;
        for (let n = 0; n < e.length; n++) if (e.charCodeAt(n) >= 128) {
          t = !0;
          break;
        }
        if (!t) return e;
        return "xn--" + I(e);
      };
      const i = n(267),
        r = n(642);
      const s = /{(\d+)}/g;
      const o = /{([^}]+)}/g;
      function a(e) {
        return e.replace(/[\\\{\}\*\+\?\|\^\$\.\[\]\(\)]/g, "\\$&");
      }
      function u(e, t) {
        if (!e || !t) return e;
        const n = t.length;
        let i = 0;
        if (1 === n) {
          const n = t.charCodeAt(0);
          for (; i < e.length && e.charCodeAt(i) === n;) i++;
        } else for (; e.startsWith(t, i);) i += n;
        return e.substring(i);
      }
      function l(e, t) {
        if (!e || !t) return e;
        const n = t.length,
          i = e.length;
        if (1 === n) {
          let n = i;
          const r = t.charCodeAt(0);
          for (; n > 0 && e.charCodeAt(n - 1) === r;) n--;
          return e.substring(0, n);
        }
        let r = i;
        for (; r > 0 && e.endsWith(t, r);) r -= n;
        return e.substring(0, r);
      }
      function h(e) {
        for (let t = 0, n = e.length; t < n; t++) {
          const n = e.charCodeAt(t);
          if (32 !== n && 9 !== n) return t;
        }
        return -1;
      }
      function c(e, t, n = 0, i = e.length, r = 0, s = t.length) {
        for (; n < i && r < s; n++, r++) {
          const i = e.charCodeAt(n),
            s = t.charCodeAt(r);
          if (i < s) return -1;
          if (i > s) return 1;
        }
        const o = i - n,
          a = s - r;
        return o < a ? -1 : o > a ? 1 : 0;
      }
      function f(e, t, n = 0, i = e.length, r = 0, s = t.length) {
        for (; n < i && r < s; n++, r++) {
          let o = e.charCodeAt(n),
            a = t.charCodeAt(r);
          if (o === a) continue;
          if (o >= 128 || a >= 128) return c(e.toLowerCase(), t.toLowerCase(), n, i, r, s);
          d(o) && (o -= 32), d(a) && (a -= 32);
          const u = o - a;
          if (0 !== u) return u;
        }
        const o = i - n,
          a = s - r;
        return o < a ? -1 : o > a ? 1 : 0;
      }
      function d(e) {
        return e >= 97 && e <= 122;
      }
      function g(e) {
        return 55296 <= e && e <= 56319;
      }
      function m(e) {
        return 56320 <= e && e <= 57343;
      }
      function p(e, t) {
        return t - 56320 + (e - 55296 << 10) + 65536;
      }
      function b(e, t, n) {
        const i = e.charCodeAt(n);
        if (g(i) && n + 1 < t) {
          const t = e.charCodeAt(n + 1);
          if (m(t)) return p(i, t);
        }
        return i;
      }
      class L {
        get offset() {
          return this._offset;
        }
        constructor(e, t = 0) {
          this._str = e, this._len = e.length, this._offset = t;
        }
        setOffset(e) {
          this._offset = e;
        }
        prevCodePoint() {
          const e = function (e, t) {
            const n = e.charCodeAt(t - 1);
            if (m(n) && t > 1) {
              const i = e.charCodeAt(t - 2);
              if (g(i)) return p(i, n);
            }
            return n;
          }(this._str, this._offset);
          return this._offset -= e >= 65536 ? 2 : 1, e;
        }
        nextCodePoint() {
          const e = b(this._str, this._len, this._offset);
          return this._offset += e >= 65536 ? 2 : 1, e;
        }
        eol() {
          return this._offset >= this._len;
        }
      }
      t.CodePointIterator = L;
      class _ {
        get offset() {
          return this._iterator.offset;
        }
        constructor(e, t = 0) {
          this._iterator = new L(e, t);
        }
        nextGraphemeLength() {
          const e = A.getInstance(),
            t = this._iterator,
            n = t.offset;
          let i = e.getGraphemeBreakType(t.nextCodePoint());
          for (; !t.eol();) {
            const n = t.offset,
              r = e.getGraphemeBreakType(t.nextCodePoint());
            if (D(i, r)) {
              t.setOffset(n);
              break;
            }
            i = r;
          }
          return t.offset - n;
        }
        prevGraphemeLength() {
          const e = A.getInstance(),
            t = this._iterator,
            n = t.offset;
          let i = e.getGraphemeBreakType(t.prevCodePoint());
          for (; t.offset > 0;) {
            const n = t.offset,
              r = e.getGraphemeBreakType(t.prevCodePoint());
            if (D(r, i)) {
              t.setOffset(n);
              break;
            }
            i = r;
          }
          return n - t.offset;
        }
        eol() {
          return this._iterator.eol();
        }
      }
      function v(e, t) {
        return new _(e, t).nextGraphemeLength();
      }
      function E(e, t) {
        return new _(e, t).prevGraphemeLength();
      }
      let w;
      t.GraphemeIterator = _;
      const N = /^[\t\n\r\x20-\x7E]*$/;
      function R(e) {
        return e >= 127462 && e <= 127487 || 8986 === e || 8987 === e || 9200 === e || 9203 === e || e >= 9728 && e <= 10175 || 11088 === e || 11093 === e || e >= 127744 && e <= 128591 || e >= 128640 && e <= 128764 || e >= 128992 && e <= 129008 || e >= 129280 && e <= 129535 || e >= 129648 && e <= 129782;
      }
      t.UNUSUAL_LINE_TERMINATORS = /[\u2028\u2029]/;
      const C = new RegExp("(?:" + [/(?:\x1b\[|\x9b)[=?>!]?[\d;:]*["$#'* ]?[a-zA-Z@^`{}|~]/.source, /(?:\x1b\]|\x9d).*?(?:\x1b\\|\x07|\x9c)/.source, /\x1b(?:[ #%\(\)\*\+\-\.\/]?[a-zA-Z0-9\|}~@])/.source].join("|") + ")", "g");
      function y(e) {
        return e && (e = e.replace(C, "")), e;
      }
      const x = /\\\[.*?\\\]/g;
      function S(e) {
        return !!(e && e.length > 0 && 65279 === e.charCodeAt(0));
      }
      function D(e, t) {
        return 0 === e ? 5 !== t && 7 !== t : (2 !== e || 3 !== t) && (4 === e || 2 === e || 3 === e || 4 === t || 2 === t || 3 === t || (8 !== e || 8 !== t && 9 !== t && 11 !== t && 12 !== t) && (11 !== e && 9 !== e || 9 !== t && 10 !== t) && (12 !== e && 10 !== e || 10 !== t) && 5 !== t && 13 !== t && 7 !== t && 1 !== e && (13 !== e || 14 !== t) && (6 !== e || 6 !== t));
      }
      t.UTF8_BOM_CHARACTER = String.fromCharCode(65279);