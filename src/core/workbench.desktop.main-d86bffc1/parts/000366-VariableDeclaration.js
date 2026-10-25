var gRl,
  rSf = W({
    "splice-buffer.js"() {
      I(), gRl = class {
        constructor(e) {
          this.left = e ? [...e] : [], this.right = [];
        }
        get(e) {
          if (e < 0 || e >= this.left.length + this.right.length) throw new RangeError("Cannot access index `" + e + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
          return e < this.left.length ? this.left[e] : this.right[this.right.length - e + this.left.length - 1];
        }
        get length() {
          return this.left.length + this.right.length;
        }
        shift() {
          return this.setCursor(0), this.right.pop();
        }
        slice(e, t) {
          const n = t ?? Number.POSITIVE_INFINITY;
          return n < this.left.length ? this.left.slice(e, n) : e > this.left.length ? this.right.slice(this.right.length - n + this.left.length, this.right.length - e + this.left.length).reverse() : this.left.slice(e).concat(this.right.slice(this.right.length - n + this.left.length).reverse());
        }
        splice(e, t, n) {
          const i = t || 0;
          this.setCursor(Math.trunc(e));
          const r = this.right.splice(this.right.length - i, Number.POSITIVE_INFINITY);
          return n && RTn(this.left, n), r.reverse();
        }
        pop() {
          return this.setCursor(Number.POSITIVE_INFINITY), this.left.pop();
        }
        push(e) {
          this.setCursor(Number.POSITIVE_INFINITY), this.left.push(e);
        }
        pushMany(e) {
          this.setCursor(Number.POSITIVE_INFINITY), RTn(this.left, e);
        }
        unshift(e) {
          this.setCursor(0), this.right.push(e);
        }
        unshiftMany(e) {
          this.setCursor(0), RTn(this.right, e.reverse());
        }
        setCursor(e) {
          if (!(e === this.left.length || e > this.left.length && this.right.length === 0 || e < 0 && this.left.length === 0)) if (e < this.left.length) {
            const t = this.left.splice(e, Number.POSITIVE_INFINITY);
            RTn(this.right, t.reverse());
          } else {
            const t = this.right.splice(this.left.length + this.right.length - e, Number.POSITIVE_INFINITY);
            RTn(this.left, t.reverse());
          }
        }
      };
    }
  });
function fRl(e) {
  const t = {};
  let n = -1,
    i,
    r,
    s,
    o,
    a,
    c,
    l;
  const u = new gRl(e);
  for (; ++n < u.length;) {
    for (; n in t;) n = t[n];
    if (i = u.get(n), n && i[1].type === "chunkFlow" && u.get(n - 1)[1].type === "listItemPrefix" && (c = i[1]._tokenizer.events, s = 0, s < c.length && c[s][1].type === "lineEndingBlank" && (s += 2), s < c.length && c[s][1].type === "content")) for (; ++s < c.length && c[s][1].type !== "content";) c[s][1].type === "chunkText" && (c[s][1]._isInFirstContentOfListItem = !0, s++);
    if (i[0] === "enter") i[1].contentType && (Object.assign(t, sSf(u, n)), n = t[n], l = !0);else if (i[1]._container) {
      for (s = n, r = void 0; s--;) if (o = u.get(s), o[1].type === "lineEnding" || o[1].type === "lineEndingBlank") o[0] === "enter" && (r && (u.get(r)[1].type = "lineEndingBlank"), o[1].type = "lineEnding", r = s);else if (!(o[1].type === "linePrefix" || o[1].type === "listItemIndent")) break;
      r && (i[1].end = {
        ...u.get(r)[1].start
      }, a = u.slice(r, n), a.unshift(i), u.splice(r, n - r + 1, a));
    }
  }
  return ade(e, 0, Number.POSITIVE_INFINITY, u.slice(0)), !l;
}
function sSf(e, t) {
  const n = e.get(t)[1],
    i = e.get(t)[2];
  let r = t - 1;
  const s = [];
  let o = n._tokenizer;
  o || (o = i.parser[n.contentType](n.start), n._contentTypeTextTrailing && (o._contentTypeTextTrailing = !0));
  const a = o.events,
    c = [],
    l = {};
  let u,
    h,
    p = -1,
    g = n,
    f = 0,
    v = 0;
  const b = [v];
  for (; g;) {
    for (; e.get(++r)[1] !== g;);
    s.push(r), g._tokenizer || (u = i.sliceStream(g), g.next || u.push(null), h && o.defineSkip(g.start), g._isInFirstContentOfListItem && (o._gfmTasklistFirstContentOfListItem = !0), o.write(u), g._isInFirstContentOfListItem && (o._gfmTasklistFirstContentOfListItem = void 0)), h = g, g = g.next;
  }
  for (g = n; ++p < a.length;) a[p][0] === "exit" && a[p - 1][0] === "enter" && a[p][1].type === a[p - 1][1].type && a[p][1].start.line !== a[p][1].end.line && (v = p + 1, b.push(v), g._tokenizer = void 0, g.previous = void 0, g = g.next);
  for (o.events = [], g ? (g._tokenizer = void 0, g.previous = void 0) : b.pop(), p = b.length; p--;) {
    const y = a.slice(b[p], b[p + 1]),
      w = s.pop();
    c.push([w, w + y.length - 1]), e.splice(w, 2, y);
  }
  for (c.reverse(), p = -1; ++p < c.length;) l[f + c[p][0]] = f + c[p][1], f += c[p][1] - c[p][0] - 1;
  return l;
}
var vRl = W({
  "index.js"() {
    I(), ZZe(), rSf();
  }
});
function oSf(e) {
  return fRl(e), e;
}
function aSf(e, t) {
  let n;
  return i;
  function i(a) {
    return e.enter("content"), n = e.enter("chunkContent", {
      contentType: "content"
    }), r(a);
  }
  function r(a) {
    return a === null ? s(a) : af(a) ? e.check(bRl, o, s)(a) : (e.consume(a), r);
  }
  function s(a) {
    return e.exit("chunkContent"), e.exit("content"), t(a);
  }
  function o(a) {
    return e.consume(a), e.exit("chunkContent"), n.next = e.enter("chunkContent", {
      contentType: "content",
      previous: n
    }), n = n.next, r;
  }
}
function cSf(e, t, n) {
  const i = this;
  return r;
  function r(o) {
    return e.exit("chunkContent"), e.enter("lineEnding"), e.consume(o), e.exit("lineEnding"), fw(e, s, "linePrefix");
  }
  function s(o) {
    if (o === null || af(o)) return n(o);
    const a = i.events[i.events.length - 1];
    return !i.parser.constructs.disable.null.includes("codeIndented") && a && a[1].type === "linePrefix" && a[2].sliceSerialize(a[1], !0).length >= 4 ? t(o) : e.interrupt(i.parser.constructs.flow, n, t)(o);
  }
}
var _Rl,
  bRl,
  lSf = W({
    "content.js"() {
      I(), G6(), tE(), vRl(), _Rl = {
        resolve: oSf,
        tokenize: aSf
      }, bRl = {
        partial: !0,
        tokenize: cSf
      };
    }
  });
function yRl(e, t, n, i, r, s, o, a, c) {
  const l = c || Number.POSITIVE_INFINITY;
  let u = 0;
  return h;
  function h(y) {
    return y === 60 ? (e.enter(i), e.enter(r), e.enter(s), e.consume(y), e.exit(s), p) : y === null || y === 32 || y === 41 || VDi(y) ? n(y) : (e.enter(i), e.enter(o), e.enter(a), e.enter("chunkString", {
      contentType: "string"
    }), v(y));
  }
  function p(y) {
    return y === 62 ? (e.enter(s), e.consume(y), e.exit(s), e.exit(r), e.exit(i), t) : (e.enter(a), e.enter("chunkString", {
      contentType: "string"
    }), g(y));
  }
  function g(y) {
    return y === 62 ? (e.exit("chunkString"), e.exit(a), p(y)) : y === null || y === 60 || af(y) ? n(y) : (e.consume(y), y === 92 ? f : g);
  }
  function f(y) {
    return y === 60 || y === 62 || y === 92 ? (e.consume(y), g) : g(y);
  }
  function v(y) {
    return !u && (y === null || y === 41 || rL(y)) ? (e.exit("chunkString"), e.exit(a), e.exit(o), e.exit(i), t(y)) : u < l && y === 40 ? (e.consume(y), u++, v) : y === 41 ? (e.consume(y), u--, v) : y === null || y === 32 || y === 40 || VDi(y) ? n(y) : (e.consume(y), y === 92 ? b : v);
  }
  function b(y) {
    return y === 40 || y === 41 || y === 92 ? (e.consume(y), v) : v(y);
  }
}
var SRl = W({
  "index.js"() {
    I(), tE();
  }
});
function kRl(e, t, n, i, r, s) {
  const o = this;
  let a = 0,
    c;
  return l;
  function l(g) {
    return e.enter(i), e.enter(r), e.consume(g), e.exit(r), e.enter(s), u;
  }
  function u(g) {
    return a > 999 || g === null || g === 91 || g === 93 && !c || g === 94 && !a && "_hiddenFootnoteSupport" in o.parser.constructs ? n(g) : g === 93 ? (e.exit(s), e.enter(r), e.consume(g), e.exit(r), e.exit(i), t) : af(g) ? (e.enter("lineEnding"), e.consume(g), e.exit("lineEnding"), u) : (e.enter("chunkString", {
      contentType: "string"
    }), h(g));
  }
  function h(g) {
    return g === null || g === 91 || g === 93 || af(g) || a++ > 999 ? (e.exit("chunkString"), u(g)) : (e.consume(g), c || (c = !b1(g)), g === 92 ? p : h);
  }
  function p(g) {
    return g === 91 || g === 92 || g === 93 ? (e.consume(g), a++, h) : h(g);
  }
}
var wRl = W({
  "index.js"() {
    I(), tE();
  }
});
function CRl(e, t, n, i, r, s) {
  let o;
  return a;
  function a(p) {
    return p === 34 || p === 39 || p === 40 ? (e.enter(i), e.enter(r), e.consume(p), e.exit(r), o = p === 40 ? 41 : p, c) : n(p);
  }
  function c(p) {
    return p === o ? (e.enter(r), e.consume(p), e.exit(r), e.exit(i), t) : (e.enter(s), l(p));
  }
  function l(p) {
    return p === o ? (e.exit(s), c(o)) : p === null ? n(p) : af(p) ? (e.enter("lineEnding"), e.consume(p), e.exit("lineEnding"), fw(e, l, "linePrefix")) : (e.enter("chunkString", {
      contentType: "string"
    }), u(p));
  }
  function u(p) {
    return p === o || p === null || af(p) ? (e.exit("chunkString"), l(p)) : (e.consume(p), p === 92 ? h : u);
  }
  function h(p) {
    return p === o || p === 92 ? (e.consume(p), u) : u(p);
  }
}
var TRl = W({
  "index.js"() {
    I(), G6(), tE();
  }
});
function MTn(e, t) {
  let n;
  return i;
  function i(r) {
    return af(r) ? (e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), n = !0, i) : b1(r) ? fw(e, i, n ? "linePrefix" : "lineSuffix")(r) : t(r);
  }
}
var ERl = W({
  "index.js"() {
    I(), G6(), tE();
  }
});
function uSf(e, t, n) {
  const i = this;
  let r;
  return s;
  function s(g) {
    return e.enter("definition"), o(g);
  }
  function o(g) {
    return kRl.call(i, e, a, n, "definitionLabel", "definitionLabelMarker", "definitionLabelString")(g);
  }
  function a(g) {
    return r = z0e(i.sliceSerialize(i.events[i.events.length - 1][1]).slice(1, -1)), g === 58 ? (e.enter("definitionMarker"), e.consume(g), e.exit("definitionMarker"), c) : n(g);
  }
  function c(g) {
    return rL(g) ? MTn(e, l)(g) : l(g);
  }
  function l(g) {
    return yRl(e, u, n, "definitionDestination", "definitionDestinationLiteral", "definitionDestinationLiteralMarker", "definitionDestinationRaw", "definitionDestinationString")(g);
  }
  function u(g) {
    return e.attempt(xRl, h, h)(g);
  }
  function h(g) {
    return b1(g) ? fw(e, p, "whitespace")(g) : p(g);
  }
  function p(g) {
    return g === null || af(g) ? (e.exit("definition"), i.parser.defined.push(r), t(g)) : n(g);
  }
}
function dSf(e, t, n) {
  return i;
  function i(a) {
    return rL(a) ? MTn(e, r)(a) : n(a);
  }
  function r(a) {
    return CRl(e, s, n, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(a);
  }
  function s(a) {
    return b1(a) ? fw(e, o, "whitespace")(a) : o(a);
  }
  function o(a) {
    return a === null || af(a) ? t(a) : n(a);
  }
}
var IRl,
  xRl,
  hSf = W({
    "definition.js"() {
      I(), SRl(), wRl(), G6(), TRl(), ERl(), tE(), xTn(), IRl = {
        name: "definition",
        tokenize: uSf
      }, xRl = {
        partial: !0,
        tokenize: dSf
      };
    }
  });
function pSf(e, t, n) {
  return i;
  function i(s) {
    return e.enter("hardBreakEscape"), e.consume(s), r;
  }
  function r(s) {
    return af(s) ? (e.exit("hardBreakEscape"), t(s)) : n(s);
  }
}
var ARl,
  mSf = W({
    "hard-break-escape.js"() {
      I(), tE(), ARl = {
        name: "hardBreakEscape",
        tokenize: pSf
      };
    }
  });
function gSf(e, t) {
  let n = e.length - 2,
    i = 3,
    r,
    s;
  return e[i][1].type === "whitespace" && (i += 2), n - 2 > i && e[n][1].type === "whitespace" && (n -= 2), e[n][1].type === "atxHeadingSequence" && (i === n - 1 || n - 4 > i && e[n - 2][1].type === "whitespace") && (n -= i + 1 === n ? 2 : 4), n > i && (r = {
    type: "atxHeadingText",
    start: e[i][1].start,
    end: e[n][1].end
  }, s = {
    type: "chunkText",
    start: e[i][1].start,
    end: e[n][1].end,
    contentType: "text"
  }, ade(e, i, n - i + 1, [["enter", r, t], ["enter", s, t], ["exit", s, t], ["exit", r, t]])), e;
}
function fSf(e, t, n) {
  let i = 0;
  return r;
  function r(u) {
    return e.enter("atxHeading"), s(u);
  }
  function s(u) {
    return e.enter("atxHeadingSequence"), o(u);
  }
  function o(u) {
    return u === 35 && i++ < 6 ? (e.consume(u), o) : u === null || rL(u) ? (e.exit("atxHeadingSequence"), a(u)) : n(u);
  }
  function a(u) {
    return u === 35 ? (e.enter("atxHeadingSequence"), c(u)) : u === null || af(u) ? (e.exit("atxHeading"), t(u)) : b1(u) ? fw(e, a, "whitespace")(u) : (e.enter("atxHeadingText"), l(u));
  }
  function c(u) {
    return u === 35 ? (e.consume(u), c) : (e.exit("atxHeadingSequence"), a(u));
  }
  function l(u) {
    return u === null || u === 35 || rL(u) ? (e.exit("atxHeadingText"), a(u)) : (e.consume(u), l);
  }
}
var RRl,
  vSf = W({
    "heading-atx.js"() {
      I(), G6(), tE(), ZZe(), RRl = {
        name: "headingAtx",
        resolve: gSf,
        tokenize: fSf
      };
    }
  }),
  tPi,
  _1s,
  MRl = W({
    "index.js"() {
      I(), tPi = ["address", "article", "aside", "base", "basefont", "blockquote", "body", "caption", "center", "col", "colgroup", "dd", "details", "dialog", "dir", "div", "dl", "dt", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hr", "html", "iframe", "legend", "li", "link", "main", "menu", "menuitem", "nav", "noframes", "ol", "optgroup", "option", "p", "param", "search", "section", "summary", "table", "tbody", "td", "tfoot", "th", "thead", "title", "tr", "track", "ul"], _1s = ["pre", "script", "style", "textarea"];
    }
  });
function _Sf(e) {
  let t = e.length;
  for (; t-- && !(e[t][0] === "enter" && e[t][1].type === "htmlFlow"););
  return t > 1 && e[t - 2][1].type === "linePrefix" && (e[t][1].start = e[t - 2][1].start, e[t + 1][1].start = e[t - 2][1].start, e.splice(t - 2, 2)), e;
}
function bSf(e, t, n) {
  const i = this;
  let r, s, o, a, c;
  return l;
  function l(ee) {
    return u(ee);
  }
  function u(ee) {
    return e.enter("htmlFlow"), e.enter("htmlFlowData"), e.consume(ee), h;
  }
  function h(ee) {
    return ee === 33 ? (e.consume(ee), p) : ee === 47 ? (e.consume(ee), s = !0, v) : ee === 63 ? (e.consume(ee), r = 3, i.interrupt ? t : K) : hX(ee) ? (e.consume(ee), o = String.fromCharCode(ee), b) : n(ee);
  }
  function p(ee) {
    return ee === 45 ? (e.consume(ee), r = 2, g) : ee === 91 ? (e.consume(ee), r = 5, a = 0, f) : hX(ee) ? (e.consume(ee), r = 4, i.interrupt ? t : K) : n(ee);
  }
  function g(ee) {
    return ee === 45 ? (e.consume(ee), i.interrupt ? t : K) : n(ee);
  }
  function f(ee) {
    const ne = "CDATA[";
    return ee === ne.charCodeAt(a++) ? (e.consume(ee), a === ne.length ? i.interrupt ? t : B : f) : n(ee);
  }
  function v(ee) {
    return hX(ee) ? (e.consume(ee), o = String.fromCharCode(ee), b) : n(ee);
  }
  function b(ee) {
    if (ee === null || ee === 47 || ee === 62 || rL(ee)) {
      const ne = ee === 47,
        oe = o.toLowerCase();
      return !ne && !s && _1s.includes(oe) ? (r = 1, i.interrupt ? t(ee) : B(ee)) : tPi.includes(o.toLowerCase()) ? (r = 6, ne ? (e.consume(ee), y) : i.interrupt ? t(ee) : B(ee)) : (r = 7, i.interrupt && !i.parser.lazy[i.now().line] ? n(ee) : s ? w(ee) : E(ee));
    }
    return ee === 45 || oq(ee) ? (e.consume(ee), o += String.fromCharCode(ee), b) : n(ee);
  }
  function y(ee) {
    return ee === 62 ? (e.consume(ee), i.interrupt ? t : B) : n(ee);
  }
  function w(ee) {
    return b1(ee) ? (e.consume(ee), w) : F(ee);
  }
  function E(ee) {
    return ee === 47 ? (e.consume(ee), F) : ee === 58 || ee === 95 || hX(ee) ? (e.consume(ee), x) : b1(ee) ? (e.consume(ee), E) : F(ee);
  }
  function x(ee) {
    return ee === 45 || ee === 46 || ee === 58 || ee === 95 || oq(ee) ? (e.consume(ee), x) : A(ee);
  }
  function A(ee) {
    return ee === 61 ? (e.consume(ee), M) : b1(ee) ? (e.consume(ee), A) : E(ee);
  }
  function M(ee) {
    return ee === null || ee === 60 || ee === 61 || ee === 62 || ee === 96 ? n(ee) : ee === 34 || ee === 39 ? (e.consume(ee), c = ee, D) : b1(ee) ? (e.consume(ee), M) : L(ee);
  }
  function D(ee) {
    return ee === c ? (e.consume(ee), c = null, O) : ee === null || af(ee) ? n(ee) : (e.consume(ee), D);
  }
  function L(ee) {
    return ee === null || ee === 34 || ee === 39 || ee === 47 || ee === 60 || ee === 61 || ee === 62 || ee === 96 || rL(ee) ? A(ee) : (e.consume(ee), L);
  }
  function O(ee) {
    return ee === 47 || ee === 62 || b1(ee) ? E(ee) : n(ee);
  }
  function F(ee) {
    return ee === 62 ? (e.consume(ee), H) : n(ee);
  }
  function H(ee) {
    return ee === null || af(ee) ? B(ee) : b1(ee) ? (e.consume(ee), H) : n(ee);
  }
  function B(ee) {
    return ee === 45 && r === 2 ? (e.consume(ee), z) : ee === 60 && r === 1 ? (e.consume(ee), Y) : ee === 62 && r === 4 ? (e.consume(ee), Q) : ee === 63 && r === 3 ? (e.consume(ee), K) : ee === 93 && r === 5 ? (e.consume(ee), X) : af(ee) && (r === 6 || r === 7) ? (e.exit("htmlFlowData"), e.check(PRl, te, G)(ee)) : ee === null || af(ee) ? (e.exit("htmlFlowData"), G(ee)) : (e.consume(ee), B);
  }
  function G(ee) {
    return e.check(LRl, j, te)(ee);
  }
  function j(ee) {
    return e.enter("lineEnding"), e.consume(ee), e.exit("lineEnding"), q;
  }
  function q(ee) {
    return ee === null || af(ee) ? G(ee) : (e.enter("htmlFlowData"), B(ee));
  }
  function z(ee) {
    return ee === 45 ? (e.consume(ee), K) : B(ee);
  }
  function Y(ee) {
    return ee === 47 ? (e.consume(ee), o = "", Z) : B(ee);
  }
  function Z(ee) {
    if (ee === 62) {
      const ne = o.toLowerCase();
      return _1s.includes(ne) ? (e.consume(ee), Q) : B(ee);
    }
    return hX(ee) && o.length < 8 ? (e.consume(ee), o += String.fromCharCode(ee), Z) : B(ee);
  }
  function X(ee) {
    return ee === 93 ? (e.consume(ee), K) : B(ee);
  }
  function K(ee) {
    return ee === 62 ? (e.consume(ee), Q) : ee === 45 && r === 2 ? (e.consume(ee), K) : B(ee);
  }
  function Q(ee) {
    return ee === null || af(ee) ? (e.exit("htmlFlowData"), te(ee)) : (e.consume(ee), Q);
  }
  function te(ee) {
    return e.exit("htmlFlow"), t(ee);
  }
}
function ySf(e, t, n) {
  const i = this;
  return r;
  function r(o) {
    return af(o) ? (e.enter("lineEnding"), e.consume(o), e.exit("lineEnding"), s) : n(o);
  }
  function s(o) {
    return i.parser.lazy[i.now().line] ? n(o) : t(o);
  }
}
function SSf(e, t, n) {
  return i;
  function i(r) {
    return e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), e.attempt(oUt, t, n);
  }
}
var DRl,
  PRl,
  LRl,
  kSf = W({
    "html-flow.js"() {
      I(), tE(), MRl(), JDi(), DRl = {
        concrete: !0,
        name: "htmlFlow",
        resolveTo: _Sf,
        tokenize: bSf
      }, PRl = {
        partial: !0,
        tokenize: SSf
      }, LRl = {
        partial: !0,
        tokenize: ySf
      };
    }
  });
function wSf(e, t, n) {
  const i = this;
  let r, s, o;
  return a;
  function a(K) {
    return e.enter("htmlText"), e.enter("htmlTextData"), e.consume(K), c;
  }
  function c(K) {
    return K === 33 ? (e.consume(K), l) : K === 47 ? (e.consume(K), A) : K === 63 ? (e.consume(K), E) : hX(K) ? (e.consume(K), L) : n(K);
  }
  function l(K) {
    return K === 45 ? (e.consume(K), u) : K === 91 ? (e.consume(K), s = 0, f) : hX(K) ? (e.consume(K), w) : n(K);
  }
  function u(K) {
    return K === 45 ? (e.consume(K), g) : n(K);
  }
  function h(K) {
    return K === null ? n(K) : K === 45 ? (e.consume(K), p) : af(K) ? (o = h, Y(K)) : (e.consume(K), h);
  }
  function p(K) {
    return K === 45 ? (e.consume(K), g) : h(K);
  }
  function g(K) {
    return K === 62 ? z(K) : K === 45 ? p(K) : h(K);
  }
  function f(K) {
    const Q = "CDATA[";
    return K === Q.charCodeAt(s++) ? (e.consume(K), s === Q.length ? v : f) : n(K);
  }
  function v(K) {
    return K === null ? n(K) : K === 93 ? (e.consume(K), b) : af(K) ? (o = v, Y(K)) : (e.consume(K), v);
  }
  function b(K) {
    return K === 93 ? (e.consume(K), y) : v(K);
  }
  function y(K) {
    return K === 62 ? z(K) : K === 93 ? (e.consume(K), y) : v(K);
  }
  function w(K) {
    return K === null || K === 62 ? z(K) : af(K) ? (o = w, Y(K)) : (e.consume(K), w);
  }
  function E(K) {
    return K === null ? n(K) : K === 63 ? (e.consume(K), x) : af(K) ? (o = E, Y(K)) : (e.consume(K), E);
  }
  function x(K) {
    return K === 62 ? z(K) : E(K);
  }
  function A(K) {
    return hX(K) ? (e.consume(K), M) : n(K);
  }
  function M(K) {
    return K === 45 || oq(K) ? (e.consume(K), M) : D(K);
  }
  function D(K) {
    return af(K) ? (o = D, Y(K)) : b1(K) ? (e.consume(K), D) : z(K);
  }
  function L(K) {
    return K === 45 || oq(K) ? (e.consume(K), L) : K === 47 || K === 62 || rL(K) ? O(K) : n(K);
  }
  function O(K) {
    return K === 47 ? (e.consume(K), z) : K === 58 || K === 95 || hX(K) ? (e.consume(K), F) : af(K) ? (o = O, Y(K)) : b1(K) ? (e.consume(K), O) : z(K);
  }
  function F(K) {
    return K === 45 || K === 46 || K === 58 || K === 95 || oq(K) ? (e.consume(K), F) : H(K);
  }
  function H(K) {
    return K === 61 ? (e.consume(K), B) : af(K) ? (o = H, Y(K)) : b1(K) ? (e.consume(K), H) : O(K);
  }
  function B(K) {
    return K === null || K === 60 || K === 61 || K === 62 || K === 96 ? n(K) : K === 34 || K === 39 ? (e.consume(K), r = K, G) : af(K) ? (o = B, Y(K)) : b1(K) ? (e.consume(K), B) : (e.consume(K), j);
  }
  function G(K) {
    return K === r ? (e.consume(K), r = void 0, q) : K === null ? n(K) : af(K) ? (o = G, Y(K)) : (e.consume(K), G);
  }
  function j(K) {
    return K === null || K === 34 || K === 39 || K === 60 || K === 61 || K === 96 ? n(K) : K === 47 || K === 62 || rL(K) ? O(K) : (e.consume(K), j);
  }
  function q(K) {
    return K === 47 || K === 62 || rL(K) ? O(K) : n(K);
  }
  function z(K) {
    return K === 62 ? (e.consume(K), e.exit("htmlTextData"), e.exit("htmlText"), t) : n(K);
  }
  function Y(K) {
    return e.exit("htmlTextData"), e.enter("lineEnding"), e.consume(K), e.exit("lineEnding"), Z;
  }
  function Z(K) {
    return b1(K) ? fw(e, X, "linePrefix", i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(K) : X(K);
  }
  function X(K) {
    return e.enter("htmlTextData"), o(K);
  }
}
var NRl,
  CSf = W({
    "html-text.js"() {
      I(), G6(), tE(), NRl = {
        name: "htmlText",
        tokenize: wSf
      };
    }
  });
function TSf(e) {
  let t = -1;
  const n = [];
  for (; ++t < e.length;) {
    const i = e[t][1];
    if (n.push(e[t]), i.type === "labelImage" || i.type === "labelLink" || i.type === "labelEnd") {
      const r = i.type === "labelImage" ? 4 : 2;
      i.type = "data", t += r;
    }
  }
  return e.length !== n.length && ade(e, 0, e.length, n), e;
}
function ESf(e, t) {
  let n = e.length,
    i = 0,
    r,
    s,
    o,
    a;
  for (; n--;) if (r = e[n][1], s) {
    if (r.type === "link" || r.type === "labelLink" && r._inactive) break;
    e[n][0] === "enter" && r.type === "labelLink" && (r._inactive = !0);
  } else if (o) {
    if (e[n][0] === "enter" && (r.type === "labelImage" || r.type === "labelLink") && !r._balanced && (s = n, r.type !== "labelLink")) {
      i = 2;
      break;
    }
  } else r.type === "labelEnd" && (o = n);
  const c = {
      type: e[s][1].type === "labelLink" ? "link" : "image",
      start: {
        ...e[s][1].start
      },
      end: {
        ...e[e.length - 1][1].end
      }
    },
    l = {
      type: "label",
      start: {
        ...e[s][1].start
      },
      end: {
        ...e[o][1].end
      }
    },
    u = {
      type: "labelText",
      start: {
        ...e[s + i + 2][1].end
      },
      end: {
        ...e[o - 2][1].start
      }
    };
  return a = [["enter", c, t], ["enter", l, t]], a = v_e(a, e.slice(s + 1, s + i + 3)), a = v_e(a, [["enter", u, t]]), a = v_e(a, XDi(t.parser.constructs.insideSpan.null, e.slice(s + i + 4, o - 3), t)), a = v_e(a, [["exit", u, t], e[o - 2], e[o - 1], ["exit", l, t]]), a = v_e(a, e.slice(o + 1)), a = v_e(a, [["exit", c, t]]), ade(e, s, e.length, a), e;
}
function ISf(e, t, n) {
  const i = this;
  let r = i.events.length,
    s,
    o;
  for (; r--;) if ((i.events[r][1].type === "labelImage" || i.events[r][1].type === "labelLink") && !i.events[r][1]._balanced) {
    s = i.events[r][1];
    break;
  }
  return a;
  function a(p) {
    return s ? s._inactive ? h(p) : (o = i.parser.defined.includes(z0e(i.sliceSerialize({
      start: s.end,
      end: i.now()
    }))), e.enter("labelEnd"), e.enter("labelMarker"), e.consume(p), e.exit("labelMarker"), e.exit("labelEnd"), c) : n(p);
  }
  function c(p) {
    return p === 40 ? e.attempt(ORl, u, o ? u : h)(p) : p === 91 ? e.attempt(FRl, u, o ? l : h)(p) : o ? u(p) : h(p);
  }
  function l(p) {
    return e.attempt(BRl, u, h)(p);
  }
  function u(p) {
    return t(p);
  }
  function h(p) {
    return s._balanced = !0, n(p);
  }
}
function xSf(e, t, n) {
  return i;
  function i(h) {
    return e.enter("resource"), e.enter("resourceMarker"), e.consume(h), e.exit("resourceMarker"), r;
  }
  function r(h) {
    return rL(h) ? MTn(e, s)(h) : s(h);
  }
  function s(h) {
    return h === 41 ? u(h) : yRl(e, o, a, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(h);
  }
  function o(h) {
    return rL(h) ? MTn(e, c)(h) : u(h);
  }
  function a(h) {
    return n(h);
  }
  function c(h) {
    return h === 34 || h === 39 || h === 40 ? CRl(e, l, n, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(h) : u(h);
  }
  function l(h) {
    return rL(h) ? MTn(e, u)(h) : u(h);
  }
  function u(h) {
    return h === 41 ? (e.enter("resourceMarker"), e.consume(h), e.exit("resourceMarker"), e.exit("resource"), t) : n(h);
  }
}
function ASf(e, t, n) {
  const i = this;
  return r;
  function r(a) {
    return kRl.call(i, e, s, o, "reference", "referenceMarker", "referenceString")(a);
  }
  function s(a) {
    return i.parser.defined.includes(z0e(i.sliceSerialize(i.events[i.events.length - 1][1]).slice(1, -1))) ? t(a) : n(a);
  }
  function o(a) {
    return n(a);
  }
}
function RSf(e, t, n) {
  return i;
  function i(s) {
    return e.enter("reference"), e.enter("referenceMarker"), e.consume(s), e.exit("referenceMarker"), r;
  }
  function r(s) {
    return s === 93 ? (e.enter("referenceMarker"), e.consume(s), e.exit("referenceMarker"), e.exit("reference"), t) : n(s);
  }
}
var nPi,
  ORl,
  FRl,
  BRl,
  b1s = W({
    "label-end.js"() {
      I(), SRl(), wRl(), TRl(), ERl(), tE(), ZZe(), xTn(), ZDi(), nPi = {
        name: "labelEnd",
        resolveAll: TSf,
        resolveTo: ESf,
        tokenize: ISf
      }, ORl = {
        tokenize: xSf
      }, FRl = {
        tokenize: ASf
      }, BRl = {
        tokenize: RSf
      };
    }
  });
function MSf(e, t, n) {
  const i = this;
  return r;
  function r(a) {
    return e.enter("labelImage"), e.enter("labelImageMarker"), e.consume(a), e.exit("labelImageMarker"), s;
  }
  function s(a) {
    return a === 91 ? (e.enter("labelMarker"), e.consume(a), e.exit("labelMarker"), e.exit("labelImage"), o) : n(a);
  }
  function o(a) {
    return a === 94 && "_hiddenFootnoteSupport" in i.parser.constructs ? n(a) : t(a);
  }
}
var URl,
  DSf = W({
    "label-start-image.js"() {
      I(), b1s(), URl = {
        name: "labelStartImage",
        resolveAll: nPi.resolveAll,
        tokenize: MSf
      };
    }
  });
function PSf(e, t, n) {
  const i = this;
  return r;
  function r(o) {
    return e.enter("labelLink"), e.enter("labelMarker"), e.consume(o), e.exit("labelMarker"), e.exit("labelLink"), s;
  }
  function s(o) {
    return o === 94 && "_hiddenFootnoteSupport" in i.parser.constructs ? n(o) : t(o);
  }
}
var $Rl,
  LSf = W({
    "label-start-link.js"() {
      I(), b1s(), $Rl = {
        name: "labelStartLink",
        resolveAll: nPi.resolveAll,
        tokenize: PSf
      };
    }
  });
function NSf(e, t) {
  return n;
  function n(i) {
    return e.enter("lineEnding"), e.consume(i), e.exit("lineEnding"), fw(e, t, "linePrefix");
  }
}
var iPi,
  OSf = W({
    "line-ending.js"() {
      I(), G6(), iPi = {
        name: "lineEnding",
        tokenize: NSf
      };
    }
  });
function FSf(e, t, n) {
  let i = 0,
    r;
  return s;
  function s(l) {
    return e.enter("thematicBreak"), o(l);
  }
  function o(l) {
    return r = l, a(l);
  }
  function a(l) {
    return l === r ? (e.enter("thematicBreakSequence"), c(l)) : i >= 3 && (l === null || af(l)) ? (e.exit("thematicBreak"), t(l)) : n(l);
  }
  function c(l) {
    return l === r ? (e.consume(l), i++, c) : (e.exit("thematicBreakSequence"), b1(l) ? fw(e, a, "whitespace")(l) : a(l));
  }
}
var DTn,
  HRl = W({
    "thematic-break.js"() {
      I(), G6(), tE(), DTn = {
        name: "thematicBreak",
        tokenize: FSf
      };
    }
  });
function BSf(e, t, n) {
  const i = this,
    r = i.events[i.events.length - 1];
  let s = r && r[1].type === "linePrefix" ? r[2].sliceSerialize(r[1], !0).length : 0,
    o = 0;
  return a;
  function a(g) {
    const f = i.containerState.type || (g === 42 || g === 43 || g === 45 ? "listUnordered" : "listOrdered");
    if (f === "listUnordered" ? !i.containerState.marker || g === i.containerState.marker : qDi(g)) {
      if (i.containerState.type || (i.containerState.type = f, e.enter(f, {
        _container: !0
      })), f === "listUnordered") return e.enter("listItemPrefix"), g === 42 || g === 45 ? e.check(DTn, n, l)(g) : l(g);
      if (!i.interrupt || g === 49) return e.enter("listItemPrefix"), e.enter("listItemValue"), c(g);
    }
    return n(g);
  }
  function c(g) {
    return qDi(g) && ++o < 10 ? (e.consume(g), c) : (!i.interrupt || o < 2) && (i.containerState.marker ? g === i.containerState.marker : g === 41 || g === 46) ? (e.exit("listItemValue"), l(g)) : n(g);
  }
  function l(g) {
    return e.enter("listItemMarker"), e.consume(g), e.exit("listItemMarker"), i.containerState.marker = i.containerState.marker || g, e.check(oUt, i.interrupt ? n : u, e.attempt(WRl, p, h));
  }
  function u(g) {
    return i.containerState.initialBlankLine = !0, s++, p(g);
  }
  function h(g) {
    return b1(g) ? (e.enter("listItemPrefixWhitespace"), e.consume(g), e.exit("listItemPrefixWhitespace"), p) : n(g);
  }
  function p(g) {
    return i.containerState.size = s + i.sliceSerialize(e.exit("listItemPrefix"), !0).length, t(g);
  }
}
function USf(e, t, n) {
  const i = this;
  return i.containerState._closeFlow = void 0, e.check(oUt, r, s);
  function r(a) {
    return i.containerState.furtherBlankLines = i.containerState.furtherBlankLines || i.containerState.initialBlankLine, fw(e, t, "listItemIndent", i.containerState.size + 1)(a);
  }
  function s(a) {
    return i.containerState.furtherBlankLines || !b1(a) ? (i.containerState.furtherBlankLines = void 0, i.containerState.initialBlankLine = void 0, o(a)) : (i.containerState.furtherBlankLines = void 0, i.containerState.initialBlankLine = void 0, e.attempt(GRl, t, o)(a));
  }
  function o(a) {
    return i.containerState._closeFlow = !0, i.interrupt = void 0, fw(e, e.attempt(jee, t, n), "linePrefix", i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(a);
  }
}
function $Sf(e, t, n) {
  const i = this;
  return fw(e, r, "listItemIndent", i.containerState.size + 1);
  function r(s) {
    const o = i.events[i.events.length - 1];
    return o && o[1].type === "listItemIndent" && o[2].sliceSerialize(o[1], !0).length === i.containerState.size ? t(s) : n(s);
  }
}
function HSf(e) {
  e.exit(this.containerState.type);
}
function WSf(e, t, n) {
  const i = this;
  return fw(e, r, "listItemPrefixWhitespace", i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5);
  function r(s) {
    const o = i.events[i.events.length - 1];
    return !b1(s) && o && o[1].type === "listItemPrefixWhitespace" ? t(s) : n(s);
  }
}
var jee,
  WRl,
  GRl,
  GSf = W({
    "list.js"() {
      I(), G6(), tE(), JDi(), HRl(), jee = {
        continuation: {
          tokenize: USf
        },
        exit: HSf,
        name: "list",
        tokenize: BSf
      }, WRl = {
        partial: !0,
        tokenize: WSf
      }, GRl = {
        partial: !0,
        tokenize: $Sf
      };
    }
  });
function jSf(e, t) {
  let n = e.length,
    i,
    r,
    s;
  for (; n--;) if (e[n][0] === "enter") {
    if (e[n][1].type === "content") {
      i = n;
      break;
    }
    e[n][1].type === "paragraph" && (r = n);
  } else e[n][1].type === "content" && e.splice(n, 1), !s && e[n][1].type === "definition" && (s = n);
  const o = {
    type: "setextHeading",
    start: {
      ...e[i][1].start
    },
    end: {
      ...e[e.length - 1][1].end
    }
  };
  return e[r][1].type = "setextHeadingText", s ? (e.splice(r, 0, ["enter", o, t]), e.splice(s + 1, 0, ["exit", e[i][1], t]), e[i][1].end = {
    ...e[s][1].end
  }) : e[i][1] = o, e.push(["exit", o, t]), e;
}
function VSf(e, t, n) {
  const i = this;
  let r;
  return s;
  function s(l) {
    let u = i.events.length,
      h;
    for (; u--;) if (i.events[u][1].type !== "lineEnding" && i.events[u][1].type !== "linePrefix" && i.events[u][1].type !== "content") {
      h = i.events[u][1].type === "paragraph";
      break;
    }
    return !i.parser.lazy[i.now().line] && (i.interrupt || h) ? (e.enter("setextHeadingLine"), r = l, o(l)) : n(l);
  }
  function o(l) {
    return e.enter("setextHeadingLineSequence"), a(l);
  }
  function a(l) {
    return l === r ? (e.consume(l), a) : (e.exit("setextHeadingLineSequence"), b1(l) ? fw(e, c, "lineSuffix")(l) : c(l));
  }
  function c(l) {
    return l === null || af(l) ? (e.exit("setextHeadingLine"), t(l)) : n(l);
  }
}
var y1s,
  qSf = W({
    "setext-underline.js"() {
      I(), G6(), tE(), y1s = {
        name: "setextUnderline",
        resolveTo: jSf,
        tokenize: VSf
      };
    }
  });
function zSf() {
  return {
    document: {
      91: {
        name: "gfmFootnoteDefinition",
        tokenize: ZSf,
        continuation: {
          tokenize: QSf
        },
        exit: JSf
      }
    },
    text: {
      91: {
        name: "gfmFootnoteCall",
        tokenize: XSf
      },
      93: {
        name: "gfmPotentialFootnoteCall",
        add: "after",
        tokenize: KSf,
        resolveTo: YSf
      }
    }
  };
}
function KSf(e, t, n) {
  const i = this;
  let r = i.events.length;
  const s = i.parser.gfmFootnotes || (i.parser.gfmFootnotes = []);
  let o;
  for (; r--;) {
    const c = i.events[r][1];
    if (c.type === "labelImage") {
      o = c;
      break;
    }
    if (c.type === "gfmFootnoteCall" || c.type === "labelLink" || c.type === "label" || c.type === "image" || c.type === "link") break;
  }
  return a;
  function a(c) {
    if (!o || !o._balanced) return n(c);
    const l = z0e(i.sliceSerialize({
      start: o.end,
      end: i.now()
    }));
    return l.codePointAt(0) !== 94 || !s.includes(l.slice(1)) ? n(c) : (e.enter("gfmFootnoteCallLabelMarker"), e.consume(c), e.exit("gfmFootnoteCallLabelMarker"), t(c));
  }
}
function YSf(e, t) {
  let n = e.length,
    i;
  for (; n--;) if (e[n][1].type === "labelImage" && e[n][0] === "enter") {
    i = e[n][1];
    break;
  }
  e[n + 1][1].type = "data", e[n + 3][1].type = "gfmFootnoteCallLabelMarker";
  const r = {
      type: "gfmFootnoteCall",
      start: Object.assign({}, e[n + 3][1].start),
      end: Object.assign({}, e[e.length - 1][1].end)
    },
    s = {
      type: "gfmFootnoteCallMarker",
      start: Object.assign({}, e[n + 3][1].end),
      end: Object.assign({}, e[n + 3][1].end)
    };
  s.end.column++, s.end.offset++, s.end._bufferIndex++;
  const o = {
      type: "gfmFootnoteCallString",
      start: Object.assign({}, s.end),
      end: Object.assign({}, e[e.length - 1][1].start)
    },
    a = {
      type: "chunkString",
      contentType: "string",
      start: Object.assign({}, o.start),
      end: Object.assign({}, o.end)
    },
    c = [e[n + 1], e[n + 2], ["enter", r, t], e[n + 3], e[n + 4], ["enter", s, t], ["exit", s, t], ["enter", o, t], ["enter", a, t], ["exit", a, t], ["exit", o, t], e[e.length - 2], e[e.length - 1], ["exit", r, t]];
  return e.splice(n, e.length - n + 1, ...c), e;
}