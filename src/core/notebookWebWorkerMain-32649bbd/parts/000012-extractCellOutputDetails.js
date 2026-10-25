function extractCellOutputDetails(e) {
  if (e.scheme !== Schemas.vscodeNotebookCellOutput) return;
  const t = new URLSearchParams(e.query),
    n = t.get("openIn");
  if (!n) return;
  const i = t.get("outputId") ?? void 0,
    r = parse2(e.with({
      scheme: Schemas.vscodeNotebookCell,
      query: null
    })),
    s = t.get("outputIndex") ? parseInt(t.get("outputIndex") || "", 10) : void 0;
  return {
    notebook: r ? r.notebook : e.with({
      scheme: t.get("notebookScheme") || Schemas.file,
      fragment: null,
      query: null
    }),
    openIn: n,
    outputId: i,
    outputIndex: s,
    cellHandle: r?.handle,
    cellFragment: e.fragment
  };
}
var NotebookDocumentWorkbenchService = class {
  constructor() {
    this._documents = new ResourceMap();
  }
  getNotebook(e) {
    if (e.scheme === Schemas.vscodeNotebookCell) {
      const t = parse2(e);
      if (t) {
        const n = this._documents.get(t.notebook);
        if (n) return n;
      }
    }
    if (e.scheme === Schemas.vscodeNotebookCellOutput) {
      const t = extractCellOutputDetails(e);
      if (t) {
        const n = this._documents.get(t.notebook);
        if (n) return n;
      }
    }
    return this._documents.get(e);
  }
  addNotebookDocument(e) {
    this._documents.set(e.uri, e);
  }
  removeNotebookDocument(e) {
    this._documents.delete(e.uri);
  }
};
registerSingleton(INotebookDocumentService, NotebookDocumentWorkbenchService, 1);
var CellKind = (e => (e[e.Markup = 1] = "Markup", e[e.Code = 2] = "Code", e))(CellKind || {}),
  NOTEBOOK_DISPLAY_ORDER = ["application/json", "application/javascript", "text/html", "image/svg+xml", Mimes.latex, Mimes.markdown, "image/png", "image/jpeg", Mimes.text],
  ACCESSIBLE_NOTEBOOK_DISPLAY_ORDER = [Mimes.latex, Mimes.markdown, "application/json", "text/html", "image/svg+xml", "image/png", "image/jpeg", Mimes.text],
  NotebookCellsChangeType = (e => (e[e.ModelChange = 1] = "ModelChange", e[e.Move = 2] = "Move", e[e.ChangeCellLanguage = 5] = "ChangeCellLanguage", e[e.Initialize = 6] = "Initialize", e[e.ChangeCellMetadata = 7] = "ChangeCellMetadata", e[e.Output = 8] = "Output", e[e.OutputItem = 9] = "OutputItem", e[e.ChangeCellContent = 10] = "ChangeCellContent", e[e.ChangeDocumentMetadata = 11] = "ChangeDocumentMetadata", e[e.ChangeCellInternalMetadata = 12] = "ChangeCellInternalMetadata", e[e.ChangeCellMime = 13] = "ChangeCellMime", e[e.Unknown = 100] = "Unknown", e))(NotebookCellsChangeType || {}),
  NotebookMetadataUri;
(e => {
  e.scheme = Schemas.vscodeNotebookMetadata;
  function t(i) {
    return generateMetadataUri(i);
  }
  e.generate = t;
  function n(i) {
    return parseMetadataUri(i);
  }
  e.parse = n;
})(NotebookMetadataUri || (NotebookMetadataUri = {}));
var CellUri;
(e => {
  e.scheme = Schemas.vscodeNotebookCell;
  function t(a, u) {
    return generate(a, u);
  }
  e.generate = t;
  function n(a) {
    return parse2(a);
  }
  e.parse = n;
  function i(a, u) {
    return a.with({
      scheme: Schemas.vscodeNotebookCellOutput,
      query: new URLSearchParams({
        openIn: "editor",
        outputId: u ?? "",
        notebookScheme: a.scheme !== Schemas.file ? a.scheme : ""
      }).toString()
    });
  }
  e.generateCellOutputUriWithId = i;
  function r(a, u, f) {
    return a.with({
      scheme: Schemas.vscodeNotebookCellOutput,
      fragment: u.fragment,
      query: new URLSearchParams({
        openIn: "notebook",
        outputIndex: String(f)
      }).toString()
    });
  }
  e.generateCellOutputUriWithIndex = r;
  function s(a) {
    return extractCellOutputDetails(a);
  }
  e.parseCellOutputUri = s;
  function o(a, u, f) {
    return e.generate(a, u).with({
      scheme: f
    });
  }
  e.generateCellPropertyUri = o;
  function l(a, u) {
    if (a.scheme === u) return e.parse(a.with({
      scheme: e.scheme
    }));
  }
  e.parseCellPropertyUri = l;
})(CellUri || (CellUri = {}));
var NOTEBOOK_EDITOR_CURSOR_BOUNDARY = new RawContextKey("notebookEditorCursorAtBoundary", "none"),
  NOTEBOOK_EDITOR_CURSOR_LINE_BOUNDARY = new RawContextKey("notebookEditorCursorAtLineBoundary", "none"),
  _NotebookWorkingCopyTypeIdentifier = class oe {
    static create(t, n) {
      return `${oe._prefix}${t}/${n ?? t}`;
    }
    static parse(t) {
      if (t.startsWith(oe._prefix)) {
        const n = t.substring(oe._prefix.length).split("/");
        if (n.length === 2) return {
          notebookType: n[0],
          viewType: n[1]
        };
      }
    }
  };
_NotebookWorkingCopyTypeIdentifier._prefix = "notebook/";
var textDecoder2 = new TextDecoder(),
  MOVE_CURSOR_1_LINE_COMMAND = "\x1B[A",
  MOVE_CURSOR_1_LINE_COMMAND_BYTES = MOVE_CURSOR_1_LINE_COMMAND.split("").map(e => e.charCodeAt(0)),
  BACKSPACE_CHARACTER = 8,
  CARRIAGE_RETURN_CHARACTER = 13,
  USUAL_WORD_SEPARATORS = "`~!@#$%^&*()-=+[{]}\\|;:'\",.<>/?";
function createWordRegExp(e = "") {
  let t = "(-?\\d*\\.\\d\\w*)|([^";
  for (const n of USUAL_WORD_SEPARATORS) e.indexOf(n) >= 0 || (t += "\\" + n);
  return t += "\\s]+)", new RegExp(t, "g");
}
var DEFAULT_WORD_REGEXP = createWordRegExp();
function ensureValidWordDefinition(e) {
  let t = DEFAULT_WORD_REGEXP;
  if (e && e instanceof RegExp) if (e.global) t = e;else {
    let n = "g";
    e.ignoreCase && (n += "i"), e.multiline && (n += "m"), e.unicode && (n += "u"), t = new RegExp(e.source, n);
  }
  return t.lastIndex = 0, t;
}
var _defaultConfig = new LinkedList();
_defaultConfig.unshift({
  maxLen: 1e3,
  windowSize: 15,
  timeBudget: 150
});
function getWordAtText(e, t, n, i, r) {
  if (t = ensureValidWordDefinition(t), r || (r = Iterable.first(_defaultConfig)), n.length > r.maxLen) {
    let u = e - r.maxLen / 2;
    return u < 0 ? u = 0 : i += u, n = n.substring(u, e + r.maxLen / 2), getWordAtText(e, t, n, i, r);
  }
  const s = Date.now(),
    o = e - 1 - i;
  let l = -1,
    a = null;
  for (let u = 1; !(Date.now() - s >= r.timeBudget); u++) {
    const f = o - r.windowSize * u;
    t.lastIndex = Math.max(0, f);
    const c = _findRegexMatchEnclosingPosition(t, n, o, l);
    if (!c && a || (a = c, f <= 0)) break;
    l = f;
  }
  if (a) {
    const u = {
      word: a[0],
      startColumn: i + 1 + a.index,
      endColumn: i + 1 + a.index + a[0].length
    };
    return t.lastIndex = 0, u;
  }
  return null;
}
function _findRegexMatchEnclosingPosition(e, t, n, i) {
  let r;
  for (; r = e.exec(t);) {
    const s = r.index || 0;
    if (s <= n && e.lastIndex >= n) return r;
    if (i > 0 && s > i) return null;
  }
  return null;
}
var PrefixSumComputer = class {
    constructor(e) {
      this.values = e, this.prefixSum = new Uint32Array(e.length), this.prefixSumValidIndex = new Int32Array(1), this.prefixSumValidIndex[0] = -1;
    }
    getCount() {
      return this.values.length;
    }
    insertValues(e, t) {
      e = toUint32(e);
      const n = this.values,
        i = this.prefixSum,
        r = t.length;
      return r === 0 ? !1 : (this.values = new Uint32Array(n.length + r), this.values.set(n.subarray(0, e), 0), this.values.set(n.subarray(e), e + r), this.values.set(t, e), e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), this.prefixSum = new Uint32Array(this.values.length), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(i.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
    }
    setValue(e, t) {
      return e = toUint32(e), t = toUint32(t), this.values[e] === t ? !1 : (this.values[e] = t, e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), !0);
    }
    removeValues(e, t) {
      e = toUint32(e), t = toUint32(t);
      const n = this.values,
        i = this.prefixSum;
      if (e >= n.length) return !1;
      const r = n.length - e;
      return t >= r && (t = r), t === 0 ? !1 : (this.values = new Uint32Array(n.length - t), this.values.set(n.subarray(0, e), 0), this.values.set(n.subarray(e + t), e), this.prefixSum = new Uint32Array(this.values.length), e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(i.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
    }
    getTotalSum() {
      return this.values.length === 0 ? 0 : this._getPrefixSum(this.values.length - 1);
    }
    getPrefixSum(e) {
      return e < 0 ? 0 : (e = toUint32(e), this._getPrefixSum(e));
    }
    _getPrefixSum(e) {
      if (e <= this.prefixSumValidIndex[0]) return this.prefixSum[e];
      let t = this.prefixSumValidIndex[0] + 1;
      t === 0 && (this.prefixSum[0] = this.values[0], t++), e >= this.values.length && (e = this.values.length - 1);
      for (let n = t; n <= e; n++) this.prefixSum[n] = this.prefixSum[n - 1] + this.values[n];
      return this.prefixSumValidIndex[0] = Math.max(this.prefixSumValidIndex[0], e), this.prefixSum[e];
    }
    getIndexOf(e) {
      e = Math.floor(e), this.getTotalSum();
      let t = 0,
        n = this.values.length - 1,
        i = 0,
        r = 0,
        s = 0;
      for (; t <= n;) if (i = t + (n - t) / 2 | 0, r = this.prefixSum[i], s = r - this.values[i], e < s) n = i - 1;else if (e >= r) t = i + 1;else break;
      return new PrefixSumIndexOfResult(i, e - s);
    }
  },
  PrefixSumIndexOfResult = class {
    constructor(e, t) {
      this.index = e, this.remainder = t, this._prefixSumIndexOfResultBrand = void 0, this.index = e, this.remainder = t;
    }
  },
  MEMORY_ESTIMATE_LINE_CHECK_INTERVAL = 64,
  MirrorTextModel = class {
    constructor(e, t, n, i) {
      this._uri = e, this._lines = t, this._eol = n, this._versionId = i, this._lineStarts = null, this._cachedTextValue = null;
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
      let t = 0;
      for (let r = 0; r < this._lines.length; r++) {
        if (r % MEMORY_ESTIMATE_LINE_CHECK_INTERVAL === 0 && e?.shouldContinue?.() === !1) return;
        t += this._lines[r].length;
      }
      const n = t * 2,
        i = this._cachedTextValue === null ? 0 : this._cachedTextValue.length * 2;
      return n + i;
    }
    onEvents(e) {
      e.eol && e.eol !== this._eol && (this._eol = e.eol, this._lineStarts = null);
      const t = e.changes;
      for (const n of t) this._acceptDeleteRange(n.range), this._acceptInsertText(new Position(n.range.startLineNumber, n.range.startColumn), n.text);
      this._versionId = e.versionId, this._cachedTextValue = null;
    }
    _ensureLineStarts() {
      if (!this._lineStarts) {
        const e = this._eol.length,
          t = this._lines.length,
          n = new Uint32Array(t);
        for (let i = 0; i < t; i++) n[i] = this._lines[i].length + e;
        this._lineStarts = new PrefixSumComputer(n);
      }
    }
    _setLineText(e, t) {
      this._lines[e] = t, this._lineStarts && this._lineStarts.setValue(e, this._lines[e].length + this._eol.length);
    }
    _acceptDeleteRange(e) {
      if (e.startLineNumber === e.endLineNumber) {
        if (e.startColumn === e.endColumn) return;
        this._setLineText(e.startLineNumber - 1, this._lines[e.startLineNumber - 1].substring(0, e.startColumn - 1) + this._lines[e.startLineNumber - 1].substring(e.endColumn - 1));
        return;
      }
      this._setLineText(e.startLineNumber - 1, this._lines[e.startLineNumber - 1].substring(0, e.startColumn - 1) + this._lines[e.endLineNumber - 1].substring(e.endColumn - 1)), this._lines.splice(e.startLineNumber, e.endLineNumber - e.startLineNumber), this._lineStarts && this._lineStarts.removeValues(e.startLineNumber, e.endLineNumber - e.startLineNumber);
    }
    _acceptInsertText(e, t) {
      if (t.length === 0) return;
      const n = splitLines(t);
      if (n.length === 1) {
        this._setLineText(e.lineNumber - 1, this._lines[e.lineNumber - 1].substring(0, e.column - 1) + n[0] + this._lines[e.lineNumber - 1].substring(e.column - 1));
        return;
      }
      n[n.length - 1] += this._lines[e.lineNumber - 1].substring(e.column - 1), this._setLineText(e.lineNumber - 1, this._lines[e.lineNumber - 1].substring(0, e.column - 1) + n[0]);
      const i = new Uint32Array(n.length - 1);
      for (let r = 1; r < n.length; r++) this._lines.splice(e.lineNumber + r - 1, 0, n[r]), i[r - 1] = n[r].length + this._eol.length;
      this._lineStarts && this._lineStarts.insertValues(e.lineNumber, i);
    }
  },
  STOP_SYNC_MODEL_DELTA_TIME_MS = 60 * 1e3,
  MirrorModel = class extends MirrorTextModel {
    get uri() {
      return this._uri;
    }
    get eol() {
      return this._eol;
    }
    getValue() {
      return this.getText();
    }
    findMatches(e) {
      const t = [];
      for (let n = 0; n < this._lines.length; n++) {
        const i = this._lines[n],
          r = this.offsetAt(new Position(n + 1, 1)),
          s = i.matchAll(e);
        for (const o of s) (o.index || o.index === 0) && (o.index = o.index + r), t.push(o);
      }
      return t;
    }
    getLinesContent() {
      return this._lines.slice(0);
    }
    getLineCount() {
      return this._lines.length;
    }
    getLineContent(e) {
      return this._lines[e - 1];
    }
    getWordAtPosition(e, t) {
      const n = getWordAtText(e.column, ensureValidWordDefinition(t), this._lines[e.lineNumber - 1], 0);
      return n ? new Range(e.lineNumber, n.startColumn, e.lineNumber, n.endColumn) : null;
    }
    getWordUntilPosition(e, t) {
      const n = this.getWordAtPosition(e, t);
      return n ? {
        word: this._lines[e.lineNumber - 1].substring(n.startColumn - 1, e.column - 1),
        startColumn: n.startColumn,
        endColumn: e.column
      } : {
        word: "",
        startColumn: e.column,
        endColumn: e.column
      };
    }
    words(e) {
      const t = this._lines,
        n = this._wordenize.bind(this);
      let i = 0,
        r = "",
        s = 0,
        o = [];
      return {
        *[Symbol.iterator]() {
          for (;;) if (s < o.length) {
            const l = r.substring(o[s].start, o[s].end);
            s += 1, yield l;
          } else if (i < t.length) r = t[i], o = n(r, e), s = 0, i += 1;else break;
        }
      };
    }
    getLineWords(e, t) {
      const n = this._lines[e - 1],
        i = this._wordenize(n, t),
        r = [];
      for (const s of i) r.push({
        word: n.substring(s.start, s.end),
        startColumn: s.start + 1,
        endColumn: s.end + 1
      });
      return r;
    }
    _wordenize(e, t) {
      const n = [];
      let i;
      for (t.lastIndex = 0; (i = t.exec(e)) && i[0].length !== 0;) n.push({
        start: i.index,
        end: i.index + i[0].length
      });
      return n;
    }
    getValueInRange(e) {
      if (e = this._validateRange(e), e.startLineNumber === e.endLineNumber) return this._lines[e.startLineNumber - 1].substring(e.startColumn - 1, e.endColumn - 1);
      const t = this._eol,
        n = e.startLineNumber - 1,
        i = e.endLineNumber - 1,
        r = [];
      r.push(this._lines[n].substring(e.startColumn - 1));
      for (let s = n + 1; s < i; s++) r.push(this._lines[s]);
      return r.push(this._lines[i].substring(0, e.endColumn - 1)), r.join(t);
    }
    offsetAt(e) {
      return e = this._validatePosition(e), this._ensureLineStarts(), this._lineStarts.getPrefixSum(e.lineNumber - 2) + (e.column - 1);
    }
    positionAt(e) {
      e = Math.floor(e), e = Math.max(0, e), this._ensureLineStarts();
      const t = this._lineStarts.getIndexOf(e),
        n = this._lines[t.index].length;
      return {
        lineNumber: 1 + t.index,
        column: 1 + Math.min(t.remainder, n)
      };
    }
    _validateRange(e) {
      const t = this._validatePosition({
          lineNumber: e.startLineNumber,
          column: e.startColumn
        }),
        n = this._validatePosition({
          lineNumber: e.endLineNumber,
          column: e.endColumn
        });
      return t.lineNumber !== e.startLineNumber || t.column !== e.startColumn || n.lineNumber !== e.endLineNumber || n.column !== e.endColumn ? {
        startLineNumber: t.lineNumber,
        startColumn: t.column,
        endLineNumber: n.lineNumber,
        endColumn: n.column
      } : e;
    }
    _validatePosition(e) {
      if (!Position.isIPosition(e)) throw new Error("bad position");
      let {
          lineNumber: t,
          column: n
        } = e,
        i = !1;
      if (t < 1) t = 1, n = 1, i = !0;else if (t > this._lines.length) t = this._lines.length, n = this._lines[t - 1].length + 1, i = !0;else {
        const r = this._lines[t - 1].length + 1;
        n < 1 ? (n = 1, i = !0) : n > r && (n = r, i = !0);
      }
      return i ? {
        lineNumber: t,
        column: n
      } : e;
    }
  };
function matchCellBasedOnSimilarties(e, t) {
  const n = {
      modifiedToOriginal: new Map(),
      originalToModified: new Map()
    },
    i = [],
    r = new Map(),
    s = new Set(),
    o = new Map(),
    l = (u, f) => {
      if (r.has(u)) return !1;
      const c = o.get(u)?.dist ?? Number.MAX_SAFE_INTEGER;
      return f.editCount < c;
    },
    a = (u, f) => {
      r.set(f, u), s.add(u);
    };
  for (let u = 0; u < e.length; u++) {
    const f = e[u],
      {
        index: c,
        editCount: h,
        percentage: p
      } = computeClosestCell({
        cell: f,
        index: u
      }, t, !0, n, l);
    c >= 0 && h === 0 ? (a(u, c), i.push({
      modified: u,
      original: c,
      dist: h,
      percentage: p,
      possibleOriginal: c
    })) : (o.set(c, {
      dist: h,
      modifiedIndex: u
    }), i.push({
      modified: u,
      original: -1,
      dist: h,
      percentage: p,
      possibleOriginal: c
    }));
  }
  return i.forEach((u, f) => {
    if (u.original >= 0) return;
    const c = f > 0 ? findLast(i, S => S.original >= 0, f - 1) : void 0,
      h = c?.original ?? -1,
      p = c?.modified ?? -1,
      m = i.slice(f + 1).find(S => S.original >= 0),
      g = new Set(),
      _ = i.findIndex((S, y) => y > f && S.original >= 0),
      E = _ >= 0 ? i[_].original : -1;
    t.forEach((S, y) => {
      if (r.has(y)) {
        g.add(y);
        return;
      }
      m && y >= m.original && g.add(y), E >= 0 && y > E && g.add(y);
    });
    const d = e[f];
    if (u.original === -1 && u.possibleOriginal >= 0 && !g.has(u.possibleOriginal) && l(u.possibleOriginal, {
      editCount: u.dist
    })) {
      a(f, u.possibleOriginal), u.original = u.possibleOriginal;
      return;
    }
    if (h > 0 && p > 0 && h === p && (_ >= 0 ? _ : e.length - 1) === (E >= 0 ? E : t.length - 1) && !g.has(f) && f < t.length) {
      const S = (_ >= 0 ? _ : e.length) - p,
        y = (E >= 0 ? E : t.length) - h;
      if (S === y && d.cellKind === t[f].cellKind) {
        a(f, f), u.original = f;
        return;
      }
    }
    const {
      index: L,
      percentage: O
    } = computeClosestCell({
      cell: d,
      index: f
    }, t, !1, n, (S, y) => {
      if (g.has(S)) return !1;
      if (_ > 0 || h > 0) {
        const U = n.originalToModified.get(S);
        if (U && h < S && Array.from(U).find(([k, T]) => k === f || k >= _ || s.has(f) ? !1 : T.editCount < y.editCount)) return !1;
      }
      return !g.has(S);
    });
    if (L >= 0 && f > 0 && i[f - 1].original === L - 1) {
      a(f, L), i[f].original = L;
      return;
    }
    const b = f > 0 && t.length > i[f - 1].original ? i[f - 1].original + 1 : -1,
      x = f > 0 && b >= 0 && b < t.length ? t[b].getValue() : void 0;
    if (L >= 0 && f > 0 && typeof x == "string" && !r.has(b) && (d.getValue().includes(x) || x.includes(d.getValue()))) {
      a(f, b), i[f].original = b;
      return;
    }
    if (O < 90 || f === 0 && i.length === 1) {
      a(f, L), i[f].original = L;
      return;
    }
  }), i;
}
function computeClosestCell({
  cell: e,
  index: t
}, n, i, r, s) {
  let o = 1 / 0,
    l = -1;
  const a = e.internalMetadata?.internalId;
  if (a) {
    const f = n.findIndex(c => c.internalMetadata?.internalId === a);
    if (f >= 0) return {
      index: f,
      editCount: 0,
      percentage: Number.MAX_SAFE_INTEGER
    };
  }
  for (let f = 0; f < n.length; f++) {
    if (n[f].cellKind !== e.cellKind) continue;
    const c = n[f].getValue(),
      h = r.modifiedToOriginal.get(t) ?? new Map(),
      p = h.get(f) ?? {
        editCount: computeNumberOfEdits(e, n[f])
      };
    h.set(f, p), r.modifiedToOriginal.set(t, h);
    const m = r.originalToModified.get(f) ?? new Map();
    if (m.set(t, p), r.originalToModified.set(f, m), !!s(f, p) && !(c.length === 0 && i)) {
      if (c === e.getValue() && e.getValue().length > 0) return {
        index: f,
        editCount: 0,
        percentage: 0
      };
      p.editCount < o && (o = p.editCount, l = f);
    }
  }
  if (l === -1) return {
    index: -1,
    editCount: Number.MAX_SAFE_INTEGER,
    percentage: Number.MAX_SAFE_INTEGER
  };
  const u = !e.getValue().length && !n[l].getValue().length ? 0 : e.getValue().length ? o * 100 / e.getValue().length : Number.MAX_SAFE_INTEGER;
  return {
    index: l,
    editCount: o,
    percentage: u
  };
}
function computeNumberOfEdits(e, t) {
  return e.getValue() === t.getValue() ? 0 : computeLevenshteinDistance(e.getValue(), t.getValue());
}
function computeDiff(e, t, n) {
  const i = n.cellsDiff.changes,
    r = [];
  let s = 0,
    o = 0,
    l = -1;
  for (let a = 0; a < i.length; a++) {
    const u = i[a];
    for (let c = 0; c < u.originalStart - s; c++) {
      const h = e.cells[s + c],
        p = t.cells[o + c];
      h.getHashValue() === p.getHashValue() ? r.push({
        originalCellIndex: s + c,
        modifiedCellIndex: o + c,
        type: "unchanged"
      }) : (l === -1 && (l = r.length), r.push({
        originalCellIndex: s + c,
        modifiedCellIndex: o + c,
        type: "modified"
      }));
    }
    const f = computeModifiedLCS(u, e, t);
    f.length && l === -1 && (l = r.length), r.push(...f), s = u.originalStart + u.originalLength, o = u.modifiedStart + u.modifiedLength;
  }
  for (let a = s; a < e.cells.length; a++) r.push({
    originalCellIndex: a,
    modifiedCellIndex: a - s + o,
    type: "unchanged"
  });
  return {
    cellDiffInfo: r,
    firstChangeIndex: l
  };
}
function computeModifiedLCS(e, t, n) {
  const i = [],
    r = Math.min(e.originalLength, e.modifiedLength);
  for (let s = 0; s < r; s++) {
    const o = t.cells[e.originalStart + s],
      l = n.cells[e.modifiedStart + s];
    if (o.cellKind !== l.cellKind) i.push({
      originalCellIndex: e.originalStart + s,
      type: "delete"
    }), i.push({
      modifiedCellIndex: e.modifiedStart + s,
      type: "insert"
    });else {
      const a = o.equal(l);
      i.push({
        originalCellIndex: e.originalStart + s,
        modifiedCellIndex: e.modifiedStart + s,
        type: a ? "unchanged" : "modified"
      });
    }
  }
  for (let s = r; s < e.originalLength; s++) i.push({
    originalCellIndex: e.originalStart + s,
    type: "delete"
  });
  for (let s = r; s < e.modifiedLength; s++) i.push({
    modifiedCellIndex: e.modifiedStart + s,
    type: "insert"
  });
  return i;
}
var PREFIX_FOR_UNMATCHED_ORIGINAL_CELLS = "unmatchedOriginalCell",
  MirrorCell = class {
    constructor(e, t, n, i, r, s, o, l, a, u) {
      this.handle = e, this._eol = i, this.language = s, this.cellKind = o, this.outputs = l, this.metadata = a, this.internalMetadata = u, this.textModel = new MirrorModel(t, n, i, r);
    }
    get eol() {
      return this._eol === `\r
` ? 2 : 1;
    }
    onEvents(e) {
      this.textModel.onEvents(e), this._hash = void 0;
    }
    getValue() {
      return this.textModel.getValue();
    }
    getLinesContent() {
      return this.textModel.getLinesContent();
    }
    getComparisonValue() {
      return this._hash ??= this._getHash();
    }
    _getHash() {
      let e = numberHash(104579, 0);
      e = doHash(this.language, e), e = doHash(this.getValue(), e), e = doHash(this.metadata, e), e = doHash(this.internalMetadata?.internalId || "", e);
      for (const n of this.outputs) {
        e = doHash(n.metadata, e);
        for (const i of n.outputs) e = doHash(i.mime, e);
      }
      const t = this.outputs.flatMap(n => n.outputs.map(i => hash(Array.from(i.data.buffer))));
      for (const n of t) e = numberHash(n, e);
      return e;
    }
  },
  MirrorNotebookDocument = class {
    constructor(e, t, n, i) {
      this.uri = e, this.cells = t, this.metadata = n, this.transientDocumentMetadata = i;
    }
    acceptModelChanged(e) {
      e.rawEvents.forEach(t => {
        if (t.kind === NotebookCellsChangeType.ModelChange) this._spliceNotebookCells(t.changes);else if (t.kind === NotebookCellsChangeType.Move) {
          const n = this.cells.splice(t.index, 1);
          this.cells.splice(t.newIdx, 0, ...n);
        } else if (t.kind === NotebookCellsChangeType.Output) {
          const n = this.cells[t.index];
          n.outputs = t.outputs;
        } else if (t.kind === NotebookCellsChangeType.ChangeCellLanguage) {
          this._assertIndex(t.index);
          const n = this.cells[t.index];
          n.language = t.language;
        } else if (t.kind === NotebookCellsChangeType.ChangeCellMetadata) {
          this._assertIndex(t.index);
          const n = this.cells[t.index];
          n.metadata = t.metadata;
        } else if (t.kind === NotebookCellsChangeType.ChangeCellInternalMetadata) {
          this._assertIndex(t.index);
          const n = this.cells[t.index];
          n.internalMetadata = t.internalMetadata;
        } else t.kind === NotebookCellsChangeType.ChangeDocumentMetadata && (this.metadata = t.metadata);
      });
    }
    _assertIndex(e) {
      if (e < 0 || e >= this.cells.length) throw new Error(`Illegal index ${e}. Cells length: ${this.cells.length}`);
    }
    _spliceNotebookCells(e) {
      e.reverse().forEach(t => {
        const i = t[2].map(r => new MirrorCell(r.handle, URI.parse(r.url), r.source, r.eol, r.versionId, r.language, r.cellKind, r.outputs, r.metadata));
        this.cells.splice(t[0], t[1], ...i);
      });
    }
  },
  CellSequence = class ge {
    constructor(t) {
      this.hashValue = t;
    }
    static create(t) {
      const n = t.cells.map(i => i.getComparisonValue());
      return new ge(n);
    }
    static createWithCellId(t, n) {
      const i = t.map(r => n ? `${doHash(r.internalMetadata?.internalId, numberHash(104579, 0))}#${r.getComparisonValue()}` : `${doHash(r.internalMetadata?.internalId, numberHash(104579, 0))}}`);
      return new ge(i);
    }
    getElements() {
      return this.hashValue;
    }
  },
  NotebookWorker = class {
    constructor() {
      this._models = Object.create(null);
    }
    dispose() {}
    $acceptNewModel(e, t, n, i) {
      this._models[e] = new MirrorNotebookDocument(URI.parse(e), i.map(r => new MirrorCell(r.handle, URI.parse(r.url), r.source, r.eol, r.versionId, r.language, r.cellKind, r.outputs, r.metadata, r.internalMetadata)), t, n);
    }
    $acceptModelChanged(e, t) {
      this._models[e]?.acceptModelChanged(t);
    }
    $acceptCellModelChanged(e, t, n) {
      this._models[e].cells.find(r => r.handle === t)?.onEvents(n);
    }
    $acceptRemovedModel(e) {
      this._models[e] && delete this._models[e];
    }
    async $computeDiff(e, t) {
      const n = this._getModel(e),
        i = this._getModel(t),
        r = new NotebookTextModelFacade(n),
        s = new NotebookTextModelFacade(i),
        o = filter(n.metadata, _ => !n.transientDocumentMetadata[_]),
        l = filter(i.metadata, _ => !i.transientDocumentMetadata[_]),
        a = JSON.stringify(o) !== JSON.stringify(l),
        u = new LcsDiff(CellSequence.create(n), CellSequence.create(i)).ComputeDiff(!1);
      if (u.changes.length === 0) return {
        metadataChanged: a,
        cellsDiff: u
      };
      if (computeDiff(r, s, {
        cellsDiff: {
          changes: u.changes,
          quitEarly: !1
        },
        metadataChanged: !1
      }).cellDiffInfo.every(_ => _.type === "modified")) return {
        metadataChanged: a,
        cellsDiff: u
      };
      let c = this.canComputeDiffWithCellIds(n, i);
      if (!c) {
        const _ = matchCellBasedOnSimilarties(i.cells, n.cells);
        _.some(E => E.original !== -1) && (this.updateCellIdsBasedOnMappings(_, n.cells, i.cells), c = !0);
      }
      if (!c) return {
        metadataChanged: a,
        cellsDiff: u
      };
      const h = new LcsDiff(CellSequence.createWithCellId(n.cells), CellSequence.createWithCellId(i.cells)).ComputeDiff(!1),
        p = computeDiff(r, s, {
          cellsDiff: {
            changes: h.changes,
            quitEarly: !1
          },
          metadataChanged: !1
        }).cellDiffInfo;
      let m = 0;
      const g = [];
      return h.changes.forEach(_ => {
        if (!_.originalLength && _.modifiedLength) {
          const E = p.findIndex(d => d.type === "insert" && d.modifiedCellIndex === _.modifiedStart);
          p.slice(m, E).forEach(d => {
            if (d.type === "unchanged" || d.type === "modified") {
              const L = n.cells[d.originalCellIndex],
                O = i.cells[d.modifiedCellIndex];
              (d.type === "modified" || L.getComparisonValue() !== O.getComparisonValue()) && g.push(new DiffChange(d.originalCellIndex, 1, d.modifiedCellIndex, 1));
            }
          }), g.push(_), m = E + 1;
        } else if (_.originalLength && !_.modifiedLength) {
          const E = p.findIndex(d => d.type === "delete" && d.originalCellIndex === _.originalStart);
          p.slice(m, E).forEach(d => {
            if (d.type === "unchanged" || d.type === "modified") {
              const L = n.cells[d.originalCellIndex],
                O = i.cells[d.modifiedCellIndex];
              (d.type === "modified" || L.getComparisonValue() !== O.getComparisonValue()) && g.push(new DiffChange(d.originalCellIndex, 1, d.modifiedCellIndex, 1));
            }
          }), g.push(_), m = E + 1;
        } else {
          const E = p.findIndex(d => d.type === "delete" && d.originalCellIndex === _.originalStart || d.type === "insert" && d.modifiedCellIndex === _.modifiedStart);
          p.slice(m, E).forEach(d => {
            if (d.type === "unchanged" || d.type === "modified") {
              const L = n.cells[d.originalCellIndex],
                O = i.cells[d.modifiedCellIndex];
              (d.type === "modified" || L.getComparisonValue() !== O.getComparisonValue()) && g.push(new DiffChange(d.originalCellIndex, 1, d.modifiedCellIndex, 1));
            }
          }), g.push(_), m = E + 1;
        }
      }), p.slice(m).forEach(_ => {
        if (_.type === "unchanged" || _.type === "modified") {
          const E = n.cells[_.originalCellIndex],
            d = i.cells[_.modifiedCellIndex];
          (_.type === "modified" || E.getComparisonValue() !== d.getComparisonValue()) && g.push(new DiffChange(_.originalCellIndex, 1, _.modifiedCellIndex, 1));
        }
      }), {
        metadataChanged: a,
        cellsDiff: {
          changes: g,
          quitEarly: !1
        }
      };
    }
    canComputeDiffWithCellIds(e, t) {
      return this.canComputeDiffWithCellInternalIds(e, t) || this.canComputeDiffWithCellMetadataIds(e, t);
    }
    canComputeDiffWithCellInternalIds(e, t) {
      const n = e.cells.map((r, s) => ({
          index: s,
          id: r.internalMetadata?.internalId || ""
        })),
        i = t.cells.map((r, s) => ({
          index: s,
          id: r.internalMetadata?.internalId || ""
        }));
      return n.some(r => !r.id) || i.some(r => !r.id) ? !1 : n.some(r => i.find(s => s.id === r.id));
    }
    canComputeDiffWithCellMetadataIds(e, t) {
      const n = e.cells.map((r, s) => ({
          index: s,
          id: r.metadata?.id || ""
        })),
        i = t.cells.map((r, s) => ({
          index: s,
          id: r.metadata?.id || ""
        }));
      return n.some(r => !r.id) || i.some(r => !r.id) || n.every(r => !i.find(s => s.id === r.id)) ? !1 : (e.cells.map((r, s) => {
        r.internalMetadata = r.internalMetadata || {}, r.internalMetadata.internalId = r.metadata?.id || "";
      }), t.cells.map((r, s) => {
        r.internalMetadata = r.internalMetadata || {}, r.internalMetadata.internalId = r.metadata?.id || "";
      }), !0);
    }
    isOriginalCellMatchedWithModifiedCell(e) {
      return (e.internalMetadata?.internalId || "").startsWith(PREFIX_FOR_UNMATCHED_ORIGINAL_CELLS);
    }
    updateCellIdsBasedOnMappings(e, t, n) {
      const i = new Map();
      return t.map((r, s) => {
        r.internalMetadata = r.internalMetadata || {
          internalId: ""
        }, r.internalMetadata.internalId = `${PREFIX_FOR_UNMATCHED_ORIGINAL_CELLS}${generateUuid()}`;
        const o = e.find(l => l.original === s);
        o && (r.internalMetadata.internalId = generateUuid(), i.set(o.modified, r.internalMetadata.internalId));
      }), n.map((r, s) => {
        r.internalMetadata = r.internalMetadata || {
          internalId: ""
        }, r.internalMetadata.internalId = i.get(s) ?? generateUuid();
      }), !0;
    }
    $canPromptRecommendation(e) {
      const n = this._getModel(e).cells;
      for (let i = 0; i < n.length; i++) {
        const r = n[i];
        if (r.cellKind === CellKind.Markup || r.language !== "python") continue;
        const o = new SearchParams("import\\s*pandas|from\\s*pandas", !0, !1, null).parseSearchRequest();
        if (!o) continue;
        const l = new PieceTreeTextBufferBuilder();
        l.acceptChunk(r.getValue());
        const u = l.finish(!0).create(r.eol).textBuffer,
          f = u.getLineCount(),
          c = Math.min(f, 20),
          h = new Range(1, 1, c, u.getLineLength(c) + 1);
        if (u.findMatchesLineByLine(h, o, !0, 1).length > 0) return !0;
      }
      return !1;
    }
    _getModel(e) {
      return this._models[e];
    }
  };
function create() {
  return new NotebookWorker();
}
var NotebookTextModelFacade = class {
    constructor(e) {
      this.notebook = e, this.cells = e.cells.map(t => new NotebookCellTextModelFacade(t));
    }
  },
  NotebookCellTextModelFacade = class {
    constructor(e) {
      this.cell = e;
    }
    get cellKind() {
      return this.cell.cellKind;
    }
    getHashValue() {
      return this.cell.getComparisonValue();
    }
    equal(e) {
      return e.cellKind !== this.cellKind ? !1 : this.getHashValue() === e.getHashValue();
    }
  };
bootstrapWebWorker(create);