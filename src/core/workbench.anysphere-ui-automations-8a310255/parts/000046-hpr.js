function hpr(r, e, a) {
  const s = this,
    l = {
      partial: !0,
      tokenize: j
    };
  let u = 0,
    p = 0,
    m;
  return b;
  function b(L) {
    return g(L);
  }
  function g(L) {
    const z = s.events[s.events.length - 1];
    return u = z && z[1].type === "linePrefix" ? z[2].sliceSerialize(z[1], !0).length : 0, m = L, r.enter("codeFenced"), r.enter("codeFencedFence"), r.enter("codeFencedFenceSequence"), _(L);
  }
  function _(L) {
    return L === m ? (p++, r.consume(L), _) : p < 3 ? a(L) : (r.exit("codeFencedFenceSequence"), wl(L) ? _c(r, k, "whitespace")(L) : k(L));
  }
  function k(L) {
    return L === null || Ga(L) ? (r.exit("codeFencedFence"), s.interrupt ? e(L) : r.check(QMt, A, P)(L)) : (r.enter("codeFencedFenceInfo"), r.enter("chunkString", {
      contentType: "string"
    }), x(L));
  }
  function x(L) {
    return L === null || Ga(L) ? (r.exit("chunkString"), r.exit("codeFencedFenceInfo"), k(L)) : wl(L) ? (r.exit("chunkString"), r.exit("codeFencedFenceInfo"), _c(r, C, "whitespace")(L)) : L === 96 && L === m ? a(L) : (r.consume(L), x);
  }
  function C(L) {
    return L === null || Ga(L) ? k(L) : (r.enter("codeFencedFenceMeta"), r.enter("chunkString", {
      contentType: "string"
    }), E(L));
  }
  function E(L) {
    return L === null || Ga(L) ? (r.exit("chunkString"), r.exit("codeFencedFenceMeta"), k(L)) : L === 96 && L === m ? a(L) : (r.consume(L), E);
  }
  function A(L) {
    return r.attempt(l, P, $)(L);
  }
  function $(L) {
    return r.enter("lineEnding"), r.consume(L), r.exit("lineEnding"), I;
  }
  function I(L) {
    return u > 0 && wl(L) ? _c(r, R, "linePrefix", u + 1)(L) : R(L);
  }
  function R(L) {
    return L === null || Ga(L) ? r.check(QMt, A, P)(L) : (r.enter("codeFlowValue"), M(L));
  }
  function M(L) {
    return L === null || Ga(L) ? (r.exit("codeFlowValue"), R(L)) : (r.consume(L), M);
  }
  function P(L) {
    return r.exit("codeFenced"), e(L);
  }
  function j(L, z, B) {
    let F = 0;
    return q;
    function q(X) {
      return L.enter("lineEnding"), L.consume(X), L.exit("lineEnding"), H;
    }
    function H(X) {
      return L.enter("codeFencedFence"), wl(X) ? _c(L, Z, "linePrefix", s.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(X) : Z(X);
    }
    function Z(X) {
      return X === m ? (L.enter("codeFencedFenceSequence"), V(X)) : B(X);
    }
    function V(X) {
      return X === m ? (F++, L.consume(X), V) : F >= p ? (L.exit("codeFencedFenceSequence"), wl(X) ? _c(L, K, "whitespace")(X) : K(X)) : B(X);
    }
    function K(X) {
      return X === null || Ga(X) ? (L.exit("codeFencedFence"), z(X)) : B(X);
    }
  }
}
function gpr(r, e, a) {
  const s = this;
  return l;
  function l(p) {
    return p === null ? a(p) : (r.enter("lineEnding"), r.consume(p), r.exit("lineEnding"), u);
  }
  function u(p) {
    return s.parser.lazy[s.now().line] ? a(p) : e(p);
  }
}
var QMt,
  ePt,
  V6i = Te({
    "code-fenced.js"() {
      Jh(), Zl(), QMt = {
        partial: !0,
        tokenize: gpr
      }, ePt = {
        concrete: !0,
        name: "codeFenced",
        tokenize: hpr
      }, i(hpr, "tokenizeCodeFenced"), i(gpr, "tokenizeNonLazyContinuation");
    }
  });
function bpr(r, e, a) {
  const s = this;
  return l;
  function l(g) {
    return r.enter("codeIndented"), _c(r, u, "linePrefix", 5)(g);
  }
  function u(g) {
    const _ = s.events[s.events.length - 1];
    return _ && _[1].type === "linePrefix" && _[2].sliceSerialize(_[1], !0).length >= 4 ? p(g) : a(g);
  }
  function p(g) {
    return g === null ? b(g) : Ga(g) ? r.attempt(wpr, p, b)(g) : (r.enter("codeFlowValue"), m(g));
  }
  function m(g) {
    return g === null || Ga(g) ? (r.exit("codeFlowValue"), p(g)) : (r.consume(g), m);
  }
  function b(g) {
    return r.exit("codeIndented"), e(g);
  }
}
function ypr(r, e, a) {
  const s = this;
  return l;
  function l(p) {
    return s.parser.lazy[s.now().line] ? a(p) : Ga(p) ? (r.enter("lineEnding"), r.consume(p), r.exit("lineEnding"), l) : _c(r, u, "linePrefix", 5)(p);
  }
  function u(p) {
    const m = s.events[s.events.length - 1];
    return m && m[1].type === "linePrefix" && m[2].sliceSerialize(m[1], !0).length >= 4 ? e(p) : Ga(p) ? l(p) : a(p);
  }
}
var bRe,
  wpr,
  Z6i = Te({
    "code-indented.js"() {
      Jh(), Zl(), bRe = {
        name: "codeIndented",
        tokenize: bpr
      }, wpr = {
        partial: !0,
        tokenize: ypr
      }, i(bpr, "tokenizeCodeIndented"), i(ypr, "tokenizeFurtherStart");
    }
  });
function _pr(r) {
  let e = r.length - 4,
    a = 3,
    s,
    l;
  if ((r[a][1].type === "lineEnding" || r[a][1].type === "space") && (r[e][1].type === "lineEnding" || r[e][1].type === "space")) {
    for (s = a; ++s < e;) if (r[s][1].type === "codeTextData") {
      r[a][1].type = "codeTextPadding", r[e][1].type = "codeTextPadding", a += 2, e -= 2;
      break;
    }
  }
  for (s = a - 1, e++; ++s <= e;) l === void 0 ? s !== e && r[s][1].type !== "lineEnding" && (l = s) : (s === e || r[s][1].type === "lineEnding") && (r[l][1].type = "codeTextData", s !== l + 2 && (r[l][1].end = r[s - 1][1].end, r.splice(l + 2, s - l - 2), e -= s - l - 2, s = l + 2), l = void 0);
  return r;
}
function vpr(r) {
  return r !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function kpr(r, e, a) {
  const s = this;
  let l = 0,
    u,
    p;
  return m;
  function m(x) {
    return r.enter("codeText"), r.enter("codeTextSequence"), b(x);
  }
  function b(x) {
    return x === 96 ? (r.consume(x), l++, b) : (r.exit("codeTextSequence"), g(x));
  }
  function g(x) {
    return x === null ? a(x) : x === 32 ? (r.enter("space"), r.consume(x), r.exit("space"), g) : x === 96 ? (p = r.enter("codeTextSequence"), u = 0, k(x)) : Ga(x) ? (r.enter("lineEnding"), r.consume(x), r.exit("lineEnding"), g) : (r.enter("codeTextData"), _(x));
  }
  function _(x) {
    return x === null || x === 32 || x === 96 || Ga(x) ? (r.exit("codeTextData"), g(x)) : (r.consume(x), _);
  }
  function k(x) {
    return x === 96 ? (r.consume(x), u++, k) : u === l ? (r.exit("codeTextSequence"), r.exit("codeText"), e(x)) : (p.type = "codeTextData", _(x));
  }
}
var xpr,
  K6i = Te({
    "code-text.js"() {
      Zl(), xpr = {
        name: "codeText",
        previous: vpr,
        resolve: _pr,
        tokenize: kpr
      }, i(_pr, "resolveCodeText"), i(vpr, "previous"), i(kpr, "tokenizeCodeText");
    }
  });
function EJ(r, e) {
  let a = 0;
  if (e.length < 1e4) r.push(...e);else for (; a < e.length;) r.push(...e.slice(a, a + 1e4)), a += 1e4;
}
var tPt,
  Cpr,
  X6i = Te({
    "splice-buffer.js"() {
      tPt = class {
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
        slice(e, a) {
          const s = a ?? Number.POSITIVE_INFINITY;
          return s < this.left.length ? this.left.slice(e, s) : e > this.left.length ? this.right.slice(this.right.length - s + this.left.length, this.right.length - e + this.left.length).reverse() : this.left.slice(e).concat(this.right.slice(this.right.length - s + this.left.length).reverse());
        }
        splice(e, a, s) {
          const l = a || 0;
          this.setCursor(Math.trunc(e));
          const u = this.right.splice(this.right.length - l, Number.POSITIVE_INFINITY);
          return s && EJ(this.left, s), u.reverse();
        }
        pop() {
          return this.setCursor(Number.POSITIVE_INFINITY), this.left.pop();
        }
        push(e) {
          this.setCursor(Number.POSITIVE_INFINITY), this.left.push(e);
        }
        pushMany(e) {
          this.setCursor(Number.POSITIVE_INFINITY), EJ(this.left, e);
        }
        unshift(e) {
          this.setCursor(0), this.right.push(e);
        }
        unshiftMany(e) {
          this.setCursor(0), EJ(this.right, e.reverse());
        }
        setCursor(e) {
          if (!(e === this.left.length || e > this.left.length && this.right.length === 0 || e < 0 && this.left.length === 0)) if (e < this.left.length) {
            const a = this.left.splice(e, Number.POSITIVE_INFINITY);
            EJ(this.right, a.reverse());
          } else {
            const a = this.right.splice(this.left.length + this.right.length - e, Number.POSITIVE_INFINITY);
            EJ(this.left, a.reverse());
          }
        }
      }, i(tPt, "SpliceBuffer"), Cpr = tPt, i(EJ, "chunkedPush");
    }
  });
function nPt(r) {
  const e = {};
  let a = -1,
    s,
    l,
    u,
    p,
    m,
    b,
    g;
  const _ = new Cpr(r);
  for (; ++a < _.length;) {
    for (; a in e;) a = e[a];
    if (s = _.get(a), a && s[1].type === "chunkFlow" && _.get(a - 1)[1].type === "listItemPrefix" && (b = s[1]._tokenizer.events, u = 0, u < b.length && b[u][1].type === "lineEndingBlank" && (u += 2), u < b.length && b[u][1].type === "content")) for (; ++u < b.length && b[u][1].type !== "content";) b[u][1].type === "chunkText" && (b[u][1]._isInFirstContentOfListItem = !0, u++);
    if (s[0] === "enter") s[1].contentType && (Object.assign(e, Spr(_, a)), a = e[a], g = !0);else if (s[1]._container) {
      for (u = a, l = void 0; u--;) if (p = _.get(u), p[1].type === "lineEnding" || p[1].type === "lineEndingBlank") p[0] === "enter" && (l && (_.get(l)[1].type = "lineEndingBlank"), p[1].type = "lineEnding", l = u);else if (!(p[1].type === "linePrefix" || p[1].type === "listItemIndent")) break;
      l && (s[1].end = {
        ..._.get(l)[1].start
      }, m = _.slice(l, a), m.unshift(s), _.splice(l, a - l + 1, m));
    }
  }
  return rv(r, 0, Number.POSITIVE_INFINITY, _.slice(0)), !g;
}
function Spr(r, e) {
  const a = r.get(e)[1],
    s = r.get(e)[2];
  let l = e - 1;
  const u = [];
  let p = a._tokenizer;
  p || (p = s.parser[a.contentType](a.start), a._contentTypeTextTrailing && (p._contentTypeTextTrailing = !0));
  const m = p.events,
    b = [],
    g = {};
  let _,
    k,
    x = -1,
    C = a,
    E = 0,
    A = 0;
  const $ = [A];
  for (; C;) {
    for (; r.get(++l)[1] !== C;);
    u.push(l), C._tokenizer || (_ = s.sliceStream(C), C.next || _.push(null), k && p.defineSkip(C.start), C._isInFirstContentOfListItem && (p._gfmTasklistFirstContentOfListItem = !0), p.write(_), C._isInFirstContentOfListItem && (p._gfmTasklistFirstContentOfListItem = void 0)), k = C, C = C.next;
  }
  for (C = a; ++x < m.length;) m[x][0] === "exit" && m[x - 1][0] === "enter" && m[x][1].type === m[x - 1][1].type && m[x][1].start.line !== m[x][1].end.line && (A = x + 1, $.push(A), C._tokenizer = void 0, C.previous = void 0, C = C.next);
  for (p.events = [], C ? (C._tokenizer = void 0, C.previous = void 0) : $.pop(), x = $.length; x--;) {
    const I = m.slice($[x], $[x + 1]),
      R = u.pop();
    b.push([R, R + I.length - 1]), r.splice(R, 2, I);
  }
  for (b.reverse(), x = -1; ++x < b.length;) g[E + b[x][0]] = E + b[x][1], E += b[x][1] - b[x][0] - 1;
  return g;
}
var Epr = Te({
  "index.js"() {
    yP(), X6i(), i(nPt, "subtokenize"), i(Spr, "subcontent");
  }
});
function Apr(r) {
  return nPt(r), r;
}
function Tpr(r, e) {
  let a;
  return s;
  function s(m) {
    return r.enter("content"), a = r.enter("chunkContent", {
      contentType: "content"
    }), l(m);
  }
  function l(m) {
    return m === null ? u(m) : Ga(m) ? r.check(Npr, p, u)(m) : (r.consume(m), l);
  }
  function u(m) {
    return r.exit("chunkContent"), r.exit("content"), e(m);
  }
  function p(m) {
    return r.consume(m), r.exit("chunkContent"), a.next = r.enter("chunkContent", {
      contentType: "content",
      previous: a
    }), a = a.next, l;
  }
}
function $pr(r, e, a) {
  const s = this;
  return l;
  function l(p) {
    return r.exit("chunkContent"), r.enter("lineEnding"), r.consume(p), r.exit("lineEnding"), _c(r, u, "linePrefix");
  }
  function u(p) {
    if (p === null || Ga(p)) return a(p);
    const m = s.events[s.events.length - 1];
    return !s.parser.constructs.disable.null.includes("codeIndented") && m && m[1].type === "linePrefix" && m[2].sliceSerialize(m[1], !0).length >= 4 ? e(p) : r.interrupt(s.parser.constructs.flow, a, e)(p);
  }
}
var Ipr,
  Npr,
  Y6i = Te({
    "content.js"() {
      Jh(), Zl(), Epr(), Ipr = {
        resolve: Apr,
        tokenize: Tpr
      }, Npr = {
        partial: !0,
        tokenize: $pr
      }, i(Apr, "resolveContent"), i(Tpr, "tokenizeContent"), i($pr, "tokenizeContinuation");
    }
  });
function rPt(r, e, a, s, l, u, p, m, b) {
  const g = b || Number.POSITIVE_INFINITY;
  let _ = 0;
  return k;
  function k(I) {
    return I === 60 ? (r.enter(s), r.enter(l), r.enter(u), r.consume(I), r.exit(u), x) : I === null || I === 32 || I === 41 || Zfe(I) ? a(I) : (r.enter(s), r.enter(p), r.enter(m), r.enter("chunkString", {
      contentType: "string"
    }), A(I));
  }
  function x(I) {
    return I === 62 ? (r.enter(u), r.consume(I), r.exit(u), r.exit(l), r.exit(s), e) : (r.enter(m), r.enter("chunkString", {
      contentType: "string"
    }), C(I));
  }
  function C(I) {
    return I === 62 ? (r.exit("chunkString"), r.exit(m), x(I)) : I === null || I === 60 || Ga(I) ? a(I) : (r.consume(I), I === 92 ? E : C);
  }
  function E(I) {
    return I === 60 || I === 62 || I === 92 ? (r.consume(I), C) : C(I);
  }
  function A(I) {
    return !_ && (I === null || I === 41 || ip(I)) ? (r.exit("chunkString"), r.exit(m), r.exit(p), r.exit(s), e(I)) : _ < g && I === 40 ? (r.consume(I), _++, A) : I === 41 ? (r.consume(I), _--, A) : I === null || I === 32 || I === 40 || Zfe(I) ? a(I) : (r.consume(I), I === 92 ? $ : A);
  }
  function $(I) {
    return I === 40 || I === 41 || I === 92 ? (r.consume(I), A) : A(I);
  }
}
var Rpr = Te({
  "index.js"() {
    Zl(), i(rPt, "factoryDestination");
  }
});
function iPt(r, e, a, s, l, u) {
  const p = this;
  let m = 0,
    b;
  return g;
  function g(C) {
    return r.enter(s), r.enter(l), r.consume(C), r.exit(l), r.enter(u), _;
  }
  function _(C) {
    return m > 999 || C === null || C === 91 || C === 93 && !b || C === 94 && !m && "_hiddenFootnoteSupport" in p.parser.constructs ? a(C) : C === 93 ? (r.exit(u), r.enter(l), r.consume(C), r.exit(l), r.exit(s), e) : Ga(C) ? (r.enter("lineEnding"), r.consume(C), r.exit("lineEnding"), _) : (r.enter("chunkString", {
      contentType: "string"
    }), k(C));
  }
  function k(C) {
    return C === null || C === 91 || C === 93 || Ga(C) || m++ > 999 ? (r.exit("chunkString"), _(C)) : (r.consume(C), b || (b = !wl(C)), C === 92 ? x : k);
  }
  function x(C) {
    return C === 91 || C === 92 || C === 93 ? (r.consume(C), m++, k) : k(C);
  }
}
var Mpr = Te({
  "index.js"() {
    Zl(), i(iPt, "factoryLabel");
  }
});
function aPt(r, e, a, s, l, u) {
  let p;
  return m;
  function m(x) {
    return x === 34 || x === 39 || x === 40 ? (r.enter(s), r.enter(l), r.consume(x), r.exit(l), p = x === 40 ? 41 : x, b) : a(x);
  }
  function b(x) {
    return x === p ? (r.enter(l), r.consume(x), r.exit(l), r.exit(s), e) : (r.enter(u), g(x));
  }
  function g(x) {
    return x === p ? (r.exit(u), b(p)) : x === null ? a(x) : Ga(x) ? (r.enter("lineEnding"), r.consume(x), r.exit("lineEnding"), _c(r, g, "linePrefix")) : (r.enter("chunkString", {
      contentType: "string"
    }), _(x));
  }
  function _(x) {
    return x === p || x === null || Ga(x) ? (r.exit("chunkString"), g(x)) : (r.consume(x), x === 92 ? k : _);
  }
  function k(x) {
    return x === p || x === 92 ? (r.consume(x), _) : _(x);
  }
}
var Ppr = Te({
  "index.js"() {
    Jh(), Zl(), i(aPt, "factoryTitle");
  }
});
function AJ(r, e) {
  let a;
  return s;
  function s(l) {
    return Ga(l) ? (r.enter("lineEnding"), r.consume(l), r.exit("lineEnding"), a = !0, s) : wl(l) ? _c(r, s, a ? "linePrefix" : "lineSuffix")(l) : e(l);
  }
}
var jpr = Te({
  "index.js"() {
    Jh(), Zl(), i(AJ, "factoryWhitespace");
  }
});
function Lpr(r, e, a) {
  const s = this;
  let l;
  return u;
  function u(C) {
    return r.enter("definition"), p(C);
  }
  function p(C) {
    return iPt.call(s, r, m, a, "definitionLabel", "definitionLabelMarker", "definitionLabelString")(C);
  }
  function m(C) {
    return l = H4(s.sliceSerialize(s.events[s.events.length - 1][1]).slice(1, -1)), C === 58 ? (r.enter("definitionMarker"), r.consume(C), r.exit("definitionMarker"), b) : a(C);
  }
  function b(C) {
    return ip(C) ? AJ(r, g)(C) : g(C);
  }
  function g(C) {
    return rPt(r, _, a, "definitionDestination", "definitionDestinationLiteral", "definitionDestinationLiteralMarker", "definitionDestinationRaw", "definitionDestinationString")(C);
  }
  function _(C) {
    return r.attempt(Opr, k, k)(C);
  }
  function k(C) {
    return wl(C) ? _c(r, x, "whitespace")(C) : x(C);
  }
  function x(C) {
    return C === null || Ga(C) ? (r.exit("definition"), s.parser.defined.push(l), e(C)) : a(C);
  }
}
function Dpr(r, e, a) {
  return s;
  function s(m) {
    return ip(m) ? AJ(r, l)(m) : a(m);
  }
  function l(m) {
    return aPt(r, u, a, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(m);
  }
  function u(m) {
    return wl(m) ? _c(r, p, "whitespace")(m) : p(m);
  }
  function p(m) {
    return m === null || Ga(m) ? e(m) : a(m);
  }
}
var Fpr,
  Opr,
  J6i = Te({
    "definition.js"() {
      Rpr(), Mpr(), Jh(), Ppr(), jpr(), Zl(), Xfe(), Fpr = {
        name: "definition",
        tokenize: Lpr
      }, Opr = {
        partial: !0,
        tokenize: Dpr
      }, i(Lpr, "tokenizeDefinition"), i(Dpr, "tokenizeTitleBefore");
    }
  });
function zpr(r, e, a) {
  return s;
  function s(u) {
    return r.enter("hardBreakEscape"), r.consume(u), l;
  }
  function l(u) {
    return Ga(u) ? (r.exit("hardBreakEscape"), e(u)) : a(u);
  }
}
var Bpr,
  Q6i = Te({
    "hard-break-escape.js"() {
      Zl(), Bpr = {
        name: "hardBreakEscape",
        tokenize: zpr
      }, i(zpr, "tokenizeHardBreakEscape");
    }
  });
function qpr(r, e) {
  let a = r.length - 2,
    s = 3,
    l,
    u;
  return r[s][1].type === "whitespace" && (s += 2), a - 2 > s && r[a][1].type === "whitespace" && (a -= 2), r[a][1].type === "atxHeadingSequence" && (s === a - 1 || a - 4 > s && r[a - 2][1].type === "whitespace") && (a -= s + 1 === a ? 2 : 4), a > s && (l = {
    type: "atxHeadingText",
    start: r[s][1].start,
    end: r[a][1].end
  }, u = {
    type: "chunkText",
    start: r[s][1].start,
    end: r[a][1].end,
    contentType: "text"
  }, rv(r, s, a - s + 1, [["enter", l, e], ["enter", u, e], ["exit", u, e], ["exit", l, e]])), r;
}
function Upr(r, e, a) {
  let s = 0;
  return l;
  function l(_) {
    return r.enter("atxHeading"), u(_);
  }
  function u(_) {
    return r.enter("atxHeadingSequence"), p(_);
  }
  function p(_) {
    return _ === 35 && s++ < 6 ? (r.consume(_), p) : _ === null || ip(_) ? (r.exit("atxHeadingSequence"), m(_)) : a(_);
  }
  function m(_) {
    return _ === 35 ? (r.enter("atxHeadingSequence"), b(_)) : _ === null || Ga(_) ? (r.exit("atxHeading"), e(_)) : wl(_) ? _c(r, m, "whitespace")(_) : (r.enter("atxHeadingText"), g(_));
  }
  function b(_) {
    return _ === 35 ? (r.consume(_), b) : (r.exit("atxHeadingSequence"), m(_));
  }
  function g(_) {
    return _ === null || _ === 35 || ip(_) ? (r.exit("atxHeadingText"), m(_)) : (r.consume(_), g);
  }
}
var Gpr,
  e5i = Te({
    "heading-atx.js"() {
      Jh(), Zl(), yP(), Gpr = {
        name: "headingAtx",
        resolve: qpr,
        tokenize: Upr
      }, i(qpr, "resolveHeadingAtx"), i(Upr, "tokenizeHeadingAtx");
    }
  }),
  yRe,
  oPt,
  Wpr = Te({
    "index.js"() {
      yRe = ["address", "article", "aside", "base", "basefont", "blockquote", "body", "caption", "center", "col", "colgroup", "dd", "details", "dialog", "dir", "div", "dl", "dt", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hr", "html", "iframe", "legend", "li", "link", "main", "menu", "menuitem", "nav", "noframes", "ol", "optgroup", "option", "p", "param", "search", "section", "summary", "table", "tbody", "td", "tfoot", "th", "thead", "title", "tr", "track", "ul"], oPt = ["pre", "script", "style", "textarea"];
    }
  });
function Hpr(r) {
  let e = r.length;
  for (; e-- && !(r[e][0] === "enter" && r[e][1].type === "htmlFlow"););
  return e > 1 && r[e - 2][1].type === "linePrefix" && (r[e][1].start = r[e - 2][1].start, r[e + 1][1].start = r[e - 2][1].start, r.splice(e - 2, 2)), r;
}
function Vpr(r, e, a) {
  const s = this;
  let l, u, p, m, b;
  return g;
  function g(Q) {
    return _(Q);
  }
  function _(Q) {
    return r.enter("htmlFlow"), r.enter("htmlFlowData"), r.consume(Q), k;
  }
  function k(Q) {
    return Q === 33 ? (r.consume(Q), x) : Q === 47 ? (r.consume(Q), u = !0, A) : Q === 63 ? (r.consume(Q), l = 3, s.interrupt ? e : W) : zy(Q) ? (r.consume(Q), p = String.fromCharCode(Q), $) : a(Q);
  }
  function x(Q) {
    return Q === 45 ? (r.consume(Q), l = 2, C) : Q === 91 ? (r.consume(Q), l = 5, m = 0, E) : zy(Q) ? (r.consume(Q), l = 4, s.interrupt ? e : W) : a(Q);
  }
  function C(Q) {
    return Q === 45 ? (r.consume(Q), s.interrupt ? e : W) : a(Q);
  }
  function E(Q) {
    const ce = "CDATA[";
    return Q === ce.charCodeAt(m++) ? (r.consume(Q), m === ce.length ? s.interrupt ? e : Z : E) : a(Q);
  }
  function A(Q) {
    return zy(Q) ? (r.consume(Q), p = String.fromCharCode(Q), $) : a(Q);
  }
  function $(Q) {
    if (Q === null || Q === 47 || Q === 62 || ip(Q)) {
      const ce = Q === 47,
        de = p.toLowerCase();
      return !ce && !u && oPt.includes(de) ? (l = 1, s.interrupt ? e(Q) : Z(Q)) : yRe.includes(p.toLowerCase()) ? (l = 6, ce ? (r.consume(Q), I) : s.interrupt ? e(Q) : Z(Q)) : (l = 7, s.interrupt && !s.parser.lazy[s.now().line] ? a(Q) : u ? R(Q) : M(Q));
    }
    return Q === 45 || E0(Q) ? (r.consume(Q), p += String.fromCharCode(Q), $) : a(Q);
  }
  function I(Q) {
    return Q === 62 ? (r.consume(Q), s.interrupt ? e : Z) : a(Q);
  }
  function R(Q) {
    return wl(Q) ? (r.consume(Q), R) : q(Q);
  }
  function M(Q) {
    return Q === 47 ? (r.consume(Q), q) : Q === 58 || Q === 95 || zy(Q) ? (r.consume(Q), P) : wl(Q) ? (r.consume(Q), M) : q(Q);
  }
  function P(Q) {
    return Q === 45 || Q === 46 || Q === 58 || Q === 95 || E0(Q) ? (r.consume(Q), P) : j(Q);
  }
  function j(Q) {
    return Q === 61 ? (r.consume(Q), L) : wl(Q) ? (r.consume(Q), j) : M(Q);
  }
  function L(Q) {
    return Q === null || Q === 60 || Q === 61 || Q === 62 || Q === 96 ? a(Q) : Q === 34 || Q === 39 ? (r.consume(Q), b = Q, z) : wl(Q) ? (r.consume(Q), L) : B(Q);
  }
  function z(Q) {
    return Q === b ? (r.consume(Q), b = null, F) : Q === null || Ga(Q) ? a(Q) : (r.consume(Q), z);
  }
  function B(Q) {
    return Q === null || Q === 34 || Q === 39 || Q === 47 || Q === 60 || Q === 61 || Q === 62 || Q === 96 || ip(Q) ? j(Q) : (r.consume(Q), B);
  }
  function F(Q) {
    return Q === 47 || Q === 62 || wl(Q) ? M(Q) : a(Q);
  }
  function q(Q) {
    return Q === 62 ? (r.consume(Q), H) : a(Q);
  }
  function H(Q) {
    return Q === null || Ga(Q) ? Z(Q) : wl(Q) ? (r.consume(Q), H) : a(Q);
  }
  function Z(Q) {
    return Q === 45 && l === 2 ? (r.consume(Q), J) : Q === 60 && l === 1 ? (r.consume(Q), te) : Q === 62 && l === 4 ? (r.consume(Q), oe) : Q === 63 && l === 3 ? (r.consume(Q), W) : Q === 93 && l === 5 ? (r.consume(Q), ie) : Ga(Q) && (l === 6 || l === 7) ? (r.exit("htmlFlowData"), r.check(Ypr, le, V)(Q)) : Q === null || Ga(Q) ? (r.exit("htmlFlowData"), V(Q)) : (r.consume(Q), Z);
  }
  function V(Q) {
    return r.check(Jpr, K, le)(Q);
  }
  function K(Q) {
    return r.enter("lineEnding"), r.consume(Q), r.exit("lineEnding"), X;
  }
  function X(Q) {
    return Q === null || Ga(Q) ? V(Q) : (r.enter("htmlFlowData"), Z(Q));
  }
  function J(Q) {
    return Q === 45 ? (r.consume(Q), W) : Z(Q);
  }
  function te(Q) {
    return Q === 47 ? (r.consume(Q), p = "", ne) : Z(Q);
  }
  function ne(Q) {
    if (Q === 62) {
      const ce = p.toLowerCase();
      return oPt.includes(ce) ? (r.consume(Q), oe) : Z(Q);
    }
    return zy(Q) && p.length < 8 ? (r.consume(Q), p += String.fromCharCode(Q), ne) : Z(Q);
  }
  function ie(Q) {
    return Q === 93 ? (r.consume(Q), W) : Z(Q);
  }
  function W(Q) {
    return Q === 62 ? (r.consume(Q), oe) : Q === 45 && l === 2 ? (r.consume(Q), W) : Z(Q);
  }
  function oe(Q) {
    return Q === null || Ga(Q) ? (r.exit("htmlFlowData"), le(Q)) : (r.consume(Q), oe);
  }
  function le(Q) {
    return r.exit("htmlFlow"), e(Q);
  }
}
function Zpr(r, e, a) {
  const s = this;
  return l;
  function l(p) {
    return Ga(p) ? (r.enter("lineEnding"), r.consume(p), r.exit("lineEnding"), u) : a(p);
  }
  function u(p) {
    return s.parser.lazy[s.now().line] ? a(p) : e(p);
  }
}
function Kpr(r, e, a) {
  return s;
  function s(l) {
    return r.enter("lineEnding"), r.consume(l), r.exit("lineEnding"), r.attempt(SJ, e, a);
  }
}
var Xpr,
  Ypr,
  Jpr,
  t5i = Te({
    "html-flow.js"() {
      Zl(), Wpr(), KMt(), Xpr = {
        concrete: !0,
        name: "htmlFlow",
        resolveTo: Hpr,
        tokenize: Vpr
      }, Ypr = {
        partial: !0,
        tokenize: Kpr
      }, Jpr = {
        partial: !0,
        tokenize: Zpr
      }, i(Hpr, "resolveToHtmlFlow"), i(Vpr, "tokenizeHtmlFlow"), i(Zpr, "tokenizeNonLazyContinuationStart"), i(Kpr, "tokenizeBlankLineBefore");
    }
  });
function Qpr(r, e, a) {
  const s = this;
  let l, u, p;
  return m;
  function m(W) {
    return r.enter("htmlText"), r.enter("htmlTextData"), r.consume(W), b;
  }
  function b(W) {
    return W === 33 ? (r.consume(W), g) : W === 47 ? (r.consume(W), j) : W === 63 ? (r.consume(W), M) : zy(W) ? (r.consume(W), B) : a(W);
  }
  function g(W) {
    return W === 45 ? (r.consume(W), _) : W === 91 ? (r.consume(W), u = 0, E) : zy(W) ? (r.consume(W), R) : a(W);
  }
  function _(W) {
    return W === 45 ? (r.consume(W), C) : a(W);
  }
  function k(W) {
    return W === null ? a(W) : W === 45 ? (r.consume(W), x) : Ga(W) ? (p = k, te(W)) : (r.consume(W), k);
  }
  function x(W) {
    return W === 45 ? (r.consume(W), C) : k(W);
  }
  function C(W) {
    return W === 62 ? J(W) : W === 45 ? x(W) : k(W);
  }
  function E(W) {
    const oe = "CDATA[";
    return W === oe.charCodeAt(u++) ? (r.consume(W), u === oe.length ? A : E) : a(W);
  }
  function A(W) {
    return W === null ? a(W) : W === 93 ? (r.consume(W), $) : Ga(W) ? (p = A, te(W)) : (r.consume(W), A);
  }
  function $(W) {
    return W === 93 ? (r.consume(W), I) : A(W);
  }
  function I(W) {
    return W === 62 ? J(W) : W === 93 ? (r.consume(W), I) : A(W);
  }
  function R(W) {
    return W === null || W === 62 ? J(W) : Ga(W) ? (p = R, te(W)) : (r.consume(W), R);
  }
  function M(W) {
    return W === null ? a(W) : W === 63 ? (r.consume(W), P) : Ga(W) ? (p = M, te(W)) : (r.consume(W), M);
  }
  function P(W) {
    return W === 62 ? J(W) : M(W);
  }
  function j(W) {
    return zy(W) ? (r.consume(W), L) : a(W);
  }
  function L(W) {
    return W === 45 || E0(W) ? (r.consume(W), L) : z(W);
  }
  function z(W) {
    return Ga(W) ? (p = z, te(W)) : wl(W) ? (r.consume(W), z) : J(W);
  }
  function B(W) {
    return W === 45 || E0(W) ? (r.consume(W), B) : W === 47 || W === 62 || ip(W) ? F(W) : a(W);
  }
  function F(W) {
    return W === 47 ? (r.consume(W), J) : W === 58 || W === 95 || zy(W) ? (r.consume(W), q) : Ga(W) ? (p = F, te(W)) : wl(W) ? (r.consume(W), F) : J(W);
  }
  function q(W) {
    return W === 45 || W === 46 || W === 58 || W === 95 || E0(W) ? (r.consume(W), q) : H(W);
  }
  function H(W) {
    return W === 61 ? (r.consume(W), Z) : Ga(W) ? (p = H, te(W)) : wl(W) ? (r.consume(W), H) : F(W);
  }
  function Z(W) {
    return W === null || W === 60 || W === 61 || W === 62 || W === 96 ? a(W) : W === 34 || W === 39 ? (r.consume(W), l = W, V) : Ga(W) ? (p = Z, te(W)) : wl(W) ? (r.consume(W), Z) : (r.consume(W), K);
  }
  function V(W) {
    return W === l ? (r.consume(W), l = void 0, X) : W === null ? a(W) : Ga(W) ? (p = V, te(W)) : (r.consume(W), V);
  }
  function K(W) {
    return W === null || W === 34 || W === 39 || W === 60 || W === 61 || W === 96 ? a(W) : W === 47 || W === 62 || ip(W) ? F(W) : (r.consume(W), K);
  }
  function X(W) {
    return W === 47 || W === 62 || ip(W) ? F(W) : a(W);
  }
  function J(W) {
    return W === 62 ? (r.consume(W), r.exit("htmlTextData"), r.exit("htmlText"), e) : a(W);
  }
  function te(W) {
    return r.exit("htmlTextData"), r.enter("lineEnding"), r.consume(W), r.exit("lineEnding"), ne;
  }
  function ne(W) {
    return wl(W) ? _c(r, ie, "linePrefix", s.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(W) : ie(W);
  }
  function ie(W) {
    return r.enter("htmlTextData"), p(W);
  }
}
var emr,
  n5i = Te({
    "html-text.js"() {
      Jh(), Zl(), emr = {
        name: "htmlText",
        tokenize: Qpr
      }, i(Qpr, "tokenizeHtmlText");
    }
  });
function tmr(r) {
  let e = -1;
  const a = [];
  for (; ++e < r.length;) {
    const s = r[e][1];
    if (a.push(r[e]), s.type === "labelImage" || s.type === "labelLink" || s.type === "labelEnd") {
      const l = s.type === "labelImage" ? 4 : 2;
      s.type = "data", e += l;
    }
  }
  return r.length !== a.length && rv(r, 0, r.length, a), r;
}
function nmr(r, e) {
  let a = r.length,
    s = 0,
    l,
    u,
    p,
    m;
  for (; a--;) if (l = r[a][1], u) {
    if (l.type === "link" || l.type === "labelLink" && l._inactive) break;
    r[a][0] === "enter" && l.type === "labelLink" && (l._inactive = !0);
  } else if (p) {
    if (r[a][0] === "enter" && (l.type === "labelImage" || l.type === "labelLink") && !l._balanced && (u = a, l.type !== "labelLink")) {
      s = 2;
      break;
    }
  } else l.type === "labelEnd" && (p = a);
  const b = {
      type: r[u][1].type === "labelLink" ? "link" : "image",
      start: {
        ...r[u][1].start
      },
      end: {
        ...r[r.length - 1][1].end
      }
    },
    g = {
      type: "label",
      start: {
        ...r[u][1].start
      },
      end: {
        ...r[p][1].end
      }
    },
    _ = {
      type: "labelText",
      start: {
        ...r[u + s + 2][1].end
      },
      end: {
        ...r[p - 2][1].start
      }
    };
  return m = [["enter", b, e], ["enter", g, e]], m = p3(m, r.slice(u + 1, u + s + 3)), m = p3(m, [["enter", _, e]]), m = p3(m, Jfe(e.parser.constructs.insideSpan.null, r.slice(u + s + 4, p - 3), e)), m = p3(m, [["exit", _, e], r[p - 2], r[p - 1], ["exit", g, e]]), m = p3(m, r.slice(p + 1)), m = p3(m, [["exit", b, e]]), rv(r, u, r.length, m), r;
}
function rmr(r, e, a) {
  const s = this;
  let l = s.events.length,
    u,
    p;
  for (; l--;) if ((s.events[l][1].type === "labelImage" || s.events[l][1].type === "labelLink") && !s.events[l][1]._balanced) {
    u = s.events[l][1];
    break;
  }
  return m;
  function m(x) {
    return u ? u._inactive ? k(x) : (p = s.parser.defined.includes(H4(s.sliceSerialize({
      start: u.end,
      end: s.now()
    }))), r.enter("labelEnd"), r.enter("labelMarker"), r.consume(x), r.exit("labelMarker"), r.exit("labelEnd"), b) : a(x);
  }
  function b(x) {
    return x === 40 ? r.attempt(smr, _, p ? _ : k)(x) : x === 91 ? r.attempt(cmr, _, p ? g : k)(x) : p ? _(x) : k(x);
  }
  function g(x) {
    return r.attempt(lmr, _, k)(x);
  }
  function _(x) {
    return e(x);
  }
  function k(x) {
    return u._balanced = !0, a(x);
  }
}
function imr(r, e, a) {
  return s;
  function s(k) {
    return r.enter("resource"), r.enter("resourceMarker"), r.consume(k), r.exit("resourceMarker"), l;
  }
  function l(k) {
    return ip(k) ? AJ(r, u)(k) : u(k);
  }
  function u(k) {
    return k === 41 ? _(k) : rPt(r, p, m, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(k);
  }
  function p(k) {
    return ip(k) ? AJ(r, b)(k) : _(k);
  }
  function m(k) {
    return a(k);
  }
  function b(k) {
    return k === 34 || k === 39 || k === 40 ? aPt(r, g, a, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(k) : _(k);
  }
  function g(k) {
    return ip(k) ? AJ(r, _)(k) : _(k);
  }
  function _(k) {
    return k === 41 ? (r.enter("resourceMarker"), r.consume(k), r.exit("resourceMarker"), r.exit("resource"), e) : a(k);
  }
}
function amr(r, e, a) {
  const s = this;
  return l;
  function l(m) {
    return iPt.call(s, r, u, p, "reference", "referenceMarker", "referenceString")(m);
  }
  function u(m) {
    return s.parser.defined.includes(H4(s.sliceSerialize(s.events[s.events.length - 1][1]).slice(1, -1))) ? e(m) : a(m);
  }
  function p(m) {
    return a(m);
  }
}
function omr(r, e, a) {
  return s;
  function s(u) {
    return r.enter("reference"), r.enter("referenceMarker"), r.consume(u), r.exit("referenceMarker"), l;
  }
  function l(u) {
    return u === 93 ? (r.enter("referenceMarker"), r.consume(u), r.exit("referenceMarker"), r.exit("reference"), e) : a(u);
  }
}
var wRe,
  smr,
  cmr,
  lmr,
  sPt = Te({
    "label-end.js"() {
      Rpr(), Mpr(), Ppr(), jpr(), Zl(), yP(), Xfe(), hRe(), wRe = {
        name: "labelEnd",
        resolveAll: tmr,
        resolveTo: nmr,
        tokenize: rmr
      }, smr = {
        tokenize: imr
      }, cmr = {
        tokenize: amr
      }, lmr = {
        tokenize: omr
      }, i(tmr, "resolveAllLabelEnd"), i(nmr, "resolveToLabelEnd"), i(rmr, "tokenizeLabelEnd"), i(imr, "tokenizeResource"), i(amr, "tokenizeReferenceFull"), i(omr, "tokenizeReferenceCollapsed");
    }
  });
function umr(r, e, a) {
  const s = this;
  return l;
  function l(m) {
    return r.enter("labelImage"), r.enter("labelImageMarker"), r.consume(m), r.exit("labelImageMarker"), u;
  }
  function u(m) {
    return m === 91 ? (r.enter("labelMarker"), r.consume(m), r.exit("labelMarker"), r.exit("labelImage"), p) : a(m);
  }
  function p(m) {
    return m === 94 && "_hiddenFootnoteSupport" in s.parser.constructs ? a(m) : e(m);
  }
}
var dmr,
  r5i = Te({
    "label-start-image.js"() {
      sPt(), dmr = {
        name: "labelStartImage",
        resolveAll: wRe.resolveAll,
        tokenize: umr
      }, i(umr, "tokenizeLabelStartImage");
    }
  });
function pmr(r, e, a) {
  const s = this;
  return l;
  function l(p) {
    return r.enter("labelLink"), r.enter("labelMarker"), r.consume(p), r.exit("labelMarker"), r.exit("labelLink"), u;
  }
  function u(p) {
    return p === 94 && "_hiddenFootnoteSupport" in s.parser.constructs ? a(p) : e(p);
  }
}
var mmr,
  i5i = Te({
    "label-start-link.js"() {
      sPt(), mmr = {
        name: "labelStartLink",
        resolveAll: wRe.resolveAll,
        tokenize: pmr
      }, i(pmr, "tokenizeLabelStartLink");
    }
  });
function fmr(r, e) {
  return a;
  function a(s) {
    return r.enter("lineEnding"), r.consume(s), r.exit("lineEnding"), _c(r, e, "linePrefix");
  }
}
var _Re,
  a5i = Te({
    "line-ending.js"() {
      Jh(), _Re = {
        name: "lineEnding",
        tokenize: fmr
      }, i(fmr, "tokenizeLineEnding");
    }
  });
function hmr(r, e, a) {
  let s = 0,
    l;
  return u;
  function u(g) {
    return r.enter("thematicBreak"), p(g);
  }
  function p(g) {
    return l = g, m(g);
  }
  function m(g) {
    return g === l ? (r.enter("thematicBreakSequence"), b(g)) : s >= 3 && (g === null || Ga(g)) ? (r.exit("thematicBreak"), e(g)) : a(g);
  }
  function b(g) {
    return g === l ? (r.consume(g), s++, b) : (r.exit("thematicBreakSequence"), wl(g) ? _c(r, m, "whitespace")(g) : m(g));
  }
}
var Qfe,
  gmr = Te({
    "thematic-break.js"() {
      Jh(), Zl(), Qfe = {
        name: "thematicBreak",
        tokenize: hmr
      }, i(hmr, "tokenizeThematicBreak");
    }
  });