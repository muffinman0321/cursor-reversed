var zZS = {
    limit: 5e3,
    update: () => {}
  },
  KZS = class {
    constructor() {
      this._viewModel = null, this._viewModelStore = new We(), this._onDidFoldingRegionChanges = new be(), this.onDidFoldingRegionChanged = this._onDidFoldingRegionChanges.event, this._foldingRangeDecorationIds = [], this._regions = new Gpe(new Uint32Array(0), new Uint32Array(0));
    }
    get regions() {
      return this._regions;
    }
    dispose() {
      this._onDidFoldingRegionChanges.dispose(), this._viewModelStore.dispose();
    }
    detachViewModel() {
      this._viewModelStore.clear(), this._viewModel = null;
    }
    attachViewModel(e) {
      this._viewModel = e, this._viewModelStore.add(this._viewModel.onDidChangeViewCells(() => {
        this.recompute();
      })), this._viewModelStore.add(this._viewModel.onDidChangeSelection(() => {
        if (!this._viewModel) return;
        const t = cne(this._viewModel.getSelections());
        let n = !1;
        t.forEach(i => {
          let r = this.regions.findRange(i + 1);
          for (; r !== -1;) this._regions.isCollapsed(r) && i > this._regions.getStartLineNumber(r) - 1 && (this._regions.setCollapsed(r, !1), n = !0), r = this._regions.getParentIndex(r);
        }), n && this._onDidFoldingRegionChanges.fire();
      })), this.recompute();
    }
    getRegionAtLine(e) {
      if (this._regions) {
        const t = this._regions.findRange(e);
        if (t >= 0) return this._regions.toRegion(t);
      }
      return null;
    }
    getRegionsInside(e, t) {
      const n = [],
        i = e ? e.regionIndex + 1 : 0,
        r = e ? e.endLineNumber : Number.MAX_VALUE;
      if (t && t.length === 2) {
        const s = [];
        for (let o = i, a = this._regions.length; o < a; o++) {
          const c = this._regions.toRegion(o);
          if (this._regions.getStartLineNumber(o) < r) {
            for (; s.length > 0 && !c.containedBy(s[s.length - 1]);) s.pop();
            s.push(c), t(c, s.length) && n.push(c);
          } else break;
        }
      } else for (let s = i, o = this._regions.length; s < o; s++) {
        const a = this._regions.toRegion(s);
        if (this._regions.getStartLineNumber(s) < r) (!t || t(a)) && n.push(a);else break;
      }
      return n;
    }
    getAllRegionsAtLine(e, t) {
      const n = [];
      if (this._regions) {
        let i = this._regions.findRange(e),
          r = 1;
        for (; i >= 0;) {
          const s = this._regions.toRegion(i);
          (!t || t(s, r)) && n.push(s), r++, i = s.parentIndex;
        }
      }
      return n;
    }
    setCollapsed(e, t) {
      this._regions.setCollapsed(e, t);
    }
    recompute() {
      if (!this._viewModel) return;
      const e = this._viewModel,
        t = e.viewCells,
        n = [];
      for (let u = 0; u < t.length; u++) {
        const h = t[u];
        if (h.cellKind !== eu.Markup || h.language !== "markdown") continue;
        const p = Math.min(7, ...Array.from(X1m(h.getText()), g => g.depth));
        p < 7 && n.push({
          index: u,
          level: p,
          endIndex: 0
        });
      }
      const i = n.map((u, h) => {
          let p;
          for (let f = h + 1; f < n.length; ++f) if (n[f].level <= u.level) {
            p = n[f].index - 1;
            break;
          }
          const g = p !== void 0 ? p : t.length - 1;
          return {
            start: u.index + 1,
            end: g + 1,
            rank: 1
          };
        }).filter(u => u.start !== u.end),
        r = iDp(i, zZS);
      let s = 0;
      const o = () => {
        for (; s < this._regions.length;) {
          const u = this._regions.isCollapsed(s);
          if (s++, u) return s - 1;
        }
        return -1;
      };
      let a = 0,
        c = o();
      for (; c !== -1 && a < r.length;) {
        const u = e.getTrackedRange(this._foldingRangeDecorationIds[c]);
        if (u) {
          const h = u.start;
          for (; a < r.length;) {
            const p = r.getStartLineNumber(a) - 1;
            if (h >= p) r.setCollapsed(a, h === p), a++;else break;
          }
        }
        c = o();
      }
      for (; a < r.length;) r.setCollapsed(a, !1), a++;
      const l = [];
      for (let u = 0; u < r.length; u++) {
        const h = r.toRegion(u);
        l.push({
          start: h.startLineNumber - 1,
          end: h.endLineNumber - 1
        });
      }
      this._foldingRangeDecorationIds.forEach(u => e.setTrackedRange(u, null, 3)), this._foldingRangeDecorationIds = l.map(u => e.setTrackedRange(null, u, 3)).filter(u => u !== null), this._regions = r, this._onDidFoldingRegionChanges.fire();
    }
    getMemento() {
      const e = [];
      let t = 0;
      for (; t < this._regions.length;) {
        if (this._regions.isCollapsed(t)) {
          const i = this._regions.toRegion(t);
          e.push({
            start: i.startLineNumber - 1,
            end: i.endLineNumber - 1
          });
        }
        t++;
      }
      return e;
    }
    applyMemento(e) {
      if (!this._viewModel) return !1;
      let t = 0,
        n = 0;
      for (; n < e.length && t < this._regions.length;) {
        if (this._viewModel.getTrackedRange(this._foldingRangeDecorationIds[t])) {
          const r = e[n].start;
          for (; t < this._regions.length;) {
            const s = this._regions.getStartLineNumber(t) - 1;
            if (r >= s) this._regions.setCollapsed(t, r === s), t++;else break;
          }
        }
        n++;
      }
      for (; t < this._regions.length;) this._regions.setCollapsed(t, !1), t++;
      return !0;
    }
  };
function* X1m(e) {
  for (const t of AI.lexer(e, {
    gfm: !0
  })) t.type === "heading" && (yield {
    depth: t.depth,
    text: p6e({
      value: t.raw
    }).trim()
  });
}
dd(), I();
var xSa = class {
  constructor() {
    this.editorContributions = [];
  }
  registerEditorContribution(t, n) {
    this.editorContributions.push({
      id: t,
      ctor: n
    });
  }
  getEditorContributions() {
    return this.editorContributions.slice(0);
  }
};
xSa.INSTANCE = new xSa();
var ASa = xSa;
function Tj(e, t) {
  ASa.INSTANCE.registerEditorContribution(e, t);
}
var Nnn;
(e => {
  function t() {
    return ASa.INSTANCE.getEditorContributions();
  }
  e.getEditorContributions = t;
  function n(i) {
    return ASa.INSTANCE.getEditorContributions().filter(r => i.indexOf(r.id) >= 0);
  }
  e.getSomeEditorContributions = n;
})(Nnn || (Nnn = {})), ni(), dn(), sf(), Hr(), $i(), ut();
var cFe = class extends Ee {
  constructor(e) {
    super(), this._notebookEditor = e, this._foldingModel = null, this._localStore = this._register(new We()), this._register(this._notebookEditor.onMouseUp(t => {
      this.onMouseUp(t);
    })), this._register(this._notebookEditor.onDidChangeModel(() => {
      this._localStore.clear(), this._notebookEditor.hasModel() && (this._localStore.add(this._notebookEditor.onDidChangeCellState(t => {
        t.source.editStateChanged && t.cell.cellKind === eu.Markup && this._foldingModel?.recompute();
      })), this._foldingModel = new KZS(), this._localStore.add(this._foldingModel), this._foldingModel.attachViewModel(this._notebookEditor.getViewModel()), this._localStore.add(this._foldingModel.onDidFoldingRegionChanged(() => {
        this._updateEditorFoldingRanges();
      })));
    }));
  }
  saveViewState() {
    return this._foldingModel?.getMemento() || [];
  }
  restoreViewState(e) {
    this._foldingModel?.applyMemento(e || []), this._updateEditorFoldingRanges();
  }
  setFoldingStateDown(e, t, n) {
    const i = t === 2,
      r = this._foldingModel.getRegionAtLine(e + 1),
      s = [];
    if (r && (r.isCollapsed !== i && s.push(r), n > 1)) {
      const o = this._foldingModel.getRegionsInside(r, (a, c) => a.isCollapsed !== i && c < n);
      s.push(...o);
    }
    s.forEach(o => this._foldingModel.setCollapsed(o.regionIndex, t === 2)), this._updateEditorFoldingRanges();
  }
  setFoldingStateUp(e, t, n) {
    if (!this._foldingModel) return;
    this._foldingModel.getAllRegionsAtLine(e + 1, (r, s) => r.isCollapsed !== (t === 2) && s <= n).forEach(r => this._foldingModel.setCollapsed(r.regionIndex, t === 2)), this._updateEditorFoldingRanges();
  }
  _updateEditorFoldingRanges() {
    if (!this._foldingModel || !this._notebookEditor.hasModel()) return;
    const e = this._notebookEditor.getViewModel();
    e.updateFoldingRanges(this._foldingModel.regions);
    const t = e.getHiddenRanges();
    this._notebookEditor.setHiddenAreas(t);
  }
  onMouseUp(e) {
    if (!e.event.target || !this._notebookEditor.hasModel()) return;
    const t = this._notebookEditor.getViewModel(),
      n = e.event.target;
    if (n.classList.contains("codicon-notebook-collapsed") || n.classList.contains("codicon-notebook-expanded")) {
      if (!n.parentElement.classList.contains("notebook-folding-indicator")) return;
      const r = e.target,
        s = t.getCellIndex(r),
        o = t.getFoldingState(s);
      if (o === 0) return;
      this.setFoldingStateUp(s, o === 2 ? 1 : 2, 1), this._notebookEditor.focusElement(r);
    }
  }
  recompute() {
    this._foldingModel?.recompute();
  }
};
cFe.id = "workbench.notebook.foldingController", Tj(cFe.id, cFe);
var YZS = k(8047, null),
  Z1m = De(8048, "Unfold Cell"),
  Q1m = {
    args: [{
      isOptional: !0,
      name: "index",
      description: "The cell index",
      schema: {
        type: "object",
        required: ["index", "direction"],
        properties: {
          index: {
            type: "number"
          },
          direction: {
            type: "string",
            enum: ["up", "down"],
            default: "down"
          },
          levels: {
            type: "number",
            default: 1
          }
        }
      }
    }]
  };
Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.fold",
      title: De(8049, "Fold Cell"),
      category: Jz,
      keybinding: {
        when: he.and(dv, he.not(QP)),
        primary: Me.CtrlCmd | Me.Shift | ve.BracketLeft,
        mac: {
          primary: Me.CtrlCmd | Me.Alt | ve.BracketLeft,
          secondary: [ve.LeftArrow]
        },
        secondary: [ve.LeftArrow],
        weight: 200
      },
      metadata: {
        description: YZS,
        args: Q1m.args
      },
      precondition: IT,
      f1: !0
    });
  }
  async run(e, t) {
    const n = e.get(hn),
      i = zv(n.activeEditorPane);
    if (!i || !i.hasModel()) return;
    const r = t && t.levels || 1,
      s = t && t.direction === "up" ? "up" : "down";
    let o;
    if (t) o = t.index;else {
      const c = i.getActiveCell();
      if (!c) return;
      o = i.getCellIndex(c);
    }
    const a = i.getContribution(cFe.id);
    if (o !== void 0) {
      if ((o < 0 || o >= i.getLength() ? void 0 : i.cellAt(o))?.cellKind === eu.Code && s === "down") return;
      s === "up" ? a.setFoldingStateUp(o, 2, r) : a.setFoldingStateDown(o, 2, r);
      const l = i.getViewModel().getNearestVisibleCellIndexUpwards(o);
      i.focusElement(i.cellAt(l));
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.unfold",
      title: Z1m,
      category: Jz,
      keybinding: {
        when: he.and(dv, he.not(QP)),
        primary: Me.CtrlCmd | Me.Shift | ve.BracketRight,
        mac: {
          primary: Me.CtrlCmd | Me.Alt | ve.BracketRight,
          secondary: [ve.RightArrow]
        },
        secondary: [ve.RightArrow],
        weight: 200
      },
      metadata: {
        description: Z1m,
        args: Q1m.args
      },
      precondition: IT,
      f1: !0
    });
  }
  async run(e, t) {
    const n = e.get(hn),
      i = zv(n.activeEditorPane);
    if (!i) return;
    const r = t && t.levels || 1,
      s = t && t.direction === "up" ? "up" : "down";
    let o;
    if (t) o = t.index;else {
      const c = i.getActiveCell();
      if (!c) return;
      o = i.getCellIndex(c);
    }
    const a = i.getContribution(cFe.id);
    o !== void 0 && (s === "up" ? a.setFoldingStateUp(o, 1, r) : a.setFoldingStateDown(o, 1, r));
  }
}), Kg(), dd();
var XZS = class extends vt {
    constructor() {
      super({
        id: "notebook.section.runSingleCell",
        title: {
          ...De(8099, "Run Cell"),
          mnemonicTitle: k(8091, null)
        },
        shortTitle: k(8092, null),
        icon: Lnn,
        menu: [{
          id: Le.NotebookOutlineActionMenu,
          group: "inline",
          order: 1,
          when: he.and(e3.CellKind.isEqualTo(eu.Code), e3.OutlineElementTarget.isEqualTo(1), e3.CellHasChildren.toNegated(), e3.CellHasHeader.toNegated())
        }]
      });
    }
    async run(e, t) {
      gTr(t) && t.notebookEditor.executeNotebookCells([t.outlineEntry.cell]);
    }
  },
  ZZS = class extends vt {
    constructor() {
      super({
        id: "notebook.section.runCells",
        title: {
          ...De(8100, "Run Cells In Section"),
          mnemonicTitle: k(8093, null)
        },
        shortTitle: k(8094, null),
        icon: Lnn,
        menu: [{
          id: Le.NotebookStickyScrollContext,
          group: "notebookExecution",
          order: 1
        }, {
          id: Le.NotebookOutlineActionMenu,
          group: "inline",
          order: 1,
          when: he.and(e3.CellKind.isEqualTo(eu.Markup), e3.OutlineElementTarget.isEqualTo(1), e3.CellHasChildren, e3.CellHasHeader)
        }, {
          id: Le.NotebookCellTitle,
          order: 0,
          group: oct,
          when: qZS
        }]
      });
    }
    async run(e, t) {
      let n;
      if (gTr(t)) n = t.outlineEntry.cell;else if (eQS(t)) n = t.cell;else return;
      n.getEditState() === X_.Editing && t.notebookEditor.getContribution(cFe.id).recompute();
      const i = t.notebookEditor.getViewModel()?.getCellIndex(n);
      if (i === void 0) return;
      const r = t.notebookEditor.getViewModel()?.getFoldingStartIndex(i);
      if (r === void 0) return;
      const s = t.notebookEditor.getViewModel()?.getFoldedLength(r);
      if (s === void 0) return;
      const o = t.notebookEditor.getCellsInRange({
        start: r,
        end: r + s + 1
      });
      t.notebookEditor.executeNotebookCells(o);
    }
  },
  QZS = class extends vt {
    constructor() {
      super({
        id: "notebook.section.foldSection",
        title: {
          ...De(8101, "Fold Section"),
          mnemonicTitle: k(8095, null)
        },
        shortTitle: k(8096, null),
        menu: [{
          id: Le.NotebookOutlineActionMenu,
          group: "notebookFolding",
          order: 2,
          when: he.and(e3.CellKind.isEqualTo(eu.Markup), e3.OutlineElementTarget.isEqualTo(1), e3.CellHasChildren, e3.CellHasHeader, e3.CellFoldingState.isEqualTo(1))
        }]
      });
    }
    async run(e, t) {
      gTr(t) && this.toggleFoldRange(t.outlineEntry, t.notebookEditor);
    }
    toggleFoldRange(e, t) {
      const n = t.getContribution(cFe.id),
        i = e.index,
        r = e.level;
      n.setFoldingStateDown(i, 2, r);
    }
  },
  JZS = class extends vt {
    constructor() {
      super({
        id: "notebook.section.expandSection",
        title: {
          ...De(8102, "Expand Section"),
          mnemonicTitle: k(8097, null)
        },
        shortTitle: k(8098, null),
        menu: [{
          id: Le.NotebookOutlineActionMenu,
          group: "notebookFolding",
          order: 2,
          when: he.and(e3.CellKind.isEqualTo(eu.Markup), e3.OutlineElementTarget.isEqualTo(1), e3.CellHasChildren, e3.CellHasHeader, e3.CellFoldingState.isEqualTo(2))
        }]
      });
    }
    async run(e, t) {
      gTr(t) && this.toggleFoldRange(t.outlineEntry, t.notebookEditor);
    }
    toggleFoldRange(e, t) {
      const n = t.getContribution(cFe.id),
        i = e.index,
        r = e.level;
      n.setFoldingStateDown(i, 1, r);
    }
  };
function gTr(e) {
  return !!(e && e.notebookEditor && e.outlineEntry);
}
function eQS(e) {
  return !!(e && e.notebookEditor && e.cell);
}
Ye(XZS), Ye(ZZS), Ye(QZS), Ye(JZS), I(), Si(), we(), Qt(), ut(), Uu(), ni(), wi(), Sn(), dn(), tc(), Kg(), zw(), $i(), QS(), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.notebook.layout.configure",
      title: De(8075, "Customize Notebook Layout"),
      f1: !0,
      category: Jz,
      menu: [{
        id: Le.NotebookToolbar,
        group: "notebookLayout",
        when: he.equals("config.notebook.globalToolbar", !0),
        order: 1
      }]
    });
  }
  run(t) {
    t.get(sg).openSettings({
      jsonEditor: !1,
      query: "@tag:notebookLayout"
    });
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.notebook.layout.configure.editorTitle",
      title: De(8076, "Customize Notebook Layout"),
      f1: !1,
      category: Jz,
      menu: [{
        id: Le.NotebookEditorLayoutConfigure,
        group: "notebookLayout",
        when: IT,
        order: 1
      }]
    });
  }
  run(t) {
    t.get(sg).openSettings({
      jsonEditor: !1,
      query: "@tag:notebookLayout"
    });
  }
}), Fn.appendMenuItem(Le.EditorTitle, {
  submenu: Le.NotebookEditorLayoutConfigure,
  rememberDefaultAction: !1,
  title: De(8077, "Customize Notebook..."),
  icon: Oe.gear,
  group: "navigation",
  order: -1,
  when: IT
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.toggleLineNumbersFromEditorTitle",
      title: De(8078, "Toggle Notebook Line Numbers"),
      precondition: dv,
      menu: [{
        id: Le.NotebookEditorLayoutConfigure,
        group: "notebookLayoutDetails",
        order: 1,
        when: IT
      }],
      category: Jz,
      f1: !0,
      toggled: {
        condition: he.notEquals("config.notebook.lineNumbers", "off"),
        title: k(8068, null)
      }
    });
  }
  async run(t) {
    return t.get(Wn).executeCommand("notebook.toggleLineNumbers");
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.toggleCellToolbarPositionFromEditorTitle",
      title: De(8079, "Toggle Cell Toolbar Position"),
      menu: [{
        id: Le.NotebookEditorLayoutConfigure,
        group: "notebookLayoutDetails",
        order: 3
      }],
      category: Jz,
      f1: !1
    });
  }
  async run(t, ...n) {
    return t.get(Wn).executeCommand("notebook.toggleCellToolbarPosition", ...n);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "breadcrumbs.toggleFromEditorTitle",
      title: De(8080, "Toggle Breadcrumbs"),
      menu: [{
        id: Le.NotebookEditorLayoutConfigure,
        group: "notebookLayoutDetails",
        order: 2
      }],
      f1: !1
    });
  }
  async run(t) {
    return t.get(Wn).executeCommand("breadcrumbs.toggle");
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.saveMimeTypeOrder",
      title: De(8081, "Save Mimetype Display Order"),
      f1: !0,
      category: Jz,
      precondition: IT
    });
  }
  run(t) {
    const n = t.get(P_),
      i = new We(),
      r = i.add(t.get(Vs).createQuickPick());
    r.placeholder = k(8069, null), r.items = [{
      target: 2,
      label: k(8070, null)
    }, {
      target: 5,
      label: k(8071, null)
    }], i.add(r.onDidAccept(() => {
      const s = r.selectedItems[0]?.target;
      s !== void 0 && n.saveMimeDisplayOrder(s), r.dispose();
    })), i.add(r.onDidHide(() => i.dispose())), r.show();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.notebook.layout.webview.reset",
      title: De(8082, "Reset Notebook Webview"),
      f1: !1,
      category: Jz
    });
  }
  run(t, n) {
    const i = t.get(hn);
    if (n) {
      const r = Ae.revive(n),
        o = t.get(LH).listNotebookEditors().filter(a => a.hasModel() && a.textModel.uri.toString() === r.toString());
      for (const a of o) a.hasModel() && a.getInnerWebview()?.reload();
    } else {
      const r = zv(i.activeEditorPane);
      if (!r) return;
      r.getInnerWebview()?.reload();
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.action.toggleNotebookStickyScroll",
      title: {
        ...De(8083, "Toggle Notebook Sticky Scroll"),
        mnemonicTitle: k(8072, null)
      },
      category: Kn.View,
      toggled: {
        condition: he.equals("config.notebook.stickyScroll.enabled", !0),
        title: k(8073, null),
        mnemonicTitle: k(8074, null)
      },
      menu: [{
        id: Le.CommandPalette
      }, {
        id: Le.NotebookStickyScrollContext,
        group: "notebookView",
        order: 2
      }, {
        id: Le.NotebookToolbarContext,
        group: "notebookView",
        order: 2
      }]
    });
  }
  async run(t) {
    const n = t.get(qt),
      i = !n.getValue("notebook.stickyScroll.enabled");
    return n.updateValue("notebook.stickyScroll.enabled", i);
  }
}), I(), Hr(), E6(), Qt(), vf(), Acs(), wd(), El(), VT(), VD(), Gl(), ut(), ni(), Sn(), dn(), sf(), jc(), nt(), tr(), tc(), I(), ut(), we(), rr(), jl(), ni(), Sn(), Xn(), tc(), dd(), ZZ(), $i();
var J1m = class mtg extends vt {
  constructor() {
    super({
      id: mtg.ID,
      title: k(8084, null),
      precondition: void 0
    });
  }
  run(t, ...n) {
    RSa(t, !1, !1);
  }
};
J1m.ID = "notebook.action.indentUsingTabs";
var eTm = J1m,
  tTm = class gtg extends vt {
    constructor() {
      super({
        id: gtg.ID,
        title: k(8085, null),
        precondition: void 0
      });
    }
    run(t, ...n) {
      RSa(t, !0, !1);
    }
  };
tTm.ID = "notebook.action.indentUsingSpaces";
var nTm = tTm,
  iTm = class ftg extends vt {
    constructor() {
      super({
        id: ftg.ID,
        title: k(8086, null),
        precondition: void 0
      });
    }
    run(t, ...n) {
      RSa(t, !0, !0);
    }
  };
iTm.ID = "notebook.action.changeTabDisplaySize";
var rTm = iTm,
  sTm = class vtg extends vt {
    constructor() {
      super({
        id: vtg.ID,
        title: k(8087, null),
        precondition: void 0
      });
    }
    run(t, ...n) {
      lTm(t, !0);
    }
  };
sTm.ID = "notebook.action.convertIndentationToSpaces";
var oTm = sTm,
  aTm = class _tg extends vt {
    constructor() {
      super({
        id: _tg.ID,
        title: k(8088, null),
        precondition: void 0
      });
    }
    run(t, ...n) {
      lTm(t, !1);
    }
  };
aTm.ID = "notebook.action.convertIndentationToTabs";
var cTm = aTm;
function RSa(e, t, n) {
  const i = e.get(hn),
    r = e.get(qt),
    s = e.get(LH),
    o = e.get(Vs),
    a = i.activeEditorPane?.input;
  if (!Q3o(a) || !s.retrieveExistingWidgetFromURI(a.resource)?.value) return;
  const u = [1, 2, 3, 4, 5, 6, 7, 8].map(g => ({
      id: g.toString(),
      label: g.toString()
    })),
    h = r.getValue(Kr.cellEditorOptionsCustomizations),
    p = h["editor.insertSpaces"];
  delete h["editor.indentSize"], delete h["editor.tabSize"], delete h["editor.insertSpaces"], setTimeout(() => {
    o.pick(u, {
      placeHolder: k(8089, null)
    }).then(g => {
      if (g) {
        const f = parseInt(g.label, 10);
        n ? r.updateValue(Kr.cellEditorOptionsCustomizations, {
          ...h,
          "editor.tabSize": f,
          "editor.indentSize": f,
          "editor.insertSpaces": p
        }) : r.updateValue(Kr.cellEditorOptionsCustomizations, {
          ...h,
          "editor.tabSize": f,
          "editor.indentSize": f,
          "editor.insertSpaces": t
        });
      }
    });
  }, 50);
}
function lTm(e, t) {
  const n = e.get(hn),
    i = e.get(qt),
    r = e.get(Gn),
    s = e.get(wc),
    o = e.get(LH),
    a = e.get(wL),
    c = n.activeEditorPane?.input;
  if (!Q3o(c)) return;
  const u = o.retrieveExistingWidgetFromURI(c.resource)?.value?.textModel;
  if (!u) return;
  const h = new We();
  try {
    Promise.all(u.cells.map(async p => {
      const g = await s.createModelReference(p.uri);
      h.add(g);
      const f = g.object.textEditorModel,
        v = p.textModel?.getOptions();
      if (!v) return;
      const b = tQS(f, v.tabSize, t);
      a.apply(b, {
        label: k(8090, null),
        code: "undoredo.convertIndentation"
      });
    })).then(() => {
      const p = i.getValue(Kr.cellEditorOptionsCustomizations),
        g = p["editor.indentSize"],
        f = p["editor.tabSize"];
      delete p["editor.indentSize"], delete p["editor.tabSize"], delete p["editor.insertSpaces"], i.updateValue(Kr.cellEditorOptionsCustomizations, {
        ...p,
        "editor.tabSize": f,
        "editor.indentSize": g,
        "editor.insertSpaces": t
      }), h.dispose();
    });
  } catch {
    r.error("Failed to convert indentation to spaces for notebook cells.");
  }
}
function tQS(e, t, n) {
  if (e.getLineCount() === 1 && e.getLineMaxColumn(1) === 1) return [];
  let i = "";
  for (let o = 0; o < t; o++) i += " ";
  const r = new RegExp(i, "gi"),
    s = [];
  for (let o = 1, a = e.getLineCount(); o <= a; o++) {
    let c = e.getLineFirstNonWhitespaceColumn(o);
    if (c === 0 && (c = e.getLineMaxColumn(o)), c === 1) continue;
    const l = new _t(o, 1, o, c),
      u = e.getValueInRange(l),
      h = n ? u.replace(/\t/ig, i) : u.replace(r, "	");
    s.push(new zM(e.uri, {
      range: l,
      text: h
    }));
  }
  return s;
}
Ye(nTm), Ye(eTm), Ye(rTm), Ye(oTm), Ye(cTm), Kg(), dd(), $i(), E2e();
var nQS = "notebook.clearAllCellsOutputs",
  iQS = "notebook.cell.edit",
  rQS = "notebook.cell.delete",
  sQS = "notebook.cell.clearOutputs",
  uTm = "notebook.selectIndentation",
  oQS = "notebook.commentSelectedCells";
Ye(class extends JR {
  constructor() {
    super({
      id: iQS,
      title: k(8001, null),
      keybinding: {
        when: he.and(R9, he.not(QP), mn.hoverFocused.toNegated(), gYn.toNegated()),
        primary: ve.Enter,
        weight: 200
      },
      menu: {
        id: Le.NotebookCellTitle,
        when: he.and(Zx.isEqualTo(!0), NQ.isEqualTo("markup"), fYn.toNegated(), eie),
        order: 1,
        group: oct
      },
      icon: CZS
    });
  }
  async runWithContext(t, n) {
    n.notebookEditor.hasModel() && (await n.notebookEditor.focusNotebookCell(n.cell, "editor"));
  }
});
var dTm = he.and(dv, VU);
Ye(class extends JR {
  constructor() {
    super({
      id: nBo,
      title: k(8002, null),
      menu: {
        id: Le.NotebookCellTitle,
        when: he.and(NQ.isEqualTo("markup"), fYn, eie),
        order: 4,
        group: oct
      },
      icon: TZS,
      keybinding: [{
        when: he.and(dTm, mn.hoverVisible.toNegated(), mn.hasNonEmptySelection.toNegated(), mn.hasMultipleSelections.toNegated()),
        primary: ve.Escape,
        weight: v7 - 5
      }, {
        when: he.and(dv, OGe),
        primary: ve.Escape,
        weight: 205
      }, {
        when: he.and(dTm, NQ.isEqualTo("markup")),
        primary: Me.WinCtrl | ve.Enter,
        win: {
          primary: Me.CtrlCmd | Me.Alt | ve.Enter
        },
        weight: v7 - 5
      }]
    });
  }
  async runWithContext(t, n) {
    n.cell.cellKind === eu.Markup && n.cell.updateEditState(X_.Preview, nBo), await n.notebookEditor.focusNotebookCell(n.cell, "container", {
      skipReveal: !0
    });
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: rQS,
      title: k(8003, null),
      keybinding: {
        primary: ve.Delete,
        mac: {
          primary: Me.CtrlCmd | ve.Backspace
        },
        when: he.and(dv, he.not(QP), gYn.toNegated()),
        weight: 200
      },
      menu: [{
        id: Le.NotebookCellDelete,
        when: Zx,
        group: oct
      }, {
        id: Le.InteractiveCellDelete,
        group: oct
      }],
      icon: wZS
    });
  }
  async runWithContext(t, n) {
    if (!n.notebookEditor.hasModel()) return;
    let i;
    const s = t.get(ET).getCellExecution(n.cell.uri)?.state,
      o = t.get(qt);
    if (s === R1.Executing && o.getValue(Kr.confirmDeleteRunningCell)) {
      const a = t.get(Mc),
        c = k(8004, null);
      i = await a.confirm({
        type: "question",
        message: k(8005, null),
        primaryButton: c,
        checkbox: {
          label: k(8006, null)
        }
      });
    } else i = {
      confirmed: !0
    };
    i.confirmed && (i.checkboxChecked === !0 && (await o.updateValue(Kr.confirmDeleteRunningCell, !1)), lZS(n.notebookEditor, n.cell));
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: sQS,
      title: k(8007, null),
      menu: [{
        id: Le.NotebookCellTitle,
        when: he.and(NQ.isEqualTo("code"), R1m, BGe, Zx, eie, mSa.toNegated()),
        order: 6,
        group: iZS
      }, {
        id: Le.NotebookOutputToolbar,
        when: he.and(BGe, Zx, eie, E1m, mSa)
      }],
      keybinding: {
        when: he.and(dv, he.not(QP), BGe, Zx, eie),
        primary: Me.Alt | ve.Delete,
        weight: 200
      },
      icon: xZS
    });
  }
  async runWithContext(t, n) {
    const i = t.get(ET),
      r = n.notebookEditor;
    if (!r.hasModel() || !r.textModel.length) return;
    const s = n.cell,
      o = r.textModel.cells.indexOf(s.model);
    if (o < 0) return;
    const a = !r.isReadOnly;
    r.textModel.applyEdits([{
      editType: 2,
      index: o,
      outputs: []
    }], !0, void 0, () => {}, void 0, a), i.getCellExecution(n.cell.uri)?.state !== R1.Executing && n.notebookEditor.textModel.applyEdits([{
      editType: 9,
      index: o,
      internalMetadata: {
        runStartTime: null,
        runStartTimeAdjustment: null,
        runEndTime: null,
        executionOrder: null,
        lastRunSuccess: null
      }
    }], !0, void 0, () => {}, void 0, a);
  }
}), Ye(class extends Y4 {
  constructor() {
    super({
      id: nQS,
      title: k(8008, null),
      precondition: A1m,
      menu: [{
        id: Le.EditorTitle,
        when: he.and(IT, he.notEquals("config.notebook.globalToolbar", !0)),
        group: "navigation",
        order: 0
      }, {
        id: Le.NotebookToolbar,
        when: he.and(R1m, he.equals("config.notebook.globalToolbar", !0)),
        group: "navigation/execute",
        order: 10
      }]
    });
  }
  async runWithContext(t, n) {
    const i = t.get(ET),
      r = n.notebookEditor;
    if (!r.hasModel() || !r.textModel.length) return;
    const s = !r.isReadOnly;
    r.textModel.applyEdits(r.textModel.cells.map((c, l) => ({
      editType: 2,
      index: l,
      outputs: []
    })), !0, void 0, () => {}, void 0, s);
    const o = r.textModel.cells.map((c, l) => {
      if (i.getCellExecution(c.uri)?.state !== R1.Executing) return {
        editType: 9,
        index: l,
        internalMetadata: {
          runStartTime: null,
          runStartTimeAdjustment: null,
          runEndTime: null,
          executionOrder: null,
          lastRunSuccess: null
        }
      };
    }).filter(c => !!c);
    o.length && n.notebookEditor.textModel.applyEdits(o, !0, void 0, () => {}, void 0, s), r.getContribution("notebook.inlineVariablesController")?.clearNotebookInlineDecorations();
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: tBo,
      title: k(8009, null),
      keybinding: {
        weight: 200,
        primary: Js(Me.CtrlCmd | ve.KeyK, ve.KeyM),
        when: he.and(dv, Zx, eie)
      },
      metadata: {
        description: k(8010, null),
        args: [{
          name: "range",
          description: "The cell range",
          schema: {
            type: "object",
            required: ["start", "end"],
            properties: {
              start: {
                type: "number"
              },
              end: {
                type: "number"
              }
            }
          }
        }, {
          name: "language",
          description: "The target cell language",
          schema: {
            type: "string"
          }
        }]
      }
    });
  }
  getCellContextFromArgs(t, n, ...i) {
    if (!n || typeof n.start != "number" || typeof n.end != "number" || n.start >= n.end) return;
    const r = i.length && typeof i[0] == "string" ? i[0] : void 0,
      s = this.getEditorContextFromArgsOrActive(t);
    if (!(!s || !s.notebookEditor.hasModel() || n.start >= s.notebookEditor.getLength())) return {
      notebookEditor: s.notebookEditor,
      cell: s.notebookEditor.cellAt(n.start),
      language: r
    };
  }
  async runWithContext(t, n) {
    n.language ? await this.setLanguage(n, n.language) : await this.showLanguagePicker(t, n);
  }
  async showLanguagePicker(t, n) {
    const i = [],
      r = [],
      s = t.get(gc),
      o = t.get(yc),
      a = t.get(Vs),
      c = t.get(Ape),
      l = t.get(ZF);
    let u = n.notebookEditor.activeKernel?.supportedLanguages;
    if (!u) {
      const y = l.getMatchingKernel(n.notebookEditor.textModel).all.flatMap(w => w.supportedLanguages);
      u = y.length > 0 ? y : s.getRegisteredLanguageIds();
    }
    new Set([...u, "markdown"]).forEach(b => {
      let y;
      (n.cell.cellKind === eu.Markup ? b === "markdown" : b === n.cell.language) ? y = k(8011, null, b) : y = k(8012, null, b);
      const w = s.getLanguageName(b);
      if (!w) return;
      const E = {
        label: w,
        iconClasses: w1(o, s, this.getFakeResource(w, s)),
        description: y,
        languageId: b
      };
      b === "markdown" || b === n.cell.language ? i.push(E) : r.push(E);
    }), r.sort((b, y) => b.description.localeCompare(y.description));
    const p = {
        label: k(8013, null)
      },
      g = [p, {
        type: "separator",
        label: k(8014, null)
      }, ...i, {
        type: "separator"
      }, ...r],
      f = await a.pick(g, {
        placeHolder: k(8015, null)
      }),
      v = f === p ? await c.detectLanguage(n.cell.uri) : f?.languageId;
    v && (await this.setLanguage(n, v));
  }
  async setLanguage(t, n) {
    await hTm(n, t);
  }
  getFakeResource(t, n) {
    let i;
    const r = n.getLanguageIdByLanguageName(t);
    if (r) {
      const s = n.getExtensions(r);
      if (s.length) i = Ae.file(s[0]);else {
        const o = n.getFilenames(r);
        o.length && (i = Ae.file(o[0]));
      }
    }
    return i;
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: Bar,
      title: De(8023, "Accept Detected Language for Cell"),
      f1: !0,
      precondition: he.and(Zx, eie),
      keybinding: {
        primary: ve.KeyD | Me.Alt | Me.Shift,
        weight: 200
      }
    });
  }
  async runWithContext(t, n) {
    const i = t.get(Ape),
      r = t.get(pi),
      a = [...(t.get(ZF).getSelectedOrSuggestedKernel(n.notebookEditor.textModel)?.supportedLanguages ?? [])];
    a.push("markdown");
    const c = await i.detectLanguage(n.cell.uri, a);
    c ? hTm(c, n) : r.warn(k(8016, null));
  }
});
async function hTm(e, t) {
  if (e === "markdown" && t.cell?.language !== "markdown") {
    const n = t.notebookEditor.getCellIndex(t.cell);
    await hTr(eu.Markup, {
      cell: t.cell,
      notebookEditor: t.notebookEditor,
      ui: !0
    }, "markdown", ab.markdown);
    const i = t.notebookEditor.cellAt(n);
    i && (await t.notebookEditor.focusNotebookCell(i, "editor"));
  } else if (e !== "markdown" && t.cell?.cellKind === eu.Markup) await hTr(eu.Code, {
    cell: t.cell,
    notebookEditor: t.notebookEditor,
    ui: !0
  }, e);else {
    const n = t.notebookEditor.textModel.cells.indexOf(t.cell.model);
    t.notebookEditor.textModel.applyEdits([{
      editType: 4,
      index: n,
      language: e
    }], !0, void 0, () => {}, void 0, !t.notebookEditor.isReadOnly);
  }
}