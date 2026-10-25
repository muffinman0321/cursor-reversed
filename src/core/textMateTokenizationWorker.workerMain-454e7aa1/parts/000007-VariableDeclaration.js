var OffsetRange = class x {
    constructor(t, n) {
      if (this.start = t, this.endExclusive = n, t > n) throw new BugIndicatingError(`Invalid range: ${this.toString()}`);
    }
    static fromTo(t, n) {
      return new x(t, n);
    }
    static addRange(t, n) {
      let i = 0;
      for (; i < n.length && n[i].endExclusive < t.start;) i++;
      let s = i;
      for (; s < n.length && n[s].start <= t.endExclusive;) s++;
      if (i === s) n.splice(i, 0, t);else {
        const r = Math.min(t.start, n[i].start),
          o = Math.max(t.endExclusive, n[s - 1].endExclusive);
        n.splice(i, s - i, new x(r, o));
      }
    }
    static tryCreate(t, n) {
      if (!(t > n)) return new x(t, n);
    }
    static ofLength(t) {
      return new x(0, t);
    }
    static ofStartAndLength(t, n) {
      return new x(t, t + n);
    }
    static emptyAt(t) {
      return new x(t, t);
    }
    get isEmpty() {
      return this.start === this.endExclusive;
    }
    delta(t) {
      return new x(this.start + t, this.endExclusive + t);
    }
    deltaStart(t) {
      return new x(this.start + t, this.endExclusive);
    }
    deltaEnd(t) {
      return new x(this.start, this.endExclusive + t);
    }
    get length() {
      return this.endExclusive - this.start;
    }
    toString() {
      return `[${this.start}, ${this.endExclusive})`;
    }
    equals(t) {
      return this.start === t.start && this.endExclusive === t.endExclusive;
    }
    containsRange(t) {
      return this.start <= t.start && t.endExclusive <= this.endExclusive;
    }
    contains(t) {
      return this.start <= t && t < this.endExclusive;
    }
    join(t) {
      return new x(Math.min(this.start, t.start), Math.max(this.endExclusive, t.endExclusive));
    }
    intersect(t) {
      const n = Math.max(this.start, t.start),
        i = Math.min(this.endExclusive, t.endExclusive);
      if (n <= i) return new x(n, i);
    }
    intersectionLength(t) {
      const n = Math.max(this.start, t.start),
        i = Math.min(this.endExclusive, t.endExclusive);
      return Math.max(0, i - n);
    }
    intersects(t) {
      const n = Math.max(this.start, t.start),
        i = Math.min(this.endExclusive, t.endExclusive);
      return n < i;
    }
    intersectsOrTouches(t) {
      const n = Math.max(this.start, t.start),
        i = Math.min(this.endExclusive, t.endExclusive);
      return n <= i;
    }
    isBefore(t) {
      return this.endExclusive <= t.start;
    }
    isAfter(t) {
      return this.start >= t.endExclusive;
    }
    slice(t) {
      return t.slice(this.start, this.endExclusive);
    }
    substring(t) {
      return t.substring(this.start, this.endExclusive);
    }
    clip(t) {
      if (this.isEmpty) throw new BugIndicatingError(`Invalid clipping range: ${this.toString()}`);
      return Math.max(this.start, Math.min(this.endExclusive - 1, t));
    }
    clipCyclic(t) {
      if (this.isEmpty) throw new BugIndicatingError(`Invalid clipping range: ${this.toString()}`);
      return t < this.start ? this.endExclusive - (this.start - t) % this.length : t >= this.endExclusive ? this.start + (t - this.start) % this.length : t;
    }
    map(t) {
      const n = [];
      for (let i = this.start; i < this.endExclusive; i++) n.push(t(i));
      return n;
    }
    forEach(t) {
      for (let n = this.start; n < this.endExclusive; n++) t(n);
    }
  },
  Position = class B {
    constructor(t, n) {
      this.lineNumber = t, this.column = n;
    }
    with(t = this.lineNumber, n = this.column) {
      return t === this.lineNumber && n === this.column ? this : new B(t, n);
    }
    delta(t = 0, n = 0) {
      return this.with(Math.max(1, this.lineNumber + t), Math.max(1, this.column + n));
    }
    equals(t) {
      return B.equals(this, t);
    }
    static equals(t, n) {
      return !t && !n ? !0 : !!t && !!n && t.lineNumber === n.lineNumber && t.column === n.column;
    }
    isBefore(t) {
      return B.isBefore(this, t);
    }
    static isBefore(t, n) {
      return t.lineNumber < n.lineNumber ? !0 : n.lineNumber < t.lineNumber ? !1 : t.column < n.column;
    }
    isBeforeOrEqual(t) {
      return B.isBeforeOrEqual(this, t);
    }
    static isBeforeOrEqual(t, n) {
      return t.lineNumber < n.lineNumber ? !0 : n.lineNumber < t.lineNumber ? !1 : t.column <= n.column;
    }
    static compare(t, n) {
      const i = t.lineNumber | 0,
        s = n.lineNumber | 0;
      if (i === s) {
        const r = t.column | 0,
          o = n.column | 0;
        return r - o;
      }
      return i - s;
    }
    clone() {
      return new B(this.lineNumber, this.column);
    }
    toString() {
      return "(" + this.lineNumber + "," + this.column + ")";
    }
    static lift(t) {
      return new B(t.lineNumber, t.column);
    }
    static isIPosition(t) {
      return t && typeof t.lineNumber == "number" && typeof t.column == "number";
    }
    toJSON() {
      return {
        lineNumber: this.lineNumber,
        column: this.column
      };
    }
  },
  Range = class k {
    constructor(t, n, i, s) {
      let r, o, a, l;
      t == null || typeof t == "number" || Number.isNaN(t) ? (r = t, o = n, a = i, l = s) : "startLineNumber" in t && "startColumn" in t ? (r = t.startLineNumber, o = t.startColumn, a = t.endLineNumber, l = t.endColumn) : (r = t.startLineNumber, o = 1, a = t.endLineNumberExclusive, l = 1), r > a || r === a && o > l ? (this.startLineNumber = a, this.startColumn = l, this.endLineNumber = r, this.endColumn = o) : (this.startLineNumber = r, this.startColumn = o, this.endLineNumber = a, this.endColumn = l);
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
      return k.isEmpty(this);
    }
    static isEmpty(t) {
      return t.startLineNumber === t.endLineNumber && t.startColumn === t.endColumn;
    }
    containsPosition(t) {
      return k.containsPosition(this, t);
    }
    static containsPosition(t, n) {
      return !(n.lineNumber < t.startLineNumber || n.lineNumber > t.endLineNumber || n.lineNumber === t.startLineNumber && n.column < t.startColumn || n.lineNumber === t.endLineNumber && n.column > t.endColumn);
    }
    static strictContainsPosition(t, n) {
      return !(n.lineNumber < t.startLineNumber || n.lineNumber > t.endLineNumber || n.lineNumber === t.startLineNumber && n.column <= t.startColumn || n.lineNumber === t.endLineNumber && n.column >= t.endColumn);
    }
    containsRange(t) {
      return k.containsRange(this, t);
    }
    static containsRange(t, n) {
      return !(n.startLineNumber < t.startLineNumber || n.endLineNumber < t.startLineNumber || n.startLineNumber > t.endLineNumber || n.endLineNumber > t.endLineNumber || n.startLineNumber === t.startLineNumber && n.startColumn < t.startColumn || n.endLineNumber === t.endLineNumber && n.endColumn > t.endColumn);
    }
    strictContainsRange(t) {
      return k.strictContainsRange(this, t);
    }
    static strictContainsRange(t, n) {
      return !(n.startLineNumber < t.startLineNumber || n.endLineNumber < t.startLineNumber || n.startLineNumber > t.endLineNumber || n.endLineNumber > t.endLineNumber || n.startLineNumber === t.startLineNumber && n.startColumn <= t.startColumn || n.endLineNumber === t.endLineNumber && n.endColumn >= t.endColumn);
    }
    plusRange(t) {
      return k.plusRange(this, t);
    }
    static getRangeAbove(t, n) {
      const i = Math.max(t.startLineNumber - n, 1),
        s = t.startLineNumber;
      return new k(i, t.startColumn, s, t.startColumn);
    }
    static getRangeOnBelow(t, n, i) {
      const s = t.endLineNumber,
        r = Math.min(t.endLineNumber + n, i);
      return new k(s, t.endColumn, r, t.endColumn);
    }
    static getExtendedRange(t, n, i) {
      const s = Math.max(t.startLineNumber - n, 0),
        r = Math.min(t.endLineNumber + n, i);
      return new k(s, t.startColumn, r, t.endColumn);
    }
    static plusRange(t, n) {
      let i, s, r, o;
      return n.startLineNumber < t.startLineNumber ? (i = n.startLineNumber, s = n.startColumn) : n.startLineNumber === t.startLineNumber ? (i = n.startLineNumber, s = Math.min(n.startColumn, t.startColumn)) : (i = t.startLineNumber, s = t.startColumn), n.endLineNumber > t.endLineNumber ? (r = n.endLineNumber, o = n.endColumn) : n.endLineNumber === t.endLineNumber ? (r = n.endLineNumber, o = Math.max(n.endColumn, t.endColumn)) : (r = t.endLineNumber, o = t.endColumn), new k(i, s, r, o);
    }
    intersectRanges(t) {
      return k.intersectRanges(this, t);
    }
    static intersectRanges(t, n) {
      let i = t.startLineNumber,
        s = t.startColumn,
        r = t.endLineNumber,
        o = t.endColumn;
      const a = n.startLineNumber,
        l = n.startColumn,
        u = n.endLineNumber,
        d = n.endColumn;
      return i < a ? (i = a, s = l) : i === a && (s = Math.max(s, l)), r > u ? (r = u, o = d) : r === u && (o = Math.min(o, d)), i > r || i === r && s > o ? null : new k(i, s, r, o);
    }
    static inverseEditRange(t, n) {
      return {
        startLineNumber: t.startLineNumber,
        startColumn: t.startColumn,
        endLineNumber: t.startLineNumber + n.split(`
`).length - 1,
        endColumn: n.lastIndexOf(`
`) === -1 ? t.startColumn + n.length : n.length - n.lastIndexOf(`
`)
      };
    }
    whereIs(t) {
      return t.endLineNumber < this.startLineNumber || t.endLineNumber === this.startLineNumber && t.endColumn <= this.startColumn ? "before" : t.startLineNumber > this.endLineNumber || t.startLineNumber === this.endLineNumber && t.startColumn >= this.endColumn ? "after" : "overlapping";
    }
    static rangeAfterEdit(t, n) {
      const i = k.lift(t).whereIs(n.range);
      switch (i) {
        case "overlapping":
          throw new Error("Range is overlapping. The range after edit is ambiguous.");
        case "after":
          return t;
        case "before":
          {
            const s = n.text.split(`
`).length - 1 - (n.range.endLineNumber - n.range.startLineNumber);
            if (n.range.endLineNumber < t.startLineNumber) return {
              startLineNumber: t.startLineNumber + s,
              startColumn: t.startColumn,
              endLineNumber: t.endLineNumber + s,
              endColumn: t.endColumn
            };
            {
              const r = n.text.lastIndexOf(`
`) === -1 ? n.text.length : n.text.length - n.text.lastIndexOf(`
`) - 1,
                o = n.range.startLineNumber === n.range.endLineNumber ? n.range.endColumn - n.range.startColumn : n.range.endColumn - 1,
                a = r - o;
              return {
                startLineNumber: t.startLineNumber + s,
                startColumn: t.startColumn + a,
                endLineNumber: t.endLineNumber + s,
                endColumn: t.startLineNumber === t.endLineNumber ? t.endColumn + a : t.endColumn
              };
            }
          }
        default:
          {
            const s = i;
            return t;
          }
      }
    }
    equalsRange(t) {
      return k.equalsRange(this, t);
    }
    static equalsRange(t, n) {
      return !t && !n ? !0 : !!t && !!n && t.startLineNumber === n.startLineNumber && t.startColumn === n.startColumn && t.endLineNumber === n.endLineNumber && t.endColumn === n.endColumn;
    }
    getEndPosition() {
      return k.getEndPosition(this);
    }
    static getEndPosition(t) {
      return new Position(t.endLineNumber, t.endColumn);
    }
    getStartPosition() {
      return k.getStartPosition(this);
    }
    static getStartPosition(t) {
      return new Position(t.startLineNumber, t.startColumn);
    }
    toString() {
      return "[" + this.startLineNumber + "," + this.startColumn + " -> " + this.endLineNumber + "," + this.endColumn + "]";
    }
    setEndPosition(t, n) {
      return new k(this.startLineNumber, this.startColumn, t, n);
    }
    setStartPosition(t, n) {
      return new k(t, n, this.endLineNumber, this.endColumn);
    }
    collapseToStart() {
      return k.collapseToStart(this);
    }
    static collapseToStart(t) {
      return new k(t.startLineNumber, t.startColumn, t.startLineNumber, t.startColumn);
    }
    collapseToEnd() {
      return k.collapseToEnd(this);
    }
    static collapseToEnd(t) {
      return new k(t.endLineNumber, t.endColumn, t.endLineNumber, t.endColumn);
    }
    delta(t) {
      return new k(this.startLineNumber + t, this.startColumn, this.endLineNumber + t, this.endColumn);
    }
    isSingleLine() {
      return this.startLineNumber === this.endLineNumber;
    }
    static fromPositions(t, n = t) {
      return new k(t.lineNumber, t.column, n.lineNumber, n.column);
    }
    static lift(t) {
      return t ? new k(t.startLineNumber, t.startColumn, t.endLineNumber, t.endColumn) : null;
    }
    static isIRange(t) {
      return t && typeof t.startLineNumber == "number" && typeof t.startColumn == "number" && typeof t.endLineNumber == "number" && typeof t.endColumn == "number";
    }
    static areIntersectingOrTouching(t, n) {
      return !(t.endLineNumber < n.startLineNumber || t.endLineNumber === n.startLineNumber && t.endColumn < n.startColumn || n.endLineNumber < t.startLineNumber || n.endLineNumber === t.startLineNumber && n.endColumn < t.startColumn);
    }
    static areIntersecting(t, n) {
      return !(t.endLineNumber < n.startLineNumber || t.endLineNumber === n.startLineNumber && t.endColumn <= n.startColumn || n.endLineNumber < t.startLineNumber || n.endLineNumber === t.startLineNumber && n.endColumn <= t.startColumn);
    }
    static areOnlyIntersecting(t, n) {
      return !(t.endLineNumber < n.startLineNumber - 1 || t.endLineNumber === n.startLineNumber && t.endColumn < n.startColumn - 1 || n.endLineNumber < t.startLineNumber - 1 || n.endLineNumber === t.startLineNumber && n.endColumn < t.startColumn - 1);
    }
    static compareRangesUsingStarts(t, n) {
      if (t && n) {
        const r = t.startLineNumber | 0,
          o = n.startLineNumber | 0;
        if (r === o) {
          const a = t.startColumn | 0,
            l = n.startColumn | 0;
          if (a === l) {
            const u = t.endLineNumber | 0,
              d = n.endLineNumber | 0;
            if (u === d) {
              const c = t.endColumn | 0,
                g = n.endColumn | 0;
              return c - g;
            }
            return u - d;
          }
          return a - l;
        }
        return r - o;
      }
      return (t ? 1 : 0) - (n ? 1 : 0);
    }
    static compareRangesUsingEnds(t, n) {
      return t.endLineNumber === n.endLineNumber ? t.endColumn === n.endColumn ? t.startLineNumber === n.startLineNumber ? t.startColumn - n.startColumn : t.startLineNumber - n.startLineNumber : t.endColumn - n.endColumn : t.endLineNumber - n.endLineNumber;
    }
    static spansMultipleLines(t) {
      return t.endLineNumber > t.startLineNumber;
    }
    toJSON() {
      return this;
    }
  },
  LineRange = class I {
    static fromRange(t) {
      return new I(t.startLineNumber, t.endLineNumber);
    }
    static fromRangeInclusive(t) {
      return new I(t.startLineNumber, t.endLineNumber + 1);
    }
    static subtract(t, n) {
      return n ? t.startLineNumber < n.startLineNumber && n.endLineNumberExclusive < t.endLineNumberExclusive ? [new I(t.startLineNumber, n.startLineNumber), new I(n.endLineNumberExclusive, t.endLineNumberExclusive)] : n.startLineNumber <= t.startLineNumber && t.endLineNumberExclusive <= n.endLineNumberExclusive ? [] : n.endLineNumberExclusive < t.endLineNumberExclusive ? [new I(Math.max(n.endLineNumberExclusive, t.startLineNumber), t.endLineNumberExclusive)] : [new I(t.startLineNumber, Math.min(n.startLineNumber, t.endLineNumberExclusive))] : [t];
    }
    static joinMany(t) {
      if (t.length === 0) return [];
      let n = new LineRangeSet(t[0].slice());
      for (let i = 1; i < t.length; i++) n = n.getUnion(new LineRangeSet(t[i].slice()));
      return n.ranges;
    }
    static join(t) {
      if (t.length === 0) throw new BugIndicatingError("lineRanges cannot be empty");
      let n = t[0].startLineNumber,
        i = t[0].endLineNumberExclusive;
      for (let s = 1; s < t.length; s++) n = Math.min(n, t[s].startLineNumber), i = Math.max(i, t[s].endLineNumberExclusive);
      return new I(n, i);
    }
    static ofLength(t, n) {
      return new I(t, t + n);
    }
    static deserialize(t) {
      return new I(t[0], t[1]);
    }
    constructor(t, n) {
      if (t > n) throw new BugIndicatingError(`startLineNumber ${t} cannot be after endLineNumberExclusive ${n}`);
      this.startLineNumber = t, this.endLineNumberExclusive = n;
    }
    contains(t) {
      return this.startLineNumber <= t && t < this.endLineNumberExclusive;
    }
    get isEmpty() {
      return this.startLineNumber === this.endLineNumberExclusive;
    }
    delta(t) {
      return new I(this.startLineNumber + t, this.endLineNumberExclusive + t);
    }
    deltaLength(t) {
      return new I(this.startLineNumber, this.endLineNumberExclusive + t);
    }
    get length() {
      return this.endLineNumberExclusive - this.startLineNumber;
    }
    join(t) {
      return new I(Math.min(this.startLineNumber, t.startLineNumber), Math.max(this.endLineNumberExclusive, t.endLineNumberExclusive));
    }
    toString() {
      return `[${this.startLineNumber},${this.endLineNumberExclusive})`;
    }
    intersect(t) {
      const n = Math.max(this.startLineNumber, t.startLineNumber),
        i = Math.min(this.endLineNumberExclusive, t.endLineNumberExclusive);
      if (n <= i) return new I(n, i);
    }
    intersectsStrict(t) {
      return this.startLineNumber < t.endLineNumberExclusive && t.startLineNumber < this.endLineNumberExclusive;
    }
    overlapOrTouch(t) {
      return this.startLineNumber <= t.endLineNumberExclusive && t.startLineNumber <= this.endLineNumberExclusive;
    }
    equals(t) {
      return this.startLineNumber === t.startLineNumber && this.endLineNumberExclusive === t.endLineNumberExclusive;
    }
    toInclusiveRange() {
      return this.isEmpty ? null : new Range(this.startLineNumber, 1, this.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER);
    }
    toExclusiveRange() {
      return new Range(this.startLineNumber, 1, this.endLineNumberExclusive, 1);
    }
    mapToLineArray(t) {
      const n = [];
      for (let i = this.startLineNumber; i < this.endLineNumberExclusive; i++) n.push(t(i));
      return n;
    }
    forEach(t) {
      for (let n = this.startLineNumber; n < this.endLineNumberExclusive; n++) t(n);
    }
    serialize() {
      return [this.startLineNumber, this.endLineNumberExclusive];
    }
    includes(t) {
      return this.startLineNumber <= t && t < this.endLineNumberExclusive;
    }
    toOffsetRange() {
      return new OffsetRange(this.startLineNumber - 1, this.endLineNumberExclusive - 1);
    }
    distanceToRange(t) {
      return this.endLineNumberExclusive <= t.startLineNumber ? t.startLineNumber - this.endLineNumberExclusive : t.endLineNumberExclusive <= this.startLineNumber ? this.startLineNumber - t.endLineNumberExclusive : 0;
    }
    distanceToLine(t) {
      return this.contains(t) ? 0 : t < this.startLineNumber ? this.startLineNumber - t : t - this.endLineNumberExclusive;
    }
    addMargin(t, n) {
      return new I(this.startLineNumber - t, this.endLineNumberExclusive + n);
    }
  },
  LineRangeSet = class $ {
    constructor(t = []) {
      this._normalizedRanges = t;
    }
    get ranges() {
      return this._normalizedRanges;
    }
    addRange(t) {
      if (t.length === 0) return;
      const n = findFirstIdxMonotonousOrArrLen(this._normalizedRanges, s => s.endLineNumberExclusive >= t.startLineNumber),
        i = findLastIdxMonotonous(this._normalizedRanges, s => s.startLineNumber <= t.endLineNumberExclusive) + 1;
      if (n === i) this._normalizedRanges.splice(n, 0, t);else if (n === i - 1) {
        const s = this._normalizedRanges[n];
        this._normalizedRanges[n] = s.join(t);
      } else {
        const s = this._normalizedRanges[n].join(this._normalizedRanges[i - 1]).join(t);
        this._normalizedRanges.splice(n, i - n, s);
      }
    }
    contains(t) {
      const n = findLastMonotonous(this._normalizedRanges, i => i.startLineNumber <= t);
      return !!n && n.endLineNumberExclusive > t;
    }
    intersects(t) {
      const n = findLastMonotonous(this._normalizedRanges, i => i.startLineNumber < t.endLineNumberExclusive);
      return !!n && n.endLineNumberExclusive > t.startLineNumber;
    }
    getUnion(t) {
      if (this._normalizedRanges.length === 0) return t;
      if (t._normalizedRanges.length === 0) return this;
      const n = [];
      let i = 0,
        s = 0,
        r = null;
      for (; i < this._normalizedRanges.length || s < t._normalizedRanges.length;) {
        let o = null;
        if (i < this._normalizedRanges.length && s < t._normalizedRanges.length) {
          const a = this._normalizedRanges[i],
            l = t._normalizedRanges[s];
          a.startLineNumber < l.startLineNumber ? (o = a, i++) : (o = l, s++);
        } else i < this._normalizedRanges.length ? (o = this._normalizedRanges[i], i++) : (o = t._normalizedRanges[s], s++);
        r === null ? r = o : r.endLineNumberExclusive >= o.startLineNumber ? r = new LineRange(r.startLineNumber, Math.max(r.endLineNumberExclusive, o.endLineNumberExclusive)) : (n.push(r), r = o);
      }
      return r !== null && n.push(r), new $(n);
    }
    subtractFrom(t) {
      const n = findFirstIdxMonotonousOrArrLen(this._normalizedRanges, o => o.endLineNumberExclusive >= t.startLineNumber),
        i = findLastIdxMonotonous(this._normalizedRanges, o => o.startLineNumber <= t.endLineNumberExclusive) + 1;
      if (n === i) return new $([t]);
      const s = [];
      let r = t.startLineNumber;
      for (let o = n; o < i; o++) {
        const a = this._normalizedRanges[o];
        a.startLineNumber > r && s.push(new LineRange(r, a.startLineNumber)), r = a.endLineNumberExclusive;
      }
      return r < t.endLineNumberExclusive && s.push(new LineRange(r, t.endLineNumberExclusive)), new $(s);
    }
    toString() {
      return this._normalizedRanges.map(t => t.toString()).join(", ");
    }
    getIntersection(t) {
      const n = [];
      let i = 0,
        s = 0;
      for (; i < this._normalizedRanges.length && s < t._normalizedRanges.length;) {
        const r = this._normalizedRanges[i],
          o = t._normalizedRanges[s],
          a = r.intersect(o);
        a && !a.isEmpty && n.push(a), r.endLineNumberExclusive < o.endLineNumberExclusive ? i++ : s++;
      }
      return new $(n);
    }
    getWithDelta(t) {
      return new $(this._normalizedRanges.map(n => n.delta(t)));
    }
  };
function toUint32(e) {
  return e < 0 ? 0 : e > 4294967295 ? 4294967295 : e | 0;
}