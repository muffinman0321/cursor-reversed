function zAl(e, t, n, i) {
  const r = e.referenceType,
    s = n.enter("linkReference");
  let o = n.enter("label");
  const a = n.createTracker(i);
  let c = a.move("[");
  const l = n.containerPhrasing(e, {
    before: c,
    after: "]",
    ...a.current()
  });
  c += a.move(l + "]["), o();
  const u = n.stack;
  n.stack = [], o = n.enter("reference");
  const h = n.safe(n.associationId(e), {
    before: c,
    after: "]",
    ...a.current()
  });
  return o(), n.stack = u, s(), r === "full" || !l || l !== h ? c += a.move(h + "]") : r === "shortcut" ? c = c.slice(0, -1) : c += a.move("]"), c;
}
function Rbf() {
  return "[";
}
var Mbf = W({
  "link-reference.js"() {
    I(), zAl.peek = Rbf;
  }
});
function Q0s(e) {
  const t = e.options.bullet || "*";
  if (t !== "*" && t !== "+" && t !== "-") throw new Error("Cannot serialize items with `" + t + "` for `options.bullet`, expected `*`, `+`, or `-`");
  return t;
}
var J0s = W({
  "check-bullet.js"() {
    I();
  }
});
function Dbf(e) {
  const t = Q0s(e),
    n = e.options.bulletOther;
  if (!n) return t === "*" ? "-" : "*";
  if (n !== "*" && n !== "+" && n !== "-") throw new Error("Cannot serialize items with `" + n + "` for `options.bulletOther`, expected `*`, `+`, or `-`");
  if (n === t) throw new Error("Expected `bullet` (`" + t + "`) and `bulletOther` (`" + n + "`) to be different");
  return n;
}
var Pbf = W({
  "check-bullet-other.js"() {
    I(), J0s();
  }
});
function Lbf(e) {
  const t = e.options.bulletOrdered || ".";
  if (t !== "." && t !== ")") throw new Error("Cannot serialize items with `" + t + "` for `options.bulletOrdered`, expected `.` or `)`");
  return t;
}
var Nbf = W({
  "check-bullet-ordered.js"() {
    I();
  }
});
function KAl(e) {
  const t = e.options.rule || "*";
  if (t !== "*" && t !== "-" && t !== "_") throw new Error("Cannot serialize rules with `" + t + "` for `options.rule`, expected `*`, `-`, or `_`");
  return t;
}
var YAl = W({
  "check-rule.js"() {
    I();
  }
});
function Obf(e, t, n, i) {
  const r = n.enter("list"),
    s = n.bulletCurrent;
  let o = e.ordered ? Lbf(n) : Q0s(n);
  const a = e.ordered ? o === "." ? ")" : "." : Dbf(n);
  let c = t && n.bulletLastUsed ? o === n.bulletLastUsed : !1;
  if (!e.ordered) {
    const u = e.children ? e.children[0] : void 0;
    if ((o === "*" || o === "-") && u && (!u.children || !u.children[0]) && n.stack[n.stack.length - 1] === "list" && n.stack[n.stack.length - 2] === "listItem" && n.stack[n.stack.length - 3] === "list" && n.stack[n.stack.length - 4] === "listItem" && n.indexStack[n.indexStack.length - 1] === 0 && n.indexStack[n.indexStack.length - 2] === 0 && n.indexStack[n.indexStack.length - 3] === 0 && (c = !0), KAl(n) === o && u) {
      let h = -1;
      for (; ++h < e.children.length;) {
        const p = e.children[h];
        if (p && p.type === "listItem" && p.children && p.children[0] && p.children[0].type === "thematicBreak") {
          c = !0;
          break;
        }
      }
    }
  }
  c && (o = a), n.bulletCurrent = o;
  const l = n.containerFlow(e, i);
  return n.bulletLastUsed = o, n.bulletCurrent = s, r(), l;
}
var Fbf = W({
  "list.js"() {
    I(), J0s(), Pbf(), Nbf(), YAl();
  }
});
function Bbf(e) {
  const t = e.options.listItemIndent || "one";
  if (t !== "tab" && t !== "one" && t !== "mixed") throw new Error("Cannot serialize items with `" + t + "` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");
  return t;
}
var Ubf = W({
  "check-list-item-indent.js"() {
    I();
  }
});
function $bf(e, t, n, i) {
  const r = Bbf(n);
  let s = n.bulletCurrent || Q0s(n);
  t && t.type === "list" && t.ordered && (s = (typeof t.start == "number" && t.start > -1 ? t.start : 1) + (n.options.incrementListMarker === !1 ? 0 : t.children.indexOf(e)) + s);
  let o = s.length + 1;
  (r === "tab" || r === "mixed" && (t && t.type === "list" && t.spread || e.spread)) && (o = Math.ceil(o / 4) * 4);
  const a = n.createTracker(i);
  a.move(s + " ".repeat(o - s.length)), a.shift(o);
  const c = n.enter("listItem"),
    l = n.indentLines(n.containerFlow(e, a.current()), u);
  return c(), l;
  function u(h, p, g) {
    return p ? (g ? "" : " ".repeat(o)) + h : (g ? s : s + " ".repeat(o - s.length)) + h;
  }
}
var Hbf = W({
  "list-item.js"() {
    I(), J0s(), Ubf();
  }
});
function Wbf(e, t, n, i) {
  const r = n.enter("paragraph"),
    s = n.enter("phrasing"),
    o = n.containerPhrasing(e, i);
  return s(), r(), o;
}
var Gbf = W({
    "paragraph.js"() {
      I();
    }
  }),
  XAl,
  jbf = W({
    "index.js"() {
      I(), mDi(), XAl = G4t(["break", "delete", "emphasis", "footnote", "footnoteReference", "image", "imageReference", "inlineCode", "inlineMath", "link", "linkReference", "mdxJsxTextElement", "mdxTextExpression", "strong", "text", "textDirective"]);
    }
  });
function Vbf(e, t, n, i) {
  return (e.children.some(function (o) {
    return XAl(o);
  }) ? n.containerPhrasing : n.containerFlow).call(n, e, i);
}
var qbf = W({
  "root.js"() {
    I(), jbf();
  }
});
function zbf(e) {
  const t = e.options.strong || "*";
  if (t !== "*" && t !== "_") throw new Error("Cannot serialize strong with `" + t + "` for `options.strong`, expected `*`, or `_`");
  return t;
}
var Kbf = W({
  "check-strong.js"() {
    I();
  }
});
function ZAl(e, t, n, i) {
  const r = zbf(n),
    s = n.enter("strong"),
    o = n.createTracker(i),
    a = o.move(r + r);
  let c = o.move(n.containerPhrasing(e, {
    after: r,
    before: a,
    ...o.current()
  }));
  const l = c.charCodeAt(0),
    u = YDi(i.before.charCodeAt(i.before.length - 1), l, r);
  u.inside && (c = ATn(l) + c.slice(1));
  const h = c.charCodeAt(c.length - 1),
    p = YDi(i.after.charCodeAt(0), h, r);
  p.inside && (c = c.slice(0, -1) + ATn(h));
  const g = o.move(r + r);
  return s(), n.attentionEncodeSurroundingInfo = {
    after: p.outside,
    before: u.outside
  }, a + c + g;
}
function Ybf(e, t, n) {
  return n.options.strong || "*";
}
var Xbf = W({
  "strong.js"() {
    I(), Kbf(), K0s(), OAl(), ZAl.peek = Ybf;
  }
});
function Zbf(e, t, n, i) {
  return n.safe(e.value, i);
}
var Qbf = W({
  "text.js"() {
    I();
  }
});
function Jbf(e) {
  const t = e.options.ruleRepetition || 3;
  if (t < 3) throw new Error("Cannot serialize rules with repetition `" + t + "` for `options.ruleRepetition`, expected `3` or more");
  return t;
}
var eyf = W({
  "check-rule-repetition.js"() {
    I();
  }
});
function tyf(e, t, n) {
  const i = (KAl(n) + (n.options.ruleSpaces ? " " : "")).repeat(Jbf(n));
  return n.options.ruleSpaces ? i.slice(0, -1) : i;
}
var nyf = W({
    "thematic-break.js"() {
      I(), eyf(), YAl();
    }
  }),
  e1s,
  QAl = W({
    "index.js"() {
      I(), Z_f(), ebf(), abf(), lbf(), pbf(), _bf(), ybf(), kbf(), Cbf(), Ebf(), Abf(), Mbf(), Fbf(), Hbf(), Gbf(), qbf(), Xbf(), Qbf(), nyf(), e1s = {
        blockquote: Y_f,
        break: PAl,
        code: sbf,
        definition: cbf,
        emphasis: FAl,
        hardBreak: PAl,
        heading: vbf,
        html: HAl,
        image: WAl,
        imageReference: GAl,
        inlineCode: jAl,
        link: qAl,
        linkReference: zAl,
        list: Obf,
        listItem: $bf,
        paragraph: Wbf,
        root: Vbf,
        strong: ZAl,
        text: Zbf,
        thematicBreak: tyf
      };
    }
  });
function t1s(e) {
  const t = "&" + e + ";";
  qCn(n1s, t);
  const n = n1s.textContent;
  return n.charCodeAt(n.length - 1) === 59 && e !== "semi" || n === t ? !1 : n;
}
var n1s,
  i1s = W({
    "index.dom.js"() {
      I(), zCn(), n1s = document.createElement("i");
    }
  });
function JAl(e, t) {
  const n = Number.parseInt(e, t);
  return n < 9 || n === 11 || n > 13 && n < 32 || n > 126 && n < 160 || n > 55295 && n < 57344 || n > 64975 && n < 65008 || (n & 65535) === 65535 || (n & 65535) === 65534 || n > 1114111 ? "\uFFFD" : String.fromCodePoint(n);
}
var eRl = W({
  "index.js"() {
    I();
  }
});
function iyf(e) {
  return e.replace(tRl, ryf);
}
function ryf(e, t, n) {
  if (t) return t;
  if (n.charCodeAt(0) === 35) {
    const r = n.charCodeAt(1),
      s = r === 120 || r === 88;
    return JAl(n.slice(s ? 2 : 1), s ? 16 : 10);
  }
  return t1s(n) || e;
}
var tRl,
  syf = W({
    "index.js"() {
      I(), i1s(), eRl(), tRl = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
    }
  });
function oyf() {
  return {
    enter: {
      table: ayf,
      tableData: nRl,
      tableHeader: nRl,
      tableRow: lyf
    },
    exit: {
      codeText: uyf,
      table: cyf,
      tableData: r1s,
      tableHeader: r1s,
      tableRow: r1s
    }
  };
}
function ayf(e) {
  const t = e._align;
  this.enter({
    type: "table",
    align: t.map(function (n) {
      return n === "none" ? null : n;
    }),
    children: []
  }, e), this.data.inTable = !0;
}
function cyf(e) {
  this.exit(e), this.data.inTable = void 0;
}
function lyf(e) {
  this.enter({
    type: "tableRow",
    children: []
  }, e);
}
function r1s(e) {
  this.exit(e);
}
function nRl(e) {
  this.enter({
    type: "tableCell",
    children: []
  }, e);
}
function uyf(e) {
  let t = this.resume();
  this.data.inTable && (t = t.replace(/\\([\\|])/g, dyf));
  const n = this.stack[this.stack.length - 1];
  n.type, n.value = t, this.exit(e);
}
function dyf(e, t) {
  return t === "|" ? t : e;
}
function hyf(e) {
  const t = e || {},
    n = t.tableCellPadding,
    i = t.tablePipeAlign,
    r = t.stringLength,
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
      inlineCode: p,
      table: o,
      tableCell: c,
      tableRow: a
    }
  };
  function o(g, f, v, b) {
    return l(u(g, v, b), g.align);
  }
  function a(g, f, v, b) {
    const y = h(g, v, b),
      w = l([y]);
    return w.slice(0, w.indexOf(`
`));
  }
  function c(g, f, v, b) {
    const y = v.enter("tableCell"),
      w = v.enter("phrasing"),
      E = v.containerPhrasing(g, {
        ...b,
        before: s,
        after: s
      });
    return w(), y(), E;
  }
  function l(g, f) {
    return V_f(g, {
      align: f,
      alignDelimiters: i,
      padding: n,
      stringLength: r
    });
  }
  function u(g, f, v) {
    const b = g.children;
    let y = -1;
    const w = [],
      E = f.enter("table");
    for (; ++y < b.length;) w[y] = h(b[y], f, v);
    return E(), w;
  }
  function h(g, f, v) {
    const b = g.children;
    let y = -1;
    const w = [],
      E = f.enter("tableRow");
    for (; ++y < b.length;) w[y] = c(b[y], g, f, v);
    return E(), w;
  }
  function p(g, f, v) {
    let b = e1s.inlineCode(g, f, v);
    return v.stack.includes("tableCell") && (b = b.replace(/\|/g, "\\$&")), b;
  }
}
var pyf = W({
  "index.js"() {
    I(), FDe(), K_f(), QAl();
  }
});
function myf() {
  return {
    exit: {
      taskListCheckValueChecked: iRl,
      taskListCheckValueUnchecked: iRl,
      paragraph: fyf
    }
  };
}
function gyf() {
  return {
    unsafe: [{
      atBreak: !0,
      character: "-",
      after: "[:|-]"
    }],
    handlers: {
      listItem: vyf
    }
  };
}
function iRl(e) {
  const t = this.stack[this.stack.length - 2];
  t.type, t.checked = e.type === "taskListCheckValueChecked";
}
function fyf(e) {
  const t = this.stack[this.stack.length - 2];
  if (t && t.type === "listItem" && typeof t.checked == "boolean") {
    const n = this.stack[this.stack.length - 1];
    n.type;
    const i = n.children[0];
    if (i && i.type === "text") {
      const r = t.children;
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
  this.exit(e);
}
function vyf(e, t, n, i) {
  const r = e.children[0],
    s = typeof e.checked == "boolean" && r && r.type === "paragraph",
    o = "[" + (e.checked ? "x" : " ") + "] ",
    a = n.createTracker(i);
  s && a.move(o);
  let c = e1s.listItem(e, t, n, {
    ...i,
    ...a.current()
  });
  return s && (c = c.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/, l)), c;
  function l(u) {
    return u + o;
  }
}
var _yf = W({
  "index.js"() {
    I(), FDe(), QAl();
  }
});
function byf() {
  return [p_f(), N_f(), U_f(), oyf(), myf()];
}
function yyf(e) {
  return {
    extensions: [m_f(), O_f(e), $_f(), hyf(e), gyf()]
  };
}
var Syf = W({
  "index.js"() {
    I(), T_f(), B_f(), j_f(), pyf(), _yf();
  }
});
function ade(e, t, n, i) {
  const r = e.length;
  let s = 0,
    o;
  if (t < 0 ? t = -t > r ? 0 : r + t : t = t > r ? r : t, n = n > 0 ? n : 0, i.length < 1e4) o = Array.from(i), o.unshift(t, n), e.splice(...o);else for (n && e.splice(t, n); s < i.length;) o = i.slice(s, s + 1e4), o.unshift(t, 0), e.splice(...o), s += 1e4, t += 1e4;
}
function v_e(e, t) {
  return e.length > 0 ? (ade(e, e.length, 0, t), e) : t;
}
var ZZe = W({
  "index.js"() {
    I();
  }
});
function rRl(e) {
  const t = {};
  let n = -1;
  for (; ++n < e.length;) kyf(t, e[n]);
  return t;
}
function kyf(e, t) {
  let n;
  for (n in t) {
    const r = (s1s.call(e, n) ? e[n] : void 0) || (e[n] = {}),
      s = t[n];
    let o;
    if (s) for (o in s) {
      s1s.call(r, o) || (r[o] = []);
      const a = s[o];
      wyf(r[o], Array.isArray(a) ? a : a ? [a] : []);
    }
  }
}
function wyf(e, t) {
  let n = -1;
  const i = [];
  for (; ++n < t.length;) (t[n].add === "after" ? e : i).push(t[n]);
  ade(e, 0, 0, i);
}
var s1s,
  sRl = W({
    "index.js"() {
      I(), ZZe(), s1s = {}.hasOwnProperty;
    }
  });
function Cyf() {
  return {
    text: K0e
  };
}
function Tyf(e, t, n) {
  const i = this;
  let r, s;
  return o;
  function o(h) {
    return !o1s(h) || !cRl.call(i, i.previous) || a1s(i.events) ? n(h) : (e.enter("literalAutolink"), e.enter("literalAutolinkEmail"), a(h));
  }
  function a(h) {
    return o1s(h) ? (e.consume(h), a) : h === 64 ? (e.consume(h), c) : n(h);
  }
  function c(h) {
    return h === 46 ? e.check(uRl, u, l)(h) : h === 45 || h === 95 || oq(h) ? (s = !0, e.consume(h), c) : u(h);
  }
  function l(h) {
    return e.consume(h), r = !0, c;
  }
  function u(h) {
    return s && r && hX(i.previous) ? (e.exit("literalAutolinkEmail"), e.exit("literalAutolink"), t(h)) : n(h);
  }
}
function Eyf(e, t, n) {
  const i = this;
  return r;
  function r(o) {
    return o !== 87 && o !== 119 || !oRl.call(i, i.previous) || a1s(i.events) ? n(o) : (e.enter("literalAutolink"), e.enter("literalAutolinkWww"), e.check(lRl, e.attempt(c1s, e.attempt(l1s, s), n), n)(o));
  }
  function s(o) {
    return e.exit("literalAutolinkWww"), e.exit("literalAutolink"), t(o);
  }
}
function Iyf(e, t, n) {
  const i = this;
  let r = "",
    s = !1;
  return o;
  function o(h) {
    return (h === 72 || h === 104) && aRl.call(i, i.previous) && !a1s(i.events) ? (e.enter("literalAutolink"), e.enter("literalAutolinkHttp"), r += String.fromCodePoint(h), e.consume(h), a) : n(h);
  }
  function a(h) {
    if (hX(h) && r.length < 5) return r += String.fromCodePoint(h), e.consume(h), a;
    if (h === 58) {
      const p = r.toLowerCase();
      if (p === "http" || p === "https") return e.consume(h), c;
    }
    return n(h);
  }
  function c(h) {
    return h === 47 ? (e.consume(h), s ? l : (s = !0, c)) : n(h);
  }
  function l(h) {
    return h === null || VDi(h) || rL(h) || XZe(h) || ITn(h) ? n(h) : e.attempt(c1s, e.attempt(l1s, u), n)(h);
  }
  function u(h) {
    return e.exit("literalAutolinkHttp"), e.exit("literalAutolink"), t(h);
  }
}
function xyf(e, t, n) {
  let i = 0;
  return r;
  function r(o) {
    return (o === 87 || o === 119) && i < 3 ? (i++, e.consume(o), r) : o === 46 && i === 3 ? (e.consume(o), s) : n(o);
  }
  function s(o) {
    return o === null ? n(o) : t(o);
  }
}
function Ayf(e, t, n) {
  let i, r, s;
  return o;
  function o(l) {
    return l === 46 || l === 95 ? e.check(u1s, c, a)(l) : l === null || rL(l) || XZe(l) || l !== 45 && ITn(l) ? c(l) : (s = !0, e.consume(l), o);
  }
  function a(l) {
    return l === 95 ? i = !0 : (r = i, i = void 0), e.consume(l), o;
  }
  function c(l) {
    return r || i || !s ? n(l) : t(l);
  }
}
function Ryf(e, t) {
  let n = 0,
    i = 0;
  return r;
  function r(o) {
    return o === 40 ? (n++, e.consume(o), r) : o === 41 && i < n ? s(o) : o === 33 || o === 34 || o === 38 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 60 || o === 63 || o === 93 || o === 95 || o === 126 ? e.check(u1s, t, s)(o) : o === null || rL(o) || XZe(o) ? t(o) : (e.consume(o), r);
  }
  function s(o) {
    return o === 41 && i++, e.consume(o), r;
  }
}
function Myf(e, t, n) {
  return i;
  function i(a) {
    return a === 33 || a === 34 || a === 39 || a === 41 || a === 42 || a === 44 || a === 46 || a === 58 || a === 59 || a === 63 || a === 95 || a === 126 ? (e.consume(a), i) : a === 38 ? (e.consume(a), s) : a === 93 ? (e.consume(a), r) : a === 60 || a === null || rL(a) || XZe(a) ? t(a) : n(a);
  }
  function r(a) {
    return a === null || a === 40 || a === 91 || rL(a) || XZe(a) ? t(a) : i(a);
  }
  function s(a) {
    return hX(a) ? o(a) : n(a);
  }
  function o(a) {
    return a === 59 ? (e.consume(a), i) : hX(a) ? (e.consume(a), o) : n(a);
  }
}
function Dyf(e, t, n) {
  return i;
  function i(s) {
    return e.consume(s), r;
  }
  function r(s) {
    return oq(s) ? n(s) : t(s);
  }
}
function oRl(e) {
  return e === null || e === 40 || e === 42 || e === 95 || e === 91 || e === 93 || e === 126 || rL(e);
}
function aRl(e) {
  return !hX(e);
}
function cRl(e) {
  return !(e === 47 || o1s(e));
}
function o1s(e) {
  return e === 43 || e === 45 || e === 46 || e === 95 || oq(e);
}
function a1s(e) {
  let t = e.length,
    n = !1;
  for (; t--;) {
    const i = e[t][1];
    if ((i.type === "labelLink" || i.type === "labelImage") && !i._balanced) {
      n = !0;
      break;
    }
    if (i._gfmAutolinkLiteralWalkedInto) {
      n = !1;
      break;
    }
  }
  return e.length > 0 && !n && (e[e.length - 1][1]._gfmAutolinkLiteralWalkedInto = !0), n;
}
var lRl,
  c1s,
  l1s,
  u1s,
  uRl,
  d1s,
  h1s,
  UDe,
  K0e,
  QZe,
  Pyf = W({
    "syntax.js"() {
      for (I(), tE(), lRl = {
        tokenize: xyf,
        partial: !0
      }, c1s = {
        tokenize: Ayf,
        partial: !0
      }, l1s = {
        tokenize: Ryf,
        partial: !0
      }, u1s = {
        tokenize: Myf,
        partial: !0
      }, uRl = {
        tokenize: Dyf,
        partial: !0
      }, d1s = {
        name: "wwwAutolink",
        tokenize: Eyf,
        previous: oRl
      }, h1s = {
        name: "protocolAutolink",
        tokenize: Iyf,
        previous: aRl
      }, UDe = {
        name: "emailAutolink",
        tokenize: Tyf,
        previous: cRl
      }, K0e = {}, QZe = 48; QZe < 123;) K0e[QZe] = UDe, QZe++, QZe === 58 ? QZe = 65 : QZe === 91 && (QZe = 97);
      K0e[43] = UDe, K0e[45] = UDe, K0e[46] = UDe, K0e[95] = UDe, K0e[72] = [UDe, h1s], K0e[104] = [UDe, h1s], K0e[87] = [UDe, d1s], K0e[119] = [UDe, d1s];
    }
  });
function rUt(e) {
  const t = [];
  let n = -1,
    i = 0,
    r = 0;
  for (; ++n < e.length;) {
    const s = e.charCodeAt(n);
    let o = "";
    if (s === 37 && oq(e.charCodeAt(n + 1)) && oq(e.charCodeAt(n + 2))) r = 2;else if (s < 128) /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(s)) || (o = String.fromCharCode(s));else if (s > 55295 && s < 57344) {
      const a = e.charCodeAt(n + 1);
      s < 56320 && a > 56319 && a < 57344 ? (o = String.fromCharCode(s, a), r = 1) : o = "\uFFFD";
    } else o = String.fromCharCode(s);
    o && (t.push(e.slice(i, n), encodeURIComponent(o)), i = n + r + 1, o = ""), r && (n += r, r = 0);
  }
  return t.join("") + e.slice(i);
}
var sUt = W({
  "index.js"() {
    I(), tE();
  }
});
function XDi(e, t, n) {
  const i = [];
  let r = -1;
  for (; ++r < e.length;) {
    const s = e[r].resolveAll;
    s && !i.includes(s) && (t = s(t, n), i.push(s));
  }
  return t;
}
var ZDi = W({
  "index.js"() {
    I();
  }
});
function Lyf(e, t) {
  let n = -1,
    i,
    r,
    s,
    o,
    a,
    c,
    l,
    u;
  for (; ++n < e.length;) if (e[n][0] === "enter" && e[n][1].type === "attentionSequence" && e[n][1]._close) {
    for (i = n; i--;) if (e[i][0] === "exit" && e[i][1].type === "attentionSequence" && e[i][1]._open && t.sliceSerialize(e[i][1]).charCodeAt(0) === t.sliceSerialize(e[n][1]).charCodeAt(0)) {
      if ((e[i][1]._close || e[n][1]._open) && (e[n][1].end.offset - e[n][1].start.offset) % 3 && !((e[i][1].end.offset - e[i][1].start.offset + e[n][1].end.offset - e[n][1].start.offset) % 3)) continue;
      c = e[i][1].end.offset - e[i][1].start.offset > 1 && e[n][1].end.offset - e[n][1].start.offset > 1 ? 2 : 1;
      const h = {
          ...e[i][1].end
        },
        p = {
          ...e[n][1].start
        };
      dRl(h, -c), dRl(p, c), o = {
        type: c > 1 ? "strongSequence" : "emphasisSequence",
        start: h,
        end: {
          ...e[i][1].end
        }
      }, a = {
        type: c > 1 ? "strongSequence" : "emphasisSequence",
        start: {
          ...e[n][1].start
        },
        end: p
      }, s = {
        type: c > 1 ? "strongText" : "emphasisText",
        start: {
          ...e[i][1].end
        },
        end: {
          ...e[n][1].start
        }
      }, r = {
        type: c > 1 ? "strong" : "emphasis",
        start: {
          ...o.start
        },
        end: {
          ...a.end
        }
      }, e[i][1].end = {
        ...o.start
      }, e[n][1].start = {
        ...a.end
      }, l = [], e[i][1].end.offset - e[i][1].start.offset && (l = v_e(l, [["enter", e[i][1], t], ["exit", e[i][1], t]])), l = v_e(l, [["enter", r, t], ["enter", o, t], ["exit", o, t], ["enter", s, t]]), l = v_e(l, XDi(t.parser.constructs.insideSpan.null, e.slice(i + 1, n), t)), l = v_e(l, [["exit", s, t], ["enter", a, t], ["exit", a, t], ["exit", r, t]]), e[n][1].end.offset - e[n][1].start.offset ? (u = 2, l = v_e(l, [["enter", e[n][1], t], ["exit", e[n][1], t]])) : u = 0, ade(e, i - 1, n - i + 3, l), n = i + l.length - u - 2;
      break;
    }
  }
  for (n = -1; ++n < e.length;) e[n][1].type === "attentionSequence" && (e[n][1].type = "data");
  return e;
}
function Nyf(e, t) {
  const n = this.parser.constructs.attentionMarkers.null,
    i = this.previous,
    r = iUt(i);
  let s;
  return o;
  function o(c) {
    return s = c, e.enter("attentionSequence"), a(c);
  }
  function a(c) {
    if (c === s) return e.consume(c), a;
    const l = e.exit("attentionSequence"),
      u = iUt(c),
      h = !u || u === 2 && r || n.includes(c),
      p = !r || r === 2 && u || n.includes(i);
    return l._open = !!(s === 42 ? h : h && (r || !p)), l._close = !!(s === 42 ? p : p && (u || !h)), t(c);
  }
}
function dRl(e, t) {
  e.column += t, e.offset += t, e._bufferIndex += t;
}
var QDi,
  Oyf = W({
    "attention.js"() {
      I(), ZZe(), Y0s(), ZDi(), QDi = {
        name: "attention",
        resolveAll: Lyf,
        tokenize: Nyf
      };
    }
  });
function Fyf(e, t, n) {
  let i = 0;
  return r;
  function r(g) {
    return e.enter("autolink"), e.enter("autolinkMarker"), e.consume(g), e.exit("autolinkMarker"), e.enter("autolinkProtocol"), s;
  }
  function s(g) {
    return hX(g) ? (e.consume(g), o) : g === 64 ? n(g) : l(g);
  }
  function o(g) {
    return g === 43 || g === 45 || g === 46 || oq(g) ? (i = 1, a(g)) : l(g);
  }
  function a(g) {
    return g === 58 ? (e.consume(g), i = 0, c) : (g === 43 || g === 45 || g === 46 || oq(g)) && i++ < 32 ? (e.consume(g), a) : (i = 0, l(g));
  }
  function c(g) {
    return g === 62 ? (e.exit("autolinkProtocol"), e.enter("autolinkMarker"), e.consume(g), e.exit("autolinkMarker"), e.exit("autolink"), t) : g === null || g === 32 || g === 60 || VDi(g) ? n(g) : (e.consume(g), c);
  }
  function l(g) {
    return g === 64 ? (e.consume(g), u) : wAl(g) ? (e.consume(g), l) : n(g);
  }
  function u(g) {
    return oq(g) ? h(g) : n(g);
  }
  function h(g) {
    return g === 46 ? (e.consume(g), i = 0, u) : g === 62 ? (e.exit("autolinkProtocol").type = "autolinkEmail", e.enter("autolinkMarker"), e.consume(g), e.exit("autolinkMarker"), e.exit("autolink"), t) : p(g);
  }
  function p(g) {
    if ((g === 45 || oq(g)) && i++ < 63) {
      const f = g === 45 ? p : h;
      return e.consume(g), f;
    }
    return n(g);
  }
}
var hRl,
  Byf = W({
    "autolink.js"() {
      I(), tE(), hRl = {
        name: "autolink",
        tokenize: Fyf
      };
    }
  });
function fw(e, t, n, i) {
  const r = i ? i - 1 : Number.POSITIVE_INFINITY;
  let s = 0;
  return o;
  function o(c) {
    return b1(c) ? (e.enter(n), a(c)) : t(c);
  }
  function a(c) {
    return b1(c) && s++ < r ? (e.consume(c), a) : (e.exit(n), t(c));
  }
}
var G6 = W({
  "index.js"() {
    I(), tE();
  }
});
function Uyf(e, t, n) {
  return i;
  function i(s) {
    return b1(s) ? fw(e, r, "linePrefix")(s) : r(s);
  }
  function r(s) {
    return s === null || af(s) ? t(s) : n(s);
  }
}
var oUt,
  JDi = W({
    "blank-line.js"() {
      I(), G6(), tE(), oUt = {
        partial: !0,
        tokenize: Uyf
      };
    }
  });
function $yf(e, t, n) {
  const i = this;
  return r;
  function r(o) {
    if (o === 62) {
      const a = i.containerState;
      return a.open || (e.enter("blockQuote", {
        _container: !0
      }), a.open = !0), e.enter("blockQuotePrefix"), e.enter("blockQuoteMarker"), e.consume(o), e.exit("blockQuoteMarker"), s;
    }
    return n(o);
  }
  function s(o) {
    return b1(o) ? (e.enter("blockQuotePrefixWhitespace"), e.consume(o), e.exit("blockQuotePrefixWhitespace"), e.exit("blockQuotePrefix"), t) : (e.exit("blockQuotePrefix"), t(o));
  }
}
function Hyf(e, t, n) {
  const i = this;
  return r;
  function r(o) {
    return b1(o) ? fw(e, s, "linePrefix", i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(o) : s(o);
  }
  function s(o) {
    return e.attempt(p1s, t, n)(o);
  }
}
function Wyf(e) {
  e.exit("blockQuote");
}
var p1s,
  Gyf = W({
    "block-quote.js"() {
      I(), G6(), tE(), p1s = {
        continuation: {
          tokenize: Hyf
        },
        exit: Wyf,
        name: "blockQuote",
        tokenize: $yf
      };
    }
  });
function jyf(e, t, n) {
  return i;
  function i(s) {
    return e.enter("characterEscape"), e.enter("escapeMarker"), e.consume(s), e.exit("escapeMarker"), r;
  }
  function r(s) {
    return TAl(s) ? (e.enter("characterEscapeValue"), e.consume(s), e.exit("characterEscapeValue"), e.exit("characterEscape"), t) : n(s);
  }
}
var m1s,
  Vyf = W({
    "character-escape.js"() {
      I(), tE(), m1s = {
        name: "characterEscape",
        tokenize: jyf
      };
    }
  });
function qyf(e, t, n) {
  const i = this;
  let r = 0,
    s,
    o;
  return a;
  function a(h) {
    return e.enter("characterReference"), e.enter("characterReferenceMarker"), e.consume(h), e.exit("characterReferenceMarker"), c;
  }
  function c(h) {
    return h === 35 ? (e.enter("characterReferenceMarkerNumeric"), e.consume(h), e.exit("characterReferenceMarkerNumeric"), l) : (e.enter("characterReferenceValue"), s = 31, o = oq, u(h));
  }
  function l(h) {
    return h === 88 || h === 120 ? (e.enter("characterReferenceMarkerHexadecimal"), e.consume(h), e.exit("characterReferenceMarkerHexadecimal"), e.enter("characterReferenceValue"), s = 6, o = CAl, u) : (e.enter("characterReferenceValue"), s = 7, o = qDi, u(h));
  }
  function u(h) {
    if (h === 59 && r) {
      const p = e.exit("characterReferenceValue");
      return o === oq && !t1s(i.sliceSerialize(p)) ? n(h) : (e.enter("characterReferenceMarker"), e.consume(h), e.exit("characterReferenceMarker"), e.exit("characterReference"), t);
    }
    return o(h) && r++ < s ? (e.consume(h), u) : n(h);
  }
}
var g1s,
  zyf = W({
    "character-reference.js"() {
      I(), i1s(), tE(), g1s = {
        name: "characterReference",
        tokenize: qyf
      };
    }
  });
function Kyf(e, t, n) {
  const i = this,
    r = {
      partial: !0,
      tokenize: A
    };
  let s = 0,
    o = 0,
    a;
  return c;
  function c(M) {
    return l(M);
  }
  function l(M) {
    const D = i.events[i.events.length - 1];
    return s = D && D[1].type === "linePrefix" ? D[2].sliceSerialize(D[1], !0).length : 0, a = M, e.enter("codeFenced"), e.enter("codeFencedFence"), e.enter("codeFencedFenceSequence"), u(M);
  }
  function u(M) {
    return M === a ? (o++, e.consume(M), u) : o < 3 ? n(M) : (e.exit("codeFencedFenceSequence"), b1(M) ? fw(e, h, "whitespace")(M) : h(M));
  }
  function h(M) {
    return M === null || af(M) ? (e.exit("codeFencedFence"), i.interrupt ? t(M) : e.check(f1s, v, x)(M)) : (e.enter("codeFencedFenceInfo"), e.enter("chunkString", {
      contentType: "string"
    }), p(M));
  }
  function p(M) {
    return M === null || af(M) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), h(M)) : b1(M) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), fw(e, g, "whitespace")(M)) : M === 96 && M === a ? n(M) : (e.consume(M), p);
  }
  function g(M) {
    return M === null || af(M) ? h(M) : (e.enter("codeFencedFenceMeta"), e.enter("chunkString", {
      contentType: "string"
    }), f(M));
  }
  function f(M) {
    return M === null || af(M) ? (e.exit("chunkString"), e.exit("codeFencedFenceMeta"), h(M)) : M === 96 && M === a ? n(M) : (e.consume(M), f);
  }
  function v(M) {
    return e.attempt(r, x, b)(M);
  }
  function b(M) {
    return e.enter("lineEnding"), e.consume(M), e.exit("lineEnding"), y;
  }
  function y(M) {
    return s > 0 && b1(M) ? fw(e, w, "linePrefix", s + 1)(M) : w(M);
  }
  function w(M) {
    return M === null || af(M) ? e.check(f1s, v, x)(M) : (e.enter("codeFlowValue"), E(M));
  }
  function E(M) {
    return M === null || af(M) ? (e.exit("codeFlowValue"), w(M)) : (e.consume(M), E);
  }
  function x(M) {
    return e.exit("codeFenced"), t(M);
  }
  function A(M, D, L) {
    let O = 0;
    return F;
    function F(q) {
      return M.enter("lineEnding"), M.consume(q), M.exit("lineEnding"), H;
    }
    function H(q) {
      return M.enter("codeFencedFence"), b1(q) ? fw(M, B, "linePrefix", i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(q) : B(q);
    }
    function B(q) {
      return q === a ? (M.enter("codeFencedFenceSequence"), G(q)) : L(q);
    }
    function G(q) {
      return q === a ? (O++, M.consume(q), G) : O >= o ? (M.exit("codeFencedFenceSequence"), b1(q) ? fw(M, j, "whitespace")(q) : j(q)) : L(q);
    }
    function j(q) {
      return q === null || af(q) ? (M.exit("codeFencedFence"), D(q)) : L(q);
    }
  }
}
function Yyf(e, t, n) {
  const i = this;
  return r;
  function r(o) {
    return o === null ? n(o) : (e.enter("lineEnding"), e.consume(o), e.exit("lineEnding"), s);
  }
  function s(o) {
    return i.parser.lazy[i.now().line] ? n(o) : t(o);
  }
}
var f1s,
  v1s,
  Xyf = W({
    "code-fenced.js"() {
      I(), G6(), tE(), f1s = {
        partial: !0,
        tokenize: Yyf
      }, v1s = {
        concrete: !0,
        name: "codeFenced",
        tokenize: Kyf
      };
    }
  });
function Zyf(e, t, n) {
  const i = this;
  return r;
  function r(l) {
    return e.enter("codeIndented"), fw(e, s, "linePrefix", 5)(l);
  }
  function s(l) {
    const u = i.events[i.events.length - 1];
    return u && u[1].type === "linePrefix" && u[2].sliceSerialize(u[1], !0).length >= 4 ? o(l) : n(l);
  }
  function o(l) {
    return l === null ? c(l) : af(l) ? e.attempt(pRl, o, c)(l) : (e.enter("codeFlowValue"), a(l));
  }
  function a(l) {
    return l === null || af(l) ? (e.exit("codeFlowValue"), o(l)) : (e.consume(l), a);
  }
  function c(l) {
    return e.exit("codeIndented"), t(l);
  }
}
function Qyf(e, t, n) {
  const i = this;
  return r;
  function r(o) {
    return i.parser.lazy[i.now().line] ? n(o) : af(o) ? (e.enter("lineEnding"), e.consume(o), e.exit("lineEnding"), r) : fw(e, s, "linePrefix", 5)(o);
  }
  function s(o) {
    const a = i.events[i.events.length - 1];
    return a && a[1].type === "linePrefix" && a[2].sliceSerialize(a[1], !0).length >= 4 ? t(o) : af(o) ? r(o) : n(o);
  }
}
var ePi,
  pRl,
  Jyf = W({
    "code-indented.js"() {
      I(), G6(), tE(), ePi = {
        name: "codeIndented",
        tokenize: Zyf
      }, pRl = {
        partial: !0,
        tokenize: Qyf
      };
    }
  });
function eSf(e) {
  let t = e.length - 4,
    n = 3,
    i,
    r;
  if ((e[n][1].type === "lineEnding" || e[n][1].type === "space") && (e[t][1].type === "lineEnding" || e[t][1].type === "space")) {
    for (i = n; ++i < t;) if (e[i][1].type === "codeTextData") {
      e[n][1].type = "codeTextPadding", e[t][1].type = "codeTextPadding", n += 2, t -= 2;
      break;
    }
  }
  for (i = n - 1, t++; ++i <= t;) r === void 0 ? i !== t && e[i][1].type !== "lineEnding" && (r = i) : (i === t || e[i][1].type === "lineEnding") && (e[r][1].type = "codeTextData", i !== r + 2 && (e[r][1].end = e[i - 1][1].end, e.splice(r + 2, i - r - 2), t -= i - r - 2, i = r + 2), r = void 0);
  return e;
}
function tSf(e) {
  return e !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function nSf(e, t, n) {
  const i = this;
  let r = 0,
    s,
    o;
  return a;
  function a(p) {
    return e.enter("codeText"), e.enter("codeTextSequence"), c(p);
  }
  function c(p) {
    return p === 96 ? (e.consume(p), r++, c) : (e.exit("codeTextSequence"), l(p));
  }
  function l(p) {
    return p === null ? n(p) : p === 32 ? (e.enter("space"), e.consume(p), e.exit("space"), l) : p === 96 ? (o = e.enter("codeTextSequence"), s = 0, h(p)) : af(p) ? (e.enter("lineEnding"), e.consume(p), e.exit("lineEnding"), l) : (e.enter("codeTextData"), u(p));
  }
  function u(p) {
    return p === null || p === 32 || p === 96 || af(p) ? (e.exit("codeTextData"), l(p)) : (e.consume(p), u);
  }
  function h(p) {
    return p === 96 ? (e.consume(p), s++, h) : s === r ? (e.exit("codeTextSequence"), e.exit("codeText"), t(p)) : (o.type = "codeTextData", u(p));
  }
}
var mRl,
  iSf = W({
    "code-text.js"() {
      I(), tE(), mRl = {
        name: "codeText",
        previous: tSf,
        resolve: eSf,
        tokenize: nSf
      };
    }
  });
function RTn(e, t) {
  let n = 0;
  if (t.length < 1e4) e.push(...t);else for (; n < t.length;) e.push(...t.slice(n, n + 1e4)), n += 1e4;
}