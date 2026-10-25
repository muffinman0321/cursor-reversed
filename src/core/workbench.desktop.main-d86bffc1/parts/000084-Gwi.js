Gwi,
  Oas = W({
    "pieceTreeTextBuffer.js"() {
      "use strict";

      I(), Ct(), Ls(), rr(), Ab(), xzc(), NYe(), nzc(), we(), Gwi = class Vni extends Ee {
        constructor(t, n, i, r, s, o, a) {
          super(), this._onDidChangeContent = this._register(new be()), this.onDidChangeContent = this._onDidChangeContent.event, this._BOM = n, this._mightContainNonBasicASCII = !o, this._mightContainRTL = r, this._mightContainUnusualLineTerminators = s, this._pieceTree = new Izc(t, i, a);
        }
        equals(t) {
          return !(t instanceof Vni) || this._BOM !== t._BOM || this.getEOL() !== t.getEOL() ? !1 : this._pieceTree.equal(t._pieceTree);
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
          return new _t(r.lineNumber, r.column, s.lineNumber, s.column);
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
            a = this.getEOL();
          if (o.length !== a.length) {
            const c = o.length - a.length,
              l = t.endLineNumber - t.startLineNumber;
            s = c * l;
          }
          return r - i + s;
        }
        getCharacterCountInRange(t, n = 0) {
          if (this._mightContainNonBasicASCII) {
            let i = 0;
            const r = t.startLineNumber,
              s = t.endLineNumber;
            for (let o = r; o <= s; o++) {
              const a = this.getLineContent(o),
                c = o === r ? t.startColumn - 1 : 0,
                l = o === s ? t.endColumn - 1 : a.length;
              for (let u = c; u < l; u++) jO(a.charCodeAt(u)) ? (i = i + 1, u = u + 1) : i = i + 1;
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
          const n = c$(this.getLineContent(t));
          return n === -1 ? 0 : n + 1;
        }
        getLineLastNonWhitespaceColumn(t) {
          const n = eue(this.getLineContent(t));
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
            a = !0,
            c = [];
          for (let v = 0; v < t.length; v++) {
            const b = t[v];
            a && b._isTracked && (a = !1);
            const y = b.range;
            if (b.text) {
              let M = !0;
              o || (M = !tgt(b.text), o = M), !r && M && (r = jKe(b.text)), !s && M && (s = p4c(b.text));
            }
            let w = "",
              E = 0,
              x = 0,
              A = 0;
            if (b.text) {
              let M;
              [E, x, A, M] = LYe(b.text);
              const D = this.getEOL();
              M === 0 || M === (D === `\r
` ? 2 : 1) ? w = b.text : w = b.text.replace(/\r\n|\r|\n/g, D);
            }
            c[v] = {
              sortIndex: v,
              identifier: b.identifier || null,
              range: y,
              rangeOffset: this.getOffsetAt(y.startLineNumber, y.startColumn),
              rangeLength: this.getValueLengthInRange(y),
              text: w,
              eolCount: E,
              firstLineLength: x,
              lastLineLength: A,
              forceMoveMarkers: !!b.forceMoveMarkers,
              isAutoWhitespaceEdit: b.isAutoWhitespaceEdit || !1
            };
          }
          c.sort(Vni._sortOpsAscending);
          let l = !1;
          for (let v = 0, b = c.length - 1; v < b; v++) {
            const y = c[v].range.getEndPosition(),
              w = c[v + 1].range.getStartPosition();
            if (w.isBeforeOrEqual(y)) {
              if (w.isBefore(y)) throw new Error("Overlapping ranges are not allowed!");
              l = !0;
            }
          }
          a && (c = this._reduceOperations(c));
          const u = i || n ? Vni._getInverseEditRanges(c) : [],
            h = [];
          if (n) for (let v = 0; v < c.length; v++) {
            const b = c[v],
              y = u[v];
            if (b.isAutoWhitespaceEdit && b.range.isEmpty()) for (let w = y.startLineNumber; w <= y.endLineNumber; w++) {
              let E = "";
              w === y.startLineNumber && (E = this.getLineContent(b.range.startLineNumber), c$(E) !== -1) || h.push({
                lineNumber: w,
                oldContent: E
              });
            }
          }
          let p = null;
          if (i) {
            let v = 0;
            p = [];
            for (let b = 0; b < c.length; b++) {
              const y = c[b],
                w = u[b],
                E = this.getValueInRange(y.range),
                x = y.rangeOffset + v;
              v += y.text.length - E.length, p[b] = {
                sortIndex: y.sortIndex,
                identifier: y.identifier,
                range: w,
                text: E,
                textChange: new YCe(y.rangeOffset, E, x, y.text)
              };
            }
            l || p.sort((b, y) => b.sortIndex - y.sortIndex);
          }
          this._mightContainRTL = r, this._mightContainUnusualLineTerminators = s, this._mightContainNonBasicASCII = o;
          const g = this._doApplyEdits(c);
          let f = null;
          if (n && h.length > 0) {
            h.sort((v, b) => b.lineNumber - v.lineNumber), f = [];
            for (let v = 0, b = h.length; v < b; v++) {
              const y = h[v].lineNumber;
              if (v > 0 && h[v - 1].lineNumber === y) continue;
              const w = h[v].oldContent,
                E = this.getLineContent(y);
              E.length === 0 || E === w || c$(E) !== -1 || f.push(y);
            }
          }
          return this._onDidChangeContent.fire(), new Aqc(p, g, f);
        }
        _reduceOperations(t) {
          return t.length < 1e3 ? t : [this._toSingleEditOperation(t)];
        }
        _toSingleEditOperation(t) {
          let n = !1;
          const i = t[0].range,
            r = t[t.length - 1].range,
            s = new _t(i.startLineNumber, i.startColumn, r.endLineNumber, r.endColumn);
          let o = i.startLineNumber,
            a = i.startColumn;
          const c = [];
          for (let g = 0, f = t.length; g < f; g++) {
            const v = t[g],
              b = v.range;
            n = n || v.forceMoveMarkers, c.push(this.getValueInRange(new _t(o, a, b.startLineNumber, b.startColumn))), v.text.length > 0 && c.push(v.text), o = b.endLineNumber, a = b.endColumn;
          }
          const l = c.join(""),
            [u, h, p] = LYe(l);
          return {
            sortIndex: 0,
            identifier: t[0].identifier,
            range: s,
            rangeOffset: this.getOffsetAt(s.startLineNumber, s.startColumn),
            rangeLength: this.getValueLengthInRange(s, 0),
            text: l,
            eolCount: u,
            firstLineLength: h,
            lastLineLength: p,
            forceMoveMarkers: n,
            isAutoWhitespaceEdit: !1
          };
        }
        _doApplyEdits(t) {
          t.sort(Vni._sortOpsDescending);
          const n = [];
          for (let i = 0; i < t.length; i++) {
            const r = t[i],
              s = r.range.startLineNumber,
              o = r.range.startColumn,
              a = r.range.endLineNumber,
              c = r.range.endColumn;
            if (s === a && o === c && r.text.length === 0) continue;
            r.text ? (this._pieceTree.delete(r.rangeOffset, r.rangeLength), this._pieceTree.insert(r.rangeOffset, r.text, !0)) : this._pieceTree.delete(r.rangeOffset, r.rangeLength);
            const l = new _t(s, o, a, c);
            n.push({
              range: l,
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
            [s, o, a] = LYe(n);
          let c;
          if (n.length > 0) {
            const l = s + 1;
            l === 1 ? c = new _t(i, r, i, r + o) : c = new _t(i, r, i + l - 1, a + 1);
          } else c = new _t(i, r, i, r);
          return c;
        }
        static _getInverseEditRanges(t) {
          const n = [];
          let i = 0,
            r = 0,
            s = null;
          for (let o = 0, a = t.length; o < a; o++) {
            const c = t[o];
            let l, u;
            s ? s.range.endLineNumber === c.range.startLineNumber ? (l = i, u = r + (c.range.startColumn - s.range.endColumn)) : (l = i + (c.range.startLineNumber - s.range.endLineNumber), u = c.range.startColumn) : (l = c.range.startLineNumber, u = c.range.startColumn);
            let h;
            if (c.text.length > 0) {
              const p = c.eolCount + 1;
              p === 1 ? h = new _t(l, u, l, u + c.firstLineLength) : h = new _t(l, u, l + p - 1, c.lastLineLength + 1);
            } else h = new _t(l, u, l, u);
            i = h.endLineNumber, r = h.endColumn, n.push(h), s = c;
          }
          return n;
        }
        static _sortOpsAscending(t, n) {
          const i = _t.compareRangesUsingEnds(t.range, n.range);
          return i === 0 ? t.sortIndex - n.sortIndex : i;
        }
        static _sortOpsDescending(t, n) {
          const i = _t.compareRangesUsingEnds(t.range, n.range);
          return i === 0 ? n.sortIndex - t.sortIndex : -i;
        }
      };
    }
  }),
  Azc,
  RBt,
  Rzc = W({
    "pieceTreeTextBufferBuilder.js"() {
      "use strict";

      I(), jy(), Ls(), xzc(), Oas(), Azc = class {
        constructor(e, t, n, i, r, s, o, a, c) {
          this._chunks = e, this._bom = t, this._cr = n, this._lf = i, this._crlf = r, this._containsRTL = s, this._containsUnusualLineTerminators = o, this._isBasicASCII = a, this._normalizeEOL = c;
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
              a = X9e(o);
            n[r] = new GYe(o, a);
          }
          const i = new Gwi(n, this._bom, t, this._containsRTL, this._containsUnusualLineTerminators, this._isBasicASCII, this._normalizeEOL);
          return {
            textBuffer: i,
            disposable: i
          };
        }
        getFirstLineText(e) {
          return this._chunks[0].buffer.substr(0, e).split(/\r\n|\r|\n/)[0];
        }
      }, RBt = class {
        constructor() {
          this.chunks = [], this.BOM = "", this._hasPreviousChar = !1, this._previousChar = 0, this._tmpLineStarts = [], this.cr = 0, this.lf = 0, this.crlf = 0, this.containsRTL = !1, this.containsUnusualLineTerminators = !1, this.isBasicASCII = !0;
        }
        acceptChunk(e) {
          if (e.length === 0) return;
          this.chunks.length === 0 && m4c(e) && (this.BOM = w4c, e = e.substr(1));
          const t = e.charCodeAt(e.length - 1);
          t === Cn.CarriageReturn || t >= 55296 && t <= 56319 ? (this._acceptChunk1(e.substr(0, e.length - 1), !1), this._hasPreviousChar = !0, this._previousChar = t) : (this._acceptChunk1(e, !1), this._hasPreviousChar = !1, this._previousChar = t);
        }
        _acceptChunk1(e, t) {
          !t && e.length === 0 || (this._hasPreviousChar ? this._acceptChunk2(String.fromCharCode(this._previousChar) + e) : this._acceptChunk2(e));
        }
        _acceptChunk2(e) {
          const t = zWg(this._tmpLineStarts, e);
          this.chunks.push(new GYe(e, t.lineStarts)), this.cr += t.cr, this.lf += t.lf, this.crlf += t.crlf, t.isBasicASCII || (this.isBasicASCII = !1, this.containsRTL || (this.containsRTL = jKe(e)), this.containsUnusualLineTerminators || (this.containsUnusualLineTerminators = p4c(e)));
        }
        finish(e = !0) {
          return this._finish(), new Azc(this.chunks, this.BOM, this.cr, this.lf, this.crlf, this.containsRTL, this.containsUnusualLineTerminators, this.isBasicASCII, e);
        }
        _finish() {
          if (this.chunks.length === 0 && this._acceptChunk1("", !0), this._hasPreviousChar) {
            this._hasPreviousChar = !1;
            const e = this.chunks[this.chunks.length - 1];
            e.buffer += String.fromCharCode(this._previousChar);
            const t = X9e(e.buffer);
            e.lineStarts = t, this._previousChar === Cn.CarriageReturn && this.cr++;
          }
        }
      };
    }
  }),
  Iv,
  hR = W({
    "editOperation.js"() {
      "use strict";

      I(), rr(), Iv = class {
        static insert(e, t) {
          return {
            range: new _t(e.lineNumber, e.column, e.lineNumber, e.column),
            text: t,
            forceMoveMarkers: !0
          };
        }
        static delete(e) {
          return {
            range: e,
            text: null
          };
        }
        static replace(e, t) {
          return {
            range: e,
            text: t
          };
        }
        static replaceMove(e, t) {
          return {
            range: e,
            text: t,
            forceMoveMarkers: !0
          };
        }
      };
    }
  }),
  Fas,
  Mzc,
  KWg = W({
    "tokenizationRegistry.js"() {
      "use strict";

      I(), ii(), Ct(), we(), Fas = class {
        constructor() {
          this._tokenizationSupports = new Map(), this._factories = new Map(), this._requestedLanguages = new Set(), this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this._colorMap = null;
        }
        handleChange(e) {
          this._onDidChange.fire({
            changedLanguages: e,
            changedColorMap: !1
          });
        }
        register(e, t) {
          return this._tokenizationSupports.set(e, t), this.handleChange([e]), en(() => {
            this._tokenizationSupports.get(e) === t && (this._tokenizationSupports.delete(e), this.handleChange([e]));
          });
        }
        get(e) {
          return this._tokenizationSupports.get(e) || null;
        }
        registerFactory(e, t) {
          this._factories.get(e)?.dispose();
          const n = new Mzc(this, e, t);
          this._factories.set(e, n), this._requestedLanguages.has(e) && n.resolve().catch(Vr);
          const i = new WeakRef(n);
          return en(() => {
            const r = this._factories.get(e),
              s = i.deref();
            !r || !s || r !== s || (this._factories.delete(e), r.dispose());
          });
        }
        async getOrCreate(e) {
          this._requestedLanguages.add(e);
          const t = this.get(e);
          if (t) return t;
          const n = this._factories.get(e);
          return !n || n.isResolved ? null : (await n.resolve(), this.get(e));
        }
        isResolved(e) {
          if (this.get(e)) return !0;
          const n = this._factories.get(e);
          return !!(!n || n.isResolved);
        }
        setColorMap(e) {
          this._colorMap = e, this._onDidChange.fire({
            changedLanguages: Array.from(this._tokenizationSupports.keys()),
            changedColorMap: !0
          });
        }
        getColorMap() {
          return this._colorMap;
        }
        getDefaultBackground() {
          return this._colorMap && this._colorMap.length > 2 ? this._colorMap[2] : null;
        }
      }, Mzc = class extends Ee {
        constructor(e, t, n) {
          super(), this._registry = e, this._languageId = t, this._factory = n, this._isDisposed = !1, this._resolvePromise = null, this._isResolved = !1;
        }
        get isResolved() {
          return this._isResolved;
        }
        dispose() {
          this._isDisposed = !0, super.dispose();
        }
        async resolve() {
          return this._resolvePromise || (this._resolvePromise = this._create()), this._resolvePromise;
        }
        async _create() {
          const e = await this._factory.tokenizationSupport;
          this._isResolved = !0, e && !this._isDisposed && this._register(this._registry.register(this._languageId, e));
        }
      };
    }
  })