var TextChange = class Ne {
    constructor(a, n, t, s) {
      this.oldPosition = a, this.oldText = n, this.newPosition = t, this.newText = s;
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
    shift(a) {
      return new Ne(this.oldPosition + a, this.oldText, this.newPosition + a, this.newText);
    }
    toString() {
      return this.oldText.length === 0 ? `(insert@${this.oldPosition} "${escapeNewLine(this.newText)}")` : this.newText.length === 0 ? `(delete@${this.oldPosition} "${escapeNewLine(this.oldText)}")` : `(replace@${this.oldPosition} "${escapeNewLine(this.oldText)}" with "${escapeNewLine(this.newText)}")`;
    }
    static _writeStringSize(a) {
      return 4 + 2 * a.length;
    }
    static _writeString(a, n, t) {
      const s = n.length;
      writeUInt32BE(a, s, t), t += 4;
      for (let r = 0; r < s; r++) writeUInt16LE(a, n.charCodeAt(r), t), t += 2;
      return t;
    }
    static _readString(a, n) {
      const t = readUInt32BE(a, n);
      return n += 4, decodeUTF16LE(a, n, t);
    }
    writeSize() {
      return 8 + Ne._writeStringSize(this.oldText) + Ne._writeStringSize(this.newText);
    }
    write(a, n) {
      return writeUInt32BE(a, this.oldPosition, n), n += 4, writeUInt32BE(a, this.newPosition, n), n += 4, n = Ne._writeString(a, this.oldText, n), n = Ne._writeString(a, this.newText, n), n;
    }
    static read(a, n, t) {
      const s = readUInt32BE(a, n);
      n += 4;
      const r = readUInt32BE(a, n);
      n += 4;
      const o = Ne._readString(a, n);
      n += Ne._writeStringSize(o);
      const i = Ne._readString(a, n);
      return n += Ne._writeStringSize(i), t.push(new Ne(s, o, r, i)), n;
    }
  },
  PieceTreeTextBuffer = class gn extends Disposable {
    constructor(a, n, t, s, r, o, i) {
      super(), this._onDidChangeContent = this._register(new Emitter()), this.onDidChangeContent = this._onDidChangeContent.event, this._BOM = n, this._mightContainNonBasicASCII = !o, this._mightContainRTL = s, this._mightContainUnusualLineTerminators = r, this._pieceTree = new PieceTreeBase(a, t, i);
    }
    equals(a) {
      return !(a instanceof gn) || this._BOM !== a._BOM || this.getEOL() !== a.getEOL() ? !1 : this._pieceTree.equal(a._pieceTree);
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
    createSnapshot(a) {
      return this._pieceTree.createSnapshot(a ? this._BOM : "");
    }
    getOffsetAt(a, n) {
      return this._pieceTree.getOffsetAt(a, n);
    }
    getPositionAt(a) {
      return this._pieceTree.getPositionAt(a);
    }
    getRangeAt(a, n) {
      const t = a + n,
        s = this.getPositionAt(a),
        r = this.getPositionAt(t);
      return new Range(s.lineNumber, s.column, r.lineNumber, r.column);
    }
    getValueInRange(a, n = 0) {
      if (a.isEmpty()) return "";
      const t = this._getEndOfLine(n);
      return this._pieceTree.getValueInRange(a, t);
    }
    getValueLengthInRange(a, n = 0) {
      if (a.isEmpty()) return 0;
      if (a.startLineNumber === a.endLineNumber) return a.endColumn - a.startColumn;
      const t = this.getOffsetAt(a.startLineNumber, a.startColumn),
        s = this.getOffsetAt(a.endLineNumber, a.endColumn);
      let r = 0;
      const o = this._getEndOfLine(n),
        i = this.getEOL();
      if (o.length !== i.length) {
        const l = o.length - i.length,
          m = a.endLineNumber - a.startLineNumber;
        r = l * m;
      }
      return s - t + r;
    }
    getCharacterCountInRange(a, n = 0) {
      if (this._mightContainNonBasicASCII) {
        let t = 0;
        const s = a.startLineNumber,
          r = a.endLineNumber;
        for (let o = s; o <= r; o++) {
          const i = this.getLineContent(o),
            l = o === s ? a.startColumn - 1 : 0,
            m = o === r ? a.endColumn - 1 : i.length;
          for (let d = l; d < m; d++) isHighSurrogate(i.charCodeAt(d)) ? (t = t + 1, d = d + 1) : t = t + 1;
        }
        return t += this._getEndOfLine(n).length * (r - s), t;
      }
      return this.getValueLengthInRange(a, n);
    }
    getNearestChunk(a) {
      return this._pieceTree.getNearestChunk(a);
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
    getLineContent(a) {
      return this._pieceTree.getLineContent(a);
    }
    getLineCharCode(a, n) {
      return this._pieceTree.getLineCharCode(a, n);
    }
    getCharCode(a) {
      return this._pieceTree.getCharCode(a);
    }
    getLineLength(a) {
      return this._pieceTree.getLineLength(a);
    }
    getLineMinColumn(a) {
      return 1;
    }
    getLineMaxColumn(a) {
      return this.getLineLength(a) + 1;
    }
    getLineFirstNonWhitespaceColumn(a) {
      const n = firstNonWhitespaceIndex(this.getLineContent(a));
      return n === -1 ? 0 : n + 1;
    }
    getLineLastNonWhitespaceColumn(a) {
      const n = lastNonWhitespaceIndex(this.getLineContent(a));
      return n === -1 ? 0 : n + 2;
    }
    _getEndOfLine(a) {
      switch (a) {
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
    setEOL(a) {
      this._pieceTree.setEOL(a);
    }
    applyEdits(a, n, t) {
      let s = this._mightContainRTL,
        r = this._mightContainUnusualLineTerminators,
        o = this._mightContainNonBasicASCII,
        i = !0,
        l = [];
      for (let v = 0; v < a.length; v++) {
        const g = a[v];
        i && g._isTracked && (i = !1);
        const h = g.range;
        if (g.text) {
          let M = !0;
          o || (M = !isBasicASCII(g.text), o = M), !s && M && (s = containsRTL(g.text)), !r && M && (r = containsUnusualLineTerminators(g.text));
        }
        let S = "",
          y = 0,
          A = 0,
          C = 0;
        if (g.text) {
          let M;
          [y, A, C, M] = countEOL(g.text);
          const b = this.getEOL();
          M === 0 || M === (b === `\r
` ? 2 : 1) ? S = g.text : S = g.text.replace(/\r\n|\r|\n/g, b);
        }
        l[v] = {
          sortIndex: v,
          identifier: g.identifier || null,
          range: h,
          rangeOffset: this.getOffsetAt(h.startLineNumber, h.startColumn),
          rangeLength: this.getValueLengthInRange(h),
          text: S,
          eolCount: y,
          firstLineLength: A,
          lastLineLength: C,
          forceMoveMarkers: !!g.forceMoveMarkers,
          isAutoWhitespaceEdit: g.isAutoWhitespaceEdit || !1
        };
      }
      l.sort(gn._sortOpsAscending);
      let m = !1;
      for (let v = 0, g = l.length - 1; v < g; v++) {
        const h = l[v].range.getEndPosition(),
          S = l[v + 1].range.getStartPosition();
        if (S.isBeforeOrEqual(h)) {
          if (S.isBefore(h)) throw new Error("Overlapping ranges are not allowed!");
          m = !0;
        }
      }
      i && (l = this._reduceOperations(l));
      const d = t || n ? gn._getInverseEditRanges(l) : [],
        c = [];
      if (n) for (let v = 0; v < l.length; v++) {
        const g = l[v],
          h = d[v];
        if (g.isAutoWhitespaceEdit && g.range.isEmpty()) for (let S = h.startLineNumber; S <= h.endLineNumber; S++) {
          let y = "";
          S === h.startLineNumber && (y = this.getLineContent(g.range.startLineNumber), firstNonWhitespaceIndex(y) !== -1) || c.push({
            lineNumber: S,
            oldContent: y
          });
        }
      }
      let u = null;
      if (t) {
        let v = 0;
        u = [];
        for (let g = 0; g < l.length; g++) {
          const h = l[g],
            S = d[g],
            y = this.getValueInRange(h.range),
            A = h.rangeOffset + v;
          v += h.text.length - y.length, u[g] = {
            sortIndex: h.sortIndex,
            identifier: h.identifier,
            range: S,
            text: y,
            textChange: new TextChange(h.rangeOffset, y, A, h.text)
          };
        }
        m || u.sort((g, h) => g.sortIndex - h.sortIndex);
      }
      this._mightContainRTL = s, this._mightContainUnusualLineTerminators = r, this._mightContainNonBasicASCII = o;
      const _ = this._doApplyEdits(l);
      let T = null;
      if (n && c.length > 0) {
        c.sort((v, g) => g.lineNumber - v.lineNumber), T = [];
        for (let v = 0, g = c.length; v < g; v++) {
          const h = c[v].lineNumber;
          if (v > 0 && c[v - 1].lineNumber === h) continue;
          const S = c[v].oldContent,
            y = this.getLineContent(h);
          y.length === 0 || y === S || firstNonWhitespaceIndex(y) !== -1 || T.push(h);
        }
      }
      return this._onDidChangeContent.fire(), new ApplyEditsResult(u, _, T);
    }
    _reduceOperations(a) {
      return a.length < 1e3 ? a : [this._toSingleEditOperation(a)];
    }
    _toSingleEditOperation(a) {
      let n = !1;
      const t = a[0].range,
        s = a[a.length - 1].range,
        r = new Range(t.startLineNumber, t.startColumn, s.endLineNumber, s.endColumn);
      let o = t.startLineNumber,
        i = t.startColumn;
      const l = [];
      for (let _ = 0, T = a.length; _ < T; _++) {
        const v = a[_],
          g = v.range;
        n = n || v.forceMoveMarkers, l.push(this.getValueInRange(new Range(o, i, g.startLineNumber, g.startColumn))), v.text.length > 0 && l.push(v.text), o = g.endLineNumber, i = g.endColumn;
      }
      const m = l.join(""),
        [d, c, u] = countEOL(m);
      return {
        sortIndex: 0,
        identifier: a[0].identifier,
        range: r,
        rangeOffset: this.getOffsetAt(r.startLineNumber, r.startColumn),
        rangeLength: this.getValueLengthInRange(r, 0),
        text: m,
        eolCount: d,
        firstLineLength: c,
        lastLineLength: u,
        forceMoveMarkers: n,
        isAutoWhitespaceEdit: !1
      };
    }
    _doApplyEdits(a) {
      a.sort(gn._sortOpsDescending);
      const n = [];
      for (let t = 0; t < a.length; t++) {
        const s = a[t],
          r = s.range.startLineNumber,
          o = s.range.startColumn,
          i = s.range.endLineNumber,
          l = s.range.endColumn;
        if (r === i && o === l && s.text.length === 0) continue;
        s.text ? (this._pieceTree.delete(s.rangeOffset, s.rangeLength), this._pieceTree.insert(s.rangeOffset, s.text, !0)) : this._pieceTree.delete(s.rangeOffset, s.rangeLength);
        const m = new Range(r, o, i, l);
        n.push({
          range: m,
          rangeLength: s.rangeLength,
          text: s.text,
          rangeOffset: s.rangeOffset,
          forceMoveMarkers: s.forceMoveMarkers,
          eolCount: s.eolCount,
          firstLineLength: s.firstLineLength,
          lastLineLength: s.lastLineLength
        });
      }
      return n;
    }
    findMatchesLineByLine(a, n, t, s) {
      return this._pieceTree.findMatchesLineByLine(a, n, t, s);
    }
    getPieceTree() {
      return this._pieceTree;
    }
    static _getInverseEditRange(a, n) {
      const t = a.startLineNumber,
        s = a.startColumn,
        [r, o, i] = countEOL(n);
      let l;
      if (n.length > 0) {
        const m = r + 1;
        m === 1 ? l = new Range(t, s, t, s + o) : l = new Range(t, s, t + m - 1, i + 1);
      } else l = new Range(t, s, t, s);
      return l;
    }
    static _getInverseEditRanges(a) {
      const n = [];
      let t = 0,
        s = 0,
        r = null;
      for (let o = 0, i = a.length; o < i; o++) {
        const l = a[o];
        let m, d;
        r ? r.range.endLineNumber === l.range.startLineNumber ? (m = t, d = s + (l.range.startColumn - r.range.endColumn)) : (m = t + (l.range.startLineNumber - r.range.endLineNumber), d = l.range.startColumn) : (m = l.range.startLineNumber, d = l.range.startColumn);
        let c;
        if (l.text.length > 0) {
          const u = l.eolCount + 1;
          u === 1 ? c = new Range(m, d, m, d + l.firstLineLength) : c = new Range(m, d, m + u - 1, l.lastLineLength + 1);
        } else c = new Range(m, d, m, d);
        t = c.endLineNumber, s = c.endColumn, n.push(c), r = l;
      }
      return n;
    }
    static _sortOpsAscending(a, n) {
      const t = Range.compareRangesUsingEnds(a.range, n.range);
      return t === 0 ? a.sortIndex - n.sortIndex : t;
    }
    static _sortOpsDescending(a, n) {
      const t = Range.compareRangesUsingEnds(a.range, n.range);
      return t === 0 ? n.sortIndex - a.sortIndex : -t;
    }
  },
  PieceTreeTextBufferFactory = class {
    constructor(e, a, n, t, s, r, o, i, l) {
      this._chunks = e, this._bom = a, this._cr = n, this._lf = t, this._crlf = s, this._containsRTL = r, this._containsUnusualLineTerminators = o, this._isBasicASCII = i, this._normalizeEOL = l;
    }
    _getEOL(e) {
      const a = this._cr + this._lf + this._crlf,
        n = this._cr + this._crlf;
      return a === 0 ? e === 1 ? `
` : `\r
` : n > a / 2 ? `\r
` : `
`;
    }
    create(e) {
      const a = this._getEOL(e),
        n = this._chunks;
      if (this._normalizeEOL && (a === `\r
` && (this._cr > 0 || this._lf > 0) || a === `
` && (this._cr > 0 || this._crlf > 0))) for (let s = 0, r = n.length; s < r; s++) {
        const o = n[s].buffer.replace(/\r\n|\r|\n/g, a),
          i = createLineStartsFast(o);
        n[s] = new StringBuffer(o, i);
      }
      const t = new PieceTreeTextBuffer(n, this._bom, a, this._containsRTL, this._containsUnusualLineTerminators, this._isBasicASCII, this._normalizeEOL);
      return {
        textBuffer: t,
        disposable: t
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
      const a = e.charCodeAt(e.length - 1);
      a === CharCode.CarriageReturn || a >= 55296 && a <= 56319 ? (this._acceptChunk1(e.substr(0, e.length - 1), !1), this._hasPreviousChar = !0, this._previousChar = a) : (this._acceptChunk1(e, !1), this._hasPreviousChar = !1, this._previousChar = a);
    }
    _acceptChunk1(e, a) {
      !a && e.length === 0 || (this._hasPreviousChar ? this._acceptChunk2(String.fromCharCode(this._previousChar) + e) : this._acceptChunk2(e));
    }
    _acceptChunk2(e) {
      const a = createLineStarts(this._tmpLineStarts, e);
      this.chunks.push(new StringBuffer(e, a.lineStarts)), this.cr += a.cr, this.lf += a.lf, this.crlf += a.crlf, a.isBasicASCII || (this.isBasicASCII = !1, this.containsRTL || (this.containsRTL = containsRTL(e)), this.containsUnusualLineTerminators || (this.containsUnusualLineTerminators = containsUnusualLineTerminators(e)));
    }
    finish(e = !0) {
      return this._finish(), new PieceTreeTextBufferFactory(this.chunks, this.BOM, this.cr, this.lf, this.crlf, this.containsRTL, this.containsUnusualLineTerminators, this.isBasicASCII, e);
    }
    _finish() {
      if (this.chunks.length === 0 && this._acceptChunk1("", !0), this._hasPreviousChar) {
        this._hasPreviousChar = !1;
        const e = this.chunks[this.chunks.length - 1];
        e.buffer += String.fromCharCode(this._previousChar);
        const a = createLineStartsFast(e.buffer);
        e.lineStarts = a, this._previousChar === CharCode.CarriageReturn && this.cr++;
      }
    }
  },
  CellSearchModel = class extends Disposable {
    constructor(e, a, n) {
      super(), this._source = e, this._inputTextBuffer = a, this._outputs = n, this._outputTextBuffers = void 0;
    }
    _getFullModelRange(e) {
      const a = e.getLineCount();
      return new Range(1, 1, a, this._getLineMaxColumn(e, a));
    }
    _getLineMaxColumn(e, a) {
      if (a < 1 || a > e.getLineCount()) throw new Error("Illegal value for lineNumber");
      return e.getLineLength(a) + 1;
    }
    get inputTextBuffer() {
      if (!this._inputTextBuffer) {
        const e = new PieceTreeTextBufferBuilder();
        e.acceptChunk(this._source);
        const a = e.finish(!0),
          {
            textBuffer: n,
            disposable: t
          } = a.create(1);
        this._inputTextBuffer = n, this._register(t);
      }
      return this._inputTextBuffer;
    }
    get outputTextBuffers() {
      return this._outputTextBuffers || (this._outputTextBuffers = this._outputs.map(e => {
        const a = new PieceTreeTextBufferBuilder();
        a.acceptChunk(e);
        const n = a.finish(!0),
          {
            textBuffer: t,
            disposable: s
          } = n.create(1);
        return this._register(s), t;
      })), this._outputTextBuffers;
    }
    findInInputs(e) {
      const n = new SearchParams(e, !1, !1, null).parseSearchRequest();
      if (!n) return [];
      const t = this._getFullModelRange(this.inputTextBuffer);
      return this.inputTextBuffer.findMatchesLineByLine(t, n, !0, 5e3);
    }
    findInOutputs(e) {
      const n = new SearchParams(e, !1, !1, null).parseSearchRequest();
      return n ? this.outputTextBuffers.map(t => {
        const s = t.findMatchesLineByLine(this._getFullModelRange(t), n, !0, 5e3);
        if (s.length !== 0) return {
          textBuffer: t,
          matches: s
        };
      }).filter(t => !!t) : [];
    }
  };
function genericCellMatchesToTextSearchMatches(e, a) {
  let n = -1;
  const t = [];
  let s = [];
  return e.forEach(o => {
    o.range.startLineNumber !== n && s.length > 0 && (t.push([...s]), s = []), s.push(o), n = o.range.endLineNumber;
  }), s.length > 0 && t.push([...s]), t.map(o => {
    const i = [],
      l = o[0].range.startLineNumber,
      m = o[o.length - 1].range.endLineNumber;
    for (let d = l; d <= m; d++) i.push(a.getLineContent(d));
    return new TextSearchMatch(i.join(`
`) + `
`, o.map(d => new Range(d.range.startLineNumber - 1, d.range.startColumn - 1, d.range.endLineNumber - 1, d.range.endColumn - 1)));
  });
}
var applicationConfigurationNodeBase = Object.freeze({
    id: "application",
    order: 100,
    title: localize(4270, null),
    type: "object"
  }),
  workbenchConfigurationNodeBase = Object.freeze({
    id: "workbench",
    order: 7,
    title: localize(4271, null),
    type: "object"
  }),
  securityConfigurationNodeBase = Object.freeze({
    id: "security",
    scope: 1,
    title: localize(4272, null),
    type: "object",
    order: 7
  }),
  problemsConfigurationNodeBase = Object.freeze({
    id: "problems",
    title: localize(4273, null),
    type: "object",
    order: 101
  }),
  windowConfigurationNodeBase = Object.freeze({
    id: "window",
    order: 8,
    title: localize(4274, null),
    type: "object"
  }),
  Extensions5 = {
    ConfigurationMigration: "base.contributions.configuration.migration"
  },
  ConfigurationMigrationRegistry = class {
    constructor() {
      this.migrations = [], this._onDidRegisterConfigurationMigrations = new Emitter(), this.onDidRegisterConfigurationMigration = this._onDidRegisterConfigurationMigrations.event;
    }
    registerConfigurationMigrations(e) {
      this.migrations.push(...e);
    }
  },
  configurationMigrationRegistry = new ConfigurationMigrationRegistry();
Registry.add(Extensions5.ConfigurationMigration, configurationMigrationRegistry);
var ConfigurationMigrationWorkbenchContribution = class extends Disposable {
  constructor(e, a) {
    super(), this.configurationService = e, this.workspaceService = a, this._register(this.workspaceService.onDidChangeWorkspaceFolders(async n => {
      for (const t of n.added) await this.migrateConfigurationsForFolder(t, configurationMigrationRegistry.migrations);
    })), this.migrateConfigurations(configurationMigrationRegistry.migrations), this._register(configurationMigrationRegistry.onDidRegisterConfigurationMigration(n => this.migrateConfigurations(n)));
  }
  async migrateConfigurations(e) {
    await this.migrateConfigurationsForFolder(void 0, e);
    for (const a of this.workspaceService.getWorkspace().folders) await this.migrateConfigurationsForFolder(a, e);
  }
  async migrateConfigurationsForFolder(e, a) {
    await Promise.all([a.map(n => this.migrateConfigurationsForFolderAndOverride(n, e?.uri))]);
  }
  async migrateConfigurationsForFolderAndOverride(e, a) {
    const n = this.configurationService.inspect(e.key, {
        resource: a
      }),
      t = this.workspaceService.getWorkbenchState() === 3 ? [["user", 2], ["userLocal", 3], ["userRemote", 4], ["workspace", 5], ["workspaceFolder", 6]] : [["user", 2], ["userLocal", 3], ["userRemote", 4], ["workspace", 5]];
    for (const [s, r] of t) {
      const o = n[s];
      if (!o) continue;
      const i = [];
      if (o.value !== void 0) {
        const l = await this.runMigration(e, s, o.value, a, void 0);
        for (const m of l ?? []) i.push([m, []]);
      }
      for (const {
        identifiers: l,
        value: m
      } of o.overrides ?? []) if (m !== void 0) {
        const d = await this.runMigration(e, s, m, a, l);
        for (const c of d ?? []) i.push([c, l]);
      }
      i.length && (await Promise.allSettled(i.map(async ([[l, m], d]) => this.configurationService.updateValue(l, m.value, {
        resource: a,
        overrideIdentifiers: d
      }, r))));
    }
  }
  async runMigration(e, a, n, t, s) {
    const r = i => {
        const m = this.configurationService.inspect(i, {
          resource: t
        })[a];
        if (m) return s ? m.overrides?.find(({
          identifiers: d
        }) => equals2(d, s))?.value : m.value;
      },
      o = await e.migrateFn(n, r);
    return Array.isArray(o) ? o : [[e.key, o]];
  }
};
ConfigurationMigrationWorkbenchContribution.ID = "workbench.contrib.configurationMigration", ConfigurationMigrationWorkbenchContribution = __decorate([__param(0, IConfigurationService), __param(1, IWorkspaceContextService)], ConfigurationMigrationWorkbenchContribution);
var DynamicWorkbenchSecurityConfiguration = class extends Disposable {
  constructor(e) {
    super(), this.remoteAgentService = e, this._ready = new DeferredPromise(), this.ready = this._ready.p, this.create();
  }
  async create() {
    try {
      await this.doCreate();
    } finally {
      this._ready.complete();
    }
  }
  async doCreate() {
    if (!isWindows && (await this.remoteAgentService.getEnvironment())?.os !== OperatingSystem.Windows) return;
    Registry.as(Extensions2.Configuration).registerConfiguration({
      ...securityConfigurationNodeBase,
      properties: {
        "security.allowedUNCHosts": {
          type: "array",
          items: {
            type: "string",
            pattern: "^[^\\\\]+$",
            patternErrorMessage: localize(4275, null)
          },
          default: [],
          markdownDescription: localize(4276, null),
          scope: 3
        },
        "security.restrictUNCAccess": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(4277, null),
          scope: 3
        }
      }
    });
  }
};
DynamicWorkbenchSecurityConfiguration.ID = "workbench.contrib.dynamicWorkbenchSecurityConfiguration", DynamicWorkbenchSecurityConfiguration = __decorate([__param(0, IRemoteAgentService)], DynamicWorkbenchSecurityConfiguration);
var CONFIG_NEW_WINDOW_PROFILE = "window.newWindowProfile",
  DynamicWindowConfiguration = class extends Disposable {
    constructor(e, a) {
      super(), this.userDataProfilesService = e, this.configurationService = a, this.registerNewWindowProfileConfiguration(), this._register(this.userDataProfilesService.onDidChangeProfiles(n => this.registerNewWindowProfileConfiguration())), this.setNewWindowProfile(), this.checkAndResetNewWindowProfileConfig(), this._register(a.onDidChangeConfiguration(n => {
        n.source !== 7 && n.affectsConfiguration(CONFIG_NEW_WINDOW_PROFILE) && this.setNewWindowProfile();
      })), this._register(this.userDataProfilesService.onDidChangeProfiles(() => this.checkAndResetNewWindowProfileConfig()));
    }
    registerNewWindowProfileConfiguration() {
      const e = Registry.as(Extensions2.Configuration),
        a = {
          ...windowConfigurationNodeBase,
          properties: {
            [CONFIG_NEW_WINDOW_PROFILE]: {
              type: ["string", "null"],
              default: null,
              enum: [...this.userDataProfilesService.profiles.map(n => n.name), null],
              enumItemLabels: [...this.userDataProfilesService.profiles.map(n => ""), localize(4278, null)],
              description: localize(4279, null),
              scope: 1
            }
          }
        };
      this.configurationNode ? e.updateConfigurations({
        add: [a],
        remove: [this.configurationNode]
      }) : e.registerConfiguration(a), this.configurationNode = a;
    }
    setNewWindowProfile() {
      const e = this.configurationService.getValue(CONFIG_NEW_WINDOW_PROFILE);
      this.newWindowProfile = e ? this.userDataProfilesService.profiles.find(a => a.name === e) : void 0;
    }
    checkAndResetNewWindowProfileConfig() {
      const e = this.configurationService.getValue(CONFIG_NEW_WINDOW_PROFILE);
      if (!e) return;
      const a = this.newWindowProfile ? this.userDataProfilesService.profiles.find(n => n.id === this.newWindowProfile.id) : void 0;
      e !== a?.name && this.configurationService.updateValue(CONFIG_NEW_WINDOW_PROFILE, a?.name);
    }
  };
DynamicWindowConfiguration.ID = "workbench.contrib.dynamicWindowConfiguration", DynamicWindowConfiguration = __decorate([__param(0, IUserDataProfilesService), __param(1, IConfigurationService)], DynamicWindowConfiguration);
var IEditorResolverService = createDecorator("editorResolverService"),
  configurationRegistry2 = Registry.as(Extensions2.Configuration),
  editorAssociationsConfigurationNode = {
    ...workbenchConfigurationNodeBase,
    properties: {
      "workbench.editorAssociations": {
        type: "object",
        markdownDescription: localize(12407, null),
        additionalProperties: {
          type: "string"
        }
      }
    }
  };
configurationRegistry2.registerConfiguration(editorAssociationsConfigurationNode);
var RegisteredEditorPriority = (e => (e.builtin = "builtin", e.option = "option", e.exclusive = "exclusive", e.default = "default", e))(RegisteredEditorPriority || {});
function globMatchesResource(e, a) {
  if (new Set([Schemas.extension, Schemas.webviewPanel, Schemas.vscodeWorkspaceTrust, Schemas.walkThrough, Schemas.vscodeSettings, Schemas.aiSettings, Schemas.aiChat]).has(a.scheme)) return !1;
  const s = typeof e == "string" && e.indexOf(posix.sep) >= 0 ? `${a.scheme}:${a.path}` : basename2(a);
  return match(typeof e == "string" ? e.toLowerCase() : e, s.toLowerCase());
}