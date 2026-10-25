var Ewk = class {
    constructor(e, t) {
      this.overflowWidgetsDomNode = e, this.configurationService = t, this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this.defaultInputFontFamily = m5t, this._disposables = new We();
      const n = It.filter(this.configurationService.onDidChangeConfiguration, i => i.affectsConfiguration("editor.accessibilitySupport") || i.affectsConfiguration("editor.cursorBlinking") || i.affectsConfiguration("editor.cursorStyle") || i.affectsConfiguration("editor.cursorWidth") || i.affectsConfiguration("editor.emptySelectionClipboard") || i.affectsConfiguration("editor.fontFamily") || i.affectsConfiguration("editor.rulers") || i.affectsConfiguration("editor.wordWrap") || i.affectsConfiguration("scm.inputFontFamily") || i.affectsConfiguration("scm.inputFontSize"), this._disposables);
      this._disposables.add(n(() => this._onDidChange.fire()));
    }
    getEditorConstructionOptions() {
      return {
        ...TRt(this.configurationService),
        ...this.getEditorOptions(),
        dragAndDrop: !0,
        dropIntoEditor: {
          enabled: !0
        },
        formatOnType: !0,
        lineDecorationsWidth: 6,
        overflowWidgetsDomNode: this.overflowWidgetsDomNode,
        padding: {
          top: 2,
          bottom: 2
        },
        quickSuggestions: !1,
        renderWhitespace: "none",
        scrollbar: {
          alwaysConsumeMouseWheel: !1,
          vertical: "hidden"
        },
        wrappingIndent: "none",
        wrappingStrategy: "advanced"
      };
    }
    getEditorOptions() {
      const e = this._getEditorFontFamily(),
        t = this._getEditorFontSize(),
        n = this._getEditorLineHeight(t),
        i = this.configurationService.getValue("editor.accessibilitySupport"),
        r = this.configurationService.getValue("editor.cursorBlinking"),
        s = this.configurationService.getValue("editor.cursorStyle"),
        o = this.configurationService.getValue("editor.cursorWidth") ?? 1,
        a = this.configurationService.getValue("editor.emptySelectionClipboard") === !0;
      return {
        ...this._getEditorLanguageConfiguration(),
        accessibilitySupport: i,
        cursorBlinking: r,
        cursorStyle: s,
        cursorWidth: o,
        fontFamily: e,
        fontSize: t,
        lineHeight: n,
        emptySelectionClipboard: a
      };
    }
    _getEditorFontFamily() {
      const e = this.configurationService.getValue("scm.inputFontFamily").trim();
      return e.toLowerCase() === "editor" ? this.configurationService.getValue("editor.fontFamily").trim() : e.length !== 0 && e.toLowerCase() !== "default" ? e : this.defaultInputFontFamily;
    }
    _getEditorFontSize() {
      return this.configurationService.getValue("scm.inputFontSize");
    }
    _getEditorLanguageConfiguration() {
      const e = this.configurationService.inspect("editor.rulers", {
          overrideIdentifier: "scminput"
        }),
        t = e.overrideIdentifiers?.includes("scminput") ? xY.rulers.validate(e.value) : [],
        n = this.configurationService.inspect("editor.wordWrap", {
          overrideIdentifier: "scminput"
        }),
        i = n.overrideIdentifiers?.includes("scminput") ? xY.wordWrap.validate(n.value) : "on";
      return {
        rulers: t,
        wordWrap: i
      };
    }
    _getEditorLineHeight(e) {
      return Math.round(e * 1.5);
    }
    dispose() {
      this._disposables.dispose();
    }
  },
  YZn = class {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      this.outerLayout = n, this.modelService = r, this.keybindingService = s, this.configurationService = o, this.instantiationService = a, this.scmViewService = c, this.contextViewService = l, this.openerService = u, this.accessibilityService = h, this.disposables = new We(), this.repositoryDisposables = new We(), this.validationHasFocus = !1, this.lastLayoutWasTrash = !1, this.shouldFocusAfterLayout = !1, this.element = Ze(e, ze(".scm-editor")), this.editorContainer = Ze(this.element, ze(".scm-editor-container")), this.toolbarContainer = Ze(this.element, ze(".scm-editor-toolbar")), this.contextKeyService = i.createScoped(this.element), this.repositoryIdContextKey = this.contextKeyService.createKey("scmRepository", void 0), this.inputEditorOptions = new Ewk(t, this.configurationService), this.disposables.add(this.inputEditorOptions.onDidChange(this.onDidChangeEditorOptions, this)), this.disposables.add(this.inputEditorOptions);
      const p = {
          contributions: YC.getSomeEditorContributions([J8.ID, Ive.ID, xH.ID, CL.ID, Aqo.ID, AH.ID, Xae.ID, TQt.ID, FI.ID, Tae.ID, F1.ID, XHe.ID, zpe.ID, y2.ID, ofr.ID, bWe, Ew.ID, pP.ID]),
          isSimpleWidget: !0
        },
        g = new wy([Tn, this.contextKeyService]),
        f = a.createChild(g, this.disposables),
        v = this.inputEditorOptions.getEditorConstructionOptions();
      this.inputEditor = f.createInstance(Ow, this.editorContainer, v, p), this.disposables.add(this.inputEditor), this.disposables.add(this.inputEditor.onDidFocusEditorText(() => {
        this.input?.repository && this.scmViewService.focus(this.input.repository), this.element.classList.add("synthetic-focus"), this.renderValidation();
      })), this.disposables.add(this.inputEditor.onDidBlurEditorText(() => {
        this.element.classList.remove("synthetic-focus"), setTimeout(() => {
          (!this.validation || !this.validationHasFocus) && this.clearValidation();
        }, 0);
      })), this.disposables.add(this.inputEditor.onDidBlurEditorWidget(() => {
        CL.get(this.inputEditor)?.clearWidgets(), AH.get(this.inputEditor)?.clearWidgets();
      }));
      const b = this.contextKeyService.createKey("scmInputIsInFirstPosition", !1),
        y = this.contextKeyService.createKey("scmInputIsInLastPosition", !1);
      this.disposables.add(this.inputEditor.onDidChangeCursorPosition(({
        position: w
      }) => {
        const E = this.inputEditor._getViewModel(),
          x = E.getLineCount(),
          A = E.getLineLength(x) + 1,
          M = E.coordinatesConverter.convertModelPositionToViewPosition(w);
        b.set(M.lineNumber === 1 && M.column === 1), y.set(M.lineNumber === x && M.column === A);
      })), this.disposables.add(this.inputEditor.onDidScrollChange(w => {
        this.toolbarContainer.classList.toggle("scroll-decoration", w.scrollTop > 0);
      })), It.filter(this.configurationService.onDidChangeConfiguration, w => w.affectsConfiguration("scm.showInputActionButton"))(() => this.layout(), this, this.disposables), this.onDidChangeContentHeight = It.signal(It.filter(this.inputEditor.onDidContentSizeChange, w => w.contentHeightChanged, this.disposables)), this.toolbar = f.createInstance(XIa, this.toolbarContainer, {
        actionViewItemProvider: (w, E) => w instanceof iv && this.toolbar.dropdownActions.length > 1 ? a.createInstance(GGe, w, this.toolbar.dropdownAction, this.toolbar.dropdownActions, "", {
          actionRunner: this.toolbar.actionRunner,
          hoverDelegate: E.hoverDelegate
        }) : ED(a, w, E),
        menuOptions: {
          shouldForwardArgs: !0
        }
      }), this.disposables.add(this.toolbar.onDidChange(() => this.layout())), this.disposables.add(this.toolbar);
    }
    get input() {
      return this.model?.input;
    }
    set input(e) {
      if (e === this.input || this.disposables.isDisposed || this.repositoryDisposables.isDisposed) return;
      if (this.clearValidation(), this.element.classList.remove("synthetic-focus"), this.repositoryDisposables.clear(), !e || e.isDisposed()) {
        this.repositoryIdContextKey.set(void 0), this.inputEditor.setModel(void 0), this.model = void 0;
        return;
      }
      this.repositoryIdContextKey.set(e.repository.id);
      const t = e.repository.provider.inputBoxTextModel;
      this.inputEditor.setModel(t), this.configurationService.getValue("editor.wordBasedSuggestions", {
        resource: t.uri
      }) !== "off" && this.configurationService.updateValue("editor.wordBasedSuggestions", "off", {
        resource: t.uri
      }, 8);
      const n = new qO(200),
        i = async () => {
          const g = this.inputEditor.getSelection()?.getStartPosition(),
            f = g && t.getOffsetAt(g),
            v = t.getValue();
          this.setValidation(await e.validateInput(v, f || 0));
        },
        r = () => n.trigger(i);
      this.repositoryDisposables.add(n), this.repositoryDisposables.add(this.inputEditor.onDidChangeCursorPosition(r));
      const s = this.modelService.getCreationOptions(t.getLanguageId(), t.uri, t.isForSimpleWidget),
        o = It.filter(this.inputEditor.onKeyDown, g => g.keyCode === ve.Enter, this.repositoryDisposables);
      this.repositoryDisposables.add(o(() => t.detectIndentation(s.insertSpaces, s.tabSize))), t.setValue(e.value), this.repositoryDisposables.add(e.onDidChange(({
        value: g,
        reason: f
      }) => {
        const v = t.getValue();
        if (g === v) return;
        t.pushStackElement(), t.pushEditOperations(null, [Iv.replaceMove(t.getFullModelRange(), g)], () => []);
        const b = f === n6n.HistoryPrevious ? t.getFullModelRange().getStartPosition() : t.getFullModelRange().getEndPosition();
        this.inputEditor.setPosition(b), this.inputEditor.revealPositionInCenterIfOutsideViewport(b);
      })), this.repositoryDisposables.add(e.onDidChangeFocus(() => this.focus())), this.repositoryDisposables.add(e.onDidChangeValidationMessage(g => this.setValidation(g, {
        focus: !0,
        timeout: !0
      }))), this.repositoryDisposables.add(e.onDidChangeValidateInput(g => r())), this.repositoryDisposables.add(t.onDidChangeContent(() => {
        e.setValue(t.getValue(), !0), r();
      }));
      const a = JW("accessibility.verbosity.sourceControl", !0, this.configurationService),
        c = (g, f) => {
          if (f = f ?? a.get(), !f || !this.accessibilityService.isScreenReaderOptimized()) return g;
          const v = this.keybindingService.lookupKeybinding("editor.action.accessibilityHelp")?.getLabel();
          return v ? k(9329, null, g, v) : k(9330, null, g);
        },
        l = () => {
          const g = this.keybindingService.lookupKeybinding("scm.acceptInput"),
            f = g ? g.getLabel() : Di ? "Cmd+Enter" : "Ctrl+Enter";
          return GO(e.placeholder, f);
        },
        u = () => {
          const g = l(),
            f = c(g);
          this.inputEditor.updateOptions({
            ariaLabel: f,
            placeholder: g
          });
        };
      this.repositoryDisposables.add(e.onDidChangePlaceholder(u)), this.repositoryDisposables.add(this.keybindingService.onDidUpdateKeybindings(u)), this.repositoryDisposables.add(KO(a, g => {
        const f = l(),
          v = c(f, g);
        this.inputEditor.updateOptions({
          ariaLabel: v
        });
      })), u();
      let h = "";
      this.repositoryDisposables.add(Kc(g => {
        if (!e.visible) return;
        const f = h;
        h = e.repository.provider.commitTemplate.read(g);
        const v = t.getValue();
        v && v !== f || t.setValue(h);
      }));
      const p = g => {
        this.inputEditor.updateOptions({
          readOnly: !g
        });
      };
      this.repositoryDisposables.add(e.onDidChangeEnablement(g => p(g))), p(e.enabled), this.toolbar.setInput(e), this.model = {
        input: e,
        textModel: t
      };
    }
    get selections() {
      return this.inputEditor.getSelections();
    }
    set selections(e) {
      e && this.inputEditor.setSelections(e);
    }
    setValidation(e, t) {
      this._validationTimer && (clearTimeout(this._validationTimer), this._validationTimer = 0), this.validation = e, this.renderValidation(), t?.focus && !this.hasFocus() && this.focus(), e && t?.timeout && (this._validationTimer = setTimeout(() => this.setValidation(void 0), YZn.ValidationTimeouts[e.type]));
    }
    getContentHeight() {
      const e = this.inputEditor.getOption(68),
        {
          top: t,
          bottom: n
        } = this.inputEditor.getOption(88),
        i = this.configurationService.getValue("scm.inputMinLineCount"),
        s = (typeof i == "number" ? H_(i, 1, 50) : 1) * e + t + n,
        o = this.configurationService.getValue("scm.inputMaxLineCount"),
        c = (typeof o == "number" ? H_(o, 1, 50) : 10) * e + t + n;
      return H_(this.inputEditor.getContentHeight(), s, c);
    }
    layout() {
      const e = this.getContentHeight(),
        t = this.outerLayout.width,
        n = this.getToolbarWidth();
      if (this.lastLayoutDimension && this.cachedOuterWidth === t && this.cachedToolbarWidth === n && this.lastLayoutDimension.height === e && !this.shouldFocusAfterLayout) return;
      const i = new Pc(this.element.clientWidth - n, e);
      if (i.width < 0) {
        this.lastLayoutWasTrash = !0, this.lastLayoutDimension = void 0, this.cachedOuterWidth = void 0, this.cachedToolbarWidth = void 0;
        return;
      }
      this.lastLayoutWasTrash = !1, this.lastLayoutDimension = i, this.cachedOuterWidth = t, this.cachedToolbarWidth = n, this.inputEditor.layout(i), this.renderValidation();
      const r = this.configurationService.getValue("scm.showInputActionButton") === !0;
      this.toolbarContainer.classList.toggle("hidden", !r || this.toolbar?.isEmpty() === !0), this.shouldFocusAfterLayout && (this.shouldFocusAfterLayout = !1, this.focus());
    }
    focus() {
      if (this.lastLayoutWasTrash) {
        this.lastLayoutWasTrash = !1, this.shouldFocusAfterLayout = !0;
        return;
      }
      this.inputEditor.focus(), this.element.classList.add("synthetic-focus");
    }
    hasFocus() {
      return this.inputEditor.hasTextFocus();
    }
    onDidChangeEditorOptions() {
      this.inputEditor.updateOptions(this.inputEditorOptions.getEditorOptions());
    }
    renderValidation() {
      if (this.clearValidation(), this.element.classList.toggle("validation-info", this.validation?.type === 2), this.element.classList.toggle("validation-warning", this.validation?.type === 1), this.element.classList.toggle("validation-error", this.validation?.type === 0), !this.validation || !this.inputEditor.hasTextFocus()) return;
      const e = new We();
      this.validationContextView = this.contextViewService.showContextView({
        getAnchor: () => this.element,
        render: t => {
          this.element.style.borderBottomLeftRadius = "0", this.element.style.borderBottomRightRadius = "0";
          const n = Ze(t, ze(".scm-editor-validation-container"));
          n.classList.toggle("validation-info", this.validation.type === 2), n.classList.toggle("validation-warning", this.validation.type === 1), n.classList.toggle("validation-error", this.validation.type === 0), n.style.width = `${this.element.clientWidth + 2}px`;
          const i = Ze(n, ze(".scm-editor-validation")),
            r = this.validation.message;
          if (typeof r == "string") i.textContent = r;else {
            const c = uw(i);
            e.add(c), e.add(c.onDidFocus(() => this.validationHasFocus = !0)), e.add(c.onDidBlur(() => {
              this.validationHasFocus = !1, this.element.style.borderBottomLeftRadius = "2px", this.element.style.borderBottomRightRadius = "2px", this.contextViewService.hideContextView();
            }));
            const u = this.instantiationService.createInstance(b2, {}).render(r, {
              actionHandler: {
                callback: h => {
                  Z5t(this.openerService, h, r.isTrusted), this.element.style.borderBottomLeftRadius = "2px", this.element.style.borderBottomRightRadius = "2px", this.contextViewService.hideContextView();
                },
                disposables: e
              }
            });
            e.add(u), i.appendChild(u.element);
          }
          const s = Ze(n, ze(".scm-editor-validation-actions")),
            o = new pm(s),
            a = new dr("scmInputWidget.validationMessage.close", k(9331, null), Ft.asClassName(Oe.close), !0, () => {
              this.contextViewService.hideContextView(), this.element.style.borderBottomLeftRadius = "2px", this.element.style.borderBottomRightRadius = "2px";
            });
          return e.add(o), o.push(a, {
            icon: !0,
            label: !1
          }), Ee.None;
        },
        onHide: () => {
          this.validationHasFocus = !1, this.element.style.borderBottomLeftRadius = "2px", this.element.style.borderBottomRightRadius = "2px", e.dispose();
        },
        anchorAlignment: i7.LEFT
      });
    }
    getToolbarWidth() {
      const e = this.configurationService.getValue("scm.showInputActionButton");
      return !this.toolbar || !e || this.toolbar?.isEmpty() === !0 ? 0 : this.toolbar.dropdownActions.length === 0 ? 26 : 39;
    }
    clearValidation() {
      this.validationContextView?.close(), this.validationContextView = void 0, this.validationHasFocus = !1;
    }
    dispose() {
      this.input = void 0, this.repositoryDisposables.dispose(), this.clearValidation(), this.disposables.dispose();
    }
  };
YZn.ValidationTimeouts = {
  2: 5e3,
  1: 8e3,
  0: 1e4
}, YZn = re([C(3, Tn), C(4, yc), C(5, Yr), C(6, qt), C(7, wt), C(8, O8), C(9, Mv), C(10, zs), C(11, Cm)], YZn);