function _Dh(t, e, n, i) {
  const r = t.referenceType,
    s = n.enter("linkReference");
  let o = n.enter("label");
  const a = n.createTracker(i);
  let l = a.move("[");
  const c = n.containerPhrasing(t, {
    before: l,
    after: "]",
    ...a.current()
  });
  l += a.move(c + "]["), o();
  const u = n.stack;
  n.stack = [], o = n.enter("reference");
  const d = n.safe(n.associationId(t), {
    before: l,
    after: "]",
    ...a.current()
  });
  return o(), n.stack = u, s(), r === "full" || !c || c !== d ? l += a.move(d + "]") : r === "shortcut" ? l = l.slice(0, -1) : l += a.move("]"), l;
}
function RN1() {
  return "[";
}
var PN1 = L({
  "link-reference.js"() {
    E(), _Dh.peek = RN1;
  }
});
function Rpa(t) {
  const e = t.options.bullet || "*";
  if (e !== "*" && e !== "+" && e !== "-") throw new Error("Cannot serialize items with `" + e + "` for `options.bullet`, expected `*`, `+`, or `-`");
  return e;
}
var Ppa = L({
  "check-bullet.js"() {
    E();
  }
});
function MN1(t) {
  const e = Rpa(t),
    n = t.options.bulletOther;
  if (!n) return e === "*" ? "-" : "*";
  if (n !== "*" && n !== "+" && n !== "-") throw new Error("Cannot serialize items with `" + n + "` for `options.bulletOther`, expected `*`, `+`, or `-`");
  if (n === e) throw new Error("Expected `bullet` (`" + e + "`) and `bulletOther` (`" + n + "`) to be different");
  return n;
}
var DN1 = L({
  "check-bullet-other.js"() {
    E(), Ppa();
  }
});
function NN1(t) {
  const e = t.options.bulletOrdered || ".";
  if (e !== "." && e !== ")") throw new Error("Cannot serialize items with `" + e + "` for `options.bulletOrdered`, expected `.` or `)`");
  return e;
}
var LN1 = L({
  "check-bullet-ordered.js"() {
    E();
  }
});
function bDh(t) {
  const e = t.options.rule || "*";
  if (e !== "*" && e !== "-" && e !== "_") throw new Error("Cannot serialize rules with `" + e + "` for `options.rule`, expected `*`, `-`, or `_`");
  return e;
}
var yDh = L({
  "check-rule.js"() {
    E();
  }
});
function ON1(t, e, n, i) {
  const r = n.enter("list"),
    s = n.bulletCurrent;
  let o = t.ordered ? NN1(n) : Rpa(n);
  const a = t.ordered ? o === "." ? ")" : "." : MN1(n);
  let l = e && n.bulletLastUsed ? o === n.bulletLastUsed : !1;
  if (!t.ordered) {
    const u = t.children ? t.children[0] : void 0;
    if ((o === "*" || o === "-") && u && (!u.children || !u.children[0]) && n.stack[n.stack.length - 1] === "list" && n.stack[n.stack.length - 2] === "listItem" && n.stack[n.stack.length - 3] === "list" && n.stack[n.stack.length - 4] === "listItem" && n.indexStack[n.indexStack.length - 1] === 0 && n.indexStack[n.indexStack.length - 2] === 0 && n.indexStack[n.indexStack.length - 3] === 0 && (l = !0), bDh(n) === o && u) {
      let d = -1;
      for (; ++d < t.children.length;) {
        const h = t.children[d];
        if (h && h.type === "listItem" && h.children && h.children[0] && h.children[0].type === "thematicBreak") {
          l = !0;
          break;
        }
      }
    }
  }
  l && (o = a), n.bulletCurrent = o;
  const c = n.containerFlow(t, i);
  return n.bulletLastUsed = o, n.bulletCurrent = s, r(), c;
}
var FN1 = L({
  "list.js"() {
    E(), Ppa(), DN1(), LN1(), yDh();
  }
});
function BN1(t) {
  const e = t.options.listItemIndent || "one";
  if (e !== "tab" && e !== "one" && e !== "mixed") throw new Error("Cannot serialize items with `" + e + "` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");
  return e;
}
var UN1 = L({
  "check-list-item-indent.js"() {
    E();
  }
});
function jN1(t, e, n, i) {
  const r = BN1(n);
  let s = n.bulletCurrent || Rpa(n);
  e && e.type === "list" && e.ordered && (s = (typeof e.start == "number" && e.start > -1 ? e.start : 1) + (n.options.incrementListMarker === !1 ? 0 : e.children.indexOf(t)) + s);
  let o = s.length + 1;
  (r === "tab" || r === "mixed" && (e && e.type === "list" && e.spread || t.spread)) && (o = Math.ceil(o / 4) * 4);
  const a = n.createTracker(i);
  a.move(s + " ".repeat(o - s.length)), a.shift(o);
  const l = n.enter("listItem"),
    c = n.indentLines(n.containerFlow(t, a.current()), u);
  return l(), c;
  function u(d, h, p) {
    return h ? (p ? "" : " ".repeat(o)) + d : (p ? s : s + " ".repeat(o - s.length)) + d;
  }
}
var $N1 = L({
  "list-item.js"() {
    E(), Ppa(), UN1();
  }
});
function HN1(t, e, n, i) {
  const r = n.enter("paragraph"),
    s = n.enter("phrasing"),
    o = n.containerPhrasing(t, i);
  return s(), r(), o;
}
var WN1 = L({
    "paragraph.js"() {
      E();
    }
  }),
  SDh,
  GN1 = L({
    "index.js"() {
      E(), XOr(), SDh = J1n(["break", "delete", "emphasis", "footnote", "footnoteReference", "image", "imageReference", "inlineCode", "inlineMath", "link", "linkReference", "mdxJsxTextElement", "mdxTextExpression", "strong", "text", "textDirective"]);
    }
  });
function qN1(t, e, n, i) {
  return (t.children.some(function (o) {
    return SDh(o);
  }) ? n.containerPhrasing : n.containerFlow).call(n, t, i);
}
var zN1 = L({
  "root.js"() {
    E(), GN1();
  }
});
function VN1(t) {
  const e = t.options.strong || "*";
  if (e !== "*" && e !== "_") throw new Error("Cannot serialize strong with `" + e + "` for `options.strong`, expected `*`, or `_`");
  return e;
}
var KN1 = L({
  "check-strong.js"() {
    E();
  }
});
function kDh(t, e, n, i) {
  const r = VN1(n),
    s = n.enter("strong"),
    o = n.createTracker(i),
    a = o.move(r + r);
  let l = o.move(n.containerPhrasing(t, {
    after: r,
    before: a,
    ...o.current()
  }));
  const c = l.charCodeAt(0),
    u = P6r(i.before.charCodeAt(i.before.length - 1), c, r);
  u.inside && (l = fmi(c) + l.slice(1));
  const d = l.charCodeAt(l.length - 1),
    h = P6r(i.after.charCodeAt(0), d, r);
  h.inside && (l = l.slice(0, -1) + fmi(d));
  const p = o.move(r + r);
  return s(), n.attentionEncodeSurroundingInfo = {
    after: h.outside,
    before: u.outside
  }, a + l + p;
}
function YN1(t, e, n) {
  return n.options.strong || "*";
}
var XN1 = L({
  "strong.js"() {
    E(), KN1(), Epa(), aDh(), kDh.peek = YN1;
  }
});
function QN1(t, e, n, i) {
  return n.safe(t.value, i);
}
var ZN1 = L({
  "text.js"() {
    E();
  }
});
function JN1(t) {
  const e = t.options.ruleRepetition || 3;
  if (e < 3) throw new Error("Cannot serialize rules with repetition `" + e + "` for `options.ruleRepetition`, expected `3` or more");
  return e;
}
var eL1 = L({
  "check-rule-repetition.js"() {
    E();
  }
});
function tL1(t, e, n) {
  const i = (bDh(n) + (n.options.ruleSpaces ? " " : "")).repeat(JN1(n));
  return n.options.ruleSpaces ? i.slice(0, -1) : i;
}
var nL1 = L({
    "thematic-break.js"() {
      E(), eL1(), yDh();
    }
  }),
  Mpa,
  wDh = L({
    "index.js"() {
      E(), Q31(), eN1(), aN1(), cN1(), pN1(), _N1(), yN1(), kN1(), CN1(), EN1(), AN1(), PN1(), FN1(), $N1(), WN1(), zN1(), XN1(), ZN1(), nL1(), Mpa = {
        blockquote: Y31,
        break: rDh,
        code: sN1,
        definition: lN1,
        emphasis: lDh,
        hardBreak: rDh,
        heading: vN1,
        html: hDh,
        image: pDh,
        imageReference: mDh,
        inlineCode: fDh,
        link: vDh,
        linkReference: _Dh,
        list: ON1,
        listItem: jN1,
        paragraph: HN1,
        root: qN1,
        strong: kDh,
        text: QN1,
        thematicBreak: tL1
      };
    }
  });
function Dpa(t) {
  const e = "&" + t + ";";
  Gyn(Npa, e);
  const n = Npa.textContent;
  return n.charCodeAt(n.length - 1) === 59 && t !== "semi" || n === e ? !1 : n;
}
var Npa,
  Lpa = L({
    "index.dom.js"() {
      E(), qyn(), Npa = document.createElement("i");
    }
  });
function CDh(t, e) {
  const n = Number.parseInt(t, e);
  return n < 9 || n === 11 || n > 13 && n < 32 || n > 126 && n < 160 || n > 55295 && n < 57344 || n > 64975 && n < 65008 || (n & 65535) === 65535 || (n & 65535) === 65534 || n > 1114111 ? "\uFFFD" : String.fromCodePoint(n);
}
var TDh = L({
  "index.js"() {
    E();
  }
});
function iL1(t) {
  return t.replace(EDh, rL1);
}
function rL1(t, e, n) {
  if (e) return e;
  if (n.charCodeAt(0) === 35) {
    const r = n.charCodeAt(1),
      s = r === 120 || r === 88;
    return CDh(n.slice(s ? 2 : 1), s ? 16 : 10);
  }
  return Dpa(n) || t;
}
var EDh,
  sL1 = L({
    "index.js"() {
      E(), Lpa(), TDh(), EDh = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
    }
  });
function oL1() {
  return {
    enter: {
      table: aL1,
      tableData: IDh,
      tableHeader: IDh,
      tableRow: cL1
    },
    exit: {
      codeText: uL1,
      table: lL1,
      tableData: Opa,
      tableHeader: Opa,
      tableRow: Opa
    }
  };
}
function aL1(t) {
  const e = t._align;
  this.enter({
    type: "table",
    align: e.map(function (n) {
      return n === "none" ? null : n;
    }),
    children: []
  }, t), this.data.inTable = !0;
}
function lL1(t) {
  this.exit(t), this.data.inTable = void 0;
}
function cL1(t) {
  this.enter({
    type: "tableRow",
    children: []
  }, t);
}
function Opa(t) {
  this.exit(t);
}
function IDh(t) {
  this.enter({
    type: "tableCell",
    children: []
  }, t);
}
function uL1(t) {
  let e = this.resume();
  this.data.inTable && (e = e.replace(/\\([\\|])/g, dL1));
  const n = this.stack[this.stack.length - 1];
  n.type, n.value = e, this.exit(t);
}
function dL1(t, e) {
  return e === "|" ? e : t;
}
function hL1(t) {
  const e = t || {},
    n = e.tableCellPadding,
    i = e.tablePipeAlign,
    r = e.stringLength,
    s = n ? " " : "|";
  return {
    unsafe: [{
      character: "\r",
      inConstruct: "tableCell"
    }, {
      character: `
`,
      inConstruct: "tableCell"
    }, {
      atBreak: !0,
      character: "|",
      after: "[	 :-]"
    }, {
      character: "|",
      inConstruct: "tableCell"
    }, {
      atBreak: !0,
      character: ":",
      after: "-"
    }, {
      atBreak: !0,
      character: "-",
      after: "[:|-]"
    }],
    handlers: {
      inlineCode: h,
      table: o,
      tableCell: l,
      tableRow: a
    }
  };
  function o(p, f, g, _) {
    return c(u(p, g, _), p.align);
  }
  function a(p, f, g, _) {
    const b = d(p, g, _),
      y = c([b]);
    return y.slice(0, y.indexOf(`
`));
  }
  function l(p, f, g, _) {
    const b = g.enter("tableCell"),
      y = g.enter("phrasing"),
      S = g.containerPhrasing(p, {
        ..._,
        before: s,
        after: s
      });
    return y(), b(), S;
  }
  function c(p, f) {
    return q31(p, {
      align: f,
      alignDelimiters: i,
      padding: n,
      stringLength: r
    });
  }
  function u(p, f, g) {
    const _ = p.children;
    let b = -1;
    const y = [],
      S = f.enter("table");
    for (; ++b < _.length;) y[b] = d(_[b], f, g);
    return S(), y;
  }
  function d(p, f, g) {
    const _ = p.children;
    let b = -1;
    const y = [],
      S = f.enter("tableRow");
    for (; ++b < _.length;) y[b] = l(_[b], p, f, g);
    return S(), y;
  }
  function h(p, f, g) {
    let _ = Mpa.inlineCode(p, f, g);
    return g.stack.includes("tableCell") && (_ = _.replace(/\|/g, "\\$&")), _;
  }
}
var pL1 = L({
  "index.js"() {
    E(), wWe(), K31(), wDh();
  }
});
function mL1() {
  return {
    exit: {
      taskListCheckValueChecked: xDh,
      taskListCheckValueUnchecked: xDh,
      paragraph: gL1
    }
  };
}
function fL1() {
  return {
    unsafe: [{
      atBreak: !0,
      character: "-",
      after: "[:|-]"
    }],
    handlers: {
      listItem: vL1
    }
  };
}
function xDh(t) {
  const e = this.stack[this.stack.length - 2];
  e.type, e.checked = t.type === "taskListCheckValueChecked";
}
function gL1(t) {
  const e = this.stack[this.stack.length - 2];
  if (e && e.type === "listItem" && typeof e.checked == "boolean") {
    const n = this.stack[this.stack.length - 1];
    n.type;
    const i = n.children[0];
    if (i && i.type === "text") {
      const r = e.children;
      let s = -1,
        o;
      for (; ++s < r.length;) {
        const a = r[s];
        if (a.type === "paragraph") {
          o = a;
          break;
        }
      }
      o === n && (i.value = i.value.slice(1), i.value.length === 0 ? n.children.shift() : n.position && i.position && typeof i.position.start.offset == "number" && (i.position.start.column++, i.position.start.offset++, n.position.start = Object.assign({}, i.position.start)));
    }
  }
  this.exit(t);
}
function vL1(t, e, n, i) {
  const r = t.children[0],
    s = typeof t.checked == "boolean" && r && r.type === "paragraph",
    o = "[" + (t.checked ? "x" : " ") + "] ",
    a = n.createTracker(i);
  s && a.move(o);
  let l = Mpa.listItem(t, e, n, {
    ...i,
    ...a.current()
  });
  return s && (l = l.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/, c)), l;
  function c(u) {
    return u + o;
  }
}
var _L1 = L({
  "index.js"() {
    E(), wWe(), wDh();
  }
});
function bL1() {
  return [p31(), L31(), U31(), oL1(), mL1()];
}
function yL1(t) {
  return {
    extensions: [m31(), O31(t), j31(), hL1(t), fL1()]
  };
}
var SL1 = L({
  "index.js"() {
    E(), T31(), B31(), G31(), pL1(), _L1();
  }
});
function q0e(t, e, n, i) {
  const r = t.length;
  let s = 0,
    o;
  if (e < 0 ? e = -e > r ? 0 : r + e : e = e > r ? r : e, n = n > 0 ? n : 0, i.length < 1e4) o = Array.from(i), o.unshift(e, n), t.splice(...o);else for (n && t.splice(e, n); s < i.length;) o = i.slice(s, s + 1e4), o.unshift(e, 0), t.splice(...o), s += 1e4, e += 1e4;
}
function n2e(t, e) {
  return t.length > 0 ? (q0e(t, t.length, 0, e), t) : e;
}
var mkt = L({
  "index.js"() {
    E();
  }
});
function ADh(t) {
  const e = {};
  let n = -1;
  for (; ++n < t.length;) kL1(e, t[n]);
  return e;
}
function kL1(t, e) {
  let n;
  for (n in e) {
    const r = (Fpa.call(t, n) ? t[n] : void 0) || (t[n] = {}),
      s = e[n];
    let o;
    if (s) for (o in s) {
      Fpa.call(r, o) || (r[o] = []);
      const a = s[o];
      wL1(r[o], Array.isArray(a) ? a : a ? [a] : []);
    }
  }
}
function wL1(t, e) {
  let n = -1;
  const i = [];
  for (; ++n < e.length;) (e[n].add === "after" ? t : i).push(e[n]);
  q0e(t, 0, 0, i);
}
var Fpa,
  RDh = L({
    "index.js"() {
      E(), mkt(), Fpa = {}.hasOwnProperty;
    }
  });
function CL1() {
  return {
    text: f5e
  };
}
function TL1(t, e, n) {
  const i = this;
  let r, s;
  return o;
  function o(d) {
    return !Bpa(d) || !DDh.call(i, i.previous) || Upa(i.events) ? n(d) : (t.enter("literalAutolink"), t.enter("literalAutolinkEmail"), a(d));
  }
  function a(d) {
    return Bpa(d) ? (t.consume(d), a) : d === 64 ? (t.consume(d), l) : n(d);
  }
  function l(d) {
    return d === 46 ? t.check(LDh, u, c)(d) : d === 45 || d === 95 || yne(d) ? (s = !0, t.consume(d), l) : u(d);
  }
  function c(d) {
    return t.consume(d), r = !0, l;
  }
  function u(d) {
    return s && r && zoe(i.previous) ? (t.exit("literalAutolinkEmail"), t.exit("literalAutolink"), e(d)) : n(d);
  }
}
function EL1(t, e, n) {
  const i = this;
  return r;
  function r(o) {
    return o !== 87 && o !== 119 || !PDh.call(i, i.previous) || Upa(i.events) ? n(o) : (t.enter("literalAutolink"), t.enter("literalAutolinkWww"), t.check(NDh, t.attempt(jpa, t.attempt($pa, s), n), n)(o));
  }
  function s(o) {
    return t.exit("literalAutolinkWww"), t.exit("literalAutolink"), e(o);
  }
}
function IL1(t, e, n) {
  const i = this;
  let r = "",
    s = !1;
  return o;
  function o(d) {
    return (d === 72 || d === 104) && MDh.call(i, i.previous) && !Upa(i.events) ? (t.enter("literalAutolink"), t.enter("literalAutolinkHttp"), r += String.fromCodePoint(d), t.consume(d), a) : n(d);
  }
  function a(d) {
    if (zoe(d) && r.length < 5) return r += String.fromCodePoint(d), t.consume(d), a;
    if (d === 58) {
      const h = r.toLowerCase();
      if (h === "http" || h === "https") return t.consume(d), l;
    }
    return n(d);
  }
  function l(d) {
    return d === 47 ? (t.consume(d), s ? c : (s = !0, l)) : n(d);
  }
  function c(d) {
    return d === null || I6r(d) || q6(d) || pkt(d) || pmi(d) ? n(d) : t.attempt(jpa, t.attempt($pa, u), n)(d);
  }
  function u(d) {
    return t.exit("literalAutolinkHttp"), t.exit("literalAutolink"), e(d);
  }
}
function xL1(t, e, n) {
  let i = 0;
  return r;
  function r(o) {
    return (o === 87 || o === 119) && i < 3 ? (i++, t.consume(o), r) : o === 46 && i === 3 ? (t.consume(o), s) : n(o);
  }
  function s(o) {
    return o === null ? n(o) : e(o);
  }
}
function AL1(t, e, n) {
  let i, r, s;
  return o;
  function o(c) {
    return c === 46 || c === 95 ? t.check(Hpa, l, a)(c) : c === null || q6(c) || pkt(c) || c !== 45 && pmi(c) ? l(c) : (s = !0, t.consume(c), o);
  }
  function a(c) {
    return c === 95 ? i = !0 : (r = i, i = void 0), t.consume(c), o;
  }
  function l(c) {
    return r || i || !s ? n(c) : e(c);
  }
}
function RL1(t, e) {
  let n = 0,
    i = 0;
  return r;
  function r(o) {
    return o === 40 ? (n++, t.consume(o), r) : o === 41 && i < n ? s(o) : o === 33 || o === 34 || o === 38 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 60 || o === 63 || o === 93 || o === 95 || o === 126 ? t.check(Hpa, e, s)(o) : o === null || q6(o) || pkt(o) ? e(o) : (t.consume(o), r);
  }
  function s(o) {
    return o === 41 && i++, t.consume(o), r;
  }
}
function PL1(t, e, n) {
  return i;
  function i(a) {
    return a === 33 || a === 34 || a === 39 || a === 41 || a === 42 || a === 44 || a === 46 || a === 58 || a === 59 || a === 63 || a === 95 || a === 126 ? (t.consume(a), i) : a === 38 ? (t.consume(a), s) : a === 93 ? (t.consume(a), r) : a === 60 || a === null || q6(a) || pkt(a) ? e(a) : n(a);
  }
  function r(a) {
    return a === null || a === 40 || a === 91 || q6(a) || pkt(a) ? e(a) : i(a);
  }
  function s(a) {
    return zoe(a) ? o(a) : n(a);
  }
  function o(a) {
    return a === 59 ? (t.consume(a), i) : zoe(a) ? (t.consume(a), o) : n(a);
  }
}
function ML1(t, e, n) {
  return i;
  function i(s) {
    return t.consume(s), r;
  }
  function r(s) {
    return yne(s) ? n(s) : e(s);
  }
}
function PDh(t) {
  return t === null || t === 40 || t === 42 || t === 95 || t === 91 || t === 93 || t === 126 || q6(t);
}
function MDh(t) {
  return !zoe(t);
}
function DDh(t) {
  return !(t === 47 || Bpa(t));
}
function Bpa(t) {
  return t === 43 || t === 45 || t === 46 || t === 95 || yne(t);
}
function Upa(t) {
  let e = t.length,
    n = !1;
  for (; e--;) {
    const i = t[e][1];
    if ((i.type === "labelLink" || i.type === "labelImage") && !i._balanced) {
      n = !0;
      break;
    }
    if (i._gfmAutolinkLiteralWalkedInto) {
      n = !1;
      break;
    }
  }
  return t.length > 0 && !n && (t[t.length - 1][1]._gfmAutolinkLiteralWalkedInto = !0), n;
}
var NDh,
  jpa,
  $pa,
  Hpa,
  LDh,
  Wpa,
  Gpa,
  TWe,
  f5e,
  fkt,
  DL1 = L({
    "syntax.js"() {
      for (E(), mR(), NDh = {
        tokenize: xL1,
        partial: !0
      }, jpa = {
        tokenize: AL1,
        partial: !0
      }, $pa = {
        tokenize: RL1,
        partial: !0
      }, Hpa = {
        tokenize: PL1,
        partial: !0
      }, LDh = {
        tokenize: ML1,
        partial: !0
      }, Wpa = {
        name: "wwwAutolink",
        tokenize: EL1,
        previous: PDh
      }, Gpa = {
        name: "protocolAutolink",
        tokenize: IL1,
        previous: MDh
      }, TWe = {
        name: "emailAutolink",
        tokenize: TL1,
        previous: DDh
      }, f5e = {}, fkt = 48; fkt < 123;) f5e[fkt] = TWe, fkt++, fkt === 58 ? fkt = 65 : fkt === 91 && (fkt = 97);
      f5e[43] = TWe, f5e[45] = TWe, f5e[46] = TWe, f5e[95] = TWe, f5e[72] = [TWe, Gpa], f5e[104] = [TWe, Gpa], f5e[87] = [TWe, Wpa], f5e[119] = [TWe, Wpa];
    }
  });
function mSn(t) {
  const e = [];
  let n = -1,
    i = 0,
    r = 0;
  for (; ++n < t.length;) {
    const s = t.charCodeAt(n);
    let o = "";
    if (s === 37 && yne(t.charCodeAt(n + 1)) && yne(t.charCodeAt(n + 2))) r = 2;else if (s < 128) /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(s)) || (o = String.fromCharCode(s));else if (s > 55295 && s < 57344) {
      const a = t.charCodeAt(n + 1);
      s < 56320 && a > 56319 && a < 57344 ? (o = String.fromCharCode(s, a), r = 1) : o = "\uFFFD";
    } else o = String.fromCharCode(s);
    o && (e.push(t.slice(i, n), encodeURIComponent(o)), i = n + r + 1, o = ""), r && (n += r, r = 0);
  }
  return e.join("") + t.slice(i);
}
var fSn = L({
  "index.js"() {
    E(), mR();
  }
});
function M6r(t, e, n) {
  const i = [];
  let r = -1;
  for (; ++r < t.length;) {
    const s = t[r].resolveAll;
    s && !i.includes(s) && (e = s(e, n), i.push(s));
  }
  return e;
}
var D6r = L({
  "index.js"() {
    E();
  }
});
function NL1(t, e) {
  let n = -1,
    i,
    r,
    s,
    o,
    a,
    l,
    c,
    u;
  for (; ++n < t.length;) if (t[n][0] === "enter" && t[n][1].type === "attentionSequence" && t[n][1]._close) {
    for (i = n; i--;) if (t[i][0] === "exit" && t[i][1].type === "attentionSequence" && t[i][1]._open && e.sliceSerialize(t[i][1]).charCodeAt(0) === e.sliceSerialize(t[n][1]).charCodeAt(0)) {
      if ((t[i][1]._close || t[n][1]._open) && (t[n][1].end.offset - t[n][1].start.offset) % 3 && !((t[i][1].end.offset - t[i][1].start.offset + t[n][1].end.offset - t[n][1].start.offset) % 3)) continue;
      l = t[i][1].end.offset - t[i][1].start.offset > 1 && t[n][1].end.offset - t[n][1].start.offset > 1 ? 2 : 1;
      const d = {
          ...t[i][1].end
        },
        h = {
          ...t[n][1].start
        };
      ODh(d, -l), ODh(h, l), o = {
        type: l > 1 ? "strongSequence" : "emphasisSequence",
        start: d,
        end: {
          ...t[i][1].end
        }
      }, a = {
        type: l > 1 ? "strongSequence" : "emphasisSequence",
        start: {
          ...t[n][1].start
        },
        end: h
      }, s = {
        type: l > 1 ? "strongText" : "emphasisText",
        start: {
          ...t[i][1].end
        },
        end: {
          ...t[n][1].start
        }
      }, r = {
        type: l > 1 ? "strong" : "emphasis",
        start: {
          ...o.start
        },
        end: {
          ...a.end
        }
      }, t[i][1].end = {
        ...o.start
      }, t[n][1].start = {
        ...a.end
      }, c = [], t[i][1].end.offset - t[i][1].start.offset && (c = n2e(c, [["enter", t[i][1], e], ["exit", t[i][1], e]])), c = n2e(c, [["enter", r, e], ["enter", o, e], ["exit", o, e], ["enter", s, e]]), c = n2e(c, M6r(e.parser.constructs.insideSpan.null, t.slice(i + 1, n), e)), c = n2e(c, [["exit", s, e], ["enter", a, e], ["exit", a, e], ["exit", r, e]]), t[n][1].end.offset - t[n][1].start.offset ? (u = 2, c = n2e(c, [["enter", t[n][1], e], ["exit", t[n][1], e]])) : u = 0, q0e(t, i - 1, n - i + 3, c), n = i + c.length - u - 2;
      break;
    }
  }
  for (n = -1; ++n < t.length;) t[n][1].type === "attentionSequence" && (t[n][1].type = "data");
  return t;
}
function LL1(t, e) {
  const n = this.parser.constructs.attentionMarkers.null,
    i = this.previous,
    r = pSn(i);
  let s;
  return o;
  function o(l) {
    return s = l, t.enter("attentionSequence"), a(l);
  }
  function a(l) {
    if (l === s) return t.consume(l), a;
    const c = t.exit("attentionSequence"),
      u = pSn(l),
      d = !u || u === 2 && r || n.includes(l),
      h = !r || r === 2 && u || n.includes(i);
    return c._open = !!(s === 42 ? d : d && (r || !h)), c._close = !!(s === 42 ? h : h && (u || !d)), e(l);
  }
}
function ODh(t, e) {
  t.column += e, t.offset += e, t._bufferIndex += e;
}
var N6r,
  OL1 = L({
    "attention.js"() {
      E(), mkt(), Ipa(), D6r(), N6r = {
        name: "attention",
        resolveAll: NL1,
        tokenize: LL1
      };
    }
  });
function FL1(t, e, n) {
  let i = 0;
  return r;
  function r(p) {
    return t.enter("autolink"), t.enter("autolinkMarker"), t.consume(p), t.exit("autolinkMarker"), t.enter("autolinkProtocol"), s;
  }
  function s(p) {
    return zoe(p) ? (t.consume(p), o) : p === 64 ? n(p) : c(p);
  }
  function o(p) {
    return p === 43 || p === 45 || p === 46 || yne(p) ? (i = 1, a(p)) : c(p);
  }
  function a(p) {
    return p === 58 ? (t.consume(p), i = 0, l) : (p === 43 || p === 45 || p === 46 || yne(p)) && i++ < 32 ? (t.consume(p), a) : (i = 0, c(p));
  }
  function l(p) {
    return p === 62 ? (t.exit("autolinkProtocol"), t.enter("autolinkMarker"), t.consume(p), t.exit("autolinkMarker"), t.exit("autolink"), e) : p === null || p === 32 || p === 60 || I6r(p) ? n(p) : (t.consume(p), l);
  }
  function c(p) {
    return p === 64 ? (t.consume(p), u) : KMh(p) ? (t.consume(p), c) : n(p);
  }
  function u(p) {
    return yne(p) ? d(p) : n(p);
  }
  function d(p) {
    return p === 46 ? (t.consume(p), i = 0, u) : p === 62 ? (t.exit("autolinkProtocol").type = "autolinkEmail", t.enter("autolinkMarker"), t.consume(p), t.exit("autolinkMarker"), t.exit("autolink"), e) : h(p);
  }
  function h(p) {
    if ((p === 45 || yne(p)) && i++ < 63) {
      const f = p === 45 ? h : d;
      return t.consume(p), f;
    }
    return n(p);
  }
}
var FDh,
  BL1 = L({
    "autolink.js"() {
      E(), mR(), FDh = {
        name: "autolink",
        tokenize: FL1
      };
    }
  });
function uT(t, e, n, i) {
  const r = i ? i - 1 : Number.POSITIVE_INFINITY;
  let s = 0;
  return o;
  function o(l) {
    return Bx(l) ? (t.enter(n), a(l)) : e(l);
  }
  function a(l) {
    return Bx(l) && s++ < r ? (t.consume(l), a) : (t.exit(n), e(l));
  }
}
var HW = L({
  "index.js"() {
    E(), mR();
  }
});
function UL1(t, e, n) {
  return i;
  function i(s) {
    return Bx(s) ? uT(t, r, "linePrefix")(s) : r(s);
  }
  function r(s) {
    return s === null || N_(s) ? e(s) : n(s);
  }
}
var gSn,
  L6r = L({
    "blank-line.js"() {
      E(), HW(), mR(), gSn = {
        partial: !0,
        tokenize: UL1
      };
    }
  });
function jL1(t, e, n) {
  const i = this;
  return r;
  function r(o) {
    if (o === 62) {
      const a = i.containerState;
      return a.open || (t.enter("blockQuote", {
        _container: !0
      }), a.open = !0), t.enter("blockQuotePrefix"), t.enter("blockQuoteMarker"), t.consume(o), t.exit("blockQuoteMarker"), s;
    }
    return n(o);
  }
  function s(o) {
    return Bx(o) ? (t.enter("blockQuotePrefixWhitespace"), t.consume(o), t.exit("blockQuotePrefixWhitespace"), t.exit("blockQuotePrefix"), e) : (t.exit("blockQuotePrefix"), e(o));
  }
}
function $L1(t, e, n) {
  const i = this;
  return r;
  function r(o) {
    return Bx(o) ? uT(t, s, "linePrefix", i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(o) : s(o);
  }
  function s(o) {
    return t.attempt(qpa, e, n)(o);
  }
}
function HL1(t) {
  t.exit("blockQuote");
}
var qpa,
  WL1 = L({
    "block-quote.js"() {
      E(), HW(), mR(), qpa = {
        continuation: {
          tokenize: $L1
        },
        exit: HL1,
        name: "blockQuote",
        tokenize: jL1
      };
    }
  });
function GL1(t, e, n) {
  return i;
  function i(s) {
    return t.enter("characterEscape"), t.enter("escapeMarker"), t.consume(s), t.exit("escapeMarker"), r;
  }
  function r(s) {
    return XMh(s) ? (t.enter("characterEscapeValue"), t.consume(s), t.exit("characterEscapeValue"), t.exit("characterEscape"), e) : n(s);
  }
}
var zpa,
  qL1 = L({
    "character-escape.js"() {
      E(), mR(), zpa = {
        name: "characterEscape",
        tokenize: GL1
      };
    }
  });
function zL1(t, e, n) {
  const i = this;
  let r = 0,
    s,
    o;
  return a;
  function a(d) {
    return t.enter("characterReference"), t.enter("characterReferenceMarker"), t.consume(d), t.exit("characterReferenceMarker"), l;
  }
  function l(d) {
    return d === 35 ? (t.enter("characterReferenceMarkerNumeric"), t.consume(d), t.exit("characterReferenceMarkerNumeric"), c) : (t.enter("characterReferenceValue"), s = 31, o = yne, u(d));
  }
  function c(d) {
    return d === 88 || d === 120 ? (t.enter("characterReferenceMarkerHexadecimal"), t.consume(d), t.exit("characterReferenceMarkerHexadecimal"), t.enter("characterReferenceValue"), s = 6, o = YMh, u) : (t.enter("characterReferenceValue"), s = 7, o = x6r, u(d));
  }
  function u(d) {
    if (d === 59 && r) {
      const h = t.exit("characterReferenceValue");
      return o === yne && !Dpa(i.sliceSerialize(h)) ? n(d) : (t.enter("characterReferenceMarker"), t.consume(d), t.exit("characterReferenceMarker"), t.exit("characterReference"), e);
    }
    return o(d) && r++ < s ? (t.consume(d), u) : n(d);
  }
}
var Vpa,
  VL1 = L({
    "character-reference.js"() {
      E(), Lpa(), mR(), Vpa = {
        name: "characterReference",
        tokenize: zL1
      };
    }
  });
function KL1(t, e, n) {
  const i = this,
    r = {
      partial: !0,
      tokenize: w
    };
  let s = 0,
    o = 0,
    a;
  return l;
  function l(T) {
    return c(T);
  }
  function c(T) {
    const I = i.events[i.events.length - 1];
    return s = I && I[1].type === "linePrefix" ? I[2].sliceSerialize(I[1], !0).length : 0, a = T, t.enter("codeFenced"), t.enter("codeFencedFence"), t.enter("codeFencedFenceSequence"), u(T);
  }
  function u(T) {
    return T === a ? (o++, t.consume(T), u) : o < 3 ? n(T) : (t.exit("codeFencedFenceSequence"), Bx(T) ? uT(t, d, "whitespace")(T) : d(T));
  }
  function d(T) {
    return T === null || N_(T) ? (t.exit("codeFencedFence"), i.interrupt ? e(T) : t.check(Kpa, g, k)(T)) : (t.enter("codeFencedFenceInfo"), t.enter("chunkString", {
      contentType: "string"
    }), h(T));
  }
  function h(T) {
    return T === null || N_(T) ? (t.exit("chunkString"), t.exit("codeFencedFenceInfo"), d(T)) : Bx(T) ? (t.exit("chunkString"), t.exit("codeFencedFenceInfo"), uT(t, p, "whitespace")(T)) : T === 96 && T === a ? n(T) : (t.consume(T), h);
  }
  function p(T) {
    return T === null || N_(T) ? d(T) : (t.enter("codeFencedFenceMeta"), t.enter("chunkString", {
      contentType: "string"
    }), f(T));
  }
  function f(T) {
    return T === null || N_(T) ? (t.exit("chunkString"), t.exit("codeFencedFenceMeta"), d(T)) : T === 96 && T === a ? n(T) : (t.consume(T), f);
  }
  function g(T) {
    return t.attempt(r, k, _)(T);
  }
  function _(T) {
    return t.enter("lineEnding"), t.consume(T), t.exit("lineEnding"), b;
  }
  function b(T) {
    return s > 0 && Bx(T) ? uT(t, y, "linePrefix", s + 1)(T) : y(T);
  }
  function y(T) {
    return T === null || N_(T) ? t.check(Kpa, g, k)(T) : (t.enter("codeFlowValue"), S(T));
  }
  function S(T) {
    return T === null || N_(T) ? (t.exit("codeFlowValue"), y(T)) : (t.consume(T), S);
  }
  function k(T) {
    return t.exit("codeFenced"), e(T);
  }
  function w(T, I, A) {
    let P = 0;
    return M;
    function M($) {
      return T.enter("lineEnding"), T.consume($), T.exit("lineEnding"), N;
    }
    function N($) {
      return T.enter("codeFencedFence"), Bx($) ? uT(T, O, "linePrefix", i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)($) : O($);
    }
    function O($) {
      return $ === a ? (T.enter("codeFencedFenceSequence"), U($)) : A($);
    }
    function U($) {
      return $ === a ? (P++, T.consume($), U) : P >= o ? (T.exit("codeFencedFenceSequence"), Bx($) ? uT(T, j, "whitespace")($) : j($)) : A($);
    }
    function j($) {
      return $ === null || N_($) ? (T.exit("codeFencedFence"), I($)) : A($);
    }
  }
}
function YL1(t, e, n) {
  const i = this;
  return r;
  function r(o) {
    return o === null ? n(o) : (t.enter("lineEnding"), t.consume(o), t.exit("lineEnding"), s);
  }
  function s(o) {
    return i.parser.lazy[i.now().line] ? n(o) : e(o);
  }
}
var Kpa,
  Ypa,
  XL1 = L({
    "code-fenced.js"() {
      E(), HW(), mR(), Kpa = {
        partial: !0,
        tokenize: YL1
      }, Ypa = {
        concrete: !0,
        name: "codeFenced",
        tokenize: KL1
      };
    }
  });
function QL1(t, e, n) {
  const i = this;
  return r;
  function r(c) {
    return t.enter("codeIndented"), uT(t, s, "linePrefix", 5)(c);
  }
  function s(c) {
    const u = i.events[i.events.length - 1];
    return u && u[1].type === "linePrefix" && u[2].sliceSerialize(u[1], !0).length >= 4 ? o(c) : n(c);
  }
  function o(c) {
    return c === null ? l(c) : N_(c) ? t.attempt(BDh, o, l)(c) : (t.enter("codeFlowValue"), a(c));
  }
  function a(c) {
    return c === null || N_(c) ? (t.exit("codeFlowValue"), o(c)) : (t.consume(c), a);
  }
  function l(c) {
    return t.exit("codeIndented"), e(c);
  }
}
function ZL1(t, e, n) {
  const i = this;
  return r;
  function r(o) {
    return i.parser.lazy[i.now().line] ? n(o) : N_(o) ? (t.enter("lineEnding"), t.consume(o), t.exit("lineEnding"), r) : uT(t, s, "linePrefix", 5)(o);
  }
  function s(o) {
    const a = i.events[i.events.length - 1];
    return a && a[1].type === "linePrefix" && a[2].sliceSerialize(a[1], !0).length >= 4 ? e(o) : N_(o) ? r(o) : n(o);
  }
}
var O6r,
  BDh,
  JL1 = L({
    "code-indented.js"() {
      E(), HW(), mR(), O6r = {
        name: "codeIndented",
        tokenize: QL1
      }, BDh = {
        partial: !0,
        tokenize: ZL1
      };
    }
  });
function eO1(t) {
  let e = t.length - 4,
    n = 3,
    i,
    r;
  if ((t[n][1].type === "lineEnding" || t[n][1].type === "space") && (t[e][1].type === "lineEnding" || t[e][1].type === "space")) {
    for (i = n; ++i < e;) if (t[i][1].type === "codeTextData") {
      t[n][1].type = "codeTextPadding", t[e][1].type = "codeTextPadding", n += 2, e -= 2;
      break;
    }
  }
  for (i = n - 1, e++; ++i <= e;) r === void 0 ? i !== e && t[i][1].type !== "lineEnding" && (r = i) : (i === e || t[i][1].type === "lineEnding") && (t[r][1].type = "codeTextData", i !== r + 2 && (t[r][1].end = t[i - 1][1].end, t.splice(r + 2, i - r - 2), e -= i - r - 2, i = r + 2), r = void 0);
  return t;
}
function tO1(t) {
  return t !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function nO1(t, e, n) {
  const i = this;
  let r = 0,
    s,
    o;
  return a;
  function a(h) {
    return t.enter("codeText"), t.enter("codeTextSequence"), l(h);
  }
  function l(h) {
    return h === 96 ? (t.consume(h), r++, l) : (t.exit("codeTextSequence"), c(h));
  }
  function c(h) {
    return h === null ? n(h) : h === 32 ? (t.enter("space"), t.consume(h), t.exit("space"), c) : h === 96 ? (o = t.enter("codeTextSequence"), s = 0, d(h)) : N_(h) ? (t.enter("lineEnding"), t.consume(h), t.exit("lineEnding"), c) : (t.enter("codeTextData"), u(h));
  }
  function u(h) {
    return h === null || h === 32 || h === 96 || N_(h) ? (t.exit("codeTextData"), c(h)) : (t.consume(h), u);
  }
  function d(h) {
    return h === 96 ? (t.consume(h), s++, d) : s === r ? (t.exit("codeTextSequence"), t.exit("codeText"), e(h)) : (o.type = "codeTextData", u(h));
  }
}
var UDh,
  iO1 = L({
    "code-text.js"() {
      E(), mR(), UDh = {
        name: "codeText",
        previous: tO1,
        resolve: eO1,
        tokenize: nO1
      };
    }
  });
function gmi(t, e) {
  let n = 0;
  if (e.length < 1e4) t.push(...e);else for (; n < e.length;) t.push(...e.slice(n, n + 1e4)), n += 1e4;
}