_Ar,
  fXo = L({
    "pieceTreeTextBuffer.js"() {
      "use strict";

      E(), qt(), Da(), Js(), Jw(), jnh(), o1t(), fnh(), Ve(), _Ar = class vir extends at {
        constructor(e, n, i, r, s, o, a) {
          super(), this._onDidChangeContent = this._register(new Ze()), this.onDidChangeContent = this._onDidChangeContent.event, this._BOM = n, this._mightContainNonBasicASCII = !o, this._mightContainRTL = r, this._mightContainUnusualLineTerminators = s, this._pieceTree = new Unh(e, i, a);
        }
        equals(e) {
          return !(e instanceof vir) || this._BOM !== e._BOM || this.getEOL() !== e.getEOL() ? !1 : this._pieceTree.equal(e._pieceTree);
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
        createSnapshot(e) {
          return this._pieceTree.createSnapshot(e ? this._BOM : "");
        }
        getOffsetAt(e, n) {
          return this._pieceTree.getOffsetAt(e, n);
        }
        getPositionAt(e) {
          return this._pieceTree.getPositionAt(e);
        }
        getRangeAt(e, n) {
          const i = e + n,
            r = this.getPositionAt(e),
            s = this.getPositionAt(i);
          return new zt(r.lineNumber, r.column, s.lineNumber, s.column);
        }
        getValueInRange(e, n = 0) {
          if (e.isEmpty()) return "";
          const i = this._getEndOfLine(n);
          return this._pieceTree.getValueInRange(e, i);
        }
        getValueLengthInRange(e, n = 0) {
          if (e.isEmpty()) return 0;
          if (e.startLineNumber === e.endLineNumber) return e.endColumn - e.startColumn;
          const i = this.getOffsetAt(e.startLineNumber, e.startColumn),
            r = this.getOffsetAt(e.endLineNumber, e.endColumn);
          let s = 0;
          const o = this._getEndOfLine(n),
            a = this.getEOL();
          if (o.length !== a.length) {
            const l = o.length - a.length,
              c = e.endLineNumber - e.startLineNumber;
            s = l * c;
          }
          return r - i + s;
        }
        getCharacterCountInRange(e, n = 0) {
          if (this._mightContainNonBasicASCII) {
            let i = 0;
            const r = e.startLineNumber,
              s = e.endLineNumber;
            for (let o = r; o <= s; o++) {
              const a = this.getLineContent(o),
                l = o === r ? e.startColumn - 1 : 0,
                c = o === s ? e.endColumn - 1 : a.length;
              for (let u = l; u < c; u++) K9(a.charCodeAt(u)) ? (i = i + 1, u = u + 1) : i = i + 1;
            }
            return i += this._getEndOfLine(n).length * (s - r), i;
          }
          return this.getValueLengthInRange(e, n);
        }
        getNearestChunk(e) {
          return this._pieceTree.getNearestChunk(e);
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
        getLineContent(e) {
          return this._pieceTree.getLineContent(e);
        }
        getLineCharCode(e, n) {
          return this._pieceTree.getLineCharCode(e, n);
        }
        getCharCode(e) {
          return this._pieceTree.getCharCode(e);
        }
        getLineLength(e) {
          return this._pieceTree.getLineLength(e);
        }
        getLineMinColumn(e) {
          return 1;
        }
        getLineMaxColumn(e) {
          return this.getLineLength(e) + 1;
        }
        getLineFirstNonWhitespaceColumn(e) {
          const n = vY(this.getLineContent(e));
          return n === -1 ? 0 : n + 1;
        }
        getLineLastNonWhitespaceColumn(e) {
          const n = cAe(this.getLineContent(e));
          return n === -1 ? 0 : n + 2;
        }
        _getEndOfLine(e) {
          switch (e) {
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
        setEOL(e) {
          this._pieceTree.setEOL(e);
        }
        applyEdits(e, n, i) {
          let r = this._mightContainRTL,
            s = this._mightContainUnusualLineTerminators,
            o = this._mightContainNonBasicASCII,
            a = !0,
            l = [];
          for (let g = 0; g < e.length; g++) {
            const _ = e[g];
            a && _._isTracked && (a = !1);
            const b = _.range;
            if (_.text) {
              let T = !0;
              o || (T = !J4t(_.text), o = T), !r && T && (r = Q_t(_.text)), !s && T && (s = pmd(_.text));
            }
            let y = "",
              S = 0,
              k = 0,
              w = 0;
            if (_.text) {
              let T;
              [S, k, w, T] = s1t(_.text);
              const I = this.getEOL();
              T === 0 || T === (I === `\r
` ? 2 : 1) ? y = _.text : y = _.text.replace(/\r\n|\r|\n/g, I);
            }
            l[g] = {
              sortIndex: g,
              identifier: _.identifier || null,
              range: b,
              rangeOffset: this.getOffsetAt(b.startLineNumber, b.startColumn),
              rangeLength: this.getValueLengthInRange(b),
              text: y,
              eolCount: S,
              firstLineLength: k,
              lastLineLength: w,
              forceMoveMarkers: !!_.forceMoveMarkers,
              isAutoWhitespaceEdit: _.isAutoWhitespaceEdit || !1
            };
          }
          l.sort(vir._sortOpsAscending);
          let c = !1;
          for (let g = 0, _ = l.length - 1; g < _; g++) {
            const b = l[g].range.getEndPosition(),
              y = l[g + 1].range.getStartPosition();
            if (y.isBeforeOrEqual(b)) {
              if (y.isBefore(b)) throw new Error("Overlapping ranges are not allowed!");
              c = !0;
            }
          }
          a && (l = this._reduceOperations(l));
          const u = i || n ? vir._getInverseEditRanges(l) : [],
            d = [];
          if (n) for (let g = 0; g < l.length; g++) {
            const _ = l[g],
              b = u[g];
            if (_.isAutoWhitespaceEdit && _.range.isEmpty()) for (let y = b.startLineNumber; y <= b.endLineNumber; y++) {
              let S = "";
              y === b.startLineNumber && (S = this.getLineContent(_.range.startLineNumber), vY(S) !== -1) || d.push({
                lineNumber: y,
                oldContent: S
              });
            }
          }
          let h = null;
          if (i) {
            let g = 0;
            h = [];
            for (let _ = 0; _ < l.length; _++) {
              const b = l[_],
                y = u[_],
                S = this.getValueInRange(b.range),
                k = b.rangeOffset + g;
              g += b.text.length - S.length, h[_] = {
                sortIndex: b.sortIndex,
                identifier: b.identifier,
                range: y,
                text: S,
                textChange: new C6e(b.rangeOffset, S, k, b.text)
              };
            }
            c || h.sort((_, b) => _.sortIndex - b.sortIndex);
          }
          this._mightContainRTL = r, this._mightContainUnusualLineTerminators = s, this._mightContainNonBasicASCII = o;
          const p = this._doApplyEdits(l);
          let f = null;
          if (n && d.length > 0) {
            d.sort((g, _) => _.lineNumber - g.lineNumber), f = [];
            for (let g = 0, _ = d.length; g < _; g++) {
              const b = d[g].lineNumber;
              if (g > 0 && d[g - 1].lineNumber === b) continue;
              const y = d[g].oldContent,
                S = this.getLineContent(b);
              S.length === 0 || S === y || vY(S) !== -1 || f.push(b);
            }
          }
          return this._onDidChangeContent.fire(), new Hth(h, p, f);
        }
        _reduceOperations(e) {
          return e.length < 1e3 ? e : [this._toSingleEditOperation(e)];
        }
        _toSingleEditOperation(e) {
          let n = !1;
          const i = e[0].range,
            r = e[e.length - 1].range,
            s = new zt(i.startLineNumber, i.startColumn, r.endLineNumber, r.endColumn);
          let o = i.startLineNumber,
            a = i.startColumn;
          const l = [];
          for (let p = 0, f = e.length; p < f; p++) {
            const g = e[p],
              _ = g.range;
            n = n || g.forceMoveMarkers, l.push(this.getValueInRange(new zt(o, a, _.startLineNumber, _.startColumn))), g.text.length > 0 && l.push(g.text), o = _.endLineNumber, a = _.endColumn;
          }
          const c = l.join(""),
            [u, d, h] = s1t(c);
          return {
            sortIndex: 0,
            identifier: e[0].identifier,
            range: s,
            rangeOffset: this.getOffsetAt(s.startLineNumber, s.startColumn),
            rangeLength: this.getValueLengthInRange(s, 0),
            text: c,
            eolCount: u,
            firstLineLength: d,
            lastLineLength: h,
            forceMoveMarkers: n,
            isAutoWhitespaceEdit: !1
          };
        }
        _doApplyEdits(e) {
          e.sort(vir._sortOpsDescending);
          const n = [];
          for (let i = 0; i < e.length; i++) {
            const r = e[i],
              s = r.range.startLineNumber,
              o = r.range.startColumn,
              a = r.range.endLineNumber,
              l = r.range.endColumn;
            if (s === a && o === l && r.text.length === 0) continue;
            r.text ? (this._pieceTree.delete(r.rangeOffset, r.rangeLength), this._pieceTree.insert(r.rangeOffset, r.text, !0)) : this._pieceTree.delete(r.rangeOffset, r.rangeLength);
            const c = new zt(s, o, a, l);
            n.push({
              range: c,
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
        findMatchesLineByLine(e, n, i, r) {
          return this._pieceTree.findMatchesLineByLine(e, n, i, r);
        }
        getPieceTree() {
          return this._pieceTree;
        }
        static _getInverseEditRange(e, n) {
          const i = e.startLineNumber,
            r = e.startColumn,
            [s, o, a] = s1t(n);
          let l;
          if (n.length > 0) {
            const c = s + 1;
            c === 1 ? l = new zt(i, r, i, r + o) : l = new zt(i, r, i + c - 1, a + 1);
          } else l = new zt(i, r, i, r);
          return l;
        }
        static _getInverseEditRanges(e) {
          const n = [];
          let i = 0,
            r = 0,
            s = null;
          for (let o = 0, a = e.length; o < a; o++) {
            const l = e[o];
            let c, u;
            s ? s.range.endLineNumber === l.range.startLineNumber ? (c = i, u = r + (l.range.startColumn - s.range.endColumn)) : (c = i + (l.range.startLineNumber - s.range.endLineNumber), u = l.range.startColumn) : (c = l.range.startLineNumber, u = l.range.startColumn);
            let d;
            if (l.text.length > 0) {
              const h = l.eolCount + 1;
              h === 1 ? d = new zt(c, u, c, u + l.firstLineLength) : d = new zt(c, u, c + h - 1, l.lastLineLength + 1);
            } else d = new zt(c, u, c, u);
            i = d.endLineNumber, r = d.endColumn, n.push(d), s = l;
          }
          return n;
        }
        static _sortOpsAscending(e, n) {
          const i = zt.compareRangesUsingEnds(e.range, n.range);
          return i === 0 ? e.sortIndex - n.sortIndex : i;
        }
        static _sortOpsDescending(e, n) {
          const i = zt.compareRangesUsingEnds(e.range, n.range);
          return i === 0 ? n.sortIndex - e.sortIndex : -i;
        }
      };
    }
  }),
  $nh,
  I_n,
  Hnh = L({
    "pieceTreeTextBufferBuilder.js"() {
      "use strict";

      E(), T0(), Da(), jnh(), fXo(), $nh = class {
        constructor(t, e, n, i, r, s, o, a, l) {
          this._chunks = t, this._bom = e, this._cr = n, this._lf = i, this._crlf = r, this._containsRTL = s, this._containsUnusualLineTerminators = o, this._isBasicASCII = a, this._normalizeEOL = l;
        }
        _getEOL(t) {
          const e = this._cr + this._lf + this._crlf,
            n = this._cr + this._crlf;
          return e === 0 ? t === 1 ? `
` : `\r
` : n > e / 2 ? `\r
` : `
`;
        }
        create(t) {
          const e = this._getEOL(t),
            n = this._chunks;
          if (this._normalizeEOL && (e === `\r
` && (this._cr > 0 || this._lf > 0) || e === `
` && (this._cr > 0 || this._crlf > 0))) for (let r = 0, s = n.length; r < s; r++) {
            const o = n[r].buffer.replace(/\r\n|\r|\n/g, e),
              a = Cnt(o);
            n[r] = new f1t(o, a);
          }
          const i = new _Ar(n, this._bom, e, this._containsRTL, this._containsUnusualLineTerminators, this._isBasicASCII, this._normalizeEOL);
          return {
            textBuffer: i,
            disposable: i
          };
        }
        getFirstLineText(t) {
          return this._chunks[0].buffer.substr(0, t).split(/\r\n|\r|\n/)[0];
        }
      }, I_n = class {
        constructor() {
          this.chunks = [], this.BOM = "", this._hasPreviousChar = !1, this._previousChar = 0, this._tmpLineStarts = [], this.cr = 0, this.lf = 0, this.crlf = 0, this.containsRTL = !1, this.containsUnusualLineTerminators = !1, this.isBasicASCII = !0;
        }
        acceptChunk(t) {
          if (t.length === 0) return;
          this.chunks.length === 0 && fmd(t) && (this.BOM = Emd, t = t.substr(1));
          const e = t.charCodeAt(t.length - 1);
          e === li.CarriageReturn || e >= 55296 && e <= 56319 ? (this._acceptChunk1(t.substr(0, t.length - 1), !1), this._hasPreviousChar = !0, this._previousChar = e) : (this._acceptChunk1(t, !1), this._hasPreviousChar = !1, this._previousChar = e);
        }
        _acceptChunk1(t, e) {
          !e && t.length === 0 || (this._hasPreviousChar ? this._acceptChunk2(String.fromCharCode(this._previousChar) + t) : this._acceptChunk2(t));
        }
        _acceptChunk2(t) {
          const e = dh1(this._tmpLineStarts, t);
          this.chunks.push(new f1t(t, e.lineStarts)), this.cr += e.cr, this.lf += e.lf, this.crlf += e.crlf, e.isBasicASCII || (this.isBasicASCII = !1, this.containsRTL || (this.containsRTL = Q_t(t)), this.containsUnusualLineTerminators || (this.containsUnusualLineTerminators = pmd(t)));
        }
        finish(t = !0) {
          return this._finish(), new $nh(this.chunks, this.BOM, this.cr, this.lf, this.crlf, this.containsRTL, this.containsUnusualLineTerminators, this.isBasicASCII, t);
        }
        _finish() {
          if (this.chunks.length === 0 && this._acceptChunk1("", !0), this._hasPreviousChar) {
            this._hasPreviousChar = !1;
            const t = this.chunks[this.chunks.length - 1];
            t.buffer += String.fromCharCode(this._previousChar);
            const e = Cnt(t.buffer);
            t.lineStarts = e, this._previousChar === li.CarriageReturn && this.cr++;
          }
        }
      };
    }
  }),
  Ak,
  $j = L({
    "editOperation.js"() {
      "use strict";

      E(), Js(), Ak = class {
        static insert(t, e) {
          return {
            range: new zt(t.lineNumber, t.column, t.lineNumber, t.column),
            text: e,
            forceMoveMarkers: !0
          };
        }
        static delete(t) {
          return {
            range: t,
            text: null
          };
        }
        static replace(t, e) {
          return {
            range: t,
            text: e
          };
        }
        static replaceMove(t, e) {
          return {
            range: t,
            text: e,
            forceMoveMarkers: !0
          };
        }
      };
    }
  }),
  gXo,
  Wnh,
  hh1 = L({
    "tokenizationRegistry.js"() {
      "use strict";

      E(), bi(), qt(), Ve(), gXo = class {
        constructor() {
          this._tokenizationSupports = new Map(), this._factories = new Map(), this._requestedLanguages = new Set(), this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event, this._colorMap = null;
        }
        handleChange(t) {
          this._onDidChange.fire({
            changedLanguages: t,
            changedColorMap: !1
          });
        }
        register(t, e) {
          return this._tokenizationSupports.set(t, e), this.handleChange([t]), On(() => {
            this._tokenizationSupports.get(t) === e && (this._tokenizationSupports.delete(t), this.handleChange([t]));
          });
        }
        get(t) {
          return this._tokenizationSupports.get(t) || null;
        }
        registerFactory(t, e) {
          this._factories.get(t)?.dispose();
          const n = new Wnh(this, t, e);
          this._factories.set(t, n), this._requestedLanguages.has(t) && n.resolve().catch(Sr);
          const i = new WeakRef(n);
          return On(() => {
            const r = this._factories.get(t),
              s = i.deref();
            !r || !s || r !== s || (this._factories.delete(t), r.dispose());
          });
        }
        async getOrCreate(t) {
          this._requestedLanguages.add(t);
          const e = this.get(t);
          if (e) return e;
          const n = this._factories.get(t);
          return !n || n.isResolved ? null : (await n.resolve(), this.get(t));
        }
        isResolved(t) {
          if (this.get(t)) return !0;
          const n = this._factories.get(t);
          return !!(!n || n.isResolved);
        }
        setColorMap(t) {
          this._colorMap = t, this._onDidChange.fire({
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
      }, Wnh = class extends at {
        constructor(t, e, n) {
          super(), this._registry = t, this._languageId = e, this._factory = n, this._isDisposed = !1, this._resolvePromise = null, this._isResolved = !1;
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
          const t = await this._factory.tokenizationSupport;
          this._isResolved = !0, t && !this._isDisposed && this._register(this._registry.register(this._languageId, t));
        }
      };
    }
  })