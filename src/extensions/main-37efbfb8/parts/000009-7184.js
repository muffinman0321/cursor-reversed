7184(e, a, n) {
      var t = n(779),
        s = n(7079),
        o = n(1498),
        r = Function.bind,
        i = r.bind(r);
      function m(e, a, n) {
        var t = i(o, null).apply(null, n ? [a, n] : [a]);
        e.api = {
          remove: t
        }, e.remove = t, ["before", "error", "after", "wrap"].forEach((function (t) {
          var o = n ? [a, t, n] : [a, t];
          e[t] = e.api[t] = i(s, null).apply(null, o);
        }));
      }
      function d() {
        var e = {
            registry: {}
          },
          a = t.bind(null, e);
        return m(a, e), a;
      }
      var l = !1;
      function p() {
        return l || (console.warn('[before-after-hook]: "Hook()" repurposing warning, use "Hook.Collection()". Read more: https://git.io/upgrade-before-after-hook-to-1.4'), l = !0), d();
      }
      p.Singular = function () {
        var e = {
            registry: {}
          },
          a = t.bind(null, e, "h");
        return m(a, e, "h"), a;
      }.bind(), p.Collection = d.bind(), e.exports = p, e.exports.Hook = p, e.exports.Singular = p.Singular, e.exports.Collection = p.Collection;
    },
    7079(e) {
      e.exports = function (e, a, n, t) {
        var s = t;
        e.registry[n] || (e.registry[n] = []);
        "before" === a && (t = function (e, a) {
          return Promise.resolve().then(s.bind(null, a)).then(e.bind(null, a));
        });
        "after" === a && (t = function (e, a) {
          var n;
          return Promise.resolve().then(e.bind(null, a)).then((function (e) {
            return s(n = e, a);
          })).then((function () {
            return n;
          }));
        });
        "error" === a && (t = function (e, a) {
          return Promise.resolve().then(e.bind(null, a)).catch((function (e) {
            return s(e, a);
          }));
        });
        e.registry[n].push({
          hook: t,
          orig: s
        });
      };
    },
    779(e) {
      e.exports = function e(a, n, t, s) {
        if ("function" != typeof t) throw new Error("method for before hook must be a function");
        s || (s = {});
        if (Array.isArray(n)) return n.reverse().reduce((function (n, t) {
          return e.bind(null, a, t, n, s);
        }), t)();
        return Promise.resolve().then((function () {
          return a.registry[n] ? a.registry[n].reduce((function (e, a) {
            return a.hook.bind(null, e, s);
          }), t)() : t(s);
        }));
      };
    },
    1498(e) {
      e.exports = function (e, a, n) {
        if (!e.registry[a]) return;
        var t = e.registry[a].map((function (e) {
          return e.orig;
        })).indexOf(n);
        if (-1 === t) return;
        e.registry[a].splice(t, 1);
      };
    },
    6613(e) {
      function a(e) {
        return Array.isArray(e) ? e : [e];
      }
      const n = /^\s+$/,
        t = /(?:[^\\]|^)\\$/,
        s = /^\\!/,
        o = /^\\#/,
        r = /\r?\n/g,
        i = /^\.{0,2}\/|^\.{1,2}$/,
        m = /\/$/,
        d = "/";
      let l = "node-ignore";
      "undefined" != typeof Symbol && (l = Symbol.for("node-ignore"));
      const p = l,
        c = (e, a, n) => (Object.defineProperty(e, a, {
          value: n
        }), n),
        u = /([0-z])-([0-z])/g,
        T = () => !1,
        _ = [[/^\uFEFF/, () => ""], [/((?:\\\\)*?)(\\?\s+)$/, (e, a, n) => a + (0 === n.indexOf("\\") ? " " : "")], [/(\\+?)\s/g, (e, a) => {
          const {
            length: n
          } = a;
          return a.slice(0, n - n % 2) + " ";
        }], [/[\\$.|*+(){^]/g, e => `\\${e}`], [/(?!\\)\?/g, () => "[^/]"], [/^\//, () => "^"], [/\//g, () => "\\/"], [/^\^*\\\*\\\*\\\//, () => "^(?:.*\\/)?"], [/^(?=[^^])/, function () {
          return /\/(?!$)/.test(this) ? "^" : "(?:^|\\/)";
        }], [/\\\/\\\*\\\*(?=\\\/|$)/g, (e, a, n) => a + 6 < n.length ? "(?:\\/[^\\/]+)*" : "\\/.+"], [/(^|[^\\]+)(\\\*)+(?=.+)/g, (e, a, n) => a + n.replace(/\\\*/g, "[^\\/]*")], [/\\\\\\(?=[$.|*+(){^])/g, () => "\\"], [/\\\\/g, () => "\\"], [/(\\)?\[([^\]/]*?)(\\*)($|\])/g, (e, a, n, t, s) => "\\" === a ? `\\[${n}${(e => {
          const {
            length: a
          } = e;
          return e.slice(0, a - a % 2);
        })(t)}${s}` : "]" === s && t.length % 2 == 0 ? `[${(e => e.replace(u, (e, a, n) => a.charCodeAt(0) <= n.charCodeAt(0) ? e : ""))(n)}${t}]` : "[]"], [/(?:[^*])$/, e => /\/$/.test(e) ? `${e}$` : `${e}(?=$|\\/$)`]],
        g = /(^|\\\/)?\\\*$/,
        k = "regex",
        h = "checkRegex",
        f = {
          [k]: (e, a) => `${a ? `${a}[^/]+` : "[^/]*"}(?=$|\\/$)`,
          [h]: (e, a) => `${a ? `${a}[^/]*` : "[^/]*"}(?=$|\\/$)`
        },
        v = e => "string" == typeof e;
      class E {
        constructor(e, a, n, t, s, o) {
          this.pattern = e, this.mark = a, this.negative = s, c(this, "body", n), c(this, "ignoreCase", t), c(this, "regexPrefix", o);
        }
        get regex() {
          const e = "_" + k;
          return this[e] ? this[e] : this._make(k, e);
        }
        get checkRegex() {
          const e = "_" + h;
          return this[e] ? this[e] : this._make(h, e);
        }
        _make(e, a) {
          const n = this.regexPrefix.replace(g, f[e]),
            t = this.ignoreCase ? new RegExp(n, "i") : new RegExp(n);
          return c(this, a, t);
        }
      }
      const y = ({
        pattern: e,
        mark: a
      }, n) => {
        let t = !1,
          r = e;
        0 === r.indexOf("!") && (t = !0, r = r.substr(1)), r = r.replace(s, "!").replace(o, "#");
        const i = (e => _.reduce((a, [n, t]) => a.replace(n, t.bind(e)), e))(r);
        return new E(e, a, r, n, t, i);
      };
      class S {
        constructor(e) {
          this._ignoreCase = e, this._rules = [];
        }
        _add(e) {
          if (e && e[p]) return this._rules = this._rules.concat(e._rules._rules), void (this._added = !0);
          if (v(e) && (e = {
            pattern: e
          }), (e => e && v(e) && !n.test(e) && !t.test(e) && 0 !== e.indexOf("#"))(e.pattern)) {
            const a = y(e, this._ignoreCase);
            this._added = !0, this._rules.push(a);
          }
        }
        add(e) {
          return this._added = !1, a(v(e) ? (e => e.split(r).filter(Boolean))(e) : e).forEach(this._add, this), this._added;
        }
        test(e, a, n) {
          let t,
            s = !1,
            o = !1;
          this._rules.forEach(r => {
            const {
              negative: i
            } = r;
            if (o === i && s !== o || i && !s && !o && !a) return;
            r[n].test(e) && (s = !i, o = i, t = i ? undefined : r);
          });
          const r = {
            ignored: s,
            unignored: o
          };
          return t && (r.rule = t), r;
        }
      }
      const R = (e, a) => {
          throw new a(e);
        },
        N = (e, a, n) => {
          if (!v(e)) return n(`path must be a string, but got \`${a}\``, TypeError);
          if (!e) return n("path must not be empty", TypeError);
          if (N.isNotRelative(e)) {
            return n(`path should be a ${"`path.relative()`d"} string, but got "${a}"`, RangeError);
          }
          return !0;
        },
        C = e => i.test(e);
      N.isNotRelative = C, N.convert = e => e;
      class I {
        constructor({
          ignorecase: e = !0,
          ignoreCase: a = e,
          allowRelativePaths: n = !1
        } = {}) {
          c(this, p, !0), this._rules = new S(a), this._strictPathCheck = !n, this._initCache();
        }
        _initCache() {
          this._ignoreCache = Object.create(null), this._testCache = Object.create(null);
        }
        add(e) {
          return this._rules.add(e) && this._initCache(), this;
        }
        addPattern(e) {
          return this.add(e);
        }
        _test(e, a, n, t) {
          const s = e && N.convert(e);
          return N(s, e, this._strictPathCheck ? R : T), this._t(s, a, n, t);
        }
        checkIgnore(e) {
          if (!m.test(e)) return this.test(e);
          const a = e.split(d).filter(Boolean);
          if (a.pop(), a.length) {
            const e = this._t(a.join(d) + d, this._testCache, !0, a);
            if (e.ignored) return e;
          }
          return this._rules.test(e, !1, h);
        }
        _t(e, a, n, t) {
          if (e in a) return a[e];
          if (t || (t = e.split(d).filter(Boolean)), t.pop(), !t.length) return a[e] = this._rules.test(e, n, k);
          const s = this._t(t.join(d) + d, a, n, t);
          return a[e] = s.ignored ? s : this._rules.test(e, n, k);
        }
        ignores(e) {
          return this._test(e, this._ignoreCache, !1).ignored;
        }
        createFilter() {
          return e => !this.ignores(e);
        }
        filter(e) {
          return a(e).filter(this.createFilter());
        }
        test(e) {
          return this._test(e, this._testCache, !0);
        }
      }
      const b = e => new I(e),
        w = () => {
          N.convert = e => /^\\\\\?\\/.test(e) || /["<>|\u0000-\u001F]+/u.test(e) ? e : e.replace(/\\/g, "/");
          const e = /^[a-z]:\//i;
          N.isNotRelative = a => e.test(a) || C(a);
        };
      "undefined" != typeof process && "win32" === process.platform && w(), e.exports = b, b.default = b, e.exports.isPathValid = e => N(e && N.convert(e), e, T), c(e.exports, Symbol.for("setupWindows"), w);
    },
    5367(e, a, n) {
      var t = n(7615);
      function s(e) {
        var a = function () {
          return a.called ? a.value : (a.called = !0, a.value = e.apply(this, arguments));
        };
        return a.called = !1, a;
      }
      function o(e) {
        var a = function () {
            if (a.called) throw new Error(a.onceError);
            return a.called = !0, a.value = e.apply(this, arguments);
          },
          n = e.name || "Function wrapped with `once`";
        return a.onceError = n + " shouldn't be called more than once", a.called = !1, a;
      }
      e.exports = t(s), e.exports.strict = t(o), s.proto = s((function () {
        Object.defineProperty(Function.prototype, "once", {
          value: function () {
            return s(this);
          },
          configurable: !0
        }), Object.defineProperty(Function.prototype, "onceStrict", {
          value: function () {
            return o(this);
          },
          configurable: !0
        });
      }));
    },
    8840(e, a, n) {
      "use strict";

      e.exports = n(5794);
    },
    5177(e, a, n) {
      "use strict";

      const t = n(6928),
        s = "\\\\/",
        o = `[^${s}]`,
        r = "\\.",
        i = "\\/",
        m = "[^/]",
        d = `(?:${i}|$)`,
        l = `(?:^|${i})`,
        p = `${r}{1,2}${d}`,
        c = {
          DOT_LITERAL: r,
          PLUS_LITERAL: "\\+",
          QMARK_LITERAL: "\\?",
          SLASH_LITERAL: i,
          ONE_CHAR: "(?=.)",
          QMARK: m,
          END_ANCHOR: d,
          DOTS_SLASH: p,
          NO_DOT: `(?!${r})`,
          NO_DOTS: `(?!${l}${p})`,
          NO_DOT_SLASH: `(?!${r}{0,1}${d})`,
          NO_DOTS_SLASH: `(?!${p})`,
          QMARK_NO_DOT: `[^.${i}]`,
          STAR: `${m}*?`,
          START_ANCHOR: l
        },
        u = {
          ...c,
          SLASH_LITERAL: `[${s}]`,
          QMARK: o,
          STAR: `${o}*?`,
          DOTS_SLASH: `${r}{1,2}(?:[${s}]|$)`,
          NO_DOT: `(?!${r})`,
          NO_DOTS: `(?!(?:^|[${s}])${r}{1,2}(?:[${s}]|$))`,
          NO_DOT_SLASH: `(?!${r}{0,1}(?:[${s}]|$))`,
          NO_DOTS_SLASH: `(?!${r}{1,2}(?:[${s}]|$))`,
          QMARK_NO_DOT: `[^.${s}]`,
          START_ANCHOR: `(?:^|[${s}])`,
          END_ANCHOR: `(?:[${s}]|$)`
        };
      e.exports = {
        DEFAULT_MAX_EXTGLOB_RECURSION: 0,
        MAX_LENGTH: 65536,
        POSIX_REGEX_SOURCE: {
          __proto__: null,
          alnum: "a-zA-Z0-9",
          alpha: "a-zA-Z",
          ascii: "\\x00-\\x7F",
          blank: " \\t",
          cntrl: "\\x00-\\x1F\\x7F",
          digit: "0-9",
          graph: "\\x21-\\x7E",
          lower: "a-z",
          print: "\\x20-\\x7E ",
          punct: "\\-!\"#$%&'()\\*+,./:;<=>?@[\\]^_`{|}~",
          space: " \\t\\r\\n\\v\\f",
          upper: "A-Z",
          word: "A-Za-z0-9_",
          xdigit: "A-Fa-f0-9"
        },
        REGEX_BACKSLASH: /\\(?![*+?^${}(|)[\]])/g,
        REGEX_NON_SPECIAL_CHARS: /^[^@![\].,$*+?^{}()|\\/]+/,
        REGEX_SPECIAL_CHARS: /[-*+?.^${}(|)[\]]/,
        REGEX_SPECIAL_CHARS_BACKREF: /(\\?)((\W)(\3*))/g,
        REGEX_SPECIAL_CHARS_GLOBAL: /([-*+?.^${}(|)[\]])/g,
        REGEX_REMOVE_BACKSLASH: /(?:\[.*?[^\\]\]|\\(?=.))/g,
        REPLACEMENTS: {
          __proto__: null,
          "***": "*",
          "**/**": "**",
          "**/**/**": "**"
        },
        CHAR_0: 48,
        CHAR_9: 57,
        CHAR_UPPERCASE_A: 65,
        CHAR_LOWERCASE_A: 97,
        CHAR_UPPERCASE_Z: 90,
        CHAR_LOWERCASE_Z: 122,
        CHAR_LEFT_PARENTHESES: 40,
        CHAR_RIGHT_PARENTHESES: 41,
        CHAR_ASTERISK: 42,
        CHAR_AMPERSAND: 38,
        CHAR_AT: 64,
        CHAR_BACKWARD_SLASH: 92,
        CHAR_CARRIAGE_RETURN: 13,
        CHAR_CIRCUMFLEX_ACCENT: 94,
        CHAR_COLON: 58,
        CHAR_COMMA: 44,
        CHAR_DOT: 46,
        CHAR_DOUBLE_QUOTE: 34,
        CHAR_EQUAL: 61,
        CHAR_EXCLAMATION_MARK: 33,
        CHAR_FORM_FEED: 12,
        CHAR_FORWARD_SLASH: 47,
        CHAR_GRAVE_ACCENT: 96,
        CHAR_HASH: 35,
        CHAR_HYPHEN_MINUS: 45,
        CHAR_LEFT_ANGLE_BRACKET: 60,
        CHAR_LEFT_CURLY_BRACE: 123,
        CHAR_LEFT_SQUARE_BRACKET: 91,
        CHAR_LINE_FEED: 10,
        CHAR_NO_BREAK_SPACE: 160,
        CHAR_PERCENT: 37,
        CHAR_PLUS: 43,
        CHAR_QUESTION_MARK: 63,
        CHAR_RIGHT_ANGLE_BRACKET: 62,
        CHAR_RIGHT_CURLY_BRACE: 125,
        CHAR_RIGHT_SQUARE_BRACKET: 93,
        CHAR_SEMICOLON: 59,
        CHAR_SINGLE_QUOTE: 39,
        CHAR_SPACE: 32,
        CHAR_TAB: 9,
        CHAR_UNDERSCORE: 95,
        CHAR_VERTICAL_LINE: 124,
        CHAR_ZERO_WIDTH_NOBREAK_SPACE: 65279,
        SEP: t.sep,
        extglobChars: e => ({
          "!": {
            type: "negate",
            open: "(?:(?!(?:",
            close: `))${e.STAR})`
          },
          "?": {
            type: "qmark",
            open: "(?:",
            close: ")?"
          },
          "+": {
            type: "plus",
            open: "(?:",
            close: ")+"
          },
          "*": {
            type: "star",
            open: "(?:",
            close: ")*"
          },
          "@": {
            type: "at",
            open: "(?:",
            close: ")"
          }
        }),
        globChars: e => !0 === e ? u : c
      };
    }