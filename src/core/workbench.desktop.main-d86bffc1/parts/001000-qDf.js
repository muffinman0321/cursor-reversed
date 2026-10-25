function qDf(e) {
  const t = E$l(e);
  let n = "`";
  for (; t.includes(n);) n += "`";
  const i = t.startsWith("`") || t.endsWith("`") ? " " : "";
  return `${n}${i}${kNi(t)}${i}${n}`;
}
function I$l(e) {
  return e.replaceAll("\\", "\\\\").replaceAll("(", "\\(").replaceAll(")", "\\)").replaceAll(" ", "%20");
}
function x$l(e) {
  const t = e.ownerDocument?.defaultView;
  if (t && e instanceof t.Text) return kNi(e.textContent ?? "");
  if (!t || !(e instanceof t.Element)) return "";
  const n = e;
  if (n.getAttribute("aria-hidden") === "true" || CAs(n)) return "";
  const i = Array.from(n.childNodes).map(x$l).join("");
  switch (n.getAttribute("data-streamdown") ?? n.tagName.toLowerCase()) {
    case "br":
      return "<br>";
    case "code":
      return qDf(n.textContent ?? "");
    case "strong":
    case "b":
      return `**${i}**`;
    case "em":
    case "i":
      return `*${i}*`;
    case "del":
    case "s":
      return `~~${i}~~`;
    case "a":
      {
        const s = n.getAttribute("href");
        return s ? `[${i || kNi(s)}](${I$l(s)})` : i;
      }
    case "img":
      {
        const s = n.getAttribute("src");
        return s ? `![${kNi(n.getAttribute("alt") ?? "")}](${I$l(s)})` : "";
      }
    default:
      return i;
  }
}
function zDf(e) {
  return E$l(Array.from(e.childNodes).map(x$l).join(""));
}
function KDf(e) {
  const t = e.style.textAlign || e.getAttribute("align");
  return t === "left" || t === "center" || t === "right" ? t : void 0;
}
function YDf(e) {
  switch (e) {
    case "left":
      return ":---";
    case "center":
      return ":---:";
    case "right":
      return "---:";
    default:
      return "---";
  }
}
function A$l(e, t) {
  const n = [];
  for (const i of Array.from(e.cells)) {
    n.push(zDf(i));
    for (let r = 1; r < i.colSpan; r += 1) n.push("");
  }
  for (; n.length < t;) n.push("");
  return `| ${n.slice(0, t).join(" | ")} |`;
}
function R$l(e) {
  const t = Array.from(e.rows).filter(s => s.closest("table") === e && s.cells.length > 0);
  let n = 0;
  for (const s of t) {
    let o = 0;
    for (const a of Array.from(s.cells)) o += a.colSpan;
    n = Math.max(n, o);
  }
  if (t.length === 0 || n === 0) return;
  const i = t.find(s => s.parentElement?.tagName.toLowerCase() === "thead") ?? t[0],
    r = [];
  for (const s of Array.from(i.cells)) {
    r.push(KDf(s));
    for (let o = 1; o < s.colSpan; o += 1) r.push(void 0);
  }
  for (; r.length < n;) r.push(void 0);
  return [A$l(i, n), `| ${r.slice(0, n).map(YDf).join(" | ")} |`, ...t.filter(s => s !== i).map(s => A$l(s, n))].join(`
`);
}
function XDf({
  table: e,
  node: t,
  sourceText: n,
  isStreaming: i
}) {
  const r = i ? void 0 : jDf(t, n);
  return r && VDf(r) ? r : R$l(e);
}
function ZDf(e) {
  const t = e.currentTarget.ownerDocument.defaultView;
  if ((t && e.target instanceof t.Element ? e.target : t && e.target instanceof t.Node ? e.target.parentElement : null)?.closest("img, video")) return !0;
  const i = t?.getSelection();
  return !i || i.isCollapsed || i.rangeCount === 0 ? !1 : i.getRangeAt(0).intersectsNode(e.currentTarget);
}
var M$l = W({
  "markdownTableContextMenu.js"() {
    "use strict";

    I(), T$l();
  }
});
function QDf(e, t) {
  return VEn.set(e, t), () => {
    VEn.get(e) === t && VEn.delete(e);
  };
}
function JDf(e) {
  const t = VEn.get(e)?.() ?? R$l(e);
  if (!t) return;
  const n = e.cloneNode(!0),
    i = e.ownerDocument.defaultView?.HTMLTableElement;
  if (!(!i || !(n instanceof i))) {
    n.querySelectorAll("colgroup, .column-resize-handle, [aria-hidden='true']").forEach(r => r.remove());
    for (const r of [n, ...n.querySelectorAll("*")]) {
      const s = r.style.textAlign;
      for (const o of r.getAttributeNames()) {
        const a = P$l.has(o) && r.getAttribute(o) === "1";
        (!D$l.has(o) || a) && r.removeAttribute(o);
      }
      L$l.has(s) && !r.hasAttribute("align") && r.setAttribute("align", s);
    }
    return {
      markdown: t,
      html: n.outerHTML
    };
  }
}
async function ePf(e) {
  const {
    targetWindow: t,
    content: n,
    writeText: i
  } = e;
  let r = !1;
  const s = a => {
      a.clipboardData !== null && (a.clipboardData.setData("text/html", n.html), a.clipboardData.setData("text/plain", n.markdown), a.preventDefault(), r = !0);
    },
    o = t.document;
  o.addEventListener("copy", s);
  try {
    o.execCommand("copy");
  } catch {
    r = !1;
  } finally {
    o.removeEventListener("copy", s);
  }
  r || (await i(n.markdown));
}
var VEn,
  D$l,
  P$l,
  L$l,
  N$l = W({
    "markdownTableClipboard.js"() {
      "use strict";

      I(), M$l(), VEn = new WeakMap(), D$l = new Set(["href", "src", "alt", "colspan", "rowspan", "align"]), P$l = new Set(["colspan", "rowspan"]), L$l = new Set(["left", "center", "right"]);
    }
  });
function tPf() {
  return {
    enter: {
      mathFlow: e,
      mathFlowFenceMeta: t,
      mathText: s
    },
    exit: {
      mathFlow: r,
      mathFlowFence: i,
      mathFlowFenceMeta: n,
      mathFlowValue: a,
      mathText: o,
      mathTextData: a
    }
  };
  function e(c) {
    const l = {
      type: "element",
      tagName: "code",
      properties: {
        className: ["language-math", "math-display"]
      },
      children: []
    };
    this.enter({
      type: "math",
      meta: null,
      value: "",
      data: {
        hName: "pre",
        hChildren: [l]
      }
    }, c);
  }
  function t() {
    this.buffer();
  }
  function n() {
    const c = this.resume(),
      l = this.stack[this.stack.length - 1];
    l.type, l.meta = c;
  }
  function i() {
    this.data.mathFlowInside || (this.buffer(), this.data.mathFlowInside = !0);
  }
  function r(c) {
    const l = this.resume().replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""),
      u = this.stack[this.stack.length - 1];
    u.type, this.exit(c), u.value = l;
    const h = u.data.hChildren[0];
    h.type, h.tagName, h.children.push({
      type: "text",
      value: l
    }), this.data.mathFlowInside = void 0;
  }
  function s(c) {
    this.enter({
      type: "inlineMath",
      value: "",
      data: {
        hName: "code",
        hProperties: {
          className: ["language-math", "math-inline"]
        },
        hChildren: []
      }
    }, c), this.buffer();
  }
  function o(c) {
    const l = this.resume(),
      u = this.stack[this.stack.length - 1];
    u.type, this.exit(c), u.value = l, u.data.hChildren.push({
      type: "text",
      value: l
    });
  }
  function a(c) {
    this.config.enter.data.call(this, c), this.config.exit.data.call(this, c);
  }
}
function nPf(e) {
  let t = (e || {}).singleDollarTextMath;
  return t == null && (t = !0), i.peek = r, {
    unsafe: [{
      character: "\r",
      inConstruct: "mathFlowMeta"
    }, {
      character: `
`,
      inConstruct: "mathFlowMeta"
    }, {
      character: "$",
      after: t ? void 0 : "\\$",
      inConstruct: "phrasing"
    }, {
      character: "$",
      inConstruct: "mathFlowMeta"
    }, {
      atBreak: !0,
      character: "$",
      after: "\\$"
    }],
    handlers: {
      math: n,
      inlineMath: i
    }
  };
  function n(s, o, a, c) {
    const l = s.value || "",
      u = a.createTracker(c),
      h = "$".repeat(Math.max(LAl(l, "$") + 1, 2)),
      p = a.enter("mathFlow");
    let g = u.move(h);
    if (s.meta) {
      const f = a.enter("mathFlowMeta");
      g += u.move(a.safe(s.meta, {
        after: `
`,
        before: g,
        encode: ["$"],
        ...u.current()
      })), f();
    }
    return g += u.move(`
`), l && (g += u.move(l + `
`)), g += u.move(h), p(), g;
  }
  function i(s, o, a) {
    let c = s.value || "",
      l = 1;
    for (t || l++; new RegExp("(^|[^$])" + "\\$".repeat(l) + "([^$]|$)").test(c);) l++;
    const u = "$".repeat(l);
    /[^ \r\n]/.test(c) && (/^[ \r\n]/.test(c) && /[ \r\n]$/.test(c) || /^\$|\$$/.test(c)) && (c = " " + c + " ");
    let h = -1;
    for (; ++h < a.unsafe.length;) {
      const p = a.unsafe[h];
      if (!p.atBreak) continue;
      const g = a.compilePattern(p);
      let f;
      for (; f = g.exec(c);) {
        let v = f.index;
        c.codePointAt(v) === 10 && c.codePointAt(v - 1) === 13 && v--, c = c.slice(0, v) + " " + c.slice(f.index + 1);
      }
    }
    return u + c + u;
  }
  function r() {
    return "$";
  }
}
var iPf = W({
  "index.js"() {
    I(), FDe(), NAl();
  }
});
function O$l(e) {
  return {
    tokenize: t,
    concrete: !0,
    name: "mathFlow"
  };
  function t(n, i, r) {
    const s = this,
      o = s.events[s.events.length - 1],
      a = o && o[1].type === "linePrefix" ? o[2].sliceSerialize(o[1], !0).length : 0;
    let c = 0;
    return l;
    function l(H) {
      return n.enter("mathFlow"), n.enter("mathFlowFence"), n.enter("mathFlowFenceSequence"), u(H);
    }
    function u(H) {
      if (e === "dollar") {
        if (H === 36) return n.consume(H), c++, u;
      } else {
        if (c === 0 && H === 92) return n.consume(H), c = 1, u;
        if (c === 1 && H === 91) return n.consume(H), c = 2, u;
      }
      return c < 2 ? r(H) : (n.exit("mathFlowFenceSequence"), e === "backslash" ? n.check({
        tokenize: O,
        partial: !0
      }, A, x)(H) : fw(n, h, "whitespace")(H));
    }
    function h(H) {
      return H === null || af(H) ? g(H) : (n.enter("mathFlowFenceMeta"), n.enter("chunkString", {
        contentType: "string"
      }), p(H));
    }
    function p(H) {
      return H === null || af(H) ? (n.exit("chunkString"), n.exit("mathFlowFenceMeta"), g(H)) : e === "dollar" && H === 36 ? r(H) : (n.consume(H), p);
    }
    function g(H) {
      return n.exit("mathFlowFence"), s.interrupt ? i(H) : n.attempt(EAs, f, E)(H);
    }
    function f(H) {
      return n.attempt({
        tokenize: w,
        partial: !0
      }, E, v)(H);
    }
    function v(H) {
      return (a ? fw(n, b, "linePrefix", a + 1) : b)(H);
    }
    function b(H) {
      return H === null ? E(H) : af(H) ? n.attempt(EAs, f, E)(H) : (n.enter("mathFlowValue"), y(H));
    }
    function y(H) {
      return H === null || af(H) ? (n.exit("mathFlowValue"), b(H)) : (n.consume(H), y);
    }
    function w(H, B, G) {
      let j = 0;
      return fw(H, q, "linePrefix", s.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
      function q(Z) {
        return H.enter("mathFlowFence"), H.enter("mathFlowFenceSequence"), z(Z);
      }
      function z(Z) {
        if (e === "dollar") {
          if (Z === 36) return j++, H.consume(Z), z;
        } else {
          if (j === 0 && Z === 92) return j = 1, H.consume(Z), z;
          if (j === 1 && Z === 93) return j = 2, H.consume(Z), z;
        }
        return e === "dollar" && j < c || e === "backslash" && j !== c ? G(Z) : (H.exit("mathFlowFenceSequence"), fw(H, Y, "whitespace")(Z));
      }
      function Y(Z) {
        return Z === null || af(Z) ? (H.exit("mathFlowFence"), B(Z)) : G(Z);
      }
    }
    function E(H) {
      return n.exit("mathFlow"), i(H);
    }
    function x(H) {
      return fw(n, h, "whitespace")(H);
    }
    function A(H) {
      return fw(n, M, "whitespace")(H);
    }
    function M(H) {
      return n.exit("mathFlowFence"), D(H);
    }
    function D(H) {
      return H === null || af(H) ? E(H) : n.attempt({
        tokenize: F,
        partial: !0
      }, E, L)(H);
    }
    function L(H) {
      return n.enter("mathFlowValue"), n.consume(H), n.exit("mathFlowValue"), D;
    }
    function O(H, B, G) {
      return j;
      function j(Y) {
        return Y === null || af(Y) ? G(Y) : (H.enter("mathFlowValue"), q(Y));
      }
      function q(Y) {
        return Y === null || af(Y) ? (H.exit("mathFlowValue"), G(Y)) : Y === 92 ? (H.consume(Y), z) : (H.consume(Y), q);
      }
      function z(Y) {
        return Y === 93 ? (H.consume(Y), H.exit("mathFlowValue"), B(Y)) : q(Y);
      }
    }
    function F(H, B, G) {
      return j;
      function j(Z) {
        return fw(H, q, "whitespace")(Z);
      }
      function q(Z) {
        return Z !== 92 ? G(Z) : (H.enter("mathFlowFence"), H.enter("mathFlowFenceSequence"), H.consume(Z), z);
      }
      function z(Z) {
        return Z !== 93 ? G(Z) : (H.consume(Z), H.exit("mathFlowFenceSequence"), fw(H, Y, "whitespace"));
      }
      function Y(Z) {
        return Z === null || af(Z) ? (H.exit("mathFlowFence"), B(Z)) : G(Z);
      }
    }
  }
}
function rPf(e, t, n) {
  const i = this;
  return r;
  function r(o) {
    return o === null ? t(o) : (e.enter("lineEnding"), e.consume(o), e.exit("lineEnding"), s);
  }
  function s(o) {
    return i.parser.lazy[i.now().line] ? n(o) : t(o);
  }
}
var F$l,
  B$l,
  EAs,
  sPf = W({
    "math-flow.js"() {
      I(), G6(), tE(), F$l = O$l("dollar"), B$l = O$l("backslash"), EAs = {
        tokenize: rPf,
        partial: !0
      };
    }
  });
function oPf(e) {
  let n = (e || {}).singleDollarTextMath;
  return n == null && (n = !0), {
    dollar: aPf(n),
    backslash: [U$l(40, 41), U$l(91, 93)]
  };
}
function aPf(e) {
  return {
    tokenize: t,
    resolve: $$l,
    previous: lPf,
    name: "mathText"
  };
  function t(n, i, r) {
    const s = this;
    let o = 0,
      a,
      c;
    return l;
    function l(f) {
      return n.enter("mathText"), n.enter("mathTextSequence"), u(f);
    }
    function u(f) {
      return f === 36 ? (n.consume(f), o++, u) : o < 2 && !e ? r(f) : (n.exit("mathTextSequence"), h(f));
    }
    function h(f) {
      return f === null ? r(f) : f === 36 ? (c = n.enter("mathTextSequence"), a = 0, g(f)) : f === 32 ? (n.enter("space"), n.consume(f), n.exit("space"), h) : af(f) ? (n.enter("lineEnding"), n.consume(f), n.exit("lineEnding"), h) : (n.enter("mathTextData"), p(f));
    }
    function p(f) {
      return f === null || f === 32 || f === 36 || af(f) ? (n.exit("mathTextData"), h(f)) : (n.consume(f), p);
    }
    function g(f) {
      return f === 36 ? (n.consume(f), a++, g) : a === o ? (n.exit("mathTextSequence"), n.exit("mathText"), i(f)) : (c.type = "mathTextData", p(f));
    }
  }
}
function cPf(e) {
  let t = e.length;
  for (; t--;) {
    const n = e[t][1];
    if ((n.type === "labelLink" || n.type === "labelImage") && !n._balanced) return !0;
  }
  return !1;
}
function U$l(e, t) {
  return {
    tokenize: n,
    resolve: $$l,
    previous: uPf,
    name: "mathText"
  };
  function n(i, r, s) {
    const o = this;
    let a = 0,
      c,
      l;
    return u;
    function u(v) {
      return e === 91 && cPf(o.events) ? s(v) : (i.enter("mathText"), i.enter("mathTextSequence"), h(v));
    }
    function h(v) {
      return a === 0 && v === 92 ? (i.consume(v), a = 1, h) : a === 1 && v === e ? (i.consume(v), a = 2, h) : a < 2 ? s(v) : (i.exit("mathTextSequence"), p(v));
    }
    function p(v) {
      return v === null ? s(v) : v === 92 ? (l = i.enter("mathTextSequence"), c = 0, f(v)) : v === 32 ? (i.enter("space"), i.consume(v), i.exit("space"), p) : af(v) ? (i.enter("lineEnding"), i.consume(v), i.exit("lineEnding"), p) : (i.enter("mathTextData"), g(v));
    }
    function g(v) {
      return v === null || v === 32 || v === 92 || af(v) ? (i.exit("mathTextData"), p(v)) : (i.consume(v), g);
    }
    function f(v) {
      if (c === 2) return i.exit("mathTextSequence"), i.exit("mathText"), r(v);
      if (c === 0) {
        if (v === 92) return i.consume(v), c = 1, f;
      } else if (c === 1 && v === t) return i.consume(v), c = 2, f;
      return l.type = "mathTextData", g(v);
    }
  }
}
function $$l(e) {
  let t = e.length - 4,
    n = 3,
    i,
    r;
  if ((e[n][1].type === "lineEnding" || e[n][1].type === "space") && (e[t][1].type === "lineEnding" || e[t][1].type === "space")) {
    for (i = n; ++i < t;) if (e[i][1].type === "mathTextData") {
      e[t][1].type = "mathTextPadding", e[n][1].type = "mathTextPadding", n += 2, t -= 2;
      break;
    }
  }
  for (i = n - 1, t++; ++i <= t;) r === void 0 ? i !== t && e[i][1].type !== "lineEnding" && (r = i) : (i === t || e[i][1].type === "lineEnding") && (e[r][1].type = "mathTextData", i !== r + 2 && (e[r][1].end = e[i - 1][1].end, e.splice(r + 2, i - r - 2), t -= i - r - 2, i = r + 2), r = void 0);
  return e;
}
function lPf(e) {
  return e !== 36 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function uPf(e) {
  return e !== 92 || this.events[this.events.length - 1][1].type === "characterEscape";
}
var dPf = W({
  "math-text.js"() {
    I(), tE();
  }
});
function hPf(e) {
  const t = oPf(e);
  return {
    flow: {
      36: F$l,
      92: B$l
    },
    text: {
      36: t.dollar,
      92: t.backslash
    }
  };
}
var pPf = W({
  "syntax.js"() {
    I(), sPf(), dPf();
  }
});
function mPf(e) {
  if ("default" in e) return e.default;
  var t = e.type,
    n = Array.isArray(t) ? t[0] : t;
  if (typeof n != "string") return n.enum[0];
  switch (n) {
    case "boolean":
      return !1;
    case "string":
      return "";
    case "number":
      return 0;
    case "object":
      return {};
  }
}
function gPf(e) {
  for (var t = 0; t < MNi.length; t++) for (var n = MNi[t], i = 0; i < n.blocks.length; i++) {
    var r = n.blocks[i];
    if (e >= r[0] && e <= r[1]) return n.name;
  }
  return null;
}
function H$l(e) {
  for (var t = 0; t < KEn.length; t += 2) if (e >= KEn[t] && e <= KEn[t + 1]) return !0;
  return !1;
}
function fPf(e) {
  if (e instanceof $se) return e;
  throw new Error("Expected symbolNode but got " + String(e) + ".");
}
function vPf(e) {
  if (e instanceof jbt) return e;
  throw new Error("Expected span<HtmlDomNode> but got " + String(e) + ".");
}
function _Pf(e, t) {
  i1e[e] = t;
}
function IAs(e, t, n) {
  if (!i1e[t]) throw new Error("Font metrics not found for font: " + t + ".");
  var i = e.charCodeAt(0),
    r = i1e[t][i];
  if (!r && e[0] in FAs && (i = FAs[e[0]].charCodeAt(0), r = i1e[t][i]), !r && n === "text" && H$l(i) && (r = i1e[t][77]), r) return {
    depth: r[0],
    height: r[1],
    italic: r[2],
    skew: r[3],
    width: r[4]
  };
}
function bPf(e) {
  var t;
  if (e >= 5 ? t = 0 : e >= 3 ? t = 1 : t = 2, !LNi[t]) {
    var n = LNi[t] = {
      cssEmPerMu: XEn.quad[t] / 18
    };
    for (var i in XEn) XEn.hasOwnProperty(i) && (n[i] = XEn[i][t]);
  }
  return LNi[t];
}
function Zt(e, t, n, i, r, s) {
  x2[e][r] = {
    font: t,
    group: n,
    replace: i
  }, s && i && (x2[e][i] = x2[e][r]);
}
function jm(e) {
  for (var {
      type: t,
      names: n,
      props: i,
      handler: r,
      htmlBuilder: s,
      mathmlBuilder: o
    } = e, a = {
      type: t,
      numArgs: i.numArgs,
      argTypes: i.argTypes,
      allowedInArgument: !!i.allowedInArgument,
      allowedInText: !!i.allowedInText,
      allowedInMath: i.allowedInMath === void 0 ? !0 : i.allowedInMath,
      numOptionalArgs: i.numOptionalArgs || 0,
      infix: !!i.infix,
      primitive: !!i.primitive,
      handler: r
    }, c = 0; c < n.length; ++c) KAs[n[c]] = a;
  t && (s && (rIn[t] = s), o && (sIn[t] = o));
}
function Ubt(e) {
  var {
    type: t,
    htmlBuilder: n,
    mathmlBuilder: i
  } = e;
  jm({
    type: t,
    names: [],
    props: {
      numArgs: 0
    },
    handler() {
      throw new Error("Should never be called.");
    },
    htmlBuilder: n,
    mathmlBuilder: i
  });
}
function wNi(e, t) {
  var n = Vd(["base"], e, t),
    i = Vd(["strut"]);
  return i.style.height = Qh(n.height + n.depth), n.depth && (i.style.verticalAlign = Qh(-n.depth)), n.children.unshift(i), n;
}
function xAs(e, t) {
  var n = null;
  e.length === 1 && e[0].type === "tag" && (n = e[0].tag, e = e[0].body);
  var i = a8(e, t, "root"),
    r;
  i.length === 2 && i[1].hasClass("tag") && (r = i.pop());
  for (var s = [], o = [], a = 0; a < i.length; a++) if (o.push(i[a]), i[a].hasClass("mbin") || i[a].hasClass("mrel") || i[a].hasClass("allowbreak")) {
    for (var c = !1; a < i.length - 1 && i[a + 1].hasClass("mspace") && !i[a + 1].hasClass("newline");) a++, o.push(i[a]), i[a].hasClass("nobreak") && (c = !0);
    c || (s.push(wNi(o, t)), o = []);
  } else i[a].hasClass("newline") && (o.pop(), o.length > 0 && (s.push(wNi(o, t)), o = []), s.push(i[a]));
  o.length > 0 && s.push(wNi(o, t));
  var l;
  n ? (l = wNi(a8(n, t, !0), t), l.classes = ["tag"], s.push(l)) : r && s.push(r);
  var u = Vd(["katex-html"], s);
  if (u.setAttribute("aria-hidden", "true"), l) {
    var h = l.children[0];
    h.style.height = Qh(u.height + u.depth), u.depth && (h.style.verticalAlign = Qh(-u.depth));
  }
  return u;
}
function W$l(e) {
  return new Gbt(e);
}
function AAs(e) {
  if (!e) return !1;
  if (e.type === "mi" && e.children.length === 1) {
    var t = e.children[0];
    return t instanceof Y6 && t.text === ".";
  } else if (e.type === "mo" && e.children.length === 1 && e.getAttribute("separator") === "true" && e.getAttribute("lspace") === "0em" && e.getAttribute("rspace") === "0em") {
    var n = e.children[0];
    return n instanceof Y6 && n.text === ",";
  } else return !1;
}
function G$l(e, t, n, i, r) {
  var s = Wse(e, n),
    o;
  s.length === 1 && s[0] instanceof xh && NHl.has(s[0].type) ? o = s[0] : o = new xh("mrow", s);
  var a = new xh("annotation", [new Y6(t)]);
  a.setAttribute("encoding", "application/x-tex");
  var c = new xh("semantics", [o, a]),
    l = new xh("math", [c]);
  l.setAttribute("xmlns", "http://www.w3.org/1998/Math/MathML"), i && l.setAttribute("display", "block");
  var u = r ? "katex" : "katex-mathml";
  return Vd([u], [l]);
}
function $w(e, t) {
  if (!e || e.type !== t) throw new Error("Expected node of type " + t + ", but got " + (e ? "node of type " + e.type : String(e)));
  return e;
}
function CNi(e) {
  var t = TNi(e);
  if (!t) throw new Error("Expected node of symbol group type, but got " + (e ? "node of type " + e.type : String(e)));
  return t;
}
function TNi(e) {
  return e && (e.type === "atom" || kHl.hasOwnProperty(e.type)) ? e : null;
}
function j$l(e, t) {
  var n = a8(e.body, t, !0);
  return Vd([e.mclass], n, t);
}
function V$l(e, t) {
  var n,
    i = Wse(e.body, t);
  return e.mclass === "minner" ? n = new xh("mpadded", i) : e.mclass === "mord" ? e.isCharacterBox ? (n = i[0], n.type = "mi") : n = new xh("mi", i) : (e.isCharacterBox ? (n = i[0], n.type = "mo") : n = new xh("mo", i), e.mclass === "mbin" ? (n.attributes.lspace = "0.22em", n.attributes.rspace = "0.22em") : e.mclass === "mpunct" ? (n.attributes.lspace = "0em", n.attributes.rspace = "0.17em") : e.mclass === "mopen" || e.mclass === "mclose" ? (n.attributes.lspace = "0em", n.attributes.rspace = "0em") : e.mclass === "minner" && (n.attributes.lspace = "0.0556em", n.attributes.width = "+0.1111em")), n;
}
function yPf(e, t, n) {
  var i = jHl[e];
  switch (i) {
    case "\\\\cdrightarrow":
    case "\\\\cdleftarrow":
      return n.callFunction(i, [t[0]], [t[1]]);
    case "\\uparrow":
    case "\\downarrow":
      {
        var r = n.callFunction("\\\\cdleft", [t[0]], []),
          s = {
            type: "atom",
            text: i,
            mode: "math",
            family: "rel"
          },
          o = n.callFunction("\\Big", [s], []),
          a = n.callFunction("\\\\cdright", [t[1]], []),
          c = {
            type: "ordgroup",
            mode: "math",
            body: [r, o, a]
          };
        return n.callFunction("\\\\cdparent", [c], []);
      }
    case "\\\\cdlongequal":
      return n.callFunction("\\\\cdlongequal", [], []);
    case "\\Vert":
      {
        var l = {
          type: "textord",
          text: "\\Vert",
          mode: "math"
        };
        return n.callFunction("\\Big", [l], []);
      }
    default:
      return {
        type: "textord",
        text: " ",
        mode: "math"
      };
  }
}
function SPf(e) {
  var t = [];
  for (e.gullet.beginGroup(), e.gullet.macros.set("\\cr", "\\\\\\relax"), e.gullet.beginGroup();;) {
    t.push(e.parseExpression(!1, "\\\\")), e.gullet.endGroup(), e.gullet.beginGroup();
    var n = e.fetch().text;
    if (n === "&" || n === "\\\\") e.consume();else if (n === "\\end") {
      t[t.length - 1].length === 0 && t.pop();
      break;
    } else throw new Wh("Expected \\\\ or \\cr or \\end", e.nextToken);
  }
  for (var i = [], r = [i], s = 0; s < t.length; s++) {
    for (var o = t[s], a = rRs(), c = 0; c < o.length; c++) if (!sRs(o[c])) a.body.push(o[c]);else {
      i.push(a), c += 1;
      var l = CNi(o[c]).text,
        u = new Array(2);
      if (u[0] = {
        type: "ordgroup",
        mode: "math",
        body: []
      }, u[1] = {
        type: "ordgroup",
        mode: "math",
        body: []
      }, !"=|.".includes(l)) if ("<>AV".includes(l)) for (var h = 0; h < 2; h++) {
        for (var p = !0, g = c + 1; g < o.length; g++) {
          if (VHl(o[g], l)) {
            p = !1, c = g;
            break;
          }
          if (sRs(o[g])) throw new Wh("Missing a " + l + " character to complete a CD arrow.", o[g]);
          u[h].body.push(o[g]);
        }
        if (p) throw new Wh("Missing a " + l + " character to complete a CD arrow.", o[c]);
      } else throw new Wh('Expected one of "<>AV=|." after @', o[c]);
      var f = yPf(l, u, e),
        v = {
          type: "styling",
          body: [f],
          mode: "math",
          style: "display"
        };
      i.push(v), a = rRs();
    }
    s % 2 === 0 ? i.push(a) : i.shift(), i = [], r.push(i);
  }
  e.gullet.endGroup(), e.gullet.endGroup();
  var b = new Array(r[0].length).fill({
    type: "align",
    align: "c",
    pregap: .25,
    postgap: .25
  });
  return {
    type: "array",
    mode: "math",
    body: r,
    arraystretch: 1,
    addJot: !0,
    rowGaps: [null],
    cols: b,
    colSeparationType: "CD",
    hLinesBeforeRow: new Array(r.length + 1).fill([])
  };
}
function ENi(e, t) {
  var n = TNi(e);
  if (n && nWl.has(n.text)) return n;
  throw n ? new Wh("Invalid delimiter '" + n.text + "' after '" + t.funcName + "'", e) : new Wh("Invalid delimiter type '" + e.type + "'", e);
}
function q$l(e) {
  if (!e.body) throw new Error("Bug: The leftright ParseNode wasn't fully parsed.");
}
function YDe(e) {
  for (var {
      type: t,
      names: n,
      props: i,
      handler: r,
      htmlBuilder: s,
      mathmlBuilder: o
    } = e, a = {
      type: t,
      numArgs: i.numArgs || 0,
      allowedInText: !1,
      numOptionalArgs: 0,
      handler: r
    }, c = 0; c < n.length; ++c) bRs[n[c]] = a;
  s && (rIn[t] = s), o && (sIn[t] = o);
}
function Li(e, t) {
  yRs[e] = t;
}
function z$l(e) {
  var t = [];
  e.consumeSpaces();
  var n = e.fetch().text;
  for (n === "\\relax" && (e.consume(), e.consumeSpaces(), n = e.fetch().text); n === "\\hline" || n === "\\hdashline";) e.consume(), t.push(n === "\\hdashline"), e.consumeSpaces(), n = e.fetch().text;
  return t;
}
function RAs(e) {
  if (!e.includes("ed")) return !e.includes("*");
}
function gQe(e, t, n) {
  var {
    hskipBeforeAndAfter: i,
    addJot: r,
    cols: s,
    arraystretch: o,
    colSeparationType: a,
    autoTag: c,
    singleRow: l,
    emptySingleRow: u,
    maxNumCols: h,
    leqno: p
  } = t;
  if (e.gullet.beginGroup(), l || e.gullet.macros.set("\\cr", "\\\\\\relax"), !o) {
    var g = e.gullet.expandMacroAsText("\\arraystretch");
    if (g == null) o = 1;else if (o = parseFloat(g), !o || o < 0) throw new Wh("Invalid \\arraystretch: " + g);
  }
  e.gullet.beginGroup();
  var f = [],
    v = [f],
    b = [],
    y = [],
    w = c != null ? [] : void 0;
  function E() {
    c && e.gullet.macros.set("\\@eqnsw", "1", !0);
  }
  function x() {
    w && (e.gullet.macros.get("\\df@tag") ? (w.push(e.subparse([new w_e("\\df@tag")])), e.gullet.macros.set("\\df@tag", void 0, !0)) : w.push(!!c && e.gullet.macros.get("\\@eqnsw") === "1"));
  }
  for (E(), y.push(z$l(e));;) {
    var A = e.parseExpression(!1, l ? "\\end" : "\\\\");
    e.gullet.endGroup(), e.gullet.beginGroup();
    var M = {
      type: "ordgroup",
      mode: e.mode,
      body: A
    };
    n && (M = {
      type: "styling",
      mode: e.mode,
      style: n,
      body: [M]
    }), f.push(M);
    var D = e.fetch().text;
    if (D === "&") {
      if (h && f.length === h) {
        if (l || a) throw new Wh("Too many tab characters: &", e.nextToken);
        e.settings.reportNonstrict("textEnv", "Too few columns specified in the {array} column argument.");
      }
      e.consume();
    } else if (D === "\\end") {
      x(), f.length === 1 && M.type === "styling" && M.body.length === 1 && M.body[0].type === "ordgroup" && M.body[0].body.length === 0 && (v.length > 1 || !u) && v.pop(), y.length < v.length + 1 && y.push([]);
      break;
    } else if (D === "\\\\") {
      e.consume();
      var L = void 0;
      e.gullet.future().text !== " " && (L = e.parseSizeGroup(!0)), b.push(L ? L.value : null), x(), y.push(z$l(e)), f = [], v.push(f), E();
    } else throw new Wh("Expected & or \\\\ or \\cr or \\end", e.nextToken);
  }
  return e.gullet.endGroup(), e.gullet.endGroup(), {
    type: "array",
    mode: e.mode,
    addJot: r,
    arraystretch: o,
    body: v,
    cols: s,
    rowGaps: b,
    hskipBeforeAndAfter: i,
    hLinesBeforeRow: y,
    colSeparationType: a,
    tags: w,
    leqno: p
  };
}
function MAs(e) {
  return e.slice(0, 1) === "d" ? "display" : "text";
}
function K$l(e, t, n) {
  for (var i = a8(e, t, !1), r = t.sizeMultiplier / n.sizeMultiplier, s = 0; s < i.length; s++) {
    var o = i[s].classes.indexOf("sizing");
    o < 0 ? Array.prototype.push.apply(i[s].classes, t.sizingClasses(n)) : i[s].classes[o + 1] === "reset-size" + t.size && (i[s].classes[o + 1] = "reset-size" + n.size), i[s].height *= r, i[s].depth *= r;
  }
  return ePe(i);
}