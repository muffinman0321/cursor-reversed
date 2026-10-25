var Uds,
  Ftl,
  iG = W({
    "observableCodeEditor.js"() {
      "use strict";

      I(), Jre(), we(), Ya(), uR(), ya(), vf(), z5t(), Uds = class Uan extends Ee {
        constructor(t) {
          super(), this.editor = t, this._updateCounter = 0, this._currentTransaction = void 0, this._model = Qo(this, this.editor.getModel()), this.model = this._model, this.isReadonly = Kfe({
            owner: this,
            getTransaction: () => this._currentTransaction
          }, this.editor.onDidChangeConfiguration, () => this.editor.getOption(96)), this._versionId = cYe({
            owner: this,
            lazy: !0
          }, this.editor.getModel()?.getVersionId() ?? null), this.versionId = this._versionId, this._selections = cYe({
            owner: this,
            equalsFn: oYe(RSi(Ja.selectionsEqual)),
            lazy: !0
          }, this.editor.getSelections() ?? null), this.selections = this._selections, this.positions = O3({
            owner: this,
            equalsFn: oYe(RSi(Yn.equals))
          }, n => this.selections.read(n)?.map(i => i.getStartPosition()) ?? null), this.isFocused = Kfe({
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
          }, () => this.editor.hasWidgetFocus()), this.isTextFocused = Kfe({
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
          }, () => this.editor.hasTextFocus()), this.inComposition = Kfe({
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
          }, () => this.editor.inComposition), this.value = Qis(this, n => (this.versionId.read(n), this.model.read(n)?.getValue() ?? ""), (n, i) => {
            const r = this.model.get();
            r !== null && n !== r.getValue() && r.setValue(n);
          }), this.valueIsEmpty = Os(this, n => (this.versionId.read(n), this.editor.getModel()?.getValueLength() === 0)), this.cursorSelection = O3({
            owner: this,
            equalsFn: oYe(Ja.selectionsEqual)
          }, n => this.selections.read(n)?.[0] ?? null), this.cursorPosition = O3({
            owner: this,
            equalsFn: Yn.equals
          }, n => this.selections.read(n)?.[0]?.getPosition() ?? null), this.cursorLineNumber = Os(this, n => this.cursorPosition.read(n)?.lineNumber ?? null), this.onDidType = bY(this), this.onDidPaste = bY(this), this.scrollTop = Kfe({
            owner: this,
            getTransaction: () => this._currentTransaction
          }, this.editor.onDidScrollChange, () => this.editor.getScrollTop()), this.scrollLeft = Kfe({
            owner: this,
            getTransaction: () => this._currentTransaction
          }, this.editor.onDidScrollChange, () => this.editor.getScrollLeft()), this.layoutInfo = Kfe({
            owner: this,
            getTransaction: () => this._currentTransaction
          }, this.editor.onDidLayoutChange, () => this.editor.getLayoutInfo()), this.layoutInfoContentLeft = this.layoutInfo.map(n => n.contentLeft), this.layoutInfoDecorationsLeft = this.layoutInfo.map(n => n.decorationsLeft), this.layoutInfoWidth = this.layoutInfo.map(n => n.width), this.layoutInfoMinimap = this.layoutInfo.map(n => n.minimap), this.layoutInfoVerticalScrollbarWidth = this.layoutInfo.map(n => n.verticalScrollbarWidth), this.contentWidth = Kfe({
            owner: this,
            getTransaction: () => this._currentTransaction
          }, this.editor.onDidContentSizeChange, () => this.editor.getContentWidth()), this._widgetCounter = 0, this.openedPeekWidgets = Qo(this, 0), this._register(this.editor.onBeginUpdate(() => this._beginUpdate())), this._register(this.editor.onEndUpdate(() => this._endUpdate())), this._register(this.editor.onDidChangeModel(() => {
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
        static get(t) {
          let n = Uan._map.get(t);
          if (!n) {
            n = new Uan(t), Uan._map.set(t, n);
            const i = t.onDidDispose(() => {
              const r = Uan._map.get(t);
              r && (Uan._map.delete(t), r.dispose(), i.dispose());
            });
          }
          return n;
        }
        _beginUpdate() {
          this._updateCounter++, this._updateCounter === 1 && (this._currentTransaction = new xgt(() => {}));
        }
        _endUpdate() {
          if (this._updateCounter--, this._updateCounter === 0) {
            const t = this._currentTransaction;
            this._currentTransaction = void 0, t.finish();
          }
        }
        transaction(t) {
          this._beginUpdate();
          try {
            return t(this._currentTransaction);
          } finally {
            this._endUpdate();
          }
        }
        forceUpdate(t) {
          this._beginUpdate();
          try {
            return this._forceUpdate(), t ? t(this._currentTransaction) : void 0;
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
        getOption(t) {
          return Yp(this, n => this.editor.onDidChangeConfiguration(i => {
            i.hasChanged(t) && n(void 0);
          }), () => this.editor.getOption(t));
        }
        setDecorations(t) {
          const n = new We(),
            i = this.editor.createDecorationsCollection();
          return n.add(m9e({
            owner: this,
            debugName: () => `Apply decorations from ${t.debugName}`
          }, r => {
            const s = t.read(r);
            i.set(s);
          })), n.add({
            dispose: () => {
              i.clear();
            }
          }), n;
        }
        createOverlayWidget(t) {
          const n = "observableOverlayWidget" + this._widgetCounter++,
            i = {
              getDomNode: () => t.domNode,
              getPosition: () => t.position.get(),
              getId: () => n,
              allowEditorOverflow: t.allowEditorOverflow,
              getMinContentWidthInPx: () => t.minContentWidthInPx.get()
            };
          this.editor.addOverlayWidget(i);
          const r = Kc(s => {
            t.position.read(s), t.minContentWidthInPx.read(s), this.editor.layoutOverlayWidget(i);
          });
          return en(() => {
            r.dispose(), this.editor.removeOverlayWidget(i);
          });
        }
        createContentWidget(t) {
          const n = "observableContentWidget" + this._widgetCounter++,
            i = {
              getDomNode: () => t.domNode,
              getPosition: () => t.position.get(),
              getId: () => n,
              allowEditorOverflow: t.allowEditorOverflow
            };
          this.editor.addContentWidget(i);
          const r = Kc(s => {
            t.position.read(s), this.editor.layoutContentWidget(i);
          });
          return en(() => {
            r.dispose(), this.editor.removeContentWidget(i);
          });
        }
        observeLineOffsetRange(t, n) {
          const i = this.observePosition(t.map(s => new Yn(s.startLineNumber, 1)), n),
            r = this.observePosition(t.map(s => new Yn(s.endLineNumberExclusive + 1, 1)), n);
          return Os(s => {
            i.read(s), r.read(s);
            const o = t.read(s),
              a = this.model.read(s)?.getLineCount(),
              c = (typeof a < "u" && o.startLineNumber > a ? this.editor.getBottomForLineNumber(a) : this.editor.getTopForLineNumber(o.startLineNumber)) - this.scrollTop.read(s),
              l = o.isEmpty ? c : this.editor.getBottomForLineNumber(o.endLineNumberExclusive - 1) - this.scrollTop.read(s);
            return new Oh(c, l);
          });
        }
        observePosition(t, n) {
          let i = t.get();
          const r = cYe({
              owner: this,
              debugName: () => `topLeftOfPosition${i?.toString()}`,
              equalsFn: oYe(bse.equals)
            }, new bse(0, 0)),
            s = "observablePositionWidget" + this._widgetCounter++,
            o = document.createElement("div"),
            a = {
              getDomNode: () => o,
              getPosition: () => i ? {
                preference: [0],
                position: t.get()
              } : null,
              getId: () => s,
              allowEditorOverflow: !1,
              afterRender: (c, l) => {
                const u = this._model.get();
                u && i && i.lineNumber > u.getLineCount() ? r.set(new bse(0, this.editor.getBottomForLineNumber(u.getLineCount()) - this.scrollTop.get()), void 0) : r.set(l ? new bse(l.left, l.top) : null, void 0);
              }
            };
          return this.editor.addContentWidget(a), n.add(Kc(c => {
            i = t.read(c), this.editor.layoutContentWidget(a);
          })), n.add(en(() => {
            this.editor.removeContentWidget(a);
          })), r;
        }
        isTargetHovered(t, n) {
          const i = Qo("isInjectedTextHovered", !1);
          return n.add(this.editor.onMouseMove(r => {
            const s = t(r);
            i.set(s, void 0);
          })), n.add(this.editor.onMouseLeave(r => {
            i.set(!1, void 0);
          })), i;
        }
      }, Uds._map = new Map(), Ftl = Uds;
    }
  }),
  w$,
  Btl = W({
    "overviewRulerFeature.js"() {
      "use strict";

      I(), Jt(), II(), _ls(), we(), Ya(), Rue(), ya(), MZc(), oc(), us(), w$ = class extends Ee {
        constructor(e, t, n, i, r, s, o) {
          super(), this._editors = e, this._rootElement = t, this._diffModel = n, this._rootWidth = i, this._rootHeight = r, this._modifiedEditorLayoutInfo = s, this._themeService = o, this.width = w$.ENTIRE_DIFF_OVERVIEW_WIDTH;
          const a = Yp(this._themeService.onDidColorThemeChange, () => this._themeService.getColorTheme()),
            c = Os(h => {
              const p = a.read(h),
                g = p.getColor(Hss) || (p.getColor(fue) || Pbn).transparent(2),
                f = p.getColor(Wss) || (p.getColor(kY) || Lbn).transparent(2);
              return {
                insertColor: g,
                removeColor: f
              };
            }),
            l = x_(document.createElement("div"));
          l.setClassName("diffViewport"), l.setPosition("absolute");
          const u = _u("div.diffOverview", {
            style: {
              position: "absolute",
              top: "0px",
              width: w$.ENTIRE_DIFF_OVERVIEW_WIDTH + "px"
            }
          }).root;
          this._register(DSn(u, l.domNode)), this._register(Xp(u, On.POINTER_DOWN, h => {
            this._editors.modified.delegateVerticalScrollbarPointerDown(h);
          })), this._register(Yt(u, On.MOUSE_WHEEL, h => {
            this._editors.modified.delegateScrollFromMouseWheelEvent(h);
          }, {
            passive: !1
          })), this._register(DSn(this._rootElement, u)), this._register(aw((h, p) => {
            const g = this._diffModel.read(h),
              f = this._editors.original.createOverviewRuler("original diffOverviewRuler");
            f && (p.add(f), p.add(DSn(u, f.getDomNode())));
            const v = this._editors.modified.createOverviewRuler("modified diffOverviewRuler");
            if (v && (p.add(v), p.add(DSn(u, v.getDomNode()))), !f || !v) return;
            const b = S6("viewZoneChanged", this._editors.original.onDidChangeViewZones),
              y = S6("viewZoneChanged", this._editors.modified.onDidChangeViewZones),
              w = S6("hiddenRangesChanged", this._editors.original.onDidChangeHiddenAreas),
              E = S6("hiddenRangesChanged", this._editors.modified.onDidChangeHiddenAreas);
            p.add(Kc(x => {
              b.read(x), y.read(x), w.read(x), E.read(x);
              const A = c.read(x),
                M = g?.diff.read(x)?.mappings;
              function D(F, H, B) {
                const G = B._getViewModel();
                return G ? F.filter(j => j.length > 0).map(j => {
                  const q = G.coordinatesConverter.convertModelPositionToViewPosition(new Yn(j.startLineNumber, 1)),
                    z = G.coordinatesConverter.convertModelPositionToViewPosition(new Yn(j.endLineNumberExclusive, 1)),
                    Y = z.lineNumber - q.lineNumber;
                  return new Yls(q.lineNumber, z.lineNumber, Y, H.toString());
                }) : [];
              }
              const L = D((M || []).map(F => F.lineRangeMapping.original), A.removeColor, this._editors.original),
                O = D((M || []).map(F => F.lineRangeMapping.modified), A.insertColor, this._editors.modified);
              f?.setZones(L), v?.setZones(O);
            })), p.add(Kc(x => {
              const A = this._rootHeight.read(x),
                M = this._rootWidth.read(x),
                D = this._modifiedEditorLayoutInfo.read(x);
              if (D) {
                const L = w$.ENTIRE_DIFF_OVERVIEW_WIDTH - 2 * w$.ONE_OVERVIEW_WIDTH;
                f.setLayout({
                  top: 0,
                  height: A,
                  right: L + w$.ONE_OVERVIEW_WIDTH,
                  width: w$.ONE_OVERVIEW_WIDTH
                }), v.setLayout({
                  top: 0,
                  height: A,
                  right: 0,
                  width: w$.ONE_OVERVIEW_WIDTH
                });
                const O = this._editors.modifiedScrollTop.read(x),
                  F = this._editors.modifiedScrollHeight.read(x),
                  H = this._editors.modified.getOption(108),
                  B = new FCi(H.verticalHasArrows ? H.arrowSize : 0, H.verticalScrollbarSize, 0, D.height, F, O);
                l.setTop(B.getSliderPosition()), l.setHeight(B.getSliderSize());
              } else l.setTop(0), l.setHeight(0);
              u.style.height = A + "px", u.style.left = M - w$.ENTIRE_DIFF_OVERVIEW_WIDTH + "px", l.setWidth(w$.ENTIRE_DIFF_OVERVIEW_WIDTH);
            }));
          }));
        }
      }, w$.ONE_OVERVIEW_WIDTH = 15, w$.ENTIRE_DIFF_OVERVIEW_WIDTH = w$.ONE_OVERVIEW_WIDTH * 2, w$ = re([C(6, Gr)], w$);
    }
  }),
  d1i,
  qzg = W({
    "diffEditorEditors.js"() {
      "use strict";

      I(), Ct(), we(), Ya(), iG(), Btl(), d1(), ya(), ut(), nt(), ao(), dn(), d1i = class extends Ee {
        constructor(e, t, n, i, r, s, o, a) {
          super(), this.originalEditorElement = e, this.modifiedEditorElement = t, this._options = n, this._argCodeEditorWidgetOptions = i, this._createInnerEditor = r, this._contextKeyService = s, this._instantiationService = o, this._keybindingService = a, this.original = this._register(this._createLeftHandSideEditor(this._options.editorOptions.get(), this._argCodeEditorWidgetOptions.originalEditor || {})), this.modified = this._register(this._createRightHandSideEditor(this._options.editorOptions.get(), this._argCodeEditorWidgetOptions.modifiedEditor || {})), this._onDidContentSizeChange = this._register(new be()), this.modifiedScrollTop = Yp(this, this.modified.onDidScrollChange, () => this.modified.getScrollTop()), this.modifiedScrollHeight = Yp(this, this.modified.onDidScrollChange, () => this.modified.getScrollHeight()), this.modifiedObs = fR(this.modified), this.originalObs = fR(this.original), this.modifiedModel = this.modifiedObs.model, this.modifiedSelections = Yp(this, this.modified.onDidChangeCursorSelection, () => this.modified.getSelections() ?? []), this.modifiedCursor = O3({
            owner: this,
            equalsFn: Yn.equals
          }, c => this.modifiedSelections.read(c)[0]?.getPosition() ?? new Yn(1, 1)), this.originalCursor = Yp(this, this.original.onDidChangeCursorPosition, () => this.original.getPosition() ?? new Yn(1, 1)), this.isOriginalFocused = fR(this.original).isFocused, this.isModifiedFocused = fR(this.modified).isFocused, this.isFocused = Os(this, c => this.isOriginalFocused.read(c) || this.isModifiedFocused.read(c)), this._argCodeEditorWidgetOptions = null, this._register(h3t({
            createEmptyChangeSummary: () => ({}),
            handleChange: (c, l) => (c.didChange(n.editorOptions) && Object.assign(l, c.change.changedOptions), !0)
          }, (c, l) => {
            n.editorOptions.read(c), this._options.renderSideBySide.read(c), this.modified.updateOptions(this._adjustOptionsForRightHandSide(c, l)), this.original.updateOptions(this._adjustOptionsForLeftHandSide(c, l));
          }));
        }
        get onDidContentSizeChange() {
          return this._onDidContentSizeChange.event;
        }
        _createLeftHandSideEditor(e, t) {
          const n = this._adjustOptionsForLeftHandSide(void 0, e),
            i = this._constructInnerEditor(this._instantiationService, this.originalEditorElement, n, t),
            r = this._contextKeyService.createKey("isInDiffLeftEditor", i.hasWidgetFocus());
          return this._register(i.onDidFocusEditorWidget(() => r.set(!0))), this._register(i.onDidBlurEditorWidget(() => r.set(!1))), i;
        }
        _createRightHandSideEditor(e, t) {
          const n = this._adjustOptionsForRightHandSide(void 0, e),
            i = this._constructInnerEditor(this._instantiationService, this.modifiedEditorElement, n, t),
            r = this._contextKeyService.createKey("isInDiffRightEditor", i.hasWidgetFocus());
          return this._register(i.onDidFocusEditorWidget(() => r.set(!0))), this._register(i.onDidBlurEditorWidget(() => r.set(!1))), i;
        }
        _constructInnerEditor(e, t, n, i) {
          const r = this._createInnerEditor(e, t, n, i);
          return this._register(r.onDidContentSizeChange(s => {
            const o = this.original.getContentWidth() + this.modified.getContentWidth() + w$.ENTIRE_DIFF_OVERVIEW_WIDTH,
              a = Math.max(this.modified.getContentHeight(), this.original.getContentHeight());
            this._onDidContentSizeChange.fire({
              contentHeight: a,
              contentWidth: o,
              contentHeightChanged: s.contentHeightChanged,
              contentWidthChanged: s.contentWidthChanged
            });
          })), r;
        }
        _adjustOptionsForLeftHandSide(e, t) {
          const n = this._adjustOptionsForSubEditor(t);
          return this._options.renderSideBySide.get() ? (n.unicodeHighlight = this._options.editorOptions.get().unicodeHighlight || {}, n.wordWrapOverride1 = this._options.diffWordWrap.get()) : (n.wordWrapOverride1 = "off", n.wordWrapOverride2 = "off", n.stickyScroll = {
            enabled: !1
          }, n.unicodeHighlight = {
            nonBasicASCII: !1,
            ambiguousCharacters: !1,
            invisibleCharacters: !1
          }), n.glyphMargin = this._options.renderSideBySide.get(), t.originalAriaLabel && (n.ariaLabel = t.originalAriaLabel), n.ariaLabel = this._updateAriaLabel(n.ariaLabel), n.readOnly = !this._options.originalEditable.get(), n.dropIntoEditor = {
            enabled: !n.readOnly
          }, n.extraEditorClassName = "original-in-monaco-diff-editor", n;
        }
        _adjustOptionsForRightHandSide(e, t) {
          const n = this._adjustOptionsForSubEditor(t);
          return t.modifiedAriaLabel && (n.ariaLabel = t.modifiedAriaLabel), n.ariaLabel = this._updateAriaLabel(n.ariaLabel), n.wordWrapOverride1 = this._options.diffWordWrap.get(), n.revealHorizontalRightPadding = xY.revealHorizontalRightPadding.defaultValue + w$.ENTIRE_DIFF_OVERVIEW_WIDTH, n.scrollbar.verticalHasArrows = !1, n.extraEditorClassName = "modified-in-monaco-diff-editor", n;
        }
        _adjustOptionsForSubEditor(e) {
          const t = {
            ...e,
            dimension: {
              height: 0,
              width: 0
            }
          };
          return t.inDiffEditor = !0, t.automaticLayout = !1, t.scrollbar = {
            ...(t.scrollbar || {})
          }, t.folding = !1, t.codeLens = this._options.diffCodeLens.get(), t.fixedOverflowWidgets = !0, t.minimap = {
            ...(t.minimap || {})
          }, t.minimap.enabled = !1, this._options.hideUnchangedRegions.get() ? t.stickyScroll = {
            enabled: !1
          } : t.stickyScroll = this._options.editorOptions.get().stickyScroll, t;
        }
        _updateAriaLabel(e) {
          e || (e = "");
          const t = k(230, null, this._keybindingService.lookupKeybinding("editor.action.accessibilityHelp")?.getAriaLabel());
          return this._options.accessibilityVerbose.get() ? e + t : e ? e.replaceAll(t, "") : "";
        }
      }, d1i = re([C(5, Tn), C(6, wt), C(7, Yr)], d1i);
    }
  }),
  zzg = W({
    "sash.css"() {}
  });
function Kzg(e) {
  $ds = e, Hds.fire(e);
}
function Yzg(e) {
  Wds = e, Gds.fire(e);
}