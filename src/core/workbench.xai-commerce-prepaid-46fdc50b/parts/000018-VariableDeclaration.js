var Sm,
  Ig,
  xR,
  gR,
  vR,
  Tg,
  RX = N({
    "index.js"() {
      kX(), TX(), Sm = class extends Error {
        static {
          a(this, "FormatError");
        }
        constructor(e, t, r) {
          super(e), this.code = t, this.originalMessage = r;
        }
        toString() {
          return `[formatjs Error: ${this.code}] ${this.message}`;
        }
      }, Ig = class extends Sm {
        static {
          a(this, "InvalidValueError");
        }
        constructor(e, t, r, o) {
          super(`Invalid values for "${e}": "${t}". Options are "${Object.keys(r).join('", "')}"`, "INVALID_VALUE", o);
        }
      }, xR = class extends Sm {
        static {
          a(this, "InvalidValueTypeError");
        }
        constructor(e, t, r) {
          super(`Value for "${e}" must be of type ${t}`, "INVALID_VALUE", r);
        }
      }, gR = class extends Sm {
        static {
          a(this, "MissingValueError");
        }
        constructor(e, t) {
          super(`The intl string context variable "${e}" was not provided to the string "${t}"`, "MISSING_VALUE", t);
        }
      }, a(uR, "mergeLiteral"), a(dR, "isFormatXMLElementFn"), a(ym, "formatToParts"), a(pR, "mergeConfig"), a(fR, "mergeConfigs"), a(ld, "createFastMemoizeCache"), a(hR, "createDefaultFormatters"), vR = class La {
        static {
          a(this, "IntlMessageFormat");
        }
        constructor(t, r = La.defaultLocale, o, n) {
          if (this.formatterCache = {
            number: {},
            dateTime: {},
            pluralRules: {}
          }, this.format = i => {
            const c = this.formatToParts(i);
            if (c.length === 1) return c[0].value;
            const s = c.reduce((m, l) => (!m.length || l.type !== 0 || typeof m[m.length - 1] != "string" ? m.push(l.value) : m[m.length - 1] += l.value, m), []);
            return s.length <= 1 ? s[0] || "" : s;
          }, this.formatToParts = i => ym(this.ast, this.locales, this.formatters, this.formats, i, void 0, this.message), this.resolvedOptions = () => ({
            locale: this.resolvedLocale?.toString() || Intl.NumberFormat.supportedLocalesOf(this.locales)[0]
          }), this.getAst = () => this.ast, this.locales = r, this.resolvedLocale = La.resolveLocale(r), typeof t == "string") {
            if (this.message = t, !La.__parse) throw new TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");
            const {
              ...i
            } = n || {};
            this.ast = La.__parse(t, {
              ...i,
              locale: this.resolvedLocale
            });
          } else this.ast = t;
          if (!Array.isArray(this.ast)) throw new TypeError("A message must be provided as a String or AST.");
          this.formats = fR(La.formats, o), this.formatters = n && n.formatters || hR(this.formatterCache);
        }
        static {
          this.memoizedDefaultLocale = null;
        }
        static get defaultLocale() {
          return La.memoizedDefaultLocale || (La.memoizedDefaultLocale = new Intl.NumberFormat().resolvedOptions().locale), La.memoizedDefaultLocale;
        }
        static {
          this.resolveLocale = t => {
            if (typeof Intl.Locale > "u") return;
            const r = Intl.NumberFormat.supportedLocalesOf(t);
            return r.length > 0 ? new Intl.Locale(r[0]) : new Intl.Locale(typeof t == "string" ? t : t[0]);
          };
        }
        static {
          this.__parse = tR;
        }
        static {
          this.formats = {
            number: {
              integer: {
                maximumFractionDigits: 0
              },
              currency: {
                style: "currency"
              },
              percent: {
                style: "percent"
              }
            },
            date: {
              short: {
                month: "numeric",
                day: "numeric",
                year: "2-digit"
              },
              medium: {
                month: "short",
                day: "numeric",
                year: "numeric"
              },
              long: {
                month: "long",
                day: "numeric",
                year: "numeric"
              },
              full: {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric"
              }
            },
            time: {
              short: {
                hour: "numeric",
                minute: "numeric"
              },
              medium: {
                hour: "numeric",
                minute: "numeric",
                second: "numeric"
              },
              long: {
                hour: "numeric",
                minute: "numeric",
                second: "numeric",
                timeZoneName: "short"
              },
              full: {
                hour: "numeric",
                minute: "numeric",
                second: "numeric",
                timeZoneName: "short"
              }
            }
          };
        }
      }, Tg = vR;
    }
  });
function bR(e, t) {
  return CR(e) || SR(e, t) || yR(e, t) || wR();
}
function wR() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function yR(e, t) {
  if (e) {
    if (typeof e == "string") return Rg(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Rg(e, t);
  }
}
function Rg(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, o = new Array(t); r < t; r++) o[r] = e[r];
  return o;
}
function SR(e, t) {
  if (!(typeof Symbol > "u" || !(Symbol.iterator in Object(e)))) {
    var r = [],
      o = !0,
      n = !1,
      i = void 0;
    try {
      for (var c = e[Symbol.iterator](), s; !(o = (s = c.next()).done) && (r.push(s.value), !(t && r.length === t)); o = !0);
    } catch (m) {
      n = !0, i = m;
    } finally {
      try {
        !o && c.return != null && c.return();
      } finally {
        if (n) throw i;
      }
    }
    return r;
  }
}
function CR(e) {
  if (Array.isArray(e)) return e;
}
function Cm(e) {
  "@babel/helpers - typeof";

  return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? Cm = a(function (r) {
    return typeof r;
  }, "_typeof") : Cm = a(function (r) {
    return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r;
  }, "_typeof"), Cm(e);
}
function Ag(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function (n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), r.push.apply(r, o);
  }
  return r;
}
function Pg(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ag(Object(r), !0).forEach(function (o) {
      ER(e, o, r[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ag(Object(r)).forEach(function (o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(r, o));
    });
  }
  return e;
}
function ER(e, t, r) {
  return t in e ? Object.defineProperty(e, t, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = r, e;
}
function kR(e, t) {
  if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
}
function Ng(e, t) {
  for (var r = 0; r < t.length; r++) {
    var o = t[r];
    o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, o.key, o);
  }
}
function IR(e, t, r) {
  return t && Ng(e.prototype, t), r && Ng(e, r), e;
}
function TR() {
  return {
    memoize: !0,
    memoizeFallback: !1,
    bindI18n: "",
    bindI18nStore: "",
    parseErrorHandler: a(function (t, r, o, n) {
      return o;
    }, "parseErrorHandler"),
    parseLngForICU: a(function (t) {
      return t;
    }, "parseLngForICU"),
    escapeVariables: !1
  };
}
var Mg,
  RR,
  AX = N({
    "index.js"() {
      EX(), RX(), a(bR, "_slicedToArray"), a(wR, "_nonIterableRest"), a(yR, "_unsupportedIterableToArray"), a(Rg, "_arrayLikeToArray"), a(SR, "_iterableToArrayLimit"), a(CR, "_arrayWithHoles"), a(Cm, "_typeof"), a(Ag, "ownKeys"), a(Pg, "_objectSpread"), a(ER, "_defineProperty"), a(kR, "_classCallCheck"), a(Ng, "_defineProperties"), a(IR, "_createClass"), a(TR, "getDefaults"), Mg = (function () {
        function e(t) {
          kR(this, e), this.type = "i18nFormat", this.mem = {}, this.init(null, t);
        }
        return a(e, "ICU"), IR(e, [{
          key: "init",
          value: a(function (r, o) {
            var n = this,
              i = r && r.options && r.options.i18nFormat || {};
            if (this.options = RT(i, o, this.options || {}, TR()), this.formats = this.options.formats, r) {
              var c = this.options,
                s = c.bindI18n,
                m = c.bindI18nStore,
                l = c.memoize;
              r.IntlMessageFormat = Tg, r.ICU = this, l && (s && r.on(s, function () {
                return n.clearCache();
              }), m && r.store.on(m, function () {
                return n.clearCache();
              }));
            }
          }, "init")
        }, {
          key: "addUserDefinedFormats",
          value: a(function (r) {
            this.formats = this.formats ? Pg(Pg({}, this.formats), r) : r;
          }, "addUserDefinedFormats")
        }, {
          key: "parse",
          value: a(function (r, o, n, i, c, s) {
            var m = s && s.resolved && s.resolved.res,
              l = this.options.memoize && "".concat(n, ".").concat(i, ".").concat(c.replace(/\./g, "###")),
              u;
            this.options.memoize && (u = TT(this.mem, l));
            try {
              if (!u) {
                var d = this.options.parseLngForICU(n);
                u = new Tg(r, d, this.formats, {
                  ignoreTag: !0
                }), this.options.memoize && (this.options.memoizeFallback || !s || m) && IT(this.mem, l, u);
              }
              return u.format(this.escapeVariableValues(o));
            } catch (p) {
              return this.options.parseErrorHandler(p, c, r, o);
            }
          }, "parse")
        }, {
          key: "addLookupKeys",
          value: a(function (r, o, n, i, c) {
            return r;
          }, "addLookupKeys")
        }, {
          key: "clearCache",
          value: a(function () {
            this.mem = {};
          }, "clearCache")
        }, {
          key: "escapeVariableValues",
          value: a(function (r) {
            if (!this.options.escapeVariables || !r || Cm(r) !== "object") return r;
            for (var o = {}, n = 0, i = Object.entries(r); n < i.length; n++) {
              var c = bR(i[n], 2),
                s = c[0],
                m = c[1];
              typeof m == "string" ? o[s] = m.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;") : o[s] = m;
            }
            return o;
          }, "escapeVariableValues")
        }]), e;
      })(), Mg.type = "i18nFormat", RR = Mg;
    }
  }),
  AR,
  PR,
  NR,
  _g,
  MR = N({
    "unescape.js"() {
      AR = /&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g, PR = {
        "&amp;": "&",
        "&#38;": "&",
        "&lt;": "<",
        "&#60;": "<",
        "&gt;": ">",
        "&#62;": ">",
        "&apos;": "'",
        "&#39;": "'",
        "&quot;": '"',
        "&#34;": '"',
        "&nbsp;": " ",
        "&#160;": " ",
        "&copy;": "\xA9",
        "&#169;": "\xA9",
        "&reg;": "\xAE",
        "&#174;": "\xAE",
        "&hellip;": "\u2026",
        "&#8230;": "\u2026",
        "&#x2F;": "/",
        "&#47;": "/"
      }, NR = a(e => PR[e], "unescapeHtmlEntity"), _g = a(e => e.replace(AR, NR), "unescape");
    }
  }),
  ud,
  _R,
  dd,
  pd = N({
    "defaults.js"() {
      MR(), ud = {
        bindI18n: "languageChanged",
        bindI18nStore: "",
        transEmptyNodeValue: "",
        transSupportBasicHtmlNodes: !0,
        transWrapTextNodes: "",
        transKeepBasicHtmlNodesFor: ["br", "strong", "i", "p"],
        useSuspense: !0,
        unescape: _g,
        transDefaultProps: void 0
      }, _R = a((e = {}) => {
        ud = {
          ...ud,
          ...e
        };
      }, "setDefaults"), dd = a(() => ud, "getDefaults");
    }
  }),
  OR,
  DR,
  Bc,
  Em = N({
    "i18nInstance.js"() {
      DR = a(e => {
        OR = e;
      }, "setI18n"), Bc = a(() => OR, "getI18n");
    }
  }),
  LR,
  Og = N({
    "initReactI18next.js"() {
      pd(), Em(), LR = {
        type: "3rdParty",
        init(e) {
          _R(e.options.react), DR(e);
        }
      };
    }
  });
async function FR(e, t) {
  const r = Array.isArray(t) ? t : [t],
    o = await Promise.all(r.map(n => typeof n == "function" ? n(e) : Promise.resolve(n)));
  return Object.assign({}, ...o);
}
async function VR(e, t, r, {
  bindGlobalReactInstance: o = !0,
  renderEnglishFromKeys: n = !1
} = {}) {
  const i = r ?? og();
  i.use(new RR({
    memoizeFallback: !0
  })), o && i.use(LR);
  const c = await nT(e),
    s = n && UR.has(c),
    m = s ? {} : await FR(c, t);
  return await i.init({
    lng: c,
    fallbackLng: "en",
    lowerCaseLng: !0,
    supportedLngs: s ? Zu : BR,
    interpolation: {
      escapeValue: !1,
      prefix: "{",
      suffix: "}"
    },
    keySeparator: !1,
    nsSeparator: !1,
    react: {
      useSuspense: !0
    },
    resources: {
      [c]: {
        translation: m
      }
    }
  }), i;
}
var BR,
  UR,
  PX = N({
    "i18n.js"() {
      lX(), ng(), AX(), Og(), BR = Zu.filter(e => e !== "en-gb"), UR = new Set(["en", "en-gb"]), a(FR, "resolveResources"), a(VR, "initI18n");
    }
  });
function Dg(e) {
  const t = {
      type: "tag",
      name: "",
      voidElement: !1,
      attrs: {},
      children: []
    },
    r = e.match(/<\/?([^\s]+?)[/\s>]/);
  if (r && (t.name = r[1], (GR[r[1]] || e.charAt(e.length - 2) === "/") && (t.voidElement = !0), t.name.startsWith("!--"))) {
    const i = e.indexOf("-->");
    return {
      type: "comment",
      comment: i !== -1 ? e.slice(4, i) : ""
    };
  }
  const o = new RegExp(KR);
  let n = null;
  for (; n = o.exec(e), n !== null;) if (n[0].trim()) if (n[1]) {
    const i = n[1].trim();
    let c = [i, null];
    const s = i.indexOf("=");
    s > -1 && (c = [i.slice(0, s), i.slice(s + 1)]), t.attrs[c[0]] = c[1], o.lastIndex--;
  } else n[2] && (t.attrs[n[2]] = n[3].trim().substring(1, n[3].length - 1));
  return t;
}
function Lg(e) {
  e.forEach(function (t) {
    if (t.type === "text") {
      t.content = t.content.split(Uc).join("<");
      return;
    }
    if (t.type === "comment") {
      t.comment = t.comment.split(Uc).join("<");
      return;
    }
    for (const r in t.attrs) {
      const o = t.attrs[r];
      typeof o == "string" && o.indexOf(Uc) > -1 && (t.attrs[r] = o.split(Uc).join("<"));
    }
    t.children.length && Lg(t.children);
  });
}
function jR(e, t) {
  const r = t && t.components || XR,
    o = t && t.allowedTags;
  let n = !1;
  if (o) {
    const f = typeof o == "function" ? o : function (w) {
      return o.indexOf(w) > -1;
    };
    let g = "",
      x = 0;
    km.lastIndex = 0;
    let v;
    for (; v = km.exec(e);) {
      const w = v[0];
      g += e.slice(x, v.index);
      const y = w.match(WR);
      w.startsWith("<!--") || y && f(y[1]) ? (g += w, x = v.index + w.length) : (n = !0, g += Uc, x = v.index + 1, km.lastIndex = x);
    }
    e = g + e.slice(x);
  }
  const i = [],
    c = [];
  let s,
    m = -1,
    l = !1,
    u = 0,
    d;
  if (e.indexOf("<") !== 0) {
    const f = e.indexOf("<");
    i.push({
      type: "text",
      content: f === -1 ? e : e.substring(0, f)
    });
  }
  const p = [];
  let h;
  for (; h = km.exec(e);) p.push(h);
  return p.forEach(function (f, g) {
    const x = f[0];
    if (!x || x.startsWith("<!--")) return;
    let v = 0,
      w = 0,
      y = -1,
      b = null;
    for (let I = 0; I < x.length; I++) {
      const E = x.charAt(I);
      b ? E === b && (b = null) : E === '"' || E === "'" ? b = E : E === "<" ? (v++, v === 2 && (y = I)) : E === ">" && w++;
    }
    const C = y > -1 && /[a-zA-Z0-9\-!/]/.test(x.charAt(y + 1));
    if (v > w && C) {
      const I = x.substring(0, y),
        E = x.substring(I.length);
      p[g][0] = E, p[g].index += I.length;
    }
  }), p.forEach(function (f, g) {
    const x = f[0];
    if (!x) return;
    const v = f.index;
    if (v < u) return;
    if (l) {
      if (x !== "</" + s.name + ">") return;
      l = !1;
    }
    const w = x.charAt(1) !== "/",
      y = x.startsWith("<!--"),
      b = v + x.length,
      C = e.charAt(b),
      I = p[g + 1];
    let E;
    if (C === "<" && I) {
      const T = e.substring(b, I.index);
      E = T.split("<").length > T.split(">").length;
    }
    let S;
    if (y) {
      const T = Dg(x);
      if (m < 0) return i.push(T), i;
      S = c[m], S.children.push(T);
      const k = e.slice(b, I ? I.index : void 0);
      return k.length > 0 && S.children.push({
        type: "text",
        content: k
      }), i;
    }
    if (w) {
      m++, s = Dg(x), s.type === "tag" && r[s.name] && (s.type = "component", l = !0);
      let T = !1;
      if (!l && !s.voidElement && YR.test(s.name)) {
        T = !0, d || (d = e.toLowerCase());
        const k = d.indexOf("</" + s.name.toLowerCase() + ">", b),
          A = k === -1 ? e.length : k,
          M = e.slice(b, A);
        M && s.children.push({
          type: "text",
          content: M
        }), u = A;
      }
      !s.voidElement && !l && !T && C && C !== "<" && s.children.push({
        type: "text",
        content: e.slice(b, I ? I.index : void 0)
      }), m === 0 && i.push(s), S = c[m - 1], S && S.children.push(s), c[m] = s;
    }
    if ((!w || s.voidElement) && (m > -1 && (s.voidElement || s.name === x.slice(2, -1)) && (m--, s = m === -1 ? i : c[m]), !l && (C !== "<" || E) && C)) {
      S = m === -1 ? i : c[m].children;
      const T = I ? I.index : -1;
      let k = e.slice(b, T === -1 ? void 0 : T);
      $R.test(k) && (k = " "), (T > -1 && m + S.length >= 0 || k !== " ") && S.push({
        type: "text",
        content: k
      });
    }
  }), n && Lg(i), i;
}
function HR(e) {
  const t = [];
  for (const r in e) e[r] === null ? t.push(r) : t.push(r + '="' + String(e[r]).replace(/"/g, "&quot;") + '"');
  return t.length ? " " + t.join(" ") : "";
}
function Fg(e, t) {
  switch (t.type) {
    case "text":
      return e + t.content;
    case "tag":
      {
        const r = t.voidElement && t.name.toLowerCase() !== "!doctype" ? "/>" : ">";
        return e += "<" + t.name + (t.attrs ? HR(t.attrs) : "") + r, t.voidElement ? e : e + t.children.reduce(Fg, "") + "</" + t.name + ">";
      }
    case "comment":
      return e += "<!--" + t.comment + "-->", e;
  }
}
function zR(e) {
  return e.reduce(function (t, r) {
    return t + Fg("", r);
  }, "");
}
var GR,
  KR,
  km,
  WR,
  $R,
  YR,
  Uc,
  XR,
  qR,
  NX = N({
    "html-parse-stringify.js"() {
      GR = {
        area: !0,
        base: !0,
        br: !0,
        col: !0,
        embed: !0,
        hr: !0,
        img: !0,
        input: !0,
        link: !0,
        meta: !0,
        param: !0,
        source: !0,
        track: !0,
        wbr: !0,
        "!doctype": !0,
        "!DOCTYPE": !0
      }, KR = /\s([^'"/\s><]+?)[\s/>]|([^\s=]+)=\s?("[^"]*"|'[^']*')/g, a(Dg, "parseTag"), km = /<!--[\s\S]*?-->|<[a-zA-Z0-9\-!/](?:"[^"]*"|'[^']*'|[^'">])*>/g, WR = /<\/?([^\s]+?)[/\s>]/, $R = /^\s*$/, YR = /^(script|style)$/i, Uc = "\0", XR = Object.create(null), a(Lg, "restoreSentinels"), a(jR, "parse"), a(HR, "attrString"), a(Fg, "stringifyNode"), a(zR, "stringify"), qR = {
        parse: jR,
        stringify: zR
      };
    }
  }),
  jc,
  Vg,
  Wa,
  Bg,
  fd,
  Ug,
  ZR,
  Xr,
  Bn,
  Hc = N({
    "utils.js"() {
      jc = a((e, t, r, o) => {
        const n = [r, {
          code: t,
          ...(o || {})
        }];
        if (e?.services?.logger?.forward) return e.services.logger.forward(n, "warn", "react-i18next::", !0);
        Xr(n[0]) && (n[0] = `react-i18next:: ${n[0]}`), e?.services?.logger?.warn ? e.services.logger.warn(...n) : console?.warn && console.warn(...n);
      }, "warn"), Vg = {}, Wa = a((e, t, r, o) => {
        Xr(r) && Vg[r] || (Xr(r) && (Vg[r] = new Date()), jc(e, t, r, o));
      }, "warnOnce"), Bg = a((e, t) => () => {
        if (e.isInitialized) t();else {
          const r = a(() => {
            setTimeout(() => {
              e.off("initialized", r);
            }, 0), t();
          }, "initialized");
          e.on("initialized", r);
        }
      }, "loadedClb"), fd = a((e, t, r) => {
        e.loadNamespaces(t, Bg(e, r));
      }, "loadNamespaces"), Ug = a((e, t, r, o) => {
        if (Xr(r) && (r = [r]), e.options.preload && e.options.preload.indexOf(t) > -1) return fd(e, r, o);
        r.forEach(n => {
          e.options.ns.indexOf(n) < 0 && e.options.ns.push(n);
        }), e.loadLanguages(t, Bg(e, o));
      }, "loadLanguages"), ZR = a((e, t, r = {}) => !t.languages || !t.languages.length ? (Wa(t, "NO_LANGUAGES", "i18n.languages were undefined or empty", {
        languages: t.languages
      }), !0) : t.hasLoadedNamespace(e, {
        lng: r.lng,
        precheck: a((o, n) => {
          if (r.bindI18n && r.bindI18n.indexOf("languageChanging") > -1 && o.services.backendConnector.backend && o.isLanguageChangingTo && !n(o.isLanguageChangingTo, e)) return !1;
        }, "precheck")
      }), "hasLoadedNamespace"), Xr = a(e => typeof e == "string", "isString"), Bn = a(e => typeof e == "object" && e !== null, "isObject");
    }
  });
function QR({
  children: e,
  count: t,
  parent: r,
  i18nKey: o,
  context: n,
  tOptions: i = {},
  values: c,
  defaults: s,
  components: m,
  ns: l,
  i18n: u,
  t: d,
  shouldUnescape: p,
  ...h
}) {
  const f = u || Bc();
  if (!f) return Wa(f, "NO_I18NEXT_INSTANCE", "Trans: You need to pass in an i18next instance using initReactI18next or by passing it via props or context. In monorepo setups, make sure there is only one instance of react-i18next.", {
    i18nKey: o
  }), e;
  const g = d || f.t.bind(f) || (V => V),
    x = {
      ...dd(),
      ...f.options?.react
    };
  let v = l || g.ns || f.options?.defaultNS;
  v = Xr(v) ? [v] : v || ["translation"];
  const {
      transDefaultProps: w
    } = x,
    y = w?.tOptions ? {
      ...w.tOptions,
      ...i
    } : i,
    b = p ?? w?.shouldUnescape,
    C = w?.values ? {
      ...w.values,
      ...c
    } : c,
    I = w?.components ? {
      ...w.components,
      ...m
    } : m,
    E = hd(e, x, f, o),
    S = s || y?.defaultValue || E || x.transEmptyNodeValue || (typeof o == "function" ? Ka(o) : o),
    {
      hashTransKey: T
    } = x,
    k = o || (T ? T(E || S) : E || S);
  f.options?.interpolation?.defaultVariables ? c = C && Object.keys(C).length > 0 ? {
    ...C,
    ...f.options.interpolation.defaultVariables
  } : {
    ...f.options.interpolation.defaultVariables
  } : c = C;
  const A = tA(e);
  A && typeof A.count == "number" && t === void 0 && (t = A.count);
  const M = c || t !== void 0 && !f.options?.interpolation?.alwaysFormat || !e ? y.interpolation : {
      interpolation: {
        ...y.interpolation,
        prefix: "#$?",
        suffix: "?$#"
      }
    },
    R = {
      ...y,
      context: n || y.context,
      count: t,
      ...c,
      ...M,
      defaultValue: S,
      ns: v
    };
  let _ = k ? g(k, R) : S;
  _ === k && S && (_ = S);
  const B = aA(I, _, f, o);
  let G = B || e,
    j = null;
  iA(B) && (j = B, G = e);
  const L = rA(G, j, _, f, x, R, b),
    K = r ?? x.defaultTransParent;
  return K ? Si(K, h, L) : L;
}
var Im,
  zc,
  JR,
  Un,
  eA,
  tA,
  hd,
  rA,
  jg,
  oA,
  nA,
  aA,
  iA,
  cA = N({
    "TransWithoutContext.js"() {
      ng(), NX(), Hc(), pd(), Em(), MR(), Im = a((e, t) => {
        if (!e) return !1;
        const r = e.props?.children ?? e.children;
        return t ? r.length > 0 : !!r;
      }, "hasChildren"), zc = a(e => {
        if (!e) return [];
        const t = e.props?.children ?? e.children;
        return e.props?.i18nIsDynamicList ? Un(t) : t;
      }, "getChildren"), JR = a(e => Un(e).every(kc), "hasValidReactChildren"), Un = a(e => Array.isArray(e) ? e : [e], "getAsArray"), eA = a((e, t) => {
        const r = {
          ...t
        };
        return r.props = {
          ...t.props,
          ...e.props
        }, r;
      }, "mergeProps"), tA = a(e => {
        const t = {};
        if (!e) return t;
        const r = a(o => {
          Un(o).forEach(i => {
            Xr(i) || (Im(i) ? r(zc(i)) : Bn(i) && !kc(i) && Object.assign(t, i));
          });
        }, "getData");
        return r(e), t;
      }, "getValuesFromChildren"), hd = a((e, t, r, o) => {
        if (!e) return "";
        let n = "";
        const i = Un(e),
          c = t?.transSupportBasicHtmlNodes ? t.transKeepBasicHtmlNodesFor ?? [] : [];
        return i.forEach((s, m) => {
          if (Xr(s)) {
            n += `${s}`;
            return;
          }
          if (kc(s)) {
            const {
                props: l,
                type: u
              } = s,
              d = Object.keys(l).length,
              p = c.indexOf(u) > -1,
              h = l.children;
            if (!h && p && !d) {
              n += `<${u}/>`;
              return;
            }
            if (!h && (!p || d) || l.i18nIsDynamicList) {
              n += `<${m}></${m}>`;
              return;
            }
            if (p && d <= 1) {
              const g = Xr(h) ? h : hd(h, t, r, o);
              n += `<${u}>${g}</${u}>`;
              return;
            }
            const f = hd(h, t, r, o);
            n += `<${m}>${f}</${m}>`;
            return;
          }
          if (s === null) {
            jc(r, "TRANS_NULL_VALUE", "Passed in a null value as child", {
              i18nKey: o
            });
            return;
          }
          if (Bn(s)) {
            const {
                format: l,
                ...u
              } = s,
              d = Object.keys(u);
            if (d.length === 1) {
              const p = l ? `${d[0]}, ${l}` : d[0];
              n += `{{${p}}}`;
              return;
            }
            jc(r, "TRANS_INVALID_OBJ", "Invalid child - Object should only have keys {{ value, format }} (format is optional).", {
              i18nKey: o,
              child: s
            });
            return;
          }
          jc(r, "TRANS_INVALID_VAR", "Passed in a variable like {number} - pass variables for interpolation as full objects like {{number}}.", {
            i18nKey: o,
            child: s
          });
        }), n;
      }, "nodesToString"), rA = a((e, t, r, o, n, i, c) => {
        if (r === "") return [];
        const s = n.transKeepBasicHtmlNodesFor || [],
          m = r && new RegExp(s.map(y => `<${y}`).join("|")).test(r);
        if (!e && !t && !m && !c) return [r];
        const l = t ?? {},
          u = a(y => {
            Un(y).forEach(C => {
              Xr(C) || (Im(C) ? u(zc(C)) : Bn(C) && !kc(C) && Object.assign(l, C));
            });
          }, "getData");
        u(e);
        const d = Object.keys(l),
          p = a(y => /^\d+$/.test(y) || s.indexOf(y) > -1 || d.indexOf(y) > -1, "allowedTags"),
          h = qR.parse(`<0>${r}</0>`, {
            allowedTags: p
          }),
          f = {
            ...l,
            ...i
          },
          g = a((y, b, C) => {
            const I = zc(y),
              E = v(I, b.children, C);
            return JR(I) && E.length === 0 || y.props?.i18nIsDynamicList ? I : E;
          }, "renderInner"),
          x = a((y, b, C, I, E) => {
            y.dummy ? (y.children = b, C.push(lx(y, {
              key: I
            }, E ? void 0 : b))) : C.push(...tK.map([y], S => {
              if (S.type === rk || S.props?.i18nIsDynamicList !== void 0) {
                const k = {
                  key: I
                };
                return S && S.props && Object.keys(S.props).forEach(A => {
                  A === "children" || A === "i18nIsDynamicList" || (k[A] = S.props[A]);
                }), Si(S.type, k, E ? null : b);
              }
              const T = {
                key: I
              };
              return S && S.props && Object.keys(S.props).forEach(k => {
                k === "ref" || k === "children" || (T[k] = S.props[k]);
              }), lx(S, T, E ? null : b);
            }));
          }, "pushTranslatedJSX"),
          v = a((y, b, C) => {
            const I = Un(y),
              E = Un(b),
              S = {};
            return E.reduce((T, k, A) => {
              const M = k.children?.[0]?.content && o.services.interpolator.interpolate(k.children[0].content, f, o.language);
              if (k.type === "tag") {
                let R = I[parseInt(k.name, 10)];
                !R && t && (R = t[k.name]), C.length === 1 && !R && (R = C[0][k.name]), R || (R = {});
                const _ = {
                  ...k.attrs
                };
                c && Object.keys(_).forEach(V => {
                  const W = _[V];
                  Xr(W) && (_[V] = _g(W));
                });
                const B = Object.keys(_).length !== 0 ? eA({
                    props: _
                  }, R) : R,
                  G = kc(B),
                  j = G && Im(k, !0) && !k.voidElement,
                  L = m && Bn(B) && B.dummy && !G,
                  K = Bn(t) && Object.hasOwnProperty.call(t, k.name);
                if (Xr(B)) {
                  const V = o.services.interpolator.interpolate(B, f, o.language);
                  T.push(V);
                } else if (Im(B) || j) {
                  const V = g(B, k, C);
                  x(B, V, T, A);
                } else if (L) {
                  const V = v(I, k.children, C);
                  x(B, V, T, A);
                } else if (Number.isNaN(parseFloat(k.name))) {
                  if (K) {
                    const V = g(B, k, C);
                    x(B, V, T, A, k.voidElement);
                  } else if (n.transSupportBasicHtmlNodes && s.indexOf(k.name) > -1) {
                    if (k.voidElement) T.push(Si(k.name, {
                      key: `${k.name}-${A}`
                    }));else {
                      const V = S[k.name] || 0;
                      S[k.name] = V + 1;
                      let W,
                        ee = 0;
                      for (let ne = 0; ne < I.length; ne += 1) {
                        const pe = I[ne];
                        if (kc(pe) && pe.type === k.name) {
                          if (ee === V) {
                            W = pe;
                            break;
                          }
                          ee += 1;
                        }
                      }
                      const Z = W ? Un(zc(W)) : I,
                        z = v(Z, k.children, C);
                      T.push(Si(k.name, {
                        key: `${k.name}-${A}`
                      }, z));
                    }
                  } else if (k.voidElement) T.push(`<${k.name} />`);else {
                    const V = v(I, k.children, C);
                    T.push(`<${k.name}>${V}</${k.name}>`);
                  }
                } else if (Bn(B) && !G) {
                  const V = k.children[0] ? M : null;
                  V && T.push(V);
                } else x(B, M, T, A, k.children.length !== 1 || !M);
              } else if (k.type === "text") {
                const R = n.transWrapTextNodes,
                  _ = typeof n.unescape == "function" ? n.unescape : dd().unescape,
                  B = c ? _(o.services.interpolator.interpolate(k.content, f, o.language)) : o.services.interpolator.interpolate(k.content, f, o.language);
                R ? T.push(Si(R, {
                  key: `${k.name}-${A}`
                }, B)) : T.push(B);
              }
              return T;
            }, []);
          }, "mapAST"),
          w = v([{
            dummy: !0,
            children: e || []
          }], h, Un(e || []));
        return zc(w[0]);
      }, "renderNodes"), jg = a((e, t, r) => {
        const o = e.key || t,
          n = lx(e, {
            key: o
          });
        if (!n.props || !n.props.children || r.indexOf(`${t}/>`) < 0 && r.indexOf(`${t} />`) < 0) return n;
        function i() {
          return Si(rk, null, n);
        }
        return a(i, "Componentized"), Si(i, {
          key: o
        });
      }, "fixComponentProps"), oA = a((e, t) => e.map((r, o) => jg(r, o, t)), "generateArrayComponents"), nA = a((e, t) => {
        const r = {};
        return Object.keys(e).forEach(o => {
          Object.assign(r, {
            [o]: jg(e[o], o, t)
          });
        }), r;
      }, "generateObjectComponents"), aA = a((e, t, r, o) => e ? Array.isArray(e) ? oA(e, t) : Bn(e) ? nA(e, t) : (Wa(r, "TRANS_INVALID_COMPONENTS", '<Trans /> "components" prop expects an object or array', {
        i18nKey: o
      }), null) : null, "generateComponents"), iA = a(e => !Bn(e) || Array.isArray(e) ? !1 : Object.keys(e).reduce((t, r) => t && Number.isNaN(Number.parseFloat(r)), !0), "isComponentsMap"), a(QR, "Trans");
    }
  }),
  Tm,
  sA,
  Ni = N({
    "context.js"() {
      pd(), Em(), Og(), Tm = rK(), sA = class {
        static {
          a(this, "ReportNamespaces");
        }
        constructor() {
          this.usedNamespaces = {};
        }
        addUsedNamespaces(e) {
          e.forEach(t => {
            this.usedNamespaces[t] || (this.usedNamespaces[t] = !0);
          });
        }
        getUsedNamespaces() {
          return Object.keys(this.usedNamespaces);
        }
      };
    }
  });
function Hg({
  children: e,
  count: t,
  parent: r,
  i18nKey: o,
  context: n,
  tOptions: i = {},
  values: c,
  defaults: s,
  components: m,
  ns: l,
  i18n: u,
  t: d,
  shouldUnescape: p,
  ...h
}) {
  const {
      i18n: f,
      defaultNS: g
    } = oK(Tm) || {},
    x = u || f || Bc(),
    v = d || x?.t.bind(x);
  return QR({
    children: e,
    count: t,
    parent: r,
    i18nKey: o,
    context: n,
    tOptions: i,
    values: c,
    defaults: s,
    components: m,
    ns: l || v?.ns || g || x?.options?.defaultNS,
    i18n: x,
    t: d,
    shouldUnescape: p,
    ...h
  });
}