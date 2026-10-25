593(e, t, n) {
      t.DefaultLinesDiffComputer = void 0;
      const i = n(421),
        r = n(834),
        s = n(862),
        o = n(427),
        a = n(672),
        u = n(629),
        l = n(781),
        h = n(977),
        c = n(23),
        f = n(102),
        d = n(901),
        g = n(810),
        m = n(0),
        p = n(478),
        b = n(840),
        L = n(837);
      t.DefaultLinesDiffComputer = class {
        constructor() {
          this.dynamicProgrammingDiffing = new d.DynamicProgrammingDiffing(), this.myersDiffingAlgorithm = new g.MyersDiffAlgorithm(), this.streamingDPDiffing = new i.StreamingDPDiffing();
        }
        computeDiff(e, t, n) {
          if (0 === e.length && 0 === t.length) return new h.LinesDiff([], [], !1);
          if (0 === e.length) return new h.LinesDiff([new c.DetailedLineRangeMapping(new o.LineRange(1, 1), new o.LineRange(1, t.length + 1), void 0)], [], !1);
          if (0 === t.length) return new h.LinesDiff([new c.DetailedLineRangeMapping(new o.LineRange(1, e.length + 1), new o.LineRange(1, 1), void 0)], [], !1);
          if (e.length <= 1 && (0, r.equals)(e, t, (e, t) => e === t)) return new h.LinesDiff([], [], !1);
          if (1 === e.length && 0 === e[0].length || 1 === t.length && 0 === t[0].length) return new h.LinesDiff([new c.DetailedLineRangeMapping(new o.LineRange(1, e.length + 1), new o.LineRange(1, t.length + 1), [new c.RangeMapping(new u.Range(1, 1, e.length, e[e.length - 1].length + 1), new u.Range(1, 1, t.length, t[t.length - 1].length + 1))])], [], !1);
          const i = 0 === n.maxComputationTimeMs ? f.InfiniteTimeout.instance : new f.DateTimeout(n.maxComputationTimeMs, n.shouldGracefullyFallBackOnTimeout),
            d = !n.ignoreTrimWhitespace,
            g = new Map();
          function m(e) {
            let t = g.get(e);
            return void 0 === t && (t = g.size, g.set(e, t)), t;
          }
          const L = e.length * t.length < 1e6 && !0 === n.onlyCareAboutPrefixOfOriginalLines,
            _ = e => {
              const t = [];
              for (const n of e) {
                if (!i.isValid()) return;
                t.push(m(L ? n : n.trim()));
              }
              return t;
            },
            v = _(e),
            E = v && _(t);
          if (!v || !E) return new h.LinesDiff([new c.DetailedLineRangeMapping(new o.LineRange(1, e.length + 1), new o.LineRange(1, t.length + 1), [new c.RangeMapping(new u.Range(1, 1, e.length, e[e.length - 1].length + 1), new u.Range(1, 1, t.length, t[t.length - 1].length + 1))])], [], !0);
          const w = e.every(e => 0 === e.trim().length),
            N = new b.LineSequence(v, e),
            R = new b.LineSequence(E, t),
            C = (() => L ? w ? f.DiffAlgorithmResult.trivial(N, R) : this.streamingDPDiffing.compute(N, R, i, (n, i) => e[n] === t[i] ? 0 === t[i].length ? .1 : 1 + Math.log(1 + t[i].length) : .99) : N.length + R.length < 1700 ? this.dynamicProgrammingDiffing.compute(N, R, i, (n, i) => e[n] === t[i] ? 0 === t[i].length ? .1 : 1 + Math.log(1 + t[i].length) : .99) : this.myersDiffingAlgorithm.compute(N, R, i))();
          let y = C.diffs,
            x = C.hitTimeout;
          if (L) {
            const e = y.map(e => new c.DetailedLineRangeMapping(new o.LineRange(e.seq1Range.start + 1, e.seq1Range.endExclusive + 1), new o.LineRange(e.seq2Range.start + 1, e.seq2Range.endExclusive + 1), void 0));
            return new h.LinesDiff(e, [], x);
          }
          const S = x;
          if (y = (0, p.optimizeSequenceDiffs)(N, R, y), y = (0, p.removeVeryShortMatchingLinesBetweenDiffs)(N, R, y), n.skipDiffRefinement || !0 === n.shouldGracefullyFallBackOnTimeout && x) {
            const e = y.map(e => new c.DetailedLineRangeMapping(new o.LineRange(e.seq1Range.start + 1, e.seq1Range.endExclusive + 1), new o.LineRange(e.seq2Range.start + 1, e.seq2Range.endExclusive + 1), void 0));
            return new h.LinesDiff(e, [], x);
          }
          const D = [],
            A = r => {
              if (d) for (let s = 0; s < r; s++) {
                const r = M + s,
                  o = O + s;
                if (e[r] !== t[o]) {
                  const s = this.refineDiff(e, t, new f.SequenceDiff(new a.OffsetRange(r, r + 1), new a.OffsetRange(o, o + 1)), i, d, n);
                  for (const e of s.mappings) D.push(e);
                  s.hitTimeout && (x = !0);
                }
              }
            };
          let M = 0,
            O = 0;
          for (const r of y) {
            if (!0 === n.shouldGracefullyFallBackOnTimeout && x) {
              const e = y.map(e => new c.DetailedLineRangeMapping(new o.LineRange(e.seq1Range.start + 1, e.seq1Range.endExclusive + 1), new o.LineRange(e.seq2Range.start + 1, e.seq2Range.endExclusive + 1), void 0));
              return new h.LinesDiff(e, [], S);
            }
            (0, s.assertFn)(() => r.seq1Range.start - M == r.seq2Range.start - O);
            A(r.seq1Range.start - M), M = r.seq1Range.endExclusive, O = r.seq2Range.endExclusive;
            const a = this.refineDiff(e, t, r, i, d, n);
            a.hitTimeout && (x = !0);
            for (const e of a.mappings) D.push(e);
          }
          A(e.length - M);
          const q = (0, c.lineRangeMappingFromRangeMappings)(D, new l.ArrayText(e), new l.ArrayText(t));
          let P = [];
          if (n.computeMoves && (P = this.computeMoves(q, e, t, v, E, i, d, n)), (0, s.assertFn)(() => {
            function n(e, t) {
              if (e.lineNumber < 1 || e.lineNumber > t.length) return !1;
              const n = t[e.lineNumber - 1];
              return !(e.column < 1 || e.column > n.length + 1);
            }
            function i(e, t) {
              return !(e.startLineNumber < 1 || e.startLineNumber > t.length + 1) && !(e.endLineNumberExclusive < 1 || e.endLineNumberExclusive > t.length + 1);
            }
            for (const r of q) {
              if (!r.innerChanges) return !1;
              for (const i of r.innerChanges) {
                if (!(n(i.modifiedRange.getStartPosition(), t) && n(i.modifiedRange.getEndPosition(), t) && n(i.originalRange.getStartPosition(), e) && n(i.originalRange.getEndPosition(), e))) return !1;
              }
              if (!i(r.modified, t) || !i(r.original, e)) return !1;
            }
            return !0;
          }), !0 === n.shouldGracefullyFallBackOnTimeout && x && !S) {
            const e = y.map(e => new c.DetailedLineRangeMapping(new o.LineRange(e.seq1Range.start + 1, e.seq1Range.endExclusive + 1), new o.LineRange(e.seq2Range.start + 1, e.seq2Range.endExclusive + 1), void 0));
            return new h.LinesDiff(e, [], S);
          }
          return new h.LinesDiff(q, P, x);
        }
        computeMoves(e, t, n, i, r, s, o, a) {
          return (0, m.computeMovedLines)(e, t, n, i, r, s).map(e => {
            const i = this.refineDiff(t, n, new f.SequenceDiff(e.original.toOffsetRange(), e.modified.toOffsetRange()), s, o, a),
              r = (0, c.lineRangeMappingFromRangeMappings)(i.mappings, new l.ArrayText(t), new l.ArrayText(n), !0);
            return new h.MovedText(e, r);
          });
        }
        refineDiff(e, t, n, i, r, s) {
          var a;
          const u = (a = n, new c.LineRangeMapping(new o.LineRange(a.seq1Range.start + 1, a.seq1Range.endExclusive + 1), new o.LineRange(a.seq2Range.start + 1, a.seq2Range.endExclusive + 1))).toRangeMapping2(e, t),
            l = new L.LinesSliceCharSequence(e, u.originalRange, r),
            h = new L.LinesSliceCharSequence(t, u.modifiedRange, r),
            f = l.length + h.length < 500 ? this.dynamicProgrammingDiffing.compute(l, h, i) : this.myersDiffingAlgorithm.compute(l, h, i),
            d = !1;
          let g = f.diffs;
          g = (0, p.optimizeSequenceDiffs)(l, h, g), g = (0, p.extendDiffsToEntireWordIfAppropriate)(l, h, g, (e, t) => e.findWordContaining(t)), s.extendToSubwords && (g = (0, p.extendDiffsToEntireWordIfAppropriate)(l, h, g, (e, t) => e.findSubWordContaining(t), !0)), g = (0, p.removeShortMatches)(l, h, g), g = (0, p.removeVeryShortMatchingTextBetweenLongDiffs)(l, h, g);
          const m = g.map(e => new c.RangeMapping(l.translateRange(e.seq1Range), h.translateRange(e.seq2Range)));
          return {
            mappings: m,
            hitTimeout: f.hitTimeout
          };
        }
      };
    },
    478(e, t, n) {
      t.optimizeSequenceDiffs = function (e, t, n) {
        let i = n;
        return i = o(e, t, i), i = o(e, t, i), i = function (e, t, n) {
          if (!e.getBoundaryScore || !t.getBoundaryScore) return n;
          for (let i = 0; i < n.length; i++) {
            const s = i > 0 ? n[i - 1] : void 0,
              o = n[i],
              u = i + 1 < n.length ? n[i + 1] : void 0,
              l = new r.OffsetRange(s ? s.seq1Range.endExclusive + 1 : 0, u ? u.seq1Range.start - 1 : e.length),
              h = new r.OffsetRange(s ? s.seq2Range.endExclusive + 1 : 0, u ? u.seq2Range.start - 1 : t.length);
            o.seq1Range.isEmpty ? n[i] = a(o, e, t, l, h) : o.seq2Range.isEmpty && (n[i] = a(o.swap(), t, e, h, l).swap());
          }
          return n;
        }(e, t, i), i;
      }, t.removeShortMatches = function (e, t, n) {
        const i = [];
        for (const e of n) {
          const t = i[i.length - 1];
          t ? e.seq1Range.start - t.seq1Range.endExclusive <= 2 || e.seq2Range.start - t.seq2Range.endExclusive <= 2 ? i[i.length - 1] = new s.SequenceDiff(t.seq1Range.join(e.seq1Range), t.seq2Range.join(e.seq2Range)) : i.push(e) : i.push(e);
        }
        return i;
      }, t.extendDiffsToEntireWordIfAppropriate = function (e, t, n, i, r = !1) {
        const o = s.SequenceDiff.invert(n, e.length),
          a = [];
        let u = new s.OffsetPair(0, 0);
        function l(n, l) {
          if (n.offset1 < u.offset1 || n.offset2 < u.offset2) return;
          const h = i(e, n.offset1),
            c = i(t, n.offset2);
          if (!h || !c) return;
          let f = new s.SequenceDiff(h, c);
          const d = f.intersect(l);
          let g = d.seq1Range.length,
            m = d.seq2Range.length;
          for (; o.length > 0;) {
            const n = o[0];
            if (!(n.seq1Range.intersects(f.seq1Range) || n.seq2Range.intersects(f.seq2Range))) break;
            const r = i(e, n.seq1Range.start),
              a = i(t, n.seq2Range.start),
              u = new s.SequenceDiff(r, a),
              l = u.intersect(n);
            if (g += l.seq1Range.length, m += l.seq2Range.length, f = f.join(u), !(f.seq1Range.endExclusive >= n.seq1Range.endExclusive)) break;
            o.shift();
          }
          (r && g + m < f.seq1Range.length + f.seq2Range.length || g + m < 2 * (f.seq1Range.length + f.seq2Range.length) / 3) && a.push(f), u = f.getEndExclusives();
        }
        for (; o.length > 0;) {
          const e = o.shift();
          e.seq1Range.isEmpty || (l(e.getStarts(), e), l(e.getEndExclusives().delta(-1), e));
        }
        return function (e, t) {
          const n = [];
          for (; e.length > 0 || t.length > 0;) {
            const i = e[0],
              r = t[0];
            let s;
            s = i && (!r || i.seq1Range.start < r.seq1Range.start) ? e.shift() : t.shift(), n.length > 0 && n[n.length - 1].seq1Range.endExclusive >= s.seq1Range.start ? n[n.length - 1] = n[n.length - 1].join(s) : n.push(s);
          }
          return n;
        }(n, a);
      }, t.removeVeryShortMatchingLinesBetweenDiffs = function (e, t, n) {
        let i = n;
        if (0 === i.length) return i;
        let s,
          o = 0;
        do {
          s = !1;
          const a = [i[0]];
          for (let u = 1; u < i.length; u++) {
            const l = i[u],
              h = a[a.length - 1];
            function c(t, n) {
              const i = new r.OffsetRange(h.seq1Range.endExclusive, l.seq1Range.start);
              return e.getText(i).replace(/\s/g, "").length <= 4 && (t.seq1Range.length + t.seq2Range.length > 5 || n.seq1Range.length + n.seq2Range.length > 5);
            }
            c(h, l) ? (s = !0, a[a.length - 1] = a[a.length - 1].join(l)) : a.push(l);
          }
          i = a;
        } while (o++ < 10 && s);
        return i;
      }, t.removeVeryShortMatchingTextBetweenLongDiffs = function (e, t, n) {
        let o = n;
        if (0 === o.length) return o;
        let a,
          u = 0;
        do {
          a = !1;
          const h = [o[0]];
          for (let c = 1; c < o.length; c++) {
            const f = o[c],
              d = h[h.length - 1];
            function g(n, i) {
              const s = new r.OffsetRange(d.seq1Range.endExclusive, f.seq1Range.start);
              if (e.countLinesIn(s) > 5 || s.length > 500) return !1;
              const o = e.getText(s).trim();
              if (o.length > 20 || o.split(/\r\n|\r|\n/).length > 1) return !1;
              const a = e.countLinesIn(n.seq1Range),
                u = n.seq1Range.length,
                l = t.countLinesIn(n.seq2Range),
                h = n.seq2Range.length,
                c = e.countLinesIn(i.seq1Range),
                g = i.seq1Range.length,
                m = t.countLinesIn(i.seq2Range),
                p = i.seq2Range.length;
              function b(e) {
                return Math.min(e, 130);
              }
              return Math.pow(Math.pow(b(40 * a + u), 1.5) + Math.pow(b(40 * l + h), 1.5), 1.5) + Math.pow(Math.pow(b(40 * c + g), 1.5) + Math.pow(b(40 * m + p), 1.5), 1.5) > 74184.96480721243;
            }
            g(d, f) ? (a = !0, h[h.length - 1] = h[h.length - 1].join(f)) : h.push(f);
          }
          o = h;
        } while (u++ < 10 && a);
        const l = [];
        return (0, i.forEachWithNeighbors)(o, (t, n, i) => {
          let o = n;
          function a(e) {
            return e.length > 0 && e.trim().length <= 3 && n.seq1Range.length + n.seq2Range.length > 100;
          }
          const u = e.extendToFullLines(n.seq1Range),
            h = e.getText(new r.OffsetRange(u.start, n.seq1Range.start));
          a(h) && (o = o.deltaStart(-h.length));
          const c = e.getText(new r.OffsetRange(n.seq1Range.endExclusive, u.endExclusive));
          a(c) && (o = o.deltaEnd(c.length));
          const f = s.SequenceDiff.fromOffsetPairs(t ? t.getEndExclusives() : s.OffsetPair.zero, i ? i.getStarts() : s.OffsetPair.max),
            d = o.intersect(f);
          l.length > 0 && d.getStarts().equals(l[l.length - 1].getEndExclusives()) ? l[l.length - 1] = l[l.length - 1].join(d) : l.push(d);
        }), l;
      };
      const i = n(834),
        r = n(672),
        s = n(102);
      function o(e, t, n) {
        if (0 === n.length) return n;
        const i = [];
        i.push(n[0]);
        for (let o = 1; o < n.length; o++) {
          const a = i[i.length - 1];
          let u = n[o];
          if (u.seq1Range.isEmpty || u.seq2Range.isEmpty) {
            const n = u.seq1Range.start - a.seq1Range.endExclusive;
            let o;
            for (o = 1; o <= n && e.getElement(u.seq1Range.start - o) === e.getElement(u.seq1Range.endExclusive - o) && t.getElement(u.seq2Range.start - o) === t.getElement(u.seq2Range.endExclusive - o); o++);
            if (o--, o === n) {
              i[i.length - 1] = new s.SequenceDiff(new r.OffsetRange(a.seq1Range.start, u.seq1Range.endExclusive - n), new r.OffsetRange(a.seq2Range.start, u.seq2Range.endExclusive - n));
              continue;
            }
            u = u.delta(-o);
          }
          i.push(u);
        }
        const o = [];
        for (let n = 0; n < i.length - 1; n++) {
          const a = i[n + 1];
          let u = i[n];
          if (u.seq1Range.isEmpty || u.seq2Range.isEmpty) {
            const o = a.seq1Range.start - u.seq1Range.endExclusive;
            let l;
            for (l = 0; l < o && e.isStronglyEqual(u.seq1Range.start + l, u.seq1Range.endExclusive + l) && t.isStronglyEqual(u.seq2Range.start + l, u.seq2Range.endExclusive + l); l++);
            if (l === o) {
              i[n + 1] = new s.SequenceDiff(new r.OffsetRange(u.seq1Range.start + o, a.seq1Range.endExclusive), new r.OffsetRange(u.seq2Range.start + o, a.seq2Range.endExclusive));
              continue;
            }
            l > 0 && (u = u.delta(l));
          }
          o.push(u);
        }
        return i.length > 0 && o.push(i[i.length - 1]), o;
      }
      function a(e, t, n, i, r) {
        let s = 1;
        for (; e.seq1Range.start - s >= i.start && e.seq2Range.start - s >= r.start && n.isStronglyEqual(e.seq2Range.start - s, e.seq2Range.endExclusive - s) && s < 100;) s++;
        s--;
        let o = 0;
        for (; e.seq1Range.start + o < i.endExclusive && e.seq2Range.endExclusive + o < r.endExclusive && n.isStronglyEqual(e.seq2Range.start + o, e.seq2Range.endExclusive + o) && o < 100;) o++;
        if (0 === s && 0 === o) return e;
        let a = 0,
          u = -1;
        for (let i = -s; i <= o; i++) {
          const r = e.seq2Range.start + i,
            s = e.seq2Range.endExclusive + i,
            o = e.seq1Range.start + i,
            l = t.getBoundaryScore(o) + n.getBoundaryScore(r) + n.getBoundaryScore(s);
          l > u && (u = l, a = i);
        }
        return e.delta(a);
      }
    },
    840(e, t) {
      t.LineSequence = void 0;
      function n(e) {
        let t = 0;
        for (; t < e.length && (32 === e.charCodeAt(t) || 9 === e.charCodeAt(t));) t++;
        return t;
      }
      t.LineSequence = class {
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
          return 1e3 - ((0 === e ? 0 : n(this.lines[e - 1])) + (e === this.lines.length ? 0 : n(this.lines[e])));
        }
        getText(e) {
          return this.lines.slice(e.start, e.endExclusive).join("\n");
        }
        isStronglyEqual(e, t) {
          return this.lines[e] === this.lines[t];
        }
      };
    },
    837(e, t, n) {
      t.LinesSliceCharSequence = void 0;
      const i = n(969),
        r = n(672),
        s = n(597),
        o = n(629),
        a = n(658);
      function u(e) {
        return e >= 97 && e <= 122 || e >= 65 && e <= 90 || e >= 48 && e <= 57;
      }
      function l(e) {
        return e >= 65 && e <= 90;
      }
      t.LinesSliceCharSequence = class {
        constructor(e, t, n) {
          this.lines = e, this.range = t, this.considerWhitespaceChanges = n, this.elements = [], this.firstElementOffsetByLineIdx = [], this.lineStartOffsets = [], this.trimmedWsLengthsByLineIdx = [], this.firstElementOffsetByLineIdx.push(0);
          for (let t = this.range.startLineNumber; t <= this.range.endLineNumber; t++) {
            let i = e[t - 1],
              r = 0;
            t === this.range.startLineNumber && this.range.startColumn > 1 && (r = this.range.startColumn - 1, i = i.substring(r)), this.lineStartOffsets.push(r);
            let s = 0;
            if (!n) {
              const e = i.trimStart();
              s = i.length - e.length, i = e.trimEnd();
            }
            this.trimmedWsLengthsByLineIdx.push(s);
            const o = t === this.range.endLineNumber ? Math.min(this.range.endColumn - 1 - r - s, i.length) : i.length;
            for (let e = 0; e < o; e++) this.elements.push(i.charCodeAt(e));
            t < this.range.endLineNumber && (this.elements.push("\n".charCodeAt(0)), this.firstElementOffsetByLineIdx.push(this.elements.length));
          }
        }
        toString() {
          return `Slice: "${this.text}"`;
        }
        get text() {
          return this.getText(new r.OffsetRange(0, this.length));
        }
        getText(e) {
          return this.elements.slice(e.start, e.endExclusive).map(e => String.fromCharCode(e)).join("");
        }
        getElement(e) {
          return this.elements[e];
        }
        get length() {
          return this.elements.length;
        }
        getBoundaryScore(e) {
          const t = f(e > 0 ? this.elements[e - 1] : -1),
            n = f(e < this.elements.length ? this.elements[e] : -1);
          if (7 === t && 8 === n) return 0;
          if (8 === t) return 150;
          let i = 0;
          return t !== n && (i += 10, 0 === t && 1 === n && (i += 1)), i += c(t), i += c(n), i;
        }
        translateOffset(e, t = "right") {
          const n = (0, i.findLastIdxMonotonous)(this.firstElementOffsetByLineIdx, t => t <= e),
            r = e - this.firstElementOffsetByLineIdx[n];
          return new s.Position(this.range.startLineNumber + n, 1 + this.lineStartOffsets[n] + r + (0 === r && "left" === t ? 0 : this.trimmedWsLengthsByLineIdx[n]));
        }
        translateRange(e) {
          const t = this.translateOffset(e.start, "right"),
            n = this.translateOffset(e.endExclusive, "left");
          return n.isBefore(t) ? o.Range.fromPositions(n, n) : o.Range.fromPositions(t, n);
        }
        findWordContaining(e) {
          if (e < 0 || e >= this.elements.length) return;
          if (!u(this.elements[e])) return;
          let t = e;
          for (; t > 0 && u(this.elements[t - 1]);) t--;
          let n = e;
          for (; n < this.elements.length && u(this.elements[n]);) n++;
          return new r.OffsetRange(t, n);
        }
        findSubWordContaining(e) {
          if (e < 0 || e >= this.elements.length) return;
          if (!u(this.elements[e])) return;
          let t = e;
          for (; t > 0 && u(this.elements[t - 1]) && !l(this.elements[t]);) t--;
          let n = e;
          for (; n < this.elements.length && u(this.elements[n]) && !l(this.elements[n]);) n++;
          return new r.OffsetRange(t, n);
        }
        countLinesIn(e) {
          return this.translateOffset(e.endExclusive).lineNumber - this.translateOffset(e.start).lineNumber;
        }
        isStronglyEqual(e, t) {
          return this.elements[e] === this.elements[t];
        }
        extendToFullLines(e) {
          const t = (0, i.findLastMonotonous)(this.firstElementOffsetByLineIdx, t => t <= e.start) ?? 0,
            n = (0, i.findFirstMonotonous)(this.firstElementOffsetByLineIdx, t => e.endExclusive <= t) ?? this.elements.length;
          return new r.OffsetRange(t, n);
        }
      };
      const h = {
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
      function c(e) {
        return h[e];
      }
      function f(e) {
        return 10 === e ? 8 : 13 === e ? 7 : (0, a.isSpace)(e) ? 6 : e >= 97 && e <= 122 ? 0 : e >= 65 && e <= 90 ? 1 : e >= 48 && e <= 57 ? 2 : -1 === e ? 3 : 44 === e || 59 === e ? 5 : 4;
      }
    },
    658(e, t) {
      t.LineRangeFragment = t.Array2D = void 0, t.isSpace = function (e) {
        return 32 === e || 9 === e;
      };
      t.Array2D = class {
        constructor(e, t) {
          this.width = e, this.height = t, this.array = [], this.array = new Array(e * t);
        }
        get(e, t) {
          return this.array[e + t * this.width];
        }
        set(e, t, n) {
          this.array[e + t * this.width] = n;
        }
      };
      class n {
        static {
          this.chrKeys = new Map();
        }
        static getKey(e) {
          let t = this.chrKeys.get(e);
          return void 0 === t && (t = this.chrKeys.size, this.chrKeys.set(e, t)), t;
        }
        constructor(e, t, i) {
          this.range = e, this.lines = t, this.source = i, this.histogram = [];
          let r = 0;
          for (let i = e.startLineNumber - 1; i < e.endLineNumberExclusive - 1; i++) {
            const e = t[i];
            for (let t = 0; t < e.length; t++) {
              r++;
              const i = e[t],
                s = n.getKey(i);
              this.histogram[s] = (this.histogram[s] || 0) + 1;
            }
            r++;
            const s = n.getKey("\n");
            this.histogram[s] = (this.histogram[s] || 0) + 1;
          }
          this.totalCount = r;
        }
        computeSimilarity(e) {
          let t = 0;
          const n = Math.max(this.histogram.length, e.histogram.length);
          for (let i = 0; i < n; i++) t += Math.abs((this.histogram[i] ?? 0) - (e.histogram[i] ?? 0));
          return 1 - t / (this.totalCount + e.totalCount);
        }
      }
      t.LineRangeFragment = n;
    }