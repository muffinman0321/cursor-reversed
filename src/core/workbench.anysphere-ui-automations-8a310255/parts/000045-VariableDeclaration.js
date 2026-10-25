var idr,
  c6i = Te({
    "index.js"() {
      idr = {}, i(lRe, "toString"), i(wMt, "one"), i(_Mt, "all"), i(rdr, "node");
    }
  }),
  vMt = Te({
    "index.js"() {
      c6i();
    }
  });
function adr(r, e) {
  let a = !1;
  return U4(r, function (s) {
    if ("value" in s && /\r?\n|\r/.test(s.value) || s.type === "break") return a = !0, SNe;
  }), !!((!r.depth || r.depth < 3) && lRe(r) && (e.options.setext || a));
}
var l6i = Te({
  "format-heading-as-setext.js"() {
    $fe(), vMt(), i(adr, "formatHeadingAsSetext");
  }
});
function odr(r, e, a, s) {
  const l = Math.max(Math.min(6, r.depth || 1), 1),
    u = a.createTracker(s);
  if (adr(r, a)) {
    const _ = a.enter("headingSetext"),
      k = a.enter("phrasing"),
      x = a.containerPhrasing(r, {
        ...u.current(),
        before: `
`,
        after: `
`
      });
    return k(), _(), x + `
` + (l === 1 ? "=" : "-").repeat(x.length - (Math.max(x.lastIndexOf("\r"), x.lastIndexOf(`
`)) + 1));
  }
  const p = "#".repeat(l),
    m = a.enter("headingAtx"),
    b = a.enter("phrasing");
  u.move(p + " ");
  let g = a.containerPhrasing(r, {
    before: "# ",
    after: `
`,
    ...u.current()
  });
  return /^[\t ]/.test(g) && (g = xJ(g.charCodeAt(0)) + g.slice(1)), g = g ? p + " " + g : p, a.options.closeAtx && (g += " " + p), b(), m(), g;
}
var u6i = Te({
  "heading.js"() {
    gMt(), l6i(), i(odr, "heading");
  }
});
function kMt(r) {
  return r.value || "";
}
function sdr() {
  return "<";
}
var d6i = Te({
  "html.js"() {
    kMt.peek = sdr, i(kMt, "html"), i(sdr, "htmlPeek");
  }
});
function xMt(r, e, a, s) {
  const l = cRe(a),
    u = l === '"' ? "Quote" : "Apostrophe",
    p = a.enter("image");
  let m = a.enter("label");
  const b = a.createTracker(s);
  let g = b.move("![");
  return g += b.move(a.safe(r.alt, {
    before: g,
    after: "]",
    ...b.current()
  })), g += b.move("]("), m(), !r.url && r.title || /[\0- \u007F]/.test(r.url) ? (m = a.enter("destinationLiteral"), g += b.move("<"), g += b.move(a.safe(r.url, {
    before: g,
    after: ">",
    ...b.current()
  })), g += b.move(">")) : (m = a.enter("destinationRaw"), g += b.move(a.safe(r.url, {
    before: g,
    after: r.title ? " " : ")",
    ...b.current()
  }))), m(), r.title && (m = a.enter(`title${u}`), g += b.move(" " + l), g += b.move(a.safe(r.title, {
    before: g,
    after: l,
    ...b.current()
  })), g += b.move(l), m()), g += b.move(")"), p(), g;
}
function cdr() {
  return "!";
}
var p6i = Te({
  "image.js"() {
    hMt(), xMt.peek = cdr, i(xMt, "image"), i(cdr, "imagePeek");
  }
});
function CMt(r, e, a, s) {
  const l = r.referenceType,
    u = a.enter("imageReference");
  let p = a.enter("label");
  const m = a.createTracker(s);
  let b = m.move("![");
  const g = a.safe(r.alt, {
    before: b,
    after: "]",
    ...m.current()
  });
  b += m.move(g + "]["), p();
  const _ = a.stack;
  a.stack = [], p = a.enter("reference");
  const k = a.safe(a.associationId(r), {
    before: b,
    after: "]",
    ...m.current()
  });
  return p(), a.stack = _, u(), l === "full" || !g || g !== k ? b += m.move(k + "]") : l === "shortcut" ? b = b.slice(0, -1) : b += m.move("]"), b;
}
function ldr() {
  return "!";
}
var m6i = Te({
  "image-reference.js"() {
    CMt.peek = ldr, i(CMt, "imageReference"), i(ldr, "imageReferencePeek");
  }
});
function SMt(r, e, a) {
  let s = r.value || "",
    l = "`",
    u = -1;
  for (; new RegExp("(^|[^`])" + l + "([^`]|$)").test(s);) l += "`";
  for (/[^ \r\n]/.test(s) && (/^[ \r\n]/.test(s) && /[ \r\n]$/.test(s) || /^`|`$/.test(s)) && (s = " " + s + " "); ++u < a.unsafe.length;) {
    const p = a.unsafe[u],
      m = a.compilePattern(p);
    let b;
    if (p.atBreak) for (; b = m.exec(s);) {
      let g = b.index;
      s.charCodeAt(g) === 10 && s.charCodeAt(g - 1) === 13 && g--, s = s.slice(0, g) + " " + s.slice(b.index + 1);
    }
  }
  return l + s + l;
}
function udr() {
  return "`";
}
var f6i = Te({
  "inline-code.js"() {
    SMt.peek = udr, i(SMt, "inlineCode"), i(udr, "inlineCodePeek");
  }
});
function EMt(r, e) {
  const a = lRe(r);
  return !!(!e.options.resourceLink && r.url && !r.title && r.children && r.children.length === 1 && r.children[0].type === "text" && (a === r.url || "mailto:" + a === r.url) && /^[a-z][a-z+.-]+:/i.test(r.url) && !/[\0- <>\u007F]/.test(r.url));
}
var h6i = Te({
  "format-link-as-autolink.js"() {
    vMt(), i(EMt, "formatLinkAsAutolink");
  }
});
function AMt(r, e, a, s) {
  const l = cRe(a),
    u = l === '"' ? "Quote" : "Apostrophe",
    p = a.createTracker(s);
  let m, b;
  if (EMt(r, a)) {
    const _ = a.stack;
    a.stack = [], m = a.enter("autolink");
    let k = p.move("<");
    return k += p.move(a.containerPhrasing(r, {
      before: k,
      after: ">",
      ...p.current()
    })), k += p.move(">"), m(), a.stack = _, k;
  }
  m = a.enter("link"), b = a.enter("label");
  let g = p.move("[");
  return g += p.move(a.containerPhrasing(r, {
    before: g,
    after: "](",
    ...p.current()
  })), g += p.move("]("), b(), !r.url && r.title || /[\0- \u007F]/.test(r.url) ? (b = a.enter("destinationLiteral"), g += p.move("<"), g += p.move(a.safe(r.url, {
    before: g,
    after: ">",
    ...p.current()
  })), g += p.move(">")) : (b = a.enter("destinationRaw"), g += p.move(a.safe(r.url, {
    before: g,
    after: r.title ? " " : ")",
    ...p.current()
  }))), b(), r.title && (b = a.enter(`title${u}`), g += p.move(" " + l), g += p.move(a.safe(r.title, {
    before: g,
    after: l,
    ...p.current()
  })), g += p.move(l), b()), g += p.move(")"), m(), g;
}
function ddr(r, e, a) {
  return EMt(r, a) ? "<" : "[";
}
var g6i = Te({
  "link.js"() {
    hMt(), h6i(), AMt.peek = ddr, i(AMt, "link"), i(ddr, "linkPeek");
  }
});
function TMt(r, e, a, s) {
  const l = r.referenceType,
    u = a.enter("linkReference");
  let p = a.enter("label");
  const m = a.createTracker(s);
  let b = m.move("[");
  const g = a.containerPhrasing(r, {
    before: b,
    after: "]",
    ...m.current()
  });
  b += m.move(g + "]["), p();
  const _ = a.stack;
  a.stack = [], p = a.enter("reference");
  const k = a.safe(a.associationId(r), {
    before: b,
    after: "]",
    ...m.current()
  });
  return p(), a.stack = _, u(), l === "full" || !g || g !== k ? b += m.move(k + "]") : l === "shortcut" ? b = b.slice(0, -1) : b += m.move("]"), b;
}
function pdr() {
  return "[";
}
var b6i = Te({
  "link-reference.js"() {
    TMt.peek = pdr, i(TMt, "linkReference"), i(pdr, "linkReferencePeek");
  }
});
function uRe(r) {
  const e = r.options.bullet || "*";
  if (e !== "*" && e !== "+" && e !== "-") throw new Error("Cannot serialize items with `" + e + "` for `options.bullet`, expected `*`, `+`, or `-`");
  return e;
}
var $Mt = Te({
  "check-bullet.js"() {
    i(uRe, "checkBullet");
  }
});
function mdr(r) {
  const e = uRe(r),
    a = r.options.bulletOther;
  if (!a) return e === "*" ? "-" : "*";
  if (a !== "*" && a !== "+" && a !== "-") throw new Error("Cannot serialize items with `" + a + "` for `options.bulletOther`, expected `*`, `+`, or `-`");
  if (a === e) throw new Error("Expected `bullet` (`" + e + "`) and `bulletOther` (`" + a + "`) to be different");
  return a;
}
var y6i = Te({
  "check-bullet-other.js"() {
    $Mt(), i(mdr, "checkBulletOther");
  }
});
function fdr(r) {
  const e = r.options.bulletOrdered || ".";
  if (e !== "." && e !== ")") throw new Error("Cannot serialize items with `" + e + "` for `options.bulletOrdered`, expected `.` or `)`");
  return e;
}
var w6i = Te({
  "check-bullet-ordered.js"() {
    i(fdr, "checkBulletOrdered");
  }
});
function IMt(r) {
  const e = r.options.rule || "*";
  if (e !== "*" && e !== "-" && e !== "_") throw new Error("Cannot serialize rules with `" + e + "` for `options.rule`, expected `*`, `-`, or `_`");
  return e;
}
var hdr = Te({
  "check-rule.js"() {
    i(IMt, "checkRule");
  }
});
function gdr(r, e, a, s) {
  const l = a.enter("list"),
    u = a.bulletCurrent;
  let p = r.ordered ? fdr(a) : uRe(a);
  const m = r.ordered ? p === "." ? ")" : "." : mdr(a);
  let b = e && a.bulletLastUsed ? p === a.bulletLastUsed : !1;
  if (!r.ordered) {
    const _ = r.children ? r.children[0] : void 0;
    if ((p === "*" || p === "-") && _ && (!_.children || !_.children[0]) && a.stack[a.stack.length - 1] === "list" && a.stack[a.stack.length - 2] === "listItem" && a.stack[a.stack.length - 3] === "list" && a.stack[a.stack.length - 4] === "listItem" && a.indexStack[a.indexStack.length - 1] === 0 && a.indexStack[a.indexStack.length - 2] === 0 && a.indexStack[a.indexStack.length - 3] === 0 && (b = !0), IMt(a) === p && _) {
      let k = -1;
      for (; ++k < r.children.length;) {
        const x = r.children[k];
        if (x && x.type === "listItem" && x.children && x.children[0] && x.children[0].type === "thematicBreak") {
          b = !0;
          break;
        }
      }
    }
  }
  b && (p = m), a.bulletCurrent = p;
  const g = a.containerFlow(r, s);
  return a.bulletLastUsed = p, a.bulletCurrent = u, l(), g;
}
var _6i = Te({
  "list.js"() {
    $Mt(), y6i(), w6i(), hdr(), i(gdr, "list");
  }
});
function bdr(r) {
  const e = r.options.listItemIndent || "one";
  if (e !== "tab" && e !== "one" && e !== "mixed") throw new Error("Cannot serialize items with `" + e + "` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");
  return e;
}
var v6i = Te({
  "check-list-item-indent.js"() {
    i(bdr, "checkListItemIndent");
  }
});
function ydr(r, e, a, s) {
  const l = bdr(a);
  let u = a.bulletCurrent || uRe(a);
  e && e.type === "list" && e.ordered && (u = (typeof e.start == "number" && e.start > -1 ? e.start : 1) + (a.options.incrementListMarker === !1 ? 0 : e.children.indexOf(r)) + u);
  let p = u.length + 1;
  (l === "tab" || l === "mixed" && (e && e.type === "list" && e.spread || r.spread)) && (p = Math.ceil(p / 4) * 4);
  const m = a.createTracker(s);
  m.move(u + " ".repeat(p - u.length)), m.shift(p);
  const b = a.enter("listItem"),
    g = a.indentLines(a.containerFlow(r, m.current()), _);
  return b(), g;
  function _(k, x, C) {
    return x ? (C ? "" : " ".repeat(p)) + k : (C ? u : u + " ".repeat(p - u.length)) + k;
  }
  i(_, "map");
}
var k6i = Te({
  "list-item.js"() {
    $Mt(), v6i(), i(ydr, "listItem");
  }
});
function wdr(r, e, a, s) {
  const l = a.enter("paragraph"),
    u = a.enter("phrasing"),
    p = a.containerPhrasing(r, s);
  return u(), l(), p;
}
var x6i = Te({
    "paragraph.js"() {
      i(wdr, "paragraph");
    }
  }),
  _dr,
  C6i = Te({
    "index.js"() {
      CNe(), _dr = eJ(["break", "delete", "emphasis", "footnote", "footnoteReference", "image", "imageReference", "inlineCode", "inlineMath", "link", "linkReference", "mdxJsxTextElement", "mdxTextExpression", "strong", "text", "textDirective"]);
    }
  }),
  S6i = Te({
    "index.js"() {
      C6i();
    }
  });
function vdr(r, e, a, s) {
  return (r.children.some(function (p) {
    return _dr(p);
  }) ? a.containerPhrasing : a.containerFlow).call(a, r, s);
}
var E6i = Te({
  "root.js"() {
    S6i(), i(vdr, "root");
  }
});
function kdr(r) {
  const e = r.options.strong || "*";
  if (e !== "*" && e !== "_") throw new Error("Cannot serialize strong with `" + e + "` for `options.strong`, expected `*`, or `_`");
  return e;
}
var A6i = Te({
  "check-strong.js"() {
    i(kdr, "checkStrong");
  }
});
function NMt(r, e, a, s) {
  const l = kdr(a),
    u = a.enter("strong"),
    p = a.createTracker(s),
    m = p.move(l + l);
  let b = p.move(a.containerPhrasing(r, {
    after: l,
    before: m,
    ...p.current()
  }));
  const g = b.charCodeAt(0),
    _ = Yfe(s.before.charCodeAt(s.before.length - 1), g, l);
  _.inside && (b = xJ(g) + b.slice(1));
  const k = b.charCodeAt(b.length - 1),
    x = Yfe(s.after.charCodeAt(0), k, l);
  x.inside && (b = b.slice(0, -1) + xJ(k));
  const C = p.move(l + l);
  return u(), a.attentionEncodeSurroundingInfo = {
    after: x.outside,
    before: _.outside
  }, m + b + C;
}
function xdr(r, e, a) {
  return a.options.strong || "*";
}
var T6i = Te({
  "strong.js"() {
    A6i(), gMt(), tdr(), NMt.peek = xdr, i(NMt, "strong"), i(xdr, "strongPeek");
  }
});
function Cdr(r, e, a, s) {
  return a.safe(r.value, s);
}
var $6i = Te({
  "text.js"() {
    i(Cdr, "text");
  }
});
function Sdr(r) {
  const e = r.options.ruleRepetition || 3;
  if (e < 3) throw new Error("Cannot serialize rules with repetition `" + e + "` for `options.ruleRepetition`, expected `3` or more");
  return e;
}
var I6i = Te({
  "check-rule-repetition.js"() {
    i(Sdr, "checkRuleRepetition");
  }
});
function Edr(r, e, a) {
  const s = (IMt(a) + (a.options.ruleSpaces ? " " : "")).repeat(Sdr(a));
  return a.options.ruleSpaces ? s.slice(0, -1) : s;
}
var N6i = Te({
    "thematic-break.js"() {
      I6i(), hdr(), i(Edr, "thematicBreak");
    }
  }),
  RMt,
  R6i = Te({
    "index.js"() {
      Q4i(), t6i(), i6i(), a6i(), s6i(), u6i(), d6i(), p6i(), m6i(), f6i(), g6i(), b6i(), _6i(), k6i(), x6i(), E6i(), T6i(), $6i(), N6i(), RMt = {
        blockquote: Wur,
        break: mMt,
        code: Yur,
        definition: Qur,
        emphasis: yMt,
        hardBreak: mMt,
        heading: odr,
        html: kMt,
        image: xMt,
        imageReference: CMt,
        inlineCode: SMt,
        link: AMt,
        linkReference: TMt,
        list: gdr,
        listItem: ydr,
        paragraph: wdr,
        root: vdr,
        strong: NMt,
        text: Cdr,
        thematicBreak: Edr
      };
    }
  });
function dRe(r) {
  const e = "&" + r + ";";
  uTt(MMt, e);
  const a = MMt.textContent;
  return a.charCodeAt(a.length - 1) === 59 && r !== "semi" || a === e ? !1 : a;
}
var MMt,
  PMt = Te({
    "index.dom.js"() {
      MMt = document.createElement("i"), i(dRe, "decodeNamedCharacterReference");
    }
  });
function jMt(r, e) {
  const a = Number.parseInt(r, e);
  return a < 9 || a === 11 || a > 13 && a < 32 || a > 126 && a < 160 || a > 55295 && a < 57344 || a > 64975 && a < 65008 || (a & 65535) === 65535 || (a & 65535) === 65534 || a > 1114111 ? "\uFFFD" : String.fromCodePoint(a);
}
var Adr = Te({
  "index.js"() {
    i(jMt, "decodeNumericCharacterReference");
  }
});
function Tdr(r) {
  return r.replace(Idr, $dr);
}
function $dr(r, e, a) {
  if (e) return e;
  if (a.charCodeAt(0) === 35) {
    const l = a.charCodeAt(1),
      u = l === 120 || l === 88;
    return jMt(a.slice(u ? 2 : 1), u ? 16 : 10);
  }
  return dRe(a) || r;
}
var Idr,
  M6i = Te({
    "index.js"() {
      PMt(), Adr(), Idr = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi, i(Tdr, "decodeString"), i($dr, "decode");
    }
  }),
  Ndr = Te({
    "index.js"() {
      R6i();
    }
  });
function Rdr() {
  return {
    enter: {
      table: Mdr,
      tableData: LMt,
      tableHeader: LMt,
      tableRow: jdr
    },
    exit: {
      codeText: Ldr,
      table: Pdr,
      tableData: pRe,
      tableHeader: pRe,
      tableRow: pRe
    }
  };
}
function Mdr(r) {
  const e = r._align;
  this.enter({
    type: "table",
    align: e.map(function (a) {
      return a === "none" ? null : a;
    }),
    children: []
  }, r), this.data.inTable = !0;
}
function Pdr(r) {
  this.exit(r), this.data.inTable = void 0;
}
function jdr(r) {
  this.enter({
    type: "tableRow",
    children: []
  }, r);
}
function pRe(r) {
  this.exit(r);
}
function LMt(r) {
  this.enter({
    type: "tableCell",
    children: []
  }, r);
}
function Ldr(r) {
  let e = this.resume();
  this.data.inTable && (e = e.replace(/\\([\\|])/g, Ddr));
  const a = this.stack[this.stack.length - 1];
  a.type, a.value = e, this.exit(r);
}
function Ddr(r, e) {
  return e === "|" ? e : r;
}
function Fdr(r) {
  const e = r || {},
    a = e.tableCellPadding,
    s = e.tablePipeAlign,
    l = e.stringLength,
    u = a ? " " : "|";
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
      inlineCode: x,
      table: p,
      tableCell: b,
      tableRow: m
    }
  };
  function p(C, E, A, $) {
    return g(_(C, A, $), C.align);
  }
  function m(C, E, A, $) {
    const I = k(C, A, $),
      R = g([I]);
    return R.slice(0, R.indexOf(`
`));
  }
  function b(C, E, A, $) {
    const I = A.enter("tableCell"),
      R = A.enter("phrasing"),
      M = A.containerPhrasing(C, {
        ...$,
        before: u,
        after: u
      });
    return R(), I(), M;
  }
  function g(C, E) {
    return qur(C, {
      align: E,
      alignDelimiters: s,
      padding: a,
      stringLength: l
    });
  }
  function _(C, E, A) {
    const $ = C.children;
    let I = -1;
    const R = [],
      M = E.enter("table");
    for (; ++I < $.length;) R[I] = k($[I], E, A);
    return M(), R;
  }
  function k(C, E, A) {
    const $ = C.children;
    let I = -1;
    const R = [],
      M = E.enter("tableRow");
    for (; ++I < $.length;) R[I] = b($[I], C, E, A);
    return M(), R;
  }
  function x(C, E, A) {
    let $ = RMt.inlineCode(C, E, A);
    return A.stack.includes("tableCell") && ($ = $.replace(/\|/g, "\\$&")), $;
  }
}
var P6i = Te({
    "index.js"() {
      qS(), J4i(), Ndr(), i(Rdr, "gfmTableFromMarkdown"), i(Mdr, "enterTable"), i(Pdr, "exitTable"), i(jdr, "enterRow"), i(pRe, "exit"), i(LMt, "enterCell"), i(Ldr, "exitCodeText"), i(Ddr, "replace"), i(Fdr, "gfmTableToMarkdown");
    }
  }),
  j6i = Te({
    "index.js"() {
      P6i();
    }
  });
function Odr() {
  return {
    exit: {
      taskListCheckValueChecked: DMt,
      taskListCheckValueUnchecked: DMt,
      paragraph: Bdr
    }
  };
}
function zdr() {
  return {
    unsafe: [{
      atBreak: !0,
      character: "-",
      after: "[:|-]"
    }],
    handlers: {
      listItem: qdr
    }
  };
}
function DMt(r) {
  const e = this.stack[this.stack.length - 2];
  e.type, e.checked = r.type === "taskListCheckValueChecked";
}
function Bdr(r) {
  const e = this.stack[this.stack.length - 2];
  if (e && e.type === "listItem" && typeof e.checked == "boolean") {
    const a = this.stack[this.stack.length - 1];
    a.type;
    const s = a.children[0];
    if (s && s.type === "text") {
      const l = e.children;
      let u = -1,
        p;
      for (; ++u < l.length;) {
        const m = l[u];
        if (m.type === "paragraph") {
          p = m;
          break;
        }
      }
      p === a && (s.value = s.value.slice(1), s.value.length === 0 ? a.children.shift() : a.position && s.position && typeof s.position.start.offset == "number" && (s.position.start.column++, s.position.start.offset++, a.position.start = Object.assign({}, s.position.start)));
    }
  }
  this.exit(r);
}
function qdr(r, e, a, s) {
  const l = r.children[0],
    u = typeof r.checked == "boolean" && l && l.type === "paragraph",
    p = "[" + (r.checked ? "x" : " ") + "] ",
    m = a.createTracker(s);
  u && m.move(p);
  let b = RMt.listItem(r, e, a, {
    ...s,
    ...m.current()
  });
  return u && (b = b.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/, g)), b;
  function g(_) {
    return _ + p;
  }
  i(g, "check");
}
var L6i = Te({
    "index.js"() {
      qS(), Ndr(), i(Odr, "gfmTaskListItemFromMarkdown"), i(zdr, "gfmTaskListItemToMarkdown"), i(DMt, "exitCheck"), i(Bdr, "exitParagraphWithTaskListItem"), i(qdr, "listItemWithTaskListItem");
    }
  }),
  D6i = Te({
    "index.js"() {
      L6i();
    }
  });
function Udr() {
  return [pur(), Mur(), Lur(), Rdr(), Odr()];
}
function Gdr(r) {
  return {
    extensions: [mur(), Pur(r), Dur(), Fdr(r), zdr()]
  };
}
var F6i = Te({
    "index.js"() {
      V4i(), K4i(), Y4i(), j6i(), D6i(), i(Udr, "gfmFromMarkdown"), i(Gdr, "gfmToMarkdown");
    }
  }),
  O6i = Te({
    "index.js"() {
      F6i();
    }
  });
function rv(r, e, a, s) {
  const l = r.length;
  let u = 0,
    p;
  if (e < 0 ? e = -e > l ? 0 : l + e : e = e > l ? l : e, a = a > 0 ? a : 0, s.length < 1e4) p = Array.from(s), p.unshift(e, a), r.splice(...p);else for (a && r.splice(e, a); u < s.length;) p = s.slice(u, u + 1e4), p.unshift(e, 0), r.splice(...p), u += 1e4, e += 1e4;
}
function p3(r, e) {
  return r.length > 0 ? (rv(r, r.length, 0, e), r) : e;
}
var yP = Te({
  "index.js"() {
    i(rv, "splice"), i(p3, "push");
  }
});
function FMt(r) {
  const e = {};
  let a = -1;
  for (; ++a < r.length;) Wdr(e, r[a]);
  return e;
}
function Wdr(r, e) {
  let a;
  for (a in e) {
    const l = (OMt.call(r, a) ? r[a] : void 0) || (r[a] = {}),
      u = e[a];
    let p;
    if (u) for (p in u) {
      OMt.call(l, p) || (l[p] = []);
      const m = u[p];
      Hdr(l[p], Array.isArray(m) ? m : m ? [m] : []);
    }
  }
}
function Hdr(r, e) {
  let a = -1;
  const s = [];
  for (; ++a < e.length;) (e[a].add === "after" ? r : s).push(e[a]);
  rv(r, 0, 0, s);
}
var OMt,
  Vdr = Te({
    "index.js"() {
      yP(), OMt = {}.hasOwnProperty, i(FMt, "combineExtensions"), i(Wdr, "syntaxExtension"), i(Hdr, "constructs");
    }
  });
function Zdr() {
  return {
    text: AC
  };
}
function Kdr(r, e, a) {
  const s = this;
  let l, u;
  return p;
  function p(k) {
    return !mRe(k) || !qMt.call(s, s.previous) || fRe(s.events) ? a(k) : (r.enter("literalAutolink"), r.enter("literalAutolinkEmail"), m(k));
  }
  function m(k) {
    return mRe(k) ? (r.consume(k), m) : k === 64 ? (r.consume(k), b) : a(k);
  }
  function b(k) {
    return k === 46 ? r.check(ipr, _, g)(k) : k === 45 || k === 95 || E0(k) ? (u = !0, r.consume(k), b) : _(k);
  }
  function g(k) {
    return r.consume(k), l = !0, b;
  }
  function _(k) {
    return u && l && zy(s.previous) ? (r.exit("literalAutolinkEmail"), r.exit("literalAutolink"), e(k)) : a(k);
  }
}
function Xdr(r, e, a) {
  const s = this;
  return l;
  function l(p) {
    return p !== 87 && p !== 119 || !zMt.call(s, s.previous) || fRe(s.events) ? a(p) : (r.enter("literalAutolink"), r.enter("literalAutolinkWww"), r.check(rpr, r.attempt(UMt, r.attempt(GMt, u), a), a)(p));
  }
  function u(p) {
    return r.exit("literalAutolinkWww"), r.exit("literalAutolink"), e(p);
  }
}
function Ydr(r, e, a) {
  const s = this;
  let l = "",
    u = !1;
  return p;
  function p(k) {
    return (k === 72 || k === 104) && BMt.call(s, s.previous) && !fRe(s.events) ? (r.enter("literalAutolink"), r.enter("literalAutolinkHttp"), l += String.fromCodePoint(k), r.consume(k), m) : a(k);
  }
  function m(k) {
    if (zy(k) && l.length < 5) return l += String.fromCodePoint(k), r.consume(k), m;
    if (k === 58) {
      const x = l.toLowerCase();
      if (x === "http" || x === "https") return r.consume(k), b;
    }
    return a(k);
  }
  function b(k) {
    return k === 47 ? (r.consume(k), u ? g : (u = !0, b)) : a(k);
  }
  function g(k) {
    return k === null || Zfe(k) || ip(k) || bP(k) || Kfe(k) ? a(k) : r.attempt(UMt, r.attempt(GMt, _), a)(k);
  }
  function _(k) {
    return r.exit("literalAutolinkHttp"), r.exit("literalAutolink"), e(k);
  }
}
function Jdr(r, e, a) {
  let s = 0;
  return l;
  function l(p) {
    return (p === 87 || p === 119) && s < 3 ? (s++, r.consume(p), l) : p === 46 && s === 3 ? (r.consume(p), u) : a(p);
  }
  function u(p) {
    return p === null ? a(p) : e(p);
  }
}
function Qdr(r, e, a) {
  let s, l, u;
  return p;
  function p(g) {
    return g === 46 || g === 95 ? r.check(WMt, b, m)(g) : g === null || ip(g) || bP(g) || g !== 45 && Kfe(g) ? b(g) : (u = !0, r.consume(g), p);
  }
  function m(g) {
    return g === 95 ? s = !0 : (l = s, s = void 0), r.consume(g), p;
  }
  function b(g) {
    return l || s || !u ? a(g) : e(g);
  }
}
function epr(r, e) {
  let a = 0,
    s = 0;
  return l;
  function l(p) {
    return p === 40 ? (a++, r.consume(p), l) : p === 41 && s < a ? u(p) : p === 33 || p === 34 || p === 38 || p === 39 || p === 41 || p === 42 || p === 44 || p === 46 || p === 58 || p === 59 || p === 60 || p === 63 || p === 93 || p === 95 || p === 126 ? r.check(WMt, e, u)(p) : p === null || ip(p) || bP(p) ? e(p) : (r.consume(p), l);
  }
  function u(p) {
    return p === 41 && s++, r.consume(p), l;
  }
}
function tpr(r, e, a) {
  return s;
  function s(m) {
    return m === 33 || m === 34 || m === 39 || m === 41 || m === 42 || m === 44 || m === 46 || m === 58 || m === 59 || m === 63 || m === 95 || m === 126 ? (r.consume(m), s) : m === 38 ? (r.consume(m), u) : m === 93 ? (r.consume(m), l) : m === 60 || m === null || ip(m) || bP(m) ? e(m) : a(m);
  }
  function l(m) {
    return m === null || m === 40 || m === 91 || ip(m) || bP(m) ? e(m) : s(m);
  }
  function u(m) {
    return zy(m) ? p(m) : a(m);
  }
  function p(m) {
    return m === 59 ? (r.consume(m), s) : zy(m) ? (r.consume(m), p) : a(m);
  }
}
function npr(r, e, a) {
  return s;
  function s(u) {
    return r.consume(u), l;
  }
  function l(u) {
    return E0(u) ? a(u) : e(u);
  }
}
function zMt(r) {
  return r === null || r === 40 || r === 42 || r === 95 || r === 91 || r === 93 || r === 126 || ip(r);
}
function BMt(r) {
  return !zy(r);
}
function qMt(r) {
  return !(r === 47 || mRe(r));
}
function mRe(r) {
  return r === 43 || r === 45 || r === 46 || r === 95 || E0(r);
}
function fRe(r) {
  let e = r.length,
    a = !1;
  for (; e--;) {
    const s = r[e][1];
    if ((s.type === "labelLink" || s.type === "labelImage") && !s._balanced) {
      a = !0;
      break;
    }
    if (s._gfmAutolinkLiteralWalkedInto) {
      a = !1;
      break;
    }
  }
  return r.length > 0 && !a && (r[r.length - 1][1]._gfmAutolinkLiteralWalkedInto = !0), a;
}
var rpr,
  UMt,
  GMt,
  WMt,
  ipr,
  HMt,
  VMt,
  GS,
  AC,
  wP,
  z6i = Te({
    "syntax.js"() {
      for (Zl(), rpr = {
        tokenize: Jdr,
        partial: !0
      }, UMt = {
        tokenize: Qdr,
        partial: !0
      }, GMt = {
        tokenize: epr,
        partial: !0
      }, WMt = {
        tokenize: tpr,
        partial: !0
      }, ipr = {
        tokenize: npr,
        partial: !0
      }, HMt = {
        name: "wwwAutolink",
        tokenize: Xdr,
        previous: zMt
      }, VMt = {
        name: "protocolAutolink",
        tokenize: Ydr,
        previous: BMt
      }, GS = {
        name: "emailAutolink",
        tokenize: Kdr,
        previous: qMt
      }, AC = {}, i(Zdr, "gfmAutolinkLiteral"), wP = 48; wP < 123;) AC[wP] = GS, wP++, wP === 58 ? wP = 65 : wP === 91 && (wP = 97);
      AC[43] = GS, AC[45] = GS, AC[46] = GS, AC[95] = GS, AC[72] = [GS, VMt], AC[104] = [GS, VMt], AC[87] = [GS, HMt], AC[119] = [GS, HMt], i(Kdr, "tokenizeEmailAutolink"), i(Xdr, "tokenizeWwwAutolink"), i(Ydr, "tokenizeProtocolAutolink"), i(Jdr, "tokenizeWwwPrefix"), i(Qdr, "tokenizeDomain"), i(epr, "tokenizePath"), i(tpr, "tokenizeTrail"), i(npr, "tokenizeEmailDomainDotTrail"), i(zMt, "previousWww"), i(BMt, "previousProtocol"), i(qMt, "previousEmail"), i(mRe, "gfmAtext"), i(fRe, "previousUnbalanced");
    }
  });
function qB(r) {
  const e = [];
  let a = -1,
    s = 0,
    l = 0;
  for (; ++a < r.length;) {
    const u = r.charCodeAt(a);
    let p = "";
    if (u === 37 && E0(r.charCodeAt(a + 1)) && E0(r.charCodeAt(a + 2))) l = 2;else if (u < 128) /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(u)) || (p = String.fromCharCode(u));else if (u > 55295 && u < 57344) {
      const m = r.charCodeAt(a + 1);
      u < 56320 && m > 56319 && m < 57344 ? (p = String.fromCharCode(u, m), l = 1) : p = "\uFFFD";
    } else p = String.fromCharCode(u);
    p && (e.push(r.slice(s, a), encodeURIComponent(p)), s = a + l + 1, p = ""), l && (a += l, l = 0);
  }
  return e.join("") + r.slice(s);
}
var CJ = Te({
    "index.js"() {
      Zl(), i(qB, "normalizeUri");
    }
  }),
  B6i = Te({
    "index.js"() {
      z6i();
    }
  });
function Jfe(r, e, a) {
  const s = [];
  let l = -1;
  for (; ++l < r.length;) {
    const u = r[l].resolveAll;
    u && !s.includes(u) && (e = u(e, a), s.push(u));
  }
  return e;
}
var hRe = Te({
  "index.js"() {
    i(Jfe, "resolveAll");
  }
});
function apr(r, e) {
  let a = -1,
    s,
    l,
    u,
    p,
    m,
    b,
    g,
    _;
  for (; ++a < r.length;) if (r[a][0] === "enter" && r[a][1].type === "attentionSequence" && r[a][1]._close) {
    for (s = a; s--;) if (r[s][0] === "exit" && r[s][1].type === "attentionSequence" && r[s][1]._open && e.sliceSerialize(r[s][1]).charCodeAt(0) === e.sliceSerialize(r[a][1]).charCodeAt(0)) {
      if ((r[s][1]._close || r[a][1]._open) && (r[a][1].end.offset - r[a][1].start.offset) % 3 && !((r[s][1].end.offset - r[s][1].start.offset + r[a][1].end.offset - r[a][1].start.offset) % 3)) continue;
      b = r[s][1].end.offset - r[s][1].start.offset > 1 && r[a][1].end.offset - r[a][1].start.offset > 1 ? 2 : 1;
      const k = {
          ...r[s][1].end
        },
        x = {
          ...r[a][1].start
        };
      ZMt(k, -b), ZMt(x, b), p = {
        type: b > 1 ? "strongSequence" : "emphasisSequence",
        start: k,
        end: {
          ...r[s][1].end
        }
      }, m = {
        type: b > 1 ? "strongSequence" : "emphasisSequence",
        start: {
          ...r[a][1].start
        },
        end: x
      }, u = {
        type: b > 1 ? "strongText" : "emphasisText",
        start: {
          ...r[s][1].end
        },
        end: {
          ...r[a][1].start
        }
      }, l = {
        type: b > 1 ? "strong" : "emphasis",
        start: {
          ...p.start
        },
        end: {
          ...m.end
        }
      }, r[s][1].end = {
        ...p.start
      }, r[a][1].start = {
        ...m.end
      }, g = [], r[s][1].end.offset - r[s][1].start.offset && (g = p3(g, [["enter", r[s][1], e], ["exit", r[s][1], e]])), g = p3(g, [["enter", l, e], ["enter", p, e], ["exit", p, e], ["enter", u, e]]), g = p3(g, Jfe(e.parser.constructs.insideSpan.null, r.slice(s + 1, a), e)), g = p3(g, [["exit", u, e], ["enter", m, e], ["exit", m, e], ["exit", l, e]]), r[a][1].end.offset - r[a][1].start.offset ? (_ = 2, g = p3(g, [["enter", r[a][1], e], ["exit", r[a][1], e]])) : _ = 0, rv(r, s - 1, a - s + 3, g), a = s + g.length - _ - 2;
      break;
    }
  }
  for (a = -1; ++a < r.length;) r[a][1].type === "attentionSequence" && (r[a][1].type = "data");
  return r;
}
function opr(r, e) {
  const a = this.parser.constructs.attentionMarkers.null,
    s = this.previous,
    l = BB(s);
  let u;
  return p;
  function p(b) {
    return u = b, r.enter("attentionSequence"), m(b);
  }
  function m(b) {
    if (b === u) return r.consume(b), m;
    const g = r.exit("attentionSequence"),
      _ = BB(b),
      k = !_ || _ === 2 && l || a.includes(b),
      x = !l || l === 2 && _ || a.includes(s);
    return g._open = !!(u === 42 ? k : k && (l || !x)), g._close = !!(u === 42 ? x : x && (_ || !k)), e(b);
  }
}
function ZMt(r, e) {
  r.column += e, r.offset += e, r._bufferIndex += e;
}
var gRe,
  q6i = Te({
    "attention.js"() {
      yP(), bMt(), hRe(), gRe = {
        name: "attention",
        resolveAll: apr,
        tokenize: opr
      }, i(apr, "resolveAllAttention"), i(opr, "tokenizeAttention"), i(ZMt, "movePoint");
    }
  });
function spr(r, e, a) {
  let s = 0;
  return l;
  function l(C) {
    return r.enter("autolink"), r.enter("autolinkMarker"), r.consume(C), r.exit("autolinkMarker"), r.enter("autolinkProtocol"), u;
  }
  function u(C) {
    return zy(C) ? (r.consume(C), p) : C === 64 ? a(C) : g(C);
  }
  function p(C) {
    return C === 43 || C === 45 || C === 46 || E0(C) ? (s = 1, m(C)) : g(C);
  }
  function m(C) {
    return C === 58 ? (r.consume(C), s = 0, b) : (C === 43 || C === 45 || C === 46 || E0(C)) && s++ < 32 ? (r.consume(C), m) : (s = 0, g(C));
  }
  function b(C) {
    return C === 62 ? (r.exit("autolinkProtocol"), r.enter("autolinkMarker"), r.consume(C), r.exit("autolinkMarker"), r.exit("autolink"), e) : C === null || C === 32 || C === 60 || Zfe(C) ? a(C) : (r.consume(C), b);
  }
  function g(C) {
    return C === 64 ? (r.consume(C), _) : iur(C) ? (r.consume(C), g) : a(C);
  }
  function _(C) {
    return E0(C) ? k(C) : a(C);
  }
  function k(C) {
    return C === 46 ? (r.consume(C), s = 0, _) : C === 62 ? (r.exit("autolinkProtocol").type = "autolinkEmail", r.enter("autolinkMarker"), r.consume(C), r.exit("autolinkMarker"), r.exit("autolink"), e) : x(C);
  }
  function x(C) {
    if ((C === 45 || E0(C)) && s++ < 63) {
      const E = C === 45 ? x : k;
      return r.consume(C), E;
    }
    return a(C);
  }
}
var cpr,
  U6i = Te({
    "autolink.js"() {
      Zl(), cpr = {
        name: "autolink",
        tokenize: spr
      }, i(spr, "tokenizeAutolink");
    }
  });
function _c(r, e, a, s) {
  const l = s ? s - 1 : Number.POSITIVE_INFINITY;
  let u = 0;
  return p;
  function p(b) {
    return wl(b) ? (r.enter(a), m(b)) : e(b);
  }
  function m(b) {
    return wl(b) && u++ < l ? (r.consume(b), m) : (r.exit(a), e(b));
  }
}
var Jh = Te({
  "index.js"() {
    Zl(), i(_c, "factorySpace");
  }
});
function lpr(r, e, a) {
  return s;
  function s(u) {
    return wl(u) ? _c(r, l, "linePrefix")(u) : l(u);
  }
  function l(u) {
    return u === null || Ga(u) ? e(u) : a(u);
  }
}
var SJ,
  KMt = Te({
    "blank-line.js"() {
      Jh(), Zl(), SJ = {
        partial: !0,
        tokenize: lpr
      }, i(lpr, "tokenizeBlankLine");
    }
  });
function upr(r, e, a) {
  const s = this;
  return l;
  function l(p) {
    if (p === 62) {
      const m = s.containerState;
      return m.open || (r.enter("blockQuote", {
        _container: !0
      }), m.open = !0), r.enter("blockQuotePrefix"), r.enter("blockQuoteMarker"), r.consume(p), r.exit("blockQuoteMarker"), u;
    }
    return a(p);
  }
  function u(p) {
    return wl(p) ? (r.enter("blockQuotePrefixWhitespace"), r.consume(p), r.exit("blockQuotePrefixWhitespace"), r.exit("blockQuotePrefix"), e) : (r.exit("blockQuotePrefix"), e(p));
  }
}
function dpr(r, e, a) {
  const s = this;
  return l;
  function l(p) {
    return wl(p) ? _c(r, u, "linePrefix", s.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(p) : u(p);
  }
  function u(p) {
    return r.attempt(XMt, e, a)(p);
  }
}
function ppr(r) {
  r.exit("blockQuote");
}
var XMt,
  G6i = Te({
    "block-quote.js"() {
      Jh(), Zl(), XMt = {
        continuation: {
          tokenize: dpr
        },
        exit: ppr,
        name: "blockQuote",
        tokenize: upr
      }, i(upr, "tokenizeBlockQuoteStart"), i(dpr, "tokenizeBlockQuoteContinuation"), i(ppr, "exit");
    }
  });
function mpr(r, e, a) {
  return s;
  function s(u) {
    return r.enter("characterEscape"), r.enter("escapeMarker"), r.consume(u), r.exit("escapeMarker"), l;
  }
  function l(u) {
    return our(u) ? (r.enter("characterEscapeValue"), r.consume(u), r.exit("characterEscapeValue"), r.exit("characterEscape"), e) : a(u);
  }
}
var YMt,
  W6i = Te({
    "character-escape.js"() {
      Zl(), YMt = {
        name: "characterEscape",
        tokenize: mpr
      }, i(mpr, "tokenizeCharacterEscape");
    }
  });
function fpr(r, e, a) {
  const s = this;
  let l = 0,
    u,
    p;
  return m;
  function m(k) {
    return r.enter("characterReference"), r.enter("characterReferenceMarker"), r.consume(k), r.exit("characterReferenceMarker"), b;
  }
  function b(k) {
    return k === 35 ? (r.enter("characterReferenceMarkerNumeric"), r.consume(k), r.exit("characterReferenceMarkerNumeric"), g) : (r.enter("characterReferenceValue"), u = 31, p = E0, _(k));
  }
  function g(k) {
    return k === 88 || k === 120 ? (r.enter("characterReferenceMarkerHexadecimal"), r.consume(k), r.exit("characterReferenceMarkerHexadecimal"), r.enter("characterReferenceValue"), u = 6, p = aur, _) : (r.enter("characterReferenceValue"), u = 7, p = iRe, _(k));
  }
  function _(k) {
    if (k === 59 && l) {
      const x = r.exit("characterReferenceValue");
      return p === E0 && !dRe(s.sliceSerialize(x)) ? a(k) : (r.enter("characterReferenceMarker"), r.consume(k), r.exit("characterReferenceMarker"), r.exit("characterReference"), e);
    }
    return p(k) && l++ < u ? (r.consume(k), _) : a(k);
  }
}
var JMt,
  H6i = Te({
    "character-reference.js"() {
      PMt(), Zl(), JMt = {
        name: "characterReference",
        tokenize: fpr
      }, i(fpr, "tokenizeCharacterReference");
    }
  });