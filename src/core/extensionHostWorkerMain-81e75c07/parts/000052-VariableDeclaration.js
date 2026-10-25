var ExtensionPaths = class {
    constructor(e) {
      this._searchTree = e;
    }
    setSearchTree(e) {
      this._searchTree = e;
    }
    findSubstr(e) {
      return this._searchTree.findSubstr(e);
    }
    forEach(e) {
      return this._searchTree.forEach(e);
    }
  },
  SyncedActivationEventsReader = class {
    constructor(e) {
      this._map = new ExtensionIdentifierMap(), this.addActivationEvents(e);
    }
    readActivationEvents(e) {
      return this._map.get(e.identifier) ?? [];
    }
    addActivationEvents(e) {
      for (const a of Object.keys(e)) this._map.set(a, e[a]);
    }
  },
  PrefixSumComputer = class {
    constructor(e) {
      this.values = e, this.prefixSum = new Uint32Array(e.length), this.prefixSumValidIndex = new Int32Array(1), this.prefixSumValidIndex[0] = -1;
    }
    getCount() {
      return this.values.length;
    }
    insertValues(e, a) {
      e = toUint32(e);
      const n = this.values,
        t = this.prefixSum,
        s = a.length;
      return s === 0 ? !1 : (this.values = new Uint32Array(n.length + s), this.values.set(n.subarray(0, e), 0), this.values.set(n.subarray(e), e + s), this.values.set(a, e), e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), this.prefixSum = new Uint32Array(this.values.length), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(t.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
    }
    setValue(e, a) {
      return e = toUint32(e), a = toUint32(a), this.values[e] === a ? !1 : (this.values[e] = a, e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), !0);
    }
    removeValues(e, a) {
      e = toUint32(e), a = toUint32(a);
      const n = this.values,
        t = this.prefixSum;
      if (e >= n.length) return !1;
      const s = n.length - e;
      return a >= s && (a = s), a === 0 ? !1 : (this.values = new Uint32Array(n.length - a), this.values.set(n.subarray(0, e), 0), this.values.set(n.subarray(e + a), e), this.prefixSum = new Uint32Array(this.values.length), e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(t.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
    }
    getTotalSum() {
      return this.values.length === 0 ? 0 : this._getPrefixSum(this.values.length - 1);
    }
    getPrefixSum(e) {
      return e < 0 ? 0 : (e = toUint32(e), this._getPrefixSum(e));
    }
    _getPrefixSum(e) {
      if (e <= this.prefixSumValidIndex[0]) return this.prefixSum[e];
      let a = this.prefixSumValidIndex[0] + 1;
      a === 0 && (this.prefixSum[0] = this.values[0], a++), e >= this.values.length && (e = this.values.length - 1);
      for (let n = a; n <= e; n++) this.prefixSum[n] = this.prefixSum[n - 1] + this.values[n];
      return this.prefixSumValidIndex[0] = Math.max(this.prefixSumValidIndex[0], e), this.prefixSum[e];
    }
    getIndexOf(e) {
      e = Math.floor(e), this.getTotalSum();
      let a = 0,
        n = this.values.length - 1,
        t = 0,
        s = 0,
        r = 0;
      for (; a <= n;) if (t = a + (n - a) / 2 | 0, s = this.prefixSum[t], r = s - this.values[t], e < r) n = t - 1;else if (e >= s) a = t + 1;else break;
      return new PrefixSumIndexOfResult(t, e - r);
    }
  },
  PrefixSumIndexOfResult = class {
    constructor(e, a) {
      this.index = e, this.remainder = a, this._prefixSumIndexOfResultBrand = void 0, this.index = e, this.remainder = a;
    }
  },
  MEMORY_ESTIMATE_LINE_CHECK_INTERVAL = 64,
  MirrorTextModel = class {
    constructor(e, a, n, t) {
      this._uri = e, this._lines = a, this._eol = n, this._versionId = t, this._lineStarts = null, this._cachedTextValue = null;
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
      let a = 0;
      for (let s = 0; s < this._lines.length; s++) {
        if (s % MEMORY_ESTIMATE_LINE_CHECK_INTERVAL === 0 && e?.shouldContinue?.() === !1) return;
        a += this._lines[s].length;
      }
      const n = a * 2,
        t = this._cachedTextValue === null ? 0 : this._cachedTextValue.length * 2;
      return n + t;
    }
    onEvents(e) {
      e.eol && e.eol !== this._eol && (this._eol = e.eol, this._lineStarts = null);
      const a = e.changes;
      for (const n of a) this._acceptDeleteRange(n.range), this._acceptInsertText(new Position(n.range.startLineNumber, n.range.startColumn), n.text);
      this._versionId = e.versionId, this._cachedTextValue = null;
    }
    _ensureLineStarts() {
      if (!this._lineStarts) {
        const e = this._eol.length,
          a = this._lines.length,
          n = new Uint32Array(a);
        for (let t = 0; t < a; t++) n[t] = this._lines[t].length + e;
        this._lineStarts = new PrefixSumComputer(n);
      }
    }
    _setLineText(e, a) {
      this._lines[e] = a, this._lineStarts && this._lineStarts.setValue(e, this._lines[e].length + this._eol.length);
    }
    _acceptDeleteRange(e) {
      if (e.startLineNumber === e.endLineNumber) {
        if (e.startColumn === e.endColumn) return;
        this._setLineText(e.startLineNumber - 1, this._lines[e.startLineNumber - 1].substring(0, e.startColumn - 1) + this._lines[e.startLineNumber - 1].substring(e.endColumn - 1));
        return;
      }
      this._setLineText(e.startLineNumber - 1, this._lines[e.startLineNumber - 1].substring(0, e.startColumn - 1) + this._lines[e.endLineNumber - 1].substring(e.endColumn - 1)), this._lines.splice(e.startLineNumber, e.endLineNumber - e.startLineNumber), this._lineStarts && this._lineStarts.removeValues(e.startLineNumber, e.endLineNumber - e.startLineNumber);
    }
    _acceptInsertText(e, a) {
      if (a.length === 0) return;
      const n = splitLines(a);
      if (n.length === 1) {
        this._setLineText(e.lineNumber - 1, this._lines[e.lineNumber - 1].substring(0, e.column - 1) + n[0] + this._lines[e.lineNumber - 1].substring(e.column - 1));
        return;
      }
      n[n.length - 1] += this._lines[e.lineNumber - 1].substring(e.column - 1), this._setLineText(e.lineNumber - 1, this._lines[e.lineNumber - 1].substring(0, e.column - 1) + n[0]);
      const t = new Uint32Array(n.length - 1);
      for (let s = 1; s < n.length; s++) this._lines.splice(e.lineNumber + s - 1, 0, n[s]), t[s - 1] = n[s].length + this._eol.length;
      this._lineStarts && this._lineStarts.insertValues(e.lineNumber, t);
    }
  },
  USUAL_WORD_SEPARATORS = "`~!@#$%^&*()-=+[{]}\\|;:'\",.<>/?";
function createWordRegExp(e = "") {
  let a = "(-?\\d*\\.\\d\\w*)|([^";
  for (const n of USUAL_WORD_SEPARATORS) e.indexOf(n) >= 0 || (a += "\\" + n);
  return a += "\\s]+)", new RegExp(a, "g");
}
var DEFAULT_WORD_REGEXP = createWordRegExp();
function ensureValidWordDefinition(e) {
  let a = DEFAULT_WORD_REGEXP;
  if (e && e instanceof RegExp) if (e.global) a = e;else {
    let n = "g";
    e.ignoreCase && (n += "i"), e.multiline && (n += "m"), e.unicode && (n += "u"), a = new RegExp(e.source, n);
  }
  return a.lastIndex = 0, a;
}
var _defaultConfig = new LinkedList();
_defaultConfig.unshift({
  maxLen: 1e3,
  windowSize: 15,
  timeBudget: 150
});
function getWordAtText(e, a, n, t, s) {
  if (a = ensureValidWordDefinition(a), s || (s = Iterable.first(_defaultConfig)), n.length > s.maxLen) {
    let m = e - s.maxLen / 2;
    return m < 0 ? m = 0 : t += m, n = n.substring(m, e + s.maxLen / 2), getWordAtText(e, a, n, t, s);
  }
  const r = Date.now(),
    o = e - 1 - t;
  let i = -1,
    l = null;
  for (let m = 1; !(Date.now() - r >= s.timeBudget); m++) {
    const d = o - s.windowSize * m;
    a.lastIndex = Math.max(0, d);
    const c = _findRegexMatchEnclosingPosition(a, n, o, i);
    if (!c && l || (l = c, d <= 0)) break;
    i = d;
  }
  if (l) {
    const m = {
      word: l[0],
      startColumn: t + 1 + l.index,
      endColumn: t + 1 + l.index + l[0].length
    };
    return a.lastIndex = 0, m;
  }
  return null;
}
function _findRegexMatchEnclosingPosition(e, a, n, t) {
  let s;
  for (; s = e.exec(a);) {
    const r = s.index || 0;
    if (r <= n && e.lastIndex >= n) return s;
    if (t > 0 && r > t) return null;
  }
  return null;
}
var _languageId2WordDefinition = new Map();
function setWordDefinitionFor(e, a) {
  a ? _languageId2WordDefinition.set(e, a) : _languageId2WordDefinition.delete(e);
}
function getWordDefinitionFor(e) {
  return _languageId2WordDefinition.get(e);
}
var ExtHostDocumentData = class extends MirrorTextModel {
    constructor(e, a, n, t, s, r, o, i) {
      super(a, n, t, s), this._proxy = e, this._languageId = r, this._isDirty = o, this._encoding = i, this._isDisposed = !1;
    }
    dispose() {
      ok(!this._isDisposed), this._isDisposed = !0, this._isDirty = !1;
    }
    equalLines(e) {
      return equals(this._lines, e);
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
            return e._uri.scheme === Schemas.untitled;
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
          getText(a) {
            return a ? e._getTextInRange(a) : e.getText();
          },
          getTextLength(a) {
            return a ? e._getTextLengthInRange(a) : e.getTextLength();
          },
          get eol() {
            return e._eol === `
` ? EndOfLine.LF : EndOfLine.CRLF;
          },
          get lineCount() {
            return e._lines.length;
          },
          lineAt(a) {
            return e._lineAt(a);
          },
          offsetAt(a) {
            return e._offsetAt(a);
          },
          positionAt(a) {
            return e._positionAt(a);
          },
          validateRange(a) {
            return e._validateRange(a);
          },
          validatePosition(a) {
            return e._validatePosition(a);
          },
          getWordRangeAtPosition(a, n) {
            return e._getWordRangeAtPosition(a, n);
          },
          [Symbol.for("debug.description")]() {
            return `TextDocument(${e._uri.toString()})`;
          }
        };
      }
      return Object.freeze(this._document);
    }
    _acceptLanguageId(e) {
      ok(!this._isDisposed), this._languageId = e;
    }
    _acceptIsDirty(e) {
      ok(!this._isDisposed), this._isDirty = e;
    }
    _acceptEncoding(e) {
      ok(!this._isDisposed), this._encoding = e;
    }
    _save() {
      return this._isDisposed ? Promise.reject(new Error("Document has been closed")) : this._proxy.$trySaveDocument(this._uri);
    }
    _getTextInRange(e) {
      const a = this._validateRange(e);
      if (a.isEmpty) return "";
      if (a.isSingleLine) return this._lines[a.start.line].substring(a.start.character, a.end.character);
      const n = this._eol,
        t = a.start.line,
        s = a.end.line,
        r = [];
      r.push(this._lines[t].substring(a.start.character));
      for (let o = t + 1; o < s; o++) r.push(this._lines[o]);
      return r.push(this._lines[s].substring(0, a.end.character)), r.join(n);
    }
    _getTextLengthInRange(e) {
      const a = this._validateRange(e);
      return a.isEmpty ? 0 : a.isSingleLine ? a.end.character - a.start.character : this._offsetAt(a.end) - this._offsetAt(a.start);
    }
    _lineAt(e) {
      let a;
      if (e instanceof Position2 ? a = e.line : typeof e == "number" && (a = e), typeof a != "number" || a < 0 || a >= this._lines.length || Math.floor(a) !== a) throw new Error("Illegal value for `line`");
      return new ExtHostDocumentLine(a, this._lines[a], a === this._lines.length - 1);
    }
    _offsetAt(e) {
      return e = this._validatePosition(e), this._ensureLineStarts(), this._lineStarts.getPrefixSum(e.line - 1) + e.character;
    }
    _positionAt(e) {
      e = Math.floor(e), e = Math.max(0, e), this._ensureLineStarts();
      const a = this._lineStarts.getIndexOf(e),
        n = this._lines[a.index].length;
      return new Position2(a.index, Math.min(a.remainder, n));
    }
    _validateRange(e) {
      if (!(e instanceof Range2)) throw new Error("Invalid argument");
      const a = this._validatePosition(e.start),
        n = this._validatePosition(e.end);
      return a === e.start && n === e.end ? e : new Range2(a.line, a.character, n.line, n.character);
    }
    _validatePosition(e) {
      if (!(e instanceof Position2)) throw new Error("Invalid argument");
      if (this._lines.length === 0) return e.with(0, 0);
      let {
          line: a,
          character: n
        } = e,
        t = !1;
      if (a < 0) a = 0, n = 0, t = !0;else if (a >= this._lines.length) a = this._lines.length - 1, n = this._lines[a].length, t = !0;else {
        const s = this._lines[a].length;
        n < 0 ? (n = 0, t = !0) : n > s && (n = s, t = !0);
      }
      return t ? new Position2(a, n) : e;
    }
    _getWordRangeAtPosition(e, a) {
      const n = this._validatePosition(e);
      if (!a) a = getWordDefinitionFor(this._languageId);else if (regExpLeadsToEndlessLoop(a)) throw new Error(`[getWordRangeAtPosition]: ignoring custom regexp '${a.source}' because it matches the empty string.`);
      const t = getWordAtText(n.character + 1, ensureValidWordDefinition(a), this._lines[n.line], 0);
      if (t) return new Range2(n.line, t.startColumn - 1, n.line, t.endColumn - 1);
    }
  },
  ExtHostDocumentLine = class {
    constructor(e, a, n) {
      this._line = e, this._text = a, this._isLastLine = n;
    }
    get lineNumber() {
      return this._line;
    }
    get text() {
      return this._text;
    }
    get range() {
      return new Range2(this._line, 0, this._line, this._text.length);
    }
    get rangeIncludingLineBreak() {
      return this._isLastLine ? this.range : new Range2(this._line, 0, this._line + 1, 0);
    }
    get firstNonWhitespaceCharacterIndex() {
      return /^(\s*)/.exec(this._text)[1].length;
    }
    get isEmptyOrWhitespace() {
      return this.firstNonWhitespaceCharacterIndex === this._text.length;
    }
  },
  IdGenerator = class {
    constructor(e) {
      this._prefix = e, this._lastId = 0;
    }
    nextId() {
      return this._prefix + ++this._lastId;
    }
  },
  defaultGenerator = new IdGenerator("id#"),
  _TextEditorDecorationType = class us {
    constructor(a, n, t) {
      const s = us._Keys.nextId();
      a.$registerTextEditorDecorationType(n.identifier, s, DecorationRenderOptions.from(t)), this.value = Object.freeze({
        key: s,
        dispose() {
          a.$removeTextEditorDecorationType(s);
        }
      });
    }
  };
_TextEditorDecorationType._Keys = new IdGenerator("TextEditorDecorationType");
var TextEditorDecorationType = _TextEditorDecorationType,
  TextEditorEdit = class {
    constructor(e, a) {
      this._collectedEdits = [], this._setEndOfLine = void 0, this._finalized = !1, this._document = e, this._documentVersionId = e.version, this._undoStopBefore = a.undoStopBefore, this._undoStopAfter = a.undoStopAfter;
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
    replace(e, a) {
      this._throwIfFinalized();
      let n = null;
      if (e instanceof Position2) n = new Range2(e, e);else if (e instanceof Range2) n = e;else throw new Error("Unrecognized location");
      this._pushEdit(n, a, !1);
    }
    insert(e, a) {
      this._throwIfFinalized(), this._pushEdit(new Range2(e, e), a, !0);
    }
    delete(e) {
      this._throwIfFinalized();
      let a = null;
      if (e instanceof Range2) a = e;else throw new Error("Unrecognized location");
      this._pushEdit(a, null, !0);
    }
    _pushEdit(e, a, n) {
      const t = this._document.validateRange(e);
      this._collectedEdits.push({
        range: t,
        text: a,
        forceMoveMarkers: n
      });
    }
    setEndOfLine(e) {
      if (this._throwIfFinalized(), e !== EndOfLine.LF && e !== EndOfLine.CRLF) throw illegalArgument("endOfLine");
      this._setEndOfLine = e;
    }
  },
  ExtHostTextEditorOptions = class {
    constructor(e, a, n, t) {
      this._proxy = e, this._id = a, this._accept(n), this._logService = t;
      const s = this;
      this.value = {
        get tabSize() {
          return s._tabSize;
        },
        set tabSize(r) {
          s._setTabSize(r);
        },
        get indentSize() {
          return s._indentSize;
        },
        set indentSize(r) {
          s._setIndentSize(r);
        },
        get insertSpaces() {
          return s._insertSpaces;
        },
        set insertSpaces(r) {
          s._setInsertSpaces(r);
        },
        get cursorStyle() {
          return s._cursorStyle;
        },
        set cursorStyle(r) {
          s._setCursorStyle(r);
        },
        get lineNumbers() {
          return s._lineNumbers;
        },
        set lineNumbers(r) {
          s._setLineNumbers(r);
        }
      };
    }
    _accept(e) {
      this._tabSize = e.tabSize, this._indentSize = e.indentSize, this._originalIndentSize = e.originalIndentSize, this._insertSpaces = e.insertSpaces, this._cursorStyle = e.cursorStyle, this._lineNumbers = TextEditorLineNumbersStyle2.to(e.lineNumbers);
    }
    _validateTabSize(e) {
      if (e === "auto") return "auto";
      if (typeof e == "number") {
        const a = Math.floor(e);
        return a > 0 ? a : null;
      }
      if (typeof e == "string") {
        const a = parseInt(e, 10);
        return isNaN(a) ? null : a > 0 ? a : null;
      }
      return null;
    }
    _setTabSize(e) {
      const a = this._validateTabSize(e);
      if (a !== null) {
        if (typeof a == "number") {
          if (this._tabSize === a) return;
          this._tabSize = a;
        }
        this._warnOnError("setTabSize", this._proxy.$trySetOptions(this._id, {
          tabSize: a
        }));
      }
    }
    _validateIndentSize(e) {
      if (e === "tabSize") return "tabSize";
      if (typeof e == "number") {
        const a = Math.floor(e);
        return a > 0 ? a : null;
      }
      if (typeof e == "string") {
        const a = parseInt(e, 10);
        return isNaN(a) ? null : a > 0 ? a : null;
      }
      return null;
    }
    _setIndentSize(e) {
      const a = this._validateIndentSize(e);
      if (a !== null) {
        if (typeof a == "number") {
          if (this._originalIndentSize === a) return;
          this._indentSize = a, this._originalIndentSize = a;
        }
        this._warnOnError("setIndentSize", this._proxy.$trySetOptions(this._id, {
          indentSize: a
        }));
      }
    }
    _validateInsertSpaces(e) {
      return e === "auto" ? "auto" : e === "false" ? !1 : !!e;
    }
    _setInsertSpaces(e) {
      const a = this._validateInsertSpaces(e);
      if (typeof a == "boolean") {
        if (this._insertSpaces === a) return;
        this._insertSpaces = a;
      }
      this._warnOnError("setInsertSpaces", this._proxy.$trySetOptions(this._id, {
        insertSpaces: a
      }));
    }
    _setCursorStyle(e) {
      this._cursorStyle !== e && (this._cursorStyle = e, this._warnOnError("setCursorStyle", this._proxy.$trySetOptions(this._id, {
        cursorStyle: e
      })));
    }
    _setLineNumbers(e) {
      this._lineNumbers !== e && (this._lineNumbers = e, this._warnOnError("setLineNumbers", this._proxy.$trySetOptions(this._id, {
        lineNumbers: TextEditorLineNumbersStyle2.from(e)
      })));
    }
    assign(e) {
      const a = {};
      let n = !1;
      if (typeof e.tabSize < "u") {
        const t = this._validateTabSize(e.tabSize);
        t === "auto" ? (n = !0, a.tabSize = t) : typeof t == "number" && this._tabSize !== t && (this._tabSize = t, n = !0, a.tabSize = t);
      }
      if (typeof e.indentSize < "u") {
        const t = this._validateIndentSize(e.indentSize);
        t === "tabSize" ? (n = !0, a.indentSize = t) : typeof t == "number" && this._originalIndentSize !== t && (this._indentSize = t, this._originalIndentSize = t, n = !0, a.indentSize = t);
      }
      if (typeof e.insertSpaces < "u") {
        const t = this._validateInsertSpaces(e.insertSpaces);
        t === "auto" ? (n = !0, a.insertSpaces = t) : this._insertSpaces !== t && (this._insertSpaces = t, n = !0, a.insertSpaces = t);
      }
      typeof e.cursorStyle < "u" && this._cursorStyle !== e.cursorStyle && (this._cursorStyle = e.cursorStyle, n = !0, a.cursorStyle = e.cursorStyle), typeof e.lineNumbers < "u" && this._lineNumbers !== e.lineNumbers && (this._lineNumbers = e.lineNumbers, n = !0, a.lineNumbers = TextEditorLineNumbersStyle2.from(e.lineNumbers)), n && this._warnOnError("setOptions", this._proxy.$trySetOptions(this._id, a));
    }
    _warnOnError(e, a) {
      a.catch(n => {
        this._logService.warn(`ExtHostTextEditorOptions '${e}' failed:'`), this._logService.warn(n);
      });
    }
  },
  ExtHostTextEditor = class {
    constructor(e, a, n, t, s, r, o, i) {
      this.id = e, this._proxy = a, this._logService = n, this._disposed = !1, this._hasDecorationsForKey = new Set(), this._selections = s, this._options = new ExtHostTextEditorOptions(this._proxy, this.id, r, n), this._visibleRanges = o, this._viewColumn = i;
      const l = this;
      this.value = Object.freeze({
        get document() {
          return t.value;
        },
        set document(m) {
          throw new ReadonlyError("document");
        },
        get selection() {
          return l._selections && l._selections[0];
        },
        set selection(m) {
          if (!(m instanceof Selection)) throw illegalArgument("selection");
          l._selections = [m], l._trySetSelection();
        },
        get selections() {
          return l._selections;
        },
        set selections(m) {
          if (!Array.isArray(m) || m.some(d => !(d instanceof Selection))) throw illegalArgument("selections");
          l._selections = m, l._trySetSelection();
        },
        get visibleRanges() {
          return l._visibleRanges;
        },
        set visibleRanges(m) {
          throw new ReadonlyError("visibleRanges");
        },
        get diffInformation() {
          return l._diffInformation;
        },
        get options() {
          return l._options.value;
        },
        set options(m) {
          l._disposed || l._options.assign(m);
        },
        get viewColumn() {
          return l._viewColumn;
        },
        set viewColumn(m) {
          throw new ReadonlyError("viewColumn");
        },
        edit(m, d = {
          undoStopBefore: !0,
          undoStopAfter: !0
        }) {
          if (l._disposed) return Promise.reject(new Error("TextEditor#edit not possible on closed editors"));
          const c = new TextEditorEdit(t.value, d);
          return m(c), l._applyEdit(c);
        },
        insertSnippet(m, d, c = {
          undoStopBefore: !0,
          undoStopAfter: !0
        }) {
          if (l._disposed) return Promise.reject(new Error("TextEditor#insertSnippet not possible on closed editors"));
          let u;
          if (!d || Array.isArray(d) && d.length === 0) u = l._selections.map(_ => Range3.from(_));else if (d instanceof Position2) {
            const {
              lineNumber: _,
              column: T
            } = Position3.from(d);
            u = [{
              startLineNumber: _,
              startColumn: T,
              endLineNumber: _,
              endColumn: T
            }];
          } else if (d instanceof Range2) u = [Range3.from(d)];else {
            u = [];
            for (const _ of d) if (_ instanceof Range2) u.push(Range3.from(_));else {
              const {
                lineNumber: T,
                column: v
              } = Position3.from(_);
              u.push({
                startLineNumber: T,
                startColumn: v,
                endLineNumber: T,
                endColumn: v
              });
            }
          }
          return c.keepWhitespace === void 0 && (c.keepWhitespace = !1), a.$tryInsertSnippet(e, t.value.version, m.value, u, c);
        },
        setDecorations(m, d) {
          const c = d.length === 0;
          c && !l._hasDecorationsForKey.has(m.key) || (c ? l._hasDecorationsForKey.delete(m.key) : l._hasDecorationsForKey.add(m.key), l._runOnProxy(() => {
            if (isDecorationOptionsArr(d)) return a.$trySetDecorations(e, m.key, fromRangeOrRangeWithMessage(d));
            {
              const u = new Array(4 * d.length);
              for (let _ = 0, T = d.length; _ < T; _++) {
                const v = d[_];
                u[4 * _] = v.start.line + 1, u[4 * _ + 1] = v.start.character + 1, u[4 * _ + 2] = v.end.line + 1, u[4 * _ + 3] = v.end.character + 1;
              }
              return a.$trySetDecorationsFast(e, m.key, u);
            }
          }));
        },
        revealRange(m, d) {
          l._runOnProxy(() => a.$tryRevealRange(e, Range3.from(m), d || TextEditorRevealType.Default));
        },
        show(m) {
          a.$tryShowEditor(e, ViewColumn2.from(m));
        },
        hide() {
          a.$tryHideEditor(e);
        },
        [Symbol.for("debug.description")]() {
          return `TextEditor(${this.document.uri.toString()})`;
        }
      });
    }
    dispose() {
      ok(!this._disposed), this._disposed = !0;
    }
    _acceptOptions(e) {
      ok(!this._disposed), this._options._accept(e);
    }
    _acceptVisibleRanges(e) {
      ok(!this._disposed), this._visibleRanges = e;
    }
    _acceptViewColumn(e) {
      ok(!this._disposed), this._viewColumn = e;
    }
    _acceptSelections(e) {
      ok(!this._disposed), this._selections = e;
    }
    _acceptDiffInformation(e) {
      ok(!this._disposed), this._diffInformation = e;
    }
    async _trySetSelection() {
      const e = this._selections.map(Selection2.from);
      return await this._runOnProxy(() => this._proxy.$trySetSelections(this.id, e)), this.value;
    }
    _applyEdit(e) {
      const a = e.finalize();
      if (a.edits.length === 0 && !a.setEndOfLine) return Promise.resolve(!0);
      const n = a.edits.map(s => s.range);
      n.sort((s, r) => s.end.line === r.end.line ? s.end.character === r.end.character ? s.start.line === r.start.line ? s.start.character - r.start.character : s.start.line - r.start.line : s.end.character - r.end.character : s.end.line - r.end.line);
      for (let s = 0, r = n.length - 1; s < r; s++) {
        const o = n[s].end;
        if (n[s + 1].start.isBefore(o)) return Promise.reject(new Error("Overlapping ranges are not allowed!"));
      }
      const t = a.edits.map(s => ({
        range: Range3.from(s.range),
        text: s.text,
        forceMoveMarkers: s.forceMoveMarkers
      }));
      return this._proxy.$tryApplyEdits(this.id, a.documentVersionId, t, {
        setEndOfLine: typeof a.setEndOfLine == "number" ? EndOfLine2.from(a.setEndOfLine) : void 0,
        undoStopBefore: a.undoStopBefore,
        undoStopAfter: a.undoStopAfter
      });
    }
    _runOnProxy(e) {
      return this._disposed ? (this._logService.warn("TextEditor is closed/disposed"), Promise.resolve(void 0)) : e().then(() => this, a => (a instanceof Error && a.name === "DISPOSED" || this._logService.warn(a), null));
    }
  };
function modelAddedDataLines(e) {
  if (e.lines) return e.lines;
  if (!e.contentChunks) throw new Error(`document '${e.uri.path}' has neither lines nor contentChunks`);
  let a = "";
  for (const n of e.contentChunks) a += n.toString();
  return splitLines(a);
}
var Reference = class {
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
  ExtHostDocumentsAndEditors = class {
    constructor(e, a) {
      this._extHostRpc = e, this._logService = a, this._activeEditorId = null, this._editors = new Map(), this._documents = new ResourceMap(), this._onDidAddDocuments = new Emitter(), this._onDidRemoveDocuments = new Emitter(), this._onDidChangeVisibleTextEditors = new Emitter(), this._onDidChangeActiveTextEditor = new Emitter(), this.onDidAddDocuments = this._onDidAddDocuments.event, this.onDidRemoveDocuments = this._onDidRemoveDocuments.event, this.onDidChangeVisibleTextEditors = this._onDidChangeVisibleTextEditors.event, this.onDidChangeActiveTextEditor = this._onDidChangeActiveTextEditor.event;
    }
    $acceptDocumentsAndEditorsDelta(e) {
      this.acceptDocumentsAndEditorsDelta(e.value);
    }
    acceptDocumentsAndEditorsDelta(e) {
      const a = [],
        n = [],
        t = [];
      if (e.removedDocuments) for (const s of e.removedDocuments) {
        const r = URI.revive(s),
          o = this._documents.get(r);
        o?.unref() && (this._documents.delete(r), a.push(o.value));
      }
      if (e.addedDocuments) for (const s of e.addedDocuments) {
        const r = URI.revive(s.uri);
        let o = this._documents.get(r);
        if (o && r.scheme !== Schemas.vscodeNotebookCell && r.scheme !== Schemas.vscodeInteractiveInput) throw new Error(`document '${r} already exists!'`);
        o || (o = new Reference(new ExtHostDocumentData(this._extHostRpc.getProxy(MainContext.MainThreadDocuments), r, modelAddedDataLines(s), s.EOL, s.versionId, s.languageId, s.isDirty, s.encoding)), this._documents.set(r, o), n.push(o.value)), o.ref();
      }
      if (e.removedEditors) for (const s of e.removedEditors) {
        const r = this._editors.get(s);
        this._editors.delete(s), r && t.push(r);
      }
      if (e.addedEditors) for (const s of e.addedEditors) {
        const r = URI.revive(s.documentUri);
        ok(this._documents.has(r), `document '${r}' does not exist`), ok(!this._editors.has(s.id), `editor '${s.id}' already exists!`);
        const o = this._documents.get(r).value,
          i = new ExtHostTextEditor(s.id, this._extHostRpc.getProxy(MainContext.MainThreadTextEditors), this._logService, new Lazy(() => o.document), s.selections.map(Selection2.to), s.options, s.visibleRanges.map(l => Range3.to(l)), typeof s.editorPosition == "number" ? ViewColumn2.to(s.editorPosition) : void 0);
        this._editors.set(s.id, i);
      }
      e.newActiveEditor !== void 0 && (ok(e.newActiveEditor === null || this._editors.has(e.newActiveEditor), `active editor '${e.newActiveEditor}' does not exist`), this._activeEditorId = e.newActiveEditor), dispose(a), dispose(t), e.removedDocuments && this._onDidRemoveDocuments.fire(a), e.addedDocuments && this._onDidAddDocuments.fire(n), (e.removedEditors || e.addedEditors) && this._onDidChangeVisibleTextEditors.fire(this.allEditors().map(s => s.value)), e.newActiveEditor !== void 0 && this._onDidChangeActiveTextEditor.fire(this.activeEditor());
    }
    getDocument(e) {
      return this._documents.get(e)?.value;
    }
    allDocuments() {
      return Iterable.map(this._documents.values(), e => e.value);
    }
    getEditor(e) {
      return this._editors.get(e);
    }
    activeEditor(e) {
      if (!this._activeEditorId) return;
      const a = this._editors.get(this._activeEditorId);
      return e ? a : a?.value;
    }
    allEditors() {
      return [...this._editors.values()];
    }
  };
ExtHostDocumentsAndEditors = __decorate([__param(0, IExtHostRpcService), __param(1, ILogService)], ExtHostDocumentsAndEditors);