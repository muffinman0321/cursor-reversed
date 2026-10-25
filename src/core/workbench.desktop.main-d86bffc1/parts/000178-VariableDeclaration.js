var USn,
  ktl,
  wtl = W({
    "linesSliceCharSequence.js"() {
      "use strict";

      I(), HT(), jy(), uR(), ya(), rr(), o1i(), USn = class {
        constructor(e, t, n) {
          this.lines = e, this.range = t, this.considerWhitespaceChanges = n, this.elements = [], this.firstElementOffsetByLineIdx = [], this.lineStartOffsets = [], this.trimmedWsLengthsByLineIdx = [], this.firstElementOffsetByLineIdx.push(0);
          for (let i = this.range.startLineNumber; i <= this.range.endLineNumber; i++) {
            let r = e[i - 1],
              s = 0;
            i === this.range.startLineNumber && this.range.startColumn > 1 && (s = this.range.startColumn - 1, r = r.substring(s)), this.lineStartOffsets.push(s);
            let o = 0;
            if (!n) {
              const c = r.trimStart();
              o = r.length - c.length, r = c.trimEnd();
            }
            this.trimmedWsLengthsByLineIdx.push(o);
            const a = i === this.range.endLineNumber ? Math.min(this.range.endColumn - 1 - s - o, r.length) : r.length;
            for (let c = 0; c < a; c++) this.elements.push(r.charCodeAt(c));
            i < this.range.endLineNumber && (this.elements.push(10), this.firstElementOffsetByLineIdx.push(this.elements.length));
          }
        }
        toString() {
          return `Slice: "${this.text}"`;
        }
        get text() {
          return this.getText(new Oh(0, this.length));
        }
        getText(e) {
          return this.elements.slice(e.start, e.endExclusive).map(t => String.fromCharCode(t)).join("");
        }
        getElement(e) {
          return this.elements[e];
        }
        get length() {
          return this.elements.length;
        }
        getBoundaryScore(e) {
          const t = Stl(e > 0 ? this.elements[e - 1] : -1),
            n = Stl(e < this.elements.length ? this.elements[e] : -1);
          if (t === 7 && n === 8) return 0;
          if (t === 8) return 150;
          let i = 0;
          return t !== n && (i += 10, t === 0 && n === 1 && (i += 1)), i += ytl(t), i += ytl(n), i;
        }
        translateOffset(e, t = "right") {
          const n = gFt(this.firstElementOffsetByLineIdx, r => r <= e),
            i = e - this.firstElementOffsetByLineIdx[n];
          return new Yn(this.range.startLineNumber + n, 1 + this.lineStartOffsets[n] + i + (i === 0 && t === "left" ? 0 : this.trimmedWsLengthsByLineIdx[n]));
        }
        translateRange(e) {
          const t = this.translateOffset(e.start, "right"),
            n = this.translateOffset(e.endExclusive, "left");
          return n.isBefore(t) ? _t.fromPositions(n, n) : _t.fromPositions(t, n);
        }
        findWordContaining(e) {
          if (e < 0 || e >= this.elements.length || !G5t(this.elements[e])) return;
          let t = e;
          for (; t > 0 && G5t(this.elements[t - 1]);) t--;
          let n = e;
          for (; n < this.elements.length && G5t(this.elements[n]);) n++;
          return new Oh(t, n);
        }
        findSubWordContaining(e) {
          if (e < 0 || e >= this.elements.length || !G5t(this.elements[e])) return;
          let t = e;
          for (; t > 0 && G5t(this.elements[t - 1]) && !btl(this.elements[t]);) t--;
          let n = e;
          for (; n < this.elements.length && G5t(this.elements[n]) && !btl(this.elements[n]);) n++;
          return new Oh(t, n);
        }
        countLinesIn(e) {
          return this.translateOffset(e.endExclusive).lineNumber - this.translateOffset(e.start).lineNumber;
        }
        isStronglyEqual(e, t) {
          return this.elements[e] === this.elements[t];
        }
        extendToFullLines(e) {
          const t = mFt(this.firstElementOffsetByLineIdx, i => i <= e.start) ?? 0,
            n = h4g(this.firstElementOffsetByLineIdx, i => e.endExclusive <= i) ?? this.elements.length;
          return new Oh(t, n);
        }
      }, ktl = {
        0: 0,
        1: 0,
        2: 0,
        3: 10,
        4: 2,
        5: 30,
        6: 3,
        7: 10,
        8: 10
      };
    }
  });
function xzg(e, t, n, i, r, s) {
  let {
    moves: o,
    excludedChanges: a
  } = Rzg(e, t, n, s);
  if (!s.isValid()) return [];
  const c = e.filter(u => !a.has(u)),
    l = Mzg(c, i, r, t, n, s);
  return zes(o, l), o = Dzg(o), o = o.filter(u => {
    const h = u.original.toOffsetRange().slice(t).map(g => g.trim());
    return h.join(`
`).length >= 15 && Azg(h, g => g.length >= 2) >= 2;
  }), o = Pzg(e, o), o;
}
function Azg(e, t) {
  let n = 0;
  for (const i of e) t(i) && n++;
  return n;
}
function Rzg(e, t, n, i) {
  const r = [],
    s = e.filter(c => c.modified.isEmpty && c.original.length >= 3).map(c => new Ids(c.original, t, c)),
    o = new Set(e.filter(c => c.original.isEmpty && c.modified.length >= 3).map(c => new Ids(c.modified, n, c))),
    a = new Set();
  for (const c of s) {
    let l = -1,
      u;
    for (const h of o) {
      const p = c.computeSimilarity(h);
      p > l && (l = p, u = h);
    }
    if (l > .9 && u && (o.delete(u), r.push(new Mue(c.range, u.range)), a.add(c.source), a.add(u.source)), !i.isValid()) return {
      moves: r,
      excludedChanges: a
    };
  }
  return {
    moves: r,
    excludedChanges: a
  };
}
function Mzg(e, t, n, i, r, s) {
  const o = [],
    a = new _Ft();
  for (const p of e) for (let g = p.original.startLineNumber; g < p.original.endLineNumberExclusive - 2; g++) {
    const f = `${t[g - 1]}:${t[g + 1 - 1]}:${t[g + 2 - 1]}`;
    a.add(f, {
      range: new Zl(g, g + 3)
    });
  }
  const c = [];
  e.sort(OP(p => p.modified.startLineNumber, b5));
  for (const p of e) {
    let g = [];
    for (let f = p.modified.startLineNumber; f < p.modified.endLineNumberExclusive - 2; f++) {
      const v = `${n[f - 1]}:${n[f + 1 - 1]}:${n[f + 2 - 1]}`,
        b = new Zl(f, f + 3),
        y = [];
      a.forEach(v, ({
        range: w
      }) => {
        for (const x of g) if (x.originalLineRange.endLineNumberExclusive + 1 === w.endLineNumberExclusive && x.modifiedLineRange.endLineNumberExclusive + 1 === b.endLineNumberExclusive) {
          x.originalLineRange = new Zl(x.originalLineRange.startLineNumber, w.endLineNumberExclusive), x.modifiedLineRange = new Zl(x.modifiedLineRange.startLineNumber, b.endLineNumberExclusive), y.push(x);
          return;
        }
        const E = {
          modifiedLineRange: b,
          originalLineRange: w
        };
        c.push(E), y.push(E);
      }), g = y;
    }
    if (!s.isValid()) return [];
  }
  c.sort(a6c(OP(p => p.modifiedLineRange.length, b5)));
  const l = new OYe(),
    u = new OYe();
  for (const p of c) {
    const g = p.modifiedLineRange.startLineNumber - p.originalLineRange.startLineNumber,
      f = l.subtractFrom(p.modifiedLineRange),
      v = u.subtractFrom(p.originalLineRange).getWithDelta(g),
      b = f.getIntersection(v);
    for (const y of b.ranges) {
      if (y.length < 3) continue;
      const w = y,
        E = y.delta(-g);
      o.push(new Mue(E, w)), l.addRange(w), u.addRange(E);
    }
  }
  o.sort(OP(p => p.original.startLineNumber, b5));
  const h = new Ges(e);
  for (let p = 0; p < o.length; p++) {
    const g = o[p],
      f = h.findLastMonotonous(M => M.original.startLineNumber <= g.original.startLineNumber),
      v = mFt(e, M => M.modified.startLineNumber <= g.modified.startLineNumber),
      b = Math.max(g.original.startLineNumber - f.original.startLineNumber, g.modified.startLineNumber - v.modified.startLineNumber),
      y = h.findLastMonotonous(M => M.original.startLineNumber < g.original.endLineNumberExclusive),
      w = mFt(e, M => M.modified.startLineNumber < g.modified.endLineNumberExclusive),
      E = Math.max(y.original.endLineNumberExclusive - g.original.endLineNumberExclusive, w.modified.endLineNumberExclusive - g.modified.endLineNumberExclusive);
    let x;
    for (x = 0; x < b; x++) {
      const M = g.original.startLineNumber - x - 1,
        D = g.modified.startLineNumber - x - 1;
      if (M > i.length || D > r.length || l.contains(D) || u.contains(M) || !Ctl(i[M - 1], r[D - 1], s)) break;
    }
    x > 0 && (u.addRange(new Zl(g.original.startLineNumber - x, g.original.startLineNumber)), l.addRange(new Zl(g.modified.startLineNumber - x, g.modified.startLineNumber)));
    let A;
    for (A = 0; A < E; A++) {
      const M = g.original.endLineNumberExclusive + A,
        D = g.modified.endLineNumberExclusive + A;
      if (M > i.length || D > r.length || l.contains(D) || u.contains(M) || !Ctl(i[M - 1], r[D - 1], s)) break;
    }
    A > 0 && (u.addRange(new Zl(g.original.endLineNumberExclusive, g.original.endLineNumberExclusive + A)), l.addRange(new Zl(g.modified.endLineNumberExclusive, g.modified.endLineNumberExclusive + A))), (x > 0 || A > 0) && (o[p] = new Mue(new Zl(g.original.startLineNumber - x, g.original.endLineNumberExclusive + A), new Zl(g.modified.startLineNumber - x, g.modified.endLineNumberExclusive + A)));
  }
  return o;
}
function Ctl(e, t, n) {
  if (e.trim() === t.trim()) return !0;
  if (e.length > 300 && t.length > 300) return !1;
  const r = new Ads().compute(new USn([e], new _t(1, 1, 1, e.length), !1), new USn([t], new _t(1, 1, 1, t.length), !1), n);
  let s = 0;
  const o = nF.invert(r.diffs, e.length);
  for (const u of o) u.seq1Range.forEach(h => {
    Tds(e.charCodeAt(h)) || s++;
  });
  function a(u) {
    let h = 0;
    for (let p = 0; p < e.length; p++) Tds(u.charCodeAt(p)) || h++;
    return h;
  }
  const c = a(e.length > t.length ? e : t);
  return s / c > .6 && c > 10;
}
function Dzg(e) {
  if (e.length === 0) return e;
  e.sort(OP(n => n.original.startLineNumber, b5));
  const t = [e[0]];
  for (let n = 1; n < e.length; n++) {
    const i = t[t.length - 1],
      r = e[n],
      s = r.original.startLineNumber - i.original.endLineNumberExclusive,
      o = r.modified.startLineNumber - i.modified.endLineNumberExclusive;
    if (s >= 0 && o >= 0 && s + o <= 2) {
      t[t.length - 1] = i.join(r);
      continue;
    }
    t.push(r);
  }
  return t;
}
function Pzg(e, t) {
  const n = new Ges(e);
  return t = t.filter(i => {
    const r = n.findLastMonotonous(a => a.original.startLineNumber < i.original.endLineNumberExclusive) || new Mue(new Zl(1, 1), new Zl(1, 1)),
      s = mFt(e, a => a.modified.startLineNumber < i.modified.endLineNumberExclusive);
    return r !== s;
  }), t;
}
var Lzg = W({
  "computeMovedLines.js"() {
    "use strict";

    I(), H5t(), Due(), br(), HT(), lc(), bA(), wtl(), o1i(), _tl(), rr();
  }
});
function Mds(e, t, n) {
  let i = n;
  return i = Ttl(e, t, i), i = Ttl(e, t, i), i = Nzg(e, t, i), i;
}
function Ttl(e, t, n) {
  if (n.length === 0) return n;
  const i = [];
  i.push(n[0]);
  for (let s = 1; s < n.length; s++) {
    const o = i[i.length - 1];
    let a = n[s];
    if (a.seq1Range.isEmpty || a.seq2Range.isEmpty) {
      const c = a.seq1Range.start - o.seq1Range.endExclusive;
      let l;
      for (l = 1; l <= c && !(e.getElement(a.seq1Range.start - l) !== e.getElement(a.seq1Range.endExclusive - l) || t.getElement(a.seq2Range.start - l) !== t.getElement(a.seq2Range.endExclusive - l)); l++);
      if (l--, l === c) {
        i[i.length - 1] = new nF(new Oh(o.seq1Range.start, a.seq1Range.endExclusive - c), new Oh(o.seq2Range.start, a.seq2Range.endExclusive - c));
        continue;
      }
      a = a.delta(-l);
    }
    i.push(a);
  }
  const r = [];
  for (let s = 0; s < i.length - 1; s++) {
    const o = i[s + 1];
    let a = i[s];
    if (a.seq1Range.isEmpty || a.seq2Range.isEmpty) {
      const c = o.seq1Range.start - a.seq1Range.endExclusive;
      let l;
      for (l = 0; l < c && !(!e.isStronglyEqual(a.seq1Range.start + l, a.seq1Range.endExclusive + l) || !t.isStronglyEqual(a.seq2Range.start + l, a.seq2Range.endExclusive + l)); l++);
      if (l === c) {
        i[s + 1] = new nF(new Oh(a.seq1Range.start + c, o.seq1Range.endExclusive), new Oh(a.seq2Range.start + c, o.seq2Range.endExclusive));
        continue;
      }
      l > 0 && (a = a.delta(l));
    }
    r.push(a);
  }
  return i.length > 0 && r.push(i[i.length - 1]), r;
}
function Nzg(e, t, n) {
  if (!e.getBoundaryScore || !t.getBoundaryScore) return n;
  for (let i = 0; i < n.length; i++) {
    const r = i > 0 ? n[i - 1] : void 0,
      s = n[i],
      o = i + 1 < n.length ? n[i + 1] : void 0,
      a = new Oh(r ? r.seq1Range.endExclusive + 1 : 0, o ? o.seq1Range.start - 1 : e.length),
      c = new Oh(r ? r.seq2Range.endExclusive + 1 : 0, o ? o.seq2Range.start - 1 : t.length);
    s.seq1Range.isEmpty ? n[i] = Etl(s, e, t, a, c) : s.seq2Range.isEmpty && (n[i] = Etl(s.swap(), t, e, c, a).swap());
  }
  return n;
}
function Etl(e, t, n, i, r) {
  let o = 1;
  for (; e.seq1Range.start - o >= i.start && e.seq2Range.start - o >= r.start && n.isStronglyEqual(e.seq2Range.start - o, e.seq2Range.endExclusive - o) && o < 100;) o++;
  o--;
  let a = 0;
  for (; e.seq1Range.start + a < i.endExclusive && e.seq2Range.endExclusive + a < r.endExclusive && n.isStronglyEqual(e.seq2Range.start + a, e.seq2Range.endExclusive + a) && a < 100;) a++;
  if (o === 0 && a === 0) return e;
  let c = 0,
    l = -1;
  for (let u = -o; u <= a; u++) {
    const h = e.seq2Range.start + u,
      p = e.seq2Range.endExclusive + u,
      g = e.seq1Range.start + u,
      f = t.getBoundaryScore(g) + n.getBoundaryScore(h) + n.getBoundaryScore(p);
    f > l && (l = f, c = u);
  }
  return e.delta(c);
}
function Ozg(e, t, n) {
  const i = [];
  for (const r of n) {
    const s = i[i.length - 1];
    if (!s) {
      i.push(r);
      continue;
    }
    r.seq1Range.start - s.seq1Range.endExclusive <= 2 || r.seq2Range.start - s.seq2Range.endExclusive <= 2 ? i[i.length - 1] = new nF(s.seq1Range.join(r.seq1Range), s.seq2Range.join(r.seq2Range)) : i.push(r);
  }
  return i;
}
function Itl(e, t, n, i, r = !1) {
  const s = nF.invert(n, e.length),
    o = [];
  let a = new SXe(0, 0);
  function c(u, h) {
    if (u.offset1 < a.offset1 || u.offset2 < a.offset2) return;
    const p = i(e, u.offset1),
      g = i(t, u.offset2);
    if (!p || !g) return;
    let f = new nF(p, g);
    const v = f.intersect(h);
    let b = v.seq1Range.length,
      y = v.seq2Range.length;
    for (; s.length > 0;) {
      const w = s[0];
      if (!(w.seq1Range.intersects(f.seq1Range) || w.seq2Range.intersects(f.seq2Range))) break;
      const x = i(e, w.seq1Range.start),
        A = i(t, w.seq2Range.start),
        M = new nF(x, A),
        D = M.intersect(w);
      if (b += D.seq1Range.length, y += D.seq2Range.length, f = f.join(M), f.seq1Range.endExclusive >= w.seq1Range.endExclusive) s.shift();else break;
    }
    (r && b + y < f.seq1Range.length + f.seq2Range.length || b + y < (f.seq1Range.length + f.seq2Range.length) * 2 / 3) && o.push(f), a = f.getEndExclusives();
  }
  for (; s.length > 0;) {
    const u = s.shift();
    u.seq1Range.isEmpty || (c(u.getStarts(), u), c(u.getEndExclusives().delta(-1), u));
  }
  return Fzg(n, o);
}
function Fzg(e, t) {
  const n = [];
  for (; e.length > 0 || t.length > 0;) {
    const i = e[0],
      r = t[0];
    let s;
    i && (!r || i.seq1Range.start < r.seq1Range.start) ? s = e.shift() : s = t.shift(), n.length > 0 && n[n.length - 1].seq1Range.endExclusive >= s.seq1Range.start ? n[n.length - 1] = n[n.length - 1].join(s) : n.push(s);
  }
  return n;
}
function Bzg(e, t, n) {
  let i = n;
  if (i.length === 0) return i;
  let r = 0,
    s;
  do {
    s = !1;
    const a = [i[0]];
    for (let c = 1; c < i.length; c++) {
      let l = function (g, f) {
        const v = new Oh(h.seq1Range.endExclusive, u.seq1Range.start);
        return e.getText(v).replace(/\s/g, "").length <= 4 && (g.seq1Range.length + g.seq2Range.length > 5 || f.seq1Range.length + f.seq2Range.length > 5);
      };
      var o = l;
      const u = i[c],
        h = a[a.length - 1];
      l(h, u) ? (s = !0, a[a.length - 1] = a[a.length - 1].join(u)) : a.push(u);
    }
    i = a;
  } while (r++ < 10 && s);
  return i;
}
function Uzg(e, t, n) {
  let i = n;
  if (i.length === 0) return i;
  let r = 0,
    s;
  do {
    s = !1;
    const c = [i[0]];
    for (let l = 1; l < i.length; l++) {
      let u = function (f, v) {
        const b = new Oh(p.seq1Range.endExclusive, h.seq1Range.start);
        if (e.countLinesIn(b) > 5 || b.length > 500) return !1;
        const w = e.getText(b).trim();
        if (w.length > 20 || w.split(/\r\n|\r|\n/).length > 1) return !1;
        const E = e.countLinesIn(f.seq1Range),
          x = f.seq1Range.length,
          A = t.countLinesIn(f.seq2Range),
          M = f.seq2Range.length,
          D = e.countLinesIn(v.seq1Range),
          L = v.seq1Range.length,
          O = t.countLinesIn(v.seq2Range),
          F = v.seq2Range.length,
          H = 130;
        function B(G) {
          return Math.min(G, H);
        }
        return Math.pow(Math.pow(B(E * 40 + x), 1.5) + Math.pow(B(A * 40 + M), 1.5), 1.5) + Math.pow(Math.pow(B(D * 40 + L), 1.5) + Math.pow(B(O * 40 + F), 1.5), 1.5) > (H ** 1.5) ** 1.5 * 1.3;
      };
      var o = u;
      const h = i[l],
        p = c[c.length - 1];
      u(p, h) ? (s = !0, c[c.length - 1] = c[c.length - 1].join(h)) : c.push(h);
    }
    i = c;
  } while (r++ < 10 && s);
  const a = [];
  return m4g(i, (c, l, u) => {
    let h = l;
    function p(w) {
      return w.length > 0 && w.trim().length <= 3 && l.seq1Range.length + l.seq2Range.length > 100;
    }
    const g = e.extendToFullLines(l.seq1Range),
      f = e.getText(new Oh(g.start, l.seq1Range.start));
    p(f) && (h = h.deltaStart(-f.length));
    const v = e.getText(new Oh(l.seq1Range.endExclusive, g.endExclusive));
    p(v) && (h = h.deltaEnd(v.length));
    const b = nF.fromOffsetPairs(c ? c.getEndExclusives() : SXe.zero, u ? u.getStarts() : SXe.max),
      y = h.intersect(b);
    a.length > 0 && y.getStarts().equals(a[a.length - 1].getEndExclusives()) ? a[a.length - 1] = a[a.length - 1].join(y) : a.push(y);
  }), a;
}
var xtl = W({
  "heuristicSequenceOptimizations.js"() {
    "use strict";

    I(), br(), uR(), H5t();
  }
});
function Atl(e) {
  let t = 0;
  for (; t < e.length && (e.charCodeAt(t) === Cn.Space || e.charCodeAt(t) === Cn.Tab);) t++;
  return t;
}
var Dds,
  $zg = W({
    "lineSequence.js"() {
      "use strict";

      I(), jy(), Dds = class {
        constructor(e, t) {
          this.trimmedHash = e, this.lines = t;
        }
        getElement(e) {
          return this.trimmedHash[e];
        }
        get length() {
          return this.trimmedHash.length;
        }
        getBoundaryScore(e) {
          const t = e === 0 ? 0 : Atl(this.lines[e - 1]),
            n = e === this.lines.length ? 0 : Atl(this.lines[e]);
          return 1e3 - (t + n);
        }
        getText(e) {
          return this.lines.slice(e.start, e.endExclusive).join(`
`);
        }
        isStronglyEqual(e, t) {
          return this.lines[e] === this.lines[t];
        }
      };
    }
  });
function Hzg(e) {
  return new Mue(new Zl(e.seq1Range.start + 1, e.seq1Range.endExclusive + 1), new Zl(e.seq2Range.start + 1, e.seq2Range.endExclusive + 1));
}
var a1i,
  Pds = W({
    "defaultLinesDiffComputer.js"() {
      "use strict";

      I(), Ezg(), br(), qC(), bA(), uR(), rr(), tG(), BSn(), Due(), H5t(), Izg(), _tl(), Lzg(), xtl(), $zg(), wtl(), a1i = class {
        constructor() {
          this.dynamicProgrammingDiffing = new gtl(), this.myersDiffingAlgorithm = new Ads(), this.streamingDPDiffing = new mtl();
        }
        computeDiff(e, t, n) {
          if (e.length === 0 && t.length === 0) return new nG([], [], !1);
          if (e.length === 0) return new nG([new j3(new Zl(1, 1), new Zl(1, t.length + 1), void 0)], [], !1);
          if (t.length === 0) return new nG([new j3(new Zl(1, e.length + 1), new Zl(1, 1), void 0)], [], !1);
          if (e.length <= 1 && nh(e, t, (L, O) => L === O)) return new nG([], [], !1);
          if (e.length === 1 && e[0].length === 0 || t.length === 1 && t[0].length === 0) return new nG([new j3(new Zl(1, e.length + 1), new Zl(1, t.length + 1), [new FV(new _t(1, 1, e.length, e[e.length - 1].length + 1), new _t(1, 1, t.length, t[t.length - 1].length + 1))])], [], !1);
          const i = n.maxComputationTimeMs === 0 ? FSn.instance : new ptl(n.maxComputationTimeMs, n.shouldGracefullyFallBackOnTimeout),
            r = !n.ignoreTrimWhitespace,
            s = new Map();
          function o(L) {
            let O = s.get(L);
            return O === void 0 && (O = s.size, s.set(L, O)), O;
          }
          const a = e.length * t.length < 1e6 && n.onlyCareAboutPrefixOfOriginalLines === !0,
            c = L => {
              const O = [];
              for (const F of L) {
                if (!i.isValid()) return;
                O.push(o(a ? F : F.trim()));
              }
              return O;
            },
            l = c(e),
            u = l && c(t);
          if (!l || !u) return new nG([new j3(new Zl(1, e.length + 1), new Zl(1, t.length + 1), [new FV(new _t(1, 1, e.length, e[e.length - 1].length + 1), new _t(1, 1, t.length, t[t.length - 1].length + 1))])], [], !0);
          const h = e.every(L => L.trim().length === 0),
            p = new Dds(l, e),
            g = new Dds(u, t),
            f = a ? h ? _ve.trivial(p, g) : this.streamingDPDiffing.compute(p, g, i, (L, O) => e[L] === t[O] ? t[O].length === 0 ? .1 : 1 + Math.log(1 + t[O].length) : .99) : p.length + g.length < 1700 ? this.dynamicProgrammingDiffing.compute(p, g, i, (L, O) => e[L] === t[O] ? t[O].length === 0 ? .1 : 1 + Math.log(1 + t[O].length) : .99) : this.myersDiffingAlgorithm.compute(p, g, i);
          let v = f.diffs,
            b = f.hitTimeout;
          if (a) {
            const L = v.map(O => new j3(new Zl(O.seq1Range.start + 1, O.seq1Range.endExclusive + 1), new Zl(O.seq2Range.start + 1, O.seq2Range.endExclusive + 1), void 0));
            return new nG(L, [], b);
          }
          const y = b;
          if (v = Mds(p, g, v), v = Bzg(p, g, v), n.skipDiffRefinement || n.shouldGracefullyFallBackOnTimeout === !0 && b) {
            const L = v.map(O => new j3(new Zl(O.seq1Range.start + 1, O.seq1Range.endExclusive + 1), new Zl(O.seq2Range.start + 1, O.seq2Range.endExclusive + 1), void 0));
            return new nG(L, [], b);
          }
          const w = [],
            E = L => {
              if (r) for (let O = 0; O < L; O++) {
                const F = x + O,
                  H = A + O;
                if (e[F] !== t[H]) {
                  const B = this.refineDiff(e, t, new nF(new Oh(F, F + 1), new Oh(H, H + 1)), i, r, n);
                  for (const G of B.mappings) w.push(G);
                  B.hitTimeout && (b = !0);
                }
              }
            };
          let x = 0,
            A = 0;
          for (const L of v) {
            if (n.shouldGracefullyFallBackOnTimeout === !0 && b) {
              const H = v.map(B => new j3(new Zl(B.seq1Range.start + 1, B.seq1Range.endExclusive + 1), new Zl(B.seq2Range.start + 1, B.seq2Range.endExclusive + 1), void 0));
              return new nG(H, [], y);
            }
            nee(() => L.seq1Range.start - x === L.seq2Range.start - A);
            const O = L.seq1Range.start - x;
            E(O), x = L.seq1Range.endExclusive, A = L.seq2Range.endExclusive;
            const F = this.refineDiff(e, t, L, i, r, n);
            F.hitTimeout && (b = !0);
            for (const H of F.mappings) w.push(H);
          }
          E(e.length - x);
          const M = K0i(w, new PSn(e), new PSn(t));
          let D = [];
          if (n.computeMoves && (D = this.computeMoves(M, e, t, l, u, i, r, n)), nee(() => {
            function L(F, H) {
              if (F.lineNumber < 1 || F.lineNumber > H.length) return !1;
              const B = H[F.lineNumber - 1];
              return !(F.column < 1 || F.column > B.length + 1);
            }
            function O(F, H) {
              return !(F.startLineNumber < 1 || F.startLineNumber > H.length + 1 || F.endLineNumberExclusive < 1 || F.endLineNumberExclusive > H.length + 1);
            }
            for (const F of M) {
              if (!F.innerChanges) return !1;
              for (const H of F.innerChanges) if (!(L(H.modifiedRange.getStartPosition(), t) && L(H.modifiedRange.getEndPosition(), t) && L(H.originalRange.getStartPosition(), e) && L(H.originalRange.getEndPosition(), e))) return !1;
              if (!O(F.modified, t) || !O(F.original, e)) return !1;
            }
            return !0;
          }), n.shouldGracefullyFallBackOnTimeout === !0 && b && !y) {
            const L = v.map(O => new j3(new Zl(O.seq1Range.start + 1, O.seq1Range.endExclusive + 1), new Zl(O.seq2Range.start + 1, O.seq2Range.endExclusive + 1), void 0));
            return new nG(L, [], y);
          }
          return new nG(M, D, b);
        }
        computeMoves(e, t, n, i, r, s, o, a) {
          return xzg(e, t, n, i, r, s).map(u => {
            const h = this.refineDiff(t, n, new nF(u.original.toOffsetRange(), u.modified.toOffsetRange()), s, o, a),
              p = K0i(h.mappings, new PSn(t), new PSn(n), !0);
            return new xds(u, p);
          });
        }
        refineDiff(e, t, n, i, r, s) {
          const a = Hzg(n).toRangeMapping2(e, t),
            c = new USn(e, a.originalRange, r),
            l = new USn(t, a.modifiedRange, r),
            u = c.length + l.length < 500 ? this.dynamicProgrammingDiffing.compute(c, l, i) : this.myersDiffingAlgorithm.compute(c, l, i),
            h = !1;
          let p = u.diffs;
          h && nF.assertSorted(p), p = Mds(c, l, p), h && nF.assertSorted(p), p = Itl(c, l, p, (f, v) => f.findWordContaining(v)), h && nF.assertSorted(p), s.extendToSubwords && (p = Itl(c, l, p, (f, v) => f.findSubWordContaining(v), !0), h && nF.assertSorted(p)), p = Ozg(c, l, p), h && nF.assertSorted(p), p = Uzg(c, l, p), h && nF.assertSorted(p);
          const g = p.map(f => new FV(c.translateRange(f.seq1Range), l.translateRange(f.seq2Range)));
          return h && FV.assertSorted(g), {
            mappings: g,
            hitTimeout: u.hitTimeout
          };
        }
      };
    }
  });
function Wzg(e, t, n) {
  const i = t.getLineCount() === 1 && t.getValueLength() === 0;
  return {
    changes: e.changes.map(r => i ? new j3(new Zl(1, 1), r.modified, void 0) : new j3(r.original, r.modified, r.innerChanges ? r.innerChanges.map(s => Gzg(s, t, n)) : void 0)),
    moves: e.moves,
    identical: e.identical,
    quitEarly: e.quitEarly
  };
}
function Gzg(e, t, n) {
  let i = e.originalRange,
    r = e.modifiedRange;
  return i.startColumn === 1 && r.startColumn === 1 && (i.endColumn !== 1 || r.endColumn !== 1) && i.endColumn === t.getLineMaxColumn(i.endLineNumber) && r.endColumn === n.getLineMaxColumn(r.endLineNumber) && i.endLineNumber < t.getLineCount() && r.endLineNumber < n.getLineCount() && (i = i.setEndPosition(i.endLineNumber + 1, 1), r = r.setEndPosition(r.endLineNumber + 1, 1)), new FV(i, r);
}
function N8w(e, t, n, i) {}
function O8w(e, t, n, i) {}