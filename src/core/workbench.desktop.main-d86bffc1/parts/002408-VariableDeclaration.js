var d9b = class BQm {
  constructor(t, n, i, r, s, o, a, c) {
    if (this.baseRange = t, this.baseTextModel = n, this.input1Range = i, this.input1TextModel = r, this.input1Diffs = s, this.input2Range = o, this.input2TextModel = a, this.input2Diffs = c, this.input1CombinedDiff = Lvr.join(this.input1Diffs), this.input2CombinedDiff = Lvr.join(this.input2Diffs), this.isEqualChange = nh(this.input1Diffs, this.input2Diffs, (l, u) => l.getLineEdit().equals(u.getLineEdit())), this.smartInput1LineRangeEdit = null, this.smartInput2LineRangeEdit = null, this.dumbInput1LineRangeEdit = null, this.dumbInput2LineRangeEdit = null, this.input1Diffs.length === 0 && this.input2Diffs.length === 0) throw new ld("must have at least one diff");
  }
  static fromDiffs(t, n, i, r, s) {
    return C3p.compute(t, n).map(a => new BQm(a.inputRange, i, a.output1Range, r, a.output1LineMappings, a.output2Range, s, a.output2LineMappings));
  }
  getInputRange(t) {
    return t === 1 ? this.input1Range : this.input2Range;
  }
  getInputCombinedDiff(t) {
    return t === 1 ? this.input1CombinedDiff : this.input2CombinedDiff;
  }
  getInputDiffs(t) {
    return t === 1 ? this.input1Diffs : this.input2Diffs;
  }
  get isConflicting() {
    return this.input1Diffs.length > 0 && this.input2Diffs.length > 0;
  }
  get canBeCombined() {
    return this.smartCombineInputs(1) !== void 0;
  }
  get isOrderRelevant() {
    const t = this.smartCombineInputs(1),
      n = this.smartCombineInputs(2);
    return !t || !n ? !1 : !t.equals(n);
  }
  getEditForBase(t) {
    const n = [];
    if (t.includesInput1 && this.input1CombinedDiff && n.push({
      diff: this.input1CombinedDiff,
      inputNumber: 1
    }), t.includesInput2 && this.input2CombinedDiff && n.push({
      diff: this.input2CombinedDiff,
      inputNumber: 2
    }), n.length === 0) return {
      edit: void 0,
      effectiveState: O4.base
    };
    if (n.length === 1) return {
      edit: n[0].diff.getLineEdit(),
      effectiveState: O4.base.withInputValue(n[0].inputNumber, !0, !1)
    };
    if (t.kind !== 3) throw new ld();
    const i = t.smartCombination ? this.smartCombineInputs(t.firstInput) : this.dumbCombineInputs(t.firstInput);
    return i ? {
      edit: i,
      effectiveState: t
    } : {
      edit: n[PZo(t.firstInput) - 1].diff.getLineEdit(),
      effectiveState: O4.base.withInputValue(PZo(t.firstInput), !0, !1)
    };
  }
  smartCombineInputs(t) {
    if (t === 1 && this.smartInput1LineRangeEdit !== null) return this.smartInput1LineRangeEdit;
    if (t === 2 && this.smartInput2LineRangeEdit !== null) return this.smartInput2LineRangeEdit;
    const i = S3p(this.input1Diffs.flatMap(s => s.rangeMappings.map(o => ({
        diff: o,
        input: 1
      }))), this.input2Diffs.flatMap(s => s.rangeMappings.map(o => ({
        diff: o,
        input: 2
      })))).sort(o6c(OP(s => s.diff.inputRange, _t.compareRangesUsingStarts), OP(s => s.input === t ? 1 : 2, b5))).map(s => {
        const o = s.input === 1 ? this.input1TextModel : this.input2TextModel;
        return new a9b(s.diff.inputRange, o.getValueInRange(s.diff.outputRange));
      }),
      r = h9b(this.baseRange, i, this.baseTextModel);
    return t === 1 ? this.smartInput1LineRangeEdit = r : this.smartInput2LineRangeEdit = r, r;
  }
  dumbCombineInputs(t) {
    if (t === 1 && this.dumbInput1LineRangeEdit !== null) return this.dumbInput1LineRangeEdit;
    if (t === 2 && this.dumbInput2LineRangeEdit !== null) return this.dumbInput2LineRangeEdit;
    let n = this.input1Range.getLines(this.input1TextModel),
      i = this.input2Range.getLines(this.input2TextModel);
    t === 2 && ([n, i] = [i, n]);
    const r = new vWn(this.baseRange, n.concat(i));
    return t === 1 ? this.dumbInput1LineRangeEdit = r : this.dumbInput2LineRangeEdit = r, r;
  }
};
function h9b(e, t, n) {
  let i = "";
  const r = e.startLineNumber > 1;
  let s = r ? new Yn(e.startLineNumber - 1, n.getLineMaxColumn(e.startLineNumber - 1)) : new Yn(e.startLineNumber, 1);
  for (const u of t) {
    const h = u.range.getStartPosition();
    if (!s.isBeforeOrEqual(h)) return;
    let p = n.getValueInRange(_t.fromPositions(s, h));
    h.lineNumber > n.getLineCount() && (p += `
`), i += p, i += u.newText, s = u.range.getEndPosition();
  }
  const o = e.endLineNumberExclusive <= n.getLineCount(),
    a = o ? new Yn(e.endLineNumberExclusive, 1) : new Yn(e.endLineNumberExclusive - 1, Sy.MAX_SAFE_SMALL_INTEGER),
    c = n.getValueInRange(_t.fromPositions(s, a));
  i += c;
  const l = ry(i);
  if (r) {
    if (l[0] !== "") return;
    l.shift();
  }
  if (o) {
    if (l[l.length - 1] !== "") return;
    l.pop();
  }
  return new vWn(e, l);
}
var ZM = (e => (e[e.base = 0] = "base", e[e.input1 = 1] = "input1", e[e.input2 = 2] = "input2", e[e.both = 3] = "both", e[e.unrecognized = 4] = "unrecognized", e))(ZM || {});
function PZo(e) {
  return e === 1 ? 2 : 1;
}
var _Wn = class {
    constructor() {}
    get includesInput1() {
      return !1;
    }
    get includesInput2() {
      return !1;
    }
    includesInput(e) {
      return e === 1 ? this.includesInput1 : this.includesInput2;
    }
    isInputIncluded(e) {
      return e === 1 ? this.includesInput1 : this.includesInput2;
    }
    toggle(e) {
      return this.withInputValue(e, !this.includesInput(e), !0);
    }
    getInput(e) {
      return this.isInputIncluded(e) ? 1 : 0;
    }
  },
  LZo = class extends _Wn {
    get kind() {
      return 0;
    }
    toString() {
      return "base";
    }
    swap() {
      return this;
    }
    withInputValue(e, t, n = !1) {
      return e === 1 ? t ? new Fvr() : this : t ? new bWn() : this;
    }
    equals(e) {
      return e.kind === 0;
    }
  },
  Fvr = class extends _Wn {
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
      return new bWn();
    }
    withInputValue(e, t, n = !1) {
      return e === 1 ? t ? this : new LZo() : t ? new E3p(1, n) : new bWn();
    }
    equals(e) {
      return e.kind === 1;
    }
  },
  bWn = class UQm extends _Wn {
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
      return new Fvr();
    }
    withInputValue(t, n, i = !1) {
      return t === 2 ? n ? this : new LZo() : n ? new E3p(2, i) : new UQm();
    }
    equals(t) {
      return t.kind === 2;
    }
  },
  E3p = class $Qm extends _Wn {
    constructor(t, n) {
      super(), this.firstInput = t, this.smartCombination = n;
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
      return new $Qm(PZo(this.firstInput), this.smartCombination);
    }
    withInputValue(t, n, i = !1) {
      return n ? this : t === 1 ? new bWn() : new Fvr();
    }
    equals(t) {
      return t.kind === 3 && this.firstInput === t.firstInput && this.smartCombination === t.smartCombination;
    }
    getInput(t) {
      return t === this.firstInput ? 1 : 2;
    }
  },
  p9b = class extends _Wn {
    get kind() {
      return 4;
    }
    toString() {
      return "unrecognized";
    }
    swap() {
      return this;
    }
    withInputValue(e, t, n = !1) {
      return t ? e === 1 ? new Fvr() : new bWn() : this;
    }
    equals(e) {
      return e.kind === 4;
    }
  },
  O4;
(e => {
  e.base = new LZo(), e.unrecognized = new p9b();
})(O4 || (O4 = {}));
var Bvr = class extends xpe {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this.base = e, this.input1 = t, this.input2 = n, this.resultTextModel = i, this.diffComputer = r, this.options = s, this.telemetry = o, this.languageService = a, this.undoRedoService = c, this.input1TextModelDiffs = this._register(new DZo(this.base, this.input1.textModel, this.diffComputer)), this.input2TextModelDiffs = this._register(new DZo(this.base, this.input2.textModel, this.diffComputer)), this.resultTextModelDiffs = this._register(new DZo(this.base, this.resultTextModel, this.diffComputer)), this.modifiedBaseRanges = Os(this, u => {
      const h = this.input1TextModelDiffs.diffs.read(u),
        p = this.input2TextModelDiffs.diffs.read(u);
      return d9b.fromDiffs(h, p, this.base, this.input1.textModel, this.input2.textModel);
    }), this.modifiedBaseRangeResultStates = Os(this, u => new Map(this.modifiedBaseRanges.read(u).map(p => [p, new I3p(p)]))), this.resultSnapshot = this.resultTextModel.createSnapshot(), this.baseInput1Diffs = this.input1TextModelDiffs.diffs, this.baseInput2Diffs = this.input2TextModelDiffs.diffs, this.baseResultDiffs = this.resultTextModelDiffs.diffs, this.input1ResultMapping = Os(this, u => this.getInputResultMapping(this.baseInput1Diffs.read(u), this.baseResultDiffs.read(u), this.input1.textModel.getLineCount())), this.resultInput1Mapping = Os(this, u => this.input1ResultMapping.read(u).reverse()), this.input2ResultMapping = Os(this, u => this.getInputResultMapping(this.baseInput2Diffs.read(u), this.baseResultDiffs.read(u), this.input2.textModel.getLineCount())), this.resultInput2Mapping = Os(this, u => this.input2ResultMapping.read(u).reverse()), this.baseResultMapping = Os(this, u => {
      const h = new got(this.baseResultDiffs.read(u), -1);
      return new got(h.lineRangeMappings.map(p => p.inputRange.isEmpty || p.outputRange.isEmpty ? new oOe(p.inputRange.deltaStart(-1), p.outputRange.deltaStart(-1)) : p), h.inputLineCount);
    }), this.resultBaseMapping = Os(this, u => this.baseResultMapping.read(u).reverse()), this.diffComputingState = Os(this, u => {
      const h = [this.input1TextModelDiffs, this.input2TextModelDiffs, this.resultTextModelDiffs].map(p => p.state.read(u));
      return h.some(p => p === 1) ? 1 : h.some(p => p === 3) ? 3 : 2;
    }), this.inputDiffComputingState = Os(this, u => {
      const h = [this.input1TextModelDiffs, this.input2TextModelDiffs].map(p => p.state.read(u));
      return h.some(p => p === 1) ? 1 : h.some(p => p === 3) ? 3 : 2;
    }), this.isUpToDate = Os(this, u => this.diffComputingState.read(u) === 2), this.firstRun = !0, this.unhandledConflictsCount = Os(this, u => {
      const h = this.modifiedBaseRangeResultStates.read(u);
      let p = 0;
      for (const [g, f] of h) f.handled.read(u) || p++;
      return p;
    }), this.hasUnhandledConflicts = this.unhandledConflictsCount.map(u => u > 0), this._register(g3t(this.modifiedBaseRangeResultStates)), this._register(g3t(this.input1ResultMapping)), this._register(g3t(this.input2ResultMapping));
    const l = this.initialize();
    this.onInitialized = g9e(this.diffComputingState, u => u === 2).then(async () => {
      await l;
    }), l.then(() => {
      let u = !0;
      this._register(h3t({
        handleChange: h => (h.didChange(this.modifiedBaseRangeResultStates) && (u = !0), h.didChange(this.resultTextModelDiffs.diffs) ? h.change === 1 : !0)
      }, h => {
        const p = this.modifiedBaseRangeResultStates.read(h);
        if (!this.isUpToDate.read(h)) return;
        const g = this.resultTextModelDiffs.diffs.read(h);
        Gh(f => {
          if (this.updateBaseRangeAcceptedState(g, p, f), u) {
            u = !1;
            for (const [v, b] of p) {
              const y = b.accepted.read(void 0),
                w = !(y.kind === ZM.base || y.kind === ZM.unrecognized);
              b.handledInput1.set(w, f), b.handledInput2.set(w, f);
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
    await g9e(this.inputDiffComputingState, t => t === 2);
    const e = this.modifiedBaseRangeResultStates.get();
    Gh(t => {
      for (const [n, i] of e) {
        let r,
          s = !1;
        n.input1Diffs.length === 0 ? (r = O4.base.withInputValue(2, !0), s = !0) : n.input2Diffs.length === 0 || n.isEqualChange ? (r = O4.base.withInputValue(1, !0), s = !0) : (r = O4.base, s = !1), i.accepted.set(r, t), i.computedFromDiffing = !1, i.previousNonDiffingState = void 0, i.handledInput1.set(s, t), i.handledInput2.set(s, t);
      }
      this.resultTextModel.pushEditOperations(null, [{
        range: new _t(1, 1, Number.MAX_SAFE_INTEGER, 1),
        text: this.computeAutoMergedResult()
      }], () => null);
    });
  }
  computeAutoMergedResult() {
    const e = this.modifiedBaseRanges.get(),
      t = this.base.getLinesContent(),
      n = this.input1.textModel.getLinesContent(),
      i = this.input2.textModel.getLinesContent(),
      r = [];
    function s(a, c) {
      for (let l = c.startLineNumber; l < c.endLineNumberExclusive; l++) r.push(a[l - 1]);
    }
    let o = 1;
    for (const a of e) s(t, Uz.fromLineNumbers(o, a.baseRange.startLineNumber)), o = a.baseRange.endLineNumberExclusive, a.input1Diffs.length === 0 ? s(i, a.input2Range) : a.input2Diffs.length === 0 || a.isEqualChange ? s(n, a.input1Range) : s(t, a.baseRange);
    return s(t, Uz.fromLineNumbers(o, t.length + 1)), r.join(this.resultTextModel.getEOL());
  }
  hasBaseRange(e) {
    return this.modifiedBaseRangeResultStates.get().has(e);
  }
  get isApplyingEditInResult() {
    return this.resultTextModelDiffs.isApplyingChange;
  }
  getInputResultMapping(e, t, n) {
    const i = got.betweenOutputs(e, t, n);
    return new got(i.lineRangeMappings.map(r => r.inputRange.isEmpty || r.outputRange.isEmpty ? new oOe(r.inputRange.deltaStart(-1), r.outputRange.deltaStart(-1)) : r), i.inputLineCount);
  }
  translateInputRangeToBase(e, t) {
    const n = e === 1 ? this.baseInput1Diffs.get() : this.baseInput2Diffs.get();
    return new Nvr(n.flatMap(r => r.rangeMappings), 0).reverse().projectRange(t).outputRange;
  }
  translateBaseRangeToInput(e, t) {
    const n = e === 1 ? this.baseInput1Diffs.get() : this.baseInput2Diffs.get();
    return new Nvr(n.flatMap(r => r.rangeMappings), 0).projectRange(t).outputRange;
  }
  getLineRangeInResult(e, t) {
    return this.resultTextModelDiffs.getResultLineRange(e, t);
  }
  translateResultRangeToBase(e) {
    return new Nvr(this.baseResultDiffs.get().flatMap(n => n.rangeMappings), 0).reverse().projectRange(e).outputRange;
  }
  translateBaseRangeToResult(e) {
    return new Nvr(this.baseResultDiffs.get().flatMap(n => n.rangeMappings), 0).projectRange(e).outputRange;
  }
  findModifiedBaseRangesInRange(e) {
    return this.modifiedBaseRanges.get().filter(t => t.baseRange.intersects(e));
  }
  updateBaseRangeAcceptedState(e, t, n) {
    const i = o9b(t, e, (r, s) => r[0].baseRange.touches(s.inputRange) ? tee.neitherLessOrGreaterThan : Uz.compareByStart(r[0].baseRange, s.inputRange));
    for (const r of i) {
      const s = this.computeState(r.left[0], r.rights),
        o = r.left[1],
        a = o.accepted.get();
      a.equals(s) || (!this.firstRun && !o.computedFromDiffing && (o.computedFromDiffing = !0, o.previousNonDiffingState = a), o.accepted.set(s, n));
    }
    this.firstRun && (this.firstRun = !1);
  }
  computeState(e, t) {
    if (t.length === 0) return O4.base;
    const n = t.map(s => s.getLineEdit());
    function i(s) {
      return nh(n, s.map(o => o.getLineEdit()), (o, a) => o.equals(a));
    }
    if (i(e.input1Diffs)) return O4.base.withInputValue(1, !0);
    if (i(e.input2Diffs)) return O4.base.withInputValue(2, !0);
    const r = [O4.base.withInputValue(1, !0).withInputValue(2, !0, !0), O4.base.withInputValue(2, !0).withInputValue(1, !0, !0), O4.base.withInputValue(1, !0).withInputValue(2, !0, !1), O4.base.withInputValue(2, !0).withInputValue(1, !0, !1)];
    for (const s of r) {
      const {
        edit: o
      } = e.getEditForBase(s);
      if (o) {
        const c = this.resultTextModelDiffs.getResultLineRange(e.baseRange).getLines(this.resultTextModel);
        if (nh(o.newLines, c, (l, u) => l === u)) return s;
      }
    }
    return O4.unrecognized;
  }
  getState(e) {
    const t = this.modifiedBaseRangeResultStates.get().get(e);
    if (!t) throw new ld("object must be from this instance");
    return t.accepted;
  }
  setState(e, t, n, i, r = !1) {
    if (!this.isUpToDate.get()) throw new ld("Cannot set state while updating");
    const s = this.modifiedBaseRangeResultStates.get().get(e);
    if (!s) throw new ld("object must be from this instance");
    const o = this.resultTextModelDiffs.findTouchingDiffs(e.baseRange),
      a = new Myn();
    o && this.resultTextModelDiffs.removeDiffs(o, i, a);
    const {
      edit: c,
      effectiveState: l
    } = e.getEditForBase(t);
    s.accepted.set(l, i), s.previousNonDiffingState = void 0, s.computedFromDiffing = !1;
    const u = s.handledInput1.get(),
      h = s.handledInput2.get();
    (!u || !h) && this.undoRedoService.pushElement(new m9b(this.resultTextModel.uri, new WeakRef(this), new WeakRef(s), u, h), a), c && (this.resultTextModel.pushStackElement(), this.resultTextModelDiffs.applyEditRelativeToOriginal(c, i, a), this.resultTextModel.pushStackElement()), s.handledInput1.set(!0, i), s.handledInput2.set(!0, i);
  }
  resetDirtyConflictsToBase() {
    Gh(e => {
      this.resultTextModel.pushStackElement();
      for (const t of this.modifiedBaseRanges.get()) this.getState(t).get().kind === ZM.unrecognized && this.setState(t, O4.base, !1, e, !1);
      this.resultTextModel.pushStackElement();
    });
  }
  isHandled(e) {
    return this.modifiedBaseRangeResultStates.get().get(e).handled;
  }
  isInputHandled(e, t) {
    const n = this.modifiedBaseRangeResultStates.get().get(e);
    return t === 1 ? n.handledInput1 : n.handledInput2;
  }
  setInputHandled(e, t, n, i) {
    const r = this.modifiedBaseRangeResultStates.get().get(e);
    if (r.handled.get() === n) return;
    const s = new WeakRef(I3p),
      o = new WeakRef(this);
    this.undoRedoService.pushElement({
      type: 0,
      resource: this.resultTextModel.uri,
      code: "setInputHandled",
      label: k(7785, null),
      redo() {
        const a = o.deref(),
          c = s.deref();
        a && !a.isDisposed() && c && Gh(l => {
          t === 1 ? r.handledInput1.set(n, l) : r.handledInput2.set(n, l);
        });
      },
      undo() {
        const a = o.deref(),
          c = s.deref();
        a && !a.isDisposed() && c && Gh(l => {
          t === 1 ? r.handledInput1.set(!n, l) : r.handledInput2.set(!n, l);
        });
      },
      rebase() {}
    }), t === 1 ? r.handledInput1.set(n, i) : r.handledInput2.set(n, i);
  }
  setHandled(e, t, n) {
    const i = this.modifiedBaseRangeResultStates.get().get(e);
    i.handled.get() !== t && (i.handledInput1.set(t, n), i.handledInput2.set(t, n));
  }
  setLanguageId(e, t) {
    const n = this.languageService.createById(e);
    this.base.setLanguage(n, t), this.input1.textModel.setLanguage(n, t), this.input2.textModel.setLanguage(n, t), this.resultTextModel.setLanguage(n, t);
  }
  getInitialResultValue() {
    const e = [];
    for (;;) {
      const t = this.resultSnapshot.read();
      if (t === null) break;
      e.push(t);
    }
    return e.join();
  }
  async getResultValueWithConflictMarkers() {
    if (await g9e(this.diffComputingState, a => a === 2), this.unhandledConflictsCount.get() === 0) return this.resultTextModel.getValue();
    const e = this.resultTextModel.getLinesContent(),
      t = this.input1.textModel.getLinesContent(),
      n = this.input2.textModel.getLinesContent(),
      i = this.modifiedBaseRangeResultStates.get(),
      r = [];
    function s(a, c) {
      for (let l = c.startLineNumber; l < c.endLineNumberExclusive; l++) r.push(a[l - 1]);
    }
    let o = 1;
    for (const [a, c] of i) {
      if (c.handled.get()) continue;
      const l = this.resultTextModelDiffs.getResultLineRange(a.baseRange);
      s(e, Uz.fromLineNumbers(o, Math.max(o, l.startLineNumber))), o = l.endLineNumberExclusive, r.push("<<<<<<<"), c.accepted.get().kind === ZM.unrecognized ? s(e, l) : s(t, a.input1Range), r.push("======="), s(n, a.input2Range), r.push(">>>>>>>");
    }
    return s(e, Uz.fromLineNumbers(o, e.length + 1)), r.join(`
`);
  }
  get conflictCount() {
    return Ane(this.modifiedBaseRanges.get(), e => e.isConflicting);
  }
  get combinableConflictCount() {
    return Ane(this.modifiedBaseRanges.get(), e => e.isConflicting && e.canBeCombined);
  }
  get conflictsResolvedWithBase() {
    return Ane(this.modifiedBaseRangeResultStates.get().entries(), ([e, t]) => e.isConflicting && t.accepted.get().kind === ZM.base);
  }
  get conflictsResolvedWithInput1() {
    return Ane(this.modifiedBaseRangeResultStates.get().entries(), ([e, t]) => e.isConflicting && t.accepted.get().kind === ZM.input1);
  }
  get conflictsResolvedWithInput2() {
    return Ane(this.modifiedBaseRangeResultStates.get().entries(), ([e, t]) => e.isConflicting && t.accepted.get().kind === ZM.input2);
  }
  get conflictsResolvedWithSmartCombination() {
    return Ane(this.modifiedBaseRangeResultStates.get().entries(), ([e, t]) => {
      const n = t.accepted.get();
      return e.isConflicting && n.kind === ZM.both && n.smartCombination;
    });
  }
  get manuallySolvedConflictCountThatEqualNone() {
    return Ane(this.modifiedBaseRangeResultStates.get().entries(), ([e, t]) => e.isConflicting && t.accepted.get().kind === ZM.unrecognized);
  }
  get manuallySolvedConflictCountThatEqualSmartCombine() {
    return Ane(this.modifiedBaseRangeResultStates.get().entries(), ([e, t]) => {
      const n = t.accepted.get();
      return e.isConflicting && t.computedFromDiffing && n.kind === ZM.both && n.smartCombination;
    });
  }
  get manuallySolvedConflictCountThatEqualInput1() {
    return Ane(this.modifiedBaseRangeResultStates.get().entries(), ([e, t]) => {
      const n = t.accepted.get();
      return e.isConflicting && t.computedFromDiffing && n.kind === ZM.input1;
    });
  }
  get manuallySolvedConflictCountThatEqualInput2() {
    return Ane(this.modifiedBaseRangeResultStates.get().entries(), ([e, t]) => {
      const n = t.accepted.get();
      return e.isConflicting && t.computedFromDiffing && n.kind === ZM.input2;
    });
  }
  get manuallySolvedConflictCountThatEqualNoneAndStartedWithBase() {
    return Ane(this.modifiedBaseRangeResultStates.get().entries(), ([e, t]) => {
      const n = t.accepted.get();
      return e.isConflicting && n.kind === ZM.unrecognized && t.previousNonDiffingState?.kind === ZM.base;
    });
  }
  get manuallySolvedConflictCountThatEqualNoneAndStartedWithInput1() {
    return Ane(this.modifiedBaseRangeResultStates.get().entries(), ([e, t]) => {
      const n = t.accepted.get();
      return e.isConflicting && n.kind === ZM.unrecognized && t.previousNonDiffingState?.kind === ZM.input1;
    });
  }
  get manuallySolvedConflictCountThatEqualNoneAndStartedWithInput2() {
    return Ane(this.modifiedBaseRangeResultStates.get().entries(), ([e, t]) => {
      const n = t.accepted.get();
      return e.isConflicting && n.kind === ZM.unrecognized && t.previousNonDiffingState?.kind === ZM.input2;
    });
  }
  get manuallySolvedConflictCountThatEqualNoneAndStartedWithBothNonSmart() {
    return Ane(this.modifiedBaseRangeResultStates.get().entries(), ([e, t]) => {
      const n = t.accepted.get();
      return e.isConflicting && n.kind === ZM.unrecognized && t.previousNonDiffingState?.kind === ZM.both && !t.previousNonDiffingState?.smartCombination;
    });
  }
  get manuallySolvedConflictCountThatEqualNoneAndStartedWithBothSmart() {
    return Ane(this.modifiedBaseRangeResultStates.get().entries(), ([e, t]) => {
      const n = t.accepted.get();
      return e.isConflicting && n.kind === ZM.unrecognized && t.previousNonDiffingState?.kind === ZM.both && t.previousNonDiffingState?.smartCombination;
    });
  }
};
Bvr = re([C(7, gc), C(8, qP)], Bvr);
function Ane(e, t) {
  let n = 0;
  for (const i of e) t(i) && n++;
  return n;
}
var I3p = class {
    constructor(e) {
      this.baseRange = e, this.accepted = Qo(`BaseRangeState${this.baseRange.baseRange}`, O4.base), this.handledInput1 = Qo(`BaseRangeHandledState${this.baseRange.baseRange}.Input1`, !1), this.handledInput2 = Qo(`BaseRangeHandledState${this.baseRange.baseRange}.Input2`, !1), this.computedFromDiffing = !1, this.previousNonDiffingState = void 0, this.handled = Os(this, t => this.handledInput1.read(t) && this.handledInput2.read(t));
    }
  },
  m9b = class {
    constructor(e, t, n, i, r) {
      this.resource = e, this.mergeEditorModelRef = t, this.stateRef = n, this.input1Handled = i, this.input2Handled = r, this.code = "undoMarkAsHandled", this.label = k(7786, null), this.type = 0;
    }
    redo() {
      const e = this.mergeEditorModelRef.deref();
      if (!e || e.isDisposed()) return;
      const t = this.stateRef.deref();
      t && Gh(n => {
        t.handledInput1.set(!0, n), t.handledInput2.set(!0, n);
      });
    }
    undo() {
      const e = this.mergeEditorModelRef.deref();
      if (!e || e.isDisposed()) return;
      const t = this.stateRef.deref();
      t && Gh(n => {
        t.handledInput1.set(this.input1Handled, n), t.handledInput2.set(this.input2Handled, n);
      });
    }
    rebase() {}
  };
I(), ut(), dn();
var EL = new Mt("isMergeEditor", !1, {
    type: "boolean",
    description: k(7842, null)
  }),
  g9b = new Mt("isMergeResultEditor", !1, {
    type: "boolean",
    description: k(7843, null)
  }),
  iJt = new Mt("mergeEditorLayout", "mixed", {
    type: "string",
    description: k(7844, null)
  }),
  Uvr = new Mt("mergeEditorShowBase", !1, {
    type: "boolean",
    description: k(7845, null)
  }),
  NZo = new Mt("mergeEditorShowBaseAtTop", !1, {
    type: "boolean",
    description: k(7846, null)
  }),
  x3p = new Mt("mergeEditorShowNonConflictingChanges", !1, {
    type: "boolean",
    description: k(7847, null)
  }),
  f9b = new Mt("mergeEditorBaseUri", "", {
    type: "string",
    description: k(7848, null)
  }),
  v9b = new Mt("mergeEditorResultUri", "", {
    type: "string",
    description: k(7849, null)
  }),
  OZo = "mergeEditorCloseWithConflicts";
$i(), Dg(), El();
var FZo = class {
  constructor(e, t, n, i) {
    this._mergeEditorTelemetry = e, this._instantiationService = t, this._textModelService = n, this._modelService = i;
  }
  async createInputModel(e) {
    const t = new We(),
      [n, i, r, s] = await Promise.all([this._textModelService.createModelReference(e.base), this._textModelService.createModelReference(e.result), $vr(e.input1, this._textModelService, t), $vr(e.input2, this._textModelService, t)]);
    t.add(n), t.add(i);
    const o = i.object.textEditorModel.uri.with({
        scheme: "merge-result"
      }),
      a = this._modelService.createModel("", {
        languageId: i.object.textEditorModel.getLanguageId(),
        onDidChange: It.None
      }, o);
    t.add(a);
    const c = this._instantiationService.createInstance(Ovr),
      l = this._instantiationService.createInstance(Bvr, n.object.textEditorModel, r, s, a, c, {
        resetResult: !0
      }, this._mergeEditorTelemetry);
    return t.add(l), await l.onInitialized, this._instantiationService.createInstance(BZo, l, t, i.object, e.result);
  }
};
FZo = re([C(1, wt), C(2, wc), C(3, yc)], FZo);
var BZo = class extends xpe {
  constructor(e, t, n, i, r, s, o) {
    super(), this.model = e, this.disposable = t, this.result = n, this.resultUri = i, this.textFileService = r, this.dialogService = s, this.editorService = o, this.savedAltVersionId = Qo(this, this.model.resultTextModel.getAlternativeVersionId()), this.altVersionId = Yp(this, a => this.model.resultTextModel.onDidChangeContent(a), () => this.model.resultTextModel.getAlternativeVersionId()), this.isDirty = Os(this, a => this.altVersionId.read(a) !== this.savedAltVersionId.read(a)), this.finished = !1;
  }
  dispose() {
    this.disposable.dispose(), super.dispose();
  }
  async accept() {
    const e = await this.model.resultTextModel.getValue();
    this.result.textEditorModel.setValue(e), this.savedAltVersionId.set(this.model.resultTextModel.getAlternativeVersionId(), void 0), await this.textFileService.save(this.result.textEditorModel.uri), this.finished = !0;
  }
  async _discard() {
    await this.textFileService.revert(this.model.resultTextModel.uri), this.savedAltVersionId.set(this.model.resultTextModel.getAlternativeVersionId(), void 0), this.finished = !0;
  }
  shouldConfirmClose() {
    return !0;
  }
  async confirmClose(e) {
    nee(() => e.some(i => i === this));
    const t = e.some(i => i.isDirty.get());
    let n;
    if (t) {
      const i = e.length > 1,
        r = i ? k(7756, null, e.length) : k(7757, null, _o(e[0].model.resultTextModel.uri)),
        s = e.some(a => a.model.hasUnhandledConflicts.get()),
        o = [{
          label: k(s ? 7758 : 7759, null),
          run: () => 0
        }, {
          label: k(7760, null),
          run: () => 1
        }];
      n = (await this.dialogService.prompt({
        type: Ws.Info,
        message: r,
        detail: k(s ? i ? 7761 : 7762 : i ? 7763 : 7764, null),
        buttons: o,
        cancelButton: {
          run: () => 2
        }
      })).result;
    } else n = 1;
    return n === 0 ? await Promise.all(e.map(i => i.accept())) : n === 1 && (await Promise.all(e.map(i => i._discard()))), n;
  }
  async save(e) {
    this.finished || (async () => {
      const {
        confirmed: t
      } = await this.dialogService.confirm({
        message: k(7765, null),
        detail: k(7766, null),
        primaryButton: k(7767, null)
      });
      if (t) {
        await this.accept();
        const n = this.editorService.findEditors(this.resultUri).filter(i => i.editor.typeId === "mergeEditor.Input");
        await this.editorService.closeEditors(n);
      }
    })();
  }
  async revert(e) {}
};
BZo = re([C(4, tm), C(5, Mc), C(6, hn)], BZo);
var yWn = class {
  constructor(e, t, n, i, r, s) {
    this._mergeEditorTelemetry = e, this._instantiationService = t, this._textModelService = n, this.textFileService = i, this._modelService = r, this._languageService = s;
  }
  async createInputModel(e) {
    const t = new We();
    let n;
    const i = t.add(new We()),
      r = f => {
        xc(e.result, f.resource) && (i.clear(), n = f);
      };
    i.add(this.textFileService.files.onDidCreate(r)), this.textFileService.files.models.forEach(r);
    let [s, o, a, c] = await Promise.all([this._textModelService.createModelReference(e.base).then(f => {
      const v = () => f.dispose();
      return {
        object: f.object.textEditorModel,
        dispose: v,
        [Symbol.dispose]: v
      };
    }).catch(f => {
      Vr(f), console.error(f);
    }), this._textModelService.createModelReference(e.result), $vr(e.input1, this._textModelService, t), $vr(e.input2, this._textModelService, t)]);
    if (s === void 0) {
      const f = this._modelService.createModel("", this._languageService.createById(o.object.getLanguageId())),
        v = () => {
          f.dispose();
        };
      s = {
        dispose: v,
        [Symbol.dispose]: v,
        object: f
      };
    }
    if (t.add(s), t.add(o), !n) throw new ld();
    await n.save({
      source: yWn.FILE_SAVED_SOURCE
    });
    const h = n.textEditorModel.getLinesContent().some(f => f.startsWith(i9b.start)),
      p = this._instantiationService.createInstance(Ovr),
      g = this._instantiationService.createInstance(Bvr, s.object, a, c, o.object.textEditorModel, p, {
        resetResult: h
      }, this._mergeEditorTelemetry);
    return t.add(g), await g.onInitialized, this._instantiationService.createInstance(UZo, g, t, n, this._mergeEditorTelemetry);
  }
};
yWn.FILE_SAVED_SOURCE = U5.registerSource("merge-editor.source", k(7768, null)), yWn = re([C(1, wt), C(2, wc), C(3, tm), C(4, yc), C(5, gc)], yWn);
var UZo = class extends xpe {
  constructor(e, t, n, i, r, s) {
    super(), this.model = e, this.disposableStore = t, this.resultTextFileModel = n, this.telemetry = i, this._dialogService = r, this._storageService = s, this.isDirty = Yp(this, It.any(this.resultTextFileModel.onDidChangeDirty, this.resultTextFileModel.onDidSaveError), () => this.resultTextFileModel.isDirty()), this.reported = !1, this.dateTimeOpened = new Date();
  }
  dispose() {
    this.disposableStore.dispose(), super.dispose(), this.reportClose(!1);
  }
  reportClose(e) {
    if (!this.reported) {
      const t = this.model.unhandledConflictsCount.get(),
        n = new Date().getTime() - this.dateTimeOpened.getTime();
      this.telemetry.reportMergeEditorClosed({
        durationOpenedSecs: n / 1e3,
        remainingConflictCount: t,
        accepted: e,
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
  async save(e) {
    await this.resultTextFileModel.save(e);
  }
  async revert(e) {
    await this.resultTextFileModel.revert(e);
  }
  shouldConfirmClose() {
    return !0;
  }
  async confirmClose(e) {
    const t = e.length > 1,
      n = e.some(r => r.isDirty.get()),
      i = e.some(r => r.model.hasUnhandledConflicts.get());
    if (n) {
      const r = t ? k(7769, null, e.length) : k(7770, null, _o(e[0].resultUri)),
        {
          result: s
        } = await this._dialogService.prompt({
          type: Ws.Info,
          message: r,
          detail: k(i ? t ? 7771 : 7772 : t ? 7773 : 7774, null),
          buttons: [{
            label: k(i ? 7775 : 7776, null),
            run: () => 0
          }, {
            label: k(7777, null),
            run: () => 1
          }],
          cancelButton: {
            run: () => 2
          }
        });
      return s;
    } else if (i && !this._storageService.getBoolean(OZo, 0, !1)) {
      const {
        confirmed: r,
        checkboxChecked: s
      } = await this._dialogService.confirm({
        message: t ? k(7778, null, e.length) : k(7779, null, _o(e[0].resultUri)),
        detail: i ? k(t ? 7780 : 7781, null) : void 0,
        primaryButton: k(i ? 7782 : 7783, null),
        checkbox: {
          label: k(7784, null)
        }
      });
      return s && this._storageService.store(OZo, !0, 0, 0), r ? 0 : 2;
    } else return 0;
  }
};
UZo = re([C(4, Mc), C(5, _n)], UZo);
async function $vr(e, t, n) {
  return {
    textModel: (await vV(t.createModelReference(e.uri), n)).object.textEditorModel,
    title: e.title,
    description: e.description,
    detail: e.detail
  };
}
I();
var _9b = class {
  constructor(e) {}
  reportMergeEditorOpened(e) {}
  reportLayoutChange(e) {}
  reportMergeEditorClosed(e) {}
  reportAcceptInvoked(e, t) {}
  reportSmartCombinationInvoked(e) {}
  reportRemoveInvoked(e, t) {}
  reportResetToBaseInvoked() {}
  reportNavigationToNextConflict() {}
  reportNavigationToPreviousConflict() {}
  reportConflictCounterClicked() {}
};
$i(), aE(), Dg();