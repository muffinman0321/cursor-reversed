var fq = new pn("foldingEnabled", !1),
  vH = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this.contextKeyService = e, this.languageConfigurationService = n, this.reactiveStorageService = s, this.languageFeaturesService = o, this.localToDispose = this._register(new Pt()), this.editor = t, this._foldingLimitReporter = this._register(new mdb(t));
      const a = this.editor.getOptions();
      this._isEnabled = a.get(45), this._useFoldingProviders = a.get(46) !== "indentation", this._unfoldOnClickAfterEndOfLine = a.get(50), this._restoringViewState = !1, this._currentModelHasFoldedImports = !1, this._foldingImportsByDefault = a.get(48), this.updateDebounceInfo = r.for(o.foldingRangeProvider, "Folding", {
        min: 200
      }), this.foldingModel = null, this.hiddenRangeModel = null, this.rangeProvider = null, this.foldingRegionPromise = null, this.foldingModelPromise = null, this.updateScheduler = null, this.cursorChangedScheduler = null, this.mouseDownInfo = null, this.foldingDecorationProvider = new QpE(t, s), this.foldingDecorationProvider.showFoldingControls = a.get(115), this.foldingDecorationProvider.showFoldingHighlights = a.get(47), this.foldingEnabled = fq.bindTo(this.contextKeyService), this.foldingEnabled.set(this._isEnabled), this._register(this.editor.onDidChangeModel(() => this.onModelChanged())), this._register(this.editor.onDidChangeConfiguration(l => {
        if (l.hasChanged(45) && (this._isEnabled = this.editor.getOptions().get(45), this.foldingEnabled.set(this._isEnabled), this.onModelChanged()), l.hasChanged(49) && this.onModelChanged(), l.hasChanged(115) || l.hasChanged(47)) {
          const c = this.editor.getOptions();
          this.foldingDecorationProvider.showFoldingControls = c.get(115), this.foldingDecorationProvider.showFoldingHighlights = c.get(47), this.triggerFoldingModelChanged();
        }
        l.hasChanged(46) && (this._useFoldingProviders = this.editor.getOptions().get(46) !== "indentation", this.onFoldingStrategyChanged()), l.hasChanged(50) && (this._unfoldOnClickAfterEndOfLine = this.editor.getOptions().get(50)), l.hasChanged(48) && (this._foldingImportsByDefault = this.editor.getOptions().get(48));
      })), this.onModelChanged();
    }
    static get(t) {
      return t.getContribution(vH.ID);
    }
    static getFoldingRangeProviders(t, e) {
      const n = t.foldingRangeProvider.ordered(e);
      return vH._foldingRangeSelector?.(n, e) ?? n;
    }
    static setFoldingRangeProviderSelector(t) {
      return vH._foldingRangeSelector = t, {
        dispose: () => {
          vH._foldingRangeSelector = void 0;
        }
      };
    }
    get limitReporter() {
      return this._foldingLimitReporter;
    }
    saveViewState() {
      const t = this.editor.getModel();
      if (!t || !this._isEnabled || t.isTooLargeForTokenization()) return {};
      if (this.foldingModel) {
        const e = this.foldingModel.getMemento(),
          n = this.rangeProvider ? this.rangeProvider.id : void 0;
        return {
          collapsedRegions: e,
          lineCount: t.getLineCount(),
          provider: n,
          foldedImports: this._currentModelHasFoldedImports
        };
      }
    }
    restoreViewState(t) {
      const e = this.editor.getModel();
      if (!(!e || !this._isEnabled || e.isTooLargeForTokenization() || !this.hiddenRangeModel) && t && (this._currentModelHasFoldedImports = !!t.foldedImports, t.collapsedRegions && t.collapsedRegions.length > 0 && this.foldingModel)) {
        this._restoringViewState = !0;
        try {
          this.foldingModel.applyMemento(t.collapsedRegions);
        } finally {
          this._restoringViewState = !1;
        }
      }
    }
    onModelChanged() {
      this.localToDispose.clear();
      const t = this.editor.getModel();
      !this._isEnabled || !t || t.isTooLargeForTokenization() || (this._currentModelHasFoldedImports = !1, this.foldingModel = new FpE(t, this.foldingDecorationProvider), this.localToDispose.add(this.foldingModel), this.hiddenRangeModel = new WpE(this.foldingModel), this.localToDispose.add(this.hiddenRangeModel), this.localToDispose.add(this.hiddenRangeModel.onDidChange(e => this.onHiddenRangesChanges(e))), this.updateScheduler = new OI(this.updateDebounceInfo.get(t)), this.localToDispose.add(this.updateScheduler), this.cursorChangedScheduler = new Wu(() => this.revealCursor(), 200), this.localToDispose.add(this.cursorChangedScheduler), this.localToDispose.add(this.languageFeaturesService.foldingRangeProvider.onDidChange(() => this.onFoldingStrategyChanged())), this.localToDispose.add(this.editor.onDidChangeModelLanguageConfiguration(() => this.onFoldingStrategyChanged())), this.localToDispose.add(this.editor.onDidChangeModelContent(e => this.onDidChangeModelContent(e))), this.localToDispose.add(this.editor.onDidChangeCursorPosition(() => this.onCursorPositionChanged())), this.localToDispose.add(this.editor.onMouseDown(e => this.onEditorMouseDown(e))), this.localToDispose.add(this.editor.onMouseUp(e => this.onEditorMouseUp(e))), this.localToDispose.add({
        dispose: () => {
          this.foldingRegionPromise && (this.foldingRegionPromise.cancel(), this.foldingRegionPromise = null), this.updateScheduler?.cancel(), this.updateScheduler = null, this.foldingModel = null, this.foldingModelPromise = null, this.hiddenRangeModel = null, this.cursorChangedScheduler = null, this.rangeProvider?.dispose(), this.rangeProvider = null;
        }
      }), this.triggerFoldingModelChanged());
    }
    onFoldingStrategyChanged() {
      this.rangeProvider?.dispose(), this.rangeProvider = null, this.triggerFoldingModelChanged();
    }
    getRangeProvider(t) {
      if (this.rangeProvider) return this.rangeProvider;
      const e = new XFc(t, this.languageConfigurationService, this._foldingLimitReporter);
      if (this.rangeProvider = e, this._useFoldingProviders && this.foldingModel) {
        const n = vH.getFoldingRangeProviders(this.languageFeaturesService, t);
        n.length > 0 && (this.rangeProvider = new ZFc(t, n, () => this.triggerFoldingModelChanged(), this._foldingLimitReporter, e));
      }
      return this.rangeProvider;
    }
    getFoldingModel() {
      return this.foldingModelPromise;
    }
    onDidChangeModelContent(t) {
      this.hiddenRangeModel?.notifyChangeModelContent(t), this.triggerFoldingModelChanged();
    }
    triggerFoldingModelChanged() {
      this.updateScheduler && (this.foldingRegionPromise && (this.foldingRegionPromise.cancel(), this.foldingRegionPromise = null), this.foldingModelPromise = this.updateScheduler.trigger(() => {
        const t = this.foldingModel;
        if (!t) return null;
        const e = new eT(),
          n = this.getRangeProvider(t.textModel),
          i = this.foldingRegionPromise = XE(r => n.compute(r));
        return i.then(r => {
          if (r && i === this.foldingRegionPromise) {
            let s;
            if (this._foldingImportsByDefault && !this._currentModelHasFoldedImports) {
              const l = r.setCollapsedAllOfType(foe.Imports.value, !0);
              l && (s = Bnt.capture(this.editor), this._currentModelHasFoldedImports = l);
            }
            const o = this.editor.getSelections();
            t.update(r, imE(o)), this.applyAutoFoldAgentLog(t, t.textModel), s?.restore(this.editor);
            const a = this.updateDebounceInfo.update(t.textModel, e.elapsed());
            this.updateScheduler && (this.updateScheduler.defaultDelay = a);
          }
          return t;
        });
      }).then(void 0, t => (Sr(t), null)));
    }
    onHiddenRangesChanges(t) {
      if (this.hiddenRangeModel && t.length && !this._restoringViewState) {
        const e = this.editor.getSelections();
        e && this.hiddenRangeModel.adjustSelections(e) && this.editor.setSelections(e);
      }
      this.editor.setHiddenAreas(t, this);
    }
    onCursorPositionChanged() {
      this.hiddenRangeModel && this.hiddenRangeModel.hasRanges() && this.cursorChangedScheduler.schedule();
    }
    revealCursor() {
      const t = this.getFoldingModel();
      t && t.then(e => {
        if (e) {
          const n = this.editor.getSelections();
          if (n && n.length > 0) {
            const i = [];
            for (const r of n) {
              const s = r.selectionStartLineNumber;
              this.hiddenRangeModel && this.hiddenRangeModel.isHidden(s) && i.push(...e.getAllRegionsAtLine(s, o => o.isCollapsed && s > o.startLineNumber));
            }
            i.length && (e.toggleCollapseState(i), this.reveal(n[0].getPosition()));
          }
        }
      }).then(void 0, Sr);
    }
    onEditorMouseDown(t) {
      if (this.mouseDownInfo = null, !this.hiddenRangeModel || !t.target || !t.target.range || !t.event.leftButton && !t.event.middleButton) return;
      const e = t.target.range;
      let n = !1;
      switch (t.target.type) {
        case 4:
          {
            const i = t.target.detail,
              r = t.target.element.offsetLeft;
            if (i.offsetX - r < 4) return;
            n = !0;
            break;
          }
        case 7:
          {
            if (this._unfoldOnClickAfterEndOfLine && this.hiddenRangeModel.hasRanges() && !t.target.detail.isAfterLines) break;
            return;
          }
        case 6:
          {
            if (this.hiddenRangeModel.hasRanges()) {
              const i = this.editor.getModel();
              if (i && e.startColumn === i.getLineMaxColumn(e.startLineNumber)) break;
            }
            return;
          }
        default:
          return;
      }
      this.mouseDownInfo = {
        lineNumber: e.startLineNumber,
        iconClicked: n
      };
    }
    onEditorMouseUp(t) {
      const e = this.foldingModel;
      if (!e || !this.mouseDownInfo || !t.target) return;
      const n = this.mouseDownInfo.lineNumber,
        i = this.mouseDownInfo.iconClicked,
        r = t.target.range;
      if (!r || r.startLineNumber !== n) return;
      if (i) {
        if (t.target.type !== 4) return;
      } else {
        const o = this.editor.getModel();
        if (!o || r.startColumn !== o.getLineMaxColumn(n)) return;
      }
      const s = e.getRegionAtLine(n);
      if (s && s.startLineNumber === n) {
        const o = s.isCollapsed;
        if (i || o) {
          const a = t.event.altKey;
          let l = [];
          if (a) {
            const c = d => !d.containedBy(s) && !s.containedBy(d),
              u = e.getRegionsInside(null, c);
            for (const d of u) d.isCollapsed && l.push(d);
            l.length === 0 && (l = u);
          } else {
            const c = t.event.middleButton || t.event.shiftKey;
            if (c) for (const u of e.getRegionsInside(s)) u.isCollapsed === o && l.push(u);
            (o || !c || l.length === 0) && l.push(s);
          }
          e.toggleCollapseState(l), this.reveal({
            lineNumber: n,
            column: 1
          });
        }
      }
    }
    reveal(t) {
      this.editor.revealPositionInCenterIfOutsideViewport(t, 0);
    }
    applyAutoFoldAgentLog(t, e) {
      if (!t || !e) return;
      const n = t.regions,
        i = [],
        r = /^\s*#\s*region\b/i,
        s = /^\s*\/\/\s*#?region\b/i;
      for (let o = 0; o < n.length; o++) {
        if (n.isCollapsed(o)) continue;
        const a = n.getType(o);
        if (a !== void 0 && a !== foe.Region.value) continue;
        const l = n.getStartLineNumber(o),
          c = e.getLineContent(l);
        if (!c.includes("agent log")) continue;
        (a === foe.Region.value || r.test(c) || s.test(c)) && i.push(n.toRegion(o));
      }
      i.length && t.toggleCollapseState(i);
    }
  };
vH.ID = "editor.contrib.folding", vH = Ae([F(1, Dr), F(2, yA), F(3, $r), F(4, E0e), F(5, ia), F(6, Dd)], vH);
var mdb = class extends at {
    constructor(t) {
      super(), this.editor = t, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._computed = 0, this._limited = !1;
    }
    get limit() {
      return this.editor.getOptions().get(49);
    }
    get computed() {
      return this._computed;
    }
    get limited() {
      return this._limited;
    }
    update(t, e) {
      (t !== this._computed || e !== this._limited) && (this._computed = t, this._limited = e, this._onDidChange.fire());
    }
  },
  kK = class extends xu {
    runEditorCommand(t, e, n) {
      const i = t.get(yA),
        r = vH.get(e);
      if (!r) return;
      const s = r.getFoldingModel();
      if (s) return this.reportTelemetry(t, e), s.then(o => {
        if (o) {
          this.invoke(r, o, e, n, i);
          const a = e.getSelection();
          a && r.reveal(a.getStartPosition());
        }
      });
    }
    getSelectedLines(t) {
      const e = t.getSelections();
      return e ? e.map(n => n.startLineNumber) : [];
    }
    getLineNumbers(t, e) {
      return t && t.selectionLines ? t.selectionLines.map(n => n + 1) : this.getSelectedLines(e);
    }
    run(t, e) {}
  };
function imE(t) {
  return !t || t.length === 0 ? {
    startsInside: () => !1
  } : {
    startsInside(e, n) {
      for (const i of t) {
        const r = i.startLineNumber;
        if (r >= e && r <= n) return !0;
      }
      return !1;
    }
  };
}
function fdb(t) {
  if (!Dv(t)) {
    if (!Sg(t)) return !1;
    const e = t;
    if (!Dv(e.levels) && !ZR(e.levels) || !Dv(e.direction) && !Zo(e.direction) || !Dv(e.selectionLines) && (!Array.isArray(e.selectionLines) || !e.selectionLines.every(ZR))) return !1;
  }
  return !0;
}
var rmE = class extends kK {
    constructor() {
      super({
        id: "editor.unfold",
        label: xt(1119, "Unfold"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.CtrlCmd | dt.Shift | Xe.BracketRight,
          mac: {
            primary: dt.CtrlCmd | dt.Alt | Xe.BracketRight
          },
          weight: 100
        },
        metadata: {
          description: "Unfold the content in the editor",
          args: [{
            name: "Unfold editor argument",
            description: `Property-value pairs that can be passed through this argument:
						* 'levels': Number of levels to unfold. If not set, defaults to 1.
						* 'direction': If 'up', unfold given number of levels up otherwise unfolds down.
						* 'selectionLines': Array of the start lines (0-based) of the editor selections to apply the unfold action to. If not set, the active selection(s) will be used.
						`,
            constraint: fdb,
            schema: {
              type: "object",
              properties: {
                levels: {
                  type: "number",
                  default: 1
                },
                direction: {
                  type: "string",
                  enum: ["up", "down"],
                  default: "down"
                },
                selectionLines: {
                  type: "array",
                  items: {
                    type: "number"
                  }
                }
              }
            }
          }]
        }
      });
    }
    invoke(t, e, n, i) {
      const r = i && i.levels || 1,
        s = this.getLineNumbers(i, n);
      i && i.direction === "up" ? cdb(e, !1, r, s) : B8n(e, !1, r, s);
    }
  },
  smE = class extends kK {
    constructor() {
      super({
        id: "editor.unfoldRecursively",
        label: xt(1120, "Unfold Recursively"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | Xe.BracketRight),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.BracketRight)
          },
          weight: 100
        }
      });
    }
    invoke(t, e, n, i) {
      B8n(e, !1, Number.MAX_VALUE, this.getSelectedLines(n));
    }
  },
  omE = class extends kK {
    constructor() {
      super({
        id: "editor.fold",
        label: xt(1121, "Fold"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.CtrlCmd | dt.Shift | Xe.BracketLeft,
          mac: {
            primary: dt.CtrlCmd | dt.Alt | Xe.BracketLeft
          },
          weight: 100
        },
        metadata: {
          description: "Fold the content in the editor",
          args: [{
            name: "Fold editor argument",
            description: `Property-value pairs that can be passed through this argument:
							* 'levels': Number of levels to fold.
							* 'direction': If 'up', folds given number of levels up otherwise folds down.
							* 'selectionLines': Array of the start lines (0-based) of the editor selections to apply the fold action to. If not set, the active selection(s) will be used.
							If no levels or direction is set, folds the region at the locations or if already collapsed, the first uncollapsed parent instead.
						`,
            constraint: fdb,
            schema: {
              type: "object",
              properties: {
                levels: {
                  type: "number"
                },
                direction: {
                  type: "string",
                  enum: ["up", "down"]
                },
                selectionLines: {
                  type: "array",
                  items: {
                    type: "number"
                  }
                }
              }
            }
          }]
        }
      });
    }
    invoke(t, e, n, i) {
      const r = this.getLineNumbers(i, n),
        s = i && i.levels,
        o = i && i.direction;
      typeof s != "number" && typeof o != "string" ? BpE(e, !0, r) : o === "up" ? cdb(e, !0, s || 1, r) : B8n(e, !0, s || 1, r);
    }
  },
  amE = class extends kK {
    constructor() {
      super({
        id: "editor.toggleFold",
        label: xt(1122, "Toggle Fold"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | Xe.KeyL),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.KeyL)
          },
          weight: 100
        }
      });
    }
    invoke(t, e, n) {
      const i = this.getSelectedLines(n);
      VFc(e, 1, i);
    }
  },
  lmE = class extends kK {
    constructor() {
      super({
        id: "editor.foldRecursively",
        label: xt(1123, "Fold Recursively"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | Xe.BracketLeft),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.BracketLeft)
          },
          weight: 100
        }
      });
    }
    invoke(t, e, n) {
      const i = this.getSelectedLines(n);
      B8n(e, !0, Number.MAX_VALUE, i);
    }
  },
  cmE = class extends kK {
    constructor() {
      super({
        id: "editor.toggleFoldRecursively",
        label: xt(1124, "Toggle Fold Recursively"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | dt.Shift | Xe.KeyL),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | dt.Shift | Xe.KeyL)
          },
          weight: 100
        }
      });
    }
    invoke(t, e, n) {
      const i = this.getSelectedLines(n);
      VFc(e, Number.MAX_VALUE, i);
    }
  },
  umE = class extends kK {
    constructor() {
      super({
        id: "editor.foldAllBlockComments",
        label: xt(1125, "Fold All Block Comments"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | Xe.Slash),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.Slash)
          },
          weight: 100
        }
      });
    }
    invoke(t, e, n, i, r) {
      if (e.regions.hasTypes()) YFc(e, foe.Comment.value, !0);else {
        const s = n.getModel();
        if (!s) return;
        const o = r.getLanguageConfiguration(s.getLanguageId()).comments;
        if (o && o.blockCommentStartToken) {
          const a = new RegExp("^\\s*" + NI(o.blockCommentStartToken));
          KFc(e, a, !0);
        }
      }
    }
  },
  dmE = class extends kK {
    constructor() {
      super({
        id: "editor.foldAllMarkerRegions",
        label: xt(1126, "Fold All Regions"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | Xe.Digit8),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.Digit8)
          },
          weight: 100
        }
      });
    }
    invoke(t, e, n, i, r) {
      if (e.regions.hasTypes()) YFc(e, foe.Region.value, !0);else {
        const s = n.getModel();
        if (!s) return;
        const o = r.getLanguageConfiguration(s.getLanguageId()).foldingRules;
        if (o && o.markers && o.markers.start) {
          const a = new RegExp(o.markers.start);
          KFc(e, a, !0);
        }
      }
    }
  },
  hmE = class extends kK {
    constructor() {
      super({
        id: "editor.unfoldAllMarkerRegions",
        label: xt(1127, "Unfold All Regions"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | Xe.Digit9),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.Digit9)
          },
          weight: 100
        }
      });
    }
    invoke(t, e, n, i, r) {
      if (e.regions.hasTypes()) YFc(e, foe.Region.value, !1);else {
        const s = n.getModel();
        if (!s) return;
        const o = r.getLanguageConfiguration(s.getLanguageId()).foldingRules;
        if (o && o.markers && o.markers.start) {
          const a = new RegExp(o.markers.start);
          KFc(e, a, !1);
        }
      }
    }
  },
  pmE = class extends kK {
    constructor() {
      super({
        id: "editor.foldAllExcept",
        label: xt(1128, "Fold All Except Selected"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | Xe.Minus),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.Minus)
          },
          weight: 100
        }
      });
    }
    invoke(t, e, n) {
      const i = this.getSelectedLines(n);
      udb(e, !0, i);
    }
  },
  mmE = class extends kK {
    constructor() {
      super({
        id: "editor.unfoldAllExcept",
        label: xt(1129, "Unfold All Except Selected"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | Xe.Equal),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.Equal)
          },
          weight: 100
        }
      });
    }
    invoke(t, e, n) {
      const i = this.getSelectedLines(n);
      udb(e, !1, i);
    }
  },
  fmE = class extends kK {
    constructor() {
      super({
        id: "editor.foldAll",
        label: xt(1130, "Fold All"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | Xe.Digit0),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.Digit0)
          },
          weight: 100
        }
      });
    }
    invoke(t, e, n) {
      B8n(e, !0);
    }
  },
  gmE = class extends kK {
    constructor() {
      super({
        id: "editor.unfoldAll",
        label: xt(1131, "Unfold All"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | Xe.KeyJ),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.KeyJ)
          },
          weight: 100
        }
      });
    }
    invoke(t, e, n) {
      B8n(e, !1);
    }
  },
  Uqs = class wpy extends kK {
    getFoldingLevel() {
      return parseInt(this.id.substr(wpy.ID_PREFIX.length));
    }
    invoke(e, n, i) {
      UpE(n, this.getFoldingLevel(), !0, this.getSelectedLines(i));
    }
  };
Uqs.ID_PREFIX = "editor.foldLevel", Uqs.ID = t => Uqs.ID_PREFIX + t;
var gdb = Uqs,
  vmE = class extends kK {
    constructor() {
      super({
        id: "editor.gotoParentFold",
        label: xt(1132, "Go to Parent Fold"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          weight: 100
        }
      });
    }
    invoke(t, e, n) {
      const i = this.getSelectedLines(n);
      if (i.length > 0) {
        const r = jpE(i[0], e);
        r !== null && n.setSelection({
          startLineNumber: r,
          startColumn: 1,
          endLineNumber: r,
          endColumn: 1
        });
      }
    }
  },
  _mE = class extends kK {
    constructor() {
      super({
        id: "editor.gotoPreviousFold",
        label: xt(1133, "Go to Previous Folding Range"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          weight: 100
        }
      });
    }
    invoke(t, e, n) {
      const i = this.getSelectedLines(n);
      if (i.length > 0) {
        const r = $pE(i[0], e);
        r !== null && n.setSelection({
          startLineNumber: r,
          startColumn: 1,
          endLineNumber: r,
          endColumn: 1
        });
      }
    }
  },
  bmE = class extends kK {
    constructor() {
      super({
        id: "editor.gotoNextFold",
        label: xt(1134, "Go to Next Folding Range"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          weight: 100
        }
      });
    }
    invoke(t, e, n) {
      const i = this.getSelectedLines(n);
      if (i.length > 0) {
        const r = HpE(i[0], e);
        r !== null && n.setSelection({
          startLineNumber: r,
          startColumn: 1,
          endLineNumber: r,
          endColumn: 1
        });
      }
    }
  },
  ymE = class extends kK {
    constructor() {
      super({
        id: "editor.createFoldingRangeFromSelection",
        label: xt(1135, "Create Folding Range from Selection"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | Xe.Comma),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.Comma)
          },
          weight: 100
        }
      });
    }
    invoke(t, e, n) {
      const i = [],
        r = n.getSelections();
      if (r) {
        for (const s of r) {
          let o = s.endLineNumber;
          s.endColumn === 1 && --o, o > s.startLineNumber && (i.push({
            startLineNumber: s.startLineNumber,
            endLineNumber: o,
            type: void 0,
            isCollapsed: !0,
            source: 1
          }), n.setSelection({
            startLineNumber: s.startLineNumber,
            startColumn: 1,
            endLineNumber: s.startLineNumber,
            endColumn: 1
          }));
        }
        if (i.length > 0) {
          i.sort((o, a) => o.startLineNumber - a.startLineNumber);
          const s = B3e.sanitizeAndMerge(e.regions, i, n.getModel()?.getLineCount());
          e.updatePost(B3e.fromFoldRanges(s));
        }
      }
    }
  },
  SmE = class extends kK {
    constructor() {
      super({
        id: "editor.removeManualFoldingRanges",
        label: xt(1136, "Remove Manual Folding Ranges"),
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | Xe.Period),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.Period)
          },
          weight: 100
        }
      });
    }
    invoke(t, e, n) {
      const i = n.getSelections();
      if (i) {
        const r = [];
        for (const s of i) {
          const {
            startLineNumber: o,
            endLineNumber: a
          } = s;
          r.push(a >= o ? {
            startLineNumber: o,
            endLineNumber: a
          } : {
            endLineNumber: a,
            startLineNumber: o
          });
        }
        e.removeManualRanges(r), t.triggerFoldingModelChanged();
      }
    }
  },
  kmE = class extends kK {
    constructor() {
      super({
        id: "editor.toggleImportFold",
        label: xt(1137, "Toggle Import Fold"),
        alias: "Toggle Import Fold",
        precondition: fq,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          weight: 100
        }
      });
    }
    async invoke(t, e) {
      const n = [],
        i = e.regions;
      for (let r = i.length - 1; r >= 0; r--) i.getType(r) === foe.Imports.value && n.push(i.toRegion(r));
      e.toggleCollapseState(n), t.triggerFoldingModelChanged();
    }
  };
nv(vH.ID, vH, 0), Il(rmE), Il(smE), Il(omE), Il(lmE), Il(cmE), Il(fmE), Il(gmE), Il(umE), Il(dmE), Il(hmE), Il(pmE), Il(mmE), Il(amE), Il(vmE), Il(_mE), Il(bmE), Il(ymE), Il(SmE), Il(kmE);
for (let t = 1; t <= 7; t++) ac1(new gdb({
  id: gdb.ID(t),
  label: xt(1138, "Fold Level {0}", t),
  precondition: fq,
  kbOpts: {
    kbExpr: ui.editorTextFocus,
    primary: Xl(wf, dt.CtrlCmd | Xe.Digit0 + t),
    mac: {
      primary: Xl(ag, dt.CtrlCmd | Xe.Digit0 + t)
    },
    weight: 100
  }
}));
us.registerCommand("_executeFoldingRangeProvider", async function (t, ...e) {
  const [n] = e;
  if (!(n instanceof st)) throw _S();
  const i = t.get(Dd),
    r = t.get(ld).getModel(n);
  if (!r) throw _S();
  const s = t.get(fi);
  if (!s.getValue("editor.folding", {
    resource: n
  })) return [];
  const o = t.get(yA),
    a = s.getValue("editor.foldingStrategy", {
      resource: n
    }),
    l = {
      get limit() {
        return s.getValue("editor.foldingMaximumRegions", {
          resource: n
        });
      },
      update: (p, f) => {}
    },
    c = new XFc(r, o, l);
  let u = c;
  if (a !== "indentation") {
    const p = vH.getFoldingRangeProviders(i, r);
    p.length && (u = new ZFc(r, p, () => {}, l, c));
  }
  const d = await u.compute(Qs.None),
    h = [];
  try {
    if (d) for (let p = 0; p < d.length; p++) {
      const f = d.getType(p);
      h.push({
        start: d.getStartLineNumber(p),
        end: d.getEndLineNumber(p),
        kind: f ? foe.fromValue(f) : void 0
      });
    }
    return h;
  } finally {
    u.dispose();
  }
}), E(), ho(), fo(), bi(), Oa(), Ve(), Fd(), lf(), zvn(), Js(), hf(), PW(), Bf(), rqt(), $Zp(), Lt(), p2(), ds(), Vi(), kt(), sb();
var _qi = class {
  constructor(t, e, n, i) {
    this._editor = t, this._languageFeaturesService = e, this._workerService = n, this._accessibilitySignalService = i, this._disposables = new Pt(), this._sessionDisposables = new Pt(), this._disposables.add(e.onTypeFormattingEditProvider.onDidChange(this._update, this)), this._disposables.add(t.onDidChangeModel(() => this._update())), this._disposables.add(t.onDidChangeModelLanguage(() => this._update())), this._disposables.add(t.onDidChangeConfiguration(r => {
      r.hasChanged(58) && this._update();
    })), this._update();
  }
  dispose() {
    this._disposables.dispose(), this._sessionDisposables.dispose();
  }
  _update() {
    if (this._sessionDisposables.clear(), !this._editor.getOption(58) || !this._editor.hasModel()) return;
    const t = this._editor.getModel(),
      [e] = this._languageFeaturesService.onTypeFormattingEditProvider.ordered(t);
    if (!e || !e.autoFormatTriggerCharacters) return;
    const n = new lai();
    for (const i of e.autoFormatTriggerCharacters) n.add(i.charCodeAt(0));
    this._sessionDisposables.add(this._editor.onDidType(i => {
      const r = i.charCodeAt(i.length - 1);
      n.has(r) && this._trigger(String.fromCharCode(r));
    }));
  }
  _trigger(t) {
    if (!this._editor.hasModel() || this._editor.getSelections().length > 1 || !this._editor.getSelection().isEmpty()) return;
    const e = this._editor.getModel(),
      n = this._editor.getPosition(),
      i = new Al(),
      r = this._editor.onDidChangeModelContent(s => {
        if (s.isFlush) {
          i.cancel(), r.dispose();
          return;
        }
        for (let o = 0, a = s.changes.length; o < a; o++) if (s.changes[o].range.endLineNumber <= n.lineNumber) {
          i.cancel(), r.dispose();
          return;
        }
      });
    KZp(this._workerService, this._languageFeaturesService, e, n, t, e.getFormattingOptions(), i.token).then(s => {
      i.token.isCancellationRequested || TC(s) && (this._accessibilitySignalService.playSignal(Nb.format, {
        userGesture: !1
      }), FXr.execute(this._editor, s, !0));
    }).finally(() => {
      r.dispose();
    });
  }
};
_qi.ID = "editor.contrib.autoFormat", _qi = Ae([F(1, Dd), F(2, CD), F(3, Fx)], _qi);
var bqi = class {
  constructor(t, e, n) {
    this.editor = t, this._languageFeaturesService = e, this._instantiationService = n, this._callOnDispose = new Pt(), this._callOnModel = new Pt(), this._callOnDispose.add(t.onDidChangeConfiguration(() => this._update())), this._callOnDispose.add(t.onDidChangeModel(() => this._update())), this._callOnDispose.add(t.onDidChangeModelLanguage(() => this._update())), this._callOnDispose.add(e.documentRangeFormattingEditProvider.onDidChange(this._update, this));
  }
  dispose() {
    this._callOnDispose.dispose(), this._callOnModel.dispose();
  }
  _update() {
    this._callOnModel.clear(), this.editor.getOption(57) && this.editor.hasModel() && this._languageFeaturesService.documentRangeFormattingEditProvider.has(this.editor.getModel()) && this._callOnModel.add(this.editor.onDidPaste(({
      range: t
    }) => this._trigger(t)));
  }
  _trigger(t) {
    this.editor.hasModel() && (this.editor.getSelections().length > 1 || this._instantiationService.invokeFunction(BXr, this.editor, t, 2, dRe.None, Qs.None, !1).catch(Sr));
  }
};
bqi.ID = "editor.contrib.formatOnPaste", bqi = Ae([F(1, Dd), F(2, _n)], bqi);
var wmE = class extends xu {
    constructor() {
      super({
        id: "editor.action.formatDocument",
        label: xt(1151, "Format Document"),
        precondition: ft.and(ui.notInCompositeEditor, ui.writable, ui.hasDocumentFormattingProvider),
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.Shift | dt.Alt | Xe.KeyF,
          linux: {
            primary: dt.CtrlCmd | dt.Shift | Xe.KeyI
          },
          weight: 100
        },
        contextMenuOpts: {
          group: "1_modification",
          order: 1.3
        }
      });
    }
    async run(t, e) {
      if (e.hasModel()) {
        const n = t.get(_n);
        await t.get(Jte).showWhile(n.invokeFunction(mUa, e, 1, dRe.None, Qs.None, !0), 250);
      }
    }
  },
  CmE = class extends xu {
    constructor() {
      super({
        id: "editor.action.formatSelection",
        label: xt(1152, "Format Selection"),
        precondition: ft.and(ui.writable, ui.hasDocumentSelectionFormattingProvider),
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | Xe.KeyF),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.KeyF)
          },
          weight: 100
        },
        contextMenuOpts: {
          when: ui.hasNonEmptySelection,
          group: "1_modification",
          order: 1.31
        }
      });
    }
    async run(t, e) {
      if (!e.hasModel()) return;
      const n = t.get(_n),
        i = e.getModel(),
        r = e.getSelections().map(o => o.isEmpty() ? new zt(o.startLineNumber, 1, o.startLineNumber, i.getLineMaxColumn(o.startLineNumber)) : o);
      await t.get(Jte).showWhile(n.invokeFunction(BXr, e, r, 1, dRe.None, Qs.None, !0), 250);
    }
  };
nv(_qi.ID, _qi, 2), nv(bqi.ID, bqi, 2), Il(wmE), Il(CmE), us.registerCommand("editor.action.format", async t => {
  const e = t.get(Xu).getFocusedCodeEditor();
  if (!e || !e.hasModel()) return;
  const n = t.get(sr);
  e.getSelection().isEmpty() ? await n.executeCommand("editor.action.formatDocument") : await n.executeCommand("editor.action.formatSelection");
}), E(), fo(), Eo(), Sn(), Pm(), Jve(), ds(), us.registerCommand("_executeDocumentSymbolProvider", async function (t, ...e) {
  const [n] = e;
  Gv(st.isUri(n));
  const i = t.get(P0e),
    s = await t.get(zh).createModelReference(n);
  try {
    return (await i.getOrCreate(s.object.textEditorModel, Qs.None)).getTopLevelSymbols();
  } finally {
    s.dispose();
  }
}), us.registerCommand("_executeDocumentSymbolNames", async function (t, ...e) {
  const [n] = e;
  Gv(st.isUri(n));
  const i = t.get(P0e),
    s = await t.get(zh).createModelReference(n);
  try {
    return (await i.getOrCreate(s.object.textEditorModel, Qs.None)).getTopLevelSymbolNames();
  } finally {
    s.dispose();
  }
}), E(), E();
var h8e = new class {
  constructor() {
    this._implementations = [];
  }
  register(e) {
    return this._implementations.push(e), {
      dispose: () => {
        const n = this._implementations.indexOf(e);
        n !== -1 && this._implementations.splice(n, 1);
      }
    };
  }
  getImplementations() {
    return this._implementations;
  }
}();
ss(), E(), qZo(), Ve(), Qc(), kt();
function TmE(t) {
  return t instanceof JFc ? t._instance : t;
}