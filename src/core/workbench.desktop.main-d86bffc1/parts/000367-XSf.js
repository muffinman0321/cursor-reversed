function XSf(e, t, n) {
  const i = this,
    r = i.parser.gfmFootnotes || (i.parser.gfmFootnotes = []);
  let s = 0,
    o;
  return a;
  function a(h) {
    return e.enter("gfmFootnoteCall"), e.enter("gfmFootnoteCallLabelMarker"), e.consume(h), e.exit("gfmFootnoteCallLabelMarker"), c;
  }
  function c(h) {
    return h !== 94 ? n(h) : (e.enter("gfmFootnoteCallMarker"), e.consume(h), e.exit("gfmFootnoteCallMarker"), e.enter("gfmFootnoteCallString"), e.enter("chunkString").contentType = "string", l);
  }
  function l(h) {
    if (s > 999 || h === 93 && !o || h === null || h === 91 || rL(h)) return n(h);
    if (h === 93) {
      e.exit("chunkString");
      const p = e.exit("gfmFootnoteCallString");
      return r.includes(z0e(i.sliceSerialize(p))) ? (e.enter("gfmFootnoteCallLabelMarker"), e.consume(h), e.exit("gfmFootnoteCallLabelMarker"), e.exit("gfmFootnoteCall"), t) : n(h);
    }
    return rL(h) || (o = !0), s++, e.consume(h), h === 92 ? u : l;
  }
  function u(h) {
    return h === 91 || h === 92 || h === 93 ? (e.consume(h), s++, l) : l(h);
  }
}
function ZSf(e, t, n) {
  const i = this,
    r = i.parser.gfmFootnotes || (i.parser.gfmFootnotes = []);
  let s,
    o = 0,
    a;
  return c;
  function c(f) {
    return e.enter("gfmFootnoteDefinition")._container = !0, e.enter("gfmFootnoteDefinitionLabel"), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(f), e.exit("gfmFootnoteDefinitionLabelMarker"), l;
  }
  function l(f) {
    return f === 94 ? (e.enter("gfmFootnoteDefinitionMarker"), e.consume(f), e.exit("gfmFootnoteDefinitionMarker"), e.enter("gfmFootnoteDefinitionLabelString"), e.enter("chunkString").contentType = "string", u) : n(f);
  }
  function u(f) {
    if (o > 999 || f === 93 && !a || f === null || f === 91 || rL(f)) return n(f);
    if (f === 93) {
      e.exit("chunkString");
      const v = e.exit("gfmFootnoteDefinitionLabelString");
      return s = z0e(i.sliceSerialize(v)), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(f), e.exit("gfmFootnoteDefinitionLabelMarker"), e.exit("gfmFootnoteDefinitionLabel"), p;
    }
    return rL(f) || (a = !0), o++, e.consume(f), f === 92 ? h : u;
  }
  function h(f) {
    return f === 91 || f === 92 || f === 93 ? (e.consume(f), o++, u) : u(f);
  }
  function p(f) {
    return f === 58 ? (e.enter("definitionMarker"), e.consume(f), e.exit("definitionMarker"), r.includes(s) || r.push(s), fw(e, g, "gfmFootnoteDefinitionWhitespace")) : n(f);
  }
  function g(f) {
    return t(f);
  }
}
function QSf(e, t, n) {
  return e.check(oUt, t, e.attempt(jRl, t, n));
}
function JSf(e) {
  e.exit("gfmFootnoteDefinition");
}
function ekf(e, t, n) {
  const i = this;
  return fw(e, r, "gfmFootnoteDefinitionIndent", 5);
  function r(s) {
    const o = i.events[i.events.length - 1];
    return o && o[1].type === "gfmFootnoteDefinitionIndent" && o[2].sliceSerialize(o[1], !0).length === 4 ? t(s) : n(s);
  }
}
var jRl,
  tkf = W({
    "syntax.js"() {
      I(), G6(), tE(), xTn(), JDi(), jRl = {
        tokenize: ekf,
        partial: !0
      };
    }
  });
function nkf(e) {
  let n = (e || {}).singleTilde;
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
    let c = -1;
    for (; ++c < o.length;) if (o[c][0] === "enter" && o[c][1].type === "strikethroughSequenceTemporary" && o[c][1]._close) {
      let l = c;
      for (; l--;) if (o[l][0] === "exit" && o[l][1].type === "strikethroughSequenceTemporary" && o[l][1]._open && o[c][1].end.offset - o[c][1].start.offset === o[l][1].end.offset - o[l][1].start.offset) {
        o[c][1].type = "strikethroughSequence", o[l][1].type = "strikethroughSequence";
        const u = {
            type: "strikethrough",
            start: Object.assign({}, o[l][1].start),
            end: Object.assign({}, o[c][1].end)
          },
          h = {
            type: "strikethroughText",
            start: Object.assign({}, o[l][1].end),
            end: Object.assign({}, o[c][1].start)
          },
          p = [["enter", u, a], ["enter", o[l][1], a], ["exit", o[l][1], a], ["enter", h, a]],
          g = a.parser.constructs.insideSpan.null;
        g && ade(p, p.length, 0, XDi(g, o.slice(l + 1, c), a)), ade(p, p.length, 0, [["exit", h, a], ["enter", o[c][1], a], ["exit", o[c][1], a], ["exit", u, a]]), ade(o, l - 1, c - l + 3, p), c = l + p.length - 2;
        break;
      }
    }
    for (c = -1; ++c < o.length;) o[c][1].type === "strikethroughSequenceTemporary" && (o[c][1].type = "data");
    return o;
  }
  function s(o, a, c) {
    const l = this.previous,
      u = this.events;
    let h = 0;
    return p;
    function p(f) {
      return l === 126 && u[u.length - 1][1].type !== "characterEscape" ? c(f) : (o.enter("strikethroughSequenceTemporary"), g(f));
    }
    function g(f) {
      const v = iUt(l);
      if (f === 126) return h > 1 ? c(f) : (o.consume(f), h++, g);
      if (h < 2 && !n) return c(f);
      const b = o.exit("strikethroughSequenceTemporary"),
        y = iUt(f);
      return b._open = !y || y === 2 && !!v, b._close = !v || v === 2 && !!y, a(f);
    }
  }
}
var ikf = W({
  "syntax.js"() {
    I(), ZZe(), Y0s(), ZDi();
  }
});
function rkf(e, t, n, i) {
  let r = 0;
  if (!(n === 0 && i.length === 0)) {
    for (; r < e.map.length;) {
      if (e.map[r][0] === t) {
        e.map[r][1] += n, e.map[r][2].push(...i);
        return;
      }
      r += 1;
    }
    e.map.push([t, n, i]);
  }
}
var VRl,
  skf = W({
    "edit-map.js"() {
      I(), VRl = class {
        constructor() {
          this.map = [];
        }
        add(e, t, n) {
          rkf(this, e, t, n);
        }
        consume(e) {
          if (this.map.sort(function (r, s) {
            return r[0] - s[0];
          }), this.map.length === 0) return;
          let t = this.map.length;
          const n = [];
          for (; t > 0;) t -= 1, n.push(e.slice(this.map[t][0] + this.map[t][1]), this.map[t][2]), e.length = this.map[t][0];
          n.push(e.slice()), e.length = 0;
          let i = n.pop();
          for (; i;) {
            for (const r of i) e.push(r);
            i = n.pop();
          }
          this.map.length = 0;
        }
      };
    }
  });
function okf(e, t) {
  let n = !1;
  const i = [];
  for (; t < e.length;) {
    const r = e[t];
    if (n) {
      if (r[0] === "enter") r[1].type === "tableContent" && i.push(e[t + 1][1].type === "tableDelimiterMarker" ? "left" : "none");else if (r[1].type === "tableContent") {
        if (e[t - 1][1].type === "tableDelimiterMarker") {
          const s = i.length - 1;
          i[s] = i[s] === "left" ? "center" : "right";
        }
      } else if (r[1].type === "tableDelimiterRow") break;
    } else r[0] === "enter" && r[1].type === "tableDelimiterRow" && (n = !0);
    t += 1;
  }
  return i;
}
var akf = W({
  "infer.js"() {
    I();
  }
});
function ckf() {
  return {
    flow: {
      null: {
        name: "table",
        tokenize: lkf,
        resolveAll: ukf
      }
    }
  };
}
function lkf(e, t, n) {
  const i = this;
  let r = 0,
    s = 0,
    o;
  return a;
  function a(F) {
    let H = i.events.length - 1;
    for (; H > -1;) {
      const j = i.events[H][1].type;
      if (j === "lineEnding" || j === "linePrefix") H--;else break;
    }
    const B = H > -1 ? i.events[H][1].type : null,
      G = B === "tableHead" || B === "tableRow" ? M : c;
    return G === M && i.parser.lazy[i.now().line] ? n(F) : G(F);
  }
  function c(F) {
    return e.enter("tableHead"), e.enter("tableRow"), l(F);
  }
  function l(F) {
    return F === 124 || (o = !0, s += 1), u(F);
  }
  function u(F) {
    return F === null ? n(F) : af(F) ? s > 1 ? (s = 0, i.interrupt = !0, e.exit("tableRow"), e.enter("lineEnding"), e.consume(F), e.exit("lineEnding"), g) : n(F) : b1(F) ? fw(e, u, "whitespace")(F) : (s += 1, o && (o = !1, r += 1), F === 124 ? (e.enter("tableCellDivider"), e.consume(F), e.exit("tableCellDivider"), o = !0, u) : (e.enter("data"), h(F)));
  }
  function h(F) {
    return F === null || F === 124 || rL(F) ? (e.exit("data"), u(F)) : (e.consume(F), F === 92 ? p : h);
  }
  function p(F) {
    return F === 92 || F === 124 ? (e.consume(F), h) : h(F);
  }
  function g(F) {
    return i.interrupt = !1, i.parser.lazy[i.now().line] ? n(F) : (e.enter("tableDelimiterRow"), o = !1, b1(F) ? fw(e, f, "linePrefix", i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(F) : f(F));
  }
  function f(F) {
    return F === 45 || F === 58 ? b(F) : F === 124 ? (o = !0, e.enter("tableCellDivider"), e.consume(F), e.exit("tableCellDivider"), v) : A(F);
  }
  function v(F) {
    return b1(F) ? fw(e, b, "whitespace")(F) : b(F);
  }
  function b(F) {
    return F === 58 ? (s += 1, o = !0, e.enter("tableDelimiterMarker"), e.consume(F), e.exit("tableDelimiterMarker"), y) : F === 45 ? (s += 1, y(F)) : F === null || af(F) ? x(F) : A(F);
  }
  function y(F) {
    return F === 45 ? (e.enter("tableDelimiterFiller"), w(F)) : A(F);
  }
  function w(F) {
    return F === 45 ? (e.consume(F), w) : F === 58 ? (o = !0, e.exit("tableDelimiterFiller"), e.enter("tableDelimiterMarker"), e.consume(F), e.exit("tableDelimiterMarker"), E) : (e.exit("tableDelimiterFiller"), E(F));
  }
  function E(F) {
    return b1(F) ? fw(e, x, "whitespace")(F) : x(F);
  }
  function x(F) {
    return F === 124 ? f(F) : F === null || af(F) ? !o || r !== s ? A(F) : (e.exit("tableDelimiterRow"), e.exit("tableHead"), t(F)) : A(F);
  }
  function A(F) {
    return n(F);
  }
  function M(F) {
    return e.enter("tableRow"), D(F);
  }
  function D(F) {
    return F === 124 ? (e.enter("tableCellDivider"), e.consume(F), e.exit("tableCellDivider"), D) : F === null || af(F) ? (e.exit("tableRow"), t(F)) : b1(F) ? fw(e, D, "whitespace")(F) : (e.enter("data"), L(F));
  }
  function L(F) {
    return F === null || F === 124 || rL(F) ? (e.exit("data"), D(F)) : (e.consume(F), F === 92 ? O : L);
  }
  function O(F) {
    return F === 92 || F === 124 ? (e.consume(F), L) : L(F);
  }
}
function ukf(e, t) {
  let n = -1,
    i = !0,
    r = 0,
    s = [0, 0, 0, 0],
    o = [0, 0, 0, 0],
    a = !1,
    c = 0,
    l,
    u,
    h;
  const p = new VRl();
  for (; ++n < e.length;) {
    const g = e[n],
      f = g[1];
    g[0] === "enter" ? f.type === "tableHead" ? (a = !1, c !== 0 && (qRl(p, t, c, l, u), u = void 0, c = 0), l = {
      type: "table",
      start: Object.assign({}, f.start),
      end: Object.assign({}, f.end)
    }, p.add(n, 0, [["enter", l, t]])) : f.type === "tableRow" || f.type === "tableDelimiterRow" ? (i = !0, h = void 0, s = [0, 0, 0, 0], o = [0, n + 1, 0, 0], a && (a = !1, u = {
      type: "tableBody",
      start: Object.assign({}, f.start),
      end: Object.assign({}, f.end)
    }, p.add(n, 0, [["enter", u, t]])), r = f.type === "tableDelimiterRow" ? 2 : u ? 3 : 1) : r && (f.type === "data" || f.type === "tableDelimiterMarker" || f.type === "tableDelimiterFiller") ? (i = !1, o[2] === 0 && (s[1] !== 0 && (o[0] = o[1], h = rPi(p, t, s, r, void 0, h), s = [0, 0, 0, 0]), o[2] = n)) : f.type === "tableCellDivider" && (i ? i = !1 : (s[1] !== 0 && (o[0] = o[1], h = rPi(p, t, s, r, void 0, h)), s = o, o = [s[1], n, 0, 0])) : f.type === "tableHead" ? (a = !0, c = n) : f.type === "tableRow" || f.type === "tableDelimiterRow" ? (c = n, s[1] !== 0 ? (o[0] = o[1], h = rPi(p, t, s, r, n, h)) : o[1] !== 0 && (h = rPi(p, t, o, r, n, h)), r = 0) : r && (f.type === "data" || f.type === "tableDelimiterMarker" || f.type === "tableDelimiterFiller") && (o[3] = n);
  }
  for (c !== 0 && qRl(p, t, c, l, u), p.consume(t.events), n = -1; ++n < t.events.length;) {
    const g = t.events[n];
    g[0] === "enter" && g[1].type === "table" && (g[1]._align = okf(t.events, n));
  }
  return e;
}
function rPi(e, t, n, i, r, s) {
  const o = i === 1 ? "tableHeader" : i === 2 ? "tableDelimiter" : "tableData",
    a = "tableContent";
  n[0] !== 0 && (s.end = Object.assign({}, aUt(t.events, n[0])), e.add(n[0], 0, [["exit", s, t]]));
  const c = aUt(t.events, n[1]);
  if (s = {
    type: o,
    start: Object.assign({}, c),
    end: Object.assign({}, c)
  }, e.add(n[1], 0, [["enter", s, t]]), n[2] !== 0) {
    const l = aUt(t.events, n[2]),
      u = aUt(t.events, n[3]),
      h = {
        type: a,
        start: Object.assign({}, l),
        end: Object.assign({}, u)
      };
    if (e.add(n[2], 0, [["enter", h, t]]), i !== 2) {
      const p = t.events[n[2]],
        g = t.events[n[3]];
      if (p[1].end = Object.assign({}, g[1].end), p[1].type = "chunkText", p[1].contentType = "text", n[3] > n[2] + 1) {
        const f = n[2] + 1,
          v = n[3] - n[2] - 1;
        e.add(f, v, []);
      }
    }
    e.add(n[3] + 1, 0, [["exit", h, t]]);
  }
  return r !== void 0 && (s.end = Object.assign({}, aUt(t.events, r)), e.add(r, 0, [["exit", s, t]]), s = void 0), s;
}
function qRl(e, t, n, i, r) {
  const s = [],
    o = aUt(t.events, n);
  r && (r.end = Object.assign({}, o), s.push(["exit", r, t])), i.end = Object.assign({}, o), s.push(["exit", i, t]), e.add(n + 1, 0, s);
}
function aUt(e, t) {
  const n = e[t],
    i = n[0] === "enter" ? "start" : "end";
  return n[1][i];
}
var dkf = W({
  "syntax.js"() {
    I(), G6(), tE(), skf(), akf();
  }
});
function hkf() {
  return {
    text: {
      91: zRl
    }
  };
}
function pkf(e, t, n) {
  const i = this;
  return r;
  function r(c) {
    return i.previous !== null || !i._gfmTasklistFirstContentOfListItem ? n(c) : (e.enter("taskListCheck"), e.enter("taskListCheckMarker"), e.consume(c), e.exit("taskListCheckMarker"), s);
  }
  function s(c) {
    return rL(c) ? (e.enter("taskListCheckValueUnchecked"), e.consume(c), e.exit("taskListCheckValueUnchecked"), o) : c === 88 || c === 120 ? (e.enter("taskListCheckValueChecked"), e.consume(c), e.exit("taskListCheckValueChecked"), o) : n(c);
  }
  function o(c) {
    return c === 93 ? (e.enter("taskListCheckMarker"), e.consume(c), e.exit("taskListCheckMarker"), e.exit("taskListCheck"), a) : n(c);
  }
  function a(c) {
    return af(c) ? t(c) : b1(c) ? e.check({
      tokenize: mkf
    }, t, n)(c) : n(c);
  }
}
function mkf(e, t, n) {
  return fw(e, i, "whitespace");
  function i(r) {
    return r === null ? n(r) : t(r);
  }
}
var zRl,
  gkf = W({
    "syntax.js"() {
      I(), G6(), tE(), zRl = {
        name: "tasklistCheck",
        tokenize: pkf
      };
    }
  });
function fkf(e) {
  return rRl([Cyf(), zSf(), nkf(e), ckf(), hkf()]);
}
var vkf = W({
  "index.js"() {
    I(), sRl(), Pyf(), tkf(), ikf(), dkf(), gkf();
  }
});
function KRl(e) {
  const t = this,
    n = e || YRl,
    i = t.data(),
    r = i.micromarkExtensions || (i.micromarkExtensions = []),
    s = i.fromMarkdownExtensions || (i.fromMarkdownExtensions = []),
    o = i.toMarkdownExtensions || (i.toMarkdownExtensions = []);
  r.push(fkf(n)), s.push(byf()), o.push(yyf(n));
}