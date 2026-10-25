var zSe = ze,
  Nya = k(8613, null),
  X0m = "workbench.settings.settingsSearchTocBehavior",
  vYS = "settingsEditorState",
  tS = class extends jx {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w) {
      super(tS.ID, e, i, l), this.configurationService = t, this.preferencesService = r, this.instantiationService = s, this.preferencesSearchService = o, this.logService = a, this.storageService = l, this.editorGroupService = u, this.workspaceTrustManagementService = h, this.extensionService = p, this.languageService = g, this.extensionManagementService = f, this.productService = v, this.extensionGalleryService = b, this.editorProgressService = y, this.settingsTreeModel = this._register(new on()), this.searchInProgress = null, this.pendingSettingUpdate = null, this._searchResultModel = this._register(new on()), this.searchResultLabel = null, this.settingsOrderByTocIndex = null, this.pendingSettingsTreeAnchor = new gKS(), this._currentFocusContext = 0, this.hasWarnedMissingSettings = !1, this.tocTreeDisposed = !1, this.tocFocusedElement = null, this.treeFocusedElement = null, this.settingsTreeScrollTop = 0, this.installedExtensionIds = [], this.dismissedExtensionSettings = [], this.DISMISSED_EXTENSION_SETTINGS_STORAGE_KEY = "settingsEditor2.dismissedExtensionSettings", this.DISMISSED_EXTENSION_SETTINGS_DELIMITER = "	", this.searchDelayer = new bg(300), this.viewState = {
        settingsTarget: 3
      }, this.settingFastUpdateDelayer = new bg(tS.SETTING_UPDATE_FAST_DEBOUNCE), this.settingSlowUpdateDelayer = new bg(tS.SETTING_UPDATE_SLOW_DEBOUNCE), this.searchInputDelayer = new bg(tS.SEARCH_DEBOUNCE), this.updatedConfigSchemaDelayer = new bg(tS.CONFIG_SCHEMA_UPDATE_DELAYER), this.inSettingsEditorContextKey = rFe.bindTo(c), this.searchFocusContextKey = OKn.bindTo(c), this.tocRowFocused = DCm.bindTo(c), this.settingRowFocused = oya.bindTo(c), this.scheduledRefreshes = new Map(), this.editorMemento = this.getEditorMemento(u, n, vYS), this.dismissedExtensionSettings = this.storageService.get(this.DISMISSED_EXTENSION_SETTINGS_STORAGE_KEY, 0, "").split(this.DISMISSED_EXTENSION_SETTINGS_DELIMITER), this._register(t.onDidChangeConfiguration(E => {
        E.source !== 7 && this.onConfigUpdate(E.affectedKeys);
      })), this._register(w.onDidChangeCurrentProfile(E => {
        E.join(this.whenCurrentProfileChanged());
      })), this._register(h.onDidChangeTrust(() => {
        this.searchResultModel?.updateWorkspaceTrust(h.isWorkspaceTrusted()), this.settingsTreeModel.value && (this.settingsTreeModel.value.updateWorkspaceTrust(h.isWorkspaceTrusted()), this.renderTree());
      })), this._register(t.onDidChangeRestrictedSettings(E => {
        E.default.length && this.currentSettingsModel && this.updateElementsByKey(new Set(E.default));
      })), this._register(f.onDidInstallExtensions(() => {
        this.refreshInstalledExtensionsList();
      })), this._register(f.onDidUninstallExtension(() => {
        this.refreshInstalledExtensionsList();
      })), this.modelDisposables = this._register(new We()), VCm && !tS.SUGGESTIONS.includes(`@${DGe}`) && tS.SUGGESTIONS.push(`@${DGe}`), this.inputChangeListener = this._register(new on());
    }
    static shouldSettingUpdateFast(e) {
      return Array.isArray(e) ? !1 : e === Dy.Enum || e === Dy.Array || e === Dy.BooleanObject || e === Dy.Object || e === Dy.Complex || e === Dy.Boolean || e === Dy.Exclude || e === Dy.Include;
    }
    async whenCurrentProfileChanged() {
      this.updatedConfigSchemaDelayer.trigger(() => {
        this.dismissedExtensionSettings = this.storageService.get(this.DISMISSED_EXTENSION_SETTINGS_STORAGE_KEY, 0, "").split(this.DISMISSED_EXTENSION_SETTINGS_DELIMITER), this.onConfigUpdate(void 0, !0);
      });
    }
    get minimumWidth() {
      return tS.EDITOR_MIN_WIDTH;
    }
    get maximumWidth() {
      return Number.POSITIVE_INFINITY;
    }
    get minimumHeight() {
      return 180;
    }
    set minimumWidth(e) {}
    set maximumWidth(e) {}
    get currentSettingsModel() {
      return this.searchResultModel || this.settingsTreeModel.value;
    }
    get searchResultModel() {
      return this._searchResultModel.value ?? null;
    }
    set searchResultModel(e) {
      this._searchResultModel.value = e ?? void 0, this.rootElement.classList.toggle("search-mode", !!this._searchResultModel.value);
    }
    get focusedSettingDOMElement() {
      const e = this.settingsTree.getFocus()[0];
      if (e instanceof Jne) return this.settingRenderers.getDOMElementsForSettingKey(this.settingsTree.getHTMLElement(), e.setting.key)[0];
    }
    get currentFocusContext() {
      return this._currentFocusContext;
    }
    createEditor(e) {
      e.setAttribute("tabindex", "-1"), this.rootElement = Ze(e, zSe(".settings-editor", {
        tabindex: "-1"
      })), this.createHeader(this.rootElement), this.createBody(this.rootElement), this.addCtrlAInterceptor(this.rootElement), this.updateStyles(), this._register(Hot({
        name: "settingsEditor2",
        focusNotifiers: [this],
        focusNextWidget: () => {
          this.searchWidget.inputWidget.hasWidgetFocus() && this.focusTOC();
        },
        focusPreviousWidget: () => {
          this.searchWidget.inputWidget.hasWidgetFocus() || this.focusSearch();
        }
      }));
    }
    async setInput(e, t, n, i) {
      if (this.inSettingsEditorContextKey.set(!0), await super.setInput(e, t, n, i), !this.input) return;
      const r = await this.input.resolve();
      if (!(i.isCancellationRequested || !(r instanceof b0r))) {
        if (this.modelDisposables.clear(), this.modelDisposables.add(r.onDidChangeGroups(() => {
          this.updatedConfigSchemaDelayer.trigger(() => {
            this.onConfigUpdate(void 0, !1, !0);
          });
        })), this.defaultSettingsEditorModel = r, t = t || Iur({}), !this.viewState.settingsTarget || !this.settingsTargetsWidget.settingsTarget) {
          const s = t.viewState && t.viewState.settingsTarget;
          !t.target && !s && (t.target = 3);
        }
        this._setOptions(t), this.onConfigUpdate(void 0, !0).then(() => {
          this.inputChangeListener.value = e.onWillDispose(() => {
            this.searchWidget.setValue("");
          }), this.updateTreeScrollSync();
        }), await this.refreshInstalledExtensionsList();
      }
    }
    async refreshInstalledExtensionsList() {
      const e = await this.extensionManagementService.getInstalled();
      this.installedExtensionIds = e.filter(t => t.manifest.contributes?.configuration).map(t => t.identifier.id);
    }
    restoreCachedState() {
      const e = this.input && this.editorMemento.loadEditorState(this.group, this.input);
      if (e && typeof e.target == "object" && (e.target = Ae.revive(e.target)), e) {
        const t = e.target;
        this.settingsTargetsWidget.settingsTarget = t, this.viewState.settingsTarget = t, this.searchWidget.getValue() || this.searchWidget.setValue(e.searchQuery);
      }
      return this.input && this.editorMemento.clearEditorState(this.input, this.group), e ?? null;
    }
    getViewState() {
      return this.viewState;
    }
    setOptions(e) {
      super.setOptions(e), e && this._setOptions(e);
    }
    _setOptions(e) {
      e.focusSearch && !tN && this.focusSearch();
      const t = e.viewState ? e.viewState : void 0,
        n = t?.query ?? e.query;
      n !== void 0 && (this.searchWidget.setValue(n), this.viewState.query = n);
      const i = e.folderUri ?? t?.settingsTarget ?? e.target;
      i && this.settingsTargetsWidget.updateTarget(i);
    }
    clearInput() {
      this.inSettingsEditorContextKey.set(!1), super.clearInput();
    }
    layout(e) {
      if (this.dimension = e, !this.isVisible()) return;
      this.layoutSplitView(e);
      const n = Math.min(this.headerContainer.clientWidth, e.width) - 48 - 10 - this.countElement.clientWidth - this.controlsElement.clientWidth - 12;
      this.searchWidget.layout(new Pc(n, 20)), this.rootElement.classList.toggle("narrow-width", e.width < tS.NARROW_TOTAL_WIDTH);
    }
    focus() {
      if (super.focus(), this._currentFocusContext === 0) tN || this.focusSearch();else if (this._currentFocusContext === 3) {
        const e = this.focusedSettingDOMElement;
        if (e) {
          const t = e.querySelector(NS.CONTROL_SELECTOR);
          if (t) {
            t.focus();
            return;
          }
        }
      } else this._currentFocusContext === 2 ? this.settingsTree.domFocus() : this._currentFocusContext === 1 && this.tocTree.domFocus();
    }
    setEditorVisible(e) {
      super.setEditorVisible(e), e && this.pendingSettingsTreeAnchor.has() ? this.renderTree(void 0, !0) : e || setTimeout(() => {
        this.searchWidget.onHide(), this.settingRenderers.cancelSuggesters();
      }, 0);
    }
    focusSettings(e = !1) {
      if (this.settingsTree.getFocus().length || this.settingsTree.focusFirst(), this.settingsTree.domFocus(), e) {
        const n = this.settingsTree.getHTMLElement().querySelector(`.focused ${NS.CONTROL_SELECTOR}`);
        n && n.focus();
      }
    }
    focusTOC() {
      this.tocTree.domFocus();
    }
    showContextMenu() {
      const e = this.settingsTree.getFocus()[0],
        t = this.focusedSettingDOMElement;
      t && e instanceof Jne && this.settingRenderers.showContextMenu(e, t);
    }
    focusSearch(e, t = !0) {
      e && this.searchWidget && this.searchWidget.setValue(e), this.searchWidget.focus(t && !this.searchInputDelayer.isTriggered);
    }
    clearSearchResults() {
      this.searchWidget.setValue(""), this.focusSearch();
    }
    clearSearchFilters() {
      const t = this.searchWidget.getValue().split(" ").filter(n => n.length && !tS.SUGGESTIONS.some(i => n.startsWith(i)));
      this.searchWidget.setValue(t.join(" "));
    }
    updateInputAriaLabel() {
      let e = Nya;
      this.searchResultLabel && (e += `. ${this.searchResultLabel}`), this.searchWidget.updateAriaLabel(e);
    }
    createHeader(e) {
      this.headerContainer = Ze(e, zSe(".settings-header"));
      const t = Ze(this.headerContainer, zSe(".search-container")),
        n = this._register(new dr(ACm, k(8614, null), Ft.asClassName(WXp), !1, async () => this.clearSearchResults())),
        i = this._register(new dr(ozS, k(8615, null), Ft.asClassName(X5y)));
      this.searchWidget = this._register(this.instantiationService.createInstance(bnn, `${tS.ID}.searchbox`, t, {
        triggerCharacters: ["@", ":"],
        provideResults: a => {
          const c = a.split(/\s/g);
          return c[c.length - 1].startsWith(`@${DGe}`) ? this.languageService.getRegisteredLanguageIds().map(u => `@${DGe}${u} `).sort().filter(u => !a.includes(u)) : c[c.length - 1].startsWith(`@${R1r}`) ? this.installedExtensionIds.map(u => `@${R1r}${u} `).sort().filter(u => !a.includes(u)) : c[c.length - 1].startsWith("@") ? tS.SUGGESTIONS.filter(l => !a.includes(l)).map(l => l.endsWith(":") ? l : l + " ") : [];
        }
      }, Nya, "settingseditor:searchinput" + tS.NUM_INSTANCES++, {
        placeholderText: Nya,
        focusContextKey: this.searchFocusContextKey,
        styleOverrides: {
          inputBorder: ERt
        }
      })), this._register(this.searchWidget.onDidFocus(() => {
        this._currentFocusContext = 0;
      })), this.countElement = Ze(t, ze(".settings-count-widget.monaco-count-badge.long")), this.countElement.style.backgroundColor = Ps(rse), this.countElement.style.color = Ps(kMe), this.countElement.style.border = `1px solid ${Ps(hc)}`, this._register(this.searchWidget.onInputDidChange(() => {
        const a = this.searchWidget.getValue();
        n.enabled = !!a, this.searchInputDelayer.trigger(() => this.onSearchInputChanged());
      }));
      const r = Ze(this.headerContainer, zSe(".settings-header-controls"));
      r.style.borderColor = Ps(nKS);
      const s = Ze(r, zSe(".settings-target-container"));
      this.settingsTargetsWidget = this._register(this.instantiationService.createInstance(fsa, s, {
        enableRemoteSettings: !0
      })), this.settingsTargetsWidget.settingsTarget = 3, this._register(this.settingsTargetsWidget.onDidTargetChange(a => this.onDidSettingsTargetChange(a))), this._register(Yt(s, On.KEY_DOWN, a => {
        new Cu(a).keyCode === ve.DownArrow && this.focusSettings();
      })), this.controlsElement = Ze(t, ze(".settings-clear-widget")), this._register(new pm(this.controlsElement, {
        actionViewItemProvider: (a, c) => {
          if (a.id === i.id) return this.instantiationService.createInstance(Lya, a, c, this.actionRunner, this.searchWidget);
        }
      })).push([n, i], {
        label: !1,
        icon: !0
      });
    }
    onDidSettingsTargetChange(e) {
      this.viewState.settingsTarget = e, this.onConfigUpdate(void 0, !0);
    }
    onDidDismissExtensionSetting(e) {
      this.dismissedExtensionSettings.includes(e) || this.dismissedExtensionSettings.push(e), this.storageService.store(this.DISMISSED_EXTENSION_SETTINGS_STORAGE_KEY, this.dismissedExtensionSettings.join(this.DISMISSED_EXTENSION_SETTINGS_DELIMITER), 0, 0), this.onConfigUpdate(void 0, !0);
    }
    onDidClickSetting(e, t) {
      const n = this.currentSettingsModel?.getElementsByName(e.targetKey)?.[0];
      let i = !1;
      if (n) {
        let r = .5;
        try {
          const s = this.settingsTree.getRelativeTop(e.source);
          s !== null && (r = s);
        } catch {}
        this.viewState.filterToCategory && e.source.displayCategory !== n.displayCategory && this.tocTree.setFocus([]);
        try {
          this.settingsTree.reveal(n, r);
        } catch {
          i = !0;
        }
        if (!i) {
          setTimeout(() => {
            this.settingsTree.setFocus([n]);
          }, 50);
          const s = this.settingRenderers.getDOMElementsForSettingKey(this.settingsTree.getHTMLElement(), e.targetKey);
          if (s && s[0]) {
            const o = s[0].querySelector(NS.CONTROL_SELECTOR);
            o && o.focus();
          }
        }
      }
      !t && (!n || i) && this.triggerSearch("").then(() => {
        this.searchWidget.setValue(""), this.onDidClickSetting(e, !0);
      });
    }
    switchToSettingsFile() {
      const e = Tya(this.searchWidget.getValue()).query;
      return this.openSettingsFile({
        query: e
      });
    }
    async openSettingsFile(e) {
      const t = this.settingsTargetsWidget.settingsTarget,
        n = {
          jsonEditor: !0,
          groupId: this.group.id,
          ...e
        };
      if (t === 3) {
        if (e?.revealSetting) {
          const r = yn.as(gu.Configuration).getConfigurationProperties()[e?.revealSetting.key]?.scope;
          if (r && NIe.includes(r)) return this.preferencesService.openApplicationSettings(n);
        }
        return this.preferencesService.openUserSettings(n);
      } else {
        if (t === 4) return this.preferencesService.openRemoteSettings(n);
        if (t === 5) return this.preferencesService.openWorkspaceSettings(n);
        if (Ae.isUri(t)) return this.preferencesService.openFolderSettings({
          folderUri: t,
          ...n
        });
      }
    }
    createBody(e) {
      this.bodyContainer = Ze(e, zSe(".settings-body")), this.noResultsMessage = Ze(this.bodyContainer, zSe(".no-results-message")), this.noResultsMessage.innerText = k(8616, null), this.clearFilterLinkContainer = zSe("span.clear-search-filters"), this.clearFilterLinkContainer.textContent = " - ";
      const t = Ze(this.clearFilterLinkContainer, zSe("a.pointer.prominent", {
        tabindex: 0
      }, k(8617, null)));
      this._register(Yt(t, On.CLICK, r => {
        Xc.stop(r, !1), this.clearSearchFilters();
      })), Ze(this.noResultsMessage, this.clearFilterLinkContainer), this.noResultsMessage.style.color = Ps(l1), this.tocTreeContainer = zSe(".settings-toc-container"), this.settingsTreeContainer = zSe(".settings-tree-container"), this.createTOC(this.tocTreeContainer), this.createSettingsTree(this.settingsTreeContainer), this.splitView = this._register(new $V(this.bodyContainer, {
        orientation: Ap.HORIZONTAL,
        proportionalLayout: !0
      }));
      const n = this.storageService.getNumber("settingsEditor2.splitViewWidth", 0, tS.TOC_RESET_WIDTH);
      this.splitView.addView({
        onDidChange: It.None,
        element: this.tocTreeContainer,
        minimumSize: tS.TOC_MIN_WIDTH,
        maximumSize: Number.POSITIVE_INFINITY,
        layout: (r, s, o) => {
          this.tocTreeContainer.style.width = `${r}px`, this.tocTree.layout(o, r);
        }
      }, n, void 0, !0), this.splitView.addView({
        onDidChange: It.None,
        element: this.settingsTreeContainer,
        minimumSize: tS.EDITOR_MIN_WIDTH,
        maximumSize: Number.POSITIVE_INFINITY,
        layout: (r, s, o) => {
          this.settingsTreeContainer.style.width = `${r}px`, this.settingsTree.layout(o, r);
        }
      }, _R.Distribute, void 0, !0), this._register(this.splitView.onDidSashReset(() => {
        const r = this.splitView.getViewSize(0) + this.splitView.getViewSize(1);
        this.splitView.resizeView(0, tS.TOC_RESET_WIDTH), this.splitView.resizeView(1, r - tS.TOC_RESET_WIDTH);
      })), this._register(this.splitView.onDidSashChange(() => {
        const r = this.splitView.getViewSize(0);
        this.storageService.store("settingsEditor2.splitViewWidth", r, 0, 0);
      }));
      const i = this.theme.getColor(bya);
      this.splitView.style({
        separatorBorder: i
      });
    }
    addCtrlAInterceptor(e) {
      this._register(Xp(e, On.KEY_DOWN, t => {
        t.keyCode === ve.KeyA && (Di ? t.metaKey : t.ctrlKey) && !C5(t.target) && (t.browserEvent.stopPropagation(), t.browserEvent.preventDefault());
      }));
    }
    createTOC(e) {
      this.tocTreeModel = this.instantiationService.createInstance(Dya, this.viewState), this.tocTree = this._register(this.instantiationService.createInstance(Pya, Ze(e, zSe(".settings-toc-wrapper", {
        role: "navigation",
        "aria-label": k(8618, null)
      })), this.viewState)), this.tocTreeDisposed = !1, this._register(this.tocTree.onDidFocus(() => {
        this._currentFocusContext = 1;
      })), this._register(this.tocTree.onDidChangeFocus(t => {
        const n = t.elements?.[0] ?? null;
        if (this.tocFocusedElement !== n) {
          if (this.tocFocusedElement = n, this.tocTree.setSelection(n ? [n] : []), this.searchResultModel) this.viewState.filterToCategory !== n && (this.viewState.filterToCategory = n ?? void 0, this.renderTree(void 0, !0), this.settingsTree.scrollTop = 0);else if (n && (!t.browserEvent || !t.browserEvent.fromScroll)) {
            const i = this.settingsTree.hasElement(n) ? n : this.findRenderedGroup(n.id) ?? n;
            this.settingsTree.hasElement(i) && (this.settingsTree.reveal(i, 0), this.settingsTree.setFocus([i]));
          }
        }
      })), this._register(this.tocTree.onDidFocus(() => {
        this.tocRowFocused.set(!0);
      })), this._register(this.tocTree.onDidBlur(() => {
        this.tocRowFocused.set(!1);
      })), this._register(this.tocTree.onDidDispose(() => {
        this.tocTreeDisposed = !0;
      }));
    }
    applyFilter(e) {
      if (this.searchWidget && !this.searchWidget.getValue().includes(e)) {
        const t = `${e} ${this.searchWidget.getValue().trimStart()}`;
        this.focusSearch(t, !1);
      }
    }
    removeLanguageFilters() {
      if (this.searchWidget && this.searchWidget.getValue().includes(`@${DGe}`)) {
        const t = this.searchWidget.getValue().split(" ").filter(n => !n.startsWith(`@${DGe}`)).join(" ");
        this.focusSearch(t, !1);
      }
    }
    createSettingsTree(e) {
      this.settingRenderers = this._register(this.instantiationService.createInstance(Aya)), this._register(this.settingRenderers.onDidChangeSetting(t => this.onDidChangeSetting(t.key, t.value, t.type, t.manualReset, t.scope))), this._register(this.settingRenderers.onDidDismissExtensionSetting(t => this.onDidDismissExtensionSetting(t))), this._register(this.settingRenderers.onDidOpenSettings(t => {
        this.openSettingsFile({
          revealSetting: {
            key: t,
            edit: !0
          }
        });
      })), this._register(this.settingRenderers.onDidClickSettingLink(t => this.onDidClickSetting(t))), this._register(this.settingRenderers.onDidFocusSetting(t => {
        this.settingsTree.setFocus([t]), this._currentFocusContext = 3, this.settingRowFocused.set(!1);
      })), this._register(this.settingRenderers.onDidChangeSettingHeight(t => {
        const {
          element: n,
          height: i
        } = t;
        try {
          this.settingsTree.updateElementHeight(n, i);
        } catch {}
      })), this._register(this.settingRenderers.onApplyFilter(t => this.applyFilter(t))), this._register(this.settingRenderers.onDidClickOverrideElement(t => {
        this.removeLanguageFilters(), t.language && this.applyFilter(`@${DGe}${t.language}`), t.scope === "workspace" ? this.settingsTargetsWidget.updateTarget(5) : t.scope === "user" ? this.settingsTargetsWidget.updateTarget(3) : t.scope === "remote" && this.settingsTargetsWidget.updateTarget(4), this.applyFilter(`@${jCm}${t.settingKey}`);
      })), this.settingsTree = this._register(this.instantiationService.createInstance(Mya, e, this.viewState, this.settingRenderers.allRenderers)), this._register(this.settingsTree.onDidScroll(() => {
        this.settingsTree.scrollTop !== this.settingsTreeScrollTop && (this.settingsTreeScrollTop = this.settingsTree.scrollTop, setTimeout(() => {
          this.updateTreeScrollSync();
        }, 0));
      })), this._register(this.settingsTree.onDidFocus(() => {
        const t = e.ownerDocument.activeElement?.classList;
        t && t.contains("monaco-list") && t.contains("settings-editor-tree") && (this._currentFocusContext = 2, this.settingRowFocused.set(!0), this.treeFocusedElement ??= this.settingsTree.firstVisibleElement ?? null, this.treeFocusedElement && (this.treeFocusedElement.tabbable = !0));
      })), this._register(this.settingsTree.onDidBlur(() => {
        this.settingRowFocused.set(!1), this.treeFocusedElement = null;
      })), this._register(this.settingsTree.onDidChangeFocus(t => {
        const n = t.elements[0];
        this.treeFocusedElement !== n && (this.treeFocusedElement && (this.treeFocusedElement.tabbable = !1), this.treeFocusedElement = n, this.treeFocusedElement && (this.treeFocusedElement.tabbable = !0), this.settingsTree.setSelection(n ? [n] : []));
      }));
    }
    onDidChangeSetting(e, t, n, i, r) {
      const o = Tya(this.searchWidget.getValue()).languageFilter;
      (i || this.pendingSettingUpdate && this.pendingSettingUpdate.key !== e) && this.updateChangedSetting(e, t, i, o, r), this.pendingSettingUpdate = {
        key: e,
        value: t,
        languageFilter: o
      }, tS.shouldSettingUpdateFast(n) ? this.settingFastUpdateDelayer.trigger(() => this.updateChangedSetting(e, t, i, o, r)) : this.settingSlowUpdateDelayer.trigger(() => this.updateChangedSetting(e, t, i, o, r));
    }
    updateTreeScrollSync() {
      if (this.settingRenderers.cancelSuggesters(), this.searchResultModel || !this.tocTreeModel) return;
      const e = this.settingsTree.firstVisibleElement,
        t = e instanceof Jne ? e.parent : e instanceof K4 ? e : null;
      let n = !0;
      try {
        this.tocTree.getNode(t);
      } catch {
        n = !1;
      }
      if (n && t && this.tocTree.getSelection()[0] !== t) {
        const i = this.getAncestors(t);
        i.forEach(o => this.tocTree.expand(o)), this.tocTree.reveal(t);
        const r = this.tocTree.getRelativeTop(t);
        if (typeof r != "number") return;
        this.tocTree.collapseAll(), i.forEach(o => this.tocTree.expand(o)), r < 0 || r > 1 ? this.tocTree.reveal(t) : this.tocTree.reveal(t, r), this.tocTree.expand(t), this.tocTree.setSelection([t]);
        const s = new KeyboardEvent("keydown");
        s.fromScroll = !0, this.tocTree.setFocus([t], s);
      }
    }
    getAncestors(e) {
      const t = [];
      for (; e.parent;) e.parent.id !== "root" && t.push(e.parent), e = e.parent;
      return t.reverse();
    }
    updateChangedSetting(e, t, n, i, r) {
      const s = this.settingsTargetsWidget.settingsTarget,
        o = Ae.isUri(s) ? s : void 0,
        a = (o ? 6 : s) ?? 3,
        c = {
          resource: o,
          overrideIdentifiers: i ? [i] : void 0
        },
        u = a === 5 || a === 6 || !!i,
        h = u ? n : t === void 0,
        p = this.configurationService.inspect(e, c);
      return !u && p.defaultValue === t && (t = void 0), this.configurationService.updateValue(e, t, c, a, {
        handleDirtyFile: "save"
      }).then(() => {
        this.searchWidget.getValue().includes(`@${fnn}`) && this.refreshTOCTree(), this.renderTree(e, h), this.pendingSettingUpdate = null;
      });
    }
    scheduleRefresh(e, t = "") {
      if (t && this.scheduledRefreshes.has(t)) return;
      t || (Oo(this.scheduledRefreshes.values()), this.scheduledRefreshes.clear());
      const n = new We(),
        i = uw(e);
      n.add(i), n.add(i.onDidBlur(() => {
        this.scheduledRefreshes.get(t)?.dispose(), this.scheduledRefreshes.delete(t), this.onConfigUpdate(new Set([t]));
      })), this.scheduledRefreshes.set(t, n);
    }
    createSettingsOrderByTocIndex(e) {
      const t = new Map();
      function n(i, r = 0) {
        if (i.settings) for (const s of i.settings) t.has(s.key) || t.set(s.key, r++);
        if (i.children) for (const s of i.children) r = n(s, r);
        return r;
      }
      return n(e), t;
    }
    refreshModels(e) {
      this.settingsTreeModel.value.update(e), this.tocTreeModel.settingsTreeRoot = this.settingsTreeModel.value.root, this.settingsOrderByTocIndex = this.createSettingsOrderByTocIndex(e);
    }
    async onConfigUpdate(e, t = !1, n = !1) {
      if (this._store.isDisposed) return;
      if (e && this.settingsTreeModel) return this.updateElementsByKey(e);
      if (!this.defaultSettingsEditorModel) return;
      const i = this.defaultSettingsEditorModel.settingsGroups.slice(1),
        r = i.filter(v => !v.extensionInfo),
        s = S0m(p0m, r, this.logService),
        o = s.tree;
      if (s.leftoverSettings.size && !this.hasWarnedMissingSettings) {
        const v = [];
        s.leftoverSettings.forEach(b => {
          v.push(b.key);
        }), this.logService.warn(`SettingsEditor2: Settings not included in settingsLayout.ts: ${v.join(", ")}`), this.hasWarnedMissingSettings = !0;
      }
      const a = [];
      let c = !1;
      const l = await fzS(this.extensionGalleryService, this.productService);
      if (l && i.filter(v => v.extensionInfo).length && Object.keys(l.settingsEditorRecommendedExtensions).length) {
        await this.refreshInstalledExtensionsList();
        for (const v in l.settingsEditorRecommendedExtensions) {
          const b = l.recommendedExtensionsGalleryInfo[v];
          if (!b) continue;
          const y = b.identifier.id,
            w = this.installedExtensionIds.includes(y),
            E = i.findIndex(B => B.extensionInfo && B.extensionInfo.id.toLowerCase() === y.toLowerCase() && B.sections.length === 1 && B.sections[0].settings.length === 1 && B.sections[0].settings[0].displayExtensionId);
          if (w || this.dismissedExtensionSettings.includes(y)) {
            E !== -1 && (i.splice(E, 1), c = !0);
            continue;
          }
          if (E !== -1) continue;
          let x = null;
          try {
            x = (await op(this.extensionGalleryService.getManifest(b, ur.None), zCm)) ?? null;
          } catch {
            continue;
          }
          if (x === null) continue;
          const A = x?.contributes?.configuration;
          let M;
          Array.isArray(A) ? A.length === 1 && (M = A[0].title) : M = A?.title;
          const D = l.settingsEditorRecommendedExtensions[v],
            L = b.displayName ?? b.name ?? y,
            O = `${v}.manageExtension`,
            F = {
              range: ML,
              key: O,
              keyRange: ML,
              value: null,
              valueRange: ML,
              description: [D.onSettingsEditorOpen?.descriptionOverride ?? b.description],
              descriptionIsMarkdown: !1,
              descriptionRanges: [],
              scope: 4,
              type: "null",
              displayExtensionId: y,
              extensionGroupTitle: M ?? L,
              categoryLabel: "Extensions",
              title: L
            },
            H = {
              sections: [{
                settings: [F]
              }],
              id: y,
              title: F.extensionGroupTitle,
              titleRange: ML,
              range: ML,
              extensionInfo: {
                id: y,
                displayName: b.displayName
              }
            };
          i.push(H), a.push(H), c = !0;
        }
      }
      if (o.children.push(await GKS(this.extensionService, i.filter(v => v.extensionInfo))), this._store.isDisposed) return;
      const u = dKS(l),
        h = S0m(u, i, this.logService);
      if (o.children.unshift(h.tree), l && c && this.defaultSettingsEditorModel.setAdditionalGroups(a), !this.workspaceTrustManagementService.isWorkspaceTrusted() && (this.viewState.settingsTarget instanceof Ae || this.viewState.settingsTarget === 5)) {
        const v = WKS(i, this.viewState.settingsTarget, this.viewState.languageFilter, this.configurationService);
        v.length && o.children.unshift({
          id: "workspaceTrust",
          label: k(8619, null),
          settings: v
        });
      }
      this.searchResultModel?.updateChildren();
      const p = this.settingsTree.firstVisibleElement,
        g = this.getCurrentSettingsTreeAnchorModel();
      let f;
      if (g && p instanceof Jne ? f = {
        id: p.id,
        settingKey: p.setting.key
      } : g && p instanceof K4 && (f = {
        id: p.id
      }), this.settingsTreeModel.value) {
        if (this.refreshModels(o), f && g && this.pendingSettingsTreeAnchor.set(f, g), n && this.searchResultModel) return await this.onSearchInputChanged();
        this.refreshTOCTree(), this.renderTree(void 0, t);
      } else this.settingsTreeModel.value = this.instantiationService.createInstance($1r, this.viewState, this.workspaceTrustManagementService.isWorkspaceTrusted()), this.refreshModels(o), (this.viewState.query ? void 0 : this.restoreCachedState())?.searchQuery || this.searchWidget.getValue() ? await this.onSearchInputChanged() : (this.refreshTOCTree(), this.refreshTree(), this.tocTree.collapseAll());
    }
    findRenderedGroup(e) {
      const t = n => {
        for (const i of n) {
          if (i.element instanceof K4 && i.element.id === e) return i.element;
          const r = t(i.children);
          if (r) return r;
        }
      };
      return t(this.settingsTree.getNode(null).children);
    }
    findModelElement(e, t) {
      if (t.settingKey !== void 0) {
        const i = e.getElementsByName(t.settingKey);
        if (i?.length) return i.find(r => r.id === t.id) ?? i[0];
      }
      const n = i => {
        if (i.id === t.id) return i;
        for (const r of i.children) if (r instanceof K4) {
          const s = n(r);
          if (s) return s;
        }
      };
      return n(e.root);
    }
    getCurrentSettingsTreeAnchorModel() {
      const e = this.currentSettingsModel;
      if (e) return e instanceof jKn ? "search" : "settings";
    }
    restorePendingSettingsTreeAnchor() {
      if (!this.isVisible()) return;
      const e = this.currentSettingsModel,
        t = this.getCurrentSettingsTreeAnchorModel();
      if (!e || !t) return;
      const n = this.pendingSettingsTreeAnchor.take(t),
        i = n ? this.findModelElement(e, n) : void 0;
      i && this.settingsTree.hasElement(i) && this.settingsTree.reveal(i, 0);
    }
    updateElementsByKey(e) {
      e.size ? (this.searchResultModel && e.forEach(t => this.searchResultModel.updateElementsByName(t)), this.settingsTreeModel.value && e.forEach(t => this.settingsTreeModel.value.updateElementsByName(t)), e.forEach(t => this.renderTree(t))) : this.renderTree();
    }
    getActiveControlInSettingsTree() {
      const e = this.settingsTree.getHTMLElement(),
        t = e.ownerDocument.activeElement;
      return t && SM(e) ? t : null;
    }
    renderTree(e, t = !1) {
      if (!t && e && this.scheduledRefreshes.has(e)) {
        this.updateModifiedLabelForKey(e);
        return;
      }
      if (this.contextViewFocused()) {
        const r = this.window.document.querySelector(".context-view");
        r && this.scheduleRefresh(r, e);
        return;
      }
      const n = this.getActiveControlInSettingsTree(),
        i = n && this.settingRenderers.getSettingDOMElementForDOMElement(n);
      if (i && !t) if (e) {
        if (i.getAttribute(NS.SETTING_KEY_ATTR) === e && i.parentElement && !i.parentElement.classList.contains("setting-item-list")) {
          this.updateModifiedLabelForKey(e), this.scheduleRefresh(i, e);
          return;
        }
      } else {
        this.scheduleRefresh(i);
        return;
      }
      if (this.renderResultCountMessages(), e) {
        const r = this.currentSettingsModel?.getElementsByName(e);
        if (r?.length) r.length >= 2 && console.warn("More than one setting with key " + e + " found"), this.refreshSingleElement(r[0]);else return;
      } else this.refreshTree(), this.restorePendingSettingsTreeAnchor();
    }
    contextViewFocused() {
      return !!uue(this.rootElement.ownerDocument.activeElement, "context-view");
    }
    refreshSingleElement(e) {
      this.isVisible() && (!e.setting.deprecationMessage || e.isConfigured) && fYS(this.settingsTree, e);
    }
    refreshTree() {
      this.isVisible() && this.currentSettingsModel && this.settingsTree.setChildren(null, Y0m(this.currentSettingsModel.root));
    }
    refreshTOCTree() {
      this.isVisible() && (this.tocTreeModel.update(), this.tocTree.setChildren(null, K0m(this.tocTreeModel, this.tocTree)));
    }
    updateModifiedLabelForKey(e) {
      if (!this.currentSettingsModel) return;
      const t = this.currentSettingsModel.getElementsByName(e),
        n = t && t[0] && t[0].isConfigured,
        i = this.settingRenderers.getDOMElementsForSettingKey(this.settingsTree.getHTMLElement(), e);
      i && i[0] && i[0].classList.toggle("is-configured", !!n);
    }
    async onSearchInputChanged() {
      if (this._store.isDisposed || !this.currentSettingsModel) return;
      const e = this.searchWidget.getValue().trim();
      this.viewState.query = e, await this.triggerSearch(e.replace(/\u203A/g, " "));
    }
    parseSettingFromJSON(e) {
      const t = e.match(/"([a-zA-Z.]+)": /);
      return t && t[1];
    }
    toggleTocBySearchBehaviorType() {
      this.configurationService.getValue(X0m) === "hide" ? (this.splitView.setViewVisible(0, !1), this.splitView.style({
        separatorBorder: Ri.transparent
      })) : this.layoutSplitView(this.dimension);
    }
    async triggerSearch(e) {
      const t = this.editorProgressService.show(!0, 800);
      if (this.viewState.tagFilters = new Set(), this.viewState.extensionFilters = new Set(), this.viewState.featureFilters = new Set(), this.viewState.idFilters = new Set(), this.viewState.languageFilter = void 0, e) {
        const n = Tya(e);
        e = n.query, n.tags.forEach(i => this.viewState.tagFilters.add(i)), n.extensionFilters.forEach(i => this.viewState.extensionFilters.add(i)), n.featureFilters.forEach(i => this.viewState.featureFilters.add(i)), n.idFilters.forEach(i => this.viewState.idFilters.add(i)), this.viewState.languageFilter = n.languageFilter;
      }
      this.settingsTargetsWidget.updateLanguageFilterIndicators(this.viewState.languageFilter), e && e !== "@" ? (e = this.parseSettingFromJSON(e) || e, await this.triggerFilterPreferences(e), this.toggleTocBySearchBehaviorType()) : (this.viewState.tagFilters.size || this.viewState.extensionFilters.size || this.viewState.featureFilters.size || this.viewState.idFilters.size || this.viewState.languageFilter ? this.searchResultModel = this.createFilterModel() : this.searchResultModel = null, this.searchDelayer.cancel(), this.searchInProgress && (this.searchInProgress.dispose(!0), this.searchInProgress = null), this.tocTree.setFocus([]), this.viewState.filterToCategory = void 0, this.tocTreeModel.currentSearchModel = this.searchResultModel, this.searchResultModel ? (this.tocTree.setSelection([]), this.tocTree.expandAll(), this.refreshTOCTree(), this.renderResultCountMessages(), this.refreshTree(), this.restorePendingSettingsTreeAnchor(), this.toggleTocBySearchBehaviorType()) : this.tocTreeDisposed || (this.tocTree.collapseAll(), this.refreshTOCTree(), this.renderResultCountMessages(), this.refreshTree(), this.restorePendingSettingsTreeAnchor(), this.layoutSplitView(this.dimension))), t.done();
    }
    createFilterModel() {
      const e = this.instantiationService.createInstance(jKn, this.viewState, this.settingsOrderByTocIndex, this.workspaceTrustManagementService.isWorkspaceTrusted()),
        t = {
          filterMatches: [],
          exactMatch: !1
        };
      for (const n of this.defaultSettingsEditorModel.settingsGroups.slice(1)) for (const i of n.sections) for (const r of i.settings) t.filterMatches.push({
        setting: r,
        matches: [],
        matchType: cP.None,
        keyMatchScore: 0,
        score: 0
      });
      return e.setResult(0, t), e;
    }
    async triggerFilterPreferences(e) {
      this.searchInProgress && (this.searchInProgress.dispose(!0), this.searchInProgress = null);
      const t = this.searchInProgress = new So();
      return this.searchDelayer.trigger(async () => {
        if (t.token.isCancellationRequested || this._store.isDisposed) return;
        const n = await this.localFilterPreferences(e, t.token);
        n && !n.exactMatch && !t.token.isCancellationRequested && (await this.remoteSearchPreferences(e, t.token)), !this._store.isDisposed && this.onDidFinishSearch();
      });
    }
    onDidFinishSearch() {
      this.tocTreeModel.currentSearchModel = this.searchResultModel, this.tocTreeModel.update(), this.tocTree.setFocus([]), this.viewState.filterToCategory = void 0, this.tocTree.expandAll(), this.settingsTree.scrollTop = 0, this.refreshTOCTree(), this.renderTree(void 0, !0);
    }
    localFilterPreferences(e, t) {
      const n = this.preferencesSearchService.getLocalSearchProvider(e);
      return this.searchWithProvider(0, n, t);
    }
    remoteSearchPreferences(e, t) {
      const n = this.preferencesSearchService.getRemoteSearchProvider(e);
      return n ? this.searchWithProvider(1, n, t) : Promise.resolve(null);
    }
    async searchWithProvider(e, t, n) {
      const i = await this._searchPreferencesModel(this.defaultSettingsEditorModel, t, n);
      return n.isCancellationRequested || this._store.isDisposed ? null : (this.searchResultModel ??= this.instantiationService.createInstance(jKn, this.viewState, this.settingsOrderByTocIndex, this.workspaceTrustManagementService.isWorkspaceTrusted()), this.searchResultModel.setResult(e, i), i);
    }
    renderResultCountMessages() {
      if (this.currentSettingsModel) if (this.clearFilterLinkContainer.style.display = this.viewState.tagFilters && this.viewState.tagFilters.size > 0 ? "initial" : "none", this.searchResultModel) {
        const e = this.searchResultModel.getUniqueResultsCount();
        let t;
        switch (e) {
          case 0:
            t = k(8620, null);
            break;
          case 1:
            t = k(8621, null);
            break;
          default:
            t = k(8622, null, e);
        }
        this.searchResultLabel = t, this.updateInputAriaLabel(), this.countElement.innerText = t, _x(t), this.countElement.style.display !== "block" && (this.countElement.style.display = "block", this.layout(this.dimension)), this.rootElement.classList.toggle("no-results", e === 0), this.splitView.el.style.visibility = e === 0 ? "hidden" : "visible";
      } else {
        this.countElement.style.display !== "none" && (this.searchResultLabel = null, this.updateInputAriaLabel(), this.countElement.style.display = "none", this.countElement.innerText = "", this.layout(this.dimension)), this.rootElement.classList.remove("no-results"), this.splitView.el.style.visibility = "visible";
        return;
      }
    }
    async _searchPreferencesModel(e, t, n) {
      try {
        return await t.searchModel(e, n);
      } catch (i) {
        return Ia(i) ? Promise.reject(i) : null;
      }
    }
    layoutSplitView(e) {
      if (!this.isVisible()) return;
      const t = e.height - 97;
      if (this.splitView.el.style.height = `${t}px`, this.splitView.layout(this.bodyContainer.clientWidth, t), !(this.configurationService.getValue(X0m) === "hide" && this.searchResultModel)) {
        const r = this.splitView.isViewVisible(0),
          s = this.bodyContainer.clientWidth >= tS.NARROW_TOTAL_WIDTH;
        this.splitView.setViewVisible(0, s), !r && s && this.bodyContainer.clientWidth >= tS.EDITOR_MIN_WIDTH + tS.TOC_RESET_WIDTH && this.splitView.resizeView(0, tS.TOC_RESET_WIDTH), this.splitView.style({
          separatorBorder: s ? this.theme.getColor(bya) : Ri.transparent
        });
      }
    }
    saveState() {
      if (this.isVisible()) {
        const e = this.searchWidget.getValue().trim(),
          t = this.settingsTargetsWidget.settingsTarget;
        this.input && this.editorMemento.saveEditorState(this.group, this.input, {
          searchQuery: e,
          target: t
        });
      } else this.input && this.editorMemento.clearEditorState(this.input, this.group);
      super.saveState();
    }
  };