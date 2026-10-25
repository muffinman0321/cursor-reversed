var TextChange = class V {
    constructor(t, n, i, r) {
      this.oldPosition = t, this.oldText = n, this.newPosition = i, this.newText = r;
    }
    get oldLength() {
      return this.oldText.length;
    }
    get oldEnd() {
      return this.oldPosition + this.oldText.length;
    }
    get newLength() {
      return this.newText.length;
    }
    get newEnd() {
      return this.newPosition + this.newText.length;
    }
    shift(t) {
      return new V(this.oldPosition + t, this.oldText, this.newPosition + t, this.newText);
    }
    toString() {
      return this.oldText.length === 0 ? `(insert@${this.oldPosition} "${escapeNewLine(this.newText)}")` : this.newText.length === 0 ? `(delete@${this.oldPosition} "${escapeNewLine(this.oldText)}")` : `(replace@${this.oldPosition} "${escapeNewLine(this.oldText)}" with "${escapeNewLine(this.newText)}")`;
    }
    static _writeStringSize(t) {
      return 4 + 2 * t.length;
    }
    static _writeString(t, n, i) {
      const r = n.length;
      writeUInt32BE(t, r, i), i += 4;
      for (let s = 0; s < r; s++) writeUInt16LE(t, n.charCodeAt(s), i), i += 2;
      return i;
    }
    static _readString(t, n) {
      const i = readUInt32BE(t, n);
      return n += 4, decodeUTF16LE(t, n, i);
    }
    writeSize() {
      return 8 + V._writeStringSize(this.oldText) + V._writeStringSize(this.newText);
    }
    write(t, n) {
      return writeUInt32BE(t, this.oldPosition, n), n += 4, writeUInt32BE(t, this.newPosition, n), n += 4, n = V._writeString(t, this.oldText, n), n = V._writeString(t, this.newText, n), n;
    }
    static read(t, n, i) {
      const r = readUInt32BE(t, n);
      n += 4;
      const s = readUInt32BE(t, n);
      n += 4;
      const o = V._readString(t, n);
      n += V._writeStringSize(o);
      const l = V._readString(t, n);
      return n += V._writeStringSize(l), i.push(new V(r, o, s, l)), n;
    }
  },
  PieceTreeTextBuffer = class J extends Disposable {
    constructor(t, n, i, r, s, o, l) {
      super(), this._onDidChangeContent = this._register(new Emitter()), this.onDidChangeContent = this._onDidChangeContent.event, this._BOM = n, this._mightContainNonBasicASCII = !o, this._mightContainRTL = r, this._mightContainUnusualLineTerminators = s, this._pieceTree = new PieceTreeBase(t, i, l);
    }
    equals(t) {
      return !(t instanceof J) || this._BOM !== t._BOM || this.getEOL() !== t.getEOL() ? !1 : this._pieceTree.equal(t._pieceTree);
    }
    mightContainRTL() {
      return this._mightContainRTL;
    }
    mightContainUnusualLineTerminators() {
      return this._mightContainUnusualLineTerminators;
    }
    resetMightContainUnusualLineTerminators() {
      this._mightContainUnusualLineTerminators = !1;
    }
    mightContainNonBasicASCII() {
      return this._mightContainNonBasicASCII;
    }
    getBOM() {
      return this._BOM;
    }
    getEOL() {
      return this._pieceTree.getEOL();
    }
    createSnapshot(t) {
      return this._pieceTree.createSnapshot(t ? this._BOM : "");
    }
    getOffsetAt(t, n) {
      return this._pieceTree.getOffsetAt(t, n);
    }
    getPositionAt(t) {
      return this._pieceTree.getPositionAt(t);
    }
    getRangeAt(t, n) {
      const i = t + n,
        r = this.getPositionAt(t),
        s = this.getPositionAt(i);
      return new Range(r.lineNumber, r.column, s.lineNumber, s.column);
    }
    getValueInRange(t, n = 0) {
      if (t.isEmpty()) return "";
      const i = this._getEndOfLine(n);
      return this._pieceTree.getValueInRange(t, i);
    }
    getValueLengthInRange(t, n = 0) {
      if (t.isEmpty()) return 0;
      if (t.startLineNumber === t.endLineNumber) return t.endColumn - t.startColumn;
      const i = this.getOffsetAt(t.startLineNumber, t.startColumn),
        r = this.getOffsetAt(t.endLineNumber, t.endColumn);
      let s = 0;
      const o = this._getEndOfLine(n),
        l = this.getEOL();
      if (o.length !== l.length) {
        const a = o.length - l.length,
          u = t.endLineNumber - t.startLineNumber;
        s = a * u;
      }
      return r - i + s;
    }
    getCharacterCountInRange(t, n = 0) {
      if (this._mightContainNonBasicASCII) {
        let i = 0;
        const r = t.startLineNumber,
          s = t.endLineNumber;
        for (let o = r; o <= s; o++) {
          const l = this.getLineContent(o),
            a = o === r ? t.startColumn - 1 : 0,
            u = o === s ? t.endColumn - 1 : l.length;
          for (let f = a; f < u; f++) isHighSurrogate(l.charCodeAt(f)) ? (i = i + 1, f = f + 1) : i = i + 1;
        }
        return i += this._getEndOfLine(n).length * (s - r), i;
      }
      return this.getValueLengthInRange(t, n);
    }
    getNearestChunk(t) {
      return this._pieceTree.getNearestChunk(t);
    }
    getLength() {
      return this._pieceTree.getLength();
    }
    getLineCount() {
      return this._pieceTree.getLineCount();
    }
    getLinesContent() {
      return this._pieceTree.getLinesContent();
    }
    getLineContent(t) {
      return this._pieceTree.getLineContent(t);
    }
    getLineCharCode(t, n) {
      return this._pieceTree.getLineCharCode(t, n);
    }
    getCharCode(t) {
      return this._pieceTree.getCharCode(t);
    }
    getLineLength(t) {
      return this._pieceTree.getLineLength(t);
    }
    getLineMinColumn(t) {
      return 1;
    }
    getLineMaxColumn(t) {
      return this.getLineLength(t) + 1;
    }
    getLineFirstNonWhitespaceColumn(t) {
      const n = firstNonWhitespaceIndex(this.getLineContent(t));
      return n === -1 ? 0 : n + 1;
    }
    getLineLastNonWhitespaceColumn(t) {
      const n = lastNonWhitespaceIndex(this.getLineContent(t));
      return n === -1 ? 0 : n + 2;
    }
    _getEndOfLine(t) {
      switch (t) {
        case 1:
          return `
`;
        case 2:
          return `\r
`;
        case 0:
          return this.getEOL();
        default:
          throw new Error("Unknown EOL preference");
      }
    }
    setEOL(t) {
      this._pieceTree.setEOL(t);
    }
    applyEdits(t, n, i) {
      let r = this._mightContainRTL,
        s = this._mightContainUnusualLineTerminators,
        o = this._mightContainNonBasicASCII,
        l = !0,
        a = [];
      for (let g = 0; g < t.length; g++) {
        const _ = t[g];
        l && _._isTracked && (l = !1);
        const E = _.range;
        if (_.text) {
          let x = !0;
          o || (x = !isBasicASCII(_.text), o = x), !r && x && (r = containsRTL(_.text)), !s && x && (s = containsUnusualLineTerminators(_.text));
        }
        let d = "",
          L = 0,
          O = 0,
          b = 0;
        if (_.text) {
          let x;
          [L, O, b, x] = countEOL(_.text);
          const S = this.getEOL();
          x === 0 || x === (S === `\r
` ? 2 : 1) ? d = _.text : d = _.text.replace(/\r\n|\r|\n/g, S);
        }
        a[g] = {
          sortIndex: g,
          identifier: _.identifier || null,
          range: E,
          rangeOffset: this.getOffsetAt(E.startLineNumber, E.startColumn),
          rangeLength: this.getValueLengthInRange(E),
          text: d,
          eolCount: L,
          firstLineLength: O,
          lastLineLength: b,
          forceMoveMarkers: !!_.forceMoveMarkers,
          isAutoWhitespaceEdit: _.isAutoWhitespaceEdit || !1
        };
      }
      a.sort(J._sortOpsAscending);
      let u = !1;
      for (let g = 0, _ = a.length - 1; g < _; g++) {
        const E = a[g].range.getEndPosition(),
          d = a[g + 1].range.getStartPosition();
        if (d.isBeforeOrEqual(E)) {
          if (d.isBefore(E)) throw new Error("Overlapping ranges are not allowed!");
          u = !0;
        }
      }
      l && (a = this._reduceOperations(a));
      const f = i || n ? J._getInverseEditRanges(a) : [],
        c = [];
      if (n) for (let g = 0; g < a.length; g++) {
        const _ = a[g],
          E = f[g];
        if (_.isAutoWhitespaceEdit && _.range.isEmpty()) for (let d = E.startLineNumber; d <= E.endLineNumber; d++) {
          let L = "";
          d === E.startLineNumber && (L = this.getLineContent(_.range.startLineNumber), firstNonWhitespaceIndex(L) !== -1) || c.push({
            lineNumber: d,
            oldContent: L
          });
        }
      }
      let h = null;
      if (i) {
        let g = 0;
        h = [];
        for (let _ = 0; _ < a.length; _++) {
          const E = a[_],
            d = f[_],
            L = this.getValueInRange(E.range),
            O = E.rangeOffset + g;
          g += E.text.length - L.length, h[_] = {
            sortIndex: E.sortIndex,
            identifier: E.identifier,
            range: d,
            text: L,
            textChange: new TextChange(E.rangeOffset, L, O, E.text)
          };
        }
        u || h.sort((_, E) => _.sortIndex - E.sortIndex);
      }
      this._mightContainRTL = r, this._mightContainUnusualLineTerminators = s, this._mightContainNonBasicASCII = o;
      const p = this._doApplyEdits(a);
      let m = null;
      if (n && c.length > 0) {
        c.sort((g, _) => _.lineNumber - g.lineNumber), m = [];
        for (let g = 0, _ = c.length; g < _; g++) {
          const E = c[g].lineNumber;
          if (g > 0 && c[g - 1].lineNumber === E) continue;
          const d = c[g].oldContent,
            L = this.getLineContent(E);
          L.length === 0 || L === d || firstNonWhitespaceIndex(L) !== -1 || m.push(E);
        }
      }
      return this._onDidChangeContent.fire(), new ApplyEditsResult(h, p, m);
    }
    _reduceOperations(t) {
      return t.length < 1e3 ? t : [this._toSingleEditOperation(t)];
    }
    _toSingleEditOperation(t) {
      let n = !1;
      const i = t[0].range,
        r = t[t.length - 1].range,
        s = new Range(i.startLineNumber, i.startColumn, r.endLineNumber, r.endColumn);
      let o = i.startLineNumber,
        l = i.startColumn;
      const a = [];
      for (let p = 0, m = t.length; p < m; p++) {
        const g = t[p],
          _ = g.range;
        n = n || g.forceMoveMarkers, a.push(this.getValueInRange(new Range(o, l, _.startLineNumber, _.startColumn))), g.text.length > 0 && a.push(g.text), o = _.endLineNumber, l = _.endColumn;
      }
      const u = a.join(""),
        [f, c, h] = countEOL(u);
      return {
        sortIndex: 0,
        identifier: t[0].identifier,
        range: s,
        rangeOffset: this.getOffsetAt(s.startLineNumber, s.startColumn),
        rangeLength: this.getValueLengthInRange(s, 0),
        text: u,
        eolCount: f,
        firstLineLength: c,
        lastLineLength: h,
        forceMoveMarkers: n,
        isAutoWhitespaceEdit: !1
      };
    }
    _doApplyEdits(t) {
      t.sort(J._sortOpsDescending);
      const n = [];
      for (let i = 0; i < t.length; i++) {
        const r = t[i],
          s = r.range.startLineNumber,
          o = r.range.startColumn,
          l = r.range.endLineNumber,
          a = r.range.endColumn;
        if (s === l && o === a && r.text.length === 0) continue;
        r.text ? (this._pieceTree.delete(r.rangeOffset, r.rangeLength), this._pieceTree.insert(r.rangeOffset, r.text, !0)) : this._pieceTree.delete(r.rangeOffset, r.rangeLength);
        const u = new Range(s, o, l, a);
        n.push({
          range: u,
          rangeLength: r.rangeLength,
          text: r.text,
          rangeOffset: r.rangeOffset,
          forceMoveMarkers: r.forceMoveMarkers,
          eolCount: r.eolCount,
          firstLineLength: r.firstLineLength,
          lastLineLength: r.lastLineLength
        });
      }
      return n;
    }
    findMatchesLineByLine(t, n, i, r) {
      return this._pieceTree.findMatchesLineByLine(t, n, i, r);
    }
    getPieceTree() {
      return this._pieceTree;
    }
    static _getInverseEditRange(t, n) {
      const i = t.startLineNumber,
        r = t.startColumn,
        [s, o, l] = countEOL(n);
      let a;
      if (n.length > 0) {
        const u = s + 1;
        u === 1 ? a = new Range(i, r, i, r + o) : a = new Range(i, r, i + u - 1, l + 1);
      } else a = new Range(i, r, i, r);
      return a;
    }
    static _getInverseEditRanges(t) {
      const n = [];
      let i = 0,
        r = 0,
        s = null;
      for (let o = 0, l = t.length; o < l; o++) {
        const a = t[o];
        let u, f;
        s ? s.range.endLineNumber === a.range.startLineNumber ? (u = i, f = r + (a.range.startColumn - s.range.endColumn)) : (u = i + (a.range.startLineNumber - s.range.endLineNumber), f = a.range.startColumn) : (u = a.range.startLineNumber, f = a.range.startColumn);
        let c;
        if (a.text.length > 0) {
          const h = a.eolCount + 1;
          h === 1 ? c = new Range(u, f, u, f + a.firstLineLength) : c = new Range(u, f, u + h - 1, a.lastLineLength + 1);
        } else c = new Range(u, f, u, f);
        i = c.endLineNumber, r = c.endColumn, n.push(c), s = a;
      }
      return n;
    }
    static _sortOpsAscending(t, n) {
      const i = Range.compareRangesUsingEnds(t.range, n.range);
      return i === 0 ? t.sortIndex - n.sortIndex : i;
    }
    static _sortOpsDescending(t, n) {
      const i = Range.compareRangesUsingEnds(t.range, n.range);
      return i === 0 ? n.sortIndex - t.sortIndex : -i;
    }
  },
  PieceTreeTextBufferFactory = class {
    constructor(e, t, n, i, r, s, o, l, a) {
      this._chunks = e, this._bom = t, this._cr = n, this._lf = i, this._crlf = r, this._containsRTL = s, this._containsUnusualLineTerminators = o, this._isBasicASCII = l, this._normalizeEOL = a;
    }
    _getEOL(e) {
      const t = this._cr + this._lf + this._crlf,
        n = this._cr + this._crlf;
      return t === 0 ? e === 1 ? `
` : `\r
` : n > t / 2 ? `\r
` : `
`;
    }
    create(e) {
      const t = this._getEOL(e),
        n = this._chunks;
      if (this._normalizeEOL && (t === `\r
` && (this._cr > 0 || this._lf > 0) || t === `
` && (this._cr > 0 || this._crlf > 0))) for (let r = 0, s = n.length; r < s; r++) {
        const o = n[r].buffer.replace(/\r\n|\r|\n/g, t),
          l = createLineStartsFast(o);
        n[r] = new StringBuffer(o, l);
      }
      const i = new PieceTreeTextBuffer(n, this._bom, t, this._containsRTL, this._containsUnusualLineTerminators, this._isBasicASCII, this._normalizeEOL);
      return {
        textBuffer: i,
        disposable: i
      };
    }
    getFirstLineText(e) {
      return this._chunks[0].buffer.substr(0, e).split(/\r\n|\r|\n/)[0];
    }
  },
  PieceTreeTextBufferBuilder = class {
    constructor() {
      this.chunks = [], this.BOM = "", this._hasPreviousChar = !1, this._previousChar = 0, this._tmpLineStarts = [], this.cr = 0, this.lf = 0, this.crlf = 0, this.containsRTL = !1, this.containsUnusualLineTerminators = !1, this.isBasicASCII = !0;
    }
    acceptChunk(e) {
      if (e.length === 0) return;
      this.chunks.length === 0 && startsWithUTF8BOM(e) && (this.BOM = UTF8_BOM_CHARACTER, e = e.substr(1));
      const t = e.charCodeAt(e.length - 1);
      t === CharCode.CarriageReturn || t >= 55296 && t <= 56319 ? (this._acceptChunk1(e.substr(0, e.length - 1), !1), this._hasPreviousChar = !0, this._previousChar = t) : (this._acceptChunk1(e, !1), this._hasPreviousChar = !1, this._previousChar = t);
    }
    _acceptChunk1(e, t) {
      !t && e.length === 0 || (this._hasPreviousChar ? this._acceptChunk2(String.fromCharCode(this._previousChar) + e) : this._acceptChunk2(e));
    }
    _acceptChunk2(e) {
      const t = createLineStarts(this._tmpLineStarts, e);
      this.chunks.push(new StringBuffer(e, t.lineStarts)), this.cr += t.cr, this.lf += t.lf, this.crlf += t.crlf, t.isBasicASCII || (this.isBasicASCII = !1, this.containsRTL || (this.containsRTL = containsRTL(e)), this.containsUnusualLineTerminators || (this.containsUnusualLineTerminators = containsUnusualLineTerminators(e)));
    }
    finish(e = !0) {
      return this._finish(), new PieceTreeTextBufferFactory(this.chunks, this.BOM, this.cr, this.lf, this.crlf, this.containsRTL, this.containsUnusualLineTerminators, this.isBasicASCII, e);
    }
    _finish() {
      if (this.chunks.length === 0 && this._acceptChunk1("", !0), this._hasPreviousChar) {
        this._hasPreviousChar = !1;
        const e = this.chunks[this.chunks.length - 1];
        e.buffer += String.fromCharCode(this._previousChar);
        const t = createLineStartsFast(e.buffer);
        e.lineStarts = t, this._previousChar === CharCode.CarriageReturn && this.cr++;
      }
    }
  };
function isPathSeparator2(e) {
  return e === 47 || e === 92;
}
function toSlashes(e) {
  return e.replace(/[\\/]/g, posix.sep);
}
function toPosixPath(e) {
  return e.indexOf("/") === -1 && (e = toSlashes(e)), /^[a-zA-Z]:(\/|$)/.test(e) && (e = "/" + e), e;
}
function getRoot(e, t = posix.sep) {
  if (!e) return "";
  const n = e.length,
    i = e.charCodeAt(0);
  if (isPathSeparator2(i)) {
    if (isPathSeparator2(e.charCodeAt(1)) && !isPathSeparator2(e.charCodeAt(2))) {
      let s = 3;
      const o = s;
      for (; s < n && !isPathSeparator2(e.charCodeAt(s)); s++);
      if (o !== s && !isPathSeparator2(e.charCodeAt(s + 1))) {
        for (s += 1; s < n; s++) if (isPathSeparator2(e.charCodeAt(s))) return e.slice(0, s + 1).replace(/[\\/]/g, t);
      }
    }
    return t;
  } else if (isWindowsDriveLetter(i) && e.charCodeAt(1) === 58) return isPathSeparator2(e.charCodeAt(2)) ? e.slice(0, 2) + t : e.slice(0, 2);
  let r = e.indexOf("://");
  if (r !== -1) {
    for (r += 3; r < n; r++) if (isPathSeparator2(e.charCodeAt(r))) return e.slice(0, r + 1);
  }
  return "";
}
function prefixEqualCaseSensitive(e, t, n) {
  return n === 0 ? !0 : e.charCodeAt(0) !== t.charCodeAt(0) ? !1 : n === 1 ? !0 : e.charCodeAt(n - 1) !== t.charCodeAt(n - 1) ? !1 : e.startsWith(t);
}
function prefixEqualIgnoreCase(e, t, n) {
  for (let i = 0; i < n; i++) {
    let r = e.charCodeAt(i),
      s = t.charCodeAt(i);
    if (r !== s) {
      if (r >= 128 || s >= 128) return compareSubstringIgnoreCase(e, t, i, n, i, n) === 0;
      if (r >= 97 && r <= 122 && (r -= 32), s >= 97 && s <= 122 && (s -= 32), r !== s) return !1;
    }
  }
  return !0;
}
function isEqualOrParent(e, t, n, i = sep) {
  if (e === t) return !0;
  if (!e || !t) return !1;
  const r = e.length,
    s = t.length;
  if (s > r) return !1;
  const o = i.charCodeAt(0),
    l = t.charCodeAt(s - 1) === o;
  if (s < r && !l && e.charCodeAt(s) !== o) return !1;
  if (n) {
    if (!prefixEqualIgnoreCase(e, t, s)) return !1;
  } else if (!prefixEqualCaseSensitive(e, t, s)) return !1;
  return s === r || l ? !0 : e.charCodeAt(s) === o;
}
function isWindowsDriveLetter(e) {
  return e >= 65 && e <= 90 || e >= 97 && e <= 122;
}
function originalFSPath(e) {
  return uriToFsPath(e, !0);
}
var ExtUri = class {
    constructor(e) {
      this._ignorePathCasing = e;
    }
    compare(e, t, n = !1) {
      return e === t ? 0 : compare(this.getComparisonKey(e, n), this.getComparisonKey(t, n));
    }
    isEqual(e, t, n = !1) {
      return e === t ? !0 : !e || !t ? !1 : this.getComparisonKey(e, n) === this.getComparisonKey(t, n);
    }
    getComparisonKey(e, t = !1) {
      return e.with({
        path: this._ignorePathCasing(e) ? e.path.toLowerCase() : void 0,
        fragment: t ? null : void 0
      }).toString();
    }
    ignorePathCasing(e) {
      return this._ignorePathCasing(e);
    }
    isEqualOrParent(e, t, n = !1) {
      if (e.scheme === t.scheme) {
        if (e.scheme === Schemas.file) return isEqualOrParent(originalFSPath(e), originalFSPath(t), this._ignorePathCasing(e)) && e.query === t.query && (n || e.fragment === t.fragment);
        if (isEqualAuthority(e.authority, t.authority)) return isEqualOrParent(e.path, t.path, this._ignorePathCasing(e), "/") && e.query === t.query && (n || e.fragment === t.fragment);
      }
      return !1;
    }
    joinPath(e, ...t) {
      return URI.joinPath(e, ...t);
    }
    basenameOrAuthority(e) {
      return basename2(e) || e.authority;
    }
    basename(e) {
      return posix.basename(e.path);
    }
    extname(e) {
      return posix.extname(e.path);
    }
    dirname(e) {
      if (e.path.length === 0) return e;
      let t;
      return e.scheme === Schemas.file ? t = URI.file(dirname(originalFSPath(e))).path : (t = posix.dirname(e.path), e.authority && t.length && t.charCodeAt(0) !== 47 && (console.error(`dirname("${e.toString})) resulted in a relative path`), t = "/")), e.with({
        path: t
      });
    }
    normalizePath(e) {
      if (!e.path.length) return e;
      let t;
      return e.scheme === Schemas.file ? t = URI.file(normalize(originalFSPath(e))).path : t = posix.normalize(e.path), e.with({
        path: t
      });
    }
    relativePath(e, t) {
      if (e.scheme !== t.scheme || !isEqualAuthority(e.authority, t.authority)) return;
      if (e.scheme === Schemas.file) {
        const r = relative(originalFSPath(e), originalFSPath(t));
        return isWindows ? toSlashes(r) : r;
      }
      let n = e.path || "/";
      const i = t.path || "/";
      if (this._ignorePathCasing(e)) {
        let r = 0;
        for (const s = Math.min(n.length, i.length); r < s && !(n.charCodeAt(r) !== i.charCodeAt(r) && n.charAt(r).toLowerCase() !== i.charAt(r).toLowerCase()); r++);
        n = i.substr(0, r) + n.substr(r);
      }
      return posix.relative(n, i);
    }
    resolvePath(e, t) {
      if (e.scheme === Schemas.file) {
        const n = URI.file(resolve(originalFSPath(e), t));
        return e.with({
          authority: n.authority,
          path: n.path
        });
      }
      return t = toPosixPath(t), e.with({
        path: posix.resolve(e.path, t)
      });
    }
    isAbsolutePath(e) {
      return !!e.path && e.path[0] === "/";
    }
    isEqualAuthority(e, t) {
      return e === t || e !== void 0 && t !== void 0 && equalsIgnoreCase(e, t);
    }
    hasTrailingPathSeparator(e, t = sep) {
      if (e.scheme === Schemas.file) {
        const n = originalFSPath(e);
        return n.length > getRoot(n).length && n[n.length - 1] === t;
      } else {
        const n = e.path;
        return n.length > 1 && n.charCodeAt(n.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(e.fsPath);
      }
    }
    removeTrailingPathSeparator(e, t = sep) {
      return hasTrailingPathSeparator(e, t) ? e.with({
        path: e.path.substr(0, e.path.length - 1)
      }) : e;
    }
    addTrailingPathSeparator(e, t = sep) {
      let n = !1;
      if (e.scheme === Schemas.file) {
        const i = originalFSPath(e);
        n = i !== void 0 && i.length === getRoot(i).length && i[i.length - 1] === t;
      } else {
        t = "/";
        const i = e.path;
        n = i.length === 1 && i.charCodeAt(i.length - 1) === 47;
      }
      return !n && !hasTrailingPathSeparator(e, t) ? e.with({
        path: e.path + "/"
      }) : e;
    }
  },
  extUri = new ExtUri(() => !1),
  extUriBiasedIgnorePathCase = new ExtUri(e => e.scheme === Schemas.file ? !isLinux : !0),
  extUriIgnorePathCase = new ExtUri(e => !0),
  isEqual = extUri.isEqual.bind(extUri),
  isEqualOrParent2 = extUri.isEqualOrParent.bind(extUri),
  getComparisonKey = extUri.getComparisonKey.bind(extUri),
  basenameOrAuthority = extUri.basenameOrAuthority.bind(extUri),
  basename2 = extUri.basename.bind(extUri),
  extname2 = extUri.extname.bind(extUri),
  dirname2 = extUri.dirname.bind(extUri),
  joinPath = extUri.joinPath.bind(extUri),
  normalizePath = extUri.normalizePath.bind(extUri),
  relativePath = extUri.relativePath.bind(extUri),
  resolvePath = extUri.resolvePath.bind(extUri),
  isAbsolutePath = extUri.isAbsolutePath.bind(extUri),
  isEqualAuthority = extUri.isEqualAuthority.bind(extUri),
  hasTrailingPathSeparator = extUri.hasTrailingPathSeparator.bind(extUri),
  removeTrailingPathSeparator = extUri.removeTrailingPathSeparator.bind(extUri),
  addTrailingPathSeparator = extUri.addTrailingPathSeparator.bind(extUri),
  DataUri;
(e => {
  e.META_DATA_LABEL = "label", e.META_DATA_DESCRIPTION = "description", e.META_DATA_SIZE = "size", e.META_DATA_MIME = "mime";
  function t(n) {
    const i = new Map();
    n.path.substring(n.path.indexOf(";") + 1, n.path.lastIndexOf(";")).split(";").forEach(o => {
      const [l, a] = o.split(":");
      l && a && i.set(l, a);
    });
    const s = n.path.substring(0, n.path.indexOf(";"));
    return s && i.set(e.META_DATA_MIME, s), i;
  }
  e.parseMetaData = t;
})(DataUri || (DataUri = {}));
var MicrotaskDelay = Symbol("MicrotaskDelay"),
  runWhenGlobalIdle,
  _runWhenIdle;
(function () {
  typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? _runWhenIdle = (e, t, n) => {
    setTimeout0(() => {
      if (i) return;
      const r = Date.now() + 15;
      t(Object.freeze({
        didTimeout: !0,
        timeRemaining() {
          return Math.max(0, r - Date.now());
        }
      }));
    });
    let i = !1;
    return {
      dispose() {
        i || (i = !0);
      }
    };
  } : _runWhenIdle = (e, t, n) => {
    const i = e.requestIdleCallback(t, typeof n == "number" ? {
      timeout: n
    } : void 0);
    let r = !1;
    return {
      dispose() {
        r || (r = !0, e.cancelIdleCallback(i));
      }
    };
  }, runWhenGlobalIdle = (e, t) => _runWhenIdle(globalThis, e, t);
})();
var Promises;
(e => {
  async function t(i) {
    let r;
    const s = await Promise.all(i.map(o => o.then(l => l, l => {
      r || (r = l);
    })));
    if (typeof r < "u") throw r;
    return s;
  }
  e.settled = t;
  function n(i) {
    return new Promise(async (r, s) => {
      try {
        await i(r, s);
      } catch (o) {
        s(o);
      }
    });
  }
  e.withAsyncBody = n;
})(Promises || (Promises = {}));
var _AsyncIterableObject = class W {
  static fromArray(t) {
    return new W(n => {
      n.emitMany(t);
    });
  }
  static fromPromise(t) {
    return new W(async n => {
      n.emitMany(await t);
    });
  }
  static fromPromisesResolveOrder(t) {
    return new W(async n => {
      await Promise.all(t.map(async i => n.emitOne(await i)));
    });
  }
  static merge(t) {
    return new W(async n => {
      await Promise.all(t.map(async i => {
        for await (const r of i) n.emitOne(r);
      }));
    });
  }
  constructor(t, n) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = n, this._onStateChanged = new Emitter(), queueMicrotask(async () => {
      const i = {
        emitOne: r => this.emitOne(r),
        emitMany: r => this.emitMany(r),
        reject: r => this.reject(r)
      };
      try {
        await Promise.resolve(t(i)), this.resolve();
      } catch (r) {
        this.reject(r);
      } finally {
        i.emitOne = void 0, i.emitMany = void 0, i.reject = void 0;
      }
    });
  }
  [Symbol.asyncIterator]() {
    let t = 0;
    return {
      next: async () => {
        do {
          if (this._state === 2) throw this._error;
          if (t < this._results.length) return {
            done: !1,
            value: this._results[t++]
          };
          if (this._state === 1) return {
            done: !0,
            value: void 0
          };
          await Event.toPromise(this._onStateChanged.event);
        } while (!0);
      },
      return: async () => (this._onReturn?.(), {
        done: !0,
        value: void 0
      })
    };
  }
  static map(t, n) {
    return new W(async i => {
      for await (const r of t) i.emitOne(n(r));
    });
  }
  map(t) {
    return W.map(this, t);
  }
  static filter(t, n) {
    return new W(async i => {
      for await (const r of t) n(r) && i.emitOne(r);
    });
  }
  filter(t) {
    return W.filter(this, t);
  }
  static coalesce(t) {
    return W.filter(t, n => !!n);
  }
  coalesce() {
    return W.coalesce(this);
  }
  static async toPromise(t) {
    const n = [];
    for await (const i of t) n.push(i);
    return n;
  }
  toPromise() {
    return W.toPromise(this);
  }
  emitOne(t) {
    this._state === 0 && (this._results.push(t), this._onStateChanged.fire());
  }
  emitMany(t) {
    this._state === 0 && (this._results = this._results.concat(t), this._onStateChanged.fire());
  }
  resolve() {
    this._state === 0 && (this._state = 1, this._onStateChanged.fire());
  }
  reject(t) {
    this._state === 0 && (this._state = 2, this._error = t, this._onStateChanged.fire());
  }
};
_AsyncIterableObject.EMPTY = _AsyncIterableObject.fromArray([]);
var CACHE = new LRUCache(1e4),
  Mimes = Object.freeze({
    text: "text/plain",
    binary: "application/octet-stream",
    unknown: "application/unknown",
    markdown: "text/markdown",
    latex: "text/latex",
    uriList: "text/uri-list",
    html: "text/html"
  });
function hintDidYouMean(...e) {
  switch (e.length) {
    case 1:
      return localize(1839, null, e[0]);
    case 2:
      return localize(1840, null, e[0], e[1]);
    case 3:
      return localize(1841, null, e[0], e[1], e[2]);
    default:
      return;
  }
}
var hintDidYouForgetToOpenOrCloseQuote = localize(1842, null),
  hintDidYouForgetToEscapeSlash = localize(1843, null),
  _Scanner = class _e {
    constructor() {
      this._input = "", this._start = 0, this._current = 0, this._tokens = [], this._errors = [], this.stringRe = /[a-zA-Z0-9_<>\-\./\\:\*\?\+\[\]\^,#@;"%\$\p{L}-]+/uy;
    }
    static getLexeme(t) {
      switch (t.type) {
        case 0:
          return "(";
        case 1:
          return ")";
        case 2:
          return "!";
        case 3:
          return t.isTripleEq ? "===" : "==";
        case 4:
          return t.isTripleEq ? "!==" : "!=";
        case 5:
          return "<";
        case 6:
          return "<=";
        case 7:
          return ">=";
        case 8:
          return ">=";
        case 9:
          return "=~";
        case 10:
          return t.lexeme;
        case 11:
          return "true";
        case 12:
          return "false";
        case 13:
          return "in";
        case 14:
          return "not";
        case 15:
          return "&&";
        case 16:
          return "||";
        case 17:
          return t.lexeme;
        case 18:
          return t.lexeme;
        case 19:
          return t.lexeme;
        case 20:
          return "EOF";
        default:
          throw illegalState(`unhandled token type: ${JSON.stringify(t)}; have you forgotten to add a case?`);
      }
    }
    get errors() {
      return this._errors;
    }
    reset(t) {
      return this._input = t, this._start = 0, this._current = 0, this._tokens = [], this._errors = [], this;
    }
    scan() {
      for (; !this._isAtEnd();) switch (this._start = this._current, this._advance()) {
        case CharCode.OpenParen:
          this._addToken(0);
          break;
        case CharCode.CloseParen:
          this._addToken(1);
          break;
        case CharCode.ExclamationMark:
          if (this._match(CharCode.Equals)) {
            const n = this._match(CharCode.Equals);
            this._tokens.push({
              type: 4,
              offset: this._start,
              isTripleEq: n
            });
          } else this._addToken(2);
          break;
        case CharCode.SingleQuote:
          this._quotedString();
          break;
        case CharCode.Slash:
          this._regex();
          break;
        case CharCode.Equals:
          if (this._match(CharCode.Equals)) {
            const n = this._match(CharCode.Equals);
            this._tokens.push({
              type: 3,
              offset: this._start,
              isTripleEq: n
            });
          } else this._match(CharCode.Tilde) ? this._addToken(9) : this._error(hintDidYouMean("==", "=~"));
          break;
        case CharCode.LessThan:
          this._addToken(this._match(CharCode.Equals) ? 6 : 5);
          break;
        case CharCode.GreaterThan:
          this._addToken(this._match(CharCode.Equals) ? 8 : 7);
          break;
        case CharCode.Ampersand:
          this._match(CharCode.Ampersand) ? this._addToken(15) : this._error(hintDidYouMean("&&"));
          break;
        case CharCode.Pipe:
          this._match(CharCode.Pipe) ? this._addToken(16) : this._error(hintDidYouMean("||"));
          break;
        case CharCode.Space:
        case CharCode.CarriageReturn:
        case CharCode.Tab:
        case CharCode.LineFeed:
        case CharCode.NoBreakSpace:
          break;
        default:
          this._string();
      }
      return this._start = this._current, this._addToken(20), Array.from(this._tokens);
    }
    _match(t) {
      return this._isAtEnd() || this._input.charCodeAt(this._current) !== t ? !1 : (this._current++, !0);
    }
    _advance() {
      return this._input.charCodeAt(this._current++);
    }
    _peek() {
      return this._isAtEnd() ? CharCode.Null : this._input.charCodeAt(this._current);
    }
    _addToken(t) {
      this._tokens.push({
        type: t,
        offset: this._start
      });
    }
    _error(t) {
      const n = this._start,
        i = this._input.substring(this._start, this._current),
        r = {
          type: 19,
          offset: this._start,
          lexeme: i
        };
      this._errors.push({
        offset: n,
        lexeme: i,
        additionalInfo: t
      }), this._tokens.push(r);
    }
    _string() {
      this.stringRe.lastIndex = this._start;
      const t = this.stringRe.exec(this._input);
      if (t) {
        this._current = this._start + t[0].length;
        const n = this._input.substring(this._start, this._current),
          i = _e._keywords.get(n);
        i ? this._addToken(i) : this._tokens.push({
          type: 17,
          lexeme: n,
          offset: this._start
        });
      }
    }
    _quotedString() {
      for (; this._peek() !== CharCode.SingleQuote && !this._isAtEnd();) this._advance();
      if (this._isAtEnd()) {
        this._error(hintDidYouForgetToOpenOrCloseQuote);
        return;
      }
      this._advance(), this._tokens.push({
        type: 18,
        lexeme: this._input.substring(this._start + 1, this._current - 1),
        offset: this._start + 1
      });
    }
    _regex() {
      let t = this._current,
        n = !1,
        i = !1;
      for (;;) {
        if (t >= this._input.length) {
          this._current = t, this._error(hintDidYouForgetToEscapeSlash);
          return;
        }
        const s = this._input.charCodeAt(t);
        if (n) n = !1;else if (s === CharCode.Slash && !i) {
          t++;
          break;
        } else s === CharCode.OpenSquareBracket ? i = !0 : s === CharCode.Backslash ? n = !0 : s === CharCode.CloseSquareBracket && (i = !1);
        t++;
      }
      for (; t < this._input.length && _e._regexFlags.has(this._input.charCodeAt(t));) t++;
      this._current = t;
      const r = this._input.substring(this._start, this._current);
      this._tokens.push({
        type: 10,
        lexeme: r,
        offset: this._start
      });
    }
    _isAtEnd() {
      return this._current >= this._input.length;
    }
  };
_Scanner._regexFlags = new Set(["i", "g", "s", "m", "y", "u"].map(e => e.charCodeAt(0))), _Scanner._keywords = new Map([["not", 14], ["in", 13], ["false", 12], ["true", 11]]);
var Scanner = _Scanner,
  _util;
(e => {
  e.serviceIds = new Map(), e.DI_TARGET = "$di$target", e.DI_DEPENDENCIES = "$di$dependencies";
  function t(n) {
    return n[e.DI_DEPENDENCIES] || [];
  }
  e.getServiceDependencies = t;
})(_util || (_util = {}));
var IInstantiationService = createDecorator("instantiationService");
function storeServiceDependency(e, t, n) {
  t[_util.DI_TARGET] === t ? t[_util.DI_DEPENDENCIES].push({
    id: e,
    index: n
  }) : (t[_util.DI_DEPENDENCIES] = [{
    id: e,
    index: n
  }], t[_util.DI_TARGET] = t);
}
function createDecorator(e) {
  if (_util.serviceIds.has(e)) return _util.serviceIds.get(e);
  const t = function (n, i, r) {
    if (arguments.length !== 3) throw new Error("@IServiceName-decorator can only be used to decorate a parameter");
    storeServiceDependency(t, n, r);
  };
  return t.toString = () => e, _util.serviceIds.set(e, t), t;
}
var CONSTANT_VALUES = new Map();
CONSTANT_VALUES.set("false", !1), CONSTANT_VALUES.set("true", !0), CONSTANT_VALUES.set("isMac", isMacintosh), CONSTANT_VALUES.set("isLinux", isLinux), CONSTANT_VALUES.set("isWindows", isWindows), CONSTANT_VALUES.set("isWeb", isWeb), CONSTANT_VALUES.set("isMacNative", isMacintosh && !isWeb), CONSTANT_VALUES.set("isEdge", isEdge), CONSTANT_VALUES.set("isFirefox", isFirefox), CONSTANT_VALUES.set("isChrome", isChrome), CONSTANT_VALUES.set("isSafari", isSafari);
var FUNCTION_REGISTRY = new Map();
function registerContextKeyFunction(e, t) {
  return FUNCTION_REGISTRY.has(e) && (console.warn(`A context key function with id '${e}' is already registered. Function collisions can lead to unexpected behavior.`), FUNCTION_REGISTRY.delete(e)), FUNCTION_REGISTRY.set(e, t), {
    dispose: () => {
      FUNCTION_REGISTRY.delete(e);
    }
  };
}