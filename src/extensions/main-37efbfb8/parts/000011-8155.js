8155(e, a, n) {
      "use strict";

      const t = n(9853),
        {
          CHAR_ASTERISK: s,
          CHAR_AT: o,
          CHAR_BACKWARD_SLASH: r,
          CHAR_COMMA: i,
          CHAR_DOT: m,
          CHAR_EXCLAMATION_MARK: d,
          CHAR_FORWARD_SLASH: l,
          CHAR_LEFT_CURLY_BRACE: p,
          CHAR_LEFT_PARENTHESES: c,
          CHAR_LEFT_SQUARE_BRACKET: u,
          CHAR_PLUS: T,
          CHAR_QUESTION_MARK: _,
          CHAR_RIGHT_CURLY_BRACE: g,
          CHAR_RIGHT_PARENTHESES: k,
          CHAR_RIGHT_SQUARE_BRACKET: h
        } = n(5177),
        f = e => e === l || e === r,
        v = e => {
          !0 !== e.isPrefix && (e.depth = e.isGlobstar ? 1 / 0 : 1);
        };
      e.exports = (e, a) => {
        const n = a || {},
          E = e.length - 1,
          y = !0 === n.parts || !0 === n.scanToEnd,
          S = [],
          R = [],
          N = [];
        let C,
          I,
          b = e,
          w = -1,
          A = 0,
          O = 0,
          M = !1,
          P = !1,
          D = !1,
          U = !1,
          F = !1,
          L = !1,
          x = !1,
          G = !1,
          B = !1,
          q = !1,
          V = 0,
          W = {
            value: "",
            depth: 0,
            isGlob: !1
          };
        const H = () => w >= E,
          $ = () => (C = I, b.charCodeAt(++w));
        for (; w < E;) {
          let e;
          if (I = $(), I !== r) {
            if (!0 === L || I === p) {
              for (V++; !0 !== H() && (I = $());) if (I !== r) {
                if (I !== p) {
                  if (!0 !== L && I === m && (I = $()) === m) {
                    if (M = W.isBrace = !0, D = W.isGlob = !0, q = !0, !0 === y) continue;
                    break;
                  }
                  if (!0 !== L && I === i) {
                    if (M = W.isBrace = !0, D = W.isGlob = !0, q = !0, !0 === y) continue;
                    break;
                  }
                  if (I === g && (V--, 0 === V)) {
                    L = !1, M = W.isBrace = !0, q = !0;
                    break;
                  }
                } else V++;
              } else x = W.backslashes = !0, $();
              if (!0 === y) continue;
              break;
            }
            if (I !== l) {
              if (!0 !== n.noext) {
                if (!0 === (I === T || I === o || I === s || I === _ || I === d) && b.charCodeAt(w + 1) === c) {
                  if (D = W.isGlob = !0, U = W.isExtglob = !0, q = !0, I === d && w === A && (B = !0), !0 === y) {
                    for (; !0 !== H() && (I = $());) if (I !== r) {
                      if (I === k) {
                        D = W.isGlob = !0, q = !0;
                        break;
                      }
                    } else x = W.backslashes = !0, I = $();
                    continue;
                  }
                  break;
                }
              }
              if (I === s) {
                if (C === s && (F = W.isGlobstar = !0), D = W.isGlob = !0, q = !0, !0 === y) continue;
                break;
              }
              if (I === _) {
                if (D = W.isGlob = !0, q = !0, !0 === y) continue;
                break;
              }
              if (I === u) {
                for (; !0 !== H() && (e = $());) if (e !== r) {
                  if (e === h) {
                    P = W.isBracket = !0, D = W.isGlob = !0, q = !0;
                    break;
                  }
                } else x = W.backslashes = !0, $();
                if (!0 === y) continue;
                break;
              }
              if (!0 === n.nonegate || I !== d || w !== A) {
                if (!0 !== n.noparen && I === c) {
                  if (D = W.isGlob = !0, !0 === y) {
                    for (; !0 !== H() && (I = $());) if (I !== c) {
                      if (I === k) {
                        q = !0;
                        break;
                      }
                    } else x = W.backslashes = !0, I = $();
                    continue;
                  }
                  break;
                }
                if (!0 === D) {
                  if (q = !0, !0 === y) continue;
                  break;
                }
              } else G = W.negated = !0, A++;
            } else {
              if (S.push(w), R.push(W), W = {
                value: "",
                depth: 0,
                isGlob: !1
              }, !0 === q) continue;
              if (C === m && w === A + 1) {
                A += 2;
                continue;
              }
              O = w + 1;
            }
          } else x = W.backslashes = !0, I = $(), I === p && (L = !0);
        }
        !0 === n.noext && (U = !1, D = !1);
        let K = b,
          j = "",
          Y = "";
        A > 0 && (j = b.slice(0, A), b = b.slice(A), O -= A), K && !0 === D && O > 0 ? (K = b.slice(0, O), Y = b.slice(O)) : !0 === D ? (K = "", Y = b) : K = b, K && "" !== K && "/" !== K && K !== b && f(K.charCodeAt(K.length - 1)) && (K = K.slice(0, -1)), !0 === n.unescape && (Y && (Y = t.removeBackslashes(Y)), K && !0 === x && (K = t.removeBackslashes(K)));
        const J = {
          prefix: j,
          input: e,
          start: A,
          base: K,
          glob: Y,
          isBrace: M,
          isBracket: P,
          isGlob: D,
          isExtglob: U,
          isGlobstar: F,
          negated: G,
          negatedExtglob: B
        };
        if (!0 === n.tokens && (J.maxDepth = 0, f(I) || R.push(W), J.tokens = R), !0 === n.parts || !0 === n.tokens) {
          let a;
          for (let t = 0; t < S.length; t++) {
            const s = a ? a + 1 : A,
              o = S[t],
              r = e.slice(s, o);
            n.tokens && (0 === t && 0 !== A ? (R[t].isPrefix = !0, R[t].value = j) : R[t].value = r, v(R[t]), J.maxDepth += R[t].depth), 0 === t && "" === r || N.push(r), a = o;
          }
          if (a && a + 1 < e.length) {
            const t = e.slice(a + 1);
            N.push(t), n.tokens && (R[R.length - 1].value = t, v(R[R.length - 1]), J.maxDepth += R[R.length - 1].depth);
          }
          J.slashes = S, J.parts = N;
        }
        return J;
      };
    },
    9853(e, a, n) {
      "use strict";

      const t = n(6928),
        s = "win32" === process.platform,
        {
          REGEX_BACKSLASH: o,
          REGEX_REMOVE_BACKSLASH: r,
          REGEX_SPECIAL_CHARS: i,
          REGEX_SPECIAL_CHARS_GLOBAL: m
        } = n(5177);
      a.isObject = e => null !== e && "object" == typeof e && !Array.isArray(e), a.hasRegexChars = e => i.test(e), a.isRegexChar = e => 1 === e.length && a.hasRegexChars(e), a.escapeRegex = e => e.replace(m, "\\$1"), a.toPosixSlashes = e => e.replace(o, "/"), a.removeBackslashes = e => e.replace(r, e => "\\" === e ? "" : e), a.supportsLookbehinds = () => {
        const e = process.version.slice(1).split(".").map(Number);
        return 3 === e.length && e[0] >= 9 || 8 === e[0] && e[1] >= 10;
      }, a.isWindows = e => e && "boolean" == typeof e.windows ? e.windows : !0 === s || "\\" === t.sep, a.escapeLast = (e, n, t) => {
        const s = e.lastIndexOf(n, t);
        return -1 === s ? e : "\\" === e[s - 1] ? a.escapeLast(e, n, s - 1) : `${e.slice(0, s)}\\${e.slice(s)}`;
      }, a.removePrefix = (e, a = {}) => {
        let n = e;
        return n.startsWith("./") && (n = n.slice(2), a.prefix = "./"), n;
      }, a.wrapOutput = (e, a = {}, n = {}) => {
        let t = `${n.contains ? "" : "^"}(?:${e})${n.contains ? "" : "$"}`;
        return !0 === a.negated && (t = `(?:^(?!${t}).*$)`), t;
      };
    },
    3226(e, a, n) {
      "use strict";

      var t = n(4876),
        s = n(4833),
        o = {
          TRANSITIONAL: 0,
          NONTRANSITIONAL: 1
        };
      function r(e) {
        return e.split("\0").map((function (e) {
          return e.normalize("NFC");
        })).join("\0");
      }
      function i(e) {
        for (var a = 0, n = s.length - 1; a <= n;) {
          var t = Math.floor((a + n) / 2),
            o = s[t];
          if (o[0][0] <= e && o[0][1] >= e) return o;
          o[0][0] > e ? n = t - 1 : a = t + 1;
        }
        return null;
      }
      var m = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g;
      function d(e) {
        return e.replace(m, "_").length;
      }
      var l = /[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u08E4-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C03\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D01-\u0D03\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D82\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EB9\u0EBB\u0EBC\u0EC8-\u0ECD\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u18A9\u1920-\u192B\u1930-\u193B\u19B0-\u19C0\u19C8\u19C9\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ABE\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF2-\u1CF4\u1CF8\u1CF9\u1DC0-\u1DF5\u1DFC-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA880\uA881\uA8B4-\uA8C4\uA8E0-\uA8F1\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2D]|\uD800[\uDDFD\uDEE0\uDF76-\uDF7A]|\uD802[\uDE01-\uDE03\uDE05\uDE06\uDE0C-\uDE0F\uDE38-\uDE3A\uDE3F\uDEE5\uDEE6]|\uD804[\uDC00-\uDC02\uDC38-\uDC46\uDC7F-\uDC82\uDCB0-\uDCBA\uDD00-\uDD02\uDD27-\uDD34\uDD73\uDD80-\uDD82\uDDB3-\uDDC0\uDE2C-\uDE37\uDEDF-\uDEEA\uDF01-\uDF03\uDF3C\uDF3E-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF57\uDF62\uDF63\uDF66-\uDF6C\uDF70-\uDF74]|\uD805[\uDCB0-\uDCC3\uDDAF-\uDDB5\uDDB8-\uDDC0\uDE30-\uDE40\uDEAB-\uDEB7]|\uD81A[\uDEF0-\uDEF4\uDF30-\uDF36]|\uD81B[\uDF51-\uDF7E\uDF8F-\uDF92]|\uD82F[\uDC9D\uDC9E]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD83A[\uDCD0-\uDCD6]|\uDB40[\uDD00-\uDDEF]/;
      function p(e, a) {
        "xn--" === e.substr(0, 4) && (e = t.toUnicode(e));
        var n = !1;
        (r(e) !== e || "-" === e[3] && "-" === e[4] || "-" === e[0] || "-" === e[e.length - 1] || -1 !== e.indexOf(".") || 0 === e.search(l)) && (n = !0);
        for (var s = d(e), m = 0; m < s; ++m) {
          var p = i(e.codePointAt(m));
          if (c === o.TRANSITIONAL && "valid" !== p[1] || c === o.NONTRANSITIONAL && "valid" !== p[1] && "deviation" !== p[1]) {
            n = !0;
            break;
          }
        }
        return {
          label: e,
          error: n
        };
      }
      function c(e, a, n) {
        var t = function (e, a, n) {
          for (var t = !1, s = "", r = d(e), m = 0; m < r; ++m) {
            var l = e.codePointAt(m),
              p = i(l);
            switch (p[1]) {
              case "disallowed":
                t = !0, s += String.fromCodePoint(l);
                break;
              case "ignored":
                break;
              case "mapped":
                s += String.fromCodePoint.apply(String, p[2]);
                break;
              case "deviation":
                s += n === o.TRANSITIONAL ? String.fromCodePoint.apply(String, p[2]) : String.fromCodePoint(l);
                break;
              case "valid":
                s += String.fromCodePoint(l);
                break;
              case "disallowed_STD3_mapped":
                a ? (t = !0, s += String.fromCodePoint(l)) : s += String.fromCodePoint.apply(String, p[2]);
                break;
              case "disallowed_STD3_valid":
                a && (t = !0), s += String.fromCodePoint(l);
            }
          }
          return {
            string: s,
            error: t
          };
        }(e, a, n);
        t.string = r(t.string);
        for (var s = t.string.split("."), m = 0; m < s.length; ++m) try {
          var l = p(s[m]);
          s[m] = l.label, t.error = t.error || l.error;
        } catch (e) {
          t.error = !0;
        }
        return {
          string: s.join("."),
          error: t.error
        };
      }
      e.exports.toASCII = function (e, a, n, s) {
        var o = c(e, a, n),
          r = o.string.split(".");
        if (r = r.map((function (e) {
          try {
            return t.toASCII(e);
          } catch (a) {
            return o.error = !0, e;
          }
        })), s) {
          var i = r.slice(0, r.length - 1).join(".").length;
          (i.length > 253 || 0 === i.length) && (o.error = !0);
          for (var m = 0; m < r.length; ++m) if (r.length > 63 || 0 === r.length) {
            o.error = !0;
            break;
          }
        }
        return o.error ? null : r.join(".");
      }, e.exports.PROCESSING_OPTIONS = o;
    },
    2589(e) {
      "use strict";

      var a = {};
      function n(e) {
        return e < 0 ? -1 : 1;
      }
      function t(e, a) {
        a.unsigned || --e;
        const t = a.unsigned ? 0 : -Math.pow(2, e),
          s = Math.pow(2, e) - 1,
          o = a.moduloBitLength ? Math.pow(2, a.moduloBitLength) : Math.pow(2, e),
          r = a.moduloBitLength ? Math.pow(2, a.moduloBitLength - 1) : Math.pow(2, e - 1);
        return function (e, i) {
          i || (i = {});
          let m = +e;
          if (i.enforceRange) {
            if (!Number.isFinite(m)) throw new TypeError("Argument is not a finite number");
            if (m = n(m) * Math.floor(Math.abs(m)), m < t || m > s) throw new TypeError("Argument is not in byte range");
            return m;
          }
          if (!isNaN(m) && i.clamp) return m = function (e) {
            return e % 1 != .5 || 1 & e ? Math.round(e) : Math.floor(e);
          }(m), m < t && (m = t), m > s && (m = s), m;
          if (!Number.isFinite(m) || 0 === m) return 0;
          if (m = n(m) * Math.floor(Math.abs(m)), m %= o, !a.unsigned && m >= r) return m - o;
          if (a.unsigned) if (m < 0) m += o;else if (-0 === m) return 0;
          return m;
        };
      }
      e.exports = a, a.void = function () {}, a.boolean = function (e) {
        return !!e;
      }, a.byte = t(8, {
        unsigned: !1
      }), a.octet = t(8, {
        unsigned: !0
      }), a.short = t(16, {
        unsigned: !1
      }), a["unsigned short"] = t(16, {
        unsigned: !0
      }), a.long = t(32, {
        unsigned: !1
      }), a["unsigned long"] = t(32, {
        unsigned: !0
      }), a["long long"] = t(32, {
        unsigned: !1,
        moduloBitLength: 64
      }), a["unsigned long long"] = t(32, {
        unsigned: !0,
        moduloBitLength: 64
      }), a.double = function (e) {
        const a = +e;
        if (!Number.isFinite(a)) throw new TypeError("Argument is not a finite floating-point value");
        return a;
      }, a["unrestricted double"] = function (e) {
        const a = +e;
        if (isNaN(a)) throw new TypeError("Argument is NaN");
        return a;
      }, a.float = a.double, a["unrestricted float"] = a["unrestricted double"], a.DOMString = function (e, a) {
        return a || (a = {}), a.treatNullAsEmptyString && null === e ? "" : String(e);
      }, a.ByteString = function (e, a) {
        const n = String(e);
        let t;
        for (let e = 0; void 0 !== (t = n.codePointAt(e)); ++e) if (t > 255) throw new TypeError("Argument is not a valid bytestring");
        return n;
      }, a.USVString = function (e) {
        const a = String(e),
          n = a.length,
          t = [];
        for (let e = 0; e < n; ++e) {
          const s = a.charCodeAt(e);
          if (s < 55296 || s > 57343) t.push(String.fromCodePoint(s));else if (56320 <= s && s <= 57343) t.push(String.fromCodePoint(65533));else if (e === n - 1) t.push(String.fromCodePoint(65533));else {
            const n = a.charCodeAt(e + 1);
            if (56320 <= n && n <= 57343) {
              const a = 1023 & s,
                o = 1023 & n;
              t.push(String.fromCodePoint(65536 + 1024 * a + o)), ++e;
            } else t.push(String.fromCodePoint(65533));
          }
        }
        return t.join("");
      }, a.Date = function (e, a) {
        if (!(e instanceof Date)) throw new TypeError("Argument is not a Date object");
        if (!isNaN(e)) return e;
      }, a.RegExp = function (e, a) {
        return e instanceof RegExp || (e = new RegExp(e)), e;
      };
    },
    3248(e, a, n) {
      "use strict";

      const t = n(1737);
      a.implementation = class {
        constructor(e) {
          const a = e[0],
            n = e[1];
          let s = null;
          if (void 0 !== n && (s = t.basicURLParse(n), "failure" === s)) throw new TypeError("Invalid base URL");
          const o = t.basicURLParse(a, {
            baseURL: s
          });
          if ("failure" === o) throw new TypeError("Invalid URL");
          this._url = o;
        }
        get href() {
          return t.serializeURL(this._url);
        }
        set href(e) {
          const a = t.basicURLParse(e);
          if ("failure" === a) throw new TypeError("Invalid URL");
          this._url = a;
        }
        get origin() {
          return t.serializeURLOrigin(this._url);
        }
        get protocol() {
          return this._url.scheme + ":";
        }
        set protocol(e) {
          t.basicURLParse(e + ":", {
            url: this._url,
            stateOverride: "scheme start"
          });
        }
        get username() {
          return this._url.username;
        }
        set username(e) {
          t.cannotHaveAUsernamePasswordPort(this._url) || t.setTheUsername(this._url, e);
        }
        get password() {
          return this._url.password;
        }
        set password(e) {
          t.cannotHaveAUsernamePasswordPort(this._url) || t.setThePassword(this._url, e);
        }
        get host() {
          const e = this._url;
          return null === e.host ? "" : null === e.port ? t.serializeHost(e.host) : t.serializeHost(e.host) + ":" + t.serializeInteger(e.port);
        }
        set host(e) {
          this._url.cannotBeABaseURL || t.basicURLParse(e, {
            url: this._url,
            stateOverride: "host"
          });
        }
        get hostname() {
          return null === this._url.host ? "" : t.serializeHost(this._url.host);
        }
        set hostname(e) {
          this._url.cannotBeABaseURL || t.basicURLParse(e, {
            url: this._url,
            stateOverride: "hostname"
          });
        }
        get port() {
          return null === this._url.port ? "" : t.serializeInteger(this._url.port);
        }
        set port(e) {
          t.cannotHaveAUsernamePasswordPort(this._url) || ("" === e ? this._url.port = null : t.basicURLParse(e, {
            url: this._url,
            stateOverride: "port"
          }));
        }
        get pathname() {
          return this._url.cannotBeABaseURL ? this._url.path[0] : 0 === this._url.path.length ? "" : "/" + this._url.path.join("/");
        }
        set pathname(e) {
          this._url.cannotBeABaseURL || (this._url.path = [], t.basicURLParse(e, {
            url: this._url,
            stateOverride: "path start"
          }));
        }
        get search() {
          return null === this._url.query || "" === this._url.query ? "" : "?" + this._url.query;
        }
        set search(e) {
          const a = this._url;
          if ("" === e) return void (a.query = null);
          const n = "?" === e[0] ? e.substring(1) : e;
          a.query = "", t.basicURLParse(n, {
            url: a,
            stateOverride: "query"
          });
        }
        get hash() {
          return null === this._url.fragment || "" === this._url.fragment ? "" : "#" + this._url.fragment;
        }
        set hash(e) {
          if ("" === e) return void (this._url.fragment = null);
          const a = "#" === e[0] ? e.substring(1) : e;
          this._url.fragment = "", t.basicURLParse(a, {
            url: this._url,
            stateOverride: "fragment"
          });
        }
        toJSON() {
          return this.href;
        }
      };
    },
    6969(e, a, n) {
      "use strict";

      const t = n(2589),
        s = n(4945),
        o = n(3248),
        r = s.implSymbol;
      function i(a) {
        if (!this || this[r] || !(this instanceof i)) throw new TypeError("Failed to construct 'URL': Please use the 'new' operator, this DOM object constructor cannot be called as a function.");
        if (arguments.length < 1) throw new TypeError("Failed to construct 'URL': 1 argument required, but only " + arguments.length + " present.");
        const n = [];
        for (let e = 0; e < arguments.length && e < 2; ++e) n[e] = arguments[e];
        n[0] = t.USVString(n[0]), void 0 !== n[1] && (n[1] = t.USVString(n[1])), e.exports.setup(this, n);
      }
      i.prototype.toJSON = function () {
        if (!this || !e.exports.is(this)) throw new TypeError("Illegal invocation");
        const a = [];
        for (let e = 0; e < arguments.length && e < 0; ++e) a[e] = arguments[e];
        return this[r].toJSON.apply(this[r], a);
      }, Object.defineProperty(i.prototype, "href", {
        get() {
          return this[r].href;
        },
        set(e) {
          e = t.USVString(e), this[r].href = e;
        },
        enumerable: !0,
        configurable: !0
      }), i.prototype.toString = function () {
        if (!this || !e.exports.is(this)) throw new TypeError("Illegal invocation");
        return this.href;
      }, Object.defineProperty(i.prototype, "origin", {
        get() {
          return this[r].origin;
        },
        enumerable: !0,
        configurable: !0
      }), Object.defineProperty(i.prototype, "protocol", {
        get() {
          return this[r].protocol;
        },
        set(e) {
          e = t.USVString(e), this[r].protocol = e;
        },
        enumerable: !0,
        configurable: !0
      }), Object.defineProperty(i.prototype, "username", {
        get() {
          return this[r].username;
        },
        set(e) {
          e = t.USVString(e), this[r].username = e;
        },
        enumerable: !0,
        configurable: !0
      }), Object.defineProperty(i.prototype, "password", {
        get() {
          return this[r].password;
        },
        set(e) {
          e = t.USVString(e), this[r].password = e;
        },
        enumerable: !0,
        configurable: !0
      }), Object.defineProperty(i.prototype, "host", {
        get() {
          return this[r].host;
        },
        set(e) {
          e = t.USVString(e), this[r].host = e;
        },
        enumerable: !0,
        configurable: !0
      }), Object.defineProperty(i.prototype, "hostname", {
        get() {
          return this[r].hostname;
        },
        set(e) {
          e = t.USVString(e), this[r].hostname = e;
        },
        enumerable: !0,
        configurable: !0
      }), Object.defineProperty(i.prototype, "port", {
        get() {
          return this[r].port;
        },
        set(e) {
          e = t.USVString(e), this[r].port = e;
        },
        enumerable: !0,
        configurable: !0
      }), Object.defineProperty(i.prototype, "pathname", {
        get() {
          return this[r].pathname;
        },
        set(e) {
          e = t.USVString(e), this[r].pathname = e;
        },
        enumerable: !0,
        configurable: !0
      }), Object.defineProperty(i.prototype, "search", {
        get() {
          return this[r].search;
        },
        set(e) {
          e = t.USVString(e), this[r].search = e;
        },
        enumerable: !0,
        configurable: !0
      }), Object.defineProperty(i.prototype, "hash", {
        get() {
          return this[r].hash;
        },
        set(e) {
          e = t.USVString(e), this[r].hash = e;
        },
        enumerable: !0,
        configurable: !0
      }), e.exports = {
        is: e => !!e && e[r] instanceof o.implementation,
        create(e, a) {
          let n = Object.create(i.prototype);
          return this.setup(n, e, a), n;
        },
        setup(e, a, n) {
          n || (n = {}), n.wrapper = e, e[r] = new o.implementation(a, n), e[r][s.wrapperSymbol] = e;
        },
        interface: i,
        expose: {
          Window: {
            URL: i
          },
          Worker: {
            URL: i
          }
        }
      };
    },
    7230(e, a, n) {
      "use strict";

      a.URL = n(6969).interface, n(1737).serializeURL, n(1737).serializeURLOrigin, n(1737).basicURLParse, n(1737).setTheUsername, n(1737).setThePassword, n(1737).serializeHost, n(1737).serializeInteger, n(1737).parseURL;
    }