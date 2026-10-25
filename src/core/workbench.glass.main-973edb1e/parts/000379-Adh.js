function Adh(t) {
  return t.mappings.map(e => {
    const n = e.lineRangeMapping;
    let i,
      r,
      s,
      o,
      a = n.innerChanges;
    return n.original.isEmpty ? (i = n.original.startLineNumber - 1, r = 0, a = void 0) : (i = n.original.startLineNumber, r = n.original.endLineNumberExclusive - 1), n.modified.isEmpty ? (s = n.modified.startLineNumber - 1, o = 0, a = void 0) : (s = n.modified.startLineNumber, o = n.modified.endLineNumberExclusive - 1), {
      originalStartLineNumber: i,
      originalEndLineNumber: r,
      modifiedStartLineNumber: s,
      modifiedEndLineNumber: o,
      charChanges: a?.map(l => ({
        originalStartLineNumber: l.originalRange.startLineNumber,
        originalStartColumn: l.originalRange.startColumn,
        originalEndLineNumber: l.originalRange.endLineNumber,
        originalEndColumn: l.originalRange.endColumn,
        modifiedStartLineNumber: l.modifiedRange.startLineNumber,
        modifiedStartColumn: l.modifiedRange.startColumn,
        modifiedEndLineNumber: l.modifiedRange.endLineNumber,
        modifiedEndColumn: l.modifiedRange.endColumn
      }))
    };
  });
}
var RZ,
  _Re = L({
    "diffEditorWidget.js"() {
      "use strict";

      E(), qn(), p4(), bi(), qt(), Fnt(), Ve(), Qc(), p2(), Vi(), kt(), IW(), uRe(), sb(), qc(), Js(), n1t(), hf(), Fd(), lf(), obn(), boe(), Rg1(), Jg1(), ev1(), Juh(), P2r(), rv1(), idh(), E2r(), yv1(), Idh(), Vuh(), Xuh(), kv1(), wv1(), y0e(), RZ = class extends edh {
        constructor(t, e, n, i, r, s, o, a) {
          super(), this._domElement = t, this._parentContextKeyService = i, this._parentInstantiationService = r, this._codeEditorService = s, this._accessibilitySignalService = o, this._editorProgressService = a, this.elements = wv("div.monaco-diff-editor.side-by-side", {
            style: {
              position: "relative",
              height: "100%"
            }
          }, [wv("div.editor.original@original", {
            style: {
              position: "absolute",
              height: "100%"
            }
          }), wv("div.editor.modified@modified", {
            style: {
              position: "absolute",
              height: "100%"
            }
          }), wv("div.accessibleDiffViewer@accessibleDiffViewer", {
            style: {
              position: "absolute",
              height: "100%"
            }
          })]), this._diffModelSrc = this._register(Voi(this, void 0)), this._diffModel = ea(this, S => this._diffModelSrc.read(S)?.object), this._deferredDiffModelRefDisposals = this._register(new Pt()), this.onDidChangeModel = sn.fromObservableLight(this._diffModel), this._boundarySashes = Sc(this, void 0), this.custom = !1, this._accessibleDiffViewerShouldBeVisible = Sc(this, !1), this._accessibleDiffViewerVisible = ea(this, S => this._options.onlyShowAccessibleDiffViewer.read(S) ? !0 : this._accessibleDiffViewerShouldBeVisible.read(S)), this._movedBlocksLinesPart = Sc(this, void 0), this._layoutInfo = ea(this, S => {
            const k = this._rootSizeObserver.width.read(S),
              w = this._rootSizeObserver.height.read(S);
            this._rootSizeObserver.automaticLayout ? this.elements.root.style.height = "100%" : this.elements.root.style.height = w + "px";
            const T = this._sash.read(S),
              I = this._gutter.read(S),
              A = I?.width.read(S) ?? 0,
              P = this._overviewRulerPart.read(S)?.width ?? 0;
            let M, N, O, U, j;
            if (!!T) {
              const H = T.sashLeft.read(S),
                W = this._movedBlocksLinesPart.read(S)?.width.read(S) ?? 0;
              M = 0, N = H - A - W, j = H - A, O = H, U = k - O - P;
            } else {
              j = 0;
              const H = this._options.inlineViewHideOriginalLineNumbers.read(S);
              M = A, H || this._isInAgentLayout ? N = 0 : N = Math.max(5, this._editors.originalObs.layoutInfoDecorationsLeft.read(S)), this._isInAgentLayout ? (O = 0, U = k - P) : (O = A + N, U = k - O - P);
            }
            return this.elements.original.style.left = M + "px", this.elements.original.style.width = N + "px", this._editors.original.layout({
              width: N,
              height: w
            }, !0), I?.layout(j), this.elements.modified.style.left = O + "px", this.elements.modified.style.width = U + "px", this._setCustomElementStyles(), this._editors.modified.layout({
              width: U,
              height: w
            }, !0), {
              modifiedEditor: this._editors.modified.getLayoutInfo(),
              originalEditor: this._editors.original.getLayoutInfo()
            };
          }), this._diffValue = this._diffModel.map((S, k) => S?.diff.read(k)), this.onDidUpdateDiff = sn.fromObservableLight(this._diffValue), this._contextKeyService = this._register(this._parentContextKeyService.createScoped(this._domElement)), this._instantiationService = this._register(this._parentInstantiationService.createChild(new EW([Dr, this._contextKeyService]))), this._codeEditorService.willCreateDiffEditor(), this._isInAgentLayout = t.closest(".agent-layout") !== null, this._contextKeyService.createKey("isInDiffEditor", !0), this._domElement.appendChild(this.elements.root), this._register(On(() => this.elements.root.remove())), this._rootSizeObserver = this._register(new BJo(this.elements.root, e.dimension)), this._rootSizeObserver.setAutomaticLayout(e.automaticLayout ?? !1), this._options = this._instantiationService.createInstance(Lci, e), this._register(eh(S => {
            this._options.setWidth(this._rootSizeObserver.width.read(S));
          })), this._contextKeyService.createKey(ui.isEmbeddedDiffEditor.key, !1), this._register(bHe(ui.isEmbeddedDiffEditor, this._contextKeyService, S => this._options.isInEmbeddedEditor.read(S))), this._register(bHe(ui.comparingMovedCode, this._contextKeyService, S => !!this._diffModel.read(S)?.movedTextToCompare.read(S))), this._register(bHe(ui.diffEditorRenderSideBySideInlineBreakpointReached, this._contextKeyService, S => this._options.couldShowInlineViewBecauseOfSize.read(S))), this._register(bHe(ui.diffEditorInlineMode, this._contextKeyService, S => !this._options.renderSideBySide.read(S))), this._register(bHe(ui.hasChanges, this._contextKeyService, S => (this._diffModel.read(S)?.diff.read(S)?.mappings.length ?? 0) > 0)), this._editors = this._register(this._instantiationService.createInstance(M2r, this.elements.original, this.elements.modified, this._options, n, (S, k, w, T) => this._createInnerEditor(S, k, w, T))), this._register(bHe(ui.diffEditorOriginalWritable, this._contextKeyService, S => this._options.originalEditable.read(S))), this._register(bHe(ui.diffEditorModifiedWritable, this._contextKeyService, S => !this._options.readOnly.read(S))), this._register(bHe(ui.diffEditorOriginalUri, this._contextKeyService, S => this._diffModel.read(S)?.model.original.uri.toString() ?? "")), this._register(bHe(ui.diffEditorModifiedUri, this._contextKeyService, S => this._diffModel.read(S)?.model.modified.uri.toString() ?? "")), this._overviewRulerPart = n0e(this, S => this._options.renderOverviewRuler.read(S) ? this._instantiationService.createInstance(g0e(OY, S), this._editors, this.elements.root, this._diffModel, this._rootSizeObserver.width, this._rootSizeObserver.height, this._layoutInfo.map(k => k.modifiedEditor)) : void 0).recomputeInitiallyAndOnChange(this._store);
          const l = {
            height: this._rootSizeObserver.height,
            width: this._rootSizeObserver.width.map((S, k) => S - (this._overviewRulerPart.read(k)?.width ?? 0))
          };
          this._sashLayout = new Zuh(this._options, l), this._sash = n0e(this, S => {
            const k = this._options.renderSideBySide.read(S);
            return this.elements.root.classList.toggle("side-by-side", k), k ? new gea(this.elements.root, l, this._options.enableSplitViewResizing, this._boundarySashes, this._sashLayout.sashLeft, () => this._sashLayout.resetSash()) : void 0;
          }).recomputeInitiallyAndOnChange(this._store);
          const c = n0e(this, S => this._instantiationService.createInstance(g0e(Z1t, S), this._editors, this._diffModel, this._options)).recomputeInitiallyAndOnChange(this._store);
          n0e(this, S => this._instantiationService.createInstance(g0e(Kuh, S), this._editors, this._diffModel, this._options, this)).recomputeInitiallyAndOnChange(this._store);
          const u = new Set(),
            d = new Set();
          let h = !1;
          const p = n0e(this, S => this._instantiationService.createInstance(g0e(R2r, S), Qr(this._domElement), this._editors, this._diffModel, this._options, this, () => h || c.read(void 0).isUpdatingHiddenAreas, u, d)).recomputeInitiallyAndOnChange(this._store),
            f = ea(this, S => {
              const k = p.read(S).viewZones.read(S).orig,
                w = c.read(S).viewZones.read(S).origViewZones;
              return k.concat(w);
            }),
            g = ea(this, S => {
              const k = p.read(S).viewZones.read(S).mod,
                w = c.read(S).viewZones.read(S).modViewZones;
              return k.concat(w);
            });
          this._register(s2r(this._editors.original, f, S => {
            h = S;
          }, u));
          let _;
          this._register(s2r(this._editors.modified, g, S => {
            h = S, h ? _ = Bnt.capture(this._editors.modified) : (_?.restore(this._editors.modified), _ = void 0);
          }, d)), this._accessibleDiffViewer = n0e(this, S => this._instantiationService.createInstance(g0e(Gnt, S), this.elements.accessibleDiffViewer, this._accessibleDiffViewerVisible, (k, w) => this._accessibleDiffViewerShouldBeVisible.set(k, w), this._options.onlyShowAccessibleDiffViewer.map(k => !k), this._rootSizeObserver.width, this._rootSizeObserver.height, this._diffModel.map((k, w) => k?.diff.read(w)?.mappings.map(T => T.lineRangeMapping)), new _uh(this._editors))).recomputeInitiallyAndOnChange(this._store);
          const b = this._accessibleDiffViewerVisible.map(S => S ? "hidden" : "visible");
          this._register(G1t(this.elements.modified, {
            visibility: b
          })), this._register(G1t(this.elements.original, {
            visibility: b
          })), this._createDiffEditorContributions(), this._codeEditorService.addDiffEditor(this), this._gutter = n0e(this, S => this._options.shouldRenderGutterMenu.read(S) ? this._instantiationService.createInstance(g0e(V2r, S), this.elements.root, this._diffModel, this._editors, this._options, this._sashLayout, this._boundarySashes) : void 0), this._register(Rve(this._layoutInfo)), n0e(this, S => new (g0e(Mci, S))(this.elements.root, this._diffModel, this._layoutInfo.map(k => k.originalEditor), this._layoutInfo.map(k => k.modifiedEditor), this._editors)).recomputeInitiallyAndOnChange(this._store, S => {
            this._movedBlocksLinesPart.set(S, void 0);
          }), this._register(sn.runAndSubscribe(this._editors.modified.onDidChangeCursorPosition, S => this._handleCursorPositionChange(S, !0))), this._register(sn.runAndSubscribe(this._editors.original.onDidChangeCursorPosition, S => this._handleCursorPositionChange(S, !1)));
          const y = this._diffModel.map(this, (S, k) => {
            if (S) return S.diff.read(k) === void 0 && !S.isDiffUpToDate.read(k);
          });
          this._register(BI((S, k) => {
            if (y.read(S) === !0) {
              const w = this._editorProgressService.show(!0, 1e3);
              k.add(On(() => w.done()));
            }
          })), this._setCustomElementStyles(), this._register(BI((S, k) => {
            k.add(new (g0e(xdh, S))(this._editors, this._diffModel, this._options, this));
          })), this._register(BI((S, k) => {
            const w = this._diffModel.read(S);
            if (w) for (const T of [w.model.original, w.model.modified]) k.add(T.onWillDispose(I => {
              Sr(new Ph("TextModel got disposed before DiffEditorWidget model got reset")), this.setModel(null);
            }));
          })), this._register(eh(S => {
            this._options.setModel(this._diffModel.read(S));
          }));
        }
        get onDidContentSizeChange() {
          return this._editors.onDidContentSizeChange;
        }
        get collapseUnchangedRegions() {
          return this._options.hideUnchangedRegions.get();
        }
        getViewModel() {
          return this._diffModel.get();
        }
        getViewWidth() {
          return this._rootSizeObserver.width.get();
        }
        getContentHeight() {
          return this._editors.modified.getContentHeight();
        }
        _createInnerEditor(t, e, n, i) {
          return t.createInstance(k4, e, n, i);
        }
        _setCustomElementStyles() {
          if (this.custom) {
            this.elements.modified.style.left = "0px";
            const t = this._domElement.querySelectorAll(".line-delete");
            for (const e of t) {
              const n = e;
              n.style.left = "-2.5px", n.style.lineHeight = "16px";
            }
            this.getOriginalEditor().updateOptions({
              scrollbar: {
                vertical: "hidden",
                verticalScrollbarSize: 0,
                horizontal: "hidden",
                handleMouseWheel: !1,
                alwaysConsumeMouseWheel: !1,
                horizontalScrollbarSize: 0
              }
            });
          }
        }
        _createDiffEditorContributions() {
          const t = wW.getDiffEditorContributions();
          for (const e of t) try {
            this._register(this._instantiationService.createInstance(e.ctor, this));
          } catch (n) {
            Sr(n);
          }
        }
        get _targetEditor() {
          return this._editors.modified;
        }
        getEditorType() {
          return G7t.IDiffEditor;
        }
        onVisible() {
          this._editors.original.onVisible(), this._editors.modified.onVisible();
        }
        onHide() {
          this._editors.original.onHide(), this._editors.modified.onHide();
        }
        layout(t) {
          this._setCustomElementStyles(), this._rootSizeObserver.observe(t);
        }
        hasTextFocus() {
          return this._editors.original.hasTextFocus() || this._editors.modified.hasTextFocus();
        }
        saveViewState() {
          const t = this._editors.original.saveViewState(),
            e = this._editors.modified.saveViewState();
          return {
            original: t,
            modified: e,
            modelState: this._diffModel.get()?.serializeState()
          };
        }
        restoreViewState(t) {
          if (t && t.original && t.modified) {
            const e = t;
            this._editors.original.restoreViewState(e.original), this._editors.modified.restoreViewState(e.modified), e.modelState && this._diffModel.get()?.restoreSerializedState(e.modelState);
          }
        }
        handleInitialized() {
          this._editors.original.handleInitialized(), this._editors.modified.handleInitialized();
        }
        createViewModel(t) {
          return this._instantiationService.createInstance(Ici, t, this._options);
        }
        getModel() {
          return this._diffModel.get()?.model ?? null;
        }
        setModel(t) {
          const e = t ? "model" in t ? b8t.create(t).createNewRef(this) : b8t.create(this.createViewModel(t), this) : null;
          this.setDiffModel(e);
        }
        setDiffModel(t, e) {
          const n = this._diffModel.get();
          !t && n && this._accessibleDiffViewer.get().close(), this._diffModel.get() !== t?.object && Avn(e, i => {
            const r = t?.object;
            qv.batchEventsGlobally(i, () => {
              this._editors.original.setModel(r ? r.model.original : null), this._editors.modified.setModel(r ? r.model.modified : null);
            });
            const s = this._diffModelSrc.get()?.createNewRef(this);
            this._diffModelSrc.set(t?.createNewRef(this), i), s && (this._deferredDiffModelRefDisposals.add(s), setTimeout(() => {
              this._deferredDiffModelRefDisposals.delete(s);
            }, 0));
          });
        }
        updateOptions(t) {
          this._options.updateOptions(t);
        }
        getDomNode() {
          return this.elements.root;
        }
        getContainerDomNode() {
          return this._domElement;
        }
        getOriginalEditor() {
          return this._editors.original;
        }
        getModifiedEditor() {
          return this._editors.modified;
        }
        setBoundarySashes(t) {
          this._boundarySashes.set(t, void 0);
        }
        get ignoreTrimWhitespace() {
          return this._options.ignoreTrimWhitespace.get();
        }
        get maxComputationTime() {
          return this._options.maxComputationTimeMs.get();
        }
        get renderSideBySide() {
          return this._options.renderSideBySide.get();
        }
        getLineChanges() {
          const t = this._diffModel.get()?.diff.get();
          return t ? Adh(t) : null;
        }
        getDiffComputationResult() {
          const t = this._diffModel.get()?.diff.get();
          return t ? {
            changes: this.getLineChanges(),
            changes2: t.mappings.map(e => e.lineRangeMapping),
            identical: t.identical,
            quitEarly: t.quitEarly
          } : null;
        }
        revert(t) {
          const e = this._diffModel.get();
          !e || !e.isDiffUpToDate.get() || this._editors.modified.executeEdits("diffEditor", [{
            range: t.modified.toExclusiveRange(),
            text: e.model.original.getValueInRange(t.original.toExclusiveRange())
          }]);
        }
        revertRangeMappings(t) {
          const e = this._diffModel.get();
          if (!e || !e.isDiffUpToDate.get()) return;
          const n = t.map(i => ({
            range: i.modifiedRange,
            text: e.model.original.getValueInRange(i.originalRange)
          }));
          this._editors.modified.executeEdits("diffEditor", n);
        }
        _goTo(t) {
          this._editors.modified.setPosition(new rr(t.lineRangeMapping.modified.startLineNumber, 1)), this._editors.modified.revealRangeInCenter(t.lineRangeMapping.modified.toExclusiveRange());
        }
        goToDiff(t) {
          const e = this._diffModel.get()?.diff.get()?.mappings;
          if (!e || e.length === 0) return;
          const n = this._editors.modified.getPosition().lineNumber;
          let i;
          t === "next" ? i = e.find(r => r.lineRangeMapping.modified.startLineNumber > n) ?? e[0] : i = rAe(e, r => r.lineRangeMapping.modified.startLineNumber < n) ?? e[e.length - 1], this._goTo(i), i.lineRangeMapping.modified.isEmpty ? this._accessibilitySignalService.playSignal(Nb.diffLineDeleted, {
            source: "diffEditor.goToDiff"
          }) : i.lineRangeMapping.original.isEmpty ? this._accessibilitySignalService.playSignal(Nb.diffLineInserted, {
            source: "diffEditor.goToDiff"
          }) : i && this._accessibilitySignalService.playSignal(Nb.diffLineModified, {
            source: "diffEditor.goToDiff"
          });
        }
        revealFirstDiff() {
          const t = this._diffModel.get();
          t && this.waitForDiff().then(() => {
            const e = t.diff.get()?.mappings;
            !e || e.length === 0 || this._goTo(e[0]);
          });
        }
        accessibleDiffViewerNext() {
          this._accessibleDiffViewer.get().next();
        }
        accessibleDiffViewerPrev() {
          this._accessibleDiffViewer.get().prev();
        }
        async waitForDiff() {
          const t = this._diffModel.get();
          t && (await t.waitForDiff());
        }
        mapToOtherSide() {
          const t = this._editors.modified.hasWidgetFocus(),
            e = t ? this._editors.modified : this._editors.original,
            n = t ? this._editors.original : this._editors.modified;
          let i;
          const r = e.getSelection();
          if (r) {
            const s = this._diffModel.get()?.diff.get()?.mappings.map(o => t ? o.lineRangeMapping.flip() : o.lineRangeMapping);
            if (s) {
              const o = Jch(r.getStartPosition(), s),
                a = Jch(r.getEndPosition(), s);
              i = zt.plusRange(o, a);
            }
          }
          return {
            destination: n,
            destinationSelection: i
          };
        }
        switchSide() {
          const {
            destination: t,
            destinationSelection: e
          } = this.mapToOtherSide();
          t.focus(), e && t.setSelection(e);
        }
        exitCompareMove() {
          const t = this._diffModel.get();
          t && t.movedTextToCompare.set(void 0, void 0);
        }
        collapseAllUnchangedRegions() {
          const t = this._diffModel.get()?.unchangedRegions.get();
          t && vf(e => {
            for (const n of t) n.collapseAll(e);
          });
        }
        showAllUnchangedRegions() {
          const t = this._diffModel.get()?.unchangedRegions.get();
          t && vf(e => {
            for (const n of t) n.showAll(e);
          });
        }
        ensureLineIsVisible(t, e = !1) {
          const n = this._diffModel.get();
          n && (e && n.ensureOriginalLineIsVisible ? n.ensureOriginalLineIsVisible(t, 0, void 0) : !e && n.ensureModifiedLineIsVisible && n.ensureModifiedLineIsVisible(t, 0, void 0));
        }
        _handleCursorPositionChange(t, e) {
          if (t?.reason === 3) {
            const n = this._diffModel.get()?.diff.get()?.mappings.find(i => e ? i.lineRangeMapping.modified.contains(t.position.lineNumber) : i.lineRangeMapping.original.contains(t.position.lineNumber));
            n?.lineRangeMapping.modified.isEmpty ? this._accessibilitySignalService.playSignal(Nb.diffLineDeleted, {
              source: "diffEditor.cursorPositionChanged"
            }) : n?.lineRangeMapping.original.isEmpty ? this._accessibilitySignalService.playSignal(Nb.diffLineInserted, {
              source: "diffEditor.cursorPositionChanged"
            }) : n && this._accessibilitySignalService.playSignal(Nb.diffLineModified, {
              source: "diffEditor.cursorPositionChanged"
            });
          }
        }
        dispose() {
          super.dispose(), this._codeEditorService.removeDiffEditor(this);
        }
      }, RZ.ENTIRE_DIFF_OVERVIEW_WIDTH = OY.ENTIRE_DIFF_OVERVIEW_WIDTH, RZ = Ae([F(3, Dr), F(4, _n), F(5, Xu), F(6, Fx), F(7, Jte)], RZ);
    }
  });
function zci(t, e) {
  return {
    id: e,
    asString: async () => t,
    asFile: () => {},
    value: typeof t == "string" ? t : void 0
  };
}
function Cv1(t, e, n, i) {
  const r = {
    id: xi(),
    name: t,
    uri: e,
    data: n
  };
  return {
    id: i,
    asString: async () => "",
    asFile: () => r,
    value: void 0
  };
}
function X2r(t) {
  return t.toLowerCase();
}
function Rdh(t, e) {
  return Pdh(X2r(t), e.map(X2r));
}
function Pdh(t, e) {
  if (t === "*/*") return e.length > 0;
  if (e.includes(t)) return !0;
  const n = t.match(/^([a-z]+)\/([a-z]+|\*)$/i);
  if (!n) return !1;
  const [i, r, s] = n;
  return s === "*" ? e.some(o => o.startsWith(r + "/")) : !1;
}
var Mbn,
  IHe,
  Ynt = L({
    "dataTransfer.js"() {
      "use strict";

      E(), ho(), PT(), ta(), Mbn = class {
        constructor() {
          this._entries = new Map();
        }
        get size() {
          let t = 0;
          for (const e of this._entries) t++;
          return t;
        }
        has(t) {
          return this._entries.has(this.toKey(t));
        }
        matches(t) {
          const e = [...this._entries.keys()];
          return ip.some(this, ([n, i]) => i.asFile()) && e.push("files"), Pdh(X2r(t), e);
        }
        get(t) {
          return this._entries.get(this.toKey(t))?.[0];
        }
        append(t, e) {
          const n = this._entries.get(t);
          n ? n.push(e) : this._entries.set(this.toKey(t), [e]);
        }
        replace(t, e) {
          this._entries.set(this.toKey(t), [e]);
        }
        delete(t) {
          this._entries.delete(this.toKey(t));
        }
        *[Symbol.iterator]() {
          for (const [t, e] of this._entries) for (const n of e) yield [t, n];
        }
        toKey(t) {
          return X2r(t);
        }
      }, IHe = Object.freeze({
        create: t => Tk(t.map(e => e.toString())).join(`\r
`),
        split: t => t.split(`\r
`),
        parse: t => IHe.split(t).filter(e => !e.startsWith("#"))
      });
    }
  }),
  x8t,
  PC,
  zve = L({
    "hierarchicalKind.js"() {
      "use strict";

      E(), x8t = class aso {
        constructor(e) {
          this.value = e;
        }
        equals(e) {
          return this.value === e.value;
        }
        contains(e) {
          return this.equals(e) || this.value === "" || e.value.startsWith(this.value + aso.sep);
        }
        intersects(e) {
          return this.contains(e) || e.contains(this);
        }
        append(...e) {
          return new aso((this.value ? [this.value, ...e] : e).join(aso.sep));
        }
      }, x8t.sep = ".", x8t.None = new x8t("@@none@@"), x8t.Empty = new x8t(""), PC = x8t;
    }
  }),
  Vci,
  Y_,
  Mdh,
  Yy = L({
    "uiOverlayService.js"() {
      "use strict";

      E(), Ve(), Un(), kt(), Xk(), Vci = "dialog-prompt-preview", Y_ = gl("uiOverlayService"), Mdh = class extends at {
        constructor() {
          super(), this.docsLinkDialog = this._register(new Pb(void 0)), this.mentionLinkToolbar = this._register(new Pb(void 0)), this.inviteModal = this._register(new Pb(!1)), this.manageSharingModal = this._register(new Pb(void 0)), this.isTestingChangelogComponent = this._register(new Pb(!1)), this.isTestingUpdateButton = this._register(new Pb(!1)), this.focusSettingsSearchRequest = this._register(new Pb(0)), this.focusCustomizeSearchRequest = this._register(new Pb(0)), this.usageBasedPricingModal = this._register(new Pb(void 0)), this.subscriptionTiersModal = this._register(new Pb(!1)), this.githubConnectModal = this._register(new Pb(void 0)), this.steerFromCloudModal = this._register(new Pb(!1)), this.upgradeConfirmationModal = this._register(new Pb(void 0)), this.reportFeedbackModal = this._register(new Pb(void 0)), this.docsModal = this._register(new Pb(!1)), this.localAgentConfigurationModal = this._register(new Pb(!1)), this.privateInferenceDownloadPrompt = this._register(new Pb(!1)), this.forceComposerDropdownRerender = this._register(new Pb(1)), this.composerDropdownMenuOpenCount = this._register(new Pb(0)), this.layoutSwitcherOpen = this._register(new Pb(!1)), this.menubarMenuActive = this._register(new Pb(!1)), this.errorMetadata = this._register(new Pb({
            case: null,
            error: void 0
          })), this.shouldBlockNewPanelsFromPoppingUpIfTimeIsLessThan = 0, this.feedbackState = this._register(new Pb({
            description: void 0,
            type: void 0,
            screenshots: []
          })), this.settingsOpenData = this._register(new Pb(void 0)), this.dialogData = this._register(new Pb(void 0));
        }
        get newDoc() {
          return this._newDoc;
        }
        setNewDoc(t) {
          this._newDoc = t;
        }
        async showDocsLinkConfirmation(t) {
          return this.docsLinkDialog.change({
            link: t
          }), new Promise(e => this._docsLinkDialogResolve = e);
        }
        closeDocsLinkConfirmation(t) {
          this._docsLinkDialogResolve && (this._docsLinkDialogResolve(t), this._docsLinkDialogResolve = void 0, this.docsLinkDialog.change(void 0));
        }
        showMentionLinkToolbar(t) {
          return this.mentionLinkToolbar.change(t), new Promise(e => this._mentionLinkToolbarResolve = e);
        }
        closeMentionLinkToolbar() {
          this._mentionLinkToolbarResolve && (this._mentionLinkToolbarResolve(), this._mentionLinkToolbarResolve = void 0, this.mentionLinkToolbar.change(void 0));
        }
        showInviteModal() {
          this.inviteModal.value || this.inviteModal.change(!0);
        }
        closeInviteModal() {
          this.inviteModal.value && this.inviteModal.change(!1);
        }
        showManageSharingModal(t) {
          this.manageSharingModal.change(t);
        }
        closeManageSharingModal() {
          this.manageSharingModal.value !== void 0 && this.manageSharingModal.change(void 0);
        }
        toggleTestingChangelogComponent() {
          this.isTestingChangelogComponent.change(!this.isTestingChangelogComponent.value);
        }
        toggleTestingUpdateButton() {
          this.isTestingUpdateButton.change(!this.isTestingUpdateButton.value);
        }
        requestFocusSettingsSearch() {
          this.focusSettingsSearchRequest.change(this.focusSettingsSearchRequest.value + 1);
        }
        requestFocusCustomizeSearch() {
          this.focusCustomizeSearchRequest.change(this.focusCustomizeSearchRequest.value + 1);
        }
        showUsageBasedPricingModal(t) {
          this.usageBasedPricingModal.change(t);
        }
        closeUsageBasedPricingModal() {
          this.usageBasedPricingModal.value !== void 0 && this.usageBasedPricingModal.change(void 0);
        }
        showSubscriptionTiersModal() {
          this.subscriptionTiersModal.value || this.subscriptionTiersModal.change(!0);
        }
        showGithubConnectModal(t) {
          this.githubConnectModal.change(t);
        }
        closeGithubConnectModal() {
          this.githubConnectModal.value && this.githubConnectModal.change(void 0);
        }
        showSteerFromCloudModal() {
          this.steerFromCloudModal.value || this.steerFromCloudModal.change(!0);
        }
        closeSteerFromCloudModal() {
          this.steerFromCloudModal.value && this.steerFromCloudModal.change(!1);
        }
        closeSubscriptionTiersModal() {
          this.subscriptionTiersModal.value && this.subscriptionTiersModal.change(!1);
        }
        async showUpgradeConfirmationModal(t) {
          return this.upgradeConfirmationModal.change({
            tier: t
          }), new Promise(e => this._upgradeConfirmationModalResolve = e);
        }
        async showServerUpgradeConfirmationModal(t) {
          return this._upgradeConfirmationModalResolve?.(!1), this.upgradeConfirmationModal.change({
            server: t
          }), new Promise(e => this._upgradeConfirmationModalResolve = e);
        }
        closeUpgradeConfirmationModal(t) {
          this._upgradeConfirmationModalResolve && (this._upgradeConfirmationModalResolve(t), this._upgradeConfirmationModalResolve = void 0, this.upgradeConfirmationModal.change(void 0));
        }
        showReportFeedbackModal(t) {
          this.reportFeedbackModal.change(t);
        }
        closeReportFeedbackModal() {
          this.reportFeedbackModal.value !== void 0 && this.reportFeedbackModal.change(void 0);
        }
        setLayoutSwitcherOpen(t) {
          this.layoutSwitcherOpen.value !== t && this.layoutSwitcherOpen.change(t);
        }
        setMenubarMenuActive(t) {
          this.menubarMenuActive.value !== t && this.menubarMenuActive.change(t);
        }
        incrementComposerDropdownMenuOpenCount() {
          this.composerDropdownMenuOpenCount.change(this.composerDropdownMenuOpenCount.value + 1);
        }
        decrementComposerDropdownMenuOpenCount() {
          const t = Math.max(0, this.composerDropdownMenuOpenCount.value - 1);
          t !== this.composerDropdownMenuOpenCount.value && this.composerDropdownMenuOpenCount.change(t);
        }
        showDocsModal() {
          return this.docsModal.change(!0), new Promise(t => this._docsModalResolve = t);
        }
        closeDocsModal() {
          this._docsModalResolve && (this._docsModalResolve(), this._docsModalResolve = void 0), this.docsModal.value && this.docsModal.change(!1);
        }
        showLocalAgentConfigurationModal() {
          this.localAgentConfigurationModal.value || this.localAgentConfigurationModal.change(!0);
        }
        closeLocalAgentConfigurationModal() {
          this.localAgentConfigurationModal.value && this.localAgentConfigurationModal.change(!1);
        }
        showPrivateInferenceDownloadPrompt() {
          return this._privateInferenceDownloadPromptPromise !== void 0 ? this._privateInferenceDownloadPromptPromise : (this.privateInferenceDownloadPrompt.change(!0), this._privateInferenceDownloadPromptPromise = new Promise(t => {
            this._privateInferenceDownloadPromptResolve = t;
          }), this._privateInferenceDownloadPromptPromise);
        }
        closePrivateInferenceDownloadPrompt(t) {
          const e = this._privateInferenceDownloadPromptResolve;
          this._privateInferenceDownloadPromptResolve = void 0, this._privateInferenceDownloadPromptPromise = void 0, this.privateInferenceDownloadPrompt.value && this.privateInferenceDownloadPrompt.change(!1), e?.(t);
        }
        triggerForceComposerDropdownRerender() {
          this.forceComposerDropdownRerender.change(this.forceComposerDropdownRerender.value + 1);
        }
        showErrorMetadata(t) {
          this.errorMetadata.change(t);
        }
        closeErrorMetadata() {
          this.errorMetadata.change({
            case: null,
            error: void 0
          });
        }
        setFeedbackState(t) {
          this.feedbackState.change(t);
        }
        setSettingsOpenData(t) {
          this.settingsOpenData.change(t);
        }
        setDialogData(t, e) {
          this.dialogResolve = e, this.dialogData.change(t);
        }
        clearDialogData() {
          this.dialogResolve = void 0, this.dialogData.change(void 0);
        }
      }, Cn(Y_, Mdh, 0, 1);
    }
  }),
  xHe,
  Gea,
  Az,
  Q2r,
  DW,
  Q0,
  Dbn,
  qea,
  F8,
  Pl,
  Gu = L({
    "quickInput.js"() {
      "use strict";

      E(), kt(), Yi(), xHe = "abort", Gea = {
        ctrlCmd: !1,
        alt: !1,
        shift: !1
      }, Az = (t => (t[t.Blur = 1] = "Blur", t[t.Gesture = 2] = "Gesture", t[t.Other = 3] = "Other", t))(Az || {}), Q2r = (t => (t.QuickPick = "quickPick", t.InputBox = "inputBox", t.QuickWidget = "quickWidget", t))(Q2r || {}), DW = (t => (t[t.NONE = 0] = "NONE", t[t.FIRST = 1] = "FIRST", t[t.SECOND = 2] = "SECOND", t[t.LAST = 3] = "LAST", t))(DW || {}), Q0 = (t => (t[t.First = 1] = "First", t[t.Second = 2] = "Second", t[t.Last = 3] = "Last", t[t.Next = 4] = "Next", t[t.Previous = 5] = "Previous", t[t.NextPage = 6] = "NextPage", t[t.PreviousPage = 7] = "PreviousPage", t[t.NextSeparator = 8] = "NextSeparator", t[t.PreviousSeparator = 9] = "PreviousSeparator", t))(Q0 || {}), Dbn = (t => (t[t.Title = 1] = "Title", t[t.Inline = 2] = "Inline", t[t.Input = 3] = "Input", t))(Dbn || {}), qea = class {
        constructor(t) {
          this.options = t;
        }
        getItemLabel(t) {
          return t.label;
        }
        getItemDescription(t) {
          if (!this.options?.skipDescription) return t.description;
        }
        getItemPath(t) {
          if (!this.options?.skipPath) return t.resource?.scheme === Mt.file ? t.resource.fsPath : t.resource?.path;
        }
      }, F8 = new qea(), Pl = Qn("quickInputService");
    }
  });
function PZ(t, e) {
  return t.with({
    fragment: `${e.startLineNumber},${e.startColumn}${e.endLineNumber ? `-${e.endLineNumber}${e.endColumn ? `,${e.endColumn}` : ""}` : ""}`
  });
}
function A8t(t) {
  let e;
  const n = /^L?(\d+)(?:,(\d+))?(-L?(\d+)(?:,(\d+))?)?/.exec(t.fragment);
  return n && (e = {
    startLineNumber: parseInt(n[1]),
    startColumn: n[2] ? parseInt(n[2]) : 1,
    endLineNumber: n[4] ? parseInt(n[4]) : void 0,
    endColumn: n[4] ? n[5] ? parseInt(n[5]) : 1 : void 0
  }, t = t.with({
    fragment: ""
  })), {
    selection: e,
    uri: t
  };
}
var oc,
  kc = L({
    "opener.js"() {
      "use strict";

      E(), kt(), oc = Qn("openerService");
    }
  });