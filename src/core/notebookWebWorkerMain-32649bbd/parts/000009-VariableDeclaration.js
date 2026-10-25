var Piece = class {
    constructor(e, t, n, i, r) {
      this.bufferIndex = e, this.start = t, this.end = n, this.lineFeedCnt = i, this.length = r;
    }
  },
  StringBuffer = class {
    constructor(e, t) {
      this.buffer = e, this.lineStarts = t;
    }
  },
  PieceTreeSnapshot = class {
    constructor(e, t) {
      this._pieces = [], this._tree = e, this._BOM = t, this._index = 0, e.root !== SENTINEL && e.iterate(e.root, n => (n !== SENTINEL && this._pieces.push(n.piece), !0));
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
      for (let t = this._cache.length - 1; t >= 0; t--) {
        const n = this._cache[t];
        if (n.nodeStartOffset <= e && n.nodeStartOffset + n.node.piece.length >= e) return n;
      }
      return null;
    }
    get2(e) {
      for (let t = this._cache.length - 1; t >= 0; t--) {
        const n = this._cache[t];
        if (n.nodeStartLineNumber && n.nodeStartLineNumber < e && n.nodeStartLineNumber + n.node.piece.lineFeedCnt >= e) return n;
      }
      return null;
    }
    set(e) {
      this._cache.length >= this._limit && this._cache.shift(), this._cache.push(e);
    }
    validate(e) {
      let t = !1;
      const n = this._cache;
      for (let i = 0; i < n.length; i++) {
        const r = n[i];
        if (r.node.parent === null || r.nodeStartOffset >= e) {
          n[i] = null, t = !0;
          continue;
        }
      }
      if (t) {
        const i = [];
        for (const r of n) r !== null && i.push(r);
        this._cache = i;
      }
    }
  },
  PieceTreeBase = class {
    constructor(e, t, n) {
      this.create(e, t, n);
    }
    create(e, t, n) {
      this._buffers = [new StringBuffer("", [0])], this._lastChangeBufferPos = {
        line: 0,
        column: 0
      }, this.root = SENTINEL, this._lineCnt = 1, this._length = 0, this._EOL = t, this._EOLLength = t.length, this._EOLNormalized = n;
      let i = null;
      for (let r = 0, s = e.length; r < s; r++) if (e[r].buffer.length > 0) {
        e[r].lineStarts || (e[r].lineStarts = createLineStartsFast(e[r].buffer));
        const o = new Piece(r + 1, {
          line: 0,
          column: 0
        }, {
          line: e[r].lineStarts.length - 1,
          column: e[r].buffer.length - e[r].lineStarts[e[r].lineStarts.length - 1]
        }, e[r].lineStarts.length - 1, e[r].buffer.length);
        this._buffers.push(e[r]), i = this.rbInsertRight(i, o);
      }
      this._searchCache = new PieceTreeSearchCache(1), this._lastVisitedLine = {
        lineNumber: 0,
        value: ""
      }, this.computeBufferMetadata();
    }
    normalizeEOL(e) {
      const t = AverageBufferSize,
        n = t - Math.floor(t / 3),
        i = n * 2;
      let r = "",
        s = 0;
      const o = [];
      if (this.iterate(this.root, l => {
        const a = this.getNodeContent(l),
          u = a.length;
        if (s <= n || s + u < i) return r += a, s += u, !0;
        const f = r.replace(/\r\n|\r|\n/g, e);
        return o.push(new StringBuffer(f, createLineStartsFast(f))), r = a, s = u, !0;
      }), s > 0) {
        const l = r.replace(/\r\n|\r|\n/g, e);
        o.push(new StringBuffer(l, createLineStartsFast(l)));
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
      let t = 0;
      return this.iterate(this.root, i => {
        if (i === SENTINEL) return !0;
        const r = this.getNodeContent(i),
          s = r.length,
          o = e.nodeAt(t),
          l = e.nodeAt(t + s),
          a = e.getValueInRange2(o, l);
        return t += s, r === a;
      });
    }
    getOffsetAt(e, t) {
      let n = 0,
        i = this.root;
      for (; i !== SENTINEL;) if (i.left !== SENTINEL && i.lf_left + 1 >= e) i = i.left;else if (i.lf_left + i.piece.lineFeedCnt + 1 >= e) {
        n += i.size_left;
        const r = this.getAccumulatedValue(i, e - i.lf_left - 2);
        return n += r + t - 1;
      } else e -= i.lf_left + i.piece.lineFeedCnt, n += i.size_left + i.piece.length, i = i.right;
      return n;
    }
    getPositionAt(e) {
      e = Math.floor(e), e = Math.max(0, e);
      let t = this.root,
        n = 0;
      const i = e;
      for (; t !== SENTINEL;) if (t.size_left !== 0 && t.size_left >= e) t = t.left;else if (t.size_left + t.piece.length >= e) {
        const r = this.getIndexOf(t, e - t.size_left);
        if (n += t.lf_left + r.index, r.index === 0) {
          const s = this.getOffsetAt(n + 1, 1),
            o = i - s;
          return new Position(n + 1, o + 1);
        }
        return new Position(n + 1, r.remainder + 1);
      } else if (e -= t.size_left + t.piece.length, n += t.lf_left + t.piece.lineFeedCnt, t.right === SENTINEL) {
        const r = this.getOffsetAt(n + 1, 1),
          s = i - e - r;
        return new Position(n + 1, s + 1);
      } else t = t.right;
      return new Position(1, 1);
    }
    getValueInRange(e, t) {
      if (e.startLineNumber === e.endLineNumber && e.startColumn === e.endColumn) return "";
      const n = this.nodeAt2(e.startLineNumber, e.startColumn),
        i = this.nodeAt2(e.endLineNumber, e.endColumn),
        r = this.getValueInRange2(n, i);
      return t ? t !== this._EOL || !this._EOLNormalized ? r.replace(/\r\n|\r|\n/g, t) : t === this.getEOL() && this._EOLNormalized ? r : r.replace(/\r\n|\r|\n/g, t) : r;
    }
    getValueInRange2(e, t) {
      if (e.node === t.node) {
        const o = e.node,
          l = this._buffers[o.piece.bufferIndex].buffer,
          a = this.offsetInBuffer(o.piece.bufferIndex, o.piece.start);
        return l.substring(a + e.remainder, a + t.remainder);
      }
      let n = e.node;
      const i = this._buffers[n.piece.bufferIndex].buffer,
        r = this.offsetInBuffer(n.piece.bufferIndex, n.piece.start);
      let s = i.substring(r + e.remainder, r + n.piece.length);
      for (n = n.next(); n !== SENTINEL;) {
        const o = this._buffers[n.piece.bufferIndex].buffer,
          l = this.offsetInBuffer(n.piece.bufferIndex, n.piece.start);
        if (n === t.node) {
          s += o.substring(l, l + t.remainder);
          break;
        } else s += o.substr(l, n.piece.length);
        n = n.next();
      }
      return s;
    }
    getLinesContent() {
      const e = [];
      let t = 0,
        n = "",
        i = !1;
      return this.iterate(this.root, r => {
        if (r === SENTINEL) return !0;
        const s = r.piece;
        let o = s.length;
        if (o === 0) return !0;
        const l = this._buffers[s.bufferIndex].buffer,
          a = this._buffers[s.bufferIndex].lineStarts,
          u = s.start.line,
          f = s.end.line;
        let c = a[u] + s.start.column;
        if (i && (l.charCodeAt(c) === CharCode.LineFeed && (c++, o--), e[t++] = n, n = "", i = !1, o === 0)) return !0;
        if (u === f) return !this._EOLNormalized && l.charCodeAt(c + o - 1) === CharCode.CarriageReturn ? (i = !0, n += l.substr(c, o - 1)) : n += l.substr(c, o), !0;
        n += this._EOLNormalized ? l.substring(c, Math.max(c, a[u + 1] - this._EOLLength)) : l.substring(c, a[u + 1]).replace(/(\r\n|\r|\n)$/, ""), e[t++] = n;
        for (let h = u + 1; h < f; h++) n = this._EOLNormalized ? l.substring(a[h], a[h + 1] - this._EOLLength) : l.substring(a[h], a[h + 1]).replace(/(\r\n|\r|\n)$/, ""), e[t++] = n;
        return !this._EOLNormalized && l.charCodeAt(a[f] + s.end.column - 1) === CharCode.CarriageReturn ? (i = !0, s.end.column === 0 ? t-- : n = l.substr(a[f], s.end.column - 1)) : n = l.substr(a[f], s.end.column), !0;
      }), i && (e[t++] = n, n = ""), e[t++] = n, e;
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
        const t = e.node.next();
        if (!t) return 0;
        const n = this._buffers[t.piece.bufferIndex],
          i = this.offsetInBuffer(t.piece.bufferIndex, t.piece.start);
        return n.buffer.charCodeAt(i);
      } else {
        const t = this._buffers[e.node.piece.bufferIndex],
          i = this.offsetInBuffer(e.node.piece.bufferIndex, e.node.piece.start) + e.remainder;
        return t.buffer.charCodeAt(i);
      }
    }
    getLineCharCode(e, t) {
      const n = this.nodeAt2(e, t + 1);
      return this._getCharCode(n);
    }
    getLineLength(e) {
      if (e === this.getLineCount()) {
        const t = this.getOffsetAt(e, 1);
        return this.getLength() - t;
      }
      return this.getOffsetAt(e + 1, 1) - this.getOffsetAt(e, 1) - this._EOLLength;
    }
    getCharCode(e) {
      const t = this.nodeAt(e);
      return this._getCharCode(t);
    }
    getNearestChunk(e) {
      const t = this.nodeAt(e);
      if (t.remainder === t.node.piece.length) {
        const n = t.node.next();
        if (!n || n === SENTINEL) return "";
        const i = this._buffers[n.piece.bufferIndex],
          r = this.offsetInBuffer(n.piece.bufferIndex, n.piece.start);
        return i.buffer.substring(r, r + n.piece.length);
      } else {
        const n = this._buffers[t.node.piece.bufferIndex],
          i = this.offsetInBuffer(t.node.piece.bufferIndex, t.node.piece.start),
          r = i + t.remainder,
          s = i + t.node.piece.length;
        return n.buffer.substring(r, s);
      }
    }
    findMatchesInNode(e, t, n, i, r, s, o, l, a, u, f) {
      const c = this._buffers[e.piece.bufferIndex],
        h = this.offsetInBuffer(e.piece.bufferIndex, e.piece.start),
        p = this.offsetInBuffer(e.piece.bufferIndex, r),
        m = this.offsetInBuffer(e.piece.bufferIndex, s);
      let g;
      const _ = {
        line: 0,
        column: 0
      };
      let E, d;
      t._wordSeparators ? (E = c.buffer.substring(p, m), d = L => L + p, t.reset(0)) : (E = c.buffer, d = L => L, t.reset(p));
      do if (g = t.next(E), g) {
        if (d(g.index) >= m) return u;
        this.positionInBuffer(e, d(g.index) - h, _);
        const L = this.getLineFeedCnt(e.piece.bufferIndex, r, _),
          O = _.line === r.line ? _.column - r.column + i : _.column + 1,
          b = O + g[0].length;
        if (f[u++] = createFindMatch(new Range(n + L, O, n + L, b), g, l), d(g.index) + g[0].length >= m || u >= a) return u;
      } while (g);
      return u;
    }
    findMatchesLineByLine(e, t, n, i) {
      const r = [];
      let s = 0;
      const o = new Searcher(t.wordSeparators, t.regex);
      let l = this.nodeAt2(e.startLineNumber, e.startColumn);
      if (l === null) return [];
      const a = this.nodeAt2(e.endLineNumber, e.endColumn);
      if (a === null) return [];
      let u = this.positionInBuffer(l.node, l.remainder);
      const f = this.positionInBuffer(a.node, a.remainder);
      if (l.node === a.node) return this.findMatchesInNode(l.node, o, e.startLineNumber, e.startColumn, u, f, t, n, i, s, r), r;
      let c = e.startLineNumber,
        h = l.node;
      for (; h !== a.node;) {
        const m = this.getLineFeedCnt(h.piece.bufferIndex, u, h.piece.end);
        if (m >= 1) {
          const _ = this._buffers[h.piece.bufferIndex].lineStarts,
            E = this.offsetInBuffer(h.piece.bufferIndex, h.piece.start),
            d = _[u.line + m],
            L = c === e.startLineNumber ? e.startColumn : 1;
          if (s = this.findMatchesInNode(h, o, c, L, u, this.positionInBuffer(h, d - E), t, n, i, s, r), s >= i) return r;
          c += m;
        }
        const g = c === e.startLineNumber ? e.startColumn - 1 : 0;
        if (c === e.endLineNumber) {
          const _ = this.getLineContent(c).substring(g, e.endColumn - 1);
          return s = this._findMatchesInLine(t, o, _, e.endLineNumber, g, s, r, n, i), r;
        }
        if (s = this._findMatchesInLine(t, o, this.getLineContent(c).substr(g), c, g, s, r, n, i), s >= i) return r;
        c++, l = this.nodeAt2(c, 1), h = l.node, u = this.positionInBuffer(l.node, l.remainder);
      }
      if (c === e.endLineNumber) {
        const m = c === e.startLineNumber ? e.startColumn - 1 : 0,
          g = this.getLineContent(c).substring(m, e.endColumn - 1);
        return s = this._findMatchesInLine(t, o, g, e.endLineNumber, m, s, r, n, i), r;
      }
      const p = c === e.startLineNumber ? e.startColumn : 1;
      return s = this.findMatchesInNode(a.node, o, c, p, u, f, t, n, i, s, r), r;
    }
    _findMatchesInLine(e, t, n, i, r, s, o, l, a) {
      const u = e.wordSeparators;
      if (!l && e.simpleSearch) {
        const c = e.simpleSearch,
          h = c.length,
          p = n.length;
        let m = -h;
        for (; (m = n.indexOf(c, m + h)) !== -1;) if ((!u || isValidMatch(u, n, p, m, h)) && (o[s++] = new FindMatch(new Range(i, m + 1 + r, i, m + 1 + h + r), null), s >= a)) return s;
        return s;
      }
      let f;
      t.reset(0);
      do if (f = t.next(n), f && (o[s++] = createFindMatch(new Range(i, f.index + 1 + r, i, f.index + 1 + f[0].length + r), f, l), s >= a)) return s; while (f);
      return s;
    }
    insert(e, t, n = !1) {
      if (this._EOLNormalized = this._EOLNormalized && n, this._lastVisitedLine.lineNumber = 0, this._lastVisitedLine.value = "", this.root !== SENTINEL) {
        const {
            node: i,
            remainder: r,
            nodeStartOffset: s
          } = this.nodeAt(e),
          o = i.piece,
          l = o.bufferIndex,
          a = this.positionInBuffer(i, r);
        if (i.piece.bufferIndex === 0 && o.end.line === this._lastChangeBufferPos.line && o.end.column === this._lastChangeBufferPos.column && s + o.length === e && t.length < AverageBufferSize) {
          this.appendToNode(i, t), this.computeBufferMetadata();
          return;
        }
        if (s === e) this.insertContentToNodeLeft(t, i), this._searchCache.validate(e);else if (s + i.piece.length > e) {
          const u = [];
          let f = new Piece(o.bufferIndex, a, o.end, this.getLineFeedCnt(o.bufferIndex, a, o.end), this.offsetInBuffer(l, o.end) - this.offsetInBuffer(l, a));
          if (this.shouldCheckCRLF() && this.endWithCR(t) && this.nodeCharCodeAt(i, r) === 10) {
            const m = {
              line: f.start.line + 1,
              column: 0
            };
            f = new Piece(f.bufferIndex, m, f.end, this.getLineFeedCnt(f.bufferIndex, m, f.end), f.length - 1), t += `
`;
          }
          if (this.shouldCheckCRLF() && this.startWithLF(t)) {
            if (this.nodeCharCodeAt(i, r - 1) === 13) {
              const m = this.positionInBuffer(i, r - 1);
              this.deleteNodeTail(i, m), t = "\r" + t, i.piece.length === 0 && u.push(i);
            } else this.deleteNodeTail(i, a);
          } else this.deleteNodeTail(i, a);
          const c = this.createNewPieces(t);
          f.length > 0 && this.rbInsertRight(i, f);
          let h = i;
          for (let p = 0; p < c.length; p++) h = this.rbInsertRight(h, c[p]);
          this.deleteNodes(u);
        } else this.insertContentToNodeRight(t, i);
      } else {
        const i = this.createNewPieces(t);
        let r = this.rbInsertLeft(null, i[0]);
        for (let s = 1; s < i.length; s++) r = this.rbInsertRight(r, i[s]);
      }
      this.computeBufferMetadata();
    }
    delete(e, t) {
      if (this._lastVisitedLine.lineNumber = 0, this._lastVisitedLine.value = "", t <= 0 || this.root === SENTINEL) return;
      const n = this.nodeAt(e),
        i = this.nodeAt(e + t),
        r = n.node,
        s = i.node;
      if (r === s) {
        const c = this.positionInBuffer(r, n.remainder),
          h = this.positionInBuffer(r, i.remainder);
        if (n.nodeStartOffset === e) {
          if (t === r.piece.length) {
            const p = r.next();
            rbDelete(this, r), this.validateCRLFWithPrevNode(p), this.computeBufferMetadata();
            return;
          }
          this.deleteNodeHead(r, h), this._searchCache.validate(e), this.validateCRLFWithPrevNode(r), this.computeBufferMetadata();
          return;
        }
        if (n.nodeStartOffset + r.piece.length === e + t) {
          this.deleteNodeTail(r, c), this.validateCRLFWithNextNode(r), this.computeBufferMetadata();
          return;
        }
        this.shrinkNode(r, c, h), this.computeBufferMetadata();
        return;
      }
      const o = [],
        l = this.positionInBuffer(r, n.remainder);
      this.deleteNodeTail(r, l), this._searchCache.validate(e), r.piece.length === 0 && o.push(r);
      const a = this.positionInBuffer(s, i.remainder);
      this.deleteNodeHead(s, a), s.piece.length === 0 && o.push(s);
      const u = r.next();
      for (let c = u; c !== SENTINEL && c !== s; c = c.next()) o.push(c);
      const f = r.piece.length === 0 ? r.prev() : r;
      this.deleteNodes(o), this.validateCRLFWithNextNode(f), this.computeBufferMetadata();
    }
    insertContentToNodeLeft(e, t) {
      const n = [];
      if (this.shouldCheckCRLF() && this.endWithCR(e) && this.startWithLF(t)) {
        const s = t.piece,
          o = {
            line: s.start.line + 1,
            column: 0
          },
          l = new Piece(s.bufferIndex, o, s.end, this.getLineFeedCnt(s.bufferIndex, o, s.end), s.length - 1);
        t.piece = l, e += `
`, updateTreeMetadata(this, t, -1, -1), t.piece.length === 0 && n.push(t);
      }
      const i = this.createNewPieces(e);
      let r = this.rbInsertLeft(t, i[i.length - 1]);
      for (let s = i.length - 2; s >= 0; s--) r = this.rbInsertLeft(r, i[s]);
      this.validateCRLFWithPrevNode(r), this.deleteNodes(n);
    }
    insertContentToNodeRight(e, t) {
      this.adjustCarriageReturnFromNext(e, t) && (e += `
`);
      const n = this.createNewPieces(e),
        i = this.rbInsertRight(t, n[0]);
      let r = i;
      for (let s = 1; s < n.length; s++) r = this.rbInsertRight(r, n[s]);
      this.validateCRLFWithPrevNode(i);
    }
    positionInBuffer(e, t, n) {
      const i = e.piece,
        r = e.piece.bufferIndex,
        s = this._buffers[r].lineStarts,
        l = s[i.start.line] + i.start.column + t;
      let a = i.start.line,
        u = i.end.line,
        f = 0,
        c = 0,
        h = 0;
      for (; a <= u && (f = a + (u - a) / 2 | 0, h = s[f], f !== u);) if (c = s[f + 1], l < h) u = f - 1;else if (l >= c) a = f + 1;else break;
      return n ? (n.line = f, n.column = l - h, null) : {
        line: f,
        column: l - h
      };
    }
    getLineFeedCnt(e, t, n) {
      if (n.column === 0) return n.line - t.line;
      const i = this._buffers[e].lineStarts;
      if (n.line === i.length - 1) return n.line - t.line;
      const r = i[n.line + 1],
        s = i[n.line] + n.column;
      if (r > s + 1) return n.line - t.line;
      const o = s - 1;
      return this._buffers[e].buffer.charCodeAt(o) === 13 ? n.line - t.line + 1 : n.line - t.line;
    }
    offsetInBuffer(e, t) {
      return this._buffers[e].lineStarts[t.line] + t.column;
    }
    deleteNodes(e) {
      for (let t = 0; t < e.length; t++) rbDelete(this, e[t]);
    }
    createNewPieces(e) {
      if (e.length > AverageBufferSize) {
        const u = [];
        for (; e.length > AverageBufferSize;) {
          const c = e.charCodeAt(AverageBufferSize - 1);
          let h;
          c === CharCode.CarriageReturn || c >= 55296 && c <= 56319 ? (h = e.substring(0, AverageBufferSize - 1), e = e.substring(AverageBufferSize - 1)) : (h = e.substring(0, AverageBufferSize), e = e.substring(AverageBufferSize));
          const p = createLineStartsFast(h);
          u.push(new Piece(this._buffers.length, {
            line: 0,
            column: 0
          }, {
            line: p.length - 1,
            column: h.length - p[p.length - 1]
          }, p.length - 1, h.length)), this._buffers.push(new StringBuffer(h, p));
        }
        const f = createLineStartsFast(e);
        return u.push(new Piece(this._buffers.length, {
          line: 0,
          column: 0
        }, {
          line: f.length - 1,
          column: e.length - f[f.length - 1]
        }, f.length - 1, e.length)), this._buffers.push(new StringBuffer(e, f)), u;
      }
      let t = this._buffers[0].buffer.length;
      const n = createLineStartsFast(e, !1);
      let i = this._lastChangeBufferPos;
      if (this._buffers[0].lineStarts[this._buffers[0].lineStarts.length - 1] === t && t !== 0 && this.startWithLF(e) && this.endWithCR(this._buffers[0].buffer)) {
        this._lastChangeBufferPos = {
          line: this._lastChangeBufferPos.line,
          column: this._lastChangeBufferPos.column + 1
        }, i = this._lastChangeBufferPos;
        for (let u = 0; u < n.length; u++) n[u] += t + 1;
        this._buffers[0].lineStarts = this._buffers[0].lineStarts.concat(n.slice(1)), this._buffers[0].buffer += "_" + e, t += 1;
      } else {
        if (t !== 0) for (let u = 0; u < n.length; u++) n[u] += t;
        this._buffers[0].lineStarts = this._buffers[0].lineStarts.concat(n.slice(1)), this._buffers[0].buffer += e;
      }
      const r = this._buffers[0].buffer.length,
        s = this._buffers[0].lineStarts.length - 1,
        o = r - this._buffers[0].lineStarts[s],
        l = {
          line: s,
          column: o
        },
        a = new Piece(0, i, l, this.getLineFeedCnt(0, i, l), r - t);
      return this._lastChangeBufferPos = l, [a];
    }
    getLinesRawContent() {
      return this.getContentOfSubTree(this.root);
    }
    getLineRawContent(e, t = 0) {
      let n = this.root,
        i = "";
      const r = this._searchCache.get2(e);
      if (r) {
        n = r.node;
        const s = this.getAccumulatedValue(n, e - r.nodeStartLineNumber - 1),
          o = this._buffers[n.piece.bufferIndex].buffer,
          l = this.offsetInBuffer(n.piece.bufferIndex, n.piece.start);
        if (r.nodeStartLineNumber + n.piece.lineFeedCnt === e) i = o.substring(l + s, l + n.piece.length);else {
          const a = this.getAccumulatedValue(n, e - r.nodeStartLineNumber);
          return o.substring(l + s, l + a - t);
        }
      } else {
        let s = 0;
        const o = e;
        for (; n !== SENTINEL;) if (n.left !== SENTINEL && n.lf_left >= e - 1) n = n.left;else if (n.lf_left + n.piece.lineFeedCnt > e - 1) {
          const l = this.getAccumulatedValue(n, e - n.lf_left - 2),
            a = this.getAccumulatedValue(n, e - n.lf_left - 1),
            u = this._buffers[n.piece.bufferIndex].buffer,
            f = this.offsetInBuffer(n.piece.bufferIndex, n.piece.start);
          return s += n.size_left, this._searchCache.set({
            node: n,
            nodeStartOffset: s,
            nodeStartLineNumber: o - (e - 1 - n.lf_left)
          }), u.substring(f + l, f + a - t);
        } else if (n.lf_left + n.piece.lineFeedCnt === e - 1) {
          const l = this.getAccumulatedValue(n, e - n.lf_left - 2),
            a = this._buffers[n.piece.bufferIndex].buffer,
            u = this.offsetInBuffer(n.piece.bufferIndex, n.piece.start);
          i = a.substring(u + l, u + n.piece.length);
          break;
        } else e -= n.lf_left + n.piece.lineFeedCnt, s += n.size_left + n.piece.length, n = n.right;
      }
      for (n = n.next(); n !== SENTINEL;) {
        const s = this._buffers[n.piece.bufferIndex].buffer;
        if (n.piece.lineFeedCnt > 0) {
          const o = this.getAccumulatedValue(n, 0),
            l = this.offsetInBuffer(n.piece.bufferIndex, n.piece.start);
          return i += s.substring(l, l + o - t), i;
        } else {
          const o = this.offsetInBuffer(n.piece.bufferIndex, n.piece.start);
          i += s.substr(o, n.piece.length);
        }
        n = n.next();
      }
      return i;
    }
    computeBufferMetadata() {
      let e = this.root,
        t = 1,
        n = 0;
      for (; e !== SENTINEL;) t += e.lf_left + e.piece.lineFeedCnt, n += e.size_left + e.piece.length, e = e.right;
      this._lineCnt = t, this._length = n, this._searchCache.validate(this._length);
    }
    getIndexOf(e, t) {
      const n = e.piece,
        i = this.positionInBuffer(e, t),
        r = i.line - n.start.line;
      if (this.offsetInBuffer(n.bufferIndex, n.end) - this.offsetInBuffer(n.bufferIndex, n.start) === t) {
        const s = this.getLineFeedCnt(e.piece.bufferIndex, n.start, i);
        if (s !== r) return {
          index: s,
          remainder: 0
        };
      }
      return {
        index: r,
        remainder: i.column
      };
    }
    getAccumulatedValue(e, t) {
      if (t < 0) return 0;
      const n = e.piece,
        i = this._buffers[n.bufferIndex].lineStarts,
        r = n.start.line + t + 1;
      return r > n.end.line ? i[n.end.line] + n.end.column - i[n.start.line] - n.start.column : i[r] - i[n.start.line] - n.start.column;
    }
    deleteNodeTail(e, t) {
      const n = e.piece,
        i = n.lineFeedCnt,
        r = this.offsetInBuffer(n.bufferIndex, n.end),
        s = t,
        o = this.offsetInBuffer(n.bufferIndex, s),
        l = this.getLineFeedCnt(n.bufferIndex, n.start, s),
        a = l - i,
        u = o - r,
        f = n.length + u;
      e.piece = new Piece(n.bufferIndex, n.start, s, l, f), updateTreeMetadata(this, e, u, a);
    }
    deleteNodeHead(e, t) {
      const n = e.piece,
        i = n.lineFeedCnt,
        r = this.offsetInBuffer(n.bufferIndex, n.start),
        s = t,
        o = this.getLineFeedCnt(n.bufferIndex, s, n.end),
        l = this.offsetInBuffer(n.bufferIndex, s),
        a = o - i,
        u = r - l,
        f = n.length + u;
      e.piece = new Piece(n.bufferIndex, s, n.end, o, f), updateTreeMetadata(this, e, u, a);
    }
    shrinkNode(e, t, n) {
      const i = e.piece,
        r = i.start,
        s = i.end,
        o = i.length,
        l = i.lineFeedCnt,
        a = t,
        u = this.getLineFeedCnt(i.bufferIndex, i.start, a),
        f = this.offsetInBuffer(i.bufferIndex, t) - this.offsetInBuffer(i.bufferIndex, r);
      e.piece = new Piece(i.bufferIndex, i.start, a, u, f), updateTreeMetadata(this, e, f - o, u - l);
      const c = new Piece(i.bufferIndex, n, s, this.getLineFeedCnt(i.bufferIndex, n, s), this.offsetInBuffer(i.bufferIndex, s) - this.offsetInBuffer(i.bufferIndex, n)),
        h = this.rbInsertRight(e, c);
      this.validateCRLFWithPrevNode(h);
    }
    appendToNode(e, t) {
      this.adjustCarriageReturnFromNext(t, e) && (t += `
`);
      const n = this.shouldCheckCRLF() && this.startWithLF(t) && this.endWithCR(e),
        i = this._buffers[0].buffer.length;
      this._buffers[0].buffer += t;
      const r = createLineStartsFast(t, !1);
      for (let h = 0; h < r.length; h++) r[h] += i;
      if (n) {
        const h = this._buffers[0].lineStarts[this._buffers[0].lineStarts.length - 2];
        this._buffers[0].lineStarts.pop(), this._lastChangeBufferPos = {
          line: this._lastChangeBufferPos.line - 1,
          column: i - h
        };
      }
      this._buffers[0].lineStarts = this._buffers[0].lineStarts.concat(r.slice(1));
      const s = this._buffers[0].lineStarts.length - 1,
        o = this._buffers[0].buffer.length - this._buffers[0].lineStarts[s],
        l = {
          line: s,
          column: o
        },
        a = e.piece.length + t.length,
        u = e.piece.lineFeedCnt,
        f = this.getLineFeedCnt(0, e.piece.start, l),
        c = f - u;
      e.piece = new Piece(e.piece.bufferIndex, e.piece.start, l, f, a), this._lastChangeBufferPos = l, updateTreeMetadata(this, e, t.length, c);
    }
    nodeAt(e) {
      let t = this.root;
      const n = this._searchCache.get(e);
      if (n) return {
        node: n.node,
        nodeStartOffset: n.nodeStartOffset,
        remainder: e - n.nodeStartOffset
      };
      let i = 0;
      for (; t !== SENTINEL;) if (t.size_left > e) t = t.left;else if (t.size_left + t.piece.length >= e) {
        i += t.size_left;
        const r = {
          node: t,
          remainder: e - t.size_left,
          nodeStartOffset: i
        };
        return this._searchCache.set(r), r;
      } else e -= t.size_left + t.piece.length, i += t.size_left + t.piece.length, t = t.right;
      return null;
    }
    nodeAt2(e, t) {
      let n = this.root,
        i = 0;
      for (; n !== SENTINEL;) if (n.left !== SENTINEL && n.lf_left >= e - 1) n = n.left;else if (n.lf_left + n.piece.lineFeedCnt > e - 1) {
        const r = this.getAccumulatedValue(n, e - n.lf_left - 2),
          s = this.getAccumulatedValue(n, e - n.lf_left - 1);
        return i += n.size_left, {
          node: n,
          remainder: Math.min(r + t - 1, s),
          nodeStartOffset: i
        };
      } else if (n.lf_left + n.piece.lineFeedCnt === e - 1) {
        const r = this.getAccumulatedValue(n, e - n.lf_left - 2);
        if (r + t - 1 <= n.piece.length) return {
          node: n,
          remainder: r + t - 1,
          nodeStartOffset: i
        };
        t -= n.piece.length - r;
        break;
      } else e -= n.lf_left + n.piece.lineFeedCnt, i += n.size_left + n.piece.length, n = n.right;
      for (n = n.next(); n !== SENTINEL;) {
        if (n.piece.lineFeedCnt > 0) {
          const r = this.getAccumulatedValue(n, 0),
            s = this.offsetOfNode(n);
          return {
            node: n,
            remainder: Math.min(t - 1, r),
            nodeStartOffset: s
          };
        } else if (n.piece.length >= t - 1) {
          const r = this.offsetOfNode(n);
          return {
            node: n,
            remainder: t - 1,
            nodeStartOffset: r
          };
        } else t -= n.piece.length;
        n = n.next();
      }
      return null;
    }
    nodeCharCodeAt(e, t) {
      if (e.piece.lineFeedCnt < 1) return -1;
      const n = this._buffers[e.piece.bufferIndex],
        i = this.offsetInBuffer(e.piece.bufferIndex, e.piece.start) + t;
      return n.buffer.charCodeAt(i);
    }
    offsetOfNode(e) {
      if (!e) return 0;
      let t = e.size_left;
      for (; e !== this.root;) e.parent.right === e && (t += e.parent.size_left + e.parent.piece.length), e = e.parent;
      return t;
    }
    shouldCheckCRLF() {
      return !(this._EOLNormalized && this._EOL === `
`);
    }
    startWithLF(e) {
      if (typeof e == "string") return e.charCodeAt(0) === 10;
      if (e === SENTINEL || e.piece.lineFeedCnt === 0) return !1;
      const t = e.piece,
        n = this._buffers[t.bufferIndex].lineStarts,
        i = t.start.line,
        r = n[i] + t.start.column;
      return i === n.length - 1 || n[i + 1] > r + 1 ? !1 : this._buffers[t.bufferIndex].buffer.charCodeAt(r) === 10;
    }
    endWithCR(e) {
      return typeof e == "string" ? e.charCodeAt(e.length - 1) === 13 : e === SENTINEL || e.piece.lineFeedCnt === 0 ? !1 : this.nodeCharCodeAt(e, e.piece.length - 1) === 13;
    }
    validateCRLFWithPrevNode(e) {
      if (this.shouldCheckCRLF() && this.startWithLF(e)) {
        const t = e.prev();
        this.endWithCR(t) && this.fixCRLF(t, e);
      }
    }
    validateCRLFWithNextNode(e) {
      if (this.shouldCheckCRLF() && this.endWithCR(e)) {
        const t = e.next();
        this.startWithLF(t) && this.fixCRLF(e, t);
      }
    }
    fixCRLF(e, t) {
      const n = [],
        i = this._buffers[e.piece.bufferIndex].lineStarts;
      let r;
      e.piece.end.column === 0 ? r = {
        line: e.piece.end.line - 1,
        column: i[e.piece.end.line] - i[e.piece.end.line - 1] - 1
      } : r = {
        line: e.piece.end.line,
        column: e.piece.end.column - 1
      };
      const s = e.piece.length - 1,
        o = e.piece.lineFeedCnt - 1;
      e.piece = new Piece(e.piece.bufferIndex, e.piece.start, r, o, s), updateTreeMetadata(this, e, -1, -1), e.piece.length === 0 && n.push(e);
      const l = {
          line: t.piece.start.line + 1,
          column: 0
        },
        a = t.piece.length - 1,
        u = this.getLineFeedCnt(t.piece.bufferIndex, l, t.piece.end);
      t.piece = new Piece(t.piece.bufferIndex, l, t.piece.end, u, a), updateTreeMetadata(this, t, -1, -1), t.piece.length === 0 && n.push(t);
      const f = this.createNewPieces(`\r
`);
      this.rbInsertRight(e, f[0]);
      for (let c = 0; c < n.length; c++) rbDelete(this, n[c]);
    }
    adjustCarriageReturnFromNext(e, t) {
      if (this.shouldCheckCRLF() && this.endWithCR(e)) {
        const n = t.next();
        if (this.startWithLF(n)) {
          if (e += `
`, n.piece.length === 1) rbDelete(this, n);else {
            const i = n.piece,
              r = {
                line: i.start.line + 1,
                column: 0
              },
              s = i.length - 1,
              o = this.getLineFeedCnt(i.bufferIndex, r, i.end);
            n.piece = new Piece(i.bufferIndex, r, i.end, o, s), updateTreeMetadata(this, n, -1, -1);
          }
          return !0;
        }
      }
      return !1;
    }
    iterate(e, t) {
      if (e === SENTINEL) return t(SENTINEL);
      const n = this.iterate(e.left, t);
      return n && t(e) && this.iterate(e.right, t);
    }
    getNodeContent(e) {
      if (e === SENTINEL) return "";
      const t = this._buffers[e.piece.bufferIndex],
        n = e.piece,
        i = this.offsetInBuffer(n.bufferIndex, n.start),
        r = this.offsetInBuffer(n.bufferIndex, n.end);
      return t.buffer.substring(i, r);
    }
    getPieceContent(e) {
      const t = this._buffers[e.bufferIndex],
        n = this.offsetInBuffer(e.bufferIndex, e.start),
        i = this.offsetInBuffer(e.bufferIndex, e.end);
      return t.buffer.substring(n, i);
    }
    rbInsertRight(e, t) {
      const n = new TreeNode(t, 1);
      if (n.left = SENTINEL, n.right = SENTINEL, n.parent = SENTINEL, n.size_left = 0, n.lf_left = 0, this.root === SENTINEL) this.root = n, n.color = 0;else if (e.right === SENTINEL) e.right = n, n.parent = e;else {
        const r = leftest(e.right);
        r.left = n, n.parent = r;
      }
      return fixInsert(this, n), n;
    }
    rbInsertLeft(e, t) {
      const n = new TreeNode(t, 1);
      if (n.left = SENTINEL, n.right = SENTINEL, n.parent = SENTINEL, n.size_left = 0, n.lf_left = 0, this.root === SENTINEL) this.root = n, n.color = 0;else if (e.left === SENTINEL) e.left = n, n.parent = e;else {
        const i = righttest(e.left);
        i.right = n, n.parent = i;
      }
      return fixInsert(this, n), n;
    }
    getContentOfSubTree(e) {
      let t = "";
      return this.iterate(e, n => (t += this.getNodeContent(n), !0)), t;
    }
  };
function countEOL(e) {
  let t = 0,
    n = 0,
    i = 0,
    r = 0;
  for (let s = 0, o = e.length; s < o; s++) {
    const l = e.charCodeAt(s);
    l === CharCode.CarriageReturn ? (t === 0 && (n = s), t++, s + 1 < o && e.charCodeAt(s + 1) === CharCode.LineFeed ? (r |= 2, s++) : r |= 3, i = s + 1) : l === CharCode.LineFeed && (r |= 1, t === 0 && (n = s), t++, i = s + 1);
  }
  return t === 0 && (n = e.length), [t, n, e.length - i, r];
}
var _utf16LE_TextDecoder;
function getUTF16LE_TextDecoder() {
  return _utf16LE_TextDecoder || (_utf16LE_TextDecoder = new TextDecoder("UTF-16LE")), _utf16LE_TextDecoder;
}
function decodeUTF16LE(e, t, n) {
  const i = new Uint16Array(e.buffer, t, n);
  return n > 0 && (i[0] === 65279 || i[0] === 65534) ? compatDecodeUTF16LE(e, t, n) : getUTF16LE_TextDecoder().decode(i);
}
function compatDecodeUTF16LE(e, t, n) {
  const i = [];
  let r = 0;
  for (let s = 0; s < n; s++) {
    const o = readUInt16LE(e, t);
    t += 2, i[r++] = String.fromCharCode(o);
  }
  return i.join("");
}
function escapeNewLine(e) {
  return e.replace(/\n/g, "\\n").replace(/\r/g, "\\r");
}