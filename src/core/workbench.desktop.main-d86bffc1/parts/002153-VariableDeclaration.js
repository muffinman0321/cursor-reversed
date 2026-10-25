var y9,
  Prp,
  E8n = W({
    "sideBySideEditor.js"() {
      "use strict";

      I(), fV_(), ut(), Jt(), pr(), Nc(), j8(), nt(), us(), Gc(), I$(), Ct(), Vn(), Ir(), Sn(), HEe(), we(), My(), AEt(), L_(), $i(), Ui(), Qt(), y9 = class extends T2e {
        constructor(e, t, n, i, r, s, o, a) {
          super(y9.ID, e, y9.VIEW_STATE_PREFERENCE_KEY, t, i, s, n, o, a), this.configurationService = r, this.onDidCreateEditors = this._register(new be()), this._onDidChangeSizeConstraints = this._register(new v6()), this.onDidChangeSizeConstraints = It.any(this.onDidCreateEditors.event, this._onDidChangeSizeConstraints.event), this._onDidChangeSelection = this._register(new be()), this.onDidChangeSelection = this._onDidChangeSelection.event, this.primaryEditorPane = void 0, this.secondaryEditorPane = void 0, this.splitviewDisposables = this._register(new We()), this.editorDisposables = this._register(new We()), this.dimension = new Pc(0, 0), this.lastFocusedSide = void 0, this.orientation = this.configurationService.getValue(y9.SIDE_BY_SIDE_LAYOUT_SETTING) === "vertical" ? Ap.VERTICAL : Ap.HORIZONTAL, this.registerListeners();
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
        set minimumWidth(e) {}
        set maximumWidth(e) {}
        set minimumHeight(e) {}
        set maximumHeight(e) {}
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
          this._register(this.configurationService.onDidChangeConfiguration(e => this.onConfigurationUpdated(e)));
        }
        onConfigurationUpdated(e) {
          e.affectsConfiguration(y9.SIDE_BY_SIDE_LAYOUT_SETTING) && (this.orientation = this.configurationService.getValue(y9.SIDE_BY_SIDE_LAYOUT_SETTING) === "vertical" ? Ap.VERTICAL : Ap.HORIZONTAL, this.splitview && this.recreateSplitview());
        }
        recreateSplitview() {
          const e = al(this.getContainer()),
            t = this.getSplitViewRatio();
          this.splitview && (this.splitview.el.remove(), this.splitviewDisposables.clear()), this.createSplitView(e, t), this.layout(this.dimension);
        }
        getSplitViewRatio() {
          let e;
          if (this.splitview) {
            const t = this.splitview.getViewSize(0),
              n = this.splitview.getViewSize(1);
            if (Math.abs(t - n) > 1) {
              const i = this.splitview.orientation === Ap.HORIZONTAL ? this.dimension.width : this.dimension.height;
              e = t / i;
            }
          }
          return e;
        }
        createEditor(e) {
          e.classList.add("side-by-side-editor"), this.secondaryEditorContainer = ze(".side-by-side-editor-container.editor-instance"), this.primaryEditorContainer = ze(".side-by-side-editor-container.editor-instance"), this.createSplitView(e);
        }
        createSplitView(e, t) {
          this.splitview = this.splitviewDisposables.add(new $V(e, {
            orientation: this.orientation
          })), this.splitviewDisposables.add(this.splitview.onDidSashReset(() => this.splitview?.distributeViewSizes())), this.orientation === Ap.HORIZONTAL ? this.splitview.orthogonalEndSash = this._boundarySashes?.bottom : (this.splitview.orthogonalStartSash = this._boundarySashes?.left, this.splitview.orthogonalEndSash = this._boundarySashes?.right);
          let n = _R.Distribute,
            i = _R.Distribute;
          if (t) {
            const o = this.splitview.orientation === Ap.HORIZONTAL ? this.dimension.width : this.dimension.height;
            n = Math.round(o * t), i = o - n, this.splitview.layout(this.orientation === Ap.HORIZONTAL ? this.dimension.width : this.dimension.height);
          }
          const r = al(this.secondaryEditorContainer);
          this.splitview.addView({
            element: r,
            layout: o => this.layoutPane(this.secondaryEditorPane, o),
            minimumSize: this.orientation === Ap.HORIZONTAL ? Aye.width : Aye.height,
            maximumSize: Number.POSITIVE_INFINITY,
            onDidChange: It.None
          }, n);
          const s = al(this.primaryEditorContainer);
          this.splitview.addView({
            element: s,
            layout: o => this.layoutPane(this.primaryEditorPane, o),
            minimumSize: this.orientation === Ap.HORIZONTAL ? Aye.width : Aye.height,
            maximumSize: Number.POSITIVE_INFINITY,
            onDidChange: It.None
          }, i), this.updateStyles();
        }
        getTitle() {
          return this.input ? this.input.getName() : k(3782, null);
        }
        async setInput(e, t, n, i) {
          const r = this.input;
          await super.setInput(e, t, n, i), (!r || !e.matches(r)) && (r && this.disposeEditors(), this.createEditors(e));
          const {
            primary: s,
            secondary: o,
            viewState: a
          } = this.loadViewState(e, t, n);
          if (this.lastFocusedSide = a?.focus, typeof a?.ratio == "number" && this.splitview) {
            const c = this.splitview.orientation === Ap.HORIZONTAL ? this.dimension.width : this.dimension.height;
            this.splitview.resizeView(0, Math.round(c * a.ratio));
          } else this.splitview?.distributeViewSizes();
          await Promise.all([this.secondaryEditorPane?.setInput(e.secondary, o, n, i), this.primaryEditorPane?.setInput(e.primary, s, n, i)]), typeof t?.target == "number" && (this.lastFocusedSide = t.target);
        }
        loadViewState(e, t, n) {
          const i = lq_(t?.viewState) ? t?.viewState : this.loadEditorViewState(e, n);
          let r = Object.create(null),
            s;
          return t?.target === Qd.SECONDARY ? s = {
            ...t
          } : r = {
            ...t
          }, r.viewState = i?.primary, i?.secondary && (s ? s.viewState = i?.secondary : s = {
            viewState: i.secondary
          }), {
            primary: r,
            secondary: s,
            viewState: i
          };
        }
        createEditors(e) {
          this.secondaryEditorPane = this.doCreateEditor(e.secondary, al(this.secondaryEditorContainer)), this.primaryEditorPane = this.doCreateEditor(e.primary, al(this.primaryEditorContainer)), this.layout(this.dimension), this._onDidChangeSizeConstraints.input = It.any(It.map(this.secondaryEditorPane.onDidChangeSizeConstraints, () => {}), It.map(this.primaryEditorPane.onDidChangeSizeConstraints, () => {})), this.onDidCreateEditors.fire(void 0), this.editorDisposables.add(this.primaryEditorPane.onDidFocus(() => this.onDidFocusChange(Qd.PRIMARY))), this.editorDisposables.add(this.secondaryEditorPane.onDidFocus(() => this.onDidFocusChange(Qd.SECONDARY)));
        }
        doCreateEditor(e, t) {
          const n = yn.as(Bh.EditorPane).getEditorPane(e);
          if (!n) throw new Error("No editor pane descriptor for editor found");
          const i = n.instantiate(this.instantiationService, this.group);
          return i.create(t), i.setVisible(this.isVisible()), Zwn(i) && this.editorDisposables.add(i.onDidChangeSelection(r => this._onDidChangeSelection.fire(r))), this.editorDisposables.add(i), i;
        }
        onDidFocusChange(e) {
          this.lastFocusedSide = e, this._onDidChangeControl.fire();
        }
        getSelection() {
          const e = this.getLastFocusedEditorPane();
          if (Zwn(e)) {
            const t = e.getSelection();
            if (t) return new Prp(t, e === this.primaryEditorPane ? Qd.PRIMARY : Qd.SECONDARY);
          }
        }
        setOptions(e) {
          super.setOptions(e), typeof e?.target == "number" && (this.lastFocusedSide = e.target), this.getLastFocusedEditorPane()?.setOptions(e);
        }
        setEditorVisible(e) {
          this.primaryEditorPane?.setVisible(e), this.secondaryEditorPane?.setVisible(e), super.setEditorVisible(e);
        }
        clearInput() {
          super.clearInput(), this.primaryEditorPane?.clearInput(), this.secondaryEditorPane?.clearInput(), this.disposeEditors();
        }
        focus() {
          super.focus(), this.getLastFocusedEditorPane()?.focus();
        }
        getLastFocusedEditorPane() {
          return this.lastFocusedSide === Qd.SECONDARY ? this.secondaryEditorPane : this.primaryEditorPane;
        }
        layout(e) {
          this.dimension = e, al(this.splitview).layout(this.orientation === Ap.HORIZONTAL ? e.width : e.height);
        }
        setBoundarySashes(e) {
          this._boundarySashes = e, this.splitview && (this.splitview.orthogonalEndSash = e.bottom);
        }
        layoutPane(e, t) {
          e?.layout(this.orientation === Ap.HORIZONTAL ? new Pc(t, this.dimension.height) : new Pc(this.dimension.width, t));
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
        tracksEditorViewState(e) {
          return e instanceof wk;
        }
        computeEditorViewState(e) {
          if (!this.input || !xc(e, this.toEditorViewStateResource(this.input))) return;
          const t = this.primaryEditorPane?.getViewState(),
            n = this.secondaryEditorPane?.getViewState();
          if (!(!t || !n)) return {
            primary: t,
            secondary: n,
            focus: this.lastFocusedSide,
            ratio: this.getSplitViewRatio()
          };
        }
        toEditorViewStateResource(e) {
          let t, n;
          if (e instanceof wk && (t = e.primary.resource, n = e.secondary.resource), !(!n || !t)) return Ae.from({
            scheme: "sideBySide",
            path: `${K_n(n.toString())}${K_n(t.toString())}`
          });
        }
        updateStyles() {
          super.updateStyles(), this.primaryEditorContainer && (this.orientation === Ap.HORIZONTAL ? (this.primaryEditorContainer.style.borderLeftWidth = "1px", this.primaryEditorContainer.style.borderLeftStyle = "solid", this.primaryEditorContainer.style.borderLeftColor = this.getColor(Zip) ?? "", this.primaryEditorContainer.style.borderTopWidth = "0") : (this.primaryEditorContainer.style.borderTopWidth = "1px", this.primaryEditorContainer.style.borderTopStyle = "solid", this.primaryEditorContainer.style.borderTopColor = this.getColor(Xip) ?? "", this.primaryEditorContainer.style.borderLeftWidth = "0"));
        }
        dispose() {
          this.disposeEditors(), super.dispose();
        }
        disposeEditors() {
          this.editorDisposables.clear(), this.secondaryEditorPane = void 0, this.primaryEditorPane = void 0, this.lastFocusedSide = void 0, this.secondaryEditorContainer && Hd(this.secondaryEditorContainer), this.primaryEditorContainer && Hd(this.primaryEditorContainer);
        }
      }, y9.ID = Jul, y9.SIDE_BY_SIDE_LAYOUT_SETTING = "workbench.editor.splitInGroupLayout", y9.VIEW_STATE_PREFERENCE_KEY = "sideBySideEditorViewState", y9 = re([C(1, wt), C(2, Gr), C(3, _n), C(4, qt), C(5, Fv), C(6, hn), C(7, ys)], y9), Prp = class gZm {
        constructor(t, n) {
          this.selection = t, this.side = n;
        }
        compare(t) {
          return !(t instanceof gZm) || this.side !== t.side ? 3 : this.selection.compare(t.selection);
        }
        restore(t) {
          const n = {
            ...t,
            target: this.side
          };
          return this.selection.restore(n);
        }
      };
    }
  }),
  xpe,
  YEe = W({
    "editorModel.js"() {
      "use strict";

      I(), Ct(), we(), xpe = class extends Ee {
        constructor() {
          super(...arguments), this._onWillDispose = this._register(new be()), this.onWillDispose = this._onWillDispose.event, this.resolved = !1;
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
  Ape,
  Eur,
  E2e = W({
    "languageDetectionWorkerService.js"() {
      "use strict";

      I(), nt(), Ape = vn("ILanguageDetectionService"), Eur = "languageDetection";
    }
  }),
  Lye,
  UXt = W({
    "textEditorModel.js"() {
      "use strict";

      I(), YEe(), El(), Gl(), we(), jT(), E2e(), gn(), Hp(), ut(), Lye = class extends xpe {
        constructor(e, t, n, i, r) {
          super(), this.modelService = e, this.languageService = t, this.languageDetectionService = n, this.accessibilityService = i, this.textEditorModelHandle = void 0, this.modelDisposeListener = this._register(new on()), this.autoDetectLanguageThrottler = this._register(new qO(Lye.AUTO_DETECT_LANGUAGE_THROTTLE_DELAY)), this._blockLanguageChangeListener = !1, this._languageChangeSource = void 0, r && this.handleExistingModel(r);
        }
        handleExistingModel(e) {
          const t = this.modelService.getModel(e);
          if (!t) throw new Error(`Document with resource ${e.toString(!0)} does not exist`);
          this.textEditorModelHandle = e, this.registerModelDisposeListener(t);
        }
        registerModelDisposeListener(e) {
          this.modelDisposeListener.value = e.onWillDispose(() => {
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
        setLanguageId(e, t) {
          this._languageChangeSource = "user", this.setLanguageIdInternal(e, t);
        }
        setLanguageIdInternal(e, t) {
          if (this.isResolved() && !(!e || e === this.textEditorModel.getLanguageId())) {
            this._blockLanguageChangeListener = !0;
            try {
              this.textEditorModel.setLanguage(this.languageService.createById(e), t);
            } finally {
              this._blockLanguageChangeListener = !1;
            }
          }
        }
        installModelListeners(e) {
          const t = this._register(e.onDidChangeLanguage(n => {
            n.source === Eur || this._blockLanguageChangeListener || (this._languageChangeSource = "api", t.dispose());
          }));
        }
        getLanguageId() {
          return this.textEditorModel?.getLanguageId();
        }
        autoDetectLanguage() {
          return this.autoDetectLanguageThrottler.trigger(() => this.doAutoDetectLanguage());
        }
        async doAutoDetectLanguage() {
          if (this.hasLanguageSetExplicitly || !this.textEditorModelHandle || !this.languageDetectionService.isEnabledForLanguage(this.getLanguageId() ?? ky)) return;
          const e = await this.languageDetectionService.detectLanguage(this.textEditorModelHandle),
            t = this.getLanguageId();
          if (e && e !== t && !this.isDisposed()) {
            this.setLanguageIdInternal(e, Eur);
            const n = this.languageService.getLanguageName(e);
            this.accessibilityService.alert(k(4360, null, n ?? e));
          }
        }
        createTextEditorModel(e, t, n, i) {
          const r = this.getFirstLineText(e),
            s = this.getOrCreateLanguage(t, this.languageService, n, r);
          return this.doCreateTextEditorModel(e, s, t, i);
        }
        doCreateTextEditorModel(e, t, n, i) {
          let r = n && this.modelService.getModel(n);
          return r ? this.updateTextEditorModel(e, t.languageId) : (r = this.modelService.createModel(e, t, n, void 0, i), this.createdEditorModel = !0, this.registerModelDisposeListener(r)), this.textEditorModelHandle = r.uri, r;
        }
        getFirstLineText(e) {
          const t = e;
          return typeof t.getFirstLineText == "function" ? t.getFirstLineText(1e3) : e.getLineContent(1).substr(0, 1e3);
        }
        getOrCreateLanguage(e, t, n, i) {
          return !n || n === ky ? t.createByFilepathOrFirstLine(e ?? null, i) : t.createById(n);
        }
        updateTextEditorModel(e, t) {
          this.isResolved() && (e && this.modelService.updateModel(this.textEditorModel, e), t && t !== ky && this.textEditorModel.getLanguageId() !== t && this.textEditorModel.setLanguage(this.languageService.createById(t)));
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
      }, Lye.AUTO_DETECT_LANGUAGE_THROTTLE_DELAY = 600, Lye = re([C(0, yc), C(1, gc), C(2, Ape), C(3, Cm)], Lye);
    }
  }),
  e4o,
  Lrp = W({
    "diffEditorModel.js"() {
      "use strict";

      I(), YEe(), e4o = class extends xpe {
        get originalModel() {
          return this._originalModel;
        }
        get modifiedModel() {
          return this._modifiedModel;
        }
        constructor(e, t) {
          super(), this._originalModel = e, this._modifiedModel = t;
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
  t4o,
  Nrp = W({
    "textDiffEditorModel.js"() {
      "use strict";

      I(), Lrp(), t4o = class extends e4o {
        constructor(e, t) {
          super(e, t), this._textDiffEditorModel = void 0, this._originalModel = e, this._modifiedModel = t, this.updateTextDiffEditorModel();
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
  rI,
  Orp,
  Rz = W({
    "diffEditorInput.js"() {
      "use strict";

      I(), ut(), j8(), Nc(), UXt(), Lrp(), Nrp(), $i(), aT(), xD(), rI = class extends wk {
        constructor(e, t, n, i, r, s) {
          super(e, t, n, i, s), this.original = n, this.modified = i, this.forceOpenAsBinary = r, this.cachedModel = void 0, this.labels = this.computeLabels();
        }
        get typeId() {
          return rI.ID;
        }
        get editorId() {
          return this.modified.editorId === this.original.editorId ? this.modified.editorId : void 0;
        }
        get capabilities() {
          let e = super.capabilities;
          return this.labels.forceDescription && (e |= 64), e;
        }
        computeLabels() {
          let e,
            t = !1;
          if (this.preferredName) e = this.preferredName;else {
            const l = this.original.getName(),
              u = this.modified.getName();
            e = k(4358, null, l, u), t = l === u;
          }
          let n, i, r;
          if (this.preferredDescription) n = this.preferredDescription, i = this.preferredDescription, r = this.preferredDescription;else {
            n = this.computeLabel(this.original.getDescription(0), this.modified.getDescription(0)), r = this.computeLabel(this.original.getDescription(2), this.modified.getDescription(2));
            const l = this.original.getDescription(1),
              u = this.modified.getDescription(1);
            if (typeof l == "string" && typeof u == "string" && (l || u)) {
              const [h, p] = FXs([l, u]);
              i = this.computeLabel(h, p);
            }
          }
          let s = this.computeLabel(this.original.getTitle(0) ?? this.original.getName(), this.modified.getTitle(0) ?? this.modified.getName(), " \u2194 "),
            o = this.computeLabel(this.original.getTitle(1) ?? this.original.getName(), this.modified.getTitle(1) ?? this.modified.getName(), " \u2194 "),
            a = this.computeLabel(this.original.getTitle(2) ?? this.original.getName(), this.modified.getTitle(2) ?? this.modified.getName(), " \u2194 ");
          const c = this.getPreferredTitle();
          return c && (s = `${c} (${s})`, o = `${c} (${o})`, a = `${c} (${a})`), {
            name: e,
            shortDescription: n,
            mediumDescription: i,
            longDescription: r,
            forceDescription: t,
            shortTitle: s,
            mediumTitle: o,
            longTitle: a
          };
        }
        computeLabel(e, t, n = " - ") {
          if (!(!e || !t)) return e === t ? t : `${e}${n}${t}`;
        }
        getName() {
          return this.labels.name;
        }
        getDescription(e = 1) {
          switch (e) {
            case 0:
              return this.labels.shortDescription;
            case 2:
              return this.labels.longDescription;
            case 1:
            default:
              return this.labels.mediumDescription;
          }
        }
        getTitle(e) {
          switch (e) {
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
          const e = await this.createModel();
          return this.cachedModel?.dispose(), this.cachedModel = e, this.cachedModel;
        }
        prefersEditorPane(e) {
          return this.forceOpenAsBinary ? e.find(t => t.typeId === Ugs) : e.find(t => t.typeId === HEi);
        }
        async createModel() {
          const [e, t] = await Promise.all([this.original.resolve(), this.modified.resolve()]);
          return t instanceof Lye && e instanceof Lye ? new t4o(e, t) : new e4o(wal(e) ? e : void 0, wal(t) ? t : void 0);
        }
        toUntyped(e) {
          const t = super.toUntyped(e);
          if (t) return {
            ...t,
            modified: t.primary,
            original: t.secondary
          };
        }
        matches(e) {
          return this === e ? !0 : e instanceof rI ? this.modified.matches(e.modified) && this.original.matches(e.original) && e.forceOpenAsBinary === this.forceOpenAsBinary : VV(e) ? this.modified.matches(e.modified) && this.original.matches(e.original) : !1;
        }
        dispose() {
          this.cachedModel && (this.cachedModel.dispose(), this.cachedModel = void 0), super.dispose();
        }
      }, rI.ID = "workbench.editors.diffEditorInput", rI = re([C(5, hn)], rI), Orp = class extends w5o {
        createEditorInput(e, t, n, i, r) {
          return e.createInstance(rI, t, n, i, r, void 0);
        }
      };
    }
  });
function lHe(e, t, n) {
  let i = !1;
  const r = uq_(e);
  if (Qwn(r) && (t.restoreViewState(r), i = !0), e.selection) {
    const s = {
      startLineNumber: e.selection.startLineNumber,
      startColumn: e.selection.startColumn,
      endLineNumber: e.selection.endLineNumber ?? e.selection.startLineNumber,
      endColumn: e.selection.endColumn ?? e.selection.startColumn
    };
    t.setSelection(s, e.selectionSource ?? "code.navigation"), e.selectionRevealType === 2 ? t.revealRangeNearTop(s, n) : e.selectionRevealType === 3 ? t.revealRangeNearTopIfOutsideViewport(s, n) : e.selectionRevealType === 1 ? t.revealRangeInCenterIfOutsideViewport(s, n) : t.revealRangeInCenter(s, n), i = !0;
  }
  return i;
}
function uq_(e) {
  if (!e.selection || !e.viewState) return e.viewState;
  const t = e.viewState;
  if (t.modified) return t.modified.cursorState = [], t;
  const n = e.viewState;
  return n.cursorState && (n.cursorState = []), n;
}
var REt = W({
  "editorOptions.js"() {
    "use strict";

    I(), Nc();
  }
});
function Iur(e) {
  return {
    ...e,
    override: yS.id,
    pinned: !0
  };
}