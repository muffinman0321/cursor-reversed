function GDl(e, t) {
  return ((t || qDl).jsx ? VDl : jDl).test(e);
}
var jDl,
  VDl,
  qDl,
  Skf = W({
    "index.js"() {
      I(), jDl = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u, VDl = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u, qDl = {};
    }
  });
function dPi(e) {
  return typeof e == "object" ? e.type === "text" ? zDl(e.value) : !1 : zDl(e);
}
function zDl(e) {
  return e.replace(KDl, "") === "";
}
var KDl,
  hPi = W({
    "index.js"() {
      I(), KDl = /[ \t\n\f\r]/g;
    }
  }),
  bbt,
  kkf = W({
    "index7.js"() {
      "use strict";

      I(), bbt = {};
    }
  });
function wkf() {
  if (YDl) return q1s;
  YDl = 1;
  var e = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,
    t = /\n/g,
    n = /^\s*/,
    i = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,
    r = /^:\s*/,
    s = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,
    o = /^[;\s]*/,
    a = /^\s+|\s+$/g,
    c = `
`,
    l = "/",
    u = "*",
    h = "",
    p = "comment",
    g = "declaration";
  q1s = function (v, b) {
    if (typeof v != "string") throw new TypeError("First argument must be a string");
    if (!v) return [];
    b = b || {};
    var y = 1,
      w = 1;
    function E(j) {
      var q = j.match(t);
      q && (y += q.length);
      var z = j.lastIndexOf(c);
      w = ~z ? j.length - z : w + j.length;
    }
    function x() {
      var j = {
        line: y,
        column: w
      };
      return function (q) {
        return q.position = new A(j), O(), q;
      };
    }
    function A(j) {
      this.start = j, this.end = {
        line: y,
        column: w
      }, this.source = b.source;
    }
    A.prototype.content = v;
    var M = [];
    function D(j) {
      var q = new Error(b.source + ":" + y + ":" + w + ": " + j);
      if (q.reason = j, q.filename = b.source, q.line = y, q.column = w, q.source = v, b.silent) M.push(q);else throw q;
    }
    function L(j) {
      var q = j.exec(v);
      if (q) {
        var z = q[0];
        return E(z), v = v.slice(z.length), q;
      }
    }
    function O() {
      L(n);
    }
    function F(j) {
      var q;
      for (j = j || []; q = H();) q !== !1 && j.push(q);
      return j;
    }
    function H() {
      var j = x();
      if (!(l != v.charAt(0) || u != v.charAt(1))) {
        for (var q = 2; h != v.charAt(q) && (u != v.charAt(q) || l != v.charAt(q + 1));) ++q;
        if (q += 2, h === v.charAt(q - 1)) return D("End of comment missing");
        var z = v.slice(2, q - 2);
        return w += 2, E(z), v = v.slice(q), w += 2, j({
          type: p,
          comment: z
        });
      }
    }
    function B() {
      var j = x(),
        q = L(i);
      if (q) {
        if (H(), !L(r)) return D("property missing ':'");
        var z = L(s),
          Y = j({
            type: g,
            property: f(q[0].replace(e, h)),
            value: z ? f(z[0].replace(e, h)) : h
          });
        return L(o), Y;
      }
    }
    function G() {
      var j = [];
      F(j);
      for (var q; q = B();) q !== !1 && (j.push(q), F(j));
      return j;
    }
    return O(), G();
  };
  function f(v) {
    return v ? v.replace(a, h) : h;
  }
  return q1s;
}
var q1s,
  YDl,
  Ckf = W({
    "index.js"() {
      I(), N$();
    }
  });
function Tkf() {
  if (XDl) return bbt;
  XDl = 1;
  var e = bbt && bbt.__importDefault || function (i) {
    return i && i.__esModule ? i : {
      default: i
    };
  };
  Object.defineProperty(bbt, "__esModule", {
    value: !0
  }), bbt.default = n;
  var t = e(wkf());
  function n(i, r) {
    var s = null;
    if (!i || typeof i != "string") return s;
    var o = (0, t.default)(i),
      a = typeof r == "function";
    return o.forEach(function (c) {
      if (c.type === "declaration") {
        var l = c.property,
          u = c.value;
        a ? r(l, u, c) : u && (s = s || {}, s[l] = u);
      }
    }), s;
  }
  return bbt;
}
var XDl,
  Ekf = W({
    "index.js"() {
      I(), N$(), kkf(), Ckf();
    }
  }),
  ZDl,
  z1s,
  Ikf = W({
    "index6.js"() {
      "use strict";

      I(), N$(), Ekf(), ZDl = Tkf(), z1s = Yxi(ZDl);
    }
  }),
  QDl = {};
rc(QDl, {
  default: () => JDl
});
var JDl,
  xkf = W({
    "index.js"() {
      I(), Ikf(), JDl = z1s.default || z1s;
    }
  }),
  ePl,
  Akf = W({
    "index5.js"() {
      "use strict";

      I(), xkf(), N$(), ePl = dsf(QDl);
    }
  }),
  uUt,
  Rkf = W({
    "utilities.js"() {
      "use strict";

      I(), uUt = {};
    }
  });
function Mkf() {
  if (tPl) return uUt;
  tPl = 1, Object.defineProperty(uUt, "__esModule", {
    value: !0
  }), uUt.camelCase = void 0;
  var e = /^--[a-zA-Z0-9_-]+$/,
    t = /-([a-z])/g,
    n = /^[^-]+$/,
    i = /^-(webkit|moz|ms|o|khtml)-/,
    r = /^-(ms)-/,
    s = function (l) {
      return !l || n.test(l) || e.test(l);
    },
    o = function (l, u) {
      return u.toUpperCase();
    },
    a = function (l, u) {
      return "".concat(u, "-");
    },
    c = function (l, u) {
      return u === void 0 && (u = {}), s(l) ? l : (l = l.toLowerCase(), u.reactCompat ? l = l.replace(r, a) : l = l.replace(i, a), l.replace(t, o));
    };
  return uUt.camelCase = c, uUt;
}
var tPl,
  Dkf = W({
    "utilities.js"() {
      I(), N$(), Rkf();
    }
  });
function Pkf() {
  if (nPl) return NTn;
  nPl = 1;
  var e = NTn && NTn.__importDefault || function (r) {
      return r && r.__esModule ? r : {
        default: r
      };
    },
    t = e(ePl),
    n = Mkf();
  function i(r, s) {
    var o = {};
    return !r || typeof r != "string" || (0, t.default)(r, function (a, c) {
      a && c && (o[(0, n.camelCase)(a, s)] = c);
    }), o;
  }
  return i.default = i, NTn = i, NTn;
}
var NTn,
  nPl,
  Lkf = W({
    "index.js"() {
      I(), N$(), Akf(), Dkf();
    }
  }),
  iPl,
  rPl,
  Nkf = W({
    "index3.js"() {
      "use strict";

      I(), N$(), Lkf(), iPl = Pkf(), rPl = Yxi(iPl);
    }
  });
function OTn(e) {
  return !e || typeof e != "object" ? "" : "position" in e || "type" in e ? sPl(e.position) : "start" in e || "end" in e ? sPl(e) : "line" in e || "column" in e ? K1s(e) : "";
}
function K1s(e) {
  return oPl(e && e.line) + ":" + oPl(e && e.column);
}
function sPl(e) {
  return K1s(e && e.start) + "-" + K1s(e && e.end);
}
function oPl(e) {
  return e && typeof e == "number" ? e : 1;
}
var aPl = W({
    "index.js"() {
      I();
    }
  }),
  aq,
  cPl = W({
    "index.js"() {
      I(), aPl(), aq = class extends Error {
        constructor(e, t, n) {
          super(), typeof t == "string" && (n = t, t = void 0);
          let i = "",
            r = {},
            s = !1;
          if (t && ("line" in t && "column" in t ? r = {
            place: t
          } : "start" in t && "end" in t ? r = {
            place: t
          } : "type" in t ? r = {
            ancestors: [t],
            place: t.position
          } : r = {
            ...t
          }), typeof e == "string" ? i = e : !r.cause && e && (s = !0, i = e.message, r.cause = e), !r.ruleId && !r.source && typeof n == "string") {
            const a = n.indexOf(":");
            a === -1 ? r.ruleId = n : (r.source = n.slice(0, a), r.ruleId = n.slice(a + 1));
          }
          if (!r.place && r.ancestors && r.ancestors) {
            const a = r.ancestors[r.ancestors.length - 1];
            a && (r.place = a.position);
          }
          const o = r.place && "start" in r.place ? r.place.start : r.place;
          this.ancestors = r.ancestors || void 0, this.cause = r.cause || void 0, this.column = o ? o.column : void 0, this.fatal = void 0, this.file, this.message = i, this.line = o ? o.line : void 0, this.name = OTn(r.place) || "1:1", this.place = r.place || void 0, this.reason = this.message, this.ruleId = r.ruleId || void 0, this.source = r.source || void 0, this.stack = s && r.cause && typeof r.cause.stack == "string" ? r.cause.stack : "", this.actual, this.expected, this.note, this.url;
        }
      }, aq.prototype.file = "", aq.prototype.name = "", aq.prototype.reason = "", aq.prototype.message = "", aq.prototype.stack = "", aq.prototype.column = void 0, aq.prototype.line = void 0, aq.prototype.ancestors = void 0, aq.prototype.cause = void 0, aq.prototype.fatal = void 0, aq.prototype.place = void 0, aq.prototype.ruleId = void 0, aq.prototype.source = void 0;
    }
  });
function Okf(e, t) {
  if (!t || t.Fragment === void 0) throw new TypeError("Expected `Fragment` in options");
  const n = t.filePath || void 0;
  let i;
  if (t.development) {
    if (typeof t.jsxDEV != "function") throw new TypeError("Expected `jsxDEV` in options when `development: true`");
    i = jkf(n, t.jsxDEV);
  } else {
    if (typeof t.jsx != "function") throw new TypeError("Expected `jsx` in production options");
    if (typeof t.jsxs != "function") throw new TypeError("Expected `jsxs` in production options");
    i = Gkf(n, t.jsx, t.jsxs);
  }
  const r = {
      Fragment: t.Fragment,
      ancestors: [],
      components: t.components || {},
      create: i,
      elementAttributeNameCase: t.elementAttributeNameCase || "react",
      evaluater: t.createEvaluater ? t.createEvaluater() : void 0,
      filePath: n,
      ignoreInvalidStyle: t.ignoreInvalidStyle || !1,
      passKeys: t.passKeys !== !1,
      passNode: t.passNode || !1,
      schema: t.space === "svg" ? G0e : mbt,
      stylePropertyNameCase: t.stylePropertyNameCase || "dom",
      tableCellAlignToStyle: t.tableCellAlignToStyle !== !1
    },
    s = lPl(r, e, void 0);
  return s && typeof s != "string" ? s : r.create(e, r.Fragment, {
    children: s || void 0
  }, void 0);
}
function lPl(e, t, n) {
  if (t.type === "element") return Fkf(e, t, n);
  if (t.type === "mdxFlowExpression" || t.type === "mdxTextExpression") return Bkf(e, t);
  if (t.type === "mdxJsxFlowElement" || t.type === "mdxJsxTextElement") return $kf(e, t, n);
  if (t.type === "mdxjsEsm") return Ukf(e, t);
  if (t.type === "root") return Hkf(e, t, n);
  if (t.type === "text") return Wkf(e, t);
}
function Fkf(e, t, n) {
  const i = e.schema;
  let r = i;
  t.tagName.toLowerCase() === "svg" && i.space === "html" && (r = G0e, e.schema = r), e.ancestors.push(t);
  const s = dPl(e, t.tagName, !1),
    o = Vkf(e, t);
  let a = X1s(e, t);
  return mPl.has(t.tagName) && (a = a.filter(function (c) {
    return typeof c == "string" ? !dPi(c) : !0;
  })), uPl(e, o, s, t), Y1s(o, a), e.ancestors.pop(), e.schema = i, e.create(t, s, o, n);
}
function Bkf(e, t) {
  if (t.data && t.data.estree && e.evaluater) {
    const i = t.data.estree.body[0];
    return i.type, e.evaluater.evaluateExpression(i.expression);
  }
  FTn(e, t.position);
}
function Ukf(e, t) {
  if (t.data && t.data.estree && e.evaluater) return e.evaluater.evaluateProgram(t.data.estree);
  FTn(e, t.position);
}
function $kf(e, t, n) {
  const i = e.schema;
  let r = i;
  t.name === "svg" && i.space === "html" && (r = G0e, e.schema = r), e.ancestors.push(t);
  const s = t.name === null ? e.Fragment : dPl(e, t.name, !0),
    o = qkf(e, t),
    a = X1s(e, t);
  return uPl(e, o, s, t), Y1s(o, a), e.ancestors.pop(), e.schema = i, e.create(t, s, o, n);
}
function Hkf(e, t, n) {
  const i = {};
  return Y1s(i, X1s(e, t)), e.create(t, e.Fragment, i, n);
}
function Wkf(e, t) {
  return t.value;
}
function uPl(e, t, n, i) {
  typeof n != "string" && n !== e.Fragment && e.passNode && (t.node = i);
}
function Y1s(e, t) {
  if (t.length > 0) {
    const n = t.length > 1 ? t : t[0];
    n && (e.children = n);
  }
}
function Gkf(e, t, n) {
  return i;
  function i(r, s, o, a) {
    const l = Array.isArray(o.children) ? n : t;
    return a ? l(s, o, a) : l(s, o);
  }
}
function jkf(e, t) {
  return n;
  function n(i, r, s, o) {
    const a = Array.isArray(s.children),
      c = q0e(i);
    return t(r, s, o, a, {
      columnNumber: c ? c.column - 1 : void 0,
      fileName: e,
      lineNumber: c ? c.line : void 0
    }, void 0);
  }
}
function Vkf(e, t) {
  const n = {};
  let i, r;
  for (r in t.properties) if (r !== "children" && pPi.call(t.properties, r)) {
    const s = zkf(e, r, t.properties[r]);
    if (s) {
      const [o, a] = s;
      e.tableCellAlignToStyle && o === "align" && typeof a == "string" && gPl.has(t.tagName) ? i = a : n[o] = a;
    }
  }
  if (i) {
    const s = n.style || (n.style = {});
    s[e.stylePropertyNameCase === "css" ? "text-align" : "textAlign"] = i;
  }
  return n;
}
function qkf(e, t) {
  const n = {};
  for (const i of t.attributes) if (i.type === "mdxJsxExpressionAttribute") {
    if (i.data && i.data.estree && e.evaluater) {
      const s = i.data.estree.body[0];
      s.type;
      const o = s.expression;
      o.type;
      const a = o.properties[0];
      a.type, Object.assign(n, e.evaluater.evaluateExpression(a.argument));
    } else FTn(e, t.position);
  } else {
    const r = i.name;
    let s;
    if (i.value && typeof i.value == "object") {
      if (i.value.data && i.value.data.estree && e.evaluater) {
        const a = i.value.data.estree.body[0];
        a.type, s = e.evaluater.evaluateExpression(a.expression);
      } else FTn(e, t.position);
    } else s = i.value === null ? !0 : i.value;
    n[r] = s;
  }
  return n;
}
function X1s(e, t) {
  const n = [];
  let i = -1;
  const r = e.passKeys ? new Map() : hPl;
  for (; ++i < t.children.length;) {
    const s = t.children[i];
    let o;
    if (e.passKeys) {
      const c = s.type === "element" ? s.tagName : s.type === "mdxJsxFlowElement" || s.type === "mdxJsxTextElement" ? s.name : void 0;
      if (c) {
        const l = r.get(c) || 0;
        o = c + "-" + l, r.set(c, l + 1);
      }
    }
    const a = lPl(e, s, o);
    a !== void 0 && n.push(a);
  }
  return n;
}
function zkf(e, t, n) {
  const i = uTn(e.schema, t);
  if (!(n == null || typeof n == "number" && Number.isNaN(n))) {
    if (Array.isArray(n) && (n = i.commaSeparated ? i0s(n) : s0s(n)), i.property === "style") {
      let r = typeof n == "object" ? n : Kkf(e, String(n));
      return e.stylePropertyNameCase === "css" && (r = Ykf(r)), ["style", r];
    }
    return [e.elementAttributeNameCase === "react" && i.space ? FIl[i.property] || i.property : i.attribute, n];
  }
}
function Kkf(e, t) {
  try {
    return rPl(t, {
      reactCompat: !0
    });
  } catch (n) {
    if (e.ignoreInvalidStyle) return {};
    const i = n,
      r = new aq("Cannot parse `style` attribute", {
        ancestors: e.ancestors,
        cause: i,
        ruleId: "style",
        source: "hast-util-to-jsx-runtime"
      });
    throw r.file = e.filePath || void 0, r.url = Z1s + "#cannot-parse-style-attribute", r;
  }
}
function dPl(e, t, n) {
  let i;
  if (!n) i = {
    type: "Literal",
    value: t
  };else if (t.includes(".")) {
    const r = t.split(".");
    let s = -1,
      o;
    for (; ++s < r.length;) {
      const a = GDl(r[s]) ? {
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
  } else i = GDl(t) && !/^[a-z]/.test(t) ? {
    type: "Identifier",
    name: t
  } : {
    type: "Literal",
    value: t
  };
  if (i.type === "Literal") {
    const r = i.value;
    return pPi.call(e.components, r) ? e.components[r] : r;
  }
  if (e.evaluater) return e.evaluater.evaluateExpression(i);
  FTn(e);
}
function FTn(e, t) {
  const n = new aq("Cannot handle MDX estrees without `createEvaluater`", {
    ancestors: e.ancestors,
    place: t,
    ruleId: "mdx-estree",
    source: "hast-util-to-jsx-runtime"
  });
  throw n.file = e.filePath || void 0, n.url = Z1s + "#cannot-handle-mdx-estrees-without-createevaluater", n;
}
function Ykf(e) {
  const t = {};
  let n;
  for (n in e) pPi.call(e, n) && (t[Xkf(n)] = e[n]);
  return t;
}
function Xkf(e) {
  let t = e.replace(pPl, Zkf);
  return t.slice(0, 3) === "ms-" && (t = "-" + t), t;
}
function Zkf(e) {
  return "-" + e.toLowerCase();
}
var pPi,
  hPl,
  pPl,
  mPl,
  gPl,
  Z1s,
  Qkf = W({
    "index.js"() {
      I(), IDi(), FDe(), Z4t(), xDi(), Nkf(), hPi(), CTn(), dTn(), igf(), cPl(), Skf(), pPi = {}.hasOwnProperty, hPl = new Map(), pPl = /[A-Z]/g, mPl = new Set(["table", "tbody", "thead", "tfoot", "tr"]), gPl = new Set(["td", "th"]), Z1s = "https://github.com/syntax-tree/hast-util-to-jsx-runtime";
    }
  }),
  mPi,
  Jkf = W({
    "index.js"() {
      I(), mPi = {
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
function ewf(e) {
  const t = e.attempt(this.parser.constructs.contentInitial, i, r);
  let n;
  return t;
  function i(a) {
    if (a === null) {
      e.consume(a);
      return;
    }
    return e.enter("lineEnding"), e.consume(a), e.exit("lineEnding"), fw(e, t, "linePrefix");
  }
  function r(a) {
    return e.enter("paragraph"), s(a);
  }
  function s(a) {
    const c = e.enter("chunkText", {
      contentType: "text",
      previous: n
    });
    return n && (n.next = c), n = c, o(a);
  }
  function o(a) {
    if (a === null) {
      e.exit("chunkText"), e.exit("paragraph"), e.consume(a);
      return;
    }
    return af(a) ? (e.consume(a), e.exit("chunkText"), s) : (e.consume(a), o);
  }
}
var fPl,
  twf = W({
    "content.js"() {
      I(), G6(), tE(), fPl = {
        tokenize: ewf
      };
    }
  });
function nwf(e) {
  const t = this,
    n = [];
  let i = 0,
    r,
    s,
    o;
  return a;
  function a(E) {
    if (i < n.length) {
      const x = n[i];
      return t.containerState = x[1], e.attempt(x[0].continuation, c, l)(E);
    }
    return l(E);
  }
  function c(E) {
    if (i++, t.containerState._closeFlow) {
      t.containerState._closeFlow = void 0, r && w();
      const x = t.events.length;
      let A = x,
        M;
      for (; A--;) if (t.events[A][0] === "exit" && t.events[A][1].type === "chunkFlow") {
        M = t.events[A][1].end;
        break;
      }
      y(i);
      let D = x;
      for (; D < t.events.length;) t.events[D][1].end = {
        ...M
      }, D++;
      return ade(t.events, A + 1, 0, t.events.slice(x)), t.events.length = D, l(E);
    }
    return a(E);
  }
  function l(E) {
    if (i === n.length) {
      if (!r) return p(E);
      if (r.currentConstruct && r.currentConstruct.concrete) return f(E);
      t.interrupt = !!(r.currentConstruct && !r._gfmTableDynamicInterruptHack);
    }
    return t.containerState = {}, e.check(Q1s, u, h)(E);
  }
  function u(E) {
    return r && w(), y(i), p(E);
  }
  function h(E) {
    return t.parser.lazy[t.now().line] = i !== n.length, o = t.now().offset, f(E);
  }
  function p(E) {
    return t.containerState = {}, e.attempt(Q1s, g, f)(E);
  }
  function g(E) {
    return i++, n.push([t.currentConstruct, t.containerState]), p(E);
  }
  function f(E) {
    if (E === null) {
      r && w(), y(0), e.consume(E);
      return;
    }
    return r = r || t.parser.flow(t.now()), e.enter("chunkFlow", {
      _tokenizer: r,
      contentType: "flow",
      previous: s
    }), v(E);
  }
  function v(E) {
    if (E === null) {
      b(e.exit("chunkFlow"), !0), y(0), e.consume(E);
      return;
    }
    return af(E) ? (e.consume(E), b(e.exit("chunkFlow")), i = 0, t.interrupt = void 0, a) : (e.consume(E), v);
  }
  function b(E, x) {
    const A = t.sliceStream(E);
    if (x && A.push(null), E.previous = s, s && (s.next = E), s = E, r.defineSkip(E.start), r.write(A), t.parser.lazy[E.start.line]) {
      let M = r.events.length;
      for (; M--;) if (r.events[M][1].start.offset < o && (!r.events[M][1].end || r.events[M][1].end.offset > o)) return;
      const D = t.events.length;
      let L = D,
        O,
        F;
      for (; L--;) if (t.events[L][0] === "exit" && t.events[L][1].type === "chunkFlow") {
        if (O) {
          F = t.events[L][1].end;
          break;
        }
        O = !0;
      }
      for (y(i), M = D; M < t.events.length;) t.events[M][1].end = {
        ...F
      }, M++;
      ade(t.events, L + 1, 0, t.events.slice(D)), t.events.length = M;
    }
  }
  function y(E) {
    let x = n.length;
    for (; x-- > E;) {
      const A = n[x];
      t.containerState = A[1], A[0].exit.call(t, e);
    }
    n.length = E;
  }
  function w() {
    r.write([null]), s = void 0, r = void 0, t.containerState._closeFlow = void 0;
  }
}
function iwf(e, t, n) {
  return fw(e, e.attempt(this.parser.constructs.document, t, n), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
}
var vPl,
  Q1s,
  rwf = W({
    "document.js"() {
      I(), G6(), tE(), ZZe(), vPl = {
        tokenize: nwf
      }, Q1s = {
        tokenize: iwf
      };
    }
  });
function swf(e) {
  const t = this,
    n = e.attempt(oUt, i, e.attempt(this.parser.constructs.flowInitial, r, fw(e, e.attempt(this.parser.constructs.flow, r, e.attempt(_Rl, r)), "linePrefix")));
  return n;
  function i(s) {
    if (s === null) {
      e.consume(s);
      return;
    }
    return e.enter("lineEndingBlank"), e.consume(s), e.exit("lineEndingBlank"), t.currentConstruct = void 0, n;
  }
  function r(s) {
    if (s === null) {
      e.consume(s);
      return;
    }
    return e.enter("lineEnding"), e.consume(s), e.exit("lineEnding"), t.currentConstruct = void 0, n;
  }
}
var _Pl,
  owf = W({
    "flow.js"() {
      I(), G6(), JDi(), lSf(), _Pl = {
        tokenize: swf
      };
    }
  });
function bPl(e) {
  return {
    resolveAll: yPl(e === "text" ? awf : void 0),
    tokenize: t
  };
  function t(n) {
    const i = this,
      r = this.parser.constructs[e],
      s = n.attempt(r, o, a);
    return o;
    function o(u) {
      return l(u) ? s(u) : a(u);
    }
    function a(u) {
      if (u === null) {
        n.consume(u);
        return;
      }
      return n.enter("data"), n.consume(u), c;
    }
    function c(u) {
      return l(u) ? (n.exit("data"), s(u)) : (n.consume(u), c);
    }
    function l(u) {
      if (u === null) return !0;
      const h = r[u];
      let p = -1;
      if (h) for (; ++p < h.length;) {
        const g = h[p];
        if (!g.previous || g.previous.call(i, i.previous)) return !0;
      }
      return !1;
    }
  }
}
function yPl(e) {
  return t;
  function t(n, i) {
    let r = -1,
      s;
    for (; ++r <= n.length;) s === void 0 ? n[r] && n[r][1].type === "data" && (s = r, r++) : (!n[r] || n[r][1].type !== "data") && (r !== s + 2 && (n[s][1].end = n[r - 1][1].end, n.splice(s + 2, r - s - 2), r = s + 2), s = void 0);
    return e ? e(n, i) : n;
  }
}
function awf(e, t) {
  let n = 0;
  for (; ++n <= e.length;) if ((n === e.length || e[n][1].type === "lineEnding") && e[n - 1][1].type === "data") {
    const i = e[n - 1][1],
      r = t.sliceStream(i);
    let s = r.length,
      o = -1,
      a = 0,
      c;
    for (; s--;) {
      const l = r[s];
      if (typeof l == "string") {
        for (o = l.length; l.charCodeAt(o - 1) === 32;) a++, o--;
        if (o) break;
        o = -1;
      } else if (l === -2) c = !0, a++;else if (l !== -1) {
        s++;
        break;
      }
    }
    if (t._contentTypeTextTrailing && n === e.length && (a = 0), a) {
      const l = {
        type: n === e.length || c || a < 2 ? "lineSuffix" : "hardBreakTrailing",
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
        ...l.start
      }, i.start.offset === i.end.offset ? Object.assign(i, l) : (e.splice(n, 0, ["enter", l, t], ["exit", l, t]), n += 2);
    }
    n++;
  }
  return e;
}
var SPl,
  kPl,
  wPl,
  CPl = W({
    "text.js"() {
      I(), SPl = {
        resolveAll: yPl()
      }, kPl = bPl("string"), wPl = bPl("text");
    }
  }),
  TPl = {};
rc(TPl, {
  attentionMarkers: () => PPl,
  contentInitial: () => IPl,
  disable: () => LPl,
  document: () => EPl,
  flow: () => APl,
  flowInitial: () => xPl,
  insideSpan: () => DPl,
  string: () => RPl,
  text: () => MPl
});
var EPl,
  IPl,
  xPl,
  APl,
  RPl,
  MPl,
  DPl,
  PPl,
  LPl,
  cwf = W({
    "constructs.js"() {
      I(), CPl(), Gyf(), GSf(), hSf(), Jyf(), Xyf(), HRl(), qSf(), kSf(), vSf(), Vyf(), zyf(), iSf(), Oyf(), b1s(), mSf(), LSf(), Byf(), CSf(), DSf(), OSf(), EPl = {
        42: jee,
        43: jee,
        45: jee,
        48: jee,
        49: jee,
        50: jee,
        51: jee,
        52: jee,
        53: jee,
        54: jee,
        55: jee,
        56: jee,
        57: jee,
        62: p1s
      }, IPl = {
        91: IRl
      }, xPl = {
        [-2]: ePi,
        [-1]: ePi,
        32: ePi
      }, APl = {
        35: RRl,
        42: DTn,
        45: [y1s, DTn],
        60: DRl,
        61: y1s,
        95: DTn,
        96: v1s,
        126: v1s
      }, RPl = {
        38: g1s,
        92: m1s
      }, MPl = {
        [-5]: iPi,
        [-4]: iPi,
        [-3]: iPi,
        33: URl,
        38: g1s,
        42: QDi,
        60: [hRl, NRl],
        91: $Rl,
        92: [ARl, m1s],
        93: nPi,
        95: QDi,
        96: mRl
      }, DPl = {
        null: [QDi, SPl]
      }, PPl = {
        null: [42, 95]
      }, LPl = {
        null: []
      };
    }
  });
function lwf(e, t, n) {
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
    c = !0;
  const l = {
      attempt: O(D),
      check: O(L),
      consume: x,
      enter: A,
      exit: M,
      interrupt: O(L, {
        interrupt: !0
      })
    },
    u = {
      code: null,
      containerState: {},
      defineSkip: y,
      events: [],
      now: b,
      parser: e,
      previous: null,
      sliceSerialize: f,
      sliceStream: v,
      write: g
    };
  let h = t.tokenize.call(u, l),
    p;
  return t.resolveAll && s.push(t), u;
  function g(G) {
    return o = v_e(o, G), w(), o[o.length - 1] !== null ? [] : (F(t, 0), u.events = XDi(s, u.events, u), u.events);
  }
  function f(G, j) {
    return dwf(v(G), j);
  }
  function v(G) {
    return uwf(o, G);
  }
  function b() {
    const {
      _bufferIndex: G,
      _index: j,
      line: q,
      column: z,
      offset: Y
    } = i;
    return {
      _bufferIndex: G,
      _index: j,
      line: q,
      column: z,
      offset: Y
    };
  }
  function y(G) {
    r[G.line] = G.column, B();
  }
  function w() {
    let G;
    for (; i._index < o.length;) {
      const j = o[i._index];
      if (typeof j == "string") for (G = i._index, i._bufferIndex < 0 && (i._bufferIndex = 0); i._index === G && i._bufferIndex < j.length;) E(j.charCodeAt(i._bufferIndex));else E(j);
    }
  }
  function E(G) {
    c = void 0, p = G, h = h(G);
  }
  function x(G) {
    af(G) ? (i.line++, i.column = 1, i.offset += G === -3 ? 2 : 1, B()) : G !== -1 && (i.column++, i.offset++), i._bufferIndex < 0 ? i._index++ : (i._bufferIndex++, i._bufferIndex === o[i._index].length && (i._bufferIndex = -1, i._index++)), u.previous = G, c = !0;
  }
  function A(G, j) {
    const q = j || {};
    return q.type = G, q.start = b(), u.events.push(["enter", q, u]), a.push(q), q;
  }
  function M(G) {
    const j = a.pop();
    return j.end = b(), u.events.push(["exit", j, u]), j;
  }
  function D(G, j) {
    F(G, j.from);
  }
  function L(G, j) {
    j.restore();
  }
  function O(G, j) {
    return q;
    function q(z, Y, Z) {
      let X, K, Q, te;
      return Array.isArray(z) ? ne(z) : "tokenize" in z ? ne([z]) : ee(z);
      function ee(ue) {
        return de;
        function de(pe) {
          const fe = pe !== null && ue[pe],
            me = pe !== null && ue.null,
            Ce = [...(Array.isArray(fe) ? fe : fe ? [fe] : []), ...(Array.isArray(me) ? me : me ? [me] : [])];
          return ne(Ce)(pe);
        }
      }
      function ne(ue) {
        return X = ue, K = 0, ue.length === 0 ? Z : oe(ue[K]);
      }
      function oe(ue) {
        return de;
        function de(pe) {
          return te = H(), Q = ue, ue.partial || (u.currentConstruct = ue), ue.name && u.parser.constructs.disable.null.includes(ue.name) ? le(pe) : ue.tokenize.call(j ? Object.assign(Object.create(u), j) : u, l, ce, le)(pe);
        }
      }
      function ce(ue) {
        return c = !0, G(Q, te), Y;
      }
      function le(ue) {
        return c = !0, te.restore(), ++K < X.length ? oe(X[K]) : Z;
      }
    }
  }
  function F(G, j) {
    G.resolveAll && !s.includes(G) && s.push(G), G.resolve && ade(u.events, j, u.events.length - j, G.resolve(u.events.slice(j), u)), G.resolveTo && (u.events = G.resolveTo(u.events, u));
  }
  function H() {
    const G = b(),
      j = u.previous,
      q = u.currentConstruct,
      z = u.events.length,
      Y = Array.from(a);
    return {
      from: z,
      restore: Z
    };
    function Z() {
      i = G, u.previous = j, u.currentConstruct = q, u.events.length = z, a = Y, B();
    }
  }
  function B() {
    i.line in r && i.column < 2 && (i.column = r[i.line], i.offset += r[i.line] - 1);
  }
}
function uwf(e, t) {
  const n = t.start._index,
    i = t.start._bufferIndex,
    r = t.end._index,
    s = t.end._bufferIndex;
  let o;
  if (n === r) o = [e[n].slice(i, s)];else {
    if (o = e.slice(n, r), i > -1) {
      const a = o[0];
      typeof a == "string" ? o[0] = a.slice(i) : o.shift();
    }
    s > 0 && o.push(e[r].slice(0, s));
  }
  return o;
}
function dwf(e, t) {
  let n = -1;
  const i = [];
  let r;
  for (; ++n < e.length;) {
    const s = e[n];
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
          o = t ? " " : "	";
          break;
        }
      case -1:
        {
          if (!t && r) continue;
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
var hwf = W({
  "create-tokenizer.js"() {
    I(), tE(), ZZe(), ZDi();
  }
});
function pwf(e) {
  const i = {
    constructs: rRl([TPl, ...((e || {}).extensions || [])]),
    content: r(fPl),
    defined: [],
    document: r(vPl),
    flow: r(_Pl),
    lazy: {},
    string: r(kPl),
    text: r(wPl)
  };
  return i;
  function r(s) {
    return o;
    function o(a) {
      return lwf(i, s, a);
    }
  }
}
var mwf = W({
  "parse.js"() {
    I(), sRl(), twf(), rwf(), owf(), CPl(), cwf(), hwf();
  }
});
function gwf(e) {
  for (; !fRl(e););
  return e;
}
var fwf = W({
  "postprocess.js"() {
    I(), vRl();
  }
});
function vwf() {
  let e = 1,
    t = "",
    n = !0,
    i;
  return r;
  function r(s, o, a) {
    const c = [];
    let l, u, h, p, g;
    for (s = t + (typeof s == "string" ? s.toString() : new TextDecoder(o || void 0).decode(s)), h = 0, t = "", n && (s.charCodeAt(0) === 65279 && h++, n = void 0); h < s.length;) {
      if (J1s.lastIndex = h, l = J1s.exec(s), p = l && l.index !== void 0 ? l.index : s.length, g = s.charCodeAt(p), !l) {
        t = s.slice(h);
        break;
      }
      if (g === 10 && h === p && i) c.push(-3), i = void 0;else switch (i && (c.push(-5), i = void 0), h < p && (c.push(s.slice(h, p)), e += p - h), g) {
        case 0:
          {
            c.push(65533), e++;
            break;
          }
        case 9:
          {
            for (u = Math.ceil(e / 4) * 4, c.push(-2); e++ < u;) c.push(-1);
            break;
          }
        case 10:
          {
            c.push(-4), e = 1;
            break;
          }
        default:
          i = !0, e = 1;
      }
      h = p + 1;
    }
    return a && (i && c.push(-5), t && c.push(t), c.push(null)), c;
  }
}
var J1s,
  _wf = W({
    "preprocess.js"() {
      I(), J1s = /[\0\t\n\r]/g;
    }
  });
function bwf(e, t, n) {
  return typeof t != "string" && (n = t, t = void 0), ywf(n)(gwf(pwf(n).document().write(vwf()(e, t, !0))));
}