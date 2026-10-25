var jDh,
  rO1 = L({
    "splice-buffer.js"() {
      E(), jDh = class {
        constructor(t) {
          this.left = t ? [...t] : [], this.right = [];
        }
        get(t) {
          if (t < 0 || t >= this.left.length + this.right.length) throw new RangeError("Cannot access index `" + t + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
          return t < this.left.length ? this.left[t] : this.right[this.right.length - t + this.left.length - 1];
        }
        get length() {
          return this.left.length + this.right.length;
        }
        shift() {
          return this.setCursor(0), this.right.pop();
        }
        slice(t, e) {
          const n = e ?? Number.POSITIVE_INFINITY;
          return n < this.left.length ? this.left.slice(t, n) : t > this.left.length ? this.right.slice(this.right.length - n + this.left.length, this.right.length - t + this.left.length).reverse() : this.left.slice(t).concat(this.right.slice(this.right.length - n + this.left.length).reverse());
        }
        splice(t, e, n) {
          const i = e || 0;
          this.setCursor(Math.trunc(t));
          const r = this.right.splice(this.right.length - i, Number.POSITIVE_INFINITY);
          return n && gmi(this.left, n), r.reverse();
        }
        pop() {
          return this.setCursor(Number.POSITIVE_INFINITY), this.left.pop();
        }
        push(t) {
          this.setCursor(Number.POSITIVE_INFINITY), this.left.push(t);
        }
        pushMany(t) {
          this.setCursor(Number.POSITIVE_INFINITY), gmi(this.left, t);
        }
        unshift(t) {
          this.setCursor(0), this.right.push(t);
        }
        unshiftMany(t) {
          this.setCursor(0), gmi(this.right, t.reverse());
        }
        setCursor(t) {
          if (!(t === this.left.length || t > this.left.length && this.right.length === 0 || t < 0 && this.left.length === 0)) if (t < this.left.length) {
            const e = this.left.splice(t, Number.POSITIVE_INFINITY);
            gmi(this.right, e.reverse());
          } else {
            const e = this.right.splice(this.left.length + this.right.length - t, Number.POSITIVE_INFINITY);
            gmi(this.left, e.reverse());
          }
        }
      };
    }
  });
function $Dh(t) {
  const e = {};
  let n = -1,
    i,
    r,
    s,
    o,
    a,
    l,
    c;
  const u = new jDh(t);
  for (; ++n < u.length;) {
    for (; n in e;) n = e[n];
    if (i = u.get(n), n && i[1].type === "chunkFlow" && u.get(n - 1)[1].type === "listItemPrefix" && (l = i[1]._tokenizer.events, s = 0, s < l.length && l[s][1].type === "lineEndingBlank" && (s += 2), s < l.length && l[s][1].type === "content")) for (; ++s < l.length && l[s][1].type !== "content";) l[s][1].type === "chunkText" && (l[s][1]._isInFirstContentOfListItem = !0, s++);
    if (i[0] === "enter") i[1].contentType && (Object.assign(e, sO1(u, n)), n = e[n], c = !0);else if (i[1]._container) {
      for (s = n, r = void 0; s--;) if (o = u.get(s), o[1].type === "lineEnding" || o[1].type === "lineEndingBlank") o[0] === "enter" && (r && (u.get(r)[1].type = "lineEndingBlank"), o[1].type = "lineEnding", r = s);else if (!(o[1].type === "linePrefix" || o[1].type === "listItemIndent")) break;
      r && (i[1].end = {
        ...u.get(r)[1].start
      }, a = u.slice(r, n), a.unshift(i), u.splice(r, n - r + 1, a));
    }
  }
  return q0e(t, 0, Number.POSITIVE_INFINITY, u.slice(0)), !c;
}
function sO1(t, e) {
  const n = t.get(e)[1],
    i = t.get(e)[2];
  let r = e - 1;
  const s = [];
  let o = n._tokenizer;
  o || (o = i.parser[n.contentType](n.start), n._contentTypeTextTrailing && (o._contentTypeTextTrailing = !0));
  const a = o.events,
    l = [],
    c = {};
  let u,
    d,
    h = -1,
    p = n,
    f = 0,
    g = 0;
  const _ = [g];
  for (; p;) {
    for (; t.get(++r)[1] !== p;);
    s.push(r), p._tokenizer || (u = i.sliceStream(p), p.next || u.push(null), d && o.defineSkip(p.start), p._isInFirstContentOfListItem && (o._gfmTasklistFirstContentOfListItem = !0), o.write(u), p._isInFirstContentOfListItem && (o._gfmTasklistFirstContentOfListItem = void 0)), d = p, p = p.next;
  }
  for (p = n; ++h < a.length;) a[h][0] === "exit" && a[h - 1][0] === "enter" && a[h][1].type === a[h - 1][1].type && a[h][1].start.line !== a[h][1].end.line && (g = h + 1, _.push(g), p._tokenizer = void 0, p.previous = void 0, p = p.next);
  for (o.events = [], p ? (p._tokenizer = void 0, p.previous = void 0) : _.pop(), h = _.length; h--;) {
    const b = a.slice(_[h], _[h + 1]),
      y = s.pop();
    l.push([y, y + b.length - 1]), t.splice(y, 2, b);
  }
  for (l.reverse(), h = -1; ++h < l.length;) c[f + l[h][0]] = f + l[h][1], f += l[h][1] - l[h][0] - 1;
  return c;
}
var HDh = L({
  "index.js"() {
    E(), mkt(), rO1();
  }
});
function oO1(t) {
  return $Dh(t), t;
}
function aO1(t, e) {
  let n;
  return i;
  function i(a) {
    return t.enter("content"), n = t.enter("chunkContent", {
      contentType: "content"
    }), r(a);
  }
  function r(a) {
    return a === null ? s(a) : N_(a) ? t.check(GDh, o, s)(a) : (t.consume(a), r);
  }
  function s(a) {
    return t.exit("chunkContent"), t.exit("content"), e(a);
  }
  function o(a) {
    return t.consume(a), t.exit("chunkContent"), n.next = t.enter("chunkContent", {
      contentType: "content",
      previous: n
    }), n = n.next, r;
  }
}
function lO1(t, e, n) {
  const i = this;
  return r;
  function r(o) {
    return t.exit("chunkContent"), t.enter("lineEnding"), t.consume(o), t.exit("lineEnding"), uT(t, s, "linePrefix");
  }
  function s(o) {
    if (o === null || N_(o)) return n(o);
    const a = i.events[i.events.length - 1];
    return !i.parser.constructs.disable.null.includes("codeIndented") && a && a[1].type === "linePrefix" && a[2].sliceSerialize(a[1], !0).length >= 4 ? e(o) : t.interrupt(i.parser.constructs.flow, n, e)(o);
  }
}
var WDh,
  GDh,
  cO1 = L({
    "content.js"() {
      E(), HW(), mR(), HDh(), WDh = {
        resolve: oO1,
        tokenize: aO1
      }, GDh = {
        partial: !0,
        tokenize: lO1
      };
    }
  });
function qDh(t, e, n, i, r, s, o, a, l) {
  const c = l || Number.POSITIVE_INFINITY;
  let u = 0;
  return d;
  function d(b) {
    return b === 60 ? (t.enter(i), t.enter(r), t.enter(s), t.consume(b), t.exit(s), h) : b === null || b === 32 || b === 41 || I6r(b) ? n(b) : (t.enter(i), t.enter(o), t.enter(a), t.enter("chunkString", {
      contentType: "string"
    }), g(b));
  }
  function h(b) {
    return b === 62 ? (t.enter(s), t.consume(b), t.exit(s), t.exit(r), t.exit(i), e) : (t.enter(a), t.enter("chunkString", {
      contentType: "string"
    }), p(b));
  }
  function p(b) {
    return b === 62 ? (t.exit("chunkString"), t.exit(a), h(b)) : b === null || b === 60 || N_(b) ? n(b) : (t.consume(b), b === 92 ? f : p);
  }
  function f(b) {
    return b === 60 || b === 62 || b === 92 ? (t.consume(b), p) : p(b);
  }
  function g(b) {
    return !u && (b === null || b === 41 || q6(b)) ? (t.exit("chunkString"), t.exit(a), t.exit(o), t.exit(i), e(b)) : u < c && b === 40 ? (t.consume(b), u++, g) : b === 41 ? (t.consume(b), u--, g) : b === null || b === 32 || b === 40 || I6r(b) ? n(b) : (t.consume(b), b === 92 ? _ : g);
  }
  function _(b) {
    return b === 40 || b === 41 || b === 92 ? (t.consume(b), g) : g(b);
  }
}
var zDh = L({
  "index.js"() {
    E(), mR();
  }
});
function VDh(t, e, n, i, r, s) {
  const o = this;
  let a = 0,
    l;
  return c;
  function c(p) {
    return t.enter(i), t.enter(r), t.consume(p), t.exit(r), t.enter(s), u;
  }
  function u(p) {
    return a > 999 || p === null || p === 91 || p === 93 && !l || p === 94 && !a && "_hiddenFootnoteSupport" in o.parser.constructs ? n(p) : p === 93 ? (t.exit(s), t.enter(r), t.consume(p), t.exit(r), t.exit(i), e) : N_(p) ? (t.enter("lineEnding"), t.consume(p), t.exit("lineEnding"), u) : (t.enter("chunkString", {
      contentType: "string"
    }), d(p));
  }
  function d(p) {
    return p === null || p === 91 || p === 93 || N_(p) || a++ > 999 ? (t.exit("chunkString"), u(p)) : (t.consume(p), l || (l = !Bx(p)), p === 92 ? h : d);
  }
  function h(p) {
    return p === 91 || p === 92 || p === 93 ? (t.consume(p), a++, d) : d(p);
  }
}
var KDh = L({
  "index.js"() {
    E(), mR();
  }
});
function YDh(t, e, n, i, r, s) {
  let o;
  return a;
  function a(h) {
    return h === 34 || h === 39 || h === 40 ? (t.enter(i), t.enter(r), t.consume(h), t.exit(r), o = h === 40 ? 41 : h, l) : n(h);
  }
  function l(h) {
    return h === o ? (t.enter(r), t.consume(h), t.exit(r), t.exit(i), e) : (t.enter(s), c(h));
  }
  function c(h) {
    return h === o ? (t.exit(s), l(o)) : h === null ? n(h) : N_(h) ? (t.enter("lineEnding"), t.consume(h), t.exit("lineEnding"), uT(t, c, "linePrefix")) : (t.enter("chunkString", {
      contentType: "string"
    }), u(h));
  }
  function u(h) {
    return h === o || h === null || N_(h) ? (t.exit("chunkString"), c(h)) : (t.consume(h), h === 92 ? d : u);
  }
  function d(h) {
    return h === o || h === 92 ? (t.consume(h), u) : u(h);
  }
}
var XDh = L({
  "index.js"() {
    E(), HW(), mR();
  }
});
function vmi(t, e) {
  let n;
  return i;
  function i(r) {
    return N_(r) ? (t.enter("lineEnding"), t.consume(r), t.exit("lineEnding"), n = !0, i) : Bx(r) ? uT(t, i, n ? "linePrefix" : "lineSuffix")(r) : e(r);
  }
}
var QDh = L({
  "index.js"() {
    E(), HW(), mR();
  }
});
function uO1(t, e, n) {
  const i = this;
  let r;
  return s;
  function s(p) {
    return t.enter("definition"), o(p);
  }
  function o(p) {
    return VDh.call(i, t, a, n, "definitionLabel", "definitionLabelMarker", "definitionLabelString")(p);
  }
  function a(p) {
    return r = m5e(i.sliceSerialize(i.events[i.events.length - 1][1]).slice(1, -1)), p === 58 ? (t.enter("definitionMarker"), t.consume(p), t.exit("definitionMarker"), l) : n(p);
  }
  function l(p) {
    return q6(p) ? vmi(t, c)(p) : c(p);
  }
  function c(p) {
    return qDh(t, u, n, "definitionDestination", "definitionDestinationLiteral", "definitionDestinationLiteralMarker", "definitionDestinationRaw", "definitionDestinationString")(p);
  }
  function u(p) {
    return t.attempt(JDh, d, d)(p);
  }
  function d(p) {
    return Bx(p) ? uT(t, h, "whitespace")(p) : h(p);
  }
  function h(p) {
    return p === null || N_(p) ? (t.exit("definition"), i.parser.defined.push(r), e(p)) : n(p);
  }
}
function dO1(t, e, n) {
  return i;
  function i(a) {
    return q6(a) ? vmi(t, r)(a) : n(a);
  }
  function r(a) {
    return YDh(t, s, n, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(a);
  }
  function s(a) {
    return Bx(a) ? uT(t, o, "whitespace")(a) : o(a);
  }
  function o(a) {
    return a === null || N_(a) ? e(a) : n(a);
  }
}
var ZDh,
  JDh,
  hO1 = L({
    "definition.js"() {
      E(), zDh(), KDh(), HW(), XDh(), QDh(), mR(), mmi(), ZDh = {
        name: "definition",
        tokenize: uO1
      }, JDh = {
        partial: !0,
        tokenize: dO1
      };
    }
  });
function pO1(t, e, n) {
  return i;
  function i(s) {
    return t.enter("hardBreakEscape"), t.consume(s), r;
  }
  function r(s) {
    return N_(s) ? (t.exit("hardBreakEscape"), e(s)) : n(s);
  }
}
var e3h,
  mO1 = L({
    "hard-break-escape.js"() {
      E(), mR(), e3h = {
        name: "hardBreakEscape",
        tokenize: pO1
      };
    }
  });
function fO1(t, e) {
  let n = t.length - 2,
    i = 3,
    r,
    s;
  return t[i][1].type === "whitespace" && (i += 2), n - 2 > i && t[n][1].type === "whitespace" && (n -= 2), t[n][1].type === "atxHeadingSequence" && (i === n - 1 || n - 4 > i && t[n - 2][1].type === "whitespace") && (n -= i + 1 === n ? 2 : 4), n > i && (r = {
    type: "atxHeadingText",
    start: t[i][1].start,
    end: t[n][1].end
  }, s = {
    type: "chunkText",
    start: t[i][1].start,
    end: t[n][1].end,
    contentType: "text"
  }, q0e(t, i, n - i + 1, [["enter", r, e], ["enter", s, e], ["exit", s, e], ["exit", r, e]])), t;
}
function gO1(t, e, n) {
  let i = 0;
  return r;
  function r(u) {
    return t.enter("atxHeading"), s(u);
  }
  function s(u) {
    return t.enter("atxHeadingSequence"), o(u);
  }
  function o(u) {
    return u === 35 && i++ < 6 ? (t.consume(u), o) : u === null || q6(u) ? (t.exit("atxHeadingSequence"), a(u)) : n(u);
  }
  function a(u) {
    return u === 35 ? (t.enter("atxHeadingSequence"), l(u)) : u === null || N_(u) ? (t.exit("atxHeading"), e(u)) : Bx(u) ? uT(t, a, "whitespace")(u) : (t.enter("atxHeadingText"), c(u));
  }
  function l(u) {
    return u === 35 ? (t.consume(u), l) : (t.exit("atxHeadingSequence"), a(u));
  }
  function c(u) {
    return u === null || u === 35 || q6(u) ? (t.exit("atxHeadingText"), a(u)) : (t.consume(u), c);
  }
}
var t3h,
  vO1 = L({
    "heading-atx.js"() {
      E(), HW(), mR(), mkt(), t3h = {
        name: "headingAtx",
        resolve: fO1,
        tokenize: gO1
      };
    }
  }),
  F6r,
  Xpa,
  n3h = L({
    "index.js"() {
      E(), F6r = ["address", "article", "aside", "base", "basefont", "blockquote", "body", "caption", "center", "col", "colgroup", "dd", "details", "dialog", "dir", "div", "dl", "dt", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hr", "html", "iframe", "legend", "li", "link", "main", "menu", "menuitem", "nav", "noframes", "ol", "optgroup", "option", "p", "param", "search", "section", "summary", "table", "tbody", "td", "tfoot", "th", "thead", "title", "tr", "track", "ul"], Xpa = ["pre", "script", "style", "textarea"];
    }
  });
function _O1(t) {
  let e = t.length;
  for (; e-- && !(t[e][0] === "enter" && t[e][1].type === "htmlFlow"););
  return e > 1 && t[e - 2][1].type === "linePrefix" && (t[e][1].start = t[e - 2][1].start, t[e + 1][1].start = t[e - 2][1].start, t.splice(e - 2, 2)), t;
}
function bO1(t, e, n) {
  const i = this;
  let r, s, o, a, l;
  return c;
  function c(X) {
    return u(X);
  }
  function u(X) {
    return t.enter("htmlFlow"), t.enter("htmlFlowData"), t.consume(X), d;
  }
  function d(X) {
    return X === 33 ? (t.consume(X), h) : X === 47 ? (t.consume(X), s = !0, g) : X === 63 ? (t.consume(X), r = 3, i.interrupt ? e : G) : zoe(X) ? (t.consume(X), o = String.fromCharCode(X), _) : n(X);
  }
  function h(X) {
    return X === 45 ? (t.consume(X), r = 2, p) : X === 91 ? (t.consume(X), r = 5, a = 0, f) : zoe(X) ? (t.consume(X), r = 4, i.interrupt ? e : G) : n(X);
  }
  function p(X) {
    return X === 45 ? (t.consume(X), i.interrupt ? e : G) : n(X);
  }
  function f(X) {
    const ee = "CDATA[";
    return X === ee.charCodeAt(a++) ? (t.consume(X), a === ee.length ? i.interrupt ? e : O : f) : n(X);
  }
  function g(X) {
    return zoe(X) ? (t.consume(X), o = String.fromCharCode(X), _) : n(X);
  }
  function _(X) {
    if (X === null || X === 47 || X === 62 || q6(X)) {
      const ee = X === 47,
        te = o.toLowerCase();
      return !ee && !s && Xpa.includes(te) ? (r = 1, i.interrupt ? e(X) : O(X)) : F6r.includes(o.toLowerCase()) ? (r = 6, ee ? (t.consume(X), b) : i.interrupt ? e(X) : O(X)) : (r = 7, i.interrupt && !i.parser.lazy[i.now().line] ? n(X) : s ? y(X) : S(X));
    }
    return X === 45 || yne(X) ? (t.consume(X), o += String.fromCharCode(X), _) : n(X);
  }
  function b(X) {
    return X === 62 ? (t.consume(X), i.interrupt ? e : O) : n(X);
  }
  function y(X) {
    return Bx(X) ? (t.consume(X), y) : M(X);
  }
  function S(X) {
    return X === 47 ? (t.consume(X), M) : X === 58 || X === 95 || zoe(X) ? (t.consume(X), k) : Bx(X) ? (t.consume(X), S) : M(X);
  }
  function k(X) {
    return X === 45 || X === 46 || X === 58 || X === 95 || yne(X) ? (t.consume(X), k) : w(X);
  }
  function w(X) {
    return X === 61 ? (t.consume(X), T) : Bx(X) ? (t.consume(X), w) : S(X);
  }
  function T(X) {
    return X === null || X === 60 || X === 61 || X === 62 || X === 96 ? n(X) : X === 34 || X === 39 ? (t.consume(X), l = X, I) : Bx(X) ? (t.consume(X), T) : A(X);
  }
  function I(X) {
    return X === l ? (t.consume(X), l = null, P) : X === null || N_(X) ? n(X) : (t.consume(X), I);
  }
  function A(X) {
    return X === null || X === 34 || X === 39 || X === 47 || X === 60 || X === 61 || X === 62 || X === 96 || q6(X) ? w(X) : (t.consume(X), A);
  }
  function P(X) {
    return X === 47 || X === 62 || Bx(X) ? S(X) : n(X);
  }
  function M(X) {
    return X === 62 ? (t.consume(X), N) : n(X);
  }
  function N(X) {
    return X === null || N_(X) ? O(X) : Bx(X) ? (t.consume(X), N) : n(X);
  }
  function O(X) {
    return X === 45 && r === 2 ? (t.consume(X), H) : X === 60 && r === 1 ? (t.consume(X), W) : X === 62 && r === 4 ? (t.consume(X), Y) : X === 63 && r === 3 ? (t.consume(X), G) : X === 93 && r === 5 ? (t.consume(X), K) : N_(X) && (r === 6 || r === 7) ? (t.exit("htmlFlowData"), t.check(r3h, Q, U)(X)) : X === null || N_(X) ? (t.exit("htmlFlowData"), U(X)) : (t.consume(X), O);
  }
  function U(X) {
    return t.check(s3h, j, Q)(X);
  }
  function j(X) {
    return t.enter("lineEnding"), t.consume(X), t.exit("lineEnding"), $;
  }
  function $(X) {
    return X === null || N_(X) ? U(X) : (t.enter("htmlFlowData"), O(X));
  }
  function H(X) {
    return X === 45 ? (t.consume(X), G) : O(X);
  }
  function W(X) {
    return X === 47 ? (t.consume(X), o = "", z) : O(X);
  }
  function z(X) {
    if (X === 62) {
      const ee = o.toLowerCase();
      return Xpa.includes(ee) ? (t.consume(X), Y) : O(X);
    }
    return zoe(X) && o.length < 8 ? (t.consume(X), o += String.fromCharCode(X), z) : O(X);
  }
  function K(X) {
    return X === 93 ? (t.consume(X), G) : O(X);
  }
  function G(X) {
    return X === 62 ? (t.consume(X), Y) : X === 45 && r === 2 ? (t.consume(X), G) : O(X);
  }
  function Y(X) {
    return X === null || N_(X) ? (t.exit("htmlFlowData"), Q(X)) : (t.consume(X), Y);
  }
  function Q(X) {
    return t.exit("htmlFlow"), e(X);
  }
}
function yO1(t, e, n) {
  const i = this;
  return r;
  function r(o) {
    return N_(o) ? (t.enter("lineEnding"), t.consume(o), t.exit("lineEnding"), s) : n(o);
  }
  function s(o) {
    return i.parser.lazy[i.now().line] ? n(o) : e(o);
  }
}
function SO1(t, e, n) {
  return i;
  function i(r) {
    return t.enter("lineEnding"), t.consume(r), t.exit("lineEnding"), t.attempt(gSn, e, n);
  }
}
var i3h,
  r3h,
  s3h,
  kO1 = L({
    "html-flow.js"() {
      E(), mR(), n3h(), L6r(), i3h = {
        concrete: !0,
        name: "htmlFlow",
        resolveTo: _O1,
        tokenize: bO1
      }, r3h = {
        partial: !0,
        tokenize: SO1
      }, s3h = {
        partial: !0,
        tokenize: yO1
      };
    }
  });
function wO1(t, e, n) {
  const i = this;
  let r, s, o;
  return a;
  function a(G) {
    return t.enter("htmlText"), t.enter("htmlTextData"), t.consume(G), l;
  }
  function l(G) {
    return G === 33 ? (t.consume(G), c) : G === 47 ? (t.consume(G), w) : G === 63 ? (t.consume(G), S) : zoe(G) ? (t.consume(G), A) : n(G);
  }
  function c(G) {
    return G === 45 ? (t.consume(G), u) : G === 91 ? (t.consume(G), s = 0, f) : zoe(G) ? (t.consume(G), y) : n(G);
  }
  function u(G) {
    return G === 45 ? (t.consume(G), p) : n(G);
  }
  function d(G) {
    return G === null ? n(G) : G === 45 ? (t.consume(G), h) : N_(G) ? (o = d, W(G)) : (t.consume(G), d);
  }
  function h(G) {
    return G === 45 ? (t.consume(G), p) : d(G);
  }
  function p(G) {
    return G === 62 ? H(G) : G === 45 ? h(G) : d(G);
  }
  function f(G) {
    const Y = "CDATA[";
    return G === Y.charCodeAt(s++) ? (t.consume(G), s === Y.length ? g : f) : n(G);
  }
  function g(G) {
    return G === null ? n(G) : G === 93 ? (t.consume(G), _) : N_(G) ? (o = g, W(G)) : (t.consume(G), g);
  }
  function _(G) {
    return G === 93 ? (t.consume(G), b) : g(G);
  }
  function b(G) {
    return G === 62 ? H(G) : G === 93 ? (t.consume(G), b) : g(G);
  }
  function y(G) {
    return G === null || G === 62 ? H(G) : N_(G) ? (o = y, W(G)) : (t.consume(G), y);
  }
  function S(G) {
    return G === null ? n(G) : G === 63 ? (t.consume(G), k) : N_(G) ? (o = S, W(G)) : (t.consume(G), S);
  }
  function k(G) {
    return G === 62 ? H(G) : S(G);
  }
  function w(G) {
    return zoe(G) ? (t.consume(G), T) : n(G);
  }
  function T(G) {
    return G === 45 || yne(G) ? (t.consume(G), T) : I(G);
  }
  function I(G) {
    return N_(G) ? (o = I, W(G)) : Bx(G) ? (t.consume(G), I) : H(G);
  }
  function A(G) {
    return G === 45 || yne(G) ? (t.consume(G), A) : G === 47 || G === 62 || q6(G) ? P(G) : n(G);
  }
  function P(G) {
    return G === 47 ? (t.consume(G), H) : G === 58 || G === 95 || zoe(G) ? (t.consume(G), M) : N_(G) ? (o = P, W(G)) : Bx(G) ? (t.consume(G), P) : H(G);
  }
  function M(G) {
    return G === 45 || G === 46 || G === 58 || G === 95 || yne(G) ? (t.consume(G), M) : N(G);
  }
  function N(G) {
    return G === 61 ? (t.consume(G), O) : N_(G) ? (o = N, W(G)) : Bx(G) ? (t.consume(G), N) : P(G);
  }
  function O(G) {
    return G === null || G === 60 || G === 61 || G === 62 || G === 96 ? n(G) : G === 34 || G === 39 ? (t.consume(G), r = G, U) : N_(G) ? (o = O, W(G)) : Bx(G) ? (t.consume(G), O) : (t.consume(G), j);
  }
  function U(G) {
    return G === r ? (t.consume(G), r = void 0, $) : G === null ? n(G) : N_(G) ? (o = U, W(G)) : (t.consume(G), U);
  }
  function j(G) {
    return G === null || G === 34 || G === 39 || G === 60 || G === 61 || G === 96 ? n(G) : G === 47 || G === 62 || q6(G) ? P(G) : (t.consume(G), j);
  }
  function $(G) {
    return G === 47 || G === 62 || q6(G) ? P(G) : n(G);
  }
  function H(G) {
    return G === 62 ? (t.consume(G), t.exit("htmlTextData"), t.exit("htmlText"), e) : n(G);
  }
  function W(G) {
    return t.exit("htmlTextData"), t.enter("lineEnding"), t.consume(G), t.exit("lineEnding"), z;
  }
  function z(G) {
    return Bx(G) ? uT(t, K, "linePrefix", i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(G) : K(G);
  }
  function K(G) {
    return t.enter("htmlTextData"), o(G);
  }
}
var o3h,
  CO1 = L({
    "html-text.js"() {
      E(), HW(), mR(), o3h = {
        name: "htmlText",
        tokenize: wO1
      };
    }
  });
function TO1(t) {
  let e = -1;
  const n = [];
  for (; ++e < t.length;) {
    const i = t[e][1];
    if (n.push(t[e]), i.type === "labelImage" || i.type === "labelLink" || i.type === "labelEnd") {
      const r = i.type === "labelImage" ? 4 : 2;
      i.type = "data", e += r;
    }
  }
  return t.length !== n.length && q0e(t, 0, t.length, n), t;
}
function EO1(t, e) {
  let n = t.length,
    i = 0,
    r,
    s,
    o,
    a;
  for (; n--;) if (r = t[n][1], s) {
    if (r.type === "link" || r.type === "labelLink" && r._inactive) break;
    t[n][0] === "enter" && r.type === "labelLink" && (r._inactive = !0);
  } else if (o) {
    if (t[n][0] === "enter" && (r.type === "labelImage" || r.type === "labelLink") && !r._balanced && (s = n, r.type !== "labelLink")) {
      i = 2;
      break;
    }
  } else r.type === "labelEnd" && (o = n);
  const l = {
      type: t[s][1].type === "labelLink" ? "link" : "image",
      start: {
        ...t[s][1].start
      },
      end: {
        ...t[t.length - 1][1].end
      }
    },
    c = {
      type: "label",
      start: {
        ...t[s][1].start
      },
      end: {
        ...t[o][1].end
      }
    },
    u = {
      type: "labelText",
      start: {
        ...t[s + i + 2][1].end
      },
      end: {
        ...t[o - 2][1].start
      }
    };
  return a = [["enter", l, e], ["enter", c, e]], a = n2e(a, t.slice(s + 1, s + i + 3)), a = n2e(a, [["enter", u, e]]), a = n2e(a, M6r(e.parser.constructs.insideSpan.null, t.slice(s + i + 4, o - 3), e)), a = n2e(a, [["exit", u, e], t[o - 2], t[o - 1], ["exit", c, e]]), a = n2e(a, t.slice(o + 1)), a = n2e(a, [["exit", l, e]]), q0e(t, s, t.length, a), t;
}
function IO1(t, e, n) {
  const i = this;
  let r = i.events.length,
    s,
    o;
  for (; r--;) if ((i.events[r][1].type === "labelImage" || i.events[r][1].type === "labelLink") && !i.events[r][1]._balanced) {
    s = i.events[r][1];
    break;
  }
  return a;
  function a(h) {
    return s ? s._inactive ? d(h) : (o = i.parser.defined.includes(m5e(i.sliceSerialize({
      start: s.end,
      end: i.now()
    }))), t.enter("labelEnd"), t.enter("labelMarker"), t.consume(h), t.exit("labelMarker"), t.exit("labelEnd"), l) : n(h);
  }
  function l(h) {
    return h === 40 ? t.attempt(a3h, u, o ? u : d)(h) : h === 91 ? t.attempt(l3h, u, o ? c : d)(h) : o ? u(h) : d(h);
  }
  function c(h) {
    return t.attempt(c3h, u, d)(h);
  }
  function u(h) {
    return e(h);
  }
  function d(h) {
    return s._balanced = !0, n(h);
  }
}
function xO1(t, e, n) {
  return i;
  function i(d) {
    return t.enter("resource"), t.enter("resourceMarker"), t.consume(d), t.exit("resourceMarker"), r;
  }
  function r(d) {
    return q6(d) ? vmi(t, s)(d) : s(d);
  }
  function s(d) {
    return d === 41 ? u(d) : qDh(t, o, a, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(d);
  }
  function o(d) {
    return q6(d) ? vmi(t, l)(d) : u(d);
  }
  function a(d) {
    return n(d);
  }
  function l(d) {
    return d === 34 || d === 39 || d === 40 ? YDh(t, c, n, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(d) : u(d);
  }
  function c(d) {
    return q6(d) ? vmi(t, u)(d) : u(d);
  }
  function u(d) {
    return d === 41 ? (t.enter("resourceMarker"), t.consume(d), t.exit("resourceMarker"), t.exit("resource"), e) : n(d);
  }
}
function AO1(t, e, n) {
  const i = this;
  return r;
  function r(a) {
    return VDh.call(i, t, s, o, "reference", "referenceMarker", "referenceString")(a);
  }
  function s(a) {
    return i.parser.defined.includes(m5e(i.sliceSerialize(i.events[i.events.length - 1][1]).slice(1, -1))) ? e(a) : n(a);
  }
  function o(a) {
    return n(a);
  }
}
function RO1(t, e, n) {
  return i;
  function i(s) {
    return t.enter("reference"), t.enter("referenceMarker"), t.consume(s), t.exit("referenceMarker"), r;
  }
  function r(s) {
    return s === 93 ? (t.enter("referenceMarker"), t.consume(s), t.exit("referenceMarker"), t.exit("reference"), e) : n(s);
  }
}
var B6r,
  a3h,
  l3h,
  c3h,
  Qpa = L({
    "label-end.js"() {
      E(), zDh(), KDh(), XDh(), QDh(), mR(), mkt(), mmi(), D6r(), B6r = {
        name: "labelEnd",
        resolveAll: TO1,
        resolveTo: EO1,
        tokenize: IO1
      }, a3h = {
        tokenize: xO1
      }, l3h = {
        tokenize: AO1
      }, c3h = {
        tokenize: RO1
      };
    }
  });
function PO1(t, e, n) {
  const i = this;
  return r;
  function r(a) {
    return t.enter("labelImage"), t.enter("labelImageMarker"), t.consume(a), t.exit("labelImageMarker"), s;
  }
  function s(a) {
    return a === 91 ? (t.enter("labelMarker"), t.consume(a), t.exit("labelMarker"), t.exit("labelImage"), o) : n(a);
  }
  function o(a) {
    return a === 94 && "_hiddenFootnoteSupport" in i.parser.constructs ? n(a) : e(a);
  }
}
var u3h,
  MO1 = L({
    "label-start-image.js"() {
      E(), Qpa(), u3h = {
        name: "labelStartImage",
        resolveAll: B6r.resolveAll,
        tokenize: PO1
      };
    }
  });
function DO1(t, e, n) {
  const i = this;
  return r;
  function r(o) {
    return t.enter("labelLink"), t.enter("labelMarker"), t.consume(o), t.exit("labelMarker"), t.exit("labelLink"), s;
  }
  function s(o) {
    return o === 94 && "_hiddenFootnoteSupport" in i.parser.constructs ? n(o) : e(o);
  }
}
var d3h,
  NO1 = L({
    "label-start-link.js"() {
      E(), Qpa(), d3h = {
        name: "labelStartLink",
        resolveAll: B6r.resolveAll,
        tokenize: DO1
      };
    }
  });
function LO1(t, e) {
  return n;
  function n(i) {
    return t.enter("lineEnding"), t.consume(i), t.exit("lineEnding"), uT(t, e, "linePrefix");
  }
}
var U6r,
  OO1 = L({
    "line-ending.js"() {
      E(), HW(), U6r = {
        name: "lineEnding",
        tokenize: LO1
      };
    }
  });
function FO1(t, e, n) {
  let i = 0,
    r;
  return s;
  function s(c) {
    return t.enter("thematicBreak"), o(c);
  }
  function o(c) {
    return r = c, a(c);
  }
  function a(c) {
    return c === r ? (t.enter("thematicBreakSequence"), l(c)) : i >= 3 && (c === null || N_(c)) ? (t.exit("thematicBreak"), e(c)) : n(c);
  }
  function l(c) {
    return c === r ? (t.consume(c), i++, l) : (t.exit("thematicBreakSequence"), Bx(c) ? uT(t, a, "whitespace")(c) : a(c));
  }
}
var _mi,
  h3h = L({
    "thematic-break.js"() {
      E(), HW(), mR(), _mi = {
        name: "thematicBreak",
        tokenize: FO1
      };
    }
  });
function BO1(t, e, n) {
  const i = this,
    r = i.events[i.events.length - 1];
  let s = r && r[1].type === "linePrefix" ? r[2].sliceSerialize(r[1], !0).length : 0,
    o = 0;
  return a;
  function a(p) {
    const f = i.containerState.type || (p === 42 || p === 43 || p === 45 ? "listUnordered" : "listOrdered");
    if (f === "listUnordered" ? !i.containerState.marker || p === i.containerState.marker : x6r(p)) {
      if (i.containerState.type || (i.containerState.type = f, t.enter(f, {
        _container: !0
      })), f === "listUnordered") return t.enter("listItemPrefix"), p === 42 || p === 45 ? t.check(_mi, n, c)(p) : c(p);
      if (!i.interrupt || p === 49) return t.enter("listItemPrefix"), t.enter("listItemValue"), l(p);
    }
    return n(p);
  }
  function l(p) {
    return x6r(p) && ++o < 10 ? (t.consume(p), l) : (!i.interrupt || o < 2) && (i.containerState.marker ? p === i.containerState.marker : p === 41 || p === 46) ? (t.exit("listItemValue"), c(p)) : n(p);
  }
  function c(p) {
    return t.enter("listItemMarker"), t.consume(p), t.exit("listItemMarker"), i.containerState.marker = i.containerState.marker || p, t.check(gSn, i.interrupt ? n : u, t.attempt(p3h, h, d));
  }
  function u(p) {
    return i.containerState.initialBlankLine = !0, s++, h(p);
  }
  function d(p) {
    return Bx(p) ? (t.enter("listItemPrefixWhitespace"), t.consume(p), t.exit("listItemPrefixWhitespace"), h) : n(p);
  }
  function h(p) {
    return i.containerState.size = s + i.sliceSerialize(t.exit("listItemPrefix"), !0).length, e(p);
  }
}
function UO1(t, e, n) {
  const i = this;
  return i.containerState._closeFlow = void 0, t.check(gSn, r, s);
  function r(a) {
    return i.containerState.furtherBlankLines = i.containerState.furtherBlankLines || i.containerState.initialBlankLine, uT(t, e, "listItemIndent", i.containerState.size + 1)(a);
  }
  function s(a) {
    return i.containerState.furtherBlankLines || !Bx(a) ? (i.containerState.furtherBlankLines = void 0, i.containerState.initialBlankLine = void 0, o(a)) : (i.containerState.furtherBlankLines = void 0, i.containerState.initialBlankLine = void 0, t.attempt(m3h, e, o)(a));
  }
  function o(a) {
    return i.containerState._closeFlow = !0, i.interrupt = void 0, uT(t, t.attempt(Mhe, e, n), "linePrefix", i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(a);
  }
}
function jO1(t, e, n) {
  const i = this;
  return uT(t, r, "listItemIndent", i.containerState.size + 1);
  function r(s) {
    const o = i.events[i.events.length - 1];
    return o && o[1].type === "listItemIndent" && o[2].sliceSerialize(o[1], !0).length === i.containerState.size ? e(s) : n(s);
  }
}
function $O1(t) {
  t.exit(this.containerState.type);
}
function HO1(t, e, n) {
  const i = this;
  return uT(t, r, "listItemPrefixWhitespace", i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5);
  function r(s) {
    const o = i.events[i.events.length - 1];
    return !Bx(s) && o && o[1].type === "listItemPrefixWhitespace" ? e(s) : n(s);
  }
}
var Mhe,
  p3h,
  m3h,
  WO1 = L({
    "list.js"() {
      E(), HW(), mR(), L6r(), h3h(), Mhe = {
        continuation: {
          tokenize: UO1
        },
        exit: $O1,
        name: "list",
        tokenize: BO1
      }, p3h = {
        partial: !0,
        tokenize: HO1
      }, m3h = {
        partial: !0,
        tokenize: jO1
      };
    }
  });
function GO1(t, e) {
  let n = t.length,
    i,
    r,
    s;
  for (; n--;) if (t[n][0] === "enter") {
    if (t[n][1].type === "content") {
      i = n;
      break;
    }
    t[n][1].type === "paragraph" && (r = n);
  } else t[n][1].type === "content" && t.splice(n, 1), !s && t[n][1].type === "definition" && (s = n);
  const o = {
    type: "setextHeading",
    start: {
      ...t[i][1].start
    },
    end: {
      ...t[t.length - 1][1].end
    }
  };
  return t[r][1].type = "setextHeadingText", s ? (t.splice(r, 0, ["enter", o, e]), t.splice(s + 1, 0, ["exit", t[i][1], e]), t[i][1].end = {
    ...t[s][1].end
  }) : t[i][1] = o, t.push(["exit", o, e]), t;
}
function qO1(t, e, n) {
  const i = this;
  let r;
  return s;
  function s(c) {
    let u = i.events.length,
      d;
    for (; u--;) if (i.events[u][1].type !== "lineEnding" && i.events[u][1].type !== "linePrefix" && i.events[u][1].type !== "content") {
      d = i.events[u][1].type === "paragraph";
      break;
    }
    return !i.parser.lazy[i.now().line] && (i.interrupt || d) ? (t.enter("setextHeadingLine"), r = c, o(c)) : n(c);
  }
  function o(c) {
    return t.enter("setextHeadingLineSequence"), a(c);
  }
  function a(c) {
    return c === r ? (t.consume(c), a) : (t.exit("setextHeadingLineSequence"), Bx(c) ? uT(t, l, "lineSuffix")(c) : l(c));
  }
  function l(c) {
    return c === null || N_(c) ? (t.exit("setextHeadingLine"), e(c)) : n(c);
  }
}
var Zpa,
  zO1 = L({
    "setext-underline.js"() {
      E(), HW(), mR(), Zpa = {
        name: "setextUnderline",
        resolveTo: GO1,
        tokenize: qO1
      };
    }
  });
function VO1() {
  return {
    document: {
      91: {
        name: "gfmFootnoteDefinition",
        tokenize: QO1,
        continuation: {
          tokenize: ZO1
        },
        exit: JO1
      }
    },
    text: {
      91: {
        name: "gfmFootnoteCall",
        tokenize: XO1
      },
      93: {
        name: "gfmPotentialFootnoteCall",
        add: "after",
        tokenize: KO1,
        resolveTo: YO1
      }
    }
  };
}
function KO1(t, e, n) {
  const i = this;
  let r = i.events.length;
  const s = i.parser.gfmFootnotes || (i.parser.gfmFootnotes = []);
  let o;
  for (; r--;) {
    const l = i.events[r][1];
    if (l.type === "labelImage") {
      o = l;
      break;
    }
    if (l.type === "gfmFootnoteCall" || l.type === "labelLink" || l.type === "label" || l.type === "image" || l.type === "link") break;
  }
  return a;
  function a(l) {
    if (!o || !o._balanced) return n(l);
    const c = m5e(i.sliceSerialize({
      start: o.end,
      end: i.now()
    }));
    return c.codePointAt(0) !== 94 || !s.includes(c.slice(1)) ? n(l) : (t.enter("gfmFootnoteCallLabelMarker"), t.consume(l), t.exit("gfmFootnoteCallLabelMarker"), e(l));
  }
}
function YO1(t, e) {
  let n = t.length,
    i;
  for (; n--;) if (t[n][1].type === "labelImage" && t[n][0] === "enter") {
    i = t[n][1];
    break;
  }
  t[n + 1][1].type = "data", t[n + 3][1].type = "gfmFootnoteCallLabelMarker";
  const r = {
      type: "gfmFootnoteCall",
      start: Object.assign({}, t[n + 3][1].start),
      end: Object.assign({}, t[t.length - 1][1].end)
    },
    s = {
      type: "gfmFootnoteCallMarker",
      start: Object.assign({}, t[n + 3][1].end),
      end: Object.assign({}, t[n + 3][1].end)
    };
  s.end.column++, s.end.offset++, s.end._bufferIndex++;
  const o = {
      type: "gfmFootnoteCallString",
      start: Object.assign({}, s.end),
      end: Object.assign({}, t[t.length - 1][1].start)
    },
    a = {
      type: "chunkString",
      contentType: "string",
      start: Object.assign({}, o.start),
      end: Object.assign({}, o.end)
    },
    l = [t[n + 1], t[n + 2], ["enter", r, e], t[n + 3], t[n + 4], ["enter", s, e], ["exit", s, e], ["enter", o, e], ["enter", a, e], ["exit", a, e], ["exit", o, e], t[t.length - 2], t[t.length - 1], ["exit", r, e]];
  return t.splice(n, t.length - n + 1, ...l), t;
}