var Qxl,
  wT0,
  xy,
  Zxl,
  ZMn,
  wbs,
  Cbs,
  xng,
  jM = L({
    "preferences.js"() {
      "use strict";

      E(), kt(), cd(), Qxl = (t => (t[t.None = 0] = "None", t[t.LanguageTagSettingMatch = 1] = "LanguageTagSettingMatch", t[t.RemoteMatch = 2] = "RemoteMatch", t[t.NonContiguousQueryInSettingId = 4] = "NonContiguousQueryInSettingId", t[t.DescriptionOrValueMatch = 8] = "DescriptionOrValueMatch", t[t.NonContiguousWordsInSettingsLabel = 16] = "NonContiguousWordsInSettingsLabel", t[t.ContiguousWordsInSettingsLabel = 32] = "ContiguousWordsInSettingsLabel", t[t.ContiguousQueryInSettingId = 64] = "ContiguousQueryInSettingId", t[t.AllWordsInSettingsLabel = 128] = "AllWordsInSettingsLabel", t[t.ExactMatch = 256] = "ExactMatch", t))(Qxl || {}), wT0 = 244, xy = Qn("preferencesService"), Zxl = "editor.contrib.defineKeybinding", ZMn = ".vscode/settings.json", wbs = "workbench.settings.openDefaultSettings", Cbs = "workbench.settings.useSplitJSON", xng = "settings";
    }
  }),
  fct,
  Jxl,
  mxt,
  JMn = L({
    "textEditor.js"() {
      "use strict";

      E(), Lt(), sp(), qt(), Eo(), Ve(), Q4(), RXt(), er(), kt(), jl(), mT(), Nd(), $o(), fs(), fct = class extends AVe {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(t, e, fct.VIEW_STATE_PREFERENCE_KEY, n, i, r, s, o, a), this.fileService = l, this._onDidChangeSelection = this._register(new Ze()), this.onDidChangeSelection = this._onDidChangeSelection.event, this._onDidChangeScroll = this._register(new Ze()), this.onDidChangeScroll = this._onDidChangeScroll.event, this.inputListener = this._register(new ei()), this._register(this.textResourceConfigurationService.onDidChangeConfiguration(c => this.handleConfigurationChangeEvent(c))), this._register(sn.any(this.editorGroupService.onDidAddGroup, this.editorGroupService.onDidRemoveGroup)(() => {
            const c = this.computeAriaLabel();
            this.editorContainer?.setAttribute("aria-label", c), this.updateEditorControlOptions({
              ariaLabel: c
            });
          })), this._register(this.fileService.onDidChangeFileSystemProviderCapabilities(c => this.onDidChangeFileSystemProvider(c.scheme))), this._register(this.fileService.onDidChangeFileSystemProviderRegistrations(c => this.onDidChangeFileSystemProvider(c.scheme)));
        }
        handleConfigurationChangeEvent(t) {
          const e = this.getActiveResource();
          this.shouldHandleConfigurationChangeEvent(t, e) && (this.isVisible() ? this.updateEditorConfiguration(e) : this.hasPendingConfigurationChange = !0);
        }
        shouldHandleConfigurationChangeEvent(t, e) {
          return t.affectsConfiguration(e, "editor") || t.affectsConfiguration(e, "problems.visibility");
        }
        consumePendingConfigurationChangeEvent() {
          this.hasPendingConfigurationChange && (this.updateEditorConfiguration(), this.hasPendingConfigurationChange = !1);
        }
        computeConfiguration(t) {
          const e = Sg(t.editor) ? Zh(t.editor) : Object.create(null);
          return Object.assign(e, this.getConfigurationOverrides(t)), e.ariaLabel = this.computeAriaLabel(), e;
        }
        computeAriaLabel() {
          return this.input ? tTl(this.input, void 0, this.group, this.editorGroupService.count) : D(3787, null);
        }
        onDidChangeFileSystemProvider(t) {
          this.input && this.getActiveResource()?.scheme === t && this.updateReadonly(this.input);
        }
        onDidChangeInputCapabilities(t) {
          this.input === t && this.updateReadonly(t);
        }
        updateReadonly(t) {
          this.updateEditorControlOptions({
            ...this.getReadonlyConfiguration(t.isReadonly())
          });
        }
        getReadonlyConfiguration(t) {
          return {
            readOnly: !!t,
            readOnlyMessage: typeof t != "boolean" ? t : void 0
          };
        }
        getConfigurationOverrides(t) {
          return {
            overviewRulerLanes: 3,
            lineNumbersMinChars: 3,
            fixedOverflowWidgets: !0,
            ...this.getReadonlyConfiguration(this.input?.isReadonly()),
            renderValidationDecorations: t.problems?.visibility !== !1 ? "on" : "off"
          };
        }
        createEditor(t) {
          this.editorContainer = t, this.createEditorControl(t, this.computeConfiguration(this.textResourceConfigurationService.getValue(this.getActiveResource()))), this.registerCodeEditorListeners();
        }
        registerCodeEditorListeners() {
          const t = this.getMainControl();
          t && (this._register(t.onDidChangeModelLanguage(() => this.updateEditorConfiguration())), this._register(t.onDidChangeModel(() => this.updateEditorConfiguration())), this._register(t.onDidChangeCursorPosition(e => this._onDidChangeSelection.fire({
            reason: this.toEditorPaneSelectionChangeReason(e)
          }))), this._register(t.onDidChangeModelContent(() => this._onDidChangeSelection.fire({
            reason: 3
          }))), this._register(t.onDidScrollChange(() => this._onDidChangeScroll.fire())));
        }
        toEditorPaneSelectionChangeReason(t) {
          switch (t.source) {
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
          const t = this.getMainControl();
          if (t) {
            const e = t.getSelection();
            if (e) return new mxt(e);
          }
        }
        async setInput(t, e, n, i) {
          if (await super.setInput(t, e, n, i), this._store.isDisposed || t.isDisposed() || i.isCancellationRequested) return;
          this.inputListener.value = t.onDidChangeCapabilities(() => this.onDidChangeInputCapabilities(t)), this.updateEditorConfiguration(), Pd(this.editorContainer).setAttribute("aria-label", this.computeAriaLabel());
        }
        clearInput() {
          this.inputListener.clear(), super.clearInput();
        }
        getScrollPosition() {
          const t = this.getMainControl();
          if (!t) throw new Error("Control has not yet been initialized");
          return {
            scrollTop: t.getScrollTop() - t.getTopForLineNumber(1),
            scrollLeft: t.getScrollLeft()
          };
        }
        setScrollPosition(t) {
          const e = this.getMainControl();
          if (!e) throw new Error("Control has not yet been initialized");
          e.setScrollTop(t.scrollTop), t.scrollLeft && e.setScrollLeft(t.scrollLeft);
        }
        setEditorVisible(t) {
          t && this.consumePendingConfigurationChangeEvent(), super.setEditorVisible(t);
        }
        toEditorViewStateResource(t) {
          return t.resource;
        }
        updateEditorConfiguration(t = this.getActiveResource()) {
          let e;
          if (t && (e = this.textResourceConfigurationService.getValue(t)), !e) return;
          const n = this.computeConfiguration(e);
          let i = n;
          this.lastAppliedEditorOptions && (i = gYo(this.lastAppliedEditorOptions, i)), Object.keys(i).length > 0 && (this.lastAppliedEditorOptions = n, this.updateEditorControlOptions(i));
        }
        getActiveResource() {
          const t = this.getMainControl();
          if (t) {
            const e = t.getModel();
            if (e) return e.uri;
          }
          if (this.input) return this.input.resource;
        }
        dispose() {
          this.lastAppliedEditorOptions = void 0, super.dispose();
        }
      }, fct.VIEW_STATE_PREFERENCE_KEY = "textEditorViewState", fct = Ae([F(2, _n), F(3, yi), F(4, ew), F(5, Ul), F(6, mr), F(7, wa), F(8, Vr)], fct), Jxl = class Rvu {
        constructor(e) {
          this.textSelection = e;
        }
        compare(e) {
          if (!(e instanceof Rvu)) return 3;
          const n = Math.min(this.textSelection.selectionStartLineNumber, this.textSelection.positionLineNumber),
            i = Math.min(e.textSelection.selectionStartLineNumber, e.textSelection.positionLineNumber);
          return n === i ? 1 : Math.abs(n - i) < Rvu.TEXT_EDITOR_SELECTION_THRESHOLD ? 2 : 3;
        }
        restore(e) {
          return {
            ...e,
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
      }, Jxl.TEXT_EDITOR_SELECTION_THRESHOLD = 10, mxt = Jxl;
    }
  }),
  C9e,
  eAl = L({
    "textDiffEditor.js"() {
      "use strict";

      E(), qn(), sp(), Rr(), Eo(), Sn(), _Re(), mT(), Lt(), Vi(), dB(), fs(), kt(), To(), er(), jl(), cd(), Fle(), pxt(), Eng(), Nd(), $o(), jM(), JMn(), C9e = class extends fct {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(C9e.ID, t, e, n, i, s, r, o, a), this.preferencesService = l, this.diffEditorControl = void 0, this._previousViewModel = null;
        }
        get scopedContextKeyService() {
          if (!this.diffEditorControl) return;
          const t = this.diffEditorControl.getOriginalEditor(),
            e = this.diffEditorControl.getModifiedEditor();
          return (t.hasTextFocus() ? t : e).invokeWithinContext(n => n.get(Dr));
        }
        getTitle() {
          return this.input ? this.input.getName() : D(3784, null);
        }
        createEditorControl(t, e) {
          this.diffEditorControl = this._register(this.instantiationService.createInstance(RZ, t, e, {
            modifiedEditor: {
              isMultiDiffEditor: !0
            }
          }));
        }
        updateEditorControlOptions(t) {
          this.diffEditorControl?.updateOptions(t);
        }
        getMainControl() {
          return this.diffEditorControl?.getModifiedEditor();
        }
        async setInput(t, e, n, i) {
          this._previousViewModel && (this._previousViewModel.dispose(), this._previousViewModel = null), await super.setInput(t, e, n, i);
          try {
            const r = await t.resolve();
            if (i.isCancellationRequested) return;
            if (!(r instanceof Yxl)) {
              this.openAsBinary(t, e);
              return;
            }
            const s = Pd(this.diffEditorControl),
              o = r,
              a = o.textDiffEditorModel ? s.createViewModel(o.textDiffEditorModel) : null;
            this._previousViewModel = a, await a?.waitForDiff(), s.setModel(a);
            let l = !1;
            Mui(e?.viewState) || (l = this.restoreTextDiffEditorViewState(t, e, n, s));
            let c = !1;
            e && (c = PVe(e, s, 1)), !c && !l && s.revealFirstDiff(), s.updateOptions({
              ...this.getReadonlyConfiguration(o.modifiedModel?.isReadonly()),
              originalEditable: !o.originalModel?.isReadonly()
            }), s.handleInitialized();
          } catch (r) {
            await this.handleSetInputError(r, t, e);
          }
        }
        async handleSetInputError(t, e, n) {
          if (this.isFileBinaryError(t)) return this.openAsBinary(e, n);
          if (t.fileOperationResult === 7) {
            let i;
            throw t instanceof I9t ? i = D(3785, null, _A.formatSize(t.size)) : i = D(3786, null), gfh(this.group, e, n, i, this.preferencesService);
          }
          throw t;
        }
        restoreTextDiffEditorViewState(t, e, n, i) {
          const r = this.loadEditorViewState(t, n);
          return r ? (e?.selection && r.modified && (r.modified.cursorState = []), i.restoreViewState(r), e?.revealIfVisible && i.revealFirstDiff(), !0) : !1;
        }
        openAsBinary(t, e) {
          const n = t.original,
            i = t.modified,
            r = this.instantiationService.createInstance(DP, t.getName(), t.getDescription(), n, i, !0),
            s = Ui.as(Vv.EditorFactory).getFileEditorFactory();
          s.isFileEditor(n) && n.setForceOpenAsBinary(), s.isFileEditor(i) && i.setForceOpenAsBinary(), this.group.replaceEditors([{
            editor: t,
            replacement: r,
            options: {
              ...e,
              activation: MZ.PRESERVE,
              pinned: this.group.isPinned(t),
              sticky: this.group.isSticky(t)
            }
          }]);
        }
        setOptions(t) {
          super.setOptions(t), t && PVe(t, Pd(this.diffEditorControl), 0);
        }
        shouldHandleConfigurationChangeEvent(t, e) {
          return super.shouldHandleConfigurationChangeEvent(t, e) ? !0 : t.affectsConfiguration(e, "diffEditor") || t.affectsConfiguration(e, "accessibility.verbosity.diffEditor");
        }
        computeConfiguration(t) {
          const e = super.computeConfiguration(t);
          if (Sg(t.diffEditor)) {
            const i = Zh(t.diffEditor);
            i.diffCodeLens = i.codeLens, delete i.codeLens, i.diffWordWrap = i.wordWrap, delete i.wordWrap, Object.assign(e, i);
          }
          const n = t.accessibility?.verbosity?.diffEditor ?? !1;
          return e.accessibilityVerbose = n, e;
        }
        getConfigurationOverrides(t) {
          return {
            ...super.getConfigurationOverrides(t),
            ...this.getReadonlyConfiguration(this.input?.isReadonly()),
            originalEditable: this.input instanceof DP && !this.input.original.isReadonly(),
            lineDecorationsWidth: "2ch"
          };
        }
        updateReadonly(t) {
          t instanceof DP ? this.diffEditorControl?.updateOptions({
            ...this.getReadonlyConfiguration(t.isReadonly()),
            originalEditable: !t.original.isReadonly()
          }) : super.updateReadonly(t);
        }
        isFileBinaryError(t) {
          return Array.isArray(t) ? t.some(n => this.isFileBinaryError(n)) : t.textFileOperationResult === 0;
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
        setEditorVisible(t) {
          super.setEditorVisible(t), t ? this.diffEditorControl?.onVisible() : this.diffEditorControl?.onHide();
        }
        layout(t) {
          this.diffEditorControl?.layout(t);
        }
        setBoundarySashes(t) {
          this.diffEditorControl?.setBoundarySashes(t);
        }
        tracksEditorViewState(t) {
          return t instanceof DP;
        }
        computeEditorViewState(t) {
          if (!this.diffEditorControl) return;
          const e = this.diffEditorControl.getModel();
          if (!e || !e.modified || !e.original) return;
          const n = this.toEditorViewStateResource(e);
          if (n && Xc(n, t)) return this.diffEditorControl.saveViewState() ?? void 0;
        }
        toEditorViewStateResource(t) {
          let e, n;
          if (t instanceof DP ? (e = t.original.resource, n = t.modified.resource) : Pk(t) || (e = t.original.uri, n = t.modified.uri), !(!e || !n)) return st.from({
            scheme: "diff",
            path: `${Joi(e.toString())}${Joi(n.toString())}`
          });
        }
      }, C9e.ID = gMr, C9e = Ae([F(1, _n), F(2, yi), F(3, ew), F(4, mr), F(5, Ul), F(6, wa), F(7, Vr), F(8, xy)], C9e);
    }
  });
function MTe(t) {
  return t === iF || t === M4o;
}
function Ang(t) {
  return st.from({
    scheme: Mt.composer,
    path: t
  });
}
var gct = L({
    "composerUtils.js"() {
      "use strict";

      E(), ba(), Yi(), Sn();
    }
  }),
  FMe,
  PXt,
  tAl,
  MXt,
  a7,
  Rng,
  MVe,
  CT0,
  Png,
  pme,
  Mng,
  lDi,
  Dng,
  TT0,
  Nng,
  ET0,
  IT0,
  xT0,
  AT0,
  RT0,
  BMe,
  Lng,
  cDi,
  DXt,
  nAl,
  Tbs,
  DVe,
  iAl,
  eDn,
  fU = L({
    "files.js"() {
      "use strict";

      E(), cd(), fs(), Vi(), Ve(), Ep(), Vp(), y_(), A_(), qt(), Lt(), FMe = "workbench.view.explorer", PXt = "workbench.explorer.fileView", tAl = new pn("explorerViewletVisible", !0, {
        type: "boolean",
        description: D(7327, null)
      }), MXt = new pn("foldersViewVisible", !0, {
        type: "boolean",
        description: D(7328, null)
      }), a7 = new pn("explorerResourceIsFolder", !1, {
        type: "boolean",
        description: D(7329, null)
      }), Rng = new pn("explorerResourceReadonly", !1, {
        type: "boolean",
        description: D(7330, null)
      }), MVe = Rng.toNegated(), CT0 = new pn("explorerResourceParentReadonly", !1, {
        type: "boolean",
        description: D(7331, null)
      }), Png = new pn("explorerResourceAvailableEditorIds", ""), pme = new pn("explorerResourceIsRoot", !1, {
        type: "boolean",
        description: D(7332, null)
      }), Mng = new pn("explorerResourceCut", !1, {
        type: "boolean",
        description: D(7333, null)
      }), lDi = new pn("explorerResourceMoveableToTrash", !1, {
        type: "boolean",
        description: D(7334, null)
      }), Dng = new pn("filesExplorerFocus", !0, {
        type: "boolean",
        description: D(7335, null)
      }), TT0 = new pn("openEditorsFocus", !0, {
        type: "boolean",
        description: D(7336, null)
      }), Nng = new pn("explorerViewletFocus", !0, {
        type: "boolean",
        description: D(7337, null)
      }), ET0 = new pn("explorerFindProviderActive", !1, {
        type: "boolean",
        description: D(7338, null)
      }), IT0 = new pn("explorerViewletCompressedFocus", !0, {
        type: "boolean",
        description: D(7339, null)
      }), xT0 = new pn("explorerViewletCompressedFirstFocus", !0, {
        type: "boolean",
        description: D(7340, null)
      }), AT0 = new pn("explorerViewletCompressedLastFocus", !0, {
        type: "boolean",
        description: D(7341, null)
      }), RT0 = new pn("viewHasSomeCollapsibleItem", !1, {
        type: "boolean",
        description: D(7342, null)
      }), BMe = ft.and(MXt, Dng, ft.not(vni)), Lng = ft.and(MXt, Nng, ft.not(vni)), cDi = "workbench.editors.files.textFileEditor", DXt = "workbench.editors.files.fileEditorInput", nAl = "workbench.editors.files.binaryFileEditor", Tbs = "code-text-binary", DVe = class extends at {
        constructor(t, e, n, i) {
          super(), this.textFileService = t, this.fileService = e, this.languageService = n, this.modelService = i, this.fileWatcherDisposable = this._register(new ei());
        }
        static async open(t, e, n, i, r) {
          await i.openEditor({
            original: {
              resource: DVe.resourceToTextFile(e, t)
            },
            modified: {
              resource: t
            },
            label: n,
            options: r
          });
        }
        static resourceToTextFile(t, e) {
          return e.with({
            scheme: t,
            query: JSON.stringify({
              scheme: e.scheme,
              query: e.query
            })
          });
        }
        static textFileToResource(t) {
          const {
            scheme: e,
            query: n
          } = JSON.parse(t.query);
          return t.with({
            scheme: e,
            query: n
          });
        }
        async provideTextContent(t) {
          if (!t.query) return null;
          const e = DVe.textFileToResource(t),
            n = await this.resolveEditorModel(t);
          if (!this.fileWatcherDisposable.value) {
            const i = new Pt();
            this.fileWatcherDisposable.value = i, i.add(this.fileService.onDidFilesChange(r => {
              r.contains(e, 0) && this.resolveEditorModel(t, !1);
            })), n && i.add(sn.once(n.onWillDispose)(() => this.fileWatcherDisposable.clear()));
          }
          return n;
        }
        async resolveEditorModel(t, e = !0) {
          const n = DVe.textFileToResource(t),
            i = await this.textFileService.readStream(n);
          let r = this.modelService.getModel(t);
          if (r) this.modelService.updateModel(r, i.value);else if (e) {
            const s = this.modelService.getModel(n);
            let o;
            s ? o = this.languageService.createById(s.getLanguageId()) : o = this.languageService.createByFilepathOrFirstLine(n), r = this.modelService.createModel(i.value, o, t);
          }
          return r;
        }
      }, DVe = Ae([F(0, lv), F(1, Vr), F(2, Dh), F(3, ld)], DVe), iAl = class Kdy {
        constructor(e, n) {
          this._editor = e, this._group = n, this.id = Kdy.COUNTER++;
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
          return $m.getOriginalUri(this.editor, {
            supportSideBySide: Mm.PRIMARY
          });
        }
      }, iAl.COUNTER = 0, eDn = iAl;
    }
  }),
  uDi,
  Ong = L({
    "textResourceEditorModel.js"() {
      "use strict";

      E(), QMn(), Vp(), Ep(), hxt(), Cy(), uDi = class extends OMe {
        constructor(t, e, n, i, r) {
          super(n, e, i, r, t);
        }
        dispose() {
          this.textEditorModelHandle && this.modelService.destroyModel(this.textEditorModelHandle), super.dispose();
        }
      }, uDi = Ae([F(1, Dh), F(2, ld), F(3, RVe), F(4, Q1)], uDi);
    }
  }),
  UMe,
  T9e,
  fxt = L({
    "textResourceEditorInput.js"() {
      "use strict";

      E(), cd(), mGf(), y_(), $o(), fs(), Xf(), Yi(), Rr(), Pm(), Ong(), AC(), ZI(), mT(), zPe(), UMe = class extends PPi {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(t, e, r, s, o, a, l), this.editorService = n, this.textFileService = i;
        }
        save(t, e) {
          return this.resource.scheme !== Mt.untitled && !this.fileService.hasProvider(this.resource) ? this.saveAs(t, e) : this.doSave(e, !1, t);
        }
        saveAs(t, e) {
          return this.doSave(e, !0, t);
        }
        async doSave(t, e, n) {
          let i;
          if (e ? i = await this.textFileService.saveAs(this.resource, void 0, {
            ...t,
            suggestedTarget: this.preferredResource
          }) : i = await this.textFileService.save(this.resource, t), !!i) return {
            resource: i
          };
        }
        async revert(t, e) {
          await this.textFileService.revert(this.resource, e);
        }
      }, UMe = Ae([F(2, mr), F(3, lv), F(4, Kp), F(5, Vr), F(6, gT), F(7, ew), F(8, KCe)], UMe), T9e = class extends UMe {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
          super(t, void 0, a, o, c, l, u, d, h), this.name = e, this.description = n, this.preferredLanguageId = i, this.preferredContents = r, this.textModelService = s, this.cachedModel = void 0, this.modelReference = void 0;
        }
        get typeId() {
          return T9e.ID;
        }
        get editorId() {
          return lT.id;
        }
        getName() {
          return this.name || super.getName();
        }
        setName(t) {
          this.name !== t && (this.name = t, this._onDidChangeLabel.fire());
        }
        getDescription() {
          return this.description;
        }
        setDescription(t) {
          this.description !== t && (this.description = t, this._onDidChangeLabel.fire());
        }
        setLanguageId(t, e) {
          this.setPreferredLanguageId(t), this.cachedModel?.setLanguageId(t, e);
        }
        setPreferredLanguageId(t) {
          this.preferredLanguageId = t;
        }
        setPreferredContents(t) {
          this.preferredContents = t;
        }
        async resolve() {
          const t = this.preferredContents,
            e = this.preferredLanguageId;
          this.preferredContents = void 0, this.preferredLanguageId = void 0, this.modelReference || (this.modelReference = this.textModelService.createModelReference(this.resource));
          const n = await this.modelReference,
            i = n.object;
          if (!(i instanceof uDi)) throw n.dispose(), this.modelReference = void 0, new Error(`Unexpected model for TextResourceEditorInput: ${this.resource}`);
          return this.cachedModel = i, (typeof t == "string" || typeof e == "string") && i.updateTextEditorModel(typeof t == "string" ? Rli(t) : void 0, e), i;
        }
        matches(t) {
          return this === t ? !0 : t instanceof T9e ? Xc(t.resource, this.resource) : jY(t) ? super.matches(t) : !1;
        }
        dispose() {
          this.modelReference && (this.modelReference.then(t => t.dispose()), this.modelReference = void 0), this.cachedModel = void 0, super.dispose();
        }
      }, T9e.ID = "workbench.editors.resourceEditorInput", T9e = Ae([F(5, zh), F(6, lv), F(7, mr), F(8, Vr), F(9, Kp), F(10, gT), F(11, ew), F(12, KCe)], T9e);
    }
  }),
  BV,
  NXt = L({
    "untitledTextEditorInput.js"() {
      "use strict";

      E(), cd(), fxt(), y_(), Xf(), $o(), fs(), Rr(), ao(), sh(), ZI(), Pm(), Ve(), mT(), zPe(), BV = class extends UMe {
        constructor(t, e, n, i, r, s, o, a, l, c, u) {
          super(t.resource, void 0, i, e, n, r, a, c, u), this.model = t, this.environmentService = s, this.pathService = o, this.textModelService = l, this.modelResolve = void 0, this.modelDisposables = this._register(new Pt()), this.cachedUntitledTextEditorModelReference = void 0, this.registerModelListeners(t), this._register(this.textFileService.untitled.onDidCreate(d => this.onDidCreateUntitledModel(d)));
        }
        get typeId() {
          return BV.ID;
        }
        get editorId() {
          return lT.id;
        }
        registerModelListeners(t) {
          this.modelDisposables.clear(), this.modelDisposables.add(t.onDidChangeDirty(() => this._onDidChangeDirty.fire())), this.modelDisposables.add(t.onDidChangeName(() => this._onDidChangeLabel.fire())), this.modelDisposables.add(t.onDidRevert(() => this.dispose()));
        }
        onDidCreateUntitledModel(t) {
          Xc(t.resource, this.model.resource) && t !== this.model && (this.model = t, this.registerModelListeners(t));
        }
        getName() {
          return this.model.name;
        }
        getDescription(t = 1) {
          if (!this.model.hasAssociatedFilePath) {
            const e = this.resource.path;
            return e !== this.getName() ? e : void 0;
          }
          return super.getDescription(t);
        }
        getTitle(t) {
          if (!this.model.hasAssociatedFilePath) {
            const e = this.getName(),
              n = this.getDescription();
            return n && n !== e ? `${e} \u2022 ${n}` : e;
          }
          return super.getTitle(t);
        }
        isDirty() {
          return this.model.isDirty();
        }
        getEncoding() {
          return this.model.getEncoding();
        }
        setEncoding(t, e) {
          return this.model.setEncoding(t);
        }
        get hasLanguageSetExplicitly() {
          return this.model.hasLanguageSetExplicitly;
        }
        get hasAssociatedFilePath() {
          return this.model.hasAssociatedFilePath;
        }
        setLanguageId(t, e) {
          this.model.setLanguageId(t, e);
        }
        getLanguageId() {
          return this.model.getLanguageId();
        }
        async resolve() {
          return this.modelResolve || (this.modelResolve = (async () => {
            this.cachedUntitledTextEditorModelReference = await this.textModelService.createModelReference(this.resource);
          })()), await this.modelResolve, this.isDisposed() && this.disposeModelReference(), this.model;
        }
        toUntyped(t) {
          const e = {
            resource: this.model.hasAssociatedFilePath ? A6(this.model.resource, this.environmentService.remoteAuthority, this.pathService.defaultUriScheme) : this.resource,
            forceUntitled: !0,
            options: {
              override: this.editorId
            }
          };
          return typeof t?.preserveViewState == "number" && (e.encoding = this.getEncoding(), e.languageId = this.getLanguageId(), e.contents = this.model.isModified() ? this.model.textEditorModel?.getValue() : void 0, e.options.viewState = ayn(this, t.preserveViewState, this.editorService), typeof e.contents == "string" && !this.model.hasAssociatedFilePath && !t.preserveResource && (e.resource = void 0)), e;
        }
        matches(t) {
          return this === t ? !0 : t instanceof BV ? Xc(t.resource, this.resource) : mfh(t) ? super.matches(t) : !1;
        }
        dispose() {
          this.modelResolve = void 0, this.disposeModelReference(), super.dispose();
        }
        disposeModelReference() {
          Bc(this.cachedUntitledTextEditorModelReference), this.cachedUntitledTextEditorModelReference = void 0;
        }
      }, BV.ID = "workbench.editors.untitledEditorInput", BV = Ae([F(1, lv), F(2, Kp), F(3, mr), F(4, Vr), F(5, cs), F(6, yd), F(7, gT), F(8, zh), F(9, ew), F(10, KCe)], BV);
    }
  });
function dDi(t, e, n) {
  const i = t.get(wa),
    r = t.get(fi),
    s = PT0(e, n, i, r);
  return s instanceof Promise ? s.then(o => Fng(o, e, n, i)) : Fng(s, e, n, i);
}
function tDn(t) {
  const e = t.activeGroup;
  if (e) return e;
  const n = t.getGroups(1);
  return n.length > 0 ? n[0] : t.mainPart.activeGroup;
}
function Fng(t, e, n, i) {
  let r;
  return i.activeGroup !== t && e.options && !e.options.inactive && e.options.preserveFocus && typeof e.options.activation != "number" && n !== _2 && (r = MZ.ACTIVATE), [t, r];
}
function PT0(t, e, n, i) {
  let r;
  const s = Y8t(t) ? t.editor : t,
    o = t.options;
  function a(u, d) {
    const h = new Set();
    h.add(u);
    function p(_, b) {
      if (h.has(_)) return;
      h.add(_);
      const y = n.findGroup({
        direction: b
      }, _);
      if (y && !h.has(y)) {
        if (!gxt(y, s, n)) return y;
        const S = p(y, b);
        if (S) return S;
      }
    }
    const f = p(u, d);
    if (f) return f;
    let g = u;
    for (;;) {
      const _ = n.findGroup({
        direction: d
      }, g);
      if (!_ || h.has(_)) break;
      h.add(_), g = _;
    }
    return n.addGroup(g, d);
  }
  const l = n.activeGroup,
    c = l?.activeEditor;
  if (l && c && c.typeId === iF && !sAl(c) && !e && LXt(s)) {
    if (n.getPart(l).isChatOnlyEditorPart) r = n.mainPart.activeGroup;else {
      for (const d of [2, 3, 0, 1]) {
        const h = n.findGroup({
          direction: d
        }, l);
        if (h && !gxt(h, s, n)) {
          r = h;
          break;
        }
      }
      if (!r) {
        const h = (i.getValue("workbench.sideBar.location") ?? Lbt) === "left" ? 2 : 3;
        r = a(l, h);
      }
    }
  } else if (e && typeof e != "number") {
    const u = n.getPart(e);
    gxt(e, s, n) ? u.isChatOnlyEditorPart && (r = n.mainPart.activeGroup) : r = e;
  } else if (typeof e == "number" && e >= 0) r = n.getGroup(e);else if (e === _2) {
    const u = BHe(i);
    let d = n.findGroup({
      direction: u
    });
    (!d || gxt(d, s, n)) && (d = n.addGroup(tDn(n), u)), r = d;
  } else if (e === _Mr) r = n.createAuxiliaryEditorPart().then(u => u.activeGroup);else if (!o || typeof o.index != "number") {
    const u = n.getGroups(1);
    if (o?.revealIfVisible) {
      for (const d of u) if (MT0(d, s)) {
        r = d;
        break;
      }
    }
    if (!r && (o?.revealIfOpened || i.getValue("workbench.editor.revealIfOpen") || Pk(s) && s.hasCapability(8))) {
      let d, h;
      for (const p of u) if (rAl(p, s) && (h || (h = p), !d && p.isActive(s) && (d = p)), h && d) break;
      r = d || h;
    }
  }
  if (!r) {
    let u = tDn(n);
    const d = u.activeEditor,
      p = n.getPart(u).isChatOnlyEditorPart;
    if (d && d.typeId === iF && !sAl(d) && LXt(s)) {
      if (p) r = n.mainPart.activeGroup;else {
        for (const f of [2, 3, 0, 1]) {
          const g = n.findGroup({
            direction: f
          }, u);
          if (g && !gxt(g, s, n)) {
            r = g;
            break;
          }
        }
        if (!r) {
          const g = (i.getValue("workbench.sideBar.location") ?? Lbt) === "left" ? 2 : 3;
          r = a(u, g);
        }
      }
    } else if (gxt(u, s, n)) {
      if (p) r = n.mainPart.activeGroup;else {
        for (const f of n.getGroups(1)) if (!gxt(f, s, n)) {
          u = f;
          break;
        }
        gxt(u, s, n) ? r = n.addGroup(u, BHe(i)) : r = u;
      }
    } else r = u;
  }
  return r;
}
function LXt(t) {
  if (Pk(t)) {
    if (t.typeId === DXt || t.typeId === BV.ID) return !0;
    if (t instanceof DP) return LXt(t.original) || LXt(t.modified);
    if (t instanceof pC) return LXt(t.primary) || LXt(t.secondary);
    if (t.resource && (t.resource.scheme === Mt.file || t.resource.scheme === Mt.untitled)) return !0;
  } else {
    if ("typeId" in t && (t.typeId === DXt || t.typeId === BV.ID) || sne(t)) return !0;
    if ("resource" in t && t.resource) {
      const e = st.isUri(t.resource) ? t.resource : st.revive(t.resource);
      if (e.scheme === Mt.file || e.scheme === Mt.untitled) return !0;
    }
  }
  return !1;
}
function gxt(t, e, n) {
  if (t.isLocked) return !rAl(t, e);
  if (n.getPart(t).isChatOnlyEditorPart) {
    const r = Pk(e) ? e.typeId : void 0;
    if (!MTe(r)) return !0;
  }
  return t.activeEditor && LXt(e) && t.activeEditor.typeId === iF && !sAl(t.activeEditor) ? !rAl(t, e) : !1;
}
function MT0(t, e) {
  return t.activeEditor ? t.activeEditor.matches(e) : !1;
}
function rAl(t, e) {
  for (const n of t.editors) if (n.matches(e)) return !0;
  return !1;
}
function sAl(t) {
  if (t.typeId !== iF) return !1;
  const e = t;
  return typeof e.isSubagent == "function" ? e.isSubagent() : !1;
}
var vxt = L({
    "editorGroupFinder.js"() {
      "use strict";

      E(), ba(), Yi(), Sn(), ur(), dB(), cd(), Fle(), OV(), gct(), fU(), NXt(), Nd(), $o();
    }
  }),
  mme,
  oye = L({
    "workingCopyBackup.js"() {
      "use strict";

      E(), kt(), mme = Qn("workingCopyBackupService");
    }
  }),
  _xt,
  nDn = L({
    "workingCopy.js"() {
      "use strict";

      E(), _xt = "";
    }
  });
async function Lie(t, e, n) {
  n === void 0 && (n = !!(globalThis._VSCODE_PRODUCT_JSON ?? globalThis.vscode?.context?.configuration()?.product)?.commit);
  const i = e ? `${t}/${e}` : t;
  if (Ibs.has(i)) return Ibs.get(i);
  let r;
  if (/^\w[\w\d+.-]*:\/\//.test(i)) r = i;else {
    const l = `${OXt && n && !ih ? Vpn : rbt}/${i}`;
    r = Gp.asBrowserUri(l).toString(!0);
  }
  const s = Ung.INSTANCE.load(r);
  return Ibs.set(i, s), s;
}
function DT0(t, e) {
  const i = !!(globalThis._VSCODE_PRODUCT_JSON ?? globalThis.vscode?.context?.configuration()?.product)?.commit,
    r = OXt && i && !ih,
    s = `${t}/${e}`,
    a = `${r ? Vpn : rbt}/${s}`;
  return Gp.asBrowserUri(a).toString(!0);
}