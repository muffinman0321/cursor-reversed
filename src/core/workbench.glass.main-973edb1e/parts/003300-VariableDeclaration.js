var xpt = class extends MA {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    const d = DG.getOrCreate(r, t, void 0, "interactive", {});
    super(), this._notebookService = l, this._fileDialogService = c, this.isScratchpad = u.getValue(Qb.InteractiveWindowPromptToSave) !== !0, this._notebookEditorInput = d, this._register(this._notebookEditorInput), this.name = n ?? xpt.windowNames[t.path] ?? Yu(t.path, ZL(t.path)), this._initLanguage = i, this._resource = t, this._inputResource = e, this._inputResolver = null, this._editorModelReference = null, this._inputModelRef = null, this._textModelService = s, this._interactiveDocumentService = o, this._historyService = a, this._registerListeners();
  }
  static create(t, e, n, i, r) {
    return t.createInstance(xpt, e, n, i, r);
  }
  static setName(t, e) {
    e && (this.windowNames[t.path] = e);
  }
  get editorId() {
    return "interactive";
  }
  get typeId() {
    return xpt.ID;
  }
  get language() {
    return this._inputModelRef?.object.textEditorModel.getLanguageId() ?? this._initLanguage;
  }
  get notebookEditorInput() {
    return this._notebookEditorInput;
  }
  get editorInputs() {
    return [this._notebookEditorInput];
  }
  get resource() {
    return this._resource;
  }
  get inputResource() {
    return this._inputResource;
  }
  get primary() {
    return this._notebookEditorInput;
  }
  _registerListeners() {
    const t = sn.once(this.primary.onWillDispose);
    this._register(t(() => {
      this.isDisposed() || this.dispose();
    })), this._register(this.primary.onDidChangeDirty(() => this._onDidChangeDirty.fire())), this._register(this.primary.onDidChangeLabel(() => this._onDidChangeLabel.fire())), this._register(this.primary.onDidChangeCapabilities(() => this._onDidChangeCapabilities.fire()));
  }
  get capabilities() {
    return 6 | (this.isScratchpad ? 512 : 0);
  }
  async _resolveEditorModel() {
    return this._editorModelReference || (this._editorModelReference = await this._notebookEditorInput.resolve()), this._editorModelReference;
  }
  async resolve() {
    return this._editorModelReference ? this._editorModelReference : this._inputResolver ? this._inputResolver : (this._inputResolver = this._resolveEditorModel(), this._inputResolver);
  }
  async resolveInput(t) {
    if (this._inputModelRef) return this._inputModelRef.object.textEditorModel;
    const e = t ?? this._initLanguage ?? oR;
    return this._interactiveDocumentService.willCreateInteractiveDocument(this.resource, this.inputResource, e), this._inputModelRef = await this._textModelService.createModelReference(this.inputResource), this._inputModelRef.object.textEditorModel;
  }
  async save(t, e) {
    if (this._editorModelReference) return this.hasCapability(4) ? this.saveAs(t, e) : (await this._editorModelReference.save(e), this);
  }
  async saveAs(t, e) {
    if (!this._editorModelReference || !this._notebookService.getContributedNotebookType("interactive")) return;
    const i = this.getName() + ".ipynb",
      r = js(await this._fileDialogService.defaultFilePath(), i),
      s = await this._fileDialogService.pickFileToSave(r, e?.availableFileSystems);
    if (!s) return;
    const o = await this._editorModelReference.saveAs(s);
    return o && "resource" in o && o.resource && this._notebookService.getNotebookTextModel(o.resource)?.dispose(), o;
  }
  matches(t) {
    return super.matches(t) ? !0 : t instanceof xpt ? Xc(this.resource, t.resource) && Xc(this.inputResource, t.inputResource) : !1;
  }
  getName() {
    return this.name;
  }
  isDirty() {
    return this.isScratchpad ? !1 : this._editorModelReference?.isDirty() ?? !1;
  }
  isModified() {
    return this._editorModelReference?.isModified() ?? !1;
  }
  async revert(t, e) {
    this._editorModelReference && this._editorModelReference.isDirty() && (await this._editorModelReference.revert(e));
  }
  dispose() {
    this._editorModelReference?.revert({
      soft: !0
    }), this._notebookEditorInput?.dispose(), this._editorModelReference?.dispose(), this._editorModelReference = null, this._interactiveDocumentService.willRemoveInteractiveDocument(this.resource, this.inputResource), this._inputModelRef?.dispose(), this._inputModelRef = null, super.dispose();
  }
  get historyService() {
    return this._historyService;
  }
};
xpt.windowNames = {}, xpt.ID = "workbench.input.interactive", xpt = Ae([F(4, _n), F(5, zh), F(6, e0E), F(7, t0E), F(8, zae), F(9, Zy), F(10, fi)], xpt), E(), gE(), Qc(), Rr(), Eo(), mT(), Lt(), ur(), fs(), kt(), Xf(), cd(), zPe(), fxt(), E(), gE(), bi(), qt(), Ve(), Qc(), Rr(), rb(), Ep(), Pm(), Lt(), _d(), kt(), er(), cd(), mct(), E(), E(), ho(), bi(), Sz(), Js();
var Hfb = class cln {
  constructor(e, n) {
    if (this.startLineNumber = e, this.lineCount = n, n < 0) throw new Ph();
  }
  static join(e) {
    if (e.length === 0) return;
    let n = Number.MAX_SAFE_INTEGER,
      i = 0;
    for (const r of e) n = Math.min(n, r.startLineNumber), i = Math.max(i, r.startLineNumber + r.lineCount);
    return new cln(n, i - n);
  }
  static fromLineNumbers(e, n) {
    return new cln(e, n - e);
  }
  join(e) {
    return new cln(Math.min(this.startLineNumber, e.startLineNumber), Math.max(this.endLineNumberExclusive, e.endLineNumberExclusive) - this.startLineNumber);
  }
  get endLineNumberExclusive() {
    return this.startLineNumber + this.lineCount;
  }
  get isEmpty() {
    return this.lineCount === 0;
  }
  touches(e) {
    return this.endLineNumberExclusive >= e.startLineNumber && e.endLineNumberExclusive >= this.startLineNumber;
  }
  isAfter(e) {
    return this.startLineNumber >= e.endLineNumberExclusive;
  }
  isBefore(e) {
    return e.startLineNumber >= this.endLineNumberExclusive;
  }
  delta(e) {
    return new cln(this.startLineNumber + e, this.lineCount);
  }
  toString() {
    return `[${this.startLineNumber},${this.endLineNumberExclusive})`;
  }
  equals(e) {
    return this.startLineNumber === e.startLineNumber && this.lineCount === e.lineCount;
  }
  contains(e) {
    return this.startLineNumber <= e && e < this.endLineNumberExclusive;
  }
  deltaEnd(e) {
    return new cln(this.startLineNumber, this.lineCount + e);
  }
  deltaStart(e) {
    return new cln(this.startLineNumber + e, this.lineCount - e);
  }
  getLines(e) {
    const n = new Array(this.lineCount);
    for (let i = 0; i < this.lineCount; i++) n[i] = e.getLineContent(this.startLineNumber + i);
    return n;
  }
  containsRange(e) {
    return this.startLineNumber <= e.startLineNumber && e.endLineNumberExclusive <= this.endLineNumberExclusive;
  }
  toRange() {
    return new zt(this.startLineNumber, 1, this.endLineNumberExclusive, 1);
  }
  toInclusiveRange() {
    if (!this.isEmpty) return new zt(this.startLineNumber, 1, this.endLineNumberExclusive - 1, rI.MAX_SAFE_SMALL_INTEGER);
  }
  toInclusiveRangeOrEmpty() {
    return this.isEmpty ? new zt(this.startLineNumber, 1, this.startLineNumber, 1) : new zt(this.startLineNumber, 1, this.endLineNumberExclusive - 1, rI.MAX_SAFE_SMALL_INTEGER);
  }
  intersects(e) {
    return this.startLineNumber <= e.endLineNumberExclusive && e.startLineNumber <= this.endLineNumberExclusive;
  }
};
Hfb.compareByStart = x6(t => t.startLineNumber, Ij);
var xre = Hfb,
  n0E = {
    start: "<<<<<<<",
    end: ">>>>>>>"
  };
E(), gE(), PW(), ur(), E(), ho(), p4(), gE(), bi(), Js(), E(), ho(), bi(), Ve(), Qc(), er();
function i0E(t, e) {
  Object.entries(e).forEach(([n, i]) => {
    t.style.setProperty(n, r0E(i));
  });
}
function r0E(t) {
  return typeof t == "number" ? `${t}px` : t;
}
function s7c(t, e) {
  const n = new Pt();
  let i = [];
  return n.add(Pyt({
    debugName: () => `Apply decorations from ${e.debugName}`
  }, r => {
    const s = e.read(r);
    t.changeDecorations(o => {
      i = o.deltaDecorations(i, s);
    });
  })), n.add({
    dispose: () => {
      t.changeDecorations(r => {
        i = r.deltaDecorations(i, []);
      });
    }
  }), n;
}
function* s0E(t, e, n) {
  const i = new sAe(e);
  for (const r of t) {
    i.takeWhile(o => Ade.isGreaterThan(n(r, o)));
    const s = i.takeWhile(o => Ade.isNeitherLessOrGreaterThan(n(r, o)));
    yield {
      left: r,
      rights: s || []
    };
  }
}
function* Wfb(t, e, n) {
  const i = new sAe(e);
  for (const r of t) {
    const s = i.takeWhile(a => Ade.isGreaterThan(n(r, a)));
    s && (yield {
      rights: s
    });
    const o = i.takeWhile(a => Ade.isNeitherLessOrGreaterThan(n(r, a)));
    yield {
      left: r,
      rights: o || []
    };
  }
}
function Gfb(...t) {
  return [].concat(...t);
}
function o7c(t, e) {
  return Object.assign(t, e);
}
function a7c(t, e) {
  const n = {};
  for (const i in t) n[i] = t[i];
  for (const i in e) {
    const r = e[i];
    typeof n[i] == "object" && r && typeof r == "object" ? n[i] = a7c(n[i], r) : n[i] = r;
  }
  return n;
}
var l7c = class {
  constructor(t, e) {
    this.key = t, this.storageService = e, this.hasValue = !1, this.value = void 0;
  }
  get() {
    if (!this.hasValue) {
      const t = this.storageService.get(this.key, 0);
      if (t !== void 0) try {
        this.value = JSON.parse(t);
      } catch (e) {
        Sr(e);
      }
      this.hasValue = !0;
    }
    return this.value;
  }
  set(t) {
    this.value = t, this.storageService.store(this.key, JSON.stringify(this.value), 0, 0);
  }
};
l7c = Ae([F(1, yi)], l7c), E(), ho(), Js();
var azi = class {
    constructor(t, e) {
      this.range = t, this.newLines = e;
    }
    equals(t) {
      return this.range.equals(t.range) && dm(this.newLines, t.newLines);
    }
    toEdits(t) {
      return new a0E([this]).toEdits(t);
    }
  },
  o0E = class {
    constructor(t, e) {
      this.range = t, this.newText = e;
    }
    equals(t) {
      return zt.equalsRange(this.range, t.range) && this.newText === t.newText;
    }
  },
  a0E = class {
    constructor(t) {
      this.edits = t;
    }
    toEdits(t) {
      return this.edits.map(e => e.range.endLineNumberExclusive <= t ? {
        range: new zt(e.range.startLineNumber, 1, e.range.endLineNumberExclusive, 1),
        text: e.newLines.map(n => n + `
`).join("")
      } : e.range.startLineNumber === 1 ? {
        range: new zt(1, 1, t, Number.MAX_SAFE_INTEGER),
        text: e.newLines.join(`
`)
      } : {
        range: new zt(e.range.startLineNumber - 1, Number.MAX_SAFE_INTEGER, t, Number.MAX_SAFE_INTEGER),
        text: e.newLines.map(n => `
` + n).join("")
      });
    }
  };
E(), qc(), tRe();
function l0E(t, e) {
  return !(e.lineNumber < t.startLineNumber || e.lineNumber > t.endLineNumber || e.lineNumber === t.startLineNumber && e.column < t.startColumn || e.lineNumber === t.endLineNumber && e.column >= t.endColumn);
}
function Jzs(t) {
  return t.startLineNumber === t.endLineNumber ? new N6(0, t.endColumn - t.startColumn) : new N6(t.endLineNumber - t.startLineNumber, t.endColumn - 1);
}
function qfb(t, e) {
  return t.lineNumber === e.lineNumber ? new N6(0, e.column - t.column) : new N6(e.lineNumber - t.lineNumber, e.column - 1);
}
function c7c(t, e) {
  return e.lineCount === 0 ? new rr(t.lineNumber, t.column + e.columnCount) : new rr(t.lineNumber + e.lineCount, e.columnCount + 1);
}
function zfb(t, e) {
  return t.endLineNumber < e.startLineNumber || t.endLineNumber === e.startLineNumber && t.endColumn <= e.startColumn;
}
var nQe = class OGn {
    constructor(e, n) {
      this.inputRange = e, this.outputRange = n;
    }
    static join(e) {
      return e.reduce((n, i) => n ? n.join(i) : i, void 0);
    }
    extendInputRange(e) {
      if (!e.containsRange(this.inputRange)) throw new Ph();
      const n = e.startLineNumber - this.inputRange.startLineNumber,
        i = e.endLineNumberExclusive - this.inputRange.endLineNumberExclusive;
      return new OGn(e, new xre(this.outputRange.startLineNumber + n, this.outputRange.lineCount - n + i));
    }
    join(e) {
      return new OGn(this.inputRange.join(e.inputRange), this.outputRange.join(e.outputRange));
    }
    get resultingDeltaFromOriginalToModified() {
      return this.outputRange.endLineNumberExclusive - this.inputRange.endLineNumberExclusive;
    }
    toString() {
      return `${this.inputRange.toString()} -> ${this.outputRange.toString()}`;
    }
    addOutputLineDelta(e) {
      return new OGn(this.inputRange, this.outputRange.delta(e));
    }
    addInputLineDelta(e) {
      return new OGn(this.inputRange.delta(e), this.outputRange);
    }
    reverse() {
      return new OGn(this.outputRange, this.inputRange);
    }
  },
  d3t = class r_u {
    constructor(e, n) {
      this.lineRangeMappings = e, this.inputLineCount = n, Rde(() => s$e(e, (i, r) => i.inputRange.isBefore(r.inputRange) && i.outputRange.isBefore(r.outputRange) && r.inputRange.startLineNumber - i.inputRange.endLineNumberExclusive === r.outputRange.startLineNumber - i.outputRange.endLineNumberExclusive));
    }
    static betweenOutputs(e, n, i) {
      const s = Vfb.compute(e, n).map(o => new nQe(o.output1Range, o.output2Range));
      return new r_u(s, i);
    }
    project(e) {
      const n = rAe(this.lineRangeMappings, s => s.inputRange.startLineNumber <= e);
      if (!n) return new nQe(new xre(e, 1), new xre(e, 1));
      if (n.inputRange.contains(e)) return n;
      const i = new xre(e, 1),
        r = new xre(e + n.outputRange.endLineNumberExclusive - n.inputRange.endLineNumberExclusive, 1);
      return new nQe(i, r);
    }
    get outputLineCount() {
      const e = this.lineRangeMappings.at(-1),
        n = e ? e.outputRange.endLineNumberExclusive - e.inputRange.endLineNumberExclusive : 0;
      return this.inputLineCount + n;
    }
    reverse() {
      return new r_u(this.lineRangeMappings.map(e => e.reverse()), this.outputLineCount);
    }
  },
  Vfb = class amy {
    constructor(e, n, i, r, s) {
      this.inputRange = e, this.output1Range = n, this.output1LineMappings = i, this.output2Range = r, this.output2LineMappings = s;
    }
    static compute(e, n) {
      const i = x6(u => u.inputRange.startLineNumber, Ij),
        r = Gfb(e.map(u => ({
          source: 0,
          diff: u
        })), n.map(u => ({
          source: 1,
          diff: u
        }))).sort(x6(u => u.diff, i)),
        s = [new Array(), new Array()],
        o = [0, 0],
        a = new Array();
      function l(u) {
        const d = nQe.join(s[0]) || new nQe(u, u.delta(o[0])),
          h = nQe.join(s[1]) || new nQe(u, u.delta(o[1]));
        a.push(new amy(c, d.extendInputRange(c).outputRange, s[0], h.extendInputRange(c).outputRange, s[1])), s[0] = [], s[1] = [];
      }
      let c;
      for (const u of r) {
        const d = u.diff.inputRange;
        c && !c.touches(d) && (l(c), c = void 0), o[u.source] = u.diff.resultingDeltaFromOriginalToModified, c = c ? c.join(d) : d, s[u.source].push(u.diff);
      }
      return c && l(c), a;
    }
    toString() {
      return `${this.output1Range} <- ${this.inputRange} -> ${this.output2Range}`;
    }
  },
  eVs = class soo extends nQe {
    constructor(e, n, i, r, s) {
      super(e, i), this.inputTextModel = n, this.outputTextModel = r, this.rangeMappings = s || [new zrn(this.inputRange.toRange(), this.outputRange.toRange())];
    }
    static join(e) {
      return e.reduce((n, i) => n ? n.join(i) : i, void 0);
    }
    addOutputLineDelta(e) {
      return new soo(this.inputRange, this.inputTextModel, this.outputRange.delta(e), this.outputTextModel, this.rangeMappings.map(n => n.addOutputLineDelta(e)));
    }
    addInputLineDelta(e) {
      return new soo(this.inputRange.delta(e), this.inputTextModel, this.outputRange, this.outputTextModel, this.rangeMappings.map(n => n.addInputLineDelta(e)));
    }
    join(e) {
      return new soo(this.inputRange.join(e.inputRange), this.inputTextModel, this.outputRange.join(e.outputRange), this.outputTextModel);
    }
    getLineEdit() {
      return new azi(this.inputRange, this.getOutputLines());
    }
    getReverseLineEdit() {
      return new azi(this.outputRange, this.getInputLines());
    }
    getOutputLines() {
      return this.outputRange.getLines(this.outputTextModel);
    }
    getInputLines() {
      return this.inputRange.getLines(this.inputTextModel);
    }
  },
  zrn = class ooo {
    constructor(e, n) {
      this.inputRange = e, this.outputRange = n;
    }
    toString() {
      function e(n) {
        return `[${n.startLineNumber}:${n.startColumn}, ${n.endLineNumber}:${n.endColumn})`;
      }
      return `${e(this.inputRange)} -> ${e(this.outputRange)}`;
    }
    addOutputLineDelta(e) {
      return new ooo(this.inputRange, new zt(this.outputRange.startLineNumber + e, this.outputRange.startColumn, this.outputRange.endLineNumber + e, this.outputRange.endColumn));
    }
    addInputLineDelta(e) {
      return new ooo(new zt(this.inputRange.startLineNumber + e, this.inputRange.startColumn, this.inputRange.endLineNumber + e, this.inputRange.endColumn), this.outputRange);
    }
    reverse() {
      return new ooo(this.outputRange, this.inputRange);
    }
  },
  tVs = class lmy {
    constructor(e, n) {
      this.rangeMappings = e, this.inputLineCount = n, Rde(() => s$e(e, (i, r) => zfb(i.inputRange, r.inputRange) && zfb(i.outputRange, r.outputRange)));
    }
    project(e) {
      const n = rAe(this.rangeMappings, s => s.inputRange.getStartPosition().isBeforeOrEqual(e));
      if (!n) return new zrn(zt.fromPositions(e, e), zt.fromPositions(e, e));
      if (l0E(n.inputRange, e)) return n;
      const i = qfb(n.inputRange.getEndPosition(), e),
        r = c7c(n.outputRange.getEndPosition(), i);
      return new zrn(zt.fromPositions(e), zt.fromPositions(r));
    }
    projectRange(e) {
      const n = this.project(e.getStartPosition()),
        i = this.project(e.getEndPosition());
      return new zrn(n.inputRange.plusRange(i.inputRange), n.outputRange.plusRange(i.outputRange));
    }
    get outputLineCount() {
      const e = this.rangeMappings.at(-1),
        n = e ? e.outputRange.endLineNumber - e.inputRange.endLineNumber : 0;
      return this.inputLineCount + n;
    }
    reverse() {
      return new lmy(this.rangeMappings.map(e => e.reverse()), this.outputLineCount);
    }
  };
uRe();
var nVs = class {
  constructor(t, e) {
    this.editorWorkerService = t, this.configurationService = e, this.mergeAlgorithm = cRe("mergeEditor.diffAlgorithm", "advanced", this.configurationService).map(n => n === "smart" ? "legacy" : n === "experimental" ? "advanced" : n);
  }
  async computeDiff(t, e, n) {
    const i = this.mergeAlgorithm.read(n),
      r = t.getVersionId(),
      s = e.getVersionId(),
      o = await this.editorWorkerService.computeDiff(t.uri, e.uri, {
        ignoreTrimWhitespace: !1,
        maxComputationTimeMs: 0,
        computeMoves: !1
      }, i);
    if (!o) throw new Error("Diff computation failed");
    if (t.isDisposed() || e.isDisposed()) return {
      diffs: null
    };
    const a = o.changes.map(u => new eVs(Kfb(u.original), t, Kfb(u.modified), e, u.innerChanges?.map(d => c0E(d)))),
      l = t.getVersionId(),
      c = e.getVersionId();
    return r !== l || s !== c ? {
      diffs: null
    } : (Rde(() => {
      for (const u of a) {
        const d = u.inputRange,
          h = u.outputRange,
          p = u.inputTextModel,
          f = u.outputTextModel;
        for (const g of u.rangeMappings) {
          let _ = d.startLineNumber - 1 <= g.inputRange.startLineNumber && g.inputRange.endLineNumber <= d.endLineNumberExclusive;
          _ && g.inputRange.startLineNumber === d.startLineNumber - 1 && (_ = g.inputRange.endColumn >= p.getLineMaxColumn(g.inputRange.startLineNumber)), _ && g.inputRange.endLineNumber === d.endLineNumberExclusive && (_ = g.inputRange.endColumn === 1);
          let b = h.startLineNumber - 1 <= g.outputRange.startLineNumber && g.outputRange.endLineNumber <= h.endLineNumberExclusive;
          if (b && g.outputRange.startLineNumber === h.startLineNumber - 1 && (b = g.outputRange.endColumn >= f.getLineMaxColumn(g.outputRange.endLineNumber)), b && g.outputRange.endLineNumber === h.endLineNumberExclusive && (b = g.outputRange.endColumn === 1), !_ || !b) return !1;
        }
      }
      return a.length === 0 || a[0].inputRange.startLineNumber === a[0].outputRange.startLineNumber && s$e(a, (u, d) => d.inputRange.startLineNumber - u.inputRange.endLineNumberExclusive === d.outputRange.startLineNumber - u.outputRange.endLineNumberExclusive && u.inputRange.endLineNumberExclusive < d.inputRange.startLineNumber && u.outputRange.endLineNumberExclusive < d.outputRange.startLineNumber);
    }), {
      diffs: a
    });
  }
};
nVs = Ae([F(0, CD), F(1, fi)], nVs);
function Kfb(t) {
  return new xre(t.startLineNumber, t.length);
}
function c0E(t) {
  return new zrn(t.originalRange, t.modifiedRange);
}
E(), ho(), bi(), Qc(), Js(), Vp(), Lt(), rB(), mct(), E(), ho(), bi(), Ve(), E(), bi();
var u7c = class {
  constructor() {
    this._isOccupied = !1;
  }
  runExclusivelyOrSkip(t) {
    if (!this._isOccupied) {
      this._isOccupied = !0;
      try {
        t();
      } finally {
        this._isOccupied = !1;
      }
    }
  }
  runExclusivelyOrThrow(t) {
    if (this._isOccupied) throw new Ph("ReentrancyBarrier: reentrant call detected!");
    this._isOccupied = !0;
    try {
      t();
    } finally {
      this._isOccupied = !1;
    }
  }
  get isOccupied() {
    return this._isOccupied;
  }
  makeExclusiveOrSkip(t) {
    return (...e) => {
      if (!this._isOccupied) {
        this._isOccupied = !0;
        try {
          return t(...e);
        } finally {
          this._isOccupied = !1;
        }
      }
    };
  }
};
Qc();
var d7c = class extends at {
  constructor(t, e, n) {
    super(), this.baseTextModel = t, this.textModel = e, this.diffComputer = n, this._recomputeCount = 0, this._state = Sc(this, 1), this._diffs = Sc(this, []), this._barrier = new u7c(), this._isDisposed = !1, this._isInitializing = !0;
    const i = i0e("recompute");
    this._register(eh(r => {
      i.read(r), this._recompute(r);
    })), this._register(t.onDidChangeContent(this._barrier.makeExclusiveOrSkip(() => {
      i.trigger(void 0);
    }))), this._register(e.onDidChangeContent(this._barrier.makeExclusiveOrSkip(() => {
      i.trigger(void 0);
    }))), this._register(On(() => {
      this._isDisposed = !0;
    }));
  }
  get isApplyingChange() {
    return this._barrier.isOccupied;
  }
  get state() {
    return this._state;
  }
  get diffs() {
    return this._diffs;
  }
  _recompute(t) {
    this._recomputeCount++;
    const e = this._recomputeCount;
    this._state.get() === 1 && (this._isInitializing = !0), vf(i => {
      this._state.set(this._isInitializing ? 1 : 3, i, 0);
    }), this.diffComputer.computeDiff(this.baseTextModel, this.textModel, t).then(i => {
      this._isDisposed || e === this._recomputeCount && vf(r => {
        i.diffs ? (this._state.set(2, r, 1), this._diffs.set(i.diffs, r, 1)) : this._state.set(4, r, 1), this._isInitializing = !1;
      });
    });
  }
  ensureUpToDate() {
    if (this.state.get() !== 2) throw new Ph("Cannot remove diffs when the model is not up to date");
  }
  removeDiffs(t, e, n) {
    this.ensureUpToDate(), t.sort(x6(l => l.inputRange.startLineNumber, Ij)), t.reverse();
    const i = this._diffs.get(),
      r = new Set(t);
    if (r.size !== t.length) throw new Ph();
    const s = new Set(i);
    for (const l of t) if (!s.has(l)) throw new Ph();
    for (const l of t) this._barrier.runExclusivelyOrThrow(() => {
      const c = l.getReverseLineEdit().toEdits(this.textModel.getLineCount());
      this.textModel.pushEditOperations(null, c, () => null, n);
    });
    let o = 0;
    const a = [];
    for (const l of i) r.has(l) ? o += l.inputRange.lineCount - l.outputRange.lineCount : a.push(o !== 0 ? l.addOutputLineDelta(o) : l);
    this._diffs.set(a, e, 0);
  }
  applyEditRelativeToOriginal(t, e, n) {
    this.ensureUpToDate();
    const i = new eVs(t.range, this.baseTextModel, new xre(t.range.startLineNumber, t.newLines.length), this.textModel);
    let r = !1,
      s = 0;
    const o = new Array();
    for (const a of this.diffs.get()) {
      if (a.inputRange.touches(t.range)) throw new Ph("Edit must be conflict free.");
      a.inputRange.isAfter(t.range) ? (r || (r = !0, o.push(i.addOutputLineDelta(s))), o.push(a.addOutputLineDelta(t.newLines.length - t.range.lineCount))) : o.push(a), r || (s += a.outputRange.lineCount - a.inputRange.lineCount);
    }
    r || (r = !0, o.push(i.addOutputLineDelta(s))), this._barrier.runExclusivelyOrThrow(() => {
      const a = new azi(t.range.delta(s), t.newLines).toEdits(this.textModel.getLineCount());
      this.textModel.pushEditOperations(null, a, () => null, n);
    }), this._diffs.set(o, e, 0);
  }
  findTouchingDiffs(t) {
    return this.diffs.get().filter(e => e.inputRange.touches(t));
  }
  getResultLine(t, e) {
    let n = 0;
    const i = e ? this.diffs.read(e) : this.diffs.get();
    for (const r of i) {
      if (r.inputRange.contains(t) || r.inputRange.endLineNumberExclusive === t) return r;
      if (r.inputRange.endLineNumberExclusive < t) n = r.resultingDeltaFromOriginalToModified;else break;
    }
    return t + n;
  }
  getResultLineRange(t, e) {
    let n = this.getResultLine(t.startLineNumber, e);
    typeof n != "number" && (n = n.outputRange.startLineNumber);
    let i = this.getResultLine(t.endLineNumberExclusive, e);
    return typeof i != "number" && (i = i.outputRange.endLineNumberExclusive), xre.fromLineNumbers(n, i);
  }
};
E(), ho(), bi(), Da(), Sz(), qc(), Js();
var u0E = class cmy {
  constructor(e, n, i, r, s, o, a, l) {
    if (this.baseRange = e, this.baseTextModel = n, this.input1Range = i, this.input1TextModel = r, this.input1Diffs = s, this.input2Range = o, this.input2TextModel = a, this.input2Diffs = l, this.input1CombinedDiff = eVs.join(this.input1Diffs), this.input2CombinedDiff = eVs.join(this.input2Diffs), this.isEqualChange = dm(this.input1Diffs, this.input2Diffs, (c, u) => c.getLineEdit().equals(u.getLineEdit())), this.smartInput1LineRangeEdit = null, this.smartInput2LineRangeEdit = null, this.dumbInput1LineRangeEdit = null, this.dumbInput2LineRangeEdit = null, this.input1Diffs.length === 0 && this.input2Diffs.length === 0) throw new Ph("must have at least one diff");
  }
  static fromDiffs(e, n, i, r, s) {
    return Vfb.compute(e, n).map(a => new cmy(a.inputRange, i, a.output1Range, r, a.output1LineMappings, a.output2Range, s, a.output2LineMappings));
  }
  getInputRange(e) {
    return e === 1 ? this.input1Range : this.input2Range;
  }
  getInputCombinedDiff(e) {
    return e === 1 ? this.input1CombinedDiff : this.input2CombinedDiff;
  }
  getInputDiffs(e) {
    return e === 1 ? this.input1Diffs : this.input2Diffs;
  }
  get isConflicting() {
    return this.input1Diffs.length > 0 && this.input2Diffs.length > 0;
  }
  get canBeCombined() {
    return this.smartCombineInputs(1) !== void 0;
  }
  get isOrderRelevant() {
    const e = this.smartCombineInputs(1),
      n = this.smartCombineInputs(2);
    return !e || !n ? !1 : !e.equals(n);
  }
  getEditForBase(e) {
    const n = [];
    if (e.includesInput1 && this.input1CombinedDiff && n.push({
      diff: this.input1CombinedDiff,
      inputNumber: 1
    }), e.includesInput2 && this.input2CombinedDiff && n.push({
      diff: this.input2CombinedDiff,
      inputNumber: 2
    }), n.length === 0) return {
      edit: void 0,
      effectiveState: vq.base
    };
    if (n.length === 1) return {
      edit: n[0].diff.getLineEdit(),
      effectiveState: vq.base.withInputValue(n[0].inputNumber, !0, !1)
    };
    if (e.kind !== 3) throw new Ph();
    const i = e.smartCombination ? this.smartCombineInputs(e.firstInput) : this.dumbCombineInputs(e.firstInput);
    return i ? {
      edit: i,
      effectiveState: e
    } : {
      edit: n[h7c(e.firstInput) - 1].diff.getLineEdit(),
      effectiveState: vq.base.withInputValue(h7c(e.firstInput), !0, !1)
    };
  }
  smartCombineInputs(e) {
    if (e === 1 && this.smartInput1LineRangeEdit !== null) return this.smartInput1LineRangeEdit;
    if (e === 2 && this.smartInput2LineRangeEdit !== null) return this.smartInput2LineRangeEdit;
    const i = Gfb(this.input1Diffs.flatMap(s => s.rangeMappings.map(o => ({
        diff: o,
        input: 1
      }))), this.input2Diffs.flatMap(s => s.rangeMappings.map(o => ({
        diff: o,
        input: 2
      })))).sort(npd(x6(s => s.diff.inputRange, zt.compareRangesUsingStarts), x6(s => s.input === e ? 1 : 2, Ij))).map(s => {
        const o = s.input === 1 ? this.input1TextModel : this.input2TextModel;
        return new o0E(s.diff.inputRange, o.getValueInRange(s.diff.outputRange));
      }),
      r = d0E(this.baseRange, i, this.baseTextModel);
    return e === 1 ? this.smartInput1LineRangeEdit = r : this.smartInput2LineRangeEdit = r, r;
  }
  dumbCombineInputs(e) {
    if (e === 1 && this.dumbInput1LineRangeEdit !== null) return this.dumbInput1LineRangeEdit;
    if (e === 2 && this.dumbInput2LineRangeEdit !== null) return this.dumbInput2LineRangeEdit;
    let n = this.input1Range.getLines(this.input1TextModel),
      i = this.input2Range.getLines(this.input2TextModel);
    e === 2 && ([n, i] = [i, n]);
    const r = new azi(this.baseRange, n.concat(i));
    return e === 1 ? this.dumbInput1LineRangeEdit = r : this.dumbInput2LineRangeEdit = r, r;
  }
};
function d0E(t, e, n) {
  let i = "";
  const r = t.startLineNumber > 1;
  let s = r ? new rr(t.startLineNumber - 1, n.getLineMaxColumn(t.startLineNumber - 1)) : new rr(t.startLineNumber, 1);
  for (const u of e) {
    const d = u.range.getStartPosition();
    if (!s.isBeforeOrEqual(d)) return;
    let h = n.getValueInRange(zt.fromPositions(s, d));
    d.lineNumber > n.getLineCount() && (h += `
`), i += h, i += u.newText, s = u.range.getEndPosition();
  }
  const o = t.endLineNumberExclusive <= n.getLineCount(),
    a = o ? new rr(t.endLineNumberExclusive, 1) : new rr(t.endLineNumberExclusive - 1, rI.MAX_SAFE_SMALL_INTEGER),
    l = n.getValueInRange(zt.fromPositions(s, a));
  i += l;
  const c = C0(i);
  if (r) {
    if (c[0] !== "") return;
    c.shift();
  }
  if (o) {
    if (c[c.length - 1] !== "") return;
    c.pop();
  }
  return new azi(t, c);
}
var DL = (t => (t[t.base = 0] = "base", t[t.input1 = 1] = "input1", t[t.input2 = 2] = "input2", t[t.both = 3] = "both", t[t.unrecognized = 4] = "unrecognized", t))(DL || {});
function h7c(t) {
  return t === 1 ? 2 : 1;
}
var lzi = class {
    constructor() {}
    get includesInput1() {
      return !1;
    }
    get includesInput2() {
      return !1;
    }
    includesInput(t) {
      return t === 1 ? this.includesInput1 : this.includesInput2;
    }
    isInputIncluded(t) {
      return t === 1 ? this.includesInput1 : this.includesInput2;
    }
    toggle(t) {
      return this.withInputValue(t, !this.includesInput(t), !0);
    }
    getInput(t) {
      return this.isInputIncluded(t) ? 1 : 0;
    }
  },
  p7c = class extends lzi {
    get kind() {
      return 0;
    }
    toString() {
      return "base";
    }
    swap() {
      return this;
    }
    withInputValue(t, e, n = !1) {
      return t === 1 ? e ? new iVs() : this : e ? new czi() : this;
    }
    equals(t) {
      return t.kind === 0;
    }
  },
  iVs = class extends lzi {
    get kind() {
      return 1;
    }
    get includesInput1() {
      return !0;
    }
    toString() {
      return "1\u2713";
    }
    swap() {
      return new czi();
    }
    withInputValue(t, e, n = !1) {
      return t === 1 ? e ? this : new p7c() : e ? new Yfb(1, n) : new czi();
    }
    equals(t) {
      return t.kind === 1;
    }
  },
  czi = class umy extends lzi {
    get kind() {
      return 2;
    }
    get includesInput2() {
      return !0;
    }
    toString() {
      return "2\u2713";
    }
    swap() {
      return new iVs();
    }
    withInputValue(e, n, i = !1) {
      return e === 2 ? n ? this : new p7c() : n ? new Yfb(2, i) : new umy();
    }
    equals(e) {
      return e.kind === 2;
    }
  },
  Yfb = class dmy extends lzi {
    constructor(e, n) {
      super(), this.firstInput = e, this.smartCombination = n;
    }
    get kind() {
      return 3;
    }
    get includesInput1() {
      return !0;
    }
    get includesInput2() {
      return !0;
    }
    toString() {
      return "2\u2713";
    }
    swap() {
      return new dmy(h7c(this.firstInput), this.smartCombination);
    }
    withInputValue(e, n, i = !1) {
      return n ? this : e === 1 ? new czi() : new iVs();
    }
    equals(e) {
      return e.kind === 3 && this.firstInput === e.firstInput && this.smartCombination === e.smartCombination;
    }
    getInput(e) {
      return e === this.firstInput ? 1 : 2;
    }
  },
  h0E = class extends lzi {
    get kind() {
      return 4;
    }
    toString() {
      return "unrecognized";
    }
    swap() {
      return this;
    }
    withInputValue(t, e, n = !1) {
      return e ? t === 1 ? new iVs() : new czi() : this;
    }
    equals(t) {
      return t.kind === 4;
    }
  },
  vq;
(t => {
  t.base = new p7c(), t.unrecognized = new h0E();
})(vq || (vq = {}));