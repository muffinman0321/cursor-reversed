var TextLength = _TextLength,
  PositionOffsetTransformer = class {
    constructor(t) {
      this.text = t, this.lineStartOffsetByLineIdx = [], this.lineEndOffsetByLineIdx = [], this.lineStartOffsetByLineIdx.push(0);
      for (let e = 0; e < t.length; e++) t.charAt(e) === `
` && (this.lineStartOffsetByLineIdx.push(e + 1), e > 0 && t.charAt(e - 1) === "\r" ? this.lineEndOffsetByLineIdx.push(e - 1) : this.lineEndOffsetByLineIdx.push(e));
      this.lineEndOffsetByLineIdx.push(t.length);
    }
    getOffset(t) {
      const e = this._validatePosition(t);
      return this.lineStartOffsetByLineIdx[e.lineNumber - 1] + e.column - 1;
    }
    _validatePosition(t) {
      if (t.lineNumber < 1) return new Position(1, 1);
      const e = this.textLength.lineCount + 1;
      if (t.lineNumber > e) {
        const r = this.getLineLength(e);
        return new Position(e, r + 1);
      }
      if (t.column < 1) return new Position(t.lineNumber, 1);
      const n = this.getLineLength(t.lineNumber);
      return t.column - 1 > n ? new Position(t.lineNumber, n + 1) : t;
    }
    getOffsetRange(t) {
      return new OffsetRange(this.getOffset(t.getStartPosition()), this.getOffset(t.getEndPosition()));
    }
    getPosition(t) {
      const e = findLastIdxMonotonous(this.lineStartOffsetByLineIdx, i => i <= t),
        n = e + 1,
        r = t - this.lineStartOffsetByLineIdx[e] + 1;
      return new Position(n, r);
    }
    getRange(t) {
      return Range.fromPositions(this.getPosition(t.start), this.getPosition(t.endExclusive));
    }
    getTextLength(t) {
      return TextLength.ofRange(this.getRange(t));
    }
    get textLength() {
      const t = this.lineStartOffsetByLineIdx.length - 1;
      return new TextLength(t, this.text.length - this.lineStartOffsetByLineIdx[t]);
    }
    getLineLength(t) {
      return this.lineEndOffsetByLineIdx[t - 1] - this.lineStartOffsetByLineIdx[t - 1];
    }
  },
  TextEdit = class X {
    constructor(e) {
      this.edits = e, assertFn(() => checkAdjacentItems(e, (n, r) => n.range.getEndPosition().isBeforeOrEqual(r.range.getStartPosition())));
    }
    static fromOffsetEdit(e, n) {
      const r = e.edits.map(i => new SingleTextEdit(n.getTransformer().getRange(i.replaceRange), i.newText));
      return new X(r);
    }
    static single(e, n) {
      return new X([new SingleTextEdit(e, n)]);
    }
    static insert(e, n) {
      return new X([new SingleTextEdit(Range.fromPositions(e, e), n)]);
    }
    normalize() {
      const e = [];
      for (const n of this.edits) if (e.length > 0 && e[e.length - 1].range.getEndPosition().equals(n.range.getStartPosition())) {
        const r = e[e.length - 1];
        e[e.length - 1] = new SingleTextEdit(r.range.plusRange(n.range), r.text + n.text);
      } else n.isEmpty || e.push(n);
      return new X(e);
    }
    mapPosition(e) {
      let n = 0,
        r = 0,
        i = 0;
      for (const s of this.edits) {
        const o = s.range.getStartPosition();
        if (e.isBeforeOrEqual(o)) break;
        const a = s.range.getEndPosition(),
          u = TextLength.ofText(s.text);
        if (e.isBefore(a)) {
          const l = new Position(o.lineNumber + n, o.column + (o.lineNumber + n === r ? i : 0)),
            f = u.addToPosition(l);
          return rangeFromPositions(l, f);
        }
        o.lineNumber + n !== r && (i = 0), n += u.lineCount - (s.range.endLineNumber - s.range.startLineNumber), u.lineCount === 0 ? a.lineNumber !== o.lineNumber ? i += u.columnCount - (a.column - 1) : i += u.columnCount - (a.column - o.column) : i = u.columnCount, r = a.lineNumber + n;
      }
      return new Position(e.lineNumber + n, e.column + (e.lineNumber + n === r ? i : 0));
    }
    mapRange(e) {
      function n(o) {
        return o instanceof Position ? o : o.getStartPosition();
      }
      function r(o) {
        return o instanceof Position ? o : o.getEndPosition();
      }
      const i = n(this.mapPosition(e.getStartPosition())),
        s = r(this.mapPosition(e.getEndPosition()));
      return rangeFromPositions(i, s);
    }
    inverseMapPosition(e, n) {
      return this.inverse(n).mapPosition(e);
    }
    inverseMapRange(e, n) {
      return this.inverse(n).mapRange(e);
    }
    apply(e) {
      let n = "",
        r = new Position(1, 1);
      for (const s of this.edits) {
        const o = s.range,
          a = o.getStartPosition(),
          u = o.getEndPosition(),
          l = rangeFromPositions(r, a);
        l.isEmpty() || (n += e.getValueOfRange(l)), n += s.text, r = u;
      }
      const i = rangeFromPositions(r, e.endPositionExclusive);
      return i.isEmpty() || (n += e.getValueOfRange(i)), n;
    }
    applyToString(e) {
      const n = new StringText(e);
      return this.apply(n);
    }
    inverse(e) {
      const n = this.getNewRanges();
      return new X(this.edits.map((r, i) => new SingleTextEdit(n[i], e.getValueOfRange(r.range))));
    }
    getNewRanges() {
      const e = [];
      let n = 0,
        r = 0,
        i = 0;
      for (const s of this.edits) {
        const o = TextLength.ofText(s.text),
          a = Position.lift({
            lineNumber: s.range.startLineNumber + r,
            column: s.range.startColumn + (s.range.startLineNumber === n ? i : 0)
          }),
          u = o.createRange(a);
        e.push(u), r = u.endLineNumber - s.range.endLineNumber, i = u.endColumn - s.range.endColumn, n = s.range.endLineNumber;
      }
      return e;
    }
    toSingle(e) {
      if (this.edits.length === 0) throw new BugIndicatingError();
      if (this.edits.length === 1) return this.edits[0];
      const n = this.edits[0].range.getStartPosition(),
        r = this.edits[this.edits.length - 1].range.getEndPosition();
      let i = "";
      for (let s = 0; s < this.edits.length; s++) {
        const o = this.edits[s];
        if (i += o.text, s < this.edits.length - 1) {
          const a = this.edits[s + 1],
            u = Range.fromPositions(o.range.getEndPosition(), a.range.getStartPosition()),
            l = e.getValueOfRange(u);
          i += l;
        }
      }
      return new SingleTextEdit(Range.fromPositions(n, r), i);
    }
    equals(e) {
      return equals(this.edits, e.edits, (n, r) => n.equals(r));
    }
  },
  SingleTextEdit = class se {
    constructor(e, n) {
      this.range = e, this.text = n;
    }
    static joinEdits(e, n) {
      if (e.length === 0) throw new BugIndicatingError();
      if (e.length === 1) return e[0];
      const r = e[0].range.getStartPosition(),
        i = e[e.length - 1].range.getEndPosition();
      let s = "";
      for (let o = 0; o < e.length; o++) {
        const a = e[o];
        if (s += a.text, o < e.length - 1) {
          const u = e[o + 1],
            l = Range.fromPositions(a.range.getEndPosition(), u.range.getStartPosition()),
            f = n.getValueOfRange(l);
          s += f;
        }
      }
      return new se(Range.fromPositions(r, i), s);
    }
    get isEmpty() {
      return this.range.isEmpty() && this.text.length === 0;
    }
    static equals(e, n) {
      return e.range.equalsRange(n.range) && e.text === n.text;
    }
    toSingleEditOperation() {
      return {
        range: this.range,
        text: this.text
      };
    }
    toEdit() {
      return new TextEdit([this]);
    }
    equals(e) {
      return se.equals(this, e);
    }
    extendToCoverRange(e, n) {
      if (this.range.containsRange(e)) return this;
      const r = this.range.plusRange(e),
        i = n.getValueOfRange(Range.fromPositions(r.getStartPosition(), this.range.getStartPosition())),
        s = n.getValueOfRange(Range.fromPositions(this.range.getEndPosition(), r.getEndPosition())),
        o = i + this.text + s;
      return new se(r, o);
    }
    extendToFullLine(e) {
      const n = new Range(this.range.startLineNumber, 1, this.range.endLineNumber, e.getTransformer().getLineLength(this.range.endLineNumber) + 1);
      return this.extendToCoverRange(n, e);
    }
    removeCommonPrefix(e) {
      const n = e.getValueOfRange(this.range).replaceAll(`\r
`, `
`),
        r = this.text.replaceAll(`\r
`, `
`),
        i = commonPrefixLength(n, r),
        s = TextLength.ofText(n.substring(0, i)).addToPosition(this.range.getStartPosition()),
        o = r.substring(i),
        a = Range.fromPositions(s, this.range.getEndPosition());
      return new se(a, o);
    }
    isEffectiveDeletion(e) {
      let n = this.text.replaceAll(`\r
`, `
`),
        r = e.getValueOfRange(this.range).replaceAll(`\r
`, `
`);
      const i = commonPrefixLength(n, r);
      n = n.substring(i), r = r.substring(i);
      const s = commonSuffixLength(n, r);
      return n = n.substring(0, n.length - s), r = r.substring(0, r.length - s), n === "";
    }
  };
function rangeFromPositions(t, e) {
  if (t.lineNumber === e.lineNumber && t.column === Number.MAX_SAFE_INTEGER) return Range.fromPositions(e, e);
  if (!t.isBeforeOrEqual(e)) throw new BugIndicatingError("start must be before end");
  return new Range(t.lineNumber, t.column, e.lineNumber, e.column);
}
var AbstractText = class {
    constructor() {
      this._transformer = void 0;
    }
    get endPositionExclusive() {
      return this.length.addToPosition(new Position(1, 1));
    }
    get lineRange() {
      return this.length.toLineRange();
    }
    getValue() {
      return this.getValueOfRange(this.length.toRange());
    }
    getLineLength(t) {
      return this.getValueOfRange(new Range(t, 1, t, Number.MAX_SAFE_INTEGER)).length;
    }
    getTransformer() {
      return this._transformer || (this._transformer = new PositionOffsetTransformer(this.getValue())), this._transformer;
    }
    getLineAt(t) {
      return this.getValueOfRange(new Range(t, 1, t, Number.MAX_SAFE_INTEGER));
    }
    getLines() {
      const t = this.getValue();
      return splitLines(t);
    }
  },
  LineBasedText = class extends AbstractText {
    constructor(t, e) {
      assert(e >= 1), super(), this._getLineContent = t, this._lineCount = e;
    }
    getValueOfRange(t) {
      if (t.startLineNumber === t.endLineNumber) return this._getLineContent(t.startLineNumber).substring(t.startColumn - 1, t.endColumn - 1);
      let e = this._getLineContent(t.startLineNumber).substring(t.startColumn - 1);
      for (let n = t.startLineNumber + 1; n < t.endLineNumber; n++) e += `
` + this._getLineContent(n);
      return e += `
` + this._getLineContent(t.endLineNumber).substring(0, t.endColumn - 1), e;
    }
    getLineLength(t) {
      return this._getLineContent(t).length;
    }
    get length() {
      const t = this._getLineContent(this._lineCount);
      return new TextLength(this._lineCount - 1, t.length);
    }
  },
  ArrayText = class extends LineBasedText {
    constructor(t) {
      super(e => t[e - 1], t.length);
    }
  },
  StringText = class extends AbstractText {
    constructor(t) {
      super(), this.value = t, this._t = new PositionOffsetTransformer(this.value);
    }
    getValueOfRange(t) {
      return this._t.getOffsetRange(t).substring(this.value);
    }
    get length() {
      return this._t.textLength;
    }
  },
  LineRangeMapping = class Q {
    static inverse(e, n, r) {
      const i = [];
      let s = 1,
        o = 1;
      for (const u of e) {
        const l = new Q(new LineRange(s, u.original.startLineNumber), new LineRange(o, u.modified.startLineNumber));
        l.modified.isEmpty || i.push(l), s = u.original.endLineNumberExclusive, o = u.modified.endLineNumberExclusive;
      }
      const a = new Q(new LineRange(s, n + 1), new LineRange(o, r + 1));
      return a.modified.isEmpty || i.push(a), i;
    }
    static clip(e, n, r) {
      const i = [];
      for (const s of e) {
        const o = s.original.intersect(n),
          a = s.modified.intersect(r);
        o && !o.isEmpty && a && !a.isEmpty && i.push(new Q(o, a));
      }
      return i;
    }
    constructor(e, n) {
      this.original = e, this.modified = n;
    }
    toString() {
      return `{${this.original.toString()}->${this.modified.toString()}}`;
    }
    flip() {
      return new Q(this.modified, this.original);
    }
    join(e) {
      return new Q(this.original.join(e.original), this.modified.join(e.modified));
    }
    get changedLineCount() {
      return Math.max(this.original.length, this.modified.length);
    }
    toRangeMapping() {
      const e = this.original.toInclusiveRange(),
        n = this.modified.toInclusiveRange();
      if (e && n) return new RangeMapping(e, n);
      if (this.original.startLineNumber === 1 || this.modified.startLineNumber === 1) {
        if (!(this.modified.startLineNumber === 1 && this.original.startLineNumber === 1)) throw new BugIndicatingError("not a valid diff");
        return new RangeMapping(new Range(this.original.startLineNumber, 1, this.original.endLineNumberExclusive, 1), new Range(this.modified.startLineNumber, 1, this.modified.endLineNumberExclusive, 1));
      } else return new RangeMapping(new Range(this.original.startLineNumber - 1, Number.MAX_SAFE_INTEGER, this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), new Range(this.modified.startLineNumber - 1, Number.MAX_SAFE_INTEGER, this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER));
    }
    toRangeMapping2(e, n) {
      if (isValidLineNumber(this.original.endLineNumberExclusive, e) && isValidLineNumber(this.modified.endLineNumberExclusive, n)) return new RangeMapping(new Range(this.original.startLineNumber, 1, this.original.endLineNumberExclusive, 1), new Range(this.modified.startLineNumber, 1, this.modified.endLineNumberExclusive, 1));
      if (!this.original.isEmpty && !this.modified.isEmpty) return new RangeMapping(Range.fromPositions(new Position(this.original.startLineNumber, 1), normalizePosition(new Position(this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), e)), Range.fromPositions(new Position(this.modified.startLineNumber, 1), normalizePosition(new Position(this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), n)));
      if (this.original.startLineNumber > 1 && this.modified.startLineNumber > 1) return new RangeMapping(Range.fromPositions(normalizePosition(new Position(this.original.startLineNumber - 1, Number.MAX_SAFE_INTEGER), e), normalizePosition(new Position(this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), e)), Range.fromPositions(normalizePosition(new Position(this.modified.startLineNumber - 1, Number.MAX_SAFE_INTEGER), n), normalizePosition(new Position(this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), n)));
      throw new BugIndicatingError();
    }
  };
function normalizePosition(t, e) {
  if (t.lineNumber < 1) return new Position(1, 1);
  if (t.lineNumber > e.length) return new Position(e.length, e[e.length - 1].length + 1);
  const n = e[t.lineNumber - 1];
  return t.column > n.length + 1 ? new Position(t.lineNumber, n.length + 1) : t;
}
function isValidLineNumber(t, e) {
  return t >= 1 && t <= e.length;
}
var DetailedLineRangeMapping = class pt extends LineRangeMapping {
    static fromRangeMappings(e) {
      const n = LineRange.join(e.map(i => LineRange.fromRangeInclusive(i.originalRange))),
        r = LineRange.join(e.map(i => LineRange.fromRangeInclusive(i.modifiedRange)));
      return new pt(n, r, e);
    }
    constructor(e, n, r) {
      super(e, n), this.innerChanges = r;
    }
    flip() {
      return new pt(this.modified, this.original, this.innerChanges?.map(e => e.flip()));
    }
    withInnerChangesFromLineRanges() {
      return new pt(this.original, this.modified, [this.toRangeMapping()]);
    }
  },
  RangeMapping = class Z {
    static fromEdit(e) {
      const n = e.getNewRanges();
      return e.edits.map((i, s) => new Z(i.range, n[s]));
    }
    static fromEditJoin(e) {
      const n = e.getNewRanges(),
        r = e.edits.map((i, s) => new Z(i.range, n[s]));
      return Z.join(r);
    }
    static join(e) {
      if (e.length === 0) throw new BugIndicatingError("Cannot join an empty list of range mappings");
      let n = e[0];
      for (let r = 1; r < e.length; r++) n = n.join(e[r]);
      return n;
    }
    static assertSorted(e) {
      for (let n = 1; n < e.length; n++) {
        const r = e[n - 1],
          i = e[n];
        if (!(r.originalRange.getEndPosition().isBeforeOrEqual(i.originalRange.getStartPosition()) && r.modifiedRange.getEndPosition().isBeforeOrEqual(i.modifiedRange.getStartPosition()))) throw new BugIndicatingError("Range mappings must be sorted");
      }
    }
    constructor(e, n) {
      this.originalRange = e, this.modifiedRange = n;
    }
    toString() {
      return `{${this.originalRange.toString()}->${this.modifiedRange.toString()}}`;
    }
    flip() {
      return new Z(this.modifiedRange, this.originalRange);
    }
    toTextEdit(e) {
      const n = e.getValueOfRange(this.modifiedRange);
      return new SingleTextEdit(this.originalRange, n);
    }
    join(e) {
      return new Z(this.originalRange.plusRange(e.originalRange), this.modifiedRange.plusRange(e.modifiedRange));
    }
  };
function lineRangeMappingFromRangeMappings(t, e, n, r = !1) {
  const i = [];
  for (const s of groupAdjacentBy(t.map(o => getLineRangeMapping(o, e, n)), (o, a) => o.original.overlapOrTouch(a.original) || o.modified.overlapOrTouch(a.modified))) {
    const o = s[0],
      a = s[s.length - 1];
    i.push(new DetailedLineRangeMapping(o.original.join(a.original), o.modified.join(a.modified), s.map(u => u.innerChanges[0])));
  }
  return assertFn(() => !r && i.length > 0 && (i[0].modified.startLineNumber !== i[0].original.startLineNumber || n.length.lineCount - i[i.length - 1].modified.endLineNumberExclusive !== e.length.lineCount - i[i.length - 1].original.endLineNumberExclusive) ? !1 : checkAdjacentItems(i, (s, o) => o.original.startLineNumber - s.original.endLineNumberExclusive === o.modified.startLineNumber - s.modified.endLineNumberExclusive && s.original.endLineNumberExclusive < o.original.startLineNumber && s.modified.endLineNumberExclusive < o.modified.startLineNumber)), i;
}
function getLineRangeMapping(t, e, n) {
  let r = 0,
    i = 0;
  t.modifiedRange.endColumn === 1 && t.originalRange.endColumn === 1 && t.originalRange.startLineNumber + r <= t.originalRange.endLineNumber && t.modifiedRange.startLineNumber + r <= t.modifiedRange.endLineNumber && (i = -1), t.modifiedRange.startColumn - 1 >= n.getLineLength(t.modifiedRange.startLineNumber) && t.originalRange.startColumn - 1 >= e.getLineLength(t.originalRange.startLineNumber) && t.originalRange.startLineNumber <= t.originalRange.endLineNumber + i && t.modifiedRange.startLineNumber <= t.modifiedRange.endLineNumber + i && (r = 1);
  const s = new LineRange(t.originalRange.startLineNumber + r, t.originalRange.endLineNumber + 1 + i),
    o = new LineRange(t.modifiedRange.startLineNumber + r, t.modifiedRange.endLineNumber + 1 + i);
  return new DetailedLineRangeMapping(s, o, [t]);
}
var MINIMUM_MATCHING_CHARACTER_LENGTH = 3,
  MAXIMUM_CHAR_DIFF_CHUNK_LENGTH = 1e5,
  LegacyLinesDiffComputer = class {
    computeDiff(t, e, n) {
      const i = new DiffComputer(t, e, {
          maxComputationTime: n.maxComputationTimeMs,
          shouldIgnoreTrimWhitespace: n.ignoreTrimWhitespace,
          shouldComputeCharChanges: !0,
          shouldMakePrettyDiff: !0,
          shouldPostProcessCharChanges: !0
        }).computeDiff(),
        s = [];
      let o = null;
      for (const a of i.changes) {
        let u;
        a.originalEndLineNumber === 0 ? u = new LineRange(a.originalStartLineNumber + 1, a.originalStartLineNumber + 1) : u = new LineRange(a.originalStartLineNumber, a.originalEndLineNumber + 1);
        let l;
        a.modifiedEndLineNumber === 0 ? l = new LineRange(a.modifiedStartLineNumber + 1, a.modifiedStartLineNumber + 1) : l = new LineRange(a.modifiedStartLineNumber, a.modifiedEndLineNumber + 1);
        let f = new DetailedLineRangeMapping(u, l, a.charChanges?.map(c => new RangeMapping(new Range(c.originalStartLineNumber, c.originalStartColumn, c.originalEndLineNumber, c.originalEndColumn), new Range(c.modifiedStartLineNumber, c.modifiedStartColumn, c.modifiedEndLineNumber, c.modifiedEndColumn))));
        o && (o.modified.endLineNumberExclusive === f.modified.startLineNumber || o.original.endLineNumberExclusive === f.original.startLineNumber) && (f = new DetailedLineRangeMapping(o.original.join(f.original), o.modified.join(f.modified), o.innerChanges && f.innerChanges ? o.innerChanges.concat(f.innerChanges) : void 0), s.pop()), s.push(f), o = f;
      }
      return assertFn(() => checkAdjacentItems(s, (a, u) => u.original.startLineNumber - a.original.endLineNumberExclusive === u.modified.startLineNumber - a.modified.endLineNumberExclusive && a.original.endLineNumberExclusive < u.original.startLineNumber && a.modified.endLineNumberExclusive < u.modified.startLineNumber)), new LinesDiff(s, [], i.quitEarly);
    }
  };
function computeDiff(t, e, n, r) {
  return new LcsDiff(t, e, n).ComputeDiff(r);
}
var LineSequence = class {
    constructor(t) {
      const e = [],
        n = [];
      for (let r = 0, i = t.length; r < i; r++) e[r] = getFirstNonBlankColumn(t[r], 1), n[r] = getLastNonBlankColumn(t[r], 1);
      this.lines = t, this._startColumns = e, this._endColumns = n;
    }
    getElements() {
      const t = [];
      for (let e = 0, n = this.lines.length; e < n; e++) t[e] = this.lines[e].substring(this._startColumns[e] - 1, this._endColumns[e] - 1);
      return t;
    }
    getStrictElement(t) {
      return this.lines[t];
    }
    getStartLineNumber(t) {
      return t + 1;
    }
    getEndLineNumber(t) {
      return t + 1;
    }
    getCharLength(t, e, n) {
      let r = 0;
      for (let i = e; i <= n; i++) t ? r += this._endColumns[i] - this._startColumns[i] : (r += this.lines[i].length, i < n && (r += 1));
      return r;
    }
    createCharSequence(t, e, n) {
      const r = [],
        i = [],
        s = [];
      let o = 0;
      for (let a = e; a <= n; a++) {
        const u = this.lines[a],
          l = t ? this._startColumns[a] : 1,
          f = t ? this._endColumns[a] : u.length + 1;
        for (let c = l; c < f; c++) r[o] = u.charCodeAt(c - 1), i[o] = a + 1, s[o] = c, o++;
        !t && a < n && (r[o] = CharCode.LineFeed, i[o] = a + 1, s[o] = u.length + 1, o++);
      }
      return new CharSequence(r, i, s);
    }
  },
  CharSequence = class {
    constructor(t, e, n) {
      this._charCodes = t, this._lineNumbers = e, this._columns = n;
    }
    toString() {
      return "[" + this._charCodes.map((t, e) => (t === CharCode.LineFeed ? "\\n" : String.fromCharCode(t)) + `-(${this._lineNumbers[e]},${this._columns[e]})`).join(", ") + "]";
    }
    _assertIndex(t, e) {
      if (t < 0 || t >= e.length) throw new Error("Illegal index");
    }
    getElements() {
      return this._charCodes;
    }
    getStartLineNumber(t) {
      return t > 0 && t === this._lineNumbers.length ? this.getEndLineNumber(t - 1) : (this._assertIndex(t, this._lineNumbers), this._lineNumbers[t]);
    }
    getEndLineNumber(t) {
      return t === -1 ? this.getStartLineNumber(t + 1) : (this._assertIndex(t, this._lineNumbers), this._charCodes[t] === CharCode.LineFeed ? this._lineNumbers[t] + 1 : this._lineNumbers[t]);
    }
    getStartColumn(t) {
      return t > 0 && t === this._columns.length ? this.getEndColumn(t - 1) : (this._assertIndex(t, this._columns), this._columns[t]);
    }
    getEndColumn(t) {
      return t === -1 ? this.getStartColumn(t + 1) : (this._assertIndex(t, this._columns), this._charCodes[t] === CharCode.LineFeed ? 1 : this._columns[t] + 1);
    }
  },
  CharChange = class Ft {
    constructor(e, n, r, i, s, o, a, u) {
      this.originalStartLineNumber = e, this.originalStartColumn = n, this.originalEndLineNumber = r, this.originalEndColumn = i, this.modifiedStartLineNumber = s, this.modifiedStartColumn = o, this.modifiedEndLineNumber = a, this.modifiedEndColumn = u;
    }
    static createFromDiffChange(e, n, r) {
      const i = n.getStartLineNumber(e.originalStart),
        s = n.getStartColumn(e.originalStart),
        o = n.getEndLineNumber(e.originalStart + e.originalLength - 1),
        a = n.getEndColumn(e.originalStart + e.originalLength - 1),
        u = r.getStartLineNumber(e.modifiedStart),
        l = r.getStartColumn(e.modifiedStart),
        f = r.getEndLineNumber(e.modifiedStart + e.modifiedLength - 1),
        c = r.getEndColumn(e.modifiedStart + e.modifiedLength - 1);
      return new Ft(i, s, o, a, u, l, f, c);
    }
  };
function postProcessCharChanges(t) {
  if (t.length <= 1) return t;
  const e = [t[0]];
  let n = e[0];
  for (let r = 1, i = t.length; r < i; r++) {
    const s = t[r],
      o = s.originalStart - (n.originalStart + n.originalLength),
      a = s.modifiedStart - (n.modifiedStart + n.modifiedLength);
    Math.min(o, a) < MINIMUM_MATCHING_CHARACTER_LENGTH ? (n.originalLength = s.originalStart + s.originalLength - n.originalStart, n.modifiedLength = s.modifiedStart + s.modifiedLength - n.modifiedStart) : (e.push(s), n = s);
  }
  return e;
}
var LineChange = class qt {
    constructor(e, n, r, i, s) {
      this.originalStartLineNumber = e, this.originalEndLineNumber = n, this.modifiedStartLineNumber = r, this.modifiedEndLineNumber = i, this.charChanges = s;
    }
    static createFromDiffResult(e, n, r, i, s, o, a) {
      let u, l, f, c, m;
      if (n.originalLength === 0 ? (u = r.getStartLineNumber(n.originalStart) - 1, l = 0) : (u = r.getStartLineNumber(n.originalStart), l = r.getEndLineNumber(n.originalStart + n.originalLength - 1)), n.modifiedLength === 0 ? (f = i.getStartLineNumber(n.modifiedStart) - 1, c = 0) : (f = i.getStartLineNumber(n.modifiedStart), c = i.getEndLineNumber(n.modifiedStart + n.modifiedLength - 1)), o && n.originalLength > 0 && n.originalLength < 20 && n.modifiedLength > 0 && n.modifiedLength < 20 && r.getCharLength(e, n.originalStart, n.originalStart + n.originalLength - 1) <= MAXIMUM_CHAR_DIFF_CHUNK_LENGTH && i.getCharLength(e, n.modifiedStart, n.modifiedStart + n.modifiedLength - 1) <= MAXIMUM_CHAR_DIFF_CHUNK_LENGTH && s()) {
        const h = r.createCharSequence(e, n.originalStart, n.originalStart + n.originalLength - 1),
          g = i.createCharSequence(e, n.modifiedStart, n.modifiedStart + n.modifiedLength - 1);
        if (h.getElements().length > 0 && g.getElements().length > 0) {
          let p = computeDiff(h, g, s, !0).changes;
          a && (p = postProcessCharChanges(p)), m = [];
          for (let E = 0, d = p.length; E < d; E++) m.push(CharChange.createFromDiffChange(p[E], h, g));
        }
      }
      return new qt(u, l, f, c, m);
    }
  },
  DiffComputer = class {
    constructor(t, e, n) {
      this.shouldComputeCharChanges = n.shouldComputeCharChanges, this.shouldPostProcessCharChanges = n.shouldPostProcessCharChanges, this.shouldIgnoreTrimWhitespace = n.shouldIgnoreTrimWhitespace, this.shouldMakePrettyDiff = n.shouldMakePrettyDiff, this.originalLines = t, this.modifiedLines = e, this.original = new LineSequence(t), this.modified = new LineSequence(e), this.continueLineDiff = createContinueProcessingPredicate(n.maxComputationTime), this.continueCharDiff = createContinueProcessingPredicate(n.maxComputationTime === 0 ? 0 : Math.min(n.maxComputationTime, 5e3));
    }
    computeDiff() {
      if (this.original.lines.length === 1 && this.original.lines[0].length === 0) return this.modified.lines.length === 1 && this.modified.lines[0].length === 0 ? {
        quitEarly: !1,
        changes: []
      } : {
        quitEarly: !1,
        changes: [{
          originalStartLineNumber: 1,
          originalEndLineNumber: 1,
          modifiedStartLineNumber: 1,
          modifiedEndLineNumber: this.modified.lines.length,
          charChanges: void 0
        }]
      };
      if (this.modified.lines.length === 1 && this.modified.lines[0].length === 0) return {
        quitEarly: !1,
        changes: [{
          originalStartLineNumber: 1,
          originalEndLineNumber: this.original.lines.length,
          modifiedStartLineNumber: 1,
          modifiedEndLineNumber: 1,
          charChanges: void 0
        }]
      };
      const t = computeDiff(this.original, this.modified, this.continueLineDiff, this.shouldMakePrettyDiff),
        e = t.changes,
        n = t.quitEarly;
      if (this.shouldIgnoreTrimWhitespace) {
        const o = [];
        for (let a = 0, u = e.length; a < u; a++) o.push(LineChange.createFromDiffResult(this.shouldIgnoreTrimWhitespace, e[a], this.original, this.modified, this.continueCharDiff, this.shouldComputeCharChanges, this.shouldPostProcessCharChanges));
        return {
          quitEarly: n,
          changes: o
        };
      }
      const r = [];
      let i = 0,
        s = 0;
      for (let o = -1, a = e.length; o < a; o++) {
        const u = o + 1 < a ? e[o + 1] : null,
          l = u ? u.originalStart : this.originalLines.length,
          f = u ? u.modifiedStart : this.modifiedLines.length;
        for (; i < l && s < f;) {
          const c = this.originalLines[i],
            m = this.modifiedLines[s];
          if (c !== m) {
            {
              let h = getFirstNonBlankColumn(c, 1),
                g = getFirstNonBlankColumn(m, 1);
              for (; h > 1 && g > 1;) {
                const p = c.charCodeAt(h - 2),
                  E = m.charCodeAt(g - 2);
                if (p !== E) break;
                h--, g--;
              }
              (h > 1 || g > 1) && this._pushTrimWhitespaceCharChange(r, i + 1, 1, h, s + 1, 1, g);
            }
            {
              let h = getLastNonBlankColumn(c, 1),
                g = getLastNonBlankColumn(m, 1);
              const p = c.length + 1,
                E = m.length + 1;
              for (; h < p && g < E;) {
                const d = c.charCodeAt(h - 1),
                  w = c.charCodeAt(g - 1);
                if (d !== w) break;
                h++, g++;
              }
              (h < p || g < E) && this._pushTrimWhitespaceCharChange(r, i + 1, h, p, s + 1, g, E);
            }
          }
          i++, s++;
        }
        u && (r.push(LineChange.createFromDiffResult(this.shouldIgnoreTrimWhitespace, u, this.original, this.modified, this.continueCharDiff, this.shouldComputeCharChanges, this.shouldPostProcessCharChanges)), i += u.originalLength, s += u.modifiedLength);
      }
      return {
        quitEarly: n,
        changes: r
      };
    }
    _pushTrimWhitespaceCharChange(t, e, n, r, i, s, o) {
      if (this._mergeTrimWhitespaceCharChange(t, e, n, r, i, s, o)) return;
      let a;
      this.shouldComputeCharChanges && (a = [new CharChange(e, n, e, r, i, s, i, o)]), t.push(new LineChange(e, e, i, i, a));
    }
    _mergeTrimWhitespaceCharChange(t, e, n, r, i, s, o) {
      const a = t.length;
      if (a === 0) return !1;
      const u = t[a - 1];
      return u.originalEndLineNumber === 0 || u.modifiedEndLineNumber === 0 ? !1 : u.originalEndLineNumber === e && u.modifiedEndLineNumber === i ? (this.shouldComputeCharChanges && u.charChanges && u.charChanges.push(new CharChange(e, n, e, r, i, s, i, o)), !0) : u.originalEndLineNumber + 1 === e && u.modifiedEndLineNumber + 1 === i ? (u.originalEndLineNumber = e, u.modifiedEndLineNumber = i, this.shouldComputeCharChanges && u.charChanges && u.charChanges.push(new CharChange(e, n, e, r, i, s, i, o)), !0) : !1;
    }
  };
function getFirstNonBlankColumn(t, e) {
  const n = firstNonWhitespaceIndex(t);
  return n === -1 ? e : n + 1;
}
function getLastNonBlankColumn(t, e) {
  const n = lastNonWhitespaceIndex(t);
  return n === -1 ? e : n + 2;
}
function createContinueProcessingPredicate(t) {
  if (t === 0) return () => !0;
  const e = Date.now();
  return () => Date.now() - e < t;
}
var DiffAlgorithmResult = class yt {
    constructor(e, n) {
      this.diffs = e, this.hitTimeout = n;
    }
    static trivial(e, n) {
      return new yt([new SequenceDiff(OffsetRange.ofLength(e.length), OffsetRange.ofLength(n.length))], !1);
    }
    static trivialTimedOut(e, n) {
      return new yt([new SequenceDiff(OffsetRange.ofLength(e.length), OffsetRange.ofLength(n.length))], !0);
    }
  },
  SequenceDiff = class W {
    constructor(e, n) {
      this.seq1Range = e, this.seq2Range = n;
    }
    static invert(e, n) {
      const r = [];
      return forEachAdjacent(e, (i, s) => {
        r.push(W.fromOffsetPairs(i ? i.getEndExclusives() : OffsetPair.zero, s ? s.getStarts() : new OffsetPair(n, (i ? i.seq2Range.endExclusive - i.seq1Range.endExclusive : 0) + n)));
      }), r;
    }
    static fromOffsetPairs(e, n) {
      return new W(new OffsetRange(e.offset1, n.offset1), new OffsetRange(e.offset2, n.offset2));
    }
    static assertSorted(e) {
      let n;
      for (const r of e) {
        if (n && !(n.seq1Range.endExclusive <= r.seq1Range.start && n.seq2Range.endExclusive <= r.seq2Range.start)) throw new BugIndicatingError("Sequence diffs must be sorted");
        n = r;
      }
    }
    swap() {
      return new W(this.seq2Range, this.seq1Range);
    }
    toString() {
      return `${this.seq1Range} <-> ${this.seq2Range}`;
    }
    join(e) {
      return new W(this.seq1Range.join(e.seq1Range), this.seq2Range.join(e.seq2Range));
    }
    delta(e) {
      return e === 0 ? this : new W(this.seq1Range.delta(e), this.seq2Range.delta(e));
    }
    deltaStart(e) {
      return e === 0 ? this : new W(this.seq1Range.deltaStart(e), this.seq2Range.deltaStart(e));
    }
    deltaEnd(e) {
      return e === 0 ? this : new W(this.seq1Range.deltaEnd(e), this.seq2Range.deltaEnd(e));
    }
    intersectsOrTouches(e) {
      return this.seq1Range.intersectsOrTouches(e.seq1Range) || this.seq2Range.intersectsOrTouches(e.seq2Range);
    }
    intersect(e) {
      const n = this.seq1Range.intersect(e.seq1Range),
        r = this.seq2Range.intersect(e.seq2Range);
      if (!(!n || !r)) return new W(n, r);
    }
    getStarts() {
      return new OffsetPair(this.seq1Range.start, this.seq2Range.start);
    }
    getEndExclusives() {
      return new OffsetPair(this.seq1Range.endExclusive, this.seq2Range.endExclusive);
    }
  },
  _OffsetPair = class Jt {
    constructor(e, n) {
      this.offset1 = e, this.offset2 = n;
    }
    toString() {
      return `${this.offset1} <-> ${this.offset2}`;
    }
    delta(e) {
      return e === 0 ? this : new Jt(this.offset1 + e, this.offset2 + e);
    }
    equals(e) {
      return this.offset1 === e.offset1 && this.offset2 === e.offset2;
    }
  };
_OffsetPair.zero = new _OffsetPair(0, 0), _OffsetPair.max = new _OffsetPair(Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER);
var OffsetPair = _OffsetPair,
  _InfiniteTimeout = class {
    isValid() {
      return !0;
    }
  };
_InfiniteTimeout.instance = new _InfiniteTimeout();
var InfiniteTimeout = _InfiniteTimeout,
  DateTimeout = class {
    constructor(t, e) {
      if (this.timeout = t, this.shouldGracefullyFallBackOnTimeout = e, this.startTime = Date.now(), this.numChecks = 0, this.valid = !0, t <= 0) throw new BugIndicatingError("timeout must be positive");
      this.expireTime = this.startTime + t;
    }
    isValid() {
      return this.numChecks++, this.valid === !1 || this.numChecks % 25 != 0 ? this.valid : (!(Date.now() < this.expireTime) && this.valid && (this.valid = !1), this.valid);
    }
    disable() {
      this.timeout = Number.MAX_SAFE_INTEGER, this.isValid = () => !0, this.valid = !0;
    }
  },
  Array2D = class {
    constructor(t, e) {
      this.width = t, this.height = e, this.array = [], this.array = new Array(t * e);
    }
    get(t, e) {
      return this.array[t + e * this.width];
    }
    set(t, e, n) {
      this.array[t + e * this.width] = n;
    }
  };
function isSpace(t) {
  return t === CharCode.Space || t === CharCode.Tab;
}
var _LineRangeFragment = class It {
  constructor(e, n, r) {
    this.range = e, this.lines = n, this.source = r, this.histogram = [];
    let i = 0;
    for (let s = e.startLineNumber - 1; s < e.endLineNumberExclusive - 1; s++) {
      const o = n[s];
      for (let u = 0; u < o.length; u++) {
        i++;
        const l = o[u],
          f = It.getKey(l);
        this.histogram[f] = (this.histogram[f] || 0) + 1;
      }
      i++;
      const a = It.getKey(`
`);
      this.histogram[a] = (this.histogram[a] || 0) + 1;
    }
    this.totalCount = i;
  }
  static getKey(e) {
    let n = this.chrKeys.get(e);
    return n === void 0 && (n = this.chrKeys.size, this.chrKeys.set(e, n)), n;
  }
  computeSimilarity(e) {
    let n = 0;
    const r = Math.max(this.histogram.length, e.histogram.length);
    for (let i = 0; i < r; i++) n += Math.abs((this.histogram[i] ?? 0) - (e.histogram[i] ?? 0));
    return 1 - n / (this.totalCount + e.totalCount);
  }
};
_LineRangeFragment.chrKeys = new Map();