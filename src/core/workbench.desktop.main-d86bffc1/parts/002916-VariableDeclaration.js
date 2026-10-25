var lEm = 18,
  uEm = 4,
  dEm = Object.freeze({
    codeCellLeftMargin: 28,
    cellRunGutter: 32,
    markdownCellTopMargin: 8,
    markdownCellBottomMargin: 8,
    markdownCellLeftMargin: 0,
    markdownCellGutter: 32,
    focusIndicatorLeftMargin: 4
  }),
  hEm = Object.freeze({
    codeCellLeftMargin: 8,
    cellRunGutter: 36,
    markdownCellTopMargin: 6,
    markdownCellBottomMargin: 6,
    markdownCellLeftMargin: 8,
    markdownCellGutter: 36,
    focusIndicatorLeftMargin: 4
  }),
  qRt = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.targetWindow = e, this.isReadonly = t, this.overrides = n, this.configurationService = i, this.notebookExecutionStateService = r, this.codeEditorService = s, this._onDidChangeOptions = this._register(new be()), this.onDidChangeOptions = this._onDidChangeOptions.event, this._editorTopPadding = 12, this.previousModelToCompare = Qo("previousModelToCompare", void 0);
      const o = this.configurationService.getValue(Kr.showCellStatusBar),
        a = n?.globalToolbar ?? this.configurationService.getValue(Kr.globalToolbar) ?? !0,
        c = n?.stickyScrollEnabled ?? this.configurationService.getValue(Kr.stickyScrollEnabled) ?? !1,
        l = this._computeStickyScrollModeOption(),
        u = this.configurationService.getValue(Kr.consolidatedOutputButton) ?? !0,
        h = this.configurationService.getValue(Kr.consolidatedRunButton) ?? !1,
        p = n?.dragAndDropEnabled ?? this.configurationService.getValue(Kr.dragAndDropEnabled) ?? !0,
        g = this.configurationService.getValue(Kr.cellToolbarLocation) ?? {
          default: "right"
        },
        f = n?.cellToolbarInteraction ?? this.configurationService.getValue(Kr.cellToolbarVisibility),
        v = this.configurationService.getValue(Kr.compactView) ?? !0,
        b = this._computeFocusIndicatorOption(),
        y = this._computeInsertToolbarPositionOption(this.isReadonly),
        w = this._computeInsertToolbarAlignmentOption(),
        E = this._computeShowFoldingControlsOption(),
        x = this.configurationService.getValue("editor.fontSize"),
        A = this.configurationService.getValue(Kr.markupFontSize),
        M = this.configurationService.getValue(Kr.markdownLineHeight);
      let D = this.configurationService.getValue(Kr.cellEditorOptionsCustomizations) ?? {};
      D = up(D) ? D : {};
      const L = this.configurationService.getValue(Kr.interactiveWindowCollapseCodeCells);
      let O;
      const F = this.configurationService.getValue(Kr.outputLineHeightDeprecated);
      F !== void 0 ? (this._migrateDeprecatedSetting(Kr.outputLineHeightDeprecated, Kr.outputLineHeight), O = F) : O = this.configurationService.getValue(Kr.outputLineHeight);
      let H;
      const B = this.configurationService.getValue(Kr.outputFontSizeDeprecated);
      B !== void 0 ? (this._migrateDeprecatedSetting(Kr.outputFontSizeDeprecated, Kr.outputFontSize), H = B) : H = this.configurationService.getValue(Kr.outputFontSize) || x;
      let G;
      const j = this.configurationService.getValue(Kr.outputFontFamilyDeprecated);
      j !== void 0 ? (this._migrateDeprecatedSetting(Kr.outputFontFamilyDeprecated, Kr.outputFontFamily), G = j) : G = this.configurationService.getValue(Kr.outputFontFamily);
      let q;
      const z = this.configurationService.getValue(Kr.outputScrollingDeprecated);
      z !== void 0 ? (this._migrateDeprecatedSetting(Kr.outputScrollingDeprecated, Kr.outputScrolling), q = z) : q = this.configurationService.getValue(Kr.outputScrolling);
      const Y = this._computeOutputLineHeight(O, H),
        Z = this.configurationService.getValue(Kr.outputWordWrap),
        X = this.configurationService.getValue(Kr.textOutputLineLimit) ?? 30,
        K = this.configurationService.getValue(Kr.LinkifyOutputFilePaths) ?? !0,
        Q = this.configurationService.getValue(Kr.minimalErrorRendering),
        te = this.configurationService.getValue(Kr.markupFontFamily),
        ee = this._computeEditorTopPadding();
      this._layoutConfiguration = {
        ...(v ? hEm : dEm),
        cellTopMargin: 6,
        cellBottomMargin: 6,
        cellRightMargin: 16,
        cellStatusBarHeight: 20,
        cellOutputPadding: 8,
        markdownPreviewPadding: 8,
        editorToolbarHeight: 0,
        editorTopPadding: ee,
        editorBottomPadding: 4,
        editorBottomPaddingWithoutStatusBar: 12,
        collapsedIndicatorHeight: 28,
        showCellStatusBar: o,
        globalToolbar: a,
        stickyScrollEnabled: c,
        stickyScrollMode: l,
        consolidatedOutputButton: u,
        consolidatedRunButton: h,
        dragAndDropEnabled: p,
        cellToolbarLocation: g,
        cellToolbarInteraction: f,
        compactView: v,
        focusIndicator: b,
        insertToolbarPosition: y,
        insertToolbarAlignment: w,
        showFoldingControls: E,
        fontSize: x,
        outputFontSize: H,
        outputFontFamily: G,
        outputLineHeight: Y,
        markupFontSize: A,
        markdownLineHeight: M,
        editorOptionsCustomizations: D,
        focusIndicatorGap: 3,
        interactiveWindowCollapseCodeCells: L,
        markdownFoldHintHeight: 22,
        outputScrolling: q,
        outputWordWrap: Z,
        outputLineLimit: X,
        outputLinkifyFilePaths: K,
        outputMinimalError: Q,
        markupFontFamily: te,
        disableRulers: n?.disableRulers
      }, this._register(this.configurationService.onDidChangeConfiguration(ne => {
        this._updateConfiguration(ne);
      }));
    }
    updateOptions(e) {
      this.isReadonly !== e && (this.isReadonly = e, this._updateConfiguration({
        affectsConfiguration(t) {
          return t === Kr.insertToolbarLocation;
        },
        source: 7,
        affectedKeys: new Set([Kr.insertToolbarLocation]),
        change: {
          keys: [Kr.insertToolbarLocation],
          overrides: []
        }
      }));
    }
    _computeEditorTopPadding() {
      let e = !1;
      const t = r => {
          this._editorTopPadding = r;
          const s = Object.assign({}, this._layoutConfiguration);
          s.editorTopPadding = this._editorTopPadding, this._layoutConfiguration = s, this._onDidChangeOptions.fire({
            editorTopPadding: !0
          });
        },
        n = new Set(),
        i = r => {
          if (!e && !n.has(r)) try {
            const s = this.codeEditorService.resolveDecorationOptions(r, !0);
            if (s.afterContentClassName || s.beforeContentClassName) {
              const o = this.codeEditorService.resolveDecorationCSSRules(r);
              if (o !== null) {
                for (let a = 0; a < o.length; a++) if ((o[a].selectorText.endsWith("::after") || o[a].selectorText.endsWith("::after")) && o[a].cssText.indexOf("top:") > -1) {
                  const c = this.configurationService.getValue("editor");
                  t(Tue.createFromRawSettings(c, M5.getInstance(this.targetWindow).value).lineHeight + 2), e = !0;
                  break;
                }
              }
            }
            n.add(r);
          } catch {}
        };
      return this._register(this.codeEditorService.onDecorationTypeRegistered(i)), this.codeEditorService.listDecorationTypes().forEach(i), this._editorTopPadding;
    }
    _migrateDeprecatedSetting(e, t) {
      const n = this.configurationService.inspect(e);
      n.application !== void 0 && (this.configurationService.updateValue(e, void 0, 1), this.configurationService.updateValue(t, n.application.value, 1)), n.user !== void 0 && (this.configurationService.updateValue(e, void 0, 2), this.configurationService.updateValue(t, n.user.value, 2)), n.userLocal !== void 0 && (this.configurationService.updateValue(e, void 0, 3), this.configurationService.updateValue(t, n.userLocal.value, 3)), n.userRemote !== void 0 && (this.configurationService.updateValue(e, void 0, 4), this.configurationService.updateValue(t, n.userRemote.value, 4)), n.workspace !== void 0 && (this.configurationService.updateValue(e, void 0, 5), this.configurationService.updateValue(t, n.workspace.value, 5)), n.workspaceFolder !== void 0 && (this.configurationService.updateValue(e, void 0, 6), this.configurationService.updateValue(t, n.workspaceFolder.value, 6));
    }
    _computeOutputLineHeight(e, t) {
      if (e === 0) {
        const i = this.configurationService.getValue("editor");
        e = hve.readFontInfo(this.targetWindow, Tue.createFromRawSettings(i, M5.getInstance(this.targetWindow).value)).lineHeight;
      } else if (e < 9) {
        let i = t;
        i === 0 && (i = this.configurationService.getValue("editor.fontSize")), e = e * i;
      }
      return e = Math.round(e), e < 9 && (e = 9), e;
    }
    _updateConfiguration(e) {
      const t = e.affectsConfiguration(Kr.showCellStatusBar),
        n = e.affectsConfiguration(Kr.cellToolbarLocation),
        i = e.affectsConfiguration(Kr.cellToolbarVisibility),
        r = e.affectsConfiguration(Kr.compactView),
        s = e.affectsConfiguration(Kr.focusIndicator),
        o = e.affectsConfiguration(Kr.insertToolbarLocation),
        a = e.affectsConfiguration(Kr.experimentalInsertToolbarAlignment),
        c = e.affectsConfiguration(Kr.globalToolbar),
        l = e.affectsConfiguration(Kr.stickyScrollEnabled),
        u = e.affectsConfiguration(Kr.stickyScrollMode),
        h = e.affectsConfiguration(Kr.consolidatedOutputButton),
        p = e.affectsConfiguration(Kr.consolidatedRunButton),
        g = e.affectsConfiguration(Kr.showFoldingControls),
        f = e.affectsConfiguration(Kr.dragAndDropEnabled),
        v = e.affectsConfiguration("editor.fontSize"),
        b = e.affectsConfiguration(Kr.outputFontSize),
        y = e.affectsConfiguration(Kr.markupFontSize),
        w = e.affectsConfiguration(Kr.markdownLineHeight),
        E = e.affectsConfiguration("editor.fontFamily"),
        x = e.affectsConfiguration(Kr.outputFontFamily),
        A = e.affectsConfiguration(Kr.cellEditorOptionsCustomizations),
        M = e.affectsConfiguration(Kr.interactiveWindowCollapseCodeCells),
        D = e.affectsConfiguration(Kr.outputLineHeight),
        L = e.affectsConfiguration(Kr.outputScrolling),
        O = e.affectsConfiguration(Kr.outputWordWrap),
        F = e.affectsConfiguration(Kr.LinkifyOutputFilePaths),
        H = e.affectsConfiguration(Kr.minimalErrorRendering),
        B = e.affectsConfiguration(Kr.markupFontFamily);
      if (!t && !n && !i && !r && !s && !o && !a && !c && !l && !u && !h && !p && !g && !f && !v && !b && !y && !w && !E && !x && !A && !M && !D && !L && !O && !F && !H && !B) return;
      let G = Object.assign({}, this._layoutConfiguration);
      if (t && (G.showCellStatusBar = this.configurationService.getValue(Kr.showCellStatusBar)), n && (G.cellToolbarLocation = this.configurationService.getValue(Kr.cellToolbarLocation) ?? {
        default: "right"
      }), i && !this.overrides?.cellToolbarInteraction && (G.cellToolbarInteraction = this.configurationService.getValue(Kr.cellToolbarVisibility)), s && (G.focusIndicator = this._computeFocusIndicatorOption()), r) {
        const j = this.configurationService.getValue(Kr.compactView) ?? !0;
        G = Object.assign(G, {
          ...(j ? hEm : dEm)
        }), G.compactView = j;
      }
      if (a && (G.insertToolbarAlignment = this._computeInsertToolbarAlignmentOption()), o && (G.insertToolbarPosition = this._computeInsertToolbarPositionOption(this.isReadonly)), c && this.overrides?.globalToolbar === void 0 && (G.globalToolbar = this.configurationService.getValue(Kr.globalToolbar) ?? !0), l && this.overrides?.stickyScrollEnabled === void 0 && (G.stickyScrollEnabled = this.configurationService.getValue(Kr.stickyScrollEnabled) ?? !1), u && (G.stickyScrollMode = this.configurationService.getValue(Kr.stickyScrollMode) ?? "flat"), h && (G.consolidatedOutputButton = this.configurationService.getValue(Kr.consolidatedOutputButton) ?? !0), p && (G.consolidatedRunButton = this.configurationService.getValue(Kr.consolidatedRunButton) ?? !0), g && (G.showFoldingControls = this._computeShowFoldingControlsOption()), f && (G.dragAndDropEnabled = this.configurationService.getValue(Kr.dragAndDropEnabled) ?? !0), v && (G.fontSize = this.configurationService.getValue("editor.fontSize")), (b || v) && (G.outputFontSize = this.configurationService.getValue(Kr.outputFontSize) || G.fontSize), y && (G.markupFontSize = this.configurationService.getValue(Kr.markupFontSize)), w && (G.markdownLineHeight = this.configurationService.getValue(Kr.markdownLineHeight)), x && (G.outputFontFamily = this.configurationService.getValue(Kr.outputFontFamily)), A && (G.editorOptionsCustomizations = this.configurationService.getValue(Kr.cellEditorOptionsCustomizations)), M && (G.interactiveWindowCollapseCodeCells = this.configurationService.getValue(Kr.interactiveWindowCollapseCodeCells)), D || v || b) {
        const j = this.configurationService.getValue(Kr.outputLineHeight);
        G.outputLineHeight = this._computeOutputLineHeight(j, G.outputFontSize);
      }
      O && (G.outputWordWrap = this.configurationService.getValue(Kr.outputWordWrap)), L && (G.outputScrolling = this.configurationService.getValue(Kr.outputScrolling)), F && (G.outputLinkifyFilePaths = this.configurationService.getValue(Kr.LinkifyOutputFilePaths)), H && (G.outputMinimalError = this.configurationService.getValue(Kr.minimalErrorRendering)), B && (G.markupFontFamily = this.configurationService.getValue(Kr.markupFontFamily)), this._layoutConfiguration = Object.freeze(G), this._onDidChangeOptions.fire({
        cellStatusBarVisibility: t,
        cellToolbarLocation: n,
        cellToolbarInteraction: i,
        compactView: r,
        focusIndicator: s,
        insertToolbarPosition: o,
        insertToolbarAlignment: a,
        globalToolbar: c,
        stickyScrollEnabled: l,
        stickyScrollMode: u,
        showFoldingControls: g,
        consolidatedOutputButton: h,
        consolidatedRunButton: p,
        dragAndDropEnabled: f,
        fontSize: v,
        outputFontSize: b,
        markupFontSize: y,
        markdownLineHeight: w,
        fontFamily: E,
        outputFontFamily: x,
        editorOptionsCustomizations: A,
        interactiveWindowCollapseCodeCells: M,
        outputLineHeight: D,
        outputScrolling: L,
        outputWordWrap: O,
        outputLinkifyFilePaths: F,
        minimalError: H,
        markupFontFamily: B
      });
    }
    _computeInsertToolbarPositionOption(e) {
      return e ? "hidden" : this.configurationService.getValue(Kr.insertToolbarLocation) ?? "both";
    }
    _computeInsertToolbarAlignmentOption() {
      return this.configurationService.getValue(Kr.experimentalInsertToolbarAlignment) ?? "center";
    }
    _computeShowFoldingControlsOption() {
      return this.configurationService.getValue(Kr.showFoldingControls) ?? "mouseover";
    }
    _computeFocusIndicatorOption() {
      return this.configurationService.getValue(Kr.focusIndicator) ?? "gutter";
    }
    _computeStickyScrollModeOption() {
      return this.configurationService.getValue(Kr.stickyScrollMode) ?? "flat";
    }
    getCellCollapseDefault() {
      return this._layoutConfiguration.interactiveWindowCollapseCodeCells === "never" ? {
        codeCell: {
          inputCollapsed: !1
        }
      } : {
        codeCell: {
          inputCollapsed: !0
        }
      };
    }
    getLayoutConfiguration() {
      return this._layoutConfiguration;
    }
    getDisplayOptions() {
      return this._layoutConfiguration;
    }
    getCellEditorContainerLeftMargin() {
      const {
        codeCellLeftMargin: e,
        cellRunGutter: t
      } = this._layoutConfiguration;
      return e + t;
    }
    computeCollapsedMarkdownCellHeight(e) {
      const {
        bottomToolbarGap: t
      } = this.computeBottomToolbarDimensions(e);
      return this._layoutConfiguration.markdownCellTopMargin + this._layoutConfiguration.collapsedIndicatorHeight + t + this._layoutConfiguration.markdownCellBottomMargin;
    }
    computeBottomToolbarOffset(e, t) {
      const {
        bottomToolbarGap: n,
        bottomToolbarHeight: i
      } = this.computeBottomToolbarDimensions(t);
      return e - n - i / 2;
    }
    computeCodeCellEditorWidth(e) {
      return e - (this._layoutConfiguration.codeCellLeftMargin + this._layoutConfiguration.cellRunGutter + this._layoutConfiguration.cellRightMargin);
    }
    computeMarkdownCellEditorWidth(e) {
      return e - this._layoutConfiguration.markdownCellGutter - this._layoutConfiguration.markdownCellLeftMargin - this._layoutConfiguration.cellRightMargin;
    }
    computeStatusBarHeight() {
      return this._layoutConfiguration.cellStatusBarHeight;
    }
    _computeBottomToolbarDimensions(e, t, n, i) {
      return n === "left" || i !== "hidden" ? {
        bottomToolbarGap: 18,
        bottomToolbarHeight: 18
      } : t === "betweenCells" || t === "both" ? e ? {
        bottomToolbarGap: 12,
        bottomToolbarHeight: 20
      } : {
        bottomToolbarGap: 20,
        bottomToolbarHeight: 20
      } : {
        bottomToolbarGap: 0,
        bottomToolbarHeight: 0
      };
    }
    computeBottomToolbarDimensions(e) {
      const t = this._layoutConfiguration,
        n = this.computeCellToolbarLocation(e),
        {
          bottomToolbarGap: i,
          bottomToolbarHeight: r
        } = this._computeBottomToolbarDimensions(t.compactView, t.insertToolbarPosition, t.insertToolbarAlignment, n);
      return {
        bottomToolbarGap: i,
        bottomToolbarHeight: r
      };
    }
    computeCellToolbarLocation(e) {
      const t = this._layoutConfiguration.cellToolbarLocation;
      if (typeof t == "string") {
        if (t === "left" || t === "right" || t === "hidden") return t;
      } else if (e) {
        const n = t[e] ?? t.default;
        let i = "right";
        switch (n) {
          case "left":
            i = "left";
            break;
          case "right":
            i = "right";
            break;
          case "hidden":
            i = "hidden";
            break;
          default:
            i = "right";
            break;
        }
        return i;
      }
      return "right";
    }
    computeTopInsertToolbarHeight(e) {
      if (this._layoutConfiguration.insertToolbarPosition === "betweenCells" || this._layoutConfiguration.insertToolbarPosition === "both") return lEm;
      const t = this.computeCellToolbarLocation(e);
      return t === "left" || t === "right" ? lEm : 0;
    }
    computeEditorPadding(e, t) {
      return {
        top: this._editorTopPadding,
        bottom: this.statusBarIsVisible(e, t) ? this._layoutConfiguration.editorBottomPadding : this._layoutConfiguration.editorBottomPaddingWithoutStatusBar
      };
    }
    computeEditorStatusbarHeight(e, t) {
      return this.statusBarIsVisible(e, t) ? this.computeStatusBarHeight() : 0;
    }
    statusBarIsVisible(e, t) {
      const n = this.notebookExecutionStateService.getCellExecution(t);
      return this._layoutConfiguration.showCellStatusBar === "visible" ? !0 : this._layoutConfiguration.showCellStatusBar === "visibleAfterExecute" ? typeof e.lastRunSuccess == "boolean" || n !== void 0 : !1;
    }
    computeWebviewOptions() {
      return {
        outputNodePadding: this._layoutConfiguration.cellOutputPadding,
        outputNodeLeftPadding: this._layoutConfiguration.cellOutputPadding,
        previewNodePadding: this._layoutConfiguration.markdownPreviewPadding,
        markdownLeftMargin: this._layoutConfiguration.markdownCellGutter + this._layoutConfiguration.markdownCellLeftMargin,
        leftMargin: this._layoutConfiguration.codeCellLeftMargin,
        rightMargin: this._layoutConfiguration.cellRightMargin,
        runGutter: this._layoutConfiguration.cellRunGutter,
        dragAndDropEnabled: this._layoutConfiguration.dragAndDropEnabled,
        fontSize: this._layoutConfiguration.fontSize,
        outputFontSize: this._layoutConfiguration.outputFontSize,
        outputFontFamily: this._layoutConfiguration.outputFontFamily,
        markupFontSize: this._layoutConfiguration.markupFontSize,
        markdownLineHeight: this._layoutConfiguration.markdownLineHeight,
        outputLineHeight: this._layoutConfiguration.outputLineHeight,
        outputScrolling: this._layoutConfiguration.outputScrolling,
        outputWordWrap: this._layoutConfiguration.outputWordWrap,
        outputLineLimit: this._layoutConfiguration.outputLineLimit,
        outputLinkifyFilePaths: this._layoutConfiguration.outputLinkifyFilePaths,
        minimalError: this._layoutConfiguration.outputMinimalError,
        markupFontFamily: this._layoutConfiguration.markupFontFamily
      };
    }
    computeDiffWebviewOptions() {
      return {
        outputNodePadding: this._layoutConfiguration.cellOutputPadding,
        outputNodeLeftPadding: 0,
        previewNodePadding: this._layoutConfiguration.markdownPreviewPadding,
        markdownLeftMargin: 0,
        leftMargin: 32,
        rightMargin: 0,
        runGutter: 0,
        dragAndDropEnabled: !1,
        fontSize: this._layoutConfiguration.fontSize,
        outputFontSize: this._layoutConfiguration.outputFontSize,
        outputFontFamily: this._layoutConfiguration.outputFontFamily,
        markupFontSize: this._layoutConfiguration.markupFontSize,
        markdownLineHeight: this._layoutConfiguration.markdownLineHeight,
        outputLineHeight: this._layoutConfiguration.outputLineHeight,
        outputScrolling: this._layoutConfiguration.outputScrolling,
        outputWordWrap: this._layoutConfiguration.outputWordWrap,
        outputLineLimit: this._layoutConfiguration.outputLineLimit,
        outputLinkifyFilePaths: !1,
        minimalError: !1,
        markupFontFamily: this._layoutConfiguration.markupFontFamily
      };
    }
    computeIndicatorPosition(e, t, n) {
      const {
        bottomToolbarGap: i
      } = this.computeBottomToolbarDimensions(n);
      return {
        bottomIndicatorTop: e - i - this._layoutConfiguration.cellBottomMargin - t,
        verticalIndicatorHeight: e - i - t
      };
    }
  };
qRt = re([C(3, qt), C(4, ET), C(5, ic)], qRt), DEe(), zw(), Cc(), I(), Ct(), we(), bu();
var pEm = class ytg extends Ee {
  constructor(t, n, i, r) {
    super(), this.notebookEditor = t, this.notebookOptions = n, this.configurationService = i, this.language = r, this._localDisposableStore = this._register(new We()), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._register(i.onDidChangeConfiguration(s => {
      (s.affectsConfiguration("editor") || s.affectsConfiguration("notebook")) && this._recomputeOptions();
    })), this._register(n.onDidChangeOptions(s => {
      (s.cellStatusBarVisibility || s.editorTopPadding || s.editorOptionsCustomizations) && this._recomputeOptions();
    })), this._register(this.notebookEditor.onDidChangeModel(() => {
      this._localDisposableStore.clear(), this.notebookEditor.hasModel() && (this._localDisposableStore.add(this.notebookEditor.onDidChangeOptions(() => {
        this._recomputeOptions();
      })), this._recomputeOptions());
    })), this.notebookEditor.hasModel() && this._localDisposableStore.add(this.notebookEditor.onDidChangeOptions(() => {
      this._recomputeOptions();
    })), this._value = this._computeEditorOptions();
  }
  get value() {
    return this._value;
  }
  _recomputeOptions() {
    this._value = this._computeEditorOptions(), this._onDidChange.fire();
  }
  _computeEditorOptions() {
    const t = lu(this.configurationService.getValue("editor", {
        overrideIdentifier: this.language
      })),
      n = this.notebookOptions.getDisplayOptions().editorOptionsCustomizations,
      i = {};
    if (n) for (const s in n) s.indexOf("editor.") === 0 && (i[s.substring(7)] = n[s]);
    return Object.freeze({
      ...t,
      ...ytg.fixedEditorOptions,
      ...i,
      padding: {
        top: 12,
        bottom: 12
      },
      readOnly: this.notebookEditor.isReadOnly
    });
  }
};
pEm.fixedEditorOptions = {
  scrollBeyondLastLine: !1,
  scrollbar: {
    verticalScrollbarSize: 14,
    horizontal: "auto",
    useShadows: !0,
    verticalHasArrows: !1,
    horizontalHasArrows: !1,
    alwaysConsumeMouseWheel: !1
  },
  renderLineHighlightOnlyWhenFocus: !0,
  overviewRulerLanes: 0,
  lineDecorationsWidth: 0,
  folding: !0,
  fixedOverflowWidgets: !0,
  minimap: {
    enabled: !1
  },
  renderValidationDecorations: "on",
  lineNumbersMinChars: 3
};
var VJS = pEm;
hi(), I(), Jt(), xI(), Lr(), ow(), Ct(), we(), ni(), ka(), dd(), gn(), Ar(), nt(), I(), we(), nt(), I(), Ct(), we(), Ui(), Sn(), W_(), dd(), I(), S$(), Ese(), csl(), ut(), I(), Si(), Ar(), W_(), dd(), Vp();
var HTr = class {
  constructor(e, t, n, i, r, s, o, a) {
    this.index = e, this.level = t, this.cell = n, this.label = i, this.isExecuting = r, this.isPaused = s, this.range = o, this.symbolKind = a, this._children = [];
  }
  get icon() {
    return this.symbolKind ? XCe.toIcon(this.symbolKind) : this.isExecuting && this.isPaused ? $Ge : this.isExecuting ? Ft.modify($Ge, "spin") : this.cell.cellKind === eu.Markup ? Oe.markdown : Oe.code;
  }
  addChild(e) {
    this._children.push(e), e._parent = this;
  }
  get parent() {
    return this._parent;
  }
  get children() {
    return this._children;
  }
  get markerInfo() {
    return this._markerInfo;
  }
  get position() {
    if (this.range) return {
      startLineNumber: this.range.startLineNumber,
      startColumn: this.range.startColumn
    };
  }
  updateMarkers(e) {
    if (this.cell.cellKind === eu.Code) {
      const t = e.read({
        resource: this.cell.uri,
        severities: ac.Error | ac.Warning
      });
      if (t.length === 0) this._markerInfo = void 0;else {
        const n = t.find(i => i.severity === ac.Error)?.severity ?? ac.Warning;
        this._markerInfo = {
          topSev: n,
          count: t.length
        };
      }
    } else {
      let t;
      for (const n of this.children) n.updateMarkers(e), n.markerInfo && (t = t ? Math.max(n.markerInfo.topSev, t) : n.markerInfo.topSev);
      this._markerInfo = t && {
        topSev: t,
        count: 0
      };
    }
  }
  clearMarkers() {
    this._markerInfo = void 0;
    for (const e of this.children) e.clearMarkers();
  }
  find(e, t) {
    if (e.id === this.cell.id) return this;
    t.push(this);
    for (const n of this.children) {
      const i = n.find(e, t);
      if (i) return i;
    }
    t.pop();
  }
  asFlatList(e) {
    e.push(this);
    for (const t of this.children) t.asFlatList(e);
  }
};
dd(), nt(), jl();
function qJS(e) {
  const t = Array.from(X1m(e));
  if (t.length) return t;
  const n = e.match(/<h([1-6]).*>(.*)<\/h\1>/i);
  if (n) {
    const i = parseInt(n[1]),
      r = n[2].trim();
    t.push({
      depth: i,
      text: r
    });
  }
  return t;
}
var mEm = vn("INotebookOutlineEntryFactory"),
  _ka = class {
    constructor(e, t, n) {
      this.executionStateService = e, this.outlineModelService = t, this.textModelService = n, this.cellOutlineEntryCache = {}, this.cachedMarkdownOutlineEntries = new WeakMap();
    }
    getOutlineEntries(e, t) {
      const n = [],
        i = e.cellKind === eu.Markup;
      let r = zJS(e),
        s = !1;
      if (i) {
        const o = e.getText().substring(0, 1e4),
          a = this.cachedMarkdownOutlineEntries.get(e),
          c = a?.alternativeId === e.getAlternativeId() ? a.headers : Array.from(qJS(o));
        this.cachedMarkdownOutlineEntries.set(e, {
          alternativeId: e.getAlternativeId(),
          headers: c
        });
        for (const {
          depth: l,
          text: u
        } of c) s = !0, n.push(new HTr(t++, l, e, u, !1, !1));
        s || (r = p6e({
          value: r
        }));
      }
      if (!s) {
        const o = !i && this.executionStateService.getCellExecution(e.uri);
        let a = r.trim();
        if (!i) {
          const c = this.cellOutlineEntryCache[e.id];
          c && (n.push(new HTr(t++, 7, e, a, !!o, o ? o.isPaused : !1)), c.forEach(l => {
            n.push(new HTr(t++, l.level, e, l.name, !1, !1, l.range, l.kind));
          }));
        }
        n.length === 0 && (a.length === 0 && (a = k(8359, null)), n.push(new HTr(t++, 7, e, a, !!o, o ? o.isPaused : !1)));
      }
      return n;
    }
    async cacheSymbols(e, t) {
      if (e.cellKind === eu.Markup) return;
      const n = await this.textModelService.createModelReference(e.uri);
      try {
        const i = n.object.textEditorModel,
          r = await this.outlineModelService.getOrCreate(i, t),
          s = Hps(r.getTopLevelSymbols(), 8);
        this.cellOutlineEntryCache[e.id] = s;
      } finally {
        n.dispose();
      }
    }
  };
_ka = re([C(0, ET), C(1, Tse), C(2, wc)], _ka);
function zJS(e) {
  const t = e.textBuffer;
  for (let n = 0; n < t.getLineCount(); n++) {
    const i = t.getLineFirstNonWhitespaceColumn(n + 1),
      r = t.getLineLength(n + 1);
    if (i < r) return t.getLineContent(n + 1);
  }
  return e.getText().substring(0, 100);
}
var bka = class {
  constructor(e, t, n, i) {
    this._editor = e, this._markerService = t, this._configurationService = n, this._outlineEntryFactory = i, this._disposables = new We(), this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this._entries = [], this.recomputeState();
  }
  get activeElement() {
    return this._activeEntry;
  }
  get entries() {
    return this._entries;
  }
  get isEmpty() {
    return this._entries.length === 0;
  }
  get uri() {
    return this._uri;
  }
  async computeFullSymbols(e) {
    try {
      const n = this._editor?.getViewModel()?.viewCells.filter(i => i.cellKind === eu.Code);
      if (n) {
        const i = [];
        for (const r of n.slice(0, 50)) i.push(this._outlineEntryFactory.cacheSymbols(r, e));
        await Promise.allSettled(i);
      }
      this.recomputeState();
    } catch (t) {
      console.error("Failed to compute notebook outline symbols:", t), this.recomputeState();
    }
  }
  recomputeState() {
    if (this._disposables.clear(), this._activeEntry = void 0, this._uri = void 0, !this._editor.hasModel()) return;
    this._uri = this._editor.textModel.uri;
    const e = this._editor;
    if (e.getLength() === 0) return;
    const t = e.getViewModel().viewCells,
      n = [];
    for (const o of t) n.push(...this._outlineEntryFactory.getOutlineEntries(o, n.length));
    if (n.length > 0) {
      const o = [n[0]],
        a = [n[0]];
      for (let c = 1; c < n.length; c++) {
        const l = n[c];
        for (;;) {
          const u = a.length;
          if (u === 0) {
            o.push(l), a.push(l);
            break;
          } else {
            const h = a[u - 1];
            if (h.level < l.level) {
              h.addChild(l), a.push(l);
              break;
            } else a.pop();
          }
        }
      }
      this._entries = o;
    }
    const i = new on();
    this._disposables.add(i);
    const r = () => {
      if (e.isDisposed) return;
      const o = l => {
          for (const u of this._entries) l ? u.clearMarkers() : u.updateMarkers(this._markerService);
        },
        a = this._configurationService.getValue("problems.visibility");
      if (a === void 0) return;
      const c = this._configurationService.getValue("outline.problems.enabled");
      a && c ? (i.value = this._markerService.onMarkerChanged(l => {
        if (e.isDisposed) {
          console.error("notebook editor is disposed");
          return;
        }
        l.some(u => e.getCellsInRange().some(h => xc(h.uri, u))) && (o(!1), this._onDidChange.fire({}));
      }), o(!1)) : (i.clear(), o(!0));
    };
    r(), this._disposables.add(this._configurationService.onDidChangeConfiguration(o => {
      (o.affectsConfiguration("problems.visibility") || o.affectsConfiguration("outline.problems.enabled")) && (r(), this._onDidChange.fire({}));
    }));
    const {
      changeEventTriggered: s
    } = this.recomputeActive();
    s || this._onDidChange.fire({});
  }
  recomputeActive() {
    let e;
    const t = this._editor;
    if (t && t.hasModel() && t.getLength() > 0) {
      const n = t.cellAt(t.getFocus().start);
      if (n) {
        for (const i of this._entries) if (e = i.find(n, []), e) break;
      }
    }
    return e !== this._activeEntry ? (this._activeEntry = e, this._onDidChange.fire({
      affectOnlyActiveElement: !0
    }), {
      changeEventTriggered: !0
    }) : {
      changeEventTriggered: !1
    };
  }
  dispose() {
    this._entries.length = 0, this._activeEntry = void 0, this._disposables.dispose();
  }
};
bka = re([C(1, tT), C(2, qt), C(3, mEm)], bka);
var yka = class extends K5e {
  constructor(e) {
    super(), this.instantiationService = e;
  }
  createReferencedObject(e, t) {
    return this.instantiationService.createInstance(bka, t);
  }
  destroyReferencedObject(e, t) {
    t.dispose();
  }
};
yka = re([C(0, wt)], yka);
var Ska = vn("INotebookCellOutlineDataSourceFactory"),
  kka = class {
    constructor(e) {
      this._data = e.createInstance(yka);
    }
    getOrCreate(e) {
      return this._data.acquire(e.getId(), e);
    }
  };
kka = re([C(0, wt)], kka);