var dea,
  Yuh,
  AZ = L({
    "observableCodeEditor.js"() {
      "use strict";

      E(), x8(), Ve(), Qc(), $3(), qc(), wy(), xbn(), dea = class yGn extends at {
        constructor(e) {
          super(), this.editor = e, this._updateCounter = 0, this._currentTransaction = void 0, this._model = Sc(this, this.editor.getModel()), this.model = this._model, this.isReadonly = zAe({
            owner: this,
            getTransaction: () => this._currentTransaction
          }, this.editor.onDidChangeConfiguration, () => this.editor.getOption(96)), this._versionId = Ryt({
            owner: this,
            lazy: !0
          }, this.editor.getModel()?.getVersionId() ?? null), this.versionId = this._versionId, this._selections = Ryt({
            owner: this,
            equalsFn: xyt(wIr(_u.selectionsEqual)),
            lazy: !0
          }, this.editor.getSelections() ?? null), this.selections = this._selections, this.positions = A8({
            owner: this,
            equalsFn: xyt(wIr(rr.equals))
          }, n => this.selections.read(n)?.map(i => i.getStartPosition()) ?? null), this.isFocused = zAe({
            owner: this,
            getTransaction: () => this._currentTransaction
          }, n => {
            const i = this.editor.onDidFocusEditorWidget(n),
              r = this.editor.onDidBlurEditorWidget(n);
            return {
              dispose() {
                i.dispose(), r.dispose();
              }
            };
          }, () => this.editor.hasWidgetFocus()), this.isTextFocused = zAe({
            owner: this,
            getTransaction: () => this._currentTransaction
          }, n => {
            const i = this.editor.onDidFocusEditorText(n),
              r = this.editor.onDidBlurEditorText(n);
            return {
              dispose() {
                i.dispose(), r.dispose();
              }
            };
          }, () => this.editor.hasTextFocus()), this.inComposition = zAe({
            owner: this,
            getTransaction: () => this._currentTransaction
          }, n => {
            const i = this.editor.onDidCompositionStart(() => {
                n(void 0);
              }),
              r = this.editor.onDidCompositionEnd(() => {
                n(void 0);
              });
            return {
              dispose() {
                i.dispose(), r.dispose();
              }
            };
          }, () => this.editor.inComposition), this.value = PVo(this, n => (this.versionId.read(n), this.model.read(n)?.getValue() ?? ""), (n, i) => {
            const r = this.model.get();
            r !== null && n !== r.getValue() && r.setValue(n);
          }), this.valueIsEmpty = ea(this, n => (this.versionId.read(n), this.editor.getModel()?.getValueLength() === 0)), this.cursorSelection = A8({
            owner: this,
            equalsFn: xyt(_u.selectionsEqual)
          }, n => this.selections.read(n)?.[0] ?? null), this.cursorPosition = A8({
            owner: this,
            equalsFn: rr.equals
          }, n => this.selections.read(n)?.[0]?.getPosition() ?? null), this.cursorLineNumber = ea(this, n => this.cursorPosition.read(n)?.lineNumber ?? null), this.onDidType = i0e(this), this.onDidPaste = i0e(this), this.scrollTop = zAe({
            owner: this,
            getTransaction: () => this._currentTransaction
          }, this.editor.onDidScrollChange, () => this.editor.getScrollTop()), this.scrollLeft = zAe({
            owner: this,
            getTransaction: () => this._currentTransaction
          }, this.editor.onDidScrollChange, () => this.editor.getScrollLeft()), this.layoutInfo = zAe({
            owner: this,
            getTransaction: () => this._currentTransaction
          }, this.editor.onDidLayoutChange, () => this.editor.getLayoutInfo()), this.layoutInfoContentLeft = this.layoutInfo.map(n => n.contentLeft), this.layoutInfoDecorationsLeft = this.layoutInfo.map(n => n.decorationsLeft), this.layoutInfoWidth = this.layoutInfo.map(n => n.width), this.layoutInfoMinimap = this.layoutInfo.map(n => n.minimap), this.layoutInfoVerticalScrollbarWidth = this.layoutInfo.map(n => n.verticalScrollbarWidth), this.contentWidth = zAe({
            owner: this,
            getTransaction: () => this._currentTransaction
          }, this.editor.onDidContentSizeChange, () => this.editor.getContentWidth()), this._widgetCounter = 0, this.openedPeekWidgets = Sc(this, 0), this._register(this.editor.onBeginUpdate(() => this._beginUpdate())), this._register(this.editor.onEndUpdate(() => this._endUpdate())), this._register(this.editor.onDidChangeModel(() => {
            this._beginUpdate();
            try {
              this._model.set(this.editor.getModel(), this._currentTransaction), this._forceUpdate();
            } finally {
              this._endUpdate();
            }
          })), this._register(this.editor.onDidType(n => {
            this._beginUpdate();
            try {
              this._forceUpdate(), this.onDidType.trigger(this._currentTransaction, n);
            } finally {
              this._endUpdate();
            }
          })), this._register(this.editor.onDidPaste(n => {
            this._beginUpdate();
            try {
              this._forceUpdate(), this.onDidPaste.trigger(this._currentTransaction, n);
            } finally {
              this._endUpdate();
            }
          })), this._register(this.editor.onDidChangeModelContent(n => {
            this._beginUpdate();
            try {
              this._versionId.set(this.editor.getModel()?.getVersionId() ?? null, this._currentTransaction, n), this._forceUpdate();
            } finally {
              this._endUpdate();
            }
          })), this._register(this.editor.onDidChangeCursorSelection(n => {
            this._beginUpdate();
            try {
              this._selections.set(this.editor.getSelections(), this._currentTransaction, n), this._forceUpdate();
            } finally {
              this._endUpdate();
            }
          }));
        }
        static get(e) {
          let n = yGn._map.get(e);
          if (!n) {
            n = new yGn(e), yGn._map.set(e, n);
            const i = e.onDidDispose(() => {
              const r = yGn._map.get(e);
              r && (yGn._map.delete(e), r.dispose(), i.dispose());
            });
          }
          return n;
        }
        _beginUpdate() {
          this._updateCounter++, this._updateCounter === 1 && (this._currentTransaction = new h7t(() => {}));
        }
        _endUpdate() {
          if (this._updateCounter--, this._updateCounter === 0) {
            const e = this._currentTransaction;
            this._currentTransaction = void 0, e.finish();
          }
        }
        transaction(e) {
          this._beginUpdate();
          try {
            return e(this._currentTransaction);
          } finally {
            this._endUpdate();
          }
        }
        forceUpdate(e) {
          this._beginUpdate();
          try {
            return this._forceUpdate(), e ? e(this._currentTransaction) : void 0;
          } finally {
            this._endUpdate();
          }
        }
        _forceUpdate() {
          this._beginUpdate();
          try {
            this._model.set(this.editor.getModel(), this._currentTransaction), this._versionId.set(this.editor.getModel()?.getVersionId() ?? null, this._currentTransaction, void 0), this._selections.set(this.editor.getSelections(), this._currentTransaction, void 0);
          } finally {
            this._endUpdate();
          }
        }
        getOption(e) {
          return qv(this, n => this.editor.onDidChangeConfiguration(i => {
            i.hasChanged(e) && n(void 0);
          }), () => this.editor.getOption(e));
        }
        setDecorations(e) {
          const n = new Pt(),
            i = this.editor.createDecorationsCollection();
          return n.add(Pyt({
            owner: this,
            debugName: () => `Apply decorations from ${e.debugName}`
          }, r => {
            const s = e.read(r);
            i.set(s);
          })), n.add({
            dispose: () => {
              i.clear();
            }
          }), n;
        }
        createOverlayWidget(e) {
          const n = "observableOverlayWidget" + this._widgetCounter++,
            i = {
              getDomNode: () => e.domNode,
              getPosition: () => e.position.get(),
              getId: () => n,
              allowEditorOverflow: e.allowEditorOverflow,
              getMinContentWidthInPx: () => e.minContentWidthInPx.get()
            };
          this.editor.addOverlayWidget(i);
          const r = eh(s => {
            e.position.read(s), e.minContentWidthInPx.read(s), this.editor.layoutOverlayWidget(i);
          });
          return On(() => {
            r.dispose(), this.editor.removeOverlayWidget(i);
          });
        }
        createContentWidget(e) {
          const n = "observableContentWidget" + this._widgetCounter++,
            i = {
              getDomNode: () => e.domNode,
              getPosition: () => e.position.get(),
              getId: () => n,
              allowEditorOverflow: e.allowEditorOverflow
            };
          this.editor.addContentWidget(i);
          const r = eh(s => {
            e.position.read(s), this.editor.layoutContentWidget(i);
          });
          return On(() => {
            r.dispose(), this.editor.removeContentWidget(i);
          });
        }
        observeLineOffsetRange(e, n) {
          const i = this.observePosition(e.map(s => new rr(s.startLineNumber, 1)), n),
            r = this.observePosition(e.map(s => new rr(s.endLineNumberExclusive + 1, 1)), n);
          return ea(s => {
            i.read(s), r.read(s);
            const o = e.read(s),
              a = this.model.read(s)?.getLineCount(),
              l = (typeof a < "u" && o.startLineNumber > a ? this.editor.getBottomForLineNumber(a) : this.editor.getTopForLineNumber(o.startLineNumber)) - this.scrollTop.read(s),
              c = o.isEmpty ? l : this.editor.getBottomForLineNumber(o.endLineNumberExclusive - 1) - this.scrollTop.read(s);
            return new km(l, c);
          });
        }
        observePosition(e, n) {
          let i = e.get();
          const r = Ryt({
              owner: this,
              debugName: () => `topLeftOfPosition${i?.toString()}`,
              equalsFn: xyt(qve.equals)
            }, new qve(0, 0)),
            s = "observablePositionWidget" + this._widgetCounter++,
            o = document.createElement("div"),
            a = {
              getDomNode: () => o,
              getPosition: () => i ? {
                preference: [0],
                position: e.get()
              } : null,
              getId: () => s,
              allowEditorOverflow: !1,
              afterRender: (l, c) => {
                const u = this._model.get();
                u && i && i.lineNumber > u.getLineCount() ? r.set(new qve(0, this.editor.getBottomForLineNumber(u.getLineCount()) - this.scrollTop.get()), void 0) : r.set(c ? new qve(c.left, c.top) : null, void 0);
              }
            };
          return this.editor.addContentWidget(a), n.add(eh(l => {
            i = e.read(l), this.editor.layoutContentWidget(a);
          })), n.add(On(() => {
            this.editor.removeContentWidget(a);
          })), r;
        }
        isTargetHovered(e, n) {
          const i = Sc("isInjectedTextHovered", !1);
          return n.add(this.editor.onMouseMove(r => {
            const s = e(r);
            i.set(s, void 0);
          })), n.add(this.editor.onMouseLeave(r => {
            i.set(!1, void 0);
          })), i;
        }
      }, dea._map = new Map(), Yuh = dea;
    }
  }),
  OY,
  Xuh = L({
    "overviewRulerFeature.js"() {
      "use strict";

      E(), qn(), uF(), HQo(), Ve(), Qc(), y0e(), qc(), xoh(), Ip(), jl(), OY = class extends at {
        constructor(t, e, n, i, r, s, o) {
          super(), this._editors = t, this._rootElement = e, this._diffModel = n, this._rootWidth = i, this._rootHeight = r, this._modifiedEditorLayoutInfo = s, this._themeService = o, this.width = OY.ENTIRE_DIFF_OVERVIEW_WIDTH;
          const a = qv(this._themeService.onDidColorThemeChange, () => this._themeService.getColorTheme()),
            l = ea(d => {
              const h = a.read(d),
                p = h.getColor(YZd) || (h.getColor(Kyt) || Rxr).transparent(2),
                f = h.getColor(XZd) || (h.getColor(mnt) || Pxr).transparent(2);
              return {
                insertColor: p,
                removeColor: f
              };
            }),
            c = I0(document.createElement("div"));
          c.setClassName("diffViewport"), c.setPosition("absolute");
          const u = wv("div.diffOverview", {
            style: {
              position: "absolute",
              top: "0px",
              width: OY.ENTIRE_DIFF_OVERVIEW_WIDTH + "px"
            }
          }).root;
          this._register(Sci(u, c.domNode)), this._register(X0(u, Mr.POINTER_DOWN, d => {
            this._editors.modified.delegateVerticalScrollbarPointerDown(d);
          })), this._register(si(u, Mr.MOUSE_WHEEL, d => {
            this._editors.modified.delegateScrollFromMouseWheelEvent(d);
          }, {
            passive: !1
          })), this._register(Sci(this._rootElement, u)), this._register(BI((d, h) => {
            const p = this._diffModel.read(d),
              f = this._editors.original.createOverviewRuler("original diffOverviewRuler");
            f && (h.add(f), h.add(Sci(u, f.getDomNode())));
            const g = this._editors.modified.createOverviewRuler("modified diffOverviewRuler");
            if (g && (h.add(g), h.add(Sci(u, g.getDomNode()))), !f || !g) return;
            const _ = SW("viewZoneChanged", this._editors.original.onDidChangeViewZones),
              b = SW("viewZoneChanged", this._editors.modified.onDidChangeViewZones),
              y = SW("hiddenRangesChanged", this._editors.original.onDidChangeHiddenAreas),
              S = SW("hiddenRangesChanged", this._editors.modified.onDidChangeHiddenAreas);
            h.add(eh(k => {
              _.read(k), b.read(k), y.read(k), S.read(k);
              const w = l.read(k),
                T = p?.diff.read(k)?.mappings;
              function I(M, N, O) {
                const U = O._getViewModel();
                return U ? M.filter(j => j.length > 0).map(j => {
                  const $ = U.coordinatesConverter.convertModelPositionToViewPosition(new rr(j.startLineNumber, 1)),
                    H = U.coordinatesConverter.convertModelPositionToViewPosition(new rr(j.endLineNumberExclusive, 1)),
                    W = H.lineNumber - $.lineNumber;
                  return new SZo($.lineNumber, H.lineNumber, W, N.toString());
                }) : [];
              }
              const A = I((T || []).map(M => M.lineRangeMapping.original), w.removeColor, this._editors.original),
                P = I((T || []).map(M => M.lineRangeMapping.modified), w.insertColor, this._editors.modified);
              f?.setZones(A), g?.setZones(P);
            })), h.add(eh(k => {
              const w = this._rootHeight.read(k),
                T = this._rootWidth.read(k),
                I = this._modifiedEditorLayoutInfo.read(k);
              if (I) {
                const A = OY.ENTIRE_DIFF_OVERVIEW_WIDTH - 2 * OY.ONE_OVERVIEW_WIDTH;
                f.setLayout({
                  top: 0,
                  height: w,
                  right: A + OY.ONE_OVERVIEW_WIDTH,
                  width: OY.ONE_OVERVIEW_WIDTH
                }), g.setLayout({
                  top: 0,
                  height: w,
                  right: 0,
                  width: OY.ONE_OVERVIEW_WIDTH
                });
                const P = this._editors.modifiedScrollTop.read(k),
                  M = this._editors.modifiedScrollHeight.read(k),
                  N = this._editors.modified.getOption(108),
                  O = new eRr(N.verticalHasArrows ? N.arrowSize : 0, N.verticalScrollbarSize, 0, I.height, M, P);
                c.setTop(O.getSliderPosition()), c.setHeight(O.getSliderSize());
              } else c.setTop(0), c.setHeight(0);
              u.style.height = w + "px", u.style.left = T - OY.ENTIRE_DIFF_OVERVIEW_WIDTH + "px", c.setWidth(OY.ENTIRE_DIFF_OVERVIEW_WIDTH);
            }));
          }));
        }
      }, OY.ONE_OVERVIEW_WIDTH = 15, OY.ENTIRE_DIFF_OVERVIEW_WIDTH = OY.ONE_OVERVIEW_WIDTH * 2, OY = Ae([F(6, Ul)], OY);
    }
  }),
  M2r,
  ev1 = L({
    "diffEditorEditors.js"() {
      "use strict";

      E(), qt(), Ve(), Qc(), AZ(), Xuh(), u2(), qc(), Lt(), kt(), nu(), Vi(), M2r = class extends at {
        constructor(t, e, n, i, r, s, o, a) {
          super(), this.originalEditorElement = t, this.modifiedEditorElement = e, this._options = n, this._argCodeEditorWidgetOptions = i, this._createInnerEditor = r, this._contextKeyService = s, this._instantiationService = o, this._keybindingService = a, this.original = this._register(this._createLeftHandSideEditor(this._options.editorOptions.get(), this._argCodeEditorWidgetOptions.originalEditor || {})), this.modified = this._register(this._createRightHandSideEditor(this._options.editorOptions.get(), this._argCodeEditorWidgetOptions.modifiedEditor || {})), this._onDidContentSizeChange = this._register(new Ze()), this.modifiedScrollTop = qv(this, this.modified.onDidScrollChange, () => this.modified.getScrollTop()), this.modifiedScrollHeight = qv(this, this.modified.onDidScrollChange, () => this.modified.getScrollHeight()), this.modifiedObs = G3(this.modified), this.originalObs = G3(this.original), this.modifiedModel = this.modifiedObs.model, this.modifiedSelections = qv(this, this.modified.onDidChangeCursorSelection, () => this.modified.getSelections() ?? []), this.modifiedCursor = A8({
            owner: this,
            equalsFn: rr.equals
          }, l => this.modifiedSelections.read(l)[0]?.getPosition() ?? new rr(1, 1)), this.originalCursor = qv(this, this.original.onDidChangeCursorPosition, () => this.original.getPosition() ?? new rr(1, 1)), this.isOriginalFocused = G3(this.original).isFocused, this.isModifiedFocused = G3(this.modified).isFocused, this.isFocused = ea(this, l => this.isOriginalFocused.read(l) || this.isModifiedFocused.read(l)), this._argCodeEditorWidgetOptions = null, this._register(Rvn({
            createEmptyChangeSummary: () => ({}),
            handleChange: (l, c) => (l.didChange(n.editorOptions) && Object.assign(c, l.change.changedOptions), !0)
          }, (l, c) => {
            n.editorOptions.read(l), this._options.renderSideBySide.read(l), this.modified.updateOptions(this._adjustOptionsForRightHandSide(l, c)), this.original.updateOptions(this._adjustOptionsForLeftHandSide(l, c));
          }));
        }
        get onDidContentSizeChange() {
          return this._onDidContentSizeChange.event;
        }
        _createLeftHandSideEditor(t, e) {
          const n = this._adjustOptionsForLeftHandSide(void 0, t),
            i = this._constructInnerEditor(this._instantiationService, this.originalEditorElement, n, e),
            r = this._contextKeyService.createKey("isInDiffLeftEditor", i.hasWidgetFocus());
          return this._register(i.onDidFocusEditorWidget(() => r.set(!0))), this._register(i.onDidBlurEditorWidget(() => r.set(!1))), i;
        }
        _createRightHandSideEditor(t, e) {
          const n = this._adjustOptionsForRightHandSide(void 0, t),
            i = this._constructInnerEditor(this._instantiationService, this.modifiedEditorElement, n, e),
            r = this._contextKeyService.createKey("isInDiffRightEditor", i.hasWidgetFocus());
          return this._register(i.onDidFocusEditorWidget(() => r.set(!0))), this._register(i.onDidBlurEditorWidget(() => r.set(!1))), i;
        }
        _constructInnerEditor(t, e, n, i) {
          const r = this._createInnerEditor(t, e, n, i);
          return this._register(r.onDidContentSizeChange(s => {
            const o = this.original.getContentWidth() + this.modified.getContentWidth() + OY.ENTIRE_DIFF_OVERVIEW_WIDTH,
              a = Math.max(this.modified.getContentHeight(), this.original.getContentHeight());
            this._onDidContentSizeChange.fire({
              contentHeight: a,
              contentWidth: o,
              contentHeightChanged: s.contentHeightChanged,
              contentWidthChanged: s.contentWidthChanged
            });
          })), r;
        }
        _adjustOptionsForLeftHandSide(t, e) {
          const n = this._adjustOptionsForSubEditor(e);
          return this._options.renderSideBySide.get() ? (n.unicodeHighlight = this._options.editorOptions.get().unicodeHighlight || {}, n.wordWrapOverride1 = this._options.diffWordWrap.get()) : (n.wordWrapOverride1 = "off", n.wordWrapOverride2 = "off", n.stickyScroll = {
            enabled: !1
          }, n.unicodeHighlight = {
            nonBasicASCII: !1,
            ambiguousCharacters: !1,
            invisibleCharacters: !1
          }), n.glyphMargin = this._options.renderSideBySide.get(), e.originalAriaLabel && (n.ariaLabel = e.originalAriaLabel), n.ariaLabel = this._updateAriaLabel(n.ariaLabel), n.readOnly = !this._options.originalEditable.get(), n.dropIntoEditor = {
            enabled: !n.readOnly
          }, n.extraEditorClassName = "original-in-monaco-diff-editor", n;
        }
        _adjustOptionsForRightHandSide(t, e) {
          const n = this._adjustOptionsForSubEditor(e);
          return e.modifiedAriaLabel && (n.ariaLabel = e.modifiedAriaLabel), n.ariaLabel = this._updateAriaLabel(n.ariaLabel), n.wordWrapOverride1 = this._options.diffWordWrap.get(), n.revealHorizontalRightPadding = Nve.revealHorizontalRightPadding.defaultValue + OY.ENTIRE_DIFF_OVERVIEW_WIDTH, n.scrollbar.verticalHasArrows = !1, n.extraEditorClassName = "modified-in-monaco-diff-editor", n;
        }
        _adjustOptionsForSubEditor(t) {
          const e = {
            ...t,
            dimension: {
              height: 0,
              width: 0
            }
          };
          return e.inDiffEditor = !0, e.automaticLayout = !1, e.scrollbar = {
            ...(e.scrollbar || {})
          }, e.folding = !1, e.codeLens = this._options.diffCodeLens.get(), e.fixedOverflowWidgets = !0, e.minimap = {
            ...(e.minimap || {})
          }, e.minimap.enabled = !1, this._options.hideUnchangedRegions.get() ? e.stickyScroll = {
            enabled: !1
          } : e.stickyScroll = this._options.editorOptions.get().stickyScroll, e;
        }
        _updateAriaLabel(t) {
          t || (t = "");
          const e = D(230, null, this._keybindingService.lookupKeybinding("editor.action.accessibilityHelp")?.getAriaLabel());
          return this._options.accessibilityVerbose.get() ? t + e : t ? t.replaceAll(e, "") : "";
        }
      }, M2r = Ae([F(5, Dr), F(6, _n), F(7, Nl)], M2r);
    }
  }),
  tv1 = L({
    "sash.css"() {}
  });
function nv1(t) {
  hea = t, pea.fire(t);
}
function iv1(t) {
  mea = t, fea.fire(t);
}