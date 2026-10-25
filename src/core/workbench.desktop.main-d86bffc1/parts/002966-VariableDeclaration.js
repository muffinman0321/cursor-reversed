var Din = new Set(),
  FAm = {
    getId: e => e.getId()
  },
  eje = class extends ten {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w) {
      const E = i.get(u0a, 1, "");
      super({
        ...e,
        filterOptions: {
          placeholder: k(5899, null),
          text: E,
          history: JSON.parse(i.get(l0a, 1, "[]"))
        }
      }, g, l, u, o, c, n, f, r, v), this.debugService = t, this.storageService = i, this.modelService = s, this.configurationService = u, this.textResourcePropertiesService = h, this.editorService = p, this.keybindingService = g, this.languageFeaturesService = y, this.logService = w, this.previousTreeScrollHeight = 0, this.replElementsChangeListener = this._register(new on()), this.styleChangedWhenInvisible = !1, this.completionItemProvider = this._register(new on()), this.modelChangeListener = this._register(new on()), this.treeListeners = this._register(new We()), this.findIsOpen = !1, this.menu = b.createMenu(Le.DebugConsoleContext, o), this._register(this.menu), this.history = this._register(new V1i(new Set(JSON.parse(this.storageService.get(c0a, 1, "[]"))), 100)), this.filter = new _ak(), this.filter.filterQuery = E, this.multiSessionRepl = bWp.bindTo(o), this.replOptions = this._register(this.instantiationService.createInstance(lMt, this.id, () => this.getLocationBasedColors().background)), this._register(this.replOptions.onDidChange(() => this.onDidStyleChange())), a.registerDecorationType("repl-decoration", OAm, {}), this.multiSessionRepl.set(this.isMultiSessionView), this.registerListeners();
    }
    registerListeners() {
      this.debugService.getViewModel().focusedSession && this.onDidFocusSession(this.debugService.getViewModel().focusedSession), this._register(this.debugService.getViewModel().onDidFocusSession(e => {
        this.onDidFocusSession(e);
      })), this._register(this.debugService.getViewModel().onDidEvaluateLazyExpression(async e => {
        e instanceof Yx && this.tree?.hasNode(e) && (await this.tree.updateChildren(e, !1, !0), await this.tree.expand(e));
      })), this._register(this.debugService.onWillNewSession(async e => {
        const t = this.tree?.getInput();
        (!t || t.state === 0) && (await this.selectSession(e)), this.multiSessionRepl.set(this.isMultiSessionView);
      })), this._register(this.debugService.onDidEndSession(async () => {
        await Promise.resolve(), this.multiSessionRepl.set(this.isMultiSessionView);
      })), this._register(this.themeService.onDidColorThemeChange(() => {
        this.refreshReplElements(!1), this.isVisible() && this.updateInputDecoration();
      })), this._register(this.onDidChangeBodyVisibility(e => {
        if (!e) return;
        this.model || (this.model = this.modelService.getModel(eje.URI) || this.modelService.createModel("", null, eje.URI, !0));
        const t = this.debugService.getViewModel().focusedSession;
        this.tree && this.tree.getInput() !== t && this.onDidFocusSession(t), this.setMode(), this.replInput.setModel(this.model), this.updateInputDecoration(), this.refreshReplElements(!0), this.styleChangedWhenInvisible && (this.styleChangedWhenInvisible = !1, Iak(this.tree), this.onDidStyleChange());
      })), this._register(this.configurationService.onDidChangeConfiguration(e => {
        if (e.affectsConfiguration("debug.console.wordWrap") && this.tree && (this.tree.dispose(), this.treeContainer.innerText = "", Hd(this.treeContainer), this.createReplTree()), e.affectsConfiguration("debug.console.acceptSuggestionOnEnter")) {
          const t = this.configurationService.getValue("debug");
          this.replInput.updateOptions({
            acceptSuggestionOnEnter: t.console.acceptSuggestionOnEnter === "on" ? "on" : "off"
          });
        }
      })), this._register(this.editorService.onDidActiveEditorChange(() => {
        this.setMode();
      })), this._register(this.filterWidget.onDidChangeFilterText(() => {
        this.filter.filterQuery = this.filterWidget.getFilterText(), this.tree && (this.tree.refilter(), Min(this.tree));
      }));
    }
    async onDidFocusSession(e) {
      e && (Din.delete(e), this.completionItemProvider.clear(), e.capabilities.supportsCompletionsRequest && (this.completionItemProvider.value = this.languageFeaturesService.completionProvider.register({
        scheme: fSe,
        pattern: "**/replinput",
        hasAccessToAllModels: !0
      }, {
        _debugDisplayName: "debugConsole",
        triggerCharacters: e.capabilities.completionTriggerCharacters || ["."],
        provideCompletionItems: async (t, n, i, r) => {
          this.setHistoryNavigationEnablement(!1);
          const s = this.replInput.getModel();
          if (s) {
            const o = s.getValue(),
              a = this.debugService.getViewModel().focusedStackFrame,
              c = a ? a.frameId : void 0,
              l = await e.completions(c, a?.thread.threadId || 0, o, n, r),
              u = [],
              h = p => _t.fromPositions(n.delta(0, -p), n);
            if (l && l.body && l.body.targets && l.body.targets.forEach(p => {
              if (p && p.label) {
                let g,
                  f = p.text || p.label;
                if (typeof p.selectionStart == "number") {
                  g = 4;
                  const v = typeof p.selectionLength == "number" ? p.selectionLength : 0,
                    b = v > 0 ? "${1:" + f.substring(p.selectionStart, p.selectionStart + v) + "}$0" : "$0";
                  f = f.substring(0, p.selectionStart) + b + f.substring(p.selectionStart + v);
                }
                u.push({
                  label: p.label,
                  insertText: f,
                  detail: p.detail,
                  kind: _ft.fromString(p.type || "property"),
                  filterText: p.start && p.length ? o.substring(p.start, p.start + p.length).concat(p.label) : void 0,
                  range: h(p.length || 0),
                  sortText: p.sortText,
                  insertTextRules: g
                });
              }
            }), this.configurationService.getValue("debug").console.historySuggestions) {
              const p = this.history.getHistory(),
                g = String(p.length).length;
              p.forEach((f, v) => u.push({
                label: f,
                insertText: f,
                kind: 18,
                range: h(f.length),
                sortText: "ZZZ" + String(p.length - v).padStart(g, "0")
              }));
            }
            return {
              suggestions: u
            };
          }
          return Promise.resolve({
            suggestions: []
          });
        }
      }))), await this.selectSession();
    }
    getFilterStats() {
      return {
        total: this.tree?.getNode().children.length ?? 0,
        filtered: this.tree?.getNode().children.filter(e => e.visible).length ?? 0
      };
    }
    get isReadonly() {
      const e = this.tree?.getInput();
      return !(e && e.state !== 0);
    }
    showPreviousValue() {
      this.isReadonly || this.navigateHistory(!0);
    }
    showNextValue() {
      this.isReadonly || this.navigateHistory(!1);
    }
    focusFilter() {
      this.filterWidget.focus();
    }
    openFind() {
      this.tree?.openFind();
    }
    setMode() {
      if (!this.isVisible()) return;
      const e = this.editorService.activeTextEditorControl;
      Wp(e) && (this.modelChangeListener.value = e.onDidChangeModelLanguage(() => this.setMode()), this.model && e.hasModel() && this.model.setLanguage(e.getModel().getLanguageId()));
    }
    onDidStyleChange() {
      if (!this.isVisible()) {
        this.styleChangedWhenInvisible = !0;
        return;
      }
      if (this.styleElement) {
        this.replInput.updateOptions({
          fontSize: this.replOptions.replConfiguration.fontSize,
          lineHeight: this.replOptions.replConfiguration.lineHeight,
          fontFamily: this.replOptions.replConfiguration.fontFamily === "default" ? _A.fontFamily : this.replOptions.replConfiguration.fontFamily
        });
        const e = this.replInput.getOption(68);
        this.styleElement.textContent = `
				.repl .repl-input-wrapper .repl-input-chevron {
					line-height: ${e}px
				}

				.repl .repl-input-wrapper .monaco-editor .lines-content {
					background-color: ${this.replOptions.replConfiguration.backgroundColor};
				}
			`;
        const t = this.replOptions.replConfiguration.fontFamily === "default" ? "var(--monaco-monospace-font)" : this.replOptions.replConfiguration.fontFamily;
        this.container.style.setProperty("--vscode-repl-font-family", t), this.container.style.setProperty("--vscode-repl-font-size", `${this.replOptions.replConfiguration.fontSize}px`), this.container.style.setProperty("--vscode-repl-font-size-for-twistie", `${this.replOptions.replConfiguration.fontSizeForTwistie}px`), this.container.style.setProperty("--vscode-repl-line-height", this.replOptions.replConfiguration.cssLineHeight), this.tree?.rerender(), this.bodyContentDimension && this.layoutBodyContent(this.bodyContentDimension.height, this.bodyContentDimension.width);
      }
    }
    navigateHistory(e) {
      const t = (e ? this.history.previous() ?? this.history.first() : this.history.next()) ?? "";
      this.replInput.setValue(t), _x(t), this.replInput.setPosition({
        lineNumber: 1,
        column: t.length + 1
      }), this.setHistoryNavigationEnablement(!0);
    }
    async selectSession(e) {
      const t = this.tree?.getInput();
      if (!e) {
        const n = this.debugService.getViewModel().focusedSession;
        n ? e = n : (!t || Din.has(t)) && (e = this.debugService.getModel().getSessions(!0).find(i => !Din.has(i)));
      }
      if (e && (this.replElementsChangeListener.value = e.onDidChangeReplElements(() => {
        this.refreshReplElements(e.getReplElements().length === 0);
      }), this.tree && t !== e)) {
        try {
          await this.tree.setInput(e);
        } catch (n) {
          this.logService.error(n);
        }
        Min(this.tree);
      }
      this.replInput?.updateOptions({
        readOnly: this.isReadonly
      }), this.updateInputDecoration();
    }
    async clearRepl() {
      const e = this.tree?.getInput();
      e && (e.removeReplExpressions(), e.state === 0 && (Din.add(e), await this.selectSession(), this.multiSessionRepl.set(this.isMultiSessionView))), this.replInput.focus();
    }
    acceptReplInput() {
      const e = this.tree?.getInput();
      e && !this.isReadonly && (e.addReplExpression(this.debugService.getViewModel().focusedStackFrame, this.replInput.getValue()), Min(this.tree), this.history.add(this.replInput.getValue()), this.replInput.setValue(""), this.bodyContentDimension && this.layoutBodyContent(this.bodyContentDimension.height, this.bodyContentDimension.width));
    }
    sendReplInput(e) {
      const t = this.tree?.getInput();
      t && !this.isReadonly && (t.addReplExpression(this.debugService.getViewModel().focusedStackFrame, e), Min(this.tree), this.history.add(e));
    }
    getVisibleContent() {
      let e = "";
      if (this.model && this.tree) {
        const t = this.textResourcePropertiesService.getEOL(this.model.uri),
          n = i => {
            i.children.forEach(r => {
              r.visible && (e += r.element.toString().trimRight() + t, !r.collapsed && r.children.length && n(r));
            });
          };
        n(this.tree.getNode());
      }
      return tue(e);
    }
    layoutBodyContent(e, t) {
      this.bodyContentDimension = new Pc(t, e);
      const n = Math.min(this.replInput.getContentHeight(), e);
      if (this.tree) {
        const i = this.tree.scrollTop + this.tree.renderHeight >= this.tree.scrollHeight,
          r = e - n;
        this.tree.getHTMLElement().style.height = `${r}px`, this.tree.layout(r, t), i && Min(this.tree);
      }
      this.replInputContainer.style.height = `${n}px`, this.replInput.layout({
        width: t - 30,
        height: n
      });
    }
    collapseAll() {
      this.tree?.collapseAll();
    }
    getDebugSession() {
      return this.tree?.getInput();
    }
    getReplInput() {
      return this.replInput;
    }
    getReplDataSource() {
      return this.replDataSource;
    }
    getFocusedElement() {
      return this.tree?.getFocus()?.[0];
    }
    focusTree() {
      this.tree?.domFocus();
    }
    async focus() {
      super.focus(), await $l(0), this.replInput.focus();
    }
    createActionViewItem(e) {
      if (e.id === BAm) {
        const t = (this.tree ? this.tree.getInput() : void 0) ?? this.debugService.getViewModel().focusedSession;
        return this.instantiationService.createInstance(Eak, e, t);
      }
      return super.createActionViewItem(e);
    }
    get isMultiSessionView() {
      return this.debugService.getModel().getSessions(!0).filter(e => e.hasSeparateRepl() && !Din.has(e)).length > 1;
    }
    get refreshScheduler() {
      const e = new Set();
      return new sc(async () => {
        if (!this.tree || !this.tree.getInput() || !this.isVisible()) return;
        await this.tree.updateChildren(void 0, !0, !1, {
          diffIdentityProvider: FAm
        });
        const t = this.tree.getInput();
        if (t) {
          const r = async s => {
            for (const o of s) o instanceof rin && (o.autoExpand && !e.has(o.getId()) && (e.add(o.getId()), await this.tree.expand(o)), this.tree.isCollapsed(o) || (await r(o.getChildren())));
          };
          await r(t.getReplElements());
        }
        const {
          total: n,
          filtered: i
        } = this.getFilterStats();
        this.filterWidget.updateBadge(n === i || n === 0 ? void 0 : k(5900, null, i, n));
      }, eje.REFRESH_DELAY);
    }
    render() {
      super.render(), this._register(Hot({
        name: "repl",
        focusNotifiers: [this, this.filterWidget],
        focusNextWidget: () => {
          const e = this.tree?.getHTMLElement();
          this.filterWidget.hasFocus() ? this.tree?.domFocus() : e && yD(e) && this.focus();
        },
        focusPreviousWidget: () => {
          const e = this.tree?.getHTMLElement();
          this.replInput.hasTextFocus() ? this.tree?.domFocus() : e && yD(e) && this.focusFilter();
        }
      }));
    }
    renderBody(e) {
      super.renderBody(e), this.container = Ze(e, HEr(".repl")), this.treeContainer = Ze(this.container, HEr(`.repl-tree.${s0e}`)), this.createReplInput(this.container), this.createReplTree();
    }
    createReplTree() {
      this.replDelegate = new bak(this.configurationService, this.replOptions);
      const e = this.configurationService.getValue("debug").console.wordWrap;
      this.treeContainer.classList.toggle("word-wrap", e);
      const t = this.instantiationService.createInstance(nMt);
      this.replDataSource = new yak();
      const n = this.tree = this.instantiationService.createInstance(qU, "DebugRepl", this.treeContainer, this.replDelegate, [this.instantiationService.createInstance(Rin, t), this.instantiationService.createInstance(Ain, t), new RAm(), this.instantiationService.createInstance(xin, t), new DAm(t), new LAm(t)], this.replDataSource, {
        filter: this.filter,
        accessibilityProvider: new Sak(),
        identityProvider: FAm,
        userSelection: !0,
        mouseSupport: !1,
        findWidgetEnabled: !0,
        keyboardNavigationLabelProvider: {
          getKeyboardNavigationLabel: r => r.toString(!0)
        },
        horizontalScrolling: !e,
        setRowLineHeight: !1,
        supportDynamicHeights: e,
        overrideStyles: this.getLocationBasedColors().listOverrideStyles
      });
      this.treeListeners.clear(), this.treeListeners.add(n.onDidChangeContentHeight(() => {
        n.scrollHeight !== this.previousTreeScrollHeight && n.scrollTop + n.renderHeight >= this.previousTreeScrollHeight - 2 && setTimeout(() => {
          Min(n);
        }, 0), this.previousTreeScrollHeight = n.scrollHeight;
      })), this._register(n.onContextMenu(r => this.onContextMenu(r))), this.treeListeners.add(n.onDidChangeFindOpenState(r => this.findIsOpen = r));
      let i;
      this._register(n.onMouseClick(() => {
        if (this.findIsOpen) return;
        const r = Ii(this.treeContainer).getSelection();
        (!r || r.type !== "Range" || i === r.toString()) && this.replInput.focus(), i = r ? r.toString() : "";
      })), this.selectSession(), this.styleElement = pS(this.container), this.onDidStyleChange();
    }
    createReplInput(e) {
      this.replInputContainer = Ze(e, HEr(".repl-input-wrapper")), Ze(this.replInputContainer, HEr(".repl-input-chevron" + Ft.asCSSSelector(zQS)));
      const {
        historyNavigationBackwardsEnablement: t,
        historyNavigationForwardsEnablement: n
      } = this._register(MWt(this.scopedContextKeyService, this));
      this.setHistoryNavigationEnablement = o => {
        t.set(o), n.set(o);
      }, Lot.bindTo(this.scopedContextKeyService).set(!0), this.scopedInstantiationService = this._register(this.instantiationService.createChild(new wy([Tn, this.scopedContextKeyService])));
      const i = TRt(this.configurationService);
      i.readOnly = !0, i.suggest = {
        showStatusBar: !0
      };
      const r = this.configurationService.getValue("debug");
      i.acceptSuggestionOnEnter = r.console.acceptSuggestionOnEnter === "on" ? "on" : "off", i.ariaLabel = this.getAriaLabel(), this.replInput = this.scopedInstantiationService.createInstance(Ow, this.replInputContainer, i, r0m());
      let s = -1;
      this._register(this.replInput.onDidChangeModelContent(() => {
        const o = this.replInput.getModel();
        this.setHistoryNavigationEnablement(!!o && o.getValue() === "");
        const a = this.replInput.getContentHeight();
        a !== s && (s = a, this.bodyContentDimension && this.layoutBodyContent(this.bodyContentDimension.height, this.bodyContentDimension.width));
      })), this._register(this.replInput.onDidFocusEditorText(() => this.updateInputDecoration())), this._register(this.replInput.onDidBlurEditorText(() => this.updateInputDecoration())), this._register(Xp(this.replInputContainer, On.FOCUS, () => this.replInputContainer.classList.add("synthetic-focus"))), this._register(Xp(this.replInputContainer, On.BLUR, () => this.replInputContainer.classList.remove("synthetic-focus")));
    }
    getAriaLabel() {
      let e = k(5901, null);
      if (!this.configurationService.getValue("accessibility.verbosity.debug")) return e;
      const t = this.keybindingService.lookupKeybinding("editor.action.accessibilityHelp")?.getAriaLabel();
      return t ? e = k(5902, null, e, t) : e = k(5903, null, e), e;
    }
    onContextMenu(e) {
      const t = yse(this.menu.getActions({
        arg: e.element,
        shouldForwardArgs: !1
      }));
      this.contextMenuService.showContextMenu({
        getAnchor: () => e.anchor,
        getActions: () => t,
        getActionsContext: () => e.element
      });
    }
    refreshReplElements(e) {
      if (this.tree && this.isVisible()) {
        if (this.refreshScheduler.isScheduled()) return;
        this.refreshScheduler.schedule(e ? 0 : void 0);
      }
    }
    updateInputDecoration() {
      if (!this.replInput) return;
      const e = [];
      if (this.isReadonly && this.replInput.hasTextFocus() && !this.replInput.getValue()) {
        const t = tve(l1, this.themeService.getColorTheme())?.transparent(.4);
        e.push({
          range: {
            startLineNumber: 0,
            endLineNumber: 0,
            startColumn: 0,
            endColumn: 1
          },
          renderOptions: {
            after: {
              contentText: k(5904, null),
              color: t ? t.toString() : void 0
            }
          }
        });
      }
      this.replInput.setDecorationsByType("repl-decoration", OAm, e);
    }
    saveState() {
      const e = this.history.getHistory();
      e.length ? this.storageService.store(c0a, JSON.stringify(e), 1, 1) : this.storageService.remove(c0a, 1);
      const t = this.filterWidget.getHistory();
      t.length ? this.storageService.store(l0a, JSON.stringify(t), 1, 1) : this.storageService.remove(l0a, 1);
      const n = this.filterWidget.getFilterText();
      n ? this.storageService.store(u0a, n, 1, 1) : this.storageService.remove(u0a, 1), super.saveState();
    }
    dispose() {
      this.replInput?.dispose(), this.replElementsChangeListener.clear(), this.refreshScheduler.dispose(), this.modelChangeListener.clear(), super.dispose();
    }
  };
eje.REFRESH_DELAY = 50, eje.URI = Ae.parse(`${fSe}:replinput`), re([Po], eje.prototype, "refreshScheduler", null), eje = re([C(1, nu), C(2, wt), C(3, _n), C(4, Gr), C(5, yc), C(6, Tn), C(7, ic), C(8, ah), C(9, Jo), C(10, qt), C(11, Mnt), C(12, hn), C(13, Yr), C(14, zs), C(15, _a), C(16, hu), C(17, sl), C(18, Gn)], eje);
var lMt = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.backgroundColorDelegate = t, this.configurationService = n, this.themeService = i, this.viewDescriptorService = r, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._register(this.themeService.onDidColorThemeChange(s => this.update())), this._register(this.viewDescriptorService.onDidChangeLocation(s => {
      s.views.some(o => o.id === e) && this.update();
    })), this._register(this.configurationService.onDidChangeConfiguration(s => {
      (s.affectsConfiguration("debug.console.lineHeight") || s.affectsConfiguration("debug.console.fontSize") || s.affectsConfiguration("debug.console.fontFamily")) && this.update();
    })), this.update();
  }
  get replConfiguration() {
    return this._replConfig;
  }
  update() {
    const e = this.configurationService.getValue("debug").console;
    this._replConfig = {
      fontSize: e.fontSize,
      fontFamily: e.fontFamily,
      lineHeight: e.lineHeight ? e.lineHeight : lMt.lineHeightEm * e.fontSize,
      cssLineHeight: e.lineHeight ? `${e.lineHeight}px` : `${lMt.lineHeightEm}em`,
      backgroundColor: this.themeService.getColorTheme().getColor(this.backgroundColorDelegate()),
      fontSizeForTwistie: e.fontSize * lMt.lineHeightEm / 2 - 8
    }, this._onDidChange.fire();
  }
};
lMt.lineHeightEm = 1.4, lMt = re([C(2, qt), C(3, Gr), C(4, ah)], lMt);
var kak = class extends Ka {
    constructor() {
      super({
        id: "repl.action.acceptInput",
        label: De(5913, "Debug Console: Accept Input"),
        precondition: Lot,
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: ve.Enter,
          weight: 100
        }
      });
    }
    run(e, t) {
      pP.get(t)?.cancelSuggestWidget(), RXn(e.get(Oc))?.acceptReplInput();
    }
  },
  wak = class extends Rm {
    constructor() {
      super({
        viewId: zR,
        id: "repl.action.filter",
        title: k(5905, null),
        precondition: Lot,
        keybinding: [{
          when: mn.textInputFocus,
          primary: Me.CtrlCmd | ve.KeyF,
          weight: 100
        }]
      });
    }
    runInView(e, t) {
      t.focusFilter();
    }
  },
  Cak = class extends Rm {
    constructor() {
      super({
        viewId: zR,
        id: "repl.action.find",
        title: k(5906, null),
        precondition: Lot,
        keybinding: [{
          when: he.or(Lot, he.equals("focusedView", "workbench.panel.repl.view")),
          primary: Me.CtrlCmd | Me.Alt | ve.KeyF,
          weight: 100
        }],
        icon: Oe.search,
        menu: [{
          id: Le.ViewTitle,
          group: "navigation",
          when: he.equals("view", zR),
          order: 15
        }, {
          id: Le.DebugConsoleContext,
          group: "z_commands",
          order: 25
        }]
      });
    }
    runInView(e, t) {
      t.openFind();
    }
  },
  Tak = class extends Ka {
    constructor() {
      super({
        id: "repl.action.copyAll",
        label: k(5907, null),
        alias: "Debug Console Copy All",
        precondition: Lot
      });
    }
    run(e, t) {
      const n = e.get(Fu),
        i = RXn(e.get(Oc));
      if (i) return n.writeText(i.getVisibleContent());
    }
  };
vo(kak), vo(Tak), Ye(wak), Ye(Cak);
var Eak = class extends AXn {
  getSessions() {
    return this.debugService.getModel().getSessions(!0).filter(e => e.hasSeparateRepl() && !Din.has(e));
  }
  mapFocusedSessionToSelected(e) {
    for (; e.parentSession && !e.hasSeparateRepl();) e = e.parentSession;
    return e;
  }
};
function Iak(e) {
  e?.getInput() && e.updateChildren(void 0, !0, !1);
}
function RXn(e) {
  return e.getActiveViewWithId(zR) ?? void 0;
}
var BAm = "workbench.action.debug.selectRepl";
Ye(class extends Rm {
  constructor() {
    super({
      id: BAm,
      viewId: zR,
      title: k(5908, null),
      f1: !1,
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        when: he.and(he.equals("view", zR), bWp),
        order: 20
      }
    });
  }
  async runInView(e, t, n) {
    const i = e.get(nu);
    if (n && n.state !== 0 && n !== i.getViewModel().focusedSession) {
      if (n.state !== 2) {
        const r = i.getModel().getSessions().find(s => s.parentSession === n && s.state === 2);
        r && (n = r);
      }
      await i.focusStackFrame(void 0, void 0, n, {
        explicit: !0
      });
    }
    await t.selectSession(n);
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: "workbench.debug.panel.action.clearReplAction",
      viewId: zR,
      title: De(5914, "Clear Console"),
      metadata: {
        description: De(5915, "Clears all program output from your debug REPL")
      },
      f1: !0,
      icon: BQS,
      menu: [{
        id: Le.ViewTitle,
        group: "navigation",
        when: he.equals("view", zR),
        order: 30
      }, {
        id: Le.DebugConsoleContext,
        group: "z_commands",
        order: 20
      }],
      keybinding: [{
        primary: 0,
        mac: {
          primary: Me.CtrlCmd | ve.KeyK
        },
        weight: 201,
        when: he.equals("focusedView", "workbench.panel.repl.view")
      }]
    });
  }
  runInView(e, t) {
    const n = e.get(P0);
    t.clearRepl(), n.playSignal(Of.clear);
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: "debug.collapseRepl",
      title: k(5909, null),
      viewId: zR,
      menu: {
        id: Le.DebugConsoleContext,
        group: "z_commands",
        order: 10
      }
    });
  }
  runInView(e, t) {
    t.collapseAll(), t.focus();
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: "debug.replPaste",
      title: k(5910, null),
      viewId: zR,
      precondition: O_.notEqualsTo(Oot(0)),
      menu: {
        id: Le.DebugConsoleContext,
        group: "2_cutcopypaste",
        order: 30
      }
    });
  }
  async runInView(e, t) {
    const i = await e.get(Fu).readText();
    if (i) {
      const r = t.getReplInput();
      r.setValue(r.getValue().concat(i)), t.focus();
      const s = r.getModel(),
        o = s ? s.getLineCount() : 0,
        a = s?.getLineMaxColumn(o);
      typeof o == "number" && typeof a == "number" && r.setPosition({
        lineNumber: o,
        column: a
      });
    }
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: "workbench.debug.action.copyAll",
      title: k(5911, null),
      viewId: zR,
      menu: {
        id: Le.DebugConsoleContext,
        group: "2_cutcopypaste",
        order: 20
      }
    });
  }
  async runInView(e, t) {
    await e.get(Fu).writeText(t.getVisibleContent());
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "debug.replCopy",
      title: k(5912, null),
      menu: {
        id: Le.DebugConsoleContext,
        group: "2_cutcopypaste",
        order: 10
      }
    });
  }
  async run(e, t) {
    const n = e.get(Fu),
      i = e.get(nu),
      s = ua().getSelection()?.toString();
    if (s && s.length > 0) return n.writeText(s);
    if (t) return n.writeText((await this.tryEvaluateAndCopy(i, t)) || t.toString());
  }
  async tryEvaluateAndCopy(e, t) {
    if (!(t instanceof YRt)) return;
    const n = e.getViewModel().focusedStackFrame,
      i = e.getViewModel().focusedSession;
    if (!(!n || !i || !i.capabilities.supportsClipboardContext)) try {
      return (await i.evaluate(t.originalExpression, n.frameId, "clipboard"))?.body.result;
    } catch {
      return;
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: dtk,
      category: $Yn,
      title: De(5916, "Focus on Debug Console View")
    });
  }
  async run(e) {
    await (await e.get(Oc).openView(zR))?.focus();
  }
}), I(), dn(), $i();
var xak = class {
  constructor() {
    this.priority = 100, this.name = "replEditorInput", this.type = "view", this.when = he.and(eK, R9.negate());
  }
  getProvider(e) {
    const t = e.get(hn);
    return Aak(t);
  }
};
function Aak(e) {
  const t = e.activeEditorPane?.getControl();
  if (t && _ce(t) && t.notebookEditor) {
    const n = t.notebookEditor,
      i = n?.getViewModel();
    if (n && i) {
      const r = i.length - 1;
      if (r >= 0) {
        const s = i.viewCells[r],
          o = MSa(i.notebookDocument, s);
        if (o) return new qpe("notebook", {
          type: "view"
        }, () => o, () => {
          t.activeCodeEditor?.focus();
        }, "accessibility.verbosity.replEditor");
      }
    }
  }
}
dd(), aae(), zw(), I(), dn(), ut(), kd();
var Rak = class {
  constructor() {
    this.priority = 105, this.name = "REPL Editor Input", this.when = he.and(eK, R9.negate()), this.type = "help";
  }
  getProvider(e) {
    return UAm(e.get(ic), Mak());
  }
};
function Mak() {
  return [k(9117, null), k(9118, null, "<keybinding:repl.execute>"), k(9119, null), k(9120, null), k(9121, null, "<keybinding:repl.focusLastItemExecuted>"), k(9122, null, "<keybinding:editor.action.accessibleView>"), k(9123, null, "<keybinding:repl.input.focus>")].join(`
`);
}
var Dak = class {
  constructor() {
    this.priority = 105, this.name = "REPL Editor History", this.when = he.and(eK, R9), this.type = "help";
  }
  getProvider(e) {
    return UAm(e.get(ic), Pak());
  }
};
function Pak() {
  return [k(9124, null), k(9125, null, "<keybinding:notebook.cell.edit>"), k(9126, null, "<keybinding:notebook.cell.quitEdit>"), k(9127, null, "<keybinding:editor.action.accessibleView>"), k(9128, null, "<keybinding:notebook.cell.focusInOutput>"), k(9129, null, "<keybinding:repl.input.focus>"), k(9130, null, "<keybinding:repl.focusLastItemExecuted>")].join(`
`);
}
function UAm(e, t) {
  const n = e.getActiveCodeEditor() || e.getFocusedCodeEditor();
  if (n) return new qpe("replEditor", {
    type: "help"
  }, () => t, () => n.focus(), "accessibility.verbosity.replEditor");
}
var Lak = class {
  canSerialize(e) {
    return e.typeId === WQ.ID;
  }
  serialize(e) {
    Pm(e instanceof WQ);
    const t = {
      resource: e.resource,
      preferredResource: e.preferredResource,
      viewType: e.viewType,
      options: e.options,
      label: e.getName()
    };
    return JSON.stringify(t);
  }
  deserialize(e, t) {
    const n = CY(t);
    if (!n) return;
    const {
      resource: i,
      viewType: r
    } = n;
    return !n || !Ae.isUri(i) || typeof r != "string" ? void 0 : e.createInstance(WQ, i, n.label);
  }
};
yn.as(Bh.EditorPane).registerEditorPane(ZS.create(r0a, yZi, "REPL Editor"), [new uc(WQ)]), yn.as(Bh.EditorFactory).registerEditorSerializer(WQ.ID, Lak);
var MXn = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.notebookEditorModelResolverService = n, this.instantiationService = i, this.configurationService = r, this.editorInputCache = new $c(), t.registerEditor(" ", {
      id: "repl",
      label: "repl Editor",
      priority: _b.option
    }, {
      canSupportResource: s => e.getNotebookTextModel(s) !== void 0,
      singlePerResource: !0
    }, {
      createUntitledEditorInput: async ({
        resource: s,
        options: o
      }) => {
        if (s) {
          const p = this.editorInputCache.get(s);
          if (p && !p.isDisposed()) return {
            editor: p,
            options: o
          };
          p && this.editorInputCache.delete(s);
        }
        const a = this.configurationService.getValue(Kr.InteractiveWindowPromptToSave) !== !0,
          c = await this.notebookEditorModelResolverService.resolve({
            untitledResource: s
          }, "jupyter-notebook", {
            scratchpad: a,
            viewType: "repl"
          }),
          l = c.object.notebook.uri;
        It.once(c.object.notebook.onWillDispose)(() => {
          c.dispose();
        });
        const u = o?.label ?? void 0,
          h = this.instantiationService.createInstance(WQ, l, u);
        return this.editorInputCache.set(l, h), It.once(h.onWillDispose)(() => this.editorInputCache.delete(l)), {
          editor: h,
          options: o
        };
      },
      createEditorInput: async ({
        resource: s,
        options: o
      }) => {
        if (this.editorInputCache.has(s)) return {
          editor: this.editorInputCache.get(s),
          options: o
        };
        const a = o?.label ?? void 0,
          c = this.instantiationService.createInstance(WQ, s, a);
        return this.editorInputCache.set(s, c), It.once(c.onWillDispose)(() => this.editorInputCache.delete(s)), {
          editor: c,
          options: o
        };
      }
    });
  }
};
MXn.ID = "workbench.contrib.replDocument", MXn = re([C(0, P_), C(1, Vx), C(2, XG), C(3, wt), C(4, qt)], MXn);
var DXn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.instantiationService = e, this.workingCopyEditorService = t, this.extensionService = n, this.notebookService = i, this._installHandler();
  }
  async handles(e) {
    const t = this._getNotebookType(e);
    return t ? !!t && t.viewType === "repl" && (await this.notebookService.canResolve(t.notebookType)) : !1;
  }
  isOpen(e, t) {
    return this.handles(e) ? t instanceof WQ && xc(e.resource, t.resource) : !1;
  }
  createEditor(e) {
    return this.instantiationService.createInstance(WQ, e.resource, void 0);
  }
  async _installHandler() {
    await this.extensionService.whenInstalledExtensionsRegistered(), this._register(this.workingCopyEditorService.registerHandler(this));
  }
  _getNotebookType(e) {
    return JVt.parse(e.typeId);
  }
};