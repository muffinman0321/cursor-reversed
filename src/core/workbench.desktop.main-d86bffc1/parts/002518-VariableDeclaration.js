var Zxt = class extends jx {
  constructor(e, t, n, i) {
    super(e, t, n, i), this.inputDisposable = this._register(new on());
  }
  createEditor(e) {
    this.container = ze(".monaco-editor-pane-placeholder", {
      tabIndex: 0
    }), this.container.style.outline = "none", this.scrollbar = this._register(new JO(this.container, {
      horizontal: u1.Auto,
      vertical: u1.Auto
    })), e.appendChild(this.scrollbar.getDomNode());
  }
  async setInput(e, t, n, i) {
    await super.setInput(e, t, n, i), !i.isCancellationRequested && (this.inputDisposable.value = await this.renderInput(e, t));
  }
  async renderInput(e, t) {
    const [n, i] = Qle(this.container, this.scrollbar);
    Hd(n);
    const r = new We(),
      {
        icon: s,
        label: o,
        actions: a
      } = await this.getContents(e, t, r),
      c = DFt(o, Zxt.PLACEHOLDER_LABEL_MAX_LENGTH),
      l = n.appendChild(ze(".editor-placeholder-icon-container")),
      u = r.add(new xWe(l));
    u.text = s;
    const h = n.appendChild(ze(".editor-placeholder-label-container")),
      p = ze("span");
    if (p.textContent = c, h.appendChild(p), n.setAttribute("aria-label", `${rlr(e, void 0, this.group, void 0)}, ${c}`), a.length) {
      const g = n.appendChild(ze(".editor-placeholder-buttons-container")),
        f = r.add(new EIt(g));
      for (let v = 0; v < a.length; v++) {
        const b = r.add(f.addButton({
          ...RI,
          secondary: v !== 0
        }));
        b.label = a[v].label, r.add(b.onDidClick(y => {
          y && Xc.stop(y, !0), a[v].run();
        }));
      }
    }
    return i.scanDomNode(), r;
  }
  clearInput() {
    this.container && Hd(this.container), this.inputDisposable.clear(), super.clearInput();
  }
  layout(e) {
    const [t, n] = Qle(this.container, this.scrollbar);
    y3t(t, e.width, e.height), n.scanDomNode(), t.classList.toggle("max-height-200px", e.height <= 200);
  }
  focus() {
    super.focus(), this.container?.focus();
  }
  dispose() {
    this.container?.remove(), super.dispose();
  }
};
Zxt.PLACEHOLDER_LABEL_MAX_LENGTH = 1024, Zxt = re([C(2, Gr), C(3, _n)], Zxt);
var BIe = class extends Zxt {
  constructor(e, t, n, i, r) {
    super(BIe.ID, e, t, r), this.commandService = n, this.workspaceService = i;
  }
  getTitle() {
    return BIe.LABEL;
  }
  async getContents() {
    return {
      icon: "$(workspace-untrusted)",
      label: hp(fS(this.workspaceService.getWorkspace())) ? k(3699, null) : k(3700, null),
      actions: [{
        label: k(3701, null),
        run: () => this.commandService.executeCommand("workbench.trust.manage")
      }]
    };
  }
};
BIe.ID = "workbench.editors.workspaceTrustRequiredEditor", BIe.LABEL = k(3698, null), BIe.DESCRIPTOR = ZS.create(BIe, BIe.ID, BIe.LABEL), BIe = re([C(1, Gr), C(2, Wn), C(3, ei), C(4, _n)], BIe);
var TOe = class extends Zxt {
  constructor(e, t, n, i, r) {
    super(TOe.ID, e, t, n), this.fileService = i, this.dialogService = r;
  }
  async getContents(e, t, n) {
    const i = e.resource,
      r = t.error,
      s = r?.fileOperationResult === 1;
    let o;
    s ? o = k(3703, null) : J9t(r) && r.forceMessage ? o = r.message : r ? o = k(3704, null) : o = k(3705, null);
    let a = "$(error)";
    J9t(r) && (r.forceSeverity === Ws.Info ? a = "$(info)" : r.forceSeverity === Ws.Warning && (a = "$(warning)"));
    let c;
    return J9t(r) && r.actions.length > 0 ? c = r.actions.map(l => ({
      label: l.label,
      run: () => {
        const u = l.run();
        u instanceof Promise && u.catch(h => this.dialogService.error(Rg(h)));
      }
    })) : c = [{
      label: k(3706, null),
      run: () => this.group.openEditor(e, {
        ...t,
        source: SR.USER
      })
    }], s && i && this.fileService.hasProvider(i) && n.add(this.fileService.onDidFilesChange(l => {
      l.contains(i, 1, 0) && this.group.openEditor(e, t);
    })), {
      icon: a,
      label: o,
      actions: c ?? []
    };
  }
};
TOe.ID = "workbench.editors.errorEditor", TOe.LABEL = k(3702, null), TOe.DESCRIPTOR = ZS.create(TOe, TOe.ID, TOe.LABEL), TOe = re([C(1, Gr), C(2, _n), C(3, Mi), C(4, Mc)], TOe);
var AWe = class extends Zxt {
  constructor(e, t, n, i, r) {
    super(e, t, i, r), this.callbacks = n, this._onDidChangeMetadata = this._register(new be()), this.onDidChangeMetadata = this._onDidChangeMetadata.event, this._onDidOpenInPlace = this._register(new be()), this.onDidOpenInPlace = this._onDidOpenInPlace.event;
  }
  getTitle() {
    return this.input ? this.input.getName() : k(3294, null);
  }
  async getContents(e, t) {
    const n = await e.resolve();
    if (!(n instanceof ujn)) throw new Error("Unable to open file as binary");
    const i = n.getSize();
    return this.handleMetadataChanged(typeof i == "number" ? zT.formatSize(i) : ""), {
      icon: "$(warning)",
      label: k(3295, null),
      actions: [{
        label: k(3296, null),
        run: async () => {
          await this.callbacks.openInternal(e, t), this._onDidOpenInPlace.fire();
        }
      }]
    };
  }
  handleMetadataChanged(e) {
    this.metadata = e, this._onDidChangeMetadata.fire();
  }
  getMetadata() {
    return this.metadata;
  }
};
AWe = re([C(4, _n)], AWe), Vn(), Sn(), L_(), Gc(), $i();
var Yot = class extends y9 {
  constructor(e, t, n, i, r, s, o, a) {
    super(e, t, n, i, r, s, o, a);
  }
  getMetadata() {
    const e = this.getPrimaryEditorPane(),
      t = this.getSecondaryEditorPane();
    if (e instanceof AWe && t instanceof AWe) return k(3293, null, t.getMetadata(), e.getMetadata());
  }
};
Yot.ID = Ugs, Yot = re([C(1, wt), C(2, Gr), C(3, _n), C(4, qt), C(5, Fv), C(6, hn), C(7, ys)], Yot), I(), ut(), Jt(), Ls(), Ui(), Ir(), Qt(), zo(), qn(), PEt(), Nc(), we(), $i(), Wi(), nt(), El(), rr(), vf(), wi(), Bg(), Dg(), D8n(), L_(), Sn(), bu(), Dv(), hi(), QS(), tc(), VD(), gn(), Ct(), M1(), W_(), j8(), E2e(), dn(), ni(), Hr(), Qyn(), Gc(), dki();
var UPy = class {
    constructor(e, t) {
      this.primary = e, this.secondary = t;
    }
    getEncoding() {
      return this.primary.getEncoding();
    }
    async setEncoding(e, t) {
      await Lm.settled([this.primary, this.secondary].map(n => n.setEncoding(e, t)));
    }
  },
  $Py = class {
    constructor(e, t) {
      this.primary = e, this.secondary = t;
    }
    setLanguageId(e, t) {
      [this.primary, this.secondary].forEach(n => n.setLanguageId(e, t));
    }
  };
function djn(e) {
  if (e instanceof q8) return e;
  if (e instanceof wk) {
    const n = djn(e.primary),
      i = djn(e.secondary);
    return n && i ? new UPy(n, i) : n;
  }
  const t = e;
  return _6c(t.setEncoding, t.getEncoding) ? t : null;
}
function Kyr(e) {
  if (e instanceof q8) return e;
  if (e instanceof wk) {
    const n = Kyr(e.primary),
      i = Kyr(e.secondary);
    return n && i ? new $Py(n, i) : n;
  }
  const t = e;
  return typeof t.setLanguageId == "function" ? t : null;
}
var HPy = class {
    constructor() {
      this.indentation = !1, this.selectionStatus = !1, this.languageId = !1, this.languageStatus = !1, this.encoding = !1, this.EOL = !1, this.tabFocusMode = !1, this.inputMode = !1, this.columnSelectionMode = !1, this.metadata = !1;
    }
    combine(e) {
      this.indentation = this.indentation || e.indentation, this.selectionStatus = this.selectionStatus || e.selectionStatus, this.languageId = this.languageId || e.languageId, this.languageStatus = this.languageStatus || e.languageStatus, this.encoding = this.encoding || e.encoding, this.EOL = this.EOL || e.EOL, this.tabFocusMode = this.tabFocusMode || e.tabFocusMode, this.inputMode = this.inputMode || e.inputMode, this.columnSelectionMode = this.columnSelectionMode || e.columnSelectionMode, this.metadata = this.metadata || e.metadata;
    }
    hasChanges() {
      return this.indentation || this.selectionStatus || this.languageId || this.languageStatus || this.encoding || this.EOL || this.tabFocusMode || this.inputMode || this.columnSelectionMode || this.metadata;
    }
  },
  WPy = class {
    get selectionStatus() {
      return this._selectionStatus;
    }
    get languageId() {
      return this._languageId;
    }
    get encoding() {
      return this._encoding;
    }
    get EOL() {
      return this._EOL;
    }
    get indentation() {
      return this._indentation;
    }
    get tabFocusMode() {
      return this._tabFocusMode;
    }
    get inputMode() {
      return this._inputMode;
    }
    get columnSelectionMode() {
      return this._columnSelectionMode;
    }
    get metadata() {
      return this._metadata;
    }
    update(e) {
      const t = new HPy();
      switch (e.type) {
        case "selectionStatus":
          this._selectionStatus !== e.selectionStatus && (this._selectionStatus = e.selectionStatus, t.selectionStatus = !0);
          break;
        case "indentation":
          this._indentation !== e.indentation && (this._indentation = e.indentation, t.indentation = !0);
          break;
        case "languageId":
          this._languageId !== e.languageId && (this._languageId = e.languageId, t.languageId = !0);
          break;
        case "encoding":
          this._encoding !== e.encoding && (this._encoding = e.encoding, t.encoding = !0);
          break;
        case "EOL":
          this._EOL !== e.EOL && (this._EOL = e.EOL, t.EOL = !0);
          break;
        case "tabFocusMode":
          this._tabFocusMode !== e.tabFocusMode && (this._tabFocusMode = e.tabFocusMode, t.tabFocusMode = !0);
          break;
        case "inputMode":
          this._inputMode !== e.inputMode && (this._inputMode = e.inputMode, t.inputMode = !0);
          break;
        case "columnSelectionMode":
          this._columnSelectionMode !== e.columnSelectionMode && (this._columnSelectionMode = e.columnSelectionMode, t.columnSelectionMode = !0);
          break;
        case "metadata":
          this._metadata !== e.metadata && (this._metadata = e.metadata, t.metadata = !0);
          break;
      }
      return t;
    }
  },
  Aia = class extends Ee {
    constructor(e) {
      super(), this.configurationService = e, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.registerListeners();
      const t = e.getValue("editor.tabFocusMode") === !0;
      t0e.setTabFocusMode(t);
    }
    registerListeners() {
      this._register(t0e.onDidChangeTabFocus(e => this._onDidChange.fire(e))), this._register(this.configurationService.onDidChangeConfiguration(e => {
        if (e.affectsConfiguration("editor.tabFocusMode")) {
          const t = this.configurationService.getValue("editor.tabFocusMode") === !0;
          t0e.setTabFocusMode(t), this._onDidChange.fire(t);
        }
      }));
    }
  };
Aia = re([C(0, qt)], Aia);
var GPy = class extends Ee {
    constructor() {
      super(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, dYe.setInputMode("insert"), this._register(dYe.onDidChangeInputMode(e => this._onDidChange.fire(e)));
    }
  },
  jPy = k(3712, null),
  VPy = k(3713, null),
  qPy = k(3714, null),
  zPy = k(3715, null),
  Lqp = k(3716, null),
  Nqp = k(3717, null),
  Ria = class extends Ee {
    constructor(e, t, n, i, r, s, o, a) {
      super(), this.targetWindowId = e, this.editorService = t, this.quickInputService = n, this.languageService = i, this.textFileService = r, this.statusbarService = s, this.configurationService = a, this.tabFocusModeElement = this._register(new on()), this.inputModeElement = this._register(new on()), this.columnSelectionModeElement = this._register(new on()), this.indentationElement = this._register(new on()), this.selectionElement = this._register(new on()), this.encodingElement = this._register(new on()), this.eolElement = this._register(new on()), this.languageElement = this._register(new on()), this.metadataElement = this._register(new on()), this.state = new WPy(), this.toRender = void 0, this.activeEditorListeners = this._register(new We()), this.delayedRender = this._register(new on()), this.currentMarkerStatus = this._register(o.createInstance(Mia)), this.tabFocusMode = this._register(o.createInstance(Aia)), this.inputMode = this._register(o.createInstance(GPy)), this.registerCommands(), this.registerListeners();
    }
    registerListeners() {
      this._register(this.editorService.onDidActiveEditorChange(() => this.updateStatusBar())), this._register(this.textFileService.untitled.onDidChangeEncoding(e => this.onResourceEncodingChange(e.resource))), this._register(this.textFileService.files.onDidChangeEncoding(e => this.onResourceEncodingChange(e.resource))), this._register(It.runAndSubscribe(this.tabFocusMode.onDidChange, e => {
        e !== void 0 ? this.onTabFocusModeChange(e) : this.onTabFocusModeChange(this.configurationService.getValue("editor.tabFocusMode"));
      })), this._register(It.runAndSubscribe(this.inputMode.onDidChange, e => this.onInputModeChange(e ?? "insert")));
    }
    registerCommands() {
      this._register(xi.registerCommand({
        id: `changeEditorIndentation${this.targetWindowId}`,
        handler: () => this.showIndentationPicker()
      }));
    }
    async showIndentationPicker() {
      const e = iF(this.editorService.activeTextEditorControl);
      if (!e) return this.quickInputService.pick([{
        label: k(3718, null)
      }]);
      if (this.editorService.activeEditor?.isReadonly()) return this.quickInputService.pick([{
        label: k(3719, null)
      }]);
      const t = [al(e.getAction(PPp.ID)), al(e.getAction(MPp.ID)), al(e.getAction(NPp.ID)), al(e.getAction(FPp.ID)), al(e.getAction(IPp.ID)), al(e.getAction(APp.ID)), al(e.getAction(zPp.ID))].map(i => ({
        id: i.id,
        label: i.label,
        detail: Jle.isDefaultVariant() || i.label === i.alias ? void 0 : i.alias,
        run: () => {
          e.focus(), i.run();
        }
      }));
      return t.splice(3, 0, {
        type: "separator",
        label: k(3720, null)
      }), t.unshift({
        type: "separator",
        label: k(3721, null)
      }), (await this.quickInputService.pick(t, {
        placeHolder: k(3722, null),
        matchOnDetail: !0
      }))?.run();
    }
    updateTabFocusModeElement(e) {
      if (e) {
        if (!this.tabFocusModeElement.value) {
          const t = k(3723, null);
          this.tabFocusModeElement.value = this.statusbarService.addEntry({
            name: k(3724, null),
            text: t,
            ariaLabel: t,
            tooltip: k(3725, null),
            command: "editor.action.toggleTabFocusMode",
            kind: "prominent"
          }, "status.editor.tabFocusMode", 1, 100.7);
        }
      } else this.tabFocusModeElement.clear();
    }
    updateInputModeElement(e) {
      if (e === "overtype") {
        if (!this.inputModeElement.value) {
          const t = k(3726, null),
            n = k(3727, null);
          this.inputModeElement.value = this.statusbarService.addEntry({
            name: n,
            text: t,
            ariaLabel: t,
            tooltip: n,
            command: "editor.action.toggleOvertypeInsertMode",
            kind: "prominent"
          }, "status.editor.inputMode", 1, 100.6);
        }
      } else this.inputModeElement.clear();
    }
    updateColumnSelectionModeElement(e) {
      if (e) {
        if (!this.columnSelectionModeElement.value) {
          const t = k(3728, null);
          this.columnSelectionModeElement.value = this.statusbarService.addEntry({
            name: k(3729, null),
            text: t,
            ariaLabel: t,
            tooltip: k(3730, null),
            command: "editor.action.toggleColumnSelection",
            kind: "prominent"
          }, "status.editor.columnSelectionMode", 1, 100.8);
        }
      } else this.columnSelectionModeElement.clear();
    }
    updateSelectionElement(e) {
      if (!e) {
        this.selectionElement.clear();
        return;
      }
      if (iF(this.editorService.activeTextEditorControl)?.getModel()?.uri?.scheme === ft.vscodeNotebookCell) {
        this.selectionElement.clear();
        return;
      }
      const n = {
        name: k(3731, null),
        text: e,
        ariaLabel: e,
        tooltip: k(3732, null),
        command: "workbench.action.gotoLine"
      };
      this.updateElement(this.selectionElement, n, "status.editor.selection", 1, 100.5);
    }
    updateIndentationElement(e) {
      if (!e) {
        this.indentationElement.clear();
        return;
      }
      if (iF(this.editorService.activeTextEditorControl)?.getModel()?.uri?.scheme === ft.vscodeNotebookCell) {
        this.indentationElement.clear();
        return;
      }
      const n = {
        name: k(3733, null),
        text: e,
        ariaLabel: e,
        tooltip: k(3734, null),
        command: `changeEditorIndentation${this.targetWindowId}`
      };
      this.updateElement(this.indentationElement, n, "status.editor.indentation", 1, 100.4);
    }
    updateEncodingElement(e) {
      if (!e) {
        this.encodingElement.clear();
        return;
      }
      const t = {
        name: k(3735, null),
        text: e,
        ariaLabel: e,
        tooltip: k(3736, null),
        command: "workbench.action.editor.changeEncoding"
      };
      this.updateElement(this.encodingElement, t, "status.editor.encoding", 1, 100.3);
    }
    updateEOLElement(e) {
      if (!e) {
        this.eolElement.clear();
        return;
      }
      const t = {
        name: k(3737, null),
        text: e,
        ariaLabel: e,
        tooltip: k(3738, null),
        command: "workbench.action.editor.changeEOL"
      };
      this.updateElement(this.eolElement, t, "status.editor.eol", 1, 100.2);
    }
    updateLanguageIdElement(e) {
      if (!e) {
        this.languageElement.clear();
        return;
      }
      const t = {
        name: k(3739, null),
        text: e,
        ariaLabel: e,
        tooltip: k(3740, null),
        command: "workbench.action.editor.changeLanguageMode"
      };
      this.updateElement(this.languageElement, t, "status.editor.mode", 1, 100.1);
    }
    updateMetadataElement(e) {
      if (!e) {
        this.metadataElement.clear();
        return;
      }
      const t = {
        name: k(3741, null),
        text: e,
        ariaLabel: e,
        tooltip: k(3742, null)
      };
      this.updateElement(this.metadataElement, t, "status.editor.info", 1, 100);
    }
    updateElement(e, t, n, i, r) {
      e.value ? e.value.update(t) : e.value = this.statusbarService.addEntry(t, n, i, r);
    }
    updateState(e) {
      const t = this.state.update(e);
      t.hasChanges() && (this.toRender ? this.toRender.combine(t) : (this.toRender = t, this.delayedRender.value = w9e(dee(this.targetWindowId, !0).window, () => {
        this.delayedRender.clear();
        const n = this.toRender;
        this.toRender = void 0, n && this.doRenderNow();
      })));
    }
    doRenderNow() {
      this.updateTabFocusModeElement(!!this.state.tabFocusMode), this.updateInputModeElement(this.state.inputMode), this.updateColumnSelectionModeElement(!!this.state.columnSelectionMode), this.updateIndentationElement(this.state.indentation), this.updateSelectionElement(this.state.selectionStatus), this.updateEncodingElement(this.state.encoding), this.updateEOLElement(this.state.EOL ? this.state.EOL === `\r
` ? Nqp : Lqp : void 0), this.updateLanguageIdElement(this.state.languageId), this.updateMetadataElement(this.state.metadata);
    }
    getSelectionLabel(e) {
      if (!(!e || !e.selections)) {
        if (e.selections.length === 1) return e.charactersSelected ? GO(jPy, e.selections[0].positionLineNumber, e.selections[0].positionColumn, e.charactersSelected) : GO(VPy, e.selections[0].positionLineNumber, e.selections[0].positionColumn);
        if (e.charactersSelected) return GO(qPy, e.selections.length, e.charactersSelected);
        if (e.selections.length > 0) return GO(zPy, e.selections.length);
      }
    }
    updateStatusBar() {
      const e = this.editorService.activeEditor,
        t = this.editorService.activeEditorPane,
        n = t ? iF(t.getControl()) ?? void 0 : void 0;
      if (this.onColumnSelectionModeChange(n), this.onSelectionChange(n), this.onLanguageChange(n, e), this.onEOLChange(n), this.onEncodingChange(t, n), this.onIndentationChange(n), this.onMetadataChange(t), this.currentMarkerStatus.update(n), this.activeEditorListeners.clear(), t && this.activeEditorListeners.add(t.onDidChangeControl(() => {
        this.updateStatusBar();
      })), n) this.activeEditorListeners.add(n.onDidChangeConfiguration(i => {
        i.hasChanged(22) && this.onColumnSelectionModeChange(n);
      })), this.activeEditorListeners.add(It.defer(n.onDidChangeCursorPosition)(() => {
        this.onSelectionChange(n), this.currentMarkerStatus.update(n);
      })), this.activeEditorListeners.add(n.onDidChangeModelLanguage(() => {
        this.onLanguageChange(n, e);
      })), this.activeEditorListeners.add(It.accumulate(n.onDidChangeModelContent)(i => {
        this.onEOLChange(n), this.currentMarkerStatus.update(n);
        const r = n.getSelections();
        if (r) {
          for (const s of i) for (const o of s.changes) if (r.some(a => _t.areIntersecting(a, o.range))) {
            this.onSelectionChange(n);
            break;
          }
        }
      })), this.activeEditorListeners.add(n.onDidChangeModelOptions(() => {
        this.onIndentationChange(n);
      }));else if (t instanceof AWe || t instanceof Yot) {
        const i = [];
        if (t instanceof Yot) {
          const r = t.getPrimaryEditorPane();
          r instanceof AWe && i.push(r);
          const s = t.getSecondaryEditorPane();
          s instanceof AWe && i.push(s);
        } else i.push(t);
        for (const r of i) this.activeEditorListeners.add(r.onDidChangeMetadata(() => {
          this.onMetadataChange(t);
        })), this.activeEditorListeners.add(r.onDidOpenInPlace(() => {
          this.updateStatusBar();
        }));
      }
    }
    onLanguageChange(e, t) {
      const n = {
        type: "languageId",
        languageId: void 0
      };
      if (e && t && Kyr(t)) {
        const i = e.getModel();
        if (i) {
          const r = i.getLanguageId();
          n.languageId = this.languageService.getLanguageName(r) ?? void 0;
        }
      }
      this.updateState(n);
    }
    onIndentationChange(e) {
      const t = {
        type: "indentation",
        indentation: void 0
      };
      if (e) {
        const n = e.getModel();
        if (n) {
          const i = n.getOptions();
          t.indentation = i.insertSpaces ? i.tabSize === i.indentSize ? k(3743, null, i.indentSize) : k(3744, null, i.indentSize, i.tabSize) : k(3745, null, i.tabSize);
        }
      }
      this.updateState(t);
    }
    onMetadataChange(e) {
      const t = {
        type: "metadata",
        metadata: void 0
      };
      (e instanceof AWe || e instanceof Yot) && (t.metadata = e.getMetadata()), this.updateState(t);
    }
    onColumnSelectionModeChange(e) {
      const t = {
        type: "columnSelectionMode",
        columnSelectionMode: !1
      };
      e?.getOption(22) && (t.columnSelectionMode = !0), this.updateState(t);
    }
    onSelectionChange(e) {
      const t = Object.create(null);
      if (e) {
        t.selections = e.getSelections() || [], t.charactersSelected = 0;
        const n = e.getModel();
        if (n) for (const i of t.selections) typeof t.charactersSelected != "number" && (t.charactersSelected = 0), t.charactersSelected += n.getCharacterCountInRange(i);
        if (t.selections.length === 1) {
          const i = e.getPosition(),
            r = new Ja(t.selections[0].selectionStartLineNumber, t.selections[0].selectionStartColumn, t.selections[0].positionLineNumber, i ? e.getStatusbarColumn(i) : t.selections[0].positionColumn);
          t.selections[0] = r;
        }
      }
      this.updateState({
        type: "selectionStatus",
        selectionStatus: this.getSelectionLabel(t)
      });
    }
    onEOLChange(e) {
      const t = {
        type: "EOL",
        EOL: void 0
      };
      if (e && !e.getOption(96)) {
        const n = e.getModel();
        n && (t.EOL = n.getEOL());
      }
      this.updateState(t);
    }
    onEncodingChange(e, t) {
      if (e && !this.isActiveEditor(e)) return;
      const n = {
        type: "encoding",
        encoding: void 0
      };
      if (e && t?.hasModel()) {
        const i = e.input ? djn(e.input) : null;
        if (i) {
          const r = i.getEncoding(),
            s = typeof r == "string" ? uj[r] : void 0;
          s ? n.encoding = s.labelShort : n.encoding = r;
        }
      }
      this.updateState(n);
    }
    onResourceEncodingChange(e) {
      const t = this.editorService.activeEditorPane;
      if (t) {
        const n = Cd.getCanonicalUri(t.input, {
          supportSideBySide: Qd.PRIMARY
        });
        if (n && xc(n, e)) {
          const i = iF(t.getControl()) ?? void 0;
          return this.onEncodingChange(t, i);
        }
      }
    }
    onTabFocusModeChange(e) {
      const t = {
        type: "tabFocusMode",
        tabFocusMode: e
      };
      this.updateState(t);
    }
    onInputModeChange(e) {
      const t = {
        type: "inputMode",
        inputMode: e
      };
      this.updateState(t);
    }
    isActiveEditor(e) {
      const t = this.editorService.activeEditorPane;
      return !!t && t === e;
    }
  };
Ria = re([C(1, hn), C(2, Vs), C(3, gc), C(4, tm), C(5, CS), C(6, wt), C(7, qt)], Ria);
var hjn = class extends Ee {
  constructor(e) {
    super(), this.editorGroupService = e;
    for (const t of e.parts) this.createEditorStatus(t);
    this._register(e.onDidCreateAuxiliaryEditorPart(t => this.createEditorStatus(t)));
  }
  createEditorStatus(e) {
    const t = new We();
    It.once(e.onWillDispose)(() => t.dispose());
    const n = this.editorGroupService.getScopedInstantiationService(e);
    t.add(n.createInstance(Ria, e.windowId));
  }
};
hjn.ID = "workbench.contrib.editorStatus", hjn = re([C(0, ys)], hjn);
var Mia = class extends Ee {
  constructor(e, t, n) {
    super(), this.statusbarService = e, this.markerService = t, this.configurationService = n, this.editor = void 0, this.markers = [], this.currentMarker = null, this.statusBarEntryAccessor = this._register(new on()), this._register(t.onMarkerChanged(i => this.onMarkerChanged(i))), this._register(It.filter(n.onDidChangeConfiguration, i => i.affectsConfiguration("problems.showCurrentInStatus"))(() => this.updateStatus()));
  }
  update(e) {
    this.editor = e, this.updateMarkers(), this.updateStatus();
  }
  updateStatus() {
    const e = this.currentMarker;
    if (this.currentMarker = this.getMarker(), this.hasToUpdateStatus(e, this.currentMarker)) if (this.currentMarker) {
      const t = ry(this.currentMarker.message)[0],
        n = `${this.getType(this.currentMarker)} ${t}`;
      this.statusBarEntryAccessor.value ? this.statusBarEntryAccessor.value.update({
        name: k(3747, null),
        text: n,
        ariaLabel: n
      }) : this.statusBarEntryAccessor.value = this.statusbarService.addEntry({
        name: k(3746, null),
        text: n,
        ariaLabel: n
      }, "statusbar.currentProblem", 0);
    } else this.statusBarEntryAccessor.clear();
  }
  hasToUpdateStatus(e, t) {
    return !t || !e ? !0 : xXe.makeKey(e) !== xXe.makeKey(t);
  }
  getType(e) {
    switch (e.severity) {
      case ac.Error:
        return "$(error)";
      case ac.Warning:
        return "$(warning)";
      case ac.Info:
        return "$(info)";
    }
    return "";
  }
  getMarker() {
    if (!this.configurationService.getValue("problems.showCurrentInStatus") || !this.editor || !this.editor.getModel()) return null;
    const t = this.editor.getPosition();
    return t && this.markers.find(n => _t.containsPosition(n, t)) || null;
  }
  onMarkerChanged(e) {
    if (!this.editor) return;
    const t = this.editor.getModel();
    t && (t && !e.some(n => xc(t.uri, n)) || this.updateMarkers());
  }
  updateMarkers() {
    if (!this.editor) return;
    const e = this.editor.getModel();
    e && (e ? (this.markers = this.markerService.read({
      resource: e.uri,
      severities: ac.Error | ac.Warning | ac.Info
    }), this.markers.sort(this.compareMarker)) : this.markers = [], this.updateStatus());
  }
  compareMarker(e, t) {
    let n = k5(e.resource.toString(), t.resource.toString());
    return n === 0 && (n = ac.compare(e.severity, t.severity)), n === 0 && (n = _t.compareRangesUsingStarts(e, t)), n;
  }
};
Mia = re([C(0, CS), C(1, tT), C(2, qt)], Mia);
var pjn = class extends dr {
  constructor(e, t, n) {
    super(pjn.ID, k(3748, null, e)), this.fileExtension = e, this.commandService = t, this.enabled = n.isEnabled();
  }
  async run() {
    await this.commandService.executeCommand("workbench.extensions.action.showExtensionsForLanguage", this.fileExtension);
  }
};
pjn.ID = "workbench.action.showLanguageExtensions", pjn = re([C(1, Wn), C(2, l0)], pjn);
var Oqp = class b8a extends vt {
  constructor() {
    super({
      id: b8a.ID,
      title: De(3773, "Change Language Mode"),
      f1: !0,
      keybinding: {
        weight: 200,
        primary: Js(Pd, ve.KeyM),
        mac: {
          primary: Js(Th, ve.KeyM)
        }
      },
      precondition: he.not("notebookEditorFocused"),
      metadata: {
        description: k(3749, null),
        args: [{
          name: k(3750, null),
          constraint: t => typeof t == "string"
        }]
      }
    });
  }
  async run(t, n) {
    const i = t.get(Vs),
      r = t.get(hn),
      s = t.get(gc),
      o = t.get(Ape),
      a = t.get(tm),
      c = t.get(sg),
      l = t.get(wt),
      u = t.get(qt),
      h = iF(r.activeTextEditorControl);
    if (!h) {
      await i.pick([{
        label: k(3751, null)
      }]);
      return;
    }
    const p = h.getModel(),
      g = Cd.getOriginalUri(r.activeEditor, {
        supportSideBySide: Qd.PRIMARY
      });
    let f, v;
    p && (v = p.getLanguageId(), f = s.getLanguageName(v) ?? void 0);
    let b = !!g;
    g?.scheme === ft.untitled && !a.untitled.get(g)?.hasAssociatedFilePath && (b = !1);
    const w = s.getSortedRegisteredLanguageNames().map(({
      languageName: O,
      languageId: F
    }) => {
      const H = s.getExtensions(F).join(" ");
      let B;
      return f === O ? B = k(3752, null, F) : B = k(3753, null, F), {
        label: O,
        meta: H,
        iconClasses: qWt(F),
        description: B
      };
    });
    w.unshift({
      type: "separator",
      label: k(3754, null)
    });
    let E, x, A;
    if (b && g) {
      const O = o1(g) || _o(g);
      A = l.createInstance(pjn, O), A.enabled && w.unshift(A), x = {
        label: k(3755, null, f)
      }, w.unshift(x), E = {
        label: k(3756, null, O)
      }, w.unshift(E);
    }
    const M = {
      label: k(3757, null)
    };
    w.unshift(M);
    const D = typeof n == "string" ? {
      label: n
    } : await i.pick(w, {
      placeHolder: k(3758, null),
      matchOnDescription: !0
    });
    if (!D) return;
    if (D === A) {
      A.run();
      return;
    }
    if (D === E) {
      g && this.configureFileAssociation(g, s, i, u);
      return;
    }
    if (D === x) {
      c.openUserSettings({
        jsonEditor: !0,
        revealSetting: {
          key: `[${v ?? null}]`,
          edit: !0
        }
      });
      return;
    }
    const L = r.activeEditor;
    if (L) {
      const O = Kyr(L);
      if (O) {
        let F;
        if (D === M) {
          if (p) {
            const H = Cd.getOriginalUri(L, {
              supportSideBySide: Qd.PRIMARY
            });
            if (H) {
              let B = s.guessLanguageIdByFilepathOrFirstLine(H, p.getLineContent(1)) ?? void 0;
              (!B || B === "unknown") && (B = await o.detectLanguage(H)), B && (F = s.createById(B));
            }
          }
        } else {
          const H = s.getLanguageIdByLanguageName(D.label);
          F = s.createById(H);
        }
        typeof F < "u" && O.setLanguageId(F.languageId, b8a.ID);
      }
      h.focus();
    }
  }
  configureFileAssociation(t, n, i, r) {
    const s = o1(t),
      o = _o(t),
      a = n.guessLanguageIdByFilepathOrFirstLine(Ae.file(o)),
      l = n.getSortedRegisteredLanguageNames().map(({
        languageName: u,
        languageId: h
      }) => ({
        id: h,
        label: u,
        iconClasses: qWt(h),
        description: h === a ? k(3759, null) : void 0
      }));
    setTimeout(async () => {
      const u = await i.pick(l, {
        placeHolder: k(3760, null, s || o)
      });
      if (u) {
        const h = r.inspect(hBt);
        let p;
        s && o[0] !== "." ? p = `*${s}` : p = o;
        let g = 2;
        h.workspaceValue && h.workspaceValue[p] && (g = 5);
        const f = lu(g === 5 ? h.workspaceValue : h.userValue) || Object.create(null);
        f[p] = u.id, r.updateValue(hBt, f, g);
      }
    }, 50);
  }
};
Oqp.ID = "workbench.action.editor.changeLanguageMode";
var KPy = Oqp,
  YPy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.editor.changeEOL",
        title: De(3774, "Change End of Line Sequence"),
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(hn),
        n = e.get(Vs),
        i = iF(t.activeTextEditorControl);
      if (!i) {
        await n.pick([{
          label: k(3761, null)
        }]);
        return;
      }
      if (t.activeEditor?.isReadonly()) {
        await n.pick([{
          label: k(3762, null)
        }]);
        return;
      }
      let r = i.getModel();
      const s = [{
          label: Lqp,
          eol: 0
        }, {
          label: Nqp,
          eol: 1
        }],
        o = r?.getEOL() === `
` ? 0 : 1,
        a = await n.pick(s, {
          placeHolder: k(3763, null),
          activeItem: s[o]
        });
      if (a) {
        const c = iF(t.activeTextEditorControl);
        c?.hasModel() && !t.activeEditor?.isReadonly() && (r = c.getModel(), r.pushStackElement(), r.pushEOL(a.eol), r.pushStackElement());
      }
      i.focus();
    }
  },
  XPy = class extends vt {
    constructor() {
      super({
        id: "workbench.action.editor.changeEncoding",
        title: De(3775, "Change File Encoding"),
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(hn),
        n = e.get(Vs),
        i = e.get(Mi),
        r = e.get(tm),
        s = e.get(Fv),
        o = iF(t.activeTextEditorControl);
      if (!o) {
        await n.pick([{
          label: k(3764, null)
        }]);
        return;
      }
      const a = t.activeEditorPane;
      if (!a) {
        await n.pick([{
          label: k(3765, null)
        }]);
        return;
      }
      const c = djn(a.input);
      if (!c) {
        await n.pick([{
          label: k(3766, null)
        }]);
        return;
      }
      const l = {
          label: k(3767, null)
        },
        u = {
          label: k(3768, null)
        };
      if (!Jle.isDefaultVariant()) {
        const M = "Save with Encoding";
        M !== l.label && (l.detail = M);
        const D = "Reopen with Encoding";
        D !== u.label && (u.detail = D);
      }
      let h;
      if (c instanceof q8 ? h = l : a.input.isReadonly() ? h = u : h = await n.pick([u, l], {
        placeHolder: k(3769, null),
        matchOnDetail: !0
      }), !h) return;
      await $l(50);
      const p = Cd.getOriginalUri(a.input, {
        supportSideBySide: Qd.PRIMARY
      });
      if (!p || !i.hasProvider(p) && p.scheme !== ft.untitled) return;
      let g;
      i.hasProvider(p) && (g = (await r.readStream(p, {
        autoGuessEncoding: !0,
        candidateGuessEncodings: s.getValue(p, "files.candidateGuessEncodings")
      })).encoding);
      const f = h === u,
        v = s.getValue(p, "files.encoding");
      let b, y;
      const w = Object.keys(uj).sort((M, D) => M === v ? -1 : D === v ? 1 : uj[M].order - uj[D].order).filter(M => M === g && g !== v ? !1 : !f || !uj[M].encodeOnly).map((M, D) => (M === c.getEncoding() ? b = D : uj[M].alias === c.getEncoding() && (y = D), {
          id: M,
          label: uj[M].labelLong,
          description: M
        })),
        E = w.slice();
      g && v !== g && uj[g] && (w.unshift({
        type: "separator"
      }), w.unshift({
        id: g,
        label: uj[g].labelLong,
        description: k(3770, null)
      }));
      const x = await n.pick(w, {
        placeHolder: k(f ? 3771 : 3772, null),
        activeItem: E[typeof b == "number" ? b : typeof y == "number" ? y : -1]
      });
      if (!x || !t.activeEditorPane) return;
      const A = djn(t.activeEditorPane.input);
      typeof x.id < "u" && A && (await A.setEncoding(x.id, f ? 1 : 0)), o.focus();
    }
  };