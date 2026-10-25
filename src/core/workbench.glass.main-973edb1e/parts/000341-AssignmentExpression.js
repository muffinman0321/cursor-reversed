k4.dropIntoEditorDecorationOptions = eg.register({
        description: "workbench-dnd-target",
        className: "dnd-target"
      }), k4 = Ae([F(3, _n), F(4, Xu), F(5, sr), F(6, Dr), F(7, Ul), F(8, $r), F(9, Q1), F(10, yA), F(11, Dd), F(12, ohe)], k4), Iah = 0, xah = class {
        constructor(t, e, n, i, r, s) {
          this.model = t, this.viewModel = e, this.view = n, this.hasRealView = i, this.listenersToRemove = r, this.attachedView = s;
        }
        dispose() {
          Bc(this.listenersToRemove), this.model.onBeforeDetached(this.attachedView), this.hasRealView && this.view.dispose(), this.viewModel.dispose();
        }
      }, GZo = class extends at {
        constructor(t) {
          super(), this._emitterOptions = t, this._onDidChangeToTrue = this._register(new Ze(this._emitterOptions)), this.onDidChangeToTrue = this._onDidChangeToTrue.event, this._onDidChangeToFalse = this._register(new Ze(this._emitterOptions)), this.onDidChangeToFalse = this._onDidChangeToFalse.event, this._value = 0;
        }
        setValue(t) {
          const e = t ? 2 : 1;
          this._value !== e && (this._value = e, this._value === 2 ? this._onDidChangeToTrue.fire() : this._value === 1 && this._onDidChangeToFalse.fire());
        }
      }, DY = class extends Ze {
        constructor(t, e) {
          super({
            deliveryQueue: e
          }), this._contributions = t;
        }
        fire(t) {
          this._contributions.onBeforeInteractionEvent(), super.fire(t);
        }
      }, Aah = class extends at {
        constructor(t, e, n) {
          super(), this._editor = t, e.createKey("editorId", t.getId()), this._editorSimpleInput = ui.editorSimpleInput.bindTo(e), this._editorFocus = ui.focus.bindTo(e), this._textInputFocus = ui.textInputFocus.bindTo(e), this._editorTextFocus = ui.editorTextFocus.bindTo(e), this._tabMovesFocus = ui.tabMovesFocus.bindTo(e), this._editorReadonly = ui.readOnly.bindTo(e), this._inDiffEditor = ui.inDiffEditor.bindTo(e), this._editorColumnSelection = ui.columnSelection.bindTo(e), this._hasMultipleSelections = ui.hasMultipleSelections.bindTo(e), this._hasNonEmptySelection = ui.hasNonEmptySelection.bindTo(e), this._canUndo = ui.canUndo.bindTo(e), this._canRedo = ui.canRedo.bindTo(e), this._register(this._editor.onDidChangeConfiguration(() => this._updateFromConfig())), this._register(this._editor.onDidChangeCursorSelection(() => this._updateFromSelection())), this._register(this._editor.onDidFocusEditorWidget(() => this._updateFromFocus())), this._register(this._editor.onDidBlurEditorWidget(() => this._updateFromFocus())), this._register(this._editor.onDidFocusEditorText(() => {
            !this._editorReadonly.get() && !this._editor.isChatCodeblock && n.registerEvent("editor.focus"), this._updateFromFocus();
          })), this._register(this._editor.onDidBlurEditorText(() => this._updateFromFocus())), this._register(this._editor.onDidChangeModel(() => this._updateFromModel())), this._register(this._editor.onDidChangeConfiguration(() => this._updateFromModel())), this._register(oRe.onDidChangeTabFocus(i => this._tabMovesFocus.set(i))), this._updateFromConfig(), this._updateFromSelection(), this._updateFromFocus(), this._updateFromModel(), this._editorSimpleInput.set(this._editor.isSimpleWidget);
        }
        _updateFromConfig() {
          const t = this._editor.getOptions();
          this._tabMovesFocus.set(oRe.getTabFocusMode()), this._editorReadonly.set(t.get(96)), this._inDiffEditor.set(t.get(63)), this._editorColumnSelection.set(t.get(22));
        }
        _updateFromSelection() {
          const t = this._editor.getSelections();
          t ? (this._hasMultipleSelections.set(t.length > 1), this._hasNonEmptySelection.set(t.some(e => !e.isEmpty()))) : (this._hasMultipleSelections.reset(), this._hasNonEmptySelection.reset());
        }
        _updateFromFocus() {
          this._editorFocus.set(this._editor.hasWidgetFocus() && !this._editor.isSimpleWidget), this._editorTextFocus.set(this._editor.hasTextFocus() && !this._editor.isSimpleWidget), this._textInputFocus.set(this._editor.hasTextFocus());
        }
        _updateFromModel() {
          const t = this._editor.getModel();
          this._canUndo.set(!!(t && t.canUndo())), this._canRedo.set(!!(t && t.canRedo()));
        }
      }, Rah = class extends at {
        constructor(t, e, n) {
          super(), this._editor = t, this._contextKeyService = e, this._languageFeaturesService = n, this._langId = ui.languageId.bindTo(e), this._hasCompletionItemProvider = ui.hasCompletionItemProvider.bindTo(e), this._hasCodeActionsProvider = ui.hasCodeActionsProvider.bindTo(e), this._hasCodeLensProvider = ui.hasCodeLensProvider.bindTo(e), this._hasDefinitionProvider = ui.hasDefinitionProvider.bindTo(e), this._hasDeclarationProvider = ui.hasDeclarationProvider.bindTo(e), this._hasImplementationProvider = ui.hasImplementationProvider.bindTo(e), this._hasTypeDefinitionProvider = ui.hasTypeDefinitionProvider.bindTo(e), this._hasHoverProvider = ui.hasHoverProvider.bindTo(e), this._hasDocumentHighlightProvider = ui.hasDocumentHighlightProvider.bindTo(e), this._hasDocumentSymbolProvider = ui.hasDocumentSymbolProvider.bindTo(e), this._hasReferenceProvider = ui.hasReferenceProvider.bindTo(e), this._hasRenameProvider = ui.hasRenameProvider.bindTo(e), this._hasSignatureHelpProvider = ui.hasSignatureHelpProvider.bindTo(e), this._hasInlayHintsProvider = ui.hasInlayHintsProvider.bindTo(e), this._hasDocumentFormattingProvider = ui.hasDocumentFormattingProvider.bindTo(e), this._hasDocumentSelectionFormattingProvider = ui.hasDocumentSelectionFormattingProvider.bindTo(e), this._hasMultipleDocumentFormattingProvider = ui.hasMultipleDocumentFormattingProvider.bindTo(e), this._hasMultipleDocumentSelectionFormattingProvider = ui.hasMultipleDocumentSelectionFormattingProvider.bindTo(e), this._isInEmbeddedEditor = ui.isInEmbeddedEditor.bindTo(e);
          const i = () => this._update();
          this._register(t.onDidChangeModel(i)), this._register(t.onDidChangeModelLanguage(i)), this._register(n.completionProvider.onDidChange(i)), this._register(n.codeActionProvider.onDidChange(i)), this._register(n.codeLensProvider.onDidChange(i)), this._register(n.definitionProvider.onDidChange(i)), this._register(n.declarationProvider.onDidChange(i)), this._register(n.implementationProvider.onDidChange(i)), this._register(n.typeDefinitionProvider.onDidChange(i)), this._register(n.hoverProvider.onDidChange(i)), this._register(n.documentHighlightProvider.onDidChange(i)), this._register(n.documentSymbolProvider.onDidChange(i)), this._register(n.referenceProvider.onDidChange(i)), this._register(n.renameProvider.onDidChange(i)), this._register(n.documentFormattingEditProvider.onDidChange(i)), this._register(n.documentRangeFormattingEditProvider.onDidChange(i)), this._register(n.signatureHelpProvider.onDidChange(i)), this._register(n.inlayHintsProvider.onDidChange(i)), i();
        }
        dispose() {
          super.dispose();
        }
        reset() {
          this._contextKeyService.bufferChangeEvents(() => {
            this._langId.reset(), this._hasCompletionItemProvider.reset(), this._hasCodeActionsProvider.reset(), this._hasCodeLensProvider.reset(), this._hasDefinitionProvider.reset(), this._hasDeclarationProvider.reset(), this._hasImplementationProvider.reset(), this._hasTypeDefinitionProvider.reset(), this._hasHoverProvider.reset(), this._hasDocumentHighlightProvider.reset(), this._hasDocumentSymbolProvider.reset(), this._hasReferenceProvider.reset(), this._hasRenameProvider.reset(), this._hasDocumentFormattingProvider.reset(), this._hasDocumentSelectionFormattingProvider.reset(), this._hasSignatureHelpProvider.reset(), this._isInEmbeddedEditor.reset();
          });
        }
        _update() {
          const t = this._editor.getModel();
          if (!t) {
            this.reset();
            return;
          }
          this._contextKeyService.bufferChangeEvents(() => {
            this._langId.set(t.getLanguageId()), this._hasCompletionItemProvider.set(this._languageFeaturesService.completionProvider.has(t)), this._hasCodeActionsProvider.set(this._languageFeaturesService.codeActionProvider.has(t)), this._hasCodeLensProvider.set(this._languageFeaturesService.codeLensProvider.has(t)), this._hasDefinitionProvider.set(this._languageFeaturesService.definitionProvider.has(t)), this._hasDeclarationProvider.set(this._languageFeaturesService.declarationProvider.has(t)), this._hasImplementationProvider.set(this._languageFeaturesService.implementationProvider.has(t)), this._hasTypeDefinitionProvider.set(this._languageFeaturesService.typeDefinitionProvider.has(t)), this._hasHoverProvider.set(this._languageFeaturesService.hoverProvider.has(t)), this._hasDocumentHighlightProvider.set(this._languageFeaturesService.documentHighlightProvider.has(t)), this._hasDocumentSymbolProvider.set(this._languageFeaturesService.documentSymbolProvider.has(t)), this._hasReferenceProvider.set(this._languageFeaturesService.referenceProvider.has(t)), this._hasRenameProvider.set(this._languageFeaturesService.renameProvider.has(t)), this._hasSignatureHelpProvider.set(this._languageFeaturesService.signatureHelpProvider.has(t)), this._hasInlayHintsProvider.set(this._languageFeaturesService.inlayHintsProvider.has(t)), this._hasDocumentFormattingProvider.set(this._languageFeaturesService.documentFormattingEditProvider.has(t) || this._languageFeaturesService.documentRangeFormattingEditProvider.has(t)), this._hasDocumentSelectionFormattingProvider.set(this._languageFeaturesService.documentRangeFormattingEditProvider.has(t)), this._hasMultipleDocumentFormattingProvider.set(this._languageFeaturesService.documentFormattingEditProvider.all(t).length + this._languageFeaturesService.documentRangeFormattingEditProvider.all(t).length > 1), this._hasMultipleDocumentSelectionFormattingProvider.set(this._languageFeaturesService.documentRangeFormattingEditProvider.all(t).length > 1), this._isInEmbeddedEditor.set(t.uri.scheme === Mt.walkThroughSnippet || t.uri.scheme === Mt.vscodeChatCodeBlock);
          });
        }
      }, Pah = class {
        constructor(t, e) {
          this._editor = t, this._decorationIds = [], this._isChangingDecorations = !1, Array.isArray(e) && e.length > 0 && this.set(e);
        }
        get length() {
          return this._decorationIds.length;
        }
        onDidChange(t, e, n) {
          return this._editor.onDidChangeModelDecorations(i => {
            this._isChangingDecorations || t.call(e, i);
          }, n);
        }
        getRange(t) {
          return !this._editor.hasModel() || t >= this._decorationIds.length ? null : this._editor.getModel().getDecorationRange(this._decorationIds[t]);
        }
        getRanges() {
          if (!this._editor.hasModel()) return [];
          const t = this._editor.getModel(),
            e = [];
          for (const n of this._decorationIds) {
            const i = t.getDecorationRange(n);
            i && e.push(i);
          }
          return e;
        }
        has(t) {
          return this._decorationIds.includes(t.id);
        }
        clear() {
          this._decorationIds.length !== 0 && this.set([]);
        }
        set(t) {
          try {
            this._isChangingDecorations = !0, this._editor.changeDecorations(e => {
              this._decorationIds = e.deltaDecorations(this._decorationIds, t);
            });
          } finally {
            this._isChangingDecorations = !1;
          }
          return this._decorationIds;
        }
        append(t) {
          let e = [];
          try {
            this._isChangingDecorations = !0, this._editor.changeDecorations(n => {
              e = n.deltaDecorations([], t), this._decorationIds = this._decorationIds.concat(e);
            });
          } finally {
            this._isChangingDecorations = !1;
          }
          return e;
        }
      }, Mah = encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 6 3' enable-background='new 0 0 6 3' height='3' width='6'><g fill='"), Dah = encodeURIComponent("'><polygon points='5.5,0 2.5,3 1.1,3 4.1,0'/><polygon points='4,0 6,2 6,0.6 5.4,0'/><polygon points='0,2 1,3 2.4,3 0,0.6'/></g></svg>"), Nah = encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" height="3" width="12"><g fill="'), Lah = encodeURIComponent('"><circle cx="1" cy="1" r="1"/><circle cx="5" cy="1" r="1"/><circle cx="9" cy="1" r="1"/></g></svg>'), Yte((t, e) => {
        const n = t.getColor(L7t);
        n && (e.addRule(`.monaco-editor .squiggly-error { background: url("data:image/svg+xml,${d8t(n)}") repeat-x bottom left; }`), e.addRule(`:root { --monaco-editor-error-decoration: url("data:image/svg+xml,${d8t(n)}"); }`));
        const i = t.getColor(P7t);
        i && e.addRule(`.monaco-editor .squiggly-ai { background: url("data:image/svg+xml,${d8t(i)}") repeat-x bottom left; }`);
        const r = t.getColor(Kte);
        r && (e.addRule(`.monaco-editor .squiggly-warning { background: url("data:image/svg+xml,${d8t(r)}") repeat-x bottom left; }`), e.addRule(`:root { --monaco-editor-warning-decoration: url("data:image/svg+xml,${d8t(r)}"); }`));
        const s = t.getColor(c0e);
        s && (e.addRule(`.monaco-editor .squiggly-info { background: url("data:image/svg+xml,${d8t(s)}") repeat-x bottom left; }`), e.addRule(`:root { --monaco-editor-info-decoration: url("data:image/svg+xml,${d8t(s)}"); }`));
        const o = t.getColor(OZd);
        o && (e.addRule(`.monaco-editor .squiggly-hint { background: url("data:image/svg+xml,${Eah(o)}") no-repeat bottom left; }`), e.addRule(`:root { --monaco-editor-hint-decoration: url("data:image/svg+xml,${Eah(o)}"); }`));
        const a = t.getColor(kth);
        a && (e.addRule(`.monaco-editor.showUnused .squiggly-inline-unnecessary { opacity: ${a.rgba.a}; }`), e.addRule(`:root { --monaco-editor-unnecessary-decoration-opacity: ${a.rgba.a}; }`));
      })