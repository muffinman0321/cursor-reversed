_ExtHostLanguageFeatures = class _e {
    constructor(a, n, t, s, r, o, i, l) {
      this._uriTransformer = n, this._documents = t, this._commands = s, this._diagnostics = r, this._logService = o, this._apiDeprecation = i, this._extensionTelemetry = l, this._adapter = new Map(), this._proxy = a.getProxy(MainContext.MainThreadLanguageFeatures);
    }
    _transformDocumentSelector(a, n) {
      return DocumentSelector.from(a, this._uriTransformer, n);
    }
    _createDisposable(a) {
      return new Disposable2(() => {
        this._adapter.delete(a), this._proxy.$unregister(a);
      });
    }
    _nextHandle() {
      return _e._handlePool++;
    }
    async _withAdapter(a, n, t, s, r, o = !1) {
      const i = this._adapter.get(a);
      if (!i || !(i.adapter instanceof n)) return s;
      const l = Date.now();
      o || this._logService.trace(`[${i.extension.identifier.value}] INVOKE provider '${t.toString().replace(/[\r\n]/g, "")}'`);
      const m = t(i.adapter, i.extension);
      return Promise.resolve(m).catch(d => {
        isCancellationError(d) || (this._logService.error(`[${i.extension.identifier.value}] provider FAILED`), this._logService.error(d), this._extensionTelemetry.onExtensionError(i.extension.identifier, d));
      }).finally(() => {
        o || this._logService.trace(`[${i.extension.identifier.value}] provider DONE after ${Date.now() - l}ms`);
      }), CancellationToken.isCancellationToken(r) ? raceCancellationError(m, r) : m;
    }
    _addNewAdapter(a, n) {
      const t = this._nextHandle();
      return this._adapter.set(t, new AdapterData(a, n)), t;
    }
    static _extLabel(a) {
      return a.displayName || a.name;
    }
    static _extId(a) {
      return a.identifier.value;
    }
    registerDocumentSymbolProvider(a, n, t, s) {
      const r = this._addNewAdapter(new DocumentSymbolAdapter(this._documents, t), a),
        o = s && s.label || _e._extLabel(a);
      return this._proxy.$registerDocumentSymbolProvider(r, this._transformDocumentSelector(n, a), o), this._createDisposable(r);
    }
    $provideDocumentSymbols(a, n, t) {
      return this._withAdapter(a, DocumentSymbolAdapter, s => s.provideDocumentSymbols(URI.revive(n), t), void 0, t);
    }
    registerCodeLensProvider(a, n, t) {
      const s = this._nextHandle(),
        r = typeof t.onDidChangeCodeLenses == "function" ? this._nextHandle() : void 0;
      this._adapter.set(s, new AdapterData(new CodeLensAdapter(this._documents, this._commands.converter, t, a, this._extensionTelemetry, this._logService), a)), this._proxy.$registerCodeLensSupport(s, this._transformDocumentSelector(n, a), r);
      let o = this._createDisposable(s);
      if (r !== void 0) {
        const i = t.onDidChangeCodeLenses(l => this._proxy.$emitCodeLensEvent(r));
        o = Disposable2.from(o, i);
      }
      return o;
    }
    $provideCodeLenses(a, n, t) {
      return this._withAdapter(a, CodeLensAdapter, s => s.provideCodeLenses(URI.revive(n), t), void 0, t, n.scheme === "output");
    }
    $resolveCodeLens(a, n, t) {
      return this._withAdapter(a, CodeLensAdapter, s => s.resolveCodeLens(n, t), void 0, void 0, !0);
    }
    $releaseCodeLenses(a, n) {
      this._withAdapter(a, CodeLensAdapter, t => Promise.resolve(t.releaseCodeLenses(n)), void 0, void 0, !0);
    }
    registerDefinitionProvider(a, n, t) {
      const s = this._addNewAdapter(new DefinitionAdapter(this._documents, t), a);
      return this._proxy.$registerDefinitionSupport(s, this._transformDocumentSelector(n, a)), this._createDisposable(s);
    }
    $provideDefinition(a, n, t, s) {
      return this._withAdapter(a, DefinitionAdapter, r => r.provideDefinition(URI.revive(n), t, s), [], s);
    }
    registerDeclarationProvider(a, n, t) {
      const s = this._addNewAdapter(new DeclarationAdapter(this._documents, t), a);
      return this._proxy.$registerDeclarationSupport(s, this._transformDocumentSelector(n, a)), this._createDisposable(s);
    }
    $provideDeclaration(a, n, t, s) {
      return this._withAdapter(a, DeclarationAdapter, r => r.provideDeclaration(URI.revive(n), t, s), [], s);
    }
    registerImplementationProvider(a, n, t) {
      const s = this._addNewAdapter(new ImplementationAdapter(this._documents, t), a);
      return this._proxy.$registerImplementationSupport(s, this._transformDocumentSelector(n, a)), this._createDisposable(s);
    }
    $provideImplementation(a, n, t, s) {
      return this._withAdapter(a, ImplementationAdapter, r => r.provideImplementation(URI.revive(n), t, s), [], s);
    }
    registerTypeDefinitionProvider(a, n, t) {
      const s = this._addNewAdapter(new TypeDefinitionAdapter(this._documents, t), a);
      return this._proxy.$registerTypeDefinitionSupport(s, this._transformDocumentSelector(n, a)), this._createDisposable(s);
    }
    $provideTypeDefinition(a, n, t, s) {
      return this._withAdapter(a, TypeDefinitionAdapter, r => r.provideTypeDefinition(URI.revive(n), t, s), [], s);
    }
    registerHoverProvider(a, n, t, s) {
      const r = this._addNewAdapter(new HoverAdapter(this._documents, t), a);
      return this._proxy.$registerHoverProvider(r, this._transformDocumentSelector(n, a)), this._createDisposable(r);
    }
    $provideHover(a, n, t, s, r) {
      return this._withAdapter(a, HoverAdapter, o => o.provideHover(URI.revive(n), t, s, r), void 0, r);
    }
    $releaseHover(a, n) {
      this._withAdapter(a, HoverAdapter, t => Promise.resolve(t.releaseHover(n)), void 0, void 0);
    }
    registerEvaluatableExpressionProvider(a, n, t, s) {
      const r = this._addNewAdapter(new EvaluatableExpressionAdapter(this._documents, t), a);
      return this._proxy.$registerEvaluatableExpressionProvider(r, this._transformDocumentSelector(n, a)), this._createDisposable(r);
    }
    $provideEvaluatableExpression(a, n, t, s) {
      return this._withAdapter(a, EvaluatableExpressionAdapter, r => r.provideEvaluatableExpression(URI.revive(n), t, s), void 0, s);
    }
    registerInlineValuesProvider(a, n, t, s) {
      const r = typeof t.onDidChangeInlineValues == "function" ? this._nextHandle() : void 0,
        o = this._addNewAdapter(new InlineValuesAdapter(this._documents, t), a);
      this._proxy.$registerInlineValuesProvider(o, this._transformDocumentSelector(n, a), r);
      let i = this._createDisposable(o);
      if (r !== void 0) {
        const l = t.onDidChangeInlineValues(m => this._proxy.$emitInlineValuesEvent(r));
        i = Disposable2.from(i, l);
      }
      return i;
    }
    $provideInlineValues(a, n, t, s, r) {
      return this._withAdapter(a, InlineValuesAdapter, o => o.provideInlineValues(URI.revive(n), t, s, r), void 0, r);
    }
    registerDocumentHighlightProvider(a, n, t) {
      const s = this._addNewAdapter(new DocumentHighlightAdapter(this._documents, t), a);
      return this._proxy.$registerDocumentHighlightProvider(s, this._transformDocumentSelector(n, a)), this._createDisposable(s);
    }
    registerMultiDocumentHighlightProvider(a, n, t) {
      const s = this._addNewAdapter(new MultiDocumentHighlightAdapter(this._documents, t, this._logService), a);
      return this._proxy.$registerMultiDocumentHighlightProvider(s, this._transformDocumentSelector(n, a)), this._createDisposable(s);
    }
    $provideDocumentHighlights(a, n, t, s) {
      return this._withAdapter(a, DocumentHighlightAdapter, r => r.provideDocumentHighlights(URI.revive(n), t, s), void 0, s);
    }
    $provideMultiDocumentHighlights(a, n, t, s, r) {
      return this._withAdapter(a, MultiDocumentHighlightAdapter, o => o.provideMultiDocumentHighlights(URI.revive(n), t, s.map(i => URI.revive(i)), r), void 0, r);
    }
    registerLinkedEditingRangeProvider(a, n, t) {
      const s = this._addNewAdapter(new LinkedEditingRangeAdapter(this._documents, t), a);
      return this._proxy.$registerLinkedEditingRangeProvider(s, this._transformDocumentSelector(n, a)), this._createDisposable(s);
    }
    $provideLinkedEditingRanges(a, n, t, s) {
      return this._withAdapter(a, LinkedEditingRangeAdapter, async r => {
        const o = await r.provideLinkedEditingRanges(URI.revive(n), t, s);
        if (o) return {
          ranges: o.ranges,
          wordPattern: o.wordPattern ? _e._serializeRegExp(o.wordPattern) : void 0
        };
      }, void 0, s);
    }
    registerReferenceProvider(a, n, t) {
      const s = this._addNewAdapter(new ReferenceAdapter(this._documents, t), a);
      return this._proxy.$registerReferenceSupport(s, this._transformDocumentSelector(n, a)), this._createDisposable(s);
    }
    $provideReferences(a, n, t, s, r) {
      return this._withAdapter(a, ReferenceAdapter, o => o.provideReferences(URI.revive(n), t, s, r), void 0, r);
    }
    registerCodeActionProvider(a, n, t, s) {
      var r = [];
      try {
        const l = __using2(r, new TransferableDisposable(new DisposableStore())),
          m = this._addNewAdapter(new CodeActionAdapter(this._documents, this._commands.converter, this._diagnostics, t, this._logService, a, this._apiDeprecation), a);
        return l.rawValue?.add(this._createDisposable(m)), this._proxy.$registerCodeActionSupport(m, this._transformDocumentSelector(n, a), {
          providedKinds: s?.providedCodeActionKinds?.map(d => d.value),
          documentation: s?.documentation?.map(d => ({
            kind: d.kind.value,
            command: this._commands.converter.toInternal(d.command, l.value)
          }))
        }, _e._extLabel(a), _e._extId(a), !!t.resolveCodeAction), l.transferOut();
      } catch (l) {
        var o = l,
          i = !0;
      } finally {
        __callDispose2(r, o, i);
      }
    }
    $provideCodeActions(a, n, t, s, r) {
      return this._withAdapter(a, CodeActionAdapter, o => o.provideCodeActions(URI.revive(n), t, s, r), void 0, r);
    }
    $resolveCodeAction(a, n, t) {
      return this._withAdapter(a, CodeActionAdapter, s => s.resolveCodeAction(n, t), {}, void 0);
    }
    $releaseCodeActions(a, n) {
      this._withAdapter(a, CodeActionAdapter, t => Promise.resolve(t.releaseCodeActions(n)), void 0, void 0);
    }
    registerDocumentFormattingEditProvider(a, n, t) {
      const s = this._addNewAdapter(new DocumentFormattingAdapter(this._documents, t), a);
      return this._proxy.$registerDocumentFormattingSupport(s, this._transformDocumentSelector(n, a), a.identifier, a.displayName || a.name), this._createDisposable(s);
    }
    $provideDocumentFormattingEdits(a, n, t, s) {
      return this._withAdapter(a, DocumentFormattingAdapter, r => r.provideDocumentFormattingEdits(URI.revive(n), t, s), void 0, s);
    }
    registerDocumentRangeFormattingEditProvider(a, n, t) {
      const s = typeof t.provideDocumentRangesFormattingEdits == "function",
        r = this._addNewAdapter(new RangeFormattingAdapter(this._documents, t), a);
      return this._proxy.$registerRangeFormattingSupport(r, this._transformDocumentSelector(n, a), a.identifier, a.displayName || a.name, s), this._createDisposable(r);
    }
    $provideDocumentRangeFormattingEdits(a, n, t, s, r) {
      return this._withAdapter(a, RangeFormattingAdapter, o => o.provideDocumentRangeFormattingEdits(URI.revive(n), t, s, r), void 0, r);
    }
    $provideDocumentRangesFormattingEdits(a, n, t, s, r) {
      return this._withAdapter(a, RangeFormattingAdapter, o => o.provideDocumentRangesFormattingEdits(URI.revive(n), t, s, r), void 0, r);
    }
    registerOnTypeFormattingEditProvider(a, n, t, s) {
      const r = this._addNewAdapter(new OnTypeFormattingAdapter(this._documents, t), a);
      return this._proxy.$registerOnTypeFormattingSupport(r, this._transformDocumentSelector(n, a), s, a.identifier), this._createDisposable(r);
    }
    $provideOnTypeFormattingEdits(a, n, t, s, r, o) {
      return this._withAdapter(a, OnTypeFormattingAdapter, i => i.provideOnTypeFormattingEdits(URI.revive(n), t, s, r, o), void 0, o);
    }
    registerWorkspaceSymbolProvider(a, n) {
      const t = this._addNewAdapter(new NavigateTypeAdapter(n, this._logService), a);
      return this._proxy.$registerNavigateTypeSupport(t, a.identifier.value, typeof n.resolveWorkspaceSymbol == "function"), this._createDisposable(t);
    }
    $provideWorkspaceSymbols(a, n, t) {
      return this._withAdapter(a, NavigateTypeAdapter, s => s.provideWorkspaceSymbols(n, t), {
        symbols: []
      }, t);
    }
    $resolveWorkspaceSymbol(a, n, t) {
      return this._withAdapter(a, NavigateTypeAdapter, s => s.resolveWorkspaceSymbol(n, t), void 0, void 0);
    }
    $releaseWorkspaceSymbols(a, n) {
      this._withAdapter(a, NavigateTypeAdapter, t => t.releaseWorkspaceSymbols(n), void 0, void 0);
    }
    registerRenameProvider(a, n, t) {
      const s = this._addNewAdapter(new RenameAdapter(this._documents, t, this._logService), a);
      return this._proxy.$registerRenameSupport(s, this._transformDocumentSelector(n, a), RenameAdapter.supportsResolving(t)), this._createDisposable(s);
    }
    $provideRenameEdits(a, n, t, s, r) {
      return this._withAdapter(a, RenameAdapter, o => o.provideRenameEdits(URI.revive(n), t, s, r), void 0, r);
    }
    $resolveRenameLocation(a, n, t, s) {
      return this._withAdapter(a, RenameAdapter, r => r.resolveRenameLocation(URI.revive(n), t, s), void 0, s);
    }
    registerNewSymbolNamesProvider(a, n, t) {
      const s = this._addNewAdapter(new NewSymbolNamesAdapter(this._documents, t, this._logService), a);
      return this._proxy.$registerNewSymbolNamesProvider(s, this._transformDocumentSelector(n, a)), this._createDisposable(s);
    }
    $supportsAutomaticNewSymbolNamesTriggerKind(a) {
      return this._withAdapter(a, NewSymbolNamesAdapter, n => n.supportsAutomaticNewSymbolNamesTriggerKind(), !1, void 0);
    }
    $provideNewSymbolNames(a, n, t, s, r) {
      return this._withAdapter(a, NewSymbolNamesAdapter, o => o.provideNewSymbolNames(URI.revive(n), t, s, r), void 0, r);
    }
    registerDocumentSemanticTokensProvider(a, n, t, s) {
      const r = this._addNewAdapter(new DocumentSemanticTokensAdapter(this._documents, t), a),
        o = typeof t.onDidChangeSemanticTokens == "function" ? this._nextHandle() : void 0;
      this._proxy.$registerDocumentSemanticTokensProvider(r, this._transformDocumentSelector(n, a), s, o);
      let i = this._createDisposable(r);
      if (o) {
        const l = t.onDidChangeSemanticTokens(m => this._proxy.$emitDocumentSemanticTokensEvent(o));
        i = Disposable2.from(i, l);
      }
      return i;
    }
    $provideDocumentSemanticTokens(a, n, t, s) {
      return this._withAdapter(a, DocumentSemanticTokensAdapter, r => r.provideDocumentSemanticTokens(URI.revive(n), t, s), null, s);
    }
    $releaseDocumentSemanticTokens(a, n) {
      this._withAdapter(a, DocumentSemanticTokensAdapter, t => t.releaseDocumentSemanticColoring(n), void 0, void 0);
    }
    registerDocumentRangeSemanticTokensProvider(a, n, t, s) {
      const r = this._addNewAdapter(new DocumentRangeSemanticTokensAdapter(this._documents, t), a);
      return this._proxy.$registerDocumentRangeSemanticTokensProvider(r, this._transformDocumentSelector(n, a), s), this._createDisposable(r);
    }
    $provideDocumentRangeSemanticTokens(a, n, t, s) {
      return this._withAdapter(a, DocumentRangeSemanticTokensAdapter, r => r.provideDocumentRangeSemanticTokens(URI.revive(n), t, s), null, s);
    }
    registerCompletionItemProvider(a, n, t, s) {
      const r = this._addNewAdapter(new CompletionsAdapter(this._documents, this._commands.converter, t, this._apiDeprecation, a), a);
      return this._proxy.$registerCompletionsProvider(r, this._transformDocumentSelector(n, a), s, CompletionsAdapter.supportsResolving(t), a.identifier), this._createDisposable(r);
    }
    $provideCompletionItems(a, n, t, s, r) {
      return this._withAdapter(a, CompletionsAdapter, o => o.provideCompletionItems(URI.revive(n), t, s, r), void 0, r);
    }
    $resolveCompletionItem(a, n, t) {
      return this._withAdapter(a, CompletionsAdapter, s => s.resolveCompletionItem(n, t), void 0, t);
    }
    $releaseCompletionItems(a, n) {
      this._withAdapter(a, CompletionsAdapter, t => t.releaseCompletionItems(n), void 0, void 0);
    }
    registerInlineCompletionsProvider(a, n, t, s) {
      const r = new InlineCompletionAdapter(a, this._documents, t, this._commands.converter),
        o = this._addNewAdapter(r, a);
      return this._proxy.$registerInlineCompletionsSupport(o, this._transformDocumentSelector(n, a), r.supportsHandleEvents, ExtensionIdentifier.toKey(a.identifier.value), s?.yieldTo?.map(i => ExtensionIdentifier.toKey(i)) || [], s?.displayName, s?.debounceDelayMs), this._createDisposable(o);
    }
    $provideInlineCompletions(a, n, t, s, r) {
      return this._withAdapter(a, InlineCompletionAdapter, o => o.provideInlineCompletions(URI.revive(n), t, s, r), void 0, r);
    }
    $provideInlineEditsForRange(a, n, t, s, r) {
      return this._withAdapter(a, InlineCompletionAdapter, o => o.provideInlineEditsForRange(URI.revive(n), t, s, r), void 0, r);
    }
    $handleInlineCompletionDidShow(a, n, t, s) {
      this._withAdapter(a, InlineCompletionAdapter, async r => {
        r.handleDidShowCompletionItem(n, t, s);
      }, void 0, void 0);
    }
    $handleInlineCompletionPartialAccept(a, n, t, s, r) {
      this._withAdapter(a, InlineCompletionAdapter, async o => {
        o.handlePartialAccept(n, t, s, r);
      }, void 0, void 0);
    }
    $handleInlineCompletionRejection(a, n, t) {
      this._withAdapter(a, InlineCompletionAdapter, async s => {
        s.handleRejection(n, t);
      }, void 0, void 0);
    }
    $freeInlineCompletionsList(a, n) {
      this._withAdapter(a, InlineCompletionAdapter, async t => {
        t.disposeCompletions(n);
      }, void 0, void 0);
    }
    registerInlineEditProvider(a, n, t) {
      const s = new InlineEditAdapter(a, this._documents, t, this._commands.converter),
        r = this._addNewAdapter(s, a);
      return this._proxy.$registerInlineEditProvider(r, this._transformDocumentSelector(n, a), a.identifier, t.displayName || a.name), this._createDisposable(r);
    }
    $provideInlineEdit(a, n, t, s) {
      return this._withAdapter(a, InlineEditAdapter, r => r.provideInlineEdits(URI.revive(n), t, s), void 0, s);
    }
    $freeInlineEdit(a, n) {
      this._withAdapter(a, InlineEditAdapter, async t => {
        t.disposeEdit(n);
      }, void 0, void 0);
    }
    registerSignatureHelpProvider(a, n, t, s) {
      const r = Array.isArray(s) ? {
          triggerCharacters: s,
          retriggerCharacters: []
        } : s,
        o = this._addNewAdapter(new SignatureHelpAdapter(this._documents, t), a);
      return this._proxy.$registerSignatureHelpProvider(o, this._transformDocumentSelector(n, a), r), this._createDisposable(o);
    }
    $provideSignatureHelp(a, n, t, s, r) {
      return this._withAdapter(a, SignatureHelpAdapter, o => o.provideSignatureHelp(URI.revive(n), t, s, r), void 0, r);
    }
    $releaseSignatureHelp(a, n) {
      this._withAdapter(a, SignatureHelpAdapter, t => t.releaseSignatureHelp(n), void 0, void 0);
    }
    registerInlayHintsProvider(a, n, t) {
      const s = typeof t.onDidChangeInlayHints == "function" ? this._nextHandle() : void 0,
        r = this._addNewAdapter(new InlayHintsAdapter(this._documents, this._commands.converter, t, this._logService, a), a);
      this._proxy.$registerInlayHintsProvider(r, this._transformDocumentSelector(n, a), typeof t.resolveInlayHint == "function", s, _e._extLabel(a));
      let o = this._createDisposable(r);
      if (s !== void 0) {
        const i = t.onDidChangeInlayHints(l => this._proxy.$emitInlayHintsEvent(s));
        o = Disposable2.from(o, i);
      }
      return o;
    }
    $provideInlayHints(a, n, t, s) {
      return this._withAdapter(a, InlayHintsAdapter, r => r.provideInlayHints(URI.revive(n), t, s), void 0, s);
    }
    $resolveInlayHint(a, n, t) {
      return this._withAdapter(a, InlayHintsAdapter, s => s.resolveInlayHint(n, t), void 0, t);
    }
    $releaseInlayHints(a, n) {
      this._withAdapter(a, InlayHintsAdapter, t => t.releaseHints(n), void 0, void 0);
    }
    registerDocumentLinkProvider(a, n, t) {
      const s = this._addNewAdapter(new LinkProviderAdapter(this._documents, t), a);
      return this._proxy.$registerDocumentLinkProvider(s, this._transformDocumentSelector(n, a), typeof t.resolveDocumentLink == "function"), this._createDisposable(s);
    }
    $provideDocumentLinks(a, n, t) {
      return this._withAdapter(a, LinkProviderAdapter, s => s.provideLinks(URI.revive(n), t), void 0, t, n.scheme === "output");
    }
    $resolveDocumentLink(a, n, t) {
      return this._withAdapter(a, LinkProviderAdapter, s => s.resolveLink(n, t), void 0, void 0, !0);
    }
    $releaseDocumentLinks(a, n) {
      this._withAdapter(a, LinkProviderAdapter, t => t.releaseLinks(n), void 0, void 0, !0);
    }
    registerColorProvider(a, n, t) {
      const s = this._addNewAdapter(new ColorProviderAdapter(this._documents, t), a);
      return this._proxy.$registerDocumentColorProvider(s, this._transformDocumentSelector(n, a)), this._createDisposable(s);
    }
    $provideDocumentColors(a, n, t) {
      return this._withAdapter(a, ColorProviderAdapter, s => s.provideColors(URI.revive(n), t), [], t);
    }
    $provideColorPresentations(a, n, t, s) {
      return this._withAdapter(a, ColorProviderAdapter, r => r.provideColorPresentations(URI.revive(n), t, s), void 0, s);
    }
    registerFoldingRangeProvider(a, n, t) {
      const s = this._nextHandle(),
        r = typeof t.onDidChangeFoldingRanges == "function" ? this._nextHandle() : void 0;
      this._adapter.set(s, new AdapterData(new FoldingProviderAdapter(this._documents, t), a)), this._proxy.$registerFoldingRangeProvider(s, this._transformDocumentSelector(n, a), a.identifier, r);
      let o = this._createDisposable(s);
      if (r !== void 0) {
        const i = t.onDidChangeFoldingRanges(() => this._proxy.$emitFoldingRangeEvent(r));
        o = Disposable2.from(o, i);
      }
      return o;
    }
    $provideFoldingRanges(a, n, t, s) {
      return this._withAdapter(a, FoldingProviderAdapter, r => r.provideFoldingRanges(URI.revive(n), t, s), void 0, s);
    }
    registerSelectionRangeProvider(a, n, t) {
      const s = this._addNewAdapter(new SelectionRangeAdapter(this._documents, t, this._logService), a);
      return this._proxy.$registerSelectionRangeProvider(s, this._transformDocumentSelector(n, a)), this._createDisposable(s);
    }
    $provideSelectionRanges(a, n, t, s) {
      return this._withAdapter(a, SelectionRangeAdapter, r => r.provideSelectionRanges(URI.revive(n), t, s), [], s);
    }
    registerCallHierarchyProvider(a, n, t) {
      const s = this._addNewAdapter(new CallHierarchyAdapter(this._documents, t), a);
      return this._proxy.$registerCallHierarchyProvider(s, this._transformDocumentSelector(n, a)), this._createDisposable(s);
    }
    $prepareCallHierarchy(a, n, t, s) {
      return this._withAdapter(a, CallHierarchyAdapter, r => Promise.resolve(r.prepareSession(URI.revive(n), t, s)), void 0, s);
    }
    $provideCallHierarchyIncomingCalls(a, n, t, s) {
      return this._withAdapter(a, CallHierarchyAdapter, r => r.provideCallsTo(n, t, s), void 0, s);
    }
    $provideCallHierarchyOutgoingCalls(a, n, t, s) {
      return this._withAdapter(a, CallHierarchyAdapter, r => r.provideCallsFrom(n, t, s), void 0, s);
    }
    $releaseCallHierarchy(a, n) {
      this._withAdapter(a, CallHierarchyAdapter, t => Promise.resolve(t.releaseSession(n)), void 0, void 0);
    }
    registerTypeHierarchyProvider(a, n, t) {
      const s = this._addNewAdapter(new TypeHierarchyAdapter(this._documents, t), a);
      return this._proxy.$registerTypeHierarchyProvider(s, this._transformDocumentSelector(n, a)), this._createDisposable(s);
    }
    $prepareTypeHierarchy(a, n, t, s) {
      return this._withAdapter(a, TypeHierarchyAdapter, r => Promise.resolve(r.prepareSession(URI.revive(n), t, s)), void 0, s);
    }
    $provideTypeHierarchySupertypes(a, n, t, s) {
      return this._withAdapter(a, TypeHierarchyAdapter, r => r.provideSupertypes(n, t, s), void 0, s);
    }
    $provideTypeHierarchySubtypes(a, n, t, s) {
      return this._withAdapter(a, TypeHierarchyAdapter, r => r.provideSubtypes(n, t, s), void 0, s);
    }
    $releaseTypeHierarchy(a, n) {
      this._withAdapter(a, TypeHierarchyAdapter, t => Promise.resolve(t.releaseSession(n)), void 0, void 0);
    }
    registerDocumentOnDropEditProvider(a, n, t, s) {
      const r = this._nextHandle();
      return this._adapter.set(r, new AdapterData(new DocumentDropEditAdapter(this._proxy, this._documents, t, r, a), a)), this._proxy.$registerDocumentOnDropEditProvider(r, this._transformDocumentSelector(n, a), s ? {
        supportsResolve: !!t.resolveDocumentDropEdit,
        dropMimeTypes: s.dropMimeTypes,
        providedDropKinds: s.providedDropEditKinds?.map(o => o.value)
      } : void 0), this._createDisposable(r);
    }
    $provideDocumentOnDropEdits(a, n, t, s, r, o) {
      return this._withAdapter(a, DocumentDropEditAdapter, i => Promise.resolve(i.provideDocumentOnDropEdits(n, URI.revive(t), s, r, o)), void 0, void 0);
    }
    $resolveDropEdit(a, n, t) {
      return this._withAdapter(a, DocumentDropEditAdapter, s => s.resolveDropEdit(n, t), {}, void 0);
    }
    $releaseDocumentOnDropEdits(a, n) {
      this._withAdapter(a, DocumentDropEditAdapter, t => Promise.resolve(t.releaseDropEdits(n)), void 0, void 0);
    }
    registerDocumentPasteEditProvider(a, n, t, s) {
      const r = this._nextHandle();
      return this._adapter.set(r, new AdapterData(new DocumentPasteEditProvider(this._proxy, this._documents, t, r, a), a)), this._proxy.$registerPasteEditProvider(r, this._transformDocumentSelector(n, a), {
        supportsCopy: !!t.prepareDocumentPaste,
        supportsPaste: !!t.provideDocumentPasteEdits,
        supportsResolve: !!t.resolveDocumentPasteEdit,
        providedPasteEditKinds: s.providedPasteEditKinds?.map(o => o.value),
        copyMimeTypes: s.copyMimeTypes,
        pasteMimeTypes: s.pasteMimeTypes
      }), this._createDisposable(r);
    }
    $prepareDocumentPaste(a, n, t, s, r) {
      return this._withAdapter(a, DocumentPasteEditProvider, o => o.prepareDocumentPaste(URI.revive(n), t, s, r), void 0, r);
    }
    $providePasteEdits(a, n, t, s, r, o, i) {
      return this._withAdapter(a, DocumentPasteEditProvider, l => l.providePasteEdits(n, URI.revive(t), s, r, o, i), void 0, i);
    }
    $resolvePasteEdit(a, n, t) {
      return this._withAdapter(a, DocumentPasteEditProvider, s => s.resolvePasteEdit(n, t), {}, void 0);
    }
    $releasePasteEdits(a, n) {
      this._withAdapter(a, DocumentPasteEditProvider, t => Promise.resolve(t.releasePasteEdits(n)), void 0, void 0);
    }
    static _serializeRegExp(a) {
      return {
        pattern: a.source,
        flags: a.flags
      };
    }
    static _serializeIndentationRule(a) {
      return {
        decreaseIndentPattern: _e._serializeRegExp(a.decreaseIndentPattern),
        increaseIndentPattern: _e._serializeRegExp(a.increaseIndentPattern),
        indentNextLinePattern: a.indentNextLinePattern ? _e._serializeRegExp(a.indentNextLinePattern) : void 0,
        unIndentedLinePattern: a.unIndentedLinePattern ? _e._serializeRegExp(a.unIndentedLinePattern) : void 0
      };
    }
    static _serializeOnEnterRule(a) {
      return {
        beforeText: _e._serializeRegExp(a.beforeText),
        afterText: a.afterText ? _e._serializeRegExp(a.afterText) : void 0,
        previousLineText: a.previousLineText ? _e._serializeRegExp(a.previousLineText) : void 0,
        action: a.action
      };
    }
    static _serializeOnEnterRules(a) {
      return a.map(_e._serializeOnEnterRule);
    }
    static _serializeAutoClosingPair(a) {
      return {
        open: a.open,
        close: a.close,
        notIn: a.notIn ? a.notIn.map(n => SyntaxTokenType.toString(n)) : void 0
      };
    }
    static _serializeAutoClosingPairs(a) {
      return a.map(_e._serializeAutoClosingPair);
    }
    setLanguageConfiguration(a, n, t) {
      const {
        wordPattern: s
      } = t;
      if (s && regExpLeadsToEndlessLoop(s)) throw new Error(`Invalid language configuration: wordPattern '${s}' is not allowed to match the empty string.`);
      s ? this._documents.setWordDefinitionFor(n, s) : this._documents.setWordDefinitionFor(n, void 0), t.__electricCharacterSupport && this._apiDeprecation.report("LanguageConfiguration.__electricCharacterSupport", a, "Do not use."), t.__characterPairSupport && this._apiDeprecation.report("LanguageConfiguration.__characterPairSupport", a, "Do not use.");
      const r = this._nextHandle(),
        o = {
          comments: t.comments,
          brackets: t.brackets,
          wordPattern: t.wordPattern ? _e._serializeRegExp(t.wordPattern) : void 0,
          indentationRules: t.indentationRules ? _e._serializeIndentationRule(t.indentationRules) : void 0,
          onEnterRules: t.onEnterRules ? _e._serializeOnEnterRules(t.onEnterRules) : void 0,
          __electricCharacterSupport: t.__electricCharacterSupport,
          __characterPairSupport: t.__characterPairSupport,
          autoClosingPairs: t.autoClosingPairs ? _e._serializeAutoClosingPairs(t.autoClosingPairs) : void 0
        };
      return this._proxy.$setLanguageConfiguration(r, n, o), this._createDisposable(r);
    }
    $setWordDefinitions(a) {
      for (const n of a) this._documents.setWordDefinitionFor(n.languageId, new RegExp(n.regexSource, n.regexFlags));
    }
  }