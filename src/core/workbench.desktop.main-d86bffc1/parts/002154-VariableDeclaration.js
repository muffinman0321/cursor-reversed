var Dy,
  cP,
  Frp,
  sg,
  n4o,
  $Xt,
  xur,
  Aur,
  i4o,
  QS = W({
    "preferences.js"() {
      "use strict";

      I(), nt(), Nc(), Dy = (e => (e.Null = "null", e.Enum = "enum", e.String = "string", e.MultilineString = "multiline-string", e.Integer = "integer", e.Number = "number", e.Boolean = "boolean", e.Array = "array", e.Exclude = "exclude", e.Include = "include", e.Complex = "complex", e.NullableInteger = "nullable-integer", e.NullableNumber = "nullable-number", e.Object = "object", e.BooleanObject = "boolean-object", e.LanguageTag = "language-tag", e.ExtensionToggle = "extension-toggle", e.ComplexObject = "complex-object", e))(Dy || {}), cP = (e => (e[e.None = 0] = "None", e[e.LanguageTagSettingMatch = 1] = "LanguageTagSettingMatch", e[e.RemoteMatch = 2] = "RemoteMatch", e[e.NonContiguousQueryInSettingId = 4] = "NonContiguousQueryInSettingId", e[e.DescriptionOrValueMatch = 8] = "DescriptionOrValueMatch", e[e.NonContiguousWordsInSettingsLabel = 16] = "NonContiguousWordsInSettingsLabel", e[e.ContiguousWordsInSettingsLabel = 32] = "ContiguousWordsInSettingsLabel", e[e.ContiguousQueryInSettingId = 64] = "ContiguousQueryInSettingId", e[e.AllWordsInSettingsLabel = 128] = "AllWordsInSettingsLabel", e[e.ExactMatch = 256] = "ExactMatch", e))(cP || {}), Frp = 244, sg = vn("preferencesService"), n4o = "editor.contrib.defineKeybinding", $Xt = ".vscode/settings.json", xur = "workbench.settings.openDefaultSettings", Aur = "workbench.settings.useSplitJSON", i4o = "settings";
    }
  }),
  uHe,
  r4o,
  Rur,
  I8n = W({
    "textEditor.js"() {
      "use strict";

      I(), ut(), bu(), Ct(), Ir(), we(), W0(), AEt(), Vn(), nt(), us(), L_(), Gc(), $i(), Wi(), uHe = class extends T2e {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(e, t, uHe.VIEW_STATE_PREFERENCE_KEY, n, i, r, s, o, a), this.fileService = c, this._onDidChangeSelection = this._register(new be()), this.onDidChangeSelection = this._onDidChangeSelection.event, this._onDidChangeScroll = this._register(new be()), this.onDidChangeScroll = this._onDidChangeScroll.event, this.inputListener = this._register(new on()), this._register(this.textResourceConfigurationService.onDidChangeConfiguration(l => this.handleConfigurationChangeEvent(l))), this._register(It.any(this.editorGroupService.onDidAddGroup, this.editorGroupService.onDidRemoveGroup)(() => {
            const l = this.computeAriaLabel();
            this.editorContainer?.setAttribute("aria-label", l), this.updateEditorControlOptions({
              ariaLabel: l
            });
          })), this._register(this.fileService.onDidChangeFileSystemProviderCapabilities(l => this.onDidChangeFileSystemProvider(l.scheme))), this._register(this.fileService.onDidChangeFileSystemProviderRegistrations(l => this.onDidChangeFileSystemProvider(l.scheme)));
        }
        handleConfigurationChangeEvent(e) {
          const t = this.getActiveResource();
          this.shouldHandleConfigurationChangeEvent(e, t) && (this.isVisible() ? this.updateEditorConfiguration(t) : this.hasPendingConfigurationChange = !0);
        }
        shouldHandleConfigurationChangeEvent(e, t) {
          return e.affectsConfiguration(t, "editor") || e.affectsConfiguration(t, "problems.visibility");
        }
        consumePendingConfigurationChangeEvent() {
          this.hasPendingConfigurationChange && (this.updateEditorConfiguration(), this.hasPendingConfigurationChange = !1);
        }
        computeConfiguration(e) {
          const t = up(e.editor) ? lu(e.editor) : Object.create(null);
          return Object.assign(t, this.getConfigurationOverrides(e)), t.ariaLabel = this.computeAriaLabel(), t;
        }
        computeAriaLabel() {
          return this.input ? rlr(this.input, void 0, this.group, this.editorGroupService.count) : k(3787, null);
        }
        onDidChangeFileSystemProvider(e) {
          this.input && this.getActiveResource()?.scheme === e && this.updateReadonly(this.input);
        }
        onDidChangeInputCapabilities(e) {
          this.input === e && this.updateReadonly(e);
        }
        updateReadonly(e) {
          this.updateEditorControlOptions({
            ...this.getReadonlyConfiguration(e.isReadonly())
          });
        }
        getReadonlyConfiguration(e) {
          return {
            readOnly: !!e,
            readOnlyMessage: typeof e != "boolean" ? e : void 0
          };
        }
        getConfigurationOverrides(e) {
          return {
            overviewRulerLanes: 3,
            lineNumbersMinChars: 3,
            fixedOverflowWidgets: !0,
            ...this.getReadonlyConfiguration(this.input?.isReadonly()),
            renderValidationDecorations: e.problems?.visibility !== !1 ? "on" : "off"
          };
        }
        createEditor(e) {
          this.editorContainer = e, this.createEditorControl(e, this.computeConfiguration(this.textResourceConfigurationService.getValue(this.getActiveResource()))), this.registerCodeEditorListeners();
        }
        registerCodeEditorListeners() {
          const e = this.getMainControl();
          e && (this._register(e.onDidChangeModelLanguage(() => this.updateEditorConfiguration())), this._register(e.onDidChangeModel(() => this.updateEditorConfiguration())), this._register(e.onDidChangeCursorPosition(t => this._onDidChangeSelection.fire({
            reason: this.toEditorPaneSelectionChangeReason(t)
          }))), this._register(e.onDidChangeModelContent(() => this._onDidChangeSelection.fire({
            reason: 3
          }))), this._register(e.onDidScrollChange(() => this._onDidChangeScroll.fire())));
        }
        toEditorPaneSelectionChangeReason(e) {
          switch (e.source) {
            case "api":
              return 1;
            case "code.navigation":
              return 4;
            case "code.jump":
              return 5;
            default:
              return 2;
          }
        }
        getSelection() {
          const e = this.getMainControl();
          if (e) {
            const t = e.getSelection();
            if (t) return new Rur(t);
          }
        }
        async setInput(e, t, n, i) {
          if (await super.setInput(e, t, n, i), this._store.isDisposed || e.isDisposed() || i.isCancellationRequested) return;
          this.inputListener.value = e.onDidChangeCapabilities(() => this.onDidChangeInputCapabilities(e)), this.updateEditorConfiguration(), al(this.editorContainer).setAttribute("aria-label", this.computeAriaLabel());
        }
        clearInput() {
          this.inputListener.clear(), super.clearInput();
        }
        getScrollPosition() {
          const e = this.getMainControl();
          if (!e) throw new Error("Control has not yet been initialized");
          return {
            scrollTop: e.getScrollTop() - e.getTopForLineNumber(1),
            scrollLeft: e.getScrollLeft()
          };
        }
        setScrollPosition(e) {
          const t = this.getMainControl();
          if (!t) throw new Error("Control has not yet been initialized");
          t.setScrollTop(e.scrollTop), e.scrollLeft && t.setScrollLeft(e.scrollLeft);
        }
        setEditorVisible(e) {
          e && this.consumePendingConfigurationChangeEvent(), super.setEditorVisible(e);
        }
        toEditorViewStateResource(e) {
          return e.resource;
        }
        updateEditorConfiguration(e = this.getActiveResource()) {
          let t;
          if (e && (t = this.textResourceConfigurationService.getValue(e)), !t) return;
          const n = this.computeConfiguration(t);
          let i = n;
          this.lastAppliedEditorOptions && (i = Fos(this.lastAppliedEditorOptions, i)), Object.keys(i).length > 0 && (this.lastAppliedEditorOptions = n, this.updateEditorControlOptions(i));
        }
        getActiveResource() {
          const e = this.getMainControl();
          if (e) {
            const t = e.getModel();
            if (t) return t.uri;
          }
          if (this.input) return this.input.resource;
        }
        dispose() {
          this.lastAppliedEditorOptions = void 0, super.dispose();
        }
      }, uHe.VIEW_STATE_PREFERENCE_KEY = "textEditorViewState", uHe = re([C(2, wt), C(3, _n), C(4, Fv), C(5, Gr), C(6, hn), C(7, ys), C(8, Mi)], uHe), r4o = class BUa {
        constructor(t) {
          this.textSelection = t;
        }
        compare(t) {
          if (!(t instanceof BUa)) return 3;
          const n = Math.min(this.textSelection.selectionStartLineNumber, this.textSelection.positionLineNumber),
            i = Math.min(t.textSelection.selectionStartLineNumber, t.textSelection.positionLineNumber);
          return n === i ? 1 : Math.abs(n - i) < BUa.TEXT_EDITOR_SELECTION_THRESHOLD ? 2 : 3;
        }
        restore(t) {
          return {
            ...t,
            selection: this.textSelection,
            selectionRevealType: 1
          };
        }
        getSelection() {
          return this.textSelection;
        }
        log() {
          return `line: ${this.textSelection.startLineNumber}-${this.textSelection.endLineNumber}, col:  ${this.textSelection.startColumn}-${this.textSelection.endColumn}`;
        }
      }, r4o.TEXT_EDITOR_SELECTION_THRESHOLD = 10, Rur = r4o;
    }
  }),
  XEe,
  s4o = W({
    "textDiffEditor.js"() {
      "use strict";

      I(), Jt(), bu(), Ui(), Ir(), Qt(), Sse(), L_(), ut(), dn(), xD(), Wi(), nt(), pr(), Vn(), us(), Nc(), Rz(), REt(), Nrp(), Gc(), $i(), QS(), I8n(), XEe = class extends uHe {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(XEe.ID, e, t, n, i, s, r, o, a), this.preferencesService = c, this.diffEditorControl = void 0, this._previousViewModel = null;
        }
        get scopedContextKeyService() {
          if (!this.diffEditorControl) return;
          const e = this.diffEditorControl.getOriginalEditor(),
            t = this.diffEditorControl.getModifiedEditor();
          return (e.hasTextFocus() ? e : t).invokeWithinContext(n => n.get(Tn));
        }
        getTitle() {
          return this.input ? this.input.getName() : k(3784, null);
        }
        createEditorControl(e, t) {
          this.diffEditorControl = this._register(this.instantiationService.createInstance(hN, e, t, {
            modifiedEditor: {
              isMultiDiffEditor: !0
            }
          }));
        }
        updateEditorControlOptions(e) {
          this.diffEditorControl?.updateOptions(e);
        }
        getMainControl() {
          return this.diffEditorControl?.getModifiedEditor();
        }
        async setInput(e, t, n, i) {
          this._previousViewModel && (this._previousViewModel.dispose(), this._previousViewModel = null), await super.setInput(e, t, n, i);
          try {
            const r = await e.resolve();
            if (i.isCancellationRequested) return;
            if (!(r instanceof t4o)) {
              this.openAsBinary(e, t);
              return;
            }
            const s = al(this.diffEditorControl),
              o = r,
              a = o.textDiffEditorModel ? s.createViewModel(o.textDiffEditorModel) : null;
            this._previousViewModel = a, await a?.waitForDiff(), s.setModel(a);
            let c = !1;
            Qwn(t?.viewState) || (c = this.restoreTextDiffEditorViewState(e, t, n, s));
            let l = !1;
            t && (l = lHe(t, s, 1)), !l && !c && s.revealFirstDiff(), s.updateOptions({
              ...this.getReadonlyConfiguration(o.modifiedModel?.isReadonly()),
              originalEditable: !o.originalModel?.isReadonly()
            }), s.handleInitialized();
          } catch (r) {
            await this.handleSetInputError(r, e, t);
          }
        }
        async handleSetInputError(e, t, n) {
          if (this.isFileBinaryError(e)) return this.openAsBinary(t, n);
          if (e.fileOperationResult === 7) {
            let i;
            throw e instanceof cft ? i = k(3785, null, zT.formatSize(e.size)) : i = k(3786, null), Ogs(this.group, t, n, i, this.preferencesService);
          }
          throw e;
        }
        restoreTextDiffEditorViewState(e, t, n, i) {
          const r = this.loadEditorViewState(e, n);
          return r ? (t?.selection && r.modified && (r.modified.cursorState = []), i.restoreViewState(r), t?.revealIfVisible && i.revealFirstDiff(), !0) : !1;
        }
        openAsBinary(e, t) {
          const n = e.original,
            i = e.modified,
            r = this.instantiationService.createInstance(rI, e.getName(), e.getDescription(), n, i, !0),
            s = yn.as(Bh.EditorFactory).getFileEditorFactory();
          s.isFileEditor(n) && n.setForceOpenAsBinary(), s.isFileEditor(i) && i.setForceOpenAsBinary(), this.group.replaceEditors([{
            editor: e,
            replacement: r,
            options: {
              ...t,
              activation: YU.PRESERVE,
              pinned: this.group.isPinned(e),
              sticky: this.group.isSticky(e)
            }
          }]);
        }
        setOptions(e) {
          super.setOptions(e), e && lHe(e, al(this.diffEditorControl), 0);
        }
        shouldHandleConfigurationChangeEvent(e, t) {
          return super.shouldHandleConfigurationChangeEvent(e, t) ? !0 : e.affectsConfiguration(t, "diffEditor") || e.affectsConfiguration(t, "accessibility.verbosity.diffEditor");
        }
        computeConfiguration(e) {
          const t = super.computeConfiguration(e);
          if (up(e.diffEditor)) {
            const i = lu(e.diffEditor);
            i.diffCodeLens = i.codeLens, delete i.codeLens, i.diffWordWrap = i.wordWrap, delete i.wordWrap, Object.assign(t, i);
          }
          const n = e.accessibility?.verbosity?.diffEditor ?? !1;
          return t.accessibilityVerbose = n, t;
        }
        getConfigurationOverrides(e) {
          return {
            ...super.getConfigurationOverrides(e),
            ...this.getReadonlyConfiguration(this.input?.isReadonly()),
            originalEditable: this.input instanceof rI && !this.input.original.isReadonly(),
            lineDecorationsWidth: "2ch"
          };
        }
        updateReadonly(e) {
          e instanceof rI ? this.diffEditorControl?.updateOptions({
            ...this.getReadonlyConfiguration(e.isReadonly()),
            originalEditable: !e.original.isReadonly()
          }) : super.updateReadonly(e);
        }
        isFileBinaryError(e) {
          return Array.isArray(e) ? e.some(n => this.isFileBinaryError(n)) : e.textFileOperationResult === 0;
        }
        clearInput() {
          this._previousViewModel && (this._previousViewModel.dispose(), this._previousViewModel = null), super.clearInput(), this.diffEditorControl?.setModel(null);
        }
        getControl() {
          return this.diffEditorControl;
        }
        focus() {
          super.focus(), this.diffEditorControl?.focus();
        }
        hasFocus() {
          return this.diffEditorControl?.hasTextFocus() || super.hasFocus();
        }
        setEditorVisible(e) {
          super.setEditorVisible(e), e ? this.diffEditorControl?.onVisible() : this.diffEditorControl?.onHide();
        }
        layout(e) {
          this.diffEditorControl?.layout(e);
        }
        setBoundarySashes(e) {
          this.diffEditorControl?.setBoundarySashes(e);
        }
        tracksEditorViewState(e) {
          return e instanceof rI;
        }
        computeEditorViewState(e) {
          if (!this.diffEditorControl) return;
          const t = this.diffEditorControl.getModel();
          if (!t || !t.modified || !t.original) return;
          const n = this.toEditorViewStateResource(t);
          if (n && xc(n, e)) return this.diffEditorControl.saveViewState() ?? void 0;
        }
        toEditorViewStateResource(e) {
          let t, n;
          if (e instanceof rI ? (t = e.original.resource, n = e.modified.resource) : oy(e) || (t = e.original.uri, n = e.modified.uri), !(!t || !n)) return Ae.from({
            scheme: "diff",
            path: `${K_n(t.toString())}${K_n(n.toString())}`
          });
        }
      }, XEe.ID = HEi, XEe = re([C(1, wt), C(2, _n), C(3, Fv), C(4, hn), C(5, Gr), C(6, ys), C(7, Mi), C(8, sg)], XEe);
    }
  });
function Rpe(e) {
  return e === sN || e === $is;
}
function Brp(e) {
  return Ae.from({
    scheme: ft.composer,
    path: e
  });
}
var dHe = W({
    "composerUtils.js"() {
      "use strict";

      I(), xo(), hi(), Qt();
    }
  }),
  lj,
  kH,
  Mur,
  qrt,
  lP,
  o4o,
  ZEe,
  a4o,
  c4o,
  nQ,
  l4o,
  HXt,
  u4o,
  Urp,
  Dur,
  d4o,
  WXt,
  Pur,
  Lur,
  $rp,
  iQ,
  Hrp,
  MEt,
  DEt,
  h4o,
  Nur,
  I2e,
  p4o,
  HN,
  UA = W({
    "files.js"() {
      "use strict";

      I(), Nc(), Wi(), dn(), we(), Gl(), El(), Dg(), sf(), Ct(), ut(), lj = "workbench.view.explorer", kH = "workbench.explorer.fileView", Mur = new Mt("explorerViewletVisible", !0, {
        type: "boolean",
        description: k(7327, null)
      }), qrt = new Mt("foldersViewVisible", !0, {
        type: "boolean",
        description: k(7328, null)
      }), lP = new Mt("explorerResourceIsFolder", !1, {
        type: "boolean",
        description: k(7329, null)
      }), o4o = new Mt("explorerResourceReadonly", !1, {
        type: "boolean",
        description: k(7330, null)
      }), ZEe = o4o.toNegated(), a4o = new Mt("explorerResourceParentReadonly", !1, {
        type: "boolean",
        description: k(7331, null)
      }), c4o = new Mt("explorerResourceAvailableEditorIds", ""), nQ = new Mt("explorerResourceIsRoot", !1, {
        type: "boolean",
        description: k(7332, null)
      }), l4o = new Mt("explorerResourceCut", !1, {
        type: "boolean",
        description: k(7333, null)
      }), HXt = new Mt("explorerResourceMoveableToTrash", !1, {
        type: "boolean",
        description: k(7334, null)
      }), u4o = new Mt("filesExplorerFocus", !0, {
        type: "boolean",
        description: k(7335, null)
      }), Urp = new Mt("openEditorsFocus", !0, {
        type: "boolean",
        description: k(7336, null)
      }), Dur = new Mt("explorerViewletFocus", !0, {
        type: "boolean",
        description: k(7337, null)
      }), d4o = new Mt("explorerFindProviderActive", !1, {
        type: "boolean",
        description: k(7338, null)
      }), WXt = new Mt("explorerViewletCompressedFocus", !0, {
        type: "boolean",
        description: k(7339, null)
      }), Pur = new Mt("explorerViewletCompressedFirstFocus", !0, {
        type: "boolean",
        description: k(7340, null)
      }), Lur = new Mt("explorerViewletCompressedLastFocus", !0, {
        type: "boolean",
        description: k(7341, null)
      }), $rp = new Mt("viewHasSomeCollapsibleItem", !1, {
        type: "boolean",
        description: k(7342, null)
      }), iQ = he.and(qrt, u4o, he.not(QP)), Hrp = he.and(qrt, Dur, he.not(QP)), MEt = "workbench.editors.files.textFileEditor", DEt = "workbench.editors.files.fileEditorInput", h4o = "workbench.editors.files.binaryFileEditor", Nur = "code-text-binary", I2e = class extends Ee {
        constructor(e, t, n, i) {
          super(), this.textFileService = e, this.fileService = t, this.languageService = n, this.modelService = i, this.fileWatcherDisposable = this._register(new on());
        }
        static async open(e, t, n, i, r) {
          await i.openEditor({
            original: {
              resource: I2e.resourceToTextFile(t, e)
            },
            modified: {
              resource: e
            },
            label: n,
            options: r
          });
        }
        static resourceToTextFile(e, t) {
          return t.with({
            scheme: e,
            query: JSON.stringify({
              scheme: t.scheme,
              query: t.query
            })
          });
        }
        static textFileToResource(e) {
          const {
            scheme: t,
            query: n
          } = JSON.parse(e.query);
          return e.with({
            scheme: t,
            query: n
          });
        }
        async provideTextContent(e) {
          if (!e.query) return null;
          const t = I2e.textFileToResource(e),
            n = await this.resolveEditorModel(e);
          if (!this.fileWatcherDisposable.value) {
            const i = new We();
            this.fileWatcherDisposable.value = i, i.add(this.fileService.onDidFilesChange(r => {
              r.contains(t, 0) && this.resolveEditorModel(e, !1);
            })), n && i.add(It.once(n.onWillDispose)(() => this.fileWatcherDisposable.clear()));
          }
          return n;
        }
        async resolveEditorModel(e, t = !0) {
          const n = I2e.textFileToResource(e),
            i = await this.textFileService.readStream(n);
          let r = this.modelService.getModel(e);
          if (r) this.modelService.updateModel(r, i.value);else if (t) {
            const s = this.modelService.getModel(n);
            let o;
            s ? o = this.languageService.createById(s.getLanguageId()) : o = this.languageService.createByFilepathOrFirstLine(n), r = this.modelService.createModel(i.value, o, e);
          }
          return r;
        }
      }, I2e = re([C(0, tm), C(1, Mi), C(2, gc), C(3, yc)], I2e), p4o = class fZm {
        constructor(t, n) {
          this._editor = t, this._group = n, this.id = fZm.COUNTER++;
        }
        get editor() {
          return this._editor;
        }
        get group() {
          return this._group;
        }
        get groupId() {
          return this._group.id;
        }
        getId() {
          return `openeditor:${this.groupId}:${this.id}`;
        }
        isPreview() {
          return !this._group.isPinned(this.editor);
        }
        isSticky() {
          return this._group.isSticky(this.editor);
        }
        getResource() {
          return Cd.getOriginalUri(this.editor, {
            supportSideBySide: Qd.PRIMARY
          });
        }
      }, p4o.COUNTER = 0, HN = p4o;
    }
  }),
  x8n,
  Wrp = W({
    "textResourceEditorModel.js"() {
      "use strict";

      I(), UXt(), El(), Gl(), E2e(), Hp(), x8n = class extends Lye {
        constructor(e, t, n, i, r) {
          super(n, t, i, r, e);
        }
        dispose() {
          this.textEditorModelHandle && this.modelService.destroyModel(this.textEditorModelHandle), super.dispose();
        }
      }, x8n = re([C(1, gc), C(2, yc), C(3, Ape), C(4, Cm)], x8n);
    }
  }),
  Nye,
  Oye,
  hHe = W({
    "textResourceEditorInput.js"() {
      "use strict";

      I(), Nc(), dXh(), Dg(), $i(), Wi(), xu(), hi(), Ui(), jl(), Wrp(), Av(), aE(), L_(), ipe(), Nye = class extends _Un {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(e, t, r, s, o, a, c), this.editorService = n, this.textFileService = i;
        }
        save(e, t) {
          return this.resource.scheme !== ft.untitled && !this.fileService.hasProvider(this.resource) ? this.saveAs(e, t) : this.doSave(t, !1, e);
        }
        saveAs(e, t) {
          return this.doSave(t, !0, e);
        }
        async doSave(e, t, n) {
          let i;
          if (t ? i = await this.textFileService.saveAs(this.resource, void 0, {
            ...e,
            suggestedTarget: this.preferredResource
          }) : i = await this.textFileService.save(this.resource, e), !!i) return {
            resource: i
          };
        }
        async revert(e, t) {
          await this.textFileService.revert(this.resource, t);
        }
      }, Nye = re([C(2, hn), C(3, tm), C(4, pc), C(5, Mi), C(6, Zw), C(7, Fv), C(8, iae)], Nye), Oye = class extends Nye {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
          super(e, void 0, a, o, l, c, u, h, p), this.name = t, this.description = n, this.preferredLanguageId = i, this.preferredContents = r, this.textModelService = s, this.cachedModel = void 0, this.modelReference = void 0;
        }
        get typeId() {
          return Oye.ID;
        }
        get editorId() {
          return yS.id;
        }
        getName() {
          return this.name || super.getName();
        }
        setName(e) {
          this.name !== e && (this.name = e, this._onDidChangeLabel.fire());
        }
        getDescription() {
          return this.description;
        }
        setDescription(e) {
          this.description !== e && (this.description = e, this._onDidChangeLabel.fire());
        }
        setLanguageId(e, t) {
          this.setPreferredLanguageId(e), this.cachedModel?.setLanguageId(e, t);
        }
        setPreferredLanguageId(e) {
          this.preferredLanguageId = e;
        }
        setPreferredContents(e) {
          this.preferredContents = e;
        }
        async resolve() {
          const e = this.preferredContents,
            t = this.preferredLanguageId;
          this.preferredContents = void 0, this.preferredLanguageId = void 0, this.modelReference || (this.modelReference = this.textModelService.createModelReference(this.resource));
          const n = await this.modelReference,
            i = n.object;
          if (!(i instanceof x8n)) throw n.dispose(), this.modelReference = void 0, new Error(`Unexpected model for TextResourceEditorInput: ${this.resource}`);
          return this.cachedModel = i, (typeof e == "string" || typeof t == "string") && i.updateTextEditorModel(typeof e == "string" ? Wyn(e) : void 0, t), i;
        }
        matches(e) {
          return this === e ? !0 : e instanceof Oye ? xc(e.resource, this.resource) : A$(e) ? super.matches(e) : !1;
        }
        dispose() {
          this.modelReference && (this.modelReference.then(e => e.dispose()), this.modelReference = void 0), this.cachedModel = void 0, super.dispose();
        }
      }, Oye.ID = "workbench.editors.resourceEditorInput", Oye = re([C(5, wc), C(6, tm), C(7, hn), C(8, Mi), C(9, pc), C(10, Zw), C(11, Fv), C(12, iae)], Oye);
    }
  }),
  q8,
  PEt = W({
    "untitledTextEditorInput.js"() {
      "use strict";

      I(), Nc(), hHe(), Dg(), xu(), $i(), Wi(), Ui(), jr(), Tu(), aE(), jl(), we(), L_(), ipe(), q8 = class extends Nye {
        constructor(e, t, n, i, r, s, o, a, c, l, u) {
          super(e.resource, void 0, i, t, n, r, a, l, u), this.model = e, this.environmentService = s, this.pathService = o, this.textModelService = c, this.modelResolve = void 0, this.modelDisposables = this._register(new We()), this.cachedUntitledTextEditorModelReference = void 0, this.registerModelListeners(e), this._register(this.textFileService.untitled.onDidCreate(h => this.onDidCreateUntitledModel(h)));
        }
        get typeId() {
          return q8.ID;
        }
        get editorId() {
          return yS.id;
        }
        registerModelListeners(e) {
          this.modelDisposables.clear(), this.modelDisposables.add(e.onDidChangeDirty(() => this._onDidChangeDirty.fire())), this.modelDisposables.add(e.onDidChangeName(() => this._onDidChangeLabel.fire())), this.modelDisposables.add(e.onDidRevert(() => this.dispose()));
        }
        onDidCreateUntitledModel(e) {
          xc(e.resource, this.model.resource) && e !== this.model && (this.model = e, this.registerModelListeners(e));
        }
        getName() {
          return this.model.name;
        }
        getDescription(e = 1) {
          if (!this.model.hasAssociatedFilePath) {
            const t = this.resource.path;
            return t !== this.getName() ? t : void 0;
          }
          return super.getDescription(e);
        }
        getTitle(e) {
          if (!this.model.hasAssociatedFilePath) {
            const t = this.getName(),
              n = this.getDescription();
            return n && n !== t ? `${t} \u2022 ${n}` : t;
          }
          return super.getTitle(e);
        }
        isDirty() {
          return this.model.isDirty();
        }
        getEncoding() {
          return this.model.getEncoding();
        }
        setEncoding(e, t) {
          return this.model.setEncoding(e);
        }
        get hasLanguageSetExplicitly() {
          return this.model.hasLanguageSetExplicitly;
        }
        get hasAssociatedFilePath() {
          return this.model.hasAssociatedFilePath;
        }
        setLanguageId(e, t) {
          this.model.setLanguageId(e, t);
        }
        getLanguageId() {
          return this.model.getLanguageId();
        }
        async resolve() {
          return this.modelResolve || (this.modelResolve = (async () => {
            this.cachedUntitledTextEditorModelReference = await this.textModelService.createModelReference(this.resource);
          })()), await this.modelResolve, this.isDisposed() && this.disposeModelReference(), this.model;
        }
        toUntyped(e) {
          const t = {
            resource: this.model.hasAssociatedFilePath ? rN(this.model.resource, this.environmentService.remoteAuthority, this.pathService.defaultUriScheme) : this.resource,
            forceUntitled: !0,
            options: {
              override: this.editorId
            }
          };
          return typeof e?.preserveViewState == "number" && (t.encoding = this.getEncoding(), t.languageId = this.getLanguageId(), t.contents = this.model.isModified() ? this.model.textEditorModel?.getValue() : void 0, t.options.viewState = Y9t(this, e.preserveViewState, this.editorService), typeof t.contents == "string" && !this.model.hasAssociatedFilePath && !e.preserveResource && (t.resource = void 0)), t;
        }
        matches(e) {
          return this === e ? !0 : e instanceof q8 ? xc(e.resource, this.resource) : Zul(e) ? super.matches(e) : !1;
        }
        dispose() {
          this.modelResolve = void 0, this.disposeModelReference(), super.dispose();
        }
        disposeModelReference() {
          Oo(this.cachedUntitledTextEditorModelReference), this.cachedUntitledTextEditorModelReference = void 0;
        }
      }, q8.ID = "workbench.editors.untitledEditorInput", q8 = re([C(1, tm), C(2, pc), C(3, hn), C(4, Mi), C(5, nr), C(6, ql), C(7, Zw), C(8, wc), C(9, Fv), C(10, iae)], q8);
    }
  });
function A8n(e, t, n) {
  const i = e.get(ys),
    r = e.get(qt),
    s = dq_(t, n, i, r);
  return s instanceof Promise ? s.then(o => Grp(o, t, n, i)) : Grp(s, t, n, i);
}
function GXt(e) {
  const t = e.activeGroup;
  if (t) return t;
  const n = e.getGroups(1);
  return n.length > 0 ? n[0] : e.mainPart.activeGroup;
}
function Grp(e, t, n, i) {
  let r;
  return i.activeGroup !== e && t.options && !t.options.inactive && t.options.preserveFocus && typeof t.options.activation != "number" && n !== cb && (r = YU.ACTIVATE), [e, r];
}
function dq_(e, t, n, i) {
  let r;
  const s = Pvt(e) ? e.editor : e,
    o = e.options;
  function a(u, h) {
    const p = new Set();
    p.add(u);
    function g(b, y) {
      if (p.has(b)) return;
      p.add(b);
      const w = n.findGroup({
        direction: y
      }, b);
      if (w && !p.has(w)) {
        if (!zrt(w, s, n)) return w;
        const E = g(w, y);
        if (E) return E;
      }
    }
    const f = g(u, h);
    if (f) return f;
    let v = u;
    for (;;) {
      const b = n.findGroup({
        direction: h
      }, v);
      if (!b || p.has(b)) break;
      p.add(b), v = b;
    }
    return n.addGroup(v, h);
  }
  const c = n.activeGroup,
    l = c?.activeEditor;
  if (c && l && l.typeId === sN && !g4o(l) && !t && LEt(s)) {
    if (n.getPart(c).isChatOnlyEditorPart) r = n.mainPart.activeGroup;else {
      for (const h of [2, 3, 0, 1]) {
        const p = n.findGroup({
          direction: h
        }, c);
        if (p && !zrt(p, s, n)) {
          r = p;
          break;
        }
      }
      if (!r) {
        const p = (i.getValue("workbench.sideBar.location") ?? rYe) === "left" ? 2 : 3;
        r = a(c, p);
      }
    }
  } else if (t && typeof t != "number") {
    const u = n.getPart(t);
    zrt(t, s, n) ? u.isChatOnlyEditorPart && (r = n.mainPart.activeGroup) : r = t;
  } else if (typeof t == "number" && t >= 0) r = n.getGroup(t);else if (t === cb) {
    const u = cDe(i);
    let h = n.findGroup({
      direction: u
    });
    (!h || zrt(h, s, n)) && (h = n.addGroup(GXt(n), u)), r = h;
  } else if (t === WEi) r = n.createAuxiliaryEditorPart().then(u => u.activeGroup);else if (!o || typeof o.index != "number") {
    const u = n.getGroups(1);
    if (o?.revealIfVisible) {
      for (const h of u) if (hq_(h, s)) {
        r = h;
        break;
      }
    }
    if (!r && (o?.revealIfOpened || i.getValue("workbench.editor.revealIfOpen") || oy(s) && s.hasCapability(8))) {
      let h, p;
      for (const g of u) if (m4o(g, s) && (p || (p = g), !h && g.isActive(s) && (h = g)), p && h) break;
      r = h || p;
    }
  }
  if (!r) {
    let u = GXt(n);
    const h = u.activeEditor,
      g = n.getPart(u).isChatOnlyEditorPart;
    if (h && h.typeId === sN && !g4o(h) && LEt(s)) {
      if (g) r = n.mainPart.activeGroup;else {
        for (const f of [2, 3, 0, 1]) {
          const v = n.findGroup({
            direction: f
          }, u);
          if (v && !zrt(v, s, n)) {
            r = v;
            break;
          }
        }
        if (!r) {
          const v = (i.getValue("workbench.sideBar.location") ?? rYe) === "left" ? 2 : 3;
          r = a(u, v);
        }
      }
    } else if (zrt(u, s, n)) {
      if (g) r = n.mainPart.activeGroup;else {
        for (const f of n.getGroups(1)) if (!zrt(f, s, n)) {
          u = f;
          break;
        }
        zrt(u, s, n) ? r = n.addGroup(u, cDe(i)) : r = u;
      }
    } else r = u;
  }
  return r;
}
function LEt(e) {
  if (oy(e)) {
    if (e.typeId === DEt || e.typeId === q8.ID) return !0;
    if (e instanceof rI) return LEt(e.original) || LEt(e.modified);
    if (e instanceof wk) return LEt(e.primary) || LEt(e.secondary);
    if (e.resource && (e.resource.scheme === ft.file || e.resource.scheme === ft.untitled)) return !0;
  } else {
    if ("typeId" in e && (e.typeId === DEt || e.typeId === q8.ID) || VV(e)) return !0;
    if ("resource" in e && e.resource) {
      const t = Ae.isUri(e.resource) ? e.resource : Ae.revive(e.resource);
      if (t.scheme === ft.file || t.scheme === ft.untitled) return !0;
    }
  }
  return !1;
}
function zrt(e, t, n) {
  if (e.isLocked) return !m4o(e, t);
  if (n.getPart(e).isChatOnlyEditorPart) {
    const r = oy(t) ? t.typeId : void 0;
    if (!Rpe(r)) return !0;
  }
  return e.activeEditor && LEt(t) && e.activeEditor.typeId === sN && !g4o(e.activeEditor) ? !m4o(e, t) : !1;
}
function hq_(e, t) {
  return e.activeEditor ? e.activeEditor.matches(t) : !1;
}
function m4o(e, t) {
  for (const n of e.editors) if (n.matches(t)) return !0;
  return !1;
}
function g4o(e) {
  if (e.typeId !== sN) return !1;
  const t = e;
  return typeof t.isSubagent == "function" ? t.isSubagent() : !1;
}
var Krt = W({
    "editorGroupFinder.js"() {
      "use strict";

      I(), xo(), hi(), Qt(), Sn(), xD(), Nc(), Rz(), j8(), dHe(), UA(), PEt(), Gc(), $i();
    }
  }),
  wH,
  rQ = W({
    "workingCopyBackup.js"() {
      "use strict";

      I(), nt(), wH = vn("workingCopyBackupService");
    }
  }),
  Yrt,
  jXt = W({
    "workingCopy.js"() {
      "use strict";

      I(), Yrt = "";
    }
  });
async function Mz(e, t, n) {
  n === void 0 && (n = !!(globalThis._VSCODE_PRODUCT_JSON ?? globalThis.vscode?.context?.configuration()?.product)?.commit);
  const i = t ? `${e}/${t}` : e;
  if (Fur.has(i)) return Fur.get(i);
  let r;
  if (/^\w[\w\d+.-]*:\/\//.test(i)) r = i;else {
    const c = `${NEt && n && !Fl ? $Ft : XKe}/${i}`;
    r = $d.asBrowserUri(c).toString(!0);
  }
  const s = Vrp.INSTANCE.load(r);
  return Fur.set(i, s), s;
}
function pq_(e, t) {
  const i = !!(globalThis._VSCODE_PRODUCT_JSON ?? globalThis.vscode?.context?.configuration()?.product)?.commit,
    r = NEt && i && !Fl,
    s = `${e}/${t}`,
    a = `${r ? $Ft : XKe}/${s}`;
  return $d.asBrowserUri(a).toString(!0);
}