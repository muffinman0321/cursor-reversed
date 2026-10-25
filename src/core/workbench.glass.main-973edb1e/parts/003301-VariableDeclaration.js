var rVs = class extends w9e {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(), this.base = t, this.input1 = e, this.input2 = n, this.resultTextModel = i, this.diffComputer = r, this.options = s, this.telemetry = o, this.languageService = a, this.undoRedoService = l, this.input1TextModelDiffs = this._register(new d7c(this.base, this.input1.textModel, this.diffComputer)), this.input2TextModelDiffs = this._register(new d7c(this.base, this.input2.textModel, this.diffComputer)), this.resultTextModelDiffs = this._register(new d7c(this.base, this.resultTextModel, this.diffComputer)), this.modifiedBaseRanges = ea(this, u => {
      const d = this.input1TextModelDiffs.diffs.read(u),
        h = this.input2TextModelDiffs.diffs.read(u);
      return u0E.fromDiffs(d, h, this.base, this.input1.textModel, this.input2.textModel);
    }), this.modifiedBaseRangeResultStates = ea(this, u => new Map(this.modifiedBaseRanges.read(u).map(h => [h, new Xfb(h)]))), this.resultSnapshot = this.resultTextModel.createSnapshot(), this.baseInput1Diffs = this.input1TextModelDiffs.diffs, this.baseInput2Diffs = this.input2TextModelDiffs.diffs, this.baseResultDiffs = this.resultTextModelDiffs.diffs, this.input1ResultMapping = ea(this, u => this.getInputResultMapping(this.baseInput1Diffs.read(u), this.baseResultDiffs.read(u), this.input1.textModel.getLineCount())), this.resultInput1Mapping = ea(this, u => this.input1ResultMapping.read(u).reverse()), this.input2ResultMapping = ea(this, u => this.getInputResultMapping(this.baseInput2Diffs.read(u), this.baseResultDiffs.read(u), this.input2.textModel.getLineCount())), this.resultInput2Mapping = ea(this, u => this.input2ResultMapping.read(u).reverse()), this.baseResultMapping = ea(this, u => {
      const d = new d3t(this.baseResultDiffs.read(u), -1);
      return new d3t(d.lineRangeMappings.map(h => h.inputRange.isEmpty || h.outputRange.isEmpty ? new nQe(h.inputRange.deltaStart(-1), h.outputRange.deltaStart(-1)) : h), d.inputLineCount);
    }), this.resultBaseMapping = ea(this, u => this.baseResultMapping.read(u).reverse()), this.diffComputingState = ea(this, u => {
      const d = [this.input1TextModelDiffs, this.input2TextModelDiffs, this.resultTextModelDiffs].map(h => h.state.read(u));
      return d.some(h => h === 1) ? 1 : d.some(h => h === 3) ? 3 : 2;
    }), this.inputDiffComputingState = ea(this, u => {
      const d = [this.input1TextModelDiffs, this.input2TextModelDiffs].map(h => h.state.read(u));
      return d.some(h => h === 1) ? 1 : d.some(h => h === 3) ? 3 : 2;
    }), this.isUpToDate = ea(this, u => this.diffComputingState.read(u) === 2), this.firstRun = !0, this.unhandledConflictsCount = ea(this, u => {
      const d = this.modifiedBaseRangeResultStates.read(u);
      let h = 0;
      for (const [p, f] of d) f.handled.read(u) || h++;
      return h;
    }), this.hasUnhandledConflicts = this.unhandledConflictsCount.map(u => u > 0), this._register(Dvn(this.modifiedBaseRangeResultStates)), this._register(Dvn(this.input1ResultMapping)), this._register(Dvn(this.input2ResultMapping));
    const c = this.initialize();
    this.onInitialized = Myt(this.diffComputingState, u => u === 2).then(async () => {
      await c;
    }), c.then(() => {
      let u = !0;
      this._register(Rvn({
        handleChange: d => (d.didChange(this.modifiedBaseRangeResultStates) && (u = !0), d.didChange(this.resultTextModelDiffs.diffs) ? d.change === 1 : !0)
      }, d => {
        const h = this.modifiedBaseRangeResultStates.read(d);
        if (!this.isUpToDate.read(d)) return;
        const p = this.resultTextModelDiffs.diffs.read(d);
        vf(f => {
          if (this.updateBaseRangeAcceptedState(p, h, f), u) {
            u = !1;
            for (const [g, _] of h) {
              const b = _.accepted.read(void 0),
                y = !(b.kind === DL.base || b.kind === DL.unrecognized);
              _.handledInput1.set(y, f), _.handledInput2.set(y, f);
            }
          }
        });
      }));
    });
  }
  async initialize() {
    this.options.resetResult && (await this.reset());
  }
  async reset() {
    await Myt(this.inputDiffComputingState, e => e === 2);
    const t = this.modifiedBaseRangeResultStates.get();
    vf(e => {
      for (const [n, i] of t) {
        let r,
          s = !1;
        n.input1Diffs.length === 0 ? (r = vq.base.withInputValue(2, !0), s = !0) : n.input2Diffs.length === 0 || n.isEqualChange ? (r = vq.base.withInputValue(1, !0), s = !0) : (r = vq.base, s = !1), i.accepted.set(r, e), i.computedFromDiffing = !1, i.previousNonDiffingState = void 0, i.handledInput1.set(s, e), i.handledInput2.set(s, e);
      }
      this.resultTextModel.pushEditOperations(null, [{
        range: new zt(1, 1, Number.MAX_SAFE_INTEGER, 1),
        text: this.computeAutoMergedResult()
      }], () => null);
    });
  }
  computeAutoMergedResult() {
    const t = this.modifiedBaseRanges.get(),
      e = this.base.getLinesContent(),
      n = this.input1.textModel.getLinesContent(),
      i = this.input2.textModel.getLinesContent(),
      r = [];
    function s(a, l) {
      for (let c = l.startLineNumber; c < l.endLineNumberExclusive; c++) r.push(a[c - 1]);
    }
    let o = 1;
    for (const a of t) s(e, xre.fromLineNumbers(o, a.baseRange.startLineNumber)), o = a.baseRange.endLineNumberExclusive, a.input1Diffs.length === 0 ? s(i, a.input2Range) : a.input2Diffs.length === 0 || a.isEqualChange ? s(n, a.input1Range) : s(e, a.baseRange);
    return s(e, xre.fromLineNumbers(o, e.length + 1)), r.join(this.resultTextModel.getEOL());
  }
  hasBaseRange(t) {
    return this.modifiedBaseRangeResultStates.get().has(t);
  }
  get isApplyingEditInResult() {
    return this.resultTextModelDiffs.isApplyingChange;
  }
  getInputResultMapping(t, e, n) {
    const i = d3t.betweenOutputs(t, e, n);
    return new d3t(i.lineRangeMappings.map(r => r.inputRange.isEmpty || r.outputRange.isEmpty ? new nQe(r.inputRange.deltaStart(-1), r.outputRange.deltaStart(-1)) : r), i.inputLineCount);
  }
  translateInputRangeToBase(t, e) {
    const n = t === 1 ? this.baseInput1Diffs.get() : this.baseInput2Diffs.get();
    return new tVs(n.flatMap(r => r.rangeMappings), 0).reverse().projectRange(e).outputRange;
  }
  translateBaseRangeToInput(t, e) {
    const n = t === 1 ? this.baseInput1Diffs.get() : this.baseInput2Diffs.get();
    return new tVs(n.flatMap(r => r.rangeMappings), 0).projectRange(e).outputRange;
  }
  getLineRangeInResult(t, e) {
    return this.resultTextModelDiffs.getResultLineRange(t, e);
  }
  translateResultRangeToBase(t) {
    return new tVs(this.baseResultDiffs.get().flatMap(n => n.rangeMappings), 0).reverse().projectRange(t).outputRange;
  }
  translateBaseRangeToResult(t) {
    return new tVs(this.baseResultDiffs.get().flatMap(n => n.rangeMappings), 0).projectRange(t).outputRange;
  }
  findModifiedBaseRangesInRange(t) {
    return this.modifiedBaseRanges.get().filter(e => e.baseRange.intersects(t));
  }
  updateBaseRangeAcceptedState(t, e, n) {
    const i = s0E(e, t, (r, s) => r[0].baseRange.touches(s.inputRange) ? Ade.neitherLessOrGreaterThan : xre.compareByStart(r[0].baseRange, s.inputRange));
    for (const r of i) {
      const s = this.computeState(r.left[0], r.rights),
        o = r.left[1],
        a = o.accepted.get();
      a.equals(s) || (!this.firstRun && !o.computedFromDiffing && (o.computedFromDiffing = !0, o.previousNonDiffingState = a), o.accepted.set(s, n));
    }
    this.firstRun && (this.firstRun = !1);
  }
  computeState(t, e) {
    if (e.length === 0) return vq.base;
    const n = e.map(s => s.getLineEdit());
    function i(s) {
      return dm(n, s.map(o => o.getLineEdit()), (o, a) => o.equals(a));
    }
    if (i(t.input1Diffs)) return vq.base.withInputValue(1, !0);
    if (i(t.input2Diffs)) return vq.base.withInputValue(2, !0);
    const r = [vq.base.withInputValue(1, !0).withInputValue(2, !0, !0), vq.base.withInputValue(2, !0).withInputValue(1, !0, !0), vq.base.withInputValue(1, !0).withInputValue(2, !0, !1), vq.base.withInputValue(2, !0).withInputValue(1, !0, !1)];
    for (const s of r) {
      const {
        edit: o
      } = t.getEditForBase(s);
      if (o) {
        const l = this.resultTextModelDiffs.getResultLineRange(t.baseRange).getLines(this.resultTextModel);
        if (dm(o.newLines, l, (c, u) => c === u)) return s;
      }
    }
    return vq.unrecognized;
  }
  getState(t) {
    const e = this.modifiedBaseRangeResultStates.get().get(t);
    if (!e) throw new Ph("object must be from this instance");
    return e.accepted;
  }
  setState(t, e, n, i, r = !1) {
    if (!this.isUpToDate.get()) throw new Ph("Cannot set state while updating");
    const s = this.modifiedBaseRangeResultStates.get().get(t);
    if (!s) throw new Ph("object must be from this instance");
    const o = this.resultTextModelDiffs.findTouchingDiffs(t.baseRange),
      a = new Cli();
    o && this.resultTextModelDiffs.removeDiffs(o, i, a);
    const {
      edit: l,
      effectiveState: c
    } = t.getEditForBase(e);
    s.accepted.set(c, i), s.previousNonDiffingState = void 0, s.computedFromDiffing = !1;
    const u = s.handledInput1.get(),
      d = s.handledInput2.get();
    (!u || !d) && this.undoRedoService.pushElement(new p0E(this.resultTextModel.uri, new WeakRef(this), new WeakRef(s), u, d), a), l && (this.resultTextModel.pushStackElement(), this.resultTextModelDiffs.applyEditRelativeToOriginal(l, i, a), this.resultTextModel.pushStackElement()), s.handledInput1.set(!0, i), s.handledInput2.set(!0, i);
  }
  resetDirtyConflictsToBase() {
    vf(t => {
      this.resultTextModel.pushStackElement();
      for (const e of this.modifiedBaseRanges.get()) this.getState(e).get().kind === DL.unrecognized && this.setState(e, vq.base, !1, t, !1);
      this.resultTextModel.pushStackElement();
    });
  }
  isHandled(t) {
    return this.modifiedBaseRangeResultStates.get().get(t).handled;
  }
  isInputHandled(t, e) {
    const n = this.modifiedBaseRangeResultStates.get().get(t);
    return e === 1 ? n.handledInput1 : n.handledInput2;
  }
  setInputHandled(t, e, n, i) {
    const r = this.modifiedBaseRangeResultStates.get().get(t);
    if (r.handled.get() === n) return;
    const s = new WeakRef(Xfb),
      o = new WeakRef(this);
    this.undoRedoService.pushElement({
      type: 0,
      resource: this.resultTextModel.uri,
      code: "setInputHandled",
      label: D(7785, null),
      redo() {
        const a = o.deref(),
          l = s.deref();
        a && !a.isDisposed() && l && vf(c => {
          e === 1 ? r.handledInput1.set(n, c) : r.handledInput2.set(n, c);
        });
      },
      undo() {
        const a = o.deref(),
          l = s.deref();
        a && !a.isDisposed() && l && vf(c => {
          e === 1 ? r.handledInput1.set(!n, c) : r.handledInput2.set(!n, c);
        });
      },
      rebase() {}
    }), e === 1 ? r.handledInput1.set(n, i) : r.handledInput2.set(n, i);
  }
  setHandled(t, e, n) {
    const i = this.modifiedBaseRangeResultStates.get().get(t);
    i.handled.get() !== e && (i.handledInput1.set(e, n), i.handledInput2.set(e, n));
  }
  setLanguageId(t, e) {
    const n = this.languageService.createById(t);
    this.base.setLanguage(n, e), this.input1.textModel.setLanguage(n, e), this.input2.textModel.setLanguage(n, e), this.resultTextModel.setLanguage(n, e);
  }
  getInitialResultValue() {
    const t = [];
    for (;;) {
      const e = this.resultSnapshot.read();
      if (e === null) break;
      t.push(e);
    }
    return t.join();
  }
  async getResultValueWithConflictMarkers() {
    if (await Myt(this.diffComputingState, a => a === 2), this.unhandledConflictsCount.get() === 0) return this.resultTextModel.getValue();
    const t = this.resultTextModel.getLinesContent(),
      e = this.input1.textModel.getLinesContent(),
      n = this.input2.textModel.getLinesContent(),
      i = this.modifiedBaseRangeResultStates.get(),
      r = [];
    function s(a, l) {
      for (let c = l.startLineNumber; c < l.endLineNumberExclusive; c++) r.push(a[c - 1]);
    }
    let o = 1;
    for (const [a, l] of i) {
      if (l.handled.get()) continue;
      const c = this.resultTextModelDiffs.getResultLineRange(a.baseRange);
      s(t, xre.fromLineNumbers(o, Math.max(o, c.startLineNumber))), o = c.endLineNumberExclusive, r.push("<<<<<<<"), l.accepted.get().kind === DL.unrecognized ? s(t, c) : s(e, a.input1Range), r.push("======="), s(n, a.input2Range), r.push(">>>>>>>");
    }
    return s(t, xre.fromLineNumbers(o, t.length + 1)), r.join(`
`);
  }
  get conflictCount() {
    return ffe(this.modifiedBaseRanges.get(), t => t.isConflicting);
  }
  get combinableConflictCount() {
    return ffe(this.modifiedBaseRanges.get(), t => t.isConflicting && t.canBeCombined);
  }
  get conflictsResolvedWithBase() {
    return ffe(this.modifiedBaseRangeResultStates.get().entries(), ([t, e]) => t.isConflicting && e.accepted.get().kind === DL.base);
  }
  get conflictsResolvedWithInput1() {
    return ffe(this.modifiedBaseRangeResultStates.get().entries(), ([t, e]) => t.isConflicting && e.accepted.get().kind === DL.input1);
  }
  get conflictsResolvedWithInput2() {
    return ffe(this.modifiedBaseRangeResultStates.get().entries(), ([t, e]) => t.isConflicting && e.accepted.get().kind === DL.input2);
  }
  get conflictsResolvedWithSmartCombination() {
    return ffe(this.modifiedBaseRangeResultStates.get().entries(), ([t, e]) => {
      const n = e.accepted.get();
      return t.isConflicting && n.kind === DL.both && n.smartCombination;
    });
  }
  get manuallySolvedConflictCountThatEqualNone() {
    return ffe(this.modifiedBaseRangeResultStates.get().entries(), ([t, e]) => t.isConflicting && e.accepted.get().kind === DL.unrecognized);
  }
  get manuallySolvedConflictCountThatEqualSmartCombine() {
    return ffe(this.modifiedBaseRangeResultStates.get().entries(), ([t, e]) => {
      const n = e.accepted.get();
      return t.isConflicting && e.computedFromDiffing && n.kind === DL.both && n.smartCombination;
    });
  }
  get manuallySolvedConflictCountThatEqualInput1() {
    return ffe(this.modifiedBaseRangeResultStates.get().entries(), ([t, e]) => {
      const n = e.accepted.get();
      return t.isConflicting && e.computedFromDiffing && n.kind === DL.input1;
    });
  }
  get manuallySolvedConflictCountThatEqualInput2() {
    return ffe(this.modifiedBaseRangeResultStates.get().entries(), ([t, e]) => {
      const n = e.accepted.get();
      return t.isConflicting && e.computedFromDiffing && n.kind === DL.input2;
    });
  }
  get manuallySolvedConflictCountThatEqualNoneAndStartedWithBase() {
    return ffe(this.modifiedBaseRangeResultStates.get().entries(), ([t, e]) => {
      const n = e.accepted.get();
      return t.isConflicting && n.kind === DL.unrecognized && e.previousNonDiffingState?.kind === DL.base;
    });
  }
  get manuallySolvedConflictCountThatEqualNoneAndStartedWithInput1() {
    return ffe(this.modifiedBaseRangeResultStates.get().entries(), ([t, e]) => {
      const n = e.accepted.get();
      return t.isConflicting && n.kind === DL.unrecognized && e.previousNonDiffingState?.kind === DL.input1;
    });
  }
  get manuallySolvedConflictCountThatEqualNoneAndStartedWithInput2() {
    return ffe(this.modifiedBaseRangeResultStates.get().entries(), ([t, e]) => {
      const n = e.accepted.get();
      return t.isConflicting && n.kind === DL.unrecognized && e.previousNonDiffingState?.kind === DL.input2;
    });
  }
  get manuallySolvedConflictCountThatEqualNoneAndStartedWithBothNonSmart() {
    return ffe(this.modifiedBaseRangeResultStates.get().entries(), ([t, e]) => {
      const n = e.accepted.get();
      return t.isConflicting && n.kind === DL.unrecognized && e.previousNonDiffingState?.kind === DL.both && !e.previousNonDiffingState?.smartCombination;
    });
  }
  get manuallySolvedConflictCountThatEqualNoneAndStartedWithBothSmart() {
    return ffe(this.modifiedBaseRangeResultStates.get().entries(), ([t, e]) => {
      const n = e.accepted.get();
      return t.isConflicting && n.kind === DL.unrecognized && e.previousNonDiffingState?.kind === DL.both && e.previousNonDiffingState?.smartCombination;
    });
  }
};
rVs = Ae([F(7, Dh), F(8, N8)], rVs);
function ffe(t, e) {
  let n = 0;
  for (const i of t) e(i) && n++;
  return n;
}
var Xfb = class {
    constructor(t) {
      this.baseRange = t, this.accepted = Sc(`BaseRangeState${this.baseRange.baseRange}`, vq.base), this.handledInput1 = Sc(`BaseRangeHandledState${this.baseRange.baseRange}.Input1`, !1), this.handledInput2 = Sc(`BaseRangeHandledState${this.baseRange.baseRange}.Input2`, !1), this.computedFromDiffing = !1, this.previousNonDiffingState = void 0, this.handled = ea(this, e => this.handledInput1.read(e) && this.handledInput2.read(e));
    }
  },
  p0E = class {
    constructor(t, e, n, i, r) {
      this.resource = t, this.mergeEditorModelRef = e, this.stateRef = n, this.input1Handled = i, this.input2Handled = r, this.code = "undoMarkAsHandled", this.label = D(7786, null), this.type = 0;
    }
    redo() {
      const t = this.mergeEditorModelRef.deref();
      if (!t || t.isDisposed()) return;
      const e = this.stateRef.deref();
      e && vf(n => {
        e.handledInput1.set(!0, n), e.handledInput2.set(!0, n);
      });
    }
    undo() {
      const t = this.mergeEditorModelRef.deref();
      if (!t || t.isDisposed()) return;
      const e = this.stateRef.deref();
      e && vf(n => {
        e.handledInput1.set(this.input1Handled, n), e.handledInput2.set(this.input2Handled, n);
      });
    }
    rebase() {}
  };
E(), Lt(), Vi();
var P5 = new pn("isMergeEditor", !1, {
    type: "boolean",
    description: D(7842, null)
  }),
  m0E = new pn("isMergeResultEditor", !1, {
    type: "boolean",
    description: D(7843, null)
  }),
  sUn = new pn("mergeEditorLayout", "mixed", {
    type: "string",
    description: D(7844, null)
  }),
  sVs = new pn("mergeEditorShowBase", !1, {
    type: "boolean",
    description: D(7845, null)
  }),
  m7c = new pn("mergeEditorShowBaseAtTop", !1, {
    type: "boolean",
    description: D(7846, null)
  }),
  Qfb = new pn("mergeEditorShowNonConflictingChanges", !1, {
    type: "boolean",
    description: D(7847, null)
  }),
  f0E = new pn("mergeEditorBaseUri", "", {
    type: "string",
    description: D(7848, null)
  }),
  g0E = new pn("mergeEditorResultUri", "", {
    type: "string",
    description: D(7849, null)
  }),
  f7c = "mergeEditorCloseWithConflicts";
$o(), y_(), Vp();
var g7c = class {
  constructor(t, e, n, i) {
    this._mergeEditorTelemetry = t, this._instantiationService = e, this._textModelService = n, this._modelService = i;
  }
  async createInputModel(t) {
    const e = new Pt(),
      [n, i, r, s] = await Promise.all([this._textModelService.createModelReference(t.base), this._textModelService.createModelReference(t.result), oVs(t.input1, this._textModelService, e), oVs(t.input2, this._textModelService, e)]);
    e.add(n), e.add(i);
    const o = i.object.textEditorModel.uri.with({
        scheme: "merge-result"
      }),
      a = this._modelService.createModel("", {
        languageId: i.object.textEditorModel.getLanguageId(),
        onDidChange: sn.None
      }, o);
    e.add(a);
    const l = this._instantiationService.createInstance(nVs),
      c = this._instantiationService.createInstance(rVs, n.object.textEditorModel, r, s, a, l, {
        resetResult: !0
      }, this._mergeEditorTelemetry);
    return e.add(c), await c.onInitialized, this._instantiationService.createInstance(v7c, c, e, i.object, t.result);
  }
};
g7c = Ae([F(1, _n), F(2, zh), F(3, ld)], g7c);
var v7c = class extends w9e {
  constructor(t, e, n, i, r, s, o) {
    super(), this.model = t, this.disposable = e, this.result = n, this.resultUri = i, this.textFileService = r, this.dialogService = s, this.editorService = o, this.savedAltVersionId = Sc(this, this.model.resultTextModel.getAlternativeVersionId()), this.altVersionId = qv(this, a => this.model.resultTextModel.onDidChangeContent(a), () => this.model.resultTextModel.getAlternativeVersionId()), this.isDirty = ea(this, a => this.altVersionId.read(a) !== this.savedAltVersionId.read(a)), this.finished = !1;
  }
  dispose() {
    this.disposable.dispose(), super.dispose();
  }
  async accept() {
    const t = await this.model.resultTextModel.getValue();
    this.result.textEditorModel.setValue(t), this.savedAltVersionId.set(this.model.resultTextModel.getAlternativeVersionId(), void 0), await this.textFileService.save(this.result.textEditorModel.uri), this.finished = !0;
  }
  async _discard() {
    await this.textFileService.revert(this.model.resultTextModel.uri), this.savedAltVersionId.set(this.model.resultTextModel.getAlternativeVersionId(), void 0), this.finished = !0;
  }
  shouldConfirmClose() {
    return !0;
  }
  async confirmClose(t) {
    Rde(() => t.some(i => i === this));
    const e = t.some(i => i.isDirty.get());
    let n;
    if (e) {
      const i = t.length > 1,
        r = i ? D(7756, null, t.length) : D(7757, null, Ta(t[0].model.resultTextModel.uri)),
        s = t.some(a => a.model.hasUnhandledConflicts.get()),
        o = [{
          label: D(s ? 7758 : 7759, null),
          run: () => 0
        }, {
          label: D(7760, null),
          run: () => 1
        }];
      n = (await this.dialogService.prompt({
        type: Wa.Info,
        message: r,
        detail: D(s ? i ? 7761 : 7762 : i ? 7763 : 7764, null),
        buttons: o,
        cancelButton: {
          run: () => 2
        }
      })).result;
    } else n = 1;
    return n === 0 ? await Promise.all(t.map(i => i.accept())) : n === 1 && (await Promise.all(t.map(i => i._discard()))), n;
  }
  async save(t) {
    this.finished || (async () => {
      const {
        confirmed: e
      } = await this.dialogService.confirm({
        message: D(7765, null),
        detail: D(7766, null),
        primaryButton: D(7767, null)
      });
      if (e) {
        await this.accept();
        const n = this.editorService.findEditors(this.resultUri).filter(i => i.editor.typeId === "mergeEditor.Input");
        await this.editorService.closeEditors(n);
      }
    })();
  }
  async revert(t) {}
};
v7c = Ae([F(4, lv), F(5, ud), F(6, mr)], v7c);
var uzi = class {
  constructor(t, e, n, i, r, s) {
    this._mergeEditorTelemetry = t, this._instantiationService = e, this._textModelService = n, this.textFileService = i, this._modelService = r, this._languageService = s;
  }
  async createInputModel(t) {
    const e = new Pt();
    let n;
    const i = e.add(new Pt()),
      r = f => {
        Xc(t.result, f.resource) && (i.clear(), n = f);
      };
    i.add(this.textFileService.files.onDidCreate(r)), this.textFileService.files.models.forEach(r);
    let [s, o, a, l] = await Promise.all([this._textModelService.createModelReference(t.base).then(f => {
      const g = () => f.dispose();
      return {
        object: f.object.textEditorModel,
        dispose: g,
        [Symbol.dispose]: g
      };
    }).catch(f => {
      Sr(f), console.error(f);
    }), this._textModelService.createModelReference(t.result), oVs(t.input1, this._textModelService, e), oVs(t.input2, this._textModelService, e)]);
    if (s === void 0) {
      const f = this._modelService.createModel("", this._languageService.createById(o.object.getLanguageId())),
        g = () => {
          f.dispose();
        };
      s = {
        dispose: g,
        [Symbol.dispose]: g,
        object: f
      };
    }
    if (e.add(s), e.add(o), !n) throw new Ph();
    await n.save({
      source: uzi.FILE_SAVED_SOURCE
    });
    const d = n.textEditorModel.getLinesContent().some(f => f.startsWith(n0E.start)),
      h = this._instantiationService.createInstance(nVs),
      p = this._instantiationService.createInstance(rVs, s.object, a, l, o.object.textEditorModel, h, {
        resetResult: d
      }, this._mergeEditorTelemetry);
    return e.add(p), await p.onInitialized, this._instantiationService.createInstance(_7c, p, e, n, this._mergeEditorTelemetry);
  }
};
uzi.FILE_SAVED_SOURCE = NW.registerSource("merge-editor.source", D(7768, null)), uzi = Ae([F(1, _n), F(2, zh), F(3, lv), F(4, ld), F(5, Dh)], uzi);
var _7c = class extends w9e {
  constructor(t, e, n, i, r, s) {
    super(), this.model = t, this.disposableStore = e, this.resultTextFileModel = n, this.telemetry = i, this._dialogService = r, this._storageService = s, this.isDirty = qv(this, sn.any(this.resultTextFileModel.onDidChangeDirty, this.resultTextFileModel.onDidSaveError), () => this.resultTextFileModel.isDirty()), this.reported = !1, this.dateTimeOpened = new Date();
  }
  dispose() {
    this.disposableStore.dispose(), super.dispose(), this.reportClose(!1);
  }
  reportClose(t) {
    if (!this.reported) {
      const e = this.model.unhandledConflictsCount.get(),
        n = new Date().getTime() - this.dateTimeOpened.getTime();
      this.telemetry.reportMergeEditorClosed({
        durationOpenedSecs: n / 1e3,
        remainingConflictCount: e,
        accepted: t,
        conflictCount: this.model.conflictCount,
        combinableConflictCount: this.model.combinableConflictCount,
        conflictsResolvedWithBase: this.model.conflictsResolvedWithBase,
        conflictsResolvedWithInput1: this.model.conflictsResolvedWithInput1,
        conflictsResolvedWithInput2: this.model.conflictsResolvedWithInput2,
        conflictsResolvedWithSmartCombination: this.model.conflictsResolvedWithSmartCombination,
        manuallySolvedConflictCountThatEqualNone: this.model.manuallySolvedConflictCountThatEqualNone,
        manuallySolvedConflictCountThatEqualSmartCombine: this.model.manuallySolvedConflictCountThatEqualSmartCombine,
        manuallySolvedConflictCountThatEqualInput1: this.model.manuallySolvedConflictCountThatEqualInput1,
        manuallySolvedConflictCountThatEqualInput2: this.model.manuallySolvedConflictCountThatEqualInput2,
        manuallySolvedConflictCountThatEqualNoneAndStartedWithBase: this.model.manuallySolvedConflictCountThatEqualNoneAndStartedWithBase,
        manuallySolvedConflictCountThatEqualNoneAndStartedWithInput1: this.model.manuallySolvedConflictCountThatEqualNoneAndStartedWithInput1,
        manuallySolvedConflictCountThatEqualNoneAndStartedWithInput2: this.model.manuallySolvedConflictCountThatEqualNoneAndStartedWithInput2,
        manuallySolvedConflictCountThatEqualNoneAndStartedWithBothNonSmart: this.model.manuallySolvedConflictCountThatEqualNoneAndStartedWithBothNonSmart,
        manuallySolvedConflictCountThatEqualNoneAndStartedWithBothSmart: this.model.manuallySolvedConflictCountThatEqualNoneAndStartedWithBothSmart
      }), this.reported = !0;
    }
  }
  async accept() {
    this.reportClose(!0), await this.resultTextFileModel.save();
  }
  get resultUri() {
    return this.resultTextFileModel.resource;
  }
  async save(t) {
    await this.resultTextFileModel.save(t);
  }
  async revert(t) {
    await this.resultTextFileModel.revert(t);
  }
  shouldConfirmClose() {
    return !0;
  }
  async confirmClose(t) {
    const e = t.length > 1,
      n = t.some(r => r.isDirty.get()),
      i = t.some(r => r.model.hasUnhandledConflicts.get());
    if (n) {
      const r = e ? D(7769, null, t.length) : D(7770, null, Ta(t[0].resultUri)),
        {
          result: s
        } = await this._dialogService.prompt({
          type: Wa.Info,
          message: r,
          detail: D(i ? e ? 7771 : 7772 : e ? 7773 : 7774, null),
          buttons: [{
            label: D(i ? 7775 : 7776, null),
            run: () => 0
          }, {
            label: D(7777, null),
            run: () => 1
          }],
          cancelButton: {
            run: () => 2
          }
        });
      return s;
    } else if (i && !this._storageService.getBoolean(f7c, 0, !1)) {
      const {
        confirmed: r,
        checkboxChecked: s
      } = await this._dialogService.confirm({
        message: e ? D(7778, null, t.length) : D(7779, null, Ta(t[0].resultUri)),
        detail: i ? D(e ? 7780 : 7781, null) : void 0,
        primaryButton: D(i ? 7782 : 7783, null),
        checkbox: {
          label: D(7784, null)
        }
      });
      return s && this._storageService.store(f7c, !0, 0, 0), r ? 0 : 2;
    } else return 0;
  }
};
_7c = Ae([F(4, ud), F(5, yi)], _7c);
async function oVs(t, e, n) {
  return {
    textModel: (await sve(e.createModelReference(t.uri), n)).object.textEditorModel,
    title: t.title,
    description: t.description,
    detail: t.detail
  };
}
E();
var v0E = class {
  constructor(t) {}
  reportMergeEditorOpened(t) {}
  reportLayoutChange(t) {}
  reportMergeEditorClosed(t) {}
  reportAcceptInvoked(t, e) {}
  reportSmartCombinationInvoked(t) {}
  reportRemoveInvoked(t, e) {}
  reportResetToBaseInvoked() {}
  reportNavigationToNextConflict() {}
  reportNavigationToPreviousConflict() {}
  reportConflictCounterClicked() {}
};
$o(), ZI(), y_();
var dzi = class {
    constructor(t, e, n, i) {
      this.uri = t, this.title = e, this.detail = n, this.description = i;
    }
  },
  gfe = class extends UMe {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
      super(i, void 0, s, o, a, l, u, d, h), this.base = t, this.input1 = e, this.input2 = n, this.result = i, this._instaService = r, this.configurationService = c, this.closeHandler = {
        showConfirm: () => this._inputModel?.shouldConfirmClose() ?? !1,
        confirm: async p => {
          Rde(() => p.every(g => g.editor instanceof gfe));
          const f = p.map(g => g.editor._inputModel).filter(Ym);
          return await this._inputModel.confirmClose(f);
        }
      }, this.mergeEditorModeFactory = this._instaService.createInstance(this.useWorkingCopy ? g7c : uzi, this._instaService.createInstance(v0E));
    }
    get useWorkingCopy() {
      return this.configurationService.getValue("mergeEditor.useWorkingCopy") ?? !1;
    }
    dispose() {
      super.dispose();
    }
    get typeId() {
      return gfe.ID;
    }
    get editorId() {
      return lT.id;
    }
    get capabilities() {
      let t = super.capabilities | 256;
      return this.useWorkingCopy && (t |= 4), t;
    }
    getName() {
      return D(7755, null, super.getName());
    }
    async resolve() {
      if (!this._inputModel) {
        const t = this._register(await this.mergeEditorModeFactory.createInputModel({
          base: this.base,
          input1: this.input1,
          input2: this.input2,
          result: this.result
        }));
        this._inputModel = t, this._register(eh(e => {
          t.isDirty.read(e), this._onDidChangeDirty.fire();
        })), await this._inputModel.model.onInitialized;
      }
      return this._inputModel;
    }
    async accept() {
      await this._inputModel?.accept();
    }
    async save(t, e) {
      await this._inputModel?.save(e);
    }
    toUntyped() {
      return {
        input1: {
          resource: this.input1.uri,
          label: this.input1.title,
          description: this.input1.description,
          detail: this.input1.detail
        },
        input2: {
          resource: this.input2.uri,
          label: this.input2.title,
          description: this.input2.description,
          detail: this.input2.detail
        },
        base: {
          resource: this.base
        },
        result: {
          resource: this.result
        },
        options: {
          override: this.typeId
        }
      };
    }
    matches(t) {
      return this === t ? !0 : t instanceof gfe ? Xc(this.base, t.base) && Xc(this.input1.uri, t.input1.uri) && Xc(this.input2.uri, t.input2.uri) && Xc(this.result, t.result) : RRe(t) ? (this.editorId === t.options?.override || t.options?.override === void 0) && Xc(this.base, t.base.resource) && Xc(this.input1.uri, t.input1.resource) && Xc(this.input2.uri, t.input2.resource) && Xc(this.result, t.result.resource) : !1;
    }
    async revert(t, e) {
      return this._inputModel?.revert(e);
    }
    isDirty() {
      return this._inputModel?.isDirty.get() ?? !1;
    }
    setLanguageId(t, e) {
      this._inputModel?.model.setLanguageId(t, e);
    }
  };
gfe.ID = "mergeEditor.Input", gfe = Ae([F(4, _n), F(5, mr), F(6, lv), F(7, Kp), F(8, Vr), F(9, fi), F(10, gT), F(11, ew), F(12, KCe)], gfe), E(), Xn(), bi(), qt(), Ve(), uz(), Yi(), sp(), Qc(), Eo(), Sn(), y0e(), E(), Ve(), Qc(), kt(), Ep(), idh(), E2r(), y0e();
var Zfb = class extends at {
    constructor(t, e) {
      super(), this.model = t, this._instantiationService = e, this._documents = LVo(this.model, this.model.documents), this._documentsArr = ea(this, n => {
        const i = this._documents.read(n);
        return i === "loading" ? [] : i;
      }), this.isLoading = ea(this, n => this._documents.read(n) === "loading"), this.items = Xoi(this, this._documentsArr, (n, i) => i.add(this._instantiationService.createInstance(b7c, n, this))).recomputeInitiallyAndOnChange(this._store), this.focusedDiffItem = ea(this, n => this.items.read(n).find(i => i.isFocused.read(n))), this.activeDiffItem = QYd(this, (n, i) => this.focusedDiffItem.read(n) ?? (i && this.items.read(n).indexOf(i) !== -1) ? i : void 0);
    }
    async waitForDiffs() {
      for (const t of this.items.get()) await t.diffEditorViewModel.waitForDiff();
    }
    collapseAll() {
      vf(t => {
        for (const e of this.items.get()) e.collapsed.set(!0, t);
      });
    }
    expandAll() {
      vf(t => {
        for (const e of this.items.get()) e.collapsed.set(!1, t);
      });
    }
    get contextKeys() {
      return this.model.contextKeys;
    }
  },
  b7c = class extends at {
    constructor(t, e, n, i) {
      super(), this._editorViewModel = e, this._instantiationService = n, this._modelService = i, this.collapsed = Sc(this, !1), this.lastTemplateData = Sc(this, {
        contentHeight: 500,
        selections: void 0
      }), this.isActive = ea(this, c => this._editorViewModel.activeDiffItem.read(c) === this), this._isFocusedSource = Sc(this, _E(!1)), this.isFocused = ea(this, c => this._isFocusedSource.read(c).read(c)), this.isAlive = Sc(this, !0), this._register(On(() => {
        this.isAlive.set(!1, void 0);
      })), this.documentDiffItemRef = this._register(t.createNewRef(this));
      function r(c) {
        return {
          ...c,
          hideUnchangedRegions: {
            enabled: !0
          }
        };
      }
      const s = this._instantiationService.createInstance(Lci, r(this.documentDiffItem.options || {}));
      this.documentDiffItem.onOptionsDidChange && this._register(this.documentDiffItem.onOptionsDidChange(() => {
        s.updateOptions(r(this.documentDiffItem.options || {}));
      }));
      const o = new Pt(),
        a = this.documentDiffItem.original ?? o.add(this._modelService.createModel("", null)),
        l = this.documentDiffItem.modified ?? o.add(this._modelService.createModel("", null));
      o.add(this.documentDiffItemRef.createNewRef(this)), this.diffEditorViewModelRef = this._register(b8t.createWithDisposable(this._instantiationService.createInstance(Ici, {
        original: a,
        modified: l
      }, s), o, this));
    }
    get diffEditorViewModel() {
      return this.diffEditorViewModelRef.object;
    }
    get originalUri() {
      return this.documentDiffItem.original?.uri;
    }
    get modifiedUri() {
      return this.documentDiffItem.modified?.uri;
    }
    setIsFocused(t, e) {
      this._isFocusedSource.set(t, e);
    }
    get documentDiffItem() {
      return this.documentDiffItemRef.object;
    }
    getKey() {
      return JSON.stringify([this.originalUri?.toString(), this.modifiedUri?.toString()]);
    }
  };
b7c = Ae([F(2, _n), F(3, ld)], b7c), Pm(), mT(), Lt(), kt(), cd(), BO(), LF(), y_(), Bag(), w3i();