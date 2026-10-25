function XO1(t, e, n) {
  const i = this,
    r = i.parser.gfmFootnotes || (i.parser.gfmFootnotes = []);
  let s = 0,
    o;
  return a;
  function a(d) {
    return t.enter("gfmFootnoteCall"), t.enter("gfmFootnoteCallLabelMarker"), t.consume(d), t.exit("gfmFootnoteCallLabelMarker"), l;
  }
  function l(d) {
    return d !== 94 ? n(d) : (t.enter("gfmFootnoteCallMarker"), t.consume(d), t.exit("gfmFootnoteCallMarker"), t.enter("gfmFootnoteCallString"), t.enter("chunkString").contentType = "string", c);
  }
  function c(d) {
    if (s > 999 || d === 93 && !o || d === null || d === 91 || q6(d)) return n(d);
    if (d === 93) {
      t.exit("chunkString");
      const h = t.exit("gfmFootnoteCallString");
      return r.includes(m5e(i.sliceSerialize(h))) ? (t.enter("gfmFootnoteCallLabelMarker"), t.consume(d), t.exit("gfmFootnoteCallLabelMarker"), t.exit("gfmFootnoteCall"), e) : n(d);
    }
    return q6(d) || (o = !0), s++, t.consume(d), d === 92 ? u : c;
  }
  function u(d) {
    return d === 91 || d === 92 || d === 93 ? (t.consume(d), s++, c) : c(d);
  }
}
function QO1(t, e, n) {
  const i = this,
    r = i.parser.gfmFootnotes || (i.parser.gfmFootnotes = []);
  let s,
    o = 0,
    a;
  return l;
  function l(f) {
    return t.enter("gfmFootnoteDefinition")._container = !0, t.enter("gfmFootnoteDefinitionLabel"), t.enter("gfmFootnoteDefinitionLabelMarker"), t.consume(f), t.exit("gfmFootnoteDefinitionLabelMarker"), c;
  }
  function c(f) {
    return f === 94 ? (t.enter("gfmFootnoteDefinitionMarker"), t.consume(f), t.exit("gfmFootnoteDefinitionMarker"), t.enter("gfmFootnoteDefinitionLabelString"), t.enter("chunkString").contentType = "string", u) : n(f);
  }
  function u(f) {
    if (o > 999 || f === 93 && !a || f === null || f === 91 || q6(f)) return n(f);
    if (f === 93) {
      t.exit("chunkString");
      const g = t.exit("gfmFootnoteDefinitionLabelString");
      return s = m5e(i.sliceSerialize(g)), t.enter("gfmFootnoteDefinitionLabelMarker"), t.consume(f), t.exit("gfmFootnoteDefinitionLabelMarker"), t.exit("gfmFootnoteDefinitionLabel"), h;
    }
    return q6(f) || (a = !0), o++, t.consume(f), f === 92 ? d : u;
  }
  function d(f) {
    return f === 91 || f === 92 || f === 93 ? (t.consume(f), o++, u) : u(f);
  }
  function h(f) {
    return f === 58 ? (t.enter("definitionMarker"), t.consume(f), t.exit("definitionMarker"), r.includes(s) || r.push(s), uT(t, p, "gfmFootnoteDefinitionWhitespace")) : n(f);
  }
  function p(f) {
    return e(f);
  }
}
function ZO1(t, e, n) {
  return t.check(gSn, e, t.attempt(f3h, e, n));
}
function JO1(t) {
  t.exit("gfmFootnoteDefinition");
}
function e61(t, e, n) {
  const i = this;
  return uT(t, r, "gfmFootnoteDefinitionIndent", 5);
  function r(s) {
    const o = i.events[i.events.length - 1];
    return o && o[1].type === "gfmFootnoteDefinitionIndent" && o[2].sliceSerialize(o[1], !0).length === 4 ? e(s) : n(s);
  }
}
var f3h,
  t61 = L({
    "syntax.js"() {
      E(), HW(), mR(), mmi(), L6r(), f3h = {
        tokenize: e61,
        partial: !0
      };
    }
  });
function n61(t) {
  let n = (t || {}).singleTilde;
  const i = {
    name: "strikethrough",
    tokenize: s,
    resolveAll: r
  };
  return n == null && (n = !0), {
    text: {
      126: i
    },
    insideSpan: {
      null: [i]
    },
    attentionMarkers: {
      null: [126]
    }
  };
  function r(o, a) {
    let l = -1;
    for (; ++l < o.length;) if (o[l][0] === "enter" && o[l][1].type === "strikethroughSequenceTemporary" && o[l][1]._close) {
      let c = l;
      for (; c--;) if (o[c][0] === "exit" && o[c][1].type === "strikethroughSequenceTemporary" && o[c][1]._open && o[l][1].end.offset - o[l][1].start.offset === o[c][1].end.offset - o[c][1].start.offset) {
        o[l][1].type = "strikethroughSequence", o[c][1].type = "strikethroughSequence";
        const u = {
            type: "strikethrough",
            start: Object.assign({}, o[c][1].start),
            end: Object.assign({}, o[l][1].end)
          },
          d = {
            type: "strikethroughText",
            start: Object.assign({}, o[c][1].end),
            end: Object.assign({}, o[l][1].start)
          },
          h = [["enter", u, a], ["enter", o[c][1], a], ["exit", o[c][1], a], ["enter", d, a]],
          p = a.parser.constructs.insideSpan.null;
        p && q0e(h, h.length, 0, M6r(p, o.slice(c + 1, l), a)), q0e(h, h.length, 0, [["exit", d, a], ["enter", o[l][1], a], ["exit", o[l][1], a], ["exit", u, a]]), q0e(o, c - 1, l - c + 3, h), l = c + h.length - 2;
        break;
      }
    }
    for (l = -1; ++l < o.length;) o[l][1].type === "strikethroughSequenceTemporary" && (o[l][1].type = "data");
    return o;
  }
  function s(o, a, l) {
    const c = this.previous,
      u = this.events;
    let d = 0;
    return h;
    function h(f) {
      return c === 126 && u[u.length - 1][1].type !== "characterEscape" ? l(f) : (o.enter("strikethroughSequenceTemporary"), p(f));
    }
    function p(f) {
      const g = pSn(c);
      if (f === 126) return d > 1 ? l(f) : (o.consume(f), d++, p);
      if (d < 2 && !n) return l(f);
      const _ = o.exit("strikethroughSequenceTemporary"),
        b = pSn(f);
      return _._open = !b || b === 2 && !!g, _._close = !g || g === 2 && !!b, a(f);
    }
  }
}
var i61 = L({
  "syntax.js"() {
    E(), mkt(), Ipa(), D6r();
  }
});
function r61(t, e, n, i) {
  let r = 0;
  if (!(n === 0 && i.length === 0)) {
    for (; r < t.map.length;) {
      if (t.map[r][0] === e) {
        t.map[r][1] += n, t.map[r][2].push(...i);
        return;
      }
      r += 1;
    }
    t.map.push([e, n, i]);
  }
}
var g3h,
  s61 = L({
    "edit-map.js"() {
      E(), g3h = class {
        constructor() {
          this.map = [];
        }
        add(t, e, n) {
          r61(this, t, e, n);
        }
        consume(t) {
          if (this.map.sort(function (r, s) {
            return r[0] - s[0];
          }), this.map.length === 0) return;
          let e = this.map.length;
          const n = [];
          for (; e > 0;) e -= 1, n.push(t.slice(this.map[e][0] + this.map[e][1]), this.map[e][2]), t.length = this.map[e][0];
          n.push(t.slice()), t.length = 0;
          let i = n.pop();
          for (; i;) {
            for (const r of i) t.push(r);
            i = n.pop();
          }
          this.map.length = 0;
        }
      };
    }
  });
function o61(t, e) {
  let n = !1;
  const i = [];
  for (; e < t.length;) {
    const r = t[e];
    if (n) {
      if (r[0] === "enter") r[1].type === "tableContent" && i.push(t[e + 1][1].type === "tableDelimiterMarker" ? "left" : "none");else if (r[1].type === "tableContent") {
        if (t[e - 1][1].type === "tableDelimiterMarker") {
          const s = i.length - 1;
          i[s] = i[s] === "left" ? "center" : "right";
        }
      } else if (r[1].type === "tableDelimiterRow") break;
    } else r[0] === "enter" && r[1].type === "tableDelimiterRow" && (n = !0);
    e += 1;
  }
  return i;
}
var a61 = L({
  "infer.js"() {
    E();
  }
});
function l61() {
  return {
    flow: {
      null: {
        name: "table",
        tokenize: c61,
        resolveAll: u61
      }
    }
  };
}
function c61(t, e, n) {
  const i = this;
  let r = 0,
    s = 0,
    o;
  return a;
  function a(M) {
    let N = i.events.length - 1;
    for (; N > -1;) {
      const j = i.events[N][1].type;
      if (j === "lineEnding" || j === "linePrefix") N--;else break;
    }
    const O = N > -1 ? i.events[N][1].type : null,
      U = O === "tableHead" || O === "tableRow" ? T : l;
    return U === T && i.parser.lazy[i.now().line] ? n(M) : U(M);
  }
  function l(M) {
    return t.enter("tableHead"), t.enter("tableRow"), c(M);
  }
  function c(M) {
    return M === 124 || (o = !0, s += 1), u(M);
  }
  function u(M) {
    return M === null ? n(M) : N_(M) ? s > 1 ? (s = 0, i.interrupt = !0, t.exit("tableRow"), t.enter("lineEnding"), t.consume(M), t.exit("lineEnding"), p) : n(M) : Bx(M) ? uT(t, u, "whitespace")(M) : (s += 1, o && (o = !1, r += 1), M === 124 ? (t.enter("tableCellDivider"), t.consume(M), t.exit("tableCellDivider"), o = !0, u) : (t.enter("data"), d(M)));
  }
  function d(M) {
    return M === null || M === 124 || q6(M) ? (t.exit("data"), u(M)) : (t.consume(M), M === 92 ? h : d);
  }
  function h(M) {
    return M === 92 || M === 124 ? (t.consume(M), d) : d(M);
  }
  function p(M) {
    return i.interrupt = !1, i.parser.lazy[i.now().line] ? n(M) : (t.enter("tableDelimiterRow"), o = !1, Bx(M) ? uT(t, f, "linePrefix", i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(M) : f(M));
  }
  function f(M) {
    return M === 45 || M === 58 ? _(M) : M === 124 ? (o = !0, t.enter("tableCellDivider"), t.consume(M), t.exit("tableCellDivider"), g) : w(M);
  }
  function g(M) {
    return Bx(M) ? uT(t, _, "whitespace")(M) : _(M);
  }
  function _(M) {
    return M === 58 ? (s += 1, o = !0, t.enter("tableDelimiterMarker"), t.consume(M), t.exit("tableDelimiterMarker"), b) : M === 45 ? (s += 1, b(M)) : M === null || N_(M) ? k(M) : w(M);
  }
  function b(M) {
    return M === 45 ? (t.enter("tableDelimiterFiller"), y(M)) : w(M);
  }
  function y(M) {
    return M === 45 ? (t.consume(M), y) : M === 58 ? (o = !0, t.exit("tableDelimiterFiller"), t.enter("tableDelimiterMarker"), t.consume(M), t.exit("tableDelimiterMarker"), S) : (t.exit("tableDelimiterFiller"), S(M));
  }
  function S(M) {
    return Bx(M) ? uT(t, k, "whitespace")(M) : k(M);
  }
  function k(M) {
    return M === 124 ? f(M) : M === null || N_(M) ? !o || r !== s ? w(M) : (t.exit("tableDelimiterRow"), t.exit("tableHead"), e(M)) : w(M);
  }
  function w(M) {
    return n(M);
  }
  function T(M) {
    return t.enter("tableRow"), I(M);
  }
  function I(M) {
    return M === 124 ? (t.enter("tableCellDivider"), t.consume(M), t.exit("tableCellDivider"), I) : M === null || N_(M) ? (t.exit("tableRow"), e(M)) : Bx(M) ? uT(t, I, "whitespace")(M) : (t.enter("data"), A(M));
  }
  function A(M) {
    return M === null || M === 124 || q6(M) ? (t.exit("data"), I(M)) : (t.consume(M), M === 92 ? P : A);
  }
  function P(M) {
    return M === 92 || M === 124 ? (t.consume(M), A) : A(M);
  }
}
function u61(t, e) {
  let n = -1,
    i = !0,
    r = 0,
    s = [0, 0, 0, 0],
    o = [0, 0, 0, 0],
    a = !1,
    l = 0,
    c,
    u,
    d;
  const h = new g3h();
  for (; ++n < t.length;) {
    const p = t[n],
      f = p[1];
    p[0] === "enter" ? f.type === "tableHead" ? (a = !1, l !== 0 && (v3h(h, e, l, c, u), u = void 0, l = 0), c = {
      type: "table",
      start: Object.assign({}, f.start),
      end: Object.assign({}, f.end)
    }, h.add(n, 0, [["enter", c, e]])) : f.type === "tableRow" || f.type === "tableDelimiterRow" ? (i = !0, d = void 0, s = [0, 0, 0, 0], o = [0, n + 1, 0, 0], a && (a = !1, u = {
      type: "tableBody",
      start: Object.assign({}, f.start),
      end: Object.assign({}, f.end)
    }, h.add(n, 0, [["enter", u, e]])), r = f.type === "tableDelimiterRow" ? 2 : u ? 3 : 1) : r && (f.type === "data" || f.type === "tableDelimiterMarker" || f.type === "tableDelimiterFiller") ? (i = !1, o[2] === 0 && (s[1] !== 0 && (o[0] = o[1], d = j6r(h, e, s, r, void 0, d), s = [0, 0, 0, 0]), o[2] = n)) : f.type === "tableCellDivider" && (i ? i = !1 : (s[1] !== 0 && (o[0] = o[1], d = j6r(h, e, s, r, void 0, d)), s = o, o = [s[1], n, 0, 0])) : f.type === "tableHead" ? (a = !0, l = n) : f.type === "tableRow" || f.type === "tableDelimiterRow" ? (l = n, s[1] !== 0 ? (o[0] = o[1], d = j6r(h, e, s, r, n, d)) : o[1] !== 0 && (d = j6r(h, e, o, r, n, d)), r = 0) : r && (f.type === "data" || f.type === "tableDelimiterMarker" || f.type === "tableDelimiterFiller") && (o[3] = n);
  }
  for (l !== 0 && v3h(h, e, l, c, u), h.consume(e.events), n = -1; ++n < e.events.length;) {
    const p = e.events[n];
    p[0] === "enter" && p[1].type === "table" && (p[1]._align = o61(e.events, n));
  }
  return t;
}
function j6r(t, e, n, i, r, s) {
  const o = i === 1 ? "tableHeader" : i === 2 ? "tableDelimiter" : "tableData",
    a = "tableContent";
  n[0] !== 0 && (s.end = Object.assign({}, vSn(e.events, n[0])), t.add(n[0], 0, [["exit", s, e]]));
  const l = vSn(e.events, n[1]);
  if (s = {
    type: o,
    start: Object.assign({}, l),
    end: Object.assign({}, l)
  }, t.add(n[1], 0, [["enter", s, e]]), n[2] !== 0) {
    const c = vSn(e.events, n[2]),
      u = vSn(e.events, n[3]),
      d = {
        type: a,
        start: Object.assign({}, c),
        end: Object.assign({}, u)
      };
    if (t.add(n[2], 0, [["enter", d, e]]), i !== 2) {
      const h = e.events[n[2]],
        p = e.events[n[3]];
      if (h[1].end = Object.assign({}, p[1].end), h[1].type = "chunkText", h[1].contentType = "text", n[3] > n[2] + 1) {
        const f = n[2] + 1,
          g = n[3] - n[2] - 1;
        t.add(f, g, []);
      }
    }
    t.add(n[3] + 1, 0, [["exit", d, e]]);
  }
  return r !== void 0 && (s.end = Object.assign({}, vSn(e.events, r)), t.add(r, 0, [["exit", s, e]]), s = void 0), s;
}
function v3h(t, e, n, i, r) {
  const s = [],
    o = vSn(e.events, n);
  r && (r.end = Object.assign({}, o), s.push(["exit", r, e])), i.end = Object.assign({}, o), s.push(["exit", i, e]), t.add(n + 1, 0, s);
}
function vSn(t, e) {
  const n = t[e],
    i = n[0] === "enter" ? "start" : "end";
  return n[1][i];
}
var d61 = L({
  "syntax.js"() {
    E(), HW(), mR(), s61(), a61();
  }
});
function h61() {
  return {
    text: {
      91: _3h
    }
  };
}
function p61(t, e, n) {
  const i = this;
  return r;
  function r(l) {
    return i.previous !== null || !i._gfmTasklistFirstContentOfListItem ? n(l) : (t.enter("taskListCheck"), t.enter("taskListCheckMarker"), t.consume(l), t.exit("taskListCheckMarker"), s);
  }
  function s(l) {
    return q6(l) ? (t.enter("taskListCheckValueUnchecked"), t.consume(l), t.exit("taskListCheckValueUnchecked"), o) : l === 88 || l === 120 ? (t.enter("taskListCheckValueChecked"), t.consume(l), t.exit("taskListCheckValueChecked"), o) : n(l);
  }
  function o(l) {
    return l === 93 ? (t.enter("taskListCheckMarker"), t.consume(l), t.exit("taskListCheckMarker"), t.exit("taskListCheck"), a) : n(l);
  }
  function a(l) {
    return N_(l) ? e(l) : Bx(l) ? t.check({
      tokenize: m61
    }, e, n)(l) : n(l);
  }
}
function m61(t, e, n) {
  return uT(t, i, "whitespace");
  function i(r) {
    return r === null ? n(r) : e(r);
  }
}
var _3h,
  f61 = L({
    "syntax.js"() {
      E(), HW(), mR(), _3h = {
        name: "tasklistCheck",
        tokenize: p61
      };
    }
  });
function g61(t) {
  return ADh([CL1(), VO1(), n61(t), l61(), h61()]);
}
var v61 = L({
  "index.js"() {
    E(), RDh(), DL1(), t61(), i61(), d61(), f61();
  }
});
function b3h(t) {
  const e = this,
    n = t || y3h,
    i = e.data(),
    r = i.micromarkExtensions || (i.micromarkExtensions = []),
    s = i.fromMarkdownExtensions || (i.fromMarkdownExtensions = []),
    o = i.toMarkdownExtensions || (i.toMarkdownExtensions = []);
  r.push(g61(n)), s.push(bL1()), o.push(yL1(n));
}