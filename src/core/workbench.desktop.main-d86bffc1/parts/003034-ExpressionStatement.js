yn.as(Am.ViewsRegistry).registerViews([{
  id: bm.MARKERS_VIEW_ID,
  containerIcon: LOm,
  name: lf.MARKERS_PANEL_TITLE_PROBLEMS,
  canToggleVisibility: !0,
  canMoveView: !0,
  ctorDescriptor: new uc(hAa),
  openCommandActionDescriptor: {
    id: "workbench.actions.view.problems",
    mnemonicTitle: k(7572, null),
    keybindings: {
      primary: Me.CtrlCmd | Me.Shift | ve.KeyM
    },
    order: 0
  }
}], zCk), Ye(class extends Rm {
  constructor() {
    super({
      id: `workbench.actions.table.${bm.MARKERS_VIEW_ID}.viewAsTree`,
      title: k(7573, null),
      metadata: {
        description: De(7592, "Show the problems view as a tree.")
      },
      menu: {
        id: Le.ViewTitle,
        when: he.and(he.equals("view", bm.MARKERS_VIEW_ID), qA.MarkersViewModeContextKey.isEqualTo("table")),
        group: "navigation",
        order: 3
      },
      icon: Oe.listTree,
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    t.setViewMode("tree");
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: `workbench.actions.table.${bm.MARKERS_VIEW_ID}.viewAsTable`,
      title: k(7574, null),
      metadata: {
        description: De(7593, "Show the problems view as a table.")
      },
      menu: {
        id: Le.ViewTitle,
        when: he.and(he.equals("view", bm.MARKERS_VIEW_ID), qA.MarkersViewModeContextKey.isEqualTo("tree")),
        group: "navigation",
        order: 3
      },
      icon: Oe.listFlat,
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    t.setViewMode("table");
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: `workbench.actions.${bm.MARKERS_VIEW_ID}.toggleErrors`,
      title: k(7575, null),
      metadata: {
        description: De(7594, "Show or hide errors in the problems view.")
      },
      category: k(7576, null),
      toggled: qA.ShowErrorsFilterContextKey,
      menu: {
        id: ySe,
        group: "1_filter",
        when: he.equals("view", bm.MARKERS_VIEW_ID),
        order: 1
      },
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    t.filters.showErrors = !t.filters.showErrors;
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: `workbench.actions.${bm.MARKERS_VIEW_ID}.toggleWarnings`,
      title: k(7577, null),
      metadata: {
        description: De(7595, "Show or hide warnings in the problems view.")
      },
      category: k(7578, null),
      toggled: qA.ShowWarningsFilterContextKey,
      menu: {
        id: ySe,
        group: "1_filter",
        when: he.equals("view", bm.MARKERS_VIEW_ID),
        order: 2
      },
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    t.filters.showWarnings = !t.filters.showWarnings;
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: `workbench.actions.${bm.MARKERS_VIEW_ID}.toggleInfos`,
      title: k(7579, null),
      category: k(7580, null),
      toggled: qA.ShowInfoFilterContextKey,
      metadata: {
        description: De(7596, "Show or hide infos in the problems view.")
      },
      menu: {
        id: ySe,
        group: "1_filter",
        when: he.equals("view", bm.MARKERS_VIEW_ID),
        order: 3
      },
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    t.filters.showInfos = !t.filters.showInfos;
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: `workbench.actions.${bm.MARKERS_VIEW_ID}.toggleActiveFile`,
      title: k(7581, null),
      metadata: {
        description: De(7597, "Show or hide problems (errors, warnings, info) only from the active file in the problems view.")
      },
      category: k(7582, null),
      toggled: qA.ShowActiveFileFilterContextKey,
      menu: {
        id: ySe,
        group: "2_filter",
        when: he.equals("view", bm.MARKERS_VIEW_ID),
        order: 1
      },
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    t.filters.activeFile = !t.filters.activeFile;
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: `workbench.actions.${bm.MARKERS_VIEW_ID}.toggleExcludedFiles`,
      title: k(7583, null),
      metadata: {
        description: De(7598, "Show or hide excluded files in the problems view.")
      },
      category: k(7584, null),
      toggled: qA.ShowExcludedFilesFilterContextKey.negate(),
      menu: {
        id: ySe,
        group: "2_filter",
        when: he.equals("view", bm.MARKERS_VIEW_ID),
        order: 2
      },
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    t.filters.excludedFiles = !t.filters.excludedFiles;
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.problems.focus",
      title: lf.MARKERS_PANEL_SHOW_LABEL,
      category: Kn.View,
      f1: !0
    });
  }
  async run(e) {
    e.get(Oc).openView(bm.MARKERS_VIEW_ID, !0);
  }
}), Ye(class extends Rm {
  constructor() {
    const e = he.and(bT.isEqualTo(bm.MARKERS_VIEW_ID), qA.MarkersTreeVisibilityContextKey, qA.RelatedInformationFocusContextKey.toNegated());
    super({
      id: bm.MARKER_COPY_ACTION_ID,
      title: De(7599, "Copy"),
      menu: {
        id: Le.ProblemsPanelContext,
        when: e,
        group: "navigation"
      },
      keybinding: {
        weight: 200,
        primary: Me.CtrlCmd | ve.KeyC,
        when: e
      },
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    const n = e.get(Fu),
      i = t.getFocusedSelectedElements() || t.getAllResourceMarkers(),
      r = [],
      s = o => {
        r.includes(o) || r.push(o);
      };
    for (const o of i) o instanceof _je ? o.markers.forEach(s) : o instanceof KN && s(o);
    r.length && (await n.writeText(`[${r}]`));
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: bm.MARKER_COPY_MESSAGE_ACTION_ID,
      title: De(7600, "Copy Message"),
      menu: {
        id: Le.ProblemsPanelContext,
        when: qA.MarkerFocusContextKey,
        group: "navigation"
      },
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    const n = e.get(Fu),
      i = t.getFocusElement();
    i instanceof KN && (await n.writeText(i.marker.message));
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: bm.RELATED_INFORMATION_COPY_MESSAGE_ACTION_ID,
      title: De(7601, "Copy Message"),
      menu: {
        id: Le.ProblemsPanelContext,
        when: qA.RelatedInformationFocusContextKey,
        group: "navigation"
      },
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    const n = e.get(Fu),
      i = t.getFocusElement();
    i instanceof UMt && (await n.writeText(i.raw.message));
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: bm.FOCUS_PROBLEMS_FROM_FILTER,
      title: k(7585, null),
      keybinding: {
        when: qA.MarkerViewFilterFocusContextKey,
        weight: 200,
        primary: Me.CtrlCmd | ve.DownArrow
      },
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    t.focus();
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: bm.MARKERS_VIEW_FOCUS_FILTER,
      title: k(7586, null),
      keybinding: {
        when: bT.isEqualTo(bm.MARKERS_VIEW_ID),
        weight: 200,
        primary: Me.CtrlCmd | ve.KeyF
      },
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    t.focusFilter();
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: bm.MARKERS_VIEW_SHOW_MULTILINE_MESSAGE,
      title: De(7602, "Show message in multiple lines"),
      category: k(7587, null),
      menu: {
        id: Le.CommandPalette,
        when: he.has(DBo(bm.MARKERS_VIEW_ID))
      },
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    t.setMultiline(!0);
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: bm.MARKERS_VIEW_SHOW_SINGLELINE_MESSAGE,
      title: De(7603, "Show message in single line"),
      category: k(7588, null),
      menu: {
        id: Le.CommandPalette,
        when: he.has(DBo(bm.MARKERS_VIEW_ID))
      },
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    t.setMultiline(!1);
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: bm.MARKERS_VIEW_CLEAR_FILTER_TEXT,
      title: k(7589, null),
      category: k(7590, null),
      keybinding: {
        when: qA.MarkerViewFilterFocusContextKey,
        weight: 200,
        primary: ve.Escape
      },
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    t.clearFilterText();
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: `workbench.actions.treeView.${bm.MARKERS_VIEW_ID}.collapseAll`,
      title: k(7591, null),
      menu: {
        id: Le.ViewTitle,
        when: he.and(he.equals("view", bm.MARKERS_VIEW_ID), qA.MarkersViewModeContextKey.isEqualTo("tree")),
        group: "navigation",
        order: 2
      },
      icon: Oe.collapseAll,
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    return t.collapseAll();
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: "workbench.action.problems.addToChat",
      title: De(7604, "Add to Chat"),
      menu: {
        id: Le.ProblemsPanelContext,
        when: qA.MarkerFocusContextKey,
        group: "z_chat",
        order: 1
      },
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    const n = e.get(Hh),
      i = e.get(UZ),
      r = e.get(Qs),
      s = e.get(ei),
      o = t.getFocusElement();
    if (!(o instanceof KN)) return;
    const a = o.marker,
      l = `**Problem in ${s.asRelativePath(a.resource) || a.resource.fsPath}:**
- **Type:** ${ac.toString(a.severity)}
- **Line ${a.startLineNumber}:** ${a.message}
- **Code:** ${a.code ? `${a.code}` : "N/A"}
- **Source:** ${a.source || "Unknown"}`,
      u = await n.createComposer({
        openInNewTab: !1,
        partialState: {
          text: `I'm getting the following error in my code:

${l}

Can you help me understand and fix this issue?`
        }
      });
    if (u) {
      const h = r.getHandleIfLoaded(u.composerId);
      await i.addContext({
        composerHandle: h,
        contextType: "fileSelections",
        value: {
          uri: a.resource
        }
      });
    }
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: "workbench.action.problems.fixInChat",
      title: De(7605, "Fix with Agent"),
      menu: {
        id: Le.ProblemsPanelContext,
        when: qA.MarkerFocusContextKey,
        group: "z_chat",
        order: 2
      },
      viewId: bm.MARKERS_VIEW_ID
    });
  }
  async runInView(e, t) {
    const n = e.get(Hh),
      i = e.get(UZ),
      r = e.get(Qs),
      s = e.get(ei),
      o = t.getFocusElement();
    if (!(o instanceof KN)) return;
    const a = o.marker,
      l = `**Error in ${s.asRelativePath(a.resource) || a.resource.fsPath}:**
- **Line ${a.startLineNumber}:** ${a.message}
- **Severity:** ${ac.toString(a.severity)}
- **Code:** ${a.code ? `${a.code}` : "N/A"}`,
      u = await n.createComposer({
        openInNewTab: !1,
        partialState: {
          text: `Please fix this error:

${l}

Provide a solution that resolves this issue.`,
          unifiedMode: "agent"
        }
      });
    if (u) {
      const h = r.getHandleIfLoaded(u.composerId);
      await i.addContext({
        composerHandle: h,
        contextType: "fileSelections",
        value: {
          uri: a.resource
        }
      });
    }
  }
}), I(), ut(), ni(), _h(), wm(), pr(), W0(), ms(), Nc(), I(), Si(), Ui(), Qt(), ut(), ni(), dn(), jc(), lo(), Vn(), I(), Jt(), I$(), Tm(), ii(), Ct(), we(), Ya(), Ui(), Ir(), kd(), L_(), ut(), dn(), Wi(), nt(), Vn(), us(), I8n(), Nc(), REt(), I(), Jt(), NE(), ii(), Ya(), Ab(), ut(), ni(), Sn(), nt(), I(), ut(), oc();
var vDC = Nt("mergeEditor.change.background", "#9bb95533", k(7787, null)),
  _DC = Nt("mergeEditor.change.word.background", {
    dark: "#9ccc2c33",
    light: "#9ccc2c66",
    hcDark: "#9ccc2c33",
    hcLight: "#9ccc2c66"
  }, k(7788, null)),
  bDC = Nt("mergeEditor.changeBase.background", {
    dark: "#4B1818FF",
    light: "#FFCCCCFF",
    hcDark: "#4B1818FF",
    hcLight: "#FFCCCCFF"
  }, k(7789, null)),
  yDC = Nt("mergeEditor.changeBase.word.background", {
    dark: "#6F1313FF",
    light: "#FFA3A3FF",
    hcDark: "#6F1313FF",
    hcLight: "#FFA3A3FF"
  }, k(7790, null)),
  SDC = Nt("mergeEditor.conflict.unhandledUnfocused.border", {
    dark: "#ffa6007a",
    light: "#ffa600FF",
    hcDark: "#ffa6007a",
    hcLight: "#ffa6007a"
  }, k(7791, null)),
  kDC = Nt("mergeEditor.conflict.unhandledFocused.border", "#ffa600", k(7792, null)),
  wDC = Nt("mergeEditor.conflict.handledUnfocused.border", "#86868649", k(7793, null)),
  CDC = Nt("mergeEditor.conflict.handledFocused.border", "#c1c1c1cc", k(7794, null)),
  rsn = Nt("mergeEditor.conflict.handled.minimapOverViewRuler", "#adaca8ee", k(7795, null)),
  ssn = Nt("mergeEditor.conflict.unhandled.minimapOverViewRuler", "#fcba03FF", k(7796, null)),
  TDC = Nt("mergeEditor.conflictingLines.background", "#ffea0047", k(7797, null)),
  NOm = .4,
  EDC = Nt("mergeEditor.conflict.input1.background", pa(Obn, NOm), k(7798, null)),
  IDC = Nt("mergeEditor.conflict.input2.background", pa(Fbn, NOm), k(7799, null));
I(), Jt(), we(), Ya();
var gAa = class extends Ee {
    constructor(e, t, n) {
      super(), this._editor = e, this._domNode = t, this.itemProvider = n, this.scrollTop = Yp(this, this._editor.onDidScrollChange, s => this._editor.getScrollTop()), this.isScrollTopZero = this.scrollTop.map(s => s === 0), this.modelAttached = Yp(this, this._editor.onDidChangeModel, s => this._editor.hasModel()), this.editorOnDidChangeViewZones = S6("onDidChangeViewZones", this._editor.onDidChangeViewZones), this.editorOnDidContentSizeChange = S6("onDidContentSizeChange", this._editor.onDidContentSizeChange), this.domNodeSizeChanged = bY("domNodeSizeChanged"), this.views = new Map(), this._domNode.className = "gutter monaco-editor";
      const i = this._domNode.appendChild(_u("div.scroll-decoration", {
          role: "presentation",
          ariaHidden: "true",
          style: {
            width: "100%"
          }
        }).root),
        r = new ResizeObserver(() => {
          Gh(s => {
            this.domNodeSizeChanged.trigger(s);
          });
        });
      r.observe(this._domNode), this._register(en(() => r.disconnect())), this._register(Kc(s => {
        i.className = this.isScrollTopZero.read(s) ? "" : "scroll-decoration";
      })), this._register(Kc(s => this.render(s)));
    }
    dispose() {
      super.dispose(), Cp(this._domNode);
    }
    render(e) {
      if (!this.modelAttached.read(e)) return;
      this.domNodeSizeChanged.read(e), this.editorOnDidChangeViewZones.read(e), this.editorOnDidContentSizeChange.read(e);
      const t = this.scrollTop.read(e),
        n = this._editor.getVisibleRanges(),
        i = new Set(this.views.keys());
      if (n.length > 0) {
        const r = n[0],
          s = new Uz(r.startLineNumber, r.endLineNumber - r.startLineNumber).deltaEnd(1),
          o = this.itemProvider.getIntersectingGutterItems(s, e);
        for (const a of o) {
          if (!a.range.touches(s)) continue;
          i.delete(a.id);
          let c = this.views.get(a.id);
          if (c) c.gutterItemView.update(a);else {
            const p = document.createElement("div");
            this._domNode.appendChild(p);
            const g = this.itemProvider.createView(a, p);
            c = new KCk(g, p), this.views.set(a.id, c);
          }
          const l = a.range.startLineNumber <= this._editor.getModel().getLineCount() ? this._editor.getTopForLineNumber(a.range.startLineNumber, !0) - t : this._editor.getBottomForLineNumber(a.range.startLineNumber - 1, !1) - t,
            h = this._editor.getBottomForLineNumber(a.range.endLineNumberExclusive - 1, !0) - t - l;
          c.domNode.style.top = `${l}px`, c.domNode.style.height = `${h}px`, c.gutterItemView.layout(l, h, 0, this._domNode.clientHeight);
        }
      }
      for (const r of i) {
        const s = this.views.get(r);
        s.gutterItemView.dispose(), s.domNode.remove(), this.views.delete(r);
      }
    }
  },
  KCk = class {
    constructor(e, t) {
      this.gutterItemView = e, this.domNode = t;
    }
  };
I(), Jt(), Ct(), we(), Ya(), Cc(), KP(), vf(), ID(), nt(), HEe(), b$();
var fAa = class extends Ee {
  constructor(e, t, n) {
    super(), this.instantiationService = e, this.viewModel = t, this.configurationService = n, this.model = this.viewModel.map(i => i?.model), this.htmlElements = _u("div.code-view", [_u("div.header@header", [_u("span.title@title"), _u("span.description@description"), _u("span.detail@detail"), _u("span.toolbar@toolbar")]), _u("div.container", [_u("div.gutter@gutterDiv"), _u("div@editor")])]), this._onDidViewChange = this._register(new be()), this.view = {
      element: this.htmlElements.root,
      minimumWidth: Aye.width,
      maximumWidth: uEt.width,
      minimumHeight: Aye.height,
      maximumHeight: uEt.height,
      onDidChange: this._onDidViewChange.event,
      layout: (i, r, s, o) => {
        r9b(this.htmlElements.root, {
          width: i,
          height: r,
          top: s,
          left: o
        }), this.editor.layout({
          width: i - this.htmlElements.gutterDiv.clientWidth,
          height: r - this.htmlElements.header.clientHeight
        });
      }
    }, this.checkboxesVisible = JW("mergeEditor.showCheckboxes", !1, this.configurationService), this.showDeletionMarkers = JW("mergeEditor.showDeletionMarkers", !0, this.configurationService), this.useSimplifiedDecorations = JW("mergeEditor.useSimplifiedDecorations", !1, this.configurationService), this.editor = this.instantiationService.createInstance(Ow, this.htmlElements.editor, {}, {
      contributions: this.getEditorContributions()
    }), this.isFocused = Yp(this, It.any(this.editor.onDidBlurEditorWidget, this.editor.onDidFocusEditorWidget), () => this.editor.hasWidgetFocus()), this.cursorPosition = Yp(this, this.editor.onDidChangeCursorPosition, () => this.editor.getPosition()), this.selection = Yp(this, this.editor.onDidChangeCursorSelection, () => this.editor.getSelections()), this.cursorLineNumber = this.cursorPosition.map(i => i?.lineNumber);
  }
  updateOptions(e) {
    this.editor.updateOptions(e);
  }
  getEditorContributions() {
    return YC.getEditorContributions().filter(e => e.id !== T9.ID && e.id !== DIt.ID);
  }
};
function vAa(e, t) {
  const n = Os(i => {
    const r = e.viewModel.read(i);
    if (!r) return [];
    const s = r.selectionInBase.read(i);
    return !s || s.sourceEditor === e ? [] : s.rangesInBase.map(o => t(o, r));
  });
  return Kc(i => {
    const r = n.read(i);
    r.length !== 0 && e.editor.setSelections(r.map(s => new Ja(s.startLineNumber, s.startColumn, s.endLineNumber, s.endColumn)));
  });
}
var cQn = class extends Ee {
  constructor(e, t, n) {
    super();
    const i = n.createInstance(UV, t, e, {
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
cQn = re([C(2, wt)], cQn);
var _Aa = class extends fAa {
  constructor(e, t, n) {
    super(t, e, n), this.decorations = Os(this, i => {
      const r = this.viewModel.read(i);
      if (!r) return [];
      const s = r.model,
        o = s.base,
        a = r.activeModifiedBaseRange.read(i),
        c = r.showNonConflictingChanges.read(i),
        l = this.showDeletionMarkers.read(i),
        u = [];
      for (const h of s.modifiedBaseRanges.read(i)) {
        const p = h.baseRange;
        if (!p) continue;
        const g = s.isHandled(h).read(i);
        if (!h.isConflicting && g && !c) continue;
        const f = ["merge-editor-block"];
        let v = [0, 0, 0, 0];
        g && f.push("handled"), h === a && (f.push("focused"), v = [0, 2, 0, 2]), f.push("base");
        const b = r.baseShowDiffAgainst.read(i);
        if (b) for (const y of h.getInputDiffs(b)) {
          const w = y.inputRange.toInclusiveRange();
          w && u.push({
            range: w,
            options: {
              className: "merge-editor-diff base",
              description: "Merge Editor",
              isWholeLine: !0
            }
          });
          for (const E of y.rangeMappings) (l || !E.inputRange.isEmpty()) && u.push({
            range: E.inputRange,
            options: {
              className: E.inputRange.isEmpty() ? "merge-editor-diff-empty-word base" : "merge-editor-diff-word base",
              description: "Merge Editor",
              showIfCollapsed: !0
            }
          });
        }
        u.push({
          range: p.toInclusiveRangeOrEmpty(),
          options: {
            showIfCollapsed: !0,
            blockClassName: f.join(" "),
            blockPadding: v,
            blockIsAfterEnd: p.startLineNumber > o.getLineCount(),
            description: "Merge Editor",
            minimap: {
              position: 2,
              color: {
                id: g ? rsn : ssn
              }
            },
            overviewRuler: h.isConflicting ? {
              position: ME.Center,
              color: {
                id: g ? rsn : ssn
              }
            } : void 0
          }
        });
      }
      return u;
    }), this._register(vAa(this, (i, r) => i)), this._register(t.createInstance(cQn, Le.MergeBaseToolbar, this.htmlElements.title)), this._register(aw((i, r) => {
      this.checkboxesVisible.read(i) && r.add(new gAa(this.editor, this.htmlElements.gutterDiv, {
        getIntersectingGutterItems: (s, o) => [],
        createView: (s, o) => {
          throw new ld();
        }
      }));
    })), this._register(Kc(i => {
      const r = this.viewModel.read(i);
      if (!r) return;
      this.editor.setModel(r.model.base), Cp(this.htmlElements.title, ...bS(k(7821, null)));
      const s = r.baseShowDiffAgainst.read(i);
      let o;
      if (s) {
        const a = k(7822, null, s === 1 ? r.model.input1.title : r.model.input2.title),
          c = k(7823, null);
        o = _u("span", {
          title: c
        }, [a]).root;
      }
      Cp(this.htmlElements.description, ...(o ? [o] : []));
    })), this._register(EZo(this.editor, this.decorations));
  }
};
_Aa = re([C(1, wt), C(2, qt)], _Aa), I(), we(), Ya();
var YCk = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.viewModel = e, this.input1View = t, this.input2View = n, this.baseView = i, this.inputResultView = r, this.layout = s, this.reentrancyBarrier = new MZo();
    const o = this.updateScrolling = () => {
      if (!this.model) return;
      if (this.input2View.editor.setScrollTop(this.input1View.editor.getScrollTop(), 1), this.shouldAlignResult) this.inputResultView.editor.setScrollTop(this.input1View.editor.getScrollTop(), 1);else {
        const c = this.model.input1ResultMapping.get();
        this.synchronizeScrolling(this.input1View.editor, this.inputResultView.editor, c);
      }
      const a = this.baseView.get();
      if (a) if (this.shouldAlignBase) this.baseView.get()?.editor.setScrollTop(this.input1View.editor.getScrollTop(), 1);else {
        const c = new got(this.model.baseInput1Diffs.get(), -1).reverse();
        this.synchronizeScrolling(this.input1View.editor, a.editor, c);
      }
    };
    this._store.add(this.input1View.editor.onDidScrollChange(this.reentrancyBarrier.makeExclusiveOrSkip(a => {
      a.scrollTopChanged && o(), a.scrollLeftChanged && (this.baseView.get()?.editor.setScrollLeft(a.scrollLeft, 1), this.input2View.editor.setScrollLeft(a.scrollLeft, 1), this.inputResultView.editor.setScrollLeft(a.scrollLeft, 1));
    }))), this._store.add(this.input2View.editor.onDidScrollChange(this.reentrancyBarrier.makeExclusiveOrSkip(a => {
      if (this.model) {
        if (a.scrollTopChanged) {
          if (this.input1View.editor.setScrollTop(a.scrollTop, 1), this.shouldAlignResult) this.inputResultView.editor.setScrollTop(this.input2View.editor.getScrollTop(), 1);else {
            const l = this.model.input2ResultMapping.get();
            this.synchronizeScrolling(this.input2View.editor, this.inputResultView.editor, l);
          }
          const c = this.baseView.get();
          if (c && this.model) if (this.shouldAlignBase) this.baseView.get()?.editor.setScrollTop(a.scrollTop, 1);else {
            const l = new got(this.model.baseInput2Diffs.get(), -1).reverse();
            this.synchronizeScrolling(this.input2View.editor, c.editor, l);
          }
        }
        a.scrollLeftChanged && (this.baseView.get()?.editor.setScrollLeft(a.scrollLeft, 1), this.input1View.editor.setScrollLeft(a.scrollLeft, 1), this.inputResultView.editor.setScrollLeft(a.scrollLeft, 1));
      }
    }))), this._store.add(this.inputResultView.editor.onDidScrollChange(this.reentrancyBarrier.makeExclusiveOrSkip(a => {
      if (a.scrollTopChanged) {
        if (this.shouldAlignResult) this.input1View.editor.setScrollTop(a.scrollTop, 1), this.input2View.editor.setScrollTop(a.scrollTop, 1);else {
          const u = this.model?.resultInput1Mapping.get();
          this.synchronizeScrolling(this.inputResultView.editor, this.input1View.editor, u);
          const h = this.model?.resultInput2Mapping.get();
          this.synchronizeScrolling(this.inputResultView.editor, this.input2View.editor, h);
        }
        const c = this.model?.resultBaseMapping.get(),
          l = this.baseView.get();
        l && this.model && this.synchronizeScrolling(this.inputResultView.editor, l.editor, c);
      }
      a.scrollLeftChanged && (this.baseView.get()?.editor?.setScrollLeft(a.scrollLeft, 1), this.input1View.editor.setScrollLeft(a.scrollLeft, 1), this.input2View.editor.setScrollLeft(a.scrollLeft, 1));
    }))), this._store.add(aw((a, c) => {
      const l = this.baseView.read(a);
      l && c.add(l.editor.onDidScrollChange(this.reentrancyBarrier.makeExclusiveOrSkip(u => {
        if (u.scrollTopChanged) {
          if (!this.model) return;
          if (this.shouldAlignBase) this.input1View.editor.setScrollTop(u.scrollTop, 1), this.input2View.editor.setScrollTop(u.scrollTop, 1);else {
            const p = new got(this.model.baseInput1Diffs.read(void 0), -1);
            this.synchronizeScrolling(l.editor, this.input1View.editor, p);
            const g = new got(this.model.baseInput2Diffs.read(void 0), -1);
            this.synchronizeScrolling(l.editor, this.input2View.editor, g);
          }
          const h = this.model?.baseResultMapping.read(void 0);
          this.synchronizeScrolling(l.editor, this.inputResultView.editor, h);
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
  synchronizeScrolling(e, t, n) {
    if (!n) return;
    const i = e.getVisibleRanges();
    if (i.length === 0) return;
    const r = i[0].startLineNumber - 1,
      s = n.project(r),
      o = s.inputRange,
      a = s.outputRange,
      c = t.getTopForLineNumber(a.startLineNumber),
      l = t.getTopForLineNumber(a.endLineNumberExclusive),
      u = e.getTopForLineNumber(o.startLineNumber),
      h = e.getTopForLineNumber(o.endLineNumberExclusive),
      p = Math.min((e.getScrollTop() - u) / (h - u), 1),
      g = c + (l - c) * p;
    t.setScrollTop(g, 1);
  }
};
I(), HT(), we(), Ya(), rr(), ut(), Sn(), tr(), b$();
var bAa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.model = e, this.inputCodeEditorView1 = t, this.inputCodeEditorView2 = n, this.resultCodeEditorView = i, this.baseCodeEditorView = r, this.showNonConflictingChanges = s, this.configurationService = o, this.notificationService = a, this.manuallySetActiveModifiedBaseRange = Qo(this, {
      range: void 0,
      counter: 0
    }), this.counter = 0, this.lastFocusedEditor = S7c(this, (c, l) => {
      const h = [this.inputCodeEditorView1, this.inputCodeEditorView2, this.resultCodeEditorView, this.baseCodeEditorView.read(c)].find(p => p && p.isFocused.read(c));
      return h ? {
        view: h,
        counter: this.counter++
      } : l || {
        view: void 0,
        counter: this.counter++
      };
    }), this.baseShowDiffAgainst = Os(this, c => {
      const l = this.lastFocusedEditor.read(c);
      if (l.view === this.inputCodeEditorView1) return 1;
      if (l.view === this.inputCodeEditorView2) return 2;
    }), this.selectionInBase = Os(this, c => {
      const l = this.lastFocusedEditor.read(c).view;
      return l ? {
        rangesInBase: (l.selection.read(c) || []).map(p => l === this.inputCodeEditorView1 ? this.model.translateInputRangeToBase(1, p) : l === this.inputCodeEditorView2 ? this.model.translateInputRangeToBase(2, p) : l === this.resultCodeEditorView ? this.model.translateResultRangeToBase(p) : (l === this.baseCodeEditorView.read(c), p)),
        sourceEditor: l
      } : void 0;
    }), this.activeModifiedBaseRange = Os(this, c => {
      const l = this.lastFocusedEditor.read(c),
        u = this.manuallySetActiveModifiedBaseRange.read(c);
      if (u.counter > l.counter) return u.range;
      if (!l.view) return;
      const h = l.view.cursorLineNumber.read(c);
      return h ? this.model.modifiedBaseRanges.read(c).find(g => {
        const f = this.getRangeOfModifiedBaseRange(l.view, g, c);
        return f.isEmpty ? f.startLineNumber === h : f.contains(h);
      }) : void 0;
    }), this.attachedHistory = this._register(new XCk(this.model.resultTextModel)), this.shouldUseAppendInsteadOfAccept = JW("mergeEditor.shouldUseAppendInsteadOfAccept", !1, this.configurationService), this._register(i.editor.onDidChangeModelContent(c => {
      if (this.model.isApplyingEditInResult || c.isRedoing || c.isUndoing) return;
      const l = [];
      for (const h of c.changes) {
        const p = this.model.translateResultRangeToBase(_t.lift(h.range)),
          g = this.model.findModifiedBaseRangesInRange(new Uz(p.startLineNumber, p.endLineNumber - p.startLineNumber));
        g.length === 1 && (this.model.isHandled(g[0]).get() || l.push(g[0]));
      }
      if (l.length === 0) return;
      const u = {
        model: this.model,
        redo() {
          Gh(h => {
            for (const p of l) this.model.setHandled(p, !0, h);
          });
        },
        undo() {
          Gh(h => {
            for (const p of l) this.model.setHandled(p, !1, h);
          });
        }
      };
      this.attachedHistory.pushAttachedHistoryElement(u), u.redo();
    }));
  }
  getRangeOfModifiedBaseRange(e, t, n) {
    if (e === this.resultCodeEditorView) return this.model.getLineRangeInResult(t.baseRange, n);
    if (e === this.baseCodeEditorView.get()) return t.baseRange;
    {
      const i = e === this.inputCodeEditorView1 ? 1 : 2;
      return t.getInputRange(i);
    }
  }
  setActiveModifiedBaseRange(e, t) {
    this.manuallySetActiveModifiedBaseRange.set({
      range: e,
      counter: this.counter++
    }, t);
  }
  setState(e, t, n, i) {
    this.manuallySetActiveModifiedBaseRange.set({
      range: e,
      counter: this.counter++
    }, n), this.model.setState(e, t, i, n), this.lastFocusedEditor.clearCache(n);
  }
  goToConflict(e) {
    let t = this.lastFocusedEditor.get().view;
    t || (t = this.resultCodeEditorView);
    const n = t.editor.getPosition()?.lineNumber;
    if (n === void 0) return;
    const i = e(t, n);
    if (i) {
      const r = this.getRangeOfModifiedBaseRange(t, i, void 0);
      t.editor.focus();
      let s = r.startLineNumber,
        o = r.endLineNumberExclusive;
      r.startLineNumber > t.editor.getModel().getLineCount() && (Gh(a => {
        this.setActiveModifiedBaseRange(i, a);
      }), s = o = t.editor.getModel().getLineCount()), t.editor.setPosition({
        lineNumber: s,
        column: t.editor.getModel().getLineFirstNonWhitespaceColumn(s)
      }), t.editor.revealLinesNearTop(s, o, 0);
    }
  }
  goToNextModifiedBaseRange(e) {
    this.goToConflict((t, n) => this.model.modifiedBaseRanges.get().find(i => e(i) && this.getRangeOfModifiedBaseRange(t, i, void 0).startLineNumber > n) || this.model.modifiedBaseRanges.get().find(i => e(i)));
  }
  goToPreviousModifiedBaseRange(e) {
    this.goToConflict((t, n) => Ure(this.model.modifiedBaseRanges.get(), i => e(i) && this.getRangeOfModifiedBaseRange(t, i, void 0).endLineNumberExclusive < n) || Ure(this.model.modifiedBaseRanges.get(), i => e(i)));
  }
  toggleActiveConflict(e) {
    const t = this.activeModifiedBaseRange.get();
    if (!t) {
      this.notificationService.error(k(7841, null));
      return;
    }
    Gh(n => {
      this.setState(t, this.model.getState(t).get().toggle(e), n, e);
    });
  }
  acceptAll(e) {
    Gh(t => {
      for (const n of this.model.modifiedBaseRanges.get()) this.setState(n, this.model.getState(n).get().withInputValue(e, !0), t, e);
    });
  }
};
bAa = re([C(6, qt), C(7, pi)], bAa);
var XCk = class extends Ee {
  constructor(e) {
    super(), this.model = e, this.attachedHistory = [], this.previousAltId = this.model.getAlternativeVersionId(), this._register(e.onDidChangeContent(t => {
      const n = e.getAlternativeVersionId();
      if (t.isRedoing) for (const i of this.attachedHistory) this.previousAltId < i.altId && i.altId <= n && i.element.redo();else if (t.isUndoing) for (let i = this.attachedHistory.length - 1; i >= 0; i--) {
        const r = this.attachedHistory[i];
        n < r.altId && r.altId <= this.previousAltId && r.element.undo();
      } else for (; this.attachedHistory.length > 0 && this.attachedHistory[this.attachedHistory.length - 1].altId > this.previousAltId;) this.attachedHistory.pop();
      this.previousAltId = n;
    }));
  }
  pushAttachedHistoryElement(e) {
    this.attachedHistory.push({
      altId: this.model.getAlternativeVersionId(),
      element: e
    });
  }
};
I(), Jt(), br(), I(), Jt(), cw(), NE(), t_(), we(), Ya(), d1(), ut(), I(), Jt(), we(), Ct();
var OOm = class Sng extends Ee {
  constructor(t, n, i, r, s) {
    super(), this.editor = t, this.overlayWidgetId = `fixedZoneWidget-${Sng.counter++}`, this.widgetDomNode = _u("div.fixed-zone-widget").root, this.overlayWidget = {
      getId: () => this.overlayWidgetId,
      getDomNode: () => this.widgetDomNode,
      getPosition: () => null
    }, this.viewZoneId = n.addZone({
      domNode: document.createElement("div"),
      afterLineNumber: i,
      heightInPx: r,
      ordinal: 50001,
      onComputedHeight: o => {
        this.widgetDomNode.style.height = `${o}px`;
      },
      onDomNodeTop: o => {
        this.widgetDomNode.style.top = `${o}px`;
      }
    }), s.push(this.viewZoneId), this._register(It.runAndSubscribe(this.editor.onDidLayoutChange, () => {
      this.widgetDomNode.style.left = this.editor.getLayoutInfo().contentLeft + "px";
    })), this.editor.addOverlayWidget(this.overlayWidget), this._register({
      dispose: () => {
        this.editor.removeOverlayWidget(this.overlayWidget);
      }
    });
  }
};
OOm.counter = 0;