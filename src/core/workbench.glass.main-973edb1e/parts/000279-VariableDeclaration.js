var TAr,
  EAr,
  M_n,
  PXo,
  wh1 = L({
    "tokenizationTextModelPart.js"() {
      "use strict";

      E(), T0(), Ri(), bi(), qt(), Ve(), o1t(), yD(), qc(), T7t(), Ey(), Vp(), vD(), vnh(), IXo(), AXo(), bh1(), TXo(), yh1(), Sh1(), kt(), TAr = [], EAr = !1, M_n = class extends nXo {
        constructor(t, e, n, i, r, s, o) {
          super(), this._textModel = t, this._bracketPairsTextModelPart = e, this._languageId = n, this._attachedViews = i, this._languageService = r, this._languageConfigurationService = s, this._instantiationService = o, this._semanticTokens = new lih(this._languageService.languageIdCodec), this._onDidChangeLanguage = this._register(new Ze()), this.onDidChangeLanguage = this._onDidChangeLanguage.event, this._onDidChangeLanguageConfiguration = this._register(new Ze()), this.onDidChangeLanguageConfiguration = this._onDidChangeLanguageConfiguration.event, this._onDidChangeTokens = this._register(new Ze()), this.onDidChangeTokens = this._onDidChangeTokens.event, this._tokensDisposables = this._register(new Pt()), this._register(sn.filter(Tnt.onDidChange, a => a.changedLanguages.includes(this._languageId))(() => {
            this.createPreferredTokenProvider();
          })), this.createPreferredTokenProvider();
        }
        createGrammarTokens() {
          return this._register(new PXo(this._languageService.languageIdCodec, this._textModel, () => this._languageId, this._attachedViews));
        }
        createTreeSitterTokens() {
          return this._register(this._instantiationService.createInstance(yli, this._languageService.languageIdCodec, this._textModel, () => this._languageId));
        }
        createTokens(t) {
          const e = this._tokens !== void 0;
          this._tokens?.dispose(), this._tokens = t ? this.createTreeSitterTokens() : this.createGrammarTokens(), this._tokensDisposables.clear(), this._tokensDisposables.add(this._tokens.onDidChangeTokens(n => {
            this._emitModelTokensChangedEvent(n);
          })), this._tokensDisposables.add(this._tokens.onDidChangeBackgroundTokenizationState(n => {
            this._bracketPairsTextModelPart.handleDidChangeBackgroundTokenizationState();
          })), e && this._tokens.resetTokenization();
        }
        createPreferredTokenProvider() {
          Tnt.get(this._languageId) ? this._tokens instanceof yli || this.createTokens(!0) : this._tokens instanceof PXo || this.createTokens(!1);
        }
        _hasListeners() {
          return this._onDidChangeLanguage.hasListeners() || this._onDidChangeLanguageConfiguration.hasListeners() || this._onDidChangeTokens.hasListeners();
        }
        handleLanguageConfigurationServiceChange(t) {
          t.affects(this._languageId) && this._onDidChangeLanguageConfiguration.fire({});
        }
        handleDidChangeContent(t) {
          if (t.isFlush) this._semanticTokens.flush();else if (!t.isEolChange) for (const e of t.changes) {
            const [n, i, r] = Jai(e);
            this._semanticTokens.acceptEdit(e.range, n, i, r, e.text.length > 0 ? e.text.charCodeAt(0) : li.Null);
          }
          this._tokens.handleDidChangeContent(t);
        }
        handleDidChangeAttached() {
          this._tokens.handleDidChangeAttached();
        }
        getLineTokens(t) {
          this.validateLineNumber(t);
          const e = this._tokens.getLineTokens(t);
          return this._semanticTokens.addSparseTokens(t, e);
        }
        _emitModelTokensChangedEvent(t) {
          this._textModel._isDisposing() || (this._bracketPairsTextModelPart.handleDidChangeTokens(t), this._onDidChangeTokens.fire(t));
        }
        validateLineNumber(t) {
          if (t < 1 || t > this._textModel.getLineCount()) throw new Ph("Illegal value for lineNumber");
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
        forceTokenization(t) {
          this.validateLineNumber(t), this._tokens.forceTokenization(t);
        }
        hasAccurateTokensForLine(t) {
          return this.validateLineNumber(t), this._tokens.hasAccurateTokensForLine(t);
        }
        isCheapToTokenize(t) {
          return this.validateLineNumber(t), this._tokens.isCheapToTokenize(t);
        }
        tokenizeIfCheap(t) {
          this.validateLineNumber(t), this._tokens.tokenizeIfCheap(t);
        }
        getTokenTypeIfInsertingCharacter(t, e, n) {
          return this._tokens.getTokenTypeIfInsertingCharacter(t, e, n);
        }
        tokenizeLinesAt(t, e) {
          return this._tokens.tokenizeLinesAt(t, e);
        }
        setSemanticTokens(t, e) {
          this._semanticTokens.set(t, e), this._emitModelTokensChangedEvent({
            semanticTokensApplied: t !== null,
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
        setPartialSemanticTokens(t, e) {
          if (this.hasCompleteSemanticTokens()) return;
          const n = this._textModel.validateRange(this._semanticTokens.setPartial(t, e));
          this._emitModelTokensChangedEvent({
            semanticTokensApplied: !0,
            ranges: [{
              fromLineNumber: n.startLineNumber,
              toLineNumber: n.endLineNumber
            }]
          });
        }
        getWordAtPosition(t) {
          this.assertNotDisposed();
          const e = this._textModel.validatePosition(t),
            n = this._textModel.getLineContent(e.lineNumber),
            i = this.getLineTokens(e.lineNumber),
            r = i.findTokenIndexAtOffset(e.column - 1),
            [s, o] = M_n._findLanguageBoundaries(i, r),
            a = hai(e.column, this.getLanguageConfiguration(i.getLanguageId(r)).getWordDefinition(), n.substring(s, o), s);
          if (a && a.startColumn <= t.column && t.column <= a.endColumn) return a;
          if (r > 0 && s === e.column - 1) {
            const [l, c] = M_n._findLanguageBoundaries(i, r - 1),
              u = hai(e.column, this.getLanguageConfiguration(i.getLanguageId(r - 1)).getWordDefinition(), n.substring(l, c), l);
            if (u && u.startColumn <= t.column && t.column <= u.endColumn) return u;
          }
          return null;
        }
        getLanguageConfiguration(t) {
          return this._languageConfigurationService.getLanguageConfiguration(t);
        }
        static _findLanguageBoundaries(t, e) {
          const n = t.getLanguageId(e);
          let i = 0;
          for (let s = e; s >= 0 && t.getLanguageId(s) === n; s--) i = t.getStartOffset(s);
          let r = t.getLineContent().length;
          for (let s = e, o = t.getCount(); s < o && t.getLanguageId(s) === n; s++) r = t.getEndOffset(s);
          return [i, r];
        }
        getWordUntilPosition(t) {
          const e = this.getWordAtPosition(t);
          return e ? {
            word: e.word.substr(0, t.column - e.startColumn),
            startColumn: e.startColumn,
            endColumn: t.column
          } : {
            word: "",
            startColumn: t.column,
            endColumn: t.column
          };
        }
        getWordsUntilPosition(t) {
          this.assertNotDisposed();
          const e = [],
            n = this._textModel.validatePosition(t),
            i = this.getLineTokens(n.lineNumber),
            r = i.findTokenIndexAtOffset(n.column - 1);
          for (let s = 0; s < r; s++) e.push({
            startLineNumber: n.lineNumber,
            endLineNumber: n.lineNumber,
            startColumn: i.getStartOffset(s),
            endColumn: i.getEndOffset(s)
          });
          return e;
        }
        getLanguageId() {
          return this._languageId;
        }
        getLanguageIdAtPosition(t, e) {
          const n = this._textModel.validatePosition(new rr(t, e)),
            i = this.getLineTokens(n.lineNumber);
          return i.getLanguageId(i.findTokenIndexAtOffset(n.column - 1));
        }
        setLanguageId(t, e = "api") {
          if (this._languageId === t) return;
          const n = {
            oldLanguage: this._languageId,
            newLanguage: t,
            source: e
          };
          this._languageId = t, this._bracketPairsTextModelPart.handleDidChangeLanguage(n), this._tokens.resetTokenization(), this.createPreferredTokenProvider(), this._onDidChangeLanguage.fire(n), this._onDidChangeLanguageConfiguration.fire({});
        }
      }, M_n = Ae([F(4, Dh), F(5, yA), F(6, _n)], M_n), PXo = class extends xXo {
        constructor(t, e, n, i) {
          super(t, e, n), this._tokenizer = null, this._backgroundTokenizationState = 1, this._onDidChangeBackgroundTokenizationState = this._register(new Ze()), this.onDidChangeBackgroundTokenizationState = this._onDidChangeBackgroundTokenizationState.event, this._defaultBackgroundTokenizer = null, this._backgroundTokenizer = this._register(new ei()), this._tokens = new RXo(this._languageIdCodec), this._debugBackgroundTokenizer = this._register(new ei()), this._attachedViewStates = this._register(new ua()), this._refreshScheduled = !1, this._register(HI.onDidChange(r => {
            const s = this.getLanguageId();
            if (r.changedLanguages.indexOf(s) === -1) {
              r.changedColorMap && !this._tokenizer && HI.getOrCreate(s);
              return;
            }
            this.resetTokenization();
          })), this.resetTokenization(), this._register(i.onDidChangeVisibleRanges(({
            view: r,
            state: s
          }) => {
            if (s) {
              let o = this._attachedViewStates.get(r);
              o || (o = new tih(() => this.refreshRanges(o.lineRanges)), this._attachedViewStates.set(r, o)), o.handleStateChange(s);
            } else this._attachedViewStates.deleteAndDispose(r);
          }));
        }
        _scheduleRefreshAllVisibleLineTokens() {
          this._refreshScheduled || (this._refreshScheduled = !0, kh1(() => {
            this._refreshScheduled = !1, this._textModel.isDisposed() || this.refreshAllVisibleLineTokens();
          }));
        }
        resetTokenization(t = !0) {
          this._tokens.flush(), this._debugBackgroundTokens?.flush(), this._debugBackgroundStates && (this._debugBackgroundStates = new wAr(this._textModel.getLineCount())), t && this._onDidChangeTokens.fire({
            semanticTokensApplied: !1,
            ranges: [{
              fromLineNumber: 1,
              toLineNumber: this._textModel.getLineCount()
            }]
          });
          const e = () => {
              if (this._textModel.isTooLargeForTokenization()) return [null, null];
              const r = HI.get(this.getLanguageId());
              if (!r) return [null, null];
              let s;
              try {
                s = r.getInitialState();
              } catch (o) {
                return Sr(o), [null, null];
              }
              return [r, s];
            },
            [n, i] = e();
          if (n && i ? this._tokenizer = new Xnh(this._textModel.getLineCount(), n, this._textModel, this._languageIdCodec) : this._tokenizer = null, this._backgroundTokenizer.clear(), this._defaultBackgroundTokenizer = null, this._tokenizer) {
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
            n && n.createBackgroundTokenizer && !n.backgroundTokenizerShouldOnlyVerifyTokens && (this._backgroundTokenizer.value = n.createBackgroundTokenizer(this._textModel, r)), !this._backgroundTokenizer.value && !this._textModel.isTooLargeForTokenization() && (this._backgroundTokenizer.value = this._defaultBackgroundTokenizer = new Znh(this._tokenizer, r), this._defaultBackgroundTokenizer.handleChanges()), n?.backgroundTokenizerShouldOnlyVerifyTokens && n.createBackgroundTokenizer ? (this._debugBackgroundTokens = new RXo(this._languageIdCodec), this._debugBackgroundStates = new wAr(this._textModel.getLineCount()), this._debugBackgroundTokenizer.clear(), this._debugBackgroundTokenizer.value = n.createBackgroundTokenizer(this._textModel, {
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
        handleDidChangeContent(t) {
          if (t.isFlush) this.resetTokenization(!1);else if (!t.isEolChange) {
            for (const e of t.changes) {
              const [n, i] = Jai(e);
              this._tokens.acceptEdit(e.range, n, i), this._debugBackgroundTokens?.acceptEdit(e.range, n, i);
            }
            this._debugBackgroundStates?.acceptChanges(t.changes), this._tokenizer && this._tokenizer.store.acceptChanges(t.changes), this._defaultBackgroundTokenizer?.handleChanges();
          }
        }
        setTokens(t) {
          const {
            changes: e
          } = this._tokens.setMultilineTokens(t, this._textModel);
          return e.length > 0 && this._onDidChangeTokens.fire({
            semanticTokensApplied: !1,
            ranges: e
          }), {
            changes: e
          };
        }
        refreshAllVisibleLineTokens() {
          const t = md.joinMany([...this._attachedViewStates].map(([e, n]) => n.lineRanges));
          this.refreshRanges(t);
        }
        refreshRanges(t) {
          for (const e of t) this.refreshRange(e.startLineNumber, e.endLineNumberExclusive - 1);
        }
        refreshRange(t, e) {
          if (!this._tokenizer) return;
          t = Math.max(1, Math.min(this._textModel.getLineCount(), t)), e = Math.min(this._textModel.getLineCount(), e);
          const n = new P_n(),
            {
              heuristicTokens: i
            } = this._tokenizer.tokenizeHeuristically(n, t, e),
            r = this.setTokens(n.finalize());
          if (i) for (const s of r.changes) this._backgroundTokenizer.value?.requestTokens(s.fromLineNumber, s.toLineNumber + 1);
          this._defaultBackgroundTokenizer?.checkFinished();
        }
        forceTokenization(t) {
          const e = new P_n();
          this._tokenizer?.updateTokensUntilLine(e, t), this.setTokens(e.finalize()), this._defaultBackgroundTokenizer?.checkFinished();
        }
        hasAccurateTokensForLine(t) {
          return this._tokenizer ? this._tokenizer.hasAccurateTokensForLine(t) : !0;
        }
        isCheapToTokenize(t) {
          return this._tokenizer ? this._tokenizer.isCheapToTokenize(t) : !0;
        }
        getLineTokens(t) {
          const e = this._textModel.getLineContent(t),
            n = this._tokens.getTokens(this._textModel.getLanguageId(), t - 1, e);
          if (this._debugBackgroundTokens && this._debugBackgroundStates && this._tokenizer && this._debugBackgroundStates.getFirstInvalidEndStateLineNumberOrMax() > t && this._tokenizer.store.getFirstInvalidEndStateLineNumberOrMax() > t) {
            const i = this._debugBackgroundTokens.getTokens(this._textModel.getLanguageId(), t - 1, e);
            !n.equals(i) && this._debugBackgroundTokenizer.value?.reportMismatchingTokens && this._debugBackgroundTokenizer.value.reportMismatchingTokens(t);
          }
          return n;
        }
        getTokenTypeIfInsertingCharacter(t, e, n) {
          if (!this._tokenizer) return 0;
          const i = this._textModel.validatePosition(new rr(t, e));
          return this.forceTokenization(i.lineNumber), this._tokenizer.getTokenTypeIfInsertingCharacter(i, n);
        }
        tokenizeLinesAt(t, e) {
          return this._tokenizer ? (this.forceTokenization(t), this._tokenizer.tokenizeLinesAt(t, e)) : null;
        }
        get hasTokens() {
          return this._tokens.hasTokens;
        }
      };
    }
  }),
  xnt,
  cih,
  Ant,
  MXo,
  uih,
  dih,
  hih,
  Sli,
  DXo,
  kli,
  Q7t = L({
    "textModelEvents.js"() {
      "use strict";

      E(), xnt = (t => (t[t.Flush = 1] = "Flush", t[t.LineChanged = 2] = "LineChanged", t[t.LinesDeleted = 3] = "LinesDeleted", t[t.LinesInserted = 4] = "LinesInserted", t[t.EOLChanged = 5] = "EOLChanged", t))(xnt || {}), cih = class {
        constructor() {
          this.changeType = 1;
        }
      }, Ant = class Kro {
        constructor(e, n, i, r, s) {
          this.ownerId = e, this.lineNumber = n, this.column = i, this.options = r, this.order = s;
        }
        static applyInjectedText(e, n) {
          if (!n || n.length === 0) return e;
          let i = "",
            r = 0;
          for (const s of n) i += e.substring(r, s.column - 1), r = s.column - 1, i += s.options.content;
          return i += e.substring(r), i;
        }
        static fromDecorations(e) {
          const n = [];
          for (const i of e) i.options.before && i.options.before.content.length > 0 && n.push(new Kro(i.ownerId, i.range.startLineNumber, i.range.startColumn, i.options.before, i.options.before.order ?? 0)), i.options.after && i.options.after.content.length > 0 && n.push(new Kro(i.ownerId, i.range.endLineNumber, i.range.endColumn, i.options.after, i.options.after.order ?? 1));
          return n.sort((i, r) => i.lineNumber === r.lineNumber ? i.column === r.column ? i.order - r.order : i.column - r.column : i.lineNumber - r.lineNumber), n;
        }
        withText(e) {
          return new Kro(this.ownerId, this.lineNumber, this.column, {
            ...this.options,
            content: e
          }, this.order);
        }
      }, MXo = class {
        constructor(t, e, n) {
          this.changeType = 2, this.lineNumber = t, this.detail = e, this.injectedText = n;
        }
      }, uih = class {
        constructor(t, e) {
          this.changeType = 3, this.fromLineNumber = t, this.toLineNumber = e;
        }
      }, dih = class {
        constructor(t, e, n, i) {
          this.changeType = 4, this.injectedTexts = i, this.fromLineNumber = t, this.toLineNumber = e, this.detail = n;
        }
      }, hih = class {
        constructor() {
          this.changeType = 5;
        }
      }, Sli = class dcy {
        constructor(e, n, i, r) {
          this.changes = e, this.versionId = n, this.isUndoing = i, this.isRedoing = r, this.resultingSelection = null;
        }
        containsEvent(e) {
          for (let n = 0, i = this.changes.length; n < i; n++) if (this.changes[n].changeType === e) return !0;
          return !1;
        }
        static merge(e, n) {
          const i = [].concat(e.changes).concat(n.changes),
            r = n.versionId,
            s = e.isUndoing || n.isUndoing,
            o = e.isRedoing || n.isRedoing;
          return new dcy(i, r, s, o);
        }
      }, DXo = class {
        constructor(t) {
          this.changes = t;
        }
      }, kli = class Mgu {
        constructor(e, n) {
          this.rawContentChangedEvent = e, this.contentChangedEvent = n;
        }
        merge(e) {
          const n = Sli.merge(this.rawContentChangedEvent, e.rawContentChangedEvent),
            i = Mgu._mergeChangeEvents(this.contentChangedEvent, e.contentChangedEvent);
          return new Mgu(n, i);
        }
        static _mergeChangeEvents(e, n) {
          const i = [].concat(e.changes).concat(n.changes),
            r = n.eol,
            s = n.versionId,
            o = e.isUndoing || n.isUndoing,
            a = e.isRedoing || n.isRedoing,
            l = e.isFlush || n.isFlush,
            c = e.isEolChange && n.isEolChange;
          return {
            changes: i,
            eol: r,
            isEolChange: c,
            versionId: s,
            isUndoing: o,
            isRedoing: a,
            isFlush: l
          };
        }
      };
    }
  }),
  N8,
  NXo,
  wli,
  Cli,
  Tli,
  b1t,
  rB = L({
    "undoRedo.js"() {
      "use strict";

      E(), kt(), N8 = Qn("undoRedoService"), NXo = class {
        constructor(t, e) {
          this.resource = t, this.elements = e;
        }
      }, wli = class hcy {
        constructor() {
          this.id = hcy._ID++, this.order = 1;
        }
        nextOrder() {
          return this.id === 0 ? 0 : this.order++;
        }
      }, wli._ID = 0, wli.None = new wli(), Cli = wli, Tli = class pcy {
        constructor() {
          this.id = pcy._ID++, this.order = 1;
        }
        nextOrder() {
          return this.id === 0 ? 0 : this.order++;
        }
      }, Tli._ID = 0, Tli.None = new Tli(), b1t = Tli;
    }
  });
function pih(t) {
  let e = t[IAe];
  if (!e && (Object.defineProperty(t, IAe, {
    value: e = new Proxy(t, gih)
  }), !Array.isArray(t))) {
    const n = Object.keys(t),
      i = Object.getOwnPropertyDescriptors(t);
    for (let r = 0, s = n.length; r < s; r++) {
      const o = n[r];
      i[o].get && Object.defineProperty(t, o, {
        enumerable: i[o].enumerable,
        get: i[o].get.bind(e)
      });
    }
  }
  return e;
}
function mHe(t) {
  let e;
  return t != null && typeof t == "object" && (t[IAe] || !(e = Object.getPrototypeOf(t)) || e === Object.prototype || Array.isArray(t));
}
function Jc(t, e = new Set()) {
  let n, i, r, s;
  if (n = t != null && t[xli]) return n;
  if (!mHe(t) || e.has(t)) return t;
  if (Array.isArray(t)) {
    Object.isFrozen(t) ? t = t.slice(0) : e.add(t);
    for (let o = 0, a = t.length; o < a; o++) r = t[o], (i = Jc(r, e)) !== r && (t[o] = i);
  } else {
    Object.isFrozen(t) ? t = Object.assign({}, t) : e.add(t);
    const o = Object.keys(t),
      a = Object.getOwnPropertyDescriptors(t);
    for (let l = 0, c = o.length; l < c; l++) s = o[l], !a[s].get && (r = t[s], (i = Jc(r, e)) !== r && (t[s] = i));
  }
  return t;
}
function IAr(t, e) {
  let n = t[e];
  return n || Object.defineProperty(t, e, {
    value: n = Object.create(null)
  }), n;
}
function Eli(t, e, n) {
  if (t[e]) return t[e];
  const [i, r] = Yt(n, {
    equals: !1,
    internal: !0
  });
  return i.$ = r, t[e] = i;
}
function Ch1(t, e) {
  const n = Reflect.getOwnPropertyDescriptor(t, e);
  return !n || n.get || !n.configurable || e === IAe || e === Z7t || (delete n.value, delete n.writable, n.get = () => t[IAe][e]), n;
}
function mih(t) {
  AFo() && Eli(IAr(t, Z7t), LXo)();
}
function Th1(t) {
  return mih(t), Reflect.ownKeys(t);
}
function Bve(t, e, n, i = !1) {
  if (!i && t[e] === n) return;
  const r = t[e],
    s = t.length;
  n === void 0 ? (delete t[e], t[fHe] && t[fHe][e] && r !== void 0 && t[fHe][e].$()) : (t[e] = n, t[fHe] && t[fHe][e] && r === void 0 && t[fHe][e].$());
  let o = IAr(t, Z7t),
    a;
  if ((a = Eli(o, e, r)) && a.$(() => n), Array.isArray(t) && t.length !== s) {
    for (let l = t.length; l < s; l++) (a = o[l]) && a.$();
    (a = Eli(o, "length", s)) && a.$(t.length);
  }
  (a = o[LXo]) && a.$();
}
function fih(t, e) {
  const n = Object.keys(e);
  for (let i = 0; i < n.length; i += 1) {
    const r = n[i];
    Bve(t, r, e[r]);
  }
}
function Eh1(t, e) {
  if (typeof e == "function" && (e = e(t)), e = Jc(e), Array.isArray(e)) {
    if (t === e) return;
    let n = 0,
      i = e.length;
    for (; n < i; n++) {
      const r = e[n];
      t[n] !== r && Bve(t, n, r);
    }
    Bve(t, "length", i);
  } else fih(t, e);
}
function Ili(t, e, n = []) {
  let i,
    r = t;
  if (e.length > 1) {
    i = e.shift();
    const o = typeof i,
      a = Array.isArray(t);
    if (Array.isArray(i)) {
      for (let l = 0; l < i.length; l++) Ili(t, [i[l]].concat(e), n);
      return;
    } else if (a && o === "function") {
      for (let l = 0; l < t.length; l++) i(t[l], l) && Ili(t, [l].concat(e), n);
      return;
    } else if (a && o === "object") {
      const {
        from: l = 0,
        to: c = t.length - 1,
        by: u = 1
      } = i;
      for (let d = l; d <= c; d += u) Ili(t, [d].concat(e), n);
      return;
    } else if (e.length > 1) {
      Ili(t[i], e, [i].concat(n));
      return;
    }
    r = t[i], n = [i].concat(n);
  }
  let s = e[0];
  typeof s == "function" && (s = s(r, n), s === r) || i === void 0 && s == null || (s = Jc(s), i === void 0 || mHe(r) && mHe(s) && !Array.isArray(s) ? fih(r, s) : Bve(t, i, s));
}
function m0e(...[t, e]) {
  const n = Jc(t || {}),
    i = Array.isArray(n),
    r = pih(n);
  function s(...o) {
    Am(() => {
      i && o.length === 1 ? Eh1(n, o[0]) : Ili(n, o);
    });
  }
  return [r, s];
}
function D_n(t, e, n, i, r) {
  const s = e[n];
  if (t === s) return;
  const o = Array.isArray(t);
  if (n !== AAr && (!mHe(t) || !mHe(s) || o !== Array.isArray(s) || r && t[r] !== s[r])) {
    Bve(e, n, t);
    return;
  }
  if (o) {
    if (t.length && s.length && (!i || r && t[0] && t[0][r] != null)) {
      let c, u, d, h, p, f, g, _;
      for (d = 0, h = Math.min(s.length, t.length); d < h && (s[d] === t[d] || r && s[d] && t[d] && s[d][r] === t[d][r]); d++) D_n(t[d], s, d, i, r);
      const b = new Array(t.length),
        y = new Map();
      for (h = s.length - 1, p = t.length - 1; h >= d && p >= d && (s[h] === t[p] || r && s[h] && t[p] && s[h][r] === t[p][r]); h--, p--) b[p] = s[h];
      if (d > p || d > h) {
        for (u = d; u <= p; u++) Bve(s, u, t[u]);
        for (; u < t.length; u++) Bve(s, u, b[u]), D_n(t[u], s, u, i, r);
        s.length > t.length && Bve(s, "length", t.length);
        return;
      }
      for (g = new Array(p + 1), u = p; u >= d; u--) f = t[u], _ = r && f ? f[r] : f, c = y.get(_), g[u] = c === void 0 ? -1 : c, y.set(_, u);
      for (c = d; c <= h; c++) f = s[c], _ = r && f ? f[r] : f, u = y.get(_), u !== void 0 && u !== -1 && (b[u] = s[c], u = g[u], y.set(_, u));
      for (u = d; u < t.length; u++) u in b ? (Bve(s, u, b[u]), D_n(t[u], s, u, i, r)) : Bve(s, u, t[u]);
    } else for (let c = 0, u = t.length; c < u; c++) D_n(t[c], s, c, i, r);
    s.length > t.length && Bve(s, "length", t.length);
    return;
  }
  const a = Object.keys(t);
  for (let c = 0, u = a.length; c < u; c++) D_n(t[a[c]], s, a[c], i, r);
  const l = Object.keys(s);
  for (let c = 0, u = l.length; c < u; c++) t[l[c]] === void 0 && Bve(s, l[c], void 0);
}
function xAr(t, e = {}) {
  const {
      merge: n,
      key: i = "id"
    } = e,
    r = Jc(t);
  return s => {
    if (!mHe(s) || !mHe(r)) return r;
    const o = D_n(r, {
      [AAr]: s
    }, AAr, n, i);
    return o === void 0 ? s : o;
  };
}
function N_n(t) {
  return e => {
    if (mHe(e)) {
      let n;
      (n = Ali.get(e)) || Ali.set(e, n = new Proxy(e, OXo)), t(n);
    }
    return e;
  };
}
var xli,
  Z7t,
  fHe,
  LXo,
  gih,
  AAr,
  Ali,
  OXo,
  D1 = L({
    "store.js"() {
      E(), _i(), xli = Symbol("store-raw"), Z7t = Symbol("store-node"), fHe = Symbol("store-has"), LXo = Symbol("store-self"), gih = {
        get(t, e, n) {
          if (e === xli) return t;
          if (e === IAe) return n;
          if (e === g4) return mih(t), n;
          const i = IAr(t, Z7t),
            r = i[e];
          let s = r ? r() : t[e];
          if (e === Z7t || e === fHe || e === "__proto__") return s;
          if (!r) {
            const o = Object.getOwnPropertyDescriptor(t, e);
            AFo() && (typeof s != "function" || t.hasOwnProperty(e)) && !(o && o.get) && (s = Eli(i, e, s)());
          }
          return mHe(s) ? pih(s) : s;
        },
        has(t, e) {
          return e === xli || e === IAe || e === g4 || e === Z7t || e === fHe || e === "__proto__" ? !0 : (AFo() && Eli(IAr(t, fHe), e)(), e in t);
        },
        set() {
          return !0;
        },
        deleteProperty() {
          return !0;
        },
        ownKeys: Th1,
        getOwnPropertyDescriptor: Ch1
      }, AAr = Symbol("store-root"), Ali = new WeakMap(), OXo = {
        get(t, e) {
          if (e === xli) return t;
          const n = t[e];
          let i;
          return mHe(n) ? Ali.get(n) || (Ali.set(n, i = new Proxy(n, OXo)), i) : n;
        },
        set(t, e, n) {
          return Bve(t, e, Jc(n)), !0;
        },
        deleteProperty(t, e) {
          return Bve(t, e, void 0, !0), !0;
        }
      };
    }
  });
function Rli(t) {
  const e = new I_n();
  return e.acceptChunk(t), e.finish();
}
function FXo(t) {
  return new Promise((e, n) => {
    const i = new I_n();
    let r = !1;
    Zet(t, {
      onData: s => {
        i.acceptChunk(typeof s == "string" ? s : s.toString());
      },
      onError: s => {
        r || (r = !0, n(s));
      },
      onEnd: () => {
        r || (r = !0, e(i.finish()));
      }
    });
  });
}
function BXo(t) {
  const e = new I_n();
  let n;
  for (; typeof (n = t.read()) == "string";) e.acceptChunk(n);
  return e.finish();
}
function RAr(t, e) {
  let n;
  return typeof t == "string" ? n = Rli(t) : Pd1(t) ? n = BXo(t) : n = t, n.create(e);
}
function UXo(t) {
  let e = 0;
  for (const n of t) if (n === " " || n === "	") e++;else break;
  return e;
}
function jXo(t) {
  return !!(t.options.overviewRuler && t.options.overviewRuler.color);
}
function Ih1(t) {
  return !!t.after || !!t.before;
}
function PAr(t) {
  return !!t.options.after || !!t.options.before;
}
function gHe(t) {
  return t.replace(/[^a-z0-9\-_]/gi, " ");
}
function vih(t) {
  return t instanceof eg ? t : eg.createDynamic(t);
}