function GGh(t) {
  return t.replace(/\s+/gu, " ").trim();
}
function PW1(t) {
  const e = GGh(t);
  let n = "`";
  for (; e.includes(n);) n += "`";
  const i = e.startsWith("`") || e.endsWith("`") ? " " : "";
  return `${n}${i}${u4r(e)}${i}${n}`;
}
function qGh(t) {
  return t.replaceAll("\\", "\\\\").replaceAll("(", "\\(").replaceAll(")", "\\)").replaceAll(" ", "%20");
}
function zGh(t) {
  const e = t.ownerDocument?.defaultView;
  if (e && t instanceof e.Text) return u4r(t.textContent ?? "");
  if (!e || !(t instanceof e.Element)) return "";
  const n = t;
  if (n.getAttribute("aria-hidden") === "true" || kba(n)) return "";
  const i = Array.from(n.childNodes).map(zGh).join("");
  switch (n.getAttribute("data-streamdown") ?? n.tagName.toLowerCase()) {
    case "br":
      return "<br>";
    case "code":
      return PW1(n.textContent ?? "");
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
        return s ? `[${i || u4r(s)}](${qGh(s)})` : i;
      }
    case "img":
      {
        const s = n.getAttribute("src");
        return s ? `![${u4r(n.getAttribute("alt") ?? "")}](${qGh(s)})` : "";
      }
    default:
      return i;
  }
}
function MW1(t) {
  return GGh(Array.from(t.childNodes).map(zGh).join(""));
}
function DW1(t) {
  const e = t.style.textAlign || t.getAttribute("align");
  return e === "left" || e === "center" || e === "right" ? e : void 0;
}
function NW1(t) {
  switch (t) {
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
function VGh(t, e) {
  const n = [];
  for (const i of Array.from(t.cells)) {
    n.push(MW1(i));
    for (let r = 1; r < i.colSpan; r += 1) n.push("");
  }
  for (; n.length < e;) n.push("");
  return `| ${n.slice(0, e).join(" | ")} |`;
}
function KGh(t) {
  const e = Array.from(t.rows).filter(s => s.closest("table") === t && s.cells.length > 0);
  let n = 0;
  for (const s of e) {
    let o = 0;
    for (const a of Array.from(s.cells)) o += a.colSpan;
    n = Math.max(n, o);
  }
  if (e.length === 0 || n === 0) return;
  const i = e.find(s => s.parentElement?.tagName.toLowerCase() === "thead") ?? e[0],
    r = [];
  for (const s of Array.from(i.cells)) {
    r.push(DW1(s));
    for (let o = 1; o < s.colSpan; o += 1) r.push(void 0);
  }
  for (; r.length < n;) r.push(void 0);
  return [VGh(i, n), `| ${r.slice(0, n).map(NW1).join(" | ")} |`, ...e.filter(s => s !== i).map(s => VGh(s, n))].join(`
`);
}
function LW1({
  table: t,
  node: e,
  sourceText: n,
  isStreaming: i
}) {
  const r = i ? void 0 : AW1(e, n);
  return r && RW1(r) ? r : KGh(t);
}
function OW1(t) {
  const e = t.currentTarget.ownerDocument.defaultView;
  if ((e && t.target instanceof e.Element ? t.target : e && t.target instanceof e.Node ? t.target.parentElement : null)?.closest("img, video")) return !0;
  const i = e?.getSelection();
  return !i || i.isCollapsed || i.rangeCount === 0 ? !1 : i.getRangeAt(0).intersectsNode(t.currentTarget);
}
var YGh = L({
  "markdownTableContextMenu.js"() {
    "use strict";

    E(), Cba();
  }
});
function FW1(t, e) {
  return Ifi.set(t, e), () => {
    Ifi.get(t) === e && Ifi.delete(t);
  };
}
function Tba(t) {
  const e = Ifi.get(t)?.() ?? KGh(t);
  if (!e) return;
  const n = t.cloneNode(!0),
    i = t.ownerDocument.defaultView?.HTMLTableElement;
  if (!(!i || !(n instanceof i))) {
    n.querySelectorAll("colgroup, .column-resize-handle, [aria-hidden='true']").forEach(r => r.remove());
    for (const r of [n, ...n.querySelectorAll("*")]) {
      const s = r.style.textAlign;
      for (const o of r.getAttributeNames()) {
        const a = QGh.has(o) && r.getAttribute(o) === "1";
        (!XGh.has(o) || a) && r.removeAttribute(o);
      }
      ZGh.has(s) && !r.hasAttribute("align") && r.setAttribute("align", s);
    }
    return {
      markdown: e,
      html: n.outerHTML
    };
  }
}
async function Eba(t) {
  const {
    targetWindow: e,
    content: n,
    writeText: i
  } = t;
  let r = !1;
  const s = a => {
      a.clipboardData !== null && (a.clipboardData.setData("text/html", n.html), a.clipboardData.setData("text/plain", n.markdown), a.preventDefault(), r = !0);
    },
    o = e.document;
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
var Ifi,
  XGh,
  QGh,
  ZGh,
  JGh = L({
    "markdownTableClipboard.js"() {
      "use strict";

      E(), YGh(), Ifi = new WeakMap(), XGh = new Set(["href", "src", "alt", "colspan", "rowspan", "align"]), QGh = new Set(["colspan", "rowspan"]), ZGh = new Set(["left", "center", "right"]);
    }
  });
function BW1() {
  return {
    enter: {
      mathFlow: t,
      mathFlowFenceMeta: e,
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
  function t(l) {
    const c = {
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
        hChildren: [c]
      }
    }, l);
  }
  function e() {
    this.buffer();
  }
  function n() {
    const l = this.resume(),
      c = this.stack[this.stack.length - 1];
    c.type, c.meta = l;
  }
  function i() {
    this.data.mathFlowInside || (this.buffer(), this.data.mathFlowInside = !0);
  }
  function r(l) {
    const c = this.resume().replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""),
      u = this.stack[this.stack.length - 1];
    u.type, this.exit(l), u.value = c;
    const d = u.data.hChildren[0];
    d.type, d.tagName, d.children.push({
      type: "text",
      value: c
    }), this.data.mathFlowInside = void 0;
  }
  function s(l) {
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
    }, l), this.buffer();
  }
  function o(l) {
    const c = this.resume(),
      u = this.stack[this.stack.length - 1];
    u.type, this.exit(l), u.value = c, u.data.hChildren.push({
      type: "text",
      value: c
    });
  }
  function a(l) {
    this.config.enter.data.call(this, l), this.config.exit.data.call(this, l);
  }
}
function UW1(t) {
  let e = (t || {}).singleDollarTextMath;
  return e == null && (e = !0), i.peek = r, {
    unsafe: [{
      character: "\r",
      inConstruct: "mathFlowMeta"
    }, {
      character: `
`,
      inConstruct: "mathFlowMeta"
    }, {
      character: "$",
      after: e ? void 0 : "\\$",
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
  function n(s, o, a, l) {
    const c = s.value || "",
      u = a.createTracker(l),
      d = "$".repeat(Math.max(sDh(c, "$") + 1, 2)),
      h = a.enter("mathFlow");
    let p = u.move(d);
    if (s.meta) {
      const f = a.enter("mathFlowMeta");
      p += u.move(a.safe(s.meta, {
        after: `
`,
        before: p,
        encode: ["$"],
        ...u.current()
      })), f();
    }
    return p += u.move(`
`), c && (p += u.move(c + `
`)), p += u.move(d), h(), p;
  }
  function i(s, o, a) {
    let l = s.value || "",
      c = 1;
    for (e || c++; new RegExp("(^|[^$])" + "\\$".repeat(c) + "([^$]|$)").test(l);) c++;
    const u = "$".repeat(c);
    /[^ \r\n]/.test(l) && (/^[ \r\n]/.test(l) && /[ \r\n]$/.test(l) || /^\$|\$$/.test(l)) && (l = " " + l + " ");
    let d = -1;
    for (; ++d < a.unsafe.length;) {
      const h = a.unsafe[d];
      if (!h.atBreak) continue;
      const p = a.compilePattern(h);
      let f;
      for (; f = p.exec(l);) {
        let g = f.index;
        l.codePointAt(g) === 10 && l.codePointAt(g - 1) === 13 && g--, l = l.slice(0, g) + " " + l.slice(f.index + 1);
      }
    }
    return u + l + u;
  }
  function r() {
    return "$";
  }
}
var jW1 = L({
  "index.js"() {
    E(), wWe(), oDh();
  }
});
function eqh(t) {
  return {
    tokenize: e,
    concrete: !0,
    name: "mathFlow"
  };
  function e(n, i, r) {
    const s = this,
      o = s.events[s.events.length - 1],
      a = o && o[1].type === "linePrefix" ? o[2].sliceSerialize(o[1], !0).length : 0;
    let l = 0;
    return c;
    function c(N) {
      return n.enter("mathFlow"), n.enter("mathFlowFence"), n.enter("mathFlowFenceSequence"), u(N);
    }
    function u(N) {
      if (t === "dollar") {
        if (N === 36) return n.consume(N), l++, u;
      } else {
        if (l === 0 && N === 92) return n.consume(N), l = 1, u;
        if (l === 1 && N === 91) return n.consume(N), l = 2, u;
      }
      return l < 2 ? r(N) : (n.exit("mathFlowFenceSequence"), t === "backslash" ? n.check({
        tokenize: P,
        partial: !0
      }, w, k)(N) : uT(n, d, "whitespace")(N));
    }
    function d(N) {
      return N === null || N_(N) ? p(N) : (n.enter("mathFlowFenceMeta"), n.enter("chunkString", {
        contentType: "string"
      }), h(N));
    }
    function h(N) {
      return N === null || N_(N) ? (n.exit("chunkString"), n.exit("mathFlowFenceMeta"), p(N)) : t === "dollar" && N === 36 ? r(N) : (n.consume(N), h);
    }
    function p(N) {
      return n.exit("mathFlowFence"), s.interrupt ? i(N) : n.attempt(Iba, f, S)(N);
    }
    function f(N) {
      return n.attempt({
        tokenize: y,
        partial: !0
      }, S, g)(N);
    }
    function g(N) {
      return (a ? uT(n, _, "linePrefix", a + 1) : _)(N);
    }
    function _(N) {
      return N === null ? S(N) : N_(N) ? n.attempt(Iba, f, S)(N) : (n.enter("mathFlowValue"), b(N));
    }
    function b(N) {
      return N === null || N_(N) ? (n.exit("mathFlowValue"), _(N)) : (n.consume(N), b);
    }
    function y(N, O, U) {
      let j = 0;
      return uT(N, $, "linePrefix", s.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
      function $(z) {
        return N.enter("mathFlowFence"), N.enter("mathFlowFenceSequence"), H(z);
      }
      function H(z) {
        if (t === "dollar") {
          if (z === 36) return j++, N.consume(z), H;
        } else {
          if (j === 0 && z === 92) return j = 1, N.consume(z), H;
          if (j === 1 && z === 93) return j = 2, N.consume(z), H;
        }
        return t === "dollar" && j < l || t === "backslash" && j !== l ? U(z) : (N.exit("mathFlowFenceSequence"), uT(N, W, "whitespace")(z));
      }
      function W(z) {
        return z === null || N_(z) ? (N.exit("mathFlowFence"), O(z)) : U(z);
      }
    }
    function S(N) {
      return n.exit("mathFlow"), i(N);
    }
    function k(N) {
      return uT(n, d, "whitespace")(N);
    }
    function w(N) {
      return uT(n, T, "whitespace")(N);
    }
    function T(N) {
      return n.exit("mathFlowFence"), I(N);
    }
    function I(N) {
      return N === null || N_(N) ? S(N) : n.attempt({
        tokenize: M,
        partial: !0
      }, S, A)(N);
    }
    function A(N) {
      return n.enter("mathFlowValue"), n.consume(N), n.exit("mathFlowValue"), I;
    }
    function P(N, O, U) {
      return j;
      function j(W) {
        return W === null || N_(W) ? U(W) : (N.enter("mathFlowValue"), $(W));
      }
      function $(W) {
        return W === null || N_(W) ? (N.exit("mathFlowValue"), U(W)) : W === 92 ? (N.consume(W), H) : (N.consume(W), $);
      }
      function H(W) {
        return W === 93 ? (N.consume(W), N.exit("mathFlowValue"), O(W)) : $(W);
      }
    }
    function M(N, O, U) {
      return j;
      function j(z) {
        return uT(N, $, "whitespace")(z);
      }
      function $(z) {
        return z !== 92 ? U(z) : (N.enter("mathFlowFence"), N.enter("mathFlowFenceSequence"), N.consume(z), H);
      }
      function H(z) {
        return z !== 93 ? U(z) : (N.consume(z), N.exit("mathFlowFenceSequence"), uT(N, W, "whitespace"));
      }
      function W(z) {
        return z === null || N_(z) ? (N.exit("mathFlowFence"), O(z)) : U(z);
      }
    }
  }
}
function $W1(t, e, n) {
  const i = this;
  return r;
  function r(o) {
    return o === null ? e(o) : (t.enter("lineEnding"), t.consume(o), t.exit("lineEnding"), s);
  }
  function s(o) {
    return i.parser.lazy[i.now().line] ? n(o) : e(o);
  }
}
var tqh,
  nqh,
  Iba,
  HW1 = L({
    "math-flow.js"() {
      E(), HW(), mR(), tqh = eqh("dollar"), nqh = eqh("backslash"), Iba = {
        tokenize: $W1,
        partial: !0
      };
    }
  });
function WW1(t) {
  let n = (t || {}).singleDollarTextMath;
  return n == null && (n = !0), {
    dollar: GW1(n),
    backslash: [iqh(40, 41), iqh(91, 93)]
  };
}
function GW1(t) {
  return {
    tokenize: e,
    resolve: rqh,
    previous: zW1,
    name: "mathText"
  };
  function e(n, i, r) {
    const s = this;
    let o = 0,
      a,
      l;
    return c;
    function c(f) {
      return n.enter("mathText"), n.enter("mathTextSequence"), u(f);
    }
    function u(f) {
      return f === 36 ? (n.consume(f), o++, u) : o < 2 && !t ? r(f) : (n.exit("mathTextSequence"), d(f));
    }
    function d(f) {
      return f === null ? r(f) : f === 36 ? (l = n.enter("mathTextSequence"), a = 0, p(f)) : f === 32 ? (n.enter("space"), n.consume(f), n.exit("space"), d) : N_(f) ? (n.enter("lineEnding"), n.consume(f), n.exit("lineEnding"), d) : (n.enter("mathTextData"), h(f));
    }
    function h(f) {
      return f === null || f === 32 || f === 36 || N_(f) ? (n.exit("mathTextData"), d(f)) : (n.consume(f), h);
    }
    function p(f) {
      return f === 36 ? (n.consume(f), a++, p) : a === o ? (n.exit("mathTextSequence"), n.exit("mathText"), i(f)) : (l.type = "mathTextData", h(f));
    }
  }
}
function qW1(t) {
  let e = t.length;
  for (; e--;) {
    const n = t[e][1];
    if ((n.type === "labelLink" || n.type === "labelImage") && !n._balanced) return !0;
  }
  return !1;
}
function iqh(t, e) {
  return {
    tokenize: n,
    resolve: rqh,
    previous: VW1,
    name: "mathText"
  };
  function n(i, r, s) {
    const o = this;
    let a = 0,
      l,
      c;
    return u;
    function u(g) {
      return t === 91 && qW1(o.events) ? s(g) : (i.enter("mathText"), i.enter("mathTextSequence"), d(g));
    }
    function d(g) {
      return a === 0 && g === 92 ? (i.consume(g), a = 1, d) : a === 1 && g === t ? (i.consume(g), a = 2, d) : a < 2 ? s(g) : (i.exit("mathTextSequence"), h(g));
    }
    function h(g) {
      return g === null ? s(g) : g === 92 ? (c = i.enter("mathTextSequence"), l = 0, f(g)) : g === 32 ? (i.enter("space"), i.consume(g), i.exit("space"), h) : N_(g) ? (i.enter("lineEnding"), i.consume(g), i.exit("lineEnding"), h) : (i.enter("mathTextData"), p(g));
    }
    function p(g) {
      return g === null || g === 32 || g === 92 || N_(g) ? (i.exit("mathTextData"), h(g)) : (i.consume(g), p);
    }
    function f(g) {
      if (l === 2) return i.exit("mathTextSequence"), i.exit("mathText"), r(g);
      if (l === 0) {
        if (g === 92) return i.consume(g), l = 1, f;
      } else if (l === 1 && g === e) return i.consume(g), l = 2, f;
      return c.type = "mathTextData", p(g);
    }
  }
}
function rqh(t) {
  let e = t.length - 4,
    n = 3,
    i,
    r;
  if ((t[n][1].type === "lineEnding" || t[n][1].type === "space") && (t[e][1].type === "lineEnding" || t[e][1].type === "space")) {
    for (i = n; ++i < e;) if (t[i][1].type === "mathTextData") {
      t[e][1].type = "mathTextPadding", t[n][1].type = "mathTextPadding", n += 2, e -= 2;
      break;
    }
  }
  for (i = n - 1, e++; ++i <= e;) r === void 0 ? i !== e && t[i][1].type !== "lineEnding" && (r = i) : (i === e || t[i][1].type === "lineEnding") && (t[r][1].type = "mathTextData", i !== r + 2 && (t[r][1].end = t[i - 1][1].end, t.splice(r + 2, i - r - 2), e -= i - r - 2, i = r + 2), r = void 0);
  return t;
}
function zW1(t) {
  return t !== 36 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function VW1(t) {
  return t !== 92 || this.events[this.events.length - 1][1].type === "characterEscape";
}
var KW1 = L({
  "math-text.js"() {
    E(), mR();
  }
});
function YW1(t) {
  const e = WW1(t);
  return {
    flow: {
      36: tqh,
      92: nqh
    },
    text: {
      36: e.dollar,
      92: e.backslash
    }
  };
}
var XW1 = L({
  "syntax.js"() {
    E(), HW1(), KW1();
  }
});
function QW1(t) {
  if ("default" in t) return t.default;
  var e = t.type,
    n = Array.isArray(e) ? e[0] : e;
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
function ZW1(t) {
  for (var e = 0; e < b4r.length; e++) for (var n = b4r[e], i = 0; i < n.blocks.length; i++) {
    var r = n.blocks[i];
    if (t >= r[0] && t <= r[1]) return n.name;
  }
  return null;
}
function sqh(t) {
  for (var e = 0; e < Rfi.length; e += 2) if (t >= Rfi[e] && t <= Rfi[e + 1]) return !0;
  return !1;
}
function JW1(t) {
  if (t instanceof v_e) return t;
  throw new Error("Expected symbolNode but got " + String(t) + ".");
}
function eG1(t) {
  if (t instanceof g$t) return t;
  throw new Error("Expected span<HtmlDomNode> but got " + String(t) + ".");
}
function tG1(t, e) {
  T5e[t] = e;
}
function xba(t, e, n) {
  if (!T5e[e]) throw new Error("Font metrics not found for font: " + e + ".");
  var i = t.charCodeAt(0),
    r = T5e[e][i];
  if (!r && t[0] in Bba && (i = Bba[t[0]].charCodeAt(0), r = T5e[e][i]), !r && n === "text" && sqh(i) && (r = T5e[e][77]), r) return {
    depth: r[0],
    height: r[1],
    italic: r[2],
    skew: r[3],
    width: r[4]
  };
}
function nG1(t) {
  var e;
  if (t >= 5 ? e = 0 : t >= 3 ? e = 1 : e = 2, !k4r[e]) {
    var n = k4r[e] = {
      cssEmPerMu: Mfi.quad[e] / 18
    };
    for (var i in Mfi) Mfi.hasOwnProperty(i) && (n[i] = Mfi[i][e]);
  }
  return k4r[e];
}
function En(t, e, n, i, r, s) {
  A4[t][r] = {
    font: e,
    group: n,
    replace: i
  }, s && i && (A4[t][i] = A4[t][r]);
}
function sv(t) {
  for (var {
      type: e,
      names: n,
      props: i,
      handler: r,
      htmlBuilder: s,
      mathmlBuilder: o
    } = t, a = {
      type: e,
      numArgs: i.numArgs,
      argTypes: i.argTypes,
      allowedInArgument: !!i.allowedInArgument,
      allowedInText: !!i.allowedInText,
      allowedInMath: i.allowedInMath === void 0 ? !0 : i.allowedInMath,
      numOptionalArgs: i.numOptionalArgs || 0,
      infix: !!i.infix,
      primitive: !!i.primitive,
      handler: r
    }, l = 0; l < n.length; ++l) Yba[n[l]] = a;
  e && (s && (jfi[e] = s), o && ($fi[e] = o));
}
function d$t(t) {
  var {
    type: e,
    htmlBuilder: n,
    mathmlBuilder: i
  } = t;
  sv({
    type: e,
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
function d4r(t, e) {
  var n = Ap(["base"], t, e),
    i = Ap(["strut"]);
  return i.style.height = Jm(n.height + n.depth), n.depth && (i.style.verticalAlign = Jm(-n.depth)), n.children.unshift(i), n;
}
function Aba(t, e) {
  var n = null;
  t.length === 1 && t[0].type === "tag" && (n = t[0].tag, t = t[0].body);
  var i = qz(t, e, "root"),
    r;
  i.length === 2 && i[1].hasClass("tag") && (r = i.pop());
  for (var s = [], o = [], a = 0; a < i.length; a++) if (o.push(i[a]), i[a].hasClass("mbin") || i[a].hasClass("mrel") || i[a].hasClass("allowbreak")) {
    for (var l = !1; a < i.length - 1 && i[a + 1].hasClass("mspace") && !i[a + 1].hasClass("newline");) a++, o.push(i[a]), i[a].hasClass("nobreak") && (l = !0);
    l || (s.push(d4r(o, e)), o = []);
  } else i[a].hasClass("newline") && (o.pop(), o.length > 0 && (s.push(d4r(o, e)), o = []), s.push(i[a]));
  o.length > 0 && s.push(d4r(o, e));
  var c;
  n ? (c = d4r(qz(n, e, !0), e), c.classes = ["tag"], s.push(c)) : r && s.push(r);
  var u = Ap(["katex-html"], s);
  if (u.setAttribute("aria-hidden", "true"), c) {
    var d = c.children[0];
    d.style.height = Jm(u.height + u.depth), u.depth && (d.style.verticalAlign = Jm(-u.depth));
  }
  return u;
}
function oqh(t) {
  return new f$t(t);
}
function Rba(t) {
  if (!t) return !1;
  if (t.type === "mi" && t.children.length === 1) {
    var e = t.children[0];
    return e instanceof YW && e.text === ".";
  } else if (t.type === "mo" && t.children.length === 1 && t.getAttribute("separator") === "true" && t.getAttribute("lspace") === "0em" && t.getAttribute("rspace") === "0em") {
    var n = t.children[0];
    return n instanceof YW && n.text === ",";
  } else return !1;
}
function aqh(t, e, n, i, r) {
  var s = b_e(t, n),
    o;
  s.length === 1 && s[0] instanceof pm && Jqh.has(s[0].type) ? o = s[0] : o = new pm("mrow", s);
  var a = new pm("annotation", [new YW(e)]);
  a.setAttribute("encoding", "application/x-tex");
  var l = new pm("semantics", [o, a]),
    c = new pm("math", [l]);
  c.setAttribute("xmlns", "http://www.w3.org/1998/Math/MathML"), i && c.setAttribute("display", "block");
  var u = r ? "katex" : "katex-mathml";
  return Ap([u], [c]);
}
function jT(t, e) {
  if (!t || t.type !== e) throw new Error("Expected node of type " + e + ", but got " + (t ? "node of type " + t.type : String(t)));
  return t;
}
function h4r(t) {
  var e = p4r(t);
  if (!e) throw new Error("Expected node of symbol group type, but got " + (t ? "node of type " + t.type : String(t)));
  return e;
}
function p4r(t) {
  return t && (t.type === "atom" || jqh.hasOwnProperty(t.type)) ? t : null;
}
function lqh(t, e) {
  var n = qz(t.body, e, !0);
  return Ap([t.mclass], n, e);
}
function cqh(t, e) {
  var n,
    i = b_e(t.body, e);
  return t.mclass === "minner" ? n = new pm("mpadded", i) : t.mclass === "mord" ? t.isCharacterBox ? (n = i[0], n.type = "mi") : n = new pm("mi", i) : (t.isCharacterBox ? (n = i[0], n.type = "mo") : n = new pm("mo", i), t.mclass === "mbin" ? (n.attributes.lspace = "0.22em", n.attributes.rspace = "0.22em") : t.mclass === "mpunct" ? (n.attributes.lspace = "0em", n.attributes.rspace = "0.17em") : t.mclass === "mopen" || t.mclass === "mclose" ? (n.attributes.lspace = "0em", n.attributes.rspace = "0em") : t.mclass === "minner" && (n.attributes.lspace = "0.0556em", n.attributes.width = "+0.1111em")), n;
}
function iG1(t, e, n) {
  var i = lzh[t];
  switch (i) {
    case "\\\\cdrightarrow":
    case "\\\\cdleftarrow":
      return n.callFunction(i, [e[0]], [e[1]]);
    case "\\uparrow":
    case "\\downarrow":
      {
        var r = n.callFunction("\\\\cdleft", [e[0]], []),
          s = {
            type: "atom",
            text: i,
            mode: "math",
            family: "rel"
          },
          o = n.callFunction("\\Big", [s], []),
          a = n.callFunction("\\\\cdright", [e[1]], []),
          l = {
            type: "ordgroup",
            mode: "math",
            body: [r, o, a]
          };
        return n.callFunction("\\\\cdparent", [l], []);
      }
    case "\\\\cdlongequal":
      return n.callFunction("\\\\cdlongequal", [], []);
    case "\\Vert":
      {
        var c = {
          type: "textord",
          text: "\\Vert",
          mode: "math"
        };
        return n.callFunction("\\Big", [c], []);
      }
    default:
      return {
        type: "textord",
        text: " ",
        mode: "math"
      };
  }
}
function rG1(t) {
  var e = [];
  for (t.gullet.beginGroup(), t.gullet.macros.set("\\cr", "\\\\\\relax"), t.gullet.beginGroup();;) {
    e.push(t.parseExpression(!1, "\\\\")), t.gullet.endGroup(), t.gullet.beginGroup();
    var n = t.fetch().text;
    if (n === "&" || n === "\\\\") t.consume();else if (n === "\\end") {
      e[e.length - 1].length === 0 && e.pop();
      break;
    } else throw new Lm("Expected \\\\ or \\cr or \\end", t.nextToken);
  }
  for (var i = [], r = [i], s = 0; s < e.length; s++) {
    for (var o = e[s], a = sya(), l = 0; l < o.length; l++) if (!oya(o[l])) a.body.push(o[l]);else {
      i.push(a), l += 1;
      var c = h4r(o[l]).text,
        u = new Array(2);
      if (u[0] = {
        type: "ordgroup",
        mode: "math",
        body: []
      }, u[1] = {
        type: "ordgroup",
        mode: "math",
        body: []
      }, !"=|.".includes(c)) if ("<>AV".includes(c)) for (var d = 0; d < 2; d++) {
        for (var h = !0, p = l + 1; p < o.length; p++) {
          if (czh(o[p], c)) {
            h = !1, l = p;
            break;
          }
          if (oya(o[p])) throw new Lm("Missing a " + c + " character to complete a CD arrow.", o[p]);
          u[d].body.push(o[p]);
        }
        if (h) throw new Lm("Missing a " + c + " character to complete a CD arrow.", o[l]);
      } else throw new Lm('Expected one of "<>AV=|." after @', o[l]);
      var f = iG1(c, u, t),
        g = {
          type: "styling",
          body: [f],
          mode: "math",
          style: "display"
        };
      i.push(g), a = sya();
    }
    s % 2 === 0 ? i.push(a) : i.shift(), i = [], r.push(i);
  }
  t.gullet.endGroup(), t.gullet.endGroup();
  var _ = new Array(r[0].length).fill({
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
    cols: _,
    colSeparationType: "CD",
    hLinesBeforeRow: new Array(r.length + 1).fill([])
  };
}
function m4r(t, e) {
  var n = p4r(t);
  if (n && yzh.has(n.text)) return n;
  throw n ? new Lm("Invalid delimiter '" + n.text + "' after '" + e.funcName + "'", t) : new Lm("Invalid delimiter type '" + t.type + "'", t);
}
function uqh(t) {
  if (!t.body) throw new Error("Bug: The leftright ParseNode wasn't fully parsed.");
}
function LWe(t) {
  for (var {
      type: e,
      names: n,
      props: i,
      handler: r,
      htmlBuilder: s,
      mathmlBuilder: o
    } = t, a = {
      type: e,
      numArgs: i.numArgs || 0,
      allowedInText: !1,
      numOptionalArgs: 0,
      handler: r
    }, l = 0; l < n.length; ++l) yya[n[l]] = a;
  s && (jfi[e] = s), o && ($fi[e] = o);
}
function Nr(t, e) {
  Sya[t] = e;
}
function dqh(t) {
  var e = [];
  t.consumeSpaces();
  var n = t.fetch().text;
  for (n === "\\relax" && (t.consume(), t.consumeSpaces(), n = t.fetch().text); n === "\\hline" || n === "\\hdashline";) t.consume(), e.push(n === "\\hdashline"), t.consumeSpaces(), n = t.fetch().text;
  return e;
}
function Pba(t) {
  if (!t.includes("ed")) return !t.includes("*");
}
function Dkt(t, e, n) {
  var {
    hskipBeforeAndAfter: i,
    addJot: r,
    cols: s,
    arraystretch: o,
    colSeparationType: a,
    autoTag: l,
    singleRow: c,
    emptySingleRow: u,
    maxNumCols: d,
    leqno: h
  } = e;
  if (t.gullet.beginGroup(), c || t.gullet.macros.set("\\cr", "\\\\\\relax"), !o) {
    var p = t.gullet.expandMacroAsText("\\arraystretch");
    if (p == null) o = 1;else if (o = parseFloat(p), !o || o < 0) throw new Lm("Invalid \\arraystretch: " + p);
  }
  t.gullet.beginGroup();
  var f = [],
    g = [f],
    _ = [],
    b = [],
    y = l != null ? [] : void 0;
  function S() {
    l && t.gullet.macros.set("\\@eqnsw", "1", !0);
  }
  function k() {
    y && (t.gullet.macros.get("\\df@tag") ? (y.push(t.subparse([new c2e("\\df@tag")])), t.gullet.macros.set("\\df@tag", void 0, !0)) : y.push(!!l && t.gullet.macros.get("\\@eqnsw") === "1"));
  }
  for (S(), b.push(dqh(t));;) {
    var w = t.parseExpression(!1, c ? "\\end" : "\\\\");
    t.gullet.endGroup(), t.gullet.beginGroup();
    var T = {
      type: "ordgroup",
      mode: t.mode,
      body: w
    };
    n && (T = {
      type: "styling",
      mode: t.mode,
      style: n,
      body: [T]
    }), f.push(T);
    var I = t.fetch().text;
    if (I === "&") {
      if (d && f.length === d) {
        if (c || a) throw new Lm("Too many tab characters: &", t.nextToken);
        t.settings.reportNonstrict("textEnv", "Too few columns specified in the {array} column argument.");
      }
      t.consume();
    } else if (I === "\\end") {
      k(), f.length === 1 && T.type === "styling" && T.body.length === 1 && T.body[0].type === "ordgroup" && T.body[0].body.length === 0 && (g.length > 1 || !u) && g.pop(), b.length < g.length + 1 && b.push([]);
      break;
    } else if (I === "\\\\") {
      t.consume();
      var A = void 0;
      t.gullet.future().text !== " " && (A = t.parseSizeGroup(!0)), _.push(A ? A.value : null), k(), b.push(dqh(t)), f = [], g.push(f), S();
    } else throw new Lm("Expected & or \\\\ or \\cr or \\end", t.nextToken);
  }
  return t.gullet.endGroup(), t.gullet.endGroup(), {
    type: "array",
    mode: t.mode,
    addJot: r,
    arraystretch: o,
    body: g,
    cols: s,
    rowGaps: _,
    hskipBeforeAndAfter: i,
    hLinesBeforeRow: b,
    colSeparationType: a,
    tags: y,
    leqno: h
  };
}
function Mba(t) {
  return t.slice(0, 1) === "d" ? "display" : "text";
}
function hqh(t, e, n) {
  for (var i = qz(t, e, !1), r = e.sizeMultiplier / n.sizeMultiplier, s = 0; s < i.length; s++) {
    var o = i[s].classes.indexOf("sizing");
    o < 0 ? Array.prototype.push.apply(i[s].classes, e.sizingClasses(n)) : i[s].classes[o + 1] === "reset-size" + e.size && (i[s].classes[o + 1] = "reset-size" + n.size), i[s].height *= r, i[s].depth *= r;
  }
  return jWe(i);
}