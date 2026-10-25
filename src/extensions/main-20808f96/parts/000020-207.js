207(e, t, n) {
      t.isIterable = function (e) {
        return !!e && "function" == typeof e[Symbol.iterator];
      };
      const i = n(862);
      function r(e) {
        return "string" == typeof e;
      }
      function s(e) {
        return !("object" != typeof e || null === e || Array.isArray(e) || e instanceof RegExp || e instanceof Date);
      }
      function o(e) {
        return void 0 === e;
      }
      function a(e) {
        return o(e) || null === e;
      }
      const u = Object.prototype.hasOwnProperty;
      function l(e) {
        return "function" == typeof e;
      }
      function h(e, t) {
        if (r(t)) {
          if (typeof e !== t) throw new Error(`argument does not match constraint: typeof ${t}`);
        } else if (l(t)) {
          try {
            if (e instanceof t) return;
          } catch {}
          if (!a(e) && e.constructor === t) return;
          if (1 === t.length && !0 === t.call(void 0, e)) return;
          throw new Error("argument does not match one of these constraints: arg instanceof constraint, arg.constructor === constraint, nor constraint(arg) === true");
        }
      }
    },
    427(e, t, n) {
      t.LineRangeSet = t.LineRange = void 0;
      const i = n(59),
        r = n(672),
        s = n(629),
        o = n(969);
      class a {
        static fromRange(e) {
          return new a(e.startLineNumber, e.endLineNumber);
        }
        static fromRangeInclusive(e) {
          return new a(e.startLineNumber, e.endLineNumber + 1);
        }
        static subtract(e, t) {
          return t ? e.startLineNumber < t.startLineNumber && t.endLineNumberExclusive < e.endLineNumberExclusive ? [new a(e.startLineNumber, t.startLineNumber), new a(t.endLineNumberExclusive, e.endLineNumberExclusive)] : t.startLineNumber <= e.startLineNumber && e.endLineNumberExclusive <= t.endLineNumberExclusive ? [] : t.endLineNumberExclusive < e.endLineNumberExclusive ? [new a(Math.max(t.endLineNumberExclusive, e.startLineNumber), e.endLineNumberExclusive)] : [new a(e.startLineNumber, Math.min(t.startLineNumber, e.endLineNumberExclusive))] : [e];
        }
        static joinMany(e) {
          if (0 === e.length) return [];
          let t = new u(e[0].slice());
          for (let n = 1; n < e.length; n++) t = t.getUnion(new u(e[n].slice()));
          return t.ranges;
        }
        static join(e) {
          if (0 === e.length) throw new i.BugIndicatingError("lineRanges cannot be empty");
          let t = e[0].startLineNumber,
            n = e[0].endLineNumberExclusive;
          for (let i = 1; i < e.length; i++) t = Math.min(t, e[i].startLineNumber), n = Math.max(n, e[i].endLineNumberExclusive);
          return new a(t, n);
        }
        static ofLength(e, t) {
          return new a(e, e + t);
        }
        static deserialize(e) {
          return new a(e[0], e[1]);
        }
        constructor(e, t) {
          if (e > t) throw new i.BugIndicatingError(`startLineNumber ${e} cannot be after endLineNumberExclusive ${t}`);
          this.startLineNumber = e, this.endLineNumberExclusive = t;
        }
        contains(e) {
          return this.startLineNumber <= e && e < this.endLineNumberExclusive;
        }
        get isEmpty() {
          return this.startLineNumber === this.endLineNumberExclusive;
        }
        delta(e) {
          return new a(this.startLineNumber + e, this.endLineNumberExclusive + e);
        }
        deltaLength(e) {
          return new a(this.startLineNumber, this.endLineNumberExclusive + e);
        }
        get length() {
          return this.endLineNumberExclusive - this.startLineNumber;
        }
        join(e) {
          return new a(Math.min(this.startLineNumber, e.startLineNumber), Math.max(this.endLineNumberExclusive, e.endLineNumberExclusive));
        }
        toString() {
          return `[${this.startLineNumber},${this.endLineNumberExclusive})`;
        }
        intersect(e) {
          const t = Math.max(this.startLineNumber, e.startLineNumber),
            n = Math.min(this.endLineNumberExclusive, e.endLineNumberExclusive);
          if (t <= n) return new a(t, n);
        }
        intersectsStrict(e) {
          return this.startLineNumber < e.endLineNumberExclusive && e.startLineNumber < this.endLineNumberExclusive;
        }
        overlapOrTouch(e) {
          return this.startLineNumber <= e.endLineNumberExclusive && e.startLineNumber <= this.endLineNumberExclusive;
        }
        equals(e) {
          return this.startLineNumber === e.startLineNumber && this.endLineNumberExclusive === e.endLineNumberExclusive;
        }
        toInclusiveRange() {
          return this.isEmpty ? null : new s.Range(this.startLineNumber, 1, this.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER);
        }
        toExclusiveRange() {
          return new s.Range(this.startLineNumber, 1, this.endLineNumberExclusive, 1);
        }
        mapToLineArray(e) {
          const t = [];
          for (let n = this.startLineNumber; n < this.endLineNumberExclusive; n++) t.push(e(n));
          return t;
        }
        forEach(e) {
          for (let t = this.startLineNumber; t < this.endLineNumberExclusive; t++) e(t);
        }
        serialize() {
          return [this.startLineNumber, this.endLineNumberExclusive];
        }
        includes(e) {
          return this.startLineNumber <= e && e < this.endLineNumberExclusive;
        }
        toOffsetRange() {
          return new r.OffsetRange(this.startLineNumber - 1, this.endLineNumberExclusive - 1);
        }
        distanceToRange(e) {
          return this.endLineNumberExclusive <= e.startLineNumber ? e.startLineNumber - this.endLineNumberExclusive : e.endLineNumberExclusive <= this.startLineNumber ? this.startLineNumber - e.endLineNumberExclusive : 0;
        }
        distanceToLine(e) {
          return this.contains(e) ? 0 : e < this.startLineNumber ? this.startLineNumber - e : e - this.endLineNumberExclusive;
        }
        addMargin(e, t) {
          return new a(this.startLineNumber - e, this.endLineNumberExclusive + t);
        }
      }
      t.LineRange = a;
      class u {
        constructor(e = []) {
          this._normalizedRanges = e;
        }
        get ranges() {
          return this._normalizedRanges;
        }
        addRange(e) {
          if (0 === e.length) return;
          const t = (0, o.findFirstIdxMonotonousOrArrLen)(this._normalizedRanges, t => t.endLineNumberExclusive >= e.startLineNumber),
            n = (0, o.findLastIdxMonotonous)(this._normalizedRanges, t => t.startLineNumber <= e.endLineNumberExclusive) + 1;
          if (t === n) this._normalizedRanges.splice(t, 0, e);else if (t === n - 1) {
            const n = this._normalizedRanges[t];
            this._normalizedRanges[t] = n.join(e);
          } else {
            const i = this._normalizedRanges[t].join(this._normalizedRanges[n - 1]).join(e);
            this._normalizedRanges.splice(t, n - t, i);
          }
        }
        contains(e) {
          const t = (0, o.findLastMonotonous)(this._normalizedRanges, t => t.startLineNumber <= e);
          return !!t && t.endLineNumberExclusive > e;
        }
        intersects(e) {
          const t = (0, o.findLastMonotonous)(this._normalizedRanges, t => t.startLineNumber < e.endLineNumberExclusive);
          return !!t && t.endLineNumberExclusive > e.startLineNumber;
        }
        getUnion(e) {
          if (0 === this._normalizedRanges.length) return e;
          if (0 === e._normalizedRanges.length) return this;
          const t = [];
          let n = 0,
            i = 0,
            r = null;
          for (; n < this._normalizedRanges.length || i < e._normalizedRanges.length;) {
            let s = null;
            if (n < this._normalizedRanges.length && i < e._normalizedRanges.length) {
              const t = this._normalizedRanges[n],
                r = e._normalizedRanges[i];
              t.startLineNumber < r.startLineNumber ? (s = t, n++) : (s = r, i++);
            } else n < this._normalizedRanges.length ? (s = this._normalizedRanges[n], n++) : (s = e._normalizedRanges[i], i++);
            null === r ? r = s : r.endLineNumberExclusive >= s.startLineNumber ? r = new a(r.startLineNumber, Math.max(r.endLineNumberExclusive, s.endLineNumberExclusive)) : (t.push(r), r = s);
          }
          return null !== r && t.push(r), new u(t);
        }
        subtractFrom(e) {
          const t = (0, o.findFirstIdxMonotonousOrArrLen)(this._normalizedRanges, t => t.endLineNumberExclusive >= e.startLineNumber),
            n = (0, o.findLastIdxMonotonous)(this._normalizedRanges, t => t.startLineNumber <= e.endLineNumberExclusive) + 1;
          if (t === n) return new u([e]);
          const i = [];
          let r = e.startLineNumber;
          for (let e = t; e < n; e++) {
            const t = this._normalizedRanges[e];
            t.startLineNumber > r && i.push(new a(r, t.startLineNumber)), r = t.endLineNumberExclusive;
          }
          return r < e.endLineNumberExclusive && i.push(new a(r, e.endLineNumberExclusive)), new u(i);
        }
        toString() {
          return this._normalizedRanges.map(e => e.toString()).join(", ");
        }
        getIntersection(e) {
          const t = [];
          let n = 0,
            i = 0;
          for (; n < this._normalizedRanges.length && i < e._normalizedRanges.length;) {
            const r = this._normalizedRanges[n],
              s = e._normalizedRanges[i],
              o = r.intersect(s);
            o && !o.isEmpty && t.push(o), r.endLineNumberExclusive < s.endLineNumberExclusive ? n++ : i++;
          }
          return new u(t);
        }
        getWithDelta(e) {
          return new u(this._normalizedRanges.map(t => t.delta(e)));
        }
      }
      t.LineRangeSet = u;
    },
    672(e, t, n) {
      t.OffsetRange = void 0;
      const i = n(59);
      class r {
        static fromTo(e, t) {
          return new r(e, t);
        }
        static addRange(e, t) {
          let n = 0;
          for (; n < t.length && t[n].endExclusive < e.start;) n++;
          let i = n;
          for (; i < t.length && t[i].start <= e.endExclusive;) i++;
          if (n === i) t.splice(n, 0, e);else {
            const s = Math.min(e.start, t[n].start),
              o = Math.max(e.endExclusive, t[i - 1].endExclusive);
            t.splice(n, i - n, new r(s, o));
          }
        }
        static tryCreate(e, t) {
          if (!(e > t)) return new r(e, t);
        }
        static ofLength(e) {
          return new r(0, e);
        }
        static ofStartAndLength(e, t) {
          return new r(e, e + t);
        }
        static emptyAt(e) {
          return new r(e, e);
        }
        constructor(e, t) {
          if (this.start = e, this.endExclusive = t, e > t) throw new i.BugIndicatingError(`Invalid range: ${this.toString()}`);
        }
        get isEmpty() {
          return this.start === this.endExclusive;
        }
        delta(e) {
          return new r(this.start + e, this.endExclusive + e);
        }
        deltaStart(e) {
          return new r(this.start + e, this.endExclusive);
        }
        deltaEnd(e) {
          return new r(this.start, this.endExclusive + e);
        }
        get length() {
          return this.endExclusive - this.start;
        }
        toString() {
          return `[${this.start}, ${this.endExclusive})`;
        }
        equals(e) {
          return this.start === e.start && this.endExclusive === e.endExclusive;
        }
        containsRange(e) {
          return this.start <= e.start && e.endExclusive <= this.endExclusive;
        }
        contains(e) {
          return this.start <= e && e < this.endExclusive;
        }
        join(e) {
          return new r(Math.min(this.start, e.start), Math.max(this.endExclusive, e.endExclusive));
        }
        intersect(e) {
          const t = Math.max(this.start, e.start),
            n = Math.min(this.endExclusive, e.endExclusive);
          if (t <= n) return new r(t, n);
        }
        intersectionLength(e) {
          const t = Math.max(this.start, e.start),
            n = Math.min(this.endExclusive, e.endExclusive);
          return Math.max(0, n - t);
        }
        intersects(e) {
          return Math.max(this.start, e.start) < Math.min(this.endExclusive, e.endExclusive);
        }
        intersectsOrTouches(e) {
          return Math.max(this.start, e.start) <= Math.min(this.endExclusive, e.endExclusive);
        }
        isBefore(e) {
          return this.endExclusive <= e.start;
        }
        isAfter(e) {
          return this.start >= e.endExclusive;
        }
        slice(e) {
          return e.slice(this.start, this.endExclusive);
        }
        substring(e) {
          return e.substring(this.start, this.endExclusive);
        }
        clip(e) {
          if (this.isEmpty) throw new i.BugIndicatingError(`Invalid clipping range: ${this.toString()}`);
          return Math.max(this.start, Math.min(this.endExclusive - 1, e));
        }
        clipCyclic(e) {
          if (this.isEmpty) throw new i.BugIndicatingError(`Invalid clipping range: ${this.toString()}`);
          return e < this.start ? this.endExclusive - (this.start - e) % this.length : e >= this.endExclusive ? this.start + (e - this.start) % this.length : e;
        }
        map(e) {
          const t = [];
          for (let n = this.start; n < this.endExclusive; n++) t.push(e(n));
          return t;
        }
        forEach(e) {
          for (let t = this.start; t < this.endExclusive; t++) e(t);
        }
      }
      t.OffsetRange = r;
      class s {
        constructor() {
          this._sortedRanges = [];
        }
        addRange(e) {
          let t = 0;
          for (; t < this._sortedRanges.length && this._sortedRanges[t].endExclusive < e.start;) t++;
          let n = t;
          for (; n < this._sortedRanges.length && this._sortedRanges[n].start <= e.endExclusive;) n++;
          if (t === n) this._sortedRanges.splice(t, 0, e);else {
            const i = Math.min(e.start, this._sortedRanges[t].start),
              s = Math.max(e.endExclusive, this._sortedRanges[n - 1].endExclusive);
            this._sortedRanges.splice(t, n - t, new r(i, s));
          }
        }
        toString() {
          return this._sortedRanges.map(e => e.toString()).join(", ");
        }
        intersectsStrict(e) {
          let t = 0;
          for (; t < this._sortedRanges.length && this._sortedRanges[t].endExclusive <= e.start;) t++;
          return t < this._sortedRanges.length && this._sortedRanges[t].start < e.endExclusive;
        }
        intersectWithRange(e) {
          const t = new s();
          for (const n of this._sortedRanges) {
            const i = n.intersect(e);
            i && t.addRange(i);
          }
          return t;
        }
        intersectWithRangeLength(e) {
          return this.intersectWithRange(e).length;
        }
        get length() {
          return this._sortedRanges.reduce((e, t) => e + t.length, 0);
        }
      }
    },
    597(e, t) {
      t.Position = void 0;
      class n {
        constructor(e, t) {
          this.lineNumber = e, this.column = t;
        }
        with(e = this.lineNumber, t = this.column) {
          return e === this.lineNumber && t === this.column ? this : new n(e, t);
        }
        delta(e = 0, t = 0) {
          return this.with(Math.max(1, this.lineNumber + e), Math.max(1, this.column + t));
        }
        equals(e) {
          return n.equals(this, e);
        }
        static equals(e, t) {
          return !e && !t || !!e && !!t && e.lineNumber === t.lineNumber && e.column === t.column;
        }
        isBefore(e) {
          return n.isBefore(this, e);
        }
        static isBefore(e, t) {
          return e.lineNumber < t.lineNumber || !(t.lineNumber < e.lineNumber) && e.column < t.column;
        }
        isBeforeOrEqual(e) {
          return n.isBeforeOrEqual(this, e);
        }
        static isBeforeOrEqual(e, t) {
          return e.lineNumber < t.lineNumber || !(t.lineNumber < e.lineNumber) && e.column <= t.column;
        }
        static compare(e, t) {
          const n = 0 | e.lineNumber,
            i = 0 | t.lineNumber;
          if (n === i) {
            return (0 | e.column) - (0 | t.column);
          }
          return n - i;
        }
        clone() {
          return new n(this.lineNumber, this.column);
        }
        toString() {
          return "(" + this.lineNumber + "," + this.column + ")";
        }
        static lift(e) {
          return new n(e.lineNumber, e.column);
        }
        static isIPosition(e) {
          return e && "number" == typeof e.lineNumber && "number" == typeof e.column;
        }
        toJSON() {
          return {
            lineNumber: this.lineNumber,
            column: this.column
          };
        }
      }
      t.Position = n;
    },
    163(e, t, n) {
      t.PositionOffsetTransformer = void 0;
      const i = n(969),
        r = n(672),
        s = n(597),
        o = n(629),
        a = n(978);
      t.PositionOffsetTransformer = class {
        constructor(e) {
          this.text = e, this.lineStartOffsetByLineIdx = [], this.lineEndOffsetByLineIdx = [], this.lineStartOffsetByLineIdx.push(0);
          for (let t = 0; t < e.length; t++) "\n" === e.charAt(t) && (this.lineStartOffsetByLineIdx.push(t + 1), t > 0 && "\r" === e.charAt(t - 1) ? this.lineEndOffsetByLineIdx.push(t - 1) : this.lineEndOffsetByLineIdx.push(t));
          this.lineEndOffsetByLineIdx.push(e.length);
        }
        getOffset(e) {
          const t = this._validatePosition(e);
          return this.lineStartOffsetByLineIdx[t.lineNumber - 1] + t.column - 1;
        }
        _validatePosition(e) {
          if (e.lineNumber < 1) return new s.Position(1, 1);
          const t = this.textLength.lineCount + 1;
          if (e.lineNumber > t) {
            const e = this.getLineLength(t);
            return new s.Position(t, e + 1);
          }
          if (e.column < 1) return new s.Position(e.lineNumber, 1);
          const n = this.getLineLength(e.lineNumber);
          return e.column - 1 > n ? new s.Position(e.lineNumber, n + 1) : e;
        }
        getOffsetRange(e) {
          return new r.OffsetRange(this.getOffset(e.getStartPosition()), this.getOffset(e.getEndPosition()));
        }
        getPosition(e) {
          const t = (0, i.findLastIdxMonotonous)(this.lineStartOffsetByLineIdx, t => t <= e),
            n = t + 1,
            r = e - this.lineStartOffsetByLineIdx[t] + 1;
          return new s.Position(n, r);
        }
        getRange(e) {
          return o.Range.fromPositions(this.getPosition(e.start), this.getPosition(e.endExclusive));
        }
        getTextLength(e) {
          return a.TextLength.ofRange(this.getRange(e));
        }
        get textLength() {
          const e = this.lineStartOffsetByLineIdx.length - 1;
          return new a.TextLength(e, this.text.length - this.lineStartOffsetByLineIdx[e]);
        }
        getLineLength(e) {
          return this.lineEndOffsetByLineIdx[e - 1] - this.lineStartOffsetByLineIdx[e - 1];
        }
      };
    },
    629(e, t, n) {
      t.Range = void 0;
      const i = n(597);
      class r {
        constructor(e, t, n, i) {
          let r, s, o, a;
          null == e || "number" == typeof e || Number.isNaN(e) ? (r = e, s = t, o = n, a = i) : "startLineNumber" in e && "startColumn" in e ? (r = e.startLineNumber, s = e.startColumn, o = e.endLineNumber, a = e.endColumn) : (r = e.startLineNumber, s = 1, o = e.endLineNumberExclusive, a = 1), r > o || r === o && s > a ? (this.startLineNumber = o, this.startColumn = a, this.endLineNumber = r, this.endColumn = s) : (this.startLineNumber = r, this.startColumn = s, this.endLineNumber = o, this.endColumn = a);
        }
        asIRange() {
          return {
            startLineNumber: this.startLineNumber,
            startColumn: this.startColumn,
            endLineNumber: this.endLineNumber,
            endColumn: this.endColumn
          };
        }
        isEmpty() {
          return r.isEmpty(this);
        }
        static isEmpty(e) {
          return e.startLineNumber === e.endLineNumber && e.startColumn === e.endColumn;
        }
        containsPosition(e) {
          return r.containsPosition(this, e);
        }
        static containsPosition(e, t) {
          return !(t.lineNumber < e.startLineNumber || t.lineNumber > e.endLineNumber) && !(t.lineNumber === e.startLineNumber && t.column < e.startColumn) && !(t.lineNumber === e.endLineNumber && t.column > e.endColumn);
        }
        static strictContainsPosition(e, t) {
          return !(t.lineNumber < e.startLineNumber || t.lineNumber > e.endLineNumber) && !(t.lineNumber === e.startLineNumber && t.column <= e.startColumn) && !(t.lineNumber === e.endLineNumber && t.column >= e.endColumn);
        }
        containsRange(e) {
          return r.containsRange(this, e);
        }
        static containsRange(e, t) {
          return !(t.startLineNumber < e.startLineNumber || t.endLineNumber < e.startLineNumber) && !(t.startLineNumber > e.endLineNumber || t.endLineNumber > e.endLineNumber) && !(t.startLineNumber === e.startLineNumber && t.startColumn < e.startColumn) && !(t.endLineNumber === e.endLineNumber && t.endColumn > e.endColumn);
        }
        strictContainsRange(e) {
          return r.strictContainsRange(this, e);
        }
        static strictContainsRange(e, t) {
          return !(t.startLineNumber < e.startLineNumber || t.endLineNumber < e.startLineNumber) && !(t.startLineNumber > e.endLineNumber || t.endLineNumber > e.endLineNumber) && !(t.startLineNumber === e.startLineNumber && t.startColumn <= e.startColumn) && !(t.endLineNumber === e.endLineNumber && t.endColumn >= e.endColumn);
        }
        plusRange(e) {
          return r.plusRange(this, e);
        }
        static getRangeAbove(e, t) {
          const n = Math.max(e.startLineNumber - t, 1),
            i = e.startLineNumber;
          return new r(n, e.startColumn, i, e.startColumn);
        }
        static getRangeOnBelow(e, t, n) {
          const i = e.endLineNumber,
            s = Math.min(e.endLineNumber + t, n);
          return new r(i, e.endColumn, s, e.endColumn);
        }
        static getExtendedRange(e, t, n) {
          const i = Math.max(e.startLineNumber - t, 0),
            s = Math.min(e.endLineNumber + t, n);
          return new r(i, e.startColumn, s, e.endColumn);
        }
        static plusRange(e, t) {
          let n, i, s, o;
          return t.startLineNumber < e.startLineNumber ? (n = t.startLineNumber, i = t.startColumn) : t.startLineNumber === e.startLineNumber ? (n = t.startLineNumber, i = Math.min(t.startColumn, e.startColumn)) : (n = e.startLineNumber, i = e.startColumn), t.endLineNumber > e.endLineNumber ? (s = t.endLineNumber, o = t.endColumn) : t.endLineNumber === e.endLineNumber ? (s = t.endLineNumber, o = Math.max(t.endColumn, e.endColumn)) : (s = e.endLineNumber, o = e.endColumn), new r(n, i, s, o);
        }
        intersectRanges(e) {
          return r.intersectRanges(this, e);
        }
        static intersectRanges(e, t) {
          let n = e.startLineNumber,
            i = e.startColumn,
            s = e.endLineNumber,
            o = e.endColumn;
          const a = t.startLineNumber,
            u = t.startColumn,
            l = t.endLineNumber,
            h = t.endColumn;
          return n < a ? (n = a, i = u) : n === a && (i = Math.max(i, u)), s > l ? (s = l, o = h) : s === l && (o = Math.min(o, h)), n > s || n === s && i > o ? null : new r(n, i, s, o);
        }
        static inverseEditRange(e, t) {
          return {
            startLineNumber: e.startLineNumber,
            startColumn: e.startColumn,
            endLineNumber: e.startLineNumber + t.split("\n").length - 1,
            endColumn: -1 === t.lastIndexOf("\n") ? e.startColumn + t.length : t.length - t.lastIndexOf("\n")
          };
        }
        whereIs(e) {
          return e.endLineNumber < this.startLineNumber || e.endLineNumber === this.startLineNumber && e.endColumn <= this.startColumn ? "before" : e.startLineNumber > this.endLineNumber || e.startLineNumber === this.endLineNumber && e.startColumn >= this.endColumn ? "after" : "overlapping";
        }
        static rangeAfterEdit(e, t) {
          const n = r.lift(e).whereIs(t.range);
          switch (n) {
            case "overlapping":
              throw new Error("Range is overlapping. The range after edit is ambiguous.");
            case "after":
              return e;
            case "before":
              {
                const n = t.text.split("\n").length - 1 - (t.range.endLineNumber - t.range.startLineNumber);
                if (t.range.endLineNumber < e.startLineNumber) return {
                  startLineNumber: e.startLineNumber + n,
                  startColumn: e.startColumn,
                  endLineNumber: e.endLineNumber + n,
                  endColumn: e.endColumn
                };
                {
                  const i = (-1 === t.text.lastIndexOf("\n") ? t.text.length : t.text.length - t.text.lastIndexOf("\n") - 1) - (t.range.startLineNumber === t.range.endLineNumber ? t.range.endColumn - t.range.startColumn : t.range.endColumn - 1);
                  return {
                    startLineNumber: e.startLineNumber + n,
                    startColumn: e.startColumn + i,
                    endLineNumber: e.endLineNumber + n,
                    endColumn: e.startLineNumber === e.endLineNumber ? e.endColumn + i : e.endColumn
                  };
                }
              }
            default:
              return e;
          }
        }
        equalsRange(e) {
          return r.equalsRange(this, e);
        }
        static equalsRange(e, t) {
          return !e && !t || !!e && !!t && e.startLineNumber === t.startLineNumber && e.startColumn === t.startColumn && e.endLineNumber === t.endLineNumber && e.endColumn === t.endColumn;
        }
        getEndPosition() {
          return r.getEndPosition(this);
        }
        static getEndPosition(e) {
          return new i.Position(e.endLineNumber, e.endColumn);
        }
        getStartPosition() {
          return r.getStartPosition(this);
        }
        static getStartPosition(e) {
          return new i.Position(e.startLineNumber, e.startColumn);
        }
        toString() {
          return "[" + this.startLineNumber + "," + this.startColumn + " -> " + this.endLineNumber + "," + this.endColumn + "]";
        }
        setEndPosition(e, t) {
          return new r(this.startLineNumber, this.startColumn, e, t);
        }
        setStartPosition(e, t) {
          return new r(e, t, this.endLineNumber, this.endColumn);
        }
        collapseToStart() {
          return r.collapseToStart(this);
        }
        static collapseToStart(e) {
          return new r(e.startLineNumber, e.startColumn, e.startLineNumber, e.startColumn);
        }
        collapseToEnd() {
          return r.collapseToEnd(this);
        }
        static collapseToEnd(e) {
          return new r(e.endLineNumber, e.endColumn, e.endLineNumber, e.endColumn);
        }
        delta(e) {
          return new r(this.startLineNumber + e, this.startColumn, this.endLineNumber + e, this.endColumn);
        }
        isSingleLine() {
          return this.startLineNumber === this.endLineNumber;
        }
        static fromPositions(e, t = e) {
          return new r(e.lineNumber, e.column, t.lineNumber, t.column);
        }
        static lift(e) {
          return e ? new r(e.startLineNumber, e.startColumn, e.endLineNumber, e.endColumn) : null;
        }
        static isIRange(e) {
          return e && "number" == typeof e.startLineNumber && "number" == typeof e.startColumn && "number" == typeof e.endLineNumber && "number" == typeof e.endColumn;
        }
        static areIntersectingOrTouching(e, t) {
          return !(e.endLineNumber < t.startLineNumber || e.endLineNumber === t.startLineNumber && e.endColumn < t.startColumn) && !(t.endLineNumber < e.startLineNumber || t.endLineNumber === e.startLineNumber && t.endColumn < e.startColumn);
        }
        static areIntersecting(e, t) {
          return !(e.endLineNumber < t.startLineNumber || e.endLineNumber === t.startLineNumber && e.endColumn <= t.startColumn) && !(t.endLineNumber < e.startLineNumber || t.endLineNumber === e.startLineNumber && t.endColumn <= e.startColumn);
        }
        static areOnlyIntersecting(e, t) {
          return !(e.endLineNumber < t.startLineNumber - 1 || e.endLineNumber === t.startLineNumber && e.endColumn < t.startColumn - 1) && !(t.endLineNumber < e.startLineNumber - 1 || t.endLineNumber === e.startLineNumber && t.endColumn < e.startColumn - 1);
        }
        static compareRangesUsingStarts(e, t) {
          if (e && t) {
            const n = 0 | e.startLineNumber,
              i = 0 | t.startLineNumber;
            if (n === i) {
              const n = 0 | e.startColumn,
                i = 0 | t.startColumn;
              if (n === i) {
                const n = 0 | e.endLineNumber,
                  i = 0 | t.endLineNumber;
                if (n === i) {
                  return (0 | e.endColumn) - (0 | t.endColumn);
                }
                return n - i;
              }
              return n - i;
            }
            return n - i;
          }
          return (e ? 1 : 0) - (t ? 1 : 0);
        }
        static compareRangesUsingEnds(e, t) {
          return e.endLineNumber === t.endLineNumber ? e.endColumn === t.endColumn ? e.startLineNumber === t.startLineNumber ? e.startColumn - t.startColumn : e.startLineNumber - t.startLineNumber : e.endColumn - t.endColumn : e.endLineNumber - t.endLineNumber;
        }
        static spansMultipleLines(e) {
          return e.endLineNumber > e.startLineNumber;
        }
        toJSON() {
          return this;
        }
      }
      t.Range = r;
    }