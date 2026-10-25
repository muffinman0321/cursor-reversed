var Xqo = class S3e {
  async provideSelectionRanges(t, n) {
    const i = [];
    for (const r of n) {
      const s = [];
      i.push(s);
      const o = new Map();
      await new Promise(a => S3e._bracketsRightYield(a, 0, t, r, o)), await new Promise(a => S3e._bracketsLeftYield(a, 0, t, r, o, s));
    }
    return i;
  }
  static _bracketsRightYield(t, n, i, r, s) {
    const o = new Map(),
      a = Date.now();
    for (;;) {
      if (n >= S3e._maxRounds) {
        t();
        break;
      }
      if (!r) {
        t();
        break;
      }
      const c = i.bracketPairs.findNextBracket(r);
      if (!c) {
        t();
        break;
      }
      if (Date.now() - a > S3e._maxDuration) {
        setTimeout(() => S3e._bracketsRightYield(t, n + 1, i, r, s));
        break;
      }
      if (c.bracketInfo.isOpeningBracket) {
        const u = c.bracketInfo.bracketText,
          h = o.has(u) ? o.get(u) : 0;
        o.set(u, h + 1);
      } else {
        const u = c.bracketInfo.getOpeningBrackets()[0].bracketText;
        let h = o.has(u) ? o.get(u) : 0;
        if (h -= 1, o.set(u, Math.max(0, h)), h < 0) {
          let p = s.get(u);
          p || (p = new hA(), s.set(u, p)), p.push(c.range);
        }
      }
      r = c.range.getEndPosition();
    }
  }
  static _bracketsLeftYield(t, n, i, r, s, o) {
    const a = new Map(),
      c = Date.now();
    for (;;) {
      if (n >= S3e._maxRounds && s.size === 0) {
        t();
        break;
      }
      if (!r) {
        t();
        break;
      }
      const l = i.bracketPairs.findPrevBracket(r);
      if (!l) {
        t();
        break;
      }
      if (Date.now() - c > S3e._maxDuration) {
        setTimeout(() => S3e._bracketsLeftYield(t, n + 1, i, r, s, o));
        break;
      }
      if (l.bracketInfo.isOpeningBracket) {
        const h = l.bracketInfo.bracketText;
        let p = a.has(h) ? a.get(h) : 0;
        if (p -= 1, a.set(h, Math.max(0, p)), p < 0) {
          const g = s.get(h);
          if (g) {
            const f = g.shift();
            g.size === 0 && s.delete(h);
            const v = _t.fromPositions(l.range.getEndPosition(), f.getStartPosition()),
              b = _t.fromPositions(l.range.getStartPosition(), f.getEndPosition());
            o.push({
              range: v
            }), o.push({
              range: b
            }), S3e._addBracketLeading(i, b, o);
          }
        }
      } else {
        const h = l.bracketInfo.getOpeningBrackets()[0].bracketText,
          p = a.has(h) ? a.get(h) : 0;
        a.set(h, p + 1);
      }
      r = l.range.getStartPosition();
    }
  }
  static _addBracketLeading(t, n, i) {
    if (n.startLineNumber === n.endLineNumber) return;
    const r = n.startLineNumber,
      s = t.getLineFirstNonWhitespaceColumn(r);
    s !== 0 && s !== n.startColumn && (i.push({
      range: _t.fromPositions(new Yn(r, s), n.getEndPosition())
    }), i.push({
      range: _t.fromPositions(new Yn(r, 1), n.getEndPosition())
    }));
    const o = r - 1;
    if (o > 0) {
      const a = t.getLineFirstNonWhitespaceColumn(o);
      a === n.startColumn && a !== t.getLineLastNonWhitespaceColumn(o) && (i.push({
        range: _t.fromPositions(new Yn(o, a), n.getEndPosition())
      }), i.push({
        range: _t.fromPositions(new Yn(o, 1), n.getEndPosition())
      }));
    }
  }
};
Xqo._maxDuration = 30, Xqo._maxRounds = 2;
var FDp = Xqo,
  Zqo = class ePt {
    static async create(t, n) {
      if (!n.getOption(123).localityBonus || !n.hasModel()) return ePt.None;
      const i = n.getModel(),
        r = n.getPosition();
      if (!t.canComputeWordRanges(i.uri)) return ePt.None;
      const [s] = await new FDp().provideSelectionRanges(i, [r]);
      if (s.length === 0) return ePt.None;
      const o = await t.computeWordRanges(i.uri, s[0].range);
      if (!o) return ePt.None;
      const a = i.getWordUntilPosition(r);
      return delete o[a.word], new class extends ePt {
        distance(c, l) {
          if (!r.equals(n.getPosition())) return 0;
          if (l.kind === 17) return 2 << 20;
          const u = typeof l.label == "string" ? l.label : l.label.label,
            h = o[u];
          if (zbi(h)) return 2 << 20;
          const p = V5e(h, _t.fromPositions(c), _t.compareRangesUsingStarts),
            g = p >= 0 ? h[p] : h[Math.max(0, ~p - 1)];
          let f = s.length;
          for (const v of s) {
            if (!_t.containsRange(v.range, g)) break;
            f -= 1;
          }
          return f;
        }
      }();
    }
  };
Zqo.None = new class extends Zqo {
  distance() {
    return 0;
  }
}();
var BDp = Zqo;
Lp(), Sn(), dn(), Xn(), ap(), I(), br(), jy(), Ky(), Ls();
var UDp = class {
    constructor(e, t) {
      this.leadingLineContent = e, this.characterCountDelta = t;
    }
  },
  $Dp = class Qan {
    constructor(t, n, i, r, s, o, a = w5t.default, c = void 0) {
      this.clipboardText = c, this._snippetCompareFn = Qan._compareCompletionItems, this._items = t, this._column = n, this._wordDistance = r, this._options = s, this._refilterKind = 1, this._lineContext = i, this._fuzzyScoreOptions = a, o === "top" ? this._snippetCompareFn = Qan._compareCompletionItemsSnippetsUp : o === "bottom" && (this._snippetCompareFn = Qan._compareCompletionItemsSnippetsDown);
    }
    get lineContext() {
      return this._lineContext;
    }
    set lineContext(t) {
      (this._lineContext.leadingLineContent !== t.leadingLineContent || this._lineContext.characterCountDelta !== t.characterCountDelta) && (this._refilterKind = this._lineContext.characterCountDelta < t.characterCountDelta && this._filteredItems ? 2 : 1, this._lineContext = t);
    }
    get items() {
      return this._ensureCachedState(), this._filteredItems;
    }
    getItemsByProvider() {
      return this._ensureCachedState(), this._itemsByProvider;
    }
    getIncompleteProvider() {
      this._ensureCachedState();
      const t = new Set();
      for (const [n, i] of this.getItemsByProvider()) i.length > 0 && i[0].container.incomplete && t.add(n);
      return t;
    }
    get stats() {
      return this._ensureCachedState(), this._stats;
    }
    _ensureCachedState() {
      this._refilterKind !== 0 && this._createCachedState();
    }
    _createCachedState() {
      this._itemsByProvider = new Map();
      const t = [],
        {
          leadingLineContent: n,
          characterCountDelta: i
        } = this._lineContext;
      let r = "",
        s = "";
      const o = this._refilterKind === 1 ? this._items : this._filteredItems,
        a = [],
        c = !this._options.filterGraceful || o.length > 2e3 ? l6e : oJc;
      for (let l = 0; l < o.length; l++) {
        const u = o[l];
        if (u.isInvalid) continue;
        const h = this._itemsByProvider.get(u.provider);
        h ? h.push(u) : this._itemsByProvider.set(u.provider, [u]);
        const p = u.position.column - u.editStart.column,
          g = p + i - (u.position.column - this._column);
        if (r.length !== g && (r = g === 0 ? "" : n.slice(-g), s = r.toLowerCase()), u.word = r, g === 0) u.score = LV.Default;else {
          let f = 0;
          for (; f < p;) {
            const v = r.charCodeAt(f);
            if (v === Cn.Space || v === Cn.Tab) f += 1;else break;
          }
          if (f >= g) u.score = LV.Default;else if (typeof u.completion.filterText == "string") {
            const v = c(r, s, f, u.completion.filterText, u.filterTextLow, 0, this._fuzzyScoreOptions);
            if (!v) continue;
            Ufe(u.completion.filterText, u.textLabel) === 0 ? u.score = v : (u.score = cqg(r, s, f, u.textLabel, u.labelLow, 0), u.score[0] = v[0]);
          } else {
            const v = c(r, s, f, u.textLabel, u.labelLow, 0, this._fuzzyScoreOptions);
            if (!v) continue;
            u.score = v;
          }
        }
        u.idx = l, u.distance = this._wordDistance.distance(u.position, u.completion), a.push(u), t.push(u.textLabel.length);
      }
      this._filteredItems = a.sort(this._snippetCompareFn), this._refilterKind = 0, this._stats = {
        pLabelLen: t.length ? Vbi(t.length - .85, t, (l, u) => l - u) : 0
      };
    }
    static _compareCompletionItems(t, n) {
      return t.score[0] > n.score[0] ? -1 : t.score[0] < n.score[0] ? 1 : t.distance < n.distance ? -1 : t.distance > n.distance ? 1 : t.idx < n.idx ? -1 : t.idx > n.idx ? 1 : 0;
    }
    static _compareCompletionItemsSnippetsDown(t, n) {
      if (t.completion.kind !== n.completion.kind) {
        if (t.completion.kind === 27) return 1;
        if (n.completion.kind === 27) return -1;
      }
      return Qan._compareCompletionItems(t, n);
    }
    static _compareCompletionItemsSnippetsUp(t, n) {
      if (t.completion.kind !== n.completion.kind) {
        if (t.completion.kind === 27) return -1;
        if (n.completion.kind === 27) return 1;
      }
      return Qan._compareCompletionItems(t, n);
    }
  };
Ih(), Ky(), Ir(), tf(), fv(), cgt();
var PIt = class {
  static shouldAutoTrigger(e) {
    if (!e.hasModel()) return !1;
    const t = e.getModel(),
      n = e.getPosition();
    t.tokenization.tokenizeIfCheap(n.lineNumber);
    const i = t.getWordAtPosition(n);
    return !(!i || i.endColumn !== n.column && i.startColumn + 1 !== n.column || !isNaN(Number(i.word)));
  }
  constructor(e, t, n) {
    this.leadingLineContent = e.getLineContent(t.lineNumber).substr(0, t.column - 1), this.leadingWord = e.getWordUntilPosition(t), this.lineNumber = t.lineNumber, this.column = t.column, this.triggerOptions = n;
  }
};
function dIb(e, t, n) {
  if (!t.getContextKeyValue(Xb.inlineSuggestionVisible.key)) return !0;
  const i = t.getContextKeyValue(Xb.suppressSuggestions.key);
  return i !== void 0 ? !i : !e.getOption(64).suppressSuggestions;
}
function hIb(e, t, n) {
  if (!t.getContextKeyValue("inlineSuggestionVisible")) return !0;
  const i = t.getContextKeyValue(Xb.suppressSuggestions.key);
  return i !== void 0 ? !i : !e.getOption(64).suppressSuggestions;
}
var vHn = class {
  constructor(e, t, n, i, r, s, o, a, c) {
    this._editor = e, this._editorWorkerService = t, this._clipboardService = n, this._telemetryService = i, this._logService = r, this._contextKeyService = s, this._configurationService = o, this._languageFeaturesService = a, this._envService = c, this._toDispose = new We(), this._triggerCharacterListener = new We(), this._triggerQuickSuggest = new IE(), this._triggerState = void 0, this._completionDisposables = new We(), this._onDidCancel = new be(), this._onDidTrigger = new be(), this._onDidSuggest = new be(), this.onDidCancel = this._onDidCancel.event, this.onDidTrigger = this._onDidTrigger.event, this.onDidSuggest = this._onDidSuggest.event, this._currentSelection = this._editor.getSelection() || new Ja(1, 1, 1, 1), this._toDispose.add(this._editor.onDidChangeModel(() => {
      this._updateTriggerCharacters(), this.cancel();
    })), this._toDispose.add(this._editor.onDidChangeModelLanguage(() => {
      this._updateTriggerCharacters(), this.cancel();
    })), this._toDispose.add(this._editor.onDidChangeConfiguration(() => {
      this._updateTriggerCharacters();
    })), this._toDispose.add(this._languageFeaturesService.completionProvider.onDidChange(() => {
      this._updateTriggerCharacters(), this._updateActiveSuggestSession();
    }));
    let l = !1;
    this._toDispose.add(this._editor.onDidCompositionStart(() => {
      l = !0;
    })), this._toDispose.add(this._editor.onDidCompositionEnd(() => {
      l = !1, this._onCompositionEnd();
    })), this._toDispose.add(this._editor.onDidChangeCursorSelection(u => {
      l || this._onCursorChange(u);
    })), this._toDispose.add(this._editor.onDidChangeModelContent(() => {
      !l && this._triggerState !== void 0 && this._refilterCompletionItems();
    })), this._updateTriggerCharacters();
  }
  dispose() {
    Oo(this._triggerCharacterListener), Oo([this._onDidCancel, this._onDidSuggest, this._onDidTrigger, this._triggerQuickSuggest]), this._toDispose.dispose(), this._completionDisposables.dispose(), this.cancel();
  }
  _updateTriggerCharacters() {
    if (this._triggerCharacterListener.clear(), this._editor.getOption(96) || !this._editor.hasModel() || !this._editor.getOption(126)) return;
    const e = new Map();
    for (const n of this._languageFeaturesService.completionProvider.all(this._editor.getModel())) for (const i of n.triggerCharacters || []) {
      let r = e.get(i);
      if (!r) {
        r = new Set();
        const s = pDp();
        s && r.add(s), e.set(i, r);
      }
      r.add(n);
    }
    const t = n => {
      if (!hIb(this._editor, this._contextKeyService, this._configurationService) || PIt.shouldAutoTrigger(this._editor)) return;
      if (!n) {
        const s = this._editor.getPosition();
        n = this._editor.getModel().getLineContent(s.lineNumber).substr(0, s.column - 1);
      }
      let i = "";
      egt(n.charCodeAt(n.length - 1)) ? jO(n.charCodeAt(n.length - 2)) && (i = n.substr(n.length - 2)) : i = n.charAt(n.length - 1);
      const r = e.get(i);
      if (r) {
        const s = new Map();
        if (this._completionModel) for (const [o, a] of this._completionModel.getItemsByProvider()) r.has(o) || s.set(o, a);
        this.trigger({
          auto: !0,
          triggerKind: 1,
          triggerCharacter: i,
          retrigger: !!this._completionModel,
          clipboardText: this._completionModel?.clipboardText,
          completionOptions: {
            providerFilter: r,
            providerItemsToReuse: s
          }
        });
      }
    };
    this._triggerCharacterListener.add(this._editor.onDidType(t)), this._triggerCharacterListener.add(this._editor.onDidCompositionEnd(() => t()));
  }
  get state() {
    return this._triggerState ? this._triggerState.auto ? 2 : 1 : 0;
  }
  cancel(e = !1) {
    this._triggerState !== void 0 && (this._triggerQuickSuggest.cancel(), this._requestToken?.cancel(), this._requestToken = void 0, this._triggerState = void 0, this._completionModel = void 0, this._context = void 0, this._onDidCancel.fire({
      retrigger: e
    }));
  }
  clear() {
    this._completionDisposables.clear();
  }
  _updateActiveSuggestSession() {
    this._triggerState !== void 0 && (!this._editor.hasModel() || !this._languageFeaturesService.completionProvider.has(this._editor.getModel()) ? this.cancel() : this.trigger({
      auto: this._triggerState.auto,
      retrigger: !0
    }));
  }
  _onCursorChange(e) {
    if (!this._editor.hasModel()) return;
    const t = this._currentSelection;
    if (this._currentSelection = this._editor.getSelection(), !e.selection.isEmpty() || e.reason !== 0 && e.reason !== 3 || e.source !== "keyboard" && e.source !== "deleteLeft") {
      this.cancel();
      return;
    }
    this._triggerState === void 0 && e.reason === 0 ? (t.containsRange(this._currentSelection) || t.getEndPosition().isBeforeOrEqual(this._currentSelection.getPosition())) && this._doTriggerQuickSuggest() : this._triggerState !== void 0 && e.reason === 3 && this._refilterCompletionItems();
  }
  _onCompositionEnd() {
    this._triggerState === void 0 ? this._doTriggerQuickSuggest() : this._refilterCompletionItems();
  }
  _doTriggerQuickSuggest() {
    EQt.isAllOff(this._editor.getOption(94)) || this._editor.getOption(123).snippetsPreventQuickSuggestions && Ew.get(this._editor)?.isInSnippet() || (this.cancel(), this._triggerQuickSuggest.cancelAndSet(() => {
      if (this._triggerState !== void 0 || !PIt.shouldAutoTrigger(this._editor) || !this._editor.hasModel() || !this._editor.hasWidgetFocus()) return;
      const e = this._editor.getModel(),
        t = this._editor.getPosition(),
        n = this._editor.getOption(94);
      if (!EQt.isAllOff(n)) {
        if (!EQt.isAllOn(n)) {
          e.tokenization.tokenizeIfCheap(t.lineNumber);
          const i = e.tokenization.getLineTokens(t.lineNumber),
            r = i.getStandardTokenType(i.findTokenIndexAtOffset(Math.max(t.column - 1 - 1, 0)));
          if (EQt.valueFor(n, r) !== "on") return;
        }
        dIb(this._editor, this._contextKeyService, this._configurationService) && this._languageFeaturesService.completionProvider.has(e) && this.trigger({
          auto: !0
        });
      }
    }, this._editor.getOption(95)));
  }
  _refilterCompletionItems() {
    Pm(this._editor.hasModel()), Pm(this._triggerState !== void 0);
    const e = this._editor.getModel(),
      t = this._editor.getPosition(),
      n = new PIt(e, t, {
        ...this._triggerState,
        refilter: !0
      });
    this._onNewContext(n);
  }
  trigger(e) {
    if (!this._editor.hasModel()) return;
    const t = this._editor.getModel(),
      n = new PIt(t, this._editor.getPosition(), e);
    this.cancel(e.retrigger), this._triggerState = e, this._onDidTrigger.fire({
      auto: e.auto,
      shy: e.shy ?? !1,
      position: this._editor.getPosition()
    }), this._context = n;
    let i = {
      triggerKind: e.triggerKind ?? 0
    };
    e.triggerCharacter && (i = {
      triggerKind: 1,
      triggerCharacter: e.triggerCharacter
    }), this._requestToken = new So();
    const r = this._editor.getOption(117);
    let s = 1;
    switch (r) {
      case "top":
        s = 0;
        break;
      case "bottom":
        s = 2;
        break;
    }
    const {
        itemKind: o,
        showDeprecated: a
      } = vHn.createSuggestFilter(this._editor),
      c = new Ogr(s, e.completionOptions?.kindFilter ?? o, e.completionOptions?.providerFilter, e.completionOptions?.providerItemsToReuse, a),
      l = BDp.create(this._editorWorkerService, this._editor),
      u = this._editor.getPosition(),
      h = this._requestToken.token,
      p = Vfe(GT("suggest.provideSuggestionItems"), async () => Bgr(this._languageFeaturesService.completionProvider, t, u, c, i, h));
    Promise.all([p, l]).then(async ([g, f]) => {
      if (this._requestToken?.dispose(), !this._editor.hasModel()) {
        g.disposable.dispose();
        return;
      }
      let v = e?.clipboardText;
      if (!v && g.needsClipboard && (v = await this._clipboardService.readText()), this._triggerState === void 0) {
        g.disposable.dispose();
        return;
      }
      const b = this._editor.getModel(),
        y = new PIt(b, this._editor.getPosition(), e),
        w = {
          ...w5t.default,
          firstMatchCanBeWeak: !this._editor.getOption(123).matchOnWordStartOnly
        };
      if (this._completionModel = new $Dp(g.items, this._context.column, {
        leadingLineContent: y.leadingLineContent,
        characterCountDelta: y.column - this._context.column
      }, f, this._editor.getOption(123), this._editor.getOption(117), w, v), this._completionDisposables.add(g.disposable), this._onNewContext(y), this._reportDurationsTelemetry(g.durations), !this._envService.isBuilt || this._envService.isExtensionDevelopment) for (const E of g.items) E.isInvalid && this._logService.warn(`[suggest] did IGNORE invalid completion item from ${E.provider._debugDisplayName}`, E.completion);
    }).catch(Vr);
  }
  _reportDurationsTelemetry(e) {
    Math.random() > 1e-4 || setTimeout(() => {
      this._logService.debug("suggest.durations.json", e);
    });
  }
  static createSuggestFilter(e) {
    const t = new Set();
    e.getOption(117) === "none" && t.add(27);
    const i = e.getOption(123);
    return i.showMethods || t.add(0), i.showFunctions || t.add(1), i.showConstructors || t.add(2), i.showFields || t.add(3), i.showVariables || t.add(4), i.showClasses || t.add(5), i.showStructs || t.add(6), i.showInterfaces || t.add(7), i.showModules || t.add(8), i.showProperties || t.add(9), i.showEvents || t.add(10), i.showOperators || t.add(11), i.showUnits || t.add(12), i.showValues || t.add(13), i.showConstants || t.add(14), i.showEnums || t.add(15), i.showEnumMembers || t.add(16), i.showKeywords || t.add(17), i.showWords || t.add(18), i.showColors || t.add(19), i.showFiles || t.add(20), i.showReferences || t.add(21), i.showColors || t.add(22), i.showFolders || t.add(23), i.showTypeParameters || t.add(24), i.showSnippets || t.add(27), i.showUsers || t.add(25), i.showIssues || t.add(26), {
      itemKind: t,
      showDeprecated: i.showDeprecated
    };
  }
  _onNewContext(e) {
    if (this._context) {
      if (e.lineNumber !== this._context.lineNumber) {
        this.cancel();
        return;
      }
      if (M0(e.leadingLineContent) !== M0(this._context.leadingLineContent)) {
        this.cancel();
        return;
      }
      if (e.column < this._context.column) {
        e.leadingWord.word ? this.trigger({
          auto: this._context.triggerOptions.auto,
          retrigger: !0
        }) : this.cancel();
        return;
      }
      if (this._completionModel) {
        if (e.leadingWord.word.length !== 0 && e.leadingWord.startColumn > this._context.leadingWord.startColumn) {
          if (PIt.shouldAutoTrigger(this._editor) && this._context) {
            const n = this._completionModel.getItemsByProvider();
            this.trigger({
              auto: this._context.triggerOptions.auto,
              retrigger: !0,
              clipboardText: this._completionModel.clipboardText,
              completionOptions: {
                providerItemsToReuse: n
              }
            });
          }
          return;
        }
        if (e.column > this._context.column && this._completionModel.getIncompleteProvider().size > 0 && e.leadingWord.word.length !== 0) {
          const t = new Map(),
            n = new Set();
          for (const [i, r] of this._completionModel.getItemsByProvider()) r.length > 0 && r[0].container.incomplete ? n.add(i) : t.set(i, r);
          this.trigger({
            auto: this._context.triggerOptions.auto,
            triggerKind: 2,
            retrigger: !0,
            clipboardText: this._completionModel.clipboardText,
            completionOptions: {
              providerFilter: n,
              providerItemsToReuse: t
            }
          });
        } else {
          const t = this._completionModel.lineContext;
          let n = !1;
          if (this._completionModel.lineContext = {
            leadingLineContent: e.leadingLineContent,
            characterCountDelta: e.column - this._context.column
          }, this._completionModel.items.length === 0) {
            const i = PIt.shouldAutoTrigger(this._editor);
            if (!this._context) {
              this.cancel();
              return;
            }
            if (i && this._context.leadingWord.endColumn < e.leadingWord.startColumn) {
              this.trigger({
                auto: this._context.triggerOptions.auto,
                retrigger: !0
              });
              return;
            }
            if (this._context.triggerOptions.auto) {
              this.cancel();
              return;
            } else if (this._completionModel.lineContext = t, n = this._completionModel.items.length > 0, n && e.leadingWord.word.length === 0) {
              this.cancel();
              return;
            }
          }
          this._onDidSuggest.fire({
            completionModel: this._completionModel,
            triggerOptions: e.triggerOptions,
            isFrozen: n
          });
        }
      }
    }
  }
};
vHn = re([C(1, ZC), C(2, Fu), C(3, jh), C(4, Gn), C(5, Tn), C(6, qt), C(7, sl), C(8, rv)], vHn), I(), we();
var HDp = class YZm {
  constructor(t, n) {
    this._disposables = new We(), this._lastOvertyped = [], this._locked = !1, this._disposables.add(t.onWillType(() => {
      if (this._locked || !t.hasModel()) return;
      const i = t.getSelections(),
        r = i.length;
      let s = !1;
      for (let a = 0; a < r; a++) if (!i[a].isEmpty()) {
        s = !0;
        break;
      }
      if (!s) {
        this._lastOvertyped.length !== 0 && (this._lastOvertyped.length = 0);
        return;
      }
      this._lastOvertyped = [];
      const o = t.getModel();
      for (let a = 0; a < r; a++) {
        const c = i[a];
        if (o.getValueLengthInRange(c) > YZm._maxSelectionLength) return;
        this._lastOvertyped[a] = {
          value: o.getValueInRange(c),
          multiline: c.startLineNumber !== c.endLineNumber
        };
      }
    })), this._disposables.add(n.onDidTrigger(i => {
      this._locked = !0;
    })), this._disposables.add(n.onDidCancel(i => {
      this._locked = !1;
    }));
  }
  getLastOvertypedInfo(t) {
    if (t >= 0 && t < this._lastOvertyped.length) return this._lastOvertyped[t];
  }
  dispose() {
    this._disposables.dispose();
  }
};
HDp._maxSelectionLength = 51200;
var pIb = HDp;
I(), Jt(), NV(), gn(), ii(), Ct(), we(), mA(), Ls(), E$(), I(), Jt(), tg(), we(), mm(), ni(), dn(), nt();
var _Hn = class {
  constructor(e, t, n, i, r) {
    this._menuId = t, this._menuService = i, this._contextKeyService = r, this._menuDisposables = new We(), this.element = Ze(e, ze(".suggest-status-bar"));
    const s = o => o instanceof iv ? n.createInstance(lnl, o, {
      useComma: !0
    }) : void 0;
    this._leftActions = new pm(this.element, {
      actionViewItemProvider: s
    }), this._rightActions = new pm(this.element, {
      actionViewItemProvider: s
    }), this._leftActions.domNode.classList.add("left"), this._rightActions.domNode.classList.add("right");
  }
  dispose() {
    this._menuDisposables.dispose(), this._leftActions.dispose(), this._rightActions.dispose(), this.element.remove();
  }
  show() {
    const e = this._menuService.createMenu(this._menuId, this._contextKeyService),
      t = () => {
        const n = [],
          i = [];
        for (const [r, s] of e.getActions()) r === "left" ? n.push(...s) : i.push(...s);
        this._leftActions.clear(), this._leftActions.push(n), this._rightActions.clear(), this._rightActions.push(i);
      };
    this._menuDisposables.add(e.onDidChange(() => t())), this._menuDisposables.add(e);
  }
  hide() {
    this._menuDisposables.clear();
  }
};
_Hn = re([C(2, wt), C(3, hu), C(4, Tn)], _Hn), ut(), dn(), nt(), Vn(), oc(), yC(), us(), okn(), I(), Jt(), kx(), Si(), Ar(), Ct(), kg(), we(), P5(), okn(), ut(), nt();
function Qqo(e) {
  return !!e && !!(e.completion.documentation || e.completion.detail && e.completion.detail !== e.completion.label);
}
var Jqo = class {
  constructor(e, t) {
    this._editor = e, this._onDidClose = new be(), this.onDidClose = this._onDidClose.event, this._onDidChangeContents = new be(), this.onDidChangeContents = this._onDidChangeContents.event, this._disposables = new We(), this._renderDisposeable = new We(), this._borderWidth = 1, this._size = new Pc(330, 0), this.domNode = ze(".suggest-details"), this.domNode.classList.add("no-docs"), this._markdownRenderer = t.createInstance(b2, {
      editor: e
    }), this._body = ze(".body"), this._scrollbar = new JO(this._body, {
      alwaysConsumeMouseWheel: !0
    }), Ze(this.domNode, this._scrollbar.getDomNode()), this._disposables.add(this._scrollbar), this._header = Ze(this._body, ze(".header")), this._close = Ze(this._header, ze("span" + Ft.asCSSSelector(Oe.close))), this._close.title = k(1624, null), this._close.role = "button", this._close.tabIndex = -1, this._type = Ze(this._header, ze("p.type")), this._docs = Ze(this._body, ze("p.docs")), this._configureFont(), this._disposables.add(this._editor.onDidChangeConfiguration(n => {
      n.hasChanged(52) && this._configureFont();
    }));
  }
  dispose() {
    this._disposables.dispose(), this._renderDisposeable.dispose(), this._onDidClose.dispose(), this._onDidChangeContents.dispose();
  }
  _configureFont() {
    const e = this._editor.getOptions(),
      t = e.get(52),
      n = t.getMassagedFontFamily(),
      i = e.get(124) || t.fontSize,
      r = e.get(125) || t.lineHeight,
      s = t.fontWeight,
      o = `${i}px`,
      a = `${r}px`;
    this.domNode.style.fontSize = o, this.domNode.style.lineHeight = `${r / i}`, this.domNode.style.fontWeight = s, this.domNode.style.fontFeatureSettings = t.fontFeatureSettings, this._type.style.fontFamily = n, this._close.style.height = a, this._close.style.width = a;
  }
  getLayoutInfo() {
    const e = this._editor.getOption(125) || this._editor.getOption(52).lineHeight,
      t = this._borderWidth,
      n = t * 2;
    return {
      lineHeight: e,
      borderWidth: t,
      borderHeight: n,
      verticalPadding: 22,
      horizontalPadding: 14
    };
  }
  renderLoading() {
    this._type.textContent = k(1625, null), this._docs.textContent = "", this.domNode.classList.remove("no-docs", "no-type"), this.layout(this.size.width, this.getLayoutInfo().lineHeight * 2), this._onDidChangeContents.fire(this);
  }
  renderItem(e, t) {
    this._renderDisposeable.clear();
    let {
      detail: n,
      documentation: i
    } = e.completion;
    if (t) {
      let r = "";
      r += `score: ${e.score[0]}
`, r += `prefix: ${e.word ?? "(no prefix)"}
`, r += `word: ${e.completion.filterText ? e.completion.filterText + " (filterText)" : e.textLabel}
`, r += `distance: ${e.distance} (localityBonus-setting)
`, r += `index: ${e.idx}, based on ${e.completion.sortText && `sortText: "${e.completion.sortText}"` || "label"}
`, r += `commit_chars: ${e.completion.commitCharacters?.join("")}
`, i = new Lc().appendCodeblock("empty", r), n = `Provider: ${e.provider._debugDisplayName}`;
    }
    if (!t && !Qqo(e)) {
      this.clearContents();
      return;
    }
    if (this.domNode.classList.remove("no-docs", "no-type"), n) {
      const r = n.length > 1e5 ? `${n.substr(0, 1e5)}\u2026` : n;
      this._type.textContent = r, this._type.title = r, Jg(this._type), this._type.classList.toggle("auto-wrap", !/\r?\n^\s+/gmi.test(r));
    } else Hd(this._type), this._type.title = "", xp(this._type), this.domNode.classList.add("no-type");
    if (Hd(this._docs), typeof i == "string") this._docs.classList.remove("markdown-docs"), this._docs.textContent = i;else if (i) {
      this._docs.classList.add("markdown-docs"), Hd(this._docs);
      const r = this._markdownRenderer.render(i, {
        asyncRenderCallback: () => {
          this.layout(this._size.width, this._type.clientHeight + this._docs.clientHeight), this._onDidChangeContents.fire(this);
        }
      });
      this._docs.appendChild(r.element), this._renderDisposeable.add(r);
    }
    this.domNode.classList.toggle("detail-and-doc", !!n && !!i), this.domNode.style.userSelect = "text", this.domNode.tabIndex = -1, this._close.onmousedown = r => {
      r.preventDefault(), r.stopPropagation();
    }, this._close.onclick = r => {
      r.preventDefault(), r.stopPropagation(), this._onDidClose.fire();
    }, this._body.scrollTop = 0, this.layout(this._size.width, this._type.clientHeight + this._docs.clientHeight), this._onDidChangeContents.fire(this);
  }
  clearContents() {
    this.domNode.classList.add("no-docs"), this._type.textContent = "", this._docs.textContent = "";
  }
  get isEmpty() {
    return this.domNode.classList.contains("no-docs");
  }
  get size() {
    return this._size;
  }
  layout(e, t) {
    const n = new Pc(e, t);
    Pc.equals(n, this._size) || (this._size = n, y3t(this.domNode, e, t)), this._scrollbar.scanDomNode();
  }
  scrollDown(e = 8) {
    this._body.scrollTop += e;
  }
  scrollUp(e = 8) {
    this._body.scrollTop -= e;
  }
  scrollTop() {
    this._body.scrollTop = 0;
  }
  scrollBottom() {
    this._body.scrollTop = this._body.scrollHeight;
  }
  pageDown() {
    this.scrollDown(80);
  }
  pageUp() {
    this.scrollUp(80);
  }
  set borderWidth(e) {
    this._borderWidth = e;
  }
  get borderWidth() {
    return this._borderWidth;
  }
  focus() {
    this.domNode.focus();
  }
};
Jqo = re([C(1, wt)], Jqo);
var mIb = class {
  constructor(e, t) {
    this.widget = e, this._editor = t, this.allowEditorOverflow = !0, this._disposables = new We(), this._added = !1, this._preferAlignAtTop = !0, this._resizable = new n9t(), this._resizable.domNode.classList.add("suggest-details-container"), this._resizable.domNode.appendChild(e.domNode), this._resizable.enableSashes(!1, !0, !0, !1);
    let n,
      i,
      r = 0,
      s = 0;
    this._disposables.add(this._resizable.onDidWillResize(() => {
      n = this._topLeft, i = this._resizable.size;
    })), this._disposables.add(this._resizable.onDidResize(o => {
      if (n && i) {
        this.widget.layout(o.dimension.width, o.dimension.height);
        let a = !1;
        o.west && (s = i.width - o.dimension.width, a = !0), o.north && (r = i.height - o.dimension.height, a = !0), a && this._applyTopLeft({
          top: n.top + r,
          left: n.left + s
        });
      }
      o.done && (n = void 0, i = void 0, r = 0, s = 0, this._userSize = o.dimension);
    })), this._disposables.add(this.widget.onDidChangeContents(() => {
      this._anchorBox && this._placeAtAnchor(this._anchorBox, this._userSize ?? this.widget.size, this._preferAlignAtTop);
    }));
  }
  dispose() {
    this._resizable.dispose(), this._disposables.dispose(), this.hide();
  }
  getId() {
    return "suggest.details";
  }
  getDomNode() {
    return this._resizable.domNode;
  }
  getPosition() {
    return this._topLeft ? {
      preference: this._topLeft
    } : null;
  }
  show() {
    this._added || (this._editor.addOverlayWidget(this), this._added = !0);
  }
  hide(e = !1) {
    this._resizable.clearSashHoverState(), this._added && (this._editor.removeOverlayWidget(this), this._added = !1, this._anchorBox = void 0, this._topLeft = void 0), e && (this._userSize = void 0, this.widget.clearContents());
  }
  placeAtAnchor(e, t) {
    const n = e.getBoundingClientRect();
    this._anchorBox = n, this._preferAlignAtTop = t, this._placeAtAnchor(this._anchorBox, this._userSize ?? this.widget.size, t);
  }
  _placeAtAnchor(e, t, n) {
    const i = wV(this.getDomNode().ownerDocument.body),
      r = this.widget.getLayoutInfo(),
      s = new Pc(220, 2 * r.lineHeight),
      o = e.top,
      a = (function () {
        const x = i.width - (e.left + e.width + r.borderWidth + r.horizontalPadding),
          A = -r.borderWidth + e.left + e.width,
          M = new Pc(x, i.height - e.top - r.borderHeight - r.verticalPadding),
          D = M.with(void 0, e.top + e.height - r.borderHeight - r.verticalPadding);
        return {
          top: o,
          left: A,
          fit: x - t.width,
          maxSizeTop: M,
          maxSizeBottom: D,
          minSize: s.with(Math.min(x, s.width))
        };
      })(),
      c = (function () {
        const x = e.left - r.borderWidth - r.horizontalPadding,
          A = Math.max(r.horizontalPadding, e.left - t.width - r.borderWidth),
          M = new Pc(x, i.height - e.top - r.borderHeight - r.verticalPadding),
          D = M.with(void 0, e.top + e.height - r.borderHeight - r.verticalPadding);
        return {
          top: o,
          left: A,
          fit: x - t.width,
          maxSizeTop: M,
          maxSizeBottom: D,
          minSize: s.with(Math.min(x, s.width))
        };
      })(),
      l = (function () {
        const x = e.left,
          A = -r.borderWidth + e.top + e.height,
          M = new Pc(e.width - r.borderHeight, i.height - e.top - e.height - r.verticalPadding);
        return {
          top: A,
          left: x,
          fit: M.height - t.height,
          maxSizeBottom: M,
          maxSizeTop: M,
          minSize: s.with(M.width)
        };
      })(),
      u = [a, c, l],
      h = u.find(x => x.fit >= 0) ?? u.sort((x, A) => A.fit - x.fit)[0],
      p = e.top + e.height - r.borderHeight;
    let g,
      f = t.height;
    const v = Math.max(h.maxSizeTop.height, h.maxSizeBottom.height);
    f > v && (f = v);
    let b;
    n ? f <= h.maxSizeTop.height ? (g = !0, b = h.maxSizeTop) : (g = !1, b = h.maxSizeBottom) : f <= h.maxSizeBottom.height ? (g = !1, b = h.maxSizeBottom) : (g = !0, b = h.maxSizeTop);
    let {
      top: y,
      left: w
    } = h;
    !g && f > e.height && (y = p - f);
    const E = this._editor.getDomNode();
    if (E) {
      const x = E.getBoundingClientRect();
      y -= x.top, w -= x.left;
    }
    this._applyTopLeft({
      left: w,
      top: y
    }), this._resizable.enableSashes(!g, h === a, g, h !== a), this._resizable.minSize = h.minSize, this._resizable.maxSize = b, this._resizable.layout(f, Math.min(b.width, t.width)), this.widget.layout(this._resizable.size.width, this._resizable.size.height);
  }
  _applyTopLeft(e) {
    this._topLeft = e, this._editor.layoutOverlayWidget(this);
  }
};
I(), Jt(), Cse(), Si(), Ar(), Ct(), Ky(), we(), Qt(), Vp(), VD(), Gl(), El(), ut(), Wi(), hh(), us();