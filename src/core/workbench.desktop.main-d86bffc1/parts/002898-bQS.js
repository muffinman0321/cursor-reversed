function bQS(e, t) {
  if (e.length !== t.length) return 2;
  const n = e.length;
  for (let i = 0; i < n; i++) {
    const r = e[i],
      s = t[i];
    if (vC(r.metadata) !== vC(s.metadata)) return 1;
    if (r.outputs.length !== s.outputs.length) return 2;
    for (let o = 0; o < r.outputs.length; o++) {
      const a = r.outputs[o],
        c = s.outputs[o];
      if (a.mime !== c.mime || a.data.buffer.length !== c.data.buffer.length) return 2;
      for (let l = 0; l < a.data.buffer.length; l++) if (a.data.buffer[l] !== c.data.buffer[l]) return 2;
    }
  }
  return 0;
}
$i(), pr(), _h(), Nc(), Hr(), dd(), L_(), Si(), OW(), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.diff.openFile",
      icon: Oe.goToFile,
      title: De(8128, "Open File"),
      precondition: he.or(Uv.isEqualTo(n9), Uv.isEqualTo(IF)),
      menu: [{
        id: Le.EditorTitle,
        group: "navigation",
        when: he.or(Uv.isEqualTo(n9), Uv.isEqualTo(IF))
      }]
    });
  }
  async run(e) {
    const t = e.get(hn),
      n = t.activeEditorPane;
    if (n && (n.getId() === n9 || n.getId() === IF)) {
      const r = n.input.modified.resource;
      await t.openEditor({
        resource: r
      });
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.diff.cell.toggleCollapseUnchangedRegions",
      title: De(8129, "Toggle Collapse Unchanged Regions"),
      icon: Oe.map,
      toggled: he.has("config.diffEditor.hideUnchangedRegions.enabled"),
      precondition: Uv.isEqualTo(n9),
      menu: {
        id: Le.EditorTitle,
        group: "navigation",
        when: Uv.isEqualTo(n9)
      }
    });
  }
  run(e, ...t) {
    const n = e.get(qt),
      i = !n.getValue("diffEditor.hideUnchangedRegions.enabled");
    n.updateValue("diffEditor.hideUnchangedRegions.enabled", i);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.diff.switchToText",
      icon: RZS,
      title: De(8130, "Open Text Diff Editor"),
      precondition: he.or(Uv.isEqualTo(n9), Uv.isEqualTo(IF)),
      menu: [{
        id: Le.EditorTitle,
        group: "navigation",
        when: he.or(Uv.isEqualTo(n9), Uv.isEqualTo(IF))
      }]
    });
  }
  async run(e) {
    const t = e.get(hn),
      n = t.activeEditorPane;
    if (n && (n.getId() === n9 || n.getId() === IF)) {
      const i = n.input;
      await t.openEditor({
        original: {
          resource: i.original.resource
        },
        modified: {
          resource: i.resource
        },
        label: i.getName(),
        options: {
          preserveFocus: !1,
          override: yS.id
        }
      });
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.diffEditor.showUnchangedCells",
      title: De(8131, "Show Unchanged Cells"),
      icon: Oe.unfold,
      precondition: he.and(Uv.isEqualTo(IF), he.has(kYn.key)),
      menu: {
        when: he.and(Uv.isEqualTo(IF), he.has(kYn.key), he.equals(NSa.key, !0)),
        id: Le.EditorTitle,
        order: 22,
        group: "navigation"
      }
    });
  }
  run(e, ...t) {
    const n = e.get(hn).activeEditorPane;
    n && n.getId() === IF && n.showUnchanged();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.diffEditor.hideUnchangedCells",
      title: De(8132, "Hide Unchanged Cells"),
      icon: Oe.fold,
      precondition: he.and(Uv.isEqualTo(IF), he.has(kYn.key)),
      menu: {
        when: he.and(Uv.isEqualTo(IF), he.has(kYn.key), he.equals(NSa.key, !1)),
        id: Le.EditorTitle,
        order: 22,
        group: "navigation"
      }
    });
  }
  run(e, ...t) {
    const n = e.get(hn).activeEditorPane;
    n && n.getId() === IF && n.hideUnchanged();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.diffEditor.2.goToCell",
      title: De(8133, "Go To Cell"),
      icon: Oe.goToFile,
      menu: {
        when: he.and(Uv.isEqualTo(IF), he.equals(WRt.key, "Cell"), he.notEquals(GRt.key, "delete")),
        id: Le.MultiDiffEditorFileToolbar,
        order: 0,
        group: "navigation"
      }
    });
  }
  async run(t, ...n) {
    const i = n[0],
      r = t.get(hn);
    r.activeEditorPane?.getId() === IF && (await r.openEditor({
      resource: i,
      options: {
        selectionRevealType: 1
      }
    }));
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.diff.revertMetadata",
      title: k(8115, null),
      icon: $Rt,
      f1: !1,
      menu: {
        id: Le.NotebookDiffDocumentMetadata,
        when: LSa
      },
      precondition: LSa
    });
  }
  run(e, t) {
    !t || e.get(hn).activeEditorPane?.getId() !== n9 || t.modifiedDocumentTextModel.applyEdits([{
      editType: 5,
      metadata: t.originalMetadata.metadata
    }], !0, void 0, () => {}, void 0, !0);
  }
});
var TTm = k(8116, null);
Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.diffEditor.2.cell.revertInput",
      title: TTm,
      icon: $Rt,
      menu: {
        when: he.and(Uv.isEqualTo(IF), he.equals(WRt.key, "Cell"), he.equals(GRt.key, "modified")),
        id: Le.MultiDiffEditorFileToolbar,
        order: 2,
        group: "navigation"
      }
    });
  }
  async run(e, ...t) {
    const n = t[0],
      r = e.get(hn).activeEditorPane;
    if (r?.getId() !== IF) return;
    const s = r.getDiffElementViewModel(n);
    if (s && s instanceof dxe) {
      const o = s.modified,
        a = s.original;
      if (!a || !o) return;
      await e.get(wL).apply([new zM(o.uri, {
        range: o.textModel.getFullModelRange(),
        text: a.textModel.getValue()
      })], {
        quotableLabel: "Revert Notebook Cell Content Change"
      });
    }
  }
});
var yQS = k(8117, null);
Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.diffEditor.2.cell.revertOutputs",
      title: yQS,
      icon: $Rt,
      f1: !1,
      menu: {
        when: he.and(Uv.isEqualTo(IF), he.equals(WRt.key, "Output"), he.equals(GRt.key, "modified")),
        id: Le.MultiDiffEditorFileToolbar,
        order: 2,
        group: "navigation"
      }
    });
  }
  async run(e, ...t) {
    const n = t[0],
      r = e.get(hn).activeEditorPane;
    if (r?.getId() !== IF) return;
    const s = r.getDiffElementViewModel(n);
    if (s && s instanceof dxe) {
      const o = s.original,
        a = s.modifiedDocument.cells.findIndex(c => c.handle === s.modified.handle);
      if (a === -1) return;
      s.mainDocumentTextModel.applyEdits([{
        editType: 2,
        index: a,
        outputs: o.outputs
      }], !0, void 0, () => {}, void 0, !0);
    }
  }
});
var ETm = k(8118, null);
Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.diffEditor.2.cell.revertMetadata",
      title: ETm,
      icon: $Rt,
      f1: !1,
      menu: {
        when: he.and(Uv.isEqualTo(IF), he.equals(WRt.key, "Metadata"), he.equals(GRt.key, "modified")),
        id: Le.MultiDiffEditorFileToolbar,
        order: 2,
        group: "navigation"
      }
    });
  }
  async run(e, ...t) {
    const n = t[0],
      r = e.get(hn).activeEditorPane;
    if (r?.getId() !== IF) return;
    const s = r.getDiffElementViewModel(n);
    if (s && s instanceof dxe) {
      const o = s.original,
        a = s.modifiedDocument.cells.findIndex(c => c.handle === s.modified.handle);
      if (a === -1) return;
      s.mainDocumentTextModel.applyEdits([{
        editType: 3,
        index: a,
        metadata: o.metadata
      }], !0, void 0, () => {}, void 0, !0);
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.diff.cell.revertMetadata",
      title: ETm,
      icon: $Rt,
      f1: !1,
      menu: {
        id: Le.NotebookDiffCellMetadataTitle,
        when: SYn
      },
      precondition: SYn
    });
  }
  run(e, t) {
    if (!t || !(t instanceof dxe)) return;
    const n = t.original,
      i = t.modified,
      r = t.mainDocumentTextModel.cells.indexOf(i.textModel);
    if (r === -1) return;
    const s = [{
      editType: 3,
      index: r,
      metadata: n.metadata
    }];
    t.original.language && t.modified.language !== t.original.language && s.push({
      editType: 4,
      index: r,
      language: t.original.language
    }), t.modifiedDocument.applyEdits(s, !0, void 0, () => {}, void 0, !0);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.diff.cell.switchOutputRenderingStyleToText",
      title: k(8119, null),
      icon: DZS,
      f1: !1,
      menu: {
        id: Le.NotebookDiffCellOutputsTitle,
        when: STm
      }
    });
  }
  run(e, t) {
    t && (t.renderOutput = !t.renderOutput);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.diff.cell.revertOutputs",
      title: k(8120, null),
      icon: $Rt,
      f1: !1,
      menu: {
        id: Le.NotebookDiffCellOutputsTitle,
        when: SYn
      },
      precondition: SYn
    });
  }
  run(e, t) {
    if (!t || !(t instanceof dxe)) return;
    const n = t.original,
      i = t.modified,
      r = t.mainDocumentTextModel.cells.indexOf(i.textModel);
    r !== -1 && t.mainDocumentTextModel.applyEdits([{
      editType: 2,
      index: r,
      outputs: n.outputs
    }], !0, void 0, () => {}, void 0, !0);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.toggle.diff.cell.ignoreTrimWhitespace",
      title: k(8121, null),
      icon: MZS,
      f1: !1,
      menu: {
        id: Le.NotebookDiffCellInputTitle,
        when: yYn,
        order: 1
      },
      precondition: yYn,
      toggled: he.equals(yTm, !1)
    });
  }
  run(e, t) {
    const n = t;
    if (!n?.modified) return;
    const i = n.modified.uri,
      r = e.get(Fv),
      s = "diffEditor.ignoreTrimWhitespace",
      o = r.getValue(i, s);
    r.updateValue(i, s, !o);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.diff.cell.revertInput",
      title: TTm,
      icon: $Rt,
      f1: !1,
      menu: {
        id: Le.NotebookDiffCellInputTitle,
        when: yYn,
        order: 2
      },
      precondition: yYn
    });
  }
  run(e, t) {
    if (!t) return;
    const n = t.original,
      i = t.modified;
    return !n || !i ? void 0 : e.get(wL).apply([new zM(i.uri, {
      range: i.textModel.getFullModelRange(),
      text: n.textModel.getValue()
    })], {
      quotableLabel: "Revert Notebook Cell Content Change"
    });
  }
});
var ITm = class extends vt {
  constructor(e, t, n, i, r, s, o) {
    super({
      id: e,
      title: t,
      precondition: n,
      menu: [{
        id: Le.EditorTitle,
        group: "notebook",
        when: n,
        order: r
      }],
      toggled: i
    }), this.toggleOutputs = s, this.toggleMetadata = o;
  }
  async run(e) {
    const t = e.get(qt);
    if (this.toggleOutputs !== void 0) {
      const n = t.getValue("notebook.diff.ignoreOutputs");
      t.updateValue("notebook.diff.ignoreOutputs", !n);
    }
    if (this.toggleMetadata !== void 0) {
      const n = t.getValue("notebook.diff.ignoreMetadata");
      t.updateValue("notebook.diff.ignoreMetadata", !n);
    }
  }
};
Ye(class extends ITm {
  constructor() {
    super("notebook.diff.showOutputs", De(8134, "Show Outputs Differences"), he.or(Uv.isEqualTo(n9), Uv.isEqualTo(IF)), he.notEquals("config.notebook.diff.ignoreOutputs", !0), 2, !0, void 0);
  }
}), Ye(class extends ITm {
  constructor() {
    super("notebook.diff.showMetadata", De(8135, "Show Metadata Differences"), he.or(Uv.isEqualTo(n9), Uv.isEqualTo(IF)), he.notEquals("config.notebook.diff.ignoreMetadata", !0), 1, void 0, !0);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.diff.action.previous",
      title: k(8122, null),
      icon: PZS,
      f1: !1,
      keybinding: {
        primary: Me.Shift | Me.Alt | ve.F3,
        weight: 200,
        when: Uv.isEqualTo(n9)
      },
      menu: {
        id: Le.EditorTitle,
        group: "navigation",
        when: Uv.isEqualTo(n9)
      }
    });
  }
  run(e) {
    const t = e.get(hn);
    if (t.activeEditorPane?.getId() !== n9) return;
    t.activeEditorPane.getControl()?.previousChange();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.diff.action.next",
      title: k(8123, null),
      icon: LZS,
      f1: !1,
      keybinding: {
        primary: Me.Alt | ve.F3,
        weight: 200,
        when: Uv.isEqualTo(n9)
      },
      menu: {
        id: Le.EditorTitle,
        group: "navigation",
        when: Uv.isEqualTo(n9)
      }
    });
  }
  run(e) {
    const t = e.get(hn);
    if (t.activeEditorPane?.getId() !== n9) return;
    t.activeEditorPane.getControl()?.nextChange();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.diff.inline.toggle",
      title: k(8124, null),
      menu: {
        id: Le.EditorTitle,
        group: "1_diff",
        order: 10,
        when: he.and(Uv.isEqualTo(n9), he.equals("config.notebook.diff.experimental.toggleInline", !0))
      }
    });
  }
  run(e) {
    const t = e.get(hn);
    if (t.activeEditorPane?.getId() !== n9) return;
    t.activeEditorPane.getControl()?.toggleInlineView();
  }
}), yn.as(gu.Configuration).registerConfiguration({
  id: "notebook",
  order: 100,
  type: "object",
  properties: {
    "notebook.diff.ignoreMetadata": {
      type: "boolean",
      default: !1,
      markdownDescription: k(8125, null)
    },
    "notebook.diff.ignoreOutputs": {
      type: "boolean",
      default: !1,
      markdownDescription: k(8126, null)
    },
    "notebook.diff.experimental.toggleInline": {
      type: "boolean",
      default: typeof sw.quality == "string" && sw.quality !== "stable",
      markdownDescription: k(8127, null)
    }
  }
}), I(), OE(), zo(), Si(), Ar(), ut(), ni(), dn(), V_(), nt(), Kg(), I(), br(), gn(), Lr(), Si(), Ct(), we(), UF(), Ls(), ut(), wi(), xu(), Xn(), Xa(), tc(), Ar(), Kg(), mc(), Qt(), lo(), ES(), Xw();
function wYn(e) {
  return "kernel" in e;
}
function SQS(e) {
  return "kernels" in e;
}
function kTr(e) {
  return "action" in e;
}
function wTr(e) {
  return e.id === "installSuggested" && "extensionIds" in e;
}
function xTm(e) {
  return e.id === "install";
}
function ATm(e) {
  return "command" in e;
}
function kQS(e) {
  return "autoRun" in e && !!e.autoRun;
}
var RTm = 200;
function FSa(e, t) {
  const n = {
    kernel: e,
    picked: e.id === t?.id,
    label: e.label,
    description: e.description,
    detail: e.detail
  };
  return e.id === t?.id && (n.description ? n.description = k(8362, null, n.description) : n.description = k(8361, null)), n;
}
var wQS = class {
    constructor(e, t, n, i, r, s, o, a, c) {
      this._notebookKernelService = e, this._productService = t, this._quickInputService = n, this._labelService = i, this._logService = r, this._extensionWorkbenchService = s, this._extensionService = o, this._commandService = a, this._extensionManagementServerService = c;
    }
    async showQuickPick(e, t, n) {
      const i = e.textModel,
        r = e.scopedContextKeyService,
        s = this._getMatchingResult(i),
        {
          selected: o,
          all: a
        } = s;
      let c;
      if (t) {
        for (const b of a) if (b.id === t) {
          c = b;
          break;
        }
        if (!c) return this._logService.warn(`wanted kernel DOES NOT EXIST, wanted: ${t}, all: ${a.map(b => b.id)}`), !1;
      }
      if (c) return this._selecteKernel(i, c), !0;
      const l = new We(),
        u = l.add(this._quickInputService.createQuickPick({
          useSeparators: !0
        })),
        h = this._getKernelPickerQuickPickItems(i, s, this._notebookKernelService, r);
      if (h.length === 1 && kQS(h[0]) && !n) {
        const b = await this._handleQuickPick(e, h[0], h);
        return l.dispose(), b;
      }
      u.items = h, u.canSelectMany = !1, u.placeholder = o ? k(8363, null, this._labelService.getUriLabel(i.uri, {
        relative: !0
      })) : k(8364, null, this._labelService.getUriLabel(i.uri, {
        relative: !0
      })), u.busy = this._notebookKernelService.getKernelDetectionTasks(i).length > 0;
      const p = this._notebookKernelService.onDidChangeKernelDetectionTasks(() => {
          u.busy = this._notebookKernelService.getKernelDetectionTasks(i).length > 0;
        }),
        g = h.length === 0 ? Vb(b => this._showInstallKernelExtensionRecommendation(i, u, this._extensionWorkbenchService, b)) : void 0,
        f = It.debounce(It.any(this._notebookKernelService.onDidChangeSourceActions, this._notebookKernelService.onDidAddKernel, this._notebookKernelService.onDidRemoveKernel, this._notebookKernelService.onDidChangeNotebookAffinity), (b, y) => b, RTm)(async () => {
          u.busy = !1, g?.cancel();
          const b = u.activeItems,
            y = this._getMatchingResult(i),
            w = this._getKernelPickerQuickPickItems(i, y, this._notebookKernelService, r);
          u.keepScrollPosition = !0;
          const E = [];
          for (const x of b) if (wYn(x)) {
            const A = x.kernel.id,
              M = w.find(D => wYn(D) && D.kernel.id === A);
            M && E.push(M);
          } else if (kTr(x)) {
            const A = w.find(M => kTr(M) && M.action.action.id === x.action.action.id);
            A && E.push(A);
          }
          u.items = w, u.activeItems = E;
        }, this),
        v = await new Promise((b, y) => {
          l.add(u.onDidAccept(() => {
            const w = u.selectedItems[0];
            b(w ? {
              selected: w,
              items: u.items
            } : {
              selected: void 0,
              items: u.items
            }), u.hide();
          })), l.add(u.onDidHide(() => {
            p.dispose(), f.dispose(), u.dispose(), b({
              selected: void 0,
              items: u.items
            });
          })), u.show();
        });
      return l.dispose(), v.selected ? await this._handleQuickPick(e, v.selected, v.items) : !1;
    }
    _getMatchingResult(e) {
      return this._notebookKernelService.getMatchingKernel(e);
    }
    async _handleQuickPick(e, t, n) {
      if (wYn(t)) {
        const i = t.kernel;
        return this._selecteKernel(e.textModel, i), !0;
      }
      return xTm(t) ? await this._showKernelExtension(this._extensionWorkbenchService, this._extensionService, this._extensionManagementServerService, e.textModel.viewType, []) : wTr(t) ? await this._showKernelExtension(this._extensionWorkbenchService, this._extensionService, this._extensionManagementServerService, e.textModel.viewType, t.extensionIds, this._productService.quality !== "stable") : kTr(t) && t.action.runAction(), !0;
    }
    _selecteKernel(e, t) {
      this._notebookKernelService.selectKernelForNotebook(t, e);
    }
    async _showKernelExtension(e, t, n, i, r, s) {
      const o = [],
        a = [],
        c = [];
      for (const u of r) {
        const h = (await e.getExtensions([{
          id: u
        }], ur.None))[0];
        if (h.enablementState === 9 || h.enablementState === 10 || h.enablementState === 2) c.push(h);else if (!e.installed.some(p => Ao(p.identifier, h.identifier))) (await e.canInstall(h)) === !0 && o.push(h);else if (n.remoteExtensionManagementServer) {
          if (e.installed.some(p => Ao(p.identifier, h.identifier) && p.server === n.remoteExtensionManagementServer)) continue;
          (await e.canInstall(h)) && a.push(h);
        }
      }
      if (o.length || c.length || a.length) return await Promise.all([...o.map(async u => {
        await e.install(u, {
          installPreReleaseVersion: s ?? !1,
          context: {
            skipWalkthrough: !0
          }
        }, 15);
      }), ...c.map(async u => {
        switch (u.enablementState) {
          case 10:
            await e.setEnablement([u], 12);
            return;
          case 9:
            await e.setEnablement([u], 11);
            return;
          case 2:
            await e.setEnablement([u], 3);
            return;
          default:
            break;
        }
      }), ...a.map(async u => {
        await e.installInServer(u, this._extensionManagementServerService.remoteExtensionManagementServer);
      })]), await t.activateByEvent(`onNotebook:${i}`), !0;
      const l = i.split(/[^a-z0-9]/ig).map(Y4g).join("");
      return await e.openSearch(`@tag:notebookKernel${l}`), !1;
    }
    async _showInstallKernelExtensionRecommendation(e, t, n, i) {
      t.busy = !0;
      const r = await this._getKernelRecommendationsQuickPickItems(e, n);
      t.busy = !1, !i.isCancellationRequested && r && t.items.length === 0 && (t.items = r);
    }
    async _getKernelRecommendationsQuickPickItems(e, t) {
      const n = [],
        i = this.getSuggestedLanguage(e),
        r = i ? this.getSuggestedKernelFromLanguage(e.viewType, i) : void 0;
      if (r) {
        if (await t.queryLocal(), t.installed.filter(o => (o.enablementState === 3 || o.enablementState === 11 || o.enablementState === 12) && r.extensionIds.includes(o.identifier.id)).length === r.extensionIds.length) return;
        n.push({
          id: "installSuggested",
          description: r.displayName ?? r.extensionIds.join(", "),
          label: `$(${Oe.lightbulb.id}) ` + k(8365, null),
          extensionIds: r.extensionIds
        });
      }
      return n.push({
        id: "install",
        label: k(8366, null)
      }), n;
    }
    getSuggestedLanguage(e) {
      let n = e.metadata?.metadata?.language_info?.name;
      if (!n) {
        const i = e.cells.map(r => r.language).filter(r => r !== "markdown");
        if (i.length > 1) {
          const r = i[0];
          i.every(s => s === r) && (n = r);
        }
      }
      return n;
    }
    getSuggestedKernelFromLanguage(e, t) {
      return Uar.get(e)?.get(t);
    }
  },
  CYn = class extends wQS {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(e, t, n, i, r, s, o, c, a), this._notebookKernelHistoryService = l, this._openerService = u;
    }
    _getKernelPickerQuickPickItems(e, t, n, i) {
      const r = [];
      if (t.selected) {
        const o = FSa(t.selected, t.selected);
        r.push(o);
      }
      t.suggestions.filter(o => o.id !== t.selected?.id).map(o => FSa(o, t.selected)).forEach(o => {
        r.push(o);
      });
      const s = r.length === 0;
      return r.length > 0 && r.push({
        type: "separator"
      }), r.push({
        id: "selectAnother",
        label: k(8367, null),
        autoRun: s
      }), r;
    }
    _selecteKernel(e, t) {
      const n = this._notebookKernelService.getMatchingKernel(e);
      n.selected && this._notebookKernelHistoryService.addMostRecentKernel(n.selected), super._selecteKernel(e, t), this._notebookKernelHistoryService.addMostRecentKernel(t);
    }
    _getMatchingResult(e) {
      const {
          selected: t,
          all: n
        } = this._notebookKernelHistoryService.getKernels(e),
        i = this._notebookKernelService.getMatchingKernel(e);
      return {
        selected: t,
        all: i.all,
        suggestions: n,
        hidden: []
      };
    }
    async _handleQuickPick(e, t, n) {
      return t.id === "selectAnother" ? this.displaySelectAnotherQuickPick(e, n.length === 1 && n[0] === t) : super._handleQuickPick(e, t, n);
    }
    async displaySelectAnotherQuickPick(e, t) {
      const n = e.textModel,
        r = (await this._calculdateKernelSources(e)).find(c => wTr(c));
      if (r && wTr(r) && (await this._showKernelExtension(this._extensionWorkbenchService, this._extensionService, this._extensionManagementServerService, e.textModel.viewType, r.extensionIds, this._productService.quality !== "stable"))) return this.displaySelectAnotherQuickPick(e, !1);
      const s = new We(),
        o = s.add(this._quickInputService.createQuickPick({
          useSeparators: !0
        })),
        a = await new Promise(c => {
          o.title = k(t ? 8368 : 8369, null), o.placeholder = k(8370, null), o.busy = !0, o.buttons = [this._quickInputService.backButton], o.show(), s.add(o.onDidTriggerButton(l => {
            l === this._quickInputService.backButton && c(l);
          })), s.add(o.onDidTriggerItemButton(async l => {
            if (ATm(l.item) && l.item.documentation !== void 0) {
              const u = Ae.isUri(l.item.documentation) ? Ae.parse(l.item.documentation) : await this._commandService.executeCommand(l.item.documentation);
              this._openerService.open(u, {
                openExternal: !0
              });
            }
          })), s.add(o.onDidAccept(async () => {
            c(o.selectedItems[0]);
          })), s.add(o.onDidHide(() => {
            c(void 0);
          })), this._calculdateKernelSources(e).then(l => {
            o.items = l, o.items.length > 0 && (o.busy = !1);
          }), s.add(It.debounce(It.any(this._notebookKernelService.onDidChangeSourceActions, this._notebookKernelService.onDidAddKernel, this._notebookKernelService.onDidRemoveKernel), (l, u) => l, RTm)(async () => {
            o.busy = !0;
            const l = await this._calculdateKernelSources(e);
            o.items = l, o.busy = !1;
          }));
        });
      if (o.hide(), s.dispose(), a === this._quickInputService.backButton) return this.showQuickPick(e, void 0, !0);
      if (a) {
        const c = a;
        if (ATm(c)) try {
          const l = await this._executeCommand(n, c.command);
          if (l) {
            const {
                all: u
              } = await this._getMatchingResult(n),
              h = u.find(p => p.id === `ms-toolsai.jupyter/${l}`);
            return h && (await this._selecteKernel(n, h)), !0;
          } else return this.displaySelectAnotherQuickPick(e, !1);
        } catch {
          return !1;
        } else {
          if (wYn(c)) return await this._selecteKernel(n, c.kernel), !0;
          if (SQS(c)) return await this._selectOneKernel(n, c.label, c.kernels), !0;
          if (kTr(c)) try {
            return await c.action.runAction(), !0;
          } catch {
            return !1;
          } else {
            if (xTm(c)) return await this._showKernelExtension(this._extensionWorkbenchService, this._extensionService, this._extensionManagementServerService, e.textModel.viewType, []), !0;
            if (wTr(c)) return await this._showKernelExtension(this._extensionWorkbenchService, this._extensionService, this._extensionManagementServerService, e.textModel.viewType, c.extensionIds, this._productService.quality !== "stable"), this.displaySelectAnotherQuickPick(e, !1);
          }
        }
      }
      return !1;
    }
    async _calculdateKernelSources(e) {
      const t = e.textModel,
        n = this._notebookKernelService.getSourceActions(t, e.scopedContextKeyService),
        i = await this._notebookKernelService.getKernelSourceActions2(t),
        r = this._getMatchingResult(t);
      if (n.length === 0 && r.all.length === 0 && i.length === 0) return (await this._getKernelRecommendationsQuickPickItems(t, this._extensionWorkbenchService)) ?? [];
      const s = r.all.filter(c => c.extension.value !== kUn),
        o = [];
      for (const c of $re(s, (l, u) => l.extension.value === u.extension.value ? 0 : 1)) {
        const l = this._extensionService.extensions.find(h => h.identifier.value === c[0].extension.value),
          u = l?.displayName ?? l?.description ?? c[0].extension.value;
        c.length > 1 ? o.push({
          label: u,
          kernels: c
        }) : o.push({
          label: c[0].label,
          kernel: c[0]
        });
      }
      const a = i.filter(c => c.command);
      o.push(...a.map(c => {
        const l = c.documentation ? [{
          iconClass: Ft.asClassName(Oe.info),
          tooltip: k(8371, null)
        }] : [];
        return {
          id: typeof c.command == "string" ? c.command : c.command.id,
          label: c.label,
          description: c.description,
          command: c.command,
          documentation: c.documentation,
          buttons: l
        };
      }));
      for (const c of n) {
        const l = {
          action: c,
          picked: !1,
          label: c.action.label,
          tooltip: c.action.tooltip
        };
        o.push(l);
      }
      return o;
    }
    async _selectOneKernel(e, t, n) {
      const i = n.map(o => FSa(o, void 0)),
        r = new We(),
        s = r.add(this._quickInputService.createQuickPick({
          useSeparators: !0
        }));
      s.items = i, s.canSelectMany = !1, s.title = k(8372, null, t), r.add(s.onDidAccept(async () => {
        s.selectedItems && s.selectedItems.length > 0 && wYn(s.selectedItems[0]) && (await this._selecteKernel(e, s.selectedItems[0].kernel)), s.hide(), s.dispose();
      })), r.add(s.onDidHide(() => {
        r.dispose();
      })), s.show();
    }
    async _executeCommand(e, t) {
      const n = typeof t == "string" ? t : t.id,
        i = typeof t == "string" ? [] : t.arguments ?? [];
      return (typeof t == "string" || !t.arguments || !Array.isArray(t.arguments) || t.arguments.length === 0) && i.unshift({
        uri: e.uri,
        $mid: G0.NotebookActionContext
      }), typeof t == "string" ? this._commandService.executeCommand(n) : this._commandService.executeCommand(n, ...i);
    }
    static updateKernelStatusAction(e, t, n, i) {
      if (n.getKernelDetectionTasks(e).length) {
        const c = n.getMatchingKernel(e);
        if (t.enabled = !0, t.class = Ft.asClassName(Ft.modify($Ge, "spin")), c.selected) {
          t.label = c.selected.label;
          const l = c.selected.description ?? c.selected.detail;
          t.tooltip = l ? k(8373, null, l) : k(8374, null);
        } else t.label = k(8375, null);
        return;
      }
      const s = n.getRunningSourceActions(e),
        o = (c, l) => {
          const u = c.action;
          t.class = l ? Ft.asClassName(Ft.modify($Ge, "spin")) : Ft.asClassName(ISa), t.label = u.label, t.enabled = !0;
        };
      if (s.length) return o(s[0], !0);
      const {
        selected: a
      } = i.getKernels(e);
      a ? (t.label = a.label, t.class = Ft.asClassName(ISa), t.tooltip = a.description ?? a.detail ?? "") : (t.label = k(8376, null), t.class = Ft.asClassName(ISa), t.tooltip = "");
    }
    static async resolveKernel(e, t, n, i) {
      const r = n.getKernels(e);
      if (r.selected) return r.selected;
      await i.executeCommand(lxe);
      const {
        selected: s
      } = n.getKernels(e);
      return s;
    }
  };
CYn = re([C(0, ZF), C(1, Ko), C(2, Vs), C(3, pc), C(4, Gn), C(5, mh), C(6, Ua), C(7, qM), C(8, Wn), C(9, Got), C(10, zs)], CYn), $i();
function CQS(e, t) {
  let n;
  if (t !== void 0 && "notebookEditorId" in t) {
    const i = t.notebookEditorId,
      r = e.visibleEditorPanes.find(s => zv(s)?.getId() === i);
    n = zv(r);
  } else t !== void 0 && "notebookEditor" in t ? n = t?.notebookEditor : n = zv(e.activeEditorPane);
  return n;
}
Ye(class extends vt {
  constructor() {
    super({
      id: lxe,
      category: Jz,
      title: De(8378, "Select Notebook Kernel"),
      f1: !0,
      precondition: IT,
      menu: [{
        id: Le.EditorTitle,
        when: he.and(IT, he.notEquals("config.notebook.globalToolbar", !0)),
        group: "navigation",
        order: -10
      }, {
        id: Le.NotebookToolbar,
        when: he.equals("config.notebook.globalToolbar", !0),
        group: "status",
        order: -10
      }, {
        id: Le.InteractiveToolbar,
        when: lTr.notEqualsTo(0),
        group: "status",
        order: -10
      }],
      metadata: {
        description: k(8377, null),
        args: [{
          name: "kernelInfo",
          description: "The kernel info",
          schema: {
            type: "object",
            required: ["id", "extension"],
            properties: {
              id: {
                type: "string"
              },
              extension: {
                type: "string"
              },
              notebookEditorId: {
                type: "string"
              }
            }
          }
        }]
      }
    });
  }
  async run(e, t) {
    const n = e.get(wt),
      i = e.get(hn),
      r = CQS(i, t);
    if (!r || !r.hasModel()) return !1;
    let s = t && "id" in t ? t.id : void 0,
      o = t && "extension" in t ? t.extension : void 0;
    s && (typeof s != "string" || typeof o != "string") && (s = void 0, o = void 0);
    const a = r.textModel,
      l = e.get(ZF).getMatchingKernel(a),
      {
        selected: u
      } = l;
    if (u && s && u.id === s && Bu.equals(u.extension, o)) return !0;
    const h = s ? `${o}/${s}` : void 0;
    return n.createInstance(CYn).showQuickPick(r, h);
  }
});
var jRt = class extends TM {
  constructor(e, t, n, i, r) {
    const s = new dr("fakeAction", void 0, void 0, !0, o => e.run(o));
    super(void 0, s, {
      ...n,
      label: !1,
      icon: !1
    }), this._editor = t, this._notebookKernelService = i, this._notebookKernelHistoryService = r, this._isLoading = !1, this._register(s), this._register(t.onDidChangeModel(this._update, this)), this._register(i.onDidAddKernel(this._update, this)), this._register(i.onDidRemoveKernel(this._update, this)), this._register(i.onDidChangeNotebookAffinity(this._update, this)), this._register(i.onDidChangeSelectedNotebooks(this._update, this)), this._register(i.onDidChangeSourceActions(this._update, this)), this._register(i.onDidChangeKernelDetectionTasks(this._update, this));
  }
  render(e) {
    this._update(), super.render(e), e.classList.add("kernel-action-view-item"), this._spinner = document.createElement("span"), this._spinner.classList.add("kernel-spinner", ...Ft.asClassNameArray(Ft.modify(Oe.loading, "spin"))), this._spinner.style.display = "none", e.appendChild(this._spinner), this._kernelLabel = document.createElement("a"), this._kernelLabel.setAttribute("role", "button"), e.appendChild(this._kernelLabel), this.updateLabel(), this.updateEnabled(), this._updateSpinnerVisibility();
  }
  isFocused() {
    return !!this._kernelLabel && this._kernelLabel.tabIndex === 0;
  }
  focus() {
    this._kernelLabel && (this._kernelLabel.tabIndex = 0, this._kernelLabel.focus());
  }
  blur() {
    this._kernelLabel && (this._kernelLabel.tabIndex = -1);
  }
  setFocusable(e) {
    this._kernelLabel && (this._kernelLabel.tabIndex = e ? 0 : -1);
  }
  updateLabel() {
    this._kernelLabel && (this._kernelLabel.classList.add("kernel-label"), this._kernelLabel.innerText = this._action.label, this._kernelLabel.setAttribute("aria-label", this._action.label || ""));
  }
  updateEnabled() {
    this._action.enabled ? (this._kernelLabel && (this._kernelLabel.removeAttribute("aria-disabled"), this._kernelLabel.classList.remove("disabled")), this.element?.classList.remove("disabled")) : (this._kernelLabel && (this._kernelLabel.setAttribute("aria-disabled", "true"), this._kernelLabel.classList.add("disabled")), this.element?.classList.add("disabled"));
  }
  _updateSpinnerVisibility() {
    this._spinner && (this._spinner.style.display = this._isLoading ? "inline-block" : "none");
  }
  _update() {
    const e = this._editor.textModel;
    if (!e) {
      this._resetAction();
      return;
    }
    CYn.updateKernelStatusAction(e, this._action, this._notebookKernelService, this._notebookKernelHistoryService), this._isLoading = this._action.class?.includes("spin") ?? !1, this._updateSpinnerVisibility(), this.updateLabel(), this.updateEnabled();
  }
  _resetAction() {
    this._action.enabled = !1, this._action.label = "", this._action.class = "", this._isLoading = !1, this._updateSpinnerVisibility(), this.updateLabel(), this.updateEnabled();
  }
};
jRt = re([C(3, ZF), C(4, Got)], jRt), I(), ZD(), Qt(), wi(), dd(), zw(), xi.registerCommand("_resolveNotebookContentProvider", e => e.get(P_).getContributedNotebookTypes().map(i => {
  const r = i.selectors.map(s => typeof s == "string" || Int(s) ? s : Fhh(s) ? {
    include: s.include,
    exclude: s.exclude
  } : null).filter(s => s !== null);
  return {
    viewType: i.id,
    displayName: i.displayName,
    filenamePattern: r,
    options: {
      transientCellMetadata: i.options.transientCellMetadata,
      transientDocumentMetadata: i.options.transientDocumentMetadata,
      transientOutputs: i.options.transientOutputs
    }
  };
})), xi.registerCommand("_resolveNotebookKernels", async (e, t) => {
  const n = e.get(ZF),
    i = Ae.revive(t.uri);
  return n.getMatchingKernel({
    uri: i,
    notebookType: t.viewType
  }).all.map(s => ({
    id: s.id,
    label: s.label,
    description: s.description,
    detail: s.detail,
    isPreferred: !1,
    preloads: s.preloadUris
  }));
}), wm(), Mn(), pr(), W0(), Nc(), ms(), I(), ut(), Jt(), HT(), Vn(), us(), I(), Jt(), cw(), I(), Jt(), eo();