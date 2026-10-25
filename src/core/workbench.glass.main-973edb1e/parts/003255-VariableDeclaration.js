var JFc = class extends at {
  constructor(t) {
    super(), this.instantiationService = t, this._autorun = this._register(new ei());
  }
  init(...t) {}
};
function EmE(t, e) {
  return class extends e {
    init(...i) {
      this._autorun.value = BI((r, s) => {
        const o = t.read(r);
        this._instance = s.add(this.instantiationService.createInstance(o, ...i));
      });
    }
  };
}
var vdb = class extends JFc {
  constructor(t) {
    super(t), this.init();
  }
};
vdb = Ae([F(0, _n)], vdb);
function _db(t) {
  return h8t() ? EmE(t, e4c) : t.get();
}
var e4c = class extends JFc {
  constructor(t, e) {
    super(e), this.init(t);
  }
};
e4c = Ae([F(1, _n)], e4c), Fd(), SRe(), E(), Oa(), Qc(), Da(), Lt(), ss(), M_(), ur(), Vi(), NT(), Gs(), Fd(), hf(), vot(), SPr(), y0i(), E(), gD(), Xn(), fo(), Fnt(), Ve(), Qc(), Eo(), Lt(), Cy(), p2(), ds(), ur(), Vi(), kt(), nu(), Zvn(), AZ(), A0e(), qc(), MHe(), Bf(), CPr(), E(), Ve(), Qc(), kt(), boe(), E(), Ve(), Qc(), ds(), Vi();
function ImE(t) {
  return t.sourceId + " @@ " + JSON.stringify({
    ...t,
    sourceId: void 0
  });
}
var jqs = class extends at {
  constructor(t, e, n) {
    super(), this._contextKey = t, this._contextKeyService = e, this._commandService = n, this._contextKeyValue = xmE(this._contextKey, this._contextKeyService).recomputeInitiallyAndOnChange(this._store), this.isEnabled = this._contextKeyValue.map(i => i !== void 0);
  }
  static cast() {
    return this;
  }
  log(t) {
    const e = this._contextKeyValue.get();
    return e ? (this._commandService.executeCommand(e, t), !0) : !1;
  }
};
jqs = Ae([F(1, Dr), F(2, sr)], jqs);
function xmE(t, e) {
  return qv(e.onDidChangeContext, () => e.getContextKeyValue(t));
}
var t4c = class extends at {
  constructor(t, e) {
    super(), this._editor = t, this._instantiationService = e, this._structuredLogger = this._register(this._instantiationService.createInstance(jqs.cast(), "editor.inlineSuggest.logChangeReason.commandId")), this._register(BI((n, i) => {
      if (!(this._editor instanceof k4) || !this._structuredLogger.isEnabled.read(n)) return;
      const r = [];
      i.add(this._editor.onBeforeExecuteEdit(({
        source: s
      }) => {
        s && r.push(s);
      })), i.add(this._editor.onDidChangeModelContent(s => {
        const o = this._editor.getModel();
        if (o) {
          for (const a of r) {
            const l = {
              sourceId: "TextModel.setChangeReason",
              source: a,
              time: Date.now(),
              modelUri: o.uri.toString(),
              modelVersion: o.getVersionId()
            };
            this._structuredLogger.log(l);
          }
          r.length = 0;
        }
      }));
    }));
  }
};
t4c = Ae([F(1, _n)], t4c), E(), p4(), x8(), bi(), qt(), Ve(), Qc(), Da(), Eo(), Cy(), ds(), kt(), $j(), AZ(), Mve(), yD(), qc(), Js(), wy(), IZ(), tRe(), Ey(), vD(), Gci(), tCe(), T0i(), E(), qn(), Qc();
var bdb = class Cpy {
  constructor(e, n, i, r = AmE) {
    this.startValue = e, this.endValue = n, this.durationMs = i, this._interpolationFunction = r, this.startTimeMs = Date.now(), e === n && (this.durationMs = 0);
  }
  static const(e) {
    return new Cpy(e, e, 0);
  }
  isFinished() {
    return Date.now() >= this.startTimeMs + this.durationMs;
  }
  getValue() {
    const e = Date.now() - this.startTimeMs;
    return e >= this.durationMs ? this.endValue : this._interpolationFunction(e, this.startValue, this.endValue - this.startValue, this.durationMs);
  }
};
function AmE(t, e, n, i) {
  return t === i ? e + n : n * (-Math.pow(2, -10 * t / i) + 1) + e;
}
function RmE(t, e, n, i) {
  return n * ((t = t / i - 1) * t * t + 1) + e;
}
var PmE = class Tpy {
    static const(e) {
      return new Tpy(bdb.const(e));
    }
    constructor(e) {
      this._value = Sc(this, e);
    }
    setAnimation(e, n) {
      this._value.set(e, n);
    }
    changeAnimation(e, n) {
      const i = e(this._value.get());
      this._value.set(i, n);
    }
    getValue(e) {
      const n = this._value.read(e);
      return n.isFinished() || MmE.instance.invalidateOnNextAnimationFrame(e), n.getValue();
    }
  },
  n4c = class {
    constructor() {
      this._counter = i0e(this), this._isScheduled = !1;
    }
    invalidateOnNextAnimationFrame(e) {
      this._counter.read(e), this._isScheduled || (this._isScheduled = !0, al().requestAnimationFrame(() => {
        this._isScheduled = !1, this._update();
      }));
    }
    _update() {
      this._counter.trigger(void 0);
    }
  };
n4c.instance = new n4c();
var MmE = n4c;
E(), mui(), Da(), Js(), IZ(), GXr(), E(), Da(), Js(), tRe(), IZ();
function _pt(t, e, n) {
  const i = n ? t.range.intersectRanges(n) : t.range;
  if (!i) return t;
  const r = t.text.replaceAll(`\r
`, `
`),
    s = e.getValueInRange(i, 1),
    o = xke(s, r),
    a = N6.ofText(s.substring(0, o)).addToPosition(t.range.getStartPosition()),
    l = r.substring(o),
    c = zt.fromPositions(a, t.range.getEndPosition());
  return new f2(c, l);
}
function ydb(t, e) {
  return t.text.startsWith(e.text) && DmE(t.range, e.range);
}
function DmE(t, e) {
  return e.getStartPosition().equals(t.getStartPosition()) && e.getEndPosition().isBeforeOrEqual(t.getEndPosition());
}
function Sdb(t, e, n, i, r = 0) {
  let s = _pt(t, e);
  if (s.range.endLineNumber !== s.range.startLineNumber) return;
  const o = e.getLineContent(s.range.startLineNumber),
    a = LI(o).length;
  if (s.range.startColumn - 1 <= a) {
    const f = LI(s.text).length,
      g = o.substring(s.range.startColumn - 1, a),
      [_, b] = [s.range.getStartPosition(), s.range.getEndPosition()],
      y = _.column + g.length <= b.column ? _.delta(0, g.length) : b,
      S = zt.fromPositions(y, b),
      k = s.text.startsWith(g) ? s.text.substring(g.length) : s.text.substring(f);
    s = new f2(S, k);
  }
  const c = e.getValueInRange(s.range),
    u = NmE(c, s.text);
  if (!u) return;
  const d = s.range.startLineNumber,
    h = new Array();
  if (n === "prefix") {
    const f = u.filter(g => g.originalLength === 0);
    if (f.length > 1 || f.length === 1 && f[0].originalStart !== c.length) return;
  }
  const p = s.text.length - r;
  for (const f of u) {
    const g = s.range.startColumn + f.originalStart + f.originalLength;
    if (n === "subwordSmart" && i && i.lineNumber === s.range.startLineNumber && g < i.column || f.originalLength > 0) return;
    if (f.modifiedLength === 0) continue;
    const _ = f.modifiedStart + f.modifiedLength,
      b = Math.max(f.modifiedStart, Math.min(_, p)),
      y = s.text.substring(f.modifiedStart, b),
      S = s.text.substring(b, Math.max(f.modifiedStart, _));
    y.length > 0 && h.push(new E0i(g, y, !1)), S.length > 0 && h.push(new E0i(g, S, !0));
  }
  return new NEn(d, h);
}
var $qs = void 0;
function NmE(t, e) {
  if ($qs?.originalValue === t && $qs?.newValue === e) return $qs?.changes;
  {
    const n = performance.now();
    let i = wdb(t, e, !0);
    if (i) {
      const r = kdb(i);
      if (r > 0) {
        const s = wdb(t, e, !1);
        s && kdb(s) < r && (i = s);
      }
    }
    return $qs = {
      originalValue: t,
      newValue: e,
      changes: i
    }, i;
  }
}
function kdb(t) {
  let e = 0;
  for (const n of t) e += n.originalLength;
  return e;
}
function wdb(t, e, n) {
  if (t.length > 5e3 || e.length > 5e3) return;
  function i(c) {
    let u = 0;
    for (let d = 0, h = c.length; d < h; d++) {
      const p = c.charCodeAt(d);
      p > u && (u = p);
    }
    return u;
  }
  const r = Math.max(i(t), i(e));
  function s(c) {
    if (c < 0) throw new Error("unexpected");
    return r + c + 1;
  }
  function o(c) {
    let u = 0,
      d = 0;
    const h = new Int32Array(c.length);
    for (let p = 0, f = c.length; p < f; p++) if (n && c[p] === "(") {
      const g = d * 100 + u;
      h[p] = s(2 * g), u++;
    } else if (n && c[p] === ")") {
      u = Math.max(u - 1, 0);
      const g = d * 100 + u;
      h[p] = s(2 * g + 1), u === 0 && d++;
    } else h[p] = c.charCodeAt(p);
    return h;
  }
  const a = o(t),
    l = o(e);
  return new Jbn({
    getElements: () => a
  }, {
    getElements: () => l
  }).ComputeDiff(!1).changes;
}
GXr(), E(), ho(), p4(), fo(), x8(), bi(), hF(), Ve(), Qc(), Da(), ur(), kt(), Xi(), uRe(), oqt(), $3(), Js(), IZ(), tRe(), aqt(), Ey(), vD(), E(), $j(), Js(), oqt(), $3();
var LmE = class {
  constructor() {}
  static asEditOperations(t, e) {
    const n = [];
    for (const i of t.edits) {
      const r = zt.fromPositions(e.getPositionAt(i.replaceRange.start), e.getPositionAt(i.replaceRange.start + i.replaceRange.length));
      n.push(Ak.replace(r, i.newText));
    }
    return n;
  }
  static fromContentChanges(t) {
    const e = t.map(i => new yF(km.ofStartAndLength(i.rangeOffset, i.rangeLength), i.text));
    return e.reverse(), new bot(e);
  }
  static fromLineRangeMapping(t, e, n) {
    const i = [];
    for (const r of n) for (const s of r.innerChanges ?? []) {
      const o = e.getValueInRange(s.modifiedRange),
        a = t.getOffsetAt(s.originalRange.getStartPosition()),
        l = t.getOffsetAt(s.originalRange.getEndPosition()),
        c = new km(a, l);
      i.push(new yF(c, o));
    }
    return new bot(i);
  }
};
Bf(), E(), gE(), Xn(), fo(), bi(), Ve(), hu(), ta(), oqt(), $3(), qc(), Js(), IZ(), Ey(), E(), enh(), ynt(), snh(), w_n(), zYo();
function OmE(t, e) {
  const n = new $Yo(),
    i = new VYo(n, c => e.getLanguageConfiguration(c)),
    r = new qYo(new FmE([t]), i),
    s = XYo(r, [], void 0, !0);
  let o = "";
  const a = t.getLineContent();
  function l(c, u) {
    if (c.kind === 2) {
      if (l(c.openingBracket, u), u = SD(u, c.openingBracket.length), c.child && (l(c.child, u), u = SD(u, c.child.length)), c.closingBracket) l(c.closingBracket, u), u = SD(u, c.closingBracket.length);else {
        const h = i.getSingleLanguageBracketTokens(c.openingBracket.languageId).findClosingTokenText(c.openingBracket.bracketIds);
        o += h;
      }
    } else if (c.kind !== 3) {
      if (c.kind === 0 || c.kind === 1) o += a.substring(u, SD(u, c.length));else if (c.kind === 4) for (const d of c.children) l(d, u), u = SD(u, d.length);
    }
  }
  return l(s, bZ), o;
}
var FmE = class {
  constructor(t) {
    this.lines = t, this.tokenization = {
      getLineTokens: e => this.lines[e - 1]
    };
  }
  getValue() {
    return this.lines.map(t => t.getLineContent()).join(`
`);
  }
  getLineCount() {
    return this.lines.length;
  }
  getLineLength(t) {
    return this.lines[t - 1].getLineContent().length;
  }
};
Gci(), P6e(), T0i();
async function BmE(t, e, n, i, r = Qs.None, s) {
  const o = xi(),
    a = new Al(r),
    l = a.token,
    c = {
      ...i,
      requestUuid: o
    },
    u = e instanceof rr ? WmE(e, n) : e,
    d = t.all(n),
    h = new Epn();
  for (const w of d) w.groupId && h.add(w.groupId, w);
  function p(w) {
    if (!w.yieldsToGroupIds) return [];
    const T = [];
    for (const I of w.yieldsToGroupIds || []) {
      const A = h.get(I);
      for (const P of A) T.push(P);
    }
    return T;
  }
  const f = new Map(),
    g = new Set();
  function _(w, T) {
    if (T = [...T, w], g.has(w)) return T;
    g.add(w);
    try {
      const I = p(w);
      for (const A of I) {
        const P = _(A, T);
        if (P) return P;
      }
    } finally {
      g.delete(w);
    }
  }
  function b(w) {
    const T = f.get(w);
    if (T) return T;
    const I = _(w, []);
    I && aP(new Error(`Inline completions: cyclic yield-to dependency detected. Path: ${I.map(P => P.toString ? P.toString() : "" + P).join(" -> ")}`));
    const A = new df();
    return f.set(w, A.p), (async () => {
      if (!I) {
        const P = p(w);
        for (const M of P) {
          const N = await b(M);
          if (N && N.inlineCompletions.items.length > 0) return;
        }
      }
      return y(w);
    })().then(P => A.complete(P), P => A.error(P)), A.p;
  }
  async function y(w) {
    let T;
    try {
      e instanceof rr ? T = await w.provideInlineCompletions(n, e, c, l) : T = await w.provideInlineEditsForRange?.(n, e, c, l);
    } catch (A) {
      aP(A);
      return;
    }
    if (!T) return;
    const I = new $mE(T, w);
    return UmE(l, () => I.removeRef()), I;
  }
  const S = Ite.fromPromisesResolveOrder(d.map(b));
  if (l.isCancellationRequested) return a.dispose(!0), new Cdb([], new Set(), []);
  const k = await jmE(c, S, u, n, s);
  return a.dispose(!0), k;
}
function UmE(t, e) {
  if (t.isCancellationRequested) return e(), at.None;
  {
    const n = t.onCancellationRequested(() => {
      n.dispose(), e();
    });
    return {
      dispose: () => n.dispose()
    };
  }
}
async function jmE(t, e, n, i, r) {
  const s = new Map();
  let o = !1;
  const a = [];
  for await (const l of e) if (l) {
    l.addRef(), a.push(l);
    for (const c of l.inlineCompletions.items) {
      if (!t.includeInlineEdits && (c.isInlineEdit || c.showInlineEditMenu) || !t.includeInlineCompletions && !(c.isInlineEdit || c.showInlineEditMenu)) continue;
      const u = HmE.from(c, l, n, i, r);
      s.set(u.hash(), u), !(c.isInlineEdit || c.showInlineEditMenu) && t.triggerKind === iRe.Automatic && (u.toSingleTextEdit().removeCommonPrefix(new I8t(i)).isEmpty || (o = !0));
    }
    if (o) break;
  }
  return new Cdb(Array.from(s.values()), new Set(s.keys()), a);
}
var Cdb = class {
    constructor(t, e, n) {
      this.completions = t, this.hashs = e, this.providerResults = n;
    }
    has(t) {
      return this.hashs.has(t.hash());
    }
    isEmpty() {
      return this.completions.length === 0 || this.completions.every(t => t.range.isEmpty() && t.insertText.length === 0);
    }
    dispose() {
      for (const t of this.providerResults) t.removeRef();
    }
  },
  $mE = class {
    constructor(t, e) {
      this.inlineCompletions = t, this.provider = e, this.refCount = 1;
    }
    addRef() {
      this.refCount++;
    }
    removeRef() {
      this.refCount--, this.refCount === 0 && this.provider.freeInlineCompletions(this.inlineCompletions);
    }
  },
  Tdb = class Yso {
    constructor(e, n, i, r, s, o, a, l, c, u, d, h = `InlineCompletion:${Yso.ID++}`) {
      this.filterText = e, this.command = n, this.shownCommand = i, this.action = r, this.range = s, this.insertText = o, this.snippetInfo = a, this.cursorShowRange = l, this.additionalTextEdits = c, this.sourceInlineCompletion = u, this.source = d, this.id = h, this._didCallShow = !1;
    }
    static from(e, n, i, r, s) {
      let o,
        a,
        l = e.range ? zt.lift(e.range) : i;
      if (typeof e.insertText == "string") {
        if (o = e.insertText, s && e.completeBracketPairs) {
          o = Edb(o, l.getStartPosition(), r, s);
          const c = o.length - e.insertText.length;
          c !== 0 && (l = new zt(l.startLineNumber, l.startColumn, l.endLineNumber, l.endColumn + c));
        }
        a = void 0;
      } else if ("snippet" in e.insertText) {
        const c = e.insertText.snippet.length;
        if (s && e.completeBracketPairs) {
          e.insertText.snippet = Edb(e.insertText.snippet, l.getStartPosition(), r, s);
          const d = e.insertText.snippet.length - c;
          d !== 0 && (l = new zt(l.startLineNumber, l.startColumn, l.endLineNumber, l.endColumn + d));
        }
        const u = new T0e().parse(e.insertText.snippet);
        u.children.length === 1 && u.children[0] instanceof nne ? (o = u.children[0].value, a = void 0) : (o = u.toString(), a = {
          snippet: e.insertText.snippet,
          range: l
        });
      } else QL(e.insertText);
      return new Yso(o, e.command, e.shownCommand, e.action, l, o, a, zt.lift(e.showRange) ?? void 0, e.additionalTextEdits || svk(), e, n);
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
    withRangeInsertTextAndFilterText(e, n, i) {
      return new Yso(i, this.command, this.shownCommand, this.action, e, n, this.snippetInfo, this.cursorShowRange, this.additionalTextEdits, this.sourceInlineCompletion, this.source, this.id);
    }
    hash() {
      return JSON.stringify({
        insertText: this.insertText,
        range: this.range.toString()
      });
    }
    toSingleTextEdit() {
      return new f2(this.range, this.insertText);
    }
  };
Tdb.ID = 1;
var HmE = Tdb;
function WmE(t, e) {
  const n = e.getWordAtPosition(t),
    i = e.getLineMaxColumn(t.lineNumber);
  return n ? new zt(t.lineNumber, n.startColumn, t.lineNumber, i) : zt.fromPositions(t, t.with(void 0, i));
}
function Edb(t, e, n, i) {
  const r = n.getLineContent(e.lineNumber),
    s = yF.replace(new km(e.column - 1, r.length), t),
    a = n.tokenization.tokenizeLinesAt(e.lineNumber, [s.apply(r)])?.[0].sliceZeroCopy(s.getRangeAfterApply());
  return a ? OmE(a, i) : t;
}
var yqi = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this._textModel = t, this._versionId = e, this._debounceValue = n, this._languageFeaturesService = i, this._languageConfigurationService = r, this._logService = s, this._configurationService = o, this._instantiationService = a, this._updateOperation = this._register(new ei()), this.inlineCompletions = this._register(Voi("inlineCompletions", void 0)), this.suggestWidgetInlineCompletions = this._register(Voi("suggestWidgetInlineCompletions", void 0)), this.clearOperationOnTextModelChange = ea(this, l => {
      this._versionId.read(l), this._updateOperation.clear();
    }), this._loadingCount = Sc(this, 0), this.loading = this._loadingCount.map(this, l => l > 0), this._loggingEnabled = cRe("editor.inlineSuggest.logFetch", !1, this._configurationService).recomputeInitiallyAndOnChange(this._store), this._structuredFetchLogger = this._register(this._instantiationService.createInstance(jqs.cast(), "editor.inlineSuggest.logFetch.commandId")), this.clearOperationOnTextModelChange.recomputeInitiallyAndOnChange(this._store);
  }
  _log(t) {
    this._loggingEnabled.get() && this._logService.info(ImE(t)), this._structuredFetchLogger.log(t);
  }
  fetch(t, e, n, i, r) {
    if (this._store.isDisposed) return Promise.resolve(!1);
    const s = new qmE(t, e, this._textModel.getVersionId()),
      o = e.selectedSuggestionInfo ? this.suggestWidgetInlineCompletions : this.inlineCompletions;
    if (this._updateOperation.value?.request.satisfies(s)) return this._updateOperation.value.promise;
    if (o.get()?.request.satisfies(s)) return Promise.resolve(!0);
    const a = !!this._updateOperation.value;
    this._updateOperation.clear();
    const l = new Al(),
      c = (async () => {
        this._loadingCount.set(this._loadingCount.get() + 1, void 0);
        try {
          const d = this._debounceValue.get(this._textModel),
            h = Qhd(this._languageFeaturesService.inlineCompletionsProvider.all(this._textModel).map(k => k.debounceDelayMs), ZYy(Ij)) ?? d;
          if ((a || i && e.triggerKind === iRe.Automatic) && (await GmE(h, l.token)), l.token.isCancellationRequested || this._store.isDisposed || this._textModel.getVersionId() !== s.versionId) return !1;
          const f = yqi._requestId++;
          (this._loggingEnabled.get() || this._structuredFetchLogger.isEnabled.get()) && this._log({
            sourceId: "InlineCompletions.fetch",
            kind: "start",
            requestId: f,
            modelUri: this._textModel.uri.toString(),
            modelVersion: this._textModel.getVersionId(),
            context: {
              triggerKind: e.triggerKind
            },
            time: Date.now()
          });
          const g = new Date();
          let _, b;
          try {
            _ = await BmE(this._languageFeaturesService.inlineCompletionsProvider, t, this._textModel, e, l.token, this._languageConfigurationService);
          } catch (k) {
            throw b = k, k;
          } finally {
            if (this._loggingEnabled.get() || this._structuredFetchLogger.isEnabled.get()) {
              (l.token.isCancellationRequested || this._store.isDisposed || this._textModel.getVersionId() !== s.versionId) && (b = "canceled");
              const k = _?.completions.map(w => ({
                range: w.range.toString(),
                text: w.insertText,
                isInlineEdit: !!w.isInlineEdit,
                source: w.source.provider.groupId
              }));
              this._log({
                sourceId: "InlineCompletions.fetch",
                kind: "end",
                requestId: f,
                durationMs: Date.now() - g.getTime(),
                error: b,
                result: k,
                time: Date.now()
              });
            }
          }
          if (l.token.isCancellationRequested || this._store.isDisposed || this._textModel.getVersionId() !== s.versionId || r.get()) return _.dispose(), !1;
          if (n && n.isInlineEdit && n.updatedEditModelVersion === this._textModel.getVersionId() && (n.canBeReused(this._textModel, t) || _.has(n.inlineCompletion) || _.isEmpty())) return n.reuse(), _.dispose(), !1;
          const y = new Date();
          this._debounceValue.update(this._textModel, y.getTime() - g.getTime());
          const S = new VmE(_, s, this._textModel, this._versionId);
          if (n && !n.isInlineEdit && n.canBeReused(this._textModel, t)) {
            const k = n.toInlineCompletion(void 0);
            _.has(k) || S.prepend(n.inlineCompletion, k.range, !0);
          }
          this._updateOperation.clear(), vf(k => {
            o.set(S, k);
          });
        } finally {
          this._loadingCount.set(this._loadingCount.get() - 1, void 0);
        }
        return !0;
      })(),
      u = new zmE(s, l, c);
    return this._updateOperation.value = u, c;
  }
  clear(t) {
    this._updateOperation.clear(), this.inlineCompletions.set(void 0, t), this.suggestWidgetInlineCompletions.set(void 0, t);
  }
  clearSuggestWidgetInlineCompletions(t) {
    this._updateOperation.value?.request.context.selectedSuggestionInfo && this._updateOperation.clear(), this.suggestWidgetInlineCompletions.set(void 0, t);
  }
  cancelUpdate() {
    this._updateOperation.clear();
  }
};
yqi._requestId = 0, yqi = Ae([F(3, Dd), F(4, yA), F(5, Ni), F(6, fi), F(7, _n)], yqi);
function GmE(t, e) {
  return new Promise(n => {
    let i;
    const r = setTimeout(() => {
      i && i.dispose(), n();
    }, t);
    e && (i = e.onCancellationRequested(() => {
      clearTimeout(r), i && i.dispose(), n();
    }));
  });
}
var qmE = class {
    constructor(t, e, n) {
      this.position = t, this.context = e, this.versionId = n;
    }
    satisfies(t) {
      return this.position.equals(t.position) && xyt(this.context.selectedSuggestionInfo, t.context.selectedSuggestionInfo, CIr()) && (t.context.triggerKind === iRe.Automatic || this.context.triggerKind === iRe.Explicit) && this.versionId === t.versionId;
    }
    get isExplicitRequest() {
      return this.context.triggerKind === iRe.Explicit;
    }
  },
  zmE = class {
    constructor(t, e, n) {
      this.request = t, this.cancellationTokenSource = e, this.promise = n;
    }
    dispose() {
      this.cancellationTokenSource.cancel();
    }
  },
  VmE = class {
    constructor(t, e, n, i) {
      this.inlineCompletionProviderResult = t, this.request = e, this._textModel = n, this._versionId = i, this._refCount = 1, this._prependedInlineCompletionItems = [], this._inlineCompletions = t.completions.map(r => new Idb(r, void 0, this._textModel, this._versionId, this.request));
    }
    get inlineCompletions() {
      return this._inlineCompletions;
    }
    clone() {
      return this._refCount++, this;
    }
    dispose() {
      if (this._refCount--, this._refCount === 0) {
        this.inlineCompletionProviderResult.dispose();
        for (const t of this._prependedInlineCompletionItems) t.source.removeRef();
        this._inlineCompletions.forEach(t => t.dispose());
      }
    }
    prepend(t, e, n) {
      n && t.source.addRef(), this._inlineCompletions.unshift(new Idb(t, e, this._textModel, this._versionId, this.request)), this._prependedInlineCompletionItems.push(t);
    }
  },
  Idb = class extends at {
    constructor(t, e, n, i, r) {
      super(), this.inlineCompletion = t, this._textModel = n, this._modelVersion = i, this.request = r, this._updatedRange = ea(s => {
        const o = this.updatedEdit.read(s);
        if (!(!o || o.edits.length === 0)) return zt.fromPositions(this._textModel.getPositionAt(o.edits[0].replaceRange.start), this._textModel.getPositionAt(o.edits[o.edits.length - 1].replaceRange.endExclusive));
      }), this.semanticId = JSON.stringify([this.inlineCompletion.filterText, this.inlineCompletion.insertText, this.inlineCompletion.range.getStartPosition().toString()]), this._updatedEditObj = this._register(this._toUpdatedEdit(e ?? this.inlineCompletion.range, this.inlineCompletion.insertText));
    }
    get forwardStable() {
      return this.source.inlineCompletions.enableForwardStability ?? !1;
    }
    get updatedEdit() {
      return this._updatedEditObj.offsetEdit;
    }
    get updatedEditModelVersion() {
      return this._updatedEditObj.modelVersion;
    }
    get source() {
      return this.inlineCompletion.source;
    }
    get sourceInlineCompletion() {
      return this.inlineCompletion.sourceInlineCompletion;
    }
    get isInlineEdit() {
      return this.inlineCompletion.isInlineEdit;
    }
    toInlineCompletion(t) {
      const e = this.toSingleTextEdit(t);
      return this.inlineCompletion.withRangeInsertTextAndFilterText(e.range, e.text, e.text);
    }
    toSingleTextEdit(t) {
      this._modelVersion.read(t);
      const e = this.updatedEdit.read(t);
      if (!e) return new f2(this._updatedRange.read(t) ?? XmE, this.inlineCompletion.insertText);
      const n = e.edits[0].replaceRange.start,
        i = e.edits[e.edits.length - 1].replaceRange.endExclusive,
        r = new km(n, i),
        s = zt.fromPositions(this._textModel.getPositionAt(r.start), this._textModel.getPositionAt(r.endExclusive));
      let o = this._textModel.getValueInRange(s);
      for (let a = e.edits.length - 1; a >= 0; a--) {
        const l = e.edits[a],
          c = l.replaceRange.start - n,
          u = l.replaceRange.endExclusive - n;
        o = o.substring(0, c) + l.newText + o.substring(u);
      }
      return new f2(s, o);
    }
    isVisible(t, e, n) {
      const i = _pt(this.toSingleTextEdit(n), t),
        r = this._updatedRange.read(n);
      if (!r || !this.inlineCompletion.range.getStartPosition().equals(r.getStartPosition()) || e.lineNumber !== i.range.startLineNumber || i.isEmpty) return !1;
      const s = t.getValueInRange(i.range, 1),
        o = i.text,
        a = Math.max(0, e.column - i.range.startColumn);
      let l = o.substring(0, a),
        c = o.substring(a),
        u = s.substring(0, a),
        d = s.substring(a);
      const h = t.getLineIndentColumn(i.range.startLineNumber);
      return i.range.startColumn <= h && (u = u.trimStart(), u.length === 0 && (d = d.trimStart()), l = l.trimStart(), l.length === 0 && (c = c.trimStart())), l.startsWith(u) && !!Qah(d, c);
    }
    reuse() {
      this._updatedEditObj.reuse();
    }
    canBeReused(t, e) {
      if (!this.updatedEdit.get()) return !1;
      if (this.sourceInlineCompletion.isInlineEdit) return this._updatedEditObj.lastChangePartOfInlineEdit;
      const n = this._updatedRange.read(void 0);
      return !!n && n.containsPosition(e) && this.isVisible(t, e, void 0) && N6.ofRange(n).isGreaterThanOrEqualTo(N6.ofRange(this.inlineCompletion.range));
    }
    _toUpdatedEdit(t, e) {
      return this.isInlineEdit ? this._toInlineEditEdit(t, e) : this._toInlineCompletionEdit(t, e);
    }
    _toInlineCompletionEdit(t, e) {
      const n = this._textModel.getOffsetAt(t.getStartPosition()),
        i = this._textModel.getOffsetAt(t.getEndPosition()),
        r = km.ofStartAndLength(n, i - n),
        s = new bot([new yF(r, e)]);
      return new xdb(s, this._textModel, this._modelVersion, !1);
    }
    _toInlineEditEdit(t, e) {
      const n = this._textModel.getEOL(),
        i = this._textModel.getValueInRange(t),
        r = e.replace(/\r\n|\r|\n/g, n),
        a = lpe.getDefault().computeDiff(C0(i), C0(r), {
          ignoreTrimWhitespace: !1,
          computeMoves: !1,
          extendToSubwords: !0,
          maxComputationTimeMs: 500
        }).changes.flatMap(d => d.innerChanges ?? []);
      function l(d, h) {
        const p = N6.fromPosition(h.getStartPosition());
        return N6.ofRange(h).createRange(p.addToPosition(d));
      }
      const c = new q1t(r),
        u = new bot(a.map(d => {
          const h = l(t.getStartPosition(), d.originalRange),
            p = this._textModel.getOffsetAt(h.getStartPosition()),
            f = this._textModel.getOffsetAt(h.getEndPosition()),
            g = km.ofStartAndLength(p, f - p),
            _ = c.getValueOfRange(d.modifiedRange),
            b = this._textModel.getValueInRange(h),
            y = new yF(g, _);
          return QmE(y, b, a.length, this._textModel);
        }));
      return new xdb(u, this._textModel, this._modelVersion, !0);
    }
  },
  xdb = class extends at {
    constructor(t, e, n, i) {
      super(), this._textModel = e, this._modelVersion = n, this._lastChangePartOfInlineEdit = !1, this._updatedEdit = MVo({
        owner: this,
        equalityComparer: xyt((r, s) => r?.equals(s)),
        createEmptyChangeSummary: () => [],
        handleChange: (r, s) => (r.didChange(this._modelVersion) && r.change && s.push(LmE.fromContentChanges(r.change.changes)), !0)
      }, (r, s) => {
        this._modelVersion.read(r);
        for (const o of s) this._innerEdits = this._applyTextModelChanges(o, this._innerEdits);
        if (this._innerEdits.length !== 0) {
          if (this._innerEdits.some(o => o.edit === void 0)) throw new Ph("UpdatedEdit: Invalid state");
          return new bot(this._innerEdits.map(o => o.edit));
        }
      }), this._inlineEditModelVersion = this._modelVersion.get() ?? -1, this._innerEdits = t.edits.map(r => {
        if (i) {
          const s = zt.fromPositions(this._textModel.getPositionAt(r.replaceRange.start), this._textModel.getPositionAt(r.replaceRange.endExclusive)),
            o = this._textModel.getValueInRange(s);
          return new YmE(r, o);
        }
        return new KmE(r);
      }), this._updatedEdit.recomputeInitiallyAndOnChange(this._store);
    }
    get modelVersion() {
      return this._inlineEditModelVersion;
    }
    get lastChangePartOfInlineEdit() {
      return this._lastChangePartOfInlineEdit;
    }
    get offsetEdit() {
      return this._updatedEdit.map(t => t ?? void 0);
    }
    _applyTextModelChanges(t, e) {
      for (const i of e) i.applyTextModelChanges(t);
      if (e.some(i => i.edit === void 0)) return [];
      const n = this._modelVersion.get();
      return this._lastChangePartOfInlineEdit = e.some(i => i.lastChangeUpdatedEdit), this._lastChangePartOfInlineEdit && (this._inlineEditModelVersion = n ?? -1), n === null || this._inlineEditModelVersion + 20 < n ? [] : (e = e.filter(i => !i.edit.isEmpty), e.length === 0 ? [] : e);
    }
    reuse() {
      this._inlineEditModelVersion = this._modelVersion.get() ?? -1;
    }
  },
  Adb = class {
    constructor(t) {
      this._lastChangeUpdatedEdit = !1, this._edit = t;
    }
    get edit() {
      return this._edit;
    }
    get lastChangeUpdatedEdit() {
      return this._lastChangeUpdatedEdit;
    }
    applyTextModelChanges(t) {
      if (this._lastChangeUpdatedEdit = !1, !this._edit) throw new Ph("UpdatedInnerEdits: No edit to apply changes to");
      const e = this.applyChanges(this._edit, t);
      if (!e) {
        this._edit = void 0;
        return;
      }
      this._edit = e.edit, this._lastChangeUpdatedEdit = e.editHasChanged;
    }
  },
  KmE = class extends Adb {
    constructor(t) {
      super(t);
    }
    applyChanges(t, e) {
      const n = uvk([t.replaceRange], e)[0];
      return {
        edit: new yF(n, t.newText),
        editHasChanged: !n.equals(t.replaceRange)
      };
    }
  },
  YmE = class extends Adb {
    constructor(t, e) {
      super(t), this._prefixLength = xke(t.newText, e), this._suffixLength = Upn(t.newText, e), this._trimmedNewText = t.newText.substring(this._prefixLength, t.newText.length - this._suffixLength);
    }
    applyChanges(t, e) {
      let n = t.replaceRange.start,
        i = t.replaceRange.endExclusive,
        r = t.newText,
        s = !1;
      const o = this._prefixLength > 0 || this._suffixLength > 0;
      for (let a = e.edits.length - 1; a >= 0; a--) {
        const l = e.edits[a],
          c = l.newText.length > 0 && l.replaceRange.isEmpty;
        if (c && !o && l.replaceRange.start === n && r.startsWith(l.newText)) {
          n += l.newText.length, r = r.substring(l.newText.length), i = Math.max(n, i), s = !0;
          continue;
        }
        if (c && o && l.replaceRange.start === n + this._prefixLength && this._trimmedNewText.startsWith(l.newText)) {
          i += l.newText.length, s = !0, this._prefixLength += l.newText.length, this._trimmedNewText = this._trimmedNewText.substring(l.newText.length);
          continue;
        }
        if (l.newText.length === 0 && l.replaceRange.length > 0 && l.replaceRange.start >= n + this._prefixLength && l.replaceRange.endExclusive <= i - this._suffixLength) {
          i -= l.replaceRange.length, s = !0;
          continue;
        }
        if (l.equals(t)) {
          s = !0, n = l.replaceRange.endExclusive, r = "";
          continue;
        }
        if (!(l.replaceRange.start > i)) {
          if (l.replaceRange.endExclusive < n) {
            n += l.newText.length - l.replaceRange.length, i += l.newText.length - l.replaceRange.length;
            continue;
          }
          return;
        }
      }
      return this._trimmedNewText.length === 0 && n + this._prefixLength === i - this._suffixLength ? {
        edit: new yF(new km(n + this._prefixLength, n + this._prefixLength), ""),
        editHasChanged: !0
      } : {
        edit: new yF(new km(n, i), r),
        editHasChanged: s
      };
    }
  },
  XmE = new zt(1, 1, 1, 1);
function QmE(t, e, n, i) {
  const r = i.getEOL();
  if (t.newText.endsWith(r) && e.endsWith(r) && (t = new yF(t.replaceRange.deltaEnd(-r.length), t.newText.slice(0, -r.length))), n === 1 && t.replaceRange.isEmpty && t.newText.includes(r) && (t = ZmE(t, i)), n === 1) {
    const s = xke(e, t.newText),
      o = Upn(e.slice(s), t.newText.slice(s));
    if (s + o === e.length) return new yF(t.replaceRange.deltaStart(s).deltaEnd(-o), t.newText.substring(s, t.newText.length - o));
    if (s + o === t.newText.length) return new yF(t.replaceRange.deltaStart(s).deltaEnd(-o), "");
  }
  return t;
}
function ZmE(t, e) {
  if (!t.replaceRange.isEmpty) throw new Ph("Unexpected original range");
  if (t.replaceRange.start === 0) return t;
  const n = e.getEOL(),
    i = e.getPositionAt(t.replaceRange.start),
    r = i.column,
    s = i.lineNumber;
  return r === 1 && s > 1 && e.getLineLength(s) !== 0 && t.newText.endsWith(n) && !t.newText.startsWith(n) ? new yF(t.replaceRange.delta(-1), n + t.newText.slice(0, -n.length)) : t;
}
E();