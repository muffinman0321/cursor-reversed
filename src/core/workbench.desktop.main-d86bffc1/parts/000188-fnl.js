function fnl(e) {
  return e.mappings.map(t => {
    const n = t.lineRangeMapping;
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
      charChanges: a?.map(c => ({
        originalStartLineNumber: c.originalRange.startLineNumber,
        originalStartColumn: c.originalRange.startColumn,
        originalEndLineNumber: c.originalRange.endLineNumber,
        originalEndColumn: c.originalRange.endColumn,
        modifiedStartLineNumber: c.modifiedRange.startLineNumber,
        modifiedStartColumn: c.modifiedRange.startColumn,
        modifiedEndLineNumber: c.modifiedRange.endLineNumber,
        modifiedEndColumn: c.modifiedRange.endColumn
      }))
    };
  });
}
var hN,
  Sse = W({
    "diffEditorWidget.js"() {
      "use strict";

      I(), Jt(), HT(), ii(), Ct(), a6e(), we(), Ya(), QT(), dn(), nt(), XC(), b$(), bp(), ya(), rr(), zCe(), wd(), Cc(), kd(), jft(), KP(), kzg(), Vzg(), qzg(), Htl(), u1i(), Xzg(), Vtl(), WSn(), uKg(), mnl(), Ntl(), Btl(), hKg(), pKg(), Rue(), hN = class extends Wtl {
        constructor(e, t, n, i, r, s, o, a) {
          super(), this._domElement = e, this._parentContextKeyService = i, this._parentInstantiationService = r, this._codeEditorService = s, this._accessibilitySignalService = o, this._editorProgressService = a, this.elements = _u("div.monaco-diff-editor.side-by-side", {
            style: {
              position: "relative",
              height: "100%"
            }
          }, [_u("div.editor.original@original", {
            style: {
              position: "absolute",
              height: "100%"
            }
          }), _u("div.editor.modified@modified", {
            style: {
              position: "absolute",
              height: "100%"
            }
          }), _u("div.accessibleDiffViewer@accessibleDiffViewer", {
            style: {
              position: "absolute",
              height: "100%"
            }
          })]), this._diffModelSrc = this._register(d3t(this, void 0)), this._diffModel = Os(this, E => this._diffModelSrc.read(E)?.object), this._deferredDiffModelRefDisposals = this._register(new We()), this.onDidChangeModel = It.fromObservableLight(this._diffModel), this._boundarySashes = Qo(this, void 0), this.custom = !1, this._accessibleDiffViewerShouldBeVisible = Qo(this, !1), this._accessibleDiffViewerVisible = Os(this, E => this._options.onlyShowAccessibleDiffViewer.read(E) ? !0 : this._accessibleDiffViewerShouldBeVisible.read(E)), this._movedBlocksLinesPart = Qo(this, void 0), this._layoutInfo = Os(this, E => {
            const x = this._rootSizeObserver.width.read(E),
              A = this._rootSizeObserver.height.read(E);
            this._rootSizeObserver.automaticLayout ? this.elements.root.style.height = "100%" : this.elements.root.style.height = A + "px";
            const M = this._sash.read(E),
              D = this._gutter.read(E),
              L = D?.width.read(E) ?? 0,
              O = this._overviewRulerPart.read(E)?.width ?? 0;
            let F, H, B, G, j;
            if (!!M) {
              const z = M.sashLeft.read(E),
                Y = this._movedBlocksLinesPart.read(E)?.width.read(E) ?? 0;
              F = 0, H = z - L - Y, j = z - L, B = z, G = x - B - O;
            } else {
              j = 0;
              const z = this._options.inlineViewHideOriginalLineNumbers.read(E);
              F = L, z || this._isInAgentLayout ? H = 0 : H = Math.max(5, this._editors.originalObs.layoutInfoDecorationsLeft.read(E)), this._isInAgentLayout ? (B = 0, G = x - O) : (B = L + H, G = x - B - O);
            }
            return this.elements.original.style.left = F + "px", this.elements.original.style.width = H + "px", this._editors.original.layout({
              width: H,
              height: A
            }, !0), D?.layout(j), this.elements.modified.style.left = B + "px", this.elements.modified.style.width = G + "px", this._setCustomElementStyles(), this._editors.modified.layout({
              width: G,
              height: A
            }, !0), {
              modifiedEditor: this._editors.modified.getLayoutInfo(),
              originalEditor: this._editors.original.getLayoutInfo()
            };
          }), this._diffValue = this._diffModel.map((E, x) => E?.diff.read(x)), this.onDidUpdateDiff = It.fromObservableLight(this._diffValue), this._contextKeyService = this._register(this._parentContextKeyService.createScoped(this._domElement)), this._instantiationService = this._register(this._parentInstantiationService.createChild(new wy([Tn, this._contextKeyService]))), this._codeEditorService.willCreateDiffEditor(), this._isInAgentLayout = e.closest(".agent-layout") !== null, this._contextKeyService.createKey("isInDiffEditor", !0), this._domElement.appendChild(this.elements.root), this._register(en(() => this.elements.root.remove())), this._rootSizeObserver = this._register(new pds(this.elements.root, t.dimension)), this._rootSizeObserver.setAutomaticLayout(t.automaticLayout ?? !1), this._options = this._instantiationService.createInstance(KSn, t), this._register(Kc(E => {
            this._options.setWidth(this._rootSizeObserver.width.read(E));
          })), this._contextKeyService.createKey(mn.isEmbeddedDiffEditor.key, !1), this._register(_$(mn.isEmbeddedDiffEditor, this._contextKeyService, E => this._options.isInEmbeddedEditor.read(E))), this._register(_$(mn.comparingMovedCode, this._contextKeyService, E => !!this._diffModel.read(E)?.movedTextToCompare.read(E))), this._register(_$(mn.diffEditorRenderSideBySideInlineBreakpointReached, this._contextKeyService, E => this._options.couldShowInlineViewBecauseOfSize.read(E))), this._register(_$(mn.diffEditorInlineMode, this._contextKeyService, E => !this._options.renderSideBySide.read(E))), this._register(_$(mn.hasChanges, this._contextKeyService, E => (this._diffModel.read(E)?.diff.read(E)?.mappings.length ?? 0) > 0)), this._editors = this._register(this._instantiationService.createInstance(d1i, this.elements.original, this.elements.modified, this._options, n, (E, x, A, M) => this._createInnerEditor(E, x, A, M))), this._register(_$(mn.diffEditorOriginalWritable, this._contextKeyService, E => this._options.originalEditable.read(E))), this._register(_$(mn.diffEditorModifiedWritable, this._contextKeyService, E => !this._options.readOnly.read(E))), this._register(_$(mn.diffEditorOriginalUri, this._contextKeyService, E => this._diffModel.read(E)?.model.original.uri.toString() ?? "")), this._register(_$(mn.diffEditorModifiedUri, this._contextKeyService, E => this._diffModel.read(E)?.model.modified.uri.toString() ?? "")), this._overviewRulerPart = lue(this, E => this._options.renderOverviewRuler.read(E) ? this._instantiationService.createInstance(Eue(w$, E), this._editors, this.elements.root, this._diffModel, this._rootSizeObserver.width, this._rootSizeObserver.height, this._layoutInfo.map(x => x.modifiedEditor)) : void 0).recomputeInitiallyAndOnChange(this._store);
          const c = {
            height: this._rootSizeObserver.height,
            width: this._rootSizeObserver.width.map((E, x) => E - (this._overviewRulerPart.read(x)?.width ?? 0))
          };
          this._sashLayout = new $tl(this._options, c), this._sash = lue(this, E => {
            const x = this._options.renderSideBySide.read(E);
            return this.elements.root.classList.toggle("side-by-side", x), x ? new jds(this.elements.root, c, this._options.enableSplitViewResizing, this._boundarySashes, this._sashLayout.sashLeft, () => this._sashLayout.resetSash()) : void 0;
          }).recomputeInitiallyAndOnChange(this._store);
          const l = lue(this, E => this._instantiationService.createInstance(Eue(TXe, E), this._editors, this._diffModel, this._options)).recomputeInitiallyAndOnChange(this._store);
          lue(this, E => this._instantiationService.createInstance(Eue(Otl, E), this._editors, this._diffModel, this._options, this)).recomputeInitiallyAndOnChange(this._store);
          const u = new Set(),
            h = new Set();
          let p = !1;
          const g = lue(this, E => this._instantiationService.createInstance(Eue(l1i, E), Ii(this._domElement), this._editors, this._diffModel, this._options, this, () => p || l.read(void 0).isUpdatingHiddenAreas, u, h)).recomputeInitiallyAndOnChange(this._store),
            f = Os(this, E => {
              const x = g.read(E).viewZones.read(E).orig,
                A = l.read(E).viewZones.read(E).origViewZones;
              return x.concat(A);
            }),
            v = Os(this, E => {
              const x = g.read(E).viewZones.read(E).mod,
                A = l.read(E).viewZones.read(E).modViewZones;
              return x.concat(A);
            });
          this._register(G0i(this._editors.original, f, E => {
            p = E;
          }, u));
          let b;
          this._register(G0i(this._editors.modified, v, E => {
            p = E, p ? b = BMe.capture(this._editors.modified) : (b?.restore(this._editors.modified), b = void 0);
          }, h)), this._accessibleDiffViewer = lue(this, E => this._instantiationService.createInstance(Eue(v6e, E), this.elements.accessibleDiffViewer, this._accessibleDiffViewerVisible, (x, A) => this._accessibleDiffViewerShouldBeVisible.set(x, A), this._options.onlyShowAccessibleDiffViewer.map(x => !x), this._rootSizeObserver.width, this._rootSizeObserver.height, this._diffModel.map((x, A) => x?.diff.read(A)?.mappings.map(M => M.lineRangeMapping)), new atl(this._editors))).recomputeInitiallyAndOnChange(this._store);
          const y = this._accessibleDiffViewerVisible.map(E => E ? "hidden" : "visible");
          this._register(_Xe(this.elements.modified, {
            visibility: y
          })), this._register(_Xe(this.elements.original, {
            visibility: y
          })), this._createDiffEditorContributions(), this._codeEditorService.addDiffEditor(this), this._gutter = lue(this, E => this._options.shouldRenderGutterMenu.read(E) ? this._instantiationService.createInstance(Eue(k1i, E), this.elements.root, this._diffModel, this._editors, this._options, this._sashLayout, this._boundarySashes) : void 0), this._register(f9e(this._layoutInfo)), lue(this, E => new (Eue(VSn, E))(this.elements.root, this._diffModel, this._layoutInfo.map(x => x.originalEditor), this._layoutInfo.map(x => x.modifiedEditor), this._editors)).recomputeInitiallyAndOnChange(this._store, E => {
            this._movedBlocksLinesPart.set(E, void 0);
          }), this._register(It.runAndSubscribe(this._editors.modified.onDidChangeCursorPosition, E => this._handleCursorPositionChange(E, !0))), this._register(It.runAndSubscribe(this._editors.original.onDidChangeCursorPosition, E => this._handleCursorPositionChange(E, !1)));
          const w = this._diffModel.map(this, (E, x) => {
            if (E) return E.diff.read(x) === void 0 && !E.isDiffUpToDate.read(x);
          });
          this._register(aw((E, x) => {
            if (w.read(E) === !0) {
              const A = this._editorProgressService.show(!0, 1e3);
              x.add(en(() => A.done()));
            }
          })), this._setCustomElementStyles(), this._register(aw((E, x) => {
            x.add(new (Eue(gnl, E))(this._editors, this._diffModel, this._options, this));
          })), this._register(aw((E, x) => {
            const A = this._diffModel.read(E);
            if (A) for (const M of [A.model.original, A.model.modified]) x.add(M.onWillDispose(D => {
              Vr(new ld("TextModel got disposed before DiffEditorWidget model got reset")), this.setModel(null);
            }));
          })), this._register(Kc(E => {
            this._options.setModel(this._diffModel.read(E));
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
        _createInnerEditor(e, t, n, i) {
          return e.createInstance(Ow, t, n, i);
        }
        _setCustomElementStyles() {
          if (this.custom) {
            this.elements.modified.style.left = "0px";
            const e = this._domElement.querySelectorAll(".line-delete");
            for (const t of e) {
              const n = t;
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
          const e = YC.getDiffEditorContributions();
          for (const t of e) try {
            this._register(this._instantiationService.createInstance(t.ctor, this));
          } catch (n) {
            Vr(n);
          }
        }
        get _targetEditor() {
          return this._editors.modified;
        }
        getEditorType() {
          return DYe.IDiffEditor;
        }
        onVisible() {
          this._editors.original.onVisible(), this._editors.modified.onVisible();
        }
        onHide() {
          this._editors.original.onHide(), this._editors.modified.onHide();
        }
        layout(e) {
          this._setCustomElementStyles(), this._rootSizeObserver.observe(e);
        }
        hasTextFocus() {
          return this._editors.original.hasTextFocus() || this._editors.modified.hasTextFocus();
        }
        saveViewState() {
          const e = this._editors.original.saveViewState(),
            t = this._editors.modified.saveViewState();
          return {
            original: e,
            modified: t,
            modelState: this._diffModel.get()?.serializeState()
          };
        }
        restoreViewState(e) {
          if (e && e.original && e.modified) {
            const t = e;
            this._editors.original.restoreViewState(t.original), this._editors.modified.restoreViewState(t.modified), t.modelState && this._diffModel.get()?.restoreSerializedState(t.modelState);
          }
        }
        handleInitialized() {
          this._editors.original.handleInitialized(), this._editors.modified.handleInitialized();
        }
        createViewModel(e) {
          return this._instantiationService.createInstance($Sn, e, this._options);
        }
        getModel() {
          return this._diffModel.get()?.model ?? null;
        }
        setModel(e) {
          const t = e ? "model" in e ? Zft.create(e).createNewRef(this) : Zft.create(this.createViewModel(e), this) : null;
          this.setDiffModel(t);
        }
        setDiffModel(e, t) {
          const n = this._diffModel.get();
          !e && n && this._accessibleDiffViewer.get().close(), this._diffModel.get() !== e?.object && u3t(t, i => {
            const r = e?.object;
            Yp.batchEventsGlobally(i, () => {
              this._editors.original.setModel(r ? r.model.original : null), this._editors.modified.setModel(r ? r.model.modified : null);
            });
            const s = this._diffModelSrc.get()?.createNewRef(this);
            this._diffModelSrc.set(e?.createNewRef(this), i), s && (this._deferredDiffModelRefDisposals.add(s), setTimeout(() => {
              this._deferredDiffModelRefDisposals.delete(s);
            }, 0));
          });
        }
        updateOptions(e) {
          this._options.updateOptions(e);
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
        setBoundarySashes(e) {
          this._boundarySashes.set(e, void 0);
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
          const e = this._diffModel.get()?.diff.get();
          return e ? fnl(e) : null;
        }
        getDiffComputationResult() {
          const e = this._diffModel.get()?.diff.get();
          return e ? {
            changes: this.getLineChanges(),
            changes2: e.mappings.map(t => t.lineRangeMapping),
            identical: e.identical,
            quitEarly: e.quitEarly
          } : null;
        }
        revert(e) {
          const t = this._diffModel.get();
          !t || !t.isDiffUpToDate.get() || this._editors.modified.executeEdits("diffEditor", [{
            range: e.modified.toExclusiveRange(),
            text: t.model.original.getValueInRange(e.original.toExclusiveRange())
          }]);
        }
        revertRangeMappings(e) {
          const t = this._diffModel.get();
          if (!t || !t.isDiffUpToDate.get()) return;
          const n = e.map(i => ({
            range: i.modifiedRange,
            text: t.model.original.getValueInRange(i.originalRange)
          }));
          this._editors.modified.executeEdits("diffEditor", n);
        }
        _goTo(e) {
          this._editors.modified.setPosition(new Yn(e.lineRangeMapping.modified.startLineNumber, 1)), this._editors.modified.revealRangeInCenter(e.lineRangeMapping.modified.toExclusiveRange());
        }
        goToDiff(e) {
          const t = this._diffModel.get()?.diff.get()?.mappings;
          if (!t || t.length === 0) return;
          const n = this._editors.modified.getPosition().lineNumber;
          let i;
          e === "next" ? i = t.find(r => r.lineRangeMapping.modified.startLineNumber > n) ?? t[0] : i = Ure(t, r => r.lineRangeMapping.modified.startLineNumber < n) ?? t[t.length - 1], this._goTo(i), i.lineRangeMapping.modified.isEmpty ? this._accessibilitySignalService.playSignal(Of.diffLineDeleted, {
            source: "diffEditor.goToDiff"
          }) : i.lineRangeMapping.original.isEmpty ? this._accessibilitySignalService.playSignal(Of.diffLineInserted, {
            source: "diffEditor.goToDiff"
          }) : i && this._accessibilitySignalService.playSignal(Of.diffLineModified, {
            source: "diffEditor.goToDiff"
          });
        }
        revealFirstDiff() {
          const e = this._diffModel.get();
          e && this.waitForDiff().then(() => {
            const t = e.diff.get()?.mappings;
            !t || t.length === 0 || this._goTo(t[0]);
          });
        }
        accessibleDiffViewerNext() {
          this._accessibleDiffViewer.get().next();
        }
        accessibleDiffViewerPrev() {
          this._accessibleDiffViewer.get().prev();
        }
        async waitForDiff() {
          const e = this._diffModel.get();
          e && (await e.waitForDiff());
        }
        mapToOtherSide() {
          const e = this._editors.modified.hasWidgetFocus(),
            t = e ? this._editors.modified : this._editors.original,
            n = e ? this._editors.original : this._editors.modified;
          let i;
          const r = t.getSelection();
          if (r) {
            const s = this._diffModel.get()?.diff.get()?.mappings.map(o => e ? o.lineRangeMapping.flip() : o.lineRangeMapping);
            if (s) {
              const o = Hel(r.getStartPosition(), s),
                a = Hel(r.getEndPosition(), s);
              i = _t.plusRange(o, a);
            }
          }
          return {
            destination: n,
            destinationSelection: i
          };
        }
        switchSide() {
          const {
            destination: e,
            destinationSelection: t
          } = this.mapToOtherSide();
          e.focus(), t && e.setSelection(t);
        }
        exitCompareMove() {
          const e = this._diffModel.get();
          e && e.movedTextToCompare.set(void 0, void 0);
        }
        collapseAllUnchangedRegions() {
          const e = this._diffModel.get()?.unchangedRegions.get();
          e && Gh(t => {
            for (const n of e) n.collapseAll(t);
          });
        }
        showAllUnchangedRegions() {
          const e = this._diffModel.get()?.unchangedRegions.get();
          e && Gh(t => {
            for (const n of e) n.showAll(t);
          });
        }
        ensureLineIsVisible(e, t = !1) {
          const n = this._diffModel.get();
          n && (t && n.ensureOriginalLineIsVisible ? n.ensureOriginalLineIsVisible(e, 0, void 0) : !t && n.ensureModifiedLineIsVisible && n.ensureModifiedLineIsVisible(e, 0, void 0));
        }
        _handleCursorPositionChange(e, t) {
          if (e?.reason === 3) {
            const n = this._diffModel.get()?.diff.get()?.mappings.find(i => t ? i.lineRangeMapping.modified.contains(e.position.lineNumber) : i.lineRangeMapping.original.contains(e.position.lineNumber));
            n?.lineRangeMapping.modified.isEmpty ? this._accessibilitySignalService.playSignal(Of.diffLineDeleted, {
              source: "diffEditor.cursorPositionChanged"
            }) : n?.lineRangeMapping.original.isEmpty ? this._accessibilitySignalService.playSignal(Of.diffLineInserted, {
              source: "diffEditor.cursorPositionChanged"
            }) : n && this._accessibilitySignalService.playSignal(Of.diffLineModified, {
              source: "diffEditor.cursorPositionChanged"
            });
          }
        }
        dispose() {
          super.dispose(), this._codeEditorService.removeDiffEditor(this);
        }
      }, hN.ENTIRE_DIFF_OVERVIEW_WIDTH = w$.ENTIRE_DIFF_OVERVIEW_WIDTH, hN = re([C(3, Tn), C(4, wt), C(5, ic), C(6, P0), C(7, _2)], hN);
    }
  });
function vnl(e) {
  return "value" in e ? e.value : e.nonReactive();
}
function Bk(e) {
  if (!DMe()) throw new Error("solidObserver called outside of reactive scope. This will cause memory leaks. Call within a SolidJS component or runWithOwner.");
  const [t, n] = $t(vnl(e));
  return sn(() => {
    const i = e.event(r => {
      n(() => r);
    });
    Rn(() => i.dispose());
  }), t;
}
function _nl(e, t) {
  if (!DMe()) throw new Error("createDynamicPropAccessor called outside of reactive scope. This will cause memory leaks. Call within a SolidJS component or runWithOwner.");
  const [n, i] = $t(t);
  return sn(() => {
    const r = e();
    if (!r) {
      i(() => t);
      return;
    }
    i(() => vnl(r));
    const s = r.event(o => {
      i(() => o);
    });
    Rn(() => s.dispose());
  }), n;
}
var vv,
  Yy = W({
    "solidEventsWrapper.js"() {
      "use strict";

      I(), ti(), Ct(), vv = class {
        constructor(e) {
          this._value = e, this.emitter = new be(), this.muteEventsCounter = 0, this.shouldEmit = !1, this.event = this.emitter.event;
        }
        get value() {
          return this._value;
        }
        change(e) {
          this._value = e, this.muteEventsCounter === 0 ? (this.emitter.fire(e), this.shouldEmit = !1) : this.shouldEmit = !0;
        }
        dispose() {
          this.emitter.dispose();
        }
        nonReactive() {
          return this._value;
        }
        muteEvents() {
          ++this.muteEventsCounter;
        }
        unmuteEvents() {
          --this.muteEventsCounter, this.muteEventsCounter === 0 && this.shouldEmit && (this.emitter.fire(this._value), this.shouldEmit = !1);
        }
      };
    }
  }),
  T1i,
  m1,
  bnl,
  vR = W({
    "uiOverlayService.js"() {
      "use strict";

      I(), we(), Mn(), nt(), Yy(), T1i = "dialog-prompt-preview", m1 = Zu("uiOverlayService"), bnl = class extends Ee {
        constructor() {
          super(), this.docsLinkDialog = this._register(new vv(void 0)), this.mentionLinkToolbar = this._register(new vv(void 0)), this.inviteModal = this._register(new vv(!1)), this.manageSharingModal = this._register(new vv(void 0)), this.isTestingChangelogComponent = this._register(new vv(!1)), this.isTestingUpdateButton = this._register(new vv(!1)), this.focusSettingsSearchRequest = this._register(new vv(0)), this.focusCustomizeSearchRequest = this._register(new vv(0)), this.usageBasedPricingModal = this._register(new vv(void 0)), this.subscriptionTiersModal = this._register(new vv(!1)), this.githubConnectModal = this._register(new vv(void 0)), this.steerFromCloudModal = this._register(new vv(!1)), this.upgradeConfirmationModal = this._register(new vv(void 0)), this.reportFeedbackModal = this._register(new vv(void 0)), this.docsModal = this._register(new vv(!1)), this.localAgentConfigurationModal = this._register(new vv(!1)), this.privateInferenceDownloadPrompt = this._register(new vv(!1)), this.forceComposerDropdownRerender = this._register(new vv(1)), this.composerDropdownMenuOpenCount = this._register(new vv(0)), this.layoutSwitcherOpen = this._register(new vv(!1)), this.menubarMenuActive = this._register(new vv(!1)), this.errorMetadata = this._register(new vv({
            case: null,
            error: void 0
          })), this.shouldBlockNewPanelsFromPoppingUpIfTimeIsLessThan = 0, this.feedbackState = this._register(new vv({
            description: void 0,
            type: void 0,
            screenshots: []
          })), this.settingsOpenData = this._register(new vv(void 0)), this.dialogData = this._register(new vv(void 0));
        }
        get newDoc() {
          return this._newDoc;
        }
        setNewDoc(e) {
          this._newDoc = e;
        }
        async showDocsLinkConfirmation(e) {
          return this.docsLinkDialog.change({
            link: e
          }), new Promise(t => this._docsLinkDialogResolve = t);
        }
        closeDocsLinkConfirmation(e) {
          this._docsLinkDialogResolve && (this._docsLinkDialogResolve(e), this._docsLinkDialogResolve = void 0, this.docsLinkDialog.change(void 0));
        }
        showMentionLinkToolbar(e) {
          return this.mentionLinkToolbar.change(e), new Promise(t => this._mentionLinkToolbarResolve = t);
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
        showManageSharingModal(e) {
          this.manageSharingModal.change(e);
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
        showUsageBasedPricingModal(e) {
          this.usageBasedPricingModal.change(e);
        }
        closeUsageBasedPricingModal() {
          this.usageBasedPricingModal.value !== void 0 && this.usageBasedPricingModal.change(void 0);
        }
        showSubscriptionTiersModal() {
          this.subscriptionTiersModal.value || this.subscriptionTiersModal.change(!0);
        }
        showGithubConnectModal(e) {
          this.githubConnectModal.change(e);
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
        async showUpgradeConfirmationModal(e) {
          return this.upgradeConfirmationModal.change({
            tier: e
          }), new Promise(t => this._upgradeConfirmationModalResolve = t);
        }
        async showServerUpgradeConfirmationModal(e) {
          return this._upgradeConfirmationModalResolve?.(!1), this.upgradeConfirmationModal.change({
            server: e
          }), new Promise(t => this._upgradeConfirmationModalResolve = t);
        }
        closeUpgradeConfirmationModal(e) {
          this._upgradeConfirmationModalResolve && (this._upgradeConfirmationModalResolve(e), this._upgradeConfirmationModalResolve = void 0, this.upgradeConfirmationModal.change(void 0));
        }
        showReportFeedbackModal(e) {
          this.reportFeedbackModal.change(e);
        }
        closeReportFeedbackModal() {
          this.reportFeedbackModal.value !== void 0 && this.reportFeedbackModal.change(void 0);
        }
        setLayoutSwitcherOpen(e) {
          this.layoutSwitcherOpen.value !== e && this.layoutSwitcherOpen.change(e);
        }
        setMenubarMenuActive(e) {
          this.menubarMenuActive.value !== e && this.menubarMenuActive.change(e);
        }
        incrementComposerDropdownMenuOpenCount() {
          this.composerDropdownMenuOpenCount.change(this.composerDropdownMenuOpenCount.value + 1);
        }
        decrementComposerDropdownMenuOpenCount() {
          const e = Math.max(0, this.composerDropdownMenuOpenCount.value - 1);
          e !== this.composerDropdownMenuOpenCount.value && this.composerDropdownMenuOpenCount.change(e);
        }
        showDocsModal() {
          return this.docsModal.change(!0), new Promise(e => this._docsModalResolve = e);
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
          return this._privateInferenceDownloadPromptPromise !== void 0 ? this._privateInferenceDownloadPromptPromise : (this.privateInferenceDownloadPrompt.change(!0), this._privateInferenceDownloadPromptPromise = new Promise(e => {
            this._privateInferenceDownloadPromptResolve = e;
          }), this._privateInferenceDownloadPromptPromise);
        }
        closePrivateInferenceDownloadPrompt(e) {
          const t = this._privateInferenceDownloadPromptResolve;
          this._privateInferenceDownloadPromptResolve = void 0, this._privateInferenceDownloadPromptPromise = void 0, this.privateInferenceDownloadPrompt.value && this.privateInferenceDownloadPrompt.change(!1), t?.(e);
        }
        triggerForceComposerDropdownRerender() {
          this.forceComposerDropdownRerender.change(this.forceComposerDropdownRerender.value + 1);
        }
        showErrorMetadata(e) {
          this.errorMetadata.change(e);
        }
        closeErrorMetadata() {
          this.errorMetadata.change({
            case: null,
            error: void 0
          });
        }
        setFeedbackState(e) {
          this.feedbackState.change(e);
        }
        setSettingsOpenData(e) {
          this.settingsOpenData.change(e);
        }
        setDialogData(e, t) {
          this.dialogResolve = t, this.dialogData.change(e);
        }
        clearDialogData() {
          this.dialogResolve = void 0, this.dialogData.change(void 0);
        }
      }, un(m1, bnl, 0, 1);
    }
  }),
  _hs,
  ynl,
  b6e,
  rG,
  g1,
  ovt,
  bhs,
  kse,
  Vs,
  tc = W({
    "quickInput.js"() {
      "use strict";

      I(), nt(), hi(), _hs = "abort", ynl = {
        ctrlCmd: !1,
        alt: !1,
        shift: !1
      }, b6e = (e => (e[e.Blur = 1] = "Blur", e[e.Gesture = 2] = "Gesture", e[e.Other = 3] = "Other", e))(b6e || {}), rG = (e => (e[e.NONE = 0] = "NONE", e[e.FIRST = 1] = "FIRST", e[e.SECOND = 2] = "SECOND", e[e.LAST = 3] = "LAST", e))(rG || {}), g1 = (e => (e[e.First = 1] = "First", e[e.Second = 2] = "Second", e[e.Last = 3] = "Last", e[e.Next = 4] = "Next", e[e.Previous = 5] = "Previous", e[e.NextPage = 6] = "NextPage", e[e.PreviousPage = 7] = "PreviousPage", e[e.NextSeparator = 8] = "NextSeparator", e[e.PreviousSeparator = 9] = "PreviousSeparator", e))(g1 || {}), ovt = (e => (e[e.Title = 1] = "Title", e[e.Inline = 2] = "Inline", e[e.Input = 3] = "Input", e))(ovt || {}), bhs = class {
        constructor(e) {
          this.options = e;
        }
        getItemLabel(e) {
          return e.label;
        }
        getItemDescription(e) {
          if (!this.options?.skipDescription) return e.description;
        }
        getItemPath(e) {
          if (!this.options?.skipPath) return e.resource?.scheme === ft.file ? e.resource.fsPath : e.resource?.path;
        }
      }, kse = new bhs(), Vs = vn("quickInputService");
    }
  });
function q3(e, t) {
  return e.with({
    fragment: `${t.startLineNumber},${t.startColumn}${t.endLineNumber ? `-${t.endLineNumber}${t.endColumn ? `,${t.endColumn}` : ""}` : ""}`
  });
}
function avt(e) {
  let t;
  const n = /^L?(\d+)(?:,(\d+))?(-L?(\d+)(?:,(\d+))?)?/.exec(e.fragment);
  return n && (t = {
    startLineNumber: parseInt(n[1]),
    startColumn: n[2] ? parseInt(n[2]) : 1,
    endLineNumber: n[4] ? parseInt(n[4]) : void 0,
    endColumn: n[4] ? n[5] ? parseInt(n[5]) : 1 : void 0
  }, e = e.with({
    fragment: ""
  })), {
    selection: t,
    uri: e
  };
}
var zs,
  lo = W({
    "opener.js"() {
      "use strict";

      I(), nt(), zs = vn("openerService");
    }
  });
function Snl(e) {
  const t = [];
  if (e.dataTransfer && e.dataTransfer.types.length > 0) {
    const r = e.dataTransfer.getData(T$.EDITORS);
    if (r) try {
      t.push(...CY(r));
    } catch {} else try {
      const a = e.dataTransfer.getData(CM.RESOURCES);
      t.push(...knl(a));
    } catch {}
    if (e.dataTransfer?.files) for (const a of Tnl(e.dataTransfer.files)) t.push({
      resource: a,
      isExternal: !0,
      allowWorkspaceOpen: !0
    });
    const s = e.dataTransfer.getData(T$.FILES);
    if (s) try {
      const a = JSON.parse(s);
      for (const c of a) t.push({
        resource: Ae.file(c),
        isExternal: !0,
        allowWorkspaceOpen: !0
      });
    } catch {}
    const o = yn.as(X5t.DragAndDropContribution).getAll();
    for (const a of o) {
      const c = e.dataTransfer.getData(a.dataFormatKey);
      if (c) try {
        t.push(...a.getEditorInputs(c));
      } catch {}
    }
  }
  const n = [],
    i = new $c();
  for (const r of t) r.resource ? i.has(r.resource) || (n.push(r), i.set(r.resource, !0)) : n.push(r);
  return n;
}
async function E1i(e, t) {
  return Snl(t);
}
function knl(e) {
  const t = [];
  if (e) {
    const n = JSON.parse(e);
    for (const i of n) if (i.indexOf(":") > 0) {
      const {
        selection: r,
        uri: s
      } = avt(Ae.parse(i));
      t.push({
        resource: s,
        options: {
          selection: r
        }
      });
    }
  }
  return t;
}
function EXe(e, ...t) {
  if (!e.dataTransfer) return !1;
  const n = e.dataTransfer.types,
    i = [];
  for (let r = 0; r < n.length; r++) i.push(n[r].toLowerCase());
  for (const r of t) if (i.indexOf(r.toLowerCase()) >= 0) return !0;
  return !1;
}
function wnl(e, t, n) {
  e.dataTransfer?.setData(t, JSON.stringify(n));
}
function Cnl(e, t) {
  wnl(t, T$.SYMBOLS, e);
}
function mKg(e, t) {
  wnl(t, T$.MARKERS, e);
}