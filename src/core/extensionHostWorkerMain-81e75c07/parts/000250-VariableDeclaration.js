var Piece = class {
    constructor(e, a, n, t, s) {
      this.bufferIndex = e, this.start = a, this.end = n, this.lineFeedCnt = t, this.length = s;
    }
  },
  StringBuffer = class {
    constructor(e, a) {
      this.buffer = e, this.lineStarts = a;
    }
  },
  PieceTreeSnapshot = class {
    constructor(e, a) {
      this._pieces = [], this._tree = e, this._BOM = a, this._index = 0, e.root !== SENTINEL && e.iterate(e.root, n => (n !== SENTINEL && this._pieces.push(n.piece), !0));
    }
    read() {
      return this._pieces.length === 0 ? this._index === 0 ? (this._index++, this._BOM) : null : this._index > this._pieces.length - 1 ? null : this._index === 0 ? this._BOM + this._tree.getPieceContent(this._pieces[this._index++]) : this._tree.getPieceContent(this._pieces[this._index++]);
    }
  },
  PieceTreeSearchCache = class {
    constructor(e) {
      this._limit = e, this._cache = [];
    }
    get(e) {
      for (let a = this._cache.length - 1; a >= 0; a--) {
        const n = this._cache[a];
        if (n.nodeStartOffset <= e && n.nodeStartOffset + n.node.piece.length >= e) return n;
      }
      return null;
    }
    get2(e) {
      for (let a = this._cache.length - 1; a >= 0; a--) {
        const n = this._cache[a];
        if (n.nodeStartLineNumber && n.nodeStartLineNumber < e && n.nodeStartLineNumber + n.node.piece.lineFeedCnt >= e) return n;
      }
      return null;
    }
    set(e) {
      this._cache.length >= this._limit && this._cache.shift(), this._cache.push(e);
    }
    validate(e) {
      let a = !1;
      const n = this._cache;
      for (let t = 0; t < n.length; t++) {
        const s = n[t];
        if (s.node.parent === null || s.nodeStartOffset >= e) {
          n[t] = null, a = !0;
          continue;
        }
      }
      if (a) {
        const t = [];
        for (const s of n) s !== null && t.push(s);
        this._cache = t;
      }
    }
  },
  PieceTreeBase = class {
    constructor(e, a, n) {
      this.create(e, a, n);
    }
    create(e, a, n) {
      this._buffers = [new StringBuffer("", [0])], this._lastChangeBufferPos = {
        line: 0,
        column: 0
      }, this.root = SENTINEL, this._lineCnt = 1, this._length = 0, this._EOL = a, this._EOLLength = a.length, this._EOLNormalized = n;
      let t = null;
      for (let s = 0, r = e.length; s < r; s++) if (e[s].buffer.length > 0) {
        e[s].lineStarts || (e[s].lineStarts = createLineStartsFast(e[s].buffer));
        const o = new Piece(s + 1, {
          line: 0,
          column: 0
        }, {
          line: e[s].lineStarts.length - 1,
          column: e[s].buffer.length - e[s].lineStarts[e[s].lineStarts.length - 1]
        }, e[s].lineStarts.length - 1, e[s].buffer.length);
        this._buffers.push(e[s]), t = this.rbInsertRight(t, o);
      }
      this._searchCache = new PieceTreeSearchCache(1), this._lastVisitedLine = {
        lineNumber: 0,
        value: ""
      }, this.computeBufferMetadata();
    }
    normalizeEOL(e) {
      const a = AverageBufferSize,
        n = a - Math.floor(a / 3),
        t = n * 2;
      let s = "",
        r = 0;
      const o = [];
      if (this.iterate(this.root, i => {
        const l = this.getNodeContent(i),
          m = l.length;
        if (r <= n || r + m < t) return s += l, r += m, !0;
        const d = s.replace(/\r\n|\r|\n/g, e);
        return o.push(new StringBuffer(d, createLineStartsFast(d))), s = l, r = m, !0;
      }), r > 0) {
        const i = s.replace(/\r\n|\r|\n/g, e);
        o.push(new StringBuffer(i, createLineStartsFast(i)));
      }
      this.create(o, e, !0);
    }
    getEOL() {
      return this._EOL;
    }
    setEOL(e) {
      this._EOL = e, this._EOLLength = this._EOL.length, this.normalizeEOL(e);
    }
    createSnapshot(e) {
      return new PieceTreeSnapshot(this, e);
    }
    equal(e) {
      if (this.getLength() !== e.getLength() || this.getLineCount() !== e.getLineCount()) return !1;
      let a = 0;
      return this.iterate(this.root, t => {
        if (t === SENTINEL) return !0;
        const s = this.getNodeContent(t),
          r = s.length,
          o = e.nodeAt(a),
          i = e.nodeAt(a + r),
          l = e.getValueInRange2(o, i);
        return a += r, s === l;
      });
    }
    getOffsetAt(e, a) {
      let n = 0,
        t = this.root;
      for (; t !== SENTINEL;) if (t.left !== SENTINEL && t.lf_left + 1 >= e) t = t.left;else if (t.lf_left + t.piece.lineFeedCnt + 1 >= e) {
        n += t.size_left;
        const s = this.getAccumulatedValue(t, e - t.lf_left - 2);
        return n += s + a - 1;
      } else e -= t.lf_left + t.piece.lineFeedCnt, n += t.size_left + t.piece.length, t = t.right;
      return n;
    }
    getPositionAt(e) {
      e = Math.floor(e), e = Math.max(0, e);
      let a = this.root,
        n = 0;
      const t = e;
      for (; a !== SENTINEL;) if (a.size_left !== 0 && a.size_left >= e) a = a.left;else if (a.size_left + a.piece.length >= e) {
        const s = this.getIndexOf(a, e - a.size_left);
        if (n += a.lf_left + s.index, s.index === 0) {
          const r = this.getOffsetAt(n + 1, 1),
            o = t - r;
          return new Position(n + 1, o + 1);
        }
        return new Position(n + 1, s.remainder + 1);
      } else if (e -= a.size_left + a.piece.length, n += a.lf_left + a.piece.lineFeedCnt, a.right === SENTINEL) {
        const s = this.getOffsetAt(n + 1, 1),
          r = t - e - s;
        return new Position(n + 1, r + 1);
      } else a = a.right;
      return new Position(1, 1);
    }
    getValueInRange(e, a) {
      if (e.startLineNumber === e.endLineNumber && e.startColumn === e.endColumn) return "";
      const n = this.nodeAt2(e.startLineNumber, e.startColumn),
        t = this.nodeAt2(e.endLineNumber, e.endColumn),
        s = this.getValueInRange2(n, t);
      return a ? a !== this._EOL || !this._EOLNormalized ? s.replace(/\r\n|\r|\n/g, a) : a === this.getEOL() && this._EOLNormalized ? s : s.replace(/\r\n|\r|\n/g, a) : s;
    }
    getValueInRange2(e, a) {
      if (e.node === a.node) {
        const o = e.node,
          i = this._buffers[o.piece.bufferIndex].buffer,
          l = this.offsetInBuffer(o.piece.bufferIndex, o.piece.start);
        return i.substring(l + e.remainder, l + a.remainder);
      }
      let n = e.node;
      const t = this._buffers[n.piece.bufferIndex].buffer,
        s = this.offsetInBuffer(n.piece.bufferIndex, n.piece.start);
      let r = t.substring(s + e.remainder, s + n.piece.length);
      for (n = n.next(); n !== SENTINEL;) {
        const o = this._buffers[n.piece.bufferIndex].buffer,
          i = this.offsetInBuffer(n.piece.bufferIndex, n.piece.start);
        if (n === a.node) {
          r += o.substring(i, i + a.remainder);
          break;
        } else r += o.substr(i, n.piece.length);
        n = n.next();
      }
      return r;
    }
    getLinesContent() {
      const e = [];
      let a = 0,
        n = "",
        t = !1;
      return this.iterate(this.root, s => {
        if (s === SENTINEL) return !0;
        const r = s.piece;
        let o = r.length;
        if (o === 0) return !0;
        const i = this._buffers[r.bufferIndex].buffer,
          l = this._buffers[r.bufferIndex].lineStarts,
          m = r.start.line,
          d = r.end.line;
        let c = l[m] + r.start.column;
        if (t && (i.charCodeAt(c) === CharCode.LineFeed && (c++, o--), e[a++] = n, n = "", t = !1, o === 0)) return !0;
        if (m === d) return !this._EOLNormalized && i.charCodeAt(c + o - 1) === CharCode.CarriageReturn ? (t = !0, n += i.substr(c, o - 1)) : n += i.substr(c, o), !0;
        n += this._EOLNormalized ? i.substring(c, Math.max(c, l[m + 1] - this._EOLLength)) : i.substring(c, l[m + 1]).replace(/(\r\n|\r|\n)$/, ""), e[a++] = n;
        for (let u = m + 1; u < d; u++) n = this._EOLNormalized ? i.substring(l[u], l[u + 1] - this._EOLLength) : i.substring(l[u], l[u + 1]).replace(/(\r\n|\r|\n)$/, ""), e[a++] = n;
        return !this._EOLNormalized && i.charCodeAt(l[d] + r.end.column - 1) === CharCode.CarriageReturn ? (t = !0, r.end.column === 0 ? a-- : n = i.substr(l[d], r.end.column - 1)) : n = i.substr(l[d], r.end.column), !0;
      }), t && (e[a++] = n, n = ""), e[a++] = n, e;
    }
    getLength() {
      return this._length;
    }
    getLineCount() {
      return this._lineCnt;
    }
    getLineContent(e) {
      return this._lastVisitedLine.lineNumber === e ? this._lastVisitedLine.value : (this._lastVisitedLine.lineNumber = e, e === this._lineCnt ? this._lastVisitedLine.value = this.getLineRawContent(e) : this._EOLNormalized ? this._lastVisitedLine.value = this.getLineRawContent(e, this._EOLLength) : this._lastVisitedLine.value = this.getLineRawContent(e).replace(/(\r\n|\r|\n)$/, ""), this._lastVisitedLine.value);
    }
    _getCharCode(e) {
      if (e.remainder === e.node.piece.length) {
        const a = e.node.next();
        if (!a) return 0;
        const n = this._buffers[a.piece.bufferIndex],
          t = this.offsetInBuffer(a.piece.bufferIndex, a.piece.start);
        return n.buffer.charCodeAt(t);
      } else {
        const a = this._buffers[e.node.piece.bufferIndex],
          t = this.offsetInBuffer(e.node.piece.bufferIndex, e.node.piece.start) + e.remainder;
        return a.buffer.charCodeAt(t);
      }
    }
    getLineCharCode(e, a) {
      const n = this.nodeAt2(e, a + 1);
      return this._getCharCode(n);
    }
    getLineLength(e) {
      if (e === this.getLineCount()) {
        const a = this.getOffsetAt(e, 1);
        return this.getLength() - a;
      }
      return this.getOffsetAt(e + 1, 1) - this.getOffsetAt(e, 1) - this._EOLLength;
    }
    getCharCode(e) {
      const a = this.nodeAt(e);
      return this._getCharCode(a);
    }
    getNearestChunk(e) {
      const a = this.nodeAt(e);
      if (a.remainder === a.node.piece.length) {
        const n = a.node.next();
        if (!n || n === SENTINEL) return "";
        const t = this._buffers[n.piece.bufferIndex],
          s = this.offsetInBuffer(n.piece.bufferIndex, n.piece.start);
        return t.buffer.substring(s, s + n.piece.length);
      } else {
        const n = this._buffers[a.node.piece.bufferIndex],
          t = this.offsetInBuffer(a.node.piece.bufferIndex, a.node.piece.start),
          s = t + a.remainder,
          r = t + a.node.piece.length;
        return n.buffer.substring(s, r);
      }
    }
    findMatchesInNode(e, a, n, t, s, r, o, i, l, m, d) {
      const c = this._buffers[e.piece.bufferIndex],
        u = this.offsetInBuffer(e.piece.bufferIndex, e.piece.start),
        _ = this.offsetInBuffer(e.piece.bufferIndex, s),
        T = this.offsetInBuffer(e.piece.bufferIndex, r);
      let v;
      const g = {
        line: 0,
        column: 0
      };
      let h, S;
      a._wordSeparators ? (h = c.buffer.substring(_, T), S = y => y + _, a.reset(0)) : (h = c.buffer, S = y => y, a.reset(_));
      do if (v = a.next(h), v) {
        if (S(v.index) >= T) return m;
        this.positionInBuffer(e, S(v.index) - u, g);
        const y = this.getLineFeedCnt(e.piece.bufferIndex, s, g),
          A = g.line === s.line ? g.column - s.column + t : g.column + 1,
          C = A + v[0].length;
        if (d[m++] = createFindMatch(new Range(n + y, A, n + y, C), v, i), S(v.index) + v[0].length >= T || m >= l) return m;
      } while (v);
      return m;
    }
    findMatchesLineByLine(e, a, n, t) {
      const s = [];
      let r = 0;
      const o = new Searcher(a.wordSeparators, a.regex);
      let i = this.nodeAt2(e.startLineNumber, e.startColumn);
      if (i === null) return [];
      const l = this.nodeAt2(e.endLineNumber, e.endColumn);
      if (l === null) return [];
      let m = this.positionInBuffer(i.node, i.remainder);
      const d = this.positionInBuffer(l.node, l.remainder);
      if (i.node === l.node) return this.findMatchesInNode(i.node, o, e.startLineNumber, e.startColumn, m, d, a, n, t, r, s), s;
      let c = e.startLineNumber,
        u = i.node;
      for (; u !== l.node;) {
        const T = this.getLineFeedCnt(u.piece.bufferIndex, m, u.piece.end);
        if (T >= 1) {
          const g = this._buffers[u.piece.bufferIndex].lineStarts,
            h = this.offsetInBuffer(u.piece.bufferIndex, u.piece.start),
            S = g[m.line + T],
            y = c === e.startLineNumber ? e.startColumn : 1;
          if (r = this.findMatchesInNode(u, o, c, y, m, this.positionInBuffer(u, S - h), a, n, t, r, s), r >= t) return s;
          c += T;
        }
        const v = c === e.startLineNumber ? e.startColumn - 1 : 0;
        if (c === e.endLineNumber) {
          const g = this.getLineContent(c).substring(v, e.endColumn - 1);
          return r = this._findMatchesInLine(a, o, g, e.endLineNumber, v, r, s, n, t), s;
        }
        if (r = this._findMatchesInLine(a, o, this.getLineContent(c).substr(v), c, v, r, s, n, t), r >= t) return s;
        c++, i = this.nodeAt2(c, 1), u = i.node, m = this.positionInBuffer(i.node, i.remainder);
      }
      if (c === e.endLineNumber) {
        const T = c === e.startLineNumber ? e.startColumn - 1 : 0,
          v = this.getLineContent(c).substring(T, e.endColumn - 1);
        return r = this._findMatchesInLine(a, o, v, e.endLineNumber, T, r, s, n, t), s;
      }
      const _ = c === e.startLineNumber ? e.startColumn : 1;
      return r = this.findMatchesInNode(l.node, o, c, _, m, d, a, n, t, r, s), s;
    }
    _findMatchesInLine(e, a, n, t, s, r, o, i, l) {
      const m = e.wordSeparators;
      if (!i && e.simpleSearch) {
        const c = e.simpleSearch,
          u = c.length,
          _ = n.length;
        let T = -u;
        for (; (T = n.indexOf(c, T + u)) !== -1;) if ((!m || isValidMatch(m, n, _, T, u)) && (o[r++] = new FindMatch(new Range(t, T + 1 + s, t, T + 1 + u + s), null), r >= l)) return r;
        return r;
      }
      let d;
      a.reset(0);
      do if (d = a.next(n), d && (o[r++] = createFindMatch(new Range(t, d.index + 1 + s, t, d.index + 1 + d[0].length + s), d, i), r >= l)) return r; while (d);
      return r;
    }
    insert(e, a, n = !1) {
      if (this._EOLNormalized = this._EOLNormalized && n, this._lastVisitedLine.lineNumber = 0, this._lastVisitedLine.value = "", this.root !== SENTINEL) {
        const {
            node: t,
            remainder: s,
            nodeStartOffset: r
          } = this.nodeAt(e),
          o = t.piece,
          i = o.bufferIndex,
          l = this.positionInBuffer(t, s);
        if (t.piece.bufferIndex === 0 && o.end.line === this._lastChangeBufferPos.line && o.end.column === this._lastChangeBufferPos.column && r + o.length === e && a.length < AverageBufferSize) {
          this.appendToNode(t, a), this.computeBufferMetadata();
          return;
        }
        if (r === e) this.insertContentToNodeLeft(a, t), this._searchCache.validate(e);else if (r + t.piece.length > e) {
          const m = [];
          let d = new Piece(o.bufferIndex, l, o.end, this.getLineFeedCnt(o.bufferIndex, l, o.end), this.offsetInBuffer(i, o.end) - this.offsetInBuffer(i, l));
          if (this.shouldCheckCRLF() && this.endWithCR(a) && this.nodeCharCodeAt(t, s) === 10) {
            const T = {
              line: d.start.line + 1,
              column: 0
            };
            d = new Piece(d.bufferIndex, T, d.end, this.getLineFeedCnt(d.bufferIndex, T, d.end), d.length - 1), a += `
`;
          }
          if (this.shouldCheckCRLF() && this.startWithLF(a)) {
            if (this.nodeCharCodeAt(t, s - 1) === 13) {
              const T = this.positionInBuffer(t, s - 1);
              this.deleteNodeTail(t, T), a = "\r" + a, t.piece.length === 0 && m.push(t);
            } else this.deleteNodeTail(t, l);
          } else this.deleteNodeTail(t, l);
          const c = this.createNewPieces(a);
          d.length > 0 && this.rbInsertRight(t, d);
          let u = t;
          for (let _ = 0; _ < c.length; _++) u = this.rbInsertRight(u, c[_]);
          this.deleteNodes(m);
        } else this.insertContentToNodeRight(a, t);
      } else {
        const t = this.createNewPieces(a);
        let s = this.rbInsertLeft(null, t[0]);
        for (let r = 1; r < t.length; r++) s = this.rbInsertRight(s, t[r]);
      }
      this.computeBufferMetadata();
    }
    delete(e, a) {
      if (this._lastVisitedLine.lineNumber = 0, this._lastVisitedLine.value = "", a <= 0 || this.root === SENTINEL) return;
      const n = this.nodeAt(e),
        t = this.nodeAt(e + a),
        s = n.node,
        r = t.node;
      if (s === r) {
        const c = this.positionInBuffer(s, n.remainder),
          u = this.positionInBuffer(s, t.remainder);
        if (n.nodeStartOffset === e) {
          if (a === s.piece.length) {
            const _ = s.next();
            rbDelete(this, s), this.validateCRLFWithPrevNode(_), this.computeBufferMetadata();
            return;
          }
          this.deleteNodeHead(s, u), this._searchCache.validate(e), this.validateCRLFWithPrevNode(s), this.computeBufferMetadata();
          return;
        }
        if (n.nodeStartOffset + s.piece.length === e + a) {
          this.deleteNodeTail(s, c), this.validateCRLFWithNextNode(s), this.computeBufferMetadata();
          return;
        }
        this.shrinkNode(s, c, u), this.computeBufferMetadata();
        return;
      }
      const o = [],
        i = this.positionInBuffer(s, n.remainder);
      this.deleteNodeTail(s, i), this._searchCache.validate(e), s.piece.length === 0 && o.push(s);
      const l = this.positionInBuffer(r, t.remainder);
      this.deleteNodeHead(r, l), r.piece.length === 0 && o.push(r);
      const m = s.next();
      for (let c = m; c !== SENTINEL && c !== r; c = c.next()) o.push(c);
      const d = s.piece.length === 0 ? s.prev() : s;
      this.deleteNodes(o), this.validateCRLFWithNextNode(d), this.computeBufferMetadata();
    }
    insertContentToNodeLeft(e, a) {
      const n = [];
      if (this.shouldCheckCRLF() && this.endWithCR(e) && this.startWithLF(a)) {
        const r = a.piece,
          o = {
            line: r.start.line + 1,
            column: 0
          },
          i = new Piece(r.bufferIndex, o, r.end, this.getLineFeedCnt(r.bufferIndex, o, r.end), r.length - 1);
        a.piece = i, e += `
`, updateTreeMetadata(this, a, -1, -1), a.piece.length === 0 && n.push(a);
      }
      const t = this.createNewPieces(e);
      let s = this.rbInsertLeft(a, t[t.length - 1]);
      for (let r = t.length - 2; r >= 0; r--) s = this.rbInsertLeft(s, t[r]);
      this.validateCRLFWithPrevNode(s), this.deleteNodes(n);
    }
    insertContentToNodeRight(e, a) {
      this.adjustCarriageReturnFromNext(e, a) && (e += `
`);
      const n = this.createNewPieces(e),
        t = this.rbInsertRight(a, n[0]);
      let s = t;
      for (let r = 1; r < n.length; r++) s = this.rbInsertRight(s, n[r]);
      this.validateCRLFWithPrevNode(t);
    }
    positionInBuffer(e, a, n) {
      const t = e.piece,
        s = e.piece.bufferIndex,
        r = this._buffers[s].lineStarts,
        i = r[t.start.line] + t.start.column + a;
      let l = t.start.line,
        m = t.end.line,
        d = 0,
        c = 0,
        u = 0;
      for (; l <= m && (d = l + (m - l) / 2 | 0, u = r[d], d !== m);) if (c = r[d + 1], i < u) m = d - 1;else if (i >= c) l = d + 1;else break;
      return n ? (n.line = d, n.column = i - u, null) : {
        line: d,
        column: i - u
      };
    }
    getLineFeedCnt(e, a, n) {
      if (n.column === 0) return n.line - a.line;
      const t = this._buffers[e].lineStarts;
      if (n.line === t.length - 1) return n.line - a.line;
      const s = t[n.line + 1],
        r = t[n.line] + n.column;
      if (s > r + 1) return n.line - a.line;
      const o = r - 1;
      return this._buffers[e].buffer.charCodeAt(o) === 13 ? n.line - a.line + 1 : n.line - a.line;
    }
    offsetInBuffer(e, a) {
      return this._buffers[e].lineStarts[a.line] + a.column;
    }
    deleteNodes(e) {
      for (let a = 0; a < e.length; a++) rbDelete(this, e[a]);
    }
    createNewPieces(e) {
      if (e.length > AverageBufferSize) {
        const m = [];
        for (; e.length > AverageBufferSize;) {
          const c = e.charCodeAt(AverageBufferSize - 1);
          let u;
          c === CharCode.CarriageReturn || c >= 55296 && c <= 56319 ? (u = e.substring(0, AverageBufferSize - 1), e = e.substring(AverageBufferSize - 1)) : (u = e.substring(0, AverageBufferSize), e = e.substring(AverageBufferSize));
          const _ = createLineStartsFast(u);
          m.push(new Piece(this._buffers.length, {
            line: 0,
            column: 0
          }, {
            line: _.length - 1,
            column: u.length - _[_.length - 1]
          }, _.length - 1, u.length)), this._buffers.push(new StringBuffer(u, _));
        }
        const d = createLineStartsFast(e);
        return m.push(new Piece(this._buffers.length, {
          line: 0,
          column: 0
        }, {
          line: d.length - 1,
          column: e.length - d[d.length - 1]
        }, d.length - 1, e.length)), this._buffers.push(new StringBuffer(e, d)), m;
      }
      let a = this._buffers[0].buffer.length;
      const n = createLineStartsFast(e, !1);
      let t = this._lastChangeBufferPos;
      if (this._buffers[0].lineStarts[this._buffers[0].lineStarts.length - 1] === a && a !== 0 && this.startWithLF(e) && this.endWithCR(this._buffers[0].buffer)) {
        this._lastChangeBufferPos = {
          line: this._lastChangeBufferPos.line,
          column: this._lastChangeBufferPos.column + 1
        }, t = this._lastChangeBufferPos;
        for (let m = 0; m < n.length; m++) n[m] += a + 1;
        this._buffers[0].lineStarts = this._buffers[0].lineStarts.concat(n.slice(1)), this._buffers[0].buffer += "_" + e, a += 1;
      } else {
        if (a !== 0) for (let m = 0; m < n.length; m++) n[m] += a;
        this._buffers[0].lineStarts = this._buffers[0].lineStarts.concat(n.slice(1)), this._buffers[0].buffer += e;
      }
      const s = this._buffers[0].buffer.length,
        r = this._buffers[0].lineStarts.length - 1,
        o = s - this._buffers[0].lineStarts[r],
        i = {
          line: r,
          column: o
        },
        l = new Piece(0, t, i, this.getLineFeedCnt(0, t, i), s - a);
      return this._lastChangeBufferPos = i, [l];
    }
    getLinesRawContent() {
      return this.getContentOfSubTree(this.root);
    }
    getLineRawContent(e, a = 0) {
      let n = this.root,
        t = "";
      const s = this._searchCache.get2(e);
      if (s) {
        n = s.node;
        const r = this.getAccumulatedValue(n, e - s.nodeStartLineNumber - 1),
          o = this._buffers[n.piece.bufferIndex].buffer,
          i = this.offsetInBuffer(n.piece.bufferIndex, n.piece.start);
        if (s.nodeStartLineNumber + n.piece.lineFeedCnt === e) t = o.substring(i + r, i + n.piece.length);else {
          const l = this.getAccumulatedValue(n, e - s.nodeStartLineNumber);
          return o.substring(i + r, i + l - a);
        }
      } else {
        let r = 0;
        const o = e;
        for (; n !== SENTINEL;) if (n.left !== SENTINEL && n.lf_left >= e - 1) n = n.left;else if (n.lf_left + n.piece.lineFeedCnt > e - 1) {
          const i = this.getAccumulatedValue(n, e - n.lf_left - 2),
            l = this.getAccumulatedValue(n, e - n.lf_left - 1),
            m = this._buffers[n.piece.bufferIndex].buffer,
            d = this.offsetInBuffer(n.piece.bufferIndex, n.piece.start);
          return r += n.size_left, this._searchCache.set({
            node: n,
            nodeStartOffset: r,
            nodeStartLineNumber: o - (e - 1 - n.lf_left)
          }), m.substring(d + i, d + l - a);
        } else if (n.lf_left + n.piece.lineFeedCnt === e - 1) {
          const i = this.getAccumulatedValue(n, e - n.lf_left - 2),
            l = this._buffers[n.piece.bufferIndex].buffer,
            m = this.offsetInBuffer(n.piece.bufferIndex, n.piece.start);
          t = l.substring(m + i, m + n.piece.length);
          break;
        } else e -= n.lf_left + n.piece.lineFeedCnt, r += n.size_left + n.piece.length, n = n.right;
      }
      for (n = n.next(); n !== SENTINEL;) {
        const r = this._buffers[n.piece.bufferIndex].buffer;
        if (n.piece.lineFeedCnt > 0) {
          const o = this.getAccumulatedValue(n, 0),
            i = this.offsetInBuffer(n.piece.bufferIndex, n.piece.start);
          return t += r.substring(i, i + o - a), t;
        } else {
          const o = this.offsetInBuffer(n.piece.bufferIndex, n.piece.start);
          t += r.substr(o, n.piece.length);
        }
        n = n.next();
      }
      return t;
    }
    computeBufferMetadata() {
      let e = this.root,
        a = 1,
        n = 0;
      for (; e !== SENTINEL;) a += e.lf_left + e.piece.lineFeedCnt, n += e.size_left + e.piece.length, e = e.right;
      this._lineCnt = a, this._length = n, this._searchCache.validate(this._length);
    }
    getIndexOf(e, a) {
      const n = e.piece,
        t = this.positionInBuffer(e, a),
        s = t.line - n.start.line;
      if (this.offsetInBuffer(n.bufferIndex, n.end) - this.offsetInBuffer(n.bufferIndex, n.start) === a) {
        const r = this.getLineFeedCnt(e.piece.bufferIndex, n.start, t);
        if (r !== s) return {
          index: r,
          remainder: 0
        };
      }
      return {
        index: s,
        remainder: t.column
      };
    }
    getAccumulatedValue(e, a) {
      if (a < 0) return 0;
      const n = e.piece,
        t = this._buffers[n.bufferIndex].lineStarts,
        s = n.start.line + a + 1;
      return s > n.end.line ? t[n.end.line] + n.end.column - t[n.start.line] - n.start.column : t[s] - t[n.start.line] - n.start.column;
    }
    deleteNodeTail(e, a) {
      const n = e.piece,
        t = n.lineFeedCnt,
        s = this.offsetInBuffer(n.bufferIndex, n.end),
        r = a,
        o = this.offsetInBuffer(n.bufferIndex, r),
        i = this.getLineFeedCnt(n.bufferIndex, n.start, r),
        l = i - t,
        m = o - s,
        d = n.length + m;
      e.piece = new Piece(n.bufferIndex, n.start, r, i, d), updateTreeMetadata(this, e, m, l);
    }
    deleteNodeHead(e, a) {
      const n = e.piece,
        t = n.lineFeedCnt,
        s = this.offsetInBuffer(n.bufferIndex, n.start),
        r = a,
        o = this.getLineFeedCnt(n.bufferIndex, r, n.end),
        i = this.offsetInBuffer(n.bufferIndex, r),
        l = o - t,
        m = s - i,
        d = n.length + m;
      e.piece = new Piece(n.bufferIndex, r, n.end, o, d), updateTreeMetadata(this, e, m, l);
    }
    shrinkNode(e, a, n) {
      const t = e.piece,
        s = t.start,
        r = t.end,
        o = t.length,
        i = t.lineFeedCnt,
        l = a,
        m = this.getLineFeedCnt(t.bufferIndex, t.start, l),
        d = this.offsetInBuffer(t.bufferIndex, a) - this.offsetInBuffer(t.bufferIndex, s);
      e.piece = new Piece(t.bufferIndex, t.start, l, m, d), updateTreeMetadata(this, e, d - o, m - i);
      const c = new Piece(t.bufferIndex, n, r, this.getLineFeedCnt(t.bufferIndex, n, r), this.offsetInBuffer(t.bufferIndex, r) - this.offsetInBuffer(t.bufferIndex, n)),
        u = this.rbInsertRight(e, c);
      this.validateCRLFWithPrevNode(u);
    }
    appendToNode(e, a) {
      this.adjustCarriageReturnFromNext(a, e) && (a += `
`);
      const n = this.shouldCheckCRLF() && this.startWithLF(a) && this.endWithCR(e),
        t = this._buffers[0].buffer.length;
      this._buffers[0].buffer += a;
      const s = createLineStartsFast(a, !1);
      for (let u = 0; u < s.length; u++) s[u] += t;
      if (n) {
        const u = this._buffers[0].lineStarts[this._buffers[0].lineStarts.length - 2];
        this._buffers[0].lineStarts.pop(), this._lastChangeBufferPos = {
          line: this._lastChangeBufferPos.line - 1,
          column: t - u
        };
      }
      this._buffers[0].lineStarts = this._buffers[0].lineStarts.concat(s.slice(1));
      const r = this._buffers[0].lineStarts.length - 1,
        o = this._buffers[0].buffer.length - this._buffers[0].lineStarts[r],
        i = {
          line: r,
          column: o
        },
        l = e.piece.length + a.length,
        m = e.piece.lineFeedCnt,
        d = this.getLineFeedCnt(0, e.piece.start, i),
        c = d - m;
      e.piece = new Piece(e.piece.bufferIndex, e.piece.start, i, d, l), this._lastChangeBufferPos = i, updateTreeMetadata(this, e, a.length, c);
    }
    nodeAt(e) {
      let a = this.root;
      const n = this._searchCache.get(e);
      if (n) return {
        node: n.node,
        nodeStartOffset: n.nodeStartOffset,
        remainder: e - n.nodeStartOffset
      };
      let t = 0;
      for (; a !== SENTINEL;) if (a.size_left > e) a = a.left;else if (a.size_left + a.piece.length >= e) {
        t += a.size_left;
        const s = {
          node: a,
          remainder: e - a.size_left,
          nodeStartOffset: t
        };
        return this._searchCache.set(s), s;
      } else e -= a.size_left + a.piece.length, t += a.size_left + a.piece.length, a = a.right;
      return null;
    }
    nodeAt2(e, a) {
      let n = this.root,
        t = 0;
      for (; n !== SENTINEL;) if (n.left !== SENTINEL && n.lf_left >= e - 1) n = n.left;else if (n.lf_left + n.piece.lineFeedCnt > e - 1) {
        const s = this.getAccumulatedValue(n, e - n.lf_left - 2),
          r = this.getAccumulatedValue(n, e - n.lf_left - 1);
        return t += n.size_left, {
          node: n,
          remainder: Math.min(s + a - 1, r),
          nodeStartOffset: t
        };
      } else if (n.lf_left + n.piece.lineFeedCnt === e - 1) {
        const s = this.getAccumulatedValue(n, e - n.lf_left - 2);
        if (s + a - 1 <= n.piece.length) return {
          node: n,
          remainder: s + a - 1,
          nodeStartOffset: t
        };
        a -= n.piece.length - s;
        break;
      } else e -= n.lf_left + n.piece.lineFeedCnt, t += n.size_left + n.piece.length, n = n.right;
      for (n = n.next(); n !== SENTINEL;) {
        if (n.piece.lineFeedCnt > 0) {
          const s = this.getAccumulatedValue(n, 0),
            r = this.offsetOfNode(n);
          return {
            node: n,
            remainder: Math.min(a - 1, s),
            nodeStartOffset: r
          };
        } else if (n.piece.length >= a - 1) {
          const s = this.offsetOfNode(n);
          return {
            node: n,
            remainder: a - 1,
            nodeStartOffset: s
          };
        } else a -= n.piece.length;
        n = n.next();
      }
      return null;
    }
    nodeCharCodeAt(e, a) {
      if (e.piece.lineFeedCnt < 1) return -1;
      const n = this._buffers[e.piece.bufferIndex],
        t = this.offsetInBuffer(e.piece.bufferIndex, e.piece.start) + a;
      return n.buffer.charCodeAt(t);
    }
    offsetOfNode(e) {
      if (!e) return 0;
      let a = e.size_left;
      for (; e !== this.root;) e.parent.right === e && (a += e.parent.size_left + e.parent.piece.length), e = e.parent;
      return a;
    }
    shouldCheckCRLF() {
      return !(this._EOLNormalized && this._EOL === `
`);
    }
    startWithLF(e) {
      if (typeof e == "string") return e.charCodeAt(0) === 10;
      if (e === SENTINEL || e.piece.lineFeedCnt === 0) return !1;
      const a = e.piece,
        n = this._buffers[a.bufferIndex].lineStarts,
        t = a.start.line,
        s = n[t] + a.start.column;
      return t === n.length - 1 || n[t + 1] > s + 1 ? !1 : this._buffers[a.bufferIndex].buffer.charCodeAt(s) === 10;
    }
    endWithCR(e) {
      return typeof e == "string" ? e.charCodeAt(e.length - 1) === 13 : e === SENTINEL || e.piece.lineFeedCnt === 0 ? !1 : this.nodeCharCodeAt(e, e.piece.length - 1) === 13;
    }
    validateCRLFWithPrevNode(e) {
      if (this.shouldCheckCRLF() && this.startWithLF(e)) {
        const a = e.prev();
        this.endWithCR(a) && this.fixCRLF(a, e);
      }
    }
    validateCRLFWithNextNode(e) {
      if (this.shouldCheckCRLF() && this.endWithCR(e)) {
        const a = e.next();
        this.startWithLF(a) && this.fixCRLF(e, a);
      }
    }
    fixCRLF(e, a) {
      const n = [],
        t = this._buffers[e.piece.bufferIndex].lineStarts;
      let s;
      e.piece.end.column === 0 ? s = {
        line: e.piece.end.line - 1,
        column: t[e.piece.end.line] - t[e.piece.end.line - 1] - 1
      } : s = {
        line: e.piece.end.line,
        column: e.piece.end.column - 1
      };
      const r = e.piece.length - 1,
        o = e.piece.lineFeedCnt - 1;
      e.piece = new Piece(e.piece.bufferIndex, e.piece.start, s, o, r), updateTreeMetadata(this, e, -1, -1), e.piece.length === 0 && n.push(e);
      const i = {
          line: a.piece.start.line + 1,
          column: 0
        },
        l = a.piece.length - 1,
        m = this.getLineFeedCnt(a.piece.bufferIndex, i, a.piece.end);
      a.piece = new Piece(a.piece.bufferIndex, i, a.piece.end, m, l), updateTreeMetadata(this, a, -1, -1), a.piece.length === 0 && n.push(a);
      const d = this.createNewPieces(`\r
`);
      this.rbInsertRight(e, d[0]);
      for (let c = 0; c < n.length; c++) rbDelete(this, n[c]);
    }
    adjustCarriageReturnFromNext(e, a) {
      if (this.shouldCheckCRLF() && this.endWithCR(e)) {
        const n = a.next();
        if (this.startWithLF(n)) {
          if (e += `
`, n.piece.length === 1) rbDelete(this, n);else {
            const t = n.piece,
              s = {
                line: t.start.line + 1,
                column: 0
              },
              r = t.length - 1,
              o = this.getLineFeedCnt(t.bufferIndex, s, t.end);
            n.piece = new Piece(t.bufferIndex, s, t.end, o, r), updateTreeMetadata(this, n, -1, -1);
          }
          return !0;
        }
      }
      return !1;
    }
    iterate(e, a) {
      if (e === SENTINEL) return a(SENTINEL);
      const n = this.iterate(e.left, a);
      return n && a(e) && this.iterate(e.right, a);
    }
    getNodeContent(e) {
      if (e === SENTINEL) return "";
      const a = this._buffers[e.piece.bufferIndex],
        n = e.piece,
        t = this.offsetInBuffer(n.bufferIndex, n.start),
        s = this.offsetInBuffer(n.bufferIndex, n.end);
      return a.buffer.substring(t, s);
    }
    getPieceContent(e) {
      const a = this._buffers[e.bufferIndex],
        n = this.offsetInBuffer(e.bufferIndex, e.start),
        t = this.offsetInBuffer(e.bufferIndex, e.end);
      return a.buffer.substring(n, t);
    }
    rbInsertRight(e, a) {
      const n = new TreeNode(a, 1);
      if (n.left = SENTINEL, n.right = SENTINEL, n.parent = SENTINEL, n.size_left = 0, n.lf_left = 0, this.root === SENTINEL) this.root = n, n.color = 0;else if (e.right === SENTINEL) e.right = n, n.parent = e;else {
        const s = leftest(e.right);
        s.left = n, n.parent = s;
      }
      return fixInsert(this, n), n;
    }
    rbInsertLeft(e, a) {
      const n = new TreeNode(a, 1);
      if (n.left = SENTINEL, n.right = SENTINEL, n.parent = SENTINEL, n.size_left = 0, n.lf_left = 0, this.root === SENTINEL) this.root = n, n.color = 0;else if (e.left === SENTINEL) e.left = n, n.parent = e;else {
        const t = righttest(e.left);
        t.right = n, n.parent = t;
      }
      return fixInsert(this, n), n;
    }
    getContentOfSubTree(e) {
      let a = "";
      return this.iterate(e, n => (a += this.getNodeContent(n), !0)), a;
    }
  };
function countEOL(e) {
  let a = 0,
    n = 0,
    t = 0,
    s = 0;
  for (let r = 0, o = e.length; r < o; r++) {
    const i = e.charCodeAt(r);
    i === CharCode.CarriageReturn ? (a === 0 && (n = r), a++, r + 1 < o && e.charCodeAt(r + 1) === CharCode.LineFeed ? (s |= 2, r++) : s |= 3, t = r + 1) : i === CharCode.LineFeed && (s |= 1, a === 0 && (n = r), a++, t = r + 1);
  }
  return a === 0 && (n = e.length), [a, n, e.length - t, s];
}
var _utf16LE_TextDecoder;
function getUTF16LE_TextDecoder() {
  return _utf16LE_TextDecoder || (_utf16LE_TextDecoder = new TextDecoder("UTF-16LE")), _utf16LE_TextDecoder;
}
function decodeUTF16LE(e, a, n) {
  const t = new Uint16Array(e.buffer, a, n);
  return n > 0 && (t[0] === 65279 || t[0] === 65534) ? compatDecodeUTF16LE(e, a, n) : getUTF16LE_TextDecoder().decode(t);
}
function compatDecodeUTF16LE(e, a, n) {
  const t = [];
  let s = 0;
  for (let r = 0; r < n; r++) {
    const o = readUInt16LE(e, a);
    a += 2, t[s++] = String.fromCharCode(o);
  }
  return t.join("");
}
function escapeNewLine(e) {
  return e.replace(/\n/g, "\\n").replace(/\r/g, "\\r");
}