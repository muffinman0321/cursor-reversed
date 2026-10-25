var DJc = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super(), this.configurationService = t, this.instantiationService = e, this.languageFeaturesService = n, this.keybindingService = i, this.hostService = r, this.editorService = s, this.codeEditorService = o, this.notificationService = a, this.progressService = l, this.metricsService = c, this.remoteAgentService = u, this.MEASURED_EXTENSIONS = ["anysphere.cursor-retrieval", "dbaeumer.vscode-eslint"], this.METRICS_SAMPLE_RATE = .1, this.SLOW_THRESHOLD_MS = 5e3, this._register(this.hostService.onDidChangeFocus(() => {
      this.triggerCodeActionsCommand();
    })), this._register(this.editorService.onDidActiveEditorChange(() => {
      this.triggerCodeActionsCommand();
    }));
  }
  async triggerCodeActionsCommand() {
    if (this.configurationService.getValue("editor.codeActions.triggerOnFocusChange") && this.configurationService.getValue("files.autoSave") === "afterDelay") {
      const t = this.codeEditorService.getActiveCodeEditor()?.getModel();
      if (!t) return;
      const e = {
          overrideIdentifier: t.getLanguageId(),
          resource: t.uri
        },
        n = this.configurationService.getValue("editor.codeActionsOnSave", e);
      if (!n || Array.isArray(n)) return;
      const i = Object.keys(n).filter(o => n[o] && n[o] === "always" && dS.Source.contains(new PC(o))),
        r = new Al(),
        s = [];
      for (const o of i) s.push(new PC(o));
      await this.applyOnSaveActions(t, s, [], dRe.None, r.token);
    }
  }
  async participate(t, e, n, i) {
    if (!t.textEditorModel) return;
    const r = t.textEditorModel,
      s = {
        overrideIdentifier: r.getLanguageId(),
        resource: r.uri
      },
      o = this.configurationService.getValue("editor.codeActionsOnSave", s);
    if (!o || e.reason === 2 || e.reason !== 1 && Array.isArray(o)) return;
    const a = Array.isArray(o) ? o : Object.keys(o).filter(d => o[d] && o[d] !== "never"),
      l = this.createCodeActionsOnSave(a);
    if (Array.isArray(o) || l.sort((d, h) => dS.SourceFixAll.contains(d) ? dS.SourceFixAll.contains(h) ? 0 : -1 : dS.SourceFixAll.contains(h) ? 1 : 0), !l.length) return;
    const c = Array.isArray(o) ? [] : Object.keys(o).filter(d => o[d] === "never" || !1).map(d => new PC(d)),
      u = Array.isArray(o) ? l : l.filter(d => o[d.value] === "always" || (o[d.value] === "explicit" || o[d.value] === !0) && e.reason === 1);
    await this.applyOnSaveActions(r, u, c, n, i);
  }
  createCodeActionsOnSave(t) {
    const e = t.map(n => new PC(n));
    return e.filter(n => e.every(i => i.equals(n) || !i.contains(n)));
  }
  async applyOnSaveActions(t, e, n, i, r) {
    for (const s of e) {
      const o = await this.getActionsToRun(t, s, n, r);
      if (r.isCancellationRequested) {
        o?.dispose();
        return;
      }
      if (o) try {
        for (const a of o.validActions) if (i.report({
          message: D(4993, null, a.action.title)
        }), await this.instantiationService.invokeFunction(Aqs, a, gpt.OnSave, {}, r), r.isCancellationRequested) return;
      } catch {} finally {
        o.dispose();
      }
    }
  }
  async getActionsToRun(t, e, n, i) {
    const r = async (s, o, a) => {
      const l = new Promise((p, f) => {
          o.token.onCancellationRequested(() => {
            p(void 0);
          });
        }),
        c = s.extensionId,
        u = !!c && this.MEASURED_EXTENSIONS.includes(c),
        d = async p => {
          let f,
            g = !1;
          u && (f = setTimeout(() => {
            g || this.metricsService.increment({
              stat: "cursor.codeActions.slowCount",
              tags: {
                extension_id: c,
                workspace: this._getWorkspaceType()
              }
            });
          }, this.SLOW_THRESHOLD_MS));
          let _;
          const b = performance.now();
          try {
            _ = await a(p);
          } finally {
            g = !0, f !== void 0 && clearTimeout(f);
          }
          const y = performance.now() - b;
          return _ && u && Math.random() < this.METRICS_SAMPLE_RATE && this.metricsService.distribution({
            stat: "cursor.codeActions.latency",
            value: y,
            tags: {
              extension_id: c,
              workspace: this._getWorkspaceType()
            }
          }), _;
        },
        h = this.progressService.withProgress({
          priority: $S.URGENT,
          location: 15,
          cancellable: D(4994, null),
          delay: 5e3
        }, d, () => o.cancel());
      return await Promise.race([l, h.catch(p => Ra(p) ? void 0 : Promise.reject(p))]);
    };
    return await KXe(this.languageFeaturesService.codeActionProvider, t, t.getFullModelRange(), {
      type: 2,
      triggerAction: Bee.OnSave,
      filter: {
        include: e,
        excludes: n,
        includeSourceActions: !0
      }
    }, i, {
      wrapper: r
    });
  }
  _getWorkspaceType() {
    const t = this.remoteAgentService.getConnection()?.remoteAuthority;
    return t ? t.startsWith("ssh-remote+") ? "remote_ssh" : "other_remote" : "local";
  }
};
DJc = Ae([F(0, fi), F(1, _n), F(2, Dd), F(3, Nl), F(4, Ec), F(5, mr), F(6, Xu), F(7, $r), F(8, HS), F(9, Mh), F(10, Fh)], DJc);
var NJc = class extends at {
  constructor(t, e) {
    super(), this.instantiationService = t, this.textFileService = e, this.registerSaveParticipants();
  }
  registerSaveParticipants() {
    this._register(this.textFileService.files.addSaveParticipant(this.instantiationService.createInstance(AJc)));
    const t = this._register(this.instantiationService.createInstance(DJc));
    this._register(this.textFileService.files.addSaveParticipant(t)), this._register(this.textFileService.files.addSaveParticipant(this.instantiationService.createInstance(MJc))), this._register(this.textFileService.files.addSaveParticipant(this.instantiationService.createInstance(RJc))), this._register(this.textFileService.files.addSaveParticipant(this.instantiationService.createInstance(PJc)));
  }
};
NJc = Ae([F(0, _n), F(1, lv)], NJc);
var OTI = Ui.as(gf.Workbench);
OTI.registerWorkbenchContribution(NJc, 3), E(), Lt(), ss(), ur(), Vi(), lf(), Zvn(), qc(), wy();
var D6b = class tgy extends ln {
  constructor() {
    super({
      id: tgy.ID,
      title: {
        ...xt(4996, "Toggle Column Selection Mode"),
        mnemonicTitle: D(4995, null)
      },
      f1: !0,
      toggled: ft.equals("config.editor.columnSelection", !0),
      menu: {
        id: Nt.MenubarSelectionMenu,
        group: "4_config",
        order: 2
      }
    });
  }
  async run(e) {
    const n = e.get(fi),
      i = e.get(Xu),
      r = n.getValue("editor.columnSelection"),
      s = this._getCodeEditor(i);
    await n.updateValue("editor.columnSelection", !r);
    const o = n.getValue("editor.columnSelection");
    if (!s || s !== this._getCodeEditor(i) || r === o || !s.hasModel() || typeof r != "boolean" || typeof o != "boolean") return;
    const a = s._getViewModel();
    if (s.getOption(22)) {
      const l = s.getSelection(),
        c = new rr(l.selectionStartLineNumber, l.selectionStartColumn),
        u = a.coordinatesConverter.convertModelPositionToViewPosition(c),
        d = new rr(l.positionLineNumber, l.positionColumn),
        h = a.coordinatesConverter.convertModelPositionToViewPosition(d);
      nB.MoveTo.runCoreEditorCommand(a, {
        position: c,
        viewPosition: u
      });
      const p = a.cursorConfig.visibleColumnFromColumn(a, h);
      nB.ColumnSelect.runCoreEditorCommand(a, {
        position: d,
        viewPosition: h,
        doColumnSelect: !0,
        mouseColumn: p + 1
      });
    } else {
      const l = a.getCursorColumnSelectData(),
        c = a.cursorConfig.columnFromVisibleColumn(a, l.fromViewLineNumber, l.fromViewVisualColumn),
        u = a.coordinatesConverter.convertViewPositionToModelPosition(new rr(l.fromViewLineNumber, c)),
        d = a.cursorConfig.columnFromVisibleColumn(a, l.toViewLineNumber, l.toViewVisualColumn),
        h = a.coordinatesConverter.convertViewPositionToModelPosition(new rr(l.toViewLineNumber, d));
      s.setSelection(new _u(u.lineNumber, u.column, h.lineNumber, h.column));
    }
  }
  _getCodeEditor(e) {
    const n = e.getFocusedCodeEditor();
    return n || e.getActiveCodeEditor();
  }
};
D6b.ID = "editor.action.toggleColumnSelection";
var FTI = D6b;
Ht(FTI), E(), Lt(), ss(), ur(), Vi(), Wm();
var N6b = class ngy extends ln {
  constructor() {
    super({
      id: ngy.ID,
      title: {
        ...xt(4998, "Toggle Minimap"),
        mnemonicTitle: D(4997, null)
      },
      category: Zi.View,
      f1: !0,
      toggled: ft.equals("config.editor.minimap.enabled", !0),
      menu: {
        id: Nt.MenubarAppearanceMenu,
        group: "4_editor",
        order: 1
      }
    });
  }
  async run(e) {
    const n = e.get(fi),
      i = !n.getValue("editor.minimap.enabled");
    return n.updateValue("editor.minimap.enabled", i);
  }
};
N6b.ID = "editor.action.toggleMinimap";
var BTI = N6b;
Ht(BTI), E(), Lt(), ss(), Wm(), Oa(), GIr();
var UTI = class extends ln {
  constructor() {
    super({
      id: "editor.action.toggleOvertypeInsertMode",
      title: {
        ...xt(5004, "Toggle Overtype/Insert Mode"),
        mnemonicTitle: D(5003, null)
      },
      metadata: {
        description: xt(5005, "Toggle between overtype and insert mode")
      },
      keybinding: {
        weight: 200,
        primary: Xe.Insert,
        mac: {
          primary: dt.Alt | dt.CtrlCmd | Xe.KeyO
        }
      },
      f1: !0,
      category: Zi.View
    });
  }
  async run(t) {
    const n = Uyt.getInputMode() === "insert" ? "overtype" : "insert";
    Uyt.setInputMode(n);
  }
};
Ht(UTI), E(), Ve(), Ri(), Lt(), ss(), ur(), Vi(), To(), sa();
var LJc = class Q_u extends ln {
  constructor() {
    super({
      id: Q_u.ID,
      title: xt(5002, "Toggle Multi-Cursor Modifier"),
      f1: !0
    });
  }
  run(e) {
    const n = e.get(fi),
      r = n.getValue("editor").multiCursorModifier === "ctrlCmd" ? "alt" : "ctrlCmd";
    return n.updateValue(Q_u.multiCursorModifierConfigurationKey, r);
  }
};
LJc.ID = "workbench.action.toggleMultiCursorModifier", LJc.multiCursorModifierConfigurationKey = "editor.multiCursorModifier";
var OJc = LJc,
  FJc = new pn("multiCursorModifier", "altKey"),
  BJc = class extends at {
    constructor(t, e) {
      super(), this.configurationService = t, this._multiCursorModifier = FJc.bindTo(e), this._update(), this._register(t.onDidChangeConfiguration(n => {
        n.affectsConfiguration("editor.multiCursorModifier") && this._update();
      }));
    }
    _update() {
      const e = this.configurationService.getValue("editor").multiCursorModifier === "ctrlCmd" ? "ctrlCmd" : "altKey";
      this._multiCursorModifier.set(e);
    }
  };
BJc = Ae([F(0, fi), F(1, Dr)], BJc), Ui.as(gf.Workbench).registerWorkbenchContribution(BJc, 3), Ht(OJc), Gi.appendMenuItem(Nt.MenubarSelectionMenu, {
  group: "4_config",
  command: {
    id: OJc.ID,
    title: D(4999, null)
  },
  when: FJc.isEqualTo("ctrlCmd"),
  order: 1
}), Gi.appendMenuItem(Nt.MenubarSelectionMenu, {
  group: "4_config",
  command: {
    id: OJc.ID,
    title: D(vr ? 5e3 : 5001, null)
  },
  when: FJc.isEqualTo("altKey"),
  order: 1
}), E(), Lt(), ss(), ur(), Vi(), Wm();
var L6b = class igy extends ln {
  constructor() {
    super({
      id: igy.ID,
      title: {
        ...xt(5007, "Toggle Control Characters"),
        mnemonicTitle: D(5006, null)
      },
      category: Zi.View,
      f1: !0,
      toggled: ft.equals("config.editor.renderControlCharacters", !0),
      menu: {
        id: Nt.MenubarAppearanceMenu,
        group: "4_editor",
        order: 5
      }
    });
  }
  run(e) {
    const n = e.get(fi),
      i = !n.getValue("editor.renderControlCharacters");
    return n.updateValue("editor.renderControlCharacters", i);
  }
};
L6b.ID = "editor.action.toggleRenderControlCharacter";
var jTI = L6b;
Ht(jTI), E(), Lt(), ss(), ur(), Vi(), Wm();
var O6b = class rgy extends ln {
  constructor() {
    super({
      id: rgy.ID,
      title: {
        ...xt(5009, "Toggle Render Whitespace"),
        mnemonicTitle: D(5008, null)
      },
      category: Zi.View,
      f1: !0,
      toggled: ft.notEquals("config.editor.renderWhitespace", "none"),
      menu: {
        id: Nt.MenubarAppearanceMenu,
        group: "4_editor",
        order: 4
      }
    });
  }
  run(e) {
    const n = e.get(fi),
      i = n.getValue("editor.renderWhitespace");
    let r;
    return i === "none" ? r = "all" : r = "none", n.updateValue("editor.renderWhitespace", r);
  }
};
O6b.ID = "editor.action.toggleRenderWhitespace";
var $TI = O6b;
Ht($TI), E(), qn(), Ve(), Lt(), ds(), b4(), Yi(), qt(), ur(), Fd(), nu(), Nd(), ao(), QRr(), ba(), E(), ho(), Da(), A0(), Vp(), tCe(), Lt(), Gu(), E(), Fd(), Lt(), ss();
var F6b = {
    category: xt(9666, "Snippets")
  },
  B6b = class extends ln {
    constructor(t) {
      super({
        ...F6b,
        ...t
      });
    }
  },
  U6b = class extends fP {
    constructor(t) {
      super({
        ...F6b,
        ...t
      });
    }
  };
$o();
var j6b = class Z_u extends B6b {
  constructor() {
    super({
      id: Z_u.Id,
      title: xt(9686, "Fill File with Snippet"),
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(F8e),
      i = e.get(Pl),
      r = e.get(mr),
      s = e.get(Dh),
      o = hO(r.activeTextEditorControl);
    if (!o || !o.hasModel()) return;
    const a = await n.getSnippets(void 0, {
      fileTemplateSnippets: !0,
      noRecencySort: !0,
      includeNoPrefixSnippets: !0
    });
    if (a.length === 0) return;
    const l = await this._pick(i, s, a);
    l && o.hasModel() && ($x.get(o)?.apply([{
      range: o.getModel().getFullModelRange(),
      template: l.snippet.body
    }]), o.getModel().setLanguage(s.createById(l.langId), Z_u.Id), o.focus());
  }
  async _pick(e, n, i) {
    const r = [];
    for (const l of i) if (NPo(l.scopes)) r.push({
      langId: "",
      snippet: l
    });else for (const c of l.scopes) r.push({
      langId: c,
      snippet: l
    });
    const s = [],
      o = lei(r, (l, c) => cZ(l.langId, c.langId));
    for (const l of o) {
      let c = !0;
      for (const u of l) c && (s.push({
        type: "separator",
        label: n.getLanguageName(u.langId) ?? u.langId
      }), c = !1), s.push({
        snippet: u,
        label: u.snippet.prefix || u.snippet.name,
        detail: u.snippet.description
      });
    }
    return (await e.pick(s, {
      placeHolder: D(9685, null),
      matchOnDetail: !0
    }))?.snippet;
  }
};
j6b.Id = "workbench.action.populateFileFromSnippet";
var UJc = j6b;
zv(), au(), gD(), aN(), oN(), Ja(), hf(), Vi(), lR(), f1(), wg(), l2(), Ss();
var HTI = wi,
  jJc = "workbench.editor.empty.hint",
  eQi = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
      super(), this.editor = t, this.editorGroupsService = e, this.commandService = n, this.configurationService = i, this.workbenchEnvironmentService = r, this.contextKeyService = s, this.hoverService = o, this.keybindingService = a, this.reactiveStorageService = l, this.cppService = c, this.telemetryService = u, this.productService = d, this.contextMenuService = h, this.textHintContentWidget = this._register(new ei()), this._register(this.editor.onDidChangeModel(() => this.update())), this._register(this.editor.onDidChangeModelLanguage(() => this.update())), this._register(this.editor.onDidChangeModelContent(() => this.update())), this._register(this.editor.onDidChangeModelDecorations(() => this.update())), this._register(this.editor.onDidChangeConfiguration(p => {
        p.hasChanged(96) && this.update();
      })), this._register(this.configurationService.onDidChangeConfiguration(p => {
        p.affectsConfiguration(jJc) && this.update();
      }));
    }
    _getOptions() {
      return {
        clickable: !0
      };
    }
    _shouldRenderHint() {
      if (this.workbenchEnvironmentService.isGlass === !0 || this.configurationService.getValue(jJc) === "hidden" || this.editor.getOption(96)) return !1;
      const e = this.editor.getModel(),
        n = e?.getLanguageId();
      return !e || n === Wls || n === Gls || n === adl || this.cppService.suggestion.value !== void 0 && this.reactiveStorageService.applicationUserPersistentStorage.cppConfig?.isGhostText === !0 || this.contextKeyService.getContextKeyValue(ui.editorHasPromptBar.key) || this.editor.getModel()?.getValueLength() || !!this.editor.getLineDecorations(1)?.find(s => s.options.beforeContentClassName || s.options.afterContentClassName || s.options.before?.content || s.options.after?.content) ? !1 : e?.uri.scheme === Mt.untitled && n === oR;
    }
    update() {
      const t = this._shouldRenderHint();
      t && !this.textHintContentWidget.value ? this.textHintContentWidget.value = new WTI(this.editor, this._getOptions(), this.editorGroupsService, this.commandService, this.configurationService, this.hoverService, this.keybindingService, this.telemetryService, this.productService, this.contextMenuService) : !t && this.textHintContentWidget.value && this.textHintContentWidget.clear();
    }
  };
eQi.ID = "editor.contrib.emptyTextEditorHint", eQi = Ae([F(1, wa), F(2, sr), F(3, fi), F(4, cs), F(5, Dr), F(6, iv), F(7, Nl), F(8, ia), F(9, p$), F(10, Ov), F(11, _c), F(12, Og)], eQi);
var $6b = class sgy {
  constructor(e, n, i, r, s, o, a, l, c, u) {
    this.editor = e, this.options = n, this.editorGroupsService = i, this.commandService = r, this.configurationService = s, this.hoverService = o, this.keybindingService = a, this.telemetryService = l, this.productService = c, this.contextMenuService = u, this.isVisible = !1, this.ariaLabel = "", this.toDispose = new Pt(), this.toDispose.add(this.editor.onDidChangeConfiguration(h => {
      this.domNode && h.hasChanged(52) && this.editor.applyFontInfo(this.domNode);
    }));
    const d = sn.debounce(this.editor.onDidFocusEditorText, () => {}, 500);
    this.toDispose.add(d(() => {
      this.editor.hasTextFocus() && this.isVisible && this.ariaLabel && this.configurationService.getValue("accessibility.verbosity.emptyEditorHint") && nhe(this.ariaLabel);
    })), this.editor.addContentWidget(this);
  }
  getId() {
    return sgy.ID;
  }
  _disableHint(e) {
    const n = () => {
      this.configurationService.updateValue(jJc, "hidden"), this.dispose(), this.editor.focus();
    };
    if (!e) {
      n();
      return;
    }
    this.contextMenuService.showContextMenu({
      getAnchor: () => new rT(al(), e),
      getActions: () => [{
        id: "workench.action.disableEmptyEditorHint",
        label: D(4956, null),
        tooltip: D(4957, null),
        enabled: !0,
        class: void 0,
        run: () => {
          n();
        }
      }]
    });
  }
  _getHintDefault() {
    const e = {
        disposables: this.toDispose,
        callback: (h, p) => {
          switch (h) {
            case "0":
              n(p.browserEvent);
              break;
            case "3":
              this._disableHint();
              break;
          }
        }
      },
      n = async h => {
        h.stopPropagation(), this.editor.focus(), await this.commandService.executeCommand(gtt), this.editor.focus();
      },
      i = async h => {
        h.stopPropagation(), await this.commandService.executeCommand(UJc.Id);
      },
      r = async h => {
        h.stopPropagation();
        const p = this.editorGroupsService.activeGroup.activeEditor;
        (await this.commandService.executeCommand("welcome.showNewFileEntries", {
          from: "hint"
        })) && p !== null && p.resource?.scheme === Mt.untitled && this.editorGroupsService.activeGroup.closeEditor(p, {
          preserveFocus: !0
        });
      },
      o = this.keybindingService.lookupKeybinding(gtt)?.getLabel(),
      a = D(4958, null, o),
      l = SJo(a, {
        actionHandler: e,
        renderCodeSegments: !1
      });
    l.style.fontStyle = "italic";
    const c = [gtt],
      u = c.map(h => this.keybindingService.lookupKeybinding(h)?.getLabel() ?? h),
      d = D(4959, null, ...u);
    for (const h of l.querySelectorAll("a")) {
      h.style.cursor = "pointer";
      const p = c.shift(),
        f = p && this.keybindingService.lookupKeybinding(p)?.getLabel();
      e.disposables.add(this.hoverService.setupManagedHover(m2("mouse"), h, f ?? ""));
    }
    return {
      hintElement: l,
      ariaLabel: d
    };
  }
  getDomNode() {
    if (!this.domNode) {
      this.domNode = HTI(".empty-editor-hint"), this.domNode.style.width = "max-content", this.domNode.style.paddingLeft = "4px";
      const {
        hintElement: e,
        ariaLabel: n
      } = this._getHintDefault();
      this.domNode.append(e), this.ariaLabel = n.concat(D(4960, null, "accessibility.verbosity.emptyEditorHint")), this.toDispose.add(si(this.domNode, "click", () => {
        this.editor.focus();
      })), this.editor.applyFontInfo(this.domNode);
    }
    return this.domNode;
  }
  getPosition() {
    return {
      position: {
        lineNumber: 1,
        column: 1
      },
      preference: [0]
    };
  }
  dispose() {
    this.editor.removeContentWidget(this), Bc(this.toDispose);
  }
};
$6b.ID = "editor.widget.emptyHint";
var WTI = $6b;
nv(eQi.ID, eQi, 0), E(), Fd(), lf(), M8a(), ur(), Vi(), kt(), Gs(), er();
var $Jc = class extends Z2e {
  constructor(t, e, n, i, r, s, o) {
    super(!1, t, e, n, i, r, s, o);
  }
};
$Jc = Ae([F(1, Dr), F(2, Xu), F(3, $r), F(4, _n), F(5, yi), F(6, fi)], $Jc), nv(Z2e.ID, $Jc, 4), E(), gu(), Ve(), Ri(), Fd(), ss(), Vi(), wg(), kt(), To();
var GTI = class {
  constructor() {
    this._registeredGutterActionsGenerators = new Set();
  }
  registerGutterActionsGenerator(t) {
    return this._registeredGutterActionsGenerators.add(t), {
      dispose: () => {
        this._registeredGutterActionsGenerators.delete(t);
      }
    };
  }
  getGutterActionsGenerators() {
    return Array.from(this._registeredGutterActionsGenerators.values());
  }
};
Ui.add("gutterActionsRegistry", new GTI());
var qTI = Ui.as("gutterActionsRegistry"),
  tQi = class extends at {
    constructor(t, e, n, i, r) {
      super(), this.editor = t, this.contextMenuService = e, this.menuService = n, this.contextKeyService = i, this.instantiationService = r, this._register(this.editor.onMouseDown(s => this.doShow(s, !1)));
    }
    show(t) {
      this.doShow(t, !0);
    }
    doShow(t, e) {
      const n = this.editor.getModel();
      if (!t.event.rightButton && !(vr && t.event.leftButton && t.event.ctrlKey) && !e || t.target.type !== 3 && t.target.type !== 2 || !t.target.position || !n) return;
      const i = t.target.position.lineNumber,
        r = this.contextKeyService.createOverlay([["editorLineNumber", i]]),
        s = this.menuService.createMenu(Nt.EditorLineNumberContext, r),
        o = [];
      this.instantiationService.invokeFunction(a => {
        for (const c of qTI.getGutterActionsGenerators()) {
          const u = new Map();
          c({
            lineNumber: i,
            editor: this.editor,
            accessor: a
          }, {
            push: (d, h = "navigation") => {
              const p = u.get(h) ?? [];
              p.push(d), u.set(h, p);
            }
          });
          for (const [d, h] of u.entries()) o.push([d, h]);
        }
        o.sort((c, u) => c[0].localeCompare(u[0]));
        const l = s.getActions({
          arg: {
            lineNumber: i,
            uri: n.uri
          },
          shouldForwardArgs: !0
        });
        if (o.push(...l), t.target.type === 3) {
          const c = this.editor.getSelections(),
            u = {
              startLineNumber: i,
              endLineNumber: i,
              startColumn: 1,
              endColumn: n.getLineLength(i) + 1
            };
          c?.some(h => !h.isEmpty() && h.intersectRanges(u) !== null) || this.editor.setSelection(u, "api");
        }
        this.contextMenuService.showContextMenu({
          getAnchor: () => t.event,
          getActions: () => Qh.join(...o.map(c => c[1])),
          onHide: () => s.dispose()
        });
      });
    }
  };
tQi.ID = "workbench.contrib.editorLineNumberContextMenu", tQi = Ae([F(1, Og), F(2, Db), F(3, Dr), F(4, _n)], tQi), nv(tQi.ID, tQi, 1), E(), Fd(), E(), Ve();
var HJc = class extends at {
  constructor(t) {
    super(), this.editor = t, this._register(this.editor.onDidChangeModel(() => this.updatePlaceholder())), this._register(this.editor.onDidChangeModelContent(() => this.updatePlaceholder())), this.updatePlaceholder();
  }
  updatePlaceholder() {
    const t = this.editor.getModel();
    if (!t) return;
    const e = t.uri,
      n = e.fsPath || e.path,
      i = n.includes(".cursor/commands/") && (n.endsWith(".md") || n.endsWith(".txt"));
    i && t.getValueLength() === 0 ? this.editor.updateOptions({
      placeholder: "Write your instructions for the agent here..."
    }) : i && this.editor.updateOptions({
      placeholder: void 0
    });
  }
};
HJc.ID = "editor.contrib.cursorCommandPlaceholder", nv(HJc.ID, HJc, 0);
var zTI = Ui.as(gf.Workbench);
zTI.registerWorkbenchContribution(gZs, 3), E(), Lt(), ss(), nu(), Wm(), ds(), Ve(), ED(), qn(), B3(), qt(), voe();
var VTI = class srr extends ln {
  constructor() {
    super({
      id: "workbench.action.toggleKeybindingsLog",
      title: xt(7448, "Toggle Keyboard Shortcuts Troubleshooting"),
      category: Zi.Developer,
      f1: !0
    });
  }
  run(e) {
    if (e.get(Nl).toggleLogging() && e.get(sr).executeCommand(FSb), srr.disposable) {
      srr.disposable.dispose(), srr.disposable = void 0;
      return;
    }
    const i = e.get(WI),
      r = new Pt(),
      s = i.activeContainer,
      o = gr(s, wi(".focus-troubleshooting-marker"));
    r.add(On(() => o.remove()));
    const a = mP(void 0, void 0, r);
    soe(".focus-troubleshooting-marker", `
			position: fixed;
			pointer-events: none;
			z-index: 100000;
			background-color: rgba(255, 0, 0, 0.2);
			border: 2px solid rgba(255, 0, 0, 0.8);
			border-radius: 2px;
			display: none;
		`, a);
    const l = r.add(new Ze());
    function c(u, d) {
      d.add(d.add(new Yf(u, "keydown", !0)).event(h => l.fire(h)));
    }
    for (const {
      window: u,
      disposables: d
    } of qte()) c(u, d);
    r.add(kW(({
      window: u,
      disposables: d
    }) => c(u, d))), r.add(i.onDidChangeActiveContainer(() => {
      i.activeContainer.appendChild(o);
    })), r.add(l.event(u => {
      const d = u.target;
      if (d) {
        const h = Ox(d);
        o.style.top = `${h.top}px`, o.style.left = `${h.left}px`, o.style.width = `${h.width}px`, o.style.height = `${h.height}px`, o.style.display = "block", setTimeout(() => {
          o.style.display = "none";
        }, 800);
      }
    })), srr.disposable = r;
  }
};
Ht(VTI), E(), Lt(), ss(), ds(), Un(), hW(), To(), sa(), E(), JR(), Gl(), Rr(), Sn(), Vp(), NB(), Lt(), ss(), fs(), Xf(), kc(), Gu(), wr(), y_(), Rw();
var WJc;
(t => {
  function e(n) {
    return !!n && st.isUri(n.filepath);
  }
  t.is = e;
})(WJc || (WJc = {}));
async function KTI(t, e, n, i) {
  const r = [],
    s = [],
    o = new Set(),
    a = new Map();
  for (const c of await t.getSnippetFiles()) if (c.source !== 3) if (c.isGlobalSnippets) {
    await c.load();
    const u = new Set();
    let d;
    e: for (const g of c.data) {
      d || (d = g.source);
      for (const _ of g.scopes) {
        const b = n.getLanguageName(_);
        if (b) if (u.size >= 4) {
          u.add(`${b}...`);
          break e;
        } else u.add(b);
      }
    }
    const h = {
      label: Ta(c.location),
      filepath: c.location,
      description: u.size === 0 ? D(9667, null) : D(9668, null, [...u].join(", "))
    };
    if (r.push(h), !d) continue;
    const p = D(9669, null, d, i.getUriLabel(c.location, {
        relative: !0
      })),
      f = a.get(Ta(c.location));
    f && (h.detail = p, f.snippet.detail = f.detail), a.set(Ta(c.location), {
      snippet: h,
      detail: p
    });
  } else {
    const u = Ta(c.location).replace(/\.json$/, "");
    r.push({
      label: Ta(c.location),
      description: `(${n.getLanguageName(u) ?? u})`,
      filepath: c.location
    }), o.add(u);
  }
  const l = e.currentProfile.snippetsHome;
  for (const c of n.getRegisteredLanguageIds()) {
    const u = n.getLanguageName(c);
    u && !o.has(c) && s.push({
      label: c,
      description: `(${u})`,
      filepath: js(l, `${c}.json`),
      hint: !0,
      iconClasses: qUa(c)
    });
  }
  return r.sort((c, u) => {
    const d = ZL(c.filepath.path),
      h = ZL(u.filepath.path);
    return d === h ? c.label.localeCompare(u.label) : d === ".code-snippets" ? -1 : 1;
  }), s.sort((c, u) => c.label.localeCompare(u.label)), {
    existing: r,
    future: s
  };
}
async function H6b(t, e, n, i, r, s) {
  function o(c) {
    const u = ZL(c) !== ".code-snippets" ? `${c}.code-snippets` : c;
    return js(e, u);
  }
  await i.createFolder(e);
  const a = await n.input({
    placeHolder: D(9670, null),
    async validateInput(c) {
      if (!c) return D(9671, null);
      if (!uyr(c)) return D(9672, null, c);
      if (await i.exists(o(c))) return D(9673, null, c);
    }
  });
  if (!a) return;
  const l = o(a);
  await r.write(l, ["{", "	// Place your " + t + " snippets here. Each snippet is defined under a snippet name and has a scope, prefix, body and ", "	// description. Add comma separated ids of the languages where the snippet is applicable in the scope field. If scope ", "	// is left empty or omitted, the snippet gets applied to all languages. The prefix is what is ", "	// used to trigger the snippet and the body will be expanded and inserted. Possible variables are: ", "	// $1, $2 for tab stops, $0 for the final cursor position, and ${1:label}, ${2:another} for placeholders. ", "	// Placeholders with the same ids are connected.", "	// Example:", '	// "Print to console": {', '	// 	"scope": "javascript,typescript",', '	// 	"prefix": "log",', '	// 	"body": [', `	// 		"console.log('$1');",`, '	// 		"$2"', "	// 	],", '	// 	"description": "Log output to console"', "	// }", "}"].join(`
`)), await s.open(l);
}
async function YTI(t, e, n) {
  if (await e.exists(t.filepath)) return;
  const i = ["{", "	// Place your snippets for " + t.label + " here. Each snippet is defined under a snippet name and has a prefix, body and ", "	// description. The prefix is what is used to trigger the snippet and the body will be expanded and inserted. Possible variables are:", "	// $1, $2 for tab stops, $0 for the final cursor position, and ${1:label}, ${2:another} for placeholders. Placeholders with the ", "	// same ids are connected.", "	// Example:", '	// "Print to console": {', '	// 	"prefix": "log",', '	// 	"body": [', `	// 		"console.log('$1');",`, '	// 		"$2"', "	// 	],", '	// 	"description": "Log output to console"', "	// }", "}"].join(`
`);
  await n.write(t.filepath, i);
}
var XTI = class extends B6b {
  constructor() {
    super({
      id: "workbench.action.openSnippets",
      title: xt(9683, "Configure Snippets"),
      shortTitle: {
        ...xt(9684, "Snippets"),
        mnemonicTitle: D(9674, null)
      },
      f1: !0,
      menu: [{
        id: Nt.MenubarPreferencesMenu,
        group: "2_configuration",
        order: 5
      }, {
        id: Nt.GlobalActivity,
        group: "2_configuration",
        order: 5
      }]
    });
  }
  async run(t) {
    const e = t.get(F8e),
      n = t.get(Pl),
      i = t.get(oc),
      r = t.get(Dh),
      s = t.get(O0),
      o = t.get(kr),
      a = t.get(Vr),
      l = t.get(lv),
      c = t.get(Kp),
      u = await KTI(e, s, r, c),
      d = u.existing,
      h = [{
        scope: D(9675, null),
        label: D(9676, null),
        uri: s.currentProfile.snippetsHome
      }],
      p = [];
    for (const g of o.getWorkspace().folders) p.push({
      scope: D(9677, null, g.name),
      label: D(9678, null, g.name),
      uri: g.toResource(".vscode")
    });
    d.length > 0 ? (d.unshift({
      type: "separator",
      label: D(9679, null)
    }), d.push({
      type: "separator",
      label: D(9680, null)
    })) : d.push({
      type: "separator",
      label: D(9681, null)
    });
    const f = await n.pick([].concat(d, h, p, u.future), {
      placeHolder: D(9682, null),
      matchOnDescription: !0
    });
    if (h.indexOf(f) >= 0) return H6b(f.scope, f.uri, n, a, l, i);
    if (p.indexOf(f) >= 0) return H6b(f.scope, f.uri, n, a, l, i);
    if (WJc.is(f)) return f.hint && (await YTI(f, a, l)), i.open(f.filepath);
  }
};
E(), hf(), Vp(), tCe(), Lt(), M_(), kt(), E(), Lt(), Gu(), vs(), na(), qt(), Ve();
async function W6b(t, e) {
  const n = t.get(F8e),
    i = t.get(Pl);
  let r;
  Array.isArray(e) ? r = e : r = await n.getSnippets(e, {
    includeDisabledSnippets: !0,
    includeNoPrefixSnippets: !0
  }), r.sort((c, u) => c.snippetSource - u.snippetSource);
  const s = () => {
      const c = [];
      let u;
      for (const d of r) {
        const h = {
          label: d.prefix || d.name,
          detail: d.description || d.body,
          snippet: d
        };
        if (!u || u.snippetSource !== d.snippetSource || u.source !== d.source) {
          let p = "";
          switch (d.snippetSource) {
            case 1:
              p = D(9696, null);
              break;
            case 3:
              p = d.source;
              break;
            case 2:
              p = D(9697, null);
              break;
          }
          c.push({
            type: "separator",
            label: p
          });
        }
        d.snippetSource === 3 && (n.isEnabled(d) ? h.buttons = [{
          iconClass: ni.asClassName(yt.eyeClosed),
          tooltip: D(9698, null)
        }] : (h.description = D(9699, null), h.buttons = [{
          iconClass: ni.asClassName(yt.eye),
          tooltip: D(9700, null)
        }])), c.push(h), u = d;
      }
      return c;
    },
    o = new Pt(),
    a = o.add(i.createQuickPick({
      useSeparators: !0
    }));
  a.placeholder = D(9701, null), a.matchOnDetail = !0, a.ignoreFocusOut = !1, a.keepScrollPosition = !0, o.add(a.onDidTriggerItemButton(c => {
    const u = n.isEnabled(c.item.snippet);
    n.updateEnablement(c.item.snippet, !u), a.items = s();
  })), a.items = s(), a.items.length || (a.validationMessage = D(9702, null)), a.show(), await Promise.race([sn.toPromise(a.onDidAccept), sn.toPromise(a.onDidHide)]);
  const l = a.selectedItems[0]?.snippet;
  return o.dispose(), l;
}
var GJc = class J_u {
  constructor(e, n, i) {
    this.snippet = e, this.name = n, this.langId = i;
  }
  static fromUser(e) {
    if (!e || typeof e != "object") return J_u._empty;
    let {
      snippet: n,
      name: i,
      langId: r
    } = e;
    return typeof n != "string" && (n = void 0), typeof i != "string" && (i = void 0), typeof r != "string" && (r = void 0), new J_u(n, i, r);
  }
};
GJc._empty = new GJc(void 0, void 0, void 0);