var xAr = class extends GEa {
  constructor(e, t, n) {
    super(), this.editorService = e, this.editorGroupService = t, this.configurationService = n, this.onDidActiveTextEditorControlChange = this.editorService.onDidActiveEditorChange;
  }
  get configuration() {
    const e = this.configurationService.getValue().workbench?.editor;
    return {
      openEditorPinned: !e?.enablePreviewFromQuickOpen || !e?.enablePreview
    };
  }
  get activeTextEditorControl() {
    return this.editorService.activeTextEditorControl;
  }
  gotoLocation(e, t) {
    if ((t.keyMods.alt || this.configuration.openEditorPinned && t.keyMods.ctrlCmd || t.forceSideBySide) && this.editorService.activeEditor) {
      e.restoreViewState?.();
      const n = {
        selection: t.range,
        pinned: t.keyMods.ctrlCmd || this.configuration.openEditorPinned,
        preserveFocus: t.preserveFocus
      };
      this.editorGroupService.sideGroup.openEditor(this.editorService.activeEditor, n);
    } else super.gotoLocation(e, t);
  }
};
xAr = re([C(0, hn), C(1, ys), C(2, qt)], xAr);
var ZBm = class xng extends vt {
  constructor() {
    super({
      id: xng.ID,
      title: De(4985, "Go to Line/Column..."),
      f1: !0,
      keybinding: {
        weight: 200,
        when: null,
        primary: Me.CtrlCmd | ve.KeyG,
        mac: {
          primary: Me.WinCtrl | ve.KeyG
        }
      }
    });
  }
  async run(t) {
    t.get(Vs).quickAccess.show(xAr.PREFIX);
  }
};
ZBm.ID = "workbench.action.gotoLine";
var QBm = ZBm;
Ye(QBm), yn.as(aH.Quickaccess).registerQuickAccessProvider({
  ctor: xAr,
  prefix: GEa.PREFIX,
  placeholder: k(4983, null),
  helpEntries: [{
    description: k(4984, null),
    commandId: QBm.ID
  }]
}), MAo(), I(), Lr(), we(), Ls(), Dv(), kd(), hR(), ya(), rr(), Ih(), ut(), Sn(), tr(), ao(), nt(), bp(), pr(), ms(), $i(), Ul(), Dg(), I(), br(), Lr(), Cc(), rr(), wd(), Ab(), TD(), jl(), ut(), dn(), nt(), bp(), vo(class extends Ka {
  constructor() {
    super({
      id: "editor.action.formatChanges",
      label: De(7375, "Format Modified Lines"),
      precondition: he.and(mn.writable, mn.hasDocumentSelectionFormattingProvider)
    });
  }
  async run(t, n) {
    const i = t.get(wt);
    if (!n.hasModel()) return;
    const r = await i.invokeFunction(JBm, n.getModel());
    if (iy(r)) return i.invokeFunction(Lgr, n, r, 1, Iue.None, ur.None, !0);
  }
});
async function JBm(e, t) {
  const n = e.get(gWn),
    i = e.get(ZC),
    r = e.get(wc),
    s = await Akk(n, t.uri, t.getLanguageId(), xMe(t));
  if (!s) return null;
  const o = [],
    a = await r.createModelReference(s);
  try {
    if (!i.canComputeDirtyDiff(s, t.uri)) return;
    const c = await i.computeDirtyDiff(s, t.uri, !1);
    if (!iy(c)) return;
    for (const l of c) o.push(t.validateRange(new _t(l.modifiedStartLineNumber, 1, l.modifiedEndLineNumber || l.modifiedStartLineNumber, Number.MAX_SAFE_INTEGER)));
  } finally {
    a.dispose();
  }
  return o;
}
ii(), Tp(), Mp();
var nPa = class {
  constructor(e, t) {
    this.configurationService = e, this.codeEditorService = t;
  }
  async participate(e, t) {
    if (!e.textEditorModel) return;
    const n = this.configurationService.getValue("files.trimTrailingWhitespace", {
        overrideIdentifier: e.textEditorModel.getLanguageId(),
        resource: e.resource
      }),
      i = this.configurationService.getValue("files.trimTrailingWhitespaceInRegexAndStrings", {
        overrideIdentifier: e.textEditorModel.getLanguageId(),
        resource: e.resource
      });
    n && this.doTrimTrailingWhitespace(e.textEditorModel, t.reason === 2, i);
  }
  doTrimTrailingWhitespace(e, t, n) {
    let i = [],
      r = [];
    const s = AAr(e, this.codeEditorService);
    if (s && (i = s.getSelections(), t)) {
      r = i.map(c => c.getPosition());
      const a = Ew.get(s)?.getSessionEnclosingRange();
      if (a) for (let c = a.startLineNumber; c <= a.endLineNumber; c++) r.push(new Yn(c, e.getLineMaxColumn(c)));
    }
    const o = Wzo(e, r, n);
    o.length && e.pushEditOperations(i, o, a => i);
  }
};
nPa = re([C(0, qt), C(1, ic)], nPa);
function AAr(e, t) {
  let n = null;
  if (e.isAttachedToEditor()) {
    for (const i of t.listCodeEditors()) if (i.hasModel() && i.getModel() === e) {
      if (i.hasTextFocus()) return i;
      n = i;
    }
  }
  return n;
}
var iPa = class {
  constructor(e, t) {
    this.configurationService = e, this.codeEditorService = t;
  }
  async participate(e, t) {
    e.textEditorModel && this.configurationService.getValue("files.insertFinalNewline", {
      overrideIdentifier: e.textEditorModel.getLanguageId(),
      resource: e.resource
    }) && this.doInsertFinalNewLine(e.textEditorModel);
  }
  doInsertFinalNewLine(e) {
    const t = e.getLineCount(),
      n = e.getLineContent(t),
      i = eue(n) === -1;
    if (!t || i) return;
    const r = [Iv.insert(new Yn(t, e.getLineMaxColumn(t)), e.getEOL())],
      s = AAr(e, this.codeEditorService);
    s ? s.executeEdits("insertFinalNewLine", r, s.getSelections()) : e.pushEditOperations([], r, () => null);
  }
};
iPa = re([C(0, qt), C(1, ic)], iPa);
var rPa = class {
  constructor(e, t) {
    this.configurationService = e, this.codeEditorService = t;
  }
  async participate(e, t) {
    e.textEditorModel && this.configurationService.getValue("files.trimFinalNewlines", {
      overrideIdentifier: e.textEditorModel.getLanguageId(),
      resource: e.resource
    }) && this.doTrimFinalNewLines(e.textEditorModel, t.reason === 2);
  }
  findLastNonEmptyLine(e) {
    for (let t = e.getLineCount(); t >= 1; t--) if (e.getLineLength(t) > 0) return t;
    return 0;
  }
  doTrimFinalNewLines(e, t) {
    const n = e.getLineCount();
    if (n === 1) return;
    let i = [],
      r = 0;
    const s = AAr(e, this.codeEditorService);
    if (s && (i = s.getSelections(), t)) for (let l = 0, u = i.length; l < u; l++) {
      const h = i[l].positionLineNumber;
      h > r && (r = h);
    }
    const o = this.findLastNonEmptyLine(e),
      a = Math.max(o + 1, r + 1),
      c = e.validateRange(new _t(a, 1, n, e.getLineMaxColumn(n)));
    c.isEmpty() || (e.pushEditOperations(i, [Iv.delete(c)], l => i), s?.setSelections(i));
  }
};
rPa = re([C(0, qt), C(1, ic)], rPa);
var sPa = class {
  constructor(e, t, n) {
    this.configurationService = e, this.codeEditorService = t, this.instantiationService = n;
  }
  async participate(e, t, n, i) {
    if (!e.textEditorModel || t.reason === 2) return;
    const r = e.textEditorModel,
      s = {
        overrideIdentifier: r.getLanguageId(),
        resource: r.uri
      },
      o = new Iue(u => {
        n.report({
          message: k(4992, null, u.displayName || u.extensionId && u.extensionId.value || "???", "command:workbench.action.openSettings?%5B%22editor.formatOnSave%22%5D")
        });
      });
    if (!this.configurationService.getValue("editor.formatOnSave", s)) return;
    const c = AAr(r, this.codeEditorService) || r,
      l = this.configurationService.getValue("editor.formatOnSaveMode", s);
    if (l === "file") await this.instantiationService.invokeFunction(Ngr, c, 2, o, i);else {
      const u = await this.instantiationService.invokeFunction(JBm, Wp(c) ? c.getModel() : c);
      u === null && l === "modificationsIfAvailable" ? await this.instantiationService.invokeFunction(Ngr, c, 2, o, i) : u && (await this.instantiationService.invokeFunction(Lgr, c, u, 2, o, i, !1));
    }
  }
};
sPa = re([C(0, qt), C(1, ic), C(2, wt)], sPa);
var oPa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(), this.configurationService = e, this.instantiationService = t, this.languageFeaturesService = n, this.keybindingService = i, this.hostService = r, this.editorService = s, this.codeEditorService = o, this.notificationService = a, this.progressService = c, this.metricsService = l, this.remoteAgentService = u, this.MEASURED_EXTENSIONS = ["anysphere.cursor-retrieval", "dbaeumer.vscode-eslint"], this.METRICS_SAMPLE_RATE = .1, this.SLOW_THRESHOLD_MS = 5e3, this._register(this.hostService.onDidChangeFocus(() => {
      this.triggerCodeActionsCommand();
    })), this._register(this.editorService.onDidActiveEditorChange(() => {
      this.triggerCodeActionsCommand();
    }));
  }
  async triggerCodeActionsCommand() {
    if (this.configurationService.getValue("editor.codeActions.triggerOnFocusChange") && this.configurationService.getValue("files.autoSave") === "afterDelay") {
      const e = this.codeEditorService.getActiveCodeEditor()?.getModel();
      if (!e) return;
      const t = {
          overrideIdentifier: e.getLanguageId(),
          resource: e.uri
        },
        n = this.configurationService.getValue("editor.codeActionsOnSave", t);
      if (!n || Array.isArray(n)) return;
      const i = Object.keys(n).filter(o => n[o] && n[o] === "always" && lv.Source.contains(new Ck(o))),
        r = new So(),
        s = [];
      for (const o of i) s.push(new Ck(o));
      await this.applyOnSaveActions(e, s, [], Iue.None, r.token);
    }
  }
  async participate(e, t, n, i) {
    if (!e.textEditorModel) return;
    const r = e.textEditorModel,
      s = {
        overrideIdentifier: r.getLanguageId(),
        resource: r.uri
      },
      o = this.configurationService.getValue("editor.codeActionsOnSave", s);
    if (!o || t.reason === 2 || t.reason !== 1 && Array.isArray(o)) return;
    const a = Array.isArray(o) ? o : Object.keys(o).filter(h => o[h] && o[h] !== "never"),
      c = this.createCodeActionsOnSave(a);
    if (Array.isArray(o) || c.sort((h, p) => lv.SourceFixAll.contains(h) ? lv.SourceFixAll.contains(p) ? 0 : -1 : lv.SourceFixAll.contains(p) ? 1 : 0), !c.length) return;
    const l = Array.isArray(o) ? [] : Object.keys(o).filter(h => o[h] === "never" || !1).map(h => new Ck(h)),
      u = Array.isArray(o) ? c : c.filter(h => o[h.value] === "always" || (o[h.value] === "explicit" || o[h.value] === !0) && t.reason === 1);
    await this.applyOnSaveActions(r, u, l, n, i);
  }
  createCodeActionsOnSave(e) {
    const t = e.map(n => new Ck(n));
    return t.filter(n => t.every(i => i.equals(n) || !i.contains(n)));
  }
  async applyOnSaveActions(e, t, n, i, r) {
    for (const s of t) {
      const o = await this.getActionsToRun(e, s, n, r);
      if (r.isCancellationRequested) {
        o?.dispose();
        return;
      }
      if (o) try {
        for (const a of o.validActions) if (i.report({
          message: k(4993, null, a.action.title)
        }), await this.instantiationService.invokeFunction(RIt, a, Xye.OnSave, {}, r), r.isCancellationRequested) return;
      } catch {} finally {
        o.dispose();
      }
    }
  }
  async getActionsToRun(e, t, n, i) {
    const r = async (s, o, a) => {
      const c = new Promise((g, f) => {
          o.token.onCancellationRequested(() => {
            g(void 0);
          });
        }),
        l = s.extensionId,
        u = !!l && this.MEASURED_EXTENSIONS.includes(l),
        h = async g => {
          let f,
            v = !1;
          u && (f = setTimeout(() => {
            v || this.metricsService.increment({
              stat: "cursor.codeActions.slowCount",
              tags: {
                extension_id: l,
                workspace: this._getWorkspaceType()
              }
            });
          }, this.SLOW_THRESHOLD_MS));
          let b;
          const y = performance.now();
          try {
            b = await a(g);
          } finally {
            v = !0, f !== void 0 && clearTimeout(f);
          }
          const w = performance.now() - y;
          return b && u && Math.random() < this.METRICS_SAMPLE_RATE && this.metricsService.distribution({
            stat: "cursor.codeActions.latency",
            value: w,
            tags: {
              extension_id: l,
              workspace: this._getWorkspaceType()
            }
          }), b;
        },
        p = this.progressService.withProgress({
          priority: Cy.URGENT,
          location: 15,
          cancellable: k(4994, null),
          delay: 5e3
        }, h, () => o.cancel());
      return await Promise.race([c, p.catch(g => Ia(g) ? void 0 : Promise.reject(g))]);
    };
    return await Yye(this.languageFeaturesService.codeActionProvider, e, e.getFullModelRange(), {
      type: 2,
      triggerAction: D4.OnSave,
      filter: {
        include: t,
        excludes: n,
        includeSourceActions: !0
      }
    }, i, {
      wrapper: r
    });
  }
  _getWorkspaceType() {
    const e = this.remoteAgentService.getConnection()?.remoteAuthority;
    return e ? e.startsWith("ssh-remote+") ? "remote_ssh" : "other_remote" : "local";
  }
};
oPa = re([C(0, qt), C(1, wt), C(2, sl), C(3, Yr), C(4, ec), C(5, hn), C(6, ic), C(7, pi), C(8, Om), C(9, yp), C(10, Jd)], oPa);
var aPa = class extends Ee {
  constructor(e, t) {
    super(), this.instantiationService = e, this.textFileService = t, this.registerSaveParticipants();
  }
  registerSaveParticipants() {
    this._register(this.textFileService.files.addSaveParticipant(this.instantiationService.createInstance(nPa)));
    const e = this._register(this.instantiationService.createInstance(oPa));
    this._register(this.textFileService.files.addSaveParticipant(e)), this._register(this.textFileService.files.addSaveParticipant(this.instantiationService.createInstance(sPa))), this._register(this.textFileService.files.addSaveParticipant(this.instantiationService.createInstance(iPa))), this._register(this.textFileService.files.addSaveParticipant(this.instantiationService.createInstance(rPa)));
  }
};
aPa = re([C(0, wt), C(1, tm)], aPa);
var DRk = yn.as(Mu.Workbench);
DRk.registerWorkbenchContribution(aPa, 3), I(), ut(), ni(), Sn(), dn(), kd(), _Ye(), ya(), vf();
var e5m = class Ang extends vt {
  constructor() {
    super({
      id: Ang.ID,
      title: {
        ...De(4996, "Toggle Column Selection Mode"),
        mnemonicTitle: k(4995, null)
      },
      f1: !0,
      toggled: he.equals("config.editor.columnSelection", !0),
      menu: {
        id: Le.MenubarSelectionMenu,
        group: "4_config",
        order: 2
      }
    });
  }
  async run(t) {
    const n = t.get(qt),
      i = t.get(ic),
      r = n.getValue("editor.columnSelection"),
      s = this._getCodeEditor(i);
    await n.updateValue("editor.columnSelection", !r);
    const o = n.getValue("editor.columnSelection");
    if (!s || s !== this._getCodeEditor(i) || r === o || !s.hasModel() || typeof r != "boolean" || typeof o != "boolean") return;
    const a = s._getViewModel();
    if (s.getOption(22)) {
      const c = s.getSelection(),
        l = new Yn(c.selectionStartLineNumber, c.selectionStartColumn),
        u = a.coordinatesConverter.convertModelPositionToViewPosition(l),
        h = new Yn(c.positionLineNumber, c.positionColumn),
        p = a.coordinatesConverter.convertModelPositionToViewPosition(h);
      XO.MoveTo.runCoreEditorCommand(a, {
        position: l,
        viewPosition: u
      });
      const g = a.cursorConfig.visibleColumnFromColumn(a, p);
      XO.ColumnSelect.runCoreEditorCommand(a, {
        position: h,
        viewPosition: p,
        doColumnSelect: !0,
        mouseColumn: g + 1
      });
    } else {
      const c = a.getCursorColumnSelectData(),
        l = a.cursorConfig.columnFromVisibleColumn(a, c.fromViewLineNumber, c.fromViewVisualColumn),
        u = a.coordinatesConverter.convertViewPositionToModelPosition(new Yn(c.fromViewLineNumber, l)),
        h = a.cursorConfig.columnFromVisibleColumn(a, c.toViewLineNumber, c.toViewVisualColumn),
        p = a.coordinatesConverter.convertViewPositionToModelPosition(new Yn(c.toViewLineNumber, h));
      s.setSelection(new Ja(u.lineNumber, u.column, p.lineNumber, p.column));
    }
  }
  _getCodeEditor(t) {
    const n = t.getFocusedCodeEditor();
    return n || t.getActiveCodeEditor();
  }
};
e5m.ID = "editor.action.toggleColumnSelection";
var PRk = e5m;
Ye(PRk), I(), ut(), ni(), Sn(), dn(), Uu();
var t5m = class Rng extends vt {
  constructor() {
    super({
      id: Rng.ID,
      title: {
        ...De(4998, "Toggle Minimap"),
        mnemonicTitle: k(4997, null)
      },
      category: Kn.View,
      f1: !0,
      toggled: he.equals("config.editor.minimap.enabled", !0),
      menu: {
        id: Le.MenubarAppearanceMenu,
        group: "4_editor",
        order: 1
      }
    });
  }
  async run(t) {
    const n = t.get(qt),
      i = !n.getValue("editor.minimap.enabled");
    return n.updateValue("editor.minimap.enabled", i);
  }
};
t5m.ID = "editor.action.toggleMinimap";
var LRk = t5m;
Ye(LRk), I(), ut(), ni(), Uu(), Hr(), dki();
var NRk = class extends vt {
  constructor() {
    super({
      id: "editor.action.toggleOvertypeInsertMode",
      title: {
        ...De(5004, "Toggle Overtype/Insert Mode"),
        mnemonicTitle: k(5003, null)
      },
      metadata: {
        description: De(5005, "Toggle between overtype and insert mode")
      },
      keybinding: {
        weight: 200,
        primary: ve.Insert,
        mac: {
          primary: Me.Alt | Me.CtrlCmd | ve.KeyO
        }
      },
      f1: !0,
      category: Kn.View
    });
  }
  async run(e) {
    const n = dYe.getInputMode() === "insert" ? "overtype" : "insert";
    dYe.setInputMode(n);
  }
};
Ye(NRk), I(), we(), qn(), ut(), ni(), Sn(), dn(), pr(), ms();
var cPa = class T7a extends vt {
  constructor() {
    super({
      id: T7a.ID,
      title: De(5002, "Toggle Multi-Cursor Modifier"),
      f1: !0
    });
  }
  run(t) {
    const n = t.get(qt),
      r = n.getValue("editor").multiCursorModifier === "ctrlCmd" ? "alt" : "ctrlCmd";
    return n.updateValue(T7a.multiCursorModifierConfigurationKey, r);
  }
};
cPa.ID = "workbench.action.toggleMultiCursorModifier", cPa.multiCursorModifierConfigurationKey = "editor.multiCursorModifier";
var lPa = cPa,
  uPa = new Mt("multiCursorModifier", "altKey"),
  dPa = class extends Ee {
    constructor(e, t) {
      super(), this.configurationService = e, this._multiCursorModifier = uPa.bindTo(t), this._update(), this._register(e.onDidChangeConfiguration(n => {
        n.affectsConfiguration("editor.multiCursorModifier") && this._update();
      }));
    }
    _update() {
      const t = this.configurationService.getValue("editor").multiCursorModifier === "ctrlCmd" ? "ctrlCmd" : "altKey";
      this._multiCursorModifier.set(t);
    }
  };
dPa = re([C(0, qt), C(1, Tn)], dPa), yn.as(Mu.Workbench).registerWorkbenchContribution(dPa, 3), Ye(lPa), Fn.appendMenuItem(Le.MenubarSelectionMenu, {
  group: "4_config",
  command: {
    id: lPa.ID,
    title: k(4999, null)
  },
  when: uPa.isEqualTo("ctrlCmd"),
  order: 1
}), Fn.appendMenuItem(Le.MenubarSelectionMenu, {
  group: "4_config",
  command: {
    id: lPa.ID,
    title: k(Di ? 5e3 : 5001, null)
  },
  when: uPa.isEqualTo("altKey"),
  order: 1
}), I(), ut(), ni(), Sn(), dn(), Uu();
var n5m = class Mng extends vt {
  constructor() {
    super({
      id: Mng.ID,
      title: {
        ...De(5007, "Toggle Control Characters"),
        mnemonicTitle: k(5006, null)
      },
      category: Kn.View,
      f1: !0,
      toggled: he.equals("config.editor.renderControlCharacters", !0),
      menu: {
        id: Le.MenubarAppearanceMenu,
        group: "4_editor",
        order: 5
      }
    });
  }
  run(t) {
    const n = t.get(qt),
      i = !n.getValue("editor.renderControlCharacters");
    return n.updateValue("editor.renderControlCharacters", i);
  }
};
n5m.ID = "editor.action.toggleRenderControlCharacter";
var ORk = n5m;
Ye(ORk), I(), ut(), ni(), Sn(), dn(), Uu();
var i5m = class Dng extends vt {
  constructor() {
    super({
      id: Dng.ID,
      title: {
        ...De(5009, "Toggle Render Whitespace"),
        mnemonicTitle: k(5008, null)
      },
      category: Kn.View,
      f1: !0,
      toggled: he.notEquals("config.editor.renderWhitespace", "none"),
      menu: {
        id: Le.MenubarAppearanceMenu,
        group: "4_editor",
        order: 4
      }
    });
  }
  run(t) {
    const n = t.get(qt),
      i = n.getValue("editor.renderWhitespace");
    let r;
    return i === "none" ? r = "all" : r = "none", n.updateValue("editor.renderWhitespace", r);
  }
};
i5m.ID = "editor.action.toggleRenderWhitespace";
var FRk = i5m;
Ye(FRk), I(), Cc(), kd(), hHi(), Sn(), dn(), nt(), tr(), Vn();
var hPa = class extends uhe {
  constructor(e, t, n, i, r, s, o) {
    super(!1, e, t, n, i, r, s, o);
  }
};
hPa = re([C(1, Tn), C(2, ic), C(3, pi), C(4, wt), C(5, _n), C(6, qt)], hPa), vp(uhe.ID, hPa, 4), I(), Cc(), I(), we();
var pPa = class extends Ee {
  constructor(e) {
    super(), this.editor = e, this._register(this.editor.onDidChangeModel(() => this.updatePlaceholder())), this._register(this.editor.onDidChangeModelContent(() => this.updatePlaceholder())), this.updatePlaceholder();
  }
  updatePlaceholder() {
    const e = this.editor.getModel();
    if (!e) return;
    const t = e.uri,
      n = t.fsPath || t.path,
      i = n.includes(".cursor/commands/") && (n.endsWith(".md") || n.endsWith(".txt"));
    i && e.getValueLength() === 0 ? this.editor.updateOptions({
      placeholder: "Write your instructions for the agent here..."
    }) : i && this.editor.updateOptions({
      placeholder: void 0
    });
  }
};
pPa.ID = "editor.contrib.cursorCommandPlaceholder", vp(pPa.ID, pPa, 0);
var BRk = yn.as(Mu.Workbench);
BRk.registerWorkbenchContribution(IAr, 3), I(), ut(), ni(), ao(), Uu(), wi(), we(), DI(), Jt(), cw(), Ct(), f$();
var URk = class Wri extends vt {
  constructor() {
    super({
      id: "workbench.action.toggleKeybindingsLog",
      title: De(7448, "Toggle Keyboard Shortcuts Troubleshooting"),
      category: Kn.Developer,
      f1: !0
    });
  }
  run(t) {
    if (t.get(Yr).toggleLogging() && t.get(Wn).executeCommand(pyr), Wri.disposable) {
      Wri.disposable.dispose(), Wri.disposable = void 0;
      return;
    }
    const i = t.get(kC),
      r = new We(),
      s = i.activeContainer,
      o = Ze(s, ze(".focus-troubleshooting-marker"));
    r.add(en(() => o.remove()));
    const a = pS(void 0, void 0, r);
    FW(".focus-troubleshooting-marker", `
			position: fixed;
			pointer-events: none;
			z-index: 100000;
			background-color: rgba(255, 0, 0, 0.2);
			border: 2px solid rgba(255, 0, 0, 0.8);
			border-radius: 2px;
			display: none;
		`, a);
    const c = r.add(new be());
    function l(u, h) {
      h.add(h.add(new _p(u, "keydown", !0)).event(p => c.fire(p)));
    }
    for (const {
      window: u,
      disposables: h
    } of TV()) l(u, h);
    r.add(TU(({
      window: u,
      disposables: h
    }) => l(u, h))), r.add(i.onDidChangeActiveContainer(() => {
      i.activeContainer.appendChild(o);
    })), r.add(c.event(u => {
      const h = u.target;
      if (h) {
        const p = Nk(h);
        o.style.top = `${p.top}px`, o.style.left = `${p.left}px`, o.style.width = `${p.width}px`, o.style.height = `${p.height}px`, o.style.display = "block", setTimeout(() => {
          o.style.display = "none";
        }, 800);
      }
    })), Wri.disposable = r;
  }
};
Ye(URk), I(), ut(), ni(), wi(), Mn(), F3(), pr(), ms(), I(), wI(), ga(), Ui(), Qt(), El(), VD(), ut(), ni(), Wi(), xu(), lo(), tc(), di(), Dg(), py();
var mPa;
(e => {
  function t(n) {
    return !!n && Ae.isUri(n.filepath);
  }
  e.is = t;
})(mPa || (mPa = {}));
async function $Rk(e, t, n, i) {
  const r = [],
    s = [],
    o = new Set(),
    a = new Map();
  for (const l of await e.getSnippetFiles()) if (l.source !== 3) if (l.isGlobalSnippets) {
    await l.load();
    const u = new Set();
    let h;
    e: for (const v of l.data) {
      h || (h = v.source);
      for (const b of v.scopes) {
        const y = n.getLanguageName(b);
        if (y) if (u.size >= 4) {
          u.add(`${y}...`);
          break e;
        } else u.add(y);
      }
    }
    const p = {
      label: _o(l.location),
      filepath: l.location,
      description: u.size === 0 ? k(9667, null) : k(9668, null, [...u].join(", "))
    };
    if (r.push(p), !h) continue;
    const g = k(9669, null, h, i.getUriLabel(l.location, {
        relative: !0
      })),
      f = a.get(_o(l.location));
    f && (p.detail = g, f.snippet.detail = f.detail), a.set(_o(l.location), {
      snippet: p,
      detail: g
    });
  } else {
    const u = _o(l.location).replace(/\.json$/, "");
    r.push({
      label: _o(l.location),
      description: `(${n.getLanguageName(u) ?? u})`,
      filepath: l.location
    }), o.add(u);
  }
  const c = t.currentProfile.snippetsHome;
  for (const l of n.getRegisteredLanguageIds()) {
    const u = n.getLanguageName(l);
    u && !o.has(l) && s.push({
      label: l,
      description: `(${u})`,
      filepath: Zr(c, `${l}.json`),
      hint: !0,
      iconClasses: qWt(l)
    });
  }
  return r.sort((l, u) => {
    const h = fD(l.filepath.path),
      p = fD(u.filepath.path);
    return h === p ? l.label.localeCompare(u.label) : h === ".code-snippets" ? -1 : 1;
  }), s.sort((l, u) => l.label.localeCompare(u.label)), {
    existing: r,
    future: s
  };
}
async function r5m(e, t, n, i, r, s) {
  function o(l) {
    const u = fD(l) !== ".code-snippets" ? `${l}.code-snippets` : l;
    return Zr(t, u);
  }
  await i.createFolder(t);
  const a = await n.input({
    placeHolder: k(9670, null),
    async validateInput(l) {
      if (!l) return k(9671, null);
      if (!Wts(l)) return k(9672, null, l);
      if (await i.exists(o(l))) return k(9673, null, l);
    }
  });
  if (!a) return;
  const c = o(a);
  await r.write(c, ["{", "	// Place your " + e + " snippets here. Each snippet is defined under a snippet name and has a scope, prefix, body and ", "	// description. Add comma separated ids of the languages where the snippet is applicable in the scope field. If scope ", "	// is left empty or omitted, the snippet gets applied to all languages. The prefix is what is ", "	// used to trigger the snippet and the body will be expanded and inserted. Possible variables are: ", "	// $1, $2 for tab stops, $0 for the final cursor position, and ${1:label}, ${2:another} for placeholders. ", "	// Placeholders with the same ids are connected.", "	// Example:", '	// "Print to console": {', '	// 	"scope": "javascript,typescript",', '	// 	"prefix": "log",', '	// 	"body": [', `	// 		"console.log('$1');",`, '	// 		"$2"', "	// 	],", '	// 	"description": "Log output to console"', "	// }", "}"].join(`
`)), await s.open(c);
}
async function HRk(e, t, n) {
  if (await t.exists(e.filepath)) return;
  const i = ["{", "	// Place your snippets for " + e.label + " here. Each snippet is defined under a snippet name and has a prefix, body and ", "	// description. The prefix is what is used to trigger the snippet and the body will be expanded and inserted. Possible variables are:", "	// $1, $2 for tab stops, $0 for the final cursor position, and ${1:label}, ${2:another} for placeholders. Placeholders with the ", "	// same ids are connected.", "	// Example:", '	// "Print to console": {', '	// 	"prefix": "log",', '	// 	"body": [', `	// 		"console.log('$1');",`, '	// 		"$2"', "	// 	],", '	// 	"description": "Log output to console"', "	// }", "}"].join(`
`);
  await n.write(e.filepath, i);
}
var WRk = class extends DIm {
  constructor() {
    super({
      id: "workbench.action.openSnippets",
      title: De(9683, "Configure Snippets"),
      shortTitle: {
        ...De(9684, "Snippets"),
        mnemonicTitle: k(9674, null)
      },
      f1: !0,
      menu: [{
        id: Le.MenubarPreferencesMenu,
        group: "2_configuration",
        order: 5
      }, {
        id: Le.GlobalActivity,
        group: "2_configuration",
        order: 5
      }]
    });
  }
  async run(e) {
    const t = e.get(xIe),
      n = e.get(Vs),
      i = e.get(zs),
      r = e.get(gc),
      s = e.get(Z_),
      o = e.get(ei),
      a = e.get(Mi),
      c = e.get(tm),
      l = e.get(pc),
      u = await $Rk(t, s, r, l),
      h = u.existing,
      p = [{
        scope: k(9675, null),
        label: k(9676, null),
        uri: s.currentProfile.snippetsHome
      }],
      g = [];
    for (const v of o.getWorkspace().folders) g.push({
      scope: k(9677, null, v.name),
      label: k(9678, null, v.name),
      uri: v.toResource(".vscode")
    });
    h.length > 0 ? (h.unshift({
      type: "separator",
      label: k(9679, null)
    }), h.push({
      type: "separator",
      label: k(9680, null)
    })) : h.push({
      type: "separator",
      label: k(9681, null)
    });
    const f = await n.pick([].concat(h, p, g, u.future), {
      placeHolder: k(9682, null),
      matchOnDescription: !0
    });
    if (p.indexOf(f) >= 0) return r5m(f.scope, f.uri, n, a, c, i);
    if (g.indexOf(f) >= 0) return r5m(f.scope, f.uri, n, a, c, i);
    if (mPa.is(f)) return f.hint && (await HRk(f, a, c)), i.open(f.filepath);
  }
};
I(), wd(), El(), ut(), Lp(), nt(), I(), ut(), tc(), Si(), Ar(), Ct(), we();
async function s5m(e, t) {
  const n = e.get(xIe),
    i = e.get(Vs);
  let r;
  Array.isArray(t) ? r = t : r = await n.getSnippets(t, {
    includeDisabledSnippets: !0,
    includeNoPrefixSnippets: !0
  }), r.sort((l, u) => l.snippetSource - u.snippetSource);
  const s = () => {
      const l = [];
      let u;
      for (const h of r) {
        const p = {
          label: h.prefix || h.name,
          detail: h.description || h.body,
          snippet: h
        };
        if (!u || u.snippetSource !== h.snippetSource || u.source !== h.source) {
          let g = "";
          switch (h.snippetSource) {
            case 1:
              g = k(9696, null);
              break;
            case 3:
              g = h.source;
              break;
            case 2:
              g = k(9697, null);
              break;
          }
          l.push({
            type: "separator",
            label: g
          });
        }
        h.snippetSource === 3 && (n.isEnabled(h) ? p.buttons = [{
          iconClass: Ft.asClassName(Oe.eyeClosed),
          tooltip: k(9698, null)
        }] : (p.description = k(9699, null), p.buttons = [{
          iconClass: Ft.asClassName(Oe.eye),
          tooltip: k(9700, null)
        }])), l.push(p), u = h;
      }
      return l;
    },
    o = new We(),
    a = o.add(i.createQuickPick({
      useSeparators: !0
    }));
  a.placeholder = k(9701, null), a.matchOnDetail = !0, a.ignoreFocusOut = !1, a.keepScrollPosition = !0, o.add(a.onDidTriggerItemButton(l => {
    const u = n.isEnabled(l.item.snippet);
    n.updateEnablement(l.item.snippet, !u), a.items = s();
  })), a.items = s(), a.items.length || (a.validationMessage = k(9702, null)), a.show(), await Promise.race([It.toPromise(a.onDidAccept), It.toPromise(a.onDidHide)]);
  const c = a.selectedItems[0]?.snippet;
  return o.dispose(), c;
}
var gPa = class E7a {
  constructor(t, n, i) {
    this.snippet = t, this.name = n, this.langId = i;
  }
  static fromUser(t) {
    if (!t || typeof t != "object") return E7a._empty;
    let {
      snippet: n,
      name: i,
      langId: r
    } = t;
    return typeof n != "string" && (n = void 0), typeof i != "string" && (i = void 0), typeof r != "string" && (r = void 0), new E7a(n, i, r);
  }
};
gPa._empty = new gPa(void 0, void 0, void 0);
var GRk = gPa,
  jRk = class extends PIm {
    constructor() {
      super({
        id: "editor.action.insertSnippet",
        title: De(9687, "Insert Snippet"),
        f1: !0,
        precondition: mn.writable,
        metadata: {
          description: "Insert Snippet",
          args: [{
            name: "args",
            schema: {
              type: "object",
              properties: {
                snippet: {
                  type: "string"
                },
                langId: {
                  type: "string"
                },
                name: {
                  type: "string"
                }
              }
            }
          }]
        }
      });
    }
    async runEditorCommand(e, t, n) {
      const i = e.get(gc),
        r = e.get(xIe);
      if (!t.hasModel()) return;
      const s = e.get(Fu),
        o = e.get(wt),
        a = await new Promise((l, u) => {
          const {
              lineNumber: h,
              column: p
            } = t.getPosition(),
            {
              snippet: g,
              name: f,
              langId: v
            } = GRk.fromUser(n);
          if (g) return l(new Hta(!1, [], "", "", "", g, "", 1, `random/${Math.random()}`));
          let b;
          if (v) {
            if (!i.isRegisteredLanguageId(v)) return l(void 0);
            b = v;
          } else t.getModel().tokenization.tokenizeIfCheap(h), b = t.getModel().getLanguageIdAtPosition(h, p), i.getLanguageName(b) || (b = t.getModel().getLanguageId());
          f ? r.getSnippets(b, {
            includeNoPrefixSnippets: !0
          }).then(y => y.find(w => w.name === f)).then(l, u) : l(o.invokeFunction(s5m, b));
        });
      if (!a) return;
      let c;
      a.needsClipboard && (c = await s.readText()), t.focus(), Ew.get(t)?.insert(a.codeSnippet, {
        clipboardText: c
      }), r.updateUsageTimestamp(a);
    }
  };
I(), wd(), Lp(), dn(), nt(), ut();
async function o5m(e, t, n, i) {
  const {
    lineNumber: r,
    column: s
  } = n;
  t.tokenization.tokenizeIfCheap(r);
  const o = t.getLanguageIdAtPosition(r, s);
  return (await e.getSnippets(o, {
    includeNoPrefixSnippets: !0,
    includeDisabledSnippets: i
  })).filter(c => c.usesSelection);
}
var a5m = class Png extends PIm {
  constructor() {
    super({
      ...Png.options,
      precondition: he.and(mn.writable, mn.hasNonEmptySelection),
      f1: !0
    });
  }
  async runEditorCommand(t, n) {
    if (!n.hasModel()) return;
    const i = t.get(wt),
      r = t.get(xIe),
      s = t.get(Fu),
      o = await o5m(r, n.getModel(), n.getPosition(), !0);
    if (!o.length) return;
    const a = await i.invokeFunction(s5m, o);
    if (!a) return;
    let c;
    a.needsClipboard && (c = await s.readText()), n.focus(), Ew.get(n)?.insert(a.codeSnippet, {
      clipboardText: c
    }), r.updateUsageTimestamp(a);
  }
};
a5m.options = {
  id: "editor.action.surroundWithSnippet",
  title: De(9688, "Surround with Snippet...")
};
var fPa = a5m;
I(), we(), vf(), Ih(), ut(), Sn(), nt();
var JMt = class {
  constructor(e) {
    this._snippetService = e;
  }
  async provideCodeActions(e, t) {
    if (t.isEmpty()) return;
    const n = Ja.isISelection(t) ? t.getPosition() : t.getStartPosition(),
      i = await o5m(this._snippetService, e, n, !1);
    if (!i.length) return;
    const r = [];
    for (const s of i) {
      if (r.length >= JMt._MAX_CODE_ACTIONS) {
        r.push(JMt._overflowCommandCodeAction);
        break;
      }
      r.push({
        title: k(9690, null, s.name),
        kind: lv.SurroundWith.value,
        edit: c5m(e, t, s)
      });
    }
    return {
      actions: r,
      dispose() {}
    };
  }
};
JMt._MAX_CODE_ACTIONS = 4, JMt._overflowCommandCodeAction = {
  kind: lv.SurroundWith.value,
  title: k(9689, null),
  command: {
    id: fPa.options.id,
    title: fPa.options.title.value
  }
}, JMt = re([C(0, xIe)], JMt);
var eDt = class {
  constructor(e) {
    this._snippetService = e, this.providedCodeActionKinds = [lv.SurroundWith.value];
  }
  async provideCodeActions(e) {
    if (e.getValueLength() !== 0) return;
    const t = await this._snippetService.getSnippets(e.getLanguageId(), {
        fileTemplateSnippets: !0,
        includeNoPrefixSnippets: !0
      }),
      n = [];
    for (const i of t) {
      if (n.length >= eDt._MAX_CODE_ACTIONS) {
        n.push(eDt._overflowCommandCodeAction);
        break;
      }
      n.push({
        title: k(9692, null, i.name),
        kind: lv.SurroundWith.value,
        edit: c5m(e, e.getFullModelRange(), i)
      });
    }
    return {
      actions: n,
      dispose() {}
    };
  }
};
eDt._MAX_CODE_ACTIONS = 4, eDt._overflowCommandCodeAction = {
  title: k(9691, null),
  kind: lv.SurroundWith.value,
  command: {
    id: Cwa.Id,
    title: ""
  }
}, eDt = re([C(0, xIe)], eDt);
function c5m(e, t, n) {
  return {
    edits: [{
      versionId: e.getVersionId(),
      resource: e.uri,
      textEdit: {
        range: t,
        text: n.body,
        insertAsSnippet: !0
      }
    }]
  };
}
var vPa = class {
  constructor(e, t, n) {
    this._store = new We();
    const i = "editor.snippets.codeActions.enabled",
      r = new We(),
      s = () => {
        r.clear(), n.getValue(i) && (r.add(t.codeActionProvider.register("*", e.createInstance(JMt))), r.add(t.codeActionProvider.register("*", e.createInstance(eDt))));
      };
    s(), this._store.add(n.onDidChangeConfiguration(o => o.affectsConfiguration(i) && s())), this._store.add(r);
  }
  dispose() {
    this._store.dispose();
  }
};