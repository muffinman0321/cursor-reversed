var cik = 200,
  nXn = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this._notebookViewModel = e, this._cell = t, this._executionStateService = n, this._notebookService = i, this._configurationService = r, this._currentItemIds = [], this._deferredUpdate = this._register(new on()), this._isVerbose = this._configurationService.getValue(Kr.cellExecutionTimeVerbosity) === "verbose", this._scheduler = this._register(new sc(() => this._update(), nXn.UPDATE_INTERVAL)), this._update(), this._register(this._cell.model.onDidChangeInternalMetadata(() => this._update())), this._register(this._configurationService.onDidChangeConfiguration(s => {
        s.affectsConfiguration(Kr.cellExecutionTimeVerbosity) && (this._isVerbose = this._configurationService.getValue(Kr.cellExecutionTimeVerbosity) === "verbose", this._update());
      }));
    }
    async _update() {
      let e;
      const t = this._executionStateService.getCellExecution(this._cell.uri),
        n = t?.state,
        i = this._cell.internalMetadata.runStartTime,
        r = this._cell.internalMetadata.runStartTimeAdjustment ?? 0,
        s = this._cell.internalMetadata.runEndTime;
      if (t?.didPause) e = void 0;else if (n === R1.Executing) typeof i == "number" && (e = this._getTimeItem(i, Date.now(), r), this._scheduler.schedule());else if (!n && typeof i == "number" && typeof s == "number") {
        const a = Date.now() - i + r,
          c = s - i,
          l = this._cell.internalMetadata.renderDuration ?? {};
        e = this._getTimeItem(i, s, void 0, {
          timerDuration: a,
          executionDuration: c,
          renderDuration: l
        });
      }
      const o = e ? [e] : [];
      !o.length && t ? this._deferredUpdate.value || (this._deferredUpdate.value = nl(() => {
        this._deferredUpdate.clear(), this._currentItemIds = this._notebookViewModel.deltaCellStatusBarItems(this._currentItemIds, [{
          handle: this._cell.handle,
          items: o
        }]);
      }, cik)) : (this._deferredUpdate.clear(), this._currentItemIds = this._notebookViewModel.deltaCellStatusBarItems(this._currentItemIds, [{
        handle: this._cell.handle,
        items: o
      }]));
    }
    _getTimeItem(e, t, n = 0, i) {
      const r = t - e + n;
      let s;
      const o = new Date(t).toLocaleTimeString(nw);
      if (i) {
        const {
          renderDuration: c,
          executionDuration: l,
          timerDuration: u
        } = i;
        let h = "";
        for (const p in c) {
          const g = this._notebookService.getRendererInfo(p),
            f = encodeURIComponent(JSON.stringify({
              extensionId: g?.extensionId.value ?? "",
              issueBody: `Auto-generated text from notebook cell performance. The duration for the renderer, ${g?.displayName ?? p}, is slower than expected.
Execution Time: ${iMt(l)}
Renderer Duration: ${iMt(c[p])}
`
            }));
          h += `- [${g?.displayName ?? p}](command:workbench.action.openIssueReporter?${f}) ${iMt(c[p])}
`;
        }
        h += `
*${k(7891, null)}*
`, s = {
          value: k(7892, null, o, iMt(l), iMt(u - l), h),
          isTrusted: !0
        };
      }
      return {
        text: this._isVerbose ? k(7893, null, o, iMt(r, !1)) : iMt(r, !1),
        alignment: 1,
        priority: Number.MAX_SAFE_INTEGER - 5,
        tooltip: s
      };
    }
    dispose() {
      super.dispose(), this._notebookViewModel.deltaCellStatusBarItems(this._currentItemIds, [{
        handle: this._cell.handle,
        items: []
      }]);
    }
  };
nXn.UPDATE_INTERVAL = 100, nXn = re([C(2, ET), C(3, P_), C(4, qt)], nXn), I(), ut(), we(), hi(), Ih(), Sn(), nt(), Xn(), ms(), Kg(), dd(), $i(), M1(), Gc(), Ct();
var eCa = class {
  constructor(e, t, n, i, r) {
    const s = new We();
    this.dispose = s.dispose.bind(s);
    const o = () => {
      s.clear(), n.selectKernelForNotebook(t, e);
    };
    s.add(e.onDidChangeContent(a => {
      for (const c of a.rawEvents) switch (c.kind) {
        case xf.ChangeCellContent:
        case xf.ModelChange:
        case xf.Move:
        case xf.ChangeCellLanguage:
          r.trace("IMPLICIT kernel selection because of change event", c.kind), o();
          break;
      }
    })), s.add(i.hoverProvider.register({
      scheme: ft.vscodeNotebookCell,
      pattern: e.uri.path
    }, {
      provideHover() {
        r.trace("IMPLICIT kernel selection because of hover"), o();
      }
    }));
  }
};
eCa = re([C(2, ZF), C(3, sl), C(4, Gn)], eCa);
var tCa = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._editorService = e, this._statusbarService = t, this._notebookKernelService = n, this._instantiationService = i, this._editorDisposables = this._register(new We()), this._kernelInfoElement = this._register(new We()), this._register(this._editorService.onDidActiveEditorChange(() => this._updateStatusbar())), this._updateStatusbar();
  }
  _updateStatusbar() {
    this._editorDisposables.clear();
    const e = zv(this._editorService.activeEditorPane);
    if (!e) {
      this._kernelInfoElement.clear();
      return;
    }
    const t = () => {
      if (e.notebookOptions.getDisplayOptions().globalToolbar) {
        this._kernelInfoElement.clear();
        return;
      }
      const n = e.textModel;
      n ? this._showKernelStatus(n) : this._kernelInfoElement.clear();
    };
    this._editorDisposables.add(this._notebookKernelService.onDidAddKernel(t)), this._editorDisposables.add(this._notebookKernelService.onDidChangeSelectedNotebooks(t)), this._editorDisposables.add(this._notebookKernelService.onDidChangeNotebookAffinity(t)), this._editorDisposables.add(e.onDidChangeModel(t)), this._editorDisposables.add(e.notebookOptions.onDidChangeOptions(t)), t();
  }
  _showKernelStatus(e) {
    this._kernelInfoElement.clear();
    const {
        selected: t,
        suggestions: n,
        all: i
      } = this._notebookKernelService.getMatchingKernel(e),
      r = (n.length === 1 ? n[0] : void 0) ?? i.length === 1 ? i[0] : void 0;
    let s = !1;
    if (i.length !== 0) if (t || r) {
      let o = t;
      o || (o = r, s = !0, this._kernelInfoElement.add(this._instantiationService.createInstance(eCa, e, o)));
      const a = o.description ?? o.detail ?? o.label;
      this._kernelInfoElement.add(this._statusbarService.addEntry({
        name: k(7903, null),
        text: `$(notebook-kernel-select) ${o.label}`,
        ariaLabel: o.label,
        tooltip: s ? k(7904, null, a) : a,
        command: lxe
      }, lxe, 1, 10)), this._kernelInfoElement.add(o.onDidChange(() => this._showKernelStatus(e)));
    } else this._kernelInfoElement.add(this._statusbarService.addEntry({
      name: k(7905, null),
      text: k(7906, null),
      ariaLabel: k(7907, null),
      command: lxe,
      kind: "prominent"
    }, lxe, 1, 10));
  }
};
tCa = re([C(0, hn), C(1, CS), C(2, ZF), C(3, wt)], tCa);
var nCa = class extends Ee {
  constructor(e, t) {
    super(), this._editorService = e, this._statusbarService = t, this._itemDisposables = this._register(new We()), this._accessor = this._register(new on()), this._register(this._editorService.onDidActiveEditorChange(() => this._update())), this._update();
  }
  _update() {
    this._itemDisposables.clear();
    const e = zv(this._editorService.activeEditorPane);
    e ? (this._itemDisposables.add(e.onDidChangeSelection(() => this._show(e))), this._itemDisposables.add(e.onDidChangeActiveCell(() => this._show(e))), this._show(e)) : this._accessor.clear();
  }
  _show(e) {
    if (!e.hasModel()) {
      this._accessor.clear();
      return;
    }
    const t = this._getSelectionsText(e);
    if (!t) {
      this._accessor.clear();
      return;
    }
    const n = {
      name: k(7908, null),
      text: t,
      ariaLabel: t,
      command: qIm
    };
    this._accessor.value ? this._accessor.value.update(n) : this._accessor.value = this._statusbarService.addEntry(n, "notebook.activeCellStatus", 1, 100);
  }
  _getSelectionsText(e) {
    if (!e.hasModel()) return;
    const t = e.getActiveCell();
    if (!t) return;
    const n = e.getCellIndex(t) + 1,
      i = e.getSelections().reduce((s, o) => s + (o.end - o.start), 0),
      r = e.getLength();
    return i > 1 ? k(7909, null, n, i) : k(7910, null, n, r);
  }
};
nCa = re([C(0, hn), C(1, CS)], nCa);
var yEr = class extends Ee {
  constructor(e, t, n) {
    super(), this._editorService = e, this._statusbarService = t, this._configurationService = n, this._itemDisposables = this._register(new We()), this._accessor = this._register(new on()), this._register(this._editorService.onDidActiveEditorChange(() => this._update())), this._register(this._configurationService.onDidChangeConfiguration(i => {
      (i.affectsConfiguration("editor") || i.affectsConfiguration("notebook")) && this._update();
    })), this._update();
  }
  _update() {
    this._itemDisposables.clear();
    const e = zv(this._editorService.activeEditorPane);
    e ? (this._show(e), this._itemDisposables.add(e.onDidChangeSelection(() => {
      this._accessor.clear(), this._show(e);
    }))) : this._accessor.clear();
  }
  _show(e) {
    if (!e.hasModel()) {
      this._accessor.clear();
      return;
    }
    const t = e.getActiveCell()?.textModel?.getOptions();
    if (!t) {
      this._accessor.clear();
      return;
    }
    const n = e.notebookOptions.getDisplayOptions().editorOptionsCustomizations,
      i = n?.["editor.indentSize"] ?? t?.indentSize,
      r = n?.["editor.insertSpaces"] ?? t?.insertSpaces,
      s = n?.["editor.tabSize"] ?? t?.tabSize,
      o = typeof i == "number" ? i : s,
      c = r ? `Spaces: ${o}` : `Tab Size: ${o}`;
    if (!c) {
      this._accessor.clear();
      return;
    }
    const l = {
      name: k(7911, null),
      text: c,
      ariaLabel: c,
      tooltip: k(7912, null),
      command: uTm
    };
    this._accessor.value ? this._accessor.value.update(l) : this._accessor.value = this._statusbarService.addEntry(l, "notebook.status.indentation", 1, 100.4);
  }
};
yEr.ID = "selectNotebookIndentation", yEr = re([C(0, hn), C(1, CS), C(2, qt)], yEr);
var iXn = class extends Ee {
  constructor(e) {
    super(), this.editorGroupService = e;
    for (const t of e.parts) this.createNotebookStatus(t);
    this._register(e.onDidCreateAuxiliaryEditorPart(t => this.createNotebookStatus(t)));
  }
  createNotebookStatus(e) {
    const t = new We();
    It.once(e.onWillDispose)(() => t.dispose());
    const n = this.editorGroupService.getScopedInstantiationService(e);
    t.add(n.createInstance(tCa)), t.add(n.createInstance(nCa)), t.add(n.createInstance(yEr));
  }
};
iXn.ID = "notebook.contrib.editorStatus", iXn = re([C(0, ys)], iXn), ls(iXn.ID, iXn, ds.AfterRestored), I(), we(), ms(), dd(), $i(), Kg(), Cc();
var rXn = class extends Ee {
  constructor(e) {
    super(), this._editorService = e;
    const t = 105;
    this._register(T9e.addImplementation(t, "notebook-undo-redo", () => {
      const n = zv(this._editorService.activeEditorPane),
        i = n?.getViewModel();
      return n && n.hasModel() && i ? i.undo().then(r => {
        if (r?.length) {
          for (let s = 0; s < n.getLength(); s++) {
            const o = n.cellAt(s);
            o.cellKind === eu.Markup && r.find(a => a.fragment === o.model.uri.fragment) && o.updateEditState(X_.Editing, "undo");
          }
          n?.setOptions({
            cellOptions: {
              resource: r[0]
            },
            preserveFocus: !0
          });
        }
      }) : !1;
    })), this._register(E9e.addImplementation(t, "notebook-undo-redo", () => {
      const n = zv(this._editorService.activeEditorPane),
        i = n?.getViewModel();
      return n && n.hasModel() && i ? i.redo().then(r => {
        if (r?.length) {
          for (let s = 0; s < n.getLength(); s++) {
            const o = n.cellAt(s);
            o.cellKind === eu.Markup && r.find(a => a.fragment === o.model.uri.fragment) && o.updateEditState(X_.Editing, "redo");
          }
          n?.setOptions({
            cellOptions: {
              resource: r[0]
            },
            preserveFocus: !0
          });
        }
      }) : !1;
    }));
  }
};
rXn.ID = "workbench.contrib.notebookUndoRedo", rXn = re([C(0, hn)], rXn), ls(rXn.ID, rXn, ds.BlockRestore), I(), Hr(), E6(), ut(), ni(), dn(), sf(), Kg(), dd(), tr(), wd(), Sn();
var lik = "notebook.cell.moveUp",
  uik = "notebook.cell.moveDown",
  dik = "notebook.cell.copyUp",
  hik = "notebook.cell.copyDown";
Ye(class extends JR {
  constructor() {
    super({
      id: lik,
      title: De(7864, "Move Cell Up"),
      icon: EZS,
      keybinding: {
        primary: Me.Alt | ve.UpArrow,
        when: he.and(dv, VU.toNegated()),
        weight: 200
      },
      menu: {
        id: Le.NotebookCellTitle,
        when: he.equals("config.notebook.dragAndDropEnabled", !1),
        group: "3_edit",
        order: 14
      }
    });
  }
  async runWithContext(e, t) {
    return P1m(t, "up");
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: uik,
      title: De(7865, "Move Cell Down"),
      icon: IZS,
      keybinding: {
        primary: Me.Alt | ve.DownArrow,
        when: he.and(dv, VU.toNegated()),
        weight: 200
      },
      menu: {
        id: Le.NotebookCellTitle,
        when: he.equals("config.notebook.dragAndDropEnabled", !1),
        group: "3_edit",
        order: 14
      }
    });
  }
  async runWithContext(e, t) {
    return P1m(t, "down");
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: dik,
      title: De(7866, "Copy Cell Up"),
      keybinding: {
        primary: Me.Alt | Me.Shift | ve.UpArrow,
        when: he.and(dv, VU.toNegated()),
        weight: 200
      }
    });
  }
  async runWithContext(e, t) {
    return L1m(t, "up");
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: hik,
      title: De(7867, "Copy Cell Down"),
      keybinding: {
        primary: Me.Alt | Me.Shift | ve.DownArrow,
        when: he.and(dv, VU.toNegated()),
        weight: 200
      },
      menu: {
        id: Le.NotebookCellTitle,
        when: he.and(dv, Zx, eie),
        group: "3_edit",
        order: 13
      }
    });
  }
  async runWithContext(e, t) {
    return L1m(t, "down");
  }
});
var pik = "notebook.cell.split",
  mik = "notebook.cell.joinSelected",
  gik = "notebook.cell.joinAbove",
  fik = "notebook.cell.joinBelow";
Ye(class extends JR {
  constructor() {
    super({
      id: pik,
      title: De(7868, "Split Cell"),
      menu: {
        id: Le.NotebookCellTitle,
        when: he.and(Zx, eie, cTr.toNegated()),
        order: 5,
        group: oct
      },
      icon: AZS,
      keybinding: {
        when: he.and(dv, Zx, eie, mn.editorTextFocus),
        primary: Js(Pd, Me.CtrlCmd | Me.Shift | ve.Backslash),
        mac: {
          primary: Js(Th, Me.CtrlCmd | Me.Shift | ve.Backslash)
        },
        weight: 200
      }
    });
  }
  async runWithContext(e, t) {
    if (t.notebookEditor.isReadOnly) return;
    const n = e.get(wL),
      i = t.cell,
      r = t.notebookEditor.getCellIndex(i),
      s = i.focusMode === Qw.Container ? [{
        lineNumber: 1,
        column: 1
      }] : i.getSelectionsStartPosition();
    if (s && s.length > 0) {
      if (await i.resolveTextModel(), !i.hasModel()) return;
      const o = pZS(i, s);
      if (o) {
        const a = i.language,
          c = i.cellKind,
          l = i.mime,
          u = await i.resolveTextModel();
        await n.apply([new zM(i.uri, {
          range: u.getFullModelRange(),
          text: o[0]
        }), new Ype(t.notebookEditor.textModel.uri, {
          editType: 1,
          index: r + 1,
          count: 0,
          cells: o.slice(1).map(h => ({
            cellKind: c,
            language: a,
            mime: l,
            source: h,
            outputs: [],
            metadata: {}
          }))
        })], {
          quotableLabel: "Split Notebook Cell"
        }), t.notebookEditor.cellAt(r + 1)?.updateEditState(i.getEditState(), "splitCell");
      }
    }
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: gik,
      title: De(7869, "Join With Previous Cell"),
      keybinding: {
        when: dv,
        primary: Me.WinCtrl | Me.Alt | Me.Shift | ve.KeyJ,
        weight: 200
      },
      menu: {
        id: Le.NotebookCellTitle,
        when: he.and(dv, Zx),
        group: "3_edit",
        order: 10
      }
    });
  }
  async runWithContext(e, t) {
    const n = e.get(wL);
    return O1m(n, t, "above");
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: fik,
      title: De(7870, "Join With Next Cell"),
      keybinding: {
        when: dv,
        primary: Me.WinCtrl | Me.Alt | ve.KeyJ,
        weight: 200
      },
      menu: {
        id: Le.NotebookCellTitle,
        when: he.and(dv, Zx),
        group: "3_edit",
        order: 11
      }
    });
  }
  async runWithContext(e, t) {
    const n = e.get(wL);
    return O1m(n, t, "below");
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: mik,
      title: De(7871, "Join Selected Cells"),
      menu: {
        id: Le.NotebookCellTitle,
        when: he.and(dv, Zx),
        group: "3_edit",
        order: 12
      }
    });
  }
  async runWithContext(e, t) {
    const n = e.get(wL),
      i = e.get(pi);
    return uZS(n, i, t);
  }
});
var vik = "notebook.cell.changeToCode",
  _ik = "notebook.cell.changeToMarkdown";
Ye(class extends _7 {
  constructor() {
    super({
      id: vik,
      title: De(7872, "Change Cell to Code"),
      keybinding: {
        when: he.and(dv, he.not(QP), OGe.toNegated()),
        primary: ve.KeyY,
        weight: 200
      },
      precondition: he.and(IT, NQ.isEqualTo("markup")),
      menu: {
        id: Le.NotebookCellTitle,
        when: he.and(dv, Zx, eie, NQ.isEqualTo("markup")),
        group: "3_edit"
      }
    });
  }
  async runWithContext(t, n) {
    await hTr(eu.Code, n);
  }
}), Ye(class extends _7 {
  constructor() {
    super({
      id: _ik,
      title: De(7873, "Change Cell to Markdown"),
      keybinding: {
        when: he.and(dv, he.not(QP), OGe.toNegated()),
        primary: ve.KeyM,
        weight: 200
      },
      precondition: he.and(IT, NQ.isEqualTo("code")),
      menu: {
        id: Le.NotebookCellTitle,
        when: he.and(dv, Zx, eie, NQ.isEqualTo("code")),
        group: "3_edit"
      }
    });
  }
  async runWithContext(t, n) {
    await hTr(eu.Markup, n, "markdown", ab.markdown);
  }
});
var bik = "notebook.cell.collapseCellInput",
  yik = "notebook.cell.collapseCellOutput",
  Sik = "notebook.cell.collapseAllCellInputs",
  kik = "notebook.cell.expandAllCellInputs",
  wik = "notebook.cell.collapseAllCellOutputs",
  Cik = "notebook.cell.expandAllCellOutputs",
  Tik = "notebook.cell.toggleOutputs",
  Eik = "notebook.cell.toggleOutputScrolling";
Ye(class extends _7 {
  constructor() {
    super({
      id: bik,
      title: De(7874, "Collapse Cell Input"),
      keybinding: {
        when: he.and(R9, cTr.toNegated(), VU.toNegated()),
        primary: Js(Pd, Me.CtrlCmd | ve.KeyC),
        mac: {
          primary: Js(Th, Me.CtrlCmd | ve.KeyC)
        },
        weight: 200
      }
    });
  }
  parseArgs(t, ...n) {
    return act(t, ...n);
  }
  async runWithContext(t, n) {
    n.ui ? n.cell.isInputCollapsed = !0 : n.selectedCells.forEach(i => i.isInputCollapsed = !0);
  }
}), Ye(class extends _7 {
  constructor() {
    super({
      id: Far,
      title: De(7875, "Expand Cell Input"),
      keybinding: {
        when: he.and(R9, cTr),
        primary: Js(Pd, Me.CtrlCmd | ve.KeyC),
        mac: {
          primary: Js(Th, Me.CtrlCmd | ve.KeyC)
        },
        weight: 200
      }
    });
  }
  parseArgs(t, ...n) {
    return act(t, ...n);
  }
  async runWithContext(t, n) {
    n.ui ? n.cell.isInputCollapsed = !1 : n.selectedCells.forEach(i => i.isInputCollapsed = !1);
  }
}), Ye(class extends _7 {
  constructor() {
    super({
      id: yik,
      title: De(7876, "Collapse Cell Output"),
      keybinding: {
        when: he.and(R9, _Sa.toNegated(), VU.toNegated(), BGe),
        primary: Js(Pd, ve.KeyT),
        mac: {
          primary: Js(Th, ve.KeyT)
        },
        weight: 200
      }
    });
  }
  async runWithContext(t, n) {
    n.ui ? n.cell.isOutputCollapsed = !0 : n.selectedCells.forEach(i => i.isOutputCollapsed = !0);
  }
}), Ye(class extends _7 {
  constructor() {
    super({
      id: iBo,
      title: De(7877, "Expand Cell Output"),
      keybinding: {
        when: he.and(R9, _Sa),
        primary: Js(Pd, ve.KeyT),
        mac: {
          primary: Js(Th, ve.KeyT)
        },
        weight: 200
      }
    });
  }
  async runWithContext(t, n) {
    n.ui ? n.cell.isOutputCollapsed = !1 : n.selectedCells.forEach(i => i.isOutputCollapsed = !1);
  }
}), Ye(class extends _7 {
  constructor() {
    super({
      id: Tik,
      precondition: R9,
      title: De(7878, "Toggle Outputs"),
      metadata: {
        description: k(7863, null),
        args: CSa
      }
    });
  }
  parseArgs(e, ...t) {
    return act(e, ...t);
  }
  async runWithContext(e, t) {
    let n = [];
    t.ui ? n = [t.cell] : t.selectedCells && (n = t.selectedCells);
    for (const i of n) i.isOutputCollapsed = !i.isOutputCollapsed;
  }
}), Ye(class extends _7 {
  constructor() {
    super({
      id: Sik,
      title: De(7879, "Collapse All Cell Inputs"),
      f1: !0
    });
  }
  async runWithContext(t, n) {
    SEr(n.notebookEditor, i => i.isInputCollapsed = !0);
  }
}), Ye(class extends _7 {
  constructor() {
    super({
      id: kik,
      title: De(7880, "Expand All Cell Inputs"),
      f1: !0
    });
  }
  async runWithContext(t, n) {
    SEr(n.notebookEditor, i => i.isInputCollapsed = !1);
  }
}), Ye(class extends _7 {
  constructor() {
    super({
      id: wik,
      title: De(7881, "Collapse All Cell Outputs"),
      f1: !0
    });
  }
  async runWithContext(t, n) {
    SEr(n.notebookEditor, i => i.isOutputCollapsed = !0);
  }
}), Ye(class extends _7 {
  constructor() {
    super({
      id: Cik,
      title: De(7882, "Expand All Cell Outputs"),
      f1: !0
    });
  }
  async runWithContext(t, n) {
    SEr(n.notebookEditor, i => i.isOutputCollapsed = !1);
  }
}), Ye(class extends _7 {
  constructor() {
    super({
      id: Eik,
      title: De(7883, "Toggle Scroll Cell Output"),
      keybinding: {
        when: he.and(R9, VU.toNegated(), BGe),
        primary: Js(Pd, ve.KeyY),
        mac: {
          primary: Js(Th, ve.KeyY)
        },
        weight: 200
      }
    });
  }
  toggleOutputScrolling(t, n, i) {
    const r = t.model.metadata;
    if (r) {
      const s = r.scrollable !== void 0 ? r.scrollable : n,
        o = i || !s;
      r.scrollable = o, t.resetRenderer();
    }
  }
  async runWithContext(t, n) {
    const i = t.get(qt).getValue(Kr.outputScrolling);
    n.ui ? (n.cell.outputsViewModels.forEach(r => {
      this.toggleOutputScrolling(r, i, n.cell.isOutputCollapsed);
    }), n.cell.isOutputCollapsed = !1) : n.selectedCells.forEach(r => {
      r.outputsViewModels.forEach(s => {
        this.toggleOutputScrolling(s, i, r.isOutputCollapsed);
      }), r.isOutputCollapsed = !1;
    });
  }
});
function SEr(e, t) {
  for (let n = 0; n < e.getLength(); n++) {
    const i = e.cellAt(n);
    t(i, n);
  }
}
I(), gn(), we(), Hp(), Kg(), dd(), DEe(), zw();
var sXn = class extends Ee {
  constructor(e, t, n) {
    super(), this._notebookEditor = e, this._notebookService = t, this._warmupDocument = null, this._warmupViewport = new sc(() => this._warmupViewportNow(), 200), this._register(this._warmupViewport), this._register(this._notebookEditor.onDidScroll(() => {
      this._warmupViewport.schedule();
    })), this._warmupDocument = new sc(() => this._warmupDocumentNow(), 200), this._register(this._warmupDocument), this._register(this._notebookEditor.onDidAttachViewModel(() => {
      this._notebookEditor.hasModel() && this._warmupDocument?.schedule();
    })), this._notebookEditor.hasModel() && this._warmupDocument?.schedule();
  }
  _warmupDocumentNow() {
    if (this._notebookEditor.hasModel()) for (let e = 0; e < this._notebookEditor.getLength(); e++) {
      const t = this._notebookEditor.cellAt(e);
      t?.cellKind === eu.Markup && t?.getEditState() === X_.Preview && !t.isInputCollapsed || t?.cellKind === eu.Code && this._warmupCodeCell(t);
    }
  }
  _warmupViewportNow() {
    if (this._notebookEditor.isDisposed || !this._notebookEditor.hasModel()) return;
    const e = this._notebookEditor.getVisibleRangesPlusViewportAboveAndBelow();
    cne(e).forEach(t => {
      const n = this._notebookEditor.cellAt(t);
      n?.cellKind === eu.Markup && n?.getEditState() === X_.Preview && !n.isInputCollapsed ? this._notebookEditor.createMarkupPreview(n) : n?.cellKind === eu.Code && this._warmupCodeCell(n);
    });
  }
  _warmupCodeCell(e) {
    if (e.isOutputCollapsed) return;
    const t = e.outputsViewModels;
    for (const n of t.slice(0, qSa)) {
      const [i, r] = n.resolveMimeTypes(this._notebookEditor.textModel, void 0);
      if (!i.find(c => c.isTrusted) || i.length === 0) continue;
      const s = i[r];
      if (!s || !this._notebookEditor.hasModel()) return;
      const o = this._notebookService.getRendererInfo(s.rendererId);
      if (!o) return;
      const a = {
        type: 1,
        renderer: o,
        source: n,
        mimeType: s.mimeType
      };
      this._notebookEditor.createOutput(e, a, 0, !0);
    }
  }
};
sXn.id = "workbench.notebook.viewportWarmup", sXn = re([C(1, P_), C(2, Cm)], sXn), Tj(sXn.id, sXn), I(), we(), ut(), Uu(), ni(), Kg(), zw(), $i();
var kEr = class extends Ee {
  constructor(e) {
    super(), this._notebookEditor = e, this._localStore = this._register(new We()), this._cellStateListeners = this._register(new fo()), this._enabled = !1, this._cellStatusItems = [], this._register(this._notebookEditor.onDidChangeModel(() => {
      this._update();
    })), this._update();
  }
  toggle() {
    this._enabled = !this._enabled, this._update();
  }
  _update() {
    this._localStore.clear(), this._cellStateListeners.clearAndDisposeAll(), this._notebookEditor.hasModel() && this._updateListener();
  }
  _log(e, t) {
    if (this._enabled) {
      const n = this._notebookEditor.getViewHeight(e);
      console.log(`cell#${e.handle}`, t, `${n} -> ${e.layoutInfo.totalHeight}`);
    }
  }
  _syncCellLayoutListeners() {
    if (!this._notebookEditor.hasModel()) return;
    const e = new Set();
    for (let t = 0; t < this._notebookEditor.getLength(); t++) e.add(this._notebookEditor.cellAt(t).handle);
    for (const t of this._cellStateListeners.keys()) e.has(t) || this._cellStateListeners.deleteAndDispose(t);
    for (let t = 0; t < this._notebookEditor.getLength(); t++) {
      const n = this._notebookEditor.cellAt(t);
      this._cellStateListeners.has(n.handle) || this._cellStateListeners.set(n.handle, n.onDidChangeLayout(i => {
        this._log(n, i);
      }));
    }
  }
  _updateListener() {
    if (!this._notebookEditor.hasModel()) return;
    this._syncCellLayoutListeners(), this._localStore.add(this._notebookEditor.onDidChangeViewCells(() => {
      this._syncCellLayoutListeners();
    }));
    const e = this._notebookEditor.getViewModel();
    let t = [];
    this._enabled && (t = this._getItemsForCells()), this._cellStatusItems = e.deltaCellStatusBarItems(this._cellStatusItems, t);
  }
  _getItemsForCells() {
    const e = [];
    for (let t = 0; t < this._notebookEditor.getLength(); t++) e.push({
      handle: t,
      items: [{
        text: `index: ${t}`,
        alignment: 1,
        priority: Number.MAX_SAFE_INTEGER
      }]
    });
    return e;
  }
};
kEr.id = "workbench.notebook.troubleshoot", Tj(kEr.id, kEr), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.toggleLayoutTroubleshoot",
      title: De(7989, "Toggle Layout Troubleshoot"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(hn),
      n = zv(t.activeEditorPane);
    if (!n) return;
    n.getContribution(kEr.id)?.toggle();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.inspectLayout",
      title: De(7990, "Inspect Notebook Layout"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(hn),
      n = zv(t.activeEditorPane);
    if (!(!n || !n.hasModel())) for (let i = 0; i < n.getLength(); i++) {
      const r = n.cellAt(i);
      console.log(`cell#${r.handle}`, r.layoutInfo);
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.clearNotebookEdtitorTypeCache",
      title: De(7991, "Clear Notebook Editor Type Cache"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(e) {
    e.get(P_).clearEditorCache();
  }
}), I(), we(), lc(), hi(), Ui(), pr(), ms(), Kg(), dd(), zw(), $i();
var iCa = class extends Ee {
  constructor(e, t, n) {
    super(), this._debugService = e, this._editorService = n;
    const i = new $c();
    this._register(t.onWillAddNotebookDocument(r => {
      i.set(r.uri, r.onWillAddRemoveCells(s => {
        const o = this._debugService.getModel();
        if (o.getBreakpoints().length && s.rawEvent.kind === xf.ModelChange) for (const a of s.rawEvent.changes) {
          const [c, l] = a;
          if (l > 0) {
            const u = r.cells.slice(c, c + l);
            for (const h of u) o.getBreakpoints({
              uri: h.uri
            }).forEach(g => this._debugService.removeBreakpoints(g.getId()));
          }
        }
      }));
    })), this._register(t.onWillRemoveNotebookDocument(r => {
      this.updateBreakpoints(r), i.get(r.uri)?.dispose(), i.delete(r.uri);
    })), this._register(this._debugService.getModel().onDidChangeBreakpoints(r => {
      const s = r?.added?.find(o => "uri" in o && o.uri.scheme === ft.vscodeNotebookCell);
      if (s) {
        const o = vm.parse(s.uri);
        if (!o) return;
        const a = zv(this._editorService.activeEditorPane);
        if (!a || !a.hasModel() || a.textModel.uri.toString() !== o.notebook.toString()) return;
        const c = a.getCellByHandle(o.handle);
        if (!c) return;
        a.focusElement(c);
      }
    }));
  }
  updateBreakpoints(e) {
    const t = this._debugService.getModel().getBreakpoints();
    if (!t.length || !e.cells.length) return;
    const n = new $c();
    e.cells.forEach((i, r) => {
      n.set(i.uri, r);
    }), t.forEach(i => {
      const r = n.get(i.uri);
      if (typeof r != "number") return;
      const s = vm.parse(i.uri)?.notebook;
      if (!s) return;
      const o = vm.generate(s, r);
      xc(o, i.uri) || (this._debugService.removeBreakpoints(i.getId()), this._debugService.addBreakpoints(o, [{
        column: i.column,
        condition: i.condition,
        enabled: i.enabled,
        hitCondition: i.hitCondition,
        logMessage: i.logMessage,
        lineNumber: i.lineNumber
      }]));
    });
  }
};
iCa = re([C(0, nu), C(1, P_), C(2, hn)], iCa), yn.as(Mu.Workbench).registerWorkbenchContribution(iCa, 3), I(), gn(), we(), Qt(), pr(), ms(), dd();
var rCa = class extends Ee {
  constructor(e, t) {
    super(), this._debugService = e, this._notebookExecutionStateService = t, this._pausedCells = new Set(), this._register(e.getModel().onDidChangeCallStack(() => {
      this.onDidChangeCallStack(!0), this._scheduler.schedule();
    })), this._scheduler = this._register(new sc(() => this.onDidChangeCallStack(!1), 2e3));
  }
  async onDidChangeCallStack(e) {
    const t = new Set();
    for (const n of this._debugService.getModel().getSessions()) for (const i of n.getAllThreads()) {
      let r = i.getCallStack();
      e && !r.length && (r = i.getStaleCallStack()), r.forEach(s => {
        vm.parse(s.source.uri) && (t.add(s.source.uri.toString()), this.editIsPaused(s.source.uri, !0));
      });
    }
    for (const n of this._pausedCells) t.has(n) || (this.editIsPaused(Ae.parse(n), !1), this._pausedCells.delete(n));
    t.forEach(n => this._pausedCells.add(n));
  }
  editIsPaused(e, t) {
    if (vm.parse(e)) {
      const i = this._notebookExecutionStateService.getCellExecution(e);
      i && (i.isPaused !== t || !i.didPause) && i.update([{
        editType: dSe.ExecutionState,
        didPause: !0,
        isPaused: t
      }]);
    }
  }
};
rCa = re([C(0, nu), C(1, ET)], rCa), yn.as(Mu.Workbench).registerWorkbenchContribution(rCa, 3), I(), gn(), we(), rr(), Sn(), I(), e_(), sMe(), Jt(), ow(), zo(), br(), gn(), dw(), ii(), kg(), we(), qn(), Zp(), Ls(), Ar(), eo(), rr(), El(), Ab(), ut(), Sn(), dn(), ka(), jc(), nt(), xu(), oc(), us(), I(), zo(), we(), qn(), Cc(), ni(), dn(), ka(), nt(), pr();
var Iik = class {
  constructor() {
    this._registeredGutterActionsGenerators = new Set();
  }
  registerGutterActionsGenerator(e) {
    return this._registeredGutterActionsGenerators.add(e), {
      dispose: () => {
        this._registeredGutterActionsGenerators.delete(e);
      }
    };
  }
  getGutterActionsGenerators() {
    return Array.from(this._registeredGutterActionsGenerators.values());
  }
};
yn.add("gutterActionsRegistry", new Iik());
var sCa = yn.as("gutterActionsRegistry"),
  bin = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.editor = e, this.contextMenuService = t, this.menuService = n, this.contextKeyService = i, this.instantiationService = r, this._register(this.editor.onMouseDown(s => this.doShow(s, !1)));
    }
    show(e) {
      this.doShow(e, !0);
    }
    doShow(e, t) {
      const n = this.editor.getModel();
      if (!e.event.rightButton && !(Di && e.event.leftButton && e.event.ctrlKey) && !t || e.target.type !== 3 && e.target.type !== 2 || !e.target.position || !n) return;
      const i = e.target.position.lineNumber,
        r = this.contextKeyService.createOverlay([["editorLineNumber", i]]),
        s = this.menuService.createMenu(Le.EditorLineNumberContext, r),
        o = [];
      this.instantiationService.invokeFunction(a => {
        for (const l of sCa.getGutterActionsGenerators()) {
          const u = new Map();
          l({
            lineNumber: i,
            editor: this.editor,
            accessor: a
          }, {
            push: (h, p = "navigation") => {
              const g = u.get(p) ?? [];
              g.push(h), u.set(p, g);
            }
          });
          for (const [h, p] of u.entries()) o.push([h, p]);
        }
        o.sort((l, u) => l[0].localeCompare(u[0]));
        const c = s.getActions({
          arg: {
            lineNumber: i,
            uri: n.uri
          },
          shouldForwardArgs: !0
        });
        if (o.push(...c), e.target.type === 3) {
          const l = this.editor.getSelections(),
            u = {
              startLineNumber: i,
              endLineNumber: i,
              startColumn: 1,
              endColumn: n.getLineLength(i) + 1
            };
          l?.some(p => !p.isEmpty() && p.intersectRanges(u) !== null) || this.editor.setSelection(u, "api");
        }
        this.contextMenuService.showContextMenu({
          getAnchor: () => e.event,
          getActions: () => Jc.join(...o.map(l => l[1])),
          onHide: () => s.dispose()
        });
      });
    }
  };
bin.ID = "workbench.contrib.editorLineNumberContextMenu", bin = re([C(1, Jo), C(2, hu), C(3, Tn), C(4, wt)], bin), vp(bin.ID, bin, 1), I(), Jt(), jg(), Ff(), vXe(), ii(), Hr(), we(), Qt(), Cc(), kd(), KP(), ya(), rr(), wd(), jT(), Ih(), Gl(), jl(), mkn(), ut(), Sn(), ka(), yu(), nt(), XC(), ao(), xu(), rf(), oc(), us();
var yin = ze,
  oCa = vn("privateBreakpointWidgetService"),
  QIm = "breakpointwidgetdecoration";
function xik(e) {
  return e.getModel().bracketPairs.getBracketPairsInRange(_t.fromPositions(e.getPosition())).some(i => i.openingBracketInfo.bracketText === "{");
}
function Aik(e, t) {
  const n = e.getColor(l1)?.transparent(.4);
  return [{
    range: {
      startLineNumber: 0,
      endLineNumber: 0,
      startColumn: 0,
      endColumn: 1
    },
    renderOptions: {
      after: {
        contentText: t,
        color: n ? n.toString() : void 0
      }
    }
  }];
}