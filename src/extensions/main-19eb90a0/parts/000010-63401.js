63401(e, t) {
      "use strict";

      function r(e, t) {
        return {
          validate: e,
          compare: t
        };
      }
      t.formatNames = t.fastFormats = t.fullFormats = void 0, t.fullFormats = {
        date: r(o, i),
        time: r(c(!0), l),
        "date-time": r(p(!0), m),
        "iso-time": r(c(), u),
        "iso-date-time": r(p(), h),
        duration: /^P(?!$)((\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?|(\d+W)?)$/,
        uri: function (e) {
          return f.test(e) && g.test(e);
        },
        "uri-reference": /^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,
        "uri-template": /^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i,
        url: /^(?:https?|ftp):\/\/(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)(?:\.(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu,
        email: /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
        hostname: /^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i,
        ipv4: /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,
        ipv6: /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i,
        regex: function (e) {
          if (v.test(e)) return !1;
          try {
            return new RegExp(e), !0;
          } catch (e) {
            return !1;
          }
        },
        uuid: /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i,
        "json-pointer": /^(?:\/(?:[^~/]|~0|~1)*)*$/,
        "json-pointer-uri-fragment": /^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i,
        "relative-json-pointer": /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/,
        byte: function (e) {
          return y.lastIndex = 0, y.test(e);
        },
        int32: {
          type: "number",
          validate: function (e) {
            return Number.isInteger(e) && e <= 2147483647 && e >= -2147483648;
          }
        },
        int64: {
          type: "number",
          validate: function (e) {
            return Number.isInteger(e);
          }
        },
        float: {
          type: "number",
          validate: w
        },
        double: {
          type: "number",
          validate: w
        },
        password: !0,
        binary: !0
      }, t.fastFormats = {
        ...t.fullFormats,
        date: r(/^\d\d\d\d-[0-1]\d-[0-3]\d$/, i),
        time: r(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, l),
        "date-time": r(/^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, m),
        "iso-time": r(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, u),
        "iso-date-time": r(/^\d\d\d\d-[0-1]\d-[0-3]\d[t\s](?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, h),
        uri: /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/)?[^\s]*$/i,
        "uri-reference": /^(?:(?:[a-z][a-z0-9+\-.]*:)?\/?\/)?(?:[^\\\s#][^\s#]*)?(?:#[^\\\s]*)?$/i,
        email: /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i
      }, t.formatNames = Object.keys(t.fullFormats);
      const n = /^(\d\d\d\d)-(\d\d)-(\d\d)$/,
        s = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
      function o(e) {
        const t = n.exec(e);
        if (!t) return !1;
        const r = +t[1],
          o = +t[2],
          i = +t[3];
        return o >= 1 && o <= 12 && i >= 1 && i <= (2 === o && function (e) {
          return e % 4 == 0 && (e % 100 != 0 || e % 400 == 0);
        }(r) ? 29 : s[o]);
      }
      function i(e, t) {
        if (e && t) return e > t ? 1 : e < t ? -1 : 0;
      }
      const a = /^(\d\d):(\d\d):(\d\d(?:\.\d+)?)(z|([+-])(\d\d)(?::?(\d\d))?)?$/i;
      function c(e) {
        return function (t) {
          const r = a.exec(t);
          if (!r) return !1;
          const n = +r[1],
            s = +r[2],
            o = +r[3],
            i = r[4],
            c = "-" === r[5] ? -1 : 1,
            l = +(r[6] || 0),
            u = +(r[7] || 0);
          if (l > 23 || u > 59 || e && !i) return !1;
          if (n <= 23 && s <= 59 && o < 60) return !0;
          const d = s - u * c,
            p = n - l * c - (d < 0 ? 1 : 0);
          return (23 === p || -1 === p) && (59 === d || -1 === d) && o < 61;
        };
      }
      function l(e, t) {
        if (!e || !t) return;
        const r = new Date("2020-01-01T" + e).valueOf(),
          n = new Date("2020-01-01T" + t).valueOf();
        return r && n ? r - n : void 0;
      }
      function u(e, t) {
        if (!e || !t) return;
        const r = a.exec(e),
          n = a.exec(t);
        return r && n ? (e = r[1] + r[2] + r[3]) > (t = n[1] + n[2] + n[3]) ? 1 : e < t ? -1 : 0 : void 0;
      }
      const d = /t|\s/i;
      function p(e) {
        const t = c(e);
        return function (e) {
          const r = e.split(d);
          return 2 === r.length && o(r[0]) && t(r[1]);
        };
      }
      function m(e, t) {
        if (!e || !t) return;
        const r = new Date(e).valueOf(),
          n = new Date(t).valueOf();
        return r && n ? r - n : void 0;
      }
      function h(e, t) {
        if (!e || !t) return;
        const [r, n] = e.split(d),
          [s, o] = t.split(d),
          a = i(r, s);
        return void 0 !== a ? a || l(n, o) : void 0;
      }
      const f = /\/|:/,
        g = /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
      const y = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/gm;
      function w() {
        return !0;
      }
      const v = /[^\\]\\Z/;
    },
    90545(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      });
      const n = r(63401),
        s = r(79130),
        o = r(95183),
        i = new o.Name("fullFormats"),
        a = new o.Name("fastFormats"),
        c = (e, t = {
          keywords: !0
        }) => {
          if (Array.isArray(t)) return l(e, t, n.fullFormats, i), e;
          const [r, o] = "fast" === t.mode ? [n.fastFormats, a] : [n.fullFormats, i];
          return l(e, t.formats || n.formatNames, r, o), t.keywords && (0, s.default)(e), e;
        };
      function l(e, t, r, n) {
        var s, i;
        null !== (s = (i = e.opts.code).formats) && void 0 !== s || (i.formats = o._`require("ajv-formats/dist/formats").${n}`);
        for (const n of t) e.addFormat(n, r[n]);
      }
      c.get = (e, t = "full") => {
        const r = ("fast" === t ? n.fastFormats : n.fullFormats)[e];
        if (!r) throw new Error(`Unknown format "${e}"`);
        return r;
      }, e.exports = t = c, Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.default = c;
    },
    79130(e, t, r) {
      "use strict";

      t.A = void 0;
      const n = r(97712),
        s = r(95183),
        o = s.operators,
        i = {
          formatMaximum: {
            okStr: "<=",
            ok: o.LTE,
            fail: o.GT
          },
          formatMinimum: {
            okStr: ">=",
            ok: o.GTE,
            fail: o.LT
          },
          formatExclusiveMaximum: {
            okStr: "<",
            ok: o.LT,
            fail: o.GTE
          },
          formatExclusiveMinimum: {
            okStr: ">",
            ok: o.GT,
            fail: o.LTE
          }
        },
        a = {
          message: ({
            keyword: e,
            schemaCode: t
          }) => s.str`should be ${i[e].okStr} ${t}`,
          params: ({
            keyword: e,
            schemaCode: t
          }) => s._`{comparison: ${i[e].okStr}, limit: ${t}}`
        };
      t.A = {
        keyword: Object.keys(i),
        type: "string",
        schemaType: "string",
        $data: !0,
        error: a,
        code(e) {
          const {
              gen: t,
              data: r,
              schemaCode: o,
              keyword: a,
              it: c
            } = e,
            {
              opts: l,
              self: u
            } = c;
          if (!l.validateFormats) return;
          const d = new n.KeywordCxt(c, u.RULES.all.format.definition, "format");
          function p(e) {
            return s._`${e}.compare(${r}, ${o}) ${i[a].fail} 0`;
          }
          d.$data ? function () {
            const r = t.scopeValue("formats", {
                ref: u.formats,
                code: l.code.formats
              }),
              n = t.const("fmt", s._`${r}[${d.schemaCode}]`);
            e.fail$data((0, s.or)(s._`typeof ${n} != "object"`, s._`${n} instanceof RegExp`, s._`typeof ${n}.compare != "function"`, p(n)));
          }() : function () {
            const r = d.schema,
              n = u.formats[r];
            if (!n || !0 === n) return;
            if ("object" != typeof n || n instanceof RegExp || "function" != typeof n.compare) throw new Error(`"${a}": format "${r}" does not define "compare" function`);
            const o = t.scopeValue("formats", {
              key: r,
              ref: n,
              code: l.code.formats ? s._`${l.code.formats}${(0, s.getProperty)(r)}` : void 0
            });
            e.fail$data(p(o));
          }();
        },
        dependencies: ["format"]
      };
      t.default = e => (e.addKeyword(t.A), e);
    },
    97712(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.MissingRefError = t.ValidationError = t.CodeGen = t.Name = t.nil = t.stringify = t.str = t._ = t.KeywordCxt = t.Ajv = void 0;
      const n = r(44968),
        s = r(90414),
        o = r(93819),
        i = r(88345),
        a = ["/properties"],
        c = "http://json-schema.org/draft-07/schema";
      class l extends n.default {
        _addVocabularies() {
          super._addVocabularies(), s.default.forEach(e => this.addVocabulary(e)), this.opts.discriminator && this.addKeyword(o.default);
        }
        _addDefaultMetaSchema() {
          if (super._addDefaultMetaSchema(), !this.opts.meta) return;
          const e = this.opts.$data ? this.$dataMetaSchema(i, a) : i;
          this.addMetaSchema(e, c, !1), this.refs["http://json-schema.org/schema"] = c;
        }
        defaultMeta() {
          return this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(c) ? c : void 0);
        }
      }
      t.Ajv = l, e.exports = t = l, e.exports.Ajv = l, Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.default = l;
      var u = r(21188);
      Object.defineProperty(t, "KeywordCxt", {
        enumerable: !0,
        get: function () {
          return u.KeywordCxt;
        }
      });
      var d = r(95183);
      Object.defineProperty(t, "_", {
        enumerable: !0,
        get: function () {
          return d._;
        }
      }), Object.defineProperty(t, "str", {
        enumerable: !0,
        get: function () {
          return d.str;
        }
      }), Object.defineProperty(t, "stringify", {
        enumerable: !0,
        get: function () {
          return d.stringify;
        }
      }), Object.defineProperty(t, "nil", {
        enumerable: !0,
        get: function () {
          return d.nil;
        }
      }), Object.defineProperty(t, "Name", {
        enumerable: !0,
        get: function () {
          return d.Name;
        }
      }), Object.defineProperty(t, "CodeGen", {
        enumerable: !0,
        get: function () {
          return d.CodeGen;
        }
      });
      var p = r(98532);
      Object.defineProperty(t, "ValidationError", {
        enumerable: !0,
        get: function () {
          return p.default;
        }
      });
      var m = r(4989);
      Object.defineProperty(t, "MissingRefError", {
        enumerable: !0,
        get: function () {
          return m.default;
        }
      });
    },
    77442(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.regexpCode = t.getEsmExportName = t.getProperty = t.safeStringify = t.stringify = t.strConcat = t.addCodeArg = t.str = t._ = t.nil = t._Code = t.Name = t.IDENTIFIER = t._CodeOrName = void 0;
      class r {}
      t._CodeOrName = r, t.IDENTIFIER = /^[a-z$_][a-z$_0-9]*$/i;
      class n extends r {
        constructor(e) {
          if (super(), !t.IDENTIFIER.test(e)) throw new Error("CodeGen: name must be a valid identifier");
          this.str = e;
        }
        toString() {
          return this.str;
        }
        emptyStr() {
          return !1;
        }
        get names() {
          return {
            [this.str]: 1
          };
        }
      }
      t.Name = n;
      class s extends r {
        constructor(e) {
          super(), this._items = "string" == typeof e ? [e] : e;
        }
        toString() {
          return this.str;
        }
        emptyStr() {
          if (this._items.length > 1) return !1;
          const e = this._items[0];
          return "" === e || '""' === e;
        }
        get str() {
          var e;
          return null !== (e = this._str) && void 0 !== e ? e : this._str = this._items.reduce((e, t) => `${e}${t}`, "");
        }
        get names() {
          var e;
          return null !== (e = this._names) && void 0 !== e ? e : this._names = this._items.reduce((e, t) => (t instanceof n && (e[t.str] = (e[t.str] || 0) + 1), e), {});
        }
      }
      function o(e, ...t) {
        const r = [e[0]];
        let n = 0;
        for (; n < t.length;) c(r, t[n]), r.push(e[++n]);
        return new s(r);
      }
      t._Code = s, t.nil = new s(""), t._ = o;
      const i = new s("+");
      function a(e, ...t) {
        const r = [u(e[0])];
        let n = 0;
        for (; n < t.length;) r.push(i), c(r, t[n]), r.push(i, u(e[++n]));
        return function (e) {
          let t = 1;
          for (; t < e.length - 1;) {
            if (e[t] === i) {
              const r = l(e[t - 1], e[t + 1]);
              if (void 0 !== r) {
                e.splice(t - 1, 3, r);
                continue;
              }
              e[t++] = "+";
            }
            t++;
          }
        }(r), new s(r);
      }
      function c(e, t) {
        var r;
        t instanceof s ? e.push(...t._items) : t instanceof n ? e.push(t) : e.push("number" == typeof (r = t) || "boolean" == typeof r || null === r ? r : u(Array.isArray(r) ? r.join(",") : r));
      }
      function l(e, t) {
        if ('""' === t) return e;
        if ('""' === e) return t;
        if ("string" == typeof e) {
          if (t instanceof n || '"' !== e[e.length - 1]) return;
          return "string" != typeof t ? `${e.slice(0, -1)}${t}"` : '"' === t[0] ? e.slice(0, -1) + t.slice(1) : void 0;
        }
        return "string" != typeof t || '"' !== t[0] || e instanceof n ? void 0 : `"${e}${t.slice(1)}`;
      }
      function u(e) {
        return JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
      }
      t.str = a, t.addCodeArg = c, t.strConcat = function (e, t) {
        return t.emptyStr() ? e : e.emptyStr() ? t : a`${e}${t}`;
      }, t.stringify = function (e) {
        return new s(u(e));
      }, t.safeStringify = u, t.getProperty = function (e) {
        return "string" == typeof e && t.IDENTIFIER.test(e) ? new s(`.${e}`) : o`[${e}]`;
      }, t.getEsmExportName = function (e) {
        if ("string" == typeof e && t.IDENTIFIER.test(e)) return new s(`${e}`);
        throw new Error(`CodeGen: invalid export name: ${e}, use explicit $id name mapping`);
      }, t.regexpCode = function (e) {
        return new s(e.toString());
      };
    }