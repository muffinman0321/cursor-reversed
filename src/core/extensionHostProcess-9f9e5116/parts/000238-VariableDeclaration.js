var Ult = class Ss {
    constructor(n, a, r, s) {
      this.oldPosition = n, this.oldText = a, this.newPosition = r, this.newText = s;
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
    shift(n) {
      return new Ss(this.oldPosition + n, this.oldText, this.newPosition + n, this.newText);
    }
    toString() {
      return this.oldText.length === 0 ? `(insert@${this.oldPosition} "${vI(this.newText)}")` : this.newText.length === 0 ? `(delete@${this.oldPosition} "${vI(this.oldText)}")` : `(replace@${this.oldPosition} "${vI(this.oldText)}" with "${vI(this.newText)}")`;
    }
    static _writeStringSize(n) {
      return 4 + 2 * n.length;
    }
    static _writeString(n, a, r) {
      const s = a.length;
      Ih(n, s, r), r += 4;
      for (let o = 0; o < s; o++) Lhe(n, a.charCodeAt(o), r), r += 2;
      return r;
    }
    static _readString(n, a) {
      const r = Ch(n, a);
      return a += 4, blt(n, a, r);
    }
    writeSize() {
      return 8 + Ss._writeStringSize(this.oldText) + Ss._writeStringSize(this.newText);
    }
    write(n, a) {
      return Ih(n, this.oldPosition, a), a += 4, Ih(n, this.newPosition, a), a += 4, a = Ss._writeString(n, this.oldText, a), a = Ss._writeString(n, this.newText, a), a;
    }
    static read(n, a, r) {
      const s = Ch(n, a);
      a += 4;
      const o = Ch(n, a);
      a += 4;
      const i = Ss._readString(n, a);
      a += Ss._writeStringSize(i);
      const l = Ss._readString(n, a);
      return a += Ss._writeStringSize(l), r.push(new Ss(s, i, o, l)), a;
    }
  },
  wlt = class Lv extends pe {
    constructor(n, a, r, s, o, i, l) {
      super(), this._onDidChangeContent = this._register(new w()), this.onDidChangeContent = this._onDidChangeContent.event, this._BOM = a, this._mightContainNonBasicASCII = !i, this._mightContainRTL = s, this._mightContainUnusualLineTerminators = o, this._pieceTree = new Olt(n, r, l);
    }
    equals(n) {
      return !(n instanceof Lv) || this._BOM !== n._BOM || this.getEOL() !== n.getEOL() ? !1 : this._pieceTree.equal(n._pieceTree);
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
    createSnapshot(n) {
      return this._pieceTree.createSnapshot(n ? this._BOM : "");
    }
    getOffsetAt(n, a) {
      return this._pieceTree.getOffsetAt(n, a);
    }
    getPositionAt(n) {
      return this._pieceTree.getPositionAt(n);
    }
    getRangeAt(n, a) {
      const r = n + a,
        s = this.getPositionAt(n),
        o = this.getPositionAt(r);
      return new Mn(s.lineNumber, s.column, o.lineNumber, o.column);
    }
    getValueInRange(n, a = 0) {
      if (n.isEmpty()) return "";
      const r = this._getEndOfLine(a);
      return this._pieceTree.getValueInRange(n, r);
    }
    getValueLengthInRange(n, a = 0) {
      if (n.isEmpty()) return 0;
      if (n.startLineNumber === n.endLineNumber) return n.endColumn - n.startColumn;
      const r = this.getOffsetAt(n.startLineNumber, n.startColumn),
        s = this.getOffsetAt(n.endLineNumber, n.endColumn);
      let o = 0;
      const i = this._getEndOfLine(a),
        l = this.getEOL();
      if (i.length !== l.length) {
        const m = i.length - l.length,
          d = n.endLineNumber - n.startLineNumber;
        o = m * d;
      }
      return s - r + o;
    }
    getCharacterCountInRange(n, a = 0) {
      if (this._mightContainNonBasicASCII) {
        let r = 0;
        const s = n.startLineNumber,
          o = n.endLineNumber;
        for (let i = s; i <= o; i++) {
          const l = this.getLineContent(i),
            m = i === s ? n.startColumn - 1 : 0,
            d = i === o ? n.endColumn - 1 : l.length;
          for (let u = m; u < d; u++) Eh(l.charCodeAt(u)) ? (r = r + 1, u = u + 1) : r = r + 1;
        }
        return r += this._getEndOfLine(a).length * (o - s), r;
      }
      return this.getValueLengthInRange(n, a);
    }
    getNearestChunk(n) {
      return this._pieceTree.getNearestChunk(n);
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
    getLineContent(n) {
      return this._pieceTree.getLineContent(n);
    }
    getLineCharCode(n, a) {
      return this._pieceTree.getLineCharCode(n, a);
    }
    getCharCode(n) {
      return this._pieceTree.getCharCode(n);
    }
    getLineLength(n) {
      return this._pieceTree.getLineLength(n);
    }
    getLineMinColumn(n) {
      return 1;
    }
    getLineMaxColumn(n) {
      return this.getLineLength(n) + 1;
    }
    getLineFirstNonWhitespaceColumn(n) {
      const a = YA(this.getLineContent(n));
      return a === -1 ? 0 : a + 1;
    }
    getLineLastNonWhitespaceColumn(n) {
      const a = jve(this.getLineContent(n));
      return a === -1 ? 0 : a + 2;
    }
    _getEndOfLine(n) {
      switch (n) {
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
    setEOL(n) {
      this._pieceTree.setEOL(n);
    }
    applyEdits(n, a, r) {
      let s = this._mightContainRTL,
        o = this._mightContainUnusualLineTerminators,
        i = this._mightContainNonBasicASCII,
        l = !0,
        m = [];
      for (let R = 0; R < n.length; R++) {
        const E = n[R];
        l && E._isTracked && (l = !1);
        const S = E.range;
        if (E.text) {
          let U = !0;
          i || (U = !the(E.text), i = U), !s && U && (s = $B(E.text)), !o && U && (o = zB(E.text));
        }
        let C = "",
          I = 0,
          M = 0,
          N = 0;
        if (E.text) {
          let U;
          [I, M, N, U] = VG(E.text);
          const B = this.getEOL();
          U === 0 || U === (B === `\r
` ? 2 : 1) ? C = E.text : C = E.text.replace(/\r\n|\r|\n/g, B);
        }
        m[R] = {
          sortIndex: R,
          identifier: E.identifier || null,
          range: S,
          rangeOffset: this.getOffsetAt(S.startLineNumber, S.startColumn),
          rangeLength: this.getValueLengthInRange(S),
          text: C,
          eolCount: I,
          firstLineLength: M,
          lastLineLength: N,
          forceMoveMarkers: !!E.forceMoveMarkers,
          isAutoWhitespaceEdit: E.isAutoWhitespaceEdit || !1
        };
      }
      m.sort(Lv._sortOpsAscending);
      let d = !1;
      for (let R = 0, E = m.length - 1; R < E; R++) {
        const S = m[R].range.getEndPosition(),
          C = m[R + 1].range.getStartPosition();
        if (C.isBeforeOrEqual(S)) {
          if (C.isBefore(S)) throw new Error("Overlapping ranges are not allowed!");
          d = !0;
        }
      }
      l && (m = this._reduceOperations(m));
      const u = r || a ? Lv._getInverseEditRanges(m) : [],
        p = [];
      if (a) for (let R = 0; R < m.length; R++) {
        const E = m[R],
          S = u[R];
        if (E.isAutoWhitespaceEdit && E.range.isEmpty()) for (let C = S.startLineNumber; C <= S.endLineNumber; C++) {
          let I = "";
          C === S.startLineNumber && (I = this.getLineContent(E.range.startLineNumber), YA(I) !== -1) || p.push({
            lineNumber: C,
            oldContent: I
          });
        }
      }
      let _ = null;
      if (r) {
        let R = 0;
        _ = [];
        for (let E = 0; E < m.length; E++) {
          const S = m[E],
            C = u[E],
            I = this.getValueInRange(S.range),
            M = S.rangeOffset + R;
          R += S.text.length - I.length, _[E] = {
            sortIndex: S.sortIndex,
            identifier: S.identifier,
            range: C,
            text: I,
            textChange: new Ult(S.rangeOffset, I, M, S.text)
          };
        }
        d || _.sort((E, S) => E.sortIndex - S.sortIndex);
      }
      this._mightContainRTL = s, this._mightContainUnusualLineTerminators = o, this._mightContainNonBasicASCII = i;
      const g = this._doApplyEdits(m);
      let v = null;
      if (a && p.length > 0) {
        p.sort((R, E) => E.lineNumber - R.lineNumber), v = [];
        for (let R = 0, E = p.length; R < E; R++) {
          const S = p[R].lineNumber;
          if (R > 0 && p[R - 1].lineNumber === S) continue;
          const C = p[R].oldContent,
            I = this.getLineContent(S);
          I.length === 0 || I === C || YA(I) !== -1 || v.push(S);
        }
      }
      return this._onDidChangeContent.fire(), new hGe(_, g, v);
    }
    _reduceOperations(n) {
      return n.length < 1e3 ? n : [this._toSingleEditOperation(n)];
    }
    _toSingleEditOperation(n) {
      let a = !1;
      const r = n[0].range,
        s = n[n.length - 1].range,
        o = new Mn(r.startLineNumber, r.startColumn, s.endLineNumber, s.endColumn);
      let i = r.startLineNumber,
        l = r.startColumn;
      const m = [];
      for (let g = 0, v = n.length; g < v; g++) {
        const R = n[g],
          E = R.range;
        a = a || R.forceMoveMarkers, m.push(this.getValueInRange(new Mn(i, l, E.startLineNumber, E.startColumn))), R.text.length > 0 && m.push(R.text), i = E.endLineNumber, l = E.endColumn;
      }
      const d = m.join(""),
        [u, p, _] = VG(d);
      return {
        sortIndex: 0,
        identifier: n[0].identifier,
        range: o,
        rangeOffset: this.getOffsetAt(o.startLineNumber, o.startColumn),
        rangeLength: this.getValueLengthInRange(o, 0),
        text: d,
        eolCount: u,
        firstLineLength: p,
        lastLineLength: _,
        forceMoveMarkers: a,
        isAutoWhitespaceEdit: !1
      };
    }
    _doApplyEdits(n) {
      n.sort(Lv._sortOpsDescending);
      const a = [];
      for (let r = 0; r < n.length; r++) {
        const s = n[r],
          o = s.range.startLineNumber,
          i = s.range.startColumn,
          l = s.range.endLineNumber,
          m = s.range.endColumn;
        if (o === l && i === m && s.text.length === 0) continue;
        s.text ? (this._pieceTree.delete(s.rangeOffset, s.rangeLength), this._pieceTree.insert(s.rangeOffset, s.text, !0)) : this._pieceTree.delete(s.rangeOffset, s.rangeLength);
        const d = new Mn(o, i, l, m);
        a.push({
          range: d,
          rangeLength: s.rangeLength,
          text: s.text,
          rangeOffset: s.rangeOffset,
          forceMoveMarkers: s.forceMoveMarkers,
          eolCount: s.eolCount,
          firstLineLength: s.firstLineLength,
          lastLineLength: s.lastLineLength
        });
      }
      return a;
    }
    findMatchesLineByLine(n, a, r, s) {
      return this._pieceTree.findMatchesLineByLine(n, a, r, s);
    }
    getPieceTree() {
      return this._pieceTree;
    }
    static _getInverseEditRange(n, a) {
      const r = n.startLineNumber,
        s = n.startColumn,
        [o, i, l] = VG(a);
      let m;
      if (a.length > 0) {
        const d = o + 1;
        d === 1 ? m = new Mn(r, s, r, s + i) : m = new Mn(r, s, r + d - 1, l + 1);
      } else m = new Mn(r, s, r, s);
      return m;
    }
    static _getInverseEditRanges(n) {
      const a = [];
      let r = 0,
        s = 0,
        o = null;
      for (let i = 0, l = n.length; i < l; i++) {
        const m = n[i];
        let d, u;
        o ? o.range.endLineNumber === m.range.startLineNumber ? (d = r, u = s + (m.range.startColumn - o.range.endColumn)) : (d = r + (m.range.startLineNumber - o.range.endLineNumber), u = m.range.startColumn) : (d = m.range.startLineNumber, u = m.range.startColumn);
        let p;
        if (m.text.length > 0) {
          const _ = m.eolCount + 1;
          _ === 1 ? p = new Mn(d, u, d, u + m.firstLineLength) : p = new Mn(d, u, d + _ - 1, m.lastLineLength + 1);
        } else p = new Mn(d, u, d, u);
        r = p.endLineNumber, s = p.endColumn, a.push(p), o = m;
      }
      return a;
    }
    static _sortOpsAscending(n, a) {
      const r = Mn.compareRangesUsingEnds(n.range, a.range);
      return r === 0 ? n.sortIndex - a.sortIndex : r;
    }
    static _sortOpsDescending(n, a) {
      const r = Mn.compareRangesUsingEnds(n.range, a.range);
      return r === 0 ? a.sortIndex - n.sortIndex : -r;
    }
  },
  Llt = class {
    constructor(e, n, a, r, s, o, i, l, m) {
      this._chunks = e, this._bom = n, this._cr = a, this._lf = r, this._crlf = s, this._containsRTL = o, this._containsUnusualLineTerminators = i, this._isBasicASCII = l, this._normalizeEOL = m;
    }
    _getEOL(e) {
      const n = this._cr + this._lf + this._crlf,
        a = this._cr + this._crlf;
      return n === 0 ? e === 1 ? `
` : `\r
` : a > n / 2 ? `\r
` : `
`;
    }
    create(e) {
      const n = this._getEOL(e),
        a = this._chunks;
      if (this._normalizeEOL && (n === `\r
` && (this._cr > 0 || this._lf > 0) || n === `
` && (this._cr > 0 || this._crlf > 0))) for (let s = 0, o = a.length; s < o; s++) {
        const i = a[s].buffer.replace(/\r\n|\r|\n/g, n),
          l = ei(i);
        a[s] = new lc(i, l);
      }
      const r = new wlt(a, this._bom, n, this._containsRTL, this._containsUnusualLineTerminators, this._isBasicASCII, this._normalizeEOL);
      return {
        textBuffer: r,
        disposable: r
      };
    }
    getFirstLineText(e) {
      return this._chunks[0].buffer.substr(0, e).split(/\r\n|\r|\n/)[0];
    }
  },
  Ide = class {
    constructor() {
      this.chunks = [], this.BOM = "", this._hasPreviousChar = !1, this._previousChar = 0, this._tmpLineStarts = [], this.cr = 0, this.lf = 0, this.crlf = 0, this.containsRTL = !1, this.containsUnusualLineTerminators = !1, this.isBasicASCII = !0;
    }
    acceptChunk(e) {
      if (e.length === 0) return;
      this.chunks.length === 0 && mhe(e) && (this.BOM = lhe, e = e.substr(1));
      const n = e.charCodeAt(e.length - 1);
      n === te.CarriageReturn || n >= 55296 && n <= 56319 ? (this._acceptChunk1(e.substr(0, e.length - 1), !1), this._hasPreviousChar = !0, this._previousChar = n) : (this._acceptChunk1(e, !1), this._hasPreviousChar = !1, this._previousChar = n);
    }
    _acceptChunk1(e, n) {
      !n && e.length === 0 || (this._hasPreviousChar ? this._acceptChunk2(String.fromCharCode(this._previousChar) + e) : this._acceptChunk2(e));
    }
    _acceptChunk2(e) {
      const n = Alt(this._tmpLineStarts, e);
      this.chunks.push(new lc(e, n.lineStarts)), this.cr += n.cr, this.lf += n.lf, this.crlf += n.crlf, n.isBasicASCII || (this.isBasicASCII = !1, this.containsRTL || (this.containsRTL = $B(e)), this.containsUnusualLineTerminators || (this.containsUnusualLineTerminators = zB(e)));
    }
    finish(e = !0) {
      return this._finish(), new Llt(this.chunks, this.BOM, this.cr, this.lf, this.crlf, this.containsRTL, this.containsUnusualLineTerminators, this.isBasicASCII, e);
    }
    _finish() {
      if (this.chunks.length === 0 && this._acceptChunk1("", !0), this._hasPreviousChar) {
        this._hasPreviousChar = !1;
        const e = this.chunks[this.chunks.length - 1];
        e.buffer += String.fromCharCode(this._previousChar);
        const n = ei(e.buffer);
        e.lineStarts = n, this._previousChar === te.CarriageReturn && this.cr++;
      }
    }
  },
  Glt = class extends pe {
    constructor(e, n, a) {
      super(), this._source = e, this._inputTextBuffer = n, this._outputs = a, this._outputTextBuffers = void 0;
    }
    _getFullModelRange(e) {
      const n = e.getLineCount();
      return new Mn(1, 1, n, this._getLineMaxColumn(e, n));
    }
    _getLineMaxColumn(e, n) {
      if (n < 1 || n > e.getLineCount()) throw new Error("Illegal value for lineNumber");
      return e.getLineLength(n) + 1;
    }
    get inputTextBuffer() {
      if (!this._inputTextBuffer) {
        const e = new Ide();
        e.acceptChunk(this._source);
        const n = e.finish(!0),
          {
            textBuffer: a,
            disposable: r
          } = n.create(1);
        this._inputTextBuffer = a, this._register(r);
      }
      return this._inputTextBuffer;
    }
    get outputTextBuffers() {
      return this._outputTextBuffers || (this._outputTextBuffers = this._outputs.map(e => {
        const n = new Ide();
        n.acceptChunk(e);
        const a = n.finish(!0),
          {
            textBuffer: r,
            disposable: s
          } = a.create(1);
        return this._register(s), r;
      })), this._outputTextBuffers;
    }
    findInInputs(e) {
      const a = new RV(e, !1, !1, null).parseSearchRequest();
      if (!a) return [];
      const r = this._getFullModelRange(this.inputTextBuffer);
      return this.inputTextBuffer.findMatchesLineByLine(r, a, !0, 5e3);
    }
    findInOutputs(e) {
      const a = new RV(e, !1, !1, null).parseSearchRequest();
      return a ? this.outputTextBuffers.map(r => {
        const s = r.findMatchesLineByLine(this._getFullModelRange(r), a, !0, 5e3);
        if (s.length !== 0) return {
          textBuffer: r,
          matches: s
        };
      }).filter(r => !!r) : [];
    }
  };
T();
function Ade(e, n) {
  let a = -1;
  const r = [];
  let s = [];
  return e.forEach(i => {
    i.range.startLineNumber !== a && s.length > 0 && (r.push([...s]), s = []), s.push(i), a = i.range.endLineNumber;
  }), s.length > 0 && r.push([...s]), r.map(i => {
    const l = [],
      m = i[0].range.startLineNumber,
      d = i[i.length - 1].range.endLineNumber;
    for (let u = m; u <= d; u++) l.push(n.getLineContent(u));
    return new l7(l.join(`
`) + `
`, i.map(u => new Mn(u.range.startLineNumber - 1, u.range.startColumn - 1, u.range.endLineNumber - 1, u.range.endColumn - 1)));
  });
}
T(), T();
var cEt = Object.freeze({
    id: "application",
    order: 100,
    title: h(4270, null),
    type: "object"
  }),
  xlt = Object.freeze({
    id: "workbench",
    order: 7,
    title: h(4271, null),
    type: "object"
  }),
  Blt = Object.freeze({
    id: "security",
    scope: 1,
    title: h(4272, null),
    type: "object",
    order: 7
  }),
  dEt = Object.freeze({
    id: "problems",
    title: h(4273, null),
    type: "object",
    order: 101
  }),
  Flt = Object.freeze({
    id: "window",
    order: 8,
    title: h(4274, null),
    type: "object"
  }),
  qlt = {
    ConfigurationMigration: "base.contributions.configuration.migration"
  },
  Hlt = class {
    constructor() {
      this.migrations = [], this._onDidRegisterConfigurationMigrations = new w(), this.onDidRegisterConfigurationMigration = this._onDidRegisterConfigurationMigrations.event;
    }
    registerConfigurationMigrations(e) {
      this.migrations.push(...e);
    }
  },
  hI = new Hlt();
Ya.add(qlt.ConfigurationMigration, hI);
var KG = class extends pe {
  constructor(e, n) {
    super(), this.configurationService = e, this.workspaceService = n, this._register(this.workspaceService.onDidChangeWorkspaceFolders(async a => {
      for (const r of a.added) await this.migrateConfigurationsForFolder(r, hI.migrations);
    })), this.migrateConfigurations(hI.migrations), this._register(hI.onDidRegisterConfigurationMigration(a => this.migrateConfigurations(a)));
  }
  async migrateConfigurations(e) {
    await this.migrateConfigurationsForFolder(void 0, e);
    for (const n of this.workspaceService.getWorkspace().folders) await this.migrateConfigurationsForFolder(n, e);
  }
  async migrateConfigurationsForFolder(e, n) {
    await Promise.all([n.map(a => this.migrateConfigurationsForFolderAndOverride(a, e?.uri))]);
  }
  async migrateConfigurationsForFolderAndOverride(e, n) {
    const a = this.configurationService.inspect(e.key, {
        resource: n
      }),
      r = this.workspaceService.getWorkbenchState() === 3 ? [["user", 2], ["userLocal", 3], ["userRemote", 4], ["workspace", 5], ["workspaceFolder", 6]] : [["user", 2], ["userLocal", 3], ["userRemote", 4], ["workspace", 5]];
    for (const [s, o] of r) {
      const i = a[s];
      if (!i) continue;
      const l = [];
      if (i.value !== void 0) {
        const m = await this.runMigration(e, s, i.value, n, void 0);
        for (const d of m ?? []) l.push([d, []]);
      }
      for (const {
        identifiers: m,
        value: d
      } of i.overrides ?? []) if (d !== void 0) {
        const u = await this.runMigration(e, s, d, n, m);
        for (const p of u ?? []) l.push([p, m]);
      }
      l.length && (await Promise.allSettled(l.map(async ([[m, d], u]) => this.configurationService.updateValue(m, d.value, {
        resource: n,
        overrideIdentifiers: u
      }, o))));
    }
  }
  async runMigration(e, n, a, r, s) {
    const o = l => {
        const d = this.configurationService.inspect(l, {
          resource: r
        })[n];
        if (d) return s ? d.overrides?.find(({
          identifiers: u
        }) => Kt(u, s))?.value : d.value;
      },
      i = await e.migrateFn(a, o);
    return Array.isArray(i) ? i : [[e.key, i]];
  }
};
KG.ID = "workbench.contrib.configurationMigration", KG = J([L(0, Fo), L(1, gR)], KG);
var $G = class extends pe {
  constructor(e) {
    super(), this.remoteAgentService = e, this._ready = new Co(), this.ready = this._ready.p, this.create();
  }
  async create() {
    try {
      await this.doCreate();
    } finally {
      this._ready.complete();
    }
  }
  async doCreate() {
    if (!_n && (await this.remoteAgentService.getEnvironment())?.os !== Is.Windows) return;
    Ya.as(nu.Configuration).registerConfiguration({
      ...Blt,
      properties: {
        "security.allowedUNCHosts": {
          type: "array",
          items: {
            type: "string",
            pattern: "^[^\\\\]+$",
            patternErrorMessage: h(4275, null)
          },
          default: [],
          markdownDescription: h(4276, null),
          scope: 3
        },
        "security.restrictUNCAccess": {
          type: "boolean",
          default: !0,
          markdownDescription: h(4277, null),
          scope: 3
        }
      }
    });
  }
};
$G.ID = "workbench.contrib.dynamicWorkbenchSecurityConfiguration", $G = J([L(0, FV)], $G);
var tk = "window.newWindowProfile",
  zG = class extends pe {
    constructor(e, n) {
      super(), this.userDataProfilesService = e, this.configurationService = n, this.registerNewWindowProfileConfiguration(), this._register(this.userDataProfilesService.onDidChangeProfiles(a => this.registerNewWindowProfileConfiguration())), this.setNewWindowProfile(), this.checkAndResetNewWindowProfileConfig(), this._register(n.onDidChangeConfiguration(a => {
        a.source !== 7 && a.affectsConfiguration(tk) && this.setNewWindowProfile();
      })), this._register(this.userDataProfilesService.onDidChangeProfiles(() => this.checkAndResetNewWindowProfileConfig()));
    }
    registerNewWindowProfileConfiguration() {
      const e = Ya.as(nu.Configuration),
        n = {
          ...Flt,
          properties: {
            [tk]: {
              type: ["string", "null"],
              default: null,
              enum: [...this.userDataProfilesService.profiles.map(a => a.name), null],
              enumItemLabels: [...this.userDataProfilesService.profiles.map(a => ""), h(4278, null)],
              description: h(4279, null),
              scope: 1
            }
          }
        };
      this.configurationNode ? e.updateConfigurations({
        add: [n],
        remove: [this.configurationNode]
      }) : e.registerConfiguration(n), this.configurationNode = n;
    }
    setNewWindowProfile() {
      const e = this.configurationService.getValue(tk);
      this.newWindowProfile = e ? this.userDataProfilesService.profiles.find(n => n.name === e) : void 0;
    }
    checkAndResetNewWindowProfileConfig() {
      const e = this.configurationService.getValue(tk);
      if (!e) return;
      const n = this.newWindowProfile ? this.userDataProfilesService.profiles.find(a => a.id === this.newWindowProfile.id) : void 0;
      e !== n?.name && this.configurationService.updateValue(tk, n?.name);
    }
  };
zG.ID = "workbench.contrib.dynamicWindowConfiguration", zG = J([L(0, c3e), L(1, Fo)], zG);
var uEt = _e("editorResolverService"),
  Vlt = Ya.as(nu.Configuration),
  Wlt = {
    ...xlt,
    properties: {
      "workbench.editorAssociations": {
        type: "object",
        markdownDescription: h(12407, null),
        additionalProperties: {
          type: "string"
        }
      }
    }
  };
Vlt.registerConfiguration(Wlt);
var Nde = (e => (e.builtin = "builtin", e.option = "option", e.exclusive = "exclusive", e.default = "default", e))(Nde || {});
function Klt(e, n) {
  if (new Set([ue.extension, ue.webviewPanel, ue.vscodeWorkspaceTrust, ue.walkThrough, ue.vscodeSettings, ue.aiSettings, ue.aiChat]).has(n.scheme)) return !1;
  const s = typeof e == "string" && e.indexOf(ln.sep) >= 0 ? `${n.scheme}:${n.path}` : fo(n);
  return tm(typeof e == "string" ? e.toLowerCase() : e, s.toLowerCase());
}