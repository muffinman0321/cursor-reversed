function FPt(r, e) {
  return ((e || Whr).jsx ? Ghr : Uhr).test(r);
}
var Uhr,
  Ghr,
  Whr,
  v5i = Te({
    "index.js"() {
      Uhr = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u, Ghr = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u, Whr = {}, i(FPt, "name");
    }
  }),
  k5i = Te({
    "index.js"() {
      v5i();
    }
  });
function rhe(r) {
  return typeof r == "object" ? r.type === "text" ? OPt(r.value) : !1 : OPt(r);
}
function OPt(r) {
  return r.replace(Hhr, "") === "";
}
var Hhr,
  x5i = Te({
    "index.js"() {
      Hhr = /[ \t\n\f\r]/g, i(rhe, "whitespace"), i(OPt, "empty");
    }
  }),
  ARe = Te({
    "index.js"() {
      x5i();
    }
  }),
  C5i = IY({
    "index.js"(r, e) {
      var a = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,
        s = /\n/g,
        l = /^\s*/,
        u = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,
        p = /^:\s*/,
        m = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,
        b = /^[;\s]*/,
        g = /^\s+|\s+$/g,
        _ = `
`,
        k = "/",
        x = "*",
        C = "",
        E = "comment",
        A = "declaration";
      e.exports = function (I, R) {
        if (typeof I != "string") throw new TypeError("First argument must be a string");
        if (!I) return [];
        R = R || {};
        var M = 1,
          P = 1;
        function j(J) {
          var te = J.match(s);
          te && (M += te.length);
          var ne = J.lastIndexOf(_);
          P = ~ne ? J.length - ne : P + J.length;
        }
        i(j, "updatePosition");
        function L() {
          var J = {
            line: M,
            column: P
          };
          return function (te) {
            return te.position = new z(J), H(), te;
          };
        }
        i(L, "position");
        function z(J) {
          this.start = J, this.end = {
            line: M,
            column: P
          }, this.source = R.source;
        }
        i(z, "Position"), z.prototype.content = I;
        var B = [];
        function F(J) {
          var te = new Error(R.source + ":" + M + ":" + P + ": " + J);
          if (te.reason = J, te.filename = R.source, te.line = M, te.column = P, te.source = I, R.silent) B.push(te);else throw te;
        }
        i(F, "error");
        function q(J) {
          var te = J.exec(I);
          if (te) {
            var ne = te[0];
            return j(ne), I = I.slice(ne.length), te;
          }
        }
        i(q, "match");
        function H() {
          q(l);
        }
        i(H, "whitespace");
        function Z(J) {
          var te;
          for (J = J || []; te = V();) te !== !1 && J.push(te);
          return J;
        }
        i(Z, "comments");
        function V() {
          var J = L();
          if (!(k != I.charAt(0) || x != I.charAt(1))) {
            for (var te = 2; C != I.charAt(te) && (x != I.charAt(te) || k != I.charAt(te + 1));) ++te;
            if (te += 2, C === I.charAt(te - 1)) return F("End of comment missing");
            var ne = I.slice(2, te - 2);
            return P += 2, j(ne), I = I.slice(te), P += 2, J({
              type: E,
              comment: ne
            });
          }
        }
        i(V, "comment");
        function K() {
          var J = L(),
            te = q(u);
          if (te) {
            if (V(), !q(p)) return F("property missing ':'");
            var ne = q(m),
              ie = J({
                type: A,
                property: $(te[0].replace(a, C)),
                value: ne ? $(ne[0].replace(a, C)) : C
              });
            return q(b), ie;
          }
        }
        i(K, "declaration");
        function X() {
          var J = [];
          Z(J);
          for (var te; te = K();) te !== !1 && (J.push(te), Z(J));
          return J;
        }
        return i(X, "declarations"), H(), X();
      };
      function $(I) {
        return I ? I.replace(g, C) : C;
      }
      i($, "trim");
    }
  }),
  S5i = IY({
    "index.js"(r) {
      "use strict";

      var e = r && r.__importDefault || function (l) {
        return l && l.__esModule ? l : {
          default: l
        };
      };
      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.default = s;
      var a = e(C5i());
      function s(l, u) {
        var p = null;
        if (!l || typeof l != "string") return p;
        var m = (0, a.default)(l),
          b = typeof u == "function";
        return m.forEach(function (g) {
          if (g.type === "declaration") {
            var _ = g.property,
              k = g.value;
            b ? u(_, k, g) : k && (p = p || {}, p[_] = k);
          }
        }), p;
      }
      i(s, "StyleToObject");
    }
  }),
  Vhr = {};
Qr(Vhr, {
  default: () => Zhr
});
var zPt,
  Zhr,
  E5i = Te({
    "index.mjs"() {
      zPt = Z$e(S5i(), 1), Zhr = zPt.default.default || zPt.default;
    }
  }),
  A5i = IY({
    "utilities.js"(r) {
      "use strict";

      Object.defineProperty(r, "__esModule", {
        value: !0
      }), r.camelCase = void 0;
      var e = /^--[a-zA-Z0-9_-]+$/,
        a = /-([a-z])/g,
        s = /^[^-]+$/,
        l = /^-(webkit|moz|ms|o|khtml)-/,
        u = /^-(ms)-/,
        p = i(function (_) {
          return !_ || s.test(_) || e.test(_);
        }, "skipCamelCase"),
        m = i(function (_, k) {
          return k.toUpperCase();
        }, "capitalize"),
        b = i(function (_, k) {
          return "".concat(k, "-");
        }, "trimHyphen"),
        g = i(function (_, k) {
          return k === void 0 && (k = {}), p(_) ? _ : (_ = _.toLowerCase(), k.reactCompat ? _ = _.replace(u, b) : _ = _.replace(l, b), _.replace(a, m));
        }, "camelCase");
      r.camelCase = g;
    }
  }),
  T5i = IY({
    "index.js"(r, e) {
      "use strict";

      var a = r && r.__importDefault || function (p) {
          return p && p.__esModule ? p : {
            default: p
          };
        },
        s = a((E5i(), A3i(Vhr))),
        l = A5i();
      function u(p, m) {
        var b = {};
        return !p || typeof p != "string" || (0, s.default)(p, function (g, _) {
          g && _ && (b[(0, l.camelCase)(g, m)] = _);
        }), b;
      }
      i(u, "StyleToJS"), u.default = u, e.exports = u;
    }
  });
function IJ(r) {
  return !r || typeof r != "object" ? "" : "position" in r || "type" in r ? BPt(r.position) : "start" in r || "end" in r ? BPt(r) : "line" in r || "column" in r ? TRe(r) : "";
}
function TRe(r) {
  return qPt(r && r.line) + ":" + qPt(r && r.column);
}
function BPt(r) {
  return TRe(r && r.start) + "-" + TRe(r && r.end);
}
function qPt(r) {
  return r && typeof r == "number" ? r : 1;
}
var $5i = Te({
    "index.js"() {
      i(IJ, "stringifyPosition"), i(TRe, "point"), i(BPt, "position"), i(qPt, "index");
    }
  }),
  Khr = Te({
    "index.js"() {
      $5i();
    }
  }),
  UPt,
  A0,
  I5i = Te({
    "index.js"() {
      Khr(), UPt = class extends Error {
        constructor(e, a, s) {
          super(), typeof a == "string" && (s = a, a = void 0);
          let l = "",
            u = {},
            p = !1;
          if (a && ("line" in a && "column" in a ? u = {
            place: a
          } : "start" in a && "end" in a ? u = {
            place: a
          } : "type" in a ? u = {
            ancestors: [a],
            place: a.position
          } : u = {
            ...a
          }), typeof e == "string" ? l = e : !u.cause && e && (p = !0, l = e.message, u.cause = e), !u.ruleId && !u.source && typeof s == "string") {
            const b = s.indexOf(":");
            b === -1 ? u.ruleId = s : (u.source = s.slice(0, b), u.ruleId = s.slice(b + 1));
          }
          if (!u.place && u.ancestors && u.ancestors) {
            const b = u.ancestors[u.ancestors.length - 1];
            b && (u.place = b.position);
          }
          const m = u.place && "start" in u.place ? u.place.start : u.place;
          this.ancestors = u.ancestors || void 0, this.cause = u.cause || void 0, this.column = m ? m.column : void 0, this.fatal = void 0, this.file, this.message = l, this.line = m ? m.line : void 0, this.name = IJ(u.place) || "1:1", this.place = u.place || void 0, this.reason = this.message, this.ruleId = u.ruleId || void 0, this.source = u.source || void 0, this.stack = p && u.cause && typeof u.cause.stack == "string" ? u.cause.stack : "", this.actual, this.expected, this.note, this.url;
        }
      }, i(UPt, "VFileMessage"), A0 = UPt, A0.prototype.file = "", A0.prototype.name = "", A0.prototype.reason = "", A0.prototype.message = "", A0.prototype.stack = "", A0.prototype.column = void 0, A0.prototype.line = void 0, A0.prototype.ancestors = void 0, A0.prototype.cause = void 0, A0.prototype.fatal = void 0, A0.prototype.place = void 0, A0.prototype.ruleId = void 0, A0.prototype.source = void 0;
    }
  }),
  Xhr = Te({
    "index.js"() {
      I5i();
    }
  });
function Yhr(r, e) {
  if (!e || e.Fragment === void 0) throw new TypeError("Expected `Fragment` in options");
  const a = e.filePath || void 0;
  let s;
  if (e.development) {
    if (typeof e.jsxDEV != "function") throw new TypeError("Expected `jsxDEV` in options when `development: true`");
    s = agr(a, e.jsxDEV);
  } else {
    if (typeof e.jsx != "function") throw new TypeError("Expected `jsx` in production options");
    if (typeof e.jsxs != "function") throw new TypeError("Expected `jsxs` in production options");
    s = igr(a, e.jsx, e.jsxs);
  }
  const l = {
      Fragment: e.Fragment,
      ancestors: [],
      components: e.components || {},
      create: s,
      elementAttributeNameCase: e.elementAttributeNameCase || "react",
      evaluater: e.createEvaluater ? e.createEvaluater() : void 0,
      filePath: a,
      ignoreInvalidStyle: e.ignoreInvalidStyle || !1,
      passKeys: e.passKeys !== !1,
      passNode: e.passNode || !1,
      schema: e.space === "svg" ? CC : jB,
      stylePropertyNameCase: e.stylePropertyNameCase || "dom",
      tableCellAlignToStyle: e.tableCellAlignToStyle !== !1
    },
    u = GPt(l, r, void 0);
  return u && typeof u != "string" ? u : l.create(r, l.Fragment, {
    children: u || void 0
  }, void 0);
}
function GPt(r, e, a) {
  if (e.type === "element") return Jhr(r, e, a);
  if (e.type === "mdxFlowExpression" || e.type === "mdxTextExpression") return Qhr(r, e);
  if (e.type === "mdxJsxFlowElement" || e.type === "mdxJsxTextElement") return tgr(r, e, a);
  if (e.type === "mdxjsEsm") return egr(r, e);
  if (e.type === "root") return ngr(r, e, a);
  if (e.type === "text") return rgr(r, e);
}
function Jhr(r, e, a) {
  const s = r.schema;
  let l = s;
  e.tagName.toLowerCase() === "svg" && s.space === "html" && (l = CC, r.schema = l), r.ancestors.push(e);
  const u = HPt(r, e.tagName, !1),
    p = ogr(r, e);
  let m = IRe(r, e);
  return ggr.has(e.tagName) && (m = m.filter(function (b) {
    return typeof b == "string" ? !rhe(b) : !0;
  })), WPt(r, p, u, e), $Re(p, m), r.ancestors.pop(), r.schema = s, r.create(e, u, p, a);
}
function Qhr(r, e) {
  if (e.data && e.data.estree && r.evaluater) {
    const s = e.data.estree.body[0];
    return s.type, r.evaluater.evaluateExpression(s.expression);
  }
  NJ(r, e.position);
}
function egr(r, e) {
  if (e.data && e.data.estree && r.evaluater) return r.evaluater.evaluateProgram(e.data.estree);
  NJ(r, e.position);
}
function tgr(r, e, a) {
  const s = r.schema;
  let l = s;
  e.name === "svg" && s.space === "html" && (l = CC, r.schema = l), r.ancestors.push(e);
  const u = e.name === null ? r.Fragment : HPt(r, e.name, !0),
    p = sgr(r, e),
    m = IRe(r, e);
  return WPt(r, p, u, e), $Re(p, m), r.ancestors.pop(), r.schema = s, r.create(e, u, p, a);
}
function ngr(r, e, a) {
  const s = {};
  return $Re(s, IRe(r, e)), r.create(e, r.Fragment, s, a);
}
function rgr(r, e) {
  return e.value;
}
function WPt(r, e, a, s) {
  typeof a != "string" && a !== r.Fragment && r.passNode && (e.node = s);
}
function $Re(r, e) {
  if (e.length > 0) {
    const a = e.length > 1 ? e : e[0];
    a && (r.children = a);
  }
}
function igr(r, e, a) {
  return s;
  function s(l, u, p, m) {
    const g = Array.isArray(p.children) ? a : e;
    return m ? g(u, p, m) : g(u, p);
  }
}
function agr(r, e) {
  return a;
  function a(s, l, u, p) {
    const m = Array.isArray(u.children),
      b = EC(s);
    return e(l, u, p, m, {
      columnNumber: b ? b.column - 1 : void 0,
      fileName: r,
      lineNumber: b ? b.line : void 0
    }, void 0);
  }
}
function ogr(r, e) {
  const a = {};
  let s, l;
  for (l in e.properties) if (l !== "children" && NRe.call(e.properties, l)) {
    const u = cgr(r, l, e.properties[l]);
    if (u) {
      const [p, m] = u;
      r.tableCellAlignToStyle && p === "align" && typeof m == "string" && bgr.has(e.tagName) ? s = m : a[p] = m;
    }
  }
  if (s) {
    const u = a.style || (a.style = {});
    u[r.stylePropertyNameCase === "css" ? "text-align" : "textAlign"] = s;
  }
  return a;
}
function sgr(r, e) {
  const a = {};
  for (const s of e.attributes) if (s.type === "mdxJsxExpressionAttribute") {
    if (s.data && s.data.estree && r.evaluater) {
      const u = s.data.estree.body[0];
      u.type;
      const p = u.expression;
      p.type;
      const m = p.properties[0];
      m.type, Object.assign(a, r.evaluater.evaluateExpression(m.argument));
    } else NJ(r, e.position);
  } else {
    const l = s.name;
    let u;
    if (s.value && typeof s.value == "object") {
      if (s.value.data && s.value.data.estree && r.evaluater) {
        const m = s.value.data.estree.body[0];
        m.type, u = r.evaluater.evaluateExpression(m.expression);
      } else NJ(r, e.position);
    } else u = s.value === null ? !0 : s.value;
    a[l] = u;
  }
  return a;
}
function IRe(r, e) {
  const a = [];
  let s = -1;
  const l = r.passKeys ? new Map() : fgr;
  for (; ++s < e.children.length;) {
    const u = e.children[s];
    let p;
    if (r.passKeys) {
      const b = u.type === "element" ? u.tagName : u.type === "mdxJsxFlowElement" || u.type === "mdxJsxTextElement" ? u.name : void 0;
      if (b) {
        const g = l.get(b) || 0;
        p = b + "-" + g, l.set(b, g + 1);
      }
    }
    const m = GPt(r, u, p);
    m !== void 0 && a.push(m);
  }
  return a;
}
function cgr(r, e, a) {
  const s = cJ(r.schema, e);
  if (!(a == null || typeof a == "number" && Number.isNaN(a))) {
    if (Array.isArray(a) && (a = s.commaSeparated ? DNe(a) : ONe(a)), s.property === "style") {
      let l = typeof a == "object" ? a : lgr(r, String(a));
      return r.stylePropertyNameCase === "css" && (l = ugr(l)), ["style", l];
    }
    return [r.elementAttributeNameCase === "react" && s.space ? xor[s.property] || s.property : s.attribute, a];
  }
}
function lgr(r, e) {
  try {
    return (0, mgr.default)(e, {
      reactCompat: !0
    });
  } catch (a) {
    if (r.ignoreInvalidStyle) return {};
    const s = a,
      l = new A0("Cannot parse `style` attribute", {
        ancestors: r.ancestors,
        cause: s,
        ruleId: "style",
        source: "hast-util-to-jsx-runtime"
      });
    throw l.file = r.filePath || void 0, l.url = VPt + "#cannot-parse-style-attribute", l;
  }
}
function HPt(r, e, a) {
  let s;
  if (!a) s = {
    type: "Literal",
    value: e
  };else if (e.includes(".")) {
    const l = e.split(".");
    let u = -1,
      p;
    for (; ++u < l.length;) {
      const m = FPt(l[u]) ? {
        type: "Identifier",
        name: l[u]
      } : {
        type: "Literal",
        value: l[u]
      };
      p = p ? {
        type: "MemberExpression",
        object: p,
        property: m,
        computed: !!(u && m.type === "Literal"),
        optional: !1
      } : m;
    }
    s = p;
  } else s = FPt(e) && !/^[a-z]/.test(e) ? {
    type: "Identifier",
    name: e
  } : {
    type: "Literal",
    value: e
  };
  if (s.type === "Literal") {
    const l = s.value;
    return NRe.call(r.components, l) ? r.components[l] : l;
  }
  if (r.evaluater) return r.evaluater.evaluateExpression(s);
  NJ(r);
}
function NJ(r, e) {
  const a = new A0("Cannot handle MDX estrees without `createEvaluater`", {
    ancestors: r.ancestors,
    place: e,
    ruleId: "mdx-estree",
    source: "hast-util-to-jsx-runtime"
  });
  throw a.file = r.filePath || void 0, a.url = VPt + "#cannot-handle-mdx-estrees-without-createevaluater", a;
}
function ugr(r) {
  const e = {};
  let a;
  for (a in r) NRe.call(r, a) && (e[dgr(a)] = r[a]);
  return e;
}
function dgr(r) {
  let e = r.replace(hgr, pgr);
  return e.slice(0, 3) === "ms-" && (e = "-" + e), e;
}
function pgr(r) {
  return "-" + r.toLowerCase();
}
var mgr,
  NRe,
  fgr,
  hgr,
  ggr,
  bgr,
  VPt,
  N5i = Te({
    "index.js"() {
      FNe(), qS(), k5i(), ARe(), LB(), zNe(), mgr = Z$e(T5i(), 1), Wfe(), Xhr(), NRe = {}.hasOwnProperty, fgr = new Map(), hgr = /[A-Z]/g, ggr = new Set(["table", "tbody", "thead", "tfoot", "tr"]), bgr = new Set(["td", "th"]), VPt = "https://github.com/syntax-tree/hast-util-to-jsx-runtime", i(Yhr, "toJsxRuntime"), i(GPt, "one"), i(Jhr, "element"), i(Qhr, "mdxExpression"), i(egr, "mdxEsm"), i(tgr, "mdxJsxElement"), i(ngr, "root"), i(rgr, "text"), i(WPt, "addNode"), i($Re, "addChildren"), i(igr, "productionCreate"), i(agr, "developmentCreate"), i(ogr, "createElementProps"), i(sgr, "createJsxElementProps"), i(IRe, "createChildren"), i(cgr, "createProperty"), i(lgr, "parseStyle"), i(HPt, "findComponentFromName"), i(NJ, "crashEstree"), i(ugr, "transformStylesToCssCasing"), i(dgr, "transformStyleToCssCasing"), i(pgr, "toDash");
    }
  }),
  R5i = Te({
    "index.js"() {
      N5i();
    }
  }),
  RRe,
  M5i = Te({
    "index.js"() {
      RRe = {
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
  }),
  P5i = Te({
    "index.js"() {
      M5i();
    }
  });
function ygr(r) {
  const e = r.attempt(this.parser.constructs.contentInitial, s, l);
  let a;
  return e;
  function s(m) {
    if (m === null) {
      r.consume(m);
      return;
    }
    return r.enter("lineEnding"), r.consume(m), r.exit("lineEnding"), _c(r, e, "linePrefix");
  }
  function l(m) {
    return r.enter("paragraph"), u(m);
  }
  function u(m) {
    const b = r.enter("chunkText", {
      contentType: "text",
      previous: a
    });
    return a && (a.next = b), a = b, p(m);
  }
  function p(m) {
    if (m === null) {
      r.exit("chunkText"), r.exit("paragraph"), r.consume(m);
      return;
    }
    return Ga(m) ? (r.consume(m), r.exit("chunkText"), u) : (r.consume(m), p);
  }
}
var wgr,
  j5i = Te({
    "content.js"() {
      Jh(), Zl(), wgr = {
        tokenize: ygr
      }, i(ygr, "initializeContent");
    }
  });
function _gr(r) {
  const e = this,
    a = [];
  let s = 0,
    l,
    u,
    p;
  return m;
  function m(M) {
    if (s < a.length) {
      const P = a[s];
      return e.containerState = P[1], r.attempt(P[0].continuation, b, g)(M);
    }
    return g(M);
  }
  function b(M) {
    if (s++, e.containerState._closeFlow) {
      e.containerState._closeFlow = void 0, l && R();
      const P = e.events.length;
      let j = P,
        L;
      for (; j--;) if (e.events[j][0] === "exit" && e.events[j][1].type === "chunkFlow") {
        L = e.events[j][1].end;
        break;
      }
      I(s);
      let z = P;
      for (; z < e.events.length;) e.events[z][1].end = {
        ...L
      }, z++;
      return rv(e.events, j + 1, 0, e.events.slice(P)), e.events.length = z, g(M);
    }
    return m(M);
  }
  function g(M) {
    if (s === a.length) {
      if (!l) return x(M);
      if (l.currentConstruct && l.currentConstruct.concrete) return E(M);
      e.interrupt = !!(l.currentConstruct && !l._gfmTableDynamicInterruptHack);
    }
    return e.containerState = {}, r.check(ZPt, _, k)(M);
  }
  function _(M) {
    return l && R(), I(s), x(M);
  }
  function k(M) {
    return e.parser.lazy[e.now().line] = s !== a.length, p = e.now().offset, E(M);
  }
  function x(M) {
    return e.containerState = {}, r.attempt(ZPt, C, E)(M);
  }
  function C(M) {
    return s++, a.push([e.currentConstruct, e.containerState]), x(M);
  }
  function E(M) {
    if (M === null) {
      l && R(), I(0), r.consume(M);
      return;
    }
    return l = l || e.parser.flow(e.now()), r.enter("chunkFlow", {
      _tokenizer: l,
      contentType: "flow",
      previous: u
    }), A(M);
  }
  function A(M) {
    if (M === null) {
      $(r.exit("chunkFlow"), !0), I(0), r.consume(M);
      return;
    }
    return Ga(M) ? (r.consume(M), $(r.exit("chunkFlow")), s = 0, e.interrupt = void 0, m) : (r.consume(M), A);
  }
  function $(M, P) {
    const j = e.sliceStream(M);
    if (P && j.push(null), M.previous = u, u && (u.next = M), u = M, l.defineSkip(M.start), l.write(j), e.parser.lazy[M.start.line]) {
      let L = l.events.length;
      for (; L--;) if (l.events[L][1].start.offset < p && (!l.events[L][1].end || l.events[L][1].end.offset > p)) return;
      const z = e.events.length;
      let B = z,
        F,
        q;
      for (; B--;) if (e.events[B][0] === "exit" && e.events[B][1].type === "chunkFlow") {
        if (F) {
          q = e.events[B][1].end;
          break;
        }
        F = !0;
      }
      for (I(s), L = z; L < e.events.length;) e.events[L][1].end = {
        ...q
      }, L++;
      rv(e.events, B + 1, 0, e.events.slice(z)), e.events.length = L;
    }
  }
  function I(M) {
    let P = a.length;
    for (; P-- > M;) {
      const j = a[P];
      e.containerState = j[1], j[0].exit.call(e, r);
    }
    a.length = M;
  }
  function R() {
    l.write([null]), u = void 0, l = void 0, e.containerState._closeFlow = void 0;
  }
}
function vgr(r, e, a) {
  return _c(r, r.attempt(this.parser.constructs.document, e, a), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
}
var kgr,
  ZPt,
  L5i = Te({
    "document.js"() {
      Jh(), Zl(), yP(), kgr = {
        tokenize: _gr
      }, ZPt = {
        tokenize: vgr
      }, i(_gr, "initializeDocument"), i(vgr, "tokenizeContainer");
    }
  });
function xgr(r) {
  const e = this,
    a = r.attempt(SJ, s, r.attempt(this.parser.constructs.flowInitial, l, _c(r, r.attempt(this.parser.constructs.flow, l, r.attempt(Ipr, l)), "linePrefix")));
  return a;
  function s(u) {
    if (u === null) {
      r.consume(u);
      return;
    }
    return r.enter("lineEndingBlank"), r.consume(u), r.exit("lineEndingBlank"), e.currentConstruct = void 0, a;
  }
  function l(u) {
    if (u === null) {
      r.consume(u);
      return;
    }
    return r.enter("lineEnding"), r.consume(u), r.exit("lineEnding"), e.currentConstruct = void 0, a;
  }
}
var Cgr,
  D5i = Te({
    "flow.js"() {
      lPt(), Jh(), Cgr = {
        tokenize: xgr
      }, i(xgr, "initializeFlow");
    }
  });
function KPt(r) {
  return {
    resolveAll: XPt(r === "text" ? Sgr : void 0),
    tokenize: e
  };
  function e(a) {
    const s = this,
      l = this.parser.constructs[r],
      u = a.attempt(l, p, m);
    return p;
    function p(_) {
      return g(_) ? u(_) : m(_);
    }
    function m(_) {
      if (_ === null) {
        a.consume(_);
        return;
      }
      return a.enter("data"), a.consume(_), b;
    }
    function b(_) {
      return g(_) ? (a.exit("data"), u(_)) : (a.consume(_), b);
    }
    function g(_) {
      if (_ === null) return !0;
      const k = l[_];
      let x = -1;
      if (k) for (; ++x < k.length;) {
        const C = k[x];
        if (!C.previous || C.previous.call(s, s.previous)) return !0;
      }
      return !1;
    }
  }
}
function XPt(r) {
  return e;
  function e(a, s) {
    let l = -1,
      u;
    for (; ++l <= a.length;) u === void 0 ? a[l] && a[l][1].type === "data" && (u = l, l++) : (!a[l] || a[l][1].type !== "data") && (l !== u + 2 && (a[u][1].end = a[l - 1][1].end, a.splice(u + 2, l - u - 2), l = u + 2), u = void 0);
    return r ? r(a, s) : a;
  }
}
function Sgr(r, e) {
  let a = 0;
  for (; ++a <= r.length;) if ((a === r.length || r[a][1].type === "lineEnding") && r[a - 1][1].type === "data") {
    const s = r[a - 1][1],
      l = e.sliceStream(s);
    let u = l.length,
      p = -1,
      m = 0,
      b;
    for (; u--;) {
      const g = l[u];
      if (typeof g == "string") {
        for (p = g.length; g.charCodeAt(p - 1) === 32;) m++, p--;
        if (p) break;
        p = -1;
      } else if (g === -2) b = !0, m++;else if (g !== -1) {
        u++;
        break;
      }
    }
    if (e._contentTypeTextTrailing && a === r.length && (m = 0), m) {
      const g = {
        type: a === r.length || b || m < 2 ? "lineSuffix" : "hardBreakTrailing",
        start: {
          _bufferIndex: u ? p : s.start._bufferIndex + p,
          _index: s.start._index + u,
          line: s.end.line,
          column: s.end.column - m,
          offset: s.end.offset - m
        },
        end: {
          ...s.end
        }
      };
      s.end = {
        ...g.start
      }, s.start.offset === s.end.offset ? Object.assign(s, g) : (r.splice(a, 0, ["enter", g, e], ["exit", g, e]), a += 2);
    }
    a++;
  }
  return r;
}
var Egr,
  Agr,
  Tgr,
  $gr = Te({
    "text.js"() {
      Egr = {
        resolveAll: XPt()
      }, Agr = KPt("string"), Tgr = KPt("text"), i(KPt, "initializeFactory"), i(XPt, "createResolver"), i(Sgr, "resolveAllLineSuffixes");
    }
  }),
  Igr = {};
Qr(Igr, {
  attentionMarkers: () => Fgr,
  contentInitial: () => Rgr,
  disable: () => Ogr,
  document: () => Ngr,
  flow: () => Pgr,
  flowInitial: () => Mgr,
  insideSpan: () => Dgr,
  string: () => jgr,
  text: () => Lgr
});
var Ngr,
  Rgr,
  Mgr,
  Pgr,
  jgr,
  Lgr,
  Dgr,
  Fgr,
  Ogr,
  F5i = Te({
    "constructs.js"() {
      lPt(), $gr(), Ngr = {
        42: yw,
        43: yw,
        45: yw,
        48: yw,
        49: yw,
        50: yw,
        51: yw,
        52: yw,
        53: yw,
        54: yw,
        55: yw,
        56: yw,
        57: yw,
        62: XMt
      }, Rgr = {
        91: Fpr
      }, Mgr = {
        [-2]: bRe,
        [-1]: bRe,
        32: bRe
      }, Pgr = {
        35: Gpr,
        42: Qfe,
        45: [cPt, Qfe],
        60: Xpr,
        61: cPt,
        95: Qfe,
        96: ePt,
        126: ePt
      }, jgr = {
        38: JMt,
        92: YMt
      }, Lgr = {
        [-5]: _Re,
        [-4]: _Re,
        [-3]: _Re,
        33: dmr,
        38: JMt,
        42: gRe,
        60: [cpr, emr],
        91: mmr,
        92: [Bpr, YMt],
        93: wRe,
        95: gRe,
        96: xpr
      }, Dgr = {
        null: [gRe, Egr]
      }, Fgr = {
        null: [42, 95]
      }, Ogr = {
        null: []
      };
    }
  });
function zgr(r, e, a) {
  let s = {
    _bufferIndex: -1,
    _index: 0,
    line: a && a.line || 1,
    column: a && a.column || 1,
    offset: a && a.offset || 0
  };
  const l = {},
    u = [];
  let p = [],
    m = [],
    b = !0;
  const g = {
      attempt: F(z),
      check: F(B),
      consume: P,
      enter: j,
      exit: L,
      interrupt: F(B, {
        interrupt: !0
      })
    },
    _ = {
      code: null,
      containerState: {},
      defineSkip: I,
      events: [],
      now: $,
      parser: r,
      previous: null,
      sliceSerialize: E,
      sliceStream: A,
      write: C
    };
  let k = e.tokenize.call(_, g),
    x;
  return e.resolveAll && u.push(e), _;
  function C(V) {
    return p = p3(p, V), R(), p[p.length - 1] !== null ? [] : (q(e, 0), _.events = Jfe(u, _.events, _), _.events);
  }
  i(C, "write");
  function E(V, K) {
    return qgr(A(V), K);
  }
  i(E, "sliceSerialize");
  function A(V) {
    return Bgr(p, V);
  }
  i(A, "sliceStream");
  function $() {
    const {
      _bufferIndex: V,
      _index: K,
      line: X,
      column: J,
      offset: te
    } = s;
    return {
      _bufferIndex: V,
      _index: K,
      line: X,
      column: J,
      offset: te
    };
  }
  i($, "now");
  function I(V) {
    l[V.line] = V.column, Z();
  }
  i(I, "defineSkip");
  function R() {
    let V;
    for (; s._index < p.length;) {
      const K = p[s._index];
      if (typeof K == "string") for (V = s._index, s._bufferIndex < 0 && (s._bufferIndex = 0); s._index === V && s._bufferIndex < K.length;) M(K.charCodeAt(s._bufferIndex));else M(K);
    }
  }
  i(R, "main");
  function M(V) {
    b = void 0, x = V, k = k(V);
  }
  i(M, "go");
  function P(V) {
    Ga(V) ? (s.line++, s.column = 1, s.offset += V === -3 ? 2 : 1, Z()) : V !== -1 && (s.column++, s.offset++), s._bufferIndex < 0 ? s._index++ : (s._bufferIndex++, s._bufferIndex === p[s._index].length && (s._bufferIndex = -1, s._index++)), _.previous = V, b = !0;
  }
  i(P, "consume");
  function j(V, K) {
    const X = K || {};
    return X.type = V, X.start = $(), _.events.push(["enter", X, _]), m.push(X), X;
  }
  i(j, "enter");
  function L(V) {
    const K = m.pop();
    return K.end = $(), _.events.push(["exit", K, _]), K;
  }
  i(L, "exit");
  function z(V, K) {
    q(V, K.from);
  }
  i(z, "onsuccessfulconstruct");
  function B(V, K) {
    K.restore();
  }
  i(B, "onsuccessfulcheck");
  function F(V, K) {
    return X;
    function X(J, te, ne) {
      let ie, W, oe, le;
      return Array.isArray(J) ? ce(J) : "tokenize" in J ? ce([J]) : Q(J);
      function Q(ue) {
        return ge;
        function ge(we) {
          const Ce = we !== null && ue[we],
            Ae = we !== null && ue.null,
            Se = [...(Array.isArray(Ce) ? Ce : Ce ? [Ce] : []), ...(Array.isArray(Ae) ? Ae : Ae ? [Ae] : [])];
          return ce(Se)(we);
        }
      }
      function ce(ue) {
        return ie = ue, W = 0, ue.length === 0 ? ne : de(ue[W]);
      }
      function de(ue) {
        return ge;
        function ge(we) {
          return le = H(), oe = ue, ue.partial || (_.currentConstruct = ue), ue.name && _.parser.constructs.disable.null.includes(ue.name) ? ye(we) : ue.tokenize.call(K ? Object.assign(Object.create(_), K) : _, g, pe, ye)(we);
        }
      }
      function pe(ue) {
        return b = !0, V(oe, le), te;
      }
      function ye(ue) {
        return b = !0, le.restore(), ++W < ie.length ? de(ie[W]) : ne;
      }
    }
  }
  i(F, "constructFactory");
  function q(V, K) {
    V.resolveAll && !u.includes(V) && u.push(V), V.resolve && rv(_.events, K, _.events.length - K, V.resolve(_.events.slice(K), _)), V.resolveTo && (_.events = V.resolveTo(_.events, _));
  }
  i(q, "addResult");
  function H() {
    const V = $(),
      K = _.previous,
      X = _.currentConstruct,
      J = _.events.length,
      te = Array.from(m);
    return {
      from: J,
      restore: ne
    };
    function ne() {
      s = V, _.previous = K, _.currentConstruct = X, _.events.length = J, m = te, Z();
    }
  }
  i(H, "store");
  function Z() {
    s.line in l && s.column < 2 && (s.column = l[s.line], s.offset += l[s.line] - 1);
  }
  i(Z, "accountForPotentialSkip");
}
function Bgr(r, e) {
  const a = e.start._index,
    s = e.start._bufferIndex,
    l = e.end._index,
    u = e.end._bufferIndex;
  let p;
  if (a === l) p = [r[a].slice(s, u)];else {
    if (p = r.slice(a, l), s > -1) {
      const m = p[0];
      typeof m == "string" ? p[0] = m.slice(s) : p.shift();
    }
    u > 0 && p.push(r[l].slice(0, u));
  }
  return p;
}
function qgr(r, e) {
  let a = -1;
  const s = [];
  let l;
  for (; ++a < r.length;) {
    const u = r[a];
    let p;
    if (typeof u == "string") p = u;else switch (u) {
      case -5:
        {
          p = "\r";
          break;
        }
      case -4:
        {
          p = `
`;
          break;
        }
      case -3:
        {
          p = `\r
`;
          break;
        }
      case -2:
        {
          p = e ? " " : "	";
          break;
        }
      case -1:
        {
          if (!e && l) continue;
          p = " ";
          break;
        }
      default:
        p = String.fromCharCode(u);
    }
    l = u === -2, s.push(p);
  }
  return s.join("");
}
var O5i = Te({
  "create-tokenizer.js"() {
    Zl(), yP(), hRe(), i(zgr, "createTokenizer"), i(Bgr, "sliceChunks"), i(qgr, "serializeChunks");
  }
});
function Ugr(r) {
  const s = {
    constructs: FMt([Igr, ...((r || {}).extensions || [])]),
    content: l(wgr),
    defined: [],
    document: l(kgr),
    flow: l(Cgr),
    lazy: {},
    string: l(Agr),
    text: l(Tgr)
  };
  return s;
  function l(u) {
    return p;
    function p(m) {
      return zgr(s, u, m);
    }
  }
}
var z5i = Te({
  "parse.js"() {
    Vdr(), j5i(), L5i(), D5i(), $gr(), F5i(), O5i(), i(Ugr, "parse");
  }
});
function Ggr(r) {
  for (; !nPt(r););
  return r;
}
var B5i = Te({
  "postprocess.js"() {
    Epr(), i(Ggr, "postprocess");
  }
});
function Wgr() {
  let r = 1,
    e = "",
    a = !0,
    s;
  return l;
  function l(u, p, m) {
    const b = [];
    let g, _, k, x, C;
    for (u = e + (typeof u == "string" ? u.toString() : new TextDecoder(p || void 0).decode(u)), k = 0, e = "", a && (u.charCodeAt(0) === 65279 && k++, a = void 0); k < u.length;) {
      if (YPt.lastIndex = k, g = YPt.exec(u), x = g && g.index !== void 0 ? g.index : u.length, C = u.charCodeAt(x), !g) {
        e = u.slice(k);
        break;
      }
      if (C === 10 && k === x && s) b.push(-3), s = void 0;else switch (s && (b.push(-5), s = void 0), k < x && (b.push(u.slice(k, x)), r += x - k), C) {
        case 0:
          {
            b.push(65533), r++;
            break;
          }
        case 9:
          {
            for (_ = Math.ceil(r / 4) * 4, b.push(-2); r++ < _;) b.push(-1);
            break;
          }
        case 10:
          {
            b.push(-4), r = 1;
            break;
          }
        default:
          s = !0, r = 1;
      }
      k = x + 1;
    }
    return m && (s && b.push(-5), e && b.push(e), b.push(null)), b;
  }
}
var YPt,
  q5i = Te({
    "preprocess.js"() {
      YPt = /[\0\t\n\r]/g, i(Wgr, "preprocess");
    }
  }),
  U5i = Te({
    "index.js"() {
      z5i(), B5i(), q5i();
    }
  });
function Hgr(r, e, a) {
  return typeof e != "string" && (a = e, e = void 0), Vgr(a)(Ggr(Ugr(a).document().write(Wgr()(r, e, !0))));
}