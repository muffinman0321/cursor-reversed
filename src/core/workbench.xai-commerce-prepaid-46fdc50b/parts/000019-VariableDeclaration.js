var mA = N({
    "Trans.js"() {
      cA(), Ni(), a(Hg, "Trans");
    }
  }),
  xd,
  lA = N({
    "TranslationParserError.js"() {
      xd = class QG extends Error {
        static {
          a(this, "TranslationParserError");
        }
        constructor(t, r, o) {
          super(t), this.name = "TranslationParserError", this.position = r, this.translationString = o, Error.captureStackTrace && Error.captureStackTrace(this, QG);
        }
      };
    }
  }),
  zg,
  uA,
  dA,
  pA = N({
    "htmlEntityDecoder.js"() {
      zg = {
        "&nbsp;": "\xA0",
        "&amp;": "&",
        "&lt;": "<",
        "&gt;": ">",
        "&quot;": '"',
        "&apos;": "'",
        "&copy;": "\xA9",
        "&reg;": "\xAE",
        "&trade;": "\u2122",
        "&hellip;": "\u2026",
        "&ndash;": "\u2013",
        "&mdash;": "\u2014",
        "&lsquo;": "\u2018",
        "&rsquo;": "\u2019",
        "&sbquo;": "\u201A",
        "&ldquo;": "\u201C",
        "&rdquo;": "\u201D",
        "&bdquo;": "\u201E",
        "&dagger;": "\u2020",
        "&Dagger;": "\u2021",
        "&bull;": "\u2022",
        "&prime;": "\u2032",
        "&Prime;": "\u2033",
        "&lsaquo;": "\u2039",
        "&rsaquo;": "\u203A",
        "&sect;": "\xA7",
        "&para;": "\xB6",
        "&middot;": "\xB7",
        "&ensp;": "\u2002",
        "&emsp;": "\u2003",
        "&thinsp;": "\u2009",
        "&euro;": "\u20AC",
        "&pound;": "\xA3",
        "&yen;": "\xA5",
        "&cent;": "\xA2",
        "&curren;": "\xA4",
        "&times;": "\xD7",
        "&divide;": "\xF7",
        "&minus;": "\u2212",
        "&plusmn;": "\xB1",
        "&ne;": "\u2260",
        "&le;": "\u2264",
        "&ge;": "\u2265",
        "&asymp;": "\u2248",
        "&equiv;": "\u2261",
        "&infin;": "\u221E",
        "&int;": "\u222B",
        "&sum;": "\u2211",
        "&prod;": "\u220F",
        "&radic;": "\u221A",
        "&part;": "\u2202",
        "&permil;": "\u2030",
        "&deg;": "\xB0",
        "&micro;": "\xB5",
        "&larr;": "\u2190",
        "&uarr;": "\u2191",
        "&rarr;": "\u2192",
        "&darr;": "\u2193",
        "&harr;": "\u2194",
        "&crarr;": "\u21B5",
        "&lArr;": "\u21D0",
        "&uArr;": "\u21D1",
        "&rArr;": "\u21D2",
        "&dArr;": "\u21D3",
        "&hArr;": "\u21D4",
        "&alpha;": "\u03B1",
        "&beta;": "\u03B2",
        "&gamma;": "\u03B3",
        "&delta;": "\u03B4",
        "&epsilon;": "\u03B5",
        "&zeta;": "\u03B6",
        "&eta;": "\u03B7",
        "&theta;": "\u03B8",
        "&iota;": "\u03B9",
        "&kappa;": "\u03BA",
        "&lambda;": "\u03BB",
        "&mu;": "\u03BC",
        "&nu;": "\u03BD",
        "&xi;": "\u03BE",
        "&omicron;": "\u03BF",
        "&pi;": "\u03C0",
        "&rho;": "\u03C1",
        "&sigma;": "\u03C3",
        "&tau;": "\u03C4",
        "&upsilon;": "\u03C5",
        "&phi;": "\u03C6",
        "&chi;": "\u03C7",
        "&psi;": "\u03C8",
        "&omega;": "\u03C9",
        "&Alpha;": "\u0391",
        "&Beta;": "\u0392",
        "&Gamma;": "\u0393",
        "&Delta;": "\u0394",
        "&Epsilon;": "\u0395",
        "&Zeta;": "\u0396",
        "&Eta;": "\u0397",
        "&Theta;": "\u0398",
        "&Iota;": "\u0399",
        "&Kappa;": "\u039A",
        "&Lambda;": "\u039B",
        "&Mu;": "\u039C",
        "&Nu;": "\u039D",
        "&Xi;": "\u039E",
        "&Omicron;": "\u039F",
        "&Pi;": "\u03A0",
        "&Rho;": "\u03A1",
        "&Sigma;": "\u03A3",
        "&Tau;": "\u03A4",
        "&Upsilon;": "\u03A5",
        "&Phi;": "\u03A6",
        "&Chi;": "\u03A7",
        "&Psi;": "\u03A8",
        "&Omega;": "\u03A9",
        "&Agrave;": "\xC0",
        "&Aacute;": "\xC1",
        "&Acirc;": "\xC2",
        "&Atilde;": "\xC3",
        "&Auml;": "\xC4",
        "&Aring;": "\xC5",
        "&AElig;": "\xC6",
        "&Ccedil;": "\xC7",
        "&Egrave;": "\xC8",
        "&Eacute;": "\xC9",
        "&Ecirc;": "\xCA",
        "&Euml;": "\xCB",
        "&Igrave;": "\xCC",
        "&Iacute;": "\xCD",
        "&Icirc;": "\xCE",
        "&Iuml;": "\xCF",
        "&ETH;": "\xD0",
        "&Ntilde;": "\xD1",
        "&Ograve;": "\xD2",
        "&Oacute;": "\xD3",
        "&Ocirc;": "\xD4",
        "&Otilde;": "\xD5",
        "&Ouml;": "\xD6",
        "&Oslash;": "\xD8",
        "&Ugrave;": "\xD9",
        "&Uacute;": "\xDA",
        "&Ucirc;": "\xDB",
        "&Uuml;": "\xDC",
        "&Yacute;": "\xDD",
        "&THORN;": "\xDE",
        "&szlig;": "\xDF",
        "&agrave;": "\xE0",
        "&aacute;": "\xE1",
        "&acirc;": "\xE2",
        "&atilde;": "\xE3",
        "&auml;": "\xE4",
        "&aring;": "\xE5",
        "&aelig;": "\xE6",
        "&ccedil;": "\xE7",
        "&egrave;": "\xE8",
        "&eacute;": "\xE9",
        "&ecirc;": "\xEA",
        "&euml;": "\xEB",
        "&igrave;": "\xEC",
        "&iacute;": "\xED",
        "&icirc;": "\xEE",
        "&iuml;": "\xEF",
        "&eth;": "\xF0",
        "&ntilde;": "\xF1",
        "&ograve;": "\xF2",
        "&oacute;": "\xF3",
        "&ocirc;": "\xF4",
        "&otilde;": "\xF5",
        "&ouml;": "\xF6",
        "&oslash;": "\xF8",
        "&ugrave;": "\xF9",
        "&uacute;": "\xFA",
        "&ucirc;": "\xFB",
        "&uuml;": "\xFC",
        "&yacute;": "\xFD",
        "&thorn;": "\xFE",
        "&yuml;": "\xFF",
        "&iexcl;": "\xA1",
        "&iquest;": "\xBF",
        "&fnof;": "\u0192",
        "&circ;": "\u02C6",
        "&tilde;": "\u02DC",
        "&OElig;": "\u0152",
        "&oelig;": "\u0153",
        "&Scaron;": "\u0160",
        "&scaron;": "\u0161",
        "&Yuml;": "\u0178",
        "&ordf;": "\xAA",
        "&ordm;": "\xBA",
        "&macr;": "\xAF",
        "&acute;": "\xB4",
        "&cedil;": "\xB8",
        "&sup1;": "\xB9",
        "&sup2;": "\xB2",
        "&sup3;": "\xB3",
        "&frac14;": "\xBC",
        "&frac12;": "\xBD",
        "&frac34;": "\xBE",
        "&spades;": "\u2660",
        "&clubs;": "\u2663",
        "&hearts;": "\u2665",
        "&diams;": "\u2666",
        "&loz;": "\u25CA",
        "&oline;": "\u203E",
        "&frasl;": "\u2044",
        "&weierp;": "\u2118",
        "&image;": "\u2111",
        "&real;": "\u211C",
        "&alefsym;": "\u2135"
      }, uA = new RegExp(Object.keys(zg).map(e => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g"), dA = a(e => e.replace(uA, t => zg[t]).replace(/&#(\d+);/g, (t, r) => String.fromCharCode(parseInt(r, 10))).replace(/&#x([0-9a-fA-F]+);/g, (t, r) => String.fromCharCode(parseInt(r, 16))), "decodeHtmlEntities");
    }
  }),
  fA,
  hA = N({
    "tokenizer.js"() {
      fA = a(e => {
        const t = [];
        let r = 0,
          o = "";
        const n = a(() => {
          o && (t.push({
            type: "Text",
            value: o,
            position: r - o.length
          }), o = "");
        }, "flushText");
        for (; r < e.length;) {
          const i = e[r];
          if (i === "<") {
            const c = e.slice(r).match(/^<(\d+)>/);
            if (c) n(), t.push({
              type: "TagOpen",
              value: c[0],
              position: r,
              tagNumber: parseInt(c[1], 10)
            }), r += c[0].length;else {
              const s = e.slice(r).match(/^<\/(\d+)>/);
              s ? (n(), t.push({
                type: "TagClose",
                value: s[0],
                position: r,
                tagNumber: parseInt(s[1], 10)
              }), r += s[0].length) : (o += i, r += 1);
            }
          } else o += i, r += 1;
        }
        return n(), t;
      }, "tokenize");
    }
  }),
  xA,
  gA,
  MX = N({
    "renderTranslation.js"() {
      lA(), hA(), pA(), xA = a((e, t, r) => {
        const {
          type: o,
          props: n = {}
        } = e;
        if (n.children && Array.isArray(n.children) && r) {
          const {
            children: i,
            ...c
          } = n;
          return Tu.createElement(o, c, ...t);
        }
        return t.length === 0 ? Tu.createElement(o, n) : t.length === 1 ? Tu.createElement(o, n, t[0]) : Tu.createElement(o, n, ...t);
      }, "renderDeclarationNode"), gA = a((e, t = []) => {
        if (!e) return [];
        const r = fA(e),
          o = [],
          n = [],
          i = new Set(),
          c = a(() => {
            if (n.length === 0) return t;
            const s = n[n.length - 1];
            return s.declaration.props?.children && Array.isArray(s.declaration.props.children) ? s.declaration.props.children : s.declarations;
          }, "getCurrentDeclarations");
        if (r.forEach(s => {
          switch (s.type) {
            case "Text":
              {
                const m = dA(s.value);
                (n.length > 0 ? n[n.length - 1].children : o).push(m);
              }
              break;
            case "TagOpen":
              {
                const {
                    tagNumber: m
                  } = s,
                  l = c(),
                  u = l[m];
                if (!u) {
                  i.add(m);
                  const d = `<${m}>`;
                  (n.length > 0 ? n[n.length - 1].children : o).push(d);
                  break;
                }
                n.push({
                  tagNumber: m,
                  children: [],
                  position: s.position,
                  declaration: u,
                  declarations: l
                });
              }
              break;
            case "TagClose":
              {
                const {
                  tagNumber: m
                } = s;
                if (i.has(m)) {
                  const p = `</${m}>`;
                  (n.length > 0 ? n[n.length - 1].children : o).push(p), i.delete(m);
                  break;
                }
                if (n.length === 0) throw new xd(`Unexpected closing tag </${m}> at position ${s.position}`, s.position, e);
                const l = n.pop();
                if (l.tagNumber !== m) throw new xd(`Mismatched tags: expected </${l.tagNumber}> but got </${m}> at position ${s.position}`, s.position, e);
                const u = xA(l.declaration, l.children, l.declarations);
                (n.length > 0 ? n[n.length - 1].children : o).push(u);
              }
              break;
          }
        }), n.length > 0) {
          const s = n[n.length - 1];
          throw new xd(`Unclosed tag <${s.tagNumber}> at position ${s.position}`, s.position, e);
        }
        return o;
      }, "renderTranslation");
    }
  }),
  _X = N({
    "index.js"() {
      lA(), pA(), hA(), MX();
    }
  });
function Gg({
  i18nKey: e,
  defaultTranslation: t,
  content: r,
  ns: o,
  values: n = {},
  i18n: i,
  t: c
}) {
  const s = i || Bc();
  if (!s) return Wa(s, "NO_I18NEXT_INSTANCE", "IcuTrans: You need to pass in an i18next instance using i18nextReactModule", {
    i18nKey: e
  }), Ic.createElement(Ic.Fragment, {}, t);
  const m = c || s.t?.bind(s) || (p => p);
  let l = o || m.ns || s.options?.defaultNS;
  l = Xr(l) ? [l] : l || ["translation"];
  let u = n;
  s.options?.interpolation?.defaultVariables && (u = n && Object.keys(n).length > 0 ? {
    ...n,
    ...s.options.interpolation.defaultVariables
  } : {
    ...s.options.interpolation.defaultVariables
  });
  const d = m(e || t, {
    defaultValue: t,
    ...u,
    ns: l
  });
  try {
    const p = gA(d, r);
    return Ic.createElement(Ic.Fragment, {}, ...p);
  } catch (p) {
    return jc(s, "ICU_TRANS_RENDER_ERROR", `IcuTrans component error for key "${e}": ${p.message}`, {
      i18nKey: e,
      error: p
    }), Ic.createElement(Ic.Fragment, {}, d);
  }
}
var vA = N({
  "IcuTransWithoutContext.js"() {
    Hc(), Em(), _X(), a(Gg, "IcuTransWithoutContext"), Gg.displayName = "IcuTransWithoutContext";
  }
});
function bA({
  i18nKey: e,
  defaultTranslation: t,
  content: r,
  ns: o,
  values: n = {},
  i18n: i,
  t: c
}) {
  const {
      i18n: s,
      defaultNS: m
    } = nK(Tm) || {},
    l = i || s || Bc(),
    u = c || l?.t.bind(l);
  return Gg({
    i18nKey: e,
    defaultTranslation: t,
    content: r,
    ns: o || u?.ns || m || l?.options?.defaultNS,
    values: n,
    i18n: l,
    t: c
  });
}
var OX = N({
    "IcuTrans.js"() {
      vA(), Ni(), a(bA, "IcuTrans"), bA.displayName = "IcuTrans";
    }
  }),
  gd = N({
    "use-sync-external-store-shim.js"() {
      "use strict";
    }
  }),
  wA,
  yA,
  SA,
  mt,
  Kg = N({
    "useTranslation.js"() {
      gd(), Ni(), Hc(), wA = a((e, t) => {
        if (Xr(t)) return t;
        if (Bn(t) && Xr(t.defaultValue)) return t.defaultValue;
        if (typeof e == "function") return "";
        if (Array.isArray(e)) {
          const r = e[e.length - 1];
          return typeof r == "function" ? "" : r;
        }
        return e;
      }, "notReadyT"), yA = {
        t: wA,
        ready: !1
      }, SA = a(() => () => {}, "dummySubscribe"), mt = a((e, t = {}) => {
        const {
            i18n: r
          } = t,
          {
            i18n: o,
            defaultNS: n
          } = aK(Tm) || {},
          i = r || o || Bc();
        i && !i.reportNamespaces && (i.reportNamespaces = new sA()), i || Wa(i, "NO_I18NEXT_INSTANCE", "useTranslation: You will need to pass in an i18next instance by using initReactI18next or by passing it via props or context. In monorepo setups, make sure there is only one instance of react-i18next.");
        const c = ux(() => ({
            ...dd(),
            ...i?.options?.react,
            ...t
          }), [i, t]),
          {
            useSuspense: s,
            keyPrefix: m
          } = c,
          l = e || n || i?.options?.defaultNS,
          u = Xr(l) ? [l] : l || ["translation"],
          d = ux(() => u, u);
        i?.reportNamespaces?.addUsedNamespaces?.(d);
        const p = Au(0),
          h = ok(k => {
            if (!i) return SA;
            const {
                bindI18n: A,
                bindI18nStore: M
              } = c,
              R = a(() => {
                p.current += 1, k();
              }, "wrappedCallback");
            return A && i.on(A, R), M && i.store.on(M, R), () => {
              A && A.split(" ").forEach(_ => i.off(_, R)), M && M.split(" ").forEach(_ => i.store.off(_, R));
            };
          }, [i, c]),
          f = Au(),
          g = ok(() => {
            if (!i) return yA;
            const k = !!(i.isInitialized || i.initializedStoreOnce) && d.every(G => ZR(G, i, c)),
              A = t.lng || i.language,
              M = p.current,
              R = f.current;
            if (R && R.ready === k && R.lng === A && R.keyPrefix === m && R.revision === M) return R;
            const B = {
              t: i.getFixedT(A, c.nsMode === "fallback" ? d : d[0], m, {
                scopeNs: d
              }),
              ready: k,
              lng: A,
              keyPrefix: m,
              revision: M
            };
            return f.current = B, B;
          }, [i, d, m, c, t.lng]),
          [x, v] = cK(0),
          {
            t: w,
            ready: y
          } = Ru(h, g, g);
        iK(() => {
          if (i && !y && !s) {
            const k = a(() => v(A => A + 1), "onLoaded");
            t.lng ? Ug(i, t.lng, d, k) : fd(i, d, k);
          }
        }, [i, t.lng, d, y, s, x]);
        const b = i || {},
          C = Au(null),
          I = Au(),
          E = a(k => `${k.language}|${k.resolvedLanguage}|${k.languages?.join(",")}`, "languageKey"),
          S = a(k => {
            const A = Object.getOwnPropertyDescriptors(k);
            A.__original && delete A.__original;
            const M = Object.create(Object.getPrototypeOf(k), A);
            if (!Object.prototype.hasOwnProperty.call(M, "__original")) try {
              Object.defineProperty(M, "__original", {
                value: k,
                writable: !1,
                enumerable: !1,
                configurable: !1
              });
            } catch {}
            return M;
          }, "createI18nWrapper"),
          T = ux(() => {
            const k = b,
              A = k && E(k);
            let M = k;
            k && (C.current && C.current.__original === k ? I.current !== A ? (M = S(k), C.current = M, I.current = A) : M = C.current : (M = S(k), C.current = M, I.current = A));
            const R = !y && !s ? (...B) => (Wa(i, "USE_T_BEFORE_READY", "useTranslation: t was called before ready. When using useSuspense: false, make sure to check the ready flag before using t."), w(...B)) : w,
              _ = [R, M, y];
            return _.t = R, _.i18n = M, _.ready = y, _;
          }, [w, b, y, b.resolvedLanguage, b.language, b.languages]);
        if (i && s && !y) {
          let k = !1;
          try {
            k = !1;
          } catch {}
          throw k && Wa(i, "SUSPENDED_WHILE_LOADING", "useTranslation: suspended while translations are loading (useSuspense is true by default). Add a <Suspense> boundary above this component, or set react.useSuspense: false in the i18next init options. https://react.i18next.com/latest/usetranslation-hook"), new Promise(A => {
            const M = a(() => A(), "onLoaded");
            t.lng ? Ug(i, t.lng, d, M) : fd(i, d, M);
          });
        }
        return T;
      }, "useTranslation");
    }
  }),
  DX = N({
    "withTranslation.js"() {
      Kg(), Hc();
    }
  }),
  LX = N({
    "Translation.js"() {
      Kg();
    }
  });
function CA({
  i18n: e,
  defaultNS: t,
  children: r
}) {
  const o = mK(() => ({
    i18n: e,
    defaultNS: t
  }), [e, t]);
  return sK(Tm.Provider, {
    value: o
  }, r);
}
var FX = N({
    "I18nextProvider.js"() {
      Ni(), a(CA, "I18nextProvider");
    }
  }),
  EA = N({
    "useSSR.js"() {
      Ni(), Hc();
    }
  }),
  VX = N({
    "withSSR.js"() {
      EA(), Ni(), Hc();
    }
  }),
  Wg = N({
    "index.js"() {
      mA(), cA(), OX(), vA(), Kg(), DX(), LX(), FX(), VX(), EA(), Og(), pd(), Em(), mA(), Ni();
    }
  });
function kA(e, t, r) {
  const o = og();
  return VR(e, t, o, {
    bindGlobalReactInstance: !1
  }).catch(n => {
    r ? r(n) : console.error("[i18n] scoped instance init failed", n);
  }), o;
}
var IA = N({
  "init-scoped.js"() {
    PX(), Wg(), ng(), a(kA, "initScopedI18n");
  }
});
function TA(e) {
  const t = new Map();
  return a(async function (o) {
    const n = t.get(o);
    if (n) return n;
    const i = (async () => {
      try {
        return await e(o);
      } catch (c) {
        return console.error("[i18n] Failed to load messages", c), t.delete(o), {};
      }
    })();
    return t.set(o, i), i;
  }, "messageLoader");
}
var BX = N({
    "create-message-loader.js"() {
      a(TA, "createMessageLoader");
    }
  }),
  UX = it({
    "ar-x-fm.json"(e, t) {
      t.exports = {};
    }
  }),
  jX = it({
    "ar.json"(e, t) {
      t.exports = {};
    }
  }),
  HX = it({
    "bg.json"(e, t) {
      t.exports = {};
    }
  }),
  zX = it({
    "bn.json"(e, t) {
      t.exports = {};
    }
  }),
  GX = it({
    "ca.json"(e, t) {
      t.exports = {};
    }
  }),
  KX = it({
    "cs.json"(e, t) {
      t.exports = {};
    }
  }),
  WX = it({
    "da.json"(e, t) {
      t.exports = {};
    }
  }),
  $X = it({
    "de.json"(e, t) {
      t.exports = {};
    }
  }),
  YX = it({
    "el.json"(e, t) {
      t.exports = {};
    }
  }),
  XX = it({
    "en-gb.json"(e, t) {
      t.exports = {};
    }
  }),
  qX = it({
    "en-ss.json"(e, t) {
      t.exports = {};
    }
  }),
  ZX = it({
    "en-xx.json"(e, t) {
      t.exports = {};
    }
  }),
  QX = it({
    "en.json"(e, t) {
      t.exports = {};
    }
  }),
  JX = it({
    "es.json"(e, t) {
      t.exports = {};
    }
  }),
  eq = it({
    "fa.json"(e, t) {
      t.exports = {};
    }
  }),
  tq = it({
    "fi.json"(e, t) {
      t.exports = {};
    }
  }),
  rq = it({
    "fil.json"(e, t) {
      t.exports = {};
    }
  }),
  oq = it({
    "fr.json"(e, t) {
      t.exports = {};
    }
  }),
  nq = it({
    "gu.json"(e, t) {
      t.exports = {};
    }
  }),
  aq = it({
    "he.json"(e, t) {
      t.exports = {};
    }
  }),
  iq = it({
    "hi.json"(e, t) {
      t.exports = {};
    }
  }),
  cq = it({
    "hr.json"(e, t) {
      t.exports = {};
    }
  }),
  sq = it({
    "hu.json"(e, t) {
      t.exports = {};
    }
  }),
  mq = it({
    "id.json"(e, t) {
      t.exports = {};
    }
  }),
  lq = it({
    "it.json"(e, t) {
      t.exports = {};
    }
  }),
  uq = it({
    "ja.json"(e, t) {
      t.exports = {};
    }
  }),
  dq = it({
    "kn.json"(e, t) {
      t.exports = {};
    }
  }),
  pq = it({
    "ko.json"(e, t) {
      t.exports = {};
    }
  }),
  fq = it({
    "mr.json"(e, t) {
      t.exports = {};
    }
  }),
  hq = it({
    "msa.json"(e, t) {
      t.exports = {};
    }
  }),
  xq = it({
    "nl.json"(e, t) {
      t.exports = {};
    }
  }),
  gq = it({
    "no.json"(e, t) {
      t.exports = {};
    }
  }),
  vq = it({
    "pl.json"(e, t) {
      t.exports = {};
    }
  }),
  bq = it({
    "pt.json"(e, t) {
      t.exports = {};
    }
  }),
  wq = it({
    "ro.json"(e, t) {
      t.exports = {};
    }
  }),
  yq = it({
    "ru.json"(e, t) {
      t.exports = {};
    }
  }),
  Sq = it({
    "sk.json"(e, t) {
      t.exports = {};
    }
  }),
  Cq = it({
    "sr.json"(e, t) {
      t.exports = {};
    }
  }),
  Eq = it({
    "sv.json"(e, t) {
      t.exports = {};
    }
  }),
  kq = it({
    "ta.json"(e, t) {
      t.exports = {};
    }
  }),
  Iq = it({
    "th.json"(e, t) {
      t.exports = {};
    }
  }),
  Tq = it({
    "tr.json"(e, t) {
      t.exports = {};
    }
  }),
  Rq = it({
    "uk.json"(e, t) {
      t.exports = {};
    }
  }),
  Aq = it({
    "vi.json"(e, t) {
      t.exports = {};
    }
  }),
  Pq = it({
    "zh-cn.json"(e, t) {
      t.exports = {};
    }
  }),
  Nq = it({
    "zh-tw.json"(e, t) {
      t.exports = {};
    }
  }),
  RA,
  Mq = N({
    'import("../messages/**/*.json") in ../../node_modules/.pnpm/@x-clients+commerce-ui@2.84.0_0cfd6429f79b454d6c7c9c84ce33d36b/node_modules/@x-clients/commerce-ui/dist/i18n.js'() {
      RA = sX({
        "../messages/ar-x-fm.json": () => Promise.resolve().then(() => ct(UX())),
        "../messages/ar.json": () => Promise.resolve().then(() => ct(jX())),
        "../messages/bg.json": () => Promise.resolve().then(() => ct(HX())),
        "../messages/bn.json": () => Promise.resolve().then(() => ct(zX())),
        "../messages/ca.json": () => Promise.resolve().then(() => ct(GX())),
        "../messages/cs.json": () => Promise.resolve().then(() => ct(KX())),
        "../messages/da.json": () => Promise.resolve().then(() => ct(WX())),
        "../messages/de.json": () => Promise.resolve().then(() => ct($X())),
        "../messages/el.json": () => Promise.resolve().then(() => ct(YX())),
        "../messages/en-gb.json": () => Promise.resolve().then(() => ct(XX())),
        "../messages/en-ss.json": () => Promise.resolve().then(() => ct(qX())),
        "../messages/en-xx.json": () => Promise.resolve().then(() => ct(ZX())),
        "../messages/en.json": () => Promise.resolve().then(() => ct(QX())),
        "../messages/es.json": () => Promise.resolve().then(() => ct(JX())),
        "../messages/fa.json": () => Promise.resolve().then(() => ct(eq())),
        "../messages/fi.json": () => Promise.resolve().then(() => ct(tq())),
        "../messages/fil.json": () => Promise.resolve().then(() => ct(rq())),
        "../messages/fr.json": () => Promise.resolve().then(() => ct(oq())),
        "../messages/gu.json": () => Promise.resolve().then(() => ct(nq())),
        "../messages/he.json": () => Promise.resolve().then(() => ct(aq())),
        "../messages/hi.json": () => Promise.resolve().then(() => ct(iq())),
        "../messages/hr.json": () => Promise.resolve().then(() => ct(cq())),
        "../messages/hu.json": () => Promise.resolve().then(() => ct(sq())),
        "../messages/id.json": () => Promise.resolve().then(() => ct(mq())),
        "../messages/it.json": () => Promise.resolve().then(() => ct(lq())),
        "../messages/ja.json": () => Promise.resolve().then(() => ct(uq())),
        "../messages/kn.json": () => Promise.resolve().then(() => ct(dq())),
        "../messages/ko.json": () => Promise.resolve().then(() => ct(pq())),
        "../messages/mr.json": () => Promise.resolve().then(() => ct(fq())),
        "../messages/msa.json": () => Promise.resolve().then(() => ct(hq())),
        "../messages/nl.json": () => Promise.resolve().then(() => ct(xq())),
        "../messages/no.json": () => Promise.resolve().then(() => ct(gq())),
        "../messages/pl.json": () => Promise.resolve().then(() => ct(vq())),
        "../messages/pt.json": () => Promise.resolve().then(() => ct(bq())),
        "../messages/ro.json": () => Promise.resolve().then(() => ct(wq())),
        "../messages/ru.json": () => Promise.resolve().then(() => ct(yq())),
        "../messages/sk.json": () => Promise.resolve().then(() => ct(Sq())),
        "../messages/sr.json": () => Promise.resolve().then(() => ct(Cq())),
        "../messages/sv.json": () => Promise.resolve().then(() => ct(Eq())),
        "../messages/ta.json": () => Promise.resolve().then(() => ct(kq())),
        "../messages/th.json": () => Promise.resolve().then(() => ct(Iq())),
        "../messages/tr.json": () => Promise.resolve().then(() => ct(Tq())),
        "../messages/uk.json": () => Promise.resolve().then(() => ct(Rq())),
        "../messages/vi.json": () => Promise.resolve().then(() => ct(Aq())),
        "../messages/zh-cn.json": () => Promise.resolve().then(() => ct(Pq())),
        "../messages/zh-tw.json": () => Promise.resolve().then(() => ct(Nq()))
      });
    }
  });
function AA(e) {
  return PA(e);
}
function $g(e) {
  const t = vd.get(e);
  if (t) return t;
  const {
      promise: r,
      resolve: o
    } = Promise.withResolvers(),
    n = kA(e, AA, c => {
      vd.delete(e), o(), console.error("[commerce-ui] i18n init failed", c);
    });
  n.on("initialized", a(function () {
    o();
  }, "markReady"));
  const i = {
    instance: n,
    ready: r
  };
  return vd.set(e, i), i;
}
var PA,
  vd,
  NA = N({
    "i18n.js"() {
      IA(), BX(), Mq(), PA = TA(e => RA(`../messages/${e}.json`).then(t => t.default)), a(AA, "loadMessages"), vd = new Map(), a($g, "getCommerceI18n");
    }
  });
function Yg() {
  let e;
  return {
    pick(t) {
      return e ?? t;
    },
    replaceFailed(t, r) {
      (e === void 0 || e === t) && (e = lK(r));
    }
  };
}
var _q = N({
  "payment-collectors.js"() {
    a(Yg, "createCollectorSlot");
  }
});
function MA({
  sink: e,
  source: t,
  host: r,
  onError: o
}) {
  let n = crypto.randomUUID(),
    i,
    c,
    s = r;
  return {
    get fid() {
      return n;
    },
    track(m) {
      try {
        e.track({
          catalogVersion: c?.catalogVersion,
          entrypoint: i,
          fid: n,
          hostApp: s?.app,
          hostAppVersion: s?.appVersion,
          hostClient: s?.client,
          hostPlatform: s?.platform,
          packageVersion: _A,
          personalized: c?.personalized,
          schemaVersion: 1,
          source: t,
          ...m
        });
      } catch (l) {
        o?.(l);
      }
    },
    startJourney(m) {
      n = m?.fid ?? crypto.randomUUID(), i = m?.entrypoint;
    },
    setCatalogContext(m) {
      c = m;
    },
    setHostContext(m) {
      s = m;
    }
  };
}
var _A,
  Oq = N({
    "analytics.js"() {
      _A = "3.61.1", a(MA, "createCommerceEventTracker");
    }
  });
function OA({
  client: e,
  addressSuggestions: t,
  checkoutAccess: r,
  checkoutAccessContent: o,
  checkoutAccessNavigation: n,
  legacySubscriptions: i,
  locale: c,
  navigate: s,
  analytics: m,
  journey: l,
  stripePublishableKey: u,
  migrationNoticeEnabled: d = !1,
  migrateOnWebAddress: p,
  redirectPaymentMethodsEnabled: h = !1,
  applePayManagementUrl: f,
  onSwitchAccount: g,
  extraPlanFeatures: x,
  planFootnote: v,
  planCardNote: w,
  migrationReview: y,
  checkoutConsent: b,
  children: C
}) {
  const [{
      tracker: I,
      host: E,
      paymentCollectors: S,
      reportedDroppedPrices: T,
      reportedPaywallViews: k,
      reportedOfferExposures: A,
      legacyHostRereads: M
    }] = fK(a(function () {
      const G = m && "tracker" in m ? m.tracker : MA(m ?? {
        sink: DA,
        source: "unconfigured"
      });
      return l !== void 0 && G.startJourney(l), {
        tracker: G,
        host: m && !("tracker" in m) ? m.host : void 0,
        paymentCollectors: {
          stripe: Yg(),
          paypal: Yg()
        },
        reportedDroppedPrices: new Set(),
        reportedPaywallViews: new Map(),
        reportedOfferExposures: new Set(),
        legacyHostRereads: new Map()
      };
    }, "createInitialContext")),
    R = pK(() => ({
      addressSuggestions: t,
      applePayManagementUrl: f,
      checkoutAccess: r,
      checkoutAccessContent: o,
      checkoutAccessNavigation: n,
      checkoutConsent: b,
      client: e,
      declineCardRetryEnabled: !0,
      extraPlanFeatures: x,
      host: E,
      legacyHostRereads: M,
      legacySubscriptions: i,
      locale: c,
      migrateOnWebAddress: p,
      migrationNoticeEnabled: d,
      migrationReview: y,
      navigate: s,
      onSwitchAccount: g,
      paymentCollectors: S,
      planCardNote: w,
      planFootnote: v,
      redirectPaymentMethodsEnabled: h,
      reportedDroppedPrices: T,
      reportedOfferExposures: A,
      reportedPaywallViews: k,
      stripePublishableKey: u,
      tracker: I
    }), [e, t, r, o, n, i, c, s, S, T, k, A, M, I, E, u, d, p, h, f, g, x, v, w, y, b]),
    _ = $g(c).instance;
  return nk(Xg.Provider, {
    value: R,
    children: nk(CA, {
      i18n: _,
      children: C
    })
  });
}
function jt() {
  const e = dK(Xg);
  if (!e) throw new Error("useCommerce requires a <CommerceProvider> ancestor");
  return e;
}