function mLh(t, e) {
  return ((e || vLh).jsx ? gLh : fLh).test(t);
}
var fLh,
  gLh,
  vLh,
  S61 = L({
    "index.js"() {
      E(), fLh = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u, gLh = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u, vLh = {};
    }
  });
function V6r(t) {
  return typeof t == "object" ? t.type === "text" ? _Lh(t.value) : !1 : _Lh(t);
}
function _Lh(t) {
  return t.replace(bLh, "") === "";
}
var bLh,
  K6r = L({
    "index.js"() {
      E(), bLh = /[ \t\n\f\r]/g;
    }
  }),
  Ujt,
  k61 = L({
    "index7.js"() {
      "use strict";

      E(), Ujt = {};
    }
  });
function w61() {
  if (yLh) return Cma;
  yLh = 1;
  var t = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,
    e = /\n/g,
    n = /^\s*/,
    i = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,
    r = /^:\s*/,
    s = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,
    o = /^[;\s]*/,
    a = /^\s+|\s+$/g,
    l = `
`,
    c = "/",
    u = "*",
    d = "",
    h = "comment",
    p = "declaration";
  Cma = function (g, _) {
    if (typeof g != "string") throw new TypeError("First argument must be a string");
    if (!g) return [];
    _ = _ || {};
    var b = 1,
      y = 1;
    function S(j) {
      var $ = j.match(e);
      $ && (b += $.length);
      var H = j.lastIndexOf(l);
      y = ~H ? j.length - H : y + j.length;
    }
    function k() {
      var j = {
        line: b,
        column: y
      };
      return function ($) {
        return $.position = new w(j), P(), $;
      };
    }
    function w(j) {
      this.start = j, this.end = {
        line: b,
        column: y
      }, this.source = _.source;
    }
    w.prototype.content = g;
    var T = [];
    function I(j) {
      var $ = new Error(_.source + ":" + b + ":" + y + ": " + j);
      if ($.reason = j, $.filename = _.source, $.line = b, $.column = y, $.source = g, _.silent) T.push($);else throw $;
    }
    function A(j) {
      var $ = j.exec(g);
      if ($) {
        var H = $[0];
        return S(H), g = g.slice(H.length), $;
      }
    }
    function P() {
      A(n);
    }
    function M(j) {
      var $;
      for (j = j || []; $ = N();) $ !== !1 && j.push($);
      return j;
    }
    function N() {
      var j = k();
      if (!(c != g.charAt(0) || u != g.charAt(1))) {
        for (var $ = 2; d != g.charAt($) && (u != g.charAt($) || c != g.charAt($ + 1));) ++$;
        if ($ += 2, d === g.charAt($ - 1)) return I("End of comment missing");
        var H = g.slice(2, $ - 2);
        return y += 2, S(H), g = g.slice($), y += 2, j({
          type: h,
          comment: H
        });
      }
    }
    function O() {
      var j = k(),
        $ = A(i);
      if ($) {
        if (N(), !A(r)) return I("property missing ':'");
        var H = A(s),
          W = j({
            type: p,
            property: f($[0].replace(t, d)),
            value: H ? f(H[0].replace(t, d)) : d
          });
        return A(o), W;
      }
    }
    function U() {
      var j = [];
      M(j);
      for (var $; $ = O();) $ !== !1 && (j.push($), M(j));
      return j;
    }
    return P(), U();
  };
  function f(g) {
    return g ? g.replace(a, d) : d;
  }
  return Cma;
}
var Cma,
  yLh,
  C61 = L({
    "index.js"() {
      E(), GY();
    }
  });
function T61() {
  if (SLh) return Ujt;
  SLh = 1;
  var t = Ujt && Ujt.__importDefault || function (i) {
    return i && i.__esModule ? i : {
      default: i
    };
  };
  Object.defineProperty(Ujt, "__esModule", {
    value: !0
  }), Ujt.default = n;
  var e = t(w61());
  function n(i, r) {
    var s = null;
    if (!i || typeof i != "string") return s;
    var o = (0, e.default)(i),
      a = typeof r == "function";
    return o.forEach(function (l) {
      if (l.type === "declaration") {
        var c = l.property,
          u = l.value;
        a ? r(c, u, l) : u && (s = s || {}, s[c] = u);
      }
    }), s;
  }
  return Ujt;
}
var SLh,
  E61 = L({
    "index.js"() {
      E(), GY(), k61(), C61();
    }
  }),
  kLh,
  Tma,
  I61 = L({
    "index6.js"() {
      "use strict";

      E(), GY(), E61(), kLh = T61(), Tma = M3r(kLh);
    }
  }),
  wLh = {};
fa(wLh, {
  default: () => CLh
});
var CLh,
  x61 = L({
    "index.js"() {
      E(), I61(), CLh = Tma.default || Tma;
    }
  }),
  TLh,
  A61 = L({
    "index5.js"() {
      "use strict";

      E(), x61(), GY(), TLh = Q01(wLh);
    }
  }),
  ySn,
  R61 = L({
    "utilities.js"() {
      "use strict";

      E(), ySn = {};
    }
  });
function P61() {
  if (ELh) return ySn;
  ELh = 1, Object.defineProperty(ySn, "__esModule", {
    value: !0
  }), ySn.camelCase = void 0;
  var t = /^--[a-zA-Z0-9_-]+$/,
    e = /-([a-z])/g,
    n = /^[^-]+$/,
    i = /^-(webkit|moz|ms|o|khtml)-/,
    r = /^-(ms)-/,
    s = function (c) {
      return !c || n.test(c) || t.test(c);
    },
    o = function (c, u) {
      return u.toUpperCase();
    },
    a = function (c, u) {
      return "".concat(u, "-");
    },
    l = function (c, u) {
      return u === void 0 && (u = {}), s(c) ? c : (c = c.toLowerCase(), u.reactCompat ? c = c.replace(r, a) : c = c.replace(i, a), c.replace(e, o));
    };
  return ySn.camelCase = l, ySn;
}
var ELh,
  M61 = L({
    "utilities.js"() {
      E(), GY(), R61();
    }
  });
function D61() {
  if (ILh) return Smi;
  ILh = 1;
  var t = Smi && Smi.__importDefault || function (r) {
      return r && r.__esModule ? r : {
        default: r
      };
    },
    e = t(TLh),
    n = P61();
  function i(r, s) {
    var o = {};
    return !r || typeof r != "string" || (0, e.default)(r, function (a, l) {
      a && l && (o[(0, n.camelCase)(a, s)] = l);
    }), o;
  }
  return i.default = i, Smi = i, Smi;
}
var Smi,
  ILh,
  N61 = L({
    "index.js"() {
      E(), GY(), A61(), M61();
    }
  }),
  xLh,
  ALh,
  L61 = L({
    "index3.js"() {
      "use strict";

      E(), GY(), N61(), xLh = D61(), ALh = M3r(xLh);
    }
  });
function kmi(t) {
  return !t || typeof t != "object" ? "" : "position" in t || "type" in t ? RLh(t.position) : "start" in t || "end" in t ? RLh(t) : "line" in t || "column" in t ? Ema(t) : "";
}
function Ema(t) {
  return PLh(t && t.line) + ":" + PLh(t && t.column);
}
function RLh(t) {
  return Ema(t && t.start) + "-" + Ema(t && t.end);
}
function PLh(t) {
  return t && typeof t == "number" ? t : 1;
}
var MLh = L({
    "index.js"() {
      E();
    }
  }),
  Sne,
  DLh = L({
    "index.js"() {
      E(), MLh(), Sne = class extends Error {
        constructor(t, e, n) {
          super(), typeof e == "string" && (n = e, e = void 0);
          let i = "",
            r = {},
            s = !1;
          if (e && ("line" in e && "column" in e ? r = {
            place: e
          } : "start" in e && "end" in e ? r = {
            place: e
          } : "type" in e ? r = {
            ancestors: [e],
            place: e.position
          } : r = {
            ...e
          }), typeof t == "string" ? i = t : !r.cause && t && (s = !0, i = t.message, r.cause = t), !r.ruleId && !r.source && typeof n == "string") {
            const a = n.indexOf(":");
            a === -1 ? r.ruleId = n : (r.source = n.slice(0, a), r.ruleId = n.slice(a + 1));
          }
          if (!r.place && r.ancestors && r.ancestors) {
            const a = r.ancestors[r.ancestors.length - 1];
            a && (r.place = a.position);
          }
          const o = r.place && "start" in r.place ? r.place.start : r.place;
          this.ancestors = r.ancestors || void 0, this.cause = r.cause || void 0, this.column = o ? o.column : void 0, this.fatal = void 0, this.file, this.message = i, this.line = o ? o.line : void 0, this.name = kmi(r.place) || "1:1", this.place = r.place || void 0, this.reason = this.message, this.ruleId = r.ruleId || void 0, this.source = r.source || void 0, this.stack = s && r.cause && typeof r.cause.stack == "string" ? r.cause.stack : "", this.actual, this.expected, this.note, this.url;
        }
      }, Sne.prototype.file = "", Sne.prototype.name = "", Sne.prototype.reason = "", Sne.prototype.message = "", Sne.prototype.stack = "", Sne.prototype.column = void 0, Sne.prototype.line = void 0, Sne.prototype.ancestors = void 0, Sne.prototype.cause = void 0, Sne.prototype.fatal = void 0, Sne.prototype.place = void 0, Sne.prototype.ruleId = void 0, Sne.prototype.source = void 0;
    }
  });
function O61(t, e) {
  if (!e || e.Fragment === void 0) throw new TypeError("Expected `Fragment` in options");
  const n = e.filePath || void 0;
  let i;
  if (e.development) {
    if (typeof e.jsxDEV != "function") throw new TypeError("Expected `jsxDEV` in options when `development: true`");
    i = G61(n, e.jsxDEV);
  } else {
    if (typeof e.jsx != "function") throw new TypeError("Expected `jsx` in production options");
    if (typeof e.jsxs != "function") throw new TypeError("Expected `jsxs` in production options");
    i = W61(n, e.jsx, e.jsxs);
  }
  const r = {
      Fragment: e.Fragment,
      ancestors: [],
      components: e.components || {},
      create: i,
      elementAttributeNameCase: e.elementAttributeNameCase || "react",
      evaluater: e.createEvaluater ? e.createEvaluater() : void 0,
      filePath: n,
      ignoreInvalidStyle: e.ignoreInvalidStyle || !1,
      passKeys: e.passKeys !== !1,
      passNode: e.passNode || !1,
      schema: e.space === "svg" ? u5e : Njt,
      stylePropertyNameCase: e.stylePropertyNameCase || "dom",
      tableCellAlignToStyle: e.tableCellAlignToStyle !== !1
    },
    s = NLh(r, t, void 0);
  return s && typeof s != "string" ? s : r.create(t, r.Fragment, {
    children: s || void 0
  }, void 0);
}
function NLh(t, e, n) {
  if (e.type === "element") return F61(t, e, n);
  if (e.type === "mdxFlowExpression" || e.type === "mdxTextExpression") return B61(t, e);
  if (e.type === "mdxJsxFlowElement" || e.type === "mdxJsxTextElement") return j61(t, e, n);
  if (e.type === "mdxjsEsm") return U61(t, e);
  if (e.type === "root") return $61(t, e, n);
  if (e.type === "text") return H61(t, e);
}
function F61(t, e, n) {
  const i = t.schema;
  let r = i;
  e.tagName.toLowerCase() === "svg" && i.space === "html" && (r = u5e, t.schema = r), t.ancestors.push(e);
  const s = OLh(t, e.tagName, !1),
    o = q61(t, e);
  let a = xma(t, e);
  return ULh.has(e.tagName) && (a = a.filter(function (l) {
    return typeof l == "string" ? !V6r(l) : !0;
  })), LLh(t, o, s, e), Ima(o, a), t.ancestors.pop(), t.schema = i, t.create(e, s, o, n);
}
function B61(t, e) {
  if (e.data && e.data.estree && t.evaluater) {
    const i = e.data.estree.body[0];
    return i.type, t.evaluater.evaluateExpression(i.expression);
  }
  wmi(t, e.position);
}
function U61(t, e) {
  if (e.data && e.data.estree && t.evaluater) return t.evaluater.evaluateProgram(e.data.estree);
  wmi(t, e.position);
}
function j61(t, e, n) {
  const i = t.schema;
  let r = i;
  e.name === "svg" && i.space === "html" && (r = u5e, t.schema = r), t.ancestors.push(e);
  const s = e.name === null ? t.Fragment : OLh(t, e.name, !0),
    o = z61(t, e),
    a = xma(t, e);
  return LLh(t, o, s, e), Ima(o, a), t.ancestors.pop(), t.schema = i, t.create(e, s, o, n);
}
function $61(t, e, n) {
  const i = {};
  return Ima(i, xma(t, e)), t.create(e, t.Fragment, i, n);
}
function H61(t, e) {
  return e.value;
}
function LLh(t, e, n, i) {
  typeof n != "string" && n !== t.Fragment && t.passNode && (e.node = i);
}
function Ima(t, e) {
  if (e.length > 0) {
    const n = e.length > 1 ? e : e[0];
    n && (t.children = n);
  }
}
function W61(t, e, n) {
  return i;
  function i(r, s, o, a) {
    const c = Array.isArray(o.children) ? n : e;
    return a ? c(s, o, a) : c(s, o);
  }
}
function G61(t, e) {
  return n;
  function n(i, r, s, o) {
    const a = Array.isArray(s.children),
      l = p5e(i);
    return e(r, s, o, a, {
      columnNumber: l ? l.column - 1 : void 0,
      fileName: t,
      lineNumber: l ? l.line : void 0
    }, void 0);
  }
}
function q61(t, e) {
  const n = {};
  let i, r;
  for (r in e.properties) if (r !== "children" && Y6r.call(e.properties, r)) {
    const s = V61(t, r, e.properties[r]);
    if (s) {
      const [o, a] = s;
      t.tableCellAlignToStyle && o === "align" && typeof a == "string" && jLh.has(e.tagName) ? i = a : n[o] = a;
    }
  }
  if (i) {
    const s = n.style || (n.style = {});
    s[t.stylePropertyNameCase === "css" ? "text-align" : "textAlign"] = i;
  }
  return n;
}
function z61(t, e) {
  const n = {};
  for (const i of e.attributes) if (i.type === "mdxJsxExpressionAttribute") {
    if (i.data && i.data.estree && t.evaluater) {
      const s = i.data.estree.body[0];
      s.type;
      const o = s.expression;
      o.type;
      const a = o.properties[0];
      a.type, Object.assign(n, t.evaluater.evaluateExpression(a.argument));
    } else wmi(t, e.position);
  } else {
    const r = i.name;
    let s;
    if (i.value && typeof i.value == "object") {
      if (i.value.data && i.value.data.estree && t.evaluater) {
        const a = i.value.data.estree.body[0];
        a.type, s = t.evaluater.evaluateExpression(a.expression);
      } else wmi(t, e.position);
    } else s = i.value === null ? !0 : i.value;
    n[r] = s;
  }
  return n;
}
function xma(t, e) {
  const n = [];
  let i = -1;
  const r = t.passKeys ? new Map() : FLh;
  for (; ++i < e.children.length;) {
    const s = e.children[i];
    let o;
    if (t.passKeys) {
      const l = s.type === "element" ? s.tagName : s.type === "mdxJsxFlowElement" || s.type === "mdxJsxTextElement" ? s.name : void 0;
      if (l) {
        const c = r.get(l) || 0;
        o = l + "-" + c, r.set(l, c + 1);
      }
    }
    const a = NLh(t, s, o);
    a !== void 0 && n.push(a);
  }
  return n;
}
function V61(t, e, n) {
  const i = Xpi(t.schema, e);
  if (!(n == null || typeof n == "number" && Number.isNaN(n))) {
    if (Array.isArray(n) && (n = i.commaSeparated ? Lha(n) : Fha(n)), i.property === "style") {
      let r = typeof n == "object" ? n : K61(t, String(n));
      return t.stylePropertyNameCase === "css" && (r = Y61(r)), ["style", r];
    }
    return [t.elementAttributeNameCase === "react" && i.space ? lPh[i.property] || i.property : i.attribute, n];
  }
}
function K61(t, e) {
  try {
    return ALh(e, {
      reactCompat: !0
    });
  } catch (n) {
    if (t.ignoreInvalidStyle) return {};
    const i = n,
      r = new Sne("Cannot parse `style` attribute", {
        ancestors: t.ancestors,
        cause: i,
        ruleId: "style",
        source: "hast-util-to-jsx-runtime"
      });
    throw r.file = t.filePath || void 0, r.url = Ama + "#cannot-parse-style-attribute", r;
  }
}
function OLh(t, e, n) {
  let i;
  if (!n) i = {
    type: "Literal",
    value: e
  };else if (e.includes(".")) {
    const r = e.split(".");
    let s = -1,
      o;
    for (; ++s < r.length;) {
      const a = mLh(r[s]) ? {
        type: "Identifier",
        name: r[s]
      } : {
        type: "Literal",
        value: r[s]
      };
      o = o ? {
        type: "MemberExpression",
        object: o,
        property: a,
        computed: !!(s && a.type === "Literal"),
        optional: !1
      } : a;
    }
    i = o;
  } else i = mLh(e) && !/^[a-z]/.test(e) ? {
    type: "Identifier",
    name: e
  } : {
    type: "Literal",
    value: e
  };
  if (i.type === "Literal") {
    const r = i.value;
    return Y6r.call(t.components, r) ? t.components[r] : r;
  }
  if (t.evaluater) return t.evaluater.evaluateExpression(i);
  wmi(t);
}
function wmi(t, e) {
  const n = new Sne("Cannot handle MDX estrees without `createEvaluater`", {
    ancestors: t.ancestors,
    place: e,
    ruleId: "mdx-estree",
    source: "hast-util-to-jsx-runtime"
  });
  throw n.file = t.filePath || void 0, n.url = Ama + "#cannot-handle-mdx-estrees-without-createevaluater", n;
}
function Y61(t) {
  const e = {};
  let n;
  for (n in t) Y6r.call(t, n) && (e[X61(n)] = t[n]);
  return e;
}
function X61(t) {
  let e = t.replace(BLh, Q61);
  return e.slice(0, 3) === "ms-" && (e = "-" + e), e;
}
function Q61(t) {
  return "-" + t.toLowerCase();
}
var Y6r,
  FLh,
  BLh,
  ULh,
  jLh,
  Ama,
  Z61 = L({
    "index.js"() {
      E(), c6r(), wWe(), aSn(), u6r(), L61(), K6r(), umi(), Qpi(), iP1(), DLh(), S61(), Y6r = {}.hasOwnProperty, FLh = new Map(), BLh = /[A-Z]/g, ULh = new Set(["table", "tbody", "thead", "tfoot", "tr"]), jLh = new Set(["td", "th"]), Ama = "https://github.com/syntax-tree/hast-util-to-jsx-runtime";
    }
  }),
  X6r,
  J61 = L({
    "index.js"() {
      E(), X6r = {
        action: ["form"],
        cite: ["blockquote", "del", "ins", "q"],
        data: ["object"],
        formAction: ["button", "input"],
        href: ["a", "area", "base", "link"],
        icon: ["menuitem"],
        itemId: null,
        manifest: ["html"],
        ping: ["a", "area"],
        poster: ["video"],
        src: ["audio", "embed", "iframe", "img", "input", "script", "source", "track", "video"]
      };
    }
  });
function e51(t) {
  const e = t.attempt(this.parser.constructs.contentInitial, i, r);
  let n;
  return e;
  function i(a) {
    if (a === null) {
      t.consume(a);
      return;
    }
    return t.enter("lineEnding"), t.consume(a), t.exit("lineEnding"), uT(t, e, "linePrefix");
  }
  function r(a) {
    return t.enter("paragraph"), s(a);
  }
  function s(a) {
    const l = t.enter("chunkText", {
      contentType: "text",
      previous: n
    });
    return n && (n.next = l), n = l, o(a);
  }
  function o(a) {
    if (a === null) {
      t.exit("chunkText"), t.exit("paragraph"), t.consume(a);
      return;
    }
    return N_(a) ? (t.consume(a), t.exit("chunkText"), s) : (t.consume(a), o);
  }
}
var $Lh,
  t51 = L({
    "content.js"() {
      E(), HW(), mR(), $Lh = {
        tokenize: e51
      };
    }
  });
function n51(t) {
  const e = this,
    n = [];
  let i = 0,
    r,
    s,
    o;
  return a;
  function a(S) {
    if (i < n.length) {
      const k = n[i];
      return e.containerState = k[1], t.attempt(k[0].continuation, l, c)(S);
    }
    return c(S);
  }
  function l(S) {
    if (i++, e.containerState._closeFlow) {
      e.containerState._closeFlow = void 0, r && y();
      const k = e.events.length;
      let w = k,
        T;
      for (; w--;) if (e.events[w][0] === "exit" && e.events[w][1].type === "chunkFlow") {
        T = e.events[w][1].end;
        break;
      }
      b(i);
      let I = k;
      for (; I < e.events.length;) e.events[I][1].end = {
        ...T
      }, I++;
      return q0e(e.events, w + 1, 0, e.events.slice(k)), e.events.length = I, c(S);
    }
    return a(S);
  }
  function c(S) {
    if (i === n.length) {
      if (!r) return h(S);
      if (r.currentConstruct && r.currentConstruct.concrete) return f(S);
      e.interrupt = !!(r.currentConstruct && !r._gfmTableDynamicInterruptHack);
    }
    return e.containerState = {}, t.check(Rma, u, d)(S);
  }
  function u(S) {
    return r && y(), b(i), h(S);
  }
  function d(S) {
    return e.parser.lazy[e.now().line] = i !== n.length, o = e.now().offset, f(S);
  }
  function h(S) {
    return e.containerState = {}, t.attempt(Rma, p, f)(S);
  }
  function p(S) {
    return i++, n.push([e.currentConstruct, e.containerState]), h(S);
  }
  function f(S) {
    if (S === null) {
      r && y(), b(0), t.consume(S);
      return;
    }
    return r = r || e.parser.flow(e.now()), t.enter("chunkFlow", {
      _tokenizer: r,
      contentType: "flow",
      previous: s
    }), g(S);
  }
  function g(S) {
    if (S === null) {
      _(t.exit("chunkFlow"), !0), b(0), t.consume(S);
      return;
    }
    return N_(S) ? (t.consume(S), _(t.exit("chunkFlow")), i = 0, e.interrupt = void 0, a) : (t.consume(S), g);
  }
  function _(S, k) {
    const w = e.sliceStream(S);
    if (k && w.push(null), S.previous = s, s && (s.next = S), s = S, r.defineSkip(S.start), r.write(w), e.parser.lazy[S.start.line]) {
      let T = r.events.length;
      for (; T--;) if (r.events[T][1].start.offset < o && (!r.events[T][1].end || r.events[T][1].end.offset > o)) return;
      const I = e.events.length;
      let A = I,
        P,
        M;
      for (; A--;) if (e.events[A][0] === "exit" && e.events[A][1].type === "chunkFlow") {
        if (P) {
          M = e.events[A][1].end;
          break;
        }
        P = !0;
      }
      for (b(i), T = I; T < e.events.length;) e.events[T][1].end = {
        ...M
      }, T++;
      q0e(e.events, A + 1, 0, e.events.slice(I)), e.events.length = T;
    }
  }
  function b(S) {
    let k = n.length;
    for (; k-- > S;) {
      const w = n[k];
      e.containerState = w[1], w[0].exit.call(e, t);
    }
    n.length = S;
  }
  function y() {
    r.write([null]), s = void 0, r = void 0, e.containerState._closeFlow = void 0;
  }
}
function i51(t, e, n) {
  return uT(t, t.attempt(this.parser.constructs.document, e, n), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
}
var HLh,
  Rma,
  r51 = L({
    "document.js"() {
      E(), HW(), mR(), mkt(), HLh = {
        tokenize: n51
      }, Rma = {
        tokenize: i51
      };
    }
  });
function s51(t) {
  const e = this,
    n = t.attempt(gSn, i, t.attempt(this.parser.constructs.flowInitial, r, uT(t, t.attempt(this.parser.constructs.flow, r, t.attempt(WDh, r)), "linePrefix")));
  return n;
  function i(s) {
    if (s === null) {
      t.consume(s);
      return;
    }
    return t.enter("lineEndingBlank"), t.consume(s), t.exit("lineEndingBlank"), e.currentConstruct = void 0, n;
  }
  function r(s) {
    if (s === null) {
      t.consume(s);
      return;
    }
    return t.enter("lineEnding"), t.consume(s), t.exit("lineEnding"), e.currentConstruct = void 0, n;
  }
}
var WLh,
  o51 = L({
    "flow.js"() {
      E(), HW(), L6r(), cO1(), WLh = {
        tokenize: s51
      };
    }
  });
function GLh(t) {
  return {
    resolveAll: qLh(t === "text" ? a51 : void 0),
    tokenize: e
  };
  function e(n) {
    const i = this,
      r = this.parser.constructs[t],
      s = n.attempt(r, o, a);
    return o;
    function o(u) {
      return c(u) ? s(u) : a(u);
    }
    function a(u) {
      if (u === null) {
        n.consume(u);
        return;
      }
      return n.enter("data"), n.consume(u), l;
    }
    function l(u) {
      return c(u) ? (n.exit("data"), s(u)) : (n.consume(u), l);
    }
    function c(u) {
      if (u === null) return !0;
      const d = r[u];
      let h = -1;
      if (d) for (; ++h < d.length;) {
        const p = d[h];
        if (!p.previous || p.previous.call(i, i.previous)) return !0;
      }
      return !1;
    }
  }
}
function qLh(t) {
  return e;
  function e(n, i) {
    let r = -1,
      s;
    for (; ++r <= n.length;) s === void 0 ? n[r] && n[r][1].type === "data" && (s = r, r++) : (!n[r] || n[r][1].type !== "data") && (r !== s + 2 && (n[s][1].end = n[r - 1][1].end, n.splice(s + 2, r - s - 2), r = s + 2), s = void 0);
    return t ? t(n, i) : n;
  }
}
function a51(t, e) {
  let n = 0;
  for (; ++n <= t.length;) if ((n === t.length || t[n][1].type === "lineEnding") && t[n - 1][1].type === "data") {
    const i = t[n - 1][1],
      r = e.sliceStream(i);
    let s = r.length,
      o = -1,
      a = 0,
      l;
    for (; s--;) {
      const c = r[s];
      if (typeof c == "string") {
        for (o = c.length; c.charCodeAt(o - 1) === 32;) a++, o--;
        if (o) break;
        o = -1;
      } else if (c === -2) l = !0, a++;else if (c !== -1) {
        s++;
        break;
      }
    }
    if (e._contentTypeTextTrailing && n === t.length && (a = 0), a) {
      const c = {
        type: n === t.length || l || a < 2 ? "lineSuffix" : "hardBreakTrailing",
        start: {
          _bufferIndex: s ? o : i.start._bufferIndex + o,
          _index: i.start._index + s,
          line: i.end.line,
          column: i.end.column - a,
          offset: i.end.offset - a
        },
        end: {
          ...i.end
        }
      };
      i.end = {
        ...c.start
      }, i.start.offset === i.end.offset ? Object.assign(i, c) : (t.splice(n, 0, ["enter", c, e], ["exit", c, e]), n += 2);
    }
    n++;
  }
  return t;
}
var zLh,
  VLh,
  KLh,
  YLh = L({
    "text.js"() {
      E(), zLh = {
        resolveAll: qLh()
      }, VLh = GLh("string"), KLh = GLh("text");
    }
  }),
  XLh = {};
fa(XLh, {
  attentionMarkers: () => rOh,
  contentInitial: () => ZLh,
  disable: () => sOh,
  document: () => QLh,
  flow: () => eOh,
  flowInitial: () => JLh,
  insideSpan: () => iOh,
  string: () => tOh,
  text: () => nOh
});
var QLh,
  ZLh,
  JLh,
  eOh,
  tOh,
  nOh,
  iOh,
  rOh,
  sOh,
  l51 = L({
    "constructs.js"() {
      E(), YLh(), WL1(), WO1(), hO1(), JL1(), XL1(), h3h(), zO1(), kO1(), vO1(), qL1(), VL1(), iO1(), OL1(), Qpa(), mO1(), NO1(), BL1(), CO1(), MO1(), OO1(), QLh = {
        42: Mhe,
        43: Mhe,
        45: Mhe,
        48: Mhe,
        49: Mhe,
        50: Mhe,
        51: Mhe,
        52: Mhe,
        53: Mhe,
        54: Mhe,
        55: Mhe,
        56: Mhe,
        57: Mhe,
        62: qpa
      }, ZLh = {
        91: ZDh
      }, JLh = {
        [-2]: O6r,
        [-1]: O6r,
        32: O6r
      }, eOh = {
        35: t3h,
        42: _mi,
        45: [Zpa, _mi],
        60: i3h,
        61: Zpa,
        95: _mi,
        96: Ypa,
        126: Ypa
      }, tOh = {
        38: Vpa,
        92: zpa
      }, nOh = {
        [-5]: U6r,
        [-4]: U6r,
        [-3]: U6r,
        33: u3h,
        38: Vpa,
        42: N6r,
        60: [FDh, o3h],
        91: d3h,
        92: [e3h, zpa],
        93: B6r,
        95: N6r,
        96: UDh
      }, iOh = {
        null: [N6r, zLh]
      }, rOh = {
        null: [42, 95]
      }, sOh = {
        null: []
      };
    }
  });
function c51(t, e, n) {
  let i = {
    _bufferIndex: -1,
    _index: 0,
    line: n && n.line || 1,
    column: n && n.column || 1,
    offset: n && n.offset || 0
  };
  const r = {},
    s = [];
  let o = [],
    a = [],
    l = !0;
  const c = {
      attempt: P(I),
      check: P(A),
      consume: k,
      enter: w,
      exit: T,
      interrupt: P(A, {
        interrupt: !0
      })
    },
    u = {
      code: null,
      containerState: {},
      defineSkip: b,
      events: [],
      now: _,
      parser: t,
      previous: null,
      sliceSerialize: f,
      sliceStream: g,
      write: p
    };
  let d = e.tokenize.call(u, c),
    h;
  return e.resolveAll && s.push(e), u;
  function p(U) {
    return o = n2e(o, U), y(), o[o.length - 1] !== null ? [] : (M(e, 0), u.events = M6r(s, u.events, u), u.events);
  }
  function f(U, j) {
    return d51(g(U), j);
  }
  function g(U) {
    return u51(o, U);
  }
  function _() {
    const {
      _bufferIndex: U,
      _index: j,
      line: $,
      column: H,
      offset: W
    } = i;
    return {
      _bufferIndex: U,
      _index: j,
      line: $,
      column: H,
      offset: W
    };
  }
  function b(U) {
    r[U.line] = U.column, O();
  }
  function y() {
    let U;
    for (; i._index < o.length;) {
      const j = o[i._index];
      if (typeof j == "string") for (U = i._index, i._bufferIndex < 0 && (i._bufferIndex = 0); i._index === U && i._bufferIndex < j.length;) S(j.charCodeAt(i._bufferIndex));else S(j);
    }
  }
  function S(U) {
    l = void 0, h = U, d = d(U);
  }
  function k(U) {
    N_(U) ? (i.line++, i.column = 1, i.offset += U === -3 ? 2 : 1, O()) : U !== -1 && (i.column++, i.offset++), i._bufferIndex < 0 ? i._index++ : (i._bufferIndex++, i._bufferIndex === o[i._index].length && (i._bufferIndex = -1, i._index++)), u.previous = U, l = !0;
  }
  function w(U, j) {
    const $ = j || {};
    return $.type = U, $.start = _(), u.events.push(["enter", $, u]), a.push($), $;
  }
  function T(U) {
    const j = a.pop();
    return j.end = _(), u.events.push(["exit", j, u]), j;
  }
  function I(U, j) {
    M(U, j.from);
  }
  function A(U, j) {
    j.restore();
  }
  function P(U, j) {
    return $;
    function $(H, W, z) {
      let K, G, Y, Q;
      return Array.isArray(H) ? ee(H) : "tokenize" in H ? ee([H]) : X(H);
      function X(se) {
        return oe;
        function oe(le) {
          const ce = le !== null && se[le],
            ae = le !== null && se.null,
            de = [...(Array.isArray(ce) ? ce : ce ? [ce] : []), ...(Array.isArray(ae) ? ae : ae ? [ae] : [])];
          return ee(de)(le);
        }
      }
      function ee(se) {
        return K = se, G = 0, se.length === 0 ? z : te(se[G]);
      }
      function te(se) {
        return oe;
        function oe(le) {
          return Q = N(), Y = se, se.partial || (u.currentConstruct = se), se.name && u.parser.constructs.disable.null.includes(se.name) ? re(le) : se.tokenize.call(j ? Object.assign(Object.create(u), j) : u, c, ie, re)(le);
        }
      }
      function ie(se) {
        return l = !0, U(Y, Q), W;
      }
      function re(se) {
        return l = !0, Q.restore(), ++G < K.length ? te(K[G]) : z;
      }
    }
  }
  function M(U, j) {
    U.resolveAll && !s.includes(U) && s.push(U), U.resolve && q0e(u.events, j, u.events.length - j, U.resolve(u.events.slice(j), u)), U.resolveTo && (u.events = U.resolveTo(u.events, u));
  }
  function N() {
    const U = _(),
      j = u.previous,
      $ = u.currentConstruct,
      H = u.events.length,
      W = Array.from(a);
    return {
      from: H,
      restore: z
    };
    function z() {
      i = U, u.previous = j, u.currentConstruct = $, u.events.length = H, a = W, O();
    }
  }
  function O() {
    i.line in r && i.column < 2 && (i.column = r[i.line], i.offset += r[i.line] - 1);
  }
}
function u51(t, e) {
  const n = e.start._index,
    i = e.start._bufferIndex,
    r = e.end._index,
    s = e.end._bufferIndex;
  let o;
  if (n === r) o = [t[n].slice(i, s)];else {
    if (o = t.slice(n, r), i > -1) {
      const a = o[0];
      typeof a == "string" ? o[0] = a.slice(i) : o.shift();
    }
    s > 0 && o.push(t[r].slice(0, s));
  }
  return o;
}
function d51(t, e) {
  let n = -1;
  const i = [];
  let r;
  for (; ++n < t.length;) {
    const s = t[n];
    let o;
    if (typeof s == "string") o = s;else switch (s) {
      case -5:
        {
          o = "\r";
          break;
        }
      case -4:
        {
          o = `
`;
          break;
        }
      case -3:
        {
          o = `\r
`;
          break;
        }
      case -2:
        {
          o = e ? " " : "	";
          break;
        }
      case -1:
        {
          if (!e && r) continue;
          o = " ";
          break;
        }
      default:
        o = String.fromCharCode(s);
    }
    r = s === -2, i.push(o);
  }
  return i.join("");
}
var h51 = L({
  "create-tokenizer.js"() {
    E(), mR(), mkt(), D6r();
  }
});
function p51(t) {
  const i = {
    constructs: ADh([XLh, ...((t || {}).extensions || [])]),
    content: r($Lh),
    defined: [],
    document: r(HLh),
    flow: r(WLh),
    lazy: {},
    string: r(VLh),
    text: r(KLh)
  };
  return i;
  function r(s) {
    return o;
    function o(a) {
      return c51(i, s, a);
    }
  }
}
var m51 = L({
  "parse.js"() {
    E(), RDh(), t51(), r51(), o51(), YLh(), l51(), h51();
  }
});
function f51(t) {
  for (; !$Dh(t););
  return t;
}
var g51 = L({
  "postprocess.js"() {
    E(), HDh();
  }
});
function v51() {
  let t = 1,
    e = "",
    n = !0,
    i;
  return r;
  function r(s, o, a) {
    const l = [];
    let c, u, d, h, p;
    for (s = e + (typeof s == "string" ? s.toString() : new TextDecoder(o || void 0).decode(s)), d = 0, e = "", n && (s.charCodeAt(0) === 65279 && d++, n = void 0); d < s.length;) {
      if (Pma.lastIndex = d, c = Pma.exec(s), h = c && c.index !== void 0 ? c.index : s.length, p = s.charCodeAt(h), !c) {
        e = s.slice(d);
        break;
      }
      if (p === 10 && d === h && i) l.push(-3), i = void 0;else switch (i && (l.push(-5), i = void 0), d < h && (l.push(s.slice(d, h)), t += h - d), p) {
        case 0:
          {
            l.push(65533), t++;
            break;
          }
        case 9:
          {
            for (u = Math.ceil(t / 4) * 4, l.push(-2); t++ < u;) l.push(-1);
            break;
          }
        case 10:
          {
            l.push(-4), t = 1;
            break;
          }
        default:
          i = !0, t = 1;
      }
      d = h + 1;
    }
    return a && (i && l.push(-5), e && l.push(e), l.push(null)), l;
  }
}
var Pma,
  _51 = L({
    "preprocess.js"() {
      E(), Pma = /[\0\t\n\r]/g;
    }
  });
function b51(t, e, n) {
  return typeof e != "string" && (n = e, e = void 0), y51(n)(f51(p51(n).document().write(v51()(t, e, !0))));
}