Ow = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
          super(), this.languageConfigurationService = u, this._tooltipService = p, this._deliveryQueue = U6c(), this._contributions = this._register(new IQc()), this._onDidDispose = this._register(new be()), this.onDidDispose = this._onDidDispose.event, this._onDidChangeModelContent = this._register(new be({
            deliveryQueue: this._deliveryQueue
          })), this.onDidChangeModelContent = this._onDidChangeModelContent.event, this._onDidChangeModelLanguage = this._register(new be({
            deliveryQueue: this._deliveryQueue
          })), this.onDidChangeModelLanguage = this._onDidChangeModelLanguage.event, this._onDidChangeModelLanguageConfiguration = this._register(new be({
            deliveryQueue: this._deliveryQueue
          })), this.onDidChangeModelLanguageConfiguration = this._onDidChangeModelLanguageConfiguration.event, this._onDidChangeModelOptions = this._register(new be({
            deliveryQueue: this._deliveryQueue
          })), this.onDidChangeModelOptions = this._onDidChangeModelOptions.event, this._onDidChangeModelDecorations = this._register(new be({
            deliveryQueue: this._deliveryQueue
          })), this.onDidChangeModelDecorations = this._onDidChangeModelDecorations.event, this._onDidChangeModelTokens = this._register(new be({
            deliveryQueue: this._deliveryQueue
          })), this.onDidChangeModelTokens = this._onDidChangeModelTokens.event, this._onDidChangeConfiguration = this._register(new be({
            deliveryQueue: this._deliveryQueue
          })), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._onWillChangeModel = this._register(new be({
            deliveryQueue: this._deliveryQueue
          })), this.onWillChangeModel = this._onWillChangeModel.event, this._onDidChangeModel = this._register(new be({
            deliveryQueue: this._deliveryQueue
          })), this.onDidChangeModel = this._onDidChangeModel.event, this._onDidChangeCursorPosition = this._register(new be({
            deliveryQueue: this._deliveryQueue
          })), this.onDidChangeCursorPosition = this._onDidChangeCursorPosition.event, this._onDidChangeCursorSelection = this._register(new be({
            deliveryQueue: this._deliveryQueue
          })), this.onDidChangeCursorSelection = this._onDidChangeCursorSelection.event, this._onDidAttemptReadOnlyEdit = this._register(new v$(this._contributions, this._deliveryQueue)), this.onDidAttemptReadOnlyEdit = this._onDidAttemptReadOnlyEdit.event, this._onDidLayoutChange = this._register(new be({
            deliveryQueue: this._deliveryQueue
          })), this.onDidLayoutChange = this._onDidLayoutChange.event, this._editorTextFocus = this._register(new bus({
            deliveryQueue: this._deliveryQueue
          })), this.onDidFocusEditorText = this._editorTextFocus.onDidChangeToTrue, this.onDidBlurEditorText = this._editorTextFocus.onDidChangeToFalse, this._editorWidgetFocus = this._register(new bus({
            deliveryQueue: this._deliveryQueue
          })), this.onDidFocusEditorWidget = this._editorWidgetFocus.onDidChangeToTrue, this.onDidBlurEditorWidget = this._editorWidgetFocus.onDidChangeToFalse, this._onWillType = this._register(new v$(this._contributions, this._deliveryQueue)), this.onWillType = this._onWillType.event, this._onDidType = this._register(new v$(this._contributions, this._deliveryQueue)), this.onDidType = this._onDidType.event, this._onDidCompositionStart = this._register(new v$(this._contributions, this._deliveryQueue)), this.onDidCompositionStart = this._onDidCompositionStart.event, this._onDidCompositionEnd = this._register(new v$(this._contributions, this._deliveryQueue)), this.onDidCompositionEnd = this._onDidCompositionEnd.event, this._onDidPaste = this._register(new v$(this._contributions, this._deliveryQueue)), this.onDidPaste = this._onDidPaste.event, this._onMouseUp = this._register(new v$(this._contributions, this._deliveryQueue)), this.onMouseUp = this._onMouseUp.event, this._onMouseDown = this._register(new v$(this._contributions, this._deliveryQueue)), this.onMouseDown = this._onMouseDown.event, this._onMouseDrag = this._register(new v$(this._contributions, this._deliveryQueue)), this.onMouseDrag = this._onMouseDrag.event, this._onMouseDrop = this._register(new v$(this._contributions, this._deliveryQueue)), this.onMouseDrop = this._onMouseDrop.event, this._onMouseDropCanceled = this._register(new v$(this._contributions, this._deliveryQueue)), this.onMouseDropCanceled = this._onMouseDropCanceled.event, this._onDropIntoEditor = this._register(new v$(this._contributions, this._deliveryQueue)), this.onDropIntoEditor = this._onDropIntoEditor.event, this._onContextMenu = this._register(new v$(this._contributions, this._deliveryQueue)), this.onContextMenu = this._onContextMenu.event, this._onMouseMove = this._register(new v$(this._contributions, this._deliveryQueue)), this.onMouseMove = this._onMouseMove.event, this._onMouseLeave = this._register(new v$(this._contributions, this._deliveryQueue)), this.onMouseLeave = this._onMouseLeave.event, this._onMouseWheel = this._register(new v$(this._contributions, this._deliveryQueue)), this.onMouseWheel = this._onMouseWheel.event, this._onKeyUp = this._register(new v$(this._contributions, this._deliveryQueue)), this.onKeyUp = this._onKeyUp.event, this._onKeyDown = this._register(new v$(this._contributions, this._deliveryQueue)), this.onKeyDown = this._onKeyDown.event, this._onDidContentSizeChange = this._register(new be({
            deliveryQueue: this._deliveryQueue
          })), this.onDidContentSizeChange = this._onDidContentSizeChange.event, this._onDidScrollChange = this._register(new be({
            deliveryQueue: this._deliveryQueue
          })), this.onDidScrollChange = this._onDidScrollChange.event, this._onDidChangeViewZones = this._register(new be({
            deliveryQueue: this._deliveryQueue
          })), this.onDidChangeViewZones = this._onDidChangeViewZones.event, this._onDidChangeHiddenAreas = this._register(new be({
            deliveryQueue: this._deliveryQueue
          })), this.onDidChangeHiddenAreas = this._onDidChangeHiddenAreas.event, this._updateCounter = 0, this._onWillTriggerEditorOperationEvent = this._register(new be()), this.onWillTriggerEditorOperationEvent = this._onWillTriggerEditorOperationEvent.event, this._onBeginUpdate = this._register(new be()), this.onBeginUpdate = this._onBeginUpdate.event, this._onEndUpdate = this._register(new be()), this.onEndUpdate = this._onEndUpdate.event, this._onBeforeExecuteEdit = this._register(new be()), this.onBeforeExecuteEdit = this._onBeforeExecuteEdit.event, this._contributionsDisposable = this._register(new on()), this._actions = new Map(), this._bannerDomNode = null, this._dropIntoEditorDecorations = this.createDecorationsCollection(), this.inComposition = !1, r.willCreateCodeEditor(), this.shouldShowHover = !0;
          const g = {
            ...t,
            ...(n.hideLineNumbers ? {
              lineNumbers: "off"
            } : {})
          };
          if (this._domElement = e, this._overflowWidgetsDomNode = g.overflowWidgetsDomNode, delete g.overflowWidgetsDomNode, this._id = ++AQc, this._decorationTypeKeysToIds = {}, this._decorationTypeSubtypes = {}, this._telemetryData = n.telemetryData, this._isMultiDiffEditor = n.isMultiDiffEditor ?? !1, this._isAddedMultiDiffEditor = n.isAddedMultiDiffEditor ?? !1, this._isDeletedMultiDiffEditor = n.isDeletedMultiDiffEditor ?? !1, this._configuration = this._register(this._createConfiguration(n.isSimpleWidget || !1, n.contextMenuId ?? (n.isSimpleWidget ? Le.SimpleEditorContext : Le.EditorContext), g, l, n.isChatCodeblock ?? !1, n.cursorCodeBlockType)), this._register(this._configuration.onDidChange(b => {
            this._onDidChangeConfiguration.fire(b);
            const y = this._configuration.options;
            if (b.hasChanged(151)) {
              const w = y.get(151);
              this._onDidLayoutChange.fire(w);
            }
          })), this._contextKeyService = this._register(o.createScoped(this._domElement)), n.contextKeyValues) for (const [b, y] of Object.entries(n.contextKeyValues)) this._contextKeyService.createKey(b, y);
          this._notificationService = c, this._codeEditorService = r, this._commandService = s, this._themeService = a, this._register(new MQc(this, this._contextKeyService, this._tooltipService)), this._register(new DQc(this, this._contextKeyService, h)), this._instantiationService = this._register(i.createChild(new wy([Tn, this._contextKeyService]))), this._modelData = null, this._contentWidgets = {}, this._overlayWidgets = {}, this._glyphMarginWidgets = {};
          let f;
          Array.isArray(n.contributions) ? f = n.contributions : f = YC.getEditorContributions(), this._contributions.initialize(this, f, this._instantiationService);
          for (const b of YC.getEditorActions()) {
            if (this._actions.has(b.id)) {
              Vr(new Error(`Cannot have two actions with the same id ${b.id}`));
              continue;
            }
            const y = new Eqc(b.id, b.label, b.alias, b.metadata, b.precondition ?? void 0, w => this._instantiationService.invokeFunction(E => Promise.resolve(b.runEditorCommand(E, this, w))), this._contextKeyService);
            this._actions.set(y.id, y);
          }
          const v = () => !this._configuration.options.get(96) && this._configuration.options.get(36).enabled;
          this._register(new BW(this._domElement, {
            onDragOver: b => {
              if (!v()) return;
              const y = this.getTargetAtClientPoint(b.clientX, b.clientY);
              y?.position && this.showDropIndicatorAt(y.position);
            },
            onDrop: async b => {
              if (!v() || (this.removeDropIndicator(), !b.dataTransfer)) return;
              const y = this.getTargetAtClientPoint(b.clientX, b.clientY);
              y?.position && this._onDropIntoEditor.fire({
                position: y.position,
                event: b
              });
            },
            onDragLeave: () => {
              this.removeDropIndicator();
            },
            onDragEnd: () => {
              this.removeDropIndicator();
            }
          })), this._codeEditorService.addCodeEditor(this);
        }
        get isChatCodeblock() {
          return this._configuration.isChatCodeblock;
        }
        get cursorCodeBlockType() {
          return this._configuration.cursorCodeBlockType;
        }
        get isSimpleWidget() {
          return this._configuration.isSimpleWidget;
        }
        get contextMenuId() {
          return this._configuration.contextMenuId;
        }
        get contextKeyService() {
          return this._contextKeyService;
        }
        writeScreenReaderContent(e) {
          this._modelData?.view.writeScreenReaderContent(e);
        }
        _createConfiguration(e, t, n, i, r = !1, s = void 0) {
          return new Jyn(e, t, n, this._domElement, i, r, s);
        }
        getId() {
          return this.getEditorType() + ":" + this._id;
        }
        getEditorType() {
          return DYe.ICodeEditor;
        }
        dispose() {
          this._codeEditorService.removeCodeEditor(this), this._actions.clear(), this._contentWidgets = {}, this._overlayWidgets = {}, this._removeDecorationTypes(), this._postDetachModelCleanup(this._detachModel()), this._onDidDispose.fire(), super.dispose();
        }
        invokeWithinContext(e) {
          return this._instantiationService.invokeFunction(e);
        }
        updateOptions(e) {
          this._configuration.updateOptions(e || {});
        }
        getOptions() {
          return this._configuration.options;
        }
        getOption(e) {
          return this._configuration.options.get(e);
        }
        getRawOptions() {
          return this._configuration.getRawOptions();
        }
        getOverflowWidgetsDomNode() {
          return this._overflowWidgetsDomNode;
        }
        getConfiguredWordAtPosition(e) {
          return this._modelData ? T6.getWordAtPosition(this._modelData.model, this._configuration.options.get(136), this._configuration.options.get(135), e) : null;
        }
        getValue(e = null) {
          if (!this._modelData) return "";
          const t = !!(e && e.preserveBOM);
          let n = 0;
          return e && e.lineEnding && e.lineEnding === `
` ? n = 1 : e && e.lineEnding && e.lineEnding === `\r
` && (n = 2), this._modelData.model.getValue(n, t);
        }
        setValue(e) {
          try {
            if (this._beginUpdate(), !this._modelData) return;
            this._modelData.model.setValue(e);
          } finally {
            this._endUpdate();
          }
        }
        getModel() {
          return this._modelData ? this._modelData.model : null;
        }
        getIsMultiDiffEditor() {
          return this._isMultiDiffEditor;
        }
        getIsAddedMultiDiffEditor() {
          return this._isAddedMultiDiffEditor;
        }
        getIsDeletedMultiDiffEditor() {
          return this._isDeletedMultiDiffEditor;
        }
        setModel(e = null) {
          if (!this._store.isDisposed) try {
            this._beginUpdate();
            const t = e;
            if (this._modelData === null && t === null || this._modelData && this._modelData.model === t) return;
            const n = {
              oldModelUrl: this._modelData?.model.uri || null,
              newModelUrl: t?.uri || null
            };
            this._onWillChangeModel.fire(n);
            const i = this.hasTextFocus(),
              r = this._detachModel();
            this._attachModel(t), this.hasModel() ? i && this.focus() : (this._editorTextFocus.setValue(!1), this._editorWidgetFocus.setValue(!1)), this._removeDecorationTypes(), this._onDidChangeModel.fire(n), this._postDetachModelCleanup(r), this._contributionsDisposable.value = this._contributions.onAfterModelAttached();
          } finally {
            this._endUpdate();
          }
        }
        _removeDecorationTypes() {
          if (this._decorationTypeKeysToIds = {}, this._decorationTypeSubtypes) {
            for (const e in this._decorationTypeSubtypes) {
              const t = this._decorationTypeSubtypes[e];
              for (const n in t) this._removeDecorationType(e + "-" + n);
            }
            this._decorationTypeSubtypes = {};
          }
        }
        getVisibleRanges() {
          return this._modelData ? this._modelData.viewModel.getVisibleRanges() : [];
        }
        getVisibleRangesPlusViewportAboveBelow() {
          return this._modelData ? this._modelData.viewModel.getVisibleRangesPlusViewportAboveBelow() : [];
        }
        getWhitespaces() {
          return this._modelData ? this._modelData.viewModel.viewLayout.getWhitespaces() : [];
        }
        static _getVerticalOffsetAfterPosition(e, t, n, i) {
          const r = e.model.validatePosition({
              lineNumber: t,
              column: n
            }),
            s = e.viewModel.coordinatesConverter.convertModelPositionToViewPosition(r);
          return e.viewModel.viewLayout.getVerticalOffsetAfterLineNumber(s.lineNumber, i);
        }
        getTopForLineNumber(e, t = !1) {
          return this._modelData ? Ow._getVerticalOffsetForPosition(this._modelData, e, 1, t) : -1;
        }
        getTopForPosition(e, t) {
          return this._modelData ? Ow._getVerticalOffsetForPosition(this._modelData, e, t, !1) : -1;
        }
        static _getVerticalOffsetForPosition(e, t, n, i = !1) {
          const r = e.model.validatePosition({
              lineNumber: t,
              column: n
            }),
            s = e.viewModel.coordinatesConverter.convertModelPositionToViewPosition(r);
          return e.viewModel.viewLayout.getVerticalOffsetForLineNumber(s.lineNumber, i);
        }
        getBottomForLineNumber(e, t = !1) {
          if (!this._modelData) return -1;
          const n = this._modelData.model.getLineMaxColumn(e);
          return Ow._getVerticalOffsetAfterPosition(this._modelData, e, n, t);
        }
        setHiddenAreas(e, t, n) {
          this._modelData?.viewModel.setHiddenAreas(e.map(i => _t.lift(i)), t, n);
        }
        getVisibleColumnFromPosition(e) {
          if (!this._modelData) return e.column;
          const t = this._modelData.model.validatePosition(e),
            n = this._modelData.model.getOptions().tabSize;
          return kM.visibleColumnFromColumn(this._modelData.model.getLineContent(t.lineNumber), t.column, n) + 1;
        }
        getStatusbarColumn(e) {
          if (!this._modelData) return e.column;
          const t = this._modelData.model.validatePosition(e),
            n = this._modelData.model.getOptions().tabSize;
          return kM.toStatusbarColumn(this._modelData.model.getLineContent(t.lineNumber), t.column, n);
        }
        getPosition() {
          return this._modelData ? this._modelData.viewModel.getPosition() : null;
        }
        setPosition(e, t = "api") {
          if (this._modelData) {
            if (!Yn.isIPosition(e)) throw new Error("Invalid arguments");
            this._modelData.viewModel.setSelections(t, [{
              selectionStartLineNumber: e.lineNumber,
              selectionStartColumn: e.column,
              positionLineNumber: e.lineNumber,
              positionColumn: e.column
            }]);
          }
        }
        _sendRevealRange(e, t, n, i) {
          if (!this._modelData) return;
          if (!_t.isIRange(e)) throw new Error("Invalid arguments");
          const r = this._modelData.model.validateRange(e),
            s = this._modelData.viewModel.coordinatesConverter.convertModelRangeToViewRange(r);
          this._modelData.viewModel.revealRange("api", n, s, t, i);
        }
        revealLine(e, t = KT.Smooth) {
          this._revealLine(e, 0, t);
        }
        revealLineInCenter(e, t = KT.Smooth) {
          this._revealLine(e, 1, t);
        }
        revealLineInCenterIfOutsideViewport(e, t = KT.Smooth) {
          this._revealLine(e, 2, t);
        }
        revealLineNearTop(e, t = KT.Smooth) {
          this._revealLine(e, 5, t);
        }
        _revealLine(e, t, n) {
          if (typeof e != "number") throw new Error("Invalid arguments");
          this._sendRevealRange(new _t(e, 1, e, 1), t, !1, n);
        }
        revealPosition(e, t = KT.Smooth) {
          this._revealPosition(e, 0, !0, t);
        }
        revealPositionInCenter(e, t = KT.Smooth) {
          this._revealPosition(e, 1, !0, t);
        }
        revealPositionInCenterIfOutsideViewport(e, t = KT.Smooth) {
          this._revealPosition(e, 2, !0, t);
        }
        revealPositionNearTop(e, t = KT.Smooth) {
          this._revealPosition(e, 5, !0, t);
        }
        _revealPosition(e, t, n, i) {
          if (!Yn.isIPosition(e)) throw new Error("Invalid arguments");
          this._sendRevealRange(new _t(e.lineNumber, e.column, e.lineNumber, e.column), t, n, i);
        }
        getSelection() {
          return this._modelData ? this._modelData.viewModel.getSelection() : null;
        }
        getSelections() {
          return this._modelData ? this._modelData.viewModel.getSelections() : null;
        }
        setSelection(e, t = "api") {
          const n = Ja.isISelection(e),
            i = _t.isIRange(e);
          if (!n && !i) throw new Error("Invalid arguments");
          if (n) this._setSelectionImpl(e, t);else if (i) {
            const r = {
              selectionStartLineNumber: e.startLineNumber,
              selectionStartColumn: e.startColumn,
              positionLineNumber: e.endLineNumber,
              positionColumn: e.endColumn
            };
            this._setSelectionImpl(r, t);
          }
        }
        _setSelectionImpl(e, t) {
          if (!this._modelData) return;
          const n = new Ja(e.selectionStartLineNumber, e.selectionStartColumn, e.positionLineNumber, e.positionColumn);
          this._modelData.viewModel.setSelections(t, [n]);
        }
        revealLines(e, t, n = KT.Smooth) {
          this._revealLines(e, t, 0, n);
        }
        revealLinesInCenter(e, t, n = KT.Smooth) {
          this._revealLines(e, t, 1, n);
        }
        revealLinesInCenterIfOutsideViewport(e, t, n = KT.Smooth) {
          this._revealLines(e, t, 2, n);
        }
        revealLinesNearTop(e, t, n = KT.Smooth) {
          this._revealLines(e, t, 5, n);
        }
        _revealLines(e, t, n, i) {
          if (typeof e != "number" || typeof t != "number") throw new Error("Invalid arguments");
          this._sendRevealRange(new _t(e, 1, t, 1), n, !1, i);
        }
        revealRange(e, t = KT.Smooth, n = !1, i = !0) {
          this._revealRange(e, n ? 1 : 0, i, t);
        }
        revealRangeInCenter(e, t = KT.Smooth) {
          this._revealRange(e, 1, !0, t);
        }
        revealRangeInCenterIfOutsideViewport(e, t = KT.Smooth) {
          this._revealRange(e, 2, !0, t);
        }
        revealRangeNearTop(e, t = KT.Smooth) {
          this._revealRange(e, 5, !0, t);
        }
        revealRangeNearTopIfOutsideViewport(e, t = KT.Smooth) {
          this._revealRange(e, 6, !0, t);
        }
        revealRangeAtTop(e, t = KT.Smooth) {
          this._revealRange(e, 3, !0, t);
        }
        _revealRange(e, t, n, i) {
          if (!_t.isIRange(e)) throw new Error("Invalid arguments");
          this._sendRevealRange(_t.lift(e), t, n, i);
        }
        setSelections(e, t = "api", n = 0) {
          if (this._modelData) {
            if (!e || e.length === 0) throw new Error("Invalid arguments");
            for (let i = 0, r = e.length; i < r; i++) if (!Ja.isISelection(e[i])) throw new Error("Invalid arguments");
            this._modelData.viewModel.setSelections(t, e, n);
          }
        }
        getContentWidth() {
          return this._modelData ? this._modelData.viewModel.viewLayout.getContentWidth() : -1;
        }
        getScrollWidth() {
          return this._modelData ? this._modelData.viewModel.viewLayout.getScrollWidth() : -1;
        }
        getScrollLeft() {
          return this._modelData ? this._modelData.viewModel.viewLayout.getCurrentScrollLeft() : -1;
        }
        getContentHeight() {
          return this._modelData ? this._modelData.viewModel.viewLayout.getContentHeight() : -1;
        }
        getScrollHeight() {
          return this._modelData ? this._modelData.viewModel.viewLayout.getScrollHeight() : -1;
        }
        getScrollTop() {
          return this._modelData ? this._modelData.viewModel.viewLayout.getCurrentScrollTop() : -1;
        }
        setScrollLeft(e, t = KT.Immediate) {
          if (this._modelData) {
            if (typeof e != "number") throw new Error("Invalid arguments");
            this._modelData.viewModel.viewLayout.setScrollPosition({
              scrollLeft: e
            }, t);
          }
        }
        setScrollTop(e, t = KT.Immediate) {
          if (this._modelData) {
            if (typeof e != "number") throw new Error("Invalid arguments");
            this._modelData.viewModel.viewLayout.setScrollPosition({
              scrollTop: e
            }, t);
          }
        }
        setScrollPosition(e, t = KT.Immediate) {
          this._modelData && this._modelData.viewModel.viewLayout.setScrollPosition(e, t);
        }
        hasPendingScrollAnimation() {
          return this._modelData ? this._modelData.viewModel.viewLayout.hasPendingScrollAnimation() : !1;
        }
        saveViewState() {
          if (!this._modelData) return null;
          const e = this._contributions.saveViewState(),
            t = this._modelData.viewModel.saveCursorState(),
            n = this._modelData.viewModel.saveState();
          return {
            cursorState: t,
            viewState: n,
            contributionsState: e
          };
        }
        restoreViewState(e) {
          if (!this._modelData || !this._modelData.hasRealView) return;
          const t = e;
          if (t && t.cursorState && t.viewState) {
            const n = t.cursorState;
            Array.isArray(n) ? n.length > 0 && this._modelData.viewModel.restoreCursorState(n) : this._modelData.viewModel.restoreCursorState([n]), this._contributions.restoreViewState(t.contributionsState || {});
            const i = this._modelData.viewModel.reduceRestoreState(t.viewState);
            this._modelData.view.restoreState(i);
          }
        }
        handleInitialized() {
          this._getViewModel()?.visibleLinesStabilized();
        }
        onVisible() {
          this._modelData?.view.refreshFocusState();
        }
        onHide() {
          this._modelData?.view.refreshFocusState();
        }
        getContribution(e) {
          return this._contributions.get(e);
        }
        getActions() {
          return Array.from(this._actions.values());
        }
        getSupportedActions() {
          let e = this.getActions();
          return e = e.filter(t => t.isSupported()), e;
        }
        getAction(e) {
          return this._actions.get(e) || null;
        }
        trigger(e, t, n) {
          n = n || {};
          try {
            switch (this._onWillTriggerEditorOperationEvent.fire({
              source: e,
              handlerId: t,
              payload: n
            }), this._beginUpdate(), t) {
              case AY.CompositionStart:
                this._startComposition();
                return;
              case AY.CompositionEnd:
                this._endComposition(e);
                return;
              case AY.Type:
                {
                  const r = n;
                  this._type(e, r.text || "");
                  return;
                }
              case AY.ReplacePreviousChar:
                {
                  const r = n;
                  this._compositionType(e, r.text || "", r.replaceCharCnt || 0, 0, 0);
                  return;
                }
              case AY.CompositionType:
                {
                  const r = n;
                  this._compositionType(e, r.text || "", r.replacePrevCharCnt || 0, r.replaceNextCharCnt || 0, r.positionDelta || 0);
                  return;
                }
              case AY.Paste:
                {
                  const r = n;
                  this._paste(e, r.text || "", r.pasteOnNewLine || !1, r.multicursorText || null, r.mode || null, r.clipboardEvent);
                  return;
                }
              case AY.Cut:
                this._cut(e);
                return;
            }
            const i = this.getAction(t);
            if (i) {
              Promise.resolve(i.run(n)).then(void 0, Vr);
              return;
            }
            if (!this._modelData || this._triggerEditorCommand(e, t, n)) return;
            this._triggerCommand(t, n);
          } finally {
            this._endUpdate();
          }
        }
        _triggerCommand(e, t) {
          this._commandService.executeCommand(e, t);
        }
        _startComposition() {
          this._modelData && (this.inComposition = !0, this._modelData.viewModel.startComposition(), this._onDidCompositionStart.fire());
        }
        _endComposition(e) {
          this._modelData && (this.inComposition = !1, this._modelData.viewModel.endComposition(e), this._onDidCompositionEnd.fire());
        }
        _type(e, t) {
          !this._modelData || t.length === 0 || (e === "keyboard" && this._onWillType.fire(t), this._modelData.viewModel.type(t, e), e === "keyboard" && this._onDidType.fire(t));
        }
        _compositionType(e, t, n, i, r) {
          this._modelData && this._modelData.viewModel.compositionType(t, n, i, r, e);
        }
        _paste(e, t, n, i, r, s) {
          if (!this._modelData) return;
          const o = this._modelData.viewModel,
            a = o.getSelection().getStartPosition();
          o.paste(t, n, i, e);
          const c = o.getSelection().getStartPosition();
          e === "keyboard" && this._onDidPaste.fire({
            clipboardEvent: s,
            range: new _t(a.lineNumber, a.column, c.lineNumber, c.column),
            languageId: r
          });
        }
        _cut(e) {
          this._modelData && this._modelData.viewModel.cut(e);
        }
        _triggerEditorCommand(e, t, n) {
          const i = YC.getEditorCommand(t);
          return i ? (n = n || {}, n.source = e, this._instantiationService.invokeFunction(r => {
            Promise.resolve(i.runEditorCommand(r, this, n)).then(void 0, Vr);
          }), !0) : !1;
        }
        _getViewModel() {
          return this._modelData ? this._modelData.viewModel : null;
        }
        pushUndoStop() {
          return !this._modelData || this._configuration.options.get(96) ? !1 : (this._modelData.model.pushStackElement(), !0);
        }
        popUndoStop() {
          return !this._modelData || this._configuration.options.get(96) ? !1 : (this._modelData.model.popStackElement(), !0);
        }
        executeEdits(e, t, n) {
          if (!this._modelData || this._configuration.options.get(96)) return !1;
          let i;
          return n ? Array.isArray(n) ? i = () => n : i = n : i = () => null, this._onBeforeExecuteEdit.fire({
            source: e ?? void 0
          }), this._modelData.viewModel.executeEdits(e, t, i), !0;
        }
        executeCommand(e, t) {
          this._modelData && this._modelData.viewModel.executeCommand(t, e);
        }
        executeCommands(e, t) {
          this._modelData && this._modelData.viewModel.executeCommands(t, e);
        }
        createDecorationsCollection(e) {
          return new PQc(this, e);
        }
        changeDecorations(e) {
          return this._modelData ? this._modelData.model.changeDecorations(e, this._id) : null;
        }
        getLineDecorations(e) {
          return this._modelData ? this._modelData.model.getLineDecorations(e, this._id, vwi(this._configuration.options)) : null;
        }
        getDecorationsInRange(e) {
          return this._modelData ? this._modelData.model.getDecorationsInRange(e, this._id, vwi(this._configuration.options)) : null;
        }
        deltaDecorations(e, t) {
          return this._modelData ? e.length === 0 && t.length === 0 ? e : this._modelData.model.deltaDecorations(e, t, this._id) : [];
        }
        removeDecorations(e) {
          !this._modelData || e.length === 0 || this._modelData.model.changeDecorations(t => {
            t.deltaDecorations(e, []);
          });
        }
        setDecorationsByType(e, t, n) {
          const i = {},
            r = this._decorationTypeSubtypes[t] || {};
          this._decorationTypeSubtypes[t] = i;
          const s = [];
          for (const a of n) {
            let c = t;
            if (a.renderOptions) {
              const u = vC(a.renderOptions).toString(16);
              c = t + "-" + u, !r[u] && !i[u] && this._registerDecorationType(e, c, a.renderOptions, t), i[u] = !0;
            }
            const l = this._resolveDecorationOptions(c, !!a.hoverMessage);
            a.hoverMessage && (l.hoverMessage = a.hoverMessage), s.push({
              range: a.range,
              options: l
            });
          }
          for (const a in r) i[a] || this._removeDecorationType(t + "-" + a);
          const o = this._decorationTypeKeysToIds[t] || [];
          this.changeDecorations(a => this._decorationTypeKeysToIds[t] = a.deltaDecorations(o, s));
        }
        setDecorationsByTypeFast(e, t) {
          const n = this._decorationTypeSubtypes[e] || {};
          for (const o in n) this._removeDecorationType(e + "-" + o);
          this._decorationTypeSubtypes[e] = {};
          const i = Zd.createDynamic(this._resolveDecorationOptions(e, !1)),
            r = new Array(t.length);
          for (let o = 0, a = t.length; o < a; o++) r[o] = {
            range: t[o],
            options: i
          };
          const s = this._decorationTypeKeysToIds[e] || [];
          this.changeDecorations(o => this._decorationTypeKeysToIds[e] = o.deltaDecorations(s, r));
        }
        removeDecorationsByType(e) {
          const t = this._decorationTypeKeysToIds[e];
          if (t && this.changeDecorations(n => n.deltaDecorations(t, [])), this._decorationTypeKeysToIds.hasOwnProperty(e) && delete this._decorationTypeKeysToIds[e], this._decorationTypeSubtypes.hasOwnProperty(e)) {
            const n = this._decorationTypeSubtypes[e];
            for (const i of Object.keys(n)) this._removeDecorationType(e + "-" + i);
            delete this._decorationTypeSubtypes[e];
          }
        }
        getLayoutInfo() {
          return this._configuration.options.get(151);
        }
        createOverviewRuler(e) {
          return !this._modelData || !this._modelData.hasRealView ? null : this._modelData.view.createOverviewRuler(e);
        }
        getContainerDomNode() {
          return this._domElement;
        }
        getDomNode() {
          return !this._modelData || !this._modelData.hasRealView ? null : this._modelData.view.domNode.domNode;
        }
        delegateVerticalScrollbarPointerDown(e) {
          !this._modelData || !this._modelData.hasRealView || this._modelData.view.delegateVerticalScrollbarPointerDown(e);
        }
        delegateScrollFromMouseWheelEvent(e) {
          !this._modelData || !this._modelData.hasRealView || this._modelData.view.delegateScrollFromMouseWheelEvent(e);
        }
        layout(e, t = !1) {
          this._configuration.observeContainer(e), t || this.render();
        }
        focus() {
          !this._modelData || !this._modelData.hasRealView || this._modelData.view.focus();
        }
        hasTextFocus() {
          return !this._modelData || !this._modelData.hasRealView ? !1 : this._modelData.view.isFocused();
        }
        hasWidgetFocus() {
          return !this._modelData || !this._modelData.hasRealView ? !1 : this._modelData.view.isWidgetFocused();
        }
        addContentWidget(e) {
          const t = {
            widget: e,
            position: e.getPosition()
          };
          this._contentWidgets.hasOwnProperty(e.getId()) && console.warn("Overwriting a content widget with the same id:" + e.getId()), this._contentWidgets[e.getId()] = t, this._modelData && this._modelData.hasRealView && this._modelData.view.addContentWidget(t);
        }
        layoutContentWidget(e) {
          const t = e.getId();
          if (this._contentWidgets.hasOwnProperty(t)) {
            const n = this._contentWidgets[t];
            n.position = e.getPosition(), this._modelData && this._modelData.hasRealView && this._modelData.view.layoutContentWidget(n);
          }
        }
        removeContentWidget(e) {
          const t = e.getId();
          if (this._contentWidgets.hasOwnProperty(t)) {
            const n = this._contentWidgets[t];
            delete this._contentWidgets[t], this._modelData && this._modelData.hasRealView && this._modelData.view.removeContentWidget(n);
          }
        }
        addOverlayWidget(e) {
          const t = {
            widget: e,
            position: e.getPosition()
          };
          this._overlayWidgets.hasOwnProperty(e.getId()) && console.warn("Overwriting an overlay widget with the same id."), this._overlayWidgets[e.getId()] = t, this._modelData && this._modelData.hasRealView && this._modelData.view.addOverlayWidget(t);
        }
        layoutOverlayWidget(e) {
          const t = e.getId();
          if (this._overlayWidgets.hasOwnProperty(t)) {
            const n = this._overlayWidgets[t];
            n.position = e.getPosition(), this._modelData && this._modelData.hasRealView && this._modelData.view.layoutOverlayWidget(n);
          }
        }
        removeOverlayWidget(e) {
          const t = e.getId();
          if (this._overlayWidgets.hasOwnProperty(t)) {
            const n = this._overlayWidgets[t];
            delete this._overlayWidgets[t], this._modelData && this._modelData.hasRealView && this._modelData.view.removeOverlayWidget(n);
          }
        }
        addGlyphMarginWidget(e) {
          const t = {
            widget: e,
            position: e.getPosition()
          };
          this._glyphMarginWidgets.hasOwnProperty(e.getId()) && console.warn("Overwriting a glyph margin widget with the same id."), this._glyphMarginWidgets[e.getId()] = t, this._modelData && this._modelData.hasRealView && this._modelData.view.addGlyphMarginWidget(t);
        }
        layoutGlyphMarginWidget(e) {
          const t = e.getId();
          if (this._glyphMarginWidgets.hasOwnProperty(t)) {
            const n = this._glyphMarginWidgets[t];
            n.position = e.getPosition(), this._modelData && this._modelData.hasRealView && this._modelData.view.layoutGlyphMarginWidget(n);
          }
        }
        removeGlyphMarginWidget(e) {
          const t = e.getId();
          if (this._glyphMarginWidgets.hasOwnProperty(t)) {
            const n = this._glyphMarginWidgets[t];
            delete this._glyphMarginWidgets[t], this._modelData && this._modelData.hasRealView && this._modelData.view.removeGlyphMarginWidget(n);
          }
        }
        changeViewZones(e) {
          !this._modelData || !this._modelData.hasRealView || this._modelData.view.change(e);
        }
        getTargetAtClientPoint(e, t) {
          return !this._modelData || !this._modelData.hasRealView ? null : this._modelData.view.getTargetAtClientPoint(e, t);
        }
        getScrolledVisiblePosition(e) {
          if (!this._modelData || !this._modelData.hasRealView) return null;
          const t = this._modelData.model.validatePosition(e),
            n = this._configuration.options,
            i = n.get(151),
            r = Ow._getVerticalOffsetForPosition(this._modelData, t.lineNumber, t.column) - this.getScrollTop(),
            s = this._modelData.view.getOffsetForColumn(t.lineNumber, t.column) + i.glyphMarginWidth + i.lineNumbersWidth + i.decorationsWidth - this.getScrollLeft();
          return {
            top: r,
            left: s,
            height: n.get(68)
          };
        }
        getOffsetForColumn(e, t) {
          return !this._modelData || !this._modelData.hasRealView ? -1 : this._modelData.view.getOffsetForColumn(e, t);
        }
        render(e = !1) {
          !this._modelData || !this._modelData.hasRealView || this._modelData.viewModel.batchEvents(() => {
            this._modelData.view.render(!0, e);
          });
        }
        setAriaOptions(e) {
          !this._modelData || !this._modelData.hasRealView || this._modelData.view.setAriaOptions(e);
        }
        applyFontInfo(e) {
          v2(e, this._configuration.options.get(52));
        }
        setBanner(e, t) {
          this._bannerDomNode && this._domElement.contains(this._bannerDomNode) && this._bannerDomNode.remove(), this._bannerDomNode = e, this._configuration.setReservedHeight(e ? t : 0), this._bannerDomNode && this._domElement.prepend(this._bannerDomNode);
        }
        _attachModel(e) {
          if (!e) {
            this._modelData = null;
            return;
          }
          const t = [];
          this._domElement.setAttribute("data-mode-id", e.getLanguageId()), this._configuration.setIsDominatedByLongLines(e.isDominatedByLongLines()), this._configuration.setModelLineCount(e.getLineCount());
          const n = e.onBeforeAttached(),
            i = new NYc(this._id, this._configuration, e, EQc.create(Ii(this._domElement)), OKc.create(this._configuration.options), o => E_(Ii(this._domElement), o), this.languageConfigurationService, this._themeService, n, {
              batchChanges: o => {
                try {
                  return this._beginUpdate(), o();
                } finally {
                  this._endUpdate();
                }
              }
            });
          t.push(e.onWillDispose(() => this.setModel(null))), t.push(i.onEvent(o => {
            switch (o.kind) {
              case 0:
                this._onDidContentSizeChange.fire(o);
                break;
              case 1:
                this._editorTextFocus.setValue(o.hasFocus);
                break;
              case 2:
                this._editorWidgetFocus.setValue(o.hasFocus);
                break;
              case 3:
                this._onDidScrollChange.fire(o);
                break;
              case 4:
                this._onDidChangeViewZones.fire();
                break;
              case 5:
                this._onDidChangeHiddenAreas.fire();
                break;
              case 6:
                this._onDidAttemptReadOnlyEdit.fire();
                break;
              case 7:
                {
                  if (o.reachedMaxCursorCount) {
                    const u = this.getOption(81),
                      h = k(202, null, u);
                    this._notificationService.prompt(_i.Warning, h, [{
                      label: "Find and Replace",
                      run: () => {
                        this._commandService.executeCommand("editor.action.startFindReplaceAction");
                      }
                    }, {
                      label: k(203, null),
                      run: () => {
                        this._commandService.executeCommand("workbench.action.openSettings2", {
                          query: "editor.multiCursorLimit"
                        });
                      }
                    }]);
                  }
                  const a = [];
                  for (let u = 0, h = o.selections.length; u < h; u++) a[u] = o.selections[u].getPosition();
                  const c = {
                    position: a[0],
                    secondaryPositions: a.slice(1),
                    reason: o.reason,
                    source: o.source
                  };
                  this._onDidChangeCursorPosition.fire(c);
                  const l = {
                    selection: o.selections[0],
                    secondarySelections: o.selections.slice(1),
                    modelVersionId: o.modelVersionId,
                    oldSelections: o.oldSelections,
                    oldModelVersionId: o.oldModelVersionId,
                    source: o.source,
                    reason: o.reason
                  };
                  this._onDidChangeCursorSelection.fire(l);
                  break;
                }
              case 8:
                this._onDidChangeModelDecorations.fire(o.event);
                break;
              case 9:
                this._domElement.setAttribute("data-mode-id", e.getLanguageId()), this._onDidChangeModelLanguage.fire(o.event);
                break;
              case 10:
                this._onDidChangeModelLanguageConfiguration.fire(o.event);
                break;
              case 11:
                this._onDidChangeModelContent.fire(o.event);
                break;
              case 12:
                this._onDidChangeModelOptions.fire(o.event);
                break;
              case 13:
                this._onDidChangeModelTokens.fire(o.event);
                break;
            }
          }));
          const [r, s] = this._createView(i);
          if (s) {
            this._domElement.appendChild(r.domNode.domNode);
            let o = Object.keys(this._contentWidgets);
            for (let a = 0, c = o.length; a < c; a++) {
              const l = o[a];
              r.addContentWidget(this._contentWidgets[l]);
            }
            o = Object.keys(this._overlayWidgets);
            for (let a = 0, c = o.length; a < c; a++) {
              const l = o[a];
              r.addOverlayWidget(this._overlayWidgets[l]);
            }
            o = Object.keys(this._glyphMarginWidgets);
            for (let a = 0, c = o.length; a < c; a++) {
              const l = o[a];
              r.addGlyphMarginWidget(this._glyphMarginWidgets[l]);
            }
            r.render(!1, !0), r.domNode.domNode.setAttribute("data-uri", e.uri.toString());
          }
          this._modelData = new RQc(e, i, r, s, t, n);
        }
        _createView(e) {
          let t;
          this.isSimpleWidget ? t = {
            paste: (r, s, o, a) => {
              this._paste("keyboard", r, s, o, a);
            },
            type: r => {
              this._type("keyboard", r);
            },
            compositionType: (r, s, o, a) => {
              this._compositionType("keyboard", r, s, o, a);
            },
            startComposition: () => {
              this._startComposition();
            },
            endComposition: () => {
              this._endComposition("keyboard");
            },
            cut: () => {
              this._cut("keyboard");
            }
          } : t = {
            paste: (r, s, o, a) => {
              const c = {
                text: r,
                pasteOnNewLine: s,
                multicursorText: o,
                mode: a
              };
              this._commandService.executeCommand(AY.Paste, c);
            },
            type: r => {
              const s = {
                text: r
              };
              this._commandService.executeCommand(AY.Type, s);
            },
            compositionType: (r, s, o, a) => {
              if (o || a) {
                const c = {
                  text: r,
                  replacePrevCharCnt: s,
                  replaceNextCharCnt: o,
                  positionDelta: a
                };
                this._commandService.executeCommand(AY.CompositionType, c);
              } else {
                const c = {
                  text: r,
                  replaceCharCnt: s
                };
                this._commandService.executeCommand(AY.ReplacePreviousChar, c);
              }
            },
            startComposition: () => {
              this._commandService.executeCommand(AY.CompositionStart, {});
            },
            endComposition: () => {
              this._commandService.executeCommand(AY.CompositionEnd, {});
            },
            cut: () => {
              this._commandService.executeCommand(AY.Cut, {});
            }
          };
          const n = new Ils(e.coordinatesConverter);
          return n.onKeyDown = r => this._onKeyDown.fire(r), n.onKeyUp = r => this._onKeyUp.fire(r), n.onContextMenu = r => this._onContextMenu.fire(r), n.onMouseMove = r => this._onMouseMove.fire(r), n.onMouseLeave = r => this._onMouseLeave.fire(r), n.onMouseDown = r => this._onMouseDown.fire(r), n.onMouseUp = r => this._onMouseUp.fire(r), n.onMouseDrag = r => this._onMouseDrag.fire(r), n.onMouseDrop = r => this._onMouseDrop.fire(r), n.onMouseDropCanceled = r => this._onMouseDropCanceled.fire(r), n.onMouseWheel = r => this._onMouseWheel.fire(r), [new s0i(this._domElement, this.getId(), t, this._configuration, this._themeService.getColorTheme(), e, n, this._overflowWidgetsDomNode, this._instantiationService), !0];
        }
        _postDetachModelCleanup(e) {
          e?.removeAllDecorationsWithOwnerId(this._id);
        }
        _detachModel() {
          if (this._contributionsDisposable.clear(), !this._modelData) return null;
          const e = this._modelData.model,
            t = this._modelData.hasRealView ? this._modelData.view.domNode.domNode : null;
          return this._modelData.dispose(), this._modelData = null, this._domElement.removeAttribute("data-mode-id"), t && this._domElement.contains(t) && t.remove(), this._bannerDomNode && this._domElement.contains(this._bannerDomNode) && this._bannerDomNode.remove(), e;
        }
        _registerDecorationType(e, t, n, i) {
          this._codeEditorService.registerDecorationType(e, t, n, i, this);
        }
        _removeDecorationType(e) {
          this._codeEditorService.removeDecorationType(e);
        }
        _resolveDecorationOptions(e, t) {
          return this._codeEditorService.resolveDecorationOptions(e, t);
        }
        getTelemetryData() {
          return this._telemetryData;
        }
        hasModel() {
          return this._modelData !== null;
        }
        showDropIndicatorAt(e) {
          const t = [{
            range: new _t(e.lineNumber, e.column, e.lineNumber, e.column),
            options: Ow.dropIntoEditorDecorationOptions
          }];
          this._dropIntoEditorDecorations.set(t), this.revealPosition(e, KT.Immediate);
        }
        removeDropIndicator() {
          this._dropIntoEditorDecorations.clear();
        }
        setContextValue(e, t) {
          this._contextKeyService.createKey(e, t);
        }
        _beginUpdate() {
          this._updateCounter++, this._updateCounter === 1 && this._onBeginUpdate.fire();
        }
        _endUpdate() {
          this._updateCounter--, this._updateCounter === 0 && this._onEndUpdate.fire();
        }
      }