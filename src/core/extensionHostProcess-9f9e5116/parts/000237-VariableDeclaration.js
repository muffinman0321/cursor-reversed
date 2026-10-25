var Gt = class {
    constructor(e, n, a, r, s) {
      this.bufferIndex = e, this.start = n, this.end = a, this.lineFeedCnt = r, this.length = s;
    }
  },
  lc = class {
    constructor(e, n) {
      this.buffer = e, this.lineStarts = n;
    }
  },
  Nlt = class {
    constructor(e, n) {
      this._pieces = [], this._tree = e, this._BOM = n, this._index = 0, e.root !== Oe && e.iterate(e.root, a => (a !== Oe && this._pieces.push(a.piece), !0));
    }
    read() {
      return this._pieces.length === 0 ? this._index === 0 ? (this._index++, this._BOM) : null : this._index > this._pieces.length - 1 ? null : this._index === 0 ? this._BOM + this._tree.getPieceContent(this._pieces[this._index++]) : this._tree.getPieceContent(this._pieces[this._index++]);
    }
  },
  Mlt = class {
    constructor(e) {
      this._limit = e, this._cache = [];
    }
    get(e) {
      for (let n = this._cache.length - 1; n >= 0; n--) {
        const a = this._cache[n];
        if (a.nodeStartOffset <= e && a.nodeStartOffset + a.node.piece.length >= e) return a;
      }
      return null;
    }
    get2(e) {
      for (let n = this._cache.length - 1; n >= 0; n--) {
        const a = this._cache[n];
        if (a.nodeStartLineNumber && a.nodeStartLineNumber < e && a.nodeStartLineNumber + a.node.piece.lineFeedCnt >= e) return a;
      }
      return null;
    }
    set(e) {
      this._cache.length >= this._limit && this._cache.shift(), this._cache.push(e);
    }
    validate(e) {
      let n = !1;
      const a = this._cache;
      for (let r = 0; r < a.length; r++) {
        const s = a[r];
        if (s.node.parent === null || s.nodeStartOffset >= e) {
          a[r] = null, n = !0;
          continue;
        }
      }
      if (n) {
        const r = [];
        for (const s of a) s !== null && r.push(s);
        this._cache = r;
      }
    }
  },
  Olt = class {
    constructor(e, n, a) {
      this.create(e, n, a);
    }
    create(e, n, a) {
      this._buffers = [new lc("", [0])], this._lastChangeBufferPos = {
        line: 0,
        column: 0
      }, this.root = Oe, this._lineCnt = 1, this._length = 0, this._EOL = n, this._EOLLength = n.length, this._EOLNormalized = a;
      let r = null;
      for (let s = 0, o = e.length; s < o; s++) if (e[s].buffer.length > 0) {
        e[s].lineStarts || (e[s].lineStarts = ei(e[s].buffer));
        const i = new Gt(s + 1, {
          line: 0,
          column: 0
        }, {
          line: e[s].lineStarts.length - 1,
          column: e[s].buffer.length - e[s].lineStarts[e[s].lineStarts.length - 1]
        }, e[s].lineStarts.length - 1, e[s].buffer.length);
        this._buffers.push(e[s]), r = this.rbInsertRight(r, i);
      }
      this._searchCache = new Mlt(1), this._lastVisitedLine = {
        lineNumber: 0,
        value: ""
      }, this.computeBufferMetadata();
    }
    normalizeEOL(e) {
      const n = Zo,
        a = n - Math.floor(n / 3),
        r = a * 2;
      let s = "",
        o = 0;
      const i = [];
      if (this.iterate(this.root, l => {
        const m = this.getNodeContent(l),
          d = m.length;
        if (o <= a || o + d < r) return s += m, o += d, !0;
        const u = s.replace(/\r\n|\r|\n/g, e);
        return i.push(new lc(u, ei(u))), s = m, o = d, !0;
      }), o > 0) {
        const l = s.replace(/\r\n|\r|\n/g, e);
        i.push(new lc(l, ei(l)));
      }
      this.create(i, e, !0);
    }
    getEOL() {
      return this._EOL;
    }
    setEOL(e) {
      this._EOL = e, this._EOLLength = this._EOL.length, this.normalizeEOL(e);
    }
    createSnapshot(e) {
      return new Nlt(this, e);
    }
    equal(e) {
      if (this.getLength() !== e.getLength() || this.getLineCount() !== e.getLineCount()) return !1;
      let n = 0;
      return this.iterate(this.root, r => {
        if (r === Oe) return !0;
        const s = this.getNodeContent(r),
          o = s.length,
          i = e.nodeAt(n),
          l = e.nodeAt(n + o),
          m = e.getValueInRange2(i, l);
        return n += o, s === m;
      });
    }
    getOffsetAt(e, n) {
      let a = 0,
        r = this.root;
      for (; r !== Oe;) if (r.left !== Oe && r.lf_left + 1 >= e) r = r.left;else if (r.lf_left + r.piece.lineFeedCnt + 1 >= e) {
        a += r.size_left;
        const s = this.getAccumulatedValue(r, e - r.lf_left - 2);
        return a += s + n - 1;
      } else e -= r.lf_left + r.piece.lineFeedCnt, a += r.size_left + r.piece.length, r = r.right;
      return a;
    }
    getPositionAt(e) {
      e = Math.floor(e), e = Math.max(0, e);
      let n = this.root,
        a = 0;
      const r = e;
      for (; n !== Oe;) if (n.size_left !== 0 && n.size_left >= e) n = n.left;else if (n.size_left + n.piece.length >= e) {
        const s = this.getIndexOf(n, e - n.size_left);
        if (a += n.lf_left + s.index, s.index === 0) {
          const o = this.getOffsetAt(a + 1, 1),
            i = r - o;
          return new mr(a + 1, i + 1);
        }
        return new mr(a + 1, s.remainder + 1);
      } else if (e -= n.size_left + n.piece.length, a += n.lf_left + n.piece.lineFeedCnt, n.right === Oe) {
        const s = this.getOffsetAt(a + 1, 1),
          o = r - e - s;
        return new mr(a + 1, o + 1);
      } else n = n.right;
      return new mr(1, 1);
    }
    getValueInRange(e, n) {
      if (e.startLineNumber === e.endLineNumber && e.startColumn === e.endColumn) return "";
      const a = this.nodeAt2(e.startLineNumber, e.startColumn),
        r = this.nodeAt2(e.endLineNumber, e.endColumn),
        s = this.getValueInRange2(a, r);
      return n ? n !== this._EOL || !this._EOLNormalized ? s.replace(/\r\n|\r|\n/g, n) : n === this.getEOL() && this._EOLNormalized ? s : s.replace(/\r\n|\r|\n/g, n) : s;
    }
    getValueInRange2(e, n) {
      if (e.node === n.node) {
        const i = e.node,
          l = this._buffers[i.piece.bufferIndex].buffer,
          m = this.offsetInBuffer(i.piece.bufferIndex, i.piece.start);
        return l.substring(m + e.remainder, m + n.remainder);
      }
      let a = e.node;
      const r = this._buffers[a.piece.bufferIndex].buffer,
        s = this.offsetInBuffer(a.piece.bufferIndex, a.piece.start);
      let o = r.substring(s + e.remainder, s + a.piece.length);
      for (a = a.next(); a !== Oe;) {
        const i = this._buffers[a.piece.bufferIndex].buffer,
          l = this.offsetInBuffer(a.piece.bufferIndex, a.piece.start);
        if (a === n.node) {
          o += i.substring(l, l + n.remainder);
          break;
        } else o += i.substr(l, a.piece.length);
        a = a.next();
      }
      return o;
    }
    getLinesContent() {
      const e = [];
      let n = 0,
        a = "",
        r = !1;
      return this.iterate(this.root, s => {
        if (s === Oe) return !0;
        const o = s.piece;
        let i = o.length;
        if (i === 0) return !0;
        const l = this._buffers[o.bufferIndex].buffer,
          m = this._buffers[o.bufferIndex].lineStarts,
          d = o.start.line,
          u = o.end.line;
        let p = m[d] + o.start.column;
        if (r && (l.charCodeAt(p) === te.LineFeed && (p++, i--), e[n++] = a, a = "", r = !1, i === 0)) return !0;
        if (d === u) return !this._EOLNormalized && l.charCodeAt(p + i - 1) === te.CarriageReturn ? (r = !0, a += l.substr(p, i - 1)) : a += l.substr(p, i), !0;
        a += this._EOLNormalized ? l.substring(p, Math.max(p, m[d + 1] - this._EOLLength)) : l.substring(p, m[d + 1]).replace(/(\r\n|\r|\n)$/, ""), e[n++] = a;
        for (let _ = d + 1; _ < u; _++) a = this._EOLNormalized ? l.substring(m[_], m[_ + 1] - this._EOLLength) : l.substring(m[_], m[_ + 1]).replace(/(\r\n|\r|\n)$/, ""), e[n++] = a;
        return !this._EOLNormalized && l.charCodeAt(m[u] + o.end.column - 1) === te.CarriageReturn ? (r = !0, o.end.column === 0 ? n-- : a = l.substr(m[u], o.end.column - 1)) : a = l.substr(m[u], o.end.column), !0;
      }), r && (e[n++] = a, a = ""), e[n++] = a, e;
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
        const n = e.node.next();
        if (!n) return 0;
        const a = this._buffers[n.piece.bufferIndex],
          r = this.offsetInBuffer(n.piece.bufferIndex, n.piece.start);
        return a.buffer.charCodeAt(r);
      } else {
        const n = this._buffers[e.node.piece.bufferIndex],
          r = this.offsetInBuffer(e.node.piece.bufferIndex, e.node.piece.start) + e.remainder;
        return n.buffer.charCodeAt(r);
      }
    }
    getLineCharCode(e, n) {
      const a = this.nodeAt2(e, n + 1);
      return this._getCharCode(a);
    }
    getLineLength(e) {
      if (e === this.getLineCount()) {
        const n = this.getOffsetAt(e, 1);
        return this.getLength() - n;
      }
      return this.getOffsetAt(e + 1, 1) - this.getOffsetAt(e, 1) - this._EOLLength;
    }
    getCharCode(e) {
      const n = this.nodeAt(e);
      return this._getCharCode(n);
    }
    getNearestChunk(e) {
      const n = this.nodeAt(e);
      if (n.remainder === n.node.piece.length) {
        const a = n.node.next();
        if (!a || a === Oe) return "";
        const r = this._buffers[a.piece.bufferIndex],
          s = this.offsetInBuffer(a.piece.bufferIndex, a.piece.start);
        return r.buffer.substring(s, s + a.piece.length);
      } else {
        const a = this._buffers[n.node.piece.bufferIndex],
          r = this.offsetInBuffer(n.node.piece.bufferIndex, n.node.piece.start),
          s = r + n.remainder,
          o = r + n.node.piece.length;
        return a.buffer.substring(s, o);
      }
    }
    findMatchesInNode(e, n, a, r, s, o, i, l, m, d, u) {
      const p = this._buffers[e.piece.bufferIndex],
        _ = this.offsetInBuffer(e.piece.bufferIndex, e.piece.start),
        g = this.offsetInBuffer(e.piece.bufferIndex, s),
        v = this.offsetInBuffer(e.piece.bufferIndex, o);
      let R;
      const E = {
        line: 0,
        column: 0
      };
      let S, C;
      n._wordSeparators ? (S = p.buffer.substring(g, v), C = I => I + g, n.reset(0)) : (S = p.buffer, C = I => I, n.reset(g));
      do if (R = n.next(S), R) {
        if (C(R.index) >= v) return d;
        this.positionInBuffer(e, C(R.index) - _, E);
        const I = this.getLineFeedCnt(e.piece.bufferIndex, s, E),
          M = E.line === s.line ? E.column - s.column + r : E.column + 1,
          N = M + R[0].length;
        if (u[d++] = yV(new Mn(a + I, M, a + I, N), R, l), C(R.index) + R[0].length >= v || d >= m) return d;
      } while (R);
      return d;
    }
    findMatchesLineByLine(e, n, a, r) {
      const s = [];
      let o = 0;
      const i = new RGe(n.wordSeparators, n.regex);
      let l = this.nodeAt2(e.startLineNumber, e.startColumn);
      if (l === null) return [];
      const m = this.nodeAt2(e.endLineNumber, e.endColumn);
      if (m === null) return [];
      let d = this.positionInBuffer(l.node, l.remainder);
      const u = this.positionInBuffer(m.node, m.remainder);
      if (l.node === m.node) return this.findMatchesInNode(l.node, i, e.startLineNumber, e.startColumn, d, u, n, a, r, o, s), s;
      let p = e.startLineNumber,
        _ = l.node;
      for (; _ !== m.node;) {
        const v = this.getLineFeedCnt(_.piece.bufferIndex, d, _.piece.end);
        if (v >= 1) {
          const E = this._buffers[_.piece.bufferIndex].lineStarts,
            S = this.offsetInBuffer(_.piece.bufferIndex, _.piece.start),
            C = E[d.line + v],
            I = p === e.startLineNumber ? e.startColumn : 1;
          if (o = this.findMatchesInNode(_, i, p, I, d, this.positionInBuffer(_, C - S), n, a, r, o, s), o >= r) return s;
          p += v;
        }
        const R = p === e.startLineNumber ? e.startColumn - 1 : 0;
        if (p === e.endLineNumber) {
          const E = this.getLineContent(p).substring(R, e.endColumn - 1);
          return o = this._findMatchesInLine(n, i, E, e.endLineNumber, R, o, s, a, r), s;
        }
        if (o = this._findMatchesInLine(n, i, this.getLineContent(p).substr(R), p, R, o, s, a, r), o >= r) return s;
        p++, l = this.nodeAt2(p, 1), _ = l.node, d = this.positionInBuffer(l.node, l.remainder);
      }
      if (p === e.endLineNumber) {
        const v = p === e.startLineNumber ? e.startColumn - 1 : 0,
          R = this.getLineContent(p).substring(v, e.endColumn - 1);
        return o = this._findMatchesInLine(n, i, R, e.endLineNumber, v, o, s, a, r), s;
      }
      const g = p === e.startLineNumber ? e.startColumn : 1;
      return o = this.findMatchesInNode(m.node, i, p, g, d, u, n, a, r, o, s), s;
    }
    _findMatchesInLine(e, n, a, r, s, o, i, l, m) {
      const d = e.wordSeparators;
      if (!l && e.simpleSearch) {
        const p = e.simpleSearch,
          _ = p.length,
          g = a.length;
        let v = -_;
        for (; (v = a.indexOf(p, v + _)) !== -1;) if ((!d || CV(d, a, g, v, _)) && (i[o++] = new pD(new Mn(r, v + 1 + s, r, v + 1 + _ + s), null), o >= m)) return o;
        return o;
      }
      let u;
      n.reset(0);
      do if (u = n.next(a), u && (i[o++] = yV(new Mn(r, u.index + 1 + s, r, u.index + 1 + u[0].length + s), u, l), o >= m)) return o; while (u);
      return o;
    }
    insert(e, n, a = !1) {
      if (this._EOLNormalized = this._EOLNormalized && a, this._lastVisitedLine.lineNumber = 0, this._lastVisitedLine.value = "", this.root !== Oe) {
        const {
            node: r,
            remainder: s,
            nodeStartOffset: o
          } = this.nodeAt(e),
          i = r.piece,
          l = i.bufferIndex,
          m = this.positionInBuffer(r, s);
        if (r.piece.bufferIndex === 0 && i.end.line === this._lastChangeBufferPos.line && i.end.column === this._lastChangeBufferPos.column && o + i.length === e && n.length < Zo) {
          this.appendToNode(r, n), this.computeBufferMetadata();
          return;
        }
        if (o === e) this.insertContentToNodeLeft(n, r), this._searchCache.validate(e);else if (o + r.piece.length > e) {
          const d = [];
          let u = new Gt(i.bufferIndex, m, i.end, this.getLineFeedCnt(i.bufferIndex, m, i.end), this.offsetInBuffer(l, i.end) - this.offsetInBuffer(l, m));
          if (this.shouldCheckCRLF() && this.endWithCR(n) && this.nodeCharCodeAt(r, s) === 10) {
            const v = {
              line: u.start.line + 1,
              column: 0
            };
            u = new Gt(u.bufferIndex, v, u.end, this.getLineFeedCnt(u.bufferIndex, v, u.end), u.length - 1), n += `
`;
          }
          if (this.shouldCheckCRLF() && this.startWithLF(n)) {
            if (this.nodeCharCodeAt(r, s - 1) === 13) {
              const v = this.positionInBuffer(r, s - 1);
              this.deleteNodeTail(r, v), n = "\r" + n, r.piece.length === 0 && d.push(r);
            } else this.deleteNodeTail(r, m);
          } else this.deleteNodeTail(r, m);
          const p = this.createNewPieces(n);
          u.length > 0 && this.rbInsertRight(r, u);
          let _ = r;
          for (let g = 0; g < p.length; g++) _ = this.rbInsertRight(_, p[g]);
          this.deleteNodes(d);
        } else this.insertContentToNodeRight(n, r);
      } else {
        const r = this.createNewPieces(n);
        let s = this.rbInsertLeft(null, r[0]);
        for (let o = 1; o < r.length; o++) s = this.rbInsertRight(s, r[o]);
      }
      this.computeBufferMetadata();
    }
    delete(e, n) {
      if (this._lastVisitedLine.lineNumber = 0, this._lastVisitedLine.value = "", n <= 0 || this.root === Oe) return;
      const a = this.nodeAt(e),
        r = this.nodeAt(e + n),
        s = a.node,
        o = r.node;
      if (s === o) {
        const p = this.positionInBuffer(s, a.remainder),
          _ = this.positionInBuffer(s, r.remainder);
        if (a.nodeStartOffset === e) {
          if (n === s.piece.length) {
            const g = s.next();
            kI(this, s), this.validateCRLFWithPrevNode(g), this.computeBufferMetadata();
            return;
          }
          this.deleteNodeHead(s, _), this._searchCache.validate(e), this.validateCRLFWithPrevNode(s), this.computeBufferMetadata();
          return;
        }
        if (a.nodeStartOffset + s.piece.length === e + n) {
          this.deleteNodeTail(s, p), this.validateCRLFWithNextNode(s), this.computeBufferMetadata();
          return;
        }
        this.shrinkNode(s, p, _), this.computeBufferMetadata();
        return;
      }
      const i = [],
        l = this.positionInBuffer(s, a.remainder);
      this.deleteNodeTail(s, l), this._searchCache.validate(e), s.piece.length === 0 && i.push(s);
      const m = this.positionInBuffer(o, r.remainder);
      this.deleteNodeHead(o, m), o.piece.length === 0 && i.push(o);
      const d = s.next();
      for (let p = d; p !== Oe && p !== o; p = p.next()) i.push(p);
      const u = s.piece.length === 0 ? s.prev() : s;
      this.deleteNodes(i), this.validateCRLFWithNextNode(u), this.computeBufferMetadata();
    }
    insertContentToNodeLeft(e, n) {
      const a = [];
      if (this.shouldCheckCRLF() && this.endWithCR(e) && this.startWithLF(n)) {
        const o = n.piece,
          i = {
            line: o.start.line + 1,
            column: 0
          },
          l = new Gt(o.bufferIndex, i, o.end, this.getLineFeedCnt(o.bufferIndex, i, o.end), o.length - 1);
        n.piece = l, e += `
`, Qo(this, n, -1, -1), n.piece.length === 0 && a.push(n);
      }
      const r = this.createNewPieces(e);
      let s = this.rbInsertLeft(n, r[r.length - 1]);
      for (let o = r.length - 2; o >= 0; o--) s = this.rbInsertLeft(s, r[o]);
      this.validateCRLFWithPrevNode(s), this.deleteNodes(a);
    }
    insertContentToNodeRight(e, n) {
      this.adjustCarriageReturnFromNext(e, n) && (e += `
`);
      const a = this.createNewPieces(e),
        r = this.rbInsertRight(n, a[0]);
      let s = r;
      for (let o = 1; o < a.length; o++) s = this.rbInsertRight(s, a[o]);
      this.validateCRLFWithPrevNode(r);
    }
    positionInBuffer(e, n, a) {
      const r = e.piece,
        s = e.piece.bufferIndex,
        o = this._buffers[s].lineStarts,
        l = o[r.start.line] + r.start.column + n;
      let m = r.start.line,
        d = r.end.line,
        u = 0,
        p = 0,
        _ = 0;
      for (; m <= d && (u = m + (d - m) / 2 | 0, _ = o[u], u !== d);) if (p = o[u + 1], l < _) d = u - 1;else if (l >= p) m = u + 1;else break;
      return a ? (a.line = u, a.column = l - _, null) : {
        line: u,
        column: l - _
      };
    }
    getLineFeedCnt(e, n, a) {
      if (a.column === 0) return a.line - n.line;
      const r = this._buffers[e].lineStarts;
      if (a.line === r.length - 1) return a.line - n.line;
      const s = r[a.line + 1],
        o = r[a.line] + a.column;
      if (s > o + 1) return a.line - n.line;
      const i = o - 1;
      return this._buffers[e].buffer.charCodeAt(i) === 13 ? a.line - n.line + 1 : a.line - n.line;
    }
    offsetInBuffer(e, n) {
      return this._buffers[e].lineStarts[n.line] + n.column;
    }
    deleteNodes(e) {
      for (let n = 0; n < e.length; n++) kI(this, e[n]);
    }
    createNewPieces(e) {
      if (e.length > Zo) {
        const d = [];
        for (; e.length > Zo;) {
          const p = e.charCodeAt(Zo - 1);
          let _;
          p === te.CarriageReturn || p >= 55296 && p <= 56319 ? (_ = e.substring(0, Zo - 1), e = e.substring(Zo - 1)) : (_ = e.substring(0, Zo), e = e.substring(Zo));
          const g = ei(_);
          d.push(new Gt(this._buffers.length, {
            line: 0,
            column: 0
          }, {
            line: g.length - 1,
            column: _.length - g[g.length - 1]
          }, g.length - 1, _.length)), this._buffers.push(new lc(_, g));
        }
        const u = ei(e);
        return d.push(new Gt(this._buffers.length, {
          line: 0,
          column: 0
        }, {
          line: u.length - 1,
          column: e.length - u[u.length - 1]
        }, u.length - 1, e.length)), this._buffers.push(new lc(e, u)), d;
      }
      let n = this._buffers[0].buffer.length;
      const a = ei(e, !1);
      let r = this._lastChangeBufferPos;
      if (this._buffers[0].lineStarts[this._buffers[0].lineStarts.length - 1] === n && n !== 0 && this.startWithLF(e) && this.endWithCR(this._buffers[0].buffer)) {
        this._lastChangeBufferPos = {
          line: this._lastChangeBufferPos.line,
          column: this._lastChangeBufferPos.column + 1
        }, r = this._lastChangeBufferPos;
        for (let d = 0; d < a.length; d++) a[d] += n + 1;
        this._buffers[0].lineStarts = this._buffers[0].lineStarts.concat(a.slice(1)), this._buffers[0].buffer += "_" + e, n += 1;
      } else {
        if (n !== 0) for (let d = 0; d < a.length; d++) a[d] += n;
        this._buffers[0].lineStarts = this._buffers[0].lineStarts.concat(a.slice(1)), this._buffers[0].buffer += e;
      }
      const s = this._buffers[0].buffer.length,
        o = this._buffers[0].lineStarts.length - 1,
        i = s - this._buffers[0].lineStarts[o],
        l = {
          line: o,
          column: i
        },
        m = new Gt(0, r, l, this.getLineFeedCnt(0, r, l), s - n);
      return this._lastChangeBufferPos = l, [m];
    }
    getLinesRawContent() {
      return this.getContentOfSubTree(this.root);
    }
    getLineRawContent(e, n = 0) {
      let a = this.root,
        r = "";
      const s = this._searchCache.get2(e);
      if (s) {
        a = s.node;
        const o = this.getAccumulatedValue(a, e - s.nodeStartLineNumber - 1),
          i = this._buffers[a.piece.bufferIndex].buffer,
          l = this.offsetInBuffer(a.piece.bufferIndex, a.piece.start);
        if (s.nodeStartLineNumber + a.piece.lineFeedCnt === e) r = i.substring(l + o, l + a.piece.length);else {
          const m = this.getAccumulatedValue(a, e - s.nodeStartLineNumber);
          return i.substring(l + o, l + m - n);
        }
      } else {
        let o = 0;
        const i = e;
        for (; a !== Oe;) if (a.left !== Oe && a.lf_left >= e - 1) a = a.left;else if (a.lf_left + a.piece.lineFeedCnt > e - 1) {
          const l = this.getAccumulatedValue(a, e - a.lf_left - 2),
            m = this.getAccumulatedValue(a, e - a.lf_left - 1),
            d = this._buffers[a.piece.bufferIndex].buffer,
            u = this.offsetInBuffer(a.piece.bufferIndex, a.piece.start);
          return o += a.size_left, this._searchCache.set({
            node: a,
            nodeStartOffset: o,
            nodeStartLineNumber: i - (e - 1 - a.lf_left)
          }), d.substring(u + l, u + m - n);
        } else if (a.lf_left + a.piece.lineFeedCnt === e - 1) {
          const l = this.getAccumulatedValue(a, e - a.lf_left - 2),
            m = this._buffers[a.piece.bufferIndex].buffer,
            d = this.offsetInBuffer(a.piece.bufferIndex, a.piece.start);
          r = m.substring(d + l, d + a.piece.length);
          break;
        } else e -= a.lf_left + a.piece.lineFeedCnt, o += a.size_left + a.piece.length, a = a.right;
      }
      for (a = a.next(); a !== Oe;) {
        const o = this._buffers[a.piece.bufferIndex].buffer;
        if (a.piece.lineFeedCnt > 0) {
          const i = this.getAccumulatedValue(a, 0),
            l = this.offsetInBuffer(a.piece.bufferIndex, a.piece.start);
          return r += o.substring(l, l + i - n), r;
        } else {
          const i = this.offsetInBuffer(a.piece.bufferIndex, a.piece.start);
          r += o.substr(i, a.piece.length);
        }
        a = a.next();
      }
      return r;
    }
    computeBufferMetadata() {
      let e = this.root,
        n = 1,
        a = 0;
      for (; e !== Oe;) n += e.lf_left + e.piece.lineFeedCnt, a += e.size_left + e.piece.length, e = e.right;
      this._lineCnt = n, this._length = a, this._searchCache.validate(this._length);
    }
    getIndexOf(e, n) {
      const a = e.piece,
        r = this.positionInBuffer(e, n),
        s = r.line - a.start.line;
      if (this.offsetInBuffer(a.bufferIndex, a.end) - this.offsetInBuffer(a.bufferIndex, a.start) === n) {
        const o = this.getLineFeedCnt(e.piece.bufferIndex, a.start, r);
        if (o !== s) return {
          index: o,
          remainder: 0
        };
      }
      return {
        index: s,
        remainder: r.column
      };
    }
    getAccumulatedValue(e, n) {
      if (n < 0) return 0;
      const a = e.piece,
        r = this._buffers[a.bufferIndex].lineStarts,
        s = a.start.line + n + 1;
      return s > a.end.line ? r[a.end.line] + a.end.column - r[a.start.line] - a.start.column : r[s] - r[a.start.line] - a.start.column;
    }
    deleteNodeTail(e, n) {
      const a = e.piece,
        r = a.lineFeedCnt,
        s = this.offsetInBuffer(a.bufferIndex, a.end),
        o = n,
        i = this.offsetInBuffer(a.bufferIndex, o),
        l = this.getLineFeedCnt(a.bufferIndex, a.start, o),
        m = l - r,
        d = i - s,
        u = a.length + d;
      e.piece = new Gt(a.bufferIndex, a.start, o, l, u), Qo(this, e, d, m);
    }
    deleteNodeHead(e, n) {
      const a = e.piece,
        r = a.lineFeedCnt,
        s = this.offsetInBuffer(a.bufferIndex, a.start),
        o = n,
        i = this.getLineFeedCnt(a.bufferIndex, o, a.end),
        l = this.offsetInBuffer(a.bufferIndex, o),
        m = i - r,
        d = s - l,
        u = a.length + d;
      e.piece = new Gt(a.bufferIndex, o, a.end, i, u), Qo(this, e, d, m);
    }
    shrinkNode(e, n, a) {
      const r = e.piece,
        s = r.start,
        o = r.end,
        i = r.length,
        l = r.lineFeedCnt,
        m = n,
        d = this.getLineFeedCnt(r.bufferIndex, r.start, m),
        u = this.offsetInBuffer(r.bufferIndex, n) - this.offsetInBuffer(r.bufferIndex, s);
      e.piece = new Gt(r.bufferIndex, r.start, m, d, u), Qo(this, e, u - i, d - l);
      const p = new Gt(r.bufferIndex, a, o, this.getLineFeedCnt(r.bufferIndex, a, o), this.offsetInBuffer(r.bufferIndex, o) - this.offsetInBuffer(r.bufferIndex, a)),
        _ = this.rbInsertRight(e, p);
      this.validateCRLFWithPrevNode(_);
    }
    appendToNode(e, n) {
      this.adjustCarriageReturnFromNext(n, e) && (n += `
`);
      const a = this.shouldCheckCRLF() && this.startWithLF(n) && this.endWithCR(e),
        r = this._buffers[0].buffer.length;
      this._buffers[0].buffer += n;
      const s = ei(n, !1);
      for (let _ = 0; _ < s.length; _++) s[_] += r;
      if (a) {
        const _ = this._buffers[0].lineStarts[this._buffers[0].lineStarts.length - 2];
        this._buffers[0].lineStarts.pop(), this._lastChangeBufferPos = {
          line: this._lastChangeBufferPos.line - 1,
          column: r - _
        };
      }
      this._buffers[0].lineStarts = this._buffers[0].lineStarts.concat(s.slice(1));
      const o = this._buffers[0].lineStarts.length - 1,
        i = this._buffers[0].buffer.length - this._buffers[0].lineStarts[o],
        l = {
          line: o,
          column: i
        },
        m = e.piece.length + n.length,
        d = e.piece.lineFeedCnt,
        u = this.getLineFeedCnt(0, e.piece.start, l),
        p = u - d;
      e.piece = new Gt(e.piece.bufferIndex, e.piece.start, l, u, m), this._lastChangeBufferPos = l, Qo(this, e, n.length, p);
    }
    nodeAt(e) {
      let n = this.root;
      const a = this._searchCache.get(e);
      if (a) return {
        node: a.node,
        nodeStartOffset: a.nodeStartOffset,
        remainder: e - a.nodeStartOffset
      };
      let r = 0;
      for (; n !== Oe;) if (n.size_left > e) n = n.left;else if (n.size_left + n.piece.length >= e) {
        r += n.size_left;
        const s = {
          node: n,
          remainder: e - n.size_left,
          nodeStartOffset: r
        };
        return this._searchCache.set(s), s;
      } else e -= n.size_left + n.piece.length, r += n.size_left + n.piece.length, n = n.right;
      return null;
    }
    nodeAt2(e, n) {
      let a = this.root,
        r = 0;
      for (; a !== Oe;) if (a.left !== Oe && a.lf_left >= e - 1) a = a.left;else if (a.lf_left + a.piece.lineFeedCnt > e - 1) {
        const s = this.getAccumulatedValue(a, e - a.lf_left - 2),
          o = this.getAccumulatedValue(a, e - a.lf_left - 1);
        return r += a.size_left, {
          node: a,
          remainder: Math.min(s + n - 1, o),
          nodeStartOffset: r
        };
      } else if (a.lf_left + a.piece.lineFeedCnt === e - 1) {
        const s = this.getAccumulatedValue(a, e - a.lf_left - 2);
        if (s + n - 1 <= a.piece.length) return {
          node: a,
          remainder: s + n - 1,
          nodeStartOffset: r
        };
        n -= a.piece.length - s;
        break;
      } else e -= a.lf_left + a.piece.lineFeedCnt, r += a.size_left + a.piece.length, a = a.right;
      for (a = a.next(); a !== Oe;) {
        if (a.piece.lineFeedCnt > 0) {
          const s = this.getAccumulatedValue(a, 0),
            o = this.offsetOfNode(a);
          return {
            node: a,
            remainder: Math.min(n - 1, s),
            nodeStartOffset: o
          };
        } else if (a.piece.length >= n - 1) {
          const s = this.offsetOfNode(a);
          return {
            node: a,
            remainder: n - 1,
            nodeStartOffset: s
          };
        } else n -= a.piece.length;
        a = a.next();
      }
      return null;
    }
    nodeCharCodeAt(e, n) {
      if (e.piece.lineFeedCnt < 1) return -1;
      const a = this._buffers[e.piece.bufferIndex],
        r = this.offsetInBuffer(e.piece.bufferIndex, e.piece.start) + n;
      return a.buffer.charCodeAt(r);
    }
    offsetOfNode(e) {
      if (!e) return 0;
      let n = e.size_left;
      for (; e !== this.root;) e.parent.right === e && (n += e.parent.size_left + e.parent.piece.length), e = e.parent;
      return n;
    }
    shouldCheckCRLF() {
      return !(this._EOLNormalized && this._EOL === `
`);
    }
    startWithLF(e) {
      if (typeof e == "string") return e.charCodeAt(0) === 10;
      if (e === Oe || e.piece.lineFeedCnt === 0) return !1;
      const n = e.piece,
        a = this._buffers[n.bufferIndex].lineStarts,
        r = n.start.line,
        s = a[r] + n.start.column;
      return r === a.length - 1 || a[r + 1] > s + 1 ? !1 : this._buffers[n.bufferIndex].buffer.charCodeAt(s) === 10;
    }
    endWithCR(e) {
      return typeof e == "string" ? e.charCodeAt(e.length - 1) === 13 : e === Oe || e.piece.lineFeedCnt === 0 ? !1 : this.nodeCharCodeAt(e, e.piece.length - 1) === 13;
    }
    validateCRLFWithPrevNode(e) {
      if (this.shouldCheckCRLF() && this.startWithLF(e)) {
        const n = e.prev();
        this.endWithCR(n) && this.fixCRLF(n, e);
      }
    }
    validateCRLFWithNextNode(e) {
      if (this.shouldCheckCRLF() && this.endWithCR(e)) {
        const n = e.next();
        this.startWithLF(n) && this.fixCRLF(e, n);
      }
    }
    fixCRLF(e, n) {
      const a = [],
        r = this._buffers[e.piece.bufferIndex].lineStarts;
      let s;
      e.piece.end.column === 0 ? s = {
        line: e.piece.end.line - 1,
        column: r[e.piece.end.line] - r[e.piece.end.line - 1] - 1
      } : s = {
        line: e.piece.end.line,
        column: e.piece.end.column - 1
      };
      const o = e.piece.length - 1,
        i = e.piece.lineFeedCnt - 1;
      e.piece = new Gt(e.piece.bufferIndex, e.piece.start, s, i, o), Qo(this, e, -1, -1), e.piece.length === 0 && a.push(e);
      const l = {
          line: n.piece.start.line + 1,
          column: 0
        },
        m = n.piece.length - 1,
        d = this.getLineFeedCnt(n.piece.bufferIndex, l, n.piece.end);
      n.piece = new Gt(n.piece.bufferIndex, l, n.piece.end, d, m), Qo(this, n, -1, -1), n.piece.length === 0 && a.push(n);
      const u = this.createNewPieces(`\r
`);
      this.rbInsertRight(e, u[0]);
      for (let p = 0; p < a.length; p++) kI(this, a[p]);
    }
    adjustCarriageReturnFromNext(e, n) {
      if (this.shouldCheckCRLF() && this.endWithCR(e)) {
        const a = n.next();
        if (this.startWithLF(a)) {
          if (e += `
`, a.piece.length === 1) kI(this, a);else {
            const r = a.piece,
              s = {
                line: r.start.line + 1,
                column: 0
              },
              o = r.length - 1,
              i = this.getLineFeedCnt(r.bufferIndex, s, r.end);
            a.piece = new Gt(r.bufferIndex, s, r.end, i, o), Qo(this, a, -1, -1);
          }
          return !0;
        }
      }
      return !1;
    }
    iterate(e, n) {
      if (e === Oe) return n(Oe);
      const a = this.iterate(e.left, n);
      return a && n(e) && this.iterate(e.right, n);
    }
    getNodeContent(e) {
      if (e === Oe) return "";
      const n = this._buffers[e.piece.bufferIndex],
        a = e.piece,
        r = this.offsetInBuffer(a.bufferIndex, a.start),
        s = this.offsetInBuffer(a.bufferIndex, a.end);
      return n.buffer.substring(r, s);
    }
    getPieceContent(e) {
      const n = this._buffers[e.bufferIndex],
        a = this.offsetInBuffer(e.bufferIndex, e.start),
        r = this.offsetInBuffer(e.bufferIndex, e.end);
      return n.buffer.substring(a, r);
    }
    rbInsertRight(e, n) {
      const a = new xG(n, 1);
      if (a.left = Oe, a.right = Oe, a.parent = Oe, a.size_left = 0, a.lf_left = 0, this.root === Oe) this.root = a, a.color = 0;else if (e.right === Oe) e.right = a, a.parent = e;else {
        const s = BG(e.right);
        s.left = a, a.parent = s;
      }
      return yde(this, a), a;
    }
    rbInsertLeft(e, n) {
      const a = new xG(n, 1);
      if (a.left = Oe, a.right = Oe, a.parent = Oe, a.size_left = 0, a.lf_left = 0, this.root === Oe) this.root = a, a.color = 0;else if (e.left === Oe) e.left = a, a.parent = e;else {
        const r = Sde(e.left);
        r.right = a, a.parent = r;
      }
      return yde(this, a), a;
    }
    getContentOfSubTree(e) {
      let n = "";
      return this.iterate(e, a => (n += this.getNodeContent(a), !0)), n;
    }
  };
T(), T();
function VG(e) {
  let n = 0,
    a = 0,
    r = 0,
    s = 0;
  for (let o = 0, i = e.length; o < i; o++) {
    const l = e.charCodeAt(o);
    l === te.CarriageReturn ? (n === 0 && (a = o), n++, o + 1 < i && e.charCodeAt(o + 1) === te.LineFeed ? (s |= 2, o++) : s |= 3, r = o + 1) : l === te.LineFeed && (s |= 1, n === 0 && (a = o), n++, r = o + 1);
  }
  return n === 0 && (a = e.length), [n, a, e.length - r, s];
}
T(), T();
var WG;
function Plt() {
  return WG || (WG = new TextDecoder("UTF-16LE")), WG;
}
function blt(e, n, a) {
  const r = new Uint16Array(e.buffer, n, a);
  return a > 0 && (r[0] === 65279 || r[0] === 65534) ? Dlt(e, n, a) : Plt().decode(r);
}
function Dlt(e, n, a) {
  const r = [];
  let s = 0;
  for (let o = 0; o < a; o++) {
    const i = whe(e, n);
    n += 2, r[s++] = String.fromCharCode(i);
  }
  return r.join("");
}
function vI(e) {
  return e.replace(/\n/g, "\\n").replace(/\r/g, "\\r");
}