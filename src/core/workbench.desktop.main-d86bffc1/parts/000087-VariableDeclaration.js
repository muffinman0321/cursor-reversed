var Zwi,
  Qwi,
  NBt,
  Qas,
  sGg = W({
    "tokenizationTextModelPart.js"() {
      "use strict";

      I(), jy(), qn(), ii(), Ct(), we(), NYe(), bA(), ya(), gMe(), Vp(), El(), VT(), rzc(), Kas(), Xas(), tGg(), qas(), nGg(), iGg(), nt(), Zwi = [], Qwi = !1, NBt = class extends Cas {
        constructor(e, t, n, i, r, s, o) {
          super(), this._textModel = e, this._bracketPairsTextModelPart = t, this._languageId = n, this._attachedViews = i, this._languageService = r, this._languageConfigurationService = s, this._instantiationService = o, this._semanticTokens = new Xzc(this._languageService.languageIdCodec), this._onDidChangeLanguage = this._register(new be()), this.onDidChangeLanguage = this._onDidChangeLanguage.event, this._onDidChangeLanguageConfiguration = this._register(new be()), this.onDidChangeLanguageConfiguration = this._onDidChangeLanguageConfiguration.event, this._onDidChangeTokens = this._register(new be()), this.onDidChangeTokens = this._onDidChangeTokens.event, this._tokensDisposables = this._register(new We()), this._register(It.filter(ZCe.onDidChange, a => a.changedLanguages.includes(this._languageId))(() => {
            this.createPreferredTokenProvider();
          })), this.createPreferredTokenProvider();
        }
        createGrammarTokens() {
          return this._register(new Qas(this._languageService.languageIdCodec, this._textModel, () => this._languageId, this._attachedViews));
        }
        createTreeSitterTokens() {
          return this._register(this._instantiationService.createInstance(Iyn, this._languageService.languageIdCodec, this._textModel, () => this._languageId));
        }
        createTokens(e) {
          const t = this._tokens !== void 0;
          this._tokens?.dispose(), this._tokens = e ? this.createTreeSitterTokens() : this.createGrammarTokens(), this._tokensDisposables.clear(), this._tokensDisposables.add(this._tokens.onDidChangeTokens(n => {
            this._emitModelTokensChangedEvent(n);
          })), this._tokensDisposables.add(this._tokens.onDidChangeBackgroundTokenizationState(n => {
            this._bracketPairsTextModelPart.handleDidChangeBackgroundTokenizationState();
          })), t && this._tokens.resetTokenization();
        }
        createPreferredTokenProvider() {
          ZCe.get(this._languageId) ? this._tokens instanceof Iyn || this.createTokens(!0) : this._tokens instanceof Qas || this.createTokens(!1);
        }
        _hasListeners() {
          return this._onDidChangeLanguage.hasListeners() || this._onDidChangeLanguageConfiguration.hasListeners() || this._onDidChangeTokens.hasListeners();
        }
        handleLanguageConfigurationServiceChange(e) {
          e.affects(this._languageId) && this._onDidChangeLanguageConfiguration.fire({});
        }
        handleDidChangeContent(e) {
          if (e.isFlush) this._semanticTokens.flush();else if (!e.isEolChange) for (const t of e.changes) {
            const [n, i, r] = oyn(t);
            this._semanticTokens.acceptEdit(t.range, n, i, r, t.text.length > 0 ? t.text.charCodeAt(0) : Cn.Null);
          }
          this._tokens.handleDidChangeContent(e);
        }
        handleDidChangeAttached() {
          this._tokens.handleDidChangeAttached();
        }
        getLineTokens(e) {
          this.validateLineNumber(e);
          const t = this._tokens.getLineTokens(e);
          return this._semanticTokens.addSparseTokens(e, t);
        }
        _emitModelTokensChangedEvent(e) {
          this._textModel._isDisposing() || (this._bracketPairsTextModelPart.handleDidChangeTokens(e), this._onDidChangeTokens.fire(e));
        }
        validateLineNumber(e) {
          if (e < 1 || e > this._textModel.getLineCount()) throw new ld("Illegal value for lineNumber");
        }
        get hasTokens() {
          return this._tokens.hasTokens;
        }
        resetTokenization() {
          this._tokens.resetTokenization();
        }
        get backgroundTokenizationState() {
          return this._tokens.backgroundTokenizationState;
        }
        forceTokenization(e) {
          this.validateLineNumber(e), this._tokens.forceTokenization(e);
        }
        hasAccurateTokensForLine(e) {
          return this.validateLineNumber(e), this._tokens.hasAccurateTokensForLine(e);
        }
        isCheapToTokenize(e) {
          return this.validateLineNumber(e), this._tokens.isCheapToTokenize(e);
        }
        tokenizeIfCheap(e) {
          this.validateLineNumber(e), this._tokens.tokenizeIfCheap(e);
        }
        getTokenTypeIfInsertingCharacter(e, t, n) {
          return this._tokens.getTokenTypeIfInsertingCharacter(e, t, n);
        }
        tokenizeLinesAt(e, t) {
          return this._tokens.tokenizeLinesAt(e, t);
        }
        setSemanticTokens(e, t) {
          this._semanticTokens.set(e, t), this._emitModelTokensChangedEvent({
            semanticTokensApplied: e !== null,
            ranges: [{
              fromLineNumber: 1,
              toLineNumber: this._textModel.getLineCount()
            }]
          });
        }
        hasCompleteSemanticTokens() {
          return this._semanticTokens.isComplete();
        }
        hasSomeSemanticTokens() {
          return !this._semanticTokens.isEmpty();
        }
        setPartialSemanticTokens(e, t) {
          if (this.hasCompleteSemanticTokens()) return;
          const n = this._textModel.validateRange(this._semanticTokens.setPartial(e, t));
          this._emitModelTokensChangedEvent({
            semanticTokensApplied: !0,
            ranges: [{
              fromLineNumber: n.startLineNumber,
              toLineNumber: n.endLineNumber
            }]
          });
        }
        getWordAtPosition(e) {
          this.assertNotDisposed();
          const t = this._textModel.validatePosition(e),
            n = this._textModel.getLineContent(t.lineNumber),
            i = this.getLineTokens(t.lineNumber),
            r = i.findTokenIndexAtOffset(t.column - 1),
            [s, o] = NBt._findLanguageBoundaries(i, r),
            a = L3t(t.column, this.getLanguageConfiguration(i.getLanguageId(r)).getWordDefinition(), n.substring(s, o), s);
          if (a && a.startColumn <= e.column && e.column <= a.endColumn) return a;
          if (r > 0 && s === t.column - 1) {
            const [c, l] = NBt._findLanguageBoundaries(i, r - 1),
              u = L3t(t.column, this.getLanguageConfiguration(i.getLanguageId(r - 1)).getWordDefinition(), n.substring(c, l), c);
            if (u && u.startColumn <= e.column && e.column <= u.endColumn) return u;
          }
          return null;
        }
        getLanguageConfiguration(e) {
          return this._languageConfigurationService.getLanguageConfiguration(e);
        }
        static _findLanguageBoundaries(e, t) {
          const n = e.getLanguageId(t);
          let i = 0;
          for (let s = t; s >= 0 && e.getLanguageId(s) === n; s--) i = e.getStartOffset(s);
          let r = e.getLineContent().length;
          for (let s = t, o = e.getCount(); s < o && e.getLanguageId(s) === n; s++) r = e.getEndOffset(s);
          return [i, r];
        }
        getWordUntilPosition(e) {
          const t = this.getWordAtPosition(e);
          return t ? {
            word: t.word.substr(0, e.column - t.startColumn),
            startColumn: t.startColumn,
            endColumn: e.column
          } : {
            word: "",
            startColumn: e.column,
            endColumn: e.column
          };
        }
        getWordsUntilPosition(e) {
          this.assertNotDisposed();
          const t = [],
            n = this._textModel.validatePosition(e),
            i = this.getLineTokens(n.lineNumber),
            r = i.findTokenIndexAtOffset(n.column - 1);
          for (let s = 0; s < r; s++) t.push({
            startLineNumber: n.lineNumber,
            endLineNumber: n.lineNumber,
            startColumn: i.getStartOffset(s),
            endColumn: i.getEndOffset(s)
          });
          return t;
        }
        getLanguageId() {
          return this._languageId;
        }
        getLanguageIdAtPosition(e, t) {
          const n = this._textModel.validatePosition(new Yn(e, t)),
            i = this.getLineTokens(n.lineNumber);
          return i.getLanguageId(i.findTokenIndexAtOffset(n.column - 1));
        }
        setLanguageId(e, t = "api") {
          if (this._languageId === e) return;
          const n = {
            oldLanguage: this._languageId,
            newLanguage: e,
            source: t
          };
          this._languageId = e, this._bracketPairsTextModelPart.handleDidChangeLanguage(n), this._tokens.resetTokenization(), this.createPreferredTokenProvider(), this._onDidChangeLanguage.fire(n), this._onDidChangeLanguageConfiguration.fire({});
        }
      }, NBt = re([C(4, gc), C(5, bC), C(6, wt)], NBt), Qas = class extends Yas {
        constructor(e, t, n, i) {
          super(e, t, n), this._tokenizer = null, this._backgroundTokenizationState = 1, this._onDidChangeBackgroundTokenizationState = this._register(new be()), this.onDidChangeBackgroundTokenizationState = this._onDidChangeBackgroundTokenizationState.event, this._defaultBackgroundTokenizer = null, this._backgroundTokenizer = this._register(new on()), this._tokens = new Zas(this._languageIdCodec), this._debugBackgroundTokenizer = this._register(new on()), this._attachedViewStates = this._register(new fo()), this._refreshScheduled = !1, this._register(qy.onDidChange(r => {
            const s = this.getLanguageId();
            if (r.changedLanguages.indexOf(s) === -1) {
              r.changedColorMap && !this._tokenizer && qy.getOrCreate(s);
              return;
            }
            this.resetTokenization();
          })), this.resetTokenization(), this._register(i.onDidChangeVisibleRanges(({
            view: r,
            state: s
          }) => {
            if (s) {
              let o = this._attachedViewStates.get(r);
              o || (o = new Gzc(() => this.refreshRanges(o.lineRanges)), this._attachedViewStates.set(r, o)), o.handleStateChange(s);
            } else this._attachedViewStates.deleteAndDispose(r);
          }));
        }
        _scheduleRefreshAllVisibleLineTokens() {
          this._refreshScheduled || (this._refreshScheduled = !0, rGg(() => {
            this._refreshScheduled = !1, this._textModel.isDisposed() || this.refreshAllVisibleLineTokens();
          }));
        }
        resetTokenization(e = !0) {
          this._tokens.flush(), this._debugBackgroundTokens?.flush(), this._debugBackgroundStates && (this._debugBackgroundStates = new Ywi(this._textModel.getLineCount())), e && this._onDidChangeTokens.fire({
            semanticTokensApplied: !1,
            ranges: [{
              fromLineNumber: 1,
              toLineNumber: this._textModel.getLineCount()
            }]
          });
          const t = () => {
              if (this._textModel.isTooLargeForTokenization()) return [null, null];
              const r = qy.get(this.getLanguageId());
              if (!r) return [null, null];
              let s;
              try {
                s = r.getInitialState();
              } catch (o) {
                return Vr(o), [null, null];
              }
              return [r, s];
            },
            [n, i] = t();
          if (n && i ? this._tokenizer = new Bzc(this._textModel.getLineCount(), n, this._textModel, this._languageIdCodec) : this._tokenizer = null, this._backgroundTokenizer.clear(), this._defaultBackgroundTokenizer = null, this._tokenizer) {
            const r = {
              setTokens: s => {
                this.setTokens(s);
              },
              backgroundTokenizationFinished: () => {
                if (this._backgroundTokenizationState === 2) return;
                const s = 2;
                this._backgroundTokenizationState = s, this._onDidChangeBackgroundTokenizationState.fire();
              },
              setEndState: (s, o) => {
                if (!this._tokenizer) return;
                const a = this._tokenizer.store.getFirstInvalidEndStateLineNumber();
                a !== null && s >= a && this._tokenizer?.store.setEndState(s, o);
              }
            };
            n && n.createBackgroundTokenizer && !n.backgroundTokenizerShouldOnlyVerifyTokens && (this._backgroundTokenizer.value = n.createBackgroundTokenizer(this._textModel, r)), !this._backgroundTokenizer.value && !this._textModel.isTooLargeForTokenization() && (this._backgroundTokenizer.value = this._defaultBackgroundTokenizer = new $zc(this._tokenizer, r), this._defaultBackgroundTokenizer.handleChanges()), n?.backgroundTokenizerShouldOnlyVerifyTokens && n.createBackgroundTokenizer ? (this._debugBackgroundTokens = new Zas(this._languageIdCodec), this._debugBackgroundStates = new Ywi(this._textModel.getLineCount()), this._debugBackgroundTokenizer.clear(), this._debugBackgroundTokenizer.value = n.createBackgroundTokenizer(this._textModel, {
              setTokens: s => {
                this._debugBackgroundTokens?.setMultilineTokens(s, this._textModel);
              },
              backgroundTokenizationFinished() {},
              setEndState: (s, o) => {
                this._debugBackgroundStates?.setEndState(s, o);
              }
            })) : (this._debugBackgroundTokens = void 0, this._debugBackgroundStates = void 0, this._debugBackgroundTokenizer.value = void 0);
          }
          this._scheduleRefreshAllVisibleLineTokens();
        }
        handleDidChangeAttached() {
          this._defaultBackgroundTokenizer?.handleChanges();
        }
        handleDidChangeContent(e) {
          if (e.isFlush) this.resetTokenization(!1);else if (!e.isEolChange) {
            for (const t of e.changes) {
              const [n, i] = oyn(t);
              this._tokens.acceptEdit(t.range, n, i), this._debugBackgroundTokens?.acceptEdit(t.range, n, i);
            }
            this._debugBackgroundStates?.acceptChanges(e.changes), this._tokenizer && this._tokenizer.store.acceptChanges(e.changes), this._defaultBackgroundTokenizer?.handleChanges();
          }
        }
        setTokens(e) {
          const {
            changes: t
          } = this._tokens.setMultilineTokens(e, this._textModel);
          return t.length > 0 && this._onDidChangeTokens.fire({
            semanticTokensApplied: !1,
            ranges: t
          }), {
            changes: t
          };
        }
        refreshAllVisibleLineTokens() {
          const e = Zl.joinMany([...this._attachedViewStates].map(([t, n]) => n.lineRanges));
          this.refreshRanges(e);
        }
        refreshRanges(e) {
          for (const t of e) this.refreshRange(t.startLineNumber, t.endLineNumberExclusive - 1);
        }
        refreshRange(e, t) {
          if (!this._tokenizer) return;
          e = Math.max(1, Math.min(this._textModel.getLineCount(), e)), t = Math.min(this._textModel.getLineCount(), t);
          const n = new LBt(),
            {
              heuristicTokens: i
            } = this._tokenizer.tokenizeHeuristically(n, e, t),
            r = this.setTokens(n.finalize());
          if (i) for (const s of r.changes) this._backgroundTokenizer.value?.requestTokens(s.fromLineNumber, s.toLineNumber + 1);
          this._defaultBackgroundTokenizer?.checkFinished();
        }
        forceTokenization(e) {
          const t = new LBt();
          this._tokenizer?.updateTokensUntilLine(t, e), this.setTokens(t.finalize()), this._defaultBackgroundTokenizer?.checkFinished();
        }
        hasAccurateTokensForLine(e) {
          return this._tokenizer ? this._tokenizer.hasAccurateTokensForLine(e) : !0;
        }
        isCheapToTokenize(e) {
          return this._tokenizer ? this._tokenizer.isCheapToTokenize(e) : !0;
        }
        getLineTokens(e) {
          const t = this._textModel.getLineContent(e),
            n = this._tokens.getTokens(this._textModel.getLanguageId(), e - 1, t);
          if (this._debugBackgroundTokens && this._debugBackgroundStates && this._tokenizer && this._debugBackgroundStates.getFirstInvalidEndStateLineNumberOrMax() > e && this._tokenizer.store.getFirstInvalidEndStateLineNumberOrMax() > e) {
            const i = this._debugBackgroundTokens.getTokens(this._textModel.getLanguageId(), e - 1, t);
            !n.equals(i) && this._debugBackgroundTokenizer.value?.reportMismatchingTokens && this._debugBackgroundTokenizer.value.reportMismatchingTokens(e);
          }
          return n;
        }
        getTokenTypeIfInsertingCharacter(e, t, n) {
          if (!this._tokenizer) return 0;
          const i = this._textModel.validatePosition(new Yn(e, t));
          return this.forceTokenization(i.lineNumber), this._tokenizer.getTokenTypeIfInsertingCharacter(i, n);
        }
        tokenizeLinesAt(e, t) {
          return this._tokenizer ? (this.forceTokenization(e), this._tokenizer.tokenizeLinesAt(e, t)) : null;
        }
        get hasTokens() {
          return this._tokens.hasTokens;
        }
      };
    }
  }),
  J9e,
  Zzc,
  e6e,
  Jas,
  Qzc,
  Jzc,
  eKc,
  xyn,
  ecs,
  Ayn,
  yft = W({
    "textModelEvents.js"() {
      "use strict";

      I(), J9e = (e => (e[e.Flush = 1] = "Flush", e[e.LineChanged = 2] = "LineChanged", e[e.LinesDeleted = 3] = "LinesDeleted", e[e.LinesInserted = 4] = "LinesInserted", e[e.EOLChanged = 5] = "EOLChanged", e))(J9e || {}), Zzc = class {
        constructor() {
          this.changeType = 1;
        }
      }, e6e = class iPr {
        constructor(t, n, i, r, s) {
          this.ownerId = t, this.lineNumber = n, this.column = i, this.options = r, this.order = s;
        }
        static applyInjectedText(t, n) {
          if (!n || n.length === 0) return t;
          let i = "",
            r = 0;
          for (const s of n) i += t.substring(r, s.column - 1), r = s.column - 1, i += s.options.content;
          return i += t.substring(r), i;
        }
        static fromDecorations(t) {
          const n = [];
          for (const i of t) i.options.before && i.options.before.content.length > 0 && n.push(new iPr(i.ownerId, i.range.startLineNumber, i.range.startColumn, i.options.before, i.options.before.order ?? 0)), i.options.after && i.options.after.content.length > 0 && n.push(new iPr(i.ownerId, i.range.endLineNumber, i.range.endColumn, i.options.after, i.options.after.order ?? 1));
          return n.sort((i, r) => i.lineNumber === r.lineNumber ? i.column === r.column ? i.order - r.order : i.column - r.column : i.lineNumber - r.lineNumber), n;
        }
        withText(t) {
          return new iPr(this.ownerId, this.lineNumber, this.column, {
            ...this.options,
            content: t
          }, this.order);
        }
      }, Jas = class {
        constructor(e, t, n) {
          this.changeType = 2, this.lineNumber = e, this.detail = t, this.injectedText = n;
        }
      }, Qzc = class {
        constructor(e, t) {
          this.changeType = 3, this.fromLineNumber = e, this.toLineNumber = t;
        }
      }, Jzc = class {
        constructor(e, t, n, i) {
          this.changeType = 4, this.injectedTexts = i, this.fromLineNumber = e, this.toLineNumber = t, this.detail = n;
        }
      }, eKc = class {
        constructor() {
          this.changeType = 5;
        }
      }, xyn = class XKm {
        constructor(t, n, i, r) {
          this.changes = t, this.versionId = n, this.isUndoing = i, this.isRedoing = r, this.resultingSelection = null;
        }
        containsEvent(t) {
          for (let n = 0, i = this.changes.length; n < i; n++) if (this.changes[n].changeType === t) return !0;
          return !1;
        }
        static merge(t, n) {
          const i = [].concat(t.changes).concat(n.changes),
            r = n.versionId,
            s = t.isUndoing || n.isUndoing,
            o = t.isRedoing || n.isRedoing;
          return new XKm(i, r, s, o);
        }
      }, ecs = class {
        constructor(e) {
          this.changes = e;
        }
      }, Ayn = class j4a {
        constructor(t, n) {
          this.rawContentChangedEvent = t, this.contentChangedEvent = n;
        }
        merge(t) {
          const n = xyn.merge(this.rawContentChangedEvent, t.rawContentChangedEvent),
            i = j4a._mergeChangeEvents(this.contentChangedEvent, t.contentChangedEvent);
          return new j4a(n, i);
        }
        static _mergeChangeEvents(t, n) {
          const i = [].concat(t.changes).concat(n.changes),
            r = n.eol,
            s = n.versionId,
            o = t.isUndoing || n.isUndoing,
            a = t.isRedoing || n.isRedoing,
            c = t.isFlush || n.isFlush,
            l = t.isEolChange && n.isEolChange;
          return {
            changes: i,
            eol: r,
            isEolChange: l,
            versionId: s,
            isUndoing: o,
            isRedoing: a,
            isFlush: c
          };
        }
      };
    }
  }),
  qP,
  tcs,
  Ryn,
  Myn,
  Dyn,
  Sft,
  zP = W({
    "undoRedo.js"() {
      "use strict";

      I(), nt(), qP = vn("undoRedoService"), tcs = class {
        constructor(e, t) {
          this.resource = e, this.elements = t;
        }
      }, Ryn = class ZKm {
        constructor() {
          this.id = ZKm._ID++, this.order = 1;
        }
        nextOrder() {
          return this.id === 0 ? 0 : this.order++;
        }
      }, Ryn._ID = 0, Ryn.None = new Ryn(), Myn = Ryn, Dyn = class QKm {
        constructor() {
          this.id = QKm._ID++, this.order = 1;
        }
        nextOrder() {
          return this.id === 0 ? 0 : this.order++;
        }
      }, Dyn._ID = 0, Dyn.None = new Dyn(), Sft = Dyn;
    }
  });
function zYe() {
  return Nyn;
}
function tKc() {
  return BBt;
}
function ncs(e) {
  UBt = e;
}
function Jwi(e) {
  rCi = e;
}
function ics(e) {
  $Bt = e;
}
function nKc(e) {
  const t = String(e),
    n = t.length - 1;
  return vS.context.id + (n ? String.fromCharCode(96 + n) : "") + t;
}
function kft(e) {
  vS.context = e;
}
function oGg() {
  return {
    ...vS.context,
    id: vS.getNextContextId(),
    count: 0
  };
}
function kD(e, t) {
  const n = h1,
    i = _S,
    r = e.length === 0,
    s = t === void 0 ? i : t,
    o = r ? hcs : {
      owned: null,
      cleanups: null,
      context: s ? s.context : null,
      owner: s
    },
    a = r ? e : () => e(() => yr(() => t6e(o)));
  _S = o, h1 = null;
  try {
    return hse(a, !0);
  } finally {
    h1 = n, _S = i;
  }
}
function $t(e, t) {
  t = t ? Object.assign({}, Oyn, t) : Oyn;
  const n = {
      value: e,
      observers: null,
      observerSlots: null,
      comparator: t.equals || void 0
    },
    i = r => (typeof r == "function" && (Eh && Eh.running && Eh.sources.has(n) ? r = r(n.tValue) : r = r(n.value)), oKc(n, r));
  return [sKc.bind(n), i];
}
function rcs(e, t, n) {
  const i = OBt(e, t, !0, LY);
  Cft && Eh && Eh.running ? R5.push(i) : wft(i);
}
function Dn(e, t, n) {
  const i = OBt(e, t, !1, LY);
  Cft && Eh && Eh.running ? R5.push(i) : wft(i);
}
function sn(e, t, n) {
  dcs = hGg;
  const i = OBt(e, t, !1, LY),
    r = Eft && gk(Eft);
  r && (i.suspense = r), (!n || !n.render) && (i.user = !0), LU ? LU.push(i) : wft(i);
}
function He(e, t, n) {
  n = n ? Object.assign({}, Oyn, n) : Oyn;
  const i = OBt(e, t, !0, 0);
  return i.observers = null, i.observerSlots = null, i.comparator = n.equals || void 0, rCi && rCi(i), Cft && Eh && Eh.running ? (i.tState = LY, R5.push(i)) : wft(i), sKc.bind(i);
}
function aGg(e) {
  return e && typeof e == "object" && "then" in e;
}
function KYe(e, t, n) {
  let i, r, s;
  typeof t == "function" ? (i = e, r = t, s = n || {}) : (i = !0, r = e, s = t || {});
  let o = null,
    a = sCi,
    c = null,
    l = !1,
    u = !1,
    h = "initialValue" in s,
    p = typeof i == "function" && He(i);
  const g = new Set(),
    [f, v] = (s.storage || $t)(s.initialValue),
    [b, y] = $t(void 0),
    [w, E] = $t(void 0, {
      equals: !1
    }),
    [x, A] = $t(h ? "ready" : "unresolved");
  vS.context && (c = vS.getNextContextId(), s.ssrLoadFrom === "initial" ? a = s.initialValue : vS.load && vS.has(c) && (a = vS.load(c)));
  function M(H, B, G, j) {
    return o === H && (o = null, j !== void 0 && (h = !0), (H === a || B === a) && s.onHydrated && queueMicrotask(() => s.onHydrated(j, {
      value: B
    })), a = sCi, Eh && H && l ? (Eh.promises.delete(H), l = !1, hse(() => {
      Eh.running = !0, D(B, G);
    }, !1)) : D(B, G)), B;
  }
  function D(H, B) {
    hse(() => {
      B === void 0 && v(() => H), A(B !== void 0 ? "errored" : h ? "ready" : "unresolved"), y(B);
      for (const G of g.keys()) G.decrement();
      g.clear();
    }, !1);
  }
  function L() {
    const H = Eft && gk(Eft),
      B = f(),
      G = b();
    if (G !== void 0 && !o) throw G;
    return h1 && !h1.user && H && rcs(() => {
      w(), o && (H.resolved && Eh && l ? Eh.promises.add(o) : g.has(H) || (H.increment(), g.add(H)));
    }), B;
  }
  function O(H = !0) {
    if (H !== !1 && u) return;
    u = !1;
    const B = p ? p() : i;
    if (l = Eh && Eh.running, B == null || B === !1) {
      M(o, yr(f));
      return;
    }
    Eh && o && Eh.promises.delete(o);
    let G;
    const j = a !== sCi ? a : yr(() => {
      try {
        return r(B, {
          value: f(),
          refetching: H
        });
      } catch (q) {
        G = q;
      }
    });
    if (G !== void 0) {
      M(o, void 0, tCi(G), B);
      return;
    } else if (!aGg(j)) return M(o, j, void 0, B), j;
    return o = j, "v" in j ? (j.s === 1 ? M(o, j.v, void 0, B) : M(o, void 0, tCi(j.v), B), j) : (u = !0, queueMicrotask(() => u = !1), hse(() => {
      A(h ? "refreshing" : "pending"), E();
    }, !1), j.then(q => M(j, q, void 0, B), q => M(j, void 0, tCi(q), B)));
  }
  Object.defineProperties(L, {
    state: {
      get: () => x()
    },
    error: {
      get: () => b()
    },
    loading: {
      get() {
        const H = x();
        return H === "pending" || H === "refreshing";
      }
    },
    latest: {
      get() {
        if (!h) return L();
        const H = b();
        if (H && !o) throw H;
        return f();
      }
    }
  });
  let F = _S;
  return p ? rcs(() => (F = _S, O(!1))) : O(!1), [L, {
    refetch: H => PMe(F, () => O(H)),
    mutate: v
  }];
}
function PY(e, t = lcs, n) {
  const i = new Map(),
    r = OBt(s => {
      const o = e();
      for (const [a, c] of i.entries()) if (t(a, o) !== t(a, s)) for (const l of c.values()) l.state = LY, l.pure ? R5.push(l) : LU.push(l);
      return o;
    }, void 0, !0, LY);
  return wft(r), s => {
    const o = h1;
    if (o) {
      let a;
      (a = i.get(s)) ? a.add(o) : i.set(s, a = new Set([o])), Rn(() => {
        a.delete(o), !a.size && i.delete(s);
      });
    }
    return t(s, Eh && Eh.running && Eh.sources.has(r) ? r.tValue : r.value);
  };
}
function bh(e) {
  return hse(e, !1);
}
function yr(e) {
  if (!Tft && h1 === null) return e();
  const t = h1;
  h1 = null;
  try {
    return Tft ? Tft.untrack(e) : e();
  } finally {
    h1 = t;
  }
}
function xv(e, t, n) {
  const i = Array.isArray(e);
  let r,
    s = n && n.defer;
  return o => {
    let a;
    if (i) {
      a = Array(e.length);
      for (let l = 0; l < e.length; l++) a[l] = e[l]();
    } else a = e();
    if (s) return s = !1, o;
    const c = yr(() => t(a, r, o));
    return r = a, c;
  };
}
function il(e) {
  sn(() => yr(e));
}
function Rn(e) {
  return _S === null || (_S.cleanups === null ? _S.cleanups = [e] : _S.cleanups.push(e)), e;
}
function iKc(e, t) {
  HBt || (HBt = Symbol("error")), _S = OBt(void 0, void 0, !0), _S.context = {
    ..._S.context,
    [HBt]: [t]
  }, Eh && Eh.running && Eh.sources.add(_S);
  try {
    return e();
  } catch (n) {
    Lyn(n);
  } finally {
    _S = _S.owner;
  }
}
function scs() {
  return h1;
}
function DMe() {
  return _S;
}
function PMe(e, t) {
  const n = _S,
    i = h1;
  _S = e, h1 = null;
  try {
    return hse(t, !0);
  } catch (r) {
    Lyn(r);
  } finally {
    _S = n, h1 = i;
  }
}
function rKc(e) {
  if (Eh && Eh.running) return e(), Eh.done;
  const t = h1,
    n = _S;
  return Promise.resolve().then(() => {
    h1 = t, _S = n;
    let i;
    return (Cft || Eft) && (i = Eh || (Eh = {
      sources: new Set(),
      effects: [],
      promises: new Set(),
      disposed: new Set(),
      queue: new Set(),
      running: !0
    }), i.done || (i.done = new Promise(r => i.resolve = r)), i.running = !0), hse(e, !1), h1 = _S = null, i ? i.done : void 0;
  });
}
function cGg(e) {
  LU.push.apply(LU, e), e.length = 0;
}
function pR(e, t) {
  const n = Symbol("context");
  return {
    id: n,
    Provider: pGg(n),
    defaultValue: e
  };
}
function gk(e) {
  let t;
  return _S && _S.context && (t = _S.context[e.id]) !== void 0 ? t : e.defaultValue;
}
function YYe(e) {
  const t = He(e),
    n = He(() => ocs(t()));
  return n.toArray = () => {
    const i = n();
    return Array.isArray(i) ? i : i != null ? [i] : [];
  }, n;
}
function lGg() {
  return Eft || (Eft = pR());
}
function sKc() {
  const e = Eh && Eh.running;
  if (this.sources && (e ? this.tState : this.state)) if ((e ? this.tState : this.state) === LY) wft(this);else {
    const t = R5;
    R5 = null, hse(() => eCi(this), !1), R5 = t;
  }
  if (h1) {
    const t = this.observers ? this.observers.length : 0;
    h1.sources ? (h1.sources.push(this), h1.sourceSlots.push(t)) : (h1.sources = [this], h1.sourceSlots = [t]), this.observers ? (this.observers.push(h1), this.observerSlots.push(h1.sources.length - 1), Nyn++, h1.sources.length > BBt && (BBt = h1.sources.length), $Bt && $Bt(this, this.observers.length)) : (this.observers = [h1], this.observerSlots = [h1.sources.length - 1], Nyn++, h1.sources.length > BBt && (BBt = h1.sources.length), $Bt && $Bt(this, this.observers.length));
  }
  return e && Eh.sources.has(this) ? this.tValue : this.value;
}
function oKc(e, t, n) {
  let i = Eh && Eh.running && Eh.sources.has(e) ? e.tValue : e.value;
  if (!e.comparator || !e.comparator(i, t)) {
    if (UBt && n && UBt(e, !0, i, t), Eh) {
      const r = Eh.running;
      (r || !n && Eh.sources.has(e)) && (Eh.sources.add(e), e.tValue = t), r || (e.value = t);
    } else e.value = t;
    e.observers && e.observers.length && hse(() => {
      for (let r = 0; r < e.observers.length; r += 1) {
        const s = e.observers[r],
          o = Eh && Eh.running;
        o && Eh.disposed.has(s) || ((o ? !s.tState : !s.state) && (s.pure ? R5.push(s) : LU.push(s), s.observers && lKc(s)), o ? s.tState = LY : s.state = LY);
      }
      if (R5.length > 1e6) throw R5 = [], new Error();
    }, !1);
  } else UBt && n && UBt(e, !1, i, t);
  return t;
}
function wft(e) {
  if (!e.fn) return;
  t6e(e);
  const t = Fyn;
  aKc(e, Eh && Eh.running && Eh.sources.has(e) ? e.tValue : e.value, t), Eh && !Eh.running && Eh.sources.has(e) && queueMicrotask(() => {
    hse(() => {
      Eh && (Eh.running = !0), h1 = _S = e, aKc(e, e.tValue, t), h1 = _S = null;
    }, !1);
  });
}
function aKc(e, t, n) {
  let i;
  const r = _S,
    s = h1;
  h1 = _S = e;
  try {
    i = e.fn(t);
  } catch (o) {
    return e.pure && (Eh && Eh.running ? (e.tState = LY, e.tOwned && e.tOwned.forEach(t6e), e.tOwned = void 0) : (e.state = LY, e.owned && e.owned.forEach(t6e), e.owned = null)), e.updatedAt = n + 1, Lyn(o);
  } finally {
    h1 = s, _S = r;
  }
  (!e.updatedAt || e.updatedAt <= n) && (e.updatedAt != null && "observers" in e ? oKc(e, i, !0) : Eh && Eh.running && e.pure ? (Eh.sources.add(e), e.tValue = i) : e.value = i, e.updatedAt = n);
}
function OBt(e, t, n, i = LY, r) {
  const s = {
    fn: e,
    state: i,
    updatedAt: null,
    owned: null,
    sources: null,
    sourceSlots: null,
    cleanups: null,
    value: t,
    owner: _S,
    context: _S ? _S.context : null,
    pure: n
  };
  if (Eh && Eh.running && (s.state = 0, s.tState = i), _S === null || _S !== hcs && (Eh && Eh.running && _S.pure ? _S.tOwned ? _S.tOwned.push(s) : _S.tOwned = [s] : _S.owned ? _S.owned.push(s) : _S.owned = [s]), Tft && s.fn) {
    const [o, a] = $t(void 0, {
        equals: !1
      }),
      c = Tft.factory(s.fn, a);
    Rn(() => c.dispose());
    const l = () => rKc(a).then(() => u.dispose()),
      u = Tft.factory(s.fn, l);
    s.fn = h => (o(), Eh && Eh.running ? u.track(h) : c.track(h));
  }
  return s;
}
function Pyn(e) {
  const t = Eh && Eh.running;
  if ((t ? e.tState : e.state) === 0) return;
  if ((t ? e.tState : e.state) === WBt) return eCi(e);
  if (e.suspense && yr(e.suspense.inFallback)) return e.suspense.effects.push(e);
  const n = [e];
  for (; (e = e.owner) && (!e.updatedAt || e.updatedAt < Fyn);) {
    if (t && Eh.disposed.has(e)) return;
    (t ? e.tState : e.state) && n.push(e);
  }
  for (let i = n.length - 1; i >= 0; i--) {
    if (e = n[i], t) {
      let r = e,
        s = n[i + 1];
      for (; (r = r.owner) && r !== s;) if (Eh.disposed.has(r)) return;
    }
    if ((t ? e.tState : e.state) === LY) wft(e);else if ((t ? e.tState : e.state) === WBt) {
      const r = R5;
      R5 = null, hse(() => eCi(e, n[0]), !1), R5 = r;
    }
  }
}
function hse(e, t) {
  if (R5) return e();
  let n = !1;
  t || (R5 = []), LU ? n = !0 : LU = [], Fyn++;
  try {
    const i = e();
    return uGg(n), i;
  } catch (i) {
    n || (LU = null), R5 = null, Lyn(i);
  }
}
function uGg(e) {
  if (R5 && (Cft && Eh && Eh.running ? dGg(R5) : cKc(R5), R5 = null), e) return;
  let t;
  if (Eh) {
    if (!Eh.promises.size && !Eh.queue.size) {
      const i = Eh.sources,
        r = Eh.disposed;
      LU.push.apply(LU, Eh.effects), t = Eh.resolve;
      for (const s of LU) "tState" in s && (s.state = s.tState), delete s.tState;
      Eh = null, hse(() => {
        for (const s of r) t6e(s);
        for (const s of i) {
          if (s.value = s.tValue, s.owned) for (let o = 0, a = s.owned.length; o < a; o++) t6e(s.owned[o]);
          s.tOwned && (s.owned = s.tOwned), delete s.tValue, delete s.tOwned, s.tState = 0;
        }
        pcs(!1);
      }, !1);
    } else if (Eh.running) {
      Eh.running = !1, Eh.effects.push.apply(Eh.effects, LU), LU = null, pcs(!0);
      return;
    }
  }
  const n = LU;
  LU = null, n.length && hse(() => dcs(n), !1), t && t();
}
function cKc(e) {
  for (let t = 0; t < e.length; t++) Pyn(e[t]);
}
function dGg(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t],
      i = Eh.queue;
    i.has(n) || (i.add(n), Cft(() => {
      i.delete(n), hse(() => {
        Eh.running = !0, Pyn(n);
      }, !1), Eh && (Eh.running = !1);
    }));
  }
}
function hGg(e) {
  let t,
    n = 0;
  for (t = 0; t < e.length; t++) {
    const i = e[t];
    i.user ? e[n++] = i : Pyn(i);
  }
  if (vS.context) {
    if (vS.count) {
      vS.effects || (vS.effects = []), vS.effects.push(...e.slice(0, n));
      return;
    }
    kft();
  }
  for (vS.effects && (vS.done || !vS.count) && (e = [...vS.effects, ...e], n += vS.effects.length, delete vS.effects), t = 0; t < n; t++) Pyn(e[t]);
}
function eCi(e, t) {
  const n = Eh && Eh.running;
  n ? e.tState = 0 : e.state = 0;
  for (let i = 0; i < e.sources.length; i += 1) {
    const r = e.sources[i];
    if (r.sources) {
      const s = n ? r.tState : r.state;
      s === LY ? r !== t && (!r.updatedAt || r.updatedAt < Fyn) && Pyn(r) : s === WBt && eCi(r, t);
    }
  }
}
function lKc(e) {
  const t = Eh && Eh.running;
  for (let n = 0; n < e.observers.length; n += 1) {
    const i = e.observers[n];
    (t ? !i.tState : !i.state) && (t ? i.tState = WBt : i.state = WBt, i.pure ? R5.push(i) : LU.push(i), i.observers && lKc(i));
  }
}
function t6e(e) {
  let t;
  if (e.sources) for (; e.sources.length;) {
    const n = e.sources.pop(),
      i = e.sourceSlots.pop(),
      r = n.observers;
    if (r && r.length) {
      const s = r.pop(),
        o = n.observerSlots.pop();
      Nyn--, i < r.length && (s.sourceSlots[o] = i, r[i] = s, n.observerSlots[i] = o);
    }
  }
  if (e.tOwned) {
    for (t = e.tOwned.length - 1; t >= 0; t--) t6e(e.tOwned[t]);
    delete e.tOwned;
  }
  if (Eh && Eh.running && e.pure) uKc(e, !0);else if (e.owned) {
    for (t = e.owned.length - 1; t >= 0; t--) t6e(e.owned[t]);
    e.owned = null;
  }
  if (e.cleanups) {
    for (t = e.cleanups.length - 1; t >= 0; t--) e.cleanups[t]();
    e.cleanups = null;
  }
  Eh && Eh.running ? e.tState = 0 : e.state = 0;
}
function uKc(e, t) {
  if (t || (e.tState = 0, Eh.disposed.add(e)), e.owned) for (let n = 0; n < e.owned.length; n++) uKc(e.owned[n]);
}
function tCi(e) {
  return e instanceof Error ? e : new Error(typeof e == "string" ? e : "Unknown error", {
    cause: e
  });
}
function dKc(e, t, n) {
  try {
    for (const i of t) i(e);
  } catch (i) {
    Lyn(i, n && n.owner || null);
  }
}