fde = class Ba {
    constructor(n, a, r, s, o, i, l, m) {
      this._uriTransformer = a, this._documents = r, this._commands = s, this._diagnostics = o, this._logService = i, this._apiDeprecation = l, this._extensionTelemetry = m, this._adapter = new Map(), this._proxy = n.getProxy(Te.MainThreadLanguageFeatures);
    }
    _transformDocumentSelector(n, a) {
      return Id.from(n, this._uriTransformer, a);
    }
    _createDisposable(n) {
      return new Xe(() => {
        this._adapter.delete(n), this._proxy.$unregister(n);
      });
    }
    _nextHandle() {
      return Ba._handlePool++;
    }
    async _withAdapter(n, a, r, s, o, i = !1) {
      const l = this._adapter.get(n);
      if (!l || !(l.adapter instanceof a)) return s;
      const m = Date.now();
      i || this._logService.trace(`[${l.extension.identifier.value}] INVOKE provider '${r.toString().replace(/[\r\n]/g, "")}'`);
      const d = r(l.adapter, l.extension);
      return Promise.resolve(d).catch(u => {
        qt(u) || (this._logService.error(`[${l.extension.identifier.value}] provider FAILED`), this._logService.error(u), this._extensionTelemetry.onExtensionError(l.extension.identifier, u));
      }).finally(() => {
        i || this._logService.trace(`[${l.extension.identifier.value}] provider DONE after ${Date.now() - m}ms`);
      }), Cn.isCancellationToken(o) ? fF(d, o) : d;
    }
    _addNewAdapter(n, a) {
      const r = this._nextHandle();
      return this._adapter.set(r, new Zg(n, a)), r;
    }
    static _extLabel(n) {
      return n.displayName || n.name;
    }
    static _extId(n) {
      return n.identifier.value;
    }
    registerDocumentSymbolProvider(n, a, r, s) {
      const o = this._addNewAdapter(new ede(this._documents, r), n),
        i = s && s.label || Ba._extLabel(n);
      return this._proxy.$registerDocumentSymbolProvider(o, this._transformDocumentSelector(a, n), i), this._createDisposable(o);
    }
    $provideDocumentSymbols(n, a, r) {
      return this._withAdapter(n, ede, s => s.provideDocumentSymbols(A.revive(a), r), void 0, r);
    }
    registerCodeLensProvider(n, a, r) {
      const s = this._nextHandle(),
        o = typeof r.onDidChangeCodeLenses == "function" ? this._nextHandle() : void 0;
      this._adapter.set(s, new Zg(new mI(this._documents, this._commands.converter, r, n, this._extensionTelemetry, this._logService), n)), this._proxy.$registerCodeLensSupport(s, this._transformDocumentSelector(a, n), o);
      let i = this._createDisposable(s);
      if (o !== void 0) {
        const l = r.onDidChangeCodeLenses(m => this._proxy.$emitCodeLensEvent(o));
        i = Xe.from(i, l);
      }
      return i;
    }
    $provideCodeLenses(n, a, r) {
      return this._withAdapter(n, mI, s => s.provideCodeLenses(A.revive(a), r), void 0, r, a.scheme === "output");
    }
    $resolveCodeLens(n, a, r) {
      return this._withAdapter(n, mI, s => s.resolveCodeLens(a, r), void 0, void 0, !0);
    }
    $releaseCodeLenses(n, a) {
      this._withAdapter(n, mI, r => Promise.resolve(r.releaseCodeLenses(a)), void 0, void 0, !0);
    }
    registerDefinitionProvider(n, a, r) {
      const s = this._addNewAdapter(new nde(this._documents, r), n);
      return this._proxy.$registerDefinitionSupport(s, this._transformDocumentSelector(a, n)), this._createDisposable(s);
    }
    $provideDefinition(n, a, r, s) {
      return this._withAdapter(n, nde, o => o.provideDefinition(A.revive(a), r, s), [], s);
    }
    registerDeclarationProvider(n, a, r) {
      const s = this._addNewAdapter(new ade(this._documents, r), n);
      return this._proxy.$registerDeclarationSupport(s, this._transformDocumentSelector(a, n)), this._createDisposable(s);
    }
    $provideDeclaration(n, a, r, s) {
      return this._withAdapter(n, ade, o => o.provideDeclaration(A.revive(a), r, s), [], s);
    }
    registerImplementationProvider(n, a, r) {
      const s = this._addNewAdapter(new tde(this._documents, r), n);
      return this._proxy.$registerImplementationSupport(s, this._transformDocumentSelector(a, n)), this._createDisposable(s);
    }
    $provideImplementation(n, a, r, s) {
      return this._withAdapter(n, tde, o => o.provideImplementation(A.revive(a), r, s), [], s);
    }
    registerTypeDefinitionProvider(n, a, r) {
      const s = this._addNewAdapter(new rde(this._documents, r), n);
      return this._proxy.$registerTypeDefinitionSupport(s, this._transformDocumentSelector(a, n)), this._createDisposable(s);
    }
    $provideTypeDefinition(n, a, r, s) {
      return this._withAdapter(n, rde, o => o.provideTypeDefinition(A.revive(a), r, s), [], s);
    }
    registerHoverProvider(n, a, r, s) {
      const o = this._addNewAdapter(new IG(this._documents, r), n);
      return this._proxy.$registerHoverProvider(o, this._transformDocumentSelector(a, n)), this._createDisposable(o);
    }
    $provideHover(n, a, r, s, o) {
      return this._withAdapter(n, IG, i => i.provideHover(A.revive(a), r, s, o), void 0, o);
    }
    $releaseHover(n, a) {
      this._withAdapter(n, IG, r => Promise.resolve(r.releaseHover(a)), void 0, void 0);
    }
    registerEvaluatableExpressionProvider(n, a, r, s) {
      const o = this._addNewAdapter(new ode(this._documents, r), n);
      return this._proxy.$registerEvaluatableExpressionProvider(o, this._transformDocumentSelector(a, n)), this._createDisposable(o);
    }
    $provideEvaluatableExpression(n, a, r, s) {
      return this._withAdapter(n, ode, o => o.provideEvaluatableExpression(A.revive(a), r, s), void 0, s);
    }
    registerInlineValuesProvider(n, a, r, s) {
      const o = typeof r.onDidChangeInlineValues == "function" ? this._nextHandle() : void 0,
        i = this._addNewAdapter(new ide(this._documents, r), n);
      this._proxy.$registerInlineValuesProvider(i, this._transformDocumentSelector(a, n), o);
      let l = this._createDisposable(i);
      if (o !== void 0) {
        const m = r.onDidChangeInlineValues(d => this._proxy.$emitInlineValuesEvent(o));
        l = Xe.from(l, m);
      }
      return l;
    }
    $provideInlineValues(n, a, r, s, o) {
      return this._withAdapter(n, ide, i => i.provideInlineValues(A.revive(a), r, s, o), void 0, o);
    }
    registerDocumentHighlightProvider(n, a, r) {
      const s = this._addNewAdapter(new lde(this._documents, r), n);
      return this._proxy.$registerDocumentHighlightProvider(s, this._transformDocumentSelector(a, n)), this._createDisposable(s);
    }
    registerMultiDocumentHighlightProvider(n, a, r) {
      const s = this._addNewAdapter(new mde(this._documents, r, this._logService), n);
      return this._proxy.$registerMultiDocumentHighlightProvider(s, this._transformDocumentSelector(a, n)), this._createDisposable(s);
    }
    $provideDocumentHighlights(n, a, r, s) {
      return this._withAdapter(n, lde, o => o.provideDocumentHighlights(A.revive(a), r, s), void 0, s);
    }
    $provideMultiDocumentHighlights(n, a, r, s, o) {
      return this._withAdapter(n, mde, i => i.provideMultiDocumentHighlights(A.revive(a), r, s.map(l => A.revive(l)), o), void 0, o);
    }
    registerLinkedEditingRangeProvider(n, a, r) {
      const s = this._addNewAdapter(new cde(this._documents, r), n);
      return this._proxy.$registerLinkedEditingRangeProvider(s, this._transformDocumentSelector(a, n)), this._createDisposable(s);
    }
    $provideLinkedEditingRanges(n, a, r, s) {
      return this._withAdapter(n, cde, async o => {
        const i = await o.provideLinkedEditingRanges(A.revive(a), r, s);
        if (i) return {
          ranges: i.ranges,
          wordPattern: i.wordPattern ? Ba._serializeRegExp(i.wordPattern) : void 0
        };
      }, void 0, s);
    }
    registerReferenceProvider(n, a, r) {
      const s = this._addNewAdapter(new dde(this._documents, r), n);
      return this._proxy.$registerReferenceSupport(s, this._transformDocumentSelector(a, n)), this._createDisposable(s);
    }
    $provideReferences(n, a, r, s, o) {
      return this._withAdapter(n, dde, i => i.provideReferences(A.revive(a), r, s, o), void 0, o);
    }
    registerCodeActionProvider(n, a, r, s) {
      var o = [];
      try {
        const m = hlt(o, new NB(new ke())),
          d = this._addNewAdapter(new dI(this._documents, this._commands.converter, this._diagnostics, r, this._logService, n, this._apiDeprecation), n);
        return m.rawValue?.add(this._createDisposable(d)), this._proxy.$registerCodeActionSupport(d, this._transformDocumentSelector(a, n), {
          providedKinds: s?.providedCodeActionKinds?.map(u => u.value),
          documentation: s?.documentation?.map(u => ({
            kind: u.kind.value,
            command: this._commands.converter.toInternal(u.command, m.value)
          }))
        }, Ba._extLabel(n), Ba._extId(n), !!r.resolveCodeAction), m.transferOut();
      } catch (m) {
        var i = m,
          l = !0;
      } finally {
        flt(o, i, l);
      }
    }
    $provideCodeActions(n, a, r, s, o) {
      return this._withAdapter(n, dI, i => i.provideCodeActions(A.revive(a), r, s, o), void 0, o);
    }
    $resolveCodeAction(n, a, r) {
      return this._withAdapter(n, dI, s => s.resolveCodeAction(a, r), {}, void 0);
    }
    $releaseCodeActions(n, a) {
      this._withAdapter(n, dI, r => Promise.resolve(r.releaseCodeActions(a)), void 0, void 0);
    }
    registerDocumentFormattingEditProvider(n, a, r) {
      const s = this._addNewAdapter(new pde(this._documents, r), n);
      return this._proxy.$registerDocumentFormattingSupport(s, this._transformDocumentSelector(a, n), n.identifier, n.displayName || n.name), this._createDisposable(s);
    }
    $provideDocumentFormattingEdits(n, a, r, s) {
      return this._withAdapter(n, pde, o => o.provideDocumentFormattingEdits(A.revive(a), r, s), void 0, s);
    }
    registerDocumentRangeFormattingEditProvider(n, a, r) {
      const s = typeof r.provideDocumentRangesFormattingEdits == "function",
        o = this._addNewAdapter(new AG(this._documents, r), n);
      return this._proxy.$registerRangeFormattingSupport(o, this._transformDocumentSelector(a, n), n.identifier, n.displayName || n.name, s), this._createDisposable(o);
    }
    $provideDocumentRangeFormattingEdits(n, a, r, s, o) {
      return this._withAdapter(n, AG, i => i.provideDocumentRangeFormattingEdits(A.revive(a), r, s, o), void 0, o);
    }
    $provideDocumentRangesFormattingEdits(n, a, r, s, o) {
      return this._withAdapter(n, AG, i => i.provideDocumentRangesFormattingEdits(A.revive(a), r, s, o), void 0, o);
    }
    registerOnTypeFormattingEditProvider(n, a, r, s) {
      const o = this._addNewAdapter(new _de(this._documents, r), n);
      return this._proxy.$registerOnTypeFormattingSupport(o, this._transformDocumentSelector(a, n), s, n.identifier), this._createDisposable(o);
    }
    $provideOnTypeFormattingEdits(n, a, r, s, o, i) {
      return this._withAdapter(n, _de, l => l.provideOnTypeFormattingEdits(A.revive(a), r, s, o, i), void 0, i);
    }
    registerWorkspaceSymbolProvider(n, a) {
      const r = this._addNewAdapter(new uI(a, this._logService), n);
      return this._proxy.$registerNavigateTypeSupport(r, n.identifier.value, typeof a.resolveWorkspaceSymbol == "function"), this._createDisposable(r);
    }
    $provideWorkspaceSymbols(n, a, r) {
      return this._withAdapter(n, uI, s => s.provideWorkspaceSymbols(a, r), {
        symbols: []
      }, r);
    }
    $resolveWorkspaceSymbol(n, a, r) {
      return this._withAdapter(n, uI, s => s.resolveWorkspaceSymbol(a, r), void 0, void 0);
    }
    $releaseWorkspaceSymbols(n, a) {
      this._withAdapter(n, uI, r => r.releaseWorkspaceSymbols(a), void 0, void 0);
    }
    registerRenameProvider(n, a, r) {
      const s = this._addNewAdapter(new pI(this._documents, r, this._logService), n);
      return this._proxy.$registerRenameSupport(s, this._transformDocumentSelector(a, n), pI.supportsResolving(r)), this._createDisposable(s);
    }
    $provideRenameEdits(n, a, r, s, o) {
      return this._withAdapter(n, pI, i => i.provideRenameEdits(A.revive(a), r, s, o), void 0, o);
    }
    $resolveRenameLocation(n, a, r, s) {
      return this._withAdapter(n, pI, o => o.resolveRenameLocation(A.revive(a), r, s), void 0, s);
    }
    registerNewSymbolNamesProvider(n, a, r) {
      const s = this._addNewAdapter(new NG(this._documents, r, this._logService), n);
      return this._proxy.$registerNewSymbolNamesProvider(s, this._transformDocumentSelector(a, n)), this._createDisposable(s);
    }
    $supportsAutomaticNewSymbolNamesTriggerKind(n) {
      return this._withAdapter(n, NG, a => a.supportsAutomaticNewSymbolNamesTriggerKind(), !1, void 0);
    }
    $provideNewSymbolNames(n, a, r, s, o) {
      return this._withAdapter(n, NG, i => i.provideNewSymbolNames(A.revive(a), r, s, o), void 0, o);
    }
    registerDocumentSemanticTokensProvider(n, a, r, s) {
      const o = this._addNewAdapter(new OG(this._documents, r), n),
        i = typeof r.onDidChangeSemanticTokens == "function" ? this._nextHandle() : void 0;
      this._proxy.$registerDocumentSemanticTokensProvider(o, this._transformDocumentSelector(a, n), s, i);
      let l = this._createDisposable(o);
      if (i) {
        const m = r.onDidChangeSemanticTokens(d => this._proxy.$emitDocumentSemanticTokensEvent(i));
        l = Xe.from(l, m);
      }
      return l;
    }
    $provideDocumentSemanticTokens(n, a, r, s) {
      return this._withAdapter(n, OG, o => o.provideDocumentSemanticTokens(A.revive(a), r, s), null, s);
    }
    $releaseDocumentSemanticTokens(n, a) {
      this._withAdapter(n, OG, r => r.releaseDocumentSemanticColoring(a), void 0, void 0);
    }
    registerDocumentRangeSemanticTokensProvider(n, a, r, s) {
      const o = this._addNewAdapter(new gde(this._documents, r), n);
      return this._proxy.$registerDocumentRangeSemanticTokensProvider(o, this._transformDocumentSelector(a, n), s), this._createDisposable(o);
    }
    $provideDocumentRangeSemanticTokens(n, a, r, s) {
      return this._withAdapter(n, gde, o => o.provideDocumentRangeSemanticTokens(A.revive(a), r, s), null, s);
    }
    registerCompletionItemProvider(n, a, r, s) {
      const o = this._addNewAdapter(new Xg(this._documents, this._commands.converter, r, this._apiDeprecation, n), n);
      return this._proxy.$registerCompletionsProvider(o, this._transformDocumentSelector(a, n), s, Xg.supportsResolving(r), n.identifier), this._createDisposable(o);
    }
    $provideCompletionItems(n, a, r, s, o) {
      return this._withAdapter(n, Xg, i => i.provideCompletionItems(A.revive(a), r, s, o), void 0, o);
    }
    $resolveCompletionItem(n, a, r) {
      return this._withAdapter(n, Xg, s => s.resolveCompletionItem(a, r), void 0, r);
    }
    $releaseCompletionItems(n, a) {
      this._withAdapter(n, Xg, r => r.releaseCompletionItems(a), void 0, void 0);
    }
    registerInlineCompletionsProvider(n, a, r, s) {
      const o = new ic(n, this._documents, r, this._commands.converter),
        i = this._addNewAdapter(o, n);
      return this._proxy.$registerInlineCompletionsSupport(i, this._transformDocumentSelector(a, n), o.supportsHandleEvents, Dn.toKey(n.identifier.value), s?.yieldTo?.map(l => Dn.toKey(l)) || [], s?.displayName, s?.debounceDelayMs), this._createDisposable(i);
    }
    $provideInlineCompletions(n, a, r, s, o) {
      return this._withAdapter(n, ic, i => i.provideInlineCompletions(A.revive(a), r, s, o), void 0, o);
    }
    $provideInlineEditsForRange(n, a, r, s, o) {
      return this._withAdapter(n, ic, i => i.provideInlineEditsForRange(A.revive(a), r, s, o), void 0, o);
    }
    $handleInlineCompletionDidShow(n, a, r, s) {
      this._withAdapter(n, ic, async o => {
        o.handleDidShowCompletionItem(a, r, s);
      }, void 0, void 0);
    }
    $handleInlineCompletionPartialAccept(n, a, r, s, o) {
      this._withAdapter(n, ic, async i => {
        i.handlePartialAccept(a, r, s, o);
      }, void 0, void 0);
    }
    $handleInlineCompletionRejection(n, a, r) {
      this._withAdapter(n, ic, async s => {
        s.handleRejection(a, r);
      }, void 0, void 0);
    }
    $freeInlineCompletionsList(n, a) {
      this._withAdapter(n, ic, async r => {
        r.disposeCompletions(a);
      }, void 0, void 0);
    }
    registerInlineEditProvider(n, a, r) {
      const s = new PG(n, this._documents, r, this._commands.converter),
        o = this._addNewAdapter(s, n);
      return this._proxy.$registerInlineEditProvider(o, this._transformDocumentSelector(a, n), n.identifier, r.displayName || n.name), this._createDisposable(o);
    }
    $provideInlineEdit(n, a, r, s) {
      return this._withAdapter(n, PG, o => o.provideInlineEdits(A.revive(a), r, s), void 0, s);
    }
    $freeInlineEdit(n, a) {
      this._withAdapter(n, PG, async r => {
        r.disposeEdit(a);
      }, void 0, void 0);
    }
    registerSignatureHelpProvider(n, a, r, s) {
      const o = Array.isArray(s) ? {
          triggerCharacters: s,
          retriggerCharacters: []
        } : s,
        i = this._addNewAdapter(new bG(this._documents, r), n);
      return this._proxy.$registerSignatureHelpProvider(i, this._transformDocumentSelector(a, n), o), this._createDisposable(i);
    }
    $provideSignatureHelp(n, a, r, s, o) {
      return this._withAdapter(n, bG, i => i.provideSignatureHelp(A.revive(a), r, s, o), void 0, o);
    }
    $releaseSignatureHelp(n, a) {
      this._withAdapter(n, bG, r => r.releaseSignatureHelp(a), void 0, void 0);
    }
    registerInlayHintsProvider(n, a, r) {
      const s = typeof r.onDidChangeInlayHints == "function" ? this._nextHandle() : void 0,
        o = this._addNewAdapter(new _I(this._documents, this._commands.converter, r, this._logService, n), n);
      this._proxy.$registerInlayHintsProvider(o, this._transformDocumentSelector(a, n), typeof r.resolveInlayHint == "function", s, Ba._extLabel(n));
      let i = this._createDisposable(o);
      if (s !== void 0) {
        const l = r.onDidChangeInlayHints(m => this._proxy.$emitInlayHintsEvent(s));
        i = Xe.from(i, l);
      }
      return i;
    }
    $provideInlayHints(n, a, r, s) {
      return this._withAdapter(n, _I, o => o.provideInlayHints(A.revive(a), r, s), void 0, s);
    }
    $resolveInlayHint(n, a, r) {
      return this._withAdapter(n, _I, s => s.resolveInlayHint(a, r), void 0, r);
    }
    $releaseInlayHints(n, a) {
      this._withAdapter(n, _I, r => r.releaseHints(a), void 0, void 0);
    }
    registerDocumentLinkProvider(n, a, r) {
      const s = this._addNewAdapter(new TI(this._documents, r), n);
      return this._proxy.$registerDocumentLinkProvider(s, this._transformDocumentSelector(a, n), typeof r.resolveDocumentLink == "function"), this._createDisposable(s);
    }
    $provideDocumentLinks(n, a, r) {
      return this._withAdapter(n, TI, s => s.provideLinks(A.revive(a), r), void 0, r, a.scheme === "output");
    }
    $resolveDocumentLink(n, a, r) {
      return this._withAdapter(n, TI, s => s.resolveLink(a, r), void 0, void 0, !0);
    }
    $releaseDocumentLinks(n, a) {
      this._withAdapter(n, TI, r => r.releaseLinks(a), void 0, void 0, !0);
    }
    registerColorProvider(n, a, r) {
      const s = this._addNewAdapter(new DG(this._documents, r), n);
      return this._proxy.$registerDocumentColorProvider(s, this._transformDocumentSelector(a, n)), this._createDisposable(s);
    }
    $provideDocumentColors(n, a, r) {
      return this._withAdapter(n, DG, s => s.provideColors(A.revive(a), r), [], r);
    }
    $provideColorPresentations(n, a, r, s) {
      return this._withAdapter(n, DG, o => o.provideColorPresentations(A.revive(a), r, s), void 0, s);
    }
    registerFoldingRangeProvider(n, a, r) {
      const s = this._nextHandle(),
        o = typeof r.onDidChangeFoldingRanges == "function" ? this._nextHandle() : void 0;
      this._adapter.set(s, new Zg(new vde(this._documents, r), n)), this._proxy.$registerFoldingRangeProvider(s, this._transformDocumentSelector(a, n), n.identifier, o);
      let i = this._createDisposable(s);
      if (o !== void 0) {
        const l = r.onDidChangeFoldingRanges(() => this._proxy.$emitFoldingRangeEvent(o));
        i = Xe.from(i, l);
      }
      return i;
    }
    $provideFoldingRanges(n, a, r, s) {
      return this._withAdapter(n, vde, o => o.provideFoldingRanges(A.revive(a), r, s), void 0, s);
    }
    registerSelectionRangeProvider(n, a, r) {
      const s = this._addNewAdapter(new hde(this._documents, r, this._logService), n);
      return this._proxy.$registerSelectionRangeProvider(s, this._transformDocumentSelector(a, n)), this._createDisposable(s);
    }
    $provideSelectionRanges(n, a, r, s) {
      return this._withAdapter(n, hde, o => o.provideSelectionRanges(A.revive(a), r, s), [], s);
    }
    registerCallHierarchyProvider(n, a, r) {
      const s = this._addNewAdapter(new Jg(this._documents, r), n);
      return this._proxy.$registerCallHierarchyProvider(s, this._transformDocumentSelector(a, n)), this._createDisposable(s);
    }
    $prepareCallHierarchy(n, a, r, s) {
      return this._withAdapter(n, Jg, o => Promise.resolve(o.prepareSession(A.revive(a), r, s)), void 0, s);
    }
    $provideCallHierarchyIncomingCalls(n, a, r, s) {
      return this._withAdapter(n, Jg, o => o.provideCallsTo(a, r, s), void 0, s);
    }
    $provideCallHierarchyOutgoingCalls(n, a, r, s) {
      return this._withAdapter(n, Jg, o => o.provideCallsFrom(a, r, s), void 0, s);
    }
    $releaseCallHierarchy(n, a) {
      this._withAdapter(n, Jg, r => Promise.resolve(r.releaseSession(a)), void 0, void 0);
    }
    registerTypeHierarchyProvider(n, a, r) {
      const s = this._addNewAdapter(new Qg(this._documents, r), n);
      return this._proxy.$registerTypeHierarchyProvider(s, this._transformDocumentSelector(a, n)), this._createDisposable(s);
    }
    $prepareTypeHierarchy(n, a, r, s) {
      return this._withAdapter(n, Qg, o => Promise.resolve(o.prepareSession(A.revive(a), r, s)), void 0, s);
    }
    $provideTypeHierarchySupertypes(n, a, r, s) {
      return this._withAdapter(n, Qg, o => o.provideSupertypes(a, r, s), void 0, s);
    }
    $provideTypeHierarchySubtypes(n, a, r, s) {
      return this._withAdapter(n, Qg, o => o.provideSubtypes(a, r, s), void 0, s);
    }
    $releaseTypeHierarchy(n, a) {
      this._withAdapter(n, Qg, r => Promise.resolve(r.releaseSession(a)), void 0, void 0);
    }
    registerDocumentOnDropEditProvider(n, a, r, s) {
      const o = this._nextHandle();
      return this._adapter.set(o, new Zg(new gI(this._proxy, this._documents, r, o, n), n)), this._proxy.$registerDocumentOnDropEditProvider(o, this._transformDocumentSelector(a, n), s ? {
        supportsResolve: !!r.resolveDocumentDropEdit,
        dropMimeTypes: s.dropMimeTypes,
        providedDropKinds: s.providedDropEditKinds?.map(i => i.value)
      } : void 0), this._createDisposable(o);
    }
    $provideDocumentOnDropEdits(n, a, r, s, o, i) {
      return this._withAdapter(n, gI, l => Promise.resolve(l.provideDocumentOnDropEdits(a, A.revive(r), s, o, i)), void 0, void 0);
    }
    $resolveDropEdit(n, a, r) {
      return this._withAdapter(n, gI, s => s.resolveDropEdit(a, r), {}, void 0);
    }
    $releaseDocumentOnDropEdits(n, a) {
      this._withAdapter(n, gI, r => Promise.resolve(r.releaseDropEdits(a)), void 0, void 0);
    }
    registerDocumentPasteEditProvider(n, a, r, s) {
      const o = this._nextHandle();
      return this._adapter.set(o, new Zg(new jg(this._proxy, this._documents, r, o, n), n)), this._proxy.$registerPasteEditProvider(o, this._transformDocumentSelector(a, n), {
        supportsCopy: !!r.prepareDocumentPaste,
        supportsPaste: !!r.provideDocumentPasteEdits,
        supportsResolve: !!r.resolveDocumentPasteEdit,
        providedPasteEditKinds: s.providedPasteEditKinds?.map(i => i.value),
        copyMimeTypes: s.copyMimeTypes,
        pasteMimeTypes: s.pasteMimeTypes
      }), this._createDisposable(o);
    }
    $prepareDocumentPaste(n, a, r, s, o) {
      return this._withAdapter(n, jg, i => i.prepareDocumentPaste(A.revive(a), r, s, o), void 0, o);
    }
    $providePasteEdits(n, a, r, s, o, i, l) {
      return this._withAdapter(n, jg, m => m.providePasteEdits(a, A.revive(r), s, o, i, l), void 0, l);
    }
    $resolvePasteEdit(n, a, r) {
      return this._withAdapter(n, jg, s => s.resolvePasteEdit(a, r), {}, void 0);
    }
    $releasePasteEdits(n, a) {
      this._withAdapter(n, jg, r => Promise.resolve(r.releasePasteEdits(a)), void 0, void 0);
    }
    static _serializeRegExp(n) {
      return {
        pattern: n.source,
        flags: n.flags
      };
    }
    static _serializeIndentationRule(n) {
      return {
        decreaseIndentPattern: Ba._serializeRegExp(n.decreaseIndentPattern),
        increaseIndentPattern: Ba._serializeRegExp(n.increaseIndentPattern),
        indentNextLinePattern: n.indentNextLinePattern ? Ba._serializeRegExp(n.indentNextLinePattern) : void 0,
        unIndentedLinePattern: n.unIndentedLinePattern ? Ba._serializeRegExp(n.unIndentedLinePattern) : void 0
      };
    }
    static _serializeOnEnterRule(n) {
      return {
        beforeText: Ba._serializeRegExp(n.beforeText),
        afterText: n.afterText ? Ba._serializeRegExp(n.afterText) : void 0,
        previousLineText: n.previousLineText ? Ba._serializeRegExp(n.previousLineText) : void 0,
        action: n.action
      };
    }
    static _serializeOnEnterRules(n) {
      return n.map(Ba._serializeOnEnterRule);
    }
    static _serializeAutoClosingPair(n) {
      return {
        open: n.open,
        close: n.close,
        notIn: n.notIn ? n.notIn.map(a => R_.toString(a)) : void 0
      };
    }
    static _serializeAutoClosingPairs(n) {
      return n.map(Ba._serializeAutoClosingPair);
    }
    setLanguageConfiguration(n, a, r) {
      const {
        wordPattern: s
      } = r;
      if (s && FB(s)) throw new Error(`Invalid language configuration: wordPattern '${s}' is not allowed to match the empty string.`);
      s ? this._documents.setWordDefinitionFor(a, s) : this._documents.setWordDefinitionFor(a, void 0), r.__electricCharacterSupport && this._apiDeprecation.report("LanguageConfiguration.__electricCharacterSupport", n, "Do not use."), r.__characterPairSupport && this._apiDeprecation.report("LanguageConfiguration.__characterPairSupport", n, "Do not use.");
      const o = this._nextHandle(),
        i = {
          comments: r.comments,
          brackets: r.brackets,
          wordPattern: r.wordPattern ? Ba._serializeRegExp(r.wordPattern) : void 0,
          indentationRules: r.indentationRules ? Ba._serializeIndentationRule(r.indentationRules) : void 0,
          onEnterRules: r.onEnterRules ? Ba._serializeOnEnterRules(r.onEnterRules) : void 0,
          __electricCharacterSupport: r.__electricCharacterSupport,
          __characterPairSupport: r.__characterPairSupport,
          autoClosingPairs: r.autoClosingPairs ? Ba._serializeAutoClosingPairs(r.autoClosingPairs) : void 0
        };
      return this._proxy.$setLanguageConfiguration(o, a, i), this._createDisposable(o);
    }
    $setWordDefinitions(n) {
      for (const a of n) this._documents.setWordDefinitionFor(a.languageId, new RegExp(a.regexSource, a.regexFlags));
    }
  }