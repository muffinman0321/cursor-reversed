var Eci,
  Nuh,
  Luh = L({
    "linesSliceCharSequence.js"() {
      "use strict";

      E(), p4(), T0(), $3(), qc(), Js(), C2r(), Eci = class {
        constructor(t, e, n) {
          this.lines = t, this.range = e, this.considerWhitespaceChanges = n, this.elements = [], this.firstElementOffsetByLineIdx = [], this.lineStartOffsets = [], this.trimmedWsLengthsByLineIdx = [], this.firstElementOffsetByLineIdx.push(0);
          for (let i = this.range.startLineNumber; i <= this.range.endLineNumber; i++) {
            let r = t[i - 1],
              s = 0;
            i === this.range.startLineNumber && this.range.startColumn > 1 && (s = this.range.startColumn - 1, r = r.substring(s)), this.lineStartOffsets.push(s);
            let o = 0;
            if (!n) {
              const l = r.trimStart();
              o = r.length - l.length, r = l.trimEnd();
            }
            this.trimmedWsLengthsByLineIdx.push(o);
            const a = i === this.range.endLineNumber ? Math.min(this.range.endColumn - 1 - s - o, r.length) : r.length;
            for (let l = 0; l < a; l++) this.elements.push(r.charCodeAt(l));
            i < this.range.endLineNumber && (this.elements.push(10), this.firstElementOffsetByLineIdx.push(this.elements.length));
          }
        }
        toString() {
          return `Slice: "${this.text}"`;
        }
        get text() {
          return this.getText(new km(0, this.length));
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
          const e = Duh(t > 0 ? this.elements[t - 1] : -1),
            n = Duh(t < this.elements.length ? this.elements[t] : -1);
          if (e === 7 && n === 8) return 0;
          if (e === 8) return 150;
          let i = 0;
          return e !== n && (i += 10, e === 0 && n === 1 && (i += 1)), i += Muh(e), i += Muh(n), i;
        }
        translateOffset(t, e = "right") {
          const n = Cpn(this.firstElementOffsetByLineIdx, r => r <= t),
            i = t - this.firstElementOffsetByLineIdx[n];
          return new rr(this.range.startLineNumber + n, 1 + this.lineStartOffsets[n] + i + (i === 0 && e === "left" ? 0 : this.trimmedWsLengthsByLineIdx[n]));
        }
        translateRange(t) {
          const e = this.translateOffset(t.start, "right"),
            n = this.translateOffset(t.endExclusive, "left");
          return n.isBefore(e) ? zt.fromPositions(n, n) : zt.fromPositions(e, n);
        }
        findWordContaining(t) {
          if (t < 0 || t >= this.elements.length || !Ibn(this.elements[t])) return;
          let e = t;
          for (; e > 0 && Ibn(this.elements[e - 1]);) e--;
          let n = t;
          for (; n < this.elements.length && Ibn(this.elements[n]);) n++;
          return new km(e, n);
        }
        findSubWordContaining(t) {
          if (t < 0 || t >= this.elements.length || !Ibn(this.elements[t])) return;
          let e = t;
          for (; e > 0 && Ibn(this.elements[e - 1]) && !Puh(this.elements[e]);) e--;
          let n = t;
          for (; n < this.elements.length && Ibn(this.elements[n]) && !Puh(this.elements[n]);) n++;
          return new km(e, n);
        }
        countLinesIn(t) {
          return this.translateOffset(t.endExclusive).lineNumber - this.translateOffset(t.start).lineNumber;
        }
        isStronglyEqual(t, e) {
          return this.elements[t] === this.elements[e];
        }
        extendToFullLines(t) {
          const e = wpn(this.firstElementOffsetByLineIdx, i => i <= t.start) ?? 0,
            n = HYy(this.firstElementOffsetByLineIdx, i => t.endExclusive <= i) ?? this.elements.length;
          return new km(e, n);
        }
      }, Nuh = {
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
function Og1(t, e, n, i, r, s) {
  let {
    moves: o,
    excludedChanges: a
  } = Bg1(t, e, n, s);
  if (!s.isValid()) return [];
  const l = t.filter(u => !a.has(u)),
    c = Ug1(l, i, r, e, n, s);
  return UPo(o, c), o = jg1(o), o = o.filter(u => {
    const d = u.original.toOffsetRange().slice(e).map(p => p.trim());
    return d.join(`
`).length >= 15 && Fg1(d, p => p.length >= 2) >= 2;
  }), o = $g1(t, o), o;
}
function Fg1(t, e) {
  let n = 0;
  for (const i of t) e(i) && n++;
  return n;
}
function Bg1(t, e, n, i) {
  const r = [],
    s = t.filter(l => l.modified.isEmpty && l.original.length >= 3).map(l => new JJo(l.original, e, l)),
    o = new Set(t.filter(l => l.original.isEmpty && l.modified.length >= 3).map(l => new JJo(l.modified, n, l))),
    a = new Set();
  for (const l of s) {
    let c = -1,
      u;
    for (const d of o) {
      const h = l.computeSimilarity(d);
      h > c && (c = h, u = d);
    }
    if (c > .9 && u && (o.delete(u), r.push(new S0e(l.range, u.range)), a.add(l.source), a.add(u.source)), !i.isValid()) return {
      moves: r,
      excludedChanges: a
    };
  }
  return {
    moves: r,
    excludedChanges: a
  };
}
function Ug1(t, e, n, i, r, s) {
  const o = [],
    a = new Epn();
  for (const h of t) for (let p = h.original.startLineNumber; p < h.original.endLineNumberExclusive - 2; p++) {
    const f = `${e[p - 1]}:${e[p + 1 - 1]}:${e[p + 2 - 1]}`;
    a.add(f, {
      range: new md(p, p + 3)
    });
  }
  const l = [];
  t.sort(x6(h => h.modified.startLineNumber, Ij));
  for (const h of t) {
    let p = [];
    for (let f = h.modified.startLineNumber; f < h.modified.endLineNumberExclusive - 2; f++) {
      const g = `${n[f - 1]}:${n[f + 1 - 1]}:${n[f + 2 - 1]}`,
        _ = new md(f, f + 3),
        b = [];
      a.forEach(g, ({
        range: y
      }) => {
        for (const k of p) if (k.originalLineRange.endLineNumberExclusive + 1 === y.endLineNumberExclusive && k.modifiedLineRange.endLineNumberExclusive + 1 === _.endLineNumberExclusive) {
          k.originalLineRange = new md(k.originalLineRange.startLineNumber, y.endLineNumberExclusive), k.modifiedLineRange = new md(k.modifiedLineRange.startLineNumber, _.endLineNumberExclusive), b.push(k);
          return;
        }
        const S = {
          modifiedLineRange: _,
          originalLineRange: y
        };
        l.push(S), b.push(S);
      }), p = b;
    }
    if (!s.isValid()) return [];
  }
  l.sort(ipd(x6(h => h.modifiedLineRange.length, Ij)));
  const c = new a1t(),
    u = new a1t();
  for (const h of l) {
    const p = h.modifiedLineRange.startLineNumber - h.originalLineRange.startLineNumber,
      f = c.subtractFrom(h.modifiedLineRange),
      g = u.subtractFrom(h.originalLineRange).getWithDelta(p),
      _ = f.getIntersection(g);
    for (const b of _.ranges) {
      if (b.length < 3) continue;
      const y = b,
        S = b.delta(-p);
      o.push(new S0e(S, y)), c.addRange(y), u.addRange(S);
    }
  }
  o.sort(x6(h => h.original.startLineNumber, Ij));
  const d = new MPo(t);
  for (let h = 0; h < o.length; h++) {
    const p = o[h],
      f = d.findLastMonotonous(T => T.original.startLineNumber <= p.original.startLineNumber),
      g = wpn(t, T => T.modified.startLineNumber <= p.modified.startLineNumber),
      _ = Math.max(p.original.startLineNumber - f.original.startLineNumber, p.modified.startLineNumber - g.modified.startLineNumber),
      b = d.findLastMonotonous(T => T.original.startLineNumber < p.original.endLineNumberExclusive),
      y = wpn(t, T => T.modified.startLineNumber < p.modified.endLineNumberExclusive),
      S = Math.max(b.original.endLineNumberExclusive - p.original.endLineNumberExclusive, y.modified.endLineNumberExclusive - p.modified.endLineNumberExclusive);
    let k;
    for (k = 0; k < _; k++) {
      const T = p.original.startLineNumber - k - 1,
        I = p.modified.startLineNumber - k - 1;
      if (T > i.length || I > r.length || c.contains(I) || u.contains(T) || !Ouh(i[T - 1], r[I - 1], s)) break;
    }
    k > 0 && (u.addRange(new md(p.original.startLineNumber - k, p.original.startLineNumber)), c.addRange(new md(p.modified.startLineNumber - k, p.modified.startLineNumber)));
    let w;
    for (w = 0; w < S; w++) {
      const T = p.original.endLineNumberExclusive + w,
        I = p.modified.endLineNumberExclusive + w;
      if (T > i.length || I > r.length || c.contains(I) || u.contains(T) || !Ouh(i[T - 1], r[I - 1], s)) break;
    }
    w > 0 && (u.addRange(new md(p.original.endLineNumberExclusive, p.original.endLineNumberExclusive + w)), c.addRange(new md(p.modified.endLineNumberExclusive, p.modified.endLineNumberExclusive + w))), (k > 0 || w > 0) && (o[h] = new S0e(new md(p.original.startLineNumber - k, p.original.endLineNumberExclusive + w), new md(p.modified.startLineNumber - k, p.modified.endLineNumberExclusive + w)));
  }
  return o;
}
function Ouh(t, e, n) {
  if (t.trim() === e.trim()) return !0;
  if (t.length > 300 && e.length > 300) return !1;
  const r = new tea().compute(new Eci([t], new zt(1, 1, 1, t.length), !1), new Eci([e], new zt(1, 1, 1, e.length), !1), n);
  let s = 0;
  const o = cB.invert(r.diffs, t.length);
  for (const u of o) u.seq1Range.forEach(d => {
    QJo(t.charCodeAt(d)) || s++;
  });
  function a(u) {
    let d = 0;
    for (let h = 0; h < t.length; h++) QJo(u.charCodeAt(h)) || d++;
    return d;
  }
  const l = a(t.length > e.length ? t : e);
  return s / l > .6 && l > 10;
}
function jg1(t) {
  if (t.length === 0) return t;
  t.sort(x6(n => n.original.startLineNumber, Ij));
  const e = [t[0]];
  for (let n = 1; n < t.length; n++) {
    const i = e[e.length - 1],
      r = t[n],
      s = r.original.startLineNumber - i.original.endLineNumberExclusive,
      o = r.modified.startLineNumber - i.modified.endLineNumberExclusive;
    if (s >= 0 && o >= 0 && s + o <= 2) {
      e[e.length - 1] = i.join(r);
      continue;
    }
    e.push(r);
  }
  return e;
}
function $g1(t, e) {
  const n = new MPo(t);
  return e = e.filter(i => {
    const r = n.findLastMonotonous(a => a.original.startLineNumber < i.original.endLineNumberExclusive) || new S0e(new md(1, 1), new md(1, 1)),
      s = wpn(t, a => a.modified.startLineNumber < i.modified.endLineNumberExclusive);
    return r !== s;
  }), e;
}
var Hg1 = L({
  "computeMovedLines.js"() {
    "use strict";

    E(), Tbn(), k0e(), ho(), p4(), hu(), yD(), Luh(), C2r(), Ruh(), Js();
  }
});
function iea(t, e, n) {
  let i = n;
  return i = Fuh(t, e, i), i = Fuh(t, e, i), i = Wg1(t, e, i), i;
}
function Fuh(t, e, n) {
  if (n.length === 0) return n;
  const i = [];
  i.push(n[0]);
  for (let s = 1; s < n.length; s++) {
    const o = i[i.length - 1];
    let a = n[s];
    if (a.seq1Range.isEmpty || a.seq2Range.isEmpty) {
      const l = a.seq1Range.start - o.seq1Range.endExclusive;
      let c;
      for (c = 1; c <= l && !(t.getElement(a.seq1Range.start - c) !== t.getElement(a.seq1Range.endExclusive - c) || e.getElement(a.seq2Range.start - c) !== e.getElement(a.seq2Range.endExclusive - c)); c++);
      if (c--, c === l) {
        i[i.length - 1] = new cB(new km(o.seq1Range.start, a.seq1Range.endExclusive - l), new km(o.seq2Range.start, a.seq2Range.endExclusive - l));
        continue;
      }
      a = a.delta(-c);
    }
    i.push(a);
  }
  const r = [];
  for (let s = 0; s < i.length - 1; s++) {
    const o = i[s + 1];
    let a = i[s];
    if (a.seq1Range.isEmpty || a.seq2Range.isEmpty) {
      const l = o.seq1Range.start - a.seq1Range.endExclusive;
      let c;
      for (c = 0; c < l && !(!t.isStronglyEqual(a.seq1Range.start + c, a.seq1Range.endExclusive + c) || !e.isStronglyEqual(a.seq2Range.start + c, a.seq2Range.endExclusive + c)); c++);
      if (c === l) {
        i[s + 1] = new cB(new km(a.seq1Range.start + l, o.seq1Range.endExclusive), new km(a.seq2Range.start + l, o.seq2Range.endExclusive));
        continue;
      }
      c > 0 && (a = a.delta(c));
    }
    r.push(a);
  }
  return i.length > 0 && r.push(i[i.length - 1]), r;
}
function Wg1(t, e, n) {
  if (!t.getBoundaryScore || !e.getBoundaryScore) return n;
  for (let i = 0; i < n.length; i++) {
    const r = i > 0 ? n[i - 1] : void 0,
      s = n[i],
      o = i + 1 < n.length ? n[i + 1] : void 0,
      a = new km(r ? r.seq1Range.endExclusive + 1 : 0, o ? o.seq1Range.start - 1 : t.length),
      l = new km(r ? r.seq2Range.endExclusive + 1 : 0, o ? o.seq2Range.start - 1 : e.length);
    s.seq1Range.isEmpty ? n[i] = Buh(s, t, e, a, l) : s.seq2Range.isEmpty && (n[i] = Buh(s.swap(), e, t, l, a).swap());
  }
  return n;
}
function Buh(t, e, n, i, r) {
  let o = 1;
  for (; t.seq1Range.start - o >= i.start && t.seq2Range.start - o >= r.start && n.isStronglyEqual(t.seq2Range.start - o, t.seq2Range.endExclusive - o) && o < 100;) o++;
  o--;
  let a = 0;
  for (; t.seq1Range.start + a < i.endExclusive && t.seq2Range.endExclusive + a < r.endExclusive && n.isStronglyEqual(t.seq2Range.start + a, t.seq2Range.endExclusive + a) && a < 100;) a++;
  if (o === 0 && a === 0) return t;
  let l = 0,
    c = -1;
  for (let u = -o; u <= a; u++) {
    const d = t.seq2Range.start + u,
      h = t.seq2Range.endExclusive + u,
      p = t.seq1Range.start + u,
      f = e.getBoundaryScore(p) + n.getBoundaryScore(d) + n.getBoundaryScore(h);
    f > c && (c = f, l = u);
  }
  return t.delta(l);
}
function Gg1(t, e, n) {
  const i = [];
  for (const r of n) {
    const s = i[i.length - 1];
    if (!s) {
      i.push(r);
      continue;
    }
    r.seq1Range.start - s.seq1Range.endExclusive <= 2 || r.seq2Range.start - s.seq2Range.endExclusive <= 2 ? i[i.length - 1] = new cB(s.seq1Range.join(r.seq1Range), s.seq2Range.join(r.seq2Range)) : i.push(r);
  }
  return i;
}
function Uuh(t, e, n, i, r = !1) {
  const s = cB.invert(n, t.length),
    o = [];
  let a = new V1t(0, 0);
  function l(u, d) {
    if (u.offset1 < a.offset1 || u.offset2 < a.offset2) return;
    const h = i(t, u.offset1),
      p = i(e, u.offset2);
    if (!h || !p) return;
    let f = new cB(h, p);
    const g = f.intersect(d);
    let _ = g.seq1Range.length,
      b = g.seq2Range.length;
    for (; s.length > 0;) {
      const y = s[0];
      if (!(y.seq1Range.intersects(f.seq1Range) || y.seq2Range.intersects(f.seq2Range))) break;
      const k = i(t, y.seq1Range.start),
        w = i(e, y.seq2Range.start),
        T = new cB(k, w),
        I = T.intersect(y);
      if (_ += I.seq1Range.length, b += I.seq2Range.length, f = f.join(T), f.seq1Range.endExclusive >= y.seq1Range.endExclusive) s.shift();else break;
    }
    (r && _ + b < f.seq1Range.length + f.seq2Range.length || _ + b < (f.seq1Range.length + f.seq2Range.length) * 2 / 3) && o.push(f), a = f.getEndExclusives();
  }
  for (; s.length > 0;) {
    const u = s.shift();
    u.seq1Range.isEmpty || (l(u.getStarts(), u), l(u.getEndExclusives().delta(-1), u));
  }
  return qg1(n, o);
}
function qg1(t, e) {
  const n = [];
  for (; t.length > 0 || e.length > 0;) {
    const i = t[0],
      r = e[0];
    let s;
    i && (!r || i.seq1Range.start < r.seq1Range.start) ? s = t.shift() : s = e.shift(), n.length > 0 && n[n.length - 1].seq1Range.endExclusive >= s.seq1Range.start ? n[n.length - 1] = n[n.length - 1].join(s) : n.push(s);
  }
  return n;
}
function zg1(t, e, n) {
  let i = n;
  if (i.length === 0) return i;
  let r = 0,
    s;
  do {
    s = !1;
    const a = [i[0]];
    for (let l = 1; l < i.length; l++) {
      let c = function (p, f) {
        const g = new km(d.seq1Range.endExclusive, u.seq1Range.start);
        return t.getText(g).replace(/\s/g, "").length <= 4 && (p.seq1Range.length + p.seq2Range.length > 5 || f.seq1Range.length + f.seq2Range.length > 5);
      };
      var o = c;
      const u = i[l],
        d = a[a.length - 1];
      c(d, u) ? (s = !0, a[a.length - 1] = a[a.length - 1].join(u)) : a.push(u);
    }
    i = a;
  } while (r++ < 10 && s);
  return i;
}
function Vg1(t, e, n) {
  let i = n;
  if (i.length === 0) return i;
  let r = 0,
    s;
  do {
    s = !1;
    const l = [i[0]];
    for (let c = 1; c < i.length; c++) {
      let u = function (f, g) {
        const _ = new km(h.seq1Range.endExclusive, d.seq1Range.start);
        if (t.countLinesIn(_) > 5 || _.length > 500) return !1;
        const y = t.getText(_).trim();
        if (y.length > 20 || y.split(/\r\n|\r|\n/).length > 1) return !1;
        const S = t.countLinesIn(f.seq1Range),
          k = f.seq1Range.length,
          w = e.countLinesIn(f.seq2Range),
          T = f.seq2Range.length,
          I = t.countLinesIn(g.seq1Range),
          A = g.seq1Range.length,
          P = e.countLinesIn(g.seq2Range),
          M = g.seq2Range.length,
          N = 130;
        function O(U) {
          return Math.min(U, N);
        }
        return Math.pow(Math.pow(O(S * 40 + k), 1.5) + Math.pow(O(w * 40 + T), 1.5), 1.5) + Math.pow(Math.pow(O(I * 40 + A), 1.5) + Math.pow(O(P * 40 + M), 1.5), 1.5) > (N ** 1.5) ** 1.5 * 1.3;
      };
      var o = u;
      const d = i[c],
        h = l[l.length - 1];
      u(h, d) ? (s = !0, l[l.length - 1] = l[l.length - 1].join(d)) : l.push(d);
    }
    i = l;
  } while (r++ < 10 && s);
  const a = [];
  return qYy(i, (l, c, u) => {
    let d = c;
    function h(y) {
      return y.length > 0 && y.trim().length <= 3 && c.seq1Range.length + c.seq2Range.length > 100;
    }
    const p = t.extendToFullLines(c.seq1Range),
      f = t.getText(new km(p.start, c.seq1Range.start));
    h(f) && (d = d.deltaStart(-f.length));
    const g = t.getText(new km(c.seq1Range.endExclusive, p.endExclusive));
    h(g) && (d = d.deltaEnd(g.length));
    const _ = cB.fromOffsetPairs(l ? l.getEndExclusives() : V1t.zero, u ? u.getStarts() : V1t.max),
      b = d.intersect(_);
    a.length > 0 && b.getStarts().equals(a[a.length - 1].getEndExclusives()) ? a[a.length - 1] = a[a.length - 1].join(b) : a.push(b);
  }), a;
}
var juh = L({
  "heuristicSequenceOptimizations.js"() {
    "use strict";

    E(), ho(), $3(), Tbn();
  }
});
function $uh(t) {
  let e = 0;
  for (; e < t.length && (t.charCodeAt(e) === li.Space || t.charCodeAt(e) === li.Tab);) e++;
  return e;
}
var rea,
  Kg1 = L({
    "lineSequence.js"() {
      "use strict";

      E(), T0(), rea = class {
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
          const e = t === 0 ? 0 : $uh(this.lines[t - 1]),
            n = t === this.lines.length ? 0 : $uh(this.lines[t]);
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
    }
  });
function Yg1(t) {
  return new S0e(new md(t.seq1Range.start + 1, t.seq1Range.endExclusive + 1), new md(t.seq2Range.start + 1, t.seq2Range.endExclusive + 1));
}
var T2r,
  sea = L({
    "defaultLinesDiffComputer.js"() {
      "use strict";

      E(), Ng1(), ho(), gE(), yD(), $3(), Js(), IZ(), Tci(), k0e(), Tbn(), Lg1(), Ruh(), Hg1(), juh(), Kg1(), Luh(), T2r = class {
        constructor() {
          this.dynamicProgrammingDiffing = new Iuh(), this.myersDiffingAlgorithm = new tea(), this.streamingDPDiffing = new Euh();
        }
        computeDiff(t, e, n) {
          if (t.length === 0 && e.length === 0) return new xZ([], [], !1);
          if (t.length === 0) return new xZ([new O8(new md(1, 1), new md(1, e.length + 1), void 0)], [], !1);
          if (e.length === 0) return new xZ([new O8(new md(1, t.length + 1), new md(1, 1), void 0)], [], !1);
          if (t.length <= 1 && dm(t, e, (A, P) => A === P)) return new xZ([], [], !1);
          if (t.length === 1 && t[0].length === 0 || e.length === 1 && e[0].length === 0) return new xZ([new O8(new md(1, t.length + 1), new md(1, e.length + 1), [new tne(new zt(1, 1, t.length, t[t.length - 1].length + 1), new zt(1, 1, e.length, e[e.length - 1].length + 1))])], [], !1);
          const i = n.maxComputationTimeMs === 0 ? Cci.instance : new Tuh(n.maxComputationTimeMs, n.shouldGracefullyFallBackOnTimeout),
            r = !n.ignoreTrimWhitespace,
            s = new Map();
          function o(A) {
            let P = s.get(A);
            return P === void 0 && (P = s.size, s.set(A, P)), P;
          }
          const a = t.length * e.length < 1e6 && n.onlyCareAboutPrefixOfOriginalLines === !0,
            l = A => {
              const P = [];
              for (const M of A) {
                if (!i.isValid()) return;
                P.push(o(a ? M : M.trim()));
              }
              return P;
            },
            c = l(t),
            u = c && l(e);
          if (!c || !u) return new xZ([new O8(new md(1, t.length + 1), new md(1, e.length + 1), [new tne(new zt(1, 1, t.length, t[t.length - 1].length + 1), new zt(1, 1, e.length, e[e.length - 1].length + 1))])], [], !0);
          const d = t.every(A => A.trim().length === 0),
            h = new rea(c, t),
            p = new rea(u, e),
            f = a ? d ? fRe.trivial(h, p) : this.streamingDPDiffing.compute(h, p, i, (A, P) => t[A] === e[P] ? e[P].length === 0 ? .1 : 1 + Math.log(1 + e[P].length) : .99) : h.length + p.length < 1700 ? this.dynamicProgrammingDiffing.compute(h, p, i, (A, P) => t[A] === e[P] ? e[P].length === 0 ? .1 : 1 + Math.log(1 + e[P].length) : .99) : this.myersDiffingAlgorithm.compute(h, p, i);
          let g = f.diffs,
            _ = f.hitTimeout;
          if (a) {
            const A = g.map(P => new O8(new md(P.seq1Range.start + 1, P.seq1Range.endExclusive + 1), new md(P.seq2Range.start + 1, P.seq2Range.endExclusive + 1), void 0));
            return new xZ(A, [], _);
          }
          const b = _;
          if (g = iea(h, p, g), g = zg1(h, p, g), n.skipDiffRefinement || n.shouldGracefullyFallBackOnTimeout === !0 && _) {
            const A = g.map(P => new O8(new md(P.seq1Range.start + 1, P.seq1Range.endExclusive + 1), new md(P.seq2Range.start + 1, P.seq2Range.endExclusive + 1), void 0));
            return new xZ(A, [], _);
          }
          const y = [],
            S = A => {
              if (r) for (let P = 0; P < A; P++) {
                const M = k + P,
                  N = w + P;
                if (t[M] !== e[N]) {
                  const O = this.refineDiff(t, e, new cB(new km(M, M + 1), new km(N, N + 1)), i, r, n);
                  for (const U of O.mappings) y.push(U);
                  O.hitTimeout && (_ = !0);
                }
              }
            };
          let k = 0,
            w = 0;
          for (const A of g) {
            if (n.shouldGracefullyFallBackOnTimeout === !0 && _) {
              const N = g.map(O => new O8(new md(O.seq1Range.start + 1, O.seq1Range.endExclusive + 1), new md(O.seq2Range.start + 1, O.seq2Range.endExclusive + 1), void 0));
              return new xZ(N, [], b);
            }
            Rde(() => A.seq1Range.start - k === A.seq2Range.start - w);
            const P = A.seq1Range.start - k;
            S(P), k = A.seq1Range.endExclusive, w = A.seq2Range.endExclusive;
            const M = this.refineDiff(t, e, A, i, r, n);
            M.hitTimeout && (_ = !0);
            for (const N of M.mappings) y.push(N);
          }
          S(t.length - k);
          const T = u2r(y, new kci(t), new kci(e));
          let I = [];
          if (n.computeMoves && (I = this.computeMoves(T, t, e, c, u, i, r, n)), Rde(() => {
            function A(M, N) {
              if (M.lineNumber < 1 || M.lineNumber > N.length) return !1;
              const O = N[M.lineNumber - 1];
              return !(M.column < 1 || M.column > O.length + 1);
            }
            function P(M, N) {
              return !(M.startLineNumber < 1 || M.startLineNumber > N.length + 1 || M.endLineNumberExclusive < 1 || M.endLineNumberExclusive > N.length + 1);
            }
            for (const M of T) {
              if (!M.innerChanges) return !1;
              for (const N of M.innerChanges) if (!(A(N.modifiedRange.getStartPosition(), e) && A(N.modifiedRange.getEndPosition(), e) && A(N.originalRange.getStartPosition(), t) && A(N.originalRange.getEndPosition(), t))) return !1;
              if (!P(M.modified, e) || !P(M.original, t)) return !1;
            }
            return !0;
          }), n.shouldGracefullyFallBackOnTimeout === !0 && _ && !b) {
            const A = g.map(P => new O8(new md(P.seq1Range.start + 1, P.seq1Range.endExclusive + 1), new md(P.seq2Range.start + 1, P.seq2Range.endExclusive + 1), void 0));
            return new xZ(A, [], b);
          }
          return new xZ(T, I, _);
        }
        computeMoves(t, e, n, i, r, s, o, a) {
          return Og1(t, e, n, i, r, s).map(u => {
            const d = this.refineDiff(e, n, new cB(u.original.toOffsetRange(), u.modified.toOffsetRange()), s, o, a),
              h = u2r(d.mappings, new kci(e), new kci(n), !0);
            return new eea(u, h);
          });
        }
        refineDiff(t, e, n, i, r, s) {
          const a = Yg1(n).toRangeMapping2(t, e),
            l = new Eci(t, a.originalRange, r),
            c = new Eci(e, a.modifiedRange, r),
            u = l.length + c.length < 500 ? this.dynamicProgrammingDiffing.compute(l, c, i) : this.myersDiffingAlgorithm.compute(l, c, i),
            d = !1;
          let h = u.diffs;
          d && cB.assertSorted(h), h = iea(l, c, h), d && cB.assertSorted(h), h = Uuh(l, c, h, (f, g) => f.findWordContaining(g)), d && cB.assertSorted(h), s.extendToSubwords && (h = Uuh(l, c, h, (f, g) => f.findSubWordContaining(g), !0), d && cB.assertSorted(h)), h = Gg1(l, c, h), d && cB.assertSorted(h), h = Vg1(l, c, h), d && cB.assertSorted(h);
          const p = h.map(f => new tne(l.translateRange(f.seq1Range), c.translateRange(f.seq2Range)));
          return d && tne.assertSorted(p), {
            mappings: p,
            hitTimeout: u.hitTimeout
          };
        }
      };
    }
  });
function Xg1(t, e, n) {
  const i = e.getLineCount() === 1 && e.getValueLength() === 0;
  return {
    changes: t.changes.map(r => i ? new O8(new md(1, 1), r.modified, void 0) : new O8(r.original, r.modified, r.innerChanges ? r.innerChanges.map(s => Qg1(s, e, n)) : void 0)),
    moves: t.moves,
    identical: t.identical,
    quitEarly: t.quitEarly
  };
}
function Qg1(t, e, n) {
  let i = t.originalRange,
    r = t.modifiedRange;
  return i.startColumn === 1 && r.startColumn === 1 && (i.endColumn !== 1 || r.endColumn !== 1) && i.endColumn === e.getLineMaxColumn(i.endLineNumber) && r.endColumn === n.getLineMaxColumn(r.endLineNumber) && i.endLineNumber < e.getLineCount() && r.endLineNumber < n.getLineCount() && (i = i.setEndPosition(i.endLineNumber + 1, 1), r = r.setEndPosition(r.endLineNumber + 1, 1)), new tne(i, r);
}
function CIA(t, e, n, i) {}
function TIA(t, e, n, i) {}