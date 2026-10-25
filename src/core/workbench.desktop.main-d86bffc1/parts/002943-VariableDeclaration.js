var Mwa = class {
    constructor(e) {
      this._editorService = e;
    }
    canParticipate() {
      const t = zv(this._editorService.activeEditorPane)?.getContribution(Eme.id);
      return t ? t.getState() !== jIm.Editing : !0;
    }
  },
  Dwa = class {
    constructor(e, t, n, i, r, s) {
      this.editorWorkerService = e, this.languageFeaturesService = t, this.instantiationService = n, this.textModelService = i, this.bulkEditService = r, this.configurationService = s;
    }
    async participate(e, t, n, i) {
      if (!e.model || !(e.model instanceof Uxt) || t.reason === 2 || !this.configurationService.getValue(Kr.formatOnSave)) return;
      n.report({
        message: k(7977, null)
      });
      const s = e.model.notebookModel,
        o = await this.instantiationService.invokeFunction(gEr.checkAndRunFormatCodeAction, s, n, i),
        a = new We();
      try {
        if (!o) {
          const c = await Promise.all(s.cells.map(async l => {
            const u = await this.textModelService.createModelReference(l.uri);
            a.add(u);
            const h = u.object.textEditorModel,
              p = await $qo(this.editorWorkerService, this.languageFeaturesService, h, 2, i),
              g = [];
            return p ? (g.push(...p.map(f => new zM(h.uri, f, h.getVersionId()))), g) : [];
          }));
          await this.bulkEditService.apply(c.flat(), {
            label: k(7978, null),
            code: "undoredo.formatNotebook"
          });
        }
      } finally {
        n.report({
          increment: 100
        }), a.dispose();
      }
    }
  };
Dwa = re([C(0, ZC), C(1, sl), C(2, wt), C(3, wc), C(4, wL), C(5, qt)], Dwa);
var Pwa = class extends Mwa {
  constructor(e, t, n, i) {
    super(t), this.configurationService = e, this.editorService = t, this.textModelService = n, this.bulkEditService = i;
  }
  async participate(e, t, n, i) {
    const r = this.configurationService.getValue("files.trimTrailingWhitespace"),
      s = this.configurationService.getValue("files.trimTrailingWhitespaceInRegexAndStrings");
    r && this.canParticipate() && (await this.doTrimTrailingWhitespace(e, t.reason === 2, s, n));
  }
  async doTrimTrailingWhitespace(e, t, n, i) {
    if (!e.model || !(e.model instanceof Uxt)) return;
    const r = new We(),
      s = e.model.notebookModel,
      o = Fwa(this.editorService);
    let a = [],
      c = [];
    try {
      const u = (await Promise.all(s.cells.map(async h => {
        if (h.cellKind !== eu.Code) return [];
        const p = await this.textModelService.createModelReference(h.uri);
        r.add(p);
        const g = p.object.textEditorModel;
        if (o && h.uri.toString() === o.getModel()?.uri.toString() && (c = o.getSelections() ?? [], t)) {
          a = c.map(y => y.getPosition());
          const b = Ew.get(o)?.getSessionEnclosingRange();
          if (b) for (let y = b.startLineNumber; y <= b.endLineNumber; y++) a.push(new Yn(y, g.getLineMaxColumn(y)));
        }
        const v = Wzo(g, a, n);
        return v.length ? v.map(b => new zM(g.uri, {
          ...b,
          text: b.text || ""
        }, g.getVersionId())) : [];
      }))).flat().filter(h => h !== void 0);
      await this.bulkEditService.apply(u, {
        label: k(7979, null),
        code: "undoredo.notebookTrimTrailingWhitespace"
      });
    } finally {
      i.report({
        increment: 100
      }), r.dispose();
    }
  }
};
Pwa = re([C(0, qt), C(1, hn), C(2, wc), C(3, wL)], Pwa);
var Lwa = class extends Mwa {
  constructor(e, t, n) {
    super(t), this.configurationService = e, this.editorService = t, this.bulkEditService = n;
  }
  async participate(e, t, n, i) {
    this.configurationService.getValue("files.trimFinalNewlines") && this.canParticipate() && (await this.doTrimFinalNewLines(e, t.reason === 2, n));
  }
  findLastNonEmptyLine(e) {
    for (let t = e.getLineCount(); t >= 1; t--) if (e.getLineLength(t)) return t;
    return 0;
  }
  async doTrimFinalNewLines(e, t, n) {
    if (!e.model || !(e.model instanceof Uxt)) return;
    const i = new We(),
      r = e.model.notebookModel,
      s = Fwa(this.editorService);
    try {
      const a = (await Promise.all(r.cells.map(async c => {
        if (c.cellKind !== eu.Code) return;
        let l = 0;
        const u = s && c.uri.toString() === s.getModel()?.uri.toString();
        if (t && u) {
          const v = s.getSelections() ?? [];
          for (const b of v) l = Math.max(l, b.selectionStartLineNumber);
        }
        const h = c.textBuffer,
          p = this.findLastNonEmptyLine(h),
          g = Math.max(p + 1, l + 1);
        if (g > h.getLineCount()) return;
        const f = new _t(g, 1, h.getLineCount(), h.getLineLastNonWhitespaceColumn(h.getLineCount()));
        if (!f.isEmpty()) return new zM(c.uri, {
          range: f,
          text: ""
        }, c.textModel?.getVersionId());
      }))).flat().filter(c => c !== void 0);
      await this.bulkEditService.apply(a, {
        label: k(7980, null),
        code: "undoredo.trimFinalNewLines"
      });
    } finally {
      n.report({
        increment: 100
      }), i.dispose();
    }
  }
};
Lwa = re([C(0, qt), C(1, hn), C(2, wL)], Lwa);
var Nwa = class extends Mwa {
  constructor(e, t, n) {
    super(n), this.configurationService = e, this.bulkEditService = t, this.editorService = n;
  }
  async participate(e, t, n, i) {
    this.configurationService.getValue(Kr.insertFinalNewline) && this.canParticipate() && (await this.doInsertFinalNewLine(e, t.reason === 2, n));
  }
  async doInsertFinalNewLine(e, t, n) {
    if (!e.model || !(e.model instanceof Uxt)) return;
    const i = new We(),
      r = e.model.notebookModel,
      s = Fwa(this.editorService);
    let o;
    s && (o = s.getSelections() ?? []);
    try {
      const c = (await Promise.all(r.cells.map(async l => {
        if (l.cellKind !== eu.Code) return;
        const u = l.textBuffer.getLineCount(),
          h = l.textBuffer.getLineFirstNonWhitespaceColumn(u) === 0;
        if (!(!u || h)) return new zM(l.uri, {
          range: new _t(u + 1, l.textBuffer.getLineLength(u), u + 1, l.textBuffer.getLineLength(u)),
          text: l.textBuffer.getEOL()
        }, l.textModel?.getVersionId());
      }))).filter(l => l !== void 0);
      await this.bulkEditService.apply(c, {
        label: k(7981, null),
        code: "undoredo.insertFinalNewLine"
      }), s && o && s.setSelections(o);
    } finally {
      n.report({
        increment: 100
      }), i.dispose();
    }
  }
};
Nwa = re([C(0, qt), C(1, wL), C(2, hn)], Nwa);
var Owa = class {
  constructor(e, t, n, i, r, s) {
    this.configurationService = e, this.logService = t, this.workspaceTrustManagementService = n, this.textModelService = i, this.instantiationService = r, this.keybindingService = s;
  }
  async participate(e, t, n, i) {
    if (!this.workspaceTrustManagementService.isWorkspaceTrusted() || !e.model || !(e.model instanceof Uxt)) return;
    let s = "";
    if (t.reason === 2) return;
    if (t.reason === 1) s = "explicit";else return;
    const o = e.model.notebookModel,
      a = this.configurationService.getValue(Kr.codeActionsOnSave),
      c = Array.isArray(a) ? a : Object.keys(a).filter(f => a[f]),
      l = this.createCodeActionsOnSave(c),
      u = l.filter(f => a[f.value] === "never" || a[f.value] === !1),
      h = l.filter(f => a[f.value] === s || a[f.value] === !0),
      p = h.filter(f => !lv.Notebook.contains(f)),
      g = h.filter(f => lv.Notebook.contains(f));
    if (g.length) {
      const f = new We();
      n.report({
        message: k(7982, null)
      });
      try {
        const v = o.cells[0],
          y = (await vV(this.textModelService.createModelReference(v.uri), f)).object.textEditorModel;
        await this.instantiationService.invokeFunction(gEr.applyOnSaveGenericCodeActions, y, g, u, n, i);
      } catch {
        this.logService.error("Failed to apply notebook code action on save");
      } finally {
        n.report({
          increment: 100
        }), f.dispose();
      }
    }
    if (p.length) {
      Array.isArray(a) || p.sort((v, b) => lv.SourceFixAll.contains(v) ? lv.SourceFixAll.contains(b) ? 0 : -1 : lv.SourceFixAll.contains(b) ? 1 : 0);
      const f = new We();
      n.report({
        message: k(7983, null)
      });
      try {
        await Promise.all(o.cells.map(async v => {
          const b = await this.textModelService.createModelReference(v.uri);
          if (f.isDisposed) {
            b.dispose();
            return;
          }
          f.add(b);
          const y = b.object.textEditorModel;
          await this.instantiationService.invokeFunction(gEr.applyOnSaveGenericCodeActions, y, p, u, n, i);
        }));
      } catch {
        this.logService.error("Failed to apply code action on save");
      } finally {
        n.report({
          increment: 100
        }), f.dispose();
      }
    }
  }
  createCodeActionsOnSave(e) {
    const t = e.map(n => new Ck(n));
    return t.filter(n => t.every(i => i.equals(n) || !i.contains(n)));
  }
};
Owa = re([C(0, qt), C(1, Gn), C(2, oE), C(3, wc), C(4, wt), C(5, Yr)], Owa);
var gEr = class OLr {
  static async checkAndRunFormatCodeAction(t, n, i, r) {
    const s = t.get(wt),
      o = t.get(wc),
      a = t.get(Gn),
      c = t.get(qt),
      l = new We();
    let u = !1;
    i.report({
      message: k(7984, null)
    });
    try {
      const h = n.cells[0],
        g = (await vV(o.createModelReference(h.uri), l)).object.textEditorModel,
        f = c.getValue(Kr.defaultFormatter);
      u = await s.invokeFunction(OLr.applyOnSaveFormatCodeAction, g, new Ck("notebook.format"), [], f, i, r);
    } catch {
      a.error("Failed to apply notebook format action on save");
    } finally {
      i.report({
        increment: 100
      }), l.dispose();
    }
    return u;
  }
  static async applyOnSaveGenericCodeActions(t, n, i, r, s, o) {
    const a = t.get(wt),
      c = t.get(sl),
      l = t.get(Yr),
      u = t.get(Gn),
      h = new class {
        constructor() {
          this._names = new Set();
        }
        _report() {
          s.report({
            message: k(7985, null, [...this._names].map(p => `'${p}'`).join(", "), "command:workbench.action.openSettings?%5B%22notebook.codeActionsOnSave%22%5D")
          });
        }
        report(p) {
          p.displayName && !this._names.has(p.displayName) && (this._names.add(p.displayName), this._report());
        }
      }();
    for (const p of i) {
      const g = await OLr.getActionsToRun(n, p, r, c, l, h, o);
      if (o.isCancellationRequested) {
        g.dispose();
        return;
      }
      try {
        for (const f of g.validActions) {
          const v = f.action.edit?.edits;
          let b = !1;
          if (!f.action.kind?.startsWith("notebook")) for (const y of v ?? []) {
            const w = y;
            if (!(w.resource && xc(w.resource, n.uri))) {
              b = !0;
              break;
            }
          }
          if (b) {
            u.warn("Failed to apply code action on save, applied to multiple resources.");
            continue;
          }
          if (s.report({
            message: k(7986, null, f.action.title)
          }), await a.invokeFunction(RIt, f, Xye.OnSave, {}, o), o.isCancellationRequested) return;
        }
      } catch {} finally {
        g.dispose();
      }
    }
  }
  static async applyOnSaveFormatCodeAction(t, n, i, r, s, o, a) {
    const c = t.get(wt),
      l = t.get(sl),
      u = t.get(Yr),
      h = t.get(Gn),
      p = new class {
        constructor() {
          this._names = new Set();
        }
        _report() {
          o.report({
            message: k(7987, null, [...this._names].map(f => `'${f}'`).join(", "), "command:workbench.action.openSettings?%5B%22notebook.defaultFormatter%22%5D")
          });
        }
        report(f) {
          f.displayName && !this._names.has(f.displayName) && (this._names.add(f.displayName), this._report());
        }
      }(),
      g = await OLr.getActionsToRun(n, i, r, l, u, p, a);
    if (g.validActions.length > 1 && !s && h.warn("More than one format code action is provided, the 0th one will be used. A default can be specified via `notebook.defaultFormatter` in your settings."), a.isCancellationRequested) return g.dispose(), !1;
    try {
      const f = s ? g.validActions.find(v => v.provider?.extensionId === s) : g.validActions[0];
      if (!f || (o.report({
        message: k(7988, null, f.action.title)
      }), await c.invokeFunction(RIt, f, Xye.OnSave, {}, a), a.isCancellationRequested)) return !1;
    } catch {
      return h.error("Failed to apply notebook format code action on save"), !1;
    } finally {
      g.dispose();
    }
    return !0;
  }
  static getActionsToRun(t, n, i, r, s, o, a) {
    return Yye(r.codeActionProvider, t, t.getFullModelRange(), {
      type: 1,
      triggerAction: D4.OnSave,
      filter: {
        include: n,
        excludes: i,
        includeSourceActions: !0
      }
    }, a);
  }
};
function Fwa(e) {
  const t = e.activeEditorPane;
  return zv(t)?.activeCodeEditor;
}
var Bwa = class extends Ee {
  constructor(e, t) {
    super(), this.instantiationService = e, this.workingCopyFileService = t, this.registerSaveParticipants();
  }
  registerSaveParticipants() {
    this._register(this.workingCopyFileService.addSaveParticipant(this.instantiationService.createInstance(Pwa))), this._register(this.workingCopyFileService.addSaveParticipant(this.instantiationService.createInstance(Owa))), this._register(this.workingCopyFileService.addSaveParticipant(this.instantiationService.createInstance(Dwa))), this._register(this.workingCopyFileService.addSaveParticipant(this.instantiationService.createInstance(Nwa))), this._register(this.workingCopyFileService.addSaveParticipant(this.instantiationService.createInstance(Lwa)));
  }
};
Bwa = re([C(0, wt), C(1, RH)], Bwa);
var Fnk = yn.as(Mu.Workbench);
Fnk.registerWorkbenchContribution(Bwa, 3), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.format",
      title: De(7937, "Format Notebook"),
      category: Jz,
      precondition: he.and(IT, Zx),
      keybinding: {
        when: mn.editorTextFocus.toNegated(),
        primary: Me.Shift | Me.Alt | ve.KeyF,
        linux: {
          primary: Me.CtrlCmd | Me.Shift | ve.KeyI
        },
        weight: 200
      },
      f1: !0,
      menu: {
        id: Le.EditorContext,
        when: he.and(mn.inCompositeEditor, mn.hasDocumentFormattingProvider),
        group: "1_modification",
        order: 1.3
      }
    });
  }
  async run(e) {
    const t = e.get(hn),
      n = e.get(wc),
      i = e.get(ZC),
      r = e.get(sl),
      s = e.get(wL),
      o = e.get(wt),
      a = zv(t.activeEditorPane);
    if (!a || !a.hasModel()) return;
    const c = a.textModel,
      l = await o.invokeFunction(gEr.checkAndRunFormatCodeAction, c, Iue.None, ur.None),
      u = new We();
    try {
      if (!l) {
        const h = await Promise.all(c.cells.map(async p => {
          const g = await n.createModelReference(p.uri);
          u.add(g);
          const f = g.object.textEditorModel,
            v = await $qo(i, r, f, 1, ur.None),
            b = [];
          if (v) {
            for (const y of v) b.push(new zM(f.uri, y, f.getVersionId()));
            return b;
          }
          return [];
        }));
        await s.apply(h.flat(), {
          label: k(7935, null),
          code: "undoredo.formatNotebook"
        });
      }
    } finally {
      u.dispose();
    }
  }
}), vo(class extends Ka {
  constructor() {
    super({
      id: "notebook.formatCell",
      label: De(7938, "Format Cell"),
      precondition: he.and(IT, Zx, mn.inCompositeEditor, mn.writable, mn.hasDocumentFormattingProvider),
      kbOpts: {
        kbExpr: he.and(mn.editorTextFocus),
        primary: Me.Shift | Me.Alt | ve.KeyF,
        linux: {
          primary: Me.CtrlCmd | Me.Shift | ve.KeyI
        },
        weight: 100
      },
      contextMenuOpts: {
        group: "1_modification",
        order: 1.301
      }
    });
  }
  async run(t, n) {
    n.hasModel() && (await t.get(wt).invokeFunction(Ngr, n, 1, Iue.None, ur.None, !0));
  }
});
var Uwa = class {
  constructor(e, t, n, i, r, s) {
    this.bulkEditService = e, this.languageFeaturesService = t, this.textModelService = n, this.editorWorkerService = i, this.configurationService = r, this._notebookService = s;
  }
  async onWillExecuteCell(e) {
    if (!this.configurationService.getValue(Kr.formatOnCellExecution)) return;
    const n = new We();
    try {
      const i = await Promise.all(e.map(async r => {
        const s = this._notebookService.getNotebookTextModel(r.notebook);
        if (!s) return [];
        let o;
        for (const h of s.cells) if (h.handle === r.cellHandle) {
          o = h;
          break;
        }
        if (!o) return [];
        const a = await this.textModelService.createModelReference(o.uri);
        n.add(a);
        const c = a.object.textEditorModel,
          l = await $qo(this.editorWorkerService, this.languageFeaturesService, c, 2, ur.None),
          u = [];
        return l ? (u.push(...l.map(h => new zM(c.uri, h, c.getVersionId()))), u) : [];
      }));
      await this.bulkEditService.apply(i.flat(), {
        label: k(7936, null),
        code: "undoredo.notebooks.onWillExecuteFormat"
      });
    } finally {
      n.dispose();
    }
  }
};
Uwa = re([C(0, wL), C(1, sl), C(2, wc), C(3, ZC), C(4, qt), C(5, P_)], Uwa);
var $wa = class extends Ee {
  constructor(e, t) {
    super(), this.instantiationService = e, this.notebookExecutionService = t, this.registerKernelExecutionParticipants();
  }
  registerKernelExecutionParticipants() {
    this._register(this.notebookExecutionService.registerExecutionParticipant(this.instantiationService.createInstance(Uwa)));
  }
};
$wa = re([C(0, wt), C(1, E_r)], $wa);
var Bnk = yn.as(Mu.Workbench);
Bnk.registerWorkbenchContribution($wa, 3), I(), we(), dn(), pr(), Vn(), ms(), Iz(), ZZ(), $i();
var VIm = "hasOpenedNotebook",
  Hwa = class extends Ee {
    constructor(e, t, n) {
      super();
      const i = YXS.bindTo(n),
        r = new b9("notebookGettingStarted2", t),
        s = r.getMemento(0, 0);
      if (s[VIm]) {
        i.set(!0);
        return;
      }
      const o = () => {
        i.set(!0), s[VIm] = !0, r.saveMemento();
      };
      if (e.activeEditor?.typeId === BC.ID) {
        o();
        return;
      }
      const a = this._register(e.onDidActiveEditorChange(() => {
        e.activeEditor?.typeId === BC.ID && (a.dispose(), o());
      }));
    }
  };
Hwa = re([C(0, hn), C(1, _n), C(2, Tn)], Hwa), yn.as(Mu.Workbench).registerWorkbenchContribution(Hwa, 3), I(), ut(), ni(), Sn(), dd();
var Unk = "notebook.toggleCellToolbarPosition",
  $nk = class extends vt {
    constructor() {
      super({
        id: Unk,
        title: De(7939, "Toggle Cell Toolbar Position"),
        menu: [{
          id: Le.NotebookCellTitle,
          group: "View",
          order: 1
        }],
        category: Jz,
        f1: !1
      });
    }
    async run(e, t) {
      const n = t && t.ui ? t.notebookEditor : void 0;
      if (n && n.hasModel()) {
        const i = n.textModel.viewType,
          r = e.get(qt),
          s = r.getValue(Kr.cellToolbarLocation),
          o = this.togglePosition(i, s);
        await r.updateValue(Kr.cellToolbarLocation, o);
      }
    }
    togglePosition(e, t) {
      if (typeof t == "string") {
        if (["left", "right", "hidden"].indexOf(t) >= 0) {
          const n = t === "right" ? "left" : "right",
            i = {
              default: t
            };
          return i[e] = n, i;
        } else {
          const n = {
            default: "right"
          };
          return n[e] = "left", n;
        }
      } else {
        const i = (t[e] ?? t.default ?? "right") === "right" ? "left" : "right",
          r = {
            ...t
          };
        return r[e] = i, r;
      }
    }
  };
Ye($nk), I(), ms(), dd(), W_(), Sn(), we(), Kg(), dw(), oc(), Ui();
var JYn = class {
  constructor(e, t, n) {
    this._markerService = e, this._configService = n, this._dispoables = t.registerProvider(this);
  }
  dispose() {
    this._dispoables.dispose();
  }
  getMarkerList(e) {
    if (!e) return;
    const t = vm.parse(e);
    if (t) return new efr(n => vm.parse(n)?.notebook.toString() === t.notebook.toString(), this._markerService, this._configService);
  }
};
JYn.ID = "workbench.contrib.markerListProvider", JYn = re([C(0, tT), C(1, Pzo), C(2, qt)], JYn);
var _in = class extends Ee {
  constructor(e, t) {
    super(), this._notebookEditor = e, this._markerService = t, this._markersOverviewRulerDecorations = [], this._update(), this._register(this._notebookEditor.onDidChangeModel(() => this._update())), this._register(this._markerService.onMarkerChanged(n => {
      n.some(i => this._notebookEditor.getCellsInRange().some(r => xc(r.uri, i))) && this._update();
    }));
  }
  _update() {
    if (!this._notebookEditor.hasModel()) return;
    const e = [];
    this._notebookEditor.getCellsInRange().forEach(t => {
      this._markerService.read({
        resource: t.uri,
        severities: ac.Error | ac.Warning
      }).forEach(i => {
        const r = i.severity === ac.Error ? sse : x5,
          s = {
            startLineNumber: i.startLineNumber,
            startColumn: i.startColumn,
            endLineNumber: i.endLineNumber,
            endColumn: i.endColumn
          };
        e.push({
          handle: t.handle,
          options: {
            overviewRuler: {
              color: r,
              modelRanges: [s],
              includeOutput: !1,
              position: W8.Right
            }
          }
        });
      });
    }), this._markersOverviewRulerDecorations = this._notebookEditor.deltaCellDecorations(this._markersOverviewRulerDecorations, e);
  }
};
_in.id = "workbench.notebook.markerDecoration", re([Bft(100)], _in.prototype, "_update", null), _in = re([C(1, tT)], _in), ls(JYn.ID, JYn, ds.BlockRestore), Tj(_in.id, _in), I(), gn(), Hr(), Cc(), wd(), ut(), Hp(), ni(), _h(), dn(), sf(), pr(), Kg(), dd();
var Hnk = "notebook.focusTop",
  Wnk = "notebook.focusBottom",
  Gnk = "notebook.focusPreviousEditor",
  jnk = "notebook.focusNextEditor",
  Vnk = "notebook.cell.focusInOutput",
  qnk = "notebook.cell.focusOutOutput",
  qIm = "notebook.centerActiveCell",
  znk = "notebook.cell.cursorPageUp",
  Knk = "notebook.cell.cursorPageUpSelect",
  Ynk = "notebook.cell.cursorPageDown",
  Xnk = "notebook.cell.cursorPageDownSelect";
Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.cell.nullAction",
      title: k(7945, null),
      keybinding: [{
        when: gYn,
        primary: ve.DownArrow,
        weight: 201
      }, {
        when: gYn,
        primary: ve.UpArrow,
        weight: 201
      }],
      f1: !1
    });
  }
  run() {}
}), Ye(class extends JR {
  constructor() {
    super({
      id: jnk,
      title: k(7946, null),
      keybinding: [{
        when: he.and(dv, AE.negate(), he.equals("config.notebook.navigation.allowNavigateToSurroundingCells", !0), he.and(he.has(QP), mn.editorTextFocus, QVt.notEqualsTo("top"), QVt.notEqualsTo("none")), mn.isEmbeddedDiffEditor.negate()),
        primary: ve.DownArrow,
        weight: v7
      }, {
        when: he.and(dv, AE.negate(), he.equals("config.notebook.navigation.allowNavigateToSurroundingCells", !0), he.and(NQ.isEqualTo("markup"), fYn.isEqualTo(!1), gSa), mn.isEmbeddedDiffEditor.negate()),
        primary: ve.DownArrow,
        weight: 200
      }, {
        when: he.and(dv, OGe),
        primary: Me.CtrlCmd | ve.DownArrow,
        mac: {
          primary: Me.WinCtrl | Me.CtrlCmd | ve.DownArrow
        },
        weight: 200
      }, {
        when: he.and(sct, AE),
        primary: Me.CtrlCmd | ve.PageDown,
        mac: {
          primary: Me.WinCtrl | ve.PageUp
        },
        weight: 201
      }]
    });
  }
  async runWithContext(t, n) {
    const i = n.notebookEditor,
      r = n.cell,
      s = i.getCellIndex(r);
    if (typeof s != "number" || s >= i.getLength() - 1) return;
    const o = i.cellAt(s + 1),
      a = o.cellKind === eu.Markup && o.getEditState() === X_.Preview ? "container" : "editor";
    await i.focusNotebookCell(o, a, {
      focusEditorLine: 1
    });
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: Gnk,
      title: k(7947, null),
      keybinding: [{
        when: he.and(dv, AE.negate(), he.equals("config.notebook.navigation.allowNavigateToSurroundingCells", !0), he.and(he.has(QP), mn.editorTextFocus, QVt.notEqualsTo("bottom"), QVt.notEqualsTo("none")), mn.isEmbeddedDiffEditor.negate()),
        primary: ve.UpArrow,
        weight: v7
      }, {
        when: he.and(dv, AE.negate(), he.equals("config.notebook.navigation.allowNavigateToSurroundingCells", !0), he.and(NQ.isEqualTo("markup"), fYn.isEqualTo(!1), gSa), mn.isEmbeddedDiffEditor.negate()),
        primary: ve.UpArrow,
        weight: 200
      }, {
        when: he.and(sct, AE),
        primary: Me.CtrlCmd | ve.PageUp,
        mac: {
          primary: Me.WinCtrl | ve.PageUp
        },
        weight: 201
      }]
    });
  }
  async runWithContext(t, n) {
    const i = n.notebookEditor,
      r = n.cell,
      s = i.getCellIndex(r);
    if (typeof s != "number" || s < 1 || i.getLength() === 0) return;
    const o = i.cellAt(s - 1),
      a = o.cellKind === eu.Markup && o.getEditState() === X_.Preview ? "container" : "editor",
      c = o.textBuffer.getLineCount();
    await i.focusNotebookCell(o, a, {
      focusEditorLine: c
    });
  }
}), Ye(class extends Y4 {
  constructor() {
    super({
      id: Hnk,
      title: k(7948, null),
      keybinding: [{
        when: he.and(dv, he.not(QP)),
        primary: Me.CtrlCmd | ve.Home,
        weight: 200
      }, {
        when: he.and(dv, he.not(QP)),
        mac: {
          primary: Me.CtrlCmd | ve.UpArrow
        },
        weight: 200
      }]
    });
  }
  async runWithContext(e, t) {
    const n = t.notebookEditor;
    if (n.getLength() === 0) return;
    const i = n.cellAt(0);
    await n.focusNotebookCell(i, "container");
  }
}), Ye(class extends Y4 {
  constructor() {
    super({
      id: Wnk,
      title: k(7949, null),
      keybinding: [{
        when: he.and(dv, he.not(QP)),
        primary: Me.CtrlCmd | ve.End,
        mac: void 0,
        weight: 200
      }, {
        when: he.and(dv, he.not(QP)),
        mac: {
          primary: Me.CtrlCmd | ve.DownArrow
        },
        weight: 200
      }]
    });
  }
  async runWithContext(e, t) {
    const n = t.notebookEditor;
    if (!n.hasModel() || n.getLength() === 0) return;
    const i = n.getLength() - 1,
      r = n.getPreviousVisibleCellIndex(i);
    if (r) {
      const s = n.cellAt(r);
      await n.focusNotebookCell(s, "container");
    }
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: Vnk,
      title: k(7950, null),
      keybinding: [{
        when: he.and(eK.negate(), xve),
        primary: Me.CtrlCmd | ve.DownArrow,
        weight: 200
      }, {
        primary: Me.CtrlCmd | Me.Shift | ve.DownArrow,
        mac: {
          primary: Me.WinCtrl | Me.CtrlCmd | ve.DownArrow
        },
        weight: 200
      }],
      precondition: he.and(dv, BGe)
    });
  }
  async runWithContext(e, t) {
    const n = t.notebookEditor,
      i = t.cell;
    return $l(0).then(() => n.focusNotebookCell(i, "output"));
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: qnk,
      title: k(7951, null),
      keybinding: {
        primary: Me.CtrlCmd | Me.Shift | ve.UpArrow,
        mac: {
          primary: Me.WinCtrl | Me.CtrlCmd | ve.UpArrow
        },
        weight: 200
      },
      precondition: he.and(dv, OGe)
    });
  }
  async runWithContext(e, t) {
    const n = t.notebookEditor,
      i = t.cell;
    await n.focusNotebookCell(i, "editor");
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: qIm,
      title: k(7952, null),
      keybinding: {
        when: dv,
        primary: Me.CtrlCmd | ve.Alt | ve.KeyL,
        mac: {
          primary: Me.WinCtrl | ve.KeyL
        },
        weight: 200
      }
    });
  }
  async runWithContext(t, n) {
    return n.notebookEditor.revealInCenter(n.cell);
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: znk,
      title: k(7953, null),
      keybinding: [{
        when: he.and(dv, he.has(QP), mn.editorTextFocus),
        primary: ve.PageUp,
        weight: v7
      }]
    });
  }
  async runWithContext(e, t) {
    YC.getEditorCommand("cursorPageUp").runCommand(e, {
      pageSize: fEr(t)
    });
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: Knk,
      title: k(7954, null),
      keybinding: [{
        when: he.and(dv, he.has(QP), mn.editorTextFocus, OGe.negate()),
        primary: Me.Shift | ve.PageUp,
        weight: v7
      }]
    });
  }
  async runWithContext(e, t) {
    YC.getEditorCommand("cursorPageUpSelect").runCommand(e, {
      pageSize: fEr(t)
    });
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: Ynk,
      title: k(7955, null),
      keybinding: [{
        when: he.and(dv, he.has(QP), mn.editorTextFocus),
        primary: ve.PageDown,
        weight: v7
      }]
    });
  }
  async runWithContext(e, t) {
    YC.getEditorCommand("cursorPageDown").runCommand(e, {
      pageSize: fEr(t)
    });
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: Xnk,
      title: k(7956, null),
      keybinding: [{
        when: he.and(dv, he.has(QP), mn.editorTextFocus, OGe.negate()),
        primary: Me.Shift | ve.PageDown,
        weight: v7
      }]
    });
  }
  async runWithContext(e, t) {
    YC.getEditorCommand("cursorPageDownSelect").runCommand(e, {
      pageSize: fEr(t)
    });
  }
});
function fEr(e) {
  const n = e.notebookEditor.getViewModel().layoutInfo,
    i = n?.fontInfo.lineHeight || 17;
  return Math.max(1, Math.floor((n?.height || 0) / i) - 2);
}
yn.as(gu.Configuration).registerConfiguration({
  id: "notebook",
  order: 100,
  type: "object",
  properties: {
    "notebook.navigation.allowNavigateToSurroundingCells": {
      type: "boolean",
      default: !0,
      markdownDescription: k(7957, null)
    }
  }
}), I(), ut(), Jt(), jMe(), Cse(), Ct(), Ky(), we(), Ar(), VD(), Sn(), _h(), nt(), W_(), pr(), oc(), us(), ms(), dd(), $i(), xzt(), Lr(), rr(), ro(), ka(), ni(), dn(), mm(), gn(), I(), dn();
var xj;
(e => {
  e.Id = "outline";
})(xj || (xj = {}));
var zIm = new Mt("outlineFollowsCursor", !1),
  KIm = new Mt("outlineFiltersOnType", !1),
  vEr = new Mt("outlineSortMode", 0),
  Wwa = new Mt("outlineAllCollapsed", !1),
  Znk = new Mt("outlineFocused", !0);
Si(), Ih();
var YIm = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  XIm = e => {
    throw TypeError(e);
  },
  Aj = (e, t) => (n, i) => t(n, i, e),
  Qnk = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && XIm("Object expected");
      var i, r;
      n && (i = t[YIm("asyncDispose")]), i === void 0 && (i = t[YIm("dispose")], n && (r = i)), typeof i != "function" && XIm("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  Jnk = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  },
  _Er = class {
    constructor(e, t, n, i, r, s) {
      this.container = e, this.iconClass = t, this.iconLabel = n, this.decoration = i, this.actionMenu = r, this.elementDisposables = s;
    }
  };
_Er.templateId = "NotebookOutlineRenderer";