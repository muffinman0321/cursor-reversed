var LineRangeFragment = _LineRangeFragment,
  StreamingDPDiffing = class {
    compute(t, e, n = InfiniteTimeout.instance, r) {
      if (t.length === 0 || e.length === 0) return DiffAlgorithmResult.trivial(t, e);
      const i = new Array2D(2 * t.length + 1, e.length + 1),
        s = new Array2D(2 * t.length + 1, e.length + 1);
      for (let m = 0; m <= e.length; m++) i.set(0, m, m), m > 0 ? s.set(0, m, !0) : s.set(0, m, !1);
      for (let m = 0; m <= 2 * t.length; m++) i.set(m, 0, Math.floor((m + 1) / 2)), s.set(m, 0, !1);
      for (let m = 1; m <= e.length; m++) for (let h = 1; h <= 2 * t.length; h++) {
        if (!n.isValid()) return DiffAlgorithmResult.trivialTimedOut(t, e);
        if (h % 2 === 0) {
          const g = i.get(h, m - 1) + 1,
            p = i.get(h - 1, m);
          g < p ? (i.set(h, m, g), s.set(h, m, !0)) : (i.set(h, m, p), s.set(h, m, !1));
        } else {
          const g = i.get(h - 1, m) + .4,
            p = t.getElement(Math.floor(h / 2)) === e.getElement(m - 1) ? i.get(h - 1, m - 1) : Number.MAX_VALUE;
          p < g ? (i.set(h, m, p), s.set(h, m, !0)) : (i.set(h, m, g), s.set(h, m, !1));
        }
      }
      let o = Number.MAX_VALUE,
        a = -1;
      for (let m = 0; m <= 2 * t.length; m++) {
        const h = i.get(m, e.length);
        h < o && (o = h, a = m);
      }
      let u = [],
        l = a,
        f = e.length;
      l <= 2 * t.length - 2 && u.push(new SequenceDiff(new OffsetRange(Math.floor((l + 1) / 2), t.length), new OffsetRange(f, f)));
      let c;
      for (; l >= 0 && f >= 0;) s.get(l, f) ? l % 2 === 0 ? (c === void 0 && (c = {
        x: Math.floor(l / 2),
        y: f
      }), f -= 1) : (c !== void 0 && ((c.x !== Math.floor(l / 2) + 1 || c.y !== f) && u.push(new SequenceDiff(new OffsetRange(Math.floor(l / 2) + 1, c.x), new OffsetRange(f, c.y))), c = void 0), l -= 1, f -= 1) : (l % 2, c === void 0 && (c = {
        x: Math.floor((l + 1) / 2),
        y: f
      }), l -= 1);
      return c !== void 0 && ((c.x !== Math.floor(l / 2) + 1 || c.y !== f) && u.push(new SequenceDiff(new OffsetRange(Math.floor(l / 2) + 1, c.x), new OffsetRange(f, c.y))), c = void 0), u.reverse(), new DiffAlgorithmResult(u, !1);
    }
  },
  DynamicProgrammingDiffing = class {
    compute(t, e, n = InfiniteTimeout.instance, r) {
      if (t.length === 0 || e.length === 0) return DiffAlgorithmResult.trivial(t, e);
      const i = new Array2D(t.length, e.length),
        s = new Array2D(t.length, e.length),
        o = new Array2D(t.length, e.length);
      for (let h = 0; h < t.length; h++) for (let g = 0; g < e.length; g++) {
        if (!n.isValid()) return DiffAlgorithmResult.trivialTimedOut(t, e);
        const p = h === 0 ? 0 : i.get(h - 1, g),
          E = g === 0 ? 0 : i.get(h, g - 1);
        let d;
        t.getElement(h) === e.getElement(g) ? (h === 0 || g === 0 ? d = 0 : d = i.get(h - 1, g - 1), h > 0 && g > 0 && s.get(h - 1, g - 1) === 3 && (d += o.get(h - 1, g - 1)), d += r ? r(h, g) : 1) : d = -1;
        const w = Math.max(p, E, d);
        if (w === d) {
          const b = h > 0 && g > 0 ? o.get(h - 1, g - 1) : 0;
          o.set(h, g, b + 1), s.set(h, g, 3);
        } else w === p ? (o.set(h, g, 0), s.set(h, g, 1)) : w === E && (o.set(h, g, 0), s.set(h, g, 2));
        i.set(h, g, w);
      }
      const a = [];
      let u = t.length,
        l = e.length;
      function f(h, g) {
        (h + 1 !== u || g + 1 !== l) && a.push(new SequenceDiff(new OffsetRange(h + 1, u), new OffsetRange(g + 1, l))), u = h, l = g;
      }
      let c = t.length - 1,
        m = e.length - 1;
      for (; c >= 0 && m >= 0;) s.get(c, m) === 3 ? (f(c, m), c--, m--) : s.get(c, m) === 1 ? c-- : m--;
      return f(-1, -1), a.reverse(), new DiffAlgorithmResult(a, !1);
    }
  },
  MyersDiffAlgorithm = class {
    compute(t, e, n = InfiniteTimeout.instance) {
      if (t.length === 0 || e.length === 0) return DiffAlgorithmResult.trivial(t, e);
      const r = t,
        i = e;
      function s(g, p) {
        for (; g < r.length && p < i.length && r.getElement(g) === i.getElement(p);) g++, p++;
        return g;
      }
      let o = 0;
      const a = new FastInt32Array();
      a.set(0, s(0, 0));
      const u = new FastArrayNegativeIndices();
      u.set(0, a.get(0) === 0 ? null : new SnakePath(null, 0, 0, a.get(0)));
      let l = 0;
      e: for (;;) {
        if (o++, !n.isValid()) return DiffAlgorithmResult.trivialTimedOut(r, i);
        const g = -Math.min(o, i.length + o % 2),
          p = Math.min(o, r.length + o % 2);
        for (l = g; l <= p; l += 2) {
          if (!n.isValid()) return DiffAlgorithmResult.trivialTimedOut(r, i);
          let E = 0;
          const d = l === p ? -1 : a.get(l + 1),
            w = l === g ? -1 : a.get(l - 1) + 1;
          E++;
          const b = Math.min(Math.max(d, w), r.length),
            N = b - l;
          if (E++, b > r.length || N > i.length) continue;
          const _ = s(b, N);
          a.set(l, _);
          const v = b === d ? u.get(l + 1) : u.get(l - 1);
          if (u.set(l, _ !== b ? new SnakePath(v, b, N, _ - b) : v), a.get(l) === r.length && a.get(l) - l === i.length) break e;
        }
      }
      let f = u.get(l);
      const c = [];
      let m = r.length,
        h = i.length;
      for (;;) {
        const g = f ? f.x + f.length : 0,
          p = f ? f.y + f.length : 0;
        if ((g !== m || p !== h) && c.push(new SequenceDiff(new OffsetRange(g, m), new OffsetRange(p, h))), !f) break;
        m = f.x, h = f.y, f = f.prev;
      }
      return c.reverse(), new DiffAlgorithmResult(c, !1);
    }
  },
  SnakePath = class {
    constructor(t, e, n, r) {
      this.prev = t, this.x = e, this.y = n, this.length = r;
    }
  },
  FastInt32Array = class {
    constructor() {
      this.positiveArr = new Int32Array(10), this.negativeArr = new Int32Array(10);
    }
    get(t) {
      return t < 0 ? (t = -t - 1, this.negativeArr[t]) : this.positiveArr[t];
    }
    set(t, e) {
      if (t < 0) {
        if (t = -t - 1, t >= this.negativeArr.length) {
          const n = this.negativeArr;
          this.negativeArr = new Int32Array(n.length * 2), this.negativeArr.set(n);
        }
        this.negativeArr[t] = e;
      } else {
        if (t >= this.positiveArr.length) {
          const n = this.positiveArr;
          this.positiveArr = new Int32Array(n.length * 2), this.positiveArr.set(n);
        }
        this.positiveArr[t] = e;
      }
    }
  },
  FastArrayNegativeIndices = class {
    constructor() {
      this.positiveArr = [], this.negativeArr = [];
    }
    get(t) {
      return t < 0 ? (t = -t - 1, this.negativeArr[t]) : this.positiveArr[t];
    }
    set(t, e) {
      t < 0 ? (t = -t - 1, this.negativeArr[t] = e) : this.positiveArr[t] = e;
    }
  },
  LinesSliceCharSequence = class {
    constructor(t, e, n) {
      this.lines = t, this.range = e, this.considerWhitespaceChanges = n, this.elements = [], this.firstElementOffsetByLineIdx = [], this.lineStartOffsets = [], this.trimmedWsLengthsByLineIdx = [], this.firstElementOffsetByLineIdx.push(0);
      for (let r = this.range.startLineNumber; r <= this.range.endLineNumber; r++) {
        let i = t[r - 1],
          s = 0;
        r === this.range.startLineNumber && this.range.startColumn > 1 && (s = this.range.startColumn - 1, i = i.substring(s)), this.lineStartOffsets.push(s);
        let o = 0;
        if (!n) {
          const u = i.trimStart();
          o = i.length - u.length, i = u.trimEnd();
        }
        this.trimmedWsLengthsByLineIdx.push(o);
        const a = r === this.range.endLineNumber ? Math.min(this.range.endColumn - 1 - s - o, i.length) : i.length;
        for (let u = 0; u < a; u++) this.elements.push(i.charCodeAt(u));
        r < this.range.endLineNumber && (this.elements.push(10), this.firstElementOffsetByLineIdx.push(this.elements.length));
      }
    }
    toString() {
      return `Slice: "${this.text}"`;
    }
    get text() {
      return this.getText(new OffsetRange(0, this.length));
    }
    getText(t) {
      return this.elements.slice(t.start, t.endExclusive).map(e => String.fromCharCode(e)).join("");
    }
    getElement(t) {
      return this.elements[t];
    }
    get length() {
      return this.elements.length;
    }
    getBoundaryScore(t) {
      const e = getCategory(t > 0 ? this.elements[t - 1] : -1),
        n = getCategory(t < this.elements.length ? this.elements[t] : -1);
      if (e === 7 && n === 8) return 0;
      if (e === 8) return 150;
      let r = 0;
      return e !== n && (r += 10, e === 0 && n === 1 && (r += 1)), r += getCategoryBoundaryScore(e), r += getCategoryBoundaryScore(n), r;
    }
    translateOffset(t, e = "right") {
      const n = findLastIdxMonotonous(this.firstElementOffsetByLineIdx, i => i <= t),
        r = t - this.firstElementOffsetByLineIdx[n];
      return new Position(this.range.startLineNumber + n, 1 + this.lineStartOffsets[n] + r + (r === 0 && e === "left" ? 0 : this.trimmedWsLengthsByLineIdx[n]));
    }
    translateRange(t) {
      const e = this.translateOffset(t.start, "right"),
        n = this.translateOffset(t.endExclusive, "left");
      return n.isBefore(e) ? Range.fromPositions(n, n) : Range.fromPositions(e, n);
    }
    findWordContaining(t) {
      if (t < 0 || t >= this.elements.length || !isWordChar(this.elements[t])) return;
      let e = t;
      for (; e > 0 && isWordChar(this.elements[e - 1]);) e--;
      let n = t;
      for (; n < this.elements.length && isWordChar(this.elements[n]);) n++;
      return new OffsetRange(e, n);
    }
    findSubWordContaining(t) {
      if (t < 0 || t >= this.elements.length || !isWordChar(this.elements[t])) return;
      let e = t;
      for (; e > 0 && isWordChar(this.elements[e - 1]) && !isUpperCase(this.elements[e]);) e--;
      let n = t;
      for (; n < this.elements.length && isWordChar(this.elements[n]) && !isUpperCase(this.elements[n]);) n++;
      return new OffsetRange(e, n);
    }
    countLinesIn(t) {
      return this.translateOffset(t.endExclusive).lineNumber - this.translateOffset(t.start).lineNumber;
    }
    isStronglyEqual(t, e) {
      return this.elements[t] === this.elements[e];
    }
    extendToFullLines(t) {
      const e = findLastMonotonous(this.firstElementOffsetByLineIdx, r => r <= t.start) ?? 0,
        n = findFirstMonotonous(this.firstElementOffsetByLineIdx, r => t.endExclusive <= r) ?? this.elements.length;
      return new OffsetRange(e, n);
    }
  };
function isWordChar(t) {
  return t >= CharCode.a && t <= CharCode.z || t >= CharCode.A && t <= CharCode.Z || t >= CharCode.Digit0 && t <= CharCode.Digit9;
}
function isUpperCase(t) {
  return t >= CharCode.A && t <= CharCode.Z;
}
var score = {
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
function getCategoryBoundaryScore(t) {
  return score[t];
}
function getCategory(t) {
  return t === CharCode.LineFeed ? 8 : t === CharCode.CarriageReturn ? 7 : isSpace(t) ? 6 : t >= CharCode.a && t <= CharCode.z ? 0 : t >= CharCode.A && t <= CharCode.Z ? 1 : t >= CharCode.Digit0 && t <= CharCode.Digit9 ? 2 : t === -1 ? 3 : t === CharCode.Comma || t === CharCode.Semicolon ? 5 : 4;
}
function computeMovedLines(t, e, n, r, i, s) {
  let {
    moves: o,
    excludedChanges: a
  } = computeMovesFromSimpleDeletionsToSimpleInsertions(t, e, n, s);
  if (!s.isValid()) return [];
  const u = t.filter(f => !a.has(f)),
    l = computeUnchangedMoves(u, r, i, e, n, s);
  return pushMany(o, l), o = joinCloseConsecutiveMoves(o), o = o.filter(f => {
    const c = f.original.toOffsetRange().slice(e).map(h => h.trim());
    return c.join(`
`).length >= 15 && countWhere(c, h => h.length >= 2) >= 2;
  }), o = removeMovesInSameDiff(t, o), o;
}
function countWhere(t, e) {
  let n = 0;
  for (const r of t) e(r) && n++;
  return n;
}
function computeMovesFromSimpleDeletionsToSimpleInsertions(t, e, n, r) {
  const i = [],
    s = t.filter(u => u.modified.isEmpty && u.original.length >= 3).map(u => new LineRangeFragment(u.original, e, u)),
    o = new Set(t.filter(u => u.original.isEmpty && u.modified.length >= 3).map(u => new LineRangeFragment(u.modified, n, u))),
    a = new Set();
  for (const u of s) {
    let l = -1,
      f;
    for (const c of o) {
      const m = u.computeSimilarity(c);
      m > l && (l = m, f = c);
    }
    if (l > .9 && f && (o.delete(f), i.push(new LineRangeMapping(u.range, f.range)), a.add(u.source), a.add(f.source)), !r.isValid()) return {
      moves: i,
      excludedChanges: a
    };
  }
  return {
    moves: i,
    excludedChanges: a
  };
}
function computeUnchangedMoves(t, e, n, r, i, s) {
  const o = [],
    a = new SetMap();
  for (const m of t) for (let h = m.original.startLineNumber; h < m.original.endLineNumberExclusive - 2; h++) {
    const g = `${e[h - 1]}:${e[h + 1 - 1]}:${e[h + 2 - 1]}`;
    a.add(g, {
      range: new LineRange(h, h + 3)
    });
  }
  const u = [];
  t.sort(compareBy(m => m.modified.startLineNumber, numberComparator));
  for (const m of t) {
    let h = [];
    for (let g = m.modified.startLineNumber; g < m.modified.endLineNumberExclusive - 2; g++) {
      const p = `${n[g - 1]}:${n[g + 1 - 1]}:${n[g + 2 - 1]}`,
        E = new LineRange(g, g + 3),
        d = [];
      a.forEach(p, ({
        range: w
      }) => {
        for (const N of h) if (N.originalLineRange.endLineNumberExclusive + 1 === w.endLineNumberExclusive && N.modifiedLineRange.endLineNumberExclusive + 1 === E.endLineNumberExclusive) {
          N.originalLineRange = new LineRange(N.originalLineRange.startLineNumber, w.endLineNumberExclusive), N.modifiedLineRange = new LineRange(N.modifiedLineRange.startLineNumber, E.endLineNumberExclusive), d.push(N);
          return;
        }
        const b = {
          modifiedLineRange: E,
          originalLineRange: w
        };
        u.push(b), d.push(b);
      }), h = d;
    }
    if (!s.isValid()) return [];
  }
  u.sort(reverseOrder(compareBy(m => m.modifiedLineRange.length, numberComparator)));
  const l = new LineRangeSet(),
    f = new LineRangeSet();
  for (const m of u) {
    const h = m.modifiedLineRange.startLineNumber - m.originalLineRange.startLineNumber,
      g = l.subtractFrom(m.modifiedLineRange),
      p = f.subtractFrom(m.originalLineRange).getWithDelta(h),
      E = g.getIntersection(p);
    for (const d of E.ranges) {
      if (d.length < 3) continue;
      const w = d,
        b = d.delta(-h);
      o.push(new LineRangeMapping(b, w)), l.addRange(w), f.addRange(b);
    }
  }
  o.sort(compareBy(m => m.original.startLineNumber, numberComparator));
  const c = new MonotonousArray(t);
  for (let m = 0; m < o.length; m++) {
    const h = o[m],
      g = c.findLastMonotonous(v => v.original.startLineNumber <= h.original.startLineNumber),
      p = findLastMonotonous(t, v => v.modified.startLineNumber <= h.modified.startLineNumber),
      E = Math.max(h.original.startLineNumber - g.original.startLineNumber, h.modified.startLineNumber - p.modified.startLineNumber),
      d = c.findLastMonotonous(v => v.original.startLineNumber < h.original.endLineNumberExclusive),
      w = findLastMonotonous(t, v => v.modified.startLineNumber < h.modified.endLineNumberExclusive),
      b = Math.max(d.original.endLineNumberExclusive - h.original.endLineNumberExclusive, w.modified.endLineNumberExclusive - h.modified.endLineNumberExclusive);
    let N;
    for (N = 0; N < E; N++) {
      const v = h.original.startLineNumber - N - 1,
        S = h.modified.startLineNumber - N - 1;
      if (v > r.length || S > i.length || l.contains(S) || f.contains(v) || !areLinesSimilar(r[v - 1], i[S - 1], s)) break;
    }
    N > 0 && (f.addRange(new LineRange(h.original.startLineNumber - N, h.original.startLineNumber)), l.addRange(new LineRange(h.modified.startLineNumber - N, h.modified.startLineNumber)));
    let _;
    for (_ = 0; _ < b; _++) {
      const v = h.original.endLineNumberExclusive + _,
        S = h.modified.endLineNumberExclusive + _;
      if (v > r.length || S > i.length || l.contains(S) || f.contains(v) || !areLinesSimilar(r[v - 1], i[S - 1], s)) break;
    }
    _ > 0 && (f.addRange(new LineRange(h.original.endLineNumberExclusive, h.original.endLineNumberExclusive + _)), l.addRange(new LineRange(h.modified.endLineNumberExclusive, h.modified.endLineNumberExclusive + _))), (N > 0 || _ > 0) && (o[m] = new LineRangeMapping(new LineRange(h.original.startLineNumber - N, h.original.endLineNumberExclusive + _), new LineRange(h.modified.startLineNumber - N, h.modified.endLineNumberExclusive + _)));
  }
  return o;
}
function areLinesSimilar(t, e, n) {
  if (t.trim() === e.trim()) return !0;
  if (t.length > 300 && e.length > 300) return !1;
  const i = new MyersDiffAlgorithm().compute(new LinesSliceCharSequence([t], new Range(1, 1, 1, t.length), !1), new LinesSliceCharSequence([e], new Range(1, 1, 1, e.length), !1), n);
  let s = 0;
  const o = SequenceDiff.invert(i.diffs, t.length);
  for (const f of o) f.seq1Range.forEach(c => {
    isSpace(t.charCodeAt(c)) || s++;
  });
  function a(f) {
    let c = 0;
    for (let m = 0; m < t.length; m++) isSpace(f.charCodeAt(m)) || c++;
    return c;
  }
  const u = a(t.length > e.length ? t : e);
  return s / u > .6 && u > 10;
}
function joinCloseConsecutiveMoves(t) {
  if (t.length === 0) return t;
  t.sort(compareBy(n => n.original.startLineNumber, numberComparator));
  const e = [t[0]];
  for (let n = 1; n < t.length; n++) {
    const r = e[e.length - 1],
      i = t[n],
      s = i.original.startLineNumber - r.original.endLineNumberExclusive,
      o = i.modified.startLineNumber - r.modified.endLineNumberExclusive;
    if (s >= 0 && o >= 0 && s + o <= 2) {
      e[e.length - 1] = r.join(i);
      continue;
    }
    e.push(i);
  }
  return e;
}
function removeMovesInSameDiff(t, e) {
  const n = new MonotonousArray(t);
  return e = e.filter(r => {
    const i = n.findLastMonotonous(a => a.original.startLineNumber < r.original.endLineNumberExclusive) || new LineRangeMapping(new LineRange(1, 1), new LineRange(1, 1)),
      s = findLastMonotonous(t, a => a.modified.startLineNumber < r.modified.endLineNumberExclusive);
    return i !== s;
  }), e;
}
function optimizeSequenceDiffs(t, e, n) {
  let r = n;
  return r = joinSequenceDiffsByShifting(t, e, r), r = joinSequenceDiffsByShifting(t, e, r), r = shiftSequenceDiffs(t, e, r), r;
}
function joinSequenceDiffsByShifting(t, e, n) {
  if (n.length === 0) return n;
  const r = [];
  r.push(n[0]);
  for (let s = 1; s < n.length; s++) {
    const o = r[r.length - 1];
    let a = n[s];
    if (a.seq1Range.isEmpty || a.seq2Range.isEmpty) {
      const u = a.seq1Range.start - o.seq1Range.endExclusive;
      let l;
      for (l = 1; l <= u && !(t.getElement(a.seq1Range.start - l) !== t.getElement(a.seq1Range.endExclusive - l) || e.getElement(a.seq2Range.start - l) !== e.getElement(a.seq2Range.endExclusive - l)); l++);
      if (l--, l === u) {
        r[r.length - 1] = new SequenceDiff(new OffsetRange(o.seq1Range.start, a.seq1Range.endExclusive - u), new OffsetRange(o.seq2Range.start, a.seq2Range.endExclusive - u));
        continue;
      }
      a = a.delta(-l);
    }
    r.push(a);
  }
  const i = [];
  for (let s = 0; s < r.length - 1; s++) {
    const o = r[s + 1];
    let a = r[s];
    if (a.seq1Range.isEmpty || a.seq2Range.isEmpty) {
      const u = o.seq1Range.start - a.seq1Range.endExclusive;
      let l;
      for (l = 0; l < u && !(!t.isStronglyEqual(a.seq1Range.start + l, a.seq1Range.endExclusive + l) || !e.isStronglyEqual(a.seq2Range.start + l, a.seq2Range.endExclusive + l)); l++);
      if (l === u) {
        r[s + 1] = new SequenceDiff(new OffsetRange(a.seq1Range.start + u, o.seq1Range.endExclusive), new OffsetRange(a.seq2Range.start + u, o.seq2Range.endExclusive));
        continue;
      }
      l > 0 && (a = a.delta(l));
    }
    i.push(a);
  }
  return r.length > 0 && i.push(r[r.length - 1]), i;
}
function shiftSequenceDiffs(t, e, n) {
  if (!t.getBoundaryScore || !e.getBoundaryScore) return n;
  for (let r = 0; r < n.length; r++) {
    const i = r > 0 ? n[r - 1] : void 0,
      s = n[r],
      o = r + 1 < n.length ? n[r + 1] : void 0,
      a = new OffsetRange(i ? i.seq1Range.endExclusive + 1 : 0, o ? o.seq1Range.start - 1 : t.length),
      u = new OffsetRange(i ? i.seq2Range.endExclusive + 1 : 0, o ? o.seq2Range.start - 1 : e.length);
    s.seq1Range.isEmpty ? n[r] = shiftDiffToBetterPosition(s, t, e, a, u) : s.seq2Range.isEmpty && (n[r] = shiftDiffToBetterPosition(s.swap(), e, t, u, a).swap());
  }
  return n;
}
function shiftDiffToBetterPosition(t, e, n, r, i) {
  let o = 1;
  for (; t.seq1Range.start - o >= r.start && t.seq2Range.start - o >= i.start && n.isStronglyEqual(t.seq2Range.start - o, t.seq2Range.endExclusive - o) && o < 100;) o++;
  o--;
  let a = 0;
  for (; t.seq1Range.start + a < r.endExclusive && t.seq2Range.endExclusive + a < i.endExclusive && n.isStronglyEqual(t.seq2Range.start + a, t.seq2Range.endExclusive + a) && a < 100;) a++;
  if (o === 0 && a === 0) return t;
  let u = 0,
    l = -1;
  for (let f = -o; f <= a; f++) {
    const c = t.seq2Range.start + f,
      m = t.seq2Range.endExclusive + f,
      h = t.seq1Range.start + f,
      g = e.getBoundaryScore(h) + n.getBoundaryScore(c) + n.getBoundaryScore(m);
    g > l && (l = g, u = f);
  }
  return t.delta(u);
}
function removeShortMatches(t, e, n) {
  const r = [];
  for (const i of n) {
    const s = r[r.length - 1];
    if (!s) {
      r.push(i);
      continue;
    }
    i.seq1Range.start - s.seq1Range.endExclusive <= 2 || i.seq2Range.start - s.seq2Range.endExclusive <= 2 ? r[r.length - 1] = new SequenceDiff(s.seq1Range.join(i.seq1Range), s.seq2Range.join(i.seq2Range)) : r.push(i);
  }
  return r;
}
function extendDiffsToEntireWordIfAppropriate(t, e, n, r, i = !1) {
  const s = SequenceDiff.invert(n, t.length),
    o = [];
  let a = new OffsetPair(0, 0);
  function u(f, c) {
    if (f.offset1 < a.offset1 || f.offset2 < a.offset2) return;
    const m = r(t, f.offset1),
      h = r(e, f.offset2);
    if (!m || !h) return;
    let g = new SequenceDiff(m, h);
    const p = g.intersect(c);
    let E = p.seq1Range.length,
      d = p.seq2Range.length;
    for (; s.length > 0;) {
      const w = s[0];
      if (!(w.seq1Range.intersects(g.seq1Range) || w.seq2Range.intersects(g.seq2Range))) break;
      const N = r(t, w.seq1Range.start),
        _ = r(e, w.seq2Range.start),
        v = new SequenceDiff(N, _),
        S = v.intersect(w);
      if (E += S.seq1Range.length, d += S.seq2Range.length, g = g.join(v), g.seq1Range.endExclusive >= w.seq1Range.endExclusive) s.shift();else break;
    }
    (i && E + d < g.seq1Range.length + g.seq2Range.length || E + d < (g.seq1Range.length + g.seq2Range.length) * 2 / 3) && o.push(g), a = g.getEndExclusives();
  }
  for (; s.length > 0;) {
    const f = s.shift();
    f.seq1Range.isEmpty || (u(f.getStarts(), f), u(f.getEndExclusives().delta(-1), f));
  }
  return mergeSequenceDiffs(n, o);
}
function mergeSequenceDiffs(t, e) {
  const n = [];
  for (; t.length > 0 || e.length > 0;) {
    const r = t[0],
      i = e[0];
    let s;
    r && (!i || r.seq1Range.start < i.seq1Range.start) ? s = t.shift() : s = e.shift(), n.length > 0 && n[n.length - 1].seq1Range.endExclusive >= s.seq1Range.start ? n[n.length - 1] = n[n.length - 1].join(s) : n.push(s);
  }
  return n;
}
function removeVeryShortMatchingLinesBetweenDiffs(t, e, n) {
  let r = n;
  if (r.length === 0) return r;
  let i = 0,
    s;
  do {
    s = !1;
    const a = [r[0]];
    for (let u = 1; u < r.length; u++) {
      let l = function (h, g) {
        const p = new OffsetRange(c.seq1Range.endExclusive, f.seq1Range.start);
        return t.getText(p).replace(/\s/g, "").length <= 4 && (h.seq1Range.length + h.seq2Range.length > 5 || g.seq1Range.length + g.seq2Range.length > 5);
      };
      var o = l;
      const f = r[u],
        c = a[a.length - 1];
      l(c, f) ? (s = !0, a[a.length - 1] = a[a.length - 1].join(f)) : a.push(f);
    }
    r = a;
  } while (i++ < 10 && s);
  return r;
}
function removeVeryShortMatchingTextBetweenLongDiffs(t, e, n) {
  let r = n;
  if (r.length === 0) return r;
  let i = 0,
    s;
  do {
    s = !1;
    const u = [r[0]];
    for (let l = 1; l < r.length; l++) {
      let f = function (g, p) {
        const E = new OffsetRange(m.seq1Range.endExclusive, c.seq1Range.start);
        if (t.countLinesIn(E) > 5 || E.length > 500) return !1;
        const w = t.getText(E).trim();
        if (w.length > 20 || w.split(/\r\n|\r|\n/).length > 1) return !1;
        const b = t.countLinesIn(g.seq1Range),
          N = g.seq1Range.length,
          _ = e.countLinesIn(g.seq2Range),
          v = g.seq2Range.length,
          S = t.countLinesIn(p.seq1Range),
          L = p.seq1Range.length,
          y = e.countLinesIn(p.seq2Range),
          D = p.seq2Range.length,
          x = 130;
        function k(G) {
          return Math.min(G, x);
        }
        return Math.pow(Math.pow(k(b * 40 + N), 1.5) + Math.pow(k(_ * 40 + v), 1.5), 1.5) + Math.pow(Math.pow(k(S * 40 + L), 1.5) + Math.pow(k(y * 40 + D), 1.5), 1.5) > (x ** 1.5) ** 1.5 * 1.3;
      };
      var o = f;
      const c = r[l],
        m = u[u.length - 1];
      f(m, c) ? (s = !0, u[u.length - 1] = u[u.length - 1].join(c)) : u.push(c);
    }
    r = u;
  } while (i++ < 10 && s);
  const a = [];
  return forEachWithNeighbors(r, (u, l, f) => {
    let c = l;
    function m(w) {
      return w.length > 0 && w.trim().length <= 3 && l.seq1Range.length + l.seq2Range.length > 100;
    }
    const h = t.extendToFullLines(l.seq1Range),
      g = t.getText(new OffsetRange(h.start, l.seq1Range.start));
    m(g) && (c = c.deltaStart(-g.length));
    const p = t.getText(new OffsetRange(l.seq1Range.endExclusive, h.endExclusive));
    m(p) && (c = c.deltaEnd(p.length));
    const E = SequenceDiff.fromOffsetPairs(u ? u.getEndExclusives() : OffsetPair.zero, f ? f.getStarts() : OffsetPair.max),
      d = c.intersect(E);
    a.length > 0 && d.getStarts().equals(a[a.length - 1].getEndExclusives()) ? a[a.length - 1] = a[a.length - 1].join(d) : a.push(d);
  }), a;
}
var LineSequence2 = class {
  constructor(t, e) {
    this.trimmedHash = t, this.lines = e;
  }
  getElement(t) {
    return this.trimmedHash[t];
  }
  get length() {
    return this.trimmedHash.length;
  }
  getBoundaryScore(t) {
    const e = t === 0 ? 0 : getIndentation(this.lines[t - 1]),
      n = t === this.lines.length ? 0 : getIndentation(this.lines[t]);
    return 1e3 - (e + n);
  }
  getText(t) {
    return this.lines.slice(t.start, t.endExclusive).join(`
`);
  }
  isStronglyEqual(t, e) {
    return this.lines[t] === this.lines[e];
  }
};
function getIndentation(t) {
  let e = 0;
  for (; e < t.length && (t.charCodeAt(e) === CharCode.Space || t.charCodeAt(e) === CharCode.Tab);) e++;
  return e;
}
var DefaultLinesDiffComputer = class {
  constructor() {
    this.dynamicProgrammingDiffing = new DynamicProgrammingDiffing(), this.myersDiffingAlgorithm = new MyersDiffAlgorithm(), this.streamingDPDiffing = new StreamingDPDiffing();
  }
  computeDiff(t, e, n) {
    if (t.length === 0 && e.length === 0) return new LinesDiff([], [], !1);
    if (t.length === 0) return new LinesDiff([new DetailedLineRangeMapping(new LineRange(1, 1), new LineRange(1, e.length + 1), void 0)], [], !1);
    if (e.length === 0) return new LinesDiff([new DetailedLineRangeMapping(new LineRange(1, t.length + 1), new LineRange(1, 1), void 0)], [], !1);
    if (t.length <= 1 && equals(t, e, (L, y) => L === y)) return new LinesDiff([], [], !1);
    if (t.length === 1 && t[0].length === 0 || e.length === 1 && e[0].length === 0) return new LinesDiff([new DetailedLineRangeMapping(new LineRange(1, t.length + 1), new LineRange(1, e.length + 1), [new RangeMapping(new Range(1, 1, t.length, t[t.length - 1].length + 1), new Range(1, 1, e.length, e[e.length - 1].length + 1))])], [], !1);
    const r = n.maxComputationTimeMs === 0 ? InfiniteTimeout.instance : new DateTimeout(n.maxComputationTimeMs, n.shouldGracefullyFallBackOnTimeout),
      i = !n.ignoreTrimWhitespace,
      s = new Map();
    function o(L) {
      let y = s.get(L);
      return y === void 0 && (y = s.size, s.set(L, y)), y;
    }
    const a = t.length * e.length < 1e6 && n.onlyCareAboutPrefixOfOriginalLines === !0,
      u = L => {
        const y = [];
        for (const D of L) {
          if (!r.isValid()) return;
          y.push(o(a ? D : D.trim()));
        }
        return y;
      },
      l = u(t),
      f = l && u(e);
    if (!l || !f) return new LinesDiff([new DetailedLineRangeMapping(new LineRange(1, t.length + 1), new LineRange(1, e.length + 1), [new RangeMapping(new Range(1, 1, t.length, t[t.length - 1].length + 1), new Range(1, 1, e.length, e[e.length - 1].length + 1))])], [], !0);
    const c = t.every(L => L.trim().length === 0),
      m = new LineSequence2(l, t),
      h = new LineSequence2(f, e),
      g = a ? c ? DiffAlgorithmResult.trivial(m, h) : this.streamingDPDiffing.compute(m, h, r, (L, y) => t[L] === e[y] ? e[y].length === 0 ? .1 : 1 + Math.log(1 + e[y].length) : .99) : m.length + h.length < 1700 ? this.dynamicProgrammingDiffing.compute(m, h, r, (L, y) => t[L] === e[y] ? e[y].length === 0 ? .1 : 1 + Math.log(1 + e[y].length) : .99) : this.myersDiffingAlgorithm.compute(m, h, r);
    let p = g.diffs,
      E = g.hitTimeout;
    if (a) {
      const L = p.map(y => new DetailedLineRangeMapping(new LineRange(y.seq1Range.start + 1, y.seq1Range.endExclusive + 1), new LineRange(y.seq2Range.start + 1, y.seq2Range.endExclusive + 1), void 0));
      return new LinesDiff(L, [], E);
    }
    const d = E;
    if (p = optimizeSequenceDiffs(m, h, p), p = removeVeryShortMatchingLinesBetweenDiffs(m, h, p), n.skipDiffRefinement || n.shouldGracefullyFallBackOnTimeout === !0 && E) {
      const L = p.map(y => new DetailedLineRangeMapping(new LineRange(y.seq1Range.start + 1, y.seq1Range.endExclusive + 1), new LineRange(y.seq2Range.start + 1, y.seq2Range.endExclusive + 1), void 0));
      return new LinesDiff(L, [], E);
    }
    const w = [],
      b = L => {
        if (i) for (let y = 0; y < L; y++) {
          const D = N + y,
            x = _ + y;
          if (t[D] !== e[x]) {
            const k = this.refineDiff(t, e, new SequenceDiff(new OffsetRange(D, D + 1), new OffsetRange(x, x + 1)), r, i, n);
            for (const G of k.mappings) w.push(G);
            k.hitTimeout && (E = !0);
          }
        }
      };
    let N = 0,
      _ = 0;
    for (const L of p) {
      if (n.shouldGracefullyFallBackOnTimeout === !0 && E) {
        const x = p.map(k => new DetailedLineRangeMapping(new LineRange(k.seq1Range.start + 1, k.seq1Range.endExclusive + 1), new LineRange(k.seq2Range.start + 1, k.seq2Range.endExclusive + 1), void 0));
        return new LinesDiff(x, [], d);
      }
      assertFn(() => L.seq1Range.start - N === L.seq2Range.start - _);
      const y = L.seq1Range.start - N;
      b(y), N = L.seq1Range.endExclusive, _ = L.seq2Range.endExclusive;
      const D = this.refineDiff(t, e, L, r, i, n);
      D.hitTimeout && (E = !0);
      for (const x of D.mappings) w.push(x);
    }
    b(t.length - N);
    const v = lineRangeMappingFromRangeMappings(w, new ArrayText(t), new ArrayText(e));
    let S = [];
    if (n.computeMoves && (S = this.computeMoves(v, t, e, l, f, r, i, n)), assertFn(() => {
      function L(D, x) {
        if (D.lineNumber < 1 || D.lineNumber > x.length) return !1;
        const k = x[D.lineNumber - 1];
        return !(D.column < 1 || D.column > k.length + 1);
      }
      function y(D, x) {
        return !(D.startLineNumber < 1 || D.startLineNumber > x.length + 1 || D.endLineNumberExclusive < 1 || D.endLineNumberExclusive > x.length + 1);
      }
      for (const D of v) {
        if (!D.innerChanges) return !1;
        for (const x of D.innerChanges) if (!(L(x.modifiedRange.getStartPosition(), e) && L(x.modifiedRange.getEndPosition(), e) && L(x.originalRange.getStartPosition(), t) && L(x.originalRange.getEndPosition(), t))) return !1;
        if (!y(D.modified, e) || !y(D.original, t)) return !1;
      }
      return !0;
    }), n.shouldGracefullyFallBackOnTimeout === !0 && E && !d) {
      const L = p.map(y => new DetailedLineRangeMapping(new LineRange(y.seq1Range.start + 1, y.seq1Range.endExclusive + 1), new LineRange(y.seq2Range.start + 1, y.seq2Range.endExclusive + 1), void 0));
      return new LinesDiff(L, [], d);
    }
    return new LinesDiff(v, S, E);
  }
  computeMoves(t, e, n, r, i, s, o, a) {
    return computeMovedLines(t, e, n, r, i, s).map(f => {
      const c = this.refineDiff(e, n, new SequenceDiff(f.original.toOffsetRange(), f.modified.toOffsetRange()), s, o, a),
        m = lineRangeMappingFromRangeMappings(c.mappings, new ArrayText(e), new ArrayText(n), !0);
      return new MovedText(f, m);
    });
  }
  refineDiff(t, e, n, r, i, s) {
    const a = toLineRangeMapping(n).toRangeMapping2(t, e),
      u = new LinesSliceCharSequence(t, a.originalRange, i),
      l = new LinesSliceCharSequence(e, a.modifiedRange, i),
      f = u.length + l.length < 500 ? this.dynamicProgrammingDiffing.compute(u, l, r) : this.myersDiffingAlgorithm.compute(u, l, r),
      c = !1;
    let m = f.diffs;
    c && SequenceDiff.assertSorted(m), m = optimizeSequenceDiffs(u, l, m), c && SequenceDiff.assertSorted(m), m = extendDiffsToEntireWordIfAppropriate(u, l, m, (g, p) => g.findWordContaining(p)), c && SequenceDiff.assertSorted(m), s.extendToSubwords && (m = extendDiffsToEntireWordIfAppropriate(u, l, m, (g, p) => g.findSubWordContaining(p), !0), c && SequenceDiff.assertSorted(m)), m = removeShortMatches(u, l, m), c && SequenceDiff.assertSorted(m), m = removeVeryShortMatchingTextBetweenLongDiffs(u, l, m), c && SequenceDiff.assertSorted(m);
    const h = m.map(g => new RangeMapping(u.translateRange(g.seq1Range), l.translateRange(g.seq2Range)));
    return c && RangeMapping.assertSorted(h), {
      mappings: h,
      hitTimeout: f.hitTimeout
    };
  }
};
function toLineRangeMapping(t) {
  return new LineRangeMapping(new LineRange(t.seq1Range.start + 1, t.seq1Range.endExclusive + 1), new LineRange(t.seq2Range.start + 1, t.seq2Range.endExclusive + 1));
}
var linesDiffComputers = {
  getLegacy: () => new LegacyLinesDiffComputer(),
  getDefault: () => new DefaultLinesDiffComputer()
};
function tokenizeByLines(t) {
  let e = [],
    n = "";
  for (let r = 0; r < t.length; r++) n += t[r], t[r] === `
` && (e.push(n), n = "");
  return n !== "" && e.push(n), e;
}
function tokenizeCode(t) {
  const e = [];
  let n = "individual",
    r = "";
  for (let i = 0; i < t.length; i++) {
    const s = t[i];
    if (s.match(/[\p{L}\p{N}_]/u)) {
      if (n === "word" || n === "whitespace") {
        r += s, n = "word";
        continue;
      } else r !== "" && e.push(r), r = s, n = "word";
    } else if (s === "\r" || s === `
`) {
      if (n === "newline" && r === "\r" && s === `
`) {
        r += s;
        continue;
      } else r !== "" && e.push(r), r = s, n = "newline";
    } else if (s === " " || s === "	") {
      if (n === "whitespace") {
        r += s;
        continue;
      } else r !== "" && e.push(r), r = s, n = "whitespace";
    } else (r !== "" || n === "whitespace") && e.push(r), r = s, n = "individual";
  }
  return r !== "" && e.push(r), e;
}
function computeWordDiff(t, e, n) {
  let r = tokenizeCode(t),
    i = tokenizeCode(e);
  if (i.length * r.length > 1e7 && (r = tokenizeByLines(t), i = tokenizeByLines(e)), i.length === 0 && r.length === 0) return {
    identical: !0,
    quitEarly: !1,
    changes: []
  };
  if (i.length === 0) return {
    identical: !1,
    quitEarly: !1,
    changes: [[r.join(""), !1, !0]]
  };
  if (r.length === 0) return {
    identical: !1,
    quitEarly: !1,
    changes: [[i.join(""), !0, !1]]
  };
  const o = linesDiffComputers.getDefault().computeDiff(r, i, n),
    a = o.changes.length > 0 ? !1 : t === e;
  function u(l) {
    let f = [],
      c = 1;
    for (const m of l) m.original.startLineNumber > c && f.push([r.slice(c - 1, m.original.startLineNumber - 1).join(""), !1, !1]), c = m.original.endLineNumberExclusive, m.modified.startLineNumber !== m.modified.endLineNumberExclusive && f.push([i.slice(m.modified.startLineNumber - 1, m.modified.endLineNumberExclusive - 1).join(""), !0, !1]), m.original.startLineNumber !== m.original.endLineNumberExclusive && f.push([r.slice(m.original.startLineNumber - 1, m.original.endLineNumberExclusive - 1).join(""), !1, !0]);
    return c <= r.length && f.push([r.slice(c - 1).join(""), !1, !1]), f;
  }
  return {
    identical: a,
    quitEarly: o.hitTimeout,
    changes: u(o.changes)
  };
}
function assert2(t, e) {
  if (!t) throw new Error(e);
}