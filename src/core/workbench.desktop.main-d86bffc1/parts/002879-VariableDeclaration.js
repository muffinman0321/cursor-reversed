var A9 = ze,
  qN = class extends jx {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
      super(qN.ID, e, t, u), this.keybindingsService = n, this.contextMenuService = i, this.keybindingEditingService = r, this.contextKeyService = s, this.notificationService = o, this.clipboardService = a, this.instantiationService = c, this.editorService = l, this.configurationService = h, this.accessibilityService = p, this._onDefineWhenExpression = this._register(new be()), this.onDefineWhenExpression = this._onDefineWhenExpression.event, this._onRejectWhenExpression = this._register(new be()), this.onRejectWhenExpression = this._onRejectWhenExpression.event, this._onAcceptWhenExpression = this._register(new be()), this.onAcceptWhenExpression = this._onAcceptWhenExpression.event, this._onLayout = this._register(new be()), this.onLayout = this._onLayout.event, this.keybindingsEditorModel = null, this.unAssignedKeybindingItemToRevealAndFocus = null, this.tableEntries = [], this.dimension = null, this.latestEmptyFilters = [], this.delayedFiltering = new bg(300), this._register(n.onDidUpdateKeybindings(() => this.render(!!this.keybindingFocusContextKey.get()))), this.keybindingsEditorContextKey = DB.bindTo(this.contextKeyService), this.searchFocusContextKey = x1r.bindTo(this.contextKeyService), this.keybindingFocusContextKey = sFe.bindTo(this.contextKeyService), this.searchHistoryDelayer = new bg(500), this.recordKeysAction = new dr(LCm, k(8493, null), Ft.asClassName(V5y)), this.recordKeysAction.checked = !1, this.sortByPrecedenceAction = new dr(NCm, k(8494, null), Ft.asClassName(q5y)), this.sortByPrecedenceAction.checked = !1, this.overflowWidgetsDomNode = A9(".keybindings-overflow-widgets-container.monaco-editor");
    }
    create(e) {
      super.create(e), this._register(Hot({
        name: "keybindingsEditor",
        focusNotifiers: [this],
        focusNextWidget: () => {
          this.searchWidget.hasFocus() && this.focusKeybindings();
        },
        focusPreviousWidget: () => {
          this.searchWidget.hasFocus() || this.focusSearch();
        }
      }));
    }
    createEditor(e) {
      const t = Ze(e, A9("div", {
        class: "keybindings-editor"
      }));
      this.createAriaLabelElement(t), this.createOverlayContainer(t), this.createHeader(t), this.createBody(t);
    }
    setInput(e, t, n, i) {
      return this.keybindingsEditorContextKey.set(!0), super.setInput(e, t, n, i).then(() => this.render(!!(t && t.preserveFocus)));
    }
    clearInput() {
      super.clearInput(), this.keybindingsEditorContextKey.reset(), this.keybindingFocusContextKey.reset();
    }
    layout(e) {
      this.dimension = e, this.layoutSearchWidget(e), this.overlayContainer.style.width = e.width + "px", this.overlayContainer.style.height = e.height + "px", this.defineKeybindingWidget.layout(this.dimension), this.layoutKeybindingsTable(), this._onLayout.fire();
    }
    focus() {
      super.focus();
      const e = this.activeKeybindingEntry;
      e ? this.selectEntry(e) : tN || this.searchWidget.focus();
    }
    get activeKeybindingEntry() {
      const e = this.keybindingsTable.getFocusedElements()[0];
      return e && e.templateId === Hat ? e : null;
    }
    async defineKeybinding(e, t) {
      this.selectEntry(e), this.showOverlayContainer();
      try {
        const n = await this.defineKeybindingWidget.define();
        n && (await this.updateKeybinding(e, n, e.keybindingItem.when, t));
      } catch (n) {
        this.onKeybindingEditingError(n);
      } finally {
        this.hideOverlayContainer(), this.selectEntry(e);
      }
    }
    defineWhenExpression(e) {
      e.keybindingItem.keybinding && (this.selectEntry(e), this._onDefineWhenExpression.fire(e));
    }
    rejectWhenExpression(e) {
      this._onRejectWhenExpression.fire(e);
    }
    acceptWhenExpression(e) {
      this._onAcceptWhenExpression.fire(e);
    }
    async updateKeybinding(e, t, n, i) {
      ((e.keybindingItem.keybinding ? e.keybindingItem.keybinding.getUserSettingsLabel() : "") !== t || e.keybindingItem.when !== n) && (i ? await this.keybindingEditingService.addKeybinding(e.keybindingItem.keybindingItem, t, n || void 0) : await this.keybindingEditingService.editKeybinding(e.keybindingItem.keybindingItem, t, n || void 0), e.keybindingItem.keybinding || (this.unAssignedKeybindingItemToRevealAndFocus = e));
    }
    async removeKeybinding(e) {
      if (this.selectEntry(e), e.keybindingItem.keybinding) try {
        await this.keybindingEditingService.removeKeybinding(e.keybindingItem.keybindingItem), this.focus();
      } catch (t) {
        this.onKeybindingEditingError(t), this.selectEntry(e);
      }
    }
    async resetKeybinding(e) {
      this.selectEntry(e);
      try {
        await this.keybindingEditingService.resetKeybinding(e.keybindingItem.keybindingItem), e.keybindingItem.keybinding || (this.unAssignedKeybindingItemToRevealAndFocus = e), this.selectEntry(e);
      } catch (t) {
        this.onKeybindingEditingError(t), this.selectEntry(e);
      }
    }
    async copyKeybinding(e) {
      this.selectEntry(e);
      const t = {
        key: e.keybindingItem.keybinding && e.keybindingItem.keybinding.getUserSettingsLabel() || "",
        command: e.keybindingItem.command
      };
      e.keybindingItem.when && (t.when = e.keybindingItem.when), await this.clipboardService.writeText(JSON.stringify(t, null, "  "));
    }
    async copyKeybindingCommand(e) {
      this.selectEntry(e), await this.clipboardService.writeText(e.keybindingItem.command);
    }
    async copyKeybindingCommandTitle(e) {
      this.selectEntry(e), await this.clipboardService.writeText(e.keybindingItem.commandLabel);
    }
    focusSearch() {
      this.searchWidget.focus();
    }
    search(e) {
      this.focusSearch(), this.searchWidget.setValue(e), this.selectEntry(0);
    }
    clearSearchResults() {
      this.searchWidget.clear();
    }
    showSimilarKeybindings(e) {
      const t = `"${e.keybindingItem.keybinding.getAriaLabel()}"`;
      t !== this.searchWidget.getValue() && this.searchWidget.setValue(t);
    }
    createAriaLabelElement(e) {
      this.ariaLabelElement = Ze(e, ze("")), this.ariaLabelElement.setAttribute("id", "keybindings-editor-aria-label-element"), this.ariaLabelElement.setAttribute("aria-live", "assertive");
    }
    createOverlayContainer(e) {
      this.overlayContainer = Ze(e, A9(".overlay-container")), this.overlayContainer.style.position = "absolute", this.overlayContainer.style.zIndex = "40", this.defineKeybindingWidget = this._register(this.instantiationService.createInstance(WIe, this.overlayContainer, {
        confirmOnBlur: !1
      })), this._register(this.defineKeybindingWidget.onDidChange(t => this.defineKeybindingWidget.printExisting(this.keybindingsEditorModel.fetch(`"${t}"`).length))), this._register(this.defineKeybindingWidget.onShowExistingKeybidings(t => this.searchWidget.setValue(`"${t}"`))), this.hideOverlayContainer();
    }
    showOverlayContainer() {
      this.overlayContainer.style.display = "block";
    }
    hideOverlayContainer() {
      this.overlayContainer.style.display = "none";
    }
    createHeader(e) {
      this.headerContainer = Ze(e, A9(".keybindings-header"));
      const t = k(8495, null),
        n = k(8496, null),
        i = new dr(PCm, k(8497, null), Ft.asClassName(WXp), !1, async () => this.clearSearchResults()),
        r = Ze(this.headerContainer, A9(".search-container"));
      this.searchWidget = this._register(this.instantiationService.createInstance(HSr, r, {
        ariaLabel: t,
        placeholder: t,
        focusKey: this.searchFocusContextKey,
        ariaLabelledBy: "keybindings-editor-aria-label-element",
        recordEnter: !0,
        quoteRecordedKeys: !0,
        history: new Set(this.getMemento(0, 0).searchHistory ?? []),
        inputBoxStyles: wXe({
          inputBorder: ERt
        })
      })), this._register(this.searchWidget.onDidChange(c => {
        i.enabled = !!c, this.delayedFiltering.trigger(() => this.filterKeybindings()), this.updateSearchOptions();
      })), this._register(this.searchWidget.onEscape(() => this.recordKeysAction.checked = !1)), this.actionsContainer = Ze(r, ze(".keybindings-search-actions-container"));
      const s = this.createRecordingBadge(this.actionsContainer);
      this._register(this.sortByPrecedenceAction.onDidChange(c => {
        c.checked !== void 0 && this.renderKeybindingsEntries(!1), this.updateSearchOptions();
      })), this._register(this.recordKeysAction.onDidChange(c => {
        c.checked !== void 0 && (s.classList.toggle("disabled", !c.checked), c.checked ? (this.searchWidget.inputBox.setPlaceHolder(n), this.searchWidget.inputBox.setAriaLabel(n), this.searchWidget.startRecordingKeys(), this.searchWidget.focus()) : (this.searchWidget.inputBox.setPlaceHolder(t), this.searchWidget.inputBox.setAriaLabel(t), this.searchWidget.stopRecordingKeys(), this.searchWidget.focus()), this.updateSearchOptions());
      }));
      const o = [this.recordKeysAction, this.sortByPrecedenceAction, i],
        a = this._register(new yve(this.actionsContainer, this.contextMenuService, {
          actionViewItemProvider: (c, l) => {
            if (c.id === this.sortByPrecedenceAction.id || c.id === this.recordKeysAction.id) return new Zil(null, c, {
              ...l,
              keybinding: this.keybindingsService.lookupKeybinding(c.id)?.getLabel(),
              toggleStyles: C$
            });
          },
          getKeyBinding: c => this.keybindingsService.lookupKeybinding(c.id)
        }));
      a.setActions(o), this._register(this.keybindingsService.onDidUpdateKeybindings(() => a.setActions(o)));
    }
    updateSearchOptions() {
      const e = this.input;
      e && (e.searchOptions = {
        searchValue: this.searchWidget.getValue(),
        recordKeybindings: !!this.recordKeysAction.checked,
        sortByPrecedence: !!this.sortByPrecedenceAction.checked
      });
    }
    createRecordingBadge(e) {
      const t = Ze(e, ze(".recording-badge.monaco-count-badge.long.disabled"));
      return t.textContent = k(8498, null), t.style.backgroundColor = Ps(rse), t.style.color = Ps(kMe), t.style.border = `1px solid ${Ps(hc)}`, t;
    }
    layoutSearchWidget(e) {
      this.searchWidget.layout(e), this.headerContainer.classList.toggle("small", e.width < 400), this.searchWidget.inputBox.inputElement.style.paddingRight = `${$P(this.actionsContainer) + 12}px`;
    }
    createBody(e) {
      const t = Ze(e, A9(".keybindings-body"));
      this.createTable(t);
    }
    createTable(e) {
      this.keybindingsTableContainer = Ze(e, A9(".keybindings-table-container")), this.keybindingsTable = this._register(this.instantiationService.createInstance(C6e, "KeybindingsEditor", this.keybindingsTableContainer, new oKS(), [{
        label: "",
        tooltip: "",
        weight: 0,
        minimumWidth: 40,
        maximumWidth: 40,
        templateId: ynn.TEMPLATE_ID,
        project(t) {
          return t;
        }
      }, {
        label: k(8499, null),
        tooltip: "",
        weight: .3,
        templateId: Snn.TEMPLATE_ID,
        project(t) {
          return t;
        }
      }, {
        label: k(8500, null),
        tooltip: "",
        weight: .2,
        templateId: h0m.TEMPLATE_ID,
        project(t) {
          return t;
        }
      }, {
        label: k(8501, null),
        tooltip: "",
        weight: .35,
        templateId: wnn.TEMPLATE_ID,
        project(t) {
          return t;
        }
      }, {
        label: k(8502, null),
        tooltip: "",
        weight: .15,
        templateId: knn.TEMPLATE_ID,
        project(t) {
          return t;
        }
      }], [this.instantiationService.createInstance(ynn, this), this.instantiationService.createInstance(Snn), this.instantiationService.createInstance(h0m), this.instantiationService.createInstance(wnn, this), this.instantiationService.createInstance(knn)], {
        identityProvider: {
          getId: t => t.id
        },
        horizontalScrolling: !1,
        accessibilityProvider: new cKS(this.configurationService),
        keyboardNavigationLabelProvider: {
          getKeyboardNavigationLabel: t => t.keybindingItem.commandLabel || t.keybindingItem.command
        },
        overrideStyles: {
          listBackground: Fh
        },
        multipleSelectionSupport: !1,
        setRowLineHeight: !1,
        openOnSingleClick: !1,
        transformOptimization: !1
      })), this._register(this.keybindingsTable.onContextMenu(t => this.onContextMenu(t))), this._register(this.keybindingsTable.onDidChangeFocus(t => this.onFocusChange())), this._register(this.keybindingsTable.onDidFocus(() => {
        this.keybindingsTable.getHTMLElement().classList.add("focused"), this.onFocusChange();
      })), this._register(this.keybindingsTable.onDidBlur(() => {
        this.keybindingsTable.getHTMLElement().classList.remove("focused"), this.keybindingFocusContextKey.reset();
      })), this._register(this.keybindingsTable.onDidOpen(t => {
        if (t.browserEvent?.defaultPrevented) return;
        const n = this.activeKeybindingEntry;
        n && this.defineKeybinding(n, !1);
      })), Ze(this.keybindingsTableContainer, this.overflowWidgetsDomNode);
    }
    async render(e) {
      if (this.input) {
        const t = this.input;
        this.keybindingsEditorModel = await t.resolve(), await this.keybindingsEditorModel.resolve(this.getActionsLabels()), this.renderKeybindingsEntries(!1, e), t.searchOptions ? (this.recordKeysAction.checked = t.searchOptions.recordKeybindings, this.sortByPrecedenceAction.checked = t.searchOptions.sortByPrecedence, this.searchWidget.setValue(t.searchOptions.searchValue)) : this.updateSearchOptions();
      }
    }
    getActionsLabels() {
      const e = new Map();
      for (const t of YC.getEditorActions()) e.set(t.id, t.label);
      for (const t of Fn.getMenuItems(Le.CommandPalette)) if ($Ce(t)) {
        const n = typeof t.command.title == "string" ? t.command.title : t.command.title.value,
          i = t.command.category ? typeof t.command.category == "string" ? t.command.category : t.command.category.value : void 0;
        e.set(t.command.id, i ? `${i}: ${n}` : n);
      }
      return e;
    }
    filterKeybindings() {
      this.renderKeybindingsEntries(this.searchWidget.hasFocus()), this.searchHistoryDelayer.trigger(() => {
        this.searchWidget.inputBox.addToHistory(), this.getMemento(0, 0).searchHistory = this.searchWidget.inputBox.getHistory(), this.saveState();
      });
    }
    clearKeyboardShortcutSearchHistory() {
      this.searchWidget.inputBox.clearHistory(), this.getMemento(0, 0).searchHistory = this.searchWidget.inputBox.getHistory(), this.saveState();
    }
    renderKeybindingsEntries(e, t) {
      if (this.keybindingsEditorModel) {
        const n = this.searchWidget.getValue(),
          i = this.keybindingsEditorModel.fetch(n, this.sortByPrecedenceAction.checked);
        this.accessibilityService.alert(k(8503, null, i.length)), this.ariaLabelElement.setAttribute("aria-label", this.getAriaLabel(i)), i.length === 0 && this.latestEmptyFilters.push(n);
        const r = this.keybindingsTable.getSelection()[0];
        if (this.tableEntries = i, this.keybindingsTable.splice(0, this.keybindingsTable.length, this.tableEntries), this.layoutKeybindingsTable(), e) this.keybindingsTable.setSelection([]), this.keybindingsTable.setFocus([]);else if (this.unAssignedKeybindingItemToRevealAndFocus) {
          const s = this.getNewIndexOfUnassignedKeybinding(this.unAssignedKeybindingItemToRevealAndFocus);
          s !== -1 && (this.keybindingsTable.reveal(s, .2), this.selectEntry(s)), this.unAssignedKeybindingItemToRevealAndFocus = null;
        } else r !== -1 && r < this.tableEntries.length ? this.selectEntry(r, t) : this.editorService.activeEditorPane === this && !t && this.focus();
      }
    }
    getAriaLabel(e) {
      return this.sortByPrecedenceAction.checked ? k(8504, null, e.length) : k(8505, null, e.length);
    }
    layoutKeybindingsTable() {
      if (!this.dimension) return;
      const e = this.dimension.height - (Nk(this.headerContainer).height + 12);
      this.keybindingsTableContainer.style.height = `${e}px`, this.keybindingsTable.layout(e);
    }
    getIndexOf(e) {
      const t = this.tableEntries.indexOf(e);
      if (t === -1) {
        for (let n = 0; n < this.tableEntries.length; n++) if (this.tableEntries[n].id === e.id) return n;
      }
      return t;
    }
    getNewIndexOfUnassignedKeybinding(e) {
      for (let t = 0; t < this.tableEntries.length; t++) {
        const n = this.tableEntries[t];
        if (n.templateId === Hat && n.keybindingItem.command === e.keybindingItem.command) return t;
      }
      return -1;
    }
    selectEntry(e, t = !0) {
      const n = typeof e == "number" ? e : this.getIndexOf(e);
      n !== -1 && n < this.keybindingsTable.length && (t && (this.keybindingsTable.domFocus(), this.keybindingsTable.setFocus([n])), this.keybindingsTable.setSelection([n]));
    }
    focusKeybindings() {
      this.keybindingsTable.domFocus();
      const e = this.keybindingsTable.getFocus();
      this.keybindingsTable.setFocus([e.length ? e[0] : 0]);
    }
    selectKeybinding(e) {
      this.selectEntry(e);
    }
    recordSearchKeys() {
      this.recordKeysAction.checked = !0;
    }
    toggleSortByPrecedence() {
      this.sortByPrecedenceAction.checked = !this.sortByPrecedenceAction.checked;
    }
    onContextMenu(e) {
      if (e.element && e.element.templateId === Hat) {
        const t = e.element;
        this.selectEntry(t), this.contextMenuService.showContextMenu({
          getAnchor: () => e.anchor,
          getActions: () => [this.createCopyAction(t), this.createCopyCommandAction(t), this.createCopyCommandTitleAction(t), new Jc(), ...(t.keybindingItem.keybinding ? [this.createDefineKeybindingAction(t), this.createAddKeybindingAction(t)] : [this.createDefineKeybindingAction(t)]), new Jc(), this.createRemoveAction(t), this.createResetAction(t), new Jc(), this.createDefineWhenExpressionAction(t), new Jc(), this.createShowConflictsAction(t)]
        });
      }
    }
    onFocusChange() {
      this.keybindingFocusContextKey.reset();
      const e = this.keybindingsTable.getFocusedElements()[0];
      e && e.templateId === Hat && this.keybindingFocusContextKey.set(!0);
    }
    createDefineKeybindingAction(e) {
      return {
        label: e.keybindingItem.keybinding ? k(8506, null) : k(8507, null),
        enabled: !0,
        id: A1r,
        run: () => this.defineKeybinding(e, !1)
      };
    }
    createAddKeybindingAction(e) {
      return {
        label: k(8508, null),
        enabled: !0,
        id: OCm,
        run: () => this.defineKeybinding(e, !0)
      };
    }
    createDefineWhenExpressionAction(e) {
      return {
        label: k(8509, null),
        enabled: !!e.keybindingItem.keybinding,
        id: FCm,
        run: () => this.defineWhenExpression(e)
      };
    }
    createRemoveAction(e) {
      return {
        label: k(8510, null),
        enabled: !!e.keybindingItem.keybinding,
        id: BCm,
        run: () => this.removeKeybinding(e)
      };
    }
    createResetAction(e) {
      return {
        label: k(8511, null),
        enabled: !e.keybindingItem.keybindingItem.isDefault,
        id: UCm,
        run: () => this.resetKeybinding(e)
      };
    }
    createShowConflictsAction(e) {
      return {
        label: k(8512, null),
        enabled: !!e.keybindingItem.keybinding,
        id: GCm,
        run: () => this.showSimilarKeybindings(e)
      };
    }
    createCopyAction(e) {
      return {
        label: k(8513, null),
        enabled: !0,
        id: $Cm,
        run: () => this.copyKeybinding(e)
      };
    }
    createCopyCommandAction(e) {
      return {
        label: k(8514, null),
        enabled: !0,
        id: HCm,
        run: () => this.copyKeybindingCommand(e)
      };
    }
    createCopyCommandTitleAction(e) {
      return {
        label: k(8515, null),
        enabled: !!e.keybindingItem.commandLabel,
        id: WCm,
        run: () => this.copyKeybindingCommandTitle(e)
      };
    }
    onKeybindingEditingError(e) {
      this.notificationService.error(typeof e == "string" ? e : k(8516, null, `${e}`));
    }
  };
qN.ID = "workbench.editor.keybindings", qN = re([C(1, Gr), C(2, Yr), C(3, Jo), C(4, vrt), C(5, Tn), C(6, pi), C(7, Fu), C(8, wt), C(9, hn), C(10, _n), C(11, qt), C(12, Cm)], qN);
var oKS = class {
    constructor() {
      this.headerRowHeight = 30;
    }
    getHeight(e) {
      if (e.templateId === Hat) {
        const t = e.keybindingItem.commandLabel && e.commandIdMatches,
          n = !!e.commandDefaultLabelMatches,
          i = !!e.extensionIdMatches;
        if (t && n) return 60;
        if (i || t || n) return 40;
      }
      return 24;
    }
  },
  ynn = class {
    constructor(e, t) {
      this.keybindingsEditor = e, this.keybindingsService = t, this.templateId = ynn.TEMPLATE_ID;
    }
    renderTemplate(e) {
      const t = Ze(e, A9(".actions"));
      return {
        actionBar: new pm(t)
      };
    }
    renderElement(e, t, n, i) {
      n.actionBar.clear();
      const r = [];
      e.keybindingItem.keybinding ? r.push(this.createEditAction(e)) : r.push(this.createAddAction(e)), n.actionBar.push(r, {
        icon: !0
      });
    }
    createEditAction(e) {
      const t = this.keybindingsService.lookupKeybinding(A1r);
      return {
        class: Ft.asClassName(z5y),
        enabled: !0,
        id: "editKeybinding",
        tooltip: t ? k(8517, null, `(${t.getLabel()})`) : k(8518, null),
        run: () => this.keybindingsEditor.defineKeybinding(e, !1)
      };
    }
    createAddAction(e) {
      const t = this.keybindingsService.lookupKeybinding(A1r);
      return {
        class: Ft.asClassName(K5y),
        enabled: !0,
        id: "addKeybinding",
        tooltip: t ? k(8519, null, `(${t.getLabel()})`) : k(8520, null),
        run: () => this.keybindingsEditor.defineKeybinding(e, !1)
      };
    }
    disposeTemplate(e) {
      e.actionBar.dispose();
    }
  };
ynn.TEMPLATE_ID = "actions", ynn = re([C(1, Yr)], ynn);
var Snn = class {
  constructor(e) {
    this._hoverService = e, this.templateId = Snn.TEMPLATE_ID;
  }
  renderTemplate(e) {
    const t = Ze(e, A9(".command")),
      n = this._hoverService.setupManagedHover(dh("mouse"), t, ""),
      i = Ze(t, A9(".command-label")),
      r = new nT(i),
      s = Ze(t, A9(".command-default-label")),
      o = new nT(s),
      a = Ze(t, A9(".command-id.code")),
      c = new nT(a);
    return {
      commandColumn: t,
      commandColumnHover: n,
      commandLabelContainer: i,
      commandLabel: r,
      commandDefaultLabelContainer: s,
      commandDefaultLabel: o,
      commandIdLabelContainer: a,
      commandIdLabel: c
    };
  }
  renderElement(e, t, n, i) {
    const r = e.keybindingItem,
      s = !!(r.commandLabel && e.commandIdMatches),
      o = !!e.commandDefaultLabelMatches;
    n.commandColumn.classList.toggle("vertical-align-column", s || o);
    const a = r.commandLabel ? k(8521, null, r.commandLabel, r.command) : r.command;
    n.commandColumn.setAttribute("aria-label", a), n.commandColumnHover.update(a), r.commandLabel ? (n.commandLabelContainer.classList.remove("hide"), n.commandLabel.set(r.commandLabel, e.commandLabelMatches)) : (n.commandLabelContainer.classList.add("hide"), n.commandLabel.set(void 0)), e.commandDefaultLabelMatches ? (n.commandDefaultLabelContainer.classList.remove("hide"), n.commandDefaultLabel.set(r.commandDefaultLabel, e.commandDefaultLabelMatches)) : (n.commandDefaultLabelContainer.classList.add("hide"), n.commandDefaultLabel.set(void 0)), e.commandIdMatches || !r.commandLabel ? (n.commandIdLabelContainer.classList.remove("hide"), n.commandIdLabel.set(r.command, e.commandIdMatches)) : (n.commandIdLabelContainer.classList.add("hide"), n.commandIdLabel.set(void 0));
  }
  disposeTemplate(e) {
    e.commandColumnHover.dispose(), e.commandDefaultLabel.dispose(), e.commandIdLabel.dispose(), e.commandLabel.dispose();
  }
};
Snn.TEMPLATE_ID = "commands", Snn = re([C(0, _a)], Snn);
var d0m = class atg {
  constructor() {
    this.templateId = atg.TEMPLATE_ID;
  }
  renderTemplate(t) {
    const n = Ze(t, A9(".keybinding"));
    return {
      keybindingLabel: new Cve(Ze(n, A9("div.keybinding-label")), dp, CXe)
    };
  }
  renderElement(t, n, i, r) {
    t.keybindingItem.keybinding ? i.keybindingLabel.set(t.keybindingItem.keybinding, t.keybindingMatches) : i.keybindingLabel.set(void 0, void 0);
  }
  disposeTemplate(t) {
    t.keybindingLabel.dispose();
  }
};
d0m.TEMPLATE_ID = "keybindings";
var h0m = d0m;
function aKS(e, t) {
  const n = new We();
  return n.add(Yt(e, On.CLICK, l$c(t))), n.add(Yt(e, On.KEY_UP, i => {
    const r = new Cu(i);
    (r.equals(ve.Space) || r.equals(ve.Enter)) && (i.preventDefault(), i.stopPropagation(), t());
  })), n;
}
var knn = class {
  constructor(e, t) {
    this.extensionsWorkbenchService = e, this.hoverService = t, this.templateId = knn.TEMPLATE_ID;
  }
  renderTemplate(e) {
    const t = Ze(e, A9(".source")),
      n = this.hoverService.setupManagedHover(dh("mouse"), t, ""),
      i = new nT(Ze(t, A9(".source-label"))),
      r = Ze(t, A9(".extension-container")),
      s = Ze(r, A9("a.extension-label", {
        tabindex: 0
      })),
      o = new nT(Ze(r, A9(".extension-id-container.code")));
    return {
      sourceColumn: t,
      sourceColumnHover: n,
      sourceLabel: i,
      extensionLabel: s,
      extensionContainer: r,
      extensionId: o,
      disposables: new We()
    };
  }
  renderElement(e, t, n, i) {
    if (n.disposables.clear(), ns(e.keybindingItem.source)) n.extensionContainer.classList.add("hide"), n.sourceLabel.element.classList.remove("hide"), n.sourceColumnHover.update(""), n.sourceLabel.set(e.keybindingItem.source || "-", e.sourceMatches);else {
      n.extensionContainer.classList.remove("hide"), n.sourceLabel.element.classList.add("hide");
      const r = e.keybindingItem.source,
        s = r.displayName ?? r.identifier.value;
      n.sourceColumnHover.update(k(8522, null, s)), n.extensionLabel.textContent = s, n.disposables.add(aKS(n.extensionLabel, () => {
        this.extensionsWorkbenchService.open(r.identifier.value);
      })), e.extensionIdMatches ? (n.extensionId.element.classList.remove("hide"), n.extensionId.set(r.identifier.value, e.extensionIdMatches)) : (n.extensionId.element.classList.add("hide"), n.extensionId.set(void 0));
    }
  }
  disposeTemplate(e) {
    e.sourceColumnHover.dispose(), e.disposables.dispose(), e.sourceLabel.dispose(), e.extensionId.dispose();
  }
};
knn.TEMPLATE_ID = "source", knn = re([C(0, mh), C(1, _a)], knn);
var yya = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._onDidAccept = this._register(new be()), this.onDidAccept = this._onDidAccept.event, this._onDidReject = this._register(new be()), this.onDidReject = this._onDidReject.event;
    const r = FKn.bindTo(i);
    this.input = this._register(n.createInstance(bnn, "keyboardshortcutseditor#wheninput", e, {
      provideResults: () => {
        const s = [];
        for (const o of Mt.all()) s.push({
          label: o.key,
          documentation: o.description,
          detail: o.type,
          kind: 14
        });
        return s;
      },
      triggerCharacters: ["!", " "],
      wordDefinition: /[a-zA-Z.]+/,
      alwaysShowSuggestions: !0
    }, "", "keyboardshortcutseditor#wheninput", {
      focusContextKey: r,
      overflowWidgetsDomNode: t.overflowWidgetsDomNode
    })), this._register(Yt(this.input.element, On.DBLCLICK, s => Xc.stop(s))), this._register(en(() => r.reset())), this._register(t.onAcceptWhenExpression(() => this._onDidAccept.fire(this.input.getValue()))), this._register(It.any(t.onRejectWhenExpression, this.input.onDidBlur)(() => this._onDidReject.fire()));
  }
  layout(e) {
    this.input.layout(e);
  }
  show(e) {
    this.input.setValue(e), this.input.focus(!0);
  }
};
yya = re([C(2, wt), C(3, Tn)], yya);
var wnn = class {
  constructor(e, t, n) {
    this.keybindingsEditor = e, this.hoverService = t, this.instantiationService = n, this.templateId = wnn.TEMPLATE_ID;
  }
  renderTemplate(e) {
    const t = Ze(e, A9(".when")),
      n = Ze(t, A9("div.when-label")),
      i = new nT(n),
      r = Ze(t, A9("div.when-input-container"));
    return {
      element: t,
      whenLabelContainer: n,
      whenLabel: i,
      whenInputContainer: r,
      disposables: new We()
    };
  }
  renderElement(e, t, n, i) {
    n.disposables.clear();
    const r = n.disposables.add(new We());
    n.disposables.add(this.keybindingsEditor.onDefineWhenExpression(s => {
      if (e === s) {
        n.element.classList.add("input-mode");
        const o = r.add(this.instantiationService.createInstance(yya, n.whenInputContainer, this.keybindingsEditor));
        o.layout(new Pc(n.element.parentElement.clientWidth, 18)), o.show(e.keybindingItem.when || "");
        const a = () => {
          r.clear(), n.element.classList.remove("input-mode"), n.element.parentElement.style.paddingLeft = "10px", Hd(n.whenInputContainer);
        };
        r.add(o.onDidAccept(c => {
          a(), this.keybindingsEditor.updateKeybinding(e, e.keybindingItem.keybinding && e.keybindingItem.keybinding.getUserSettingsLabel() || "", c), this.keybindingsEditor.selectKeybinding(e);
        })), r.add(o.onDidReject(() => {
          a(), this.keybindingsEditor.selectKeybinding(e);
        })), n.element.parentElement.style.paddingLeft = "0px";
      }
    })), n.whenLabelContainer.classList.toggle("code", !!e.keybindingItem.when), n.whenLabelContainer.classList.toggle("empty", !e.keybindingItem.when), e.keybindingItem.when ? (n.whenLabel.set(e.keybindingItem.when, e.whenMatches, e.keybindingItem.when), n.disposables.add(this.hoverService.setupManagedHover(dh("mouse"), n.element, e.keybindingItem.when))) : n.whenLabel.set("-");
  }
  disposeTemplate(e) {
    e.disposables.dispose(), e.whenLabel.dispose();
  }
};
wnn.TEMPLATE_ID = "when", wnn = re([C(1, _a), C(2, wt)], wnn);
var cKS = class {
  constructor(e) {
    this.configurationService = e;
  }
  getWidgetAriaLabel() {
    return k(8523, null);
  }
  getAriaLabel({
    keybindingItem: e
  }) {
    const t = [e.commandLabel ? e.commandLabel : e.command, e.keybinding?.getAriaLabel() || k(8524, null), e.when ? e.when : k(8525, null), ns(e.source) ? e.source : e.source.description ?? e.source.identifier.value];
    if (this.configurationService.getValue("accessibility.verbosity.keybindingsEditor")) {
      const n = k(8526, null);
      t.push(n);
    }
    return t.join(", ");
  }
};
Nt("keybindingTable.headerBackground", Qki, "Background color for the keyboard shortcuts table header."), Nt("keybindingTable.rowsBackground", Qki, "Background color for the keyboard shortcuts table alternating rows."), yx((e, t) => {
  const n = e.getColor(pd);
  if (n) {
    const h = n.transparent(.8).makeOpaque(PXt(e));
    t.addRule(`.keybindings-editor > .keybindings-body > .keybindings-table-container .monaco-table .monaco-table-tr .monaco-table-td .code { color: ${h}; }`);
  }
  const i = e.getColor(CMe),
    r = e.getColor(wY);
  if (i && r) {
    const h = i.transparent(.8).makeOpaque(r);
    t.addRule(`.keybindings-editor > .keybindings-body > .keybindings-table-container .monaco-table.focused .monaco-list-row.selected .monaco-table-tr .monaco-table-td .code { color: ${h}; }`);
  }
  const s = e.getColor(sos),
    o = e.getColor(WW);
  if (s && o) {
    const h = s.transparent(.8).makeOpaque(o);
    t.addRule(`.keybindings-editor > .keybindings-body > .keybindings-table-container .monaco-table .monaco-list-row.selected .monaco-table-tr .monaco-table-td .code { color: ${h}; }`);
  }
  const a = e.getColor(rBt),
    c = e.getColor(sft);
  if (a && c) {
    const h = a.transparent(.8).makeOpaque(c);
    t.addRule(`.keybindings-editor > .keybindings-body > .keybindings-table-container .monaco-table.focused .monaco-list-row.focused .monaco-table-tr .monaco-table-td .code { color: ${h}; }`);
  }
  const l = e.getColor(oBt),
    u = e.getColor(TMe);
  if (l && u) {
    const h = l.transparent(.8).makeOpaque(u);
    t.addRule(`.keybindings-editor > .keybindings-body > .keybindings-table-container .monaco-table.focused .monaco-list-row:hover:not(.focused):not(.selected) .monaco-table-tr .monaco-table-td .code { color: ${h}; }`);
  }
}), $i(), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(qN, qN.ID, k(8564, null)), [new uc(jOe)]);
var lKS = class {
  canSerialize(e) {
    return !0;
  }
  serialize(e) {
    return "";
  }
  deserialize(e) {
    return e.createInstance(jOe);
  }
};
yn.as(Bh.EditorFactory).registerEditorSerializer(jOe.ID, lKS);