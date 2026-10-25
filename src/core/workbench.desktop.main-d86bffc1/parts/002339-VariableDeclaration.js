var Wgr = {
    overwriteBefore: 0,
    overwriteAfter: 0,
    undoStopBefore: !0,
    undoStopAfter: !0,
    adjustWhitespace: !0,
    clipboardText: void 0,
    overtypingCapturer: void 0
  },
  Ew = class {
    constructor(e, t, n, i, r) {
      this._editor = e, this._logService = t, this._languageFeaturesService = n, this._languageConfigurationService = r, this._snippetListener = new We(), this._modelVersionId = -1, this._inSnippet = Ew.InSnippetMode.bindTo(i), this._hasNextTabstop = Ew.HasNextTabstop.bindTo(i), this._hasPrevTabstop = Ew.HasPrevTabstop.bindTo(i);
    }
    static get(e) {
      return e.getContribution(Ew.ID);
    }
    dispose() {
      this._inSnippet.reset(), this._hasPrevTabstop.reset(), this._hasNextTabstop.reset(), this._session?.dispose(), this._snippetListener.dispose();
    }
    apply(e, t) {
      try {
        this._doInsert(e, typeof t > "u" ? Wgr : {
          ...Wgr,
          ...t
        });
      } catch (n) {
        this.cancel(), this._logService.error(n), this._logService.error("snippet_error"), this._logService.error("insert_edits=", e), this._logService.error("existing_template=", this._session ? this._session._logInfo() : "<no_session>");
      }
    }
    insert(e, t) {
      try {
        this._doInsert(e, typeof t > "u" ? Wgr : {
          ...Wgr,
          ...t
        });
      } catch (n) {
        this.cancel(), this._logService.error(n), this._logService.error("snippet_error"), this._logService.error("insert_template=", e), this._logService.error("existing_template=", this._session ? this._session._logInfo() : "<no_session>");
      }
    }
    _doInsert(e, t) {
      if (this._editor.hasModel()) {
        if (this._snippetListener.clear(), t.undoStopBefore && this._editor.getModel().pushStackElement(), this._session && typeof e != "string" && this.cancel(), this._session ? (Pm(typeof e == "string"), this._session.merge(e, t)) : (this._modelVersionId = this._editor.getModel().getAlternativeVersionId(), this._session = new Vpe(this._editor, e, t, this._languageConfigurationService), this._session.insert()), t.undoStopAfter && this._editor.getModel().pushStackElement(), this._session?.hasChoice) {
          const n = {
              _debugDisplayName: "snippetChoiceCompletions",
              provideCompletionItems: (c, l) => {
                if (!this._session || c !== this._editor.getModel() || !Yn.equals(this._editor.getPosition(), l)) return;
                const {
                  activeChoice: u
                } = this._session;
                if (!u || u.choice.options.length === 0) return;
                const h = c.getValueInRange(u.range),
                  p = !!u.choice.options.find(f => f.value === h),
                  g = [];
                for (let f = 0; f < u.choice.options.length; f++) {
                  const v = u.choice.options[f];
                  g.push({
                    kind: 13,
                    label: v.value,
                    insertText: v.value,
                    sortText: "a".repeat(f + 1),
                    range: u.range,
                    filterText: p ? `${h}_${v.value}` : void 0,
                    command: {
                      id: "jumpToNextSnippetPlaceholder",
                      title: k(1539, null)
                    }
                  });
                }
                return {
                  suggestions: g
                };
              }
            },
            i = this._editor.getModel();
          let r,
            s = !1;
          const o = () => {
              r?.dispose(), s = !1;
            },
            a = () => {
              s || (r = this._languageFeaturesService.completionProvider.register({
                language: i.getLanguageId(),
                pattern: i.uri.fsPath,
                scheme: i.uri.scheme,
                exclusive: !0
              }, n), this._snippetListener.add(r), s = !0);
            };
          this._choiceCompletions = {
            provider: n,
            enable: a,
            disable: o
          };
        }
        this._updateState(), this._snippetListener.add(this._editor.onDidChangeModelContent(n => n.isFlush && this.cancel())), this._snippetListener.add(this._editor.onDidChangeModel(() => this.cancel())), this._snippetListener.add(this._editor.onDidChangeCursorSelection(() => this._updateState()));
      }
    }
    _updateState() {
      if (!(!this._session || !this._editor.hasModel())) {
        if (this._modelVersionId === this._editor.getModel().getAlternativeVersionId()) return this.cancel();
        if (!this._session.hasPlaceholder) return this.cancel();
        if (this._session.isAtLastPlaceholder || !this._session.isSelectionWithinPlaceholders()) return this._editor.getModel().pushStackElement(), this.cancel();
        this._inSnippet.set(!0), this._hasPrevTabstop.set(!this._session.isAtFirstPlaceholder), this._hasNextTabstop.set(!this._session.isAtLastPlaceholder), this._handleChoice();
      }
    }
    _handleChoice() {
      if (!this._session || !this._editor.hasModel()) {
        this._currentChoice = void 0;
        return;
      }
      const {
        activeChoice: e
      } = this._session;
      if (!e || !this._choiceCompletions) {
        this._choiceCompletions?.disable(), this._currentChoice = void 0;
        return;
      }
      this._currentChoice !== e.choice && (this._currentChoice = e.choice, this._choiceCompletions.enable(), queueMicrotask(() => {
        mDp(this._editor, this._choiceCompletions.provider);
      }));
    }
    finish() {
      for (; this._inSnippet.get();) this.next();
    }
    cancel(e = !1) {
      this._inSnippet.reset(), this._hasPrevTabstop.reset(), this._hasNextTabstop.reset(), this._snippetListener.clear(), this._currentChoice = void 0, this._session?.dispose(), this._session = void 0, this._modelVersionId = -1, e && this._editor.setSelections([this._editor.getSelection()]);
    }
    prev() {
      this._session?.prev(), this._updateState();
    }
    next() {
      this._session?.next(), this._updateState();
    }
    isInSnippet() {
      return !!this._inSnippet.get();
    }
    getSessionEnclosingRange() {
      if (this._session) return this._session.getEnclosingRange();
    }
  };
Ew.ID = "snippetController2", Ew.InSnippetMode = new Mt("inSnippetMode", !1, k(1536, null)), Ew.HasNextTabstop = new Mt("hasNextTabstop", !1, k(1537, null)), Ew.HasPrevTabstop = new Mt("hasPrevTabstop", !1, k(1538, null)), Ew = re([C(1, Gn), C(2, sl), C(3, Tn), C(4, bC)], Ew), vp(Ew.ID, Ew, 4);
var Ggr = h2.bindToContribution(Ew.get);
Hc(new Ggr({
  id: "jumpToNextSnippetPlaceholder",
  precondition: he.and(Ew.InSnippetMode, Ew.HasNextTabstop),
  handler: e => e.next(),
  kbOpts: {
    weight: 130,
    kbExpr: mn.textInputFocus,
    primary: ve.Tab
  }
})), Hc(new Ggr({
  id: "jumpToPrevSnippetPlaceholder",
  precondition: he.and(Ew.InSnippetMode, Ew.HasPrevTabstop),
  handler: e => e.prev(),
  kbOpts: {
    weight: 130,
    kbExpr: mn.textInputFocus,
    primary: Me.Shift | ve.Tab
  }
})), Hc(new Ggr({
  id: "leaveSnippet",
  precondition: Ew.InSnippetMode,
  handler: e => e.cancel(!0),
  kbOpts: {
    weight: 130,
    kbExpr: mn.textInputFocus,
    primary: ve.Escape,
    secondary: [Me.Shift | ve.Escape]
  }
})), Hc(new Ggr({
  id: "acceptSnippet",
  precondition: Ew.InSnippetMode,
  handler: e => e.finish()
})), RLn(), I(), Jt(), Ya();
var TDp = class zZm {
  constructor(t, n, i, r = OEb) {
    this.startValue = t, this.endValue = n, this.durationMs = i, this._interpolationFunction = r, this.startTimeMs = Date.now(), t === n && (this.durationMs = 0);
  }
  static const(t) {
    return new zZm(t, t, 0);
  }
  isFinished() {
    return Date.now() >= this.startTimeMs + this.durationMs;
  }
  getValue() {
    const t = Date.now() - this.startTimeMs;
    return t >= this.durationMs ? this.endValue : this._interpolationFunction(t, this.startValue, this.endValue - this.startValue, this.durationMs);
  }
};
function OEb(e, t, n, i) {
  return e === i ? t + n : n * (-Math.pow(2, -10 * e / i) + 1) + t;
}
function FEb(e, t, n, i) {
  return n * ((e = e / i - 1) * e * e + 1) + t;
}
var BEb = class KZm {
    static const(t) {
      return new KZm(TDp.const(t));
    }
    constructor(t) {
      this._value = Qo(this, t);
    }
    setAnimation(t, n) {
      this._value.set(t, n);
    }
    changeAnimation(t, n) {
      const i = t(this._value.get());
      this._value.set(i, n);
    }
    getValue(t) {
      const n = this._value.read(t);
      return n.isFinished() || UEb.instance.invalidateOnNextAnimationFrame(t), n.getValue();
    }
  },
  qqo = class {
    constructor() {
      this._counter = bY(this), this._isScheduled = !1;
    }
    invalidateOnNextAnimationFrame(t) {
      this._counter.read(t), this._isScheduled || (this._isScheduled = !0, ua().requestAnimationFrame(() => {
        this._isScheduled = !1, this._update();
      }));
    }
    _update() {
      this._counter.trigger(void 0);
    }
  };
qqo.instance = new qqo();
var UEb = qqo;
I(), vkn(), Ls(), rr(), tG(), HHi(), I(), Ls(), rr(), lve(), tG();
function VHe(e, t, n) {
  const i = n ? e.range.intersectRanges(n) : e.range;
  if (!i) return e;
  const r = e.text.replaceAll(`\r
`, `
`),
    s = t.getValueInRange(i, 1),
    o = Vre(s, r),
    a = jP.ofText(s.substring(0, o)).addToPosition(e.range.getStartPosition()),
    c = r.substring(o),
    l = _t.fromPositions(a, e.range.getEndPosition());
  return new FE(l, c);
}
function EDp(e, t) {
  return e.text.startsWith(t.text) && $Eb(e.range, t.range);
}
function $Eb(e, t) {
  return t.getStartPosition().equals(e.getStartPosition()) && t.getEndPosition().isBeforeOrEqual(e.getEndPosition());
}
function IDp(e, t, n, i, r = 0) {
  let s = VHe(e, t);
  if (s.range.endLineNumber !== s.range.startLineNumber) return;
  const o = t.getLineContent(s.range.startLineNumber),
    a = M0(o).length;
  if (s.range.startColumn - 1 <= a) {
    const f = M0(s.text).length,
      v = o.substring(s.range.startColumn - 1, a),
      [b, y] = [s.range.getStartPosition(), s.range.getEndPosition()],
      w = b.column + v.length <= y.column ? b.delta(0, v.length) : y,
      E = _t.fromPositions(w, y),
      x = s.text.startsWith(v) ? s.text.substring(v.length) : s.text.substring(f);
    s = new FE(E, x);
  }
  const l = t.getValueInRange(s.range),
    u = HEb(l, s.text);
  if (!u) return;
  const h = s.range.startLineNumber,
    p = new Array();
  if (n === "prefix") {
    const f = u.filter(v => v.originalLength === 0);
    if (f.length > 1 || f.length === 1 && f[0].originalStart !== l.length) return;
  }
  const g = s.text.length - r;
  for (const f of u) {
    const v = s.range.startColumn + f.originalStart + f.originalLength;
    if (n === "subwordSmart" && i && i.lineNumber === s.range.startLineNumber && v < i.column || f.originalLength > 0) return;
    if (f.modifiedLength === 0) continue;
    const b = f.modifiedStart + f.modifiedLength,
      y = Math.max(f.modifiedStart, Math.min(b, g)),
      w = s.text.substring(f.modifiedStart, y),
      E = s.text.substring(y, Math.max(f.modifiedStart, b));
    w.length > 0 && p.push(new MLn(v, w, !1)), E.length > 0 && p.push(new MLn(v, E, !0));
  }
  return new VWt(h, p);
}
var jgr = void 0;
function HEb(e, t) {
  if (jgr?.originalValue === e && jgr?.newValue === t) return jgr?.changes;
  {
    const n = performance.now();
    let i = ADp(e, t, !0);
    if (i) {
      const r = xDp(i);
      if (r > 0) {
        const s = ADp(e, t, !1);
        s && xDp(s) < r && (i = s);
      }
    }
    return jgr = {
      originalValue: e,
      newValue: t,
      changes: i
    }, i;
  }
}
function xDp(e) {
  let t = 0;
  for (const n of e) t += n.originalLength;
  return t;
}
function ADp(e, t, n) {
  if (e.length > 5e3 || t.length > 5e3) return;
  function i(l) {
    let u = 0;
    for (let h = 0, p = l.length; h < p; h++) {
      const g = l.charCodeAt(h);
      g > u && (u = g);
    }
    return u;
  }
  const r = Math.max(i(e), i(t));
  function s(l) {
    if (l < 0) throw new Error("unexpected");
    return r + l + 1;
  }
  function o(l) {
    let u = 0,
      h = 0;
    const p = new Int32Array(l.length);
    for (let g = 0, f = l.length; g < f; g++) if (n && l[g] === "(") {
      const v = h * 100 + u;
      p[g] = s(2 * v), u++;
    } else if (n && l[g] === ")") {
      u = Math.max(u - 1, 0);
      const v = h * 100 + u;
      p[g] = s(2 * v + 1), u === 0 && h++;
    } else p[g] = l.charCodeAt(g);
    return p;
  }
  const a = o(e),
    c = o(t);
  return new f9t({
    getElements: () => a
  }, {
    getElements: () => c
  }).ComputeDiff(!1).changes;
}
HHi(), I(), br(), HT(), Lr(), Jre(), ii(), Ky(), we(), Ya(), Ls(), Sn(), nt(), Xn(), b$(), iwt(), uR(), rr(), tG(), lve(), rwt(), Vp(), VT(), I(), hR(), rr(), iwt(), uR();
var WEb = class {
  constructor() {}
  static asEditOperations(e, t) {
    const n = [];
    for (const i of e.edits) {
      const r = _t.fromPositions(t.getPositionAt(i.replaceRange.start), t.getPositionAt(i.replaceRange.start + i.replaceRange.length));
      n.push(Iv.replace(r, i.newText));
    }
    return n;
  }
  static fromContentChanges(e) {
    const t = e.map(i => new TN(Oh.ofStartAndLength(i.rangeOffset, i.rangeLength), i.text));
    return t.reverse(), new c8e(t);
  }
  static fromLineRangeMapping(e, t, n) {
    const i = [];
    for (const r of n) for (const s of r.innerChanges ?? []) {
      const o = t.getValueInRange(s.modifiedRange),
        a = e.getOffsetAt(s.originalRange.getStartPosition()),
        c = e.getOffsetAt(s.originalRange.getEndPosition()),
        l = new Oh(a, c);
      i.push(new TN(l, o));
    }
    return new c8e(i);
  }
};
Ih(), I(), qC(), gn(), Lr(), ii(), we(), lc(), eo(), iwt(), uR(), ya(), rr(), tG(), Vp(), I(), Hqc(), j9e(), qqc(), EBt(), mas();
function GEb(e, t) {
  const n = new las(),
    i = new gas(n, l => t.getLanguageConfiguration(l)),
    r = new pas(new jEb([e]), i),
    s = _as(r, [], void 0, !0);
  let o = "";
  const a = e.getLineContent();
  function c(l, u) {
    if (l.kind === 2) {
      if (c(l.openingBracket, u), u = yA(u, l.openingBracket.length), l.child && (c(l.child, u), u = yA(u, l.child.length)), l.closingBracket) c(l.closingBracket, u), u = yA(u, l.closingBracket.length);else {
        const p = i.getSingleLanguageBracketTokens(l.openingBracket.languageId).findClosingTokenText(l.openingBracket.bracketIds);
        o += p;
      }
    } else if (l.kind !== 3) {
      if (l.kind === 0 || l.kind === 1) o += a.substring(u, yA(u, l.length));else if (l.kind === 4) for (const h of l.children) c(h, u), u = yA(u, h.length);
    }
  }
  return c(s, VW), o;
}
var jEb = class {
  constructor(e) {
    this.lines = e, this.tokenization = {
      getLineTokens: t => this.lines[t - 1]
    };
  }
  getValue() {
    return this.lines.map(e => e.getLineContent()).join(`
`);
  }
  getLineCount() {
    return this.lines.length;
  }
  getLineLength(e) {
    return this.lines[e - 1].getLineContent().length;
  }
};
tkn(), RLn();
async function VEb(e, t, n, i, r = ur.None, s) {
  const o = zn(),
    a = new So(r),
    c = a.token,
    l = {
      ...i,
      requestUuid: o
    },
    u = t instanceof Yn ? XEb(t, n) : t,
    h = e.all(n),
    p = new _Ft();
  for (const A of h) A.groupId && p.add(A.groupId, A);
  function g(A) {
    if (!A.yieldsToGroupIds) return [];
    const M = [];
    for (const D of A.yieldsToGroupIds || []) {
      const L = p.get(D);
      for (const O of L) M.push(O);
    }
    return M;
  }
  const f = new Map(),
    v = new Set();
  function b(A, M) {
    if (M = [...M, A], v.has(A)) return M;
    v.add(A);
    try {
      const D = g(A);
      for (const L of D) {
        const O = b(L, M);
        if (O) return O;
      }
    } finally {
      v.delete(A);
    }
  }
  function y(A) {
    const M = f.get(A);
    if (M) return M;
    const D = b(A, []);
    D && s1(new Error(`Inline completions: cyclic yield-to dependency detected. Path: ${D.map(O => O.toString ? O.toString() : "" + O).join(" -> ")}`));
    const L = new $p();
    return f.set(A, L.p), (async () => {
      if (!D) {
        const O = g(A);
        for (const F of O) {
          const H = await y(F);
          if (H && H.inlineCompletions.items.length > 0) return;
        }
      }
      return w(A);
    })().then(O => L.complete(O), O => L.error(O)), L.p;
  }
  async function w(A) {
    let M;
    try {
      t instanceof Yn ? M = await A.provideInlineCompletions(n, t, l, c) : M = await A.provideInlineEditsForRange?.(n, t, l, c);
    } catch (L) {
      s1(L);
      return;
    }
    if (!M) return;
    const D = new KEb(M, A);
    return qEb(c, () => D.removeRef()), D;
  }
  const E = NW.fromPromisesResolveOrder(h.map(y));
  if (c.isCancellationRequested) return a.dispose(!0), new RDp([], new Set(), []);
  const x = await zEb(l, E, u, n, s);
  return a.dispose(!0), x;
}
function qEb(e, t) {
  if (e.isCancellationRequested) return t(), Ee.None;
  {
    const n = e.onCancellationRequested(() => {
      n.dispose(), t();
    });
    return {
      dispose: () => n.dispose()
    };
  }
}
async function zEb(e, t, n, i, r) {
  const s = new Map();
  let o = !1;
  const a = [];
  for await (const c of t) if (c) {
    c.addRef(), a.push(c);
    for (const l of c.inlineCompletions.items) {
      if (!e.includeInlineEdits && (l.isInlineEdit || l.showInlineEditMenu) || !e.includeInlineCompletions && !(l.isInlineEdit || l.showInlineEditMenu)) continue;
      const u = YEb.from(l, c, n, i, r);
      s.set(u.hash(), u), !(l.isInlineEdit || l.showInlineEditMenu) && e.triggerKind === uve.Automatic && (u.toSingleTextEdit().removeCommonPrefix(new svt(i)).isEmpty || (o = !0));
    }
    if (o) break;
  }
  return new RDp(Array.from(s.values()), new Set(s.keys()), a);
}
var RDp = class {
    constructor(e, t, n) {
      this.completions = e, this.hashs = t, this.providerResults = n;
    }
    has(e) {
      return this.hashs.has(e.hash());
    }
    isEmpty() {
      return this.completions.length === 0 || this.completions.every(e => e.range.isEmpty() && e.insertText.length === 0);
    }
    dispose() {
      for (const e of this.providerResults) e.removeRef();
    }
  },
  KEb = class {
    constructor(e, t) {
      this.inlineCompletions = e, this.provider = t, this.refCount = 1;
    }
    addRef() {
      this.refCount++;
    }
    removeRef() {
      this.refCount--, this.refCount === 0 && this.provider.freeInlineCompletions(this.inlineCompletions);
    }
  },
  MDp = class BPr {
    constructor(t, n, i, r, s, o, a, c, l, u, h, p = `InlineCompletion:${BPr.ID++}`) {
      this.filterText = t, this.command = n, this.shownCommand = i, this.action = r, this.range = s, this.insertText = o, this.snippetInfo = a, this.cursorShowRange = c, this.additionalTextEdits = l, this.sourceInlineCompletion = u, this.source = h, this.id = p, this._didCallShow = !1;
    }
    static from(t, n, i, r, s) {
      let o,
        a,
        c = t.range ? _t.lift(t.range) : i;
      if (typeof t.insertText == "string") {
        if (o = t.insertText, s && t.completeBracketPairs) {
          o = DDp(o, c.getStartPosition(), r, s);
          const l = o.length - t.insertText.length;
          l !== 0 && (c = new _t(c.startLineNumber, c.startColumn, c.endLineNumber, c.endColumn + l));
        }
        a = void 0;
      } else if ("snippet" in t.insertText) {
        const l = t.insertText.snippet.length;
        if (s && t.completeBracketPairs) {
          t.insertText.snippet = DDp(t.insertText.snippet, c.getStartPosition(), r, s);
          const h = t.insertText.snippet.length - l;
          h !== 0 && (c = new _t(c.startLineNumber, c.startColumn, c.endLineNumber, c.endColumn + h));
        }
        const u = new Lae().parse(t.insertText.snippet);
        u.children.length === 1 && u.children[0] instanceof hQ ? (o = u.children[0].value, a = void 0) : (o = u.toString(), a = {
          snippet: t.insertText.snippet,
          range: c
        });
      } else eN(t.insertText);
      return new BPr(o, t.command, t.shownCommand, t.action, c, o, a, _t.lift(t.showRange) ?? void 0, t.additionalTextEdits || g7v(), t, n);
    }
    get isInlineEdit() {
      return this.sourceInlineCompletion.isInlineEdit;
    }
    get didShow() {
      return this._didCallShow;
    }
    markAsShown() {
      this._didCallShow = !0;
    }
    withRangeInsertTextAndFilterText(t, n, i) {
      return new BPr(i, this.command, this.shownCommand, this.action, t, n, this.snippetInfo, this.cursorShowRange, this.additionalTextEdits, this.sourceInlineCompletion, this.source, this.id);
    }
    hash() {
      return JSON.stringify({
        insertText: this.insertText,
        range: this.range.toString()
      });
    }
    toSingleTextEdit() {
      return new FE(this.range, this.insertText);
    }
  };
MDp.ID = 1;
var YEb = MDp;
function XEb(e, t) {
  const n = t.getWordAtPosition(e),
    i = t.getLineMaxColumn(e.lineNumber);
  return n ? new _t(e.lineNumber, n.startColumn, e.lineNumber, i) : _t.fromPositions(e, e.with(void 0, i));
}
function DDp(e, t, n, i) {
  const r = n.getLineContent(t.lineNumber),
    s = TN.replace(new Oh(t.column - 1, r.length), e),
    a = n.tokenization.tokenizeLinesAt(t.lineNumber, [s.apply(r)])?.[0].sliceZeroCopy(s.getRangeAfterApply());
  return a ? GEb(a, i) : e;
}
var fHn = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this._textModel = e, this._versionId = t, this._debounceValue = n, this._languageFeaturesService = i, this._languageConfigurationService = r, this._logService = s, this._configurationService = o, this._instantiationService = a, this._updateOperation = this._register(new on()), this.inlineCompletions = this._register(d3t("inlineCompletions", void 0)), this.suggestWidgetInlineCompletions = this._register(d3t("suggestWidgetInlineCompletions", void 0)), this.clearOperationOnTextModelChange = Os(this, c => {
      this._versionId.read(c), this._updateOperation.clear();
    }), this._loadingCount = Qo(this, 0), this.loading = this._loadingCount.map(this, c => c > 0), this._loggingEnabled = JW("editor.inlineSuggest.logFetch", !1, this._configurationService).recomputeInitiallyAndOnChange(this._store), this._structuredFetchLogger = this._register(this._instantiationService.createInstance($gr.cast(), "editor.inlineSuggest.logFetch.commandId")), this.clearOperationOnTextModelChange.recomputeInitiallyAndOnChange(this._store);
  }
  _log(e) {
    this._loggingEnabled.get() && this._logService.info(PEb(e)), this._structuredFetchLogger.log(e);
  }
  fetch(e, t, n, i, r) {
    if (this._store.isDisposed) return Promise.resolve(!1);
    const s = new QEb(e, t, this._textModel.getVersionId()),
      o = t.selectedSuggestionInfo ? this.suggestWidgetInlineCompletions : this.inlineCompletions;
    if (this._updateOperation.value?.request.satisfies(s)) return this._updateOperation.value.promise;
    if (o.get()?.request.satisfies(s)) return Promise.resolve(!0);
    const a = !!this._updateOperation.value;
    this._updateOperation.clear();
    const c = new So(),
      l = (async () => {
        this._loadingCount.set(this._loadingCount.get() + 1, void 0);
        try {
          const h = this._debounceValue.get(this._textModel),
            p = n6c(this._languageFeaturesService.inlineCompletionsProvider.all(this._textModel).map(x => x.debounceDelayMs), S4g(b5)) ?? h;
          if ((a || i && t.triggerKind === uve.Automatic) && (await ZEb(p, c.token)), c.token.isCancellationRequested || this._store.isDisposed || this._textModel.getVersionId() !== s.versionId) return !1;
          const f = fHn._requestId++;
          (this._loggingEnabled.get() || this._structuredFetchLogger.isEnabled.get()) && this._log({
            sourceId: "InlineCompletions.fetch",
            kind: "start",
            requestId: f,
            modelUri: this._textModel.uri.toString(),
            modelVersion: this._textModel.getVersionId(),
            context: {
              triggerKind: t.triggerKind
            },
            time: Date.now()
          });
          const v = new Date();
          let b, y;
          try {
            b = await VEb(this._languageFeaturesService.inlineCompletionsProvider, e, this._textModel, t, c.token, this._languageConfigurationService);
          } catch (x) {
            throw y = x, x;
          } finally {
            if (this._loggingEnabled.get() || this._structuredFetchLogger.isEnabled.get()) {
              (c.token.isCancellationRequested || this._store.isDisposed || this._textModel.getVersionId() !== s.versionId) && (y = "canceled");
              const x = b?.completions.map(A => ({
                range: A.range.toString(),
                text: A.insertText,
                isInlineEdit: !!A.isInlineEdit,
                source: A.source.provider.groupId
              }));
              this._log({
                sourceId: "InlineCompletions.fetch",
                kind: "end",
                requestId: f,
                durationMs: Date.now() - v.getTime(),
                error: y,
                result: x,
                time: Date.now()
              });
            }
          }
          if (c.token.isCancellationRequested || this._store.isDisposed || this._textModel.getVersionId() !== s.versionId || r.get()) return b.dispose(), !1;
          if (n && n.isInlineEdit && n.updatedEditModelVersion === this._textModel.getVersionId() && (n.canBeReused(this._textModel, e) || b.has(n.inlineCompletion) || b.isEmpty())) return n.reuse(), b.dispose(), !1;
          const w = new Date();
          this._debounceValue.update(this._textModel, w.getTime() - v.getTime());
          const E = new eIb(b, s, this._textModel, this._versionId);
          if (n && !n.isInlineEdit && n.canBeReused(this._textModel, e)) {
            const x = n.toInlineCompletion(void 0);
            b.has(x) || E.prepend(n.inlineCompletion, x.range, !0);
          }
          this._updateOperation.clear(), Gh(x => {
            o.set(E, x);
          });
        } finally {
          this._loadingCount.set(this._loadingCount.get() - 1, void 0);
        }
        return !0;
      })(),
      u = new JEb(s, c, l);
    return this._updateOperation.value = u, l;
  }
  clear(e) {
    this._updateOperation.clear(), this.inlineCompletions.set(void 0, e), this.suggestWidgetInlineCompletions.set(void 0, e);
  }
  clearSuggestWidgetInlineCompletions(e) {
    this._updateOperation.value?.request.context.selectedSuggestionInfo && this._updateOperation.clear(), this.suggestWidgetInlineCompletions.set(void 0, e);
  }
  cancelUpdate() {
    this._updateOperation.clear();
  }
};
fHn._requestId = 0, fHn = re([C(3, sl), C(4, bC), C(5, Gn), C(6, qt), C(7, wt)], fHn);
function ZEb(e, t) {
  return new Promise(n => {
    let i;
    const r = setTimeout(() => {
      i && i.dispose(), n();
    }, e);
    t && (i = t.onCancellationRequested(() => {
      clearTimeout(r), i && i.dispose(), n();
    }));
  });
}