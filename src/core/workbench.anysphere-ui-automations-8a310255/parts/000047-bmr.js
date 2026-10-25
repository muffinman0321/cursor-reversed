function bmr(r, e, a) {
  const s = this,
    l = s.events[s.events.length - 1];
  let u = l && l[1].type === "linePrefix" ? l[2].sliceSerialize(l[1], !0).length : 0,
    p = 0;
  return m;
  function m(C) {
    const E = s.containerState.type || (C === 42 || C === 43 || C === 45 ? "listUnordered" : "listOrdered");
    if (E === "listUnordered" ? !s.containerState.marker || C === s.containerState.marker : iRe(C)) {
      if (s.containerState.type || (s.containerState.type = E, r.enter(E, {
        _container: !0
      })), E === "listUnordered") return r.enter("listItemPrefix"), C === 42 || C === 45 ? r.check(Qfe, a, g)(C) : g(C);
      if (!s.interrupt || C === 49) return r.enter("listItemPrefix"), r.enter("listItemValue"), b(C);
    }
    return a(C);
  }
  function b(C) {
    return iRe(C) && ++p < 10 ? (r.consume(C), b) : (!s.interrupt || p < 2) && (s.containerState.marker ? C === s.containerState.marker : C === 41 || C === 46) ? (r.exit("listItemValue"), g(C)) : a(C);
  }
  function g(C) {
    return r.enter("listItemMarker"), r.consume(C), r.exit("listItemMarker"), s.containerState.marker = s.containerState.marker || C, r.check(SJ, s.interrupt ? a : _, r.attempt(kmr, x, k));
  }
  function _(C) {
    return s.containerState.initialBlankLine = !0, u++, x(C);
  }
  function k(C) {
    return wl(C) ? (r.enter("listItemPrefixWhitespace"), r.consume(C), r.exit("listItemPrefixWhitespace"), x) : a(C);
  }
  function x(C) {
    return s.containerState.size = u + s.sliceSerialize(r.exit("listItemPrefix"), !0).length, e(C);
  }
}
function ymr(r, e, a) {
  const s = this;
  return s.containerState._closeFlow = void 0, r.check(SJ, l, u);
  function l(m) {
    return s.containerState.furtherBlankLines = s.containerState.furtherBlankLines || s.containerState.initialBlankLine, _c(r, e, "listItemIndent", s.containerState.size + 1)(m);
  }
  i(l, "onBlank");
  function u(m) {
    return s.containerState.furtherBlankLines || !wl(m) ? (s.containerState.furtherBlankLines = void 0, s.containerState.initialBlankLine = void 0, p(m)) : (s.containerState.furtherBlankLines = void 0, s.containerState.initialBlankLine = void 0, r.attempt(xmr, e, p)(m));
  }
  i(u, "notBlank");
  function p(m) {
    return s.containerState._closeFlow = !0, s.interrupt = void 0, _c(r, r.attempt(yw, e, a), "linePrefix", s.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(m);
  }
  i(p, "notInCurrentItem");
}
function wmr(r, e, a) {
  const s = this;
  return _c(r, l, "listItemIndent", s.containerState.size + 1);
  function l(u) {
    const p = s.events[s.events.length - 1];
    return p && p[1].type === "listItemIndent" && p[2].sliceSerialize(p[1], !0).length === s.containerState.size ? e(u) : a(u);
  }
}
function _mr(r) {
  r.exit(this.containerState.type);
}
function vmr(r, e, a) {
  const s = this;
  return _c(r, l, "listItemPrefixWhitespace", s.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5);
  function l(u) {
    const p = s.events[s.events.length - 1];
    return !wl(u) && p && p[1].type === "listItemPrefixWhitespace" ? e(u) : a(u);
  }
}
var yw,
  kmr,
  xmr,
  o5i = Te({
    "list.js"() {
      Jh(), Zl(), KMt(), gmr(), yw = {
        continuation: {
          tokenize: ymr
        },
        exit: _mr,
        name: "list",
        tokenize: bmr
      }, kmr = {
        partial: !0,
        tokenize: vmr
      }, xmr = {
        partial: !0,
        tokenize: wmr
      }, i(bmr, "tokenizeListStart"), i(ymr, "tokenizeListContinuation"), i(wmr, "tokenizeIndent"), i(_mr, "tokenizeListEnd"), i(vmr, "tokenizeListItemPrefixWhitespace");
    }
  });
function Cmr(r, e) {
  let a = r.length,
    s,
    l,
    u;
  for (; a--;) if (r[a][0] === "enter") {
    if (r[a][1].type === "content") {
      s = a;
      break;
    }
    r[a][1].type === "paragraph" && (l = a);
  } else r[a][1].type === "content" && r.splice(a, 1), !u && r[a][1].type === "definition" && (u = a);
  const p = {
    type: "setextHeading",
    start: {
      ...r[s][1].start
    },
    end: {
      ...r[r.length - 1][1].end
    }
  };
  return r[l][1].type = "setextHeadingText", u ? (r.splice(l, 0, ["enter", p, e]), r.splice(u + 1, 0, ["exit", r[s][1], e]), r[s][1].end = {
    ...r[u][1].end
  }) : r[s][1] = p, r.push(["exit", p, e]), r;
}
function Smr(r, e, a) {
  const s = this;
  let l;
  return u;
  function u(g) {
    let _ = s.events.length,
      k;
    for (; _--;) if (s.events[_][1].type !== "lineEnding" && s.events[_][1].type !== "linePrefix" && s.events[_][1].type !== "content") {
      k = s.events[_][1].type === "paragraph";
      break;
    }
    return !s.parser.lazy[s.now().line] && (s.interrupt || k) ? (r.enter("setextHeadingLine"), l = g, p(g)) : a(g);
  }
  function p(g) {
    return r.enter("setextHeadingLineSequence"), m(g);
  }
  function m(g) {
    return g === l ? (r.consume(g), m) : (r.exit("setextHeadingLineSequence"), wl(g) ? _c(r, b, "lineSuffix")(g) : b(g));
  }
  function b(g) {
    return g === null || Ga(g) ? (r.exit("setextHeadingLine"), e(g)) : a(g);
  }
}
var cPt,
  s5i = Te({
    "setext-underline.js"() {
      Jh(), Zl(), cPt = {
        name: "setextUnderline",
        resolveTo: Cmr,
        tokenize: Smr
      }, i(Cmr, "resolveToSetextUnderline"), i(Smr, "tokenizeSetextUnderline");
    }
  }),
  lPt = Te({
    "index.js"() {
      q6i(), U6i(), KMt(), G6i(), W6i(), H6i(), V6i(), Z6i(), K6i(), Y6i(), J6i(), Q6i(), e5i(), t5i(), n5i(), sPt(), r5i(), i5i(), a5i(), o5i(), s5i(), gmr();
    }
  });
function Emr() {
  return {
    document: {
      91: {
        name: "gfmFootnoteDefinition",
        tokenize: Imr,
        continuation: {
          tokenize: Nmr
        },
        exit: Rmr
      }
    },
    text: {
      91: {
        name: "gfmFootnoteCall",
        tokenize: $mr
      },
      93: {
        name: "gfmPotentialFootnoteCall",
        add: "after",
        tokenize: Amr,
        resolveTo: Tmr
      }
    }
  };
}
function Amr(r, e, a) {
  const s = this;
  let l = s.events.length;
  const u = s.parser.gfmFootnotes || (s.parser.gfmFootnotes = []);
  let p;
  for (; l--;) {
    const b = s.events[l][1];
    if (b.type === "labelImage") {
      p = b;
      break;
    }
    if (b.type === "gfmFootnoteCall" || b.type === "labelLink" || b.type === "label" || b.type === "image" || b.type === "link") break;
  }
  return m;
  function m(b) {
    if (!p || !p._balanced) return a(b);
    const g = H4(s.sliceSerialize({
      start: p.end,
      end: s.now()
    }));
    return g.codePointAt(0) !== 94 || !u.includes(g.slice(1)) ? a(b) : (r.enter("gfmFootnoteCallLabelMarker"), r.consume(b), r.exit("gfmFootnoteCallLabelMarker"), e(b));
  }
}
function Tmr(r, e) {
  let a = r.length,
    s;
  for (; a--;) if (r[a][1].type === "labelImage" && r[a][0] === "enter") {
    s = r[a][1];
    break;
  }
  r[a + 1][1].type = "data", r[a + 3][1].type = "gfmFootnoteCallLabelMarker";
  const l = {
      type: "gfmFootnoteCall",
      start: Object.assign({}, r[a + 3][1].start),
      end: Object.assign({}, r[r.length - 1][1].end)
    },
    u = {
      type: "gfmFootnoteCallMarker",
      start: Object.assign({}, r[a + 3][1].end),
      end: Object.assign({}, r[a + 3][1].end)
    };
  u.end.column++, u.end.offset++, u.end._bufferIndex++;
  const p = {
      type: "gfmFootnoteCallString",
      start: Object.assign({}, u.end),
      end: Object.assign({}, r[r.length - 1][1].start)
    },
    m = {
      type: "chunkString",
      contentType: "string",
      start: Object.assign({}, p.start),
      end: Object.assign({}, p.end)
    },
    b = [r[a + 1], r[a + 2], ["enter", l, e], r[a + 3], r[a + 4], ["enter", u, e], ["exit", u, e], ["enter", p, e], ["enter", m, e], ["exit", m, e], ["exit", p, e], r[r.length - 2], r[r.length - 1], ["exit", l, e]];
  return r.splice(a, r.length - a + 1, ...b), r;
}
function $mr(r, e, a) {
  const s = this,
    l = s.parser.gfmFootnotes || (s.parser.gfmFootnotes = []);
  let u = 0,
    p;
  return m;
  function m(k) {
    return r.enter("gfmFootnoteCall"), r.enter("gfmFootnoteCallLabelMarker"), r.consume(k), r.exit("gfmFootnoteCallLabelMarker"), b;
  }
  function b(k) {
    return k !== 94 ? a(k) : (r.enter("gfmFootnoteCallMarker"), r.consume(k), r.exit("gfmFootnoteCallMarker"), r.enter("gfmFootnoteCallString"), r.enter("chunkString").contentType = "string", g);
  }
  function g(k) {
    if (u > 999 || k === 93 && !p || k === null || k === 91 || ip(k)) return a(k);
    if (k === 93) {
      r.exit("chunkString");
      const x = r.exit("gfmFootnoteCallString");
      return l.includes(H4(s.sliceSerialize(x))) ? (r.enter("gfmFootnoteCallLabelMarker"), r.consume(k), r.exit("gfmFootnoteCallLabelMarker"), r.exit("gfmFootnoteCall"), e) : a(k);
    }
    return ip(k) || (p = !0), u++, r.consume(k), k === 92 ? _ : g;
  }
  function _(k) {
    return k === 91 || k === 92 || k === 93 ? (r.consume(k), u++, g) : g(k);
  }
}
function Imr(r, e, a) {
  const s = this,
    l = s.parser.gfmFootnotes || (s.parser.gfmFootnotes = []);
  let u,
    p = 0,
    m;
  return b;
  function b(E) {
    return r.enter("gfmFootnoteDefinition")._container = !0, r.enter("gfmFootnoteDefinitionLabel"), r.enter("gfmFootnoteDefinitionLabelMarker"), r.consume(E), r.exit("gfmFootnoteDefinitionLabelMarker"), g;
  }
  function g(E) {
    return E === 94 ? (r.enter("gfmFootnoteDefinitionMarker"), r.consume(E), r.exit("gfmFootnoteDefinitionMarker"), r.enter("gfmFootnoteDefinitionLabelString"), r.enter("chunkString").contentType = "string", _) : a(E);
  }
  function _(E) {
    if (p > 999 || E === 93 && !m || E === null || E === 91 || ip(E)) return a(E);
    if (E === 93) {
      r.exit("chunkString");
      const A = r.exit("gfmFootnoteDefinitionLabelString");
      return u = H4(s.sliceSerialize(A)), r.enter("gfmFootnoteDefinitionLabelMarker"), r.consume(E), r.exit("gfmFootnoteDefinitionLabelMarker"), r.exit("gfmFootnoteDefinitionLabel"), x;
    }
    return ip(E) || (m = !0), p++, r.consume(E), E === 92 ? k : _;
  }
  function k(E) {
    return E === 91 || E === 92 || E === 93 ? (r.consume(E), p++, _) : _(E);
  }
  function x(E) {
    return E === 58 ? (r.enter("definitionMarker"), r.consume(E), r.exit("definitionMarker"), l.includes(u) || l.push(u), _c(r, C, "gfmFootnoteDefinitionWhitespace")) : a(E);
  }
  function C(E) {
    return e(E);
  }
}
function Nmr(r, e, a) {
  return r.check(SJ, e, r.attempt(Pmr, e, a));
}
function Rmr(r) {
  r.exit("gfmFootnoteDefinition");
}
function Mmr(r, e, a) {
  const s = this;
  return _c(r, l, "gfmFootnoteDefinitionIndent", 5);
  function l(u) {
    const p = s.events[s.events.length - 1];
    return p && p[1].type === "gfmFootnoteDefinitionIndent" && p[2].sliceSerialize(p[1], !0).length === 4 ? e(u) : a(u);
  }
}
var Pmr,
  c5i = Te({
    "syntax.js"() {
      lPt(), Jh(), Zl(), Xfe(), Pmr = {
        tokenize: Mmr,
        partial: !0
      }, i(Emr, "gfmFootnote"), i(Amr, "tokenizePotentialGfmFootnoteCall"), i(Tmr, "resolveToPotentialGfmFootnoteCall"), i($mr, "tokenizeGfmFootnoteCall"), i(Imr, "tokenizeDefinitionStart"), i(Nmr, "tokenizeDefinitionContinuation"), i(Rmr, "gfmFootnoteDefinitionEnd"), i(Mmr, "tokenizeIndent");
    }
  }),
  l5i = Te({
    "index.js"() {
      c5i();
    }
  });
function jmr(r) {
  let a = (r || {}).singleTilde;
  const s = {
    name: "strikethrough",
    tokenize: u,
    resolveAll: l
  };
  return a == null && (a = !0), {
    text: {
      126: s
    },
    insideSpan: {
      null: [s]
    },
    attentionMarkers: {
      null: [126]
    }
  };
  function l(p, m) {
    let b = -1;
    for (; ++b < p.length;) if (p[b][0] === "enter" && p[b][1].type === "strikethroughSequenceTemporary" && p[b][1]._close) {
      let g = b;
      for (; g--;) if (p[g][0] === "exit" && p[g][1].type === "strikethroughSequenceTemporary" && p[g][1]._open && p[b][1].end.offset - p[b][1].start.offset === p[g][1].end.offset - p[g][1].start.offset) {
        p[b][1].type = "strikethroughSequence", p[g][1].type = "strikethroughSequence";
        const _ = {
            type: "strikethrough",
            start: Object.assign({}, p[g][1].start),
            end: Object.assign({}, p[b][1].end)
          },
          k = {
            type: "strikethroughText",
            start: Object.assign({}, p[g][1].end),
            end: Object.assign({}, p[b][1].start)
          },
          x = [["enter", _, m], ["enter", p[g][1], m], ["exit", p[g][1], m], ["enter", k, m]],
          C = m.parser.constructs.insideSpan.null;
        C && rv(x, x.length, 0, Jfe(C, p.slice(g + 1, b), m)), rv(x, x.length, 0, [["exit", k, m], ["enter", p[b][1], m], ["exit", p[b][1], m], ["exit", _, m]]), rv(p, g - 1, b - g + 3, x), b = g + x.length - 2;
        break;
      }
    }
    for (b = -1; ++b < p.length;) p[b][1].type === "strikethroughSequenceTemporary" && (p[b][1].type = "data");
    return p;
  }
  i(l, "resolveAllStrikethrough");
  function u(p, m, b) {
    const g = this.previous,
      _ = this.events;
    let k = 0;
    return x;
    function x(E) {
      return g === 126 && _[_.length - 1][1].type !== "characterEscape" ? b(E) : (p.enter("strikethroughSequenceTemporary"), C(E));
    }
    function C(E) {
      const A = BB(g);
      if (E === 126) return k > 1 ? b(E) : (p.consume(E), k++, C);
      if (k < 2 && !a) return b(E);
      const $ = p.exit("strikethroughSequenceTemporary"),
        I = BB(E);
      return $._open = !I || I === 2 && !!A, $._close = !A || A === 2 && !!I, m(E);
    }
  }
  i(u, "tokenizeStrikethrough");
}
var u5i = Te({
    "syntax.js"() {
      yP(), bMt(), hRe(), i(jmr, "gfmStrikethrough");
    }
  }),
  d5i = Te({
    "index.js"() {
      u5i();
    }
  });
function Lmr(r, e, a, s) {
  let l = 0;
  if (!(a === 0 && s.length === 0)) {
    for (; l < r.map.length;) {
      if (r.map[l][0] === e) {
        r.map[l][1] += a, r.map[l][2].push(...s);
        return;
      }
      l += 1;
    }
    r.map.push([e, a, s]);
  }
}
var uPt,
  Dmr,
  p5i = Te({
    "edit-map.js"() {
      uPt = class {
        constructor() {
          this.map = [];
        }
        add(e, a, s) {
          Lmr(this, e, a, s);
        }
        consume(e) {
          if (this.map.sort(function (u, p) {
            return u[0] - p[0];
          }), this.map.length === 0) return;
          let a = this.map.length;
          const s = [];
          for (; a > 0;) a -= 1, s.push(e.slice(this.map[a][0] + this.map[a][1]), this.map[a][2]), e.length = this.map[a][0];
          s.push(e.slice()), e.length = 0;
          let l = s.pop();
          for (; l;) {
            for (const u of l) e.push(u);
            l = s.pop();
          }
          this.map.length = 0;
        }
      }, i(uPt, "EditMap"), Dmr = uPt, i(Lmr, "addImplementation");
    }
  });
function Fmr(r, e) {
  let a = !1;
  const s = [];
  for (; e < r.length;) {
    const l = r[e];
    if (a) {
      if (l[0] === "enter") l[1].type === "tableContent" && s.push(r[e + 1][1].type === "tableDelimiterMarker" ? "left" : "none");else if (l[1].type === "tableContent") {
        if (r[e - 1][1].type === "tableDelimiterMarker") {
          const u = s.length - 1;
          s[u] = s[u] === "left" ? "center" : "right";
        }
      } else if (l[1].type === "tableDelimiterRow") break;
    } else l[0] === "enter" && l[1].type === "tableDelimiterRow" && (a = !0);
    e += 1;
  }
  return s;
}
var m5i = Te({
  "infer.js"() {
    i(Fmr, "gfmTableAlign");
  }
});
function Omr() {
  return {
    flow: {
      null: {
        name: "table",
        tokenize: zmr,
        resolveAll: Bmr
      }
    }
  };
}
function zmr(r, e, a) {
  const s = this;
  let l = 0,
    u = 0,
    p;
  return m;
  function m(q) {
    let H = s.events.length - 1;
    for (; H > -1;) {
      const K = s.events[H][1].type;
      if (K === "lineEnding" || K === "linePrefix") H--;else break;
    }
    const Z = H > -1 ? s.events[H][1].type : null,
      V = Z === "tableHead" || Z === "tableRow" ? L : b;
    return V === L && s.parser.lazy[s.now().line] ? a(q) : V(q);
  }
  function b(q) {
    return r.enter("tableHead"), r.enter("tableRow"), g(q);
  }
  function g(q) {
    return q === 124 || (p = !0, u += 1), _(q);
  }
  function _(q) {
    return q === null ? a(q) : Ga(q) ? u > 1 ? (u = 0, s.interrupt = !0, r.exit("tableRow"), r.enter("lineEnding"), r.consume(q), r.exit("lineEnding"), C) : a(q) : wl(q) ? _c(r, _, "whitespace")(q) : (u += 1, p && (p = !1, l += 1), q === 124 ? (r.enter("tableCellDivider"), r.consume(q), r.exit("tableCellDivider"), p = !0, _) : (r.enter("data"), k(q)));
  }
  function k(q) {
    return q === null || q === 124 || ip(q) ? (r.exit("data"), _(q)) : (r.consume(q), q === 92 ? x : k);
  }
  function x(q) {
    return q === 92 || q === 124 ? (r.consume(q), k) : k(q);
  }
  function C(q) {
    return s.interrupt = !1, s.parser.lazy[s.now().line] ? a(q) : (r.enter("tableDelimiterRow"), p = !1, wl(q) ? _c(r, E, "linePrefix", s.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(q) : E(q));
  }
  function E(q) {
    return q === 45 || q === 58 ? $(q) : q === 124 ? (p = !0, r.enter("tableCellDivider"), r.consume(q), r.exit("tableCellDivider"), A) : j(q);
  }
  function A(q) {
    return wl(q) ? _c(r, $, "whitespace")(q) : $(q);
  }
  function $(q) {
    return q === 58 ? (u += 1, p = !0, r.enter("tableDelimiterMarker"), r.consume(q), r.exit("tableDelimiterMarker"), I) : q === 45 ? (u += 1, I(q)) : q === null || Ga(q) ? P(q) : j(q);
  }
  function I(q) {
    return q === 45 ? (r.enter("tableDelimiterFiller"), R(q)) : j(q);
  }
  function R(q) {
    return q === 45 ? (r.consume(q), R) : q === 58 ? (p = !0, r.exit("tableDelimiterFiller"), r.enter("tableDelimiterMarker"), r.consume(q), r.exit("tableDelimiterMarker"), M) : (r.exit("tableDelimiterFiller"), M(q));
  }
  function M(q) {
    return wl(q) ? _c(r, P, "whitespace")(q) : P(q);
  }
  function P(q) {
    return q === 124 ? E(q) : q === null || Ga(q) ? !p || l !== u ? j(q) : (r.exit("tableDelimiterRow"), r.exit("tableHead"), e(q)) : j(q);
  }
  function j(q) {
    return a(q);
  }
  function L(q) {
    return r.enter("tableRow"), z(q);
  }
  function z(q) {
    return q === 124 ? (r.enter("tableCellDivider"), r.consume(q), r.exit("tableCellDivider"), z) : q === null || Ga(q) ? (r.exit("tableRow"), e(q)) : wl(q) ? _c(r, z, "whitespace")(q) : (r.enter("data"), B(q));
  }
  function B(q) {
    return q === null || q === 124 || ip(q) ? (r.exit("data"), z(q)) : (r.consume(q), q === 92 ? F : B);
  }
  function F(q) {
    return q === 92 || q === 124 ? (r.consume(q), B) : B(q);
  }
}
function Bmr(r, e) {
  let a = -1,
    s = !0,
    l = 0,
    u = [0, 0, 0, 0],
    p = [0, 0, 0, 0],
    m = !1,
    b = 0,
    g,
    _,
    k;
  const x = new Dmr();
  for (; ++a < r.length;) {
    const C = r[a],
      E = C[1];
    C[0] === "enter" ? E.type === "tableHead" ? (m = !1, b !== 0 && (dPt(x, e, b, g, _), _ = void 0, b = 0), g = {
      type: "table",
      start: Object.assign({}, E.start),
      end: Object.assign({}, E.end)
    }, x.add(a, 0, [["enter", g, e]])) : E.type === "tableRow" || E.type === "tableDelimiterRow" ? (s = !0, k = void 0, u = [0, 0, 0, 0], p = [0, a + 1, 0, 0], m && (m = !1, _ = {
      type: "tableBody",
      start: Object.assign({}, E.start),
      end: Object.assign({}, E.end)
    }, x.add(a, 0, [["enter", _, e]])), l = E.type === "tableDelimiterRow" ? 2 : _ ? 3 : 1) : l && (E.type === "data" || E.type === "tableDelimiterMarker" || E.type === "tableDelimiterFiller") ? (s = !1, p[2] === 0 && (u[1] !== 0 && (p[0] = p[1], k = ehe(x, e, u, l, void 0, k), u = [0, 0, 0, 0]), p[2] = a)) : E.type === "tableCellDivider" && (s ? s = !1 : (u[1] !== 0 && (p[0] = p[1], k = ehe(x, e, u, l, void 0, k)), u = p, p = [u[1], a, 0, 0])) : E.type === "tableHead" ? (m = !0, b = a) : E.type === "tableRow" || E.type === "tableDelimiterRow" ? (b = a, u[1] !== 0 ? (p[0] = p[1], k = ehe(x, e, u, l, a, k)) : p[1] !== 0 && (k = ehe(x, e, p, l, a, k)), l = 0) : l && (E.type === "data" || E.type === "tableDelimiterMarker" || E.type === "tableDelimiterFiller") && (p[3] = a);
  }
  for (b !== 0 && dPt(x, e, b, g, _), x.consume(e.events), a = -1; ++a < e.events.length;) {
    const C = e.events[a];
    C[0] === "enter" && C[1].type === "table" && (C[1]._align = Fmr(e.events, a));
  }
  return r;
}
function ehe(r, e, a, s, l, u) {
  const p = s === 1 ? "tableHeader" : s === 2 ? "tableDelimiter" : "tableData",
    m = "tableContent";
  a[0] !== 0 && (u.end = Object.assign({}, UB(e.events, a[0])), r.add(a[0], 0, [["exit", u, e]]));
  const b = UB(e.events, a[1]);
  if (u = {
    type: p,
    start: Object.assign({}, b),
    end: Object.assign({}, b)
  }, r.add(a[1], 0, [["enter", u, e]]), a[2] !== 0) {
    const g = UB(e.events, a[2]),
      _ = UB(e.events, a[3]),
      k = {
        type: m,
        start: Object.assign({}, g),
        end: Object.assign({}, _)
      };
    if (r.add(a[2], 0, [["enter", k, e]]), s !== 2) {
      const x = e.events[a[2]],
        C = e.events[a[3]];
      if (x[1].end = Object.assign({}, C[1].end), x[1].type = "chunkText", x[1].contentType = "text", a[3] > a[2] + 1) {
        const E = a[2] + 1,
          A = a[3] - a[2] - 1;
        r.add(E, A, []);
      }
    }
    r.add(a[3] + 1, 0, [["exit", k, e]]);
  }
  return l !== void 0 && (u.end = Object.assign({}, UB(e.events, l)), r.add(l, 0, [["exit", u, e]]), u = void 0), u;
}
function dPt(r, e, a, s, l) {
  const u = [],
    p = UB(e.events, a);
  l && (l.end = Object.assign({}, p), u.push(["exit", l, e])), s.end = Object.assign({}, p), u.push(["exit", s, e]), r.add(a + 1, 0, u);
}
function UB(r, e) {
  const a = r[e],
    s = a[0] === "enter" ? "start" : "end";
  return a[1][s];
}
var f5i = Te({
    "syntax.js"() {
      Jh(), Zl(), p5i(), m5i(), i(Omr, "gfmTable"), i(zmr, "tokenizeTable"), i(Bmr, "resolveTable"), i(ehe, "flushCell"), i(dPt, "flushTableEnd"), i(UB, "getPoint");
    }
  }),
  h5i = Te({
    "index.js"() {
      f5i();
    }
  });
function qmr() {
  return {
    text: {
      91: Wmr
    }
  };
}
function Umr(r, e, a) {
  const s = this;
  return l;
  function l(b) {
    return s.previous !== null || !s._gfmTasklistFirstContentOfListItem ? a(b) : (r.enter("taskListCheck"), r.enter("taskListCheckMarker"), r.consume(b), r.exit("taskListCheckMarker"), u);
  }
  function u(b) {
    return ip(b) ? (r.enter("taskListCheckValueUnchecked"), r.consume(b), r.exit("taskListCheckValueUnchecked"), p) : b === 88 || b === 120 ? (r.enter("taskListCheckValueChecked"), r.consume(b), r.exit("taskListCheckValueChecked"), p) : a(b);
  }
  function p(b) {
    return b === 93 ? (r.enter("taskListCheckMarker"), r.consume(b), r.exit("taskListCheckMarker"), r.exit("taskListCheck"), m) : a(b);
  }
  function m(b) {
    return Ga(b) ? e(b) : wl(b) ? r.check({
      tokenize: Gmr
    }, e, a)(b) : a(b);
  }
}
function Gmr(r, e, a) {
  return _c(r, s, "whitespace");
  function s(l) {
    return l === null ? a(l) : e(l);
  }
}
var Wmr,
  g5i = Te({
    "syntax.js"() {
      Jh(), Zl(), Wmr = {
        name: "tasklistCheck",
        tokenize: Umr
      }, i(qmr, "gfmTaskListItem"), i(Umr, "tokenizeTasklistCheck"), i(Gmr, "spaceThenNonSpace");
    }
  }),
  b5i = Te({
    "index.js"() {
      g5i();
    }
  });
function Hmr(r) {
  return FMt([Zdr(), Emr(), jmr(r), Omr(), qmr()]);
}
var y5i = Te({
  "index.js"() {
    Vdr(), B6i(), l5i(), d5i(), h5i(), b5i(), i(Hmr, "gfm");
  }
});
function pPt(r) {
  const e = this,
    a = r || Vmr,
    s = e.data(),
    l = s.micromarkExtensions || (s.micromarkExtensions = []),
    u = s.fromMarkdownExtensions || (s.fromMarkdownExtensions = []),
    p = s.toMarkdownExtensions || (s.toMarkdownExtensions = []);
  l.push(Hmr(a)), u.push(Udr()), p.push(Gdr(a));
}