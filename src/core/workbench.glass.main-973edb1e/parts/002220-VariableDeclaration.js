var L$,
  Cng,
  aDi = L({
    "sideBySideEditor.js"() {
      "use strict";

      E(), yC0(), Lt(), qn(), To(), cd(), OV(), kt(), jl(), Nd(), wRe(), qt(), er(), Eo(), ur(), c9e(), Ve(), L2(), RXt(), mT(), $o(), Rr(), Sn(), L$ = class extends AVe {
        constructor(t, e, n, i, r, s, o, a) {
          super(L$.ID, t, L$.VIEW_STATE_PREFERENCE_KEY, e, i, s, n, o, a), this.configurationService = r, this.onDidCreateEditors = this._register(new Ze()), this._onDidChangeSizeConstraints = this._register(new hY()), this.onDidChangeSizeConstraints = sn.any(this.onDidCreateEditors.event, this._onDidChangeSizeConstraints.event), this._onDidChangeSelection = this._register(new Ze()), this.onDidChangeSelection = this._onDidChangeSelection.event, this.primaryEditorPane = void 0, this.secondaryEditorPane = void 0, this.splitviewDisposables = this._register(new Pt()), this.editorDisposables = this._register(new Pt()), this.dimension = new ed(0, 0), this.lastFocusedSide = void 0, this.orientation = this.configurationService.getValue(L$.SIDE_BY_SIDE_LAYOUT_SETTING) === "vertical" ? D_.VERTICAL : D_.HORIZONTAL, this.registerListeners();
        }
        get minimumPrimaryWidth() {
          return this.primaryEditorPane ? this.primaryEditorPane.minimumWidth : 0;
        }
        get maximumPrimaryWidth() {
          return this.primaryEditorPane ? this.primaryEditorPane.maximumWidth : Number.POSITIVE_INFINITY;
        }
        get minimumPrimaryHeight() {
          return this.primaryEditorPane ? this.primaryEditorPane.minimumHeight : 0;
        }
        get maximumPrimaryHeight() {
          return this.primaryEditorPane ? this.primaryEditorPane.maximumHeight : Number.POSITIVE_INFINITY;
        }
        get minimumSecondaryWidth() {
          return this.secondaryEditorPane ? this.secondaryEditorPane.minimumWidth : 0;
        }
        get maximumSecondaryWidth() {
          return this.secondaryEditorPane ? this.secondaryEditorPane.maximumWidth : Number.POSITIVE_INFINITY;
        }
        get minimumSecondaryHeight() {
          return this.secondaryEditorPane ? this.secondaryEditorPane.minimumHeight : 0;
        }
        get maximumSecondaryHeight() {
          return this.secondaryEditorPane ? this.secondaryEditorPane.maximumHeight : Number.POSITIVE_INFINITY;
        }
        set minimumWidth(t) {}
        set maximumWidth(t) {}
        set minimumHeight(t) {}
        set maximumHeight(t) {}
        get minimumWidth() {
          return this.minimumPrimaryWidth + this.minimumSecondaryWidth;
        }
        get maximumWidth() {
          return this.maximumPrimaryWidth + this.maximumSecondaryWidth;
        }
        get minimumHeight() {
          return this.minimumPrimaryHeight + this.minimumSecondaryHeight;
        }
        get maximumHeight() {
          return this.maximumPrimaryHeight + this.maximumSecondaryHeight;
        }
        registerListeners() {
          this._register(this.configurationService.onDidChangeConfiguration(t => this.onConfigurationUpdated(t)));
        }
        onConfigurationUpdated(t) {
          t.affectsConfiguration(L$.SIDE_BY_SIDE_LAYOUT_SETTING) && (this.orientation = this.configurationService.getValue(L$.SIDE_BY_SIDE_LAYOUT_SETTING) === "vertical" ? D_.VERTICAL : D_.HORIZONTAL, this.splitview && this.recreateSplitview());
        }
        recreateSplitview() {
          const t = Pd(this.getContainer()),
            e = this.getSplitViewRatio();
          this.splitview && (this.splitview.el.remove(), this.splitviewDisposables.clear()), this.createSplitView(t, e), this.layout(this.dimension);
        }
        getSplitViewRatio() {
          let t;
          if (this.splitview) {
            const e = this.splitview.getViewSize(0),
              n = this.splitview.getViewSize(1);
            if (Math.abs(e - n) > 1) {
              const i = this.splitview.orientation === D_.HORIZONTAL ? this.dimension.width : this.dimension.height;
              t = e / i;
            }
          }
          return t;
        }
        createEditor(t) {
          t.classList.add("side-by-side-editor"), this.secondaryEditorContainer = wi(".side-by-side-editor-container.editor-instance"), this.primaryEditorContainer = wi(".side-by-side-editor-container.editor-instance"), this.createSplitView(t);
        }
        createSplitView(t, e) {
          this.splitview = this.splitviewDisposables.add(new kRe(t, {
            orientation: this.orientation
          })), this.splitviewDisposables.add(this.splitview.onDidSashReset(() => this.splitview?.distributeViewSizes())), this.orientation === D_.HORIZONTAL ? this.splitview.orthogonalEndSash = this._boundarySashes?.bottom : (this.splitview.orthogonalStartSash = this._boundarySashes?.left, this.splitview.orthogonalEndSash = this._boundarySashes?.right);
          let n = B8.Distribute,
            i = B8.Distribute;
          if (e) {
            const o = this.splitview.orientation === D_.HORIZONTAL ? this.dimension.width : this.dimension.height;
            n = Math.round(o * e), i = o - n, this.splitview.layout(this.orientation === D_.HORIZONTAL ? this.dimension.width : this.dimension.height);
          }
          const r = Pd(this.secondaryEditorContainer);
          this.splitview.addView({
            element: r,
            layout: o => this.layoutPane(this.secondaryEditorPane, o),
            minimumSize: this.orientation === D_.HORIZONTAL ? TMe.width : TMe.height,
            maximumSize: Number.POSITIVE_INFINITY,
            onDidChange: sn.None
          }, n);
          const s = Pd(this.primaryEditorContainer);
          this.splitview.addView({
            element: s,
            layout: o => this.layoutPane(this.primaryEditorPane, o),
            minimumSize: this.orientation === D_.HORIZONTAL ? TMe.width : TMe.height,
            maximumSize: Number.POSITIVE_INFINITY,
            onDidChange: sn.None
          }, i), this.updateStyles();
        }
        getTitle() {
          return this.input ? this.input.getName() : D(3782, null);
        }
        async setInput(t, e, n, i) {
          const r = this.input;
          await super.setInput(t, e, n, i), (!r || !t.matches(r)) && (r && this.disposeEditors(), this.createEditors(t));
          const {
            primary: s,
            secondary: o,
            viewState: a
          } = this.loadViewState(t, e, n);
          if (this.lastFocusedSide = a?.focus, typeof a?.ratio == "number" && this.splitview) {
            const l = this.splitview.orientation === D_.HORIZONTAL ? this.dimension.width : this.dimension.height;
            this.splitview.resizeView(0, Math.round(l * a.ratio));
          } else this.splitview?.distributeViewSizes();
          await Promise.all([this.secondaryEditorPane?.setInput(t.secondary, o, n, i), this.primaryEditorPane?.setInput(t.primary, s, n, i)]), typeof e?.target == "number" && (this.lastFocusedSide = e.target);
        }
        loadViewState(t, e, n) {
          const i = ST0(e?.viewState) ? e?.viewState : this.loadEditorViewState(t, n);
          let r = Object.create(null),
            s;
          return e?.target === Mm.SECONDARY ? s = {
            ...e
          } : r = {
            ...e
          }, r.viewState = i?.primary, i?.secondary && (s ? s.viewState = i?.secondary : s = {
            viewState: i.secondary
          }), {
            primary: r,
            secondary: s,
            viewState: i
          };
        }
        createEditors(t) {
          this.secondaryEditorPane = this.doCreateEditor(t.secondary, Pd(this.secondaryEditorContainer)), this.primaryEditorPane = this.doCreateEditor(t.primary, Pd(this.primaryEditorContainer)), this.layout(this.dimension), this._onDidChangeSizeConstraints.input = sn.any(sn.map(this.secondaryEditorPane.onDidChangeSizeConstraints, () => {}), sn.map(this.primaryEditorPane.onDidChangeSizeConstraints, () => {})), this.onDidCreateEditors.fire(void 0), this.editorDisposables.add(this.primaryEditorPane.onDidFocus(() => this.onDidFocusChange(Mm.PRIMARY))), this.editorDisposables.add(this.secondaryEditorPane.onDidFocus(() => this.onDidFocusChange(Mm.SECONDARY)));
        }
        doCreateEditor(t, e) {
          const n = Ui.as(Vv.EditorPane).getEditorPane(t);
          if (!n) throw new Error("No editor pane descriptor for editor found");
          const i = n.instantiate(this.instantiationService, this.group);
          return i.create(e), i.setVisible(this.isVisible()), Pui(i) && this.editorDisposables.add(i.onDidChangeSelection(r => this._onDidChangeSelection.fire(r))), this.editorDisposables.add(i), i;
        }
        onDidFocusChange(t) {
          this.lastFocusedSide = t, this._onDidChangeControl.fire();
        }
        getSelection() {
          const t = this.getLastFocusedEditorPane();
          if (Pui(t)) {
            const e = t.getSelection();
            if (e) return new Cng(e, t === this.primaryEditorPane ? Mm.PRIMARY : Mm.SECONDARY);
          }
        }
        setOptions(t) {
          super.setOptions(t), typeof t?.target == "number" && (this.lastFocusedSide = t.target), this.getLastFocusedEditorPane()?.setOptions(t);
        }
        setEditorVisible(t) {
          this.primaryEditorPane?.setVisible(t), this.secondaryEditorPane?.setVisible(t), super.setEditorVisible(t);
        }
        clearInput() {
          super.clearInput(), this.primaryEditorPane?.clearInput(), this.secondaryEditorPane?.clearInput(), this.disposeEditors();
        }
        focus() {
          super.focus(), this.getLastFocusedEditorPane()?.focus();
        }
        getLastFocusedEditorPane() {
          return this.lastFocusedSide === Mm.SECONDARY ? this.secondaryEditorPane : this.primaryEditorPane;
        }
        layout(t) {
          this.dimension = t, Pd(this.splitview).layout(this.orientation === D_.HORIZONTAL ? t.width : t.height);
        }
        setBoundarySashes(t) {
          this._boundarySashes = t, this.splitview && (this.splitview.orthogonalEndSash = t.bottom);
        }
        layoutPane(t, e) {
          t?.layout(this.orientation === D_.HORIZONTAL ? new ed(e, this.dimension.height) : new ed(this.dimension.width, e));
        }
        getControl() {
          return this.getLastFocusedEditorPane()?.getControl();
        }
        getPrimaryEditorPane() {
          return this.primaryEditorPane;
        }
        getSecondaryEditorPane() {
          return this.secondaryEditorPane;
        }
        tracksEditorViewState(t) {
          return t instanceof pC;
        }
        computeEditorViewState(t) {
          if (!this.input || !Xc(t, this.toEditorViewStateResource(this.input))) return;
          const e = this.primaryEditorPane?.getViewState(),
            n = this.secondaryEditorPane?.getViewState();
          if (!(!e || !n)) return {
            primary: e,
            secondary: n,
            focus: this.lastFocusedSide,
            ratio: this.getSplitViewRatio()
          };
        }
        toEditorViewStateResource(t) {
          let e, n;
          if (t instanceof pC && (e = t.primary.resource, n = t.secondary.resource), !(!n || !e)) return st.from({
            scheme: "sideBySide",
            path: `${Joi(n.toString())}${Joi(e.toString())}`
          });
        }
        updateStyles() {
          super.updateStyles(), this.primaryEditorContainer && (this.orientation === D_.HORIZONTAL ? (this.primaryEditorContainer.style.borderLeftWidth = "1px", this.primaryEditorContainer.style.borderLeftStyle = "solid", this.primaryEditorContainer.style.borderLeftColor = this.getColor(Vtg) ?? "", this.primaryEditorContainer.style.borderTopWidth = "0") : (this.primaryEditorContainer.style.borderTopWidth = "1px", this.primaryEditorContainer.style.borderTopStyle = "solid", this.primaryEditorContainer.style.borderTopColor = this.getColor(ztg) ?? "", this.primaryEditorContainer.style.borderLeftWidth = "0"));
        }
        dispose() {
          this.disposeEditors(), super.dispose();
        }
        disposeEditors() {
          this.editorDisposables.clear(), this.secondaryEditorPane = void 0, this.primaryEditorPane = void 0, this.lastFocusedSide = void 0, this.secondaryEditorContainer && ay(this.secondaryEditorContainer), this.primaryEditorContainer && ay(this.primaryEditorContainer);
        }
      }, L$.ID = _fh, L$.SIDE_BY_SIDE_LAYOUT_SETTING = "workbench.editor.splitInGroupLayout", L$.VIEW_STATE_PREFERENCE_KEY = "sideBySideEditorViewState", L$ = Ae([F(1, _n), F(2, Ul), F(3, yi), F(4, fi), F(5, ew), F(6, mr), F(7, wa)], L$), Cng = class Vdy {
        constructor(e, n) {
          this.selection = e, this.side = n;
        }
        compare(e) {
          return !(e instanceof Vdy) || this.side !== e.side ? 3 : this.selection.compare(e.selection);
        }
        restore(e) {
          const n = {
            ...e,
            target: this.side
          };
          return this.selection.restore(n);
        }
      };
    }
  }),
  w9e,
  mct = L({
    "editorModel.js"() {
      "use strict";

      E(), qt(), Ve(), w9e = class extends at {
        constructor() {
          super(...arguments), this._onWillDispose = this._register(new Ze()), this.onWillDispose = this._onWillDispose.event, this.resolved = !1;
        }
        async resolve() {
          this.resolved = !0;
        }
        isResolved() {
          return this.resolved;
        }
        isDisposed() {
          return this._store.isDisposed;
        }
        dispose() {
          this._onWillDispose.fire(), super.dispose();
        }
      };
    }
  }),
  RVe,
  kbs,
  hxt = L({
    "languageDetectionWorkerService.js"() {
      "use strict";

      E(), kt(), RVe = Qn("ILanguageDetectionService"), kbs = "languageDetection";
    }
  }),
  OMe,
  QMn = L({
    "textEditorModel.js"() {
      "use strict";

      E(), mct(), Vp(), Ep(), Ve(), b4(), hxt(), Xn(), Cy(), Lt(), OMe = class extends w9e {
        constructor(t, e, n, i, r) {
          super(), this.modelService = t, this.languageService = e, this.languageDetectionService = n, this.accessibilityService = i, this.textEditorModelHandle = void 0, this.modelDisposeListener = this._register(new ei()), this.autoDetectLanguageThrottler = this._register(new lW(OMe.AUTO_DETECT_LANGUAGE_THROTTLE_DELAY)), this._blockLanguageChangeListener = !1, this._languageChangeSource = void 0, r && this.handleExistingModel(r);
        }
        handleExistingModel(t) {
          const e = this.modelService.getModel(t);
          if (!e) throw new Error(`Document with resource ${t.toString(!0)} does not exist`);
          this.textEditorModelHandle = t, this.registerModelDisposeListener(e);
        }
        registerModelDisposeListener(t) {
          this.modelDisposeListener.value = t.onWillDispose(() => {
            this.textEditorModelHandle = void 0, this.dispose();
          });
        }
        get textEditorModel() {
          return this.textEditorModelHandle ? this.modelService.getModel(this.textEditorModelHandle) : null;
        }
        isReadonly() {
          return !0;
        }
        get languageChangeSource() {
          return this._languageChangeSource;
        }
        get hasLanguageSetExplicitly() {
          return typeof this._languageChangeSource == "string";
        }
        setLanguageId(t, e) {
          this._languageChangeSource = "user", this.setLanguageIdInternal(t, e);
        }
        setLanguageIdInternal(t, e) {
          if (this.isResolved() && !(!t || t === this.textEditorModel.getLanguageId())) {
            this._blockLanguageChangeListener = !0;
            try {
              this.textEditorModel.setLanguage(this.languageService.createById(t), e);
            } finally {
              this._blockLanguageChangeListener = !1;
            }
          }
        }
        installModelListeners(t) {
          const e = this._register(t.onDidChangeLanguage(n => {
            n.source === kbs || this._blockLanguageChangeListener || (this._languageChangeSource = "api", e.dispose());
          }));
        }
        getLanguageId() {
          return this.textEditorModel?.getLanguageId();
        }
        autoDetectLanguage() {
          return this.autoDetectLanguageThrottler.trigger(() => this.doAutoDetectLanguage());
        }
        async doAutoDetectLanguage() {
          if (this.hasLanguageSetExplicitly || !this.textEditorModelHandle || !this.languageDetectionService.isEnabledForLanguage(this.getLanguageId() ?? oR)) return;
          const t = await this.languageDetectionService.detectLanguage(this.textEditorModelHandle),
            e = this.getLanguageId();
          if (t && t !== e && !this.isDisposed()) {
            this.setLanguageIdInternal(t, kbs);
            const n = this.languageService.getLanguageName(t);
            this.accessibilityService.alert(D(4360, null, n ?? t));
          }
        }
        createTextEditorModel(t, e, n, i) {
          const r = this.getFirstLineText(t),
            s = this.getOrCreateLanguage(e, this.languageService, n, r);
          return this.doCreateTextEditorModel(t, s, e, i);
        }
        doCreateTextEditorModel(t, e, n, i) {
          let r = n && this.modelService.getModel(n);
          return r ? this.updateTextEditorModel(t, e.languageId) : (r = this.modelService.createModel(t, e, n, void 0, i), this.createdEditorModel = !0, this.registerModelDisposeListener(r)), this.textEditorModelHandle = r.uri, r;
        }
        getFirstLineText(t) {
          const e = t;
          return typeof e.getFirstLineText == "function" ? e.getFirstLineText(1e3) : t.getLineContent(1).substr(0, 1e3);
        }
        getOrCreateLanguage(t, e, n, i) {
          return !n || n === oR ? e.createByFilepathOrFirstLine(t ?? null, i) : e.createById(n);
        }
        updateTextEditorModel(t, e) {
          this.isResolved() && (t && this.modelService.updateModel(this.textEditorModel, t), e && e !== oR && this.textEditorModel.getLanguageId() !== e && this.textEditorModel.setLanguage(this.languageService.createById(e)));
        }
        createSnapshot() {
          return this.textEditorModel ? this.textEditorModel.createSnapshot(!0) : null;
        }
        isResolved() {
          return !!this.textEditorModelHandle;
        }
        dispose() {
          this.modelDisposeListener.dispose(), this.textEditorModelHandle && this.createdEditorModel && this.modelService.destroyModel(this.textEditorModelHandle), this.textEditorModelHandle = void 0, this.createdEditorModel = !1, super.dispose();
        }
      }, OMe.AUTO_DETECT_LANGUAGE_THROTTLE_DELAY = 600, OMe = Ae([F(0, ld), F(1, Dh), F(2, RVe), F(3, Q1)], OMe);
    }
  }),
  Kxl,
  Tng = L({
    "diffEditorModel.js"() {
      "use strict";

      E(), mct(), Kxl = class extends w9e {
        get originalModel() {
          return this._originalModel;
        }
        get modifiedModel() {
          return this._modifiedModel;
        }
        constructor(t, e) {
          super(), this._originalModel = t, this._modifiedModel = e;
        }
        async resolve() {
          await Promise.all([this._originalModel?.resolve(), this._modifiedModel?.resolve()]);
        }
        isResolved() {
          return !!(this._originalModel?.isResolved() && this._modifiedModel?.isResolved());
        }
        dispose() {
          super.dispose();
        }
      };
    }
  }),
  Yxl,
  Eng = L({
    "textDiffEditorModel.js"() {
      "use strict";

      E(), Tng(), Yxl = class extends Kxl {
        constructor(t, e) {
          super(t, e), this._textDiffEditorModel = void 0, this._originalModel = t, this._modifiedModel = e, this.updateTextDiffEditorModel();
        }
        get originalModel() {
          return this._originalModel;
        }
        get modifiedModel() {
          return this._modifiedModel;
        }
        get textDiffEditorModel() {
          return this._textDiffEditorModel;
        }
        async resolve() {
          await super.resolve(), this.updateTextDiffEditorModel();
        }
        updateTextDiffEditorModel() {
          this.originalModel?.isResolved() && this.modifiedModel?.isResolved() && (this._textDiffEditorModel ? (this._textDiffEditorModel.original = this.originalModel.textEditorModel, this._textDiffEditorModel.modified = this.modifiedModel.textEditorModel) : this._textDiffEditorModel = {
            original: this.originalModel.textEditorModel,
            modified: this.modifiedModel.textEditorModel
          });
        }
        isResolved() {
          return !!this._textDiffEditorModel;
        }
        isReadonly() {
          return !!this.modifiedModel && this.modifiedModel.isReadonly();
        }
        dispose() {
          this._textDiffEditorModel = void 0, super.dispose();
        }
      };
    }
  }),
  DP,
  Ing,
  Fle = L({
    "diffEditorInput.js"() {
      "use strict";

      E(), Lt(), OV(), cd(), QMn(), Tng(), Eng(), $o(), jx(), dB(), DP = class extends pC {
        constructor(t, e, n, i, r, s) {
          super(t, e, n, i, s), this.original = n, this.modified = i, this.forceOpenAsBinary = r, this.cachedModel = void 0, this.labels = this.computeLabels();
        }
        get typeId() {
          return DP.ID;
        }
        get editorId() {
          return this.modified.editorId === this.original.editorId ? this.modified.editorId : void 0;
        }
        get capabilities() {
          let t = super.capabilities;
          return this.labels.forceDescription && (t |= 64), t;
        }
        computeLabels() {
          let t,
            e = !1;
          if (this.preferredName) t = this.preferredName;else {
            const c = this.original.getName(),
              u = this.modified.getName();
            t = D(4358, null, c, u), e = c === u;
          }
          let n, i, r;
          if (this.preferredDescription) n = this.preferredDescription, i = this.preferredDescription, r = this.preferredDescription;else {
            n = this.computeLabel(this.original.getDescription(0), this.modified.getDescription(0)), r = this.computeLabel(this.original.getDescription(2), this.modified.getDescription(2));
            const c = this.original.getDescription(1),
              u = this.modified.getDescription(1);
            if (typeof c == "string" && typeof u == "string" && (c || u)) {
              const [d, h] = bUa([c, u]);
              i = this.computeLabel(d, h);
            }
          }
          let s = this.computeLabel(this.original.getTitle(0) ?? this.original.getName(), this.modified.getTitle(0) ?? this.modified.getName(), " \u2194 "),
            o = this.computeLabel(this.original.getTitle(1) ?? this.original.getName(), this.modified.getTitle(1) ?? this.modified.getName(), " \u2194 "),
            a = this.computeLabel(this.original.getTitle(2) ?? this.original.getName(), this.modified.getTitle(2) ?? this.modified.getName(), " \u2194 ");
          const l = this.getPreferredTitle();
          return l && (s = `${l} (${s})`, o = `${l} (${o})`, a = `${l} (${a})`), {
            name: t,
            shortDescription: n,
            mediumDescription: i,
            longDescription: r,
            forceDescription: e,
            shortTitle: s,
            mediumTitle: o,
            longTitle: a
          };
        }
        computeLabel(t, e, n = " - ") {
          if (!(!t || !e)) return t === e ? e : `${t}${n}${e}`;
        }
        getName() {
          return this.labels.name;
        }
        getDescription(t = 1) {
          switch (t) {
            case 0:
              return this.labels.shortDescription;
            case 2:
              return this.labels.longDescription;
            case 1:
            default:
              return this.labels.mediumDescription;
          }
        }
        getTitle(t) {
          switch (t) {
            case 0:
              return this.labels.shortTitle;
            case 2:
              return this.labels.longTitle;
            default:
            case 1:
              return this.labels.mediumTitle;
          }
        }
        async resolve() {
          const t = await this.createModel();
          return this.cachedModel?.dispose(), this.cachedModel = t, this.cachedModel;
        }
        prefersEditorPane(t) {
          return this.forceOpenAsBinary ? t.find(e => e.typeId === Kna) : t.find(e => e.typeId === gMr);
        }
        async createModel() {
          const [t, e] = await Promise.all([this.original.resolve(), this.modified.resolve()]);
          return e instanceof OMe && t instanceof OMe ? new Yxl(t, e) : new Kxl(Wmh(t) ? t : void 0, Wmh(e) ? e : void 0);
        }
        toUntyped(t) {
          const e = super.toUntyped(t);
          if (e) return {
            ...e,
            modified: e.primary,
            original: e.secondary
          };
        }
        matches(t) {
          return this === t ? !0 : t instanceof DP ? this.modified.matches(t.modified) && this.original.matches(t.original) && t.forceOpenAsBinary === this.forceOpenAsBinary : sne(t) ? this.modified.matches(t.modified) && this.original.matches(t.original) : !1;
        }
        dispose() {
          this.cachedModel && (this.cachedModel.dispose(), this.cachedModel = void 0), super.dispose();
        }
      }, DP.ID = "workbench.editors.diffEditorInput", DP = Ae([F(5, mr)], DP), Ing = class extends aTl {
        createEditorInput(t, e, n, i, r) {
          return t.createInstance(DP, e, n, i, r, void 0);
        }
      };
    }
  });
function PVe(t, e, n) {
  let i = !1;
  const r = kT0(t);
  if (Mui(r) && (e.restoreViewState(r), i = !0), t.selection) {
    const s = {
      startLineNumber: t.selection.startLineNumber,
      startColumn: t.selection.startColumn,
      endLineNumber: t.selection.endLineNumber ?? t.selection.startLineNumber,
      endColumn: t.selection.endColumn ?? t.selection.startColumn
    };
    e.setSelection(s, t.selectionSource ?? "code.navigation"), t.selectionRevealType === 2 ? e.revealRangeNearTop(s, n) : t.selectionRevealType === 3 ? e.revealRangeNearTopIfOutsideViewport(s, n) : t.selectionRevealType === 1 ? e.revealRangeInCenterIfOutsideViewport(s, n) : e.revealRangeInCenter(s, n), i = !0;
  }
  return i;
}
function kT0(t) {
  if (!t.selection || !t.viewState) return t.viewState;
  const e = t.viewState;
  if (e.modified) return e.modified.cursorState = [], e;
  const n = t.viewState;
  return n.cursorState && (n.cursorState = []), n;
}
var pxt = L({
  "editorOptions.js"() {
    "use strict";

    E(), cd();
  }
});
function Xxl(t) {
  return {
    ...t,
    override: lT.id,
    pinned: !0
  };
}