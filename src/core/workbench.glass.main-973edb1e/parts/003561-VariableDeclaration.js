var oXi = class extends at {
  constructor(t, e, n, i) {
    super(), this.workspaceContextService = t, this.repositoryTrackerService = e, this.logService = n, this.commandService = i, !Sfn.isBcIdWindow && (this.trackCurrentWorkspaceFolders(), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => {
      this.trackCurrentWorkspaceFolders();
    })), this.registerCommands());
  }
  registerCommands() {
    us.registerCommand("repositoryTracker.getStoredPath", async (t, e) => e ? t.get(HKi).getRepositoryPath(e) : void 0), us.registerCommand("repositoryTracker.removeStoredPath", async (t, e) => e ? t.get(HKi).removeRepositoryPath(e) : void 0), us.registerCommand("repositoryTracker.isOrInCurrentWorkspace", async (t, e) => e ? t.get(HKi).isOrInCurrentWorkspace(e) : !1);
  }
  trackCurrentWorkspaceFolders() {
    if (Sfn.isBcIdWindow) return;
    const t = this.workspaceContextService.getWorkspace();
    for (const e of t.folders) this.trackWorkspaceFolder(e);
  }
  async trackWorkspaceFolder(t) {
    const e = t.uri;
    if (e.scheme === Mt.file && !Sfn.isBcIdWindow) try {
      const n = await this.commandService.executeCommand("composer.getCurrentWorkspaceRepoUrl");
      n ? await this.repositoryTrackerService.storeRepositoryPath(n, e) : this.logService.trace(`[RepositoryTracker] No remote URL found for workspace folder: ${e.toString()}`);
    } catch (n) {
      this.logService.error(`[RepositoryTracker] Failed to track workspace folder at ${e.toString()}`, n);
    }
  }
};
oXi.ID = "workbench.contrib.repositoryTracker", oXi = Ae([F(0, kr), F(1, HKi), F(2, Ni), F(3, sr)], oXi), Wo(oXi.ID, oXi, Ho.Eventually), E(), E(), sa(), oT(), n9e(), Ve(), Lt(), To(), Ip(), ur(), Jf();
var DyI = class {
    constructor(t) {
      this._markerService = t, this.label = D(7606, null), this.onDidChange = t.onMarkerChanged;
    }
    provideDecorations(t) {
      const e = this._markerService.read({
        resource: t,
        severities: Qu.Error | Qu.Warning
      });
      let n;
      for (const i of e) (!n || i.severity > n.severity) && (n = i);
      if (n) return {
        weight: 100 * n.severity,
        bubble: !0,
        tooltip: e.length === 1 ? D(7607, null) : D(7608, null, e.length),
        letter: e.length < 10 ? e.length.toString() : "9+",
        color: n.severity === Qu.Error ? Jyt : Fxr
      };
    }
  },
  PXc = class extends at {
    constructor(t, e, n) {
      super(), this._markerService = t, this._decorationsService = e, this._configurationService = n, this._provider = this._register(new ei()), this._register(this._configurationService.onDidChangeConfiguration(i => {
        i.affectsConfiguration("problems.visibility") && this._updateEnablement();
      })), this._updateEnablement();
    }
    _updateEnablement() {
      const t = this._configurationService.getValue("problems.visibility");
      if (t === void 0) return;
      const e = this._configurationService.getValue("problems"),
        n = t && e.decorations.enabled;
      if (n === this._enabled) {
        (!t || !e.decorations.enabled) && this._provider.clear();
        return;
      }
      if (this._enabled = n, this._enabled) {
        const i = new DyI(this._markerService);
        this._provider.value = this._decorationsService.registerDecorationsProvider(i);
      } else this._provider.value && this._provider.clear();
    }
  };
PXc = Ae([F(0, q3), F(1, Zbe), F(2, fi)], PXc), Ui.as(_p.Configuration).registerConfiguration({
  id: "problems",
  order: 101,
  type: "object",
  properties: {
    "problems.decorations.enabled": {
      markdownDescription: D(7609, null, "`#problems.visibility#`"),
      type: "boolean",
      default: !0
    }
  }
}), Ui.as(gf.Workbench).registerWorkbenchContribution(PXc, 3), Jf(), Lt(), ss(), To(), E(), Vi();
var rNe;
(t => {
  t.MARKERS_CONTAINER_ID = "workbench.panel.markers", t.MARKERS_VIEW_ID = "workbench.panel.markers.view", t.MARKERS_VIEW_STORAGE_ID = "workbench.panel.markers", t.MARKER_COPY_ACTION_ID = "problems.action.copy", t.MARKER_COPY_MESSAGE_ACTION_ID = "problems.action.copyMessage", t.RELATED_INFORMATION_COPY_MESSAGE_ACTION_ID = "problems.action.copyRelatedInformationMessage", t.FOCUS_PROBLEMS_FROM_FILTER = "problems.action.focusProblemsFromFilter", t.MARKERS_VIEW_FOCUS_FILTER = "problems.action.focusFilter", t.MARKERS_VIEW_CLEAR_FILTER_TEXT = "problems.action.clearFilterText", t.MARKERS_VIEW_SHOW_MULTILINE_MESSAGE = "problems.action.showMultilineMessage", t.MARKERS_VIEW_SHOW_SINGLELINE_MESSAGE = "problems.action.showSinglelineMessage", t.MARKER_OPEN_ACTION_ID = "problems.action.open", t.MARKER_OPEN_SIDE_ACTION_ID = "problems.action.openToSide", t.MARKER_SHOW_PANEL_ID = "workbench.action.showErrorsWarnings", t.MARKER_SHOW_QUICK_FIX = "problems.action.showQuickFixes", t.TOGGLE_MARKERS_VIEW_ACTION_ID = "workbench.actions.view.toggleProblems";
})(rNe || (rNe = {}));
var PNb;
(t => {
  t.MarkersViewModeContextKey = new pn("problemsViewMode", "tree"), t.MarkersTreeVisibilityContextKey = new pn("problemsVisibility", !1), t.MarkerFocusContextKey = new pn("problemFocus", !1), t.MarkerViewFilterFocusContextKey = new pn("problemsFilterFocus", !1), t.RelatedInformationFocusContextKey = new pn("relatedInformationFocus", !1), t.ShowErrorsFilterContextKey = new pn("problems.filter.errors", !0), t.ShowWarningsFilterContextKey = new pn("problems.filter.warnings", !0), t.ShowInfoFilterContextKey = new pn("problems.filter.info", !0), t.ShowActiveFileFilterContextKey = new pn("problems.filter.activeFile", !1), t.ShowExcludedFilesFilterContextKey = new pn("problems.filter.excludedFiles", !0);
})(PNb || (PNb = {})), E(), Lt(), Rr(), oT();
var uw = class {};
uw.MARKERS_PANEL_TOGGLE_LABEL = D(7623, null), uw.MARKERS_PANEL_SHOW_LABEL = xt(7668, "Focus Problems (Errors, Warnings, Infos)"), uw.PROBLEMS_PANEL_CONFIGURATION_TITLE = D(7624, null), uw.PROBLEMS_PANEL_CONFIGURATION_AUTO_REVEAL = D(7625, null), uw.PROBLEMS_PANEL_CONFIGURATION_VIEW_MODE = D(7626, null), uw.PROBLEMS_PANEL_CONFIGURATION_SHOW_CURRENT_STATUS = D(7627, null), uw.PROBLEMS_PANEL_CONFIGURATION_COMPARE_ORDER = D(7628, null), uw.PROBLEMS_PANEL_CONFIGURATION_COMPARE_ORDER_SEVERITY = D(7629, null), uw.PROBLEMS_PANEL_CONFIGURATION_COMPARE_ORDER_POSITION = D(7630, null), uw.MARKERS_PANEL_TITLE_PROBLEMS = xt(7669, "Problems"), uw.MARKERS_PANEL_NO_PROBLEMS_BUILT = D(7631, null), uw.MARKERS_PANEL_NO_PROBLEMS_ACTIVE_FILE_BUILT = D(7632, null), uw.MARKERS_PANEL_NO_PROBLEMS_FILTERS = D(7633, null), uw.MARKERS_PANEL_ACTION_TOOLTIP_MORE_FILTERS = D(7634, null), uw.MARKERS_PANEL_FILTER_LABEL_SHOW_ERRORS = D(7635, null), uw.MARKERS_PANEL_FILTER_LABEL_SHOW_WARNINGS = D(7636, null), uw.MARKERS_PANEL_FILTER_LABEL_SHOW_INFOS = D(7637, null), uw.MARKERS_PANEL_FILTER_LABEL_EXCLUDED_FILES = D(7638, null), uw.MARKERS_PANEL_FILTER_LABEL_ACTIVE_FILE = D(7639, null), uw.MARKERS_PANEL_ACTION_TOOLTIP_FILTER = D(7640, null), uw.MARKERS_PANEL_ACTION_TOOLTIP_QUICKFIX = D(7641, null), uw.MARKERS_PANEL_FILTER_ARIA_LABEL = D(7642, null), uw.MARKERS_PANEL_FILTER_PLACEHOLDER = D(7643, null), uw.MARKERS_PANEL_FILTER_ERRORS = D(7644, null), uw.MARKERS_PANEL_FILTER_WARNINGS = D(7645, null), uw.MARKERS_PANEL_FILTER_INFOS = D(7646, null), uw.MARKERS_PANEL_SINGLE_ERROR_LABEL = D(7647, null), uw.MARKERS_PANEL_MULTIPLE_ERRORS_LABEL = t => D(7648, null, "" + t), uw.MARKERS_PANEL_SINGLE_WARNING_LABEL = D(7649, null), uw.MARKERS_PANEL_MULTIPLE_WARNINGS_LABEL = t => D(7650, null, "" + t), uw.MARKERS_PANEL_SINGLE_INFO_LABEL = D(7651, null), uw.MARKERS_PANEL_MULTIPLE_INFOS_LABEL = t => D(7652, null, "" + t), uw.MARKERS_PANEL_SINGLE_UNKNOWN_LABEL = D(7653, null), uw.MARKERS_PANEL_MULTIPLE_UNKNOWNS_LABEL = t => D(7654, null, "" + t), uw.MARKERS_PANEL_AT_LINE_COL_NUMBER = (t, e) => D(7655, null, "" + t, "" + e), uw.MARKERS_TREE_ARIA_LABEL_RESOURCE = (t, e, n) => D(7656, null, t, e, n), uw.MARKERS_TREE_ARIA_LABEL_MARKER = t => {
  const e = t.relatedInformation.length ? D(7657, null, t.relatedInformation.length) : "";
  switch (t.marker.severity) {
    case Qu.Error:
      return t.marker.source ? D(7658, null, t.marker.message, t.marker.startLineNumber, t.marker.startColumn, e, t.marker.source) : D(7659, null, t.marker.message, t.marker.startLineNumber, t.marker.startColumn, e);
    case Qu.Warning:
      return t.marker.source ? D(7660, null, t.marker.message, t.marker.startLineNumber, t.marker.startColumn, e, t.marker.source) : D(7661, null, t.marker.message, t.marker.startLineNumber, t.marker.startColumn, e, e);
    case Qu.Info:
      return t.marker.source ? D(7662, null, t.marker.message, t.marker.startLineNumber, t.marker.startColumn, e, t.marker.source) : D(7663, null, t.marker.message, t.marker.startLineNumber, t.marker.startColumn, e);
    default:
      return t.marker.source ? D(7664, null, t.marker.source, t.marker.message, t.marker.startLineNumber, t.marker.startColumn, e, t.marker.source) : D(7665, null, t.marker.message, t.marker.startLineNumber, t.marker.startColumn, e);
  }
}, uw.MARKERS_TREE_ARIA_LABEL_RELATED_INFORMATION = t => D(7666, null, t.message, t.startLineNumber, t.startColumn, Ta(t.resource)), uw.SHOW_ERRORS_WARNINGS_ACTION_LABEL = D(7667, null), sa(), Ve(), fL(), oT(), YT(), ur(), r5(), Ui.as(_p.Configuration).registerConfiguration({
  ...Gpl,
  properties: {
    "problems.autoReveal": {
      description: uw.PROBLEMS_PANEL_CONFIGURATION_AUTO_REVEAL,
      type: "boolean",
      default: !0
    },
    "problems.defaultViewMode": {
      description: uw.PROBLEMS_PANEL_CONFIGURATION_VIEW_MODE,
      type: "string",
      default: "tree",
      enum: ["table", "tree"]
    },
    "problems.showCurrentInStatus": {
      description: uw.PROBLEMS_PANEL_CONFIGURATION_SHOW_CURRENT_STATUS,
      type: "boolean",
      default: !1
    },
    "problems.sortOrder": {
      description: uw.PROBLEMS_PANEL_CONFIGURATION_COMPARE_ORDER,
      type: "string",
      default: "severity",
      enum: ["severity", "position"],
      enumDescriptions: [uw.PROBLEMS_PANEL_CONFIGURATION_COMPARE_ORDER_SEVERITY, uw.PROBLEMS_PANEL_CONFIGURATION_COMPARE_ORDER_POSITION]
    }
  }
});
var MNb = Ui.as(gf.Workbench);
Ht(class extends ln {
  constructor() {
    super({
      id: rNe.TOGGLE_MARKERS_VIEW_ACTION_ID,
      title: uw.MARKERS_PANEL_TOGGLE_LABEL
    });
  }
  async run(t) {
    const e = t.get(bb);
    e.isViewVisible(rNe.MARKERS_VIEW_ID) ? e.closeView(rNe.MARKERS_VIEW_ID) : e.openView(rNe.MARKERS_VIEW_ID, !0);
  }
});
var MXc = class extends at {
  constructor(t, e, n) {
    super(), this.markerService = t, this.statusbarService = e, this.configurationService = n, this.markersStatusItem = this._register(this.statusbarService.addEntry(this.getMarkersItem(), "status.problems", 0, 50));
    const i = () => {
      this.markersStatusItemOff = this.statusbarService.addEntry(this.getMarkersItemTurnedOff(), "status.problemsVisibility", 0, 49);
    };
    let r = this.configurationService.getValue("problems.visibility");
    r || i(), this._register(this.markerService.onMarkerChanged(() => {
      this.markersStatusItem.update(this.getMarkersItem());
    })), this._register(this.configurationService.onDidChangeConfiguration(s => {
      s.affectsConfiguration("problems.visibility") && (this.markersStatusItem.update(this.getMarkersItem()), r = this.configurationService.getValue("problems.visibility"), !r && !this.markersStatusItemOff ? i() : r && this.markersStatusItemOff && (this.markersStatusItemOff.dispose(), this.markersStatusItemOff = void 0));
    }));
  }
  getMarkersItem() {
    const t = this.markerService.getStatistics(),
      e = this.getMarkersTooltip(t);
    return {
      name: D(7562, null),
      text: this.getMarkersText(t),
      ariaLabel: e,
      tooltip: e,
      command: "workbench.actions.view.toggleProblems"
    };
  }
  getMarkersItemTurnedOff() {
    this.statusbarService.updateEntryVisibility("status.problemsVisibility", !0);
    const t = "workbench.action.openSettings",
      e = "@id:problems.visibility",
      n = D(7563, null);
    return {
      name: D(7564, null),
      text: "$(whole-word)",
      ariaLabel: n,
      tooltip: n,
      kind: "warning",
      command: {
        title: t,
        arguments: [e],
        id: t
      }
    };
  }
  getMarkersTooltip(t) {
    const e = s => D(7565, null, s),
      n = s => D(7566, null, s),
      i = s => D(7567, null, s),
      r = [];
    return t.errors > 0 && r.push(e(t.errors)), t.warnings > 0 && r.push(n(t.warnings)), t.infos > 0 && r.push(i(t.infos)), r.length === 0 ? D(7568, null) : r.join(", ");
  }
  getMarkersText(t) {
    const e = [];
    return e.push("$(error) " + this.packNumber(t.errors)), e.push("$(warning) " + this.packNumber(t.warnings)), t.infos > 0 && e.push("$(info) " + this.packNumber(t.infos)), e.join(" ");
  }
  packNumber(t) {
    const e = D(7569, null);
    return t > 9999 ? e : t > 999 ? t.toString().charAt(0) + "K" : t.toString();
  }
};
MXc = Ae([F(0, q3), F(1, zD), F(2, fi)], MXc), MNb.registerWorkbenchContribution(MXc, 3, {
  disableInGlass: !0
});
var DXc = class extends at {
  constructor(t, e) {
    super(), this.activityService = t, this.markerService = e, this.activity = this._register(new ei()), this._register(this.markerService.onMarkerChanged(() => this.updateBadge())), this.updateBadge();
  }
  updateBadge() {
    const {
        errors: t,
        warnings: e,
        infos: n
      } = this.markerService.getStatistics(),
      i = t + e + n;
    if (i > 0) {
      const r = D(7570, null, i);
      this.activity.value = this.activityService.showViewActivity(rNe.MARKERS_VIEW_ID, {
        badge: new g8e(i, () => r)
      });
    } else this.activity.value = void 0;
  }
};
DXc = Ae([F(0, Ere), F(1, q3)], DXc), MNb.registerWorkbenchContribution(DXc, 3, {
  disableInGlass: !0
}), E(), Lt(), ss(), Jf(), US(), To(), Q4(), sa(), cd(), E(), vs(), Rr(), Sn(), Lt(), ss(), Vi(), _d(), kc(), er(), E(), qn(), wRe(), pb(), bi(), qt(), Ve(), Qc(), Rr(), Eo(), lf(), mT(), Lt(), Vi(), fs(), kt(), er(), jl(), JMn(), cd(), pxt(), E(), qn(), AW(), bi(), Qc(), Jw(), Lt(), ss(), ur(), kt(), E(), Lt(), Ip();
var fGR = bn("mergeEditor.change.background", "#9bb95533", D(7787, null)),
  gGR = bn("mergeEditor.change.word.background", {
    dark: "#9ccc2c33",
    light: "#9ccc2c66",
    hcDark: "#9ccc2c33",
    hcLight: "#9ccc2c66"
  }, D(7788, null)),
  vGR = bn("mergeEditor.changeBase.background", {
    dark: "#4B1818FF",
    light: "#FFCCCCFF",
    hcDark: "#4B1818FF",
    hcLight: "#FFCCCCFF"
  }, D(7789, null)),
  _GR = bn("mergeEditor.changeBase.word.background", {
    dark: "#6F1313FF",
    light: "#FFA3A3FF",
    hcDark: "#6F1313FF",
    hcLight: "#FFA3A3FF"
  }, D(7790, null)),
  bGR = bn("mergeEditor.conflict.unhandledUnfocused.border", {
    dark: "#ffa6007a",
    light: "#ffa600FF",
    hcDark: "#ffa6007a",
    hcLight: "#ffa6007a"
  }, D(7791, null)),
  yGR = bn("mergeEditor.conflict.unhandledFocused.border", "#ffa600", D(7792, null)),
  SGR = bn("mergeEditor.conflict.handledUnfocused.border", "#86868649", D(7793, null)),
  kGR = bn("mergeEditor.conflict.handledFocused.border", "#c1c1c1cc", D(7794, null)),
  Xjn = bn("mergeEditor.conflict.handled.minimapOverViewRuler", "#adaca8ee", D(7795, null)),
  Qjn = bn("mergeEditor.conflict.unhandled.minimapOverViewRuler", "#fcba03FF", D(7796, null)),
  wGR = bn("mergeEditor.conflictingLines.background", "#ffea0047", D(7797, null)),
  DNb = .4,
  CGR = bn("mergeEditor.conflict.input1.background", lu(Lai, DNb), D(7798, null)),
  TGR = bn("mergeEditor.conflict.input2.background", lu(Oai, DNb), D(7799, null));
E(), qn(), Ve(), Qc();
var NXc = class extends at {
    constructor(t, e, n) {
      super(), this._editor = t, this._domNode = e, this.itemProvider = n, this.scrollTop = qv(this, this._editor.onDidScrollChange, s => this._editor.getScrollTop()), this.isScrollTopZero = this.scrollTop.map(s => s === 0), this.modelAttached = qv(this, this._editor.onDidChangeModel, s => this._editor.hasModel()), this.editorOnDidChangeViewZones = SW("onDidChangeViewZones", this._editor.onDidChangeViewZones), this.editorOnDidContentSizeChange = SW("onDidContentSizeChange", this._editor.onDidContentSizeChange), this.domNodeSizeChanged = i0e("domNodeSizeChanged"), this.views = new Map(), this._domNode.className = "gutter monaco-editor";
      const i = this._domNode.appendChild(wv("div.scroll-decoration", {
          role: "presentation",
          ariaHidden: "true",
          style: {
            width: "100%"
          }
        }).root),
        r = new ResizeObserver(() => {
          vf(s => {
            this.domNodeSizeChanged.trigger(s);
          });
        });
      r.observe(this._domNode), this._register(On(() => r.disconnect())), this._register(eh(s => {
        i.className = this.isScrollTopZero.read(s) ? "" : "scroll-decoration";
      })), this._register(eh(s => this.render(s)));
    }
    dispose() {
      super.dispose(), yE(this._domNode);
    }
    render(t) {
      if (!this.modelAttached.read(t)) return;
      this.domNodeSizeChanged.read(t), this.editorOnDidChangeViewZones.read(t), this.editorOnDidContentSizeChange.read(t);
      const e = this.scrollTop.read(t),
        n = this._editor.getVisibleRanges(),
        i = new Set(this.views.keys());
      if (n.length > 0) {
        const r = n[0],
          s = new xre(r.startLineNumber, r.endLineNumber - r.startLineNumber).deltaEnd(1),
          o = this.itemProvider.getIntersectingGutterItems(s, t);
        for (const a of o) {
          if (!a.range.touches(s)) continue;
          i.delete(a.id);
          let l = this.views.get(a.id);
          if (l) l.gutterItemView.update(a);else {
            const h = document.createElement("div");
            this._domNode.appendChild(h);
            const p = this.itemProvider.createView(a, h);
            l = new NyI(p, h), this.views.set(a.id, l);
          }
          const c = a.range.startLineNumber <= this._editor.getModel().getLineCount() ? this._editor.getTopForLineNumber(a.range.startLineNumber, !0) - e : this._editor.getBottomForLineNumber(a.range.startLineNumber - 1, !1) - e,
            d = this._editor.getBottomForLineNumber(a.range.endLineNumberExclusive - 1, !0) - e - c;
          l.domNode.style.top = `${c}px`, l.domNode.style.height = `${d}px`, l.gutterItemView.layout(c, d, 0, this._domNode.clientHeight);
        }
      }
      for (const r of i) {
        const s = this.views.get(r);
        s.gutterItemView.dispose(), s.domNode.remove(), this.views.delete(r);
      }
    }
  },
  NyI = class {
    constructor(t, e) {
      this.gutterItemView = t, this.domNode = e;
    }
  };
E(), qn(), qt(), Ve(), Qc(), Fd(), boe(), wy(), C0e(), kt(), c9e(), uRe();
var LXc = class extends at {
  constructor(t, e, n) {
    super(), this.instantiationService = t, this.viewModel = e, this.configurationService = n, this.model = this.viewModel.map(i => i?.model), this.htmlElements = wv("div.code-view", [wv("div.header@header", [wv("span.title@title"), wv("span.description@description"), wv("span.detail@detail"), wv("span.toolbar@toolbar")]), wv("div.container", [wv("div.gutter@gutterDiv"), wv("div@editor")])]), this._onDidViewChange = this._register(new Ze()), this.view = {
      element: this.htmlElements.root,
      minimumWidth: TMe.width,
      maximumWidth: aXt.width,
      minimumHeight: TMe.height,
      maximumHeight: aXt.height,
      onDidChange: this._onDidViewChange.event,
      layout: (i, r, s, o) => {
        i0E(this.htmlElements.root, {
          width: i,
          height: r,
          top: s,
          left: o
        }), this.editor.layout({
          width: i - this.htmlElements.gutterDiv.clientWidth,
          height: r - this.htmlElements.header.clientHeight
        });
      }
    }, this.checkboxesVisible = cRe("mergeEditor.showCheckboxes", !1, this.configurationService), this.showDeletionMarkers = cRe("mergeEditor.showDeletionMarkers", !0, this.configurationService), this.useSimplifiedDecorations = cRe("mergeEditor.useSimplifiedDecorations", !1, this.configurationService), this.editor = this.instantiationService.createInstance(k4, this.htmlElements.editor, {}, {
      contributions: this.getEditorContributions()
    }), this.isFocused = qv(this, sn.any(this.editor.onDidBlurEditorWidget, this.editor.onDidFocusEditorWidget), () => this.editor.hasWidgetFocus()), this.cursorPosition = qv(this, this.editor.onDidChangeCursorPosition, () => this.editor.getPosition()), this.selection = qv(this, this.editor.onDidChangeCursorSelection, () => this.editor.getSelections()), this.cursorLineNumber = this.cursorPosition.map(i => i?.lineNumber);
  }
  updateOptions(t) {
    this.editor.updateOptions(t);
  }
  getEditorContributions() {
    return wW.getEditorContributions().filter(t => t.id !== vH.ID && t.id !== Mrn.ID);
  }
};
function OXc(t, e) {
  const n = ea(i => {
    const r = t.viewModel.read(i);
    if (!r) return [];
    const s = r.selectionInBase.read(i);
    return !s || s.sourceEditor === t ? [] : s.rangesInBase.map(o => e(o, r));
  });
  return eh(i => {
    const r = n.read(i);
    r.length !== 0 && t.editor.setSelections(r.map(s => new _u(s.startLineNumber, s.startColumn, s.endLineNumber, s.endColumn)));
  });
}
var aXi = class extends at {
  constructor(t, e, n) {
    super();
    const i = n.createInstance(Q1t, e, t, {
      menuOptions: {
        renderShortTitle: !0
      },
      toolbarOptions: {
        primaryGroup: r => r === "primary"
      }
    });
    this._store.add(i);
  }
};
aXi = Ae([F(2, _n)], aXi);
var FXc = class extends LXc {
  constructor(t, e, n) {
    super(e, t, n), this.decorations = ea(this, i => {
      const r = this.viewModel.read(i);
      if (!r) return [];
      const s = r.model,
        o = s.base,
        a = r.activeModifiedBaseRange.read(i),
        l = r.showNonConflictingChanges.read(i),
        c = this.showDeletionMarkers.read(i),
        u = [];
      for (const d of s.modifiedBaseRanges.read(i)) {
        const h = d.baseRange;
        if (!h) continue;
        const p = s.isHandled(d).read(i);
        if (!d.isConflicting && p && !l) continue;
        const f = ["merge-editor-block"];
        let g = [0, 0, 0, 0];
        p && f.push("handled"), d === a && (f.push("focused"), g = [0, 2, 0, 2]), f.push("base");
        const _ = r.baseShowDiffAgainst.read(i);
        if (_) for (const b of d.getInputDiffs(_)) {
          const y = b.inputRange.toInclusiveRange();
          y && u.push({
            range: y,
            options: {
              className: "merge-editor-diff base",
              description: "Merge Editor",
              isWholeLine: !0
            }
          });
          for (const S of b.rangeMappings) (c || !S.inputRange.isEmpty()) && u.push({
            range: S.inputRange,
            options: {
              className: S.inputRange.isEmpty() ? "merge-editor-diff-empty-word base" : "merge-editor-diff-word base",
              description: "Merge Editor",
              showIfCollapsed: !0
            }
          });
        }
        u.push({
          range: h.toInclusiveRangeOrEmpty(),
          options: {
            showIfCollapsed: !0,
            blockClassName: f.join(" "),
            blockPadding: g,
            blockIsAfterEnd: h.startLineNumber > o.getLineCount(),
            description: "Merge Editor",
            minimap: {
              position: 2,
              color: {
                id: p ? Xjn : Qjn
              }
            },
            overviewRuler: d.isConflicting ? {
              position: aO.Center,
              color: {
                id: p ? Xjn : Qjn
              }
            } : void 0
          }
        });
      }
      return u;
    }), this._register(OXc(this, (i, r) => i)), this._register(e.createInstance(aXi, Nt.MergeBaseToolbar, this.htmlElements.title)), this._register(BI((i, r) => {
      this.checkboxesVisible.read(i) && r.add(new NXc(this.editor, this.htmlElements.gutterDiv, {
        getIntersectingGutterItems: (s, o) => [],
        createView: (s, o) => {
          throw new Ph();
        }
      }));
    })), this._register(eh(i => {
      const r = this.viewModel.read(i);
      if (!r) return;
      this.editor.setModel(r.model.base), yE(this.htmlElements.title, ...O6(D(7821, null)));
      const s = r.baseShowDiffAgainst.read(i);
      let o;
      if (s) {
        const a = D(7822, null, s === 1 ? r.model.input1.title : r.model.input2.title),
          l = D(7823, null);
        o = wv("span", {
          title: l
        }, [a]).root;
      }
      yE(this.htmlElements.description, ...(o ? [o] : []));
    })), this._register(s7c(this.editor, this.decorations));
  }
};
FXc = Ae([F(1, _n), F(2, fi)], FXc), E(), Ve(), Qc();
var LyI = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.viewModel = t, this.input1View = e, this.input2View = n, this.baseView = i, this.inputResultView = r, this.layout = s, this.reentrancyBarrier = new u7c();
    const o = this.updateScrolling = () => {
      if (!this.model) return;
      if (this.input2View.editor.setScrollTop(this.input1View.editor.getScrollTop(), 1), this.shouldAlignResult) this.inputResultView.editor.setScrollTop(this.input1View.editor.getScrollTop(), 1);else {
        const l = this.model.input1ResultMapping.get();
        this.synchronizeScrolling(this.input1View.editor, this.inputResultView.editor, l);
      }
      const a = this.baseView.get();
      if (a) if (this.shouldAlignBase) this.baseView.get()?.editor.setScrollTop(this.input1View.editor.getScrollTop(), 1);else {
        const l = new d3t(this.model.baseInput1Diffs.get(), -1).reverse();
        this.synchronizeScrolling(this.input1View.editor, a.editor, l);
      }
    };
    this._store.add(this.input1View.editor.onDidScrollChange(this.reentrancyBarrier.makeExclusiveOrSkip(a => {
      a.scrollTopChanged && o(), a.scrollLeftChanged && (this.baseView.get()?.editor.setScrollLeft(a.scrollLeft, 1), this.input2View.editor.setScrollLeft(a.scrollLeft, 1), this.inputResultView.editor.setScrollLeft(a.scrollLeft, 1));
    }))), this._store.add(this.input2View.editor.onDidScrollChange(this.reentrancyBarrier.makeExclusiveOrSkip(a => {
      if (this.model) {
        if (a.scrollTopChanged) {
          if (this.input1View.editor.setScrollTop(a.scrollTop, 1), this.shouldAlignResult) this.inputResultView.editor.setScrollTop(this.input2View.editor.getScrollTop(), 1);else {
            const c = this.model.input2ResultMapping.get();
            this.synchronizeScrolling(this.input2View.editor, this.inputResultView.editor, c);
          }
          const l = this.baseView.get();
          if (l && this.model) if (this.shouldAlignBase) this.baseView.get()?.editor.setScrollTop(a.scrollTop, 1);else {
            const c = new d3t(this.model.baseInput2Diffs.get(), -1).reverse();
            this.synchronizeScrolling(this.input2View.editor, l.editor, c);
          }
        }
        a.scrollLeftChanged && (this.baseView.get()?.editor.setScrollLeft(a.scrollLeft, 1), this.input1View.editor.setScrollLeft(a.scrollLeft, 1), this.inputResultView.editor.setScrollLeft(a.scrollLeft, 1));
      }
    }))), this._store.add(this.inputResultView.editor.onDidScrollChange(this.reentrancyBarrier.makeExclusiveOrSkip(a => {
      if (a.scrollTopChanged) {
        if (this.shouldAlignResult) this.input1View.editor.setScrollTop(a.scrollTop, 1), this.input2View.editor.setScrollTop(a.scrollTop, 1);else {
          const u = this.model?.resultInput1Mapping.get();
          this.synchronizeScrolling(this.inputResultView.editor, this.input1View.editor, u);
          const d = this.model?.resultInput2Mapping.get();
          this.synchronizeScrolling(this.inputResultView.editor, this.input2View.editor, d);
        }
        const l = this.model?.resultBaseMapping.get(),
          c = this.baseView.get();
        c && this.model && this.synchronizeScrolling(this.inputResultView.editor, c.editor, l);
      }
      a.scrollLeftChanged && (this.baseView.get()?.editor?.setScrollLeft(a.scrollLeft, 1), this.input1View.editor.setScrollLeft(a.scrollLeft, 1), this.input2View.editor.setScrollLeft(a.scrollLeft, 1));
    }))), this._store.add(BI((a, l) => {
      const c = this.baseView.read(a);
      c && l.add(c.editor.onDidScrollChange(this.reentrancyBarrier.makeExclusiveOrSkip(u => {
        if (u.scrollTopChanged) {
          if (!this.model) return;
          if (this.shouldAlignBase) this.input1View.editor.setScrollTop(u.scrollTop, 1), this.input2View.editor.setScrollTop(u.scrollTop, 1);else {
            const h = new d3t(this.model.baseInput1Diffs.read(void 0), -1);
            this.synchronizeScrolling(c.editor, this.input1View.editor, h);
            const p = new d3t(this.model.baseInput2Diffs.read(void 0), -1);
            this.synchronizeScrolling(c.editor, this.input2View.editor, p);
          }
          const d = this.model?.baseResultMapping.read(void 0);
          this.synchronizeScrolling(c.editor, this.inputResultView.editor, d);
        }
        u.scrollLeftChanged && (this.inputResultView.editor.setScrollLeft(u.scrollLeft, 1), this.input1View.editor.setScrollLeft(u.scrollLeft, 1), this.input2View.editor.setScrollLeft(u.scrollLeft, 1));
      })));
    }));
  }
  get model() {
    return this.viewModel.get()?.model;
  }
  get shouldAlignResult() {
    return this.layout.get().kind === "columns";
  }
  get shouldAlignBase() {
    return this.layout.get().kind === "mixed" && !this.layout.get().showBaseAtTop;
  }
  synchronizeScrolling(t, e, n) {
    if (!n) return;
    const i = t.getVisibleRanges();
    if (i.length === 0) return;
    const r = i[0].startLineNumber - 1,
      s = n.project(r),
      o = s.inputRange,
      a = s.outputRange,
      l = e.getTopForLineNumber(a.startLineNumber),
      c = e.getTopForLineNumber(a.endLineNumberExclusive),
      u = t.getTopForLineNumber(o.startLineNumber),
      d = t.getTopForLineNumber(o.endLineNumberExclusive),
      h = Math.min((t.getScrollTop() - u) / (d - u), 1),
      p = l + (c - l) * h;
    e.setScrollTop(p, 1);
  }
};
E(), p4(), Ve(), Qc(), Js(), Lt(), ur(), Gs(), uRe();
var BXc = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this.model = t, this.inputCodeEditorView1 = e, this.inputCodeEditorView2 = n, this.resultCodeEditorView = i, this.baseCodeEditorView = r, this.showNonConflictingChanges = s, this.configurationService = o, this.notificationService = a, this.manuallySetActiveModifiedBaseRange = Sc(this, {
      range: void 0,
      counter: 0
    }), this.counter = 0, this.lastFocusedEditor = QYd(this, (l, c) => {
      const d = [this.inputCodeEditorView1, this.inputCodeEditorView2, this.resultCodeEditorView, this.baseCodeEditorView.read(l)].find(h => h && h.isFocused.read(l));
      return d ? {
        view: d,
        counter: this.counter++
      } : c || {
        view: void 0,
        counter: this.counter++
      };
    }), this.baseShowDiffAgainst = ea(this, l => {
      const c = this.lastFocusedEditor.read(l);
      if (c.view === this.inputCodeEditorView1) return 1;
      if (c.view === this.inputCodeEditorView2) return 2;
    }), this.selectionInBase = ea(this, l => {
      const c = this.lastFocusedEditor.read(l).view;
      return c ? {
        rangesInBase: (c.selection.read(l) || []).map(h => c === this.inputCodeEditorView1 ? this.model.translateInputRangeToBase(1, h) : c === this.inputCodeEditorView2 ? this.model.translateInputRangeToBase(2, h) : c === this.resultCodeEditorView ? this.model.translateResultRangeToBase(h) : (c === this.baseCodeEditorView.read(l), h)),
        sourceEditor: c
      } : void 0;
    }), this.activeModifiedBaseRange = ea(this, l => {
      const c = this.lastFocusedEditor.read(l),
        u = this.manuallySetActiveModifiedBaseRange.read(l);
      if (u.counter > c.counter) return u.range;
      if (!c.view) return;
      const d = c.view.cursorLineNumber.read(l);
      return d ? this.model.modifiedBaseRanges.read(l).find(p => {
        const f = this.getRangeOfModifiedBaseRange(c.view, p, l);
        return f.isEmpty ? f.startLineNumber === d : f.contains(d);
      }) : void 0;
    }), this.attachedHistory = this._register(new OyI(this.model.resultTextModel)), this.shouldUseAppendInsteadOfAccept = cRe("mergeEditor.shouldUseAppendInsteadOfAccept", !1, this.configurationService), this._register(i.editor.onDidChangeModelContent(l => {
      if (this.model.isApplyingEditInResult || l.isRedoing || l.isUndoing) return;
      const c = [];
      for (const d of l.changes) {
        const h = this.model.translateResultRangeToBase(zt.lift(d.range)),
          p = this.model.findModifiedBaseRangesInRange(new xre(h.startLineNumber, h.endLineNumber - h.startLineNumber));
        p.length === 1 && (this.model.isHandled(p[0]).get() || c.push(p[0]));
      }
      if (c.length === 0) return;
      const u = {
        model: this.model,
        redo() {
          vf(d => {
            for (const h of c) this.model.setHandled(h, !0, d);
          });
        },
        undo() {
          vf(d => {
            for (const h of c) this.model.setHandled(h, !1, d);
          });
        }
      };
      this.attachedHistory.pushAttachedHistoryElement(u), u.redo();
    }));
  }
  getRangeOfModifiedBaseRange(t, e, n) {
    if (t === this.resultCodeEditorView) return this.model.getLineRangeInResult(e.baseRange, n);
    if (t === this.baseCodeEditorView.get()) return e.baseRange;
    {
      const i = t === this.inputCodeEditorView1 ? 1 : 2;
      return e.getInputRange(i);
    }
  }
  setActiveModifiedBaseRange(t, e) {
    this.manuallySetActiveModifiedBaseRange.set({
      range: t,
      counter: this.counter++
    }, e);
  }
  setState(t, e, n, i) {
    this.manuallySetActiveModifiedBaseRange.set({
      range: t,
      counter: this.counter++
    }, n), this.model.setState(t, e, i, n), this.lastFocusedEditor.clearCache(n);
  }
  goToConflict(t) {
    let e = this.lastFocusedEditor.get().view;
    e || (e = this.resultCodeEditorView);
    const n = e.editor.getPosition()?.lineNumber;
    if (n === void 0) return;
    const i = t(e, n);
    if (i) {
      const r = this.getRangeOfModifiedBaseRange(e, i, void 0);
      e.editor.focus();
      let s = r.startLineNumber,
        o = r.endLineNumberExclusive;
      r.startLineNumber > e.editor.getModel().getLineCount() && (vf(a => {
        this.setActiveModifiedBaseRange(i, a);
      }), s = o = e.editor.getModel().getLineCount()), e.editor.setPosition({
        lineNumber: s,
        column: e.editor.getModel().getLineFirstNonWhitespaceColumn(s)
      }), e.editor.revealLinesNearTop(s, o, 0);
    }
  }
  goToNextModifiedBaseRange(t) {
    this.goToConflict((e, n) => this.model.modifiedBaseRanges.get().find(i => t(i) && this.getRangeOfModifiedBaseRange(e, i, void 0).startLineNumber > n) || this.model.modifiedBaseRanges.get().find(i => t(i)));
  }
  goToPreviousModifiedBaseRange(t) {
    this.goToConflict((e, n) => rAe(this.model.modifiedBaseRanges.get(), i => t(i) && this.getRangeOfModifiedBaseRange(e, i, void 0).endLineNumberExclusive < n) || rAe(this.model.modifiedBaseRanges.get(), i => t(i)));
  }
  toggleActiveConflict(t) {
    const e = this.activeModifiedBaseRange.get();
    if (!e) {
      this.notificationService.error(D(7841, null));
      return;
    }
    vf(n => {
      this.setState(e, this.model.getState(e).get().toggle(t), n, t);
    });
  }
  acceptAll(t) {
    vf(e => {
      for (const n of this.model.modifiedBaseRanges.get()) this.setState(n, this.model.getState(n).get().withInputValue(t, !0), e, t);
    });
  }
};
BXc = Ae([F(6, fi), F(7, $r)], BXc);
var OyI = class extends at {
  constructor(t) {
    super(), this.model = t, this.attachedHistory = [], this.previousAltId = this.model.getAlternativeVersionId(), this._register(t.onDidChangeContent(e => {
      const n = t.getAlternativeVersionId();
      if (e.isRedoing) for (const i of this.attachedHistory) this.previousAltId < i.altId && i.altId <= n && i.element.redo();else if (e.isUndoing) for (let i = this.attachedHistory.length - 1; i >= 0; i--) {
        const r = this.attachedHistory[i];
        n < r.altId && r.altId <= this.previousAltId && r.element.undo();
      } else for (; this.attachedHistory.length > 0 && this.attachedHistory[this.attachedHistory.length - 1].altId > this.previousAltId;) this.attachedHistory.pop();
      this.previousAltId = n;
    }));
  }
  pushAttachedHistoryElement(t) {
    this.attachedHistory.push({
      altId: this.model.getAlternativeVersionId(),
      element: t
    });
  }
};
E(), qn(), ho(), E(), qn(), B3(), AW(), yy(), Ve(), Qc(), u2(), Lt(), E(), qn(), Ve(), qt();