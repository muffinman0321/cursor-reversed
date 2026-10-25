var hAa = class extends ten {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
    const b = new b9(bm.MARKERS_VIEW_STORAGE_ID, h),
      y = b.getMemento(1, 1);
    super({
      ...e,
      filterOptions: {
        ariaLabel: lf.MARKERS_PANEL_FILTER_ARIA_LABEL,
        placeholder: lf.MARKERS_PANEL_FILTER_PLACEHOLDER,
        focusContextKey: qA.MarkerViewFilterFocusContextKey.key,
        text: y.filter || "",
        history: y.filterHistory || []
      }
    }, u, c, r, o, n, t, p, g, f), this.editorService = i, this.markerService = s, this.workspaceContextService = a, this.uriIdentityService = l, this.cppService = v, this.lastSelectedRelativeTop = 0, this.currentActiveResource = null, this.onVisibleDisposables = this._register(new We()), this.bodyKeydownListener = this._register(new on()), this.widgetDisposables = this._register(new We()), this.currentHeight = 0, this.currentWidth = 0, this.cachedFilterStats = void 0, this.currentResourceGotAddedToMarkersData = !1, this.onDidChangeVisibility = this.onDidChangeBodyVisibility, this.memento = b, this.panelState = y, this.markersModel = this._register(t.createInstance(UCk)), this.markersViewModel = this._register(t.createInstance(dAa, this.panelState.multiline, this.panelState.viewMode ?? this.getDefaultViewMode())), this._register(this.onDidChangeVisibility(w => this.onDidChangeMarkersViewVisibility(w))), this._register(this.markersViewModel.onDidChangeViewMode(w => this.onDidChangeViewMode())), this.widgetAccessibilityProvider = t.createInstance(cAa), this.widgetIdentityProvider = {
      getId(w) {
        return w.id;
      }
    }, this.setCurrentActiveEditor(), this.filter = new qCk(rke.EMPTY(l)), this.rangeHighlightDecorations = this._register(this.instantiationService.createInstance(RWe)), this.filters = this._register(new $Ck({
      filterHistory: this.panelState.filterHistory || [],
      showErrors: this.panelState.showErrors !== !1,
      showWarnings: this.panelState.showWarnings !== !1,
      showInfos: this.panelState.showInfos !== !1,
      excludedFiles: !!this.panelState.useFilesExclude,
      activeFile: !!this.panelState.activeFile
    }, this.contextKeyService)), this._register(this.configurationService.onDidChangeConfiguration(w => {
      this.filters.excludedFiles && w.affectsConfiguration("files.exclude") && this.updateFilter();
    }));
  }
  render() {
    super.render(), this._register(Hot({
      name: "markersView",
      focusNotifiers: [this, this.filterWidget],
      focusNextWidget: () => {
        this.filterWidget.hasFocus() && this.focus();
      },
      focusPreviousWidget: () => {
        this.filterWidget.hasFocus() || this.focusFilter();
      }
    }));
  }
  renderBody(e) {
    super.renderBody(e), e.classList.add("markers-panel"), this.bodyKeydownListener.value = Yt(e, "keydown", n => {
      const i = new Cu(n);
      if (!this.keybindingService.mightProducePrintableCharacter(i)) return;
      const r = this.keybindingService.softDispatch(i, i.target);
      r.kind === 1 || r.kind === 2 || this.focusFilter();
    });
    const t = Ze(e, ze(".markers-panel-container"));
    this.createArialLabelElement(t), this.createMessageBox(t), this.widgetContainer = Ze(t, ze(".widget-container")), this.createWidget(this.widgetContainer), this.updateFilter(), this.renderContent();
  }
  getTitle() {
    return lf.MARKERS_PANEL_TITLE_PROBLEMS.value;
  }
  layoutBodyContent(e = this.currentHeight, t = this.currentWidth) {
    this.messageBoxContainer && (this.messageBoxContainer.style.height = `${e}px`), this.widget.layout(e, t), this.currentHeight = e, this.currentWidth = t;
  }
  focus() {
    super.focus(), !yD(this.widget.getHTMLElement()) && (this.hasNoProblems() ? this.messageBoxContainer.focus() : (this.widget.domFocus(), this.widget.setMarkerSelection()));
  }
  isFocused() {
    return yD(this.widget.getHTMLElement());
  }
  focusFilter() {
    this.filterWidget.focus();
  }
  updateBadge(e, t) {
    this.filterWidget.updateBadge(e === t || e === 0 ? void 0 : k(7619, null, t, e));
  }
  checkMoreFilters() {
    this.filterWidget.checkMoreFilters(!this.filters.showErrors || !this.filters.showWarnings || !this.filters.showInfos || this.filters.excludedFiles || this.filters.activeFile);
  }
  clearFilterText() {
    this.filterWidget.setFilterText("");
  }
  showQuickFixes(e) {
    const t = this.markersViewModel.getViewModel(e);
    t && t.quickFixAction.run();
  }
  openFileAtElement(e, t, n, i) {
    const {
      resource: r,
      selection: s
    } = e instanceof KN ? {
      resource: e.resource,
      selection: e.range
    } : e instanceof UMt ? {
      resource: e.raw.resource,
      selection: e.raw
    } : "marker" in e ? {
      resource: e.marker.resource,
      selection: e.marker.range
    } : {
      resource: null,
      selection: null
    };
    return r && s ? (this.editorService.openEditor({
      resource: r,
      options: {
        selection: s,
        preserveFocus: t,
        pinned: i,
        revealIfVisible: !0
      }
    }, n ? cb : f1).then(o => {
      o && t ? this.rangeHighlightDecorations.highlightRange({
        resource: r,
        range: s
      }, o.getControl()) : this.rangeHighlightDecorations.removeHighlightRange();
      const a = o?.getControl();
      Wp(a) && setTimeout(() => {
        const c = a;
        c && c.getModel() && this.cppService.triggerCppSuggestion(c, TC.LineChange);
      }, 50);
    }), !0) : (this.rangeHighlightDecorations.removeHighlightRange(), !1);
  }
  refreshPanel(e) {
    if (this.isVisible()) {
      const t = this.widget.getSelection().length > 0;
      e ? e instanceof KN ? this.widget.updateMarker(e) : e.added.size || e.removed.size ? this.resetWidget() : this.widget.update([...e.updated]) : this.resetWidget(), t && this.widget.setMarkerSelection(), this.cachedFilterStats = void 0;
      const {
        total: n,
        filtered: i
      } = this.getFilterStats();
      this.toggleVisibility(n === 0 || i === 0), this.renderMessage(), this.updateBadge(n, i), this.checkMoreFilters();
    }
  }
  onDidChangeViewState(e) {
    this.refreshPanel(e);
  }
  resetWidget() {
    this.widget.reset(this.getResourceMarkers());
  }
  updateFilter() {
    this.filter.options = new rke(this.filterWidget.getFilterText(), this.getFilesExcludeExpressions(), this.filters.showWarnings, this.filters.showErrors, this.filters.showInfos, this.uriIdentityService), this.widget.filterMarkers(this.getResourceMarkers(), this.filter.options), this.cachedFilterStats = void 0;
    const {
      total: e,
      filtered: t
    } = this.getFilterStats();
    this.toggleVisibility(e === 0 || t === 0), this.renderMessage(), this.updateBadge(e, t), this.checkMoreFilters();
  }
  getDefaultViewMode() {
    switch (this.configurationService.getValue("problems.defaultViewMode")) {
      case "table":
        return "table";
      case "tree":
        return "tree";
      default:
        return "tree";
    }
  }
  getFilesExcludeExpressions() {
    if (!this.filters.excludedFiles) return [];
    const e = this.workspaceContextService.getWorkspace().folders;
    return e.length ? e.map(t => ({
      root: t.uri,
      expression: this.getFilesExclude(t.uri)
    })) : this.getFilesExclude();
  }
  getFilesExclude(e) {
    return lu(this.configurationService.getValue("files.exclude", {
      resource: e
    })) || {};
  }
  getResourceMarkers() {
    if (!this.filters.activeFile) return this.markersModel.resourceMarkers;
    let e = [];
    if (this.currentActiveResource) {
      const t = this.markersModel.getResourceMarkers(this.currentActiveResource);
      t && (e = [t]);
    }
    return e;
  }
  createMessageBox(e) {
    this.messageBoxContainer = Ze(e, ze(".message-box-container")), this.messageBoxContainer.setAttribute("aria-labelledby", "markers-panel-arialabel");
  }
  createArialLabelElement(e) {
    this.ariaLabelElement = Ze(e, ze("")), this.ariaLabelElement.setAttribute("id", "markers-panel-arialabel");
  }
  createWidget(e) {
    this.widget = this.markersViewModel.viewMode === "table" ? this.createTable(e) : this.createTree(e), this.widgetDisposables.add(this.widget);
    const t = qA.MarkerFocusContextKey.bindTo(this.widget.contextKeyService),
      n = qA.RelatedInformationFocusContextKey.bindTo(this.widget.contextKeyService);
    this.widgetDisposables.add(this.widget.onDidChangeFocus(i => {
      t.set(i.elements.some(r => r instanceof KN)), n.set(i.elements.some(r => r instanceof UMt));
    })), this.widgetDisposables.add(It.debounce(this.widget.onDidOpen, (i, r) => r, 75, !0)(i => {
      this.openFileAtElement(i.element, !!i.editorOptions.preserveFocus, i.sideBySide, !!i.editorOptions.pinned);
    })), this.widgetDisposables.add(It.any(this.widget.onDidChangeSelection, this.widget.onDidChangeFocus)(() => {
      const i = [...this.widget.getSelection(), ...this.widget.getFocus()];
      for (const r of i) r instanceof KN && this.markersViewModel.getViewModel(r)?.showLightBulb();
    })), this.widgetDisposables.add(this.widget.onContextMenu(this.onContextMenu, this)), this.widgetDisposables.add(this.widget.onDidChangeSelection(this.onSelected, this)), this.widgetDisposables.add(this.widget.onKeyDown(async i => {
      new Cu(i).keyCode === ve.Tab && this.contextKeyService.getContextKeyValue("cpp.shouldAcceptTab") === !0 && (i.preventDefault(), i.stopPropagation(), i.stopImmediatePropagation(), await this.cppService.handleTabAction("problemsView"));
    }));
  }
  createTable(e) {
    return this.instantiationService.createInstance(aAa, Ze(e, ze(".markers-table-container")), this.markersViewModel, this.getResourceMarkers(), this.filter.options, {
      accessibilityProvider: this.widgetAccessibilityProvider,
      dnd: this.instantiationService.createInstance($Hn, n => n instanceof zct ? q3(n.resource, n.range) : null),
      horizontalScrolling: !1,
      identityProvider: this.widgetIdentityProvider,
      multipleSelectionSupport: !0,
      selectionNavigation: !0
    });
  }
  createTree(e) {
    const t = new v6(),
      n = this.instantiationService.createInstance(CH, this),
      i = new ROm(this.markersViewModel),
      r = [this.instantiationService.createInstance(WCk, n, t.event), this.instantiationService.createInstance(lAa, this.markersViewModel), this.instantiationService.createInstance(uAa)],
      s = this.instantiationService.createInstance(pAa, "MarkersView", Ze(e, ze(".tree-container.show-file-icons")), i, r, {
        filter: this.filter,
        accessibilityProvider: this.widgetAccessibilityProvider,
        identityProvider: this.widgetIdentityProvider,
        dnd: this.instantiationService.createInstance(mAa),
        expandOnlyOnTwistieClick: o => o instanceof KN && o.relatedInformation.length > 0,
        overrideStyles: this.getLocationBasedColors().listOverrideStyles,
        selectionNavigation: !0,
        multipleSelectionSupport: !0
      });
    return t.input = s.onDidChangeRenderNodeCount, s;
  }
  collapseAll() {
    this.widget.collapseMarkers();
  }
  setMultiline(e) {
    this.markersViewModel.multiline = e;
  }
  setViewMode(e) {
    this.markersViewModel.viewMode = e;
  }
  onDidChangeMarkersViewVisibility(e) {
    if (this.onVisibleDisposables.clear(), e) {
      for (const t of this.reInitialize()) this.onVisibleDisposables.add(t);
      this.refreshPanel();
    }
  }
  reInitialize() {
    const e = [],
      t = n => this.markerService.read({
        resource: n,
        severities: ac.Error | ac.Warning | ac.Info
      });
    return this.markersModel.setResourceMarkers($re(t(), wOm).map(n => [n[0].resource, n])), e.push(It.debounce(this.markerService.onMarkerChanged, (n, i) => (n = n || new $c(), i.forEach(r => n.set(r, r)), n), 64)(n => {
      this.markersModel.setResourceMarkers([...n.values()].map(i => [i, t(i)]));
    })), e.push(It.any(this.markersModel.onDidChange, this.editorService.onDidActiveEditorChange)(n => {
      n ? this.onDidChangeModel(n) : this.onActiveEditorChanged();
    })), e.push(en(() => this.markersModel.reset())), this.markersModel.resourceMarkers.forEach(n => n.markers.forEach(i => this.markersViewModel.add(i))), e.push(this.markersViewModel.onDidChange(n => this.onDidChangeViewState(n))), e.push(en(() => this.markersModel.resourceMarkers.forEach(n => this.markersViewModel.remove(n.resource)))), e.push(this.filters.onDidChange(n => {
      n.activeFile ? this.refreshPanel() : (n.excludedFiles || n.showWarnings || n.showErrors || n.showInfos) && this.updateFilter();
    })), e.push(this.filterWidget.onDidChangeFilterText(n => this.updateFilter())), e.push(en(() => {
      this.cachedFilterStats = void 0;
    })), e.push(en(() => this.rangeHighlightDecorations.removeHighlightRange())), e;
  }
  onDidChangeModel(e) {
    const t = [...e.added, ...e.removed, ...e.updated],
      n = [];
    for (const {
      resource: i
    } of t) {
      this.markersViewModel.remove(i);
      const r = this.markersModel.getResourceMarkers(i);
      if (r) for (const s of r.markers) this.markersViewModel.add(s);
      n.push(i);
    }
    this.currentResourceGotAddedToMarkersData = this.currentResourceGotAddedToMarkersData || this.isCurrentResourceGotAddedToMarkersData(n), this.refreshPanel(e), this.updateRangeHighlights(), this.currentResourceGotAddedToMarkersData && (this.autoReveal(), this.currentResourceGotAddedToMarkersData = !1);
  }
  onDidChangeViewMode() {
    const e = new Set();
    for (const n of this.widget.getSelection()) n instanceof _je ? n.markers.forEach(i => e.add(i)) : (n instanceof KN || n instanceof zct) && e.add(n);
    const t = new Set();
    for (const n of this.widget.getFocus()) (n instanceof KN || n instanceof zct) && t.add(n);
    this.widgetContainer && this.widget && (this.widgetContainer.textContent = "", this.widgetDisposables.clear()), this.createWidget(this.widgetContainer), this.refreshPanel(), e.size > 0 && (this.widget.setMarkerSelection(Array.from(e), Array.from(t)), this.widget.domFocus());
  }
  isCurrentResourceGotAddedToMarkersData(e) {
    const t = this.currentActiveResource;
    return !t || this.getResourceForCurrentActiveResource() ? !1 : e.some(i => i.toString() === t.toString());
  }
  onActiveEditorChanged() {
    this.setCurrentActiveEditor(), this.filters.activeFile && this.refreshPanel(), this.autoReveal();
  }
  setCurrentActiveEditor() {
    const e = this.editorService.activeEditor;
    this.currentActiveResource = e ? Cd.getOriginalUri(e, {
      supportSideBySide: Qd.PRIMARY
    }) ?? null : null;
  }
  onSelected() {
    const e = this.widget.getSelection();
    e && e.length > 0 && (this.lastSelectedRelativeTop = this.widget.getRelativeTop(e[0]) || 0);
  }
  hasNoProblems() {
    const {
      total: e,
      filtered: t
    } = this.getFilterStats();
    return e === 0 || t === 0;
  }
  renderContent() {
    this.cachedFilterStats = void 0, this.resetWidget(), this.toggleVisibility(this.hasNoProblems()), this.renderMessage();
  }
  renderMessage() {
    if (!this.messageBoxContainer || !this.ariaLabelElement) return;
    Hd(this.messageBoxContainer);
    const {
      total: e,
      filtered: t
    } = this.getFilterStats();
    t === 0 ? (this.messageBoxContainer.style.display = "block", this.messageBoxContainer.setAttribute("tabIndex", "0"), this.filters.activeFile ? this.renderFilterMessageForActiveFile(this.messageBoxContainer) : e > 0 ? this.renderFilteredByFilterMessage(this.messageBoxContainer) : this.renderNoProblemsMessage(this.messageBoxContainer)) : (this.messageBoxContainer.style.display = "none", t === e ? this.setAriaLabel(k(7620, null, e)) : this.setAriaLabel(k(7621, null, t, e)), this.messageBoxContainer.removeAttribute("tabIndex"));
  }
  renderFilterMessageForActiveFile(e) {
    this.currentActiveResource && this.markersModel.getResourceMarkers(this.currentActiveResource) ? this.renderFilteredByFilterMessage(e) : this.renderNoProblemsMessageForActiveFile(e);
  }
  renderFilteredByFilterMessage(e) {
    const t = Ze(e, ze("span"));
    t.textContent = lf.MARKERS_PANEL_NO_PROBLEMS_FILTERS;
    const n = Ze(e, ze("a.messageAction"));
    n.textContent = k(7622, null), n.setAttribute("tabIndex", "0");
    const i = Ze(e, ze("span"));
    i.textContent = ".", Xp(n, On.CLICK, () => this.clearFilters()), Xp(n, On.KEY_DOWN, r => {
      (r.equals(ve.Enter) || r.equals(ve.Space)) && (this.clearFilters(), r.stopPropagation());
    }), this.setAriaLabel(lf.MARKERS_PANEL_NO_PROBLEMS_FILTERS);
  }
  renderNoProblemsMessageForActiveFile(e) {
    const t = Ze(e, ze("span"));
    t.textContent = lf.MARKERS_PANEL_NO_PROBLEMS_ACTIVE_FILE_BUILT, this.setAriaLabel(lf.MARKERS_PANEL_NO_PROBLEMS_ACTIVE_FILE_BUILT);
  }
  renderNoProblemsMessage(e) {
    const t = Ze(e, ze("span"));
    t.textContent = lf.MARKERS_PANEL_NO_PROBLEMS_BUILT, this.setAriaLabel(lf.MARKERS_PANEL_NO_PROBLEMS_BUILT);
  }
  setAriaLabel(e) {
    this.widget.setAriaLabel(e), this.ariaLabelElement.setAttribute("aria-label", e);
  }
  clearFilters() {
    this.filterWidget.setFilterText(""), this.filters.excludedFiles = !1, this.filters.showErrors = !0, this.filters.showWarnings = !0, this.filters.showInfos = !0;
  }
  autoReveal(e = !1) {
    if (this.filters.activeFile) return;
    const t = this.configurationService.getValue("problems.autoReveal");
    if (typeof t == "boolean" && t) {
      const n = this.getResourceForCurrentActiveResource();
      this.widget.revealMarkers(n, e, this.lastSelectedRelativeTop);
    }
  }
  getResourceForCurrentActiveResource() {
    return this.currentActiveResource ? this.markersModel.getResourceMarkers(this.currentActiveResource) : null;
  }
  updateRangeHighlights() {
    this.rangeHighlightDecorations.removeHighlightRange(), yD(this.widget.getHTMLElement()) && this.highlightCurrentSelectedMarkerRange();
  }
  highlightCurrentSelectedMarkerRange() {
    const e = this.widget.getSelection() ?? [];
    if (e.length !== 1) return;
    const t = e[0];
    t instanceof KN && this.rangeHighlightDecorations.highlightRange(t);
  }
  onContextMenu(e) {
    const t = e.element;
    t && (e.browserEvent.preventDefault(), e.browserEvent.stopPropagation(), this.contextMenuService.showContextMenu({
      getAnchor: () => e.anchor,
      menuId: Le.ProblemsPanelContext,
      contextKeyService: this.widget.contextKeyService,
      getActions: () => this.getMenuActions(t),
      getActionViewItem: n => {
        const i = this.keybindingService.lookupKeybinding(n.id);
        if (i) return new TM(n, n, {
          label: !0,
          keybinding: i.getLabel()
        });
      },
      onHide: n => {
        n && this.widget.domFocus();
      }
    }));
  }
  getMenuActions(e) {
    const t = [];
    if (e instanceof KN) {
      const n = this.markersViewModel.getViewModel(e);
      if (n) {
        const i = n.quickFixAction.quickFixes;
        i.length && (t.push(...i), t.push(new Jc()));
      }
    }
    return t;
  }
  getFocusElement() {
    return this.widget.getFocus()[0] ?? void 0;
  }
  getFocusedSelectedElements() {
    const e = this.getFocusElement();
    if (!e) return null;
    const t = this.widget.getSelection();
    if (t.includes(e)) {
      const n = [];
      for (const i of t) i && n.push(i);
      return n;
    } else return [e];
  }
  getAllResourceMarkers() {
    return this.markersModel.resourceMarkers;
  }
  getWidget() {
    return this.widget;
  }
  getFilterStats() {
    return this.cachedFilterStats || (this.cachedFilterStats = {
      total: this.markersModel.total,
      filtered: this.widget?.getVisibleItemCount() ?? 0
    }), this.cachedFilterStats;
  }
  toggleVisibility(e) {
    this.widget.toggleVisibility(e), this.layoutBodyContent();
  }
  saveState() {
    this.panelState.filter = this.filterWidget.getFilterText(), this.panelState.filterHistory = this.filters.filterHistory, this.panelState.showErrors = this.filters.showErrors, this.panelState.showWarnings = this.filters.showWarnings, this.panelState.showInfos = this.filters.showInfos, this.panelState.useFilesExclude = this.filters.excludedFiles, this.panelState.activeFile = this.filters.activeFile, this.panelState.multiline = this.markersViewModel.multiline, this.panelState.viewMode = this.markersViewModel.viewMode, this.memento.saveMemento(), super.saveState();
  }
  dispose() {
    super.dispose();
  }
};
hAa = re([C(1, wt), C(2, ah), C(3, hn), C(4, qt), C(5, tT), C(6, Tn), C(7, ei), C(8, Jo), C(9, xa), C(10, Yr), C(11, _n), C(12, zs), C(13, Gr), C(14, _a), C(15, D2)], hAa);
var pAa = class extends XMe {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(e, t, n, i, r, s, o, a, l), this.container = t, this.visibilityContextKey = qA.MarkersTreeVisibilityContextKey.bindTo(o);
  }
  collapseMarkers() {
    this.collapseAll(), this.setSelection([]), this.setFocus([]), this.getHTMLElement().focus(), this.focusFirst();
  }
  filterMarkers() {
    this.refilter();
  }
  getVisibleItemCount() {
    let e = 0;
    const t = this.getNode();
    for (const n of t.children) for (const i of n.children) n.visible && i.visible && e++;
    return e;
  }
  isVisible() {
    return !this.container.classList.contains("hidden");
  }
  toggleVisibility(e) {
    this.visibilityContextKey.set(!e), this.container.classList.toggle("hidden", e);
  }
  reset(e) {
    this.setChildren(null, ba.map(e, t => ({
      element: t,
      children: POm(t)
    })));
  }
  revealMarkers(e, t, n) {
    e ? this.hasElement(e) && (!this.isCollapsed(e) && this.hasSelectedMarkerFor(e) ? (this.reveal(this.getSelection()[0], n), t && this.setFocus(this.getSelection())) : (this.expand(e), this.reveal(e, 0), t && (this.setFocus([e]), this.setSelection([e])))) : t && (this.setSelection([]), this.focusFirst());
  }
  setAriaLabel(e) {
    this.ariaLabel = e;
  }
  setMarkerSelection(e, t) {
    if (this.isVisible()) {
      if (e && e.length > 0) this.setSelection(e.map(n => this.findMarkerNode(n))), t && t.length > 0 ? this.setFocus(t.map(n => this.findMarkerNode(n))) : this.setFocus([this.findMarkerNode(e[0])]), this.reveal(this.findMarkerNode(e[0]));else if (this.getSelection().length === 0) {
        const n = this.firstVisibleElement,
          i = n ? n instanceof _je ? n.markers[0] : n instanceof KN ? n : void 0 : void 0;
        i && (this.setSelection([i]), this.setFocus([i]), this.reveal(i));
      }
    }
  }
  update(e) {
    for (const t of e) this.hasElement(t) && (this.setChildren(t, POm(t)), this.rerender(t));
  }
  updateMarker(e) {
    this.rerender(e);
  }
  findMarkerNode(e) {
    for (const t of this.getNode().children) for (const n of t.children) if (n.element instanceof KN && n.element.marker === e.marker) return n.element;
    return null;
  }
  hasSelectedMarkerFor(e) {
    const t = this.getSelection();
    return !!(t && t.length > 0 && t[0] instanceof KN && e.has(t[0].marker.resource));
  }
  dispose() {
    super.dispose();
  }
  layout(e, t) {
    this.container.style.height = `${e}px`, super.layout(e, t);
  }
};
pAa = re([C(5, wt), C(6, Tn), C(7, fu), C(8, Gr), C(9, qt)], pAa);
var mAa = class extends $Hn {
  constructor(e) {
    super(t => t instanceof zct ? q3(t.resource, t.range) : t instanceof _je ? t.resource : t instanceof KN ? q3(t.resource, t.range) : t instanceof UMt ? q3(t.raw.resource, t.raw) : null, e);
  }
  onWillDragElements(e, t) {
    const n = e.map(i => {
      if (i instanceof UMt || i instanceof KN) return i.marker;
      if (i instanceof _je) return {
        uri: i.resource
      };
    }).filter(Pl);
    n.length && mKg(n, t);
  }
};
mAa = re([C(0, wt)], mAa), ni(), pr(), Lp(), bd(), Op(), Id(), wm(), Si(), hh(), Ty(), oae(), rl(), di(), W_(), rs.registerCommandAndKeybindingRule({
  id: bm.MARKER_OPEN_ACTION_ID,
  weight: 200,
  when: he.and(qA.MarkerFocusContextKey),
  primary: ve.Enter,
  mac: {
    primary: ve.Enter,
    secondary: [Me.CtrlCmd | ve.DownArrow]
  },
  handler: (e, t) => {
    const n = e.get(Oc).getActiveViewWithId(bm.MARKERS_VIEW_ID);
    n.openFileAtElement(n.getFocusElement(), !1, !1, !0);
  }
}), rs.registerCommandAndKeybindingRule({
  id: bm.MARKER_OPEN_SIDE_ACTION_ID,
  weight: 200,
  when: he.and(qA.MarkerFocusContextKey),
  primary: Me.CtrlCmd | ve.Enter,
  mac: {
    primary: Me.WinCtrl | ve.Enter
  },
  handler: (e, t) => {
    const n = e.get(Oc).getActiveViewWithId(bm.MARKERS_VIEW_ID);
    n.openFileAtElement(n.getFocusElement(), !1, !0, !0);
  }
}), rs.registerCommandAndKeybindingRule({
  id: bm.MARKER_SHOW_PANEL_ID,
  weight: 200,
  when: void 0,
  primary: void 0,
  handler: async (e, t) => {
    await e.get(Oc).openView(bm.MARKERS_VIEW_ID);
  }
}), rs.registerCommandAndKeybindingRule({
  id: bm.MARKER_SHOW_QUICK_FIX,
  weight: 200,
  when: qA.MarkerFocusContextKey,
  primary: Me.CtrlCmd | ve.Period,
  handler: (e, t) => {
    const n = e.get(Oc).getActiveViewWithId(bm.MARKERS_VIEW_ID),
      i = n.getFocusElement();
    i instanceof KN && n.showQuickFixes(i);
  }
});
var LOm = Fi("markers-view-icon", Oe.warning, k(7571, null)),
  zCk = yn.as(Am.ViewContainersRegistry).registerViewContainer({
    id: bm.MARKERS_CONTAINER_ID,
    title: lf.MARKERS_PANEL_TITLE_PROBLEMS,
    icon: LOm,
    hideIfEmpty: !0,
    order: 0,
    ctorDescriptor: new uc(s7, [bm.MARKERS_CONTAINER_ID, {
      mergeViewWithContainerWhenSingleView: !0
    }]),
    storageId: bm.MARKERS_VIEW_STORAGE_ID
  }, 1, {
    doNotRegisterOpenCommand: !0
  });