var Axe = class {
    constructor(e) {
      this.values = e, this.prefixSum = new Uint32Array(e.length), this.prefixSumValidIndex = new Int32Array(1), this.prefixSumValidIndex[0] = -1;
    }
    getCount() {
      return this.values.length;
    }
    insertValues(e, n) {
      e = Bc(e);
      const a = this.values,
        r = this.prefixSum,
        s = n.length;
      return s === 0 ? !1 : (this.values = new Uint32Array(a.length + s), this.values.set(a.subarray(0, e), 0), this.values.set(a.subarray(e), e + s), this.values.set(n, e), e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), this.prefixSum = new Uint32Array(this.values.length), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(r.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
    }
    setValue(e, n) {
      return e = Bc(e), n = Bc(n), this.values[e] === n ? !1 : (this.values[e] = n, e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), !0);
    }
    removeValues(e, n) {
      e = Bc(e), n = Bc(n);
      const a = this.values,
        r = this.prefixSum;
      if (e >= a.length) return !1;
      const s = a.length - e;
      return n >= s && (n = s), n === 0 ? !1 : (this.values = new Uint32Array(a.length - n), this.values.set(a.subarray(0, e), 0), this.values.set(a.subarray(e + n), e), this.prefixSum = new Uint32Array(this.values.length), e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(r.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
    }
    getTotalSum() {
      return this.values.length === 0 ? 0 : this._getPrefixSum(this.values.length - 1);
    }
    getPrefixSum(e) {
      return e < 0 ? 0 : (e = Bc(e), this._getPrefixSum(e));
    }
    _getPrefixSum(e) {
      if (e <= this.prefixSumValidIndex[0]) return this.prefixSum[e];
      let n = this.prefixSumValidIndex[0] + 1;
      n === 0 && (this.prefixSum[0] = this.values[0], n++), e >= this.values.length && (e = this.values.length - 1);
      for (let a = n; a <= e; a++) this.prefixSum[a] = this.prefixSum[a - 1] + this.values[a];
      return this.prefixSumValidIndex[0] = Math.max(this.prefixSumValidIndex[0], e), this.prefixSum[e];
    }
    getIndexOf(e) {
      e = Math.floor(e), this.getTotalSum();
      let n = 0,
        a = this.values.length - 1,
        r = 0,
        s = 0,
        o = 0;
      for (; n <= a;) if (r = n + (a - n) / 2 | 0, s = this.prefixSum[r], o = s - this.values[r], e < o) a = r - 1;else if (e >= s) n = r + 1;else break;
      return new Nxe(r, e - o);
    }
  },
  Nxe = class {
    constructor(e, n) {
      this.index = e, this.remainder = n, this._prefixSumIndexOfResultBrand = void 0, this.index = e, this.remainder = n;
    }
  },
  Mxe = 64,
  Oxe = class {
    constructor(e, n, a, r) {
      this._uri = e, this._lines = n, this._eol = a, this._versionId = r, this._lineStarts = null, this._cachedTextValue = null;
    }
    dispose() {
      this._lines.length = 0;
    }
    get version() {
      return this._versionId;
    }
    getText() {
      return this._cachedTextValue === null && (this._cachedTextValue = this._lines.join(this._eol)), this._cachedTextValue;
    }
    getTextLength() {
      const e = this._lines.length - 1;
      return e < 0 ? 0 : (this._ensureLineStarts(), this._lineStarts.getPrefixSum(e - 1) + this._lines[e].length);
    }
    getMemoryEstimate(e) {
      let n = 0;
      for (let s = 0; s < this._lines.length; s++) {
        if (s % Mxe === 0 && e?.shouldContinue?.() === !1) return;
        n += this._lines[s].length;
      }
      const a = n * 2,
        r = this._cachedTextValue === null ? 0 : this._cachedTextValue.length * 2;
      return a + r;
    }
    onEvents(e) {
      e.eol && e.eol !== this._eol && (this._eol = e.eol, this._lineStarts = null);
      const n = e.changes;
      for (const a of n) this._acceptDeleteRange(a.range), this._acceptInsertText(new mr(a.range.startLineNumber, a.range.startColumn), a.text);
      this._versionId = e.versionId, this._cachedTextValue = null;
    }
    _ensureLineStarts() {
      if (!this._lineStarts) {
        const e = this._eol.length,
          n = this._lines.length,
          a = new Uint32Array(n);
        for (let r = 0; r < n; r++) a[r] = this._lines[r].length + e;
        this._lineStarts = new Axe(a);
      }
    }
    _setLineText(e, n) {
      this._lines[e] = n, this._lineStarts && this._lineStarts.setValue(e, this._lines[e].length + this._eol.length);
    }
    _acceptDeleteRange(e) {
      if (e.startLineNumber === e.endLineNumber) {
        if (e.startColumn === e.endColumn) return;
        this._setLineText(e.startLineNumber - 1, this._lines[e.startLineNumber - 1].substring(0, e.startColumn - 1) + this._lines[e.startLineNumber - 1].substring(e.endColumn - 1));
        return;
      }
      this._setLineText(e.startLineNumber - 1, this._lines[e.startLineNumber - 1].substring(0, e.startColumn - 1) + this._lines[e.endLineNumber - 1].substring(e.endColumn - 1)), this._lines.splice(e.startLineNumber, e.endLineNumber - e.startLineNumber), this._lineStarts && this._lineStarts.removeValues(e.startLineNumber, e.endLineNumber - e.startLineNumber);
    }
    _acceptInsertText(e, n) {
      if (n.length === 0) return;
      const a = zA(n);
      if (a.length === 1) {
        this._setLineText(e.lineNumber - 1, this._lines[e.lineNumber - 1].substring(0, e.column - 1) + a[0] + this._lines[e.lineNumber - 1].substring(e.column - 1));
        return;
      }
      a[a.length - 1] += this._lines[e.lineNumber - 1].substring(e.column - 1), this._setLineText(e.lineNumber - 1, this._lines[e.lineNumber - 1].substring(0, e.column - 1) + a[0]);
      const r = new Uint32Array(a.length - 1);
      for (let s = 1; s < a.length; s++) this._lines.splice(e.lineNumber + s - 1, 0, a[s]), r[s - 1] = a[s].length + this._eol.length;
      this._lineStarts && this._lineStarts.insertValues(e.lineNumber, r);
    }
  },
  bD = new Map();
function Pxe(e, n) {
  n ? bD.set(e, n) : bD.delete(e);
}
function bxe(e) {
  return bD.get(e);
}
var Dxe = class extends Oxe {
    constructor(e, n, a, r, s, o, i, l) {
      super(n, a, r, s), this._proxy = e, this._languageId = o, this._isDirty = i, this._encoding = l, this._isDisposed = !1;
    }
    dispose() {
      mt(!this._isDisposed), this._isDisposed = !0, this._isDirty = !1;
    }
    equalLines(e) {
      return fr(this._lines, e);
    }
    get document() {
      if (!this._document) {
        const e = this;
        this._document = {
          get uri() {
            return e._uri;
          },
          get fileName() {
            return e._uri.fsPath;
          },
          get isUntitled() {
            return e._uri.scheme === ue.untitled;
          },
          get languageId() {
            return e._languageId;
          },
          get version() {
            return e._versionId;
          },
          get isClosed() {
            return e._isDisposed;
          },
          get isDirty() {
            return e._isDirty;
          },
          get encoding() {
            return e._encoding;
          },
          save() {
            return e._save();
          },
          getText(n) {
            return n ? e._getTextInRange(n) : e.getText();
          },
          getTextLength(n) {
            return n ? e._getTextLengthInRange(n) : e.getTextLength();
          },
          get eol() {
            return e._eol === `
` ? Gs.LF : Gs.CRLF;
          },
          get lineCount() {
            return e._lines.length;
          },
          lineAt(n) {
            return e._lineAt(n);
          },
          offsetAt(n) {
            return e._offsetAt(n);
          },
          positionAt(n) {
            return e._positionAt(n);
          },
          validateRange(n) {
            return e._validateRange(n);
          },
          validatePosition(n) {
            return e._validatePosition(n);
          },
          getWordRangeAtPosition(n, a) {
            return e._getWordRangeAtPosition(n, a);
          },
          [Symbol.for("debug.description")]() {
            return `TextDocument(${e._uri.toString()})`;
          }
        };
      }
      return Object.freeze(this._document);
    }
    _acceptLanguageId(e) {
      mt(!this._isDisposed), this._languageId = e;
    }
    _acceptIsDirty(e) {
      mt(!this._isDisposed), this._isDirty = e;
    }
    _acceptEncoding(e) {
      mt(!this._isDisposed), this._encoding = e;
    }
    _save() {
      return this._isDisposed ? Promise.reject(new Error("Document has been closed")) : this._proxy.$trySaveDocument(this._uri);
    }
    _getTextInRange(e) {
      const n = this._validateRange(e);
      if (n.isEmpty) return "";
      if (n.isSingleLine) return this._lines[n.start.line].substring(n.start.character, n.end.character);
      const a = this._eol,
        r = n.start.line,
        s = n.end.line,
        o = [];
      o.push(this._lines[r].substring(n.start.character));
      for (let i = r + 1; i < s; i++) o.push(this._lines[i]);
      return o.push(this._lines[s].substring(0, n.end.character)), o.join(a);
    }
    _getTextLengthInRange(e) {
      const n = this._validateRange(e);
      return n.isEmpty ? 0 : n.isSingleLine ? n.end.character - n.start.character : this._offsetAt(n.end) - this._offsetAt(n.start);
    }
    _lineAt(e) {
      let n;
      if (e instanceof Ye ? n = e.line : typeof e == "number" && (n = e), typeof n != "number" || n < 0 || n >= this._lines.length || Math.floor(n) !== n) throw new Error("Illegal value for `line`");
      return new Uxe(n, this._lines[n], n === this._lines.length - 1);
    }
    _offsetAt(e) {
      return e = this._validatePosition(e), this._ensureLineStarts(), this._lineStarts.getPrefixSum(e.line - 1) + e.character;
    }
    _positionAt(e) {
      e = Math.floor(e), e = Math.max(0, e), this._ensureLineStarts();
      const n = this._lineStarts.getIndexOf(e),
        a = this._lines[n.index].length;
      return new Ye(n.index, Math.min(n.remainder, a));
    }
    _validateRange(e) {
      if (!(e instanceof Be)) throw new Error("Invalid argument");
      const n = this._validatePosition(e.start),
        a = this._validatePosition(e.end);
      return n === e.start && a === e.end ? e : new Be(n.line, n.character, a.line, a.character);
    }
    _validatePosition(e) {
      if (!(e instanceof Ye)) throw new Error("Invalid argument");
      if (this._lines.length === 0) return e.with(0, 0);
      let {
          line: n,
          character: a
        } = e,
        r = !1;
      if (n < 0) n = 0, a = 0, r = !0;else if (n >= this._lines.length) n = this._lines.length - 1, a = this._lines[n].length, r = !0;else {
        const s = this._lines[n].length;
        a < 0 ? (a = 0, r = !0) : a > s && (a = s, r = !0);
      }
      return r ? new Ye(n, a) : e;
    }
    _getWordRangeAtPosition(e, n) {
      const a = this._validatePosition(e);
      if (!n) n = bxe(this._languageId);else if (FB(n)) throw new Error(`[getWordRangeAtPosition]: ignoring custom regexp '${n.source}' because it matches the empty string.`);
      const r = l5(a.character + 1, o5(n), this._lines[a.line], 0);
      if (r) return new Be(a.line, r.startColumn - 1, a.line, r.endColumn - 1);
    }
  },
  Uxe = class {
    constructor(e, n, a) {
      this._line = e, this._text = n, this._isLastLine = a;
    }
    get lineNumber() {
      return this._line;
    }
    get text() {
      return this._text;
    }
    get range() {
      return new Be(this._line, 0, this._line, this._text.length);
    }
    get rangeIncludingLineBreak() {
      return this._isLastLine ? this.range : new Be(this._line, 0, this._line + 1, 0);
    }
    get firstNonWhitespaceCharacterIndex() {
      return /^(\s*)/.exec(this._text)[1].length;
    }
    get isEmptyOrWhitespace() {
      return this.firstNonWhitespaceCharacterIndex === this._text.length;
    }
  };
T(), T();
var i1 = class {
    constructor(e) {
      this._prefix = e, this._lastId = 0;
    }
    nextId() {
      return this._prefix + ++this._lastId;
    }
  },
  Bkt = new i1("id#"),
  QV = class b_e {
    constructor(n, a, r) {
      const s = b_e._Keys.nextId();
      n.$registerTextEditorDecorationType(a.identifier, s, YO.from(r)), this.value = Object.freeze({
        key: s,
        dispose() {
          n.$removeTextEditorDecorationType(s);
        }
      });
    }
  };
QV._Keys = new i1("TextEditorDecorationType");
var wxe = QV,
  Lxe = class {
    constructor(e, n) {
      this._collectedEdits = [], this._setEndOfLine = void 0, this._finalized = !1, this._document = e, this._documentVersionId = e.version, this._undoStopBefore = n.undoStopBefore, this._undoStopAfter = n.undoStopAfter;
    }
    finalize() {
      return this._finalized = !0, {
        documentVersionId: this._documentVersionId,
        edits: this._collectedEdits,
        setEndOfLine: this._setEndOfLine,
        undoStopBefore: this._undoStopBefore,
        undoStopAfter: this._undoStopAfter
      };
    }
    _throwIfFinalized() {
      if (this._finalized) throw new Error("Edit is only valid while callback runs");
    }
    replace(e, n) {
      this._throwIfFinalized();
      let a = null;
      if (e instanceof Ye) a = new Be(e, e);else if (e instanceof Be) a = e;else throw new Error("Unrecognized location");
      this._pushEdit(a, n, !1);
    }
    insert(e, n) {
      this._throwIfFinalized(), this._pushEdit(new Be(e, e), n, !0);
    }
    delete(e) {
      this._throwIfFinalized();
      let n = null;
      if (e instanceof Be) n = e;else throw new Error("Unrecognized location");
      this._pushEdit(n, null, !0);
    }
    _pushEdit(e, n, a) {
      const r = this._document.validateRange(e);
      this._collectedEdits.push({
        range: r,
        text: n,
        forceMoveMarkers: a
      });
    }
    setEndOfLine(e) {
      if (this._throwIfFinalized(), e !== Gs.LF && e !== Gs.CRLF) throw Ze("endOfLine");
      this._setEndOfLine = e;
    }
  },
  Gxe = class {
    constructor(e, n, a, r) {
      this._proxy = e, this._id = n, this._accept(a), this._logService = r;
      const s = this;
      this.value = {
        get tabSize() {
          return s._tabSize;
        },
        set tabSize(o) {
          s._setTabSize(o);
        },
        get indentSize() {
          return s._indentSize;
        },
        set indentSize(o) {
          s._setIndentSize(o);
        },
        get insertSpaces() {
          return s._insertSpaces;
        },
        set insertSpaces(o) {
          s._setInsertSpaces(o);
        },
        get cursorStyle() {
          return s._cursorStyle;
        },
        set cursorStyle(o) {
          s._setCursorStyle(o);
        },
        get lineNumbers() {
          return s._lineNumbers;
        },
        set lineNumbers(o) {
          s._setLineNumbers(o);
        }
      };
    }
    _accept(e) {
      this._tabSize = e.tabSize, this._indentSize = e.indentSize, this._originalIndentSize = e.originalIndentSize, this._insertSpaces = e.insertSpaces, this._cursorStyle = e.cursorStyle, this._lineNumbers = Pd.to(e.lineNumbers);
    }
    _validateTabSize(e) {
      if (e === "auto") return "auto";
      if (typeof e == "number") {
        const n = Math.floor(e);
        return n > 0 ? n : null;
      }
      if (typeof e == "string") {
        const n = parseInt(e, 10);
        return isNaN(n) ? null : n > 0 ? n : null;
      }
      return null;
    }
    _setTabSize(e) {
      const n = this._validateTabSize(e);
      if (n !== null) {
        if (typeof n == "number") {
          if (this._tabSize === n) return;
          this._tabSize = n;
        }
        this._warnOnError("setTabSize", this._proxy.$trySetOptions(this._id, {
          tabSize: n
        }));
      }
    }
    _validateIndentSize(e) {
      if (e === "tabSize") return "tabSize";
      if (typeof e == "number") {
        const n = Math.floor(e);
        return n > 0 ? n : null;
      }
      if (typeof e == "string") {
        const n = parseInt(e, 10);
        return isNaN(n) ? null : n > 0 ? n : null;
      }
      return null;
    }
    _setIndentSize(e) {
      const n = this._validateIndentSize(e);
      if (n !== null) {
        if (typeof n == "number") {
          if (this._originalIndentSize === n) return;
          this._indentSize = n, this._originalIndentSize = n;
        }
        this._warnOnError("setIndentSize", this._proxy.$trySetOptions(this._id, {
          indentSize: n
        }));
      }
    }
    _validateInsertSpaces(e) {
      return e === "auto" ? "auto" : e === "false" ? !1 : !!e;
    }
    _setInsertSpaces(e) {
      const n = this._validateInsertSpaces(e);
      if (typeof n == "boolean") {
        if (this._insertSpaces === n) return;
        this._insertSpaces = n;
      }
      this._warnOnError("setInsertSpaces", this._proxy.$trySetOptions(this._id, {
        insertSpaces: n
      }));
    }
    _setCursorStyle(e) {
      this._cursorStyle !== e && (this._cursorStyle = e, this._warnOnError("setCursorStyle", this._proxy.$trySetOptions(this._id, {
        cursorStyle: e
      })));
    }
    _setLineNumbers(e) {
      this._lineNumbers !== e && (this._lineNumbers = e, this._warnOnError("setLineNumbers", this._proxy.$trySetOptions(this._id, {
        lineNumbers: Pd.from(e)
      })));
    }
    assign(e) {
      const n = {};
      let a = !1;
      if (typeof e.tabSize < "u") {
        const r = this._validateTabSize(e.tabSize);
        r === "auto" ? (a = !0, n.tabSize = r) : typeof r == "number" && this._tabSize !== r && (this._tabSize = r, a = !0, n.tabSize = r);
      }
      if (typeof e.indentSize < "u") {
        const r = this._validateIndentSize(e.indentSize);
        r === "tabSize" ? (a = !0, n.indentSize = r) : typeof r == "number" && this._originalIndentSize !== r && (this._indentSize = r, this._originalIndentSize = r, a = !0, n.indentSize = r);
      }
      if (typeof e.insertSpaces < "u") {
        const r = this._validateInsertSpaces(e.insertSpaces);
        r === "auto" ? (a = !0, n.insertSpaces = r) : this._insertSpaces !== r && (this._insertSpaces = r, a = !0, n.insertSpaces = r);
      }
      typeof e.cursorStyle < "u" && this._cursorStyle !== e.cursorStyle && (this._cursorStyle = e.cursorStyle, a = !0, n.cursorStyle = e.cursorStyle), typeof e.lineNumbers < "u" && this._lineNumbers !== e.lineNumbers && (this._lineNumbers = e.lineNumbers, a = !0, n.lineNumbers = Pd.from(e.lineNumbers)), a && this._warnOnError("setOptions", this._proxy.$trySetOptions(this._id, n));
    }
    _warnOnError(e, n) {
      n.catch(a => {
        this._logService.warn(`ExtHostTextEditorOptions '${e}' failed:'`), this._logService.warn(a);
      });
    }
  },
  xxe = class {
    constructor(e, n, a, r, s, o, i, l) {
      this.id = e, this._proxy = n, this._logService = a, this._disposed = !1, this._hasDecorationsForKey = new Set(), this._selections = s, this._options = new Gxe(this._proxy, this.id, o, a), this._visibleRanges = i, this._viewColumn = l;
      const m = this;
      this.value = Object.freeze({
        get document() {
          return r.value;
        },
        set document(d) {
          throw new Ml("document");
        },
        get selection() {
          return m._selections && m._selections[0];
        },
        set selection(d) {
          if (!(d instanceof Ls)) throw Ze("selection");
          m._selections = [d], m._trySetSelection();
        },
        get selections() {
          return m._selections;
        },
        set selections(d) {
          if (!Array.isArray(d) || d.some(u => !(u instanceof Ls))) throw Ze("selections");
          m._selections = d, m._trySetSelection();
        },
        get visibleRanges() {
          return m._visibleRanges;
        },
        set visibleRanges(d) {
          throw new Ml("visibleRanges");
        },
        get diffInformation() {
          return m._diffInformation;
        },
        get options() {
          return m._options.value;
        },
        set options(d) {
          m._disposed || m._options.assign(d);
        },
        get viewColumn() {
          return m._viewColumn;
        },
        set viewColumn(d) {
          throw new Ml("viewColumn");
        },
        edit(d, u = {
          undoStopBefore: !0,
          undoStopAfter: !0
        }) {
          if (m._disposed) return Promise.reject(new Error("TextEditor#edit not possible on closed editors"));
          const p = new Lxe(r.value, u);
          return d(p), m._applyEdit(p);
        },
        insertSnippet(d, u, p = {
          undoStopBefore: !0,
          undoStopAfter: !0
        }) {
          if (m._disposed) return Promise.reject(new Error("TextEditor#insertSnippet not possible on closed editors"));
          let _;
          if (!u || Array.isArray(u) && u.length === 0) _ = m._selections.map(g => se.from(g));else if (u instanceof Ye) {
            const {
              lineNumber: g,
              column: v
            } = hn.from(u);
            _ = [{
              startLineNumber: g,
              startColumn: v,
              endLineNumber: g,
              endColumn: v
            }];
          } else if (u instanceof Be) _ = [se.from(u)];else {
            _ = [];
            for (const g of u) if (g instanceof Be) _.push(se.from(g));else {
              const {
                lineNumber: v,
                column: R
              } = hn.from(g);
              _.push({
                startLineNumber: v,
                startColumn: R,
                endLineNumber: v,
                endColumn: R
              });
            }
          }
          return p.keepWhitespace === void 0 && (p.keepWhitespace = !1), n.$tryInsertSnippet(e, r.value.version, d.value, _, p);
        },
        setDecorations(d, u) {
          const p = u.length === 0;
          p && !m._hasDecorationsForKey.has(d.key) || (p ? m._hasDecorationsForKey.delete(d.key) : m._hasDecorationsForKey.add(d.key), m._runOnProxy(() => {
            if (V6(u)) return n.$trySetDecorations(e, d.key, _Me(u));
            {
              const _ = new Array(4 * u.length);
              for (let g = 0, v = u.length; g < v; g++) {
                const R = u[g];
                _[4 * g] = R.start.line + 1, _[4 * g + 1] = R.start.character + 1, _[4 * g + 2] = R.end.line + 1, _[4 * g + 3] = R.end.character + 1;
              }
              return n.$trySetDecorationsFast(e, d.key, _);
            }
          }));
        },
        revealRange(d, u) {
          m._runOnProxy(() => n.$tryRevealRange(e, se.from(d), u || yO.Default));
        },
        show(d) {
          n.$tryShowEditor(e, Ma.from(d));
        },
        hide() {
          n.$tryHideEditor(e);
        },
        [Symbol.for("debug.description")]() {
          return `TextEditor(${this.document.uri.toString()})`;
        }
      });
    }
    dispose() {
      mt(!this._disposed), this._disposed = !0;
    }
    _acceptOptions(e) {
      mt(!this._disposed), this._options._accept(e);
    }
    _acceptVisibleRanges(e) {
      mt(!this._disposed), this._visibleRanges = e;
    }
    _acceptViewColumn(e) {
      mt(!this._disposed), this._viewColumn = e;
    }
    _acceptSelections(e) {
      mt(!this._disposed), this._selections = e;
    }
    _acceptDiffInformation(e) {
      mt(!this._disposed), this._diffInformation = e;
    }
    async _trySetSelection() {
      const e = this._selections.map(qs.from);
      return await this._runOnProxy(() => this._proxy.$trySetSelections(this.id, e)), this.value;
    }
    _applyEdit(e) {
      const n = e.finalize();
      if (n.edits.length === 0 && !n.setEndOfLine) return Promise.resolve(!0);
      const a = n.edits.map(s => s.range);
      a.sort((s, o) => s.end.line === o.end.line ? s.end.character === o.end.character ? s.start.line === o.start.line ? s.start.character - o.start.character : s.start.line - o.start.line : s.end.character - o.end.character : s.end.line - o.end.line);
      for (let s = 0, o = a.length - 1; s < o; s++) {
        const i = a[s].end;
        if (a[s + 1].start.isBefore(i)) return Promise.reject(new Error("Overlapping ranges are not allowed!"));
      }
      const r = n.edits.map(s => ({
        range: se.from(s.range),
        text: s.text,
        forceMoveMarkers: s.forceMoveMarkers
      }));
      return this._proxy.$tryApplyEdits(this.id, n.documentVersionId, r, {
        setEndOfLine: typeof n.setEndOfLine == "number" ? bd.from(n.setEndOfLine) : void 0,
        undoStopBefore: n.undoStopBefore,
        undoStopAfter: n.undoStopAfter
      });
    }
    _runOnProxy(e) {
      return this._disposed ? (this._logService.warn("TextEditor is closed/disposed"), Promise.resolve(void 0)) : e().then(() => this, n => (n instanceof Error && n.name === "DISPOSED" || this._logService.warn(n), null));
    }
  };
function Bxe(e) {
  if (e.lines) return e.lines;
  if (!e.contentChunks) throw new Error(`document '${e.uri.path}' has neither lines nor contentChunks`);
  let n = "";
  for (const a of e.contentChunks) n += a.toString();
  return zA(n);
}
var Fxe = class {
    constructor(e) {
      this.value = e, this._count = 0;
    }
    ref() {
      this._count++;
    }
    unref() {
      return --this._count === 0;
    }
  },
  DD = class {
    constructor(e, n) {
      this._extHostRpc = e, this._logService = n, this._activeEditorId = null, this._editors = new Map(), this._documents = new Ua(), this._onDidAddDocuments = new w(), this._onDidRemoveDocuments = new w(), this._onDidChangeVisibleTextEditors = new w(), this._onDidChangeActiveTextEditor = new w(), this.onDidAddDocuments = this._onDidAddDocuments.event, this.onDidRemoveDocuments = this._onDidRemoveDocuments.event, this.onDidChangeVisibleTextEditors = this._onDidChangeVisibleTextEditors.event, this.onDidChangeActiveTextEditor = this._onDidChangeActiveTextEditor.event;
    }
    $acceptDocumentsAndEditorsDelta(e) {
      this.acceptDocumentsAndEditorsDelta(e.value);
    }
    acceptDocumentsAndEditorsDelta(e) {
      const n = [],
        a = [],
        r = [];
      if (e.removedDocuments) for (const s of e.removedDocuments) {
        const o = A.revive(s),
          i = this._documents.get(o);
        i?.unref() && (this._documents.delete(o), n.push(i.value));
      }
      if (e.addedDocuments) for (const s of e.addedDocuments) {
        const o = A.revive(s.uri);
        let i = this._documents.get(o);
        if (i && o.scheme !== ue.vscodeNotebookCell && o.scheme !== ue.vscodeInteractiveInput) throw new Error(`document '${o} already exists!'`);
        i || (i = new Fxe(new Dxe(this._extHostRpc.getProxy(Te.MainThreadDocuments), o, Bxe(s), s.EOL, s.versionId, s.languageId, s.isDirty, s.encoding)), this._documents.set(o, i), a.push(i.value)), i.ref();
      }
      if (e.removedEditors) for (const s of e.removedEditors) {
        const o = this._editors.get(s);
        this._editors.delete(s), o && r.push(o);
      }
      if (e.addedEditors) for (const s of e.addedEditors) {
        const o = A.revive(s.documentUri);
        mt(this._documents.has(o), `document '${o}' does not exist`), mt(!this._editors.has(s.id), `editor '${s.id}' already exists!`);
        const i = this._documents.get(o).value,
          l = new xxe(s.id, this._extHostRpc.getProxy(Te.MainThreadTextEditors), this._logService, new nt(() => i.document), s.selections.map(qs.to), s.options, s.visibleRanges.map(m => se.to(m)), typeof s.editorPosition == "number" ? Ma.to(s.editorPosition) : void 0);
        this._editors.set(s.id, l);
      }
      e.newActiveEditor !== void 0 && (mt(e.newActiveEditor === null || this._editors.has(e.newActiveEditor), `active editor '${e.newActiveEditor}' does not exist`), this._activeEditorId = e.newActiveEditor), fi(n), fi(r), e.removedDocuments && this._onDidRemoveDocuments.fire(n), e.addedDocuments && this._onDidAddDocuments.fire(a), (e.removedEditors || e.addedEditors) && this._onDidChangeVisibleTextEditors.fire(this.allEditors().map(s => s.value)), e.newActiveEditor !== void 0 && this._onDidChangeActiveTextEditor.fire(this.activeEditor());
    }
    getDocument(e) {
      return this._documents.get(e)?.value;
    }
    allDocuments() {
      return Yr.map(this._documents.values(), e => e.value);
    }
    getEditor(e) {
      return this._editors.get(e);
    }
    activeEditor(e) {
      if (!this._activeEditorId) return;
      const n = this._editors.get(this._activeEditorId);
      return e ? n : n?.value;
    }
    allEditors() {
      return [...this._editors.values()];
    }
  };
DD = J([L(0, ze), L(1, en)], DD);