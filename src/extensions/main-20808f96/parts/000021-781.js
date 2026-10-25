781(e, t, n) {
      t.ArrayText = t.SingleTextEdit = void 0;
      const i = n(834),
        r = n(862),
        s = n(59),
        o = n(452),
        a = n(597),
        u = n(163),
        l = n(629),
        h = n(978);
      class c {
        static fromOffsetEdit(e, t) {
          const n = e.edits.map(e => new f(t.getTransformer().getRange(e.replaceRange), e.newText));
          return new c(n);
        }
        static single(e, t) {
          return new c([new f(e, t)]);
        }
        static insert(e, t) {
          return new c([new f(l.Range.fromPositions(e, e), t)]);
        }
        constructor(e) {
          this.edits = e, (0, r.assertFn)(() => (0, r.checkAdjacentItems)(e, (e, t) => e.range.getEndPosition().isBeforeOrEqual(t.range.getStartPosition())));
        }
        normalize() {
          const e = [];
          for (const t of this.edits) if (e.length > 0 && e[e.length - 1].range.getEndPosition().equals(t.range.getStartPosition())) {
            const n = e[e.length - 1];
            e[e.length - 1] = new f(n.range.plusRange(t.range), n.text + t.text);
          } else t.isEmpty || e.push(t);
          return new c(e);
        }
        mapPosition(e) {
          let t = 0,
            n = 0,
            i = 0;
          for (const r of this.edits) {
            const s = r.range.getStartPosition();
            if (e.isBeforeOrEqual(s)) break;
            const o = r.range.getEndPosition(),
              u = h.TextLength.ofText(r.text);
            if (e.isBefore(o)) {
              const e = new a.Position(s.lineNumber + t, s.column + (s.lineNumber + t === n ? i : 0));
              return d(e, u.addToPosition(e));
            }
            s.lineNumber + t !== n && (i = 0), t += u.lineCount - (r.range.endLineNumber - r.range.startLineNumber), 0 === u.lineCount ? o.lineNumber !== s.lineNumber ? i += u.columnCount - (o.column - 1) : i += u.columnCount - (o.column - s.column) : i = u.columnCount, n = o.lineNumber + t;
          }
          return new a.Position(e.lineNumber + t, e.column + (e.lineNumber + t === n ? i : 0));
        }
        mapRange(e) {
          const t = (n = this.mapPosition(e.getStartPosition())) instanceof a.Position ? n : n.getStartPosition();
          var n;
          const i = function (e) {
            return e instanceof a.Position ? e : e.getEndPosition();
          }(this.mapPosition(e.getEndPosition()));
          return d(t, i);
        }
        inverseMapPosition(e, t) {
          return this.inverse(t).mapPosition(e);
        }
        inverseMapRange(e, t) {
          return this.inverse(t).mapRange(e);
        }
        apply(e) {
          let t = "",
            n = new a.Position(1, 1);
          for (const i of this.edits) {
            const r = i.range,
              s = r.getStartPosition(),
              o = r.getEndPosition(),
              a = d(n, s);
            a.isEmpty() || (t += e.getValueOfRange(a)), t += i.text, n = o;
          }
          const i = d(n, e.endPositionExclusive);
          return i.isEmpty() || (t += e.getValueOfRange(i)), t;
        }
        applyToString(e) {
          const t = new p(e);
          return this.apply(t);
        }
        inverse(e) {
          const t = this.getNewRanges();
          return new c(this.edits.map((n, i) => new f(t[i], e.getValueOfRange(n.range))));
        }
        getNewRanges() {
          const e = [];
          let t = 0,
            n = 0,
            i = 0;
          for (const r of this.edits) {
            const s = h.TextLength.ofText(r.text),
              o = a.Position.lift({
                lineNumber: r.range.startLineNumber + n,
                column: r.range.startColumn + (r.range.startLineNumber === t ? i : 0)
              }),
              u = s.createRange(o);
            e.push(u), n = u.endLineNumber - r.range.endLineNumber, i = u.endColumn - r.range.endColumn, t = r.range.endLineNumber;
          }
          return e;
        }
        toSingle(e) {
          if (0 === this.edits.length) throw new s.BugIndicatingError();
          if (1 === this.edits.length) return this.edits[0];
          const t = this.edits[0].range.getStartPosition(),
            n = this.edits[this.edits.length - 1].range.getEndPosition();
          let i = "";
          for (let t = 0; t < this.edits.length; t++) {
            const n = this.edits[t];
            if (i += n.text, t < this.edits.length - 1) {
              const r = this.edits[t + 1],
                s = l.Range.fromPositions(n.range.getEndPosition(), r.range.getStartPosition());
              i += e.getValueOfRange(s);
            }
          }
          return new f(l.Range.fromPositions(t, n), i);
        }
        equals(e) {
          return (0, i.equals)(this.edits, e.edits, (e, t) => e.equals(t));
        }
      }
      class f {
        static joinEdits(e, t) {
          if (0 === e.length) throw new s.BugIndicatingError();
          if (1 === e.length) return e[0];
          const n = e[0].range.getStartPosition(),
            i = e[e.length - 1].range.getEndPosition();
          let r = "";
          for (let n = 0; n < e.length; n++) {
            const i = e[n];
            if (r += i.text, n < e.length - 1) {
              const s = e[n + 1],
                o = l.Range.fromPositions(i.range.getEndPosition(), s.range.getStartPosition());
              r += t.getValueOfRange(o);
            }
          }
          return new f(l.Range.fromPositions(n, i), r);
        }
        constructor(e, t) {
          this.range = e, this.text = t;
        }
        get isEmpty() {
          return this.range.isEmpty() && 0 === this.text.length;
        }
        static equals(e, t) {
          return e.range.equalsRange(t.range) && e.text === t.text;
        }
        toSingleEditOperation() {
          return {
            range: this.range,
            text: this.text
          };
        }
        toEdit() {
          return new c([this]);
        }
        equals(e) {
          return f.equals(this, e);
        }
        extendToCoverRange(e, t) {
          if (this.range.containsRange(e)) return this;
          const n = this.range.plusRange(e),
            i = t.getValueOfRange(l.Range.fromPositions(n.getStartPosition(), this.range.getStartPosition())),
            r = t.getValueOfRange(l.Range.fromPositions(this.range.getEndPosition(), n.getEndPosition())),
            s = i + this.text + r;
          return new f(n, s);
        }
        extendToFullLine(e) {
          const t = new l.Range(this.range.startLineNumber, 1, this.range.endLineNumber, e.getTransformer().getLineLength(this.range.endLineNumber) + 1);
          return this.extendToCoverRange(t, e);
        }
        removeCommonPrefix(e) {
          const t = e.getValueOfRange(this.range).replaceAll("\r\n", "\n"),
            n = this.text.replaceAll("\r\n", "\n"),
            i = (0, o.commonPrefixLength)(t, n),
            r = h.TextLength.ofText(t.substring(0, i)).addToPosition(this.range.getStartPosition()),
            s = n.substring(i),
            a = l.Range.fromPositions(r, this.range.getEndPosition());
          return new f(a, s);
        }
        isEffectiveDeletion(e) {
          let t = this.text.replaceAll("\r\n", "\n"),
            n = e.getValueOfRange(this.range).replaceAll("\r\n", "\n");
          const i = (0, o.commonPrefixLength)(t, n);
          t = t.substring(i), n = n.substring(i);
          const r = (0, o.commonSuffixLength)(t, n);
          return t = t.substring(0, t.length - r), n = n.substring(0, n.length - r), "" === t;
        }
      }
      function d(e, t) {
        if (e.lineNumber === t.lineNumber && e.column === Number.MAX_SAFE_INTEGER) return l.Range.fromPositions(t, t);
        if (!e.isBeforeOrEqual(t)) throw new s.BugIndicatingError("start must be before end");
        return new l.Range(e.lineNumber, e.column, t.lineNumber, t.column);
      }
      t.SingleTextEdit = f;
      class g {
        constructor() {
          this._transformer = void 0;
        }
        get endPositionExclusive() {
          return this.length.addToPosition(new a.Position(1, 1));
        }
        get lineRange() {
          return this.length.toLineRange();
        }
        getValue() {
          return this.getValueOfRange(this.length.toRange());
        }
        getLineLength(e) {
          return this.getValueOfRange(new l.Range(e, 1, e, Number.MAX_SAFE_INTEGER)).length;
        }
        getTransformer() {
          return this._transformer || (this._transformer = new u.PositionOffsetTransformer(this.getValue())), this._transformer;
        }
        getLineAt(e) {
          return this.getValueOfRange(new l.Range(e, 1, e, Number.MAX_SAFE_INTEGER));
        }
        getLines() {
          const e = this.getValue();
          return (0, o.splitLines)(e);
        }
      }
      class m extends g {
        constructor(e, t) {
          (0, r.assert)(t >= 1), super(), this._getLineContent = e, this._lineCount = t;
        }
        getValueOfRange(e) {
          if (e.startLineNumber === e.endLineNumber) return this._getLineContent(e.startLineNumber).substring(e.startColumn - 1, e.endColumn - 1);
          let t = this._getLineContent(e.startLineNumber).substring(e.startColumn - 1);
          for (let n = e.startLineNumber + 1; n < e.endLineNumber; n++) t += "\n" + this._getLineContent(n);
          return t += "\n" + this._getLineContent(e.endLineNumber).substring(0, e.endColumn - 1), t;
        }
        getLineLength(e) {
          return this._getLineContent(e).length;
        }
        get length() {
          const e = this._getLineContent(this._lineCount);
          return new h.TextLength(this._lineCount - 1, e.length);
        }
      }
      t.ArrayText = class extends m {
        constructor(e) {
          super(t => e[t - 1], e.length);
        }
      };
      class p extends g {
        constructor(e) {
          super(), this.value = e, this._t = new u.PositionOffsetTransformer(this.value);
        }
        getValueOfRange(e) {
          return this._t.getOffsetRange(e).substring(this.value);
        }
        get length() {
          return this._t.textLength;
        }
      }
    },
    978(e, t, n) {
      t.TextLength = void 0;
      const i = n(427),
        r = n(597),
        s = n(629);
      class o {
        static {
          this.zero = new o(0, 0);
        }
        static lengthDiffNonNegative(e, t) {
          return t.isLessThan(e) ? o.zero : e.lineCount === t.lineCount ? new o(0, t.columnCount - e.columnCount) : new o(t.lineCount - e.lineCount, t.columnCount);
        }
        static betweenPositions(e, t) {
          return e.lineNumber === t.lineNumber ? new o(0, t.column - e.column) : new o(t.lineNumber - e.lineNumber, t.column - 1);
        }
        static fromPosition(e) {
          return new o(e.lineNumber - 1, e.column - 1);
        }
        static ofRange(e) {
          return o.betweenPositions(e.getStartPosition(), e.getEndPosition());
        }
        static ofText(e) {
          let t = 0,
            n = 0;
          for (const i of e) "\n" === i ? (t++, n = 0) : n++;
          return new o(t, n);
        }
        constructor(e, t) {
          this.lineCount = e, this.columnCount = t;
        }
        isZero() {
          return 0 === this.lineCount && 0 === this.columnCount;
        }
        isLessThan(e) {
          return this.lineCount !== e.lineCount ? this.lineCount < e.lineCount : this.columnCount < e.columnCount;
        }
        isGreaterThan(e) {
          return this.lineCount !== e.lineCount ? this.lineCount > e.lineCount : this.columnCount > e.columnCount;
        }
        isGreaterThanOrEqualTo(e) {
          return this.lineCount !== e.lineCount ? this.lineCount > e.lineCount : this.columnCount >= e.columnCount;
        }
        equals(e) {
          return this.lineCount === e.lineCount && this.columnCount === e.columnCount;
        }
        compare(e) {
          return this.lineCount !== e.lineCount ? this.lineCount - e.lineCount : this.columnCount - e.columnCount;
        }
        add(e) {
          return 0 === e.lineCount ? new o(this.lineCount, this.columnCount + e.columnCount) : new o(this.lineCount + e.lineCount, e.columnCount);
        }
        createRange(e) {
          return 0 === this.lineCount ? new s.Range(e.lineNumber, e.column, e.lineNumber, e.column + this.columnCount) : new s.Range(e.lineNumber, e.column, e.lineNumber + this.lineCount, this.columnCount + 1);
        }
        toRange() {
          return new s.Range(1, 1, this.lineCount + 1, this.columnCount + 1);
        }
        toLineRange() {
          return i.LineRange.ofLength(1, this.lineCount + 1);
        }
        addToPosition(e) {
          return 0 === this.lineCount ? new r.Position(e.lineNumber, e.column + this.columnCount) : new r.Position(e.lineNumber + this.lineCount, this.columnCount + 1);
        }
        addToRange(e) {
          return s.Range.fromPositions(this.addToPosition(e.getStartPosition()), this.addToPosition(e.getEndPosition()));
        }
        toString() {
          return `${this.lineCount},${this.columnCount}`;
        }
      }
      t.TextLength = o;
    },
    102(e, t, n) {
      t.DateTimeout = t.InfiniteTimeout = t.OffsetPair = t.SequenceDiff = t.DiffAlgorithmResult = void 0;
      const i = n(834),
        r = n(59),
        s = n(672);
      class o {
        static trivial(e, t) {
          return new o([new a(s.OffsetRange.ofLength(e.length), s.OffsetRange.ofLength(t.length))], !1);
        }
        static trivialTimedOut(e, t) {
          return new o([new a(s.OffsetRange.ofLength(e.length), s.OffsetRange.ofLength(t.length))], !0);
        }
        constructor(e, t) {
          this.diffs = e, this.hitTimeout = t;
        }
      }
      t.DiffAlgorithmResult = o;
      class a {
        static invert(e, t) {
          const n = [];
          return (0, i.forEachAdjacent)(e, (e, i) => {
            n.push(a.fromOffsetPairs(e ? e.getEndExclusives() : u.zero, i ? i.getStarts() : new u(t, (e ? e.seq2Range.endExclusive - e.seq1Range.endExclusive : 0) + t)));
          }), n;
        }
        static fromOffsetPairs(e, t) {
          return new a(new s.OffsetRange(e.offset1, t.offset1), new s.OffsetRange(e.offset2, t.offset2));
        }
        static assertSorted(e) {
          let t;
          for (const n of e) {
            if (t && !(t.seq1Range.endExclusive <= n.seq1Range.start && t.seq2Range.endExclusive <= n.seq2Range.start)) throw new r.BugIndicatingError("Sequence diffs must be sorted");
            t = n;
          }
        }
        constructor(e, t) {
          this.seq1Range = e, this.seq2Range = t;
        }
        swap() {
          return new a(this.seq2Range, this.seq1Range);
        }
        toString() {
          return `${this.seq1Range} <-> ${this.seq2Range}`;
        }
        join(e) {
          return new a(this.seq1Range.join(e.seq1Range), this.seq2Range.join(e.seq2Range));
        }
        delta(e) {
          return 0 === e ? this : new a(this.seq1Range.delta(e), this.seq2Range.delta(e));
        }
        deltaStart(e) {
          return 0 === e ? this : new a(this.seq1Range.deltaStart(e), this.seq2Range.deltaStart(e));
        }
        deltaEnd(e) {
          return 0 === e ? this : new a(this.seq1Range.deltaEnd(e), this.seq2Range.deltaEnd(e));
        }
        intersectsOrTouches(e) {
          return this.seq1Range.intersectsOrTouches(e.seq1Range) || this.seq2Range.intersectsOrTouches(e.seq2Range);
        }
        intersect(e) {
          const t = this.seq1Range.intersect(e.seq1Range),
            n = this.seq2Range.intersect(e.seq2Range);
          if (t && n) return new a(t, n);
        }
        getStarts() {
          return new u(this.seq1Range.start, this.seq2Range.start);
        }
        getEndExclusives() {
          return new u(this.seq1Range.endExclusive, this.seq2Range.endExclusive);
        }
      }
      t.SequenceDiff = a;
      class u {
        static {
          this.zero = new u(0, 0);
        }
        static {
          this.max = new u(Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER);
        }
        constructor(e, t) {
          this.offset1 = e, this.offset2 = t;
        }
        toString() {
          return `${this.offset1} <-> ${this.offset2}`;
        }
        delta(e) {
          return 0 === e ? this : new u(this.offset1 + e, this.offset2 + e);
        }
        equals(e) {
          return this.offset1 === e.offset1 && this.offset2 === e.offset2;
        }
      }
      t.OffsetPair = u;
      class l {
        static {
          this.instance = new l();
        }
        isValid() {
          return !0;
        }
      }
      t.InfiniteTimeout = l;
      t.DateTimeout = class {
        constructor(e, t) {
          if (this.timeout = e, this.shouldGracefullyFallBackOnTimeout = t, this.startTime = Date.now(), this.numChecks = 0, this.valid = !0, e <= 0) throw new r.BugIndicatingError("timeout must be positive");
          this.expireTime = this.startTime + e;
        }
        isValid() {
          if (this.numChecks++, !1 === this.valid || this.numChecks % 25 != 0) return this.valid;
          return !(Date.now() < this.expireTime) && this.valid && (this.valid = !1), this.valid;
        }
        disable() {
          this.timeout = Number.MAX_SAFE_INTEGER, this.isValid = () => !0, this.valid = !0;
        }
      };
    },
    901(e, t, n) {
      t.DynamicProgrammingDiffing = void 0;
      const i = n(672),
        r = n(102),
        s = n(658);
      t.DynamicProgrammingDiffing = class {
        compute(e, t, n = r.InfiniteTimeout.instance, o) {
          if (0 === e.length || 0 === t.length) return r.DiffAlgorithmResult.trivial(e, t);
          const a = new s.Array2D(e.length, t.length),
            u = new s.Array2D(e.length, t.length),
            l = new s.Array2D(e.length, t.length);
          for (let i = 0; i < e.length; i++) for (let s = 0; s < t.length; s++) {
            if (!n.isValid()) return r.DiffAlgorithmResult.trivialTimedOut(e, t);
            const h = 0 === i ? 0 : a.get(i - 1, s),
              c = 0 === s ? 0 : a.get(i, s - 1);
            let f;
            e.getElement(i) === t.getElement(s) ? (f = 0 === i || 0 === s ? 0 : a.get(i - 1, s - 1), i > 0 && s > 0 && 3 === u.get(i - 1, s - 1) && (f += l.get(i - 1, s - 1)), f += o ? o(i, s) : 1) : f = -1;
            const d = Math.max(h, c, f);
            if (d === f) {
              const e = i > 0 && s > 0 ? l.get(i - 1, s - 1) : 0;
              l.set(i, s, e + 1), u.set(i, s, 3);
            } else d === h ? (l.set(i, s, 0), u.set(i, s, 1)) : d === c && (l.set(i, s, 0), u.set(i, s, 2));
            a.set(i, s, d);
          }
          const h = [];
          let c = e.length,
            f = t.length;
          function d(e, t) {
            e + 1 === c && t + 1 === f || h.push(new r.SequenceDiff(new i.OffsetRange(e + 1, c), new i.OffsetRange(t + 1, f))), c = e, f = t;
          }
          let g = e.length - 1,
            m = t.length - 1;
          for (; g >= 0 && m >= 0;) 3 === u.get(g, m) ? (d(g, m), g--, m--) : 1 === u.get(g, m) ? g-- : m--;
          return d(-1, -1), h.reverse(), new r.DiffAlgorithmResult(h, !1);
        }
      };
    },
    810(e, t, n) {
      t.MyersDiffAlgorithm = void 0;
      const i = n(672),
        r = n(102);
      t.MyersDiffAlgorithm = class {
        compute(e, t, n = r.InfiniteTimeout.instance) {
          if (0 === e.length || 0 === t.length) return r.DiffAlgorithmResult.trivial(e, t);
          const u = e,
            l = t;
          function h(e, t) {
            for (; e < u.length && t < l.length && u.getElement(e) === l.getElement(t);) e++, t++;
            return e;
          }
          let c = 0;
          const f = new o();
          f.set(0, h(0, 0));
          const d = new a();
          d.set(0, 0 === f.get(0) ? null : new s(null, 0, 0, f.get(0)));
          let g = 0;
          e: for (;;) {
            if (c++, !n.isValid()) return r.DiffAlgorithmResult.trivialTimedOut(u, l);
            const e = -Math.min(c, l.length + c % 2),
              t = Math.min(c, u.length + c % 2);
            for (g = e; g <= t; g += 2) {
              if (!n.isValid()) return r.DiffAlgorithmResult.trivialTimedOut(u, l);
              let i = 0;
              const o = g === t ? -1 : f.get(g + 1),
                a = g === e ? -1 : f.get(g - 1) + 1;
              i++;
              const c = Math.min(Math.max(o, a), u.length),
                m = c - g;
              if (i++, c > u.length || m > l.length) continue;
              const p = h(c, m);
              f.set(g, p);
              const b = c === o ? d.get(g + 1) : d.get(g - 1);
              if (d.set(g, p !== c ? new s(b, c, m, p - c) : b), f.get(g) === u.length && f.get(g) - g === l.length) break e;
            }
          }
          let m = d.get(g);
          const p = [];
          let b = u.length,
            L = l.length;
          for (;;) {
            const e = m ? m.x + m.length : 0,
              t = m ? m.y + m.length : 0;
            if (e === b && t === L || p.push(new r.SequenceDiff(new i.OffsetRange(e, b), new i.OffsetRange(t, L))), !m) break;
            b = m.x, L = m.y, m = m.prev;
          }
          return p.reverse(), new r.DiffAlgorithmResult(p, !1);
        }
      };
      class s {
        constructor(e, t, n, i) {
          this.prev = e, this.x = t, this.y = n, this.length = i;
        }
      }
      class o {
        constructor() {
          this.positiveArr = new Int32Array(10), this.negativeArr = new Int32Array(10);
        }
        get(e) {
          return e < 0 ? (e = -e - 1, this.negativeArr[e]) : this.positiveArr[e];
        }
        set(e, t) {
          if (e < 0) {
            if ((e = -e - 1) >= this.negativeArr.length) {
              const e = this.negativeArr;
              this.negativeArr = new Int32Array(2 * e.length), this.negativeArr.set(e);
            }
            this.negativeArr[e] = t;
          } else {
            if (e >= this.positiveArr.length) {
              const e = this.positiveArr;
              this.positiveArr = new Int32Array(2 * e.length), this.positiveArr.set(e);
            }
            this.positiveArr[e] = t;
          }
        }
      }
      class a {
        constructor() {
          this.positiveArr = [], this.negativeArr = [];
        }
        get(e) {
          return e < 0 ? (e = -e - 1, this.negativeArr[e]) : this.positiveArr[e];
        }
        set(e, t) {
          e < 0 ? (e = -e - 1, this.negativeArr[e] = t) : this.positiveArr[e] = t;
        }
      }
    },
    421(e, t, n) {
      t.StreamingDPDiffing = void 0;
      const i = n(672),
        r = n(102),
        s = n(658);
      t.StreamingDPDiffing = class {
        compute(e, t, n = r.InfiniteTimeout.instance, o) {
          if (0 === e.length || 0 === t.length) return r.DiffAlgorithmResult.trivial(e, t);
          const a = new s.Array2D(2 * e.length + 1, t.length + 1),
            u = new s.Array2D(2 * e.length + 1, t.length + 1);
          for (let e = 0; e <= t.length; e++) a.set(0, e, e), e > 0 ? u.set(0, e, !0) : u.set(0, e, !1);
          for (let t = 0; t <= 2 * e.length; t++) a.set(t, 0, Math.floor((t + 1) / 2)), u.set(t, 0, !1);
          for (let i = 1; i <= t.length; i++) for (let s = 1; s <= 2 * e.length; s++) {
            if (!n.isValid()) return r.DiffAlgorithmResult.trivialTimedOut(e, t);
            if (s % 2 == 0) {
              const e = a.get(s, i - 1) + 1,
                t = a.get(s - 1, i);
              e < t ? (a.set(s, i, e), u.set(s, i, !0)) : (a.set(s, i, t), u.set(s, i, !1));
            } else {
              const n = a.get(s - 1, i) + .4,
                r = e.getElement(Math.floor(s / 2)) === t.getElement(i - 1) ? a.get(s - 1, i - 1) : Number.MAX_VALUE;
              r < n ? (a.set(s, i, r), u.set(s, i, !0)) : (a.set(s, i, n), u.set(s, i, !1));
            }
          }
          let l = Number.MAX_VALUE,
            h = -1;
          for (let n = 0; n <= 2 * e.length; n++) {
            const e = a.get(n, t.length);
            e < l && (l = e, h = n);
          }
          let c,
            f = [],
            d = h,
            g = t.length;
          for (d <= 2 * e.length - 2 && f.push(new r.SequenceDiff(new i.OffsetRange(Math.floor((d + 1) / 2), e.length), new i.OffsetRange(g, g))); d >= 0 && g >= 0;) u.get(d, g) ? d % 2 == 0 ? (void 0 === c && (c = {
            x: Math.floor(d / 2),
            y: g
          }), g -= 1) : (void 0 !== c && (c.x === Math.floor(d / 2) + 1 && c.y === g || f.push(new r.SequenceDiff(new i.OffsetRange(Math.floor(d / 2) + 1, c.x), new i.OffsetRange(g, c.y))), c = void 0), d -= 1, g -= 1) : (void 0 === c && (c = {
            x: Math.floor((d + 1) / 2),
            y: g
          }), d -= 1);
          return void 0 !== c && (c.x === Math.floor(d / 2) + 1 && c.y === g || f.push(new r.SequenceDiff(new i.OffsetRange(Math.floor(d / 2) + 1, c.x), new i.OffsetRange(g, c.y))), c = void 0), f.reverse(), new r.DiffAlgorithmResult(f, !1);
        }
      };
    },
    0(e, t, n) {
      t.computeMovedLines = function (e, t, n, i, l, c) {
        let {
          moves: f,
          excludedChanges: g
        } = function (e, t, n, i) {
          const s = [],
            o = e.filter(e => e.modified.isEmpty && e.original.length >= 3).map(e => new h.LineRangeFragment(e.original, t, e)),
            a = new Set(e.filter(e => e.original.isEmpty && e.modified.length >= 3).map(e => new h.LineRangeFragment(e.modified, n, e))),
            u = new Set();
          for (const e of o) {
            let t,
              n = -1;
            for (const i of a) {
              const r = e.computeSimilarity(i);
              r > n && (n = r, t = i);
            }
            if (n > .9 && t && (a.delete(t), s.push(new r.LineRangeMapping(e.range, t.range)), u.add(e.source), u.add(t.source)), !i.isValid()) return {
              moves: s,
              excludedChanges: u
            };
          }
          return {
            moves: s,
            excludedChanges: u
          };
        }(e, t, n, c);
        if (!c.isValid()) return [];
        const m = function (e, t, n, i, l, h) {
          const c = [],
            f = new a.SetMap();
          for (const n of e) for (let e = n.original.startLineNumber; e < n.original.endLineNumberExclusive - 2; e++) {
            const n = `${t[e - 1]}:${t[e + 1 - 1]}:${t[e + 2 - 1]}`;
            f.add(n, {
              range: new u.LineRange(e, e + 3)
            });
          }
          const g = [];
          e.sort((0, s.compareBy)(e => e.modified.startLineNumber, s.numberComparator));
          for (const t of e) {
            let e = [];
            for (let i = t.modified.startLineNumber; i < t.modified.endLineNumberExclusive - 2; i++) {
              const t = `${n[i - 1]}:${n[i + 1 - 1]}:${n[i + 2 - 1]}`,
                r = new u.LineRange(i, i + 3),
                s = [];
              f.forEach(t, ({
                range: t
              }) => {
                for (const n of e) if (n.originalLineRange.endLineNumberExclusive + 1 === t.endLineNumberExclusive && n.modifiedLineRange.endLineNumberExclusive + 1 === r.endLineNumberExclusive) return n.originalLineRange = new u.LineRange(n.originalLineRange.startLineNumber, t.endLineNumberExclusive), n.modifiedLineRange = new u.LineRange(n.modifiedLineRange.startLineNumber, r.endLineNumberExclusive), void s.push(n);
                const n = {
                  modifiedLineRange: r,
                  originalLineRange: t
                };
                g.push(n), s.push(n);
              }), e = s;
            }
            if (!h.isValid()) return [];
          }
          g.sort((0, s.reverseOrder)((0, s.compareBy)(e => e.modifiedLineRange.length, s.numberComparator)));
          const m = new u.LineRangeSet(),
            p = new u.LineRangeSet();
          for (const e of g) {
            const t = e.modifiedLineRange.startLineNumber - e.originalLineRange.startLineNumber,
              n = m.subtractFrom(e.modifiedLineRange),
              i = p.subtractFrom(e.originalLineRange).getWithDelta(t),
              s = n.getIntersection(i);
            for (const e of s.ranges) {
              if (e.length < 3) continue;
              const n = e,
                i = e.delta(-t);
              c.push(new r.LineRangeMapping(i, n)), m.addRange(n), p.addRange(i);
            }
          }
          c.sort((0, s.compareBy)(e => e.original.startLineNumber, s.numberComparator));
          const b = new o.MonotonousArray(e);
          for (let t = 0; t < c.length; t++) {
            const n = c[t],
              s = b.findLastMonotonous(e => e.original.startLineNumber <= n.original.startLineNumber),
              a = (0, o.findLastMonotonous)(e, e => e.modified.startLineNumber <= n.modified.startLineNumber),
              f = Math.max(n.original.startLineNumber - s.original.startLineNumber, n.modified.startLineNumber - a.modified.startLineNumber),
              g = b.findLastMonotonous(e => e.original.startLineNumber < n.original.endLineNumberExclusive),
              L = (0, o.findLastMonotonous)(e, e => e.modified.startLineNumber < n.modified.endLineNumberExclusive),
              _ = Math.max(g.original.endLineNumberExclusive - n.original.endLineNumberExclusive, L.modified.endLineNumberExclusive - n.modified.endLineNumberExclusive);
            let v, E;
            for (v = 0; v < f; v++) {
              const e = n.original.startLineNumber - v - 1,
                t = n.modified.startLineNumber - v - 1;
              if (e > i.length || t > l.length) break;
              if (m.contains(t) || p.contains(e)) break;
              if (!d(i[e - 1], l[t - 1], h)) break;
            }
            for (v > 0 && (p.addRange(new u.LineRange(n.original.startLineNumber - v, n.original.startLineNumber)), m.addRange(new u.LineRange(n.modified.startLineNumber - v, n.modified.startLineNumber))), E = 0; E < _; E++) {
              const e = n.original.endLineNumberExclusive + E,
                t = n.modified.endLineNumberExclusive + E;
              if (e > i.length || t > l.length) break;
              if (m.contains(t) || p.contains(e)) break;
              if (!d(i[e - 1], l[t - 1], h)) break;
            }
            E > 0 && (p.addRange(new u.LineRange(n.original.endLineNumberExclusive, n.original.endLineNumberExclusive + E)), m.addRange(new u.LineRange(n.modified.endLineNumberExclusive, n.modified.endLineNumberExclusive + E))), (v > 0 || E > 0) && (c[t] = new r.LineRangeMapping(new u.LineRange(n.original.startLineNumber - v, n.original.endLineNumberExclusive + E), new u.LineRange(n.modified.startLineNumber - v, n.modified.endLineNumberExclusive + E)));
          }
          return c;
        }(e.filter(e => !g.has(e)), i, l, t, n, c);
        return (0, s.pushMany)(f, m), f = function (e) {
          if (0 === e.length) return e;
          e.sort((0, s.compareBy)(e => e.original.startLineNumber, s.numberComparator));
          const t = [e[0]];
          for (let n = 1; n < e.length; n++) {
            const i = t[t.length - 1],
              r = e[n],
              s = r.original.startLineNumber - i.original.endLineNumberExclusive,
              o = r.modified.startLineNumber - i.modified.endLineNumberExclusive;
            s >= 0 && o >= 0 && s + o <= 2 ? t[t.length - 1] = i.join(r) : t.push(r);
          }
          return t;
        }(f), f = f.filter(e => {
          const n = e.original.toOffsetRange().slice(t).map(e => e.trim());
          return n.join("\n").length >= 15 && function (e, t) {
            let n = 0;
            for (const i of e) t(i) && n++;
            return n;
          }(n, e => e.length >= 2) >= 2;
        }), f = function (e, t) {
          const n = new o.MonotonousArray(e);
          return t = t.filter(t => (n.findLastMonotonous(e => e.original.startLineNumber < t.original.endLineNumberExclusive) || new r.LineRangeMapping(new u.LineRange(1, 1), new u.LineRange(1, 1))) !== (0, o.findLastMonotonous)(e, e => e.modified.startLineNumber < t.modified.endLineNumberExclusive));
        }(e, f), f;
      };
      const i = n(102),
        r = n(23),
        s = n(834),
        o = n(969),
        a = n(236),
        u = n(427),
        l = n(837),
        h = n(658),
        c = n(810),
        f = n(629);
      function d(e, t, n) {
        if (e.trim() === t.trim()) return !0;
        if (e.length > 300 && t.length > 300) return !1;
        const r = new c.MyersDiffAlgorithm().compute(new l.LinesSliceCharSequence([e], new f.Range(1, 1, 1, e.length), !1), new l.LinesSliceCharSequence([t], new f.Range(1, 1, 1, t.length), !1), n);
        let s = 0;
        const o = i.SequenceDiff.invert(r.diffs, e.length);
        for (const t of o) t.seq1Range.forEach(t => {
          (0, h.isSpace)(e.charCodeAt(t)) || s++;
        });
        const a = function (t) {
          let n = 0;
          for (let i = 0; i < e.length; i++) (0, h.isSpace)(t.charCodeAt(i)) || n++;
          return n;
        }(e.length > t.length ? e : t);
        return s / a > .6 && a > 10;
      }
    }