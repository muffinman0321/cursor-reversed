Ow.dropIntoEditorDecorationOptions = Zd.register({
        description: "workbench-dnd-target",
        className: "dnd-target"
      }), Ow = re([C(3, wt), C(4, ic), C(5, Wn), C(6, Tn), C(7, Gr), C(8, pi), C(9, Cm), C(10, bC), C(11, sl), C(12, EY)], Ow), AQc = 0, RQc = class {
        constructor(e, t, n, i, r, s) {
          this.model = e, this.viewModel = t, this.view = n, this.hasRealView = i, this.listenersToRemove = r, this.attachedView = s;
        }
        dispose() {
          Oo(this.listenersToRemove), this.model.onBeforeDetached(this.attachedView), this.hasRealView && this.view.dispose(), this.viewModel.dispose();
        }
      }, bus = class extends Ee {
        constructor(e) {
          super(), this._emitterOptions = e, this._onDidChangeToTrue = this._register(new be(this._emitterOptions)), this.onDidChangeToTrue = this._onDidChangeToTrue.event, this._onDidChangeToFalse = this._register(new be(this._emitterOptions)), this.onDidChangeToFalse = this._onDidChangeToFalse.event, this._value = 0;
        }
        setValue(e) {
          const t = e ? 2 : 1;
          this._value !== t && (this._value = t, this._value === 2 ? this._onDidChangeToTrue.fire() : this._value === 1 && this._onDidChangeToFalse.fire());
        }
      }, v$ = class extends be {
        constructor(e, t) {
          super({
            deliveryQueue: t
          }), this._contributions = e;
        }
        fire(e) {
          this._contributions.onBeforeInteractionEvent(), super.fire(e);
        }
      }, MQc = class extends Ee {
        constructor(e, t, n) {
          super(), this._editor = e, t.createKey("editorId", e.getId()), this._editorSimpleInput = mn.editorSimpleInput.bindTo(t), this._editorFocus = mn.focus.bindTo(t), this._textInputFocus = mn.textInputFocus.bindTo(t), this._editorTextFocus = mn.editorTextFocus.bindTo(t), this._tabMovesFocus = mn.tabMovesFocus.bindTo(t), this._editorReadonly = mn.readOnly.bindTo(t), this._inDiffEditor = mn.inDiffEditor.bindTo(t), this._editorColumnSelection = mn.columnSelection.bindTo(t), this._hasMultipleSelections = mn.hasMultipleSelections.bindTo(t), this._hasNonEmptySelection = mn.hasNonEmptySelection.bindTo(t), this._canUndo = mn.canUndo.bindTo(t), this._canRedo = mn.canRedo.bindTo(t), this._register(this._editor.onDidChangeConfiguration(() => this._updateFromConfig())), this._register(this._editor.onDidChangeCursorSelection(() => this._updateFromSelection())), this._register(this._editor.onDidFocusEditorWidget(() => this._updateFromFocus())), this._register(this._editor.onDidBlurEditorWidget(() => this._updateFromFocus())), this._register(this._editor.onDidFocusEditorText(() => {
            !this._editorReadonly.get() && !this._editor.isChatCodeblock && n.registerEvent("editor.focus"), this._updateFromFocus();
          })), this._register(this._editor.onDidBlurEditorText(() => this._updateFromFocus())), this._register(this._editor.onDidChangeModel(() => this._updateFromModel())), this._register(this._editor.onDidChangeConfiguration(() => this._updateFromModel())), this._register(t0e.onDidChangeTabFocus(i => this._tabMovesFocus.set(i))), this._updateFromConfig(), this._updateFromSelection(), this._updateFromFocus(), this._updateFromModel(), this._editorSimpleInput.set(this._editor.isSimpleWidget);
        }
        _updateFromConfig() {
          const e = this._editor.getOptions();
          this._tabMovesFocus.set(t0e.getTabFocusMode()), this._editorReadonly.set(e.get(96)), this._inDiffEditor.set(e.get(63)), this._editorColumnSelection.set(e.get(22));
        }
        _updateFromSelection() {
          const e = this._editor.getSelections();
          e ? (this._hasMultipleSelections.set(e.length > 1), this._hasNonEmptySelection.set(e.some(t => !t.isEmpty()))) : (this._hasMultipleSelections.reset(), this._hasNonEmptySelection.reset());
        }
        _updateFromFocus() {
          this._editorFocus.set(this._editor.hasWidgetFocus() && !this._editor.isSimpleWidget), this._editorTextFocus.set(this._editor.hasTextFocus() && !this._editor.isSimpleWidget), this._textInputFocus.set(this._editor.hasTextFocus());
        }
        _updateFromModel() {
          const e = this._editor.getModel();
          this._canUndo.set(!!(e && e.canUndo())), this._canRedo.set(!!(e && e.canRedo()));
        }
      }, DQc = class extends Ee {
        constructor(e, t, n) {
          super(), this._editor = e, this._contextKeyService = t, this._languageFeaturesService = n, this._langId = mn.languageId.bindTo(t), this._hasCompletionItemProvider = mn.hasCompletionItemProvider.bindTo(t), this._hasCodeActionsProvider = mn.hasCodeActionsProvider.bindTo(t), this._hasCodeLensProvider = mn.hasCodeLensProvider.bindTo(t), this._hasDefinitionProvider = mn.hasDefinitionProvider.bindTo(t), this._hasDeclarationProvider = mn.hasDeclarationProvider.bindTo(t), this._hasImplementationProvider = mn.hasImplementationProvider.bindTo(t), this._hasTypeDefinitionProvider = mn.hasTypeDefinitionProvider.bindTo(t), this._hasHoverProvider = mn.hasHoverProvider.bindTo(t), this._hasDocumentHighlightProvider = mn.hasDocumentHighlightProvider.bindTo(t), this._hasDocumentSymbolProvider = mn.hasDocumentSymbolProvider.bindTo(t), this._hasReferenceProvider = mn.hasReferenceProvider.bindTo(t), this._hasRenameProvider = mn.hasRenameProvider.bindTo(t), this._hasSignatureHelpProvider = mn.hasSignatureHelpProvider.bindTo(t), this._hasInlayHintsProvider = mn.hasInlayHintsProvider.bindTo(t), this._hasDocumentFormattingProvider = mn.hasDocumentFormattingProvider.bindTo(t), this._hasDocumentSelectionFormattingProvider = mn.hasDocumentSelectionFormattingProvider.bindTo(t), this._hasMultipleDocumentFormattingProvider = mn.hasMultipleDocumentFormattingProvider.bindTo(t), this._hasMultipleDocumentSelectionFormattingProvider = mn.hasMultipleDocumentSelectionFormattingProvider.bindTo(t), this._isInEmbeddedEditor = mn.isInEmbeddedEditor.bindTo(t);
          const i = () => this._update();
          this._register(e.onDidChangeModel(i)), this._register(e.onDidChangeModelLanguage(i)), this._register(n.completionProvider.onDidChange(i)), this._register(n.codeActionProvider.onDidChange(i)), this._register(n.codeLensProvider.onDidChange(i)), this._register(n.definitionProvider.onDidChange(i)), this._register(n.declarationProvider.onDidChange(i)), this._register(n.implementationProvider.onDidChange(i)), this._register(n.typeDefinitionProvider.onDidChange(i)), this._register(n.hoverProvider.onDidChange(i)), this._register(n.documentHighlightProvider.onDidChange(i)), this._register(n.documentSymbolProvider.onDidChange(i)), this._register(n.referenceProvider.onDidChange(i)), this._register(n.renameProvider.onDidChange(i)), this._register(n.documentFormattingEditProvider.onDidChange(i)), this._register(n.documentRangeFormattingEditProvider.onDidChange(i)), this._register(n.signatureHelpProvider.onDidChange(i)), this._register(n.inlayHintsProvider.onDidChange(i)), i();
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
          const e = this._editor.getModel();
          if (!e) {
            this.reset();
            return;
          }
          this._contextKeyService.bufferChangeEvents(() => {
            this._langId.set(e.getLanguageId()), this._hasCompletionItemProvider.set(this._languageFeaturesService.completionProvider.has(e)), this._hasCodeActionsProvider.set(this._languageFeaturesService.codeActionProvider.has(e)), this._hasCodeLensProvider.set(this._languageFeaturesService.codeLensProvider.has(e)), this._hasDefinitionProvider.set(this._languageFeaturesService.definitionProvider.has(e)), this._hasDeclarationProvider.set(this._languageFeaturesService.declarationProvider.has(e)), this._hasImplementationProvider.set(this._languageFeaturesService.implementationProvider.has(e)), this._hasTypeDefinitionProvider.set(this._languageFeaturesService.typeDefinitionProvider.has(e)), this._hasHoverProvider.set(this._languageFeaturesService.hoverProvider.has(e)), this._hasDocumentHighlightProvider.set(this._languageFeaturesService.documentHighlightProvider.has(e)), this._hasDocumentSymbolProvider.set(this._languageFeaturesService.documentSymbolProvider.has(e)), this._hasReferenceProvider.set(this._languageFeaturesService.referenceProvider.has(e)), this._hasRenameProvider.set(this._languageFeaturesService.renameProvider.has(e)), this._hasSignatureHelpProvider.set(this._languageFeaturesService.signatureHelpProvider.has(e)), this._hasInlayHintsProvider.set(this._languageFeaturesService.inlayHintsProvider.has(e)), this._hasDocumentFormattingProvider.set(this._languageFeaturesService.documentFormattingEditProvider.has(e) || this._languageFeaturesService.documentRangeFormattingEditProvider.has(e)), this._hasDocumentSelectionFormattingProvider.set(this._languageFeaturesService.documentRangeFormattingEditProvider.has(e)), this._hasMultipleDocumentFormattingProvider.set(this._languageFeaturesService.documentFormattingEditProvider.all(e).length + this._languageFeaturesService.documentRangeFormattingEditProvider.all(e).length > 1), this._hasMultipleDocumentSelectionFormattingProvider.set(this._languageFeaturesService.documentRangeFormattingEditProvider.all(e).length > 1), this._isInEmbeddedEditor.set(e.uri.scheme === ft.walkThroughSnippet || e.uri.scheme === ft.vscodeChatCodeBlock);
          });
        }
      }, PQc = class {
        constructor(e, t) {
          this._editor = e, this._decorationIds = [], this._isChangingDecorations = !1, Array.isArray(t) && t.length > 0 && this.set(t);
        }
        get length() {
          return this._decorationIds.length;
        }
        onDidChange(e, t, n) {
          return this._editor.onDidChangeModelDecorations(i => {
            this._isChangingDecorations || e.call(t, i);
          }, n);
        }
        getRange(e) {
          return !this._editor.hasModel() || e >= this._decorationIds.length ? null : this._editor.getModel().getDecorationRange(this._decorationIds[e]);
        }
        getRanges() {
          if (!this._editor.hasModel()) return [];
          const e = this._editor.getModel(),
            t = [];
          for (const n of this._decorationIds) {
            const i = e.getDecorationRange(n);
            i && t.push(i);
          }
          return t;
        }
        has(e) {
          return this._decorationIds.includes(e.id);
        }
        clear() {
          this._decorationIds.length !== 0 && this.set([]);
        }
        set(e) {
          try {
            this._isChangingDecorations = !0, this._editor.changeDecorations(t => {
              this._decorationIds = t.deltaDecorations(this._decorationIds, e);
            });
          } finally {
            this._isChangingDecorations = !1;
          }
          return this._decorationIds;
        }
        append(e) {
          let t = [];
          try {
            this._isChangingDecorations = !0, this._editor.changeDecorations(n => {
              t = n.deltaDecorations([], e), this._decorationIds = this._decorationIds.concat(t);
            });
          } finally {
            this._isChangingDecorations = !1;
          }
          return t;
        }
      }, LQc = encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 6 3' enable-background='new 0 0 6 3' height='3' width='6'><g fill='"), NQc = encodeURIComponent("'><polygon points='5.5,0 2.5,3 1.1,3 4.1,0'/><polygon points='4,0 6,2 6,0.6 5.4,0'/><polygon points='0,2 1,3 2.4,3 0,0.6'/></g></svg>"), OQc = encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" height="3" width="12"><g fill="'), FQc = encodeURIComponent('"><circle cx="1" cy="1" r="1"/><circle cx="5" cy="1" r="1"/><circle cx="9" cy="1" r="1"/></g></svg>'), yx((e, t) => {
        const n = e.getColor(sse);
        n && (t.addRule(`.monaco-editor .squiggly-error { background: url("data:image/svg+xml,${Wft(n)}") repeat-x bottom left; }`), t.addRule(`:root { --monaco-editor-error-decoration: url("data:image/svg+xml,${Wft(n)}"); }`));
        const i = e.getColor(ise);
        i && t.addRule(`.monaco-editor .squiggly-ai { background: url("data:image/svg+xml,${Wft(i)}") repeat-x bottom left; }`);
        const r = e.getColor(x5);
        r && (t.addRule(`.monaco-editor .squiggly-warning { background: url("data:image/svg+xml,${Wft(r)}") repeat-x bottom left; }`), t.addRule(`:root { --monaco-editor-warning-decoration: url("data:image/svg+xml,${Wft(r)}"); }`));
        const s = e.getColor(AU);
        s && (t.addRule(`.monaco-editor .squiggly-info { background: url("data:image/svg+xml,${Wft(s)}") repeat-x bottom left; }`), t.addRule(`:root { --monaco-editor-info-decoration: url("data:image/svg+xml,${Wft(s)}"); }`));
        const o = e.getColor(KWc);
        o && (t.addRule(`.monaco-editor .squiggly-hint { background: url("data:image/svg+xml,${xQc(o)}") no-repeat bottom left; }`), t.addRule(`:root { --monaco-editor-hint-decoration: url("data:image/svg+xml,${xQc(o)}"); }`));
        const a = e.getColor(lqc);
        a && (t.addRule(`.monaco-editor.showUnused .squiggly-inline-unnecessary { opacity: ${a.rgba.a}; }`), t.addRule(`:root { --monaco-editor-unnecessary-decoration-opacity: ${a.rgba.a}; }`));
      })